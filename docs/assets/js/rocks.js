// Rock and layers, drawn the way geologists draw them, for any guide here. Load it after learn-parts.js and before the
// guide's figures.js, with rocks.css for the colours. Nothing here touches the page.
//   rock(points, kind)            fills any shape with a kind of rock: its colour, and small marks inside its edges
//   slab(x, y, wide, tall, kind)  the same, for a plain box
//   edgeOf, wavy                  an outline, and a worn surface
//   keep(points, a, b, c)         the part of a shape where a·x + b·y ≥ c. shift moves a shape
//   beds, column                  whole drawings. Spread them into a guide's Figures
const Rocks = (function () {
	const { clamp, path, line, text, rect, svg } = Draw;
	const NAMES = { mud: 'shale', silt: 'siltstone', sand: 'sandstone', gravel: 'conglomerate', lime: 'limestone', dolomite: 'dolomite', salt: 'salt', gypsum: 'anhydrite', coal: 'coal', till: 'till', granite: 'granite', basalt: 'basalt', gneiss: 'gneiss', schist: 'schist', tuff: 'tuff', mantle: 'mantle', water: 'water' };

	const isIn = ([x, y], points) => { let within = false; for (let i = 0, j = points.length - 1; i < points.length; j = i++) { const [a, b] = points[i], [c, d] = points[j]; if ((b > y) !== (d > y) && x < (c - a) * (y - b) / (d - b) + a) within = !within; } return within; };
	const MARKS = {
		mud: [18, 7, (x, y) => [[[x - 5, y], [x + 5, y]]]], silt: [18, 8, (x, y) => [[[x - 6, y], [x - 1, y]], [[x + 3, y], [x + 4, y]]]], sand: [11, 7, (x, y) => [[[x, y], [x + 0.9, y]]]], gravel: [17, 12, 'round'],
		lime: [24, 9, (x, y) => [[[x - 12, y - 4.5], [x + 12, y - 4.5]], [[x, y - 4.5], [x, y + 4.5]]]], dolomite: [24, 9, (x, y) => [[[x - 12, y - 4.5], [x + 12, y - 4.5]], [[x + 2, y - 4.5], [x - 2, y + 4.5]]]], salt: [13, 11, (x, y) => [[[x - 3, y], [x + 3, y]], [[x, y - 3], [x, y + 3]]]], gypsum: [14, 10, (x, y) => [[[x - 3, y + 3], [x + 3, y - 3]]]],
		coal: [400, 400, () => []], till: [17, 11, (x, y, i) => i % 3 ? [[[x, y], [x + 0.9, y]]] : [[[x - 3, y + 2], [x, y - 3], [x + 3, y + 2], [x - 3, y + 2]]]], granite: [15, 12, (x, y) => [[[x - 3, y], [x + 3, y]], [[x, y - 3], [x, y + 3]]]], basalt: [15, 11, (x, y) => [[[x - 3, y - 3], [x, y + 3], [x + 3, y - 3]]]], gneiss: [22, 8, (x, y) => [[[x - 8, y], [x - 4, y - 2.5], [x, y], [x + 4, y + 2.5], [x + 8, y]]]], schist: [20, 6, (x, y) => [[[x - 8, y], [x - 4, y - 1.6], [x, y], [x + 4, y + 1.6], [x + 8, y]]]], tuff: [16, 10, (x, y, i) => i % 2 ? [[[x, y], [x + 0.9, y]]] : [[[x - 3, y - 2], [x, y + 2], [x + 3, y - 2]]]], mantle: [400, 400, () => []], water: [400, 400, () => []],
	};
	function rock(points, kind) {
		const [wide, high, draw] = MARKS[kind], xs = points.map(([x]) => x), ys = points.map(([, y]) => y), out = [];
		if (points.length < 3) return '';
		for (let row = 0, y = Math.floor(Math.min(...ys) / high) * high + high / 2; y < Math.max(...ys); y += high, row++) for (let i = 0, x = Math.floor(Math.min(...xs) / wide) * wide + (Math.round(y / high) % 2 ? wide / 2 : 0); x < Math.max(...xs) + wide; x += wide, i++) {
			if (draw === 'round') { if ([[x - 5, y - 4], [x + 5, y - 4], [x + 5, y + 4], [x - 5, y + 4]].every(point => isIn(point, points))) out.push(`<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="5" ry="3.4" class="rock-mark"/>`); continue; }
			for (const mark of draw(x, y, i + row)) if (mark.every(point => isIn(point, points))) out.push(path(mark, 'rock-mark'));
		}
		return path(points, `rock-${kind}`, true) + out.join('');
	}
	const slab = (x, y, wide, tall, kind) => rock([[x, y], [x + wide, y], [x + wide, y + tall], [x, y + tall]], kind);
	const edgeOf = (points, name = 'rock-edge', closed = true) => path(points, name, closed);
	// The part of a shape on one side of a line, where a·x + b·y ≥ c
	function keep(points, a, b, c) {
		const out = [], far = ([x, y]) => a * x + b * y - c;
		points.forEach((point, i) => { const next = points[(i + 1) % points.length], one = far(point), two = far(next); if (one >= 0) out.push(point); if ((one > 0 && two < 0) || (one < 0 && two > 0)) out.push([point[0] + (next[0] - point[0]) * one / (one - two), point[1] + (next[1] - point[1]) * one / (one - two)]); });
		return out;
	}
	const shift = (points, x, y) => points.map(([a, b]) => [a + x, b + y]);

	const wavy = (from, to, y) => { const count = Math.max(2, Math.round((to - from) / 4)); return path(Array.from({ length: count + 1 }, (_, i) => { const x = from + (to - from) * i / count; return [x, y + Math.sin(x / 6) * 2]; }), 'worn'); };

	// beds from the bottom up: [rock, thickness, coarseness 0 to 5, sign]
	function beds({ beds: list, names = true, label = 'A stack of beds' }) {
		const total = list.reduce((sum, [, thick]) => sum + thick, 0), tall = 196, scale = tall / total, left = 8, wide = coarse => 46 + coarse * 20;
		let y = tall + 4;
		const drawn = list.map(([kind, thick, coarse, sign]) => { const high = thick * scale, top = y - high, w = wide(coarse); y = top; return slab(left, top, w, high, kind) + edgeOf([[left, top], [left + w, top], [left + w, top + high], [left, top + high]]) + (names && sign ? text(left + w + 8, top + high / 2 + 4, sign, 'at-start') : ''); }).join('');
		return svg(340, 222, `${label}, from the bottom up: ${list.map(([kind, , , sign]) => `${NAMES[kind]}${sign ? ` with ${sign}` : ''}`).join(', ')}`, drawn + text(wide(0) + left - 20, 218, 'mud', 'small') + text(wide(3) + left - 12, 218, 'sand', 'small') + text(wide(5) + left - 4, 218, 'gravel', 'small'));
	}

	// layers: [{ rock, name, thick }] from the top down
	function column({ layers, picked = -1, label = 'Layers of rock' }) {
		const total = layers.reduce((sum, { thick }) => sum + thick, 0), tall = Math.max(200, layers.length * 15), scale = tall / total, last = [];
		let y = 2;
		return svg(340, tall + 4, `${label}, from the top down: ${layers.map(({ name }) => name).join(', ')}`, layers.map(({ rock: kind, name, thick }, i) => { const top = y, high = thick * scale; y += high; const at = Math.max((last.at(-1) ?? -9) + 13, top + high / 2 + 4); last.push(Math.min(at, tall - (layers.length - 1 - i) * 13)); return slab(6, top, 78, high, kind) + edgeOf([[6, top], [84, top], [84, top + high], [6, top + high]]) + (i === picked ? rect(3, top - 1, 84, high + 2, 'picked', 3) : '') + line(86, top + high / 2, 96, last[i] - 4, 'grid') + text(100, last[i], name, `at-start${i === picked ? ' strong' : ' small'}`); }).join(''));
	}

	return { NAMES, rock, slab, edgeOf, keep, shift, wavy, beds, column };
})();
