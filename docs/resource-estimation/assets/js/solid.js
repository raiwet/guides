// The sums for shapes: implicit surfaces, sections, wireframes, faults, edges, and a few that go with the longer guide. Goes
// after estimate.js, and touches nothing on the page.
//   implicit   fits a smooth function to points that know how far inside (+) or outside (−) they are. Where it's zero is the surface.
//              It's a radial basis function with a straight-line kernel, as most implicit modelling software starts with.
//              trend stretches it: { turn, ratio } is the long way, in degrees clockwise from up, and how many times longer it is
//   BODY       a made-up dipping layer, in a section 300 m across and 180 m deep, that the lessons drill and model. y goes down
const Solid = (function () {
	const { sum, apart, solve, krige, stats, inverse, LITHIUM = 5.323 } = Estimate, RADIAN = Math.PI / 180;

	// ── Implicit surfaces ──
	function implicit(points, { trend, plane = false } = {}) {
		const angle = (trend?.turn ?? 0) * RADIAN, ratio = trend?.ratio ?? 1, along = ({ x, y }) => x * Math.sin(angle) + y * Math.cos(angle), over = ({ x, y }) => (x * Math.cos(angle) - y * Math.sin(angle)) * ratio, flat = points.map(point => [along(point), over(point)]), n = points.length, drift = ({ x, y }) => plane ? [1, x, y] : [1], extra = drift(points[0]).length;  // stretched once, here, since it's measured thousands of times
		const made = solve([...flat.map(([a, b], i) => [...flat.map(([c, d]) => -Math.hypot(a - c, b - d)), ...drift(points[i])]), ...Array.from({ length: extra }, (_, i) => [...points.map(b => drift(b)[i]), ...Array(extra).fill(0)])], [...points.map(({ value }) => value), ...Array(extra).fill(0)]); if (!made) return null;
		return spot => { const a = along(spot), b = over(spot); let all = 0; for (let i = 0; i < n; i++) { const c = a - flat[i][0], d = b - flat[i][1]; all -= made[i] * Math.sqrt(c * c + d * d); } return all + sum(drift(spot).map((value, i) => value * made[n + i])); };
	}
	// Each hole is { x, hits: [[from, to]] }. Gives points down it that know how far they are from the nearest contact, up to most
	function signed(holes, { deep, step = 10, most = 30 }) {
		return holes.flatMap(({ x, hits }) => { const edges = hits.flat(), downs = [...new Set([...Array.from({ length: Math.floor(deep / step) + 1 }, (_, i) => i * step), ...edges])].filter(y => edges.includes(y) || edges.every(edge => Math.abs(edge - y) > step * 0.35)); return downs.map(y => { const inside = hits.some(([a, b]) => y >= a && y <= b), near = edges.length ? Math.min(...edges.map(edge => Math.abs(edge - y))) : most; return { x, y, value: (inside ? 1 : -1) * Math.min(most, near) }; }); });
	}
	// Runs of a section that are inside, row by row, and their area
	function fill(value, { wide, deep, cell = 4 }) {
		const runs = []; let many = 0; for (let y = cell / 2; y < deep; y += cell) { let start = null; for (let x = cell / 2; x <= wide + cell; x += cell) { const inside = x < wide && value({ x, y }) > 0; if (inside) { many++; start ??= x - cell / 2; } else if (start !== null) { runs.push({ x: start, y: y - cell / 2, wide: x - cell / 2 - start, tall: cell }); start = null; } } }
		return { runs, area: many * cell * cell };
	}
	const BODY = { wide: 300, deep: 180, dip: 22, thick: 24 }, FOLD = { wide: 300, deep: 180, thick: 24 };
	const tall = BODY.thick / Math.cos(BODY.dip * RADIAN), bodyTop = x => 24 + x * Math.tan(BODY.dip * RADIAN), body = ({ x, y }) => y - bodyTop(x) > 0 && y - bodyTop(x) < tall ? 1 : -1;
	const foldTop = x => 78 - 36 * Math.cos((x - 150) / 300 * 2 * Math.PI * 1.25), fold = ({ x, y }) => y > foldTop(x) && y < foldTop(x) + FOLD.thick ? 1 : -1, slope = x => 36 * Math.sin((x - 150) / 300 * 2 * Math.PI * 1.25) * 2 * Math.PI * 1.25 / 300;
	const drillBody = spots => spots.map(x => ({ x, hits: [[bodyTop(x), bodyTop(x) + tall]] })), drillFold = spots => spots.map(x => ({ x, hits: [[foldTop(x), foldTop(x) + FOLD.thick]] }));
	// Which way a contact runs, from a core angle: two more points on it, a little to each side
	const leaning = (holes, by = 14) => holes.flatMap(({ x, hits }) => hits.flat().flatMap(y => [-1, 1].map(side => { const long = Math.hypot(1, slope(x)); return { x: x + side * by / long, y: y + side * by * slope(x) / long, value: 0 }; })));

	// ── Surfaces from points on a map ──
	// A surface through { x, y, value } points, and how far off each would have been if it had been left out
	function surface(points, options) { const at = implicit(points, options); if (!at) return null; const missed = points.length > 4 ? points.map((point, i) => { const without = implicit(points.filter((_, j) => j !== i), options); return without ? without(point) - point.value : null; }) : []; return { at, missed }; }

	// ── Volumes ──
	// Between sections: [{ at, area }]. plain averages the two ends. cone suits shapes that taper. ends adds half a gap past each end
	function sections(list, ends = false) {
		const sorted = [...list].sort((a, b) => a.at - b.at), gaps = sorted.slice(1).map((one, i) => ({ gap: one.at - sorted[i].at, a: sorted[i].area, b: one.area })), past = ends ? gaps[0].gap / 2 * sorted[0].area + gaps.at(-1).gap / 2 * sorted.at(-1).area : 0;
		return { plain: sum(gaps.map(({ gap, a, b }) => gap * (a + b) / 2)) + past, cone: sum(gaps.map(({ gap, a, b }) => gap * (a + b + Math.sqrt(a * b)) / 3)) + past, past, sorted };
	}
	// A wireframe from a file: OBJ (v and f lines), or STL written as text. Corners in the same place are joined
	function readMesh(text) {
		const lines = String(text).split('\n').map(line => line.trim()), corners = [], faces = [], seen = new Map(), corner = spot => { const id = spot.map(value => value.toFixed(4)).join(); if (!seen.has(id)) { seen.set(id, corners.length); corners.push(spot); } return seen.get(id); }, listed = [];
		if (lines.some(line => /^vertex\s/i.test(line))) { const all = lines.filter(line => /^vertex\s/i.test(line)).map(line => line.split(/\s+/).slice(1, 4).map(Number)); if (all.some(spot => spot.length < 3 || !spot.every(Number.isFinite))) return null; for (let i = 0; i + 2 < all.length; i += 3) faces.push([corner(all[i]), corner(all[i + 1]), corner(all[i + 2])]); }
		else for (const line of lines) { const [kind, ...rest] = line.split(/\s+/); if (kind === 'v') { const spot = rest.slice(0, 3).map(Number); if (spot.length < 3 || !spot.every(Number.isFinite)) return null; listed.push(corner(spot)); } else if (kind === 'f') { const ids = rest.map(part => { const at = parseInt(part, 10); return listed[at < 0 ? listed.length + at : at - 1]; }); if (ids.length < 3 || ids.some(id => id === undefined)) return null; for (let i = 1; i + 1 < ids.length; i++) faces.push([ids[0], ids[i], ids[i + 1]]); } }
		return faces.length ? { corners, faces } : null;
	}
	// Is it closed, do its triangles all face the same way, and how big is it?
	function mesh({ corners, faces }) {
		const edges = new Map(), minus = (a, b) => a.map((value, i) => value - b[i]), cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], dot = (a, b) => sum(a.map((value, i) => value * b[i])), from = corners[faces[0][0]]; let volume = 0, area = 0, flat = 0;
		for (const ids of faces) { const [a, b, c] = ids.map(id => minus(corners[id], from)), up = cross(minus(b, a), minus(c, a)), size = Math.sqrt(dot(up, up)) / 2; area += size; if (size < 1e-9) flat++; volume += dot(a, cross(b, c)) / 6; for (let i = 0; i < 3; i++) { const one = ids[i], two = ids[(i + 1) % 3], id = one < two ? `${one},${two}` : `${two},${one}`, edge = edges.get(id) ?? { many: 0, turn: 0 }; edge.many++; edge.turn += one < two ? 1 : -1; edges.set(id, edge); } }
		const all = [...edges.values()], spans = [0, 1, 2].map(i => { const values = corners.map(spot => spot[i]); return Math.max(...values) - Math.min(...values); }); return { volume: Math.abs(volume), inside: volume < 0, area, flat, open: all.filter(({ many }) => many === 1).length, crowded: all.filter(({ many }) => many > 2).length, mixed: all.filter(({ many, turn }) => many === 2 && turn).length, faces: faces.length, corners: corners.length, spans };
	}
	// A fault that drops one side by throw metres, at dip degrees. heave is how far apart the cut ends are across the ground
	const fault = ({ drop, dip, layer = 0 }) => ({ heave: drop / Math.tan(dip * RADIAN), slip: drop / Math.sin(dip * RADIAN), missing: drop > layer });

	// From two vertical holes, on a section square to the layer and the fault. bed is how steeply the layer dips toward the second
	// hole, and toward is which hole the fault dips to. Gives how far off the layer is, and the movement straight down the fault: above zero is normal
	function offset({ one, two, far, bed, dip, toward }) {
		const apart = two - one - far * Math.tan(bed * RADIAN), steep = dip === 90 ? 0 : Math.tan(bed * RADIAN) / Math.tan(dip * RADIAN), share = toward === 'two' ? 1 - steep : 1 + steep; if (Math.abs(share) < 0.02) return null;
		const drop = (toward === 'two' ? apart : -apart) / share; return { apart, drop, heave: dip === 90 ? 0 : Math.abs(drop) / Math.tan(dip * RADIAN), slip: Math.abs(drop) / Math.sin(dip * RADIAN) };
	}

	// ── Narrow ore ──
	// A cut across a vein, widened to the least you could mine. angle is between the vein and the core. wall is the grade beside it
	function minable({ long, angle = 90, grade, least, wall = 0 }) { const thick = long * Math.sin(angle * RADIAN), wide = Math.max(thick, least); return { thick, wide, grade: (thick * grade + (wide - thick) * wall) / wide, metal: thick * grade }; }
	// Averages for a vein: thickness by itself, and grade by metal. Averaging the grades alone is the common mistake
	const veins = list => { const thick = sum(list.map(one => one.thick)) / list.length, metal = sum(list.map(one => one.thick * one.grade)) / list.length; return { thick, metal, grade: thick ? metal / thick : 0, plain: sum(list.map(({ grade }) => grade)) / list.length }; };
	// Average grade when heavy rock is also rich: [{ long, grade, density }]
	const weighted = list => { const by = weigh => sum(list.map(one => one.grade * weigh(one))) / sum(list.map(weigh)); return { length: by(({ long }) => long), mass: by(({ long, density }) => long * density), density: sum(list.map(({ long, density }) => long * density)) / sum(list.map(({ long }) => long)) }; };

	// ── Edges, and lists side by side ──
	// Grades by distance from a contact, in steps. Below zero is outside
	function contact(rows, step) { const bins = new Map(); for (const { far, grade } of rows) { const at = far < 0 ? -Math.ceil(-far / step - 1e-9) : Math.floor(far / step + 1e-9), bin = bins.get(at) ?? { at: (at + 0.5) * step, total: 0, many: 0 }; bin.total += grade; bin.many++; bins.set(at, bin); } return [...bins.values()].map(({ at, total, many }) => ({ at, grade: total / many, many })).sort((a, b) => a.at - b.at); }
	const quantile = (sorted, share) => { const at = share * (sorted.length - 1), low = Math.floor(at); return sorted[low] + (at - low) * ((sorted[low + 1] ?? sorted[low]) - sorted[low]); };
	function matched(one, two, steps = 19) { const [a, b] = [one, two].map(list => [...list].sort((x, y) => x - y)); return Array.from({ length: steps }, (_, i) => (i + 1) / (steps + 1)).map(share => ({ share, one: quantile(a, share), two: quantile(b, share) })); }
	// Where a value would sit on a bell curve, from its place in the list (Acklam's approximation, good to 1 in a billion)
	function score(share) {
		const a = [-39.69683028665376, 220.9460984245205, -275.9285104469687, 138.357751867269, -30.66479806614716, 2.506628277459239], b = [-54.47609879822406, 161.5858368580409, -155.6989798598866, 66.80131188771972, -13.28068155288572], c = [-0.007784894002430293, -0.3223964580411365, -2.400758277161838, -2.549732539343734, 4.374664141464968, 2.938163982698783], d = [0.007784695709041462, 0.3224671290700398, 2.445134137142996, 3.754408661907416], poly = (list, x) => list.reduce((all, one) => all * x + one, 0);
		if (share < 0.02425) { const q = Math.sqrt(-2 * Math.log(share)); return poly(c, q) / poly([...d, 1], q); } if (share > 1 - 0.02425) return -score(1 - share); const q = share - 0.5, r = q * q; return poly(a, r) * q / poly([...b, 1], r);
	}
	const scores = values => [...values].sort((a, b) => a - b).map((value, i) => ({ value, score: score((i + 0.5) / values.length) }));

	// ── Kriging, further ──
	// How well a block's estimate should track the truth. slope near 1 means no bias at high and low grades. use is kriging efficiency
	function quality(samples, target, model, block) { const one = krige(samples, target, model, block); if (!one) return null; const cover = (a, b) => { const far = apart(a, b, model); return model.sill - (far <= 1e-9 ? 0 : Estimate.gamma(far, model)); }, spread = sum(samples.flatMap((a, i) => samples.map((b, j) => one.weights[i] * one.weights[j] * cover(a, b)))), own = model.sill * (1 - Estimate.evened(block, model)), both = (own + spread - one.variance) / 2; return { ...one, slope: both / spread, use: (own - one.variance) / own }; }
	// Hide each sample in turn, and estimate it from the nearest few others. way is krige, inverse or nearest
	function leave(points, { way = 'krige', model, most = 12, power = 2 }) {
		return points.map((point, i) => { const near = points.filter((_, j) => j !== i).map(other => ({ ...other, far: apart(other, point, model) })).filter(({ far }) => far > 1e-9).sort((a, b) => a.far - b.far).slice(0, most), made = way === 'nearest' ? near[0].grade : way === 'inverse' ? inverse(near, point, power, model).grade : krige(near, point, model)?.grade; return { real: point.grade, guess: made ?? null }; }).filter(({ guess }) => guess !== null);
	}
	function judged(list) { const off = list.map(({ real, guess }) => guess - real), a = stats(list.map(({ guess }) => guess)), b = stats(list.map(({ real }) => real)), both = sum(list.map(({ real, guess }) => (real - b.mean) * (guess - a.mean))) / list.length; return { bias: sum(off) / off.length, typical: Math.sqrt(sum(off.map(value => value * value)) / off.length), match: a.spread && b.spread ? both / a.spread / b.spread : 0, slope: a.spread ? both / a.spread ** 2 : 0 }; }
	// Versions of a line of grades that all pass through the holes, and are all as rough as the rock: made by adding noise with the right variogram, then kriging away the difference at the holes
	function versions(holes, { long, step, model, many, seed = 5 }) {
		const spots = Array.from({ length: Math.floor(long / step) + 1 }, (_, i) => ({ x: i * step, y: 0 })), cover = (a, b) => { const far = Math.abs(a.x - b.x); return model.sill - (far < 1e-9 ? 0 : Estimate.gamma(far, model)); }, root = []; for (let i = 0; i < spots.length; i++) { root.push([]); for (let j = 0; j <= i; j++) { const left = cover(spots[i], spots[j]) - sum(root[j].slice(0, j).map((value, k) => value * (root[i][k] ?? 0))); root[i][j] = i === j ? Math.sqrt(Math.max(1e-9, left)) : left / root[j][j]; } }
		let now = seed; const chance = () => (now = now * 48271 % 2147483647) / 2147483647, bell = () => Math.sqrt(-2 * Math.log(chance())) * Math.cos(2 * Math.PI * chance()), at = x => Math.round(x / step), weights = spots.map(spot => krige(holes.map(hole => ({ x: hole.x, y: 0, grade: hole.grade })), spot, { ...model, range: model.range }).weights), guess = spots.map((_, i) => sum(holes.map(({ grade }, k) => grade * weights[i][k])));
		return { spots: spots.map(({ x }) => x), guess, made: Array.from({ length: many }, () => { const noise = spots.map(bell), raw = spots.map((_, i) => sum(root[i].map((value, k) => value * noise[k]))); return spots.map((_, i) => guess[i] + raw[i] - sum(holes.map(({ x }, k) => raw[at(x)] * weights[i][k]))); }) };
	}

	// ── Counting ──
	// What changed between two estimates, and how much of it was tonnes, and how much grade. Each gets half of what they share
	const change = (a, b) => { const metal = ({ many, grade }) => many * grade; return { tonnes: (b.many - a.many) * (a.grade + b.grade) / 2, grade: (b.grade - a.grade) * (a.many + b.many) / 2, all: metal(b) - metal(a), before: metal(a), after: metal(b) }; };
	// Rooms of one size laid over the made-up deposit. Each is mined whole, if its average pays
	function stopes(blocks, { wide, tall: high, cut }) { const rooms = new Map(); for (const block of blocks) { const id = `${Math.floor(block.x / wide)},${Math.floor(block.y / high)}`; if (!rooms.has(id)) rooms.set(id, []); rooms.get(id).push(block); } const good = [...rooms.values()].filter(room => stats(room.map(({ grade }) => grade)).mean >= cut), picked = new Set(good.flat()); return { picked: [...picked], rooms: good.length, total: Estimate.total([...picked], -1), loose: Estimate.total(blocks, cut), poor: Estimate.total([...picked].filter(({ grade }) => grade < cut), -1).many }; }
	const bed = ({ area, thick, density, grade, got = 100 }) => { const rock = area * thick * density; return { rock, metal: rock * grade / 100, kept: rock * grade / 100 * got / 100 }; };  // area in m², grade in %
	const brine = ({ area, thick, drain, strength }) => { const litres = area * thick * drain / 100 * 1000, metal = litres * strength / 1e9; return { litres, metal, carbonate: metal * LITHIUM }; };  // strength in mg/L, metal in tonnes
	return { RADIAN, LITHIUM, implicit, signed, fill, BODY, FOLD, bodyTop, tall, body, foldTop, fold, slope, drillBody, drillFold, leaning, surface, sections, readMesh, mesh, fault, offset, minable, veins, weighted, contact, quantile, matched, score, scores, quality, leave, judged, versions, change, stopes, bed, brine };
})();
