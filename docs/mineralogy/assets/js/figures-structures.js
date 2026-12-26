// More drawings: how crystals are built, X-ray patterns, triangles, and light in a crystal. They join the ones in figures.js.
//   net        a crystal class: where every face goes that must come with one face, on a stereonet
//   stereo     where a crystal's faces point, on a stereogram, with the ones in a zone picked out
//   lattice    one cell, with a dot for every point
//   plane      a plane through a cell, from its indices
//   pattern    an X-ray pattern
//   sheets     sheet silicates from the side
//   triangle   where a mineral plots between three pure recipes
//   oval       the slice through the indicatrix that you're looking at, and its two indices
//   plate      a grain with the plate in, pointing both ways
Object.assign(Figures, (function () {
	const { fixed, path, line, text, rect, dot, svg, clamp, say, radians } = Figures.parts, { CLASSES, LATTICES, SHEETS, TRIANGLES, POWDERS, written } = Structures;

	function net({ symbol }) {
		const { made, system } = CLASSES.find(one => one.symbol === symbol), wide = 260, middle = 130, size = 112, way = system === 'Cubic' ? [0.36, 0.2, 0.91] : [0.45, 0.13, 0.88], long = Math.hypot(...way), all = Crystals.form(made, way.map(value => value / long));
		// Seen from above: a dot is a face on top, and a ring is one underneath
		const place = ([x, y, z]) => { const out = Math.SQRT2 * Math.sin(Math.acos(clamp(Math.abs(z), 0, 1)) / 2) * size, flat = Math.hypot(x, y) || 1; return [middle + x / flat * out, middle - y / flat * out]; };
		return svg(wide, wide, `Class ${symbol}: ${all.length} faces that must come together`, `<circle cx="${middle}" cy="${middle}" r="${size}" class="net-edge"/>` + [0, 45, 90, 135].map(at => line(middle - size * Math.cos(radians(at)), middle - size * Math.sin(radians(at)), middle + size * Math.cos(radians(at)), middle + size * Math.sin(radians(at)), 'net-line')).join('')
			+ all.filter(([, , z]) => z < 0).map(point => dot(...place(point), 'net-under', 8.5)).join('') + all.filter(([, , z]) => z >= 0).map(point => dot(...place(point), 'net-over', 4.8)).join(''));
	}

	// faces: [{ index, picked }]. Each is a dot where the line square to it leaves the upper half. circle is a zone's direction
	function stereo({ cell, faces, circle }) {
		const wide = 300, middle = 150, size = 122, flat = ([x, y, z]) => { const out = size * Math.tan(Math.acos(clamp(z, -1, 1)) / 2), long = Math.hypot(x, y) || 1; return [middle + y / long * out, middle + x / long * out]; };
		const spots = faces.map(({ index, picked }) => { const way = Crystals.facing(cell, index), up = way[2] < -1e-9 ? way.map(value => -value) : way; return { at: flat(up), name: Structures.indexed(index), picked, isUnder: way[2] < -1e-9 }; }).filter(({ isUnder }) => !isUnder);
		let arc = '';
		if (circle) {
			const [a, b, c] = Crystals.edges(cell), axis = [0, 1, 2].map(i => circle[0] * a[i] + circle[1] * b[i] + circle[2] * c[i]), long = Math.hypot(...axis), [x, y, z] = axis.map(value => value / long), one = Math.hypot(x, y) > 1e-6 ? [-y / Math.hypot(x, y), x / Math.hypot(x, y), 0] : [1, 0, 0], other = [y * one[2] - z * one[1], z * one[0] - x * one[2], x * one[1] - y * one[0]], sign = other[2] < 0 ? -1 : 1;
			arc = path(Array.from({ length: 61 }, (_, i) => { const turn = Math.PI * i / 60 * (Math.abs(other[2]) < 1e-6 ? 2 : 1); return flat(one.map((value, j) => value * Math.cos(turn) + sign * other[j] * Math.sin(turn))); }), 'series look-second');
		}
		return svg(wide, wide, `A stereogram of ${spots.length} faces: ${spots.map(({ name }) => name).join(', ')}`, `<circle cx="${middle}" cy="${middle}" r="${size}" class="net-edge"/>` + line(middle - size, middle, middle + size, middle, 'net-line') + line(middle, middle - size, middle, middle + size, 'net-line') + arc
			+ spots.map(({ at: [x, y], name, picked }) => dot(x, y, picked ? 'spot fill-second' : 'spot fill-main', 6) + text(clamp(x, 16, wide - 16), y > 40 ? y - 10 : y + 20, name, `over${picked ? ' marker-name' : ''}`)).join(''));
	}

	// Corners of a cell, turned and seen from a little above
	function seen(cell, size, turn = 24, tip = 14, sides = Crystals.edges(cell)) {
		const [a, b, c] = sides, [ct, st, cp, sp] = [Math.cos(radians(turn)), Math.sin(radians(turn)), Math.cos(radians(tip)), Math.sin(radians(tip))], at = (u, v, w) => { const [x, y, z] = [0, 1, 2].map(i => (u - 0.5) * a[i] + (v - 0.5) * b[i] + (w - 0.5) * c[i]), across = y * ct + x * st, near = x * ct - y * st; return [170 + across * size, 125 - (z * cp - near * sp) * size]; };
		return at;
	}
	const EDGES = [[0, 0, 0, 1, 0, 0], [0, 0, 0, 0, 1, 0], [0, 0, 0, 0, 0, 1], [1, 0, 0, 1, 1, 0], [1, 0, 0, 1, 0, 1], [0, 1, 0, 1, 1, 0], [0, 1, 0, 0, 1, 1], [0, 0, 1, 1, 0, 1], [0, 0, 1, 0, 1, 1], [1, 1, 0, 1, 1, 1], [1, 0, 1, 1, 1, 1], [0, 1, 1, 1, 1, 1]];
	const hidden = ([u, v, w, x, y, z]) => u === 0 && x === 0 && (v === 0 && y === 0 || w === 0 && z === 0) || v === 0 && y === 0 && w === 0 && z === 0;
	const frame = at => EDGES.map(edge => line(...at(...edge.slice(0, 3)), ...at(...edge.slice(3)), hidden(edge) ? 'cell-hidden' : 'cell-edge')).join('');
	const CORNERS = [0, 1].flatMap(u => [0, 1].flatMap(v => [0, 1].map(w => [u, v, w])));
	function lattice({ which }) {
		const [name, system, cell, centring] = LATTICES[which], at = which === 'hR' ? seen(cell, 88, 10, 12, [0, 120, 240].map(way => [0.679 * Math.cos(radians(way)), 0.679 * Math.sin(radians(way)), 0.734])) : seen(cell, 118), extra = { P: [], I: [[0.5, 0.5, 0.5]], C: [[0.5, 0.5, 0], [0.5, 0.5, 1]], F: [[0.5, 0.5, 0], [0.5, 0.5, 1], [0.5, 0, 0.5], [0.5, 1, 0.5], [0, 0.5, 0.5], [1, 0.5, 0.5]] }[centring];
		return svg(340, 250, `${name} ${system.toLowerCase()} cell`, frame(at) + CORNERS.map(point => dot(...at(...point), 'lattice-corner', 8)).join('') + extra.map(point => dot(...at(...point), 'lattice-extra', 8)).join(''));
	}

	// Where hx + ky + lz = 1 cuts the cell. A minus index counts from the far side
	function plane({ index }) {
		const at = seen([1, 1, 1, 90, 90, 90], 140, 28, 16), far = 1 + index.reduce((sum, value) => sum + Math.min(0, value), 0), of = point => point.reduce((sum, value, i) => sum + value * index[i], 0) - far, hits = [];
		for (const edge of EDGES) { const one = edge.slice(0, 3), other = edge.slice(3), a = of(one), b = of(other); for (const [value, point] of [[a, one], [b, other]]) if (Math.abs(value) < 1e-9) hits.push(point); if (a * b < -1e-12) { const part = a / (a - b); hits.push(one.map((value, i) => value + (other[i] - value) * part)); } }
		const points = hits.filter((point, i) => hits.findIndex(other => Math.hypot(...other.map((value, j) => value - point[j])) < 1e-6) === i).map(point => at(...point)), middle = [0, 1].map(i => points.reduce((sum, point) => sum + point[i], 0) / (points.length || 1));
		points.sort((a, b) => Math.atan2(a[1] - middle[1], a[0] - middle[0]) - Math.atan2(b[1] - middle[1], b[0] - middle[0]));
		const start = index.map(value => value < 0 ? 1 : 0), name = (point, words) => { const [x, y] = at(...point); return text(x, y, words, 'cell-name'); };
		return svg(340, 250, `The plane ${index.join(' ')} through a cell`, frame(at) + (points.length > 2 ? path(points, 'cell-plane', true) : '') + dot(...at(...start), 'spot', 6) + name([1.16, 0, -0.04], 'a') + name([0, 1.12, 0], 'b') + name([0, 0, 1.08], 'c'));
	}

	// lines: [[angle, how strong, look]]. Draws narrow peaks on a little noise
	function pattern({ lines, from = 5, to = 65, marks = [] }) {
		const wide = 340, tall = 212, floor = 168, X = value => 12 + (value - from) / (to - from) * (wide - 24), peak = lines.filter(([angle]) => angle && angle > from && angle < to), high = Math.max(1, ...peak.map(([, strong]) => strong)), points = [];
		for (let i = 0; i <= 660; i++) { const at = from + (to - from) * i / 660, height = peak.reduce((sum, [angle, strong]) => sum + strong / (1 + ((at - angle) / 0.13) ** 2) ** 1.6, 0) / high * 138; points.push([X(at), floor - 3 - Math.min(146, height) - Math.abs(Math.sin(i * 1.9) + Math.sin(i * 0.7)) * 0.7]); }
		return svg(wide, tall, `An X-ray pattern with peaks at ${peak.map(([angle]) => angle.toFixed(1)).join(', ')} degrees`, [10, 20, 30, 40, 50, 60].filter(value => value > from && value < to).map(value => line(X(value), floor, X(value), floor + 5, 'ground') + text(X(value), floor + 18, value, 'axis-name')).join('') + marks.map(([angle, name]) => line(X(angle), 14, X(angle), floor, 'marker') + text(clamp(X(angle), 30, wide - 30), 11, name, 'measure-name')).join('') + line(12, floor, wide - 12, floor, 'ground') + path(points, 'trace') + text(wide / 2, tall - 1, '2θ, degrees', 'axis-name'));
	}

	function sheets({ which, swollen = 0 }) {
		const { name, stack, between, spacing } = SHEETS[which], wide = 340, high = { T: 20, O: 16 }, gap = between === 'O' ? 26 : between === '' ? 8 : between === 'water' ? 26 + swollen * 12 : between === 'Mg, water' ? 28 : 16, one = stack.reduce((sum, kind) => sum + high[kind], 0) + gap, many = Math.min(3, Math.floor(196 / one)), left = 26, right = 250;
		const row = (y, kind, isUp) => kind === 'O' ? rect(left, y, right - left, high.O, 'octahedra', 2) + Array.from({ length: 8 }, (_, i) => line(left + 14 + i * 28, y, left + 28 + i * 28 - 14, y + high.O, 'octahedra-line')).join('') : Array.from({ length: 8 }, (_, i) => { const x = left + i * 28; return path(isUp ? [[x, y + high.T], [x + 28, y + high.T], [x + 14, y]] : [[x, y], [x + 28, y], [x + 14, y + high.T]], 'silica', true); }).join('');
		let y = 14, drawn = '';
		for (let i = 0; i < many; i++) {
			stack.forEach((kind, j) => { drawn += row(y, kind, stack[j + 1] === 'O'); y += high[kind]; });
			if (between === 'O') drawn += row(y + 5, 'O'); else if (between === 'K' || between === 'some K') for (let j = 0; j < 8; j++) { if (between === 'K' || j % 3) drawn += dot(left + 14 + j * 28, y + gap / 2, 'potassium', 6); } else if (between) for (let j = 0; j < 15; j++) drawn += dot(left + 10 + j * 14.5, y + gap / 2 + (j % 2 ? 5 : -5), j % 5 === 2 ? 'potassium' : 'water-dot', j % 5 === 2 ? 5 : 3.6);
			y += gap;
		}
		const thick = swollen ? spacing[1] : spacing[0];
		return svg(wide, 224, `${name}, from the side. One repeat is ${thick} angstroms`, drawn + line(264, 14, 264, 14 + one, 'measure') + line(258, 14, 270, 14, 'measure') + line(258, 14 + one, 270, 14 + one, 'measure') + text(274, 14 + one / 2 + 5, `${thick} Å`, 'measure-name at-start'));
	}

	// dots: [{ share: [top, left, right], name }]
	function triangle({ which, dots = [], names = true }) {
		const { corners, short, ticks, names: fields } = TRIANGLES[which], wide = 340, side = 268, left = 36, floor = 262, rise = side * Math.sqrt(3) / 2, isHalf = which === 'pyroxene', at = ([top, one, other]) => { const all = top + one + other || 1; return [left + side * (other + top / 2) / all, floor - rise * top / all]; };
		// Pyroxenes stop at half: more calcium than that isn't a pyroxene
		const edge = isHalf ? [at([50, 50, 0]), at([50, 0, 50]), at([0, 0, 100]), at([0, 100, 0])] : [at([100, 0, 0]), at([0, 0, 100]), at([0, 100, 0])], across = (a, b, name = 'field-line') => line(...at(a), ...at(b), name);
		const lines = isHalf ? across([45, 55, 0], [45, 0, 55]) + across([20, 80, 0], [20, 0, 80]) + across([5, 95, 0], [5, 0, 95]) : ticks.map(([value]) => { const [x, y] = at([0, 100 - value, value]); return line(x, y, x - 4 + value * 0.05, y - 16, 'field-line'); }).join('') + path([at([10, 90, 0]), at([10, 70, 20]), at([4, 0, 96])], 'field-line') + path([at([37, 63, 0]), at([90, 5, 5]), at([95, 0, 5])], 'field-line') + path([at([10, 90, 0]), at([30, 66, 4])], 'cell-hidden');
		const drop = isHalf ? at([50, 50, 0])[1] - 26 : 0, view = isHalf ? 300 - drop : 300;
		return `<svg viewBox="0 ${fixed(drop)} ${wide} ${fixed(view)}" role="img" aria-label="A triangle of ${corners.join(', ').toLowerCase()}">${path(edge, 'triangle-edge', true)}${lines}${names ? fields.map(([name, ...share]) => { const [x, y] = at(share); return text(x, y + 4, name, 'triangle-name'); }).join('') : ''}${dots.map(({ share, name }) => { const [x, y] = at(share); return dot(x, y, 'spot fill-second', 8) + (name ? text(x, y - 13, name, 'measure-name') : ''); }).join('')}${names ? isHalf ? text(left + side / 2, floor + 18, 'Orthopyroxene', 'triangle-name') + text(left + side / 2, at([50, 25, 25])[1] - 8, 'Diopside to hedenbergite', 'triangle-name') : text(left + side / 2, floor + 18, 'Plagioclase', 'triangle-name') + text(at([60, 40, 0])[0] - 8, at([60, 40, 0])[1], 'K-feldspar', 'triangle-name at-end') : ''}${text(left - 6, floor + 20, short[1], 'corner-name')}${text(left + side + 6, floor + 20, short[2], 'corner-name')}${isHalf ? '' : text(left + side / 2, floor - rise - 9, short[0], 'corner-name')}</svg>`;
	}

	// The slice of the indicatrix across the way you're looking, stretched so you can see it
	function oval({ omega, epsilon, off }) {
		const other = Optics.section(omega, epsilon, off), grow = value => 74 + (value - omega) * 300, [across, up] = [grow(omega), grow(other)], late = Math.abs(other - omega);
		return svg(340, 230, `The slice you see: ${omega.toFixed(3)} across and ${other.toFixed(3)} up`, `<ellipse cx="120" cy="115" rx="${fixed(across)}" ry="${fixed(up)}" class="oval"/>` + line(120 - across, 115, 120 + across, 115, 'measure') + line(120, 115 - up, 120, 115 + up, 'oval-line') + text(120 + across + 6, 119, omega.toFixed(3), 'measure-name at-start') + text(120, 115 - up - 7, other.toFixed(3), 'oval-name') + `<rect x="256" y="66" width="64" height="98" rx="10" style="fill:${Optics.css(Optics.colour(Optics.retardation(late)))}" class="swatch"/>` + text(288, 184, 'Crossed', 'axis-name'));
	}

	// Long grains, one lying up to the right and one up to the left. The plate's slow direction is up to the right
	function plate({ late, isLongSlow, isIn }) {
		const wide = 340, paint = value => Optics.css(Optics.colour(Math.abs(value))), up = isIn ? 551 : 0, sign = isLongSlow ? 1 : -1, one = (cx, degrees, value) => `<g transform="translate(${cx} 92) rotate(${degrees})"><rect x="-62" y="-17" width="124" height="34" rx="6" style="fill:${paint(value)}" class="swatch"/></g>`;
		return svg(wide, 204, `Two long grains, ${isIn ? 'with the plate in' : 'crossed'}`, `<rect x="6" y="6" width="328" height="172" rx="12" style="fill:${paint(up)}"/>` + one(92, -45, isIn ? up + sign * late : late) + one(248, 45, isIn ? up - sign * late : late) + (isIn ? line(296, 40, 322, 14, 'plate-arrow') + path([[311, 14], [322, 14], [322, 25]], 'plate-arrow') : '') + text(92, 197, 'Up to the right', 'axis-name') + text(248, 197, 'Up to the left', 'axis-name'));
	}

	return { net, stereo, lattice, plane, pattern, sheets, triangle, oval, plate };
})());
