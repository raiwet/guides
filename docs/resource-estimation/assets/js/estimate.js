// The sums: compositing, capping, declustering, variograms, kriging, cut-offs, grade and tonnage, and pits. Nothing here
// touches the page. Tested against the worked example in Isaaks and Srivastava's Applied Geostatistics (1989).
//   A model is { nugget, sill, range, shape, across, turn }. sill is all of it, nugget included. across is the range the short
//   way (the same as range if left out), and turn is the long way, in degrees clockwise from north (up). Shapes: ball
//   (spherical), curve (exponential) and bell (Gaussian). Points are { x, y, z, grade }
const Estimate = (function () {
	const OUNCE = 31.1035, POUND = 2204.62, sum = list => list.reduce((a, b) => a + b, 0);

	// ── Lists of grades ──
	function stats(values, weights = values.map(() => 1)) {
		const all = sum(weights), mean = sum(values.map((value, i) => value * weights[i])) / all, spread = Math.sqrt(sum(values.map((value, i) => weights[i] * (value - mean) ** 2)) / all), sorted = [...values].sort((a, b) => a - b), n = values.length;
		return { n, mean, spread, cv: mean ? spread / mean : 0, least: sorted[0], most: sorted[n - 1], middle: n % 2 ? sorted[(n - 1) / 2] : (sorted[n / 2 - 1] + sorted[n / 2]) / 2 };
	}
	const average = rows => sum(rows.map(({ from, to, grade }) => (to - from) * grade)) / sum(rows.map(({ from, to }) => to - from));  // weighted by length
	// Equal lengths, from samples of any length. cover is how much of each was really sampled. Ones with less than least of it are left out
	function composite(rows, long, least = 0.5) {
		const sorted = [...rows].sort((a, b) => a.from - b.from), end = sorted.at(-1).to, made = [], dropped = [];
		for (let i = 0; sorted[0].from + i * long < end - 1e-9; i++) {
			const from = sorted[0].from + i * long, to = from + long, inside = sorted.map(row => ({ from: Math.max(row.from, from), to: Math.min(row.to, to), grade: row.grade })).filter(row => row.to - row.from > 1e-9), length = sum(inside.map(row => row.to - row.from));
			if (inside.length) (length / long >= least - 1e-9 ? made : dropped).push({ from, to: Math.min(to, end), grade: average(inside), cover: length / long });
		}
		return { made, dropped };
	}
	const cap = (values, limit) => { const cut = values.map(value => Math.min(value, limit)), before = stats(values), after = stats(cut); return { cut, before, after, many: values.filter(value => value > limit).length, lost: 1 - after.mean / before.mean }; };
	// How much of the metal is in the richest samples. Parrish's rule of thumb (1997) says to think about a cap when any of these is true
	function richest(values) {
		const sorted = [...values].sort((a, b) => b - a), all = sum(sorted), n = sorted.length, ten = Math.max(1, Math.round(n / 10)), one = Math.max(1, Math.round(n / 100)), share = (from, to) => sum(sorted.slice(from, to)) / all, top = share(0, ten), next = share(ten, 2 * ten);
		return { top, next, one: share(0, one), flags: [top > 0.4, top > 2.3 * next, n >= 100 && share(0, one) > 0.1] };
	}
	// Crowded samples count less. Cells of one size are laid over the map, starting from several places, and each full cell gets an equal say
	function decluster(points, size, starts = 8) {
		const weights = points.map(() => 0);
		for (let a = 0; a < starts; a++) for (let b = 0; b < starts; b++) { const cell = points.map(({ x, y }) => `${Math.floor((x + a / starts * size) / size)},${Math.floor((y + b / starts * size) / size)}`), many = {}; for (const id of cell) many[id] = (many[id] ?? 0) + 1; const cells = Object.keys(many).length; cell.forEach((id, i) => { weights[i] += 1 / many[id] / cells / starts ** 2; }); }
		return { weights, mean: sum(points.map(({ grade }, i) => grade * weights[i])) };
	}

	// ── Variograms ──
	function gamma(far, { nugget = 0, sill, range, shape = 'ball' }) {
		if (far <= 1e-9) return 0;
		const h = far / range; return nugget + (sill - nugget) * (shape === 'ball' ? (h >= 1 ? 1 : 1.5 * h - 0.5 * h ** 3) : shape === 'curve' ? 1 - Math.exp(-3 * h) : 1 - Math.exp(-3 * h * h));
	}
	// The distance between two points, stretched so that the short way counts for more
	function apart(a, b, { range, across = range, turn = 90 }) {
		const dx = a.x - b.x, dy = a.y - b.y, dz = (a.z ?? 0) - (b.z ?? 0); if (across === range) return Math.hypot(dx, dy, dz);
		const angle = turn * Math.PI / 180, along = dx * Math.sin(angle) + dy * Math.cos(angle), side = dx * Math.cos(angle) - dy * Math.sin(angle), stretch = range / across; return Math.hypot(along, side * stretch, dz * stretch);
	}
	// Half the average squared difference, for pairs about so far apart. turn and open keep only pairs in one direction
	function pairs(points, { lag, many = 10, turn = null, open = 22.5 }) {
		const bins = Array.from({ length: many }, () => ({ far: 0, gamma: 0, count: 0 }));
		for (let i = 0; i < points.length; i++) for (let j = i + 1; j < points.length; j++) {
			const a = points[i], b = points[j], far = Math.hypot(a.x - b.x, a.y - b.y, (a.z ?? 0) - (b.z ?? 0)), at = Math.round(far / lag) - 1; if (at < 0 || at >= many) continue;
			if (turn !== null) { let off = Math.abs(Math.atan2(b.x - a.x, b.y - a.y) * 180 / Math.PI - turn) % 180; if (Math.min(off, 180 - off) > open) continue; }
			bins[at].far += far; bins[at].gamma += (a.grade - b.grade) ** 2 / 2; bins[at].count++;
		}
		return bins.filter(({ count }) => count).map(({ far, gamma, count }) => ({ far: far / count, gamma: gamma / count, count }));
	}
	// A model for those points: tries many, and keeps the closest. Bins with more pairs, and nearer ones, count for more
	function fit(bins, spread) {
		let best = null; const most = Math.max(...bins.map(({ far }) => far));
		for (let n = 0; n <= 18; n++) for (let s = 8; s <= 28; s++) for (let r = 1; r <= 40; r++) { const model = { nugget: Math.min(n, s) / 20 * spread, sill: s / 20 * spread, range: r / 40 * most * 1.25, shape: 'ball' }; const off = sum(bins.map(({ far, gamma: value, count }) => count / far * (value - gamma(far, model)) ** 2)); if (!best || off < best.off - 1e-12) best = { ...model, off }; }
		const { off, ...model } = best; return model;
	}

	// ── Filling a block ──
	function solve(matrix, right) {
		const n = right.length, rows = matrix.map((row, i) => [...row, right[i]]);
		for (let i = 0; i < n; i++) {
			let best = i; for (let j = i + 1; j < n; j++) if (Math.abs(rows[j][i]) > Math.abs(rows[best][i])) best = j;
			if (Math.abs(rows[best][i]) < 1e-12) return null; [rows[i], rows[best]] = [rows[best], rows[i]];
			for (let j = i + 1; j < n; j++) { const times = rows[j][i] / rows[i][i]; if (times) for (let k = i; k <= n; k++) rows[j][k] -= times * rows[i][k]; }
		}
		const made = Array(n).fill(0); for (let i = n - 1; i >= 0; i--) made[i] = (rows[i][n] - sum(made.map((value, k) => k > i ? value * rows[i][k] : 0))) / rows[i][i];
		return made;
	}
	const inBlock = ({ x, y, z = 0 }, { wide = 0, tall = 0, cells = 4 } = {}) => wide || tall ? Array.from({ length: cells * cells }, (_, i) => ({ x: x + ((i % cells + 0.5) / cells - 0.5) * wide, y: y + ((Math.floor(i / cells) + 0.5) / cells - 0.5) * tall, z })) : [{ x, y, z }];
	// Ordinary kriging of a point, or of a block { wide, tall, cells }. Gives null when two samples are in one place
	function krige(samples, target, model, block) {
		const spots = inBlock(target, block), like = (a, b, same) => { const far = apart(a, b, model); return model.sill - (far <= 1e-9 && same ? model.nugget ?? 0 : gamma(far, model)); }, n = samples.length;
		const matrix = samples.map(a => [...samples.map(b => like(a, b)), 1]); matrix.push([...samples.map(() => 1), 0]);
		const near = samples.map(a => sum(spots.map(spot => like(a, spot))) / spots.length), made = solve(matrix, [...near, 1]); if (!made) return null;
		const weights = made.slice(0, n), inside = sum(spots.flatMap(a => spots.map(b => like(a, b, spots.length > 1)))) / spots.length ** 2;
		return { weights, grade: sum(weights.map((weight, i) => weight * samples[i].grade)), variance: Math.max(0, inside - sum(weights.map((weight, i) => weight * near[i])) - made[n]) };
	}
	function inverse(samples, target, power = 2, model = { range: 1 }) {
		const far = samples.map(sample => apart(sample, target, model)), on = far.findIndex(value => value < 1e-9), raw = on >= 0 ? samples.map((_, i) => Number(i === on)) : far.map(value => value ** -power), all = sum(raw), weights = raw.map(value => value / all);
		return { weights, grade: sum(weights.map((weight, i) => weight * samples[i].grade)) };
	}
	const nearest = (samples, target, model = { range: 1 }) => samples.reduce((best, sample) => { const far = apart(sample, target, model); return !best || far < best.far ? { sample, far } : best; }, null);

	// ── Tonnes, metal and money ──
	const tonnes = ({ wide, long, thick, density }) => wide * long * thick * density;
	const ounces = (many, grade) => many * grade / OUNCE, pounds = (many, percent) => many * percent / 100 * POUND;
	// What a tonne at grade 1 is worth to the mine, and the grade that pays the costs. metal is oz (g/t) or lb (%)
	function cutoff({ price, metal = 'oz', recovery, paid = 100, royalty = 0, mining = 0, milling, other = 0 }) {
		const worth = price * (metal === 'oz' ? 1 / OUNCE : POUND / 100) * recovery / 100 * paid / 100 * (1 - royalty / 100); return { worth, marginal: (milling + other) / worth, full: (mining + milling + other) / worth };
	}
	// Extra rock that comes along, and ore left behind. extra is tonnes of waste for each 100 of ore
	const diluted = ({ many, grade, extra, waste = 0, lost = 0 }) => { const kept = many * (1 - lost / 100), added = kept * extra / 100; return { many: kept + added, grade: (kept * grade + added * waste) / (kept + added), metal: (kept * grade + added * waste) / (many * grade) }; };

	const erf = x => { const t = 1 / (1 + 0.3275911 * Math.abs(x)), y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x); return x < 0 ? -y : y; };
	const normal = x => 0.5 * (1 + erf(x / Math.SQRT2));
	// Above a cut-off, for grades with a long tail (lognormal): the share of tonnes and metal, and the grade. even is how much of the spread blocks lose
	function above({ mean, cv, cut, even = 0 }) {
		if (!(cut > 0)) return { tonnes: 1, metal: 1, grade: mean }; const spread = Math.sqrt(Math.log(1 + cv * cv * (1 - even))); if (spread < 1e-6) return mean >= cut ? { tonnes: 1, metal: 1, grade: mean } : { tonnes: 0, metal: 0, grade: 0 };
		const at = Math.log(mean / cut) / spread, share = normal(at - spread / 2), metal = normal(at + spread / 2); return { tonnes: share, metal, grade: share > 1e-6 ? mean * metal / share : 0 };
	}
	// How much of the spread a block evens out: 0 for a point, near 1 for a huge one
	function evened(block, model) { const spots = inBlock({ x: 0, y: 0 }, { cells: 6, ...block }); return sum(spots.flatMap(a => spots.map(b => a === b ? model.nugget ?? 0 : gamma(apart(a, b, model), model)))) / spots.length ** 2 / model.sill; }
	// How far out a month, a quarter and a year of mining could be (90% of the time, as a share of the grade), with holes on a square grid
	function spacing({ gap, wide, long, model, cv }) {
		const holes = []; for (let i = -2.5; i <= 2.5; i++) for (let j = -2.5; j <= 2.5; j++) holes.push({ x: i * gap, y: j * gap, grade: 1 });
		const found = krige(holes, { x: 0, y: 0 }, { ...model, nugget: (model.nugget ?? 0) * cv * cv, sill: cv * cv }, { wide, tall: long, cells: 6 }), off = months => 1.645 * Math.sqrt(found.variance / months); return { month: off(1), quarter: off(3), year: off(12) };
	}

	// ── A made-up gold deposit ──
	// A section 400 m across and 200 m deep, seen from the side. Its real grades are known every 5 m, which nobody ever gets to
	// know about a real one. So the lessons can drill it, estimate it, and see how far off they were. x goes across and y goes down
	const STEP = 5, WIDE = 80, DEEP = 40, BLOCK = 10, DENSITY = 2.7, WASTE = 0.05, MODEL = { nugget: 0.25, sill: 1, range: 130, across: 42, turn: 90, shape: 'ball' }, kept = {}, keep = (id, make) => kept[id] ??= make();
	const middle = x => 82 + 13 * Math.sin(x / 75 + 0.6), half = x => 25 + 9 * Math.sin(x / 48 + 2.2), isOre = ({ x, y }) => Math.abs(y - middle(x)) <= half(x), index = (i, j) => j * WIDE + i;
	const truth = () => keep('truth', () => {
		let seed = 20261224; const chance = () => (seed = seed * 48271 % 2147483647) / 2147483647, bell = () => Math.sqrt(-2 * Math.log(chance())) * Math.cos(2 * Math.PI * chance()), I = 14, J = 5, across = WIDE + 2 * I, noise = Array.from({ length: across * (DEEP + 2 * J) }, bell), kernel = [];
		for (let i = -I; i <= I; i++) for (let j = -J; j <= J; j++) { const far = (i / (I - 1)) ** 2 + (j / (J - 0.8)) ** 2; if (far <= 1) kernel.push([i, j, Math.sqrt(1 - far)]); }  // a dome, moved over noise, gives rock that's alike nearby
		const size = Math.sqrt(sum(kernel.map(([, , weight]) => weight ** 2))), raw = Array.from({ length: WIDE * DEEP }, (_, at) => { const i = at % WIDE, j = Math.floor(at / WIDE); return Math.sqrt(0.75) * sum(kernel.map(([a, b, weight]) => weight * noise[(j + J + b) * across + i + I + a])) / size + Math.sqrt(0.25) * bell(); });
		const spots = raw.map((score, at) => ({ x: (at % WIDE + 0.5) * STEP, y: (Math.floor(at / WIDE) + 0.5) * STEP, score })), inside = stats(spots.filter(isOre).map(({ score }) => score));
		return spots.map(spot => { const ore = isOre(spot), score = (spot.score - inside.mean) / inside.spread; return { ...spot, score, ore, grade: ore ? 1.15 * Math.exp(0.85 * score - 0.36) : WASTE * Math.exp(0.5 * spot.score) }; });
	});
	const drill = gap => keep(`drill${gap}`, () => { const holes = []; for (let x = gap / 2; x < WIDE * STEP; x += gap) holes.push(Math.min(WIDE - 1, Math.floor(x / STEP))); return holes.flatMap(i => Array.from({ length: DEEP }, (_, j) => ({ ...truth()[index(i, j)], hole: i }))); });
	const blocks = (size = BLOCK) => keep(`blocks${size}`, () => { const n = size / STEP, all = []; for (let j = 0; j < DEEP / n; j++) for (let i = 0; i < WIDE / n; i++) { const spots = []; for (let a = 0; a < n; a++) for (let b = 0; b < n; b++) spots.push(truth()[index(i * n + a, j * n + b)]); all.push({ i, j, x: (i + 0.5) * size, y: (j + 0.5) * size, size, ore: spots.filter(({ ore }) => ore).length * 2 >= spots.length, grade: stats(spots.map(({ grade }) => grade)).mean }); } return all; });
	// The nearest few samples, with no more than each from one hole
	function close(samples, target, { most = 12, each = 3 } = {}) { const many = {}, picked = []; for (const { sample, far } of samples.map(sample => ({ sample, far: apart(sample, target, MODEL) })).sort((a, b) => a.far - b.far)) { if ((many[sample.hole] ?? 0) >= each) continue; many[sample.hole] = (many[sample.hole] ?? 0) + 1; picked.push({ ...sample, far }); if (picked.length >= most) break; } return picked; }
	// The deposit as estimated from holes gap apart. way: polygon, inverse or krige. walls: whether ore and waste are kept apart
	function estimate({ gap, way = 'krige', walls = true, most = 12, size = BLOCK }) {
		return keep(`${gap}${way}${walls}${most}-${size}`, () => { const samples = drill(gap), ore = samples.filter(sample => sample.ore); return blocks(size).map(block => {
			if (walls && !block.ore) return { ...block, real: block.grade, grade: WASTE, far: Infinity, holes: 0 }; const near = close(walls ? ore : samples, block, { most }), grade = way === 'polygon' ? near[0].grade : way === 'inverse' ? inverse(near, block, 2, MODEL).grade : krige(near, block, { ...MODEL, nugget: MODEL.nugget }, { wide: size, tall: size, cells: 2 }).grade;
			return { ...block, real: block.grade, grade: Math.max(0, grade), far: near[0].far, holes: new Set(near.filter(({ far }) => far <= MODEL.range).map(({ hole }) => hole)).size }; }); });
	}
	// Tonnes and grade above a cut-off, in a slice 1 m thick
	function total(all, cut, by = 'grade') { const good = all.filter(block => block[by] >= cut), each = good.map(({ size }) => size * size * DENSITY), many = sum(each); return { many, grade: many ? sum(good.map((block, i) => block[by] * each[i])) / many : 0, metal: sum(good.map((block, i) => block[by] * each[i])) }; }
	// The pit that makes the most money, with walls at 45 degrees (Lerchs and Grossmann's method for a section, 1965). Gives how many blocks deep it is in each column
	function pit(all, { price, recovery = 90, mining = 4, milling = 22 }) {
		const across = Math.max(...all.map(({ i }) => i)) + 1, down = Math.max(...all.map(({ j }) => j)) + 1, worth = price / OUNCE * recovery / 100, cut = milling / worth, value = all.map(({ grade, size }) => size * size * DENSITY * (Math.max(0, grade * worth - milling) - mining)), best = [], from = [];
		for (let i = 0; i <= across; i++) { best.push([]); from.push([]); let column = 0; for (let j = 0; j <= down; j++) { if (j && i < across) column += value[(j - 1) * across + i]; if (!i) { best[i][j] = j ? (j === 1 ? column : -Infinity) : 0; from[i][j] = 0; continue; } let pick = -1; for (const k of [j - 1, j, j + 1]) if (k >= 0 && k <= down && best[i - 1][k] > (pick < 0 ? -Infinity : best[i - 1][pick])) pick = k; best[i][j] = i === across && j ? -Infinity : (pick < 0 ? -Infinity : best[i - 1][pick]) + column; from[i][j] = pick; } }
		const deep = Array(across).fill(0); for (let i = across, j = 0; i > 0; i--) { j = from[i][j]; deep[i - 1] = j; }
		const inside = all.filter(({ i, j }) => j < deep[i]), ore = total(inside, cut), rock = sum(inside.map(({ size }) => size * size * DENSITY)); return { deep, cut, ore, waste: rock - ore.many, made: best[across][0] };
	}
	return { OUNCE, POUND, sum, stats, average, composite, cap, richest, decluster, gamma, apart, pairs, fit, solve, krige, inverse, nearest, tonnes, ounces, pounds, cutoff, diluted, normal, above, evened, spacing, STEP, WIDE, DEEP, BLOCK, DENSITY, MODEL, middle, half, isOre, truth, drill, blocks, estimate, total, pit };
})();
