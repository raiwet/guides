// The drawings, as SVG. Nothing here touches the page. Colours are classes, in learn-parts.css.
//   graph, bars, ladder   from the shared Draw
//   hundred    a hundred squares, some filled in
//   scales     a balance, with x on one side
//   triangle   a right triangle, or any other, with its sides and angles written on
//   growing    a square and a cube, beside bigger ones
//   grids      matrices in a row, with signs between, and some boxes picked out
//   moved      a flag and a grid, before and after a matrix moves them
const Figures = (function () {
	const { fixed, clamp, path, line, text, rect, dot, svg, say, figures } = Draw;

	function hundred({ share }) {
		const size = 20, gap = 2, wide = 10 * (size + gap), left = (340 - wide) / 2;
		return svg(340, wide + 4, `${share} squares of a hundred are filled in`, Array.from({ length: 100 }, (_, i) => rect(left + i % 10 * (size + gap), 2 + Math.floor(i / 10) * (size + gap), size, size, i < share ? 'fill-main' : 'fill-faint', 4)).join(''));
	}

	// left and right are what's on each side: { boxes: how many x, ones: how many 1s }. tilt from -1 to 1
	function scales({ left, right, tilt = 0 }) {
		const middle = 170, high = 40, drop = tilt * 14, pan = (x, y, { boxes, ones }) => {
			const all = [...Array(boxes).fill('x'), ...Array(ones).fill('1')], each = 6;
			return line(x, y, x - 56, y + 104, 'axis') + line(x, y, x + 56, y + 104, 'axis') + rect(x - 68, y + 104, 136, 7, 'fill-soft', 3.5)
				+ all.map((name, i) => { const row = Math.floor(i / each), inRow = Math.min(each, all.length - row * each), at = x + (i % each - (inRow - 1) / 2) * 21, up = y + 83 - row * 21; return rect(at - 9.5, up, 19, 19, name === 'x' ? 'fill-main' : 'fill-second', name === 'x' ? 4 : 9.5) + text(at, up + 14, name, 'on-colour'); }).join('');
		};
		return svg(340, 190, `A balance with ${left.boxes} x and ${left.ones} on the left, and ${right.boxes} x and ${right.ones} on the right`, line(middle, high, middle, 178, 'series look-faint') + line(130, 180, 210, 180, 'series look-faint') + line(80, high + drop, 260, high - drop, 'series look-text') + dot(middle, high, 'fill-main', 6) + pan(80, high + drop, left) + pan(260, high - drop, right));
	}

	// sides [a, b, c] and angles [A, B, C]: each angle is across from its side. names says what to write on each
	function triangle({ sides, angles, names = [], corners = [], square = false }) {
		const [a, b, c] = sides, [A] = angles, tip = [b * Maths.cos(A), b * Maths.sin(A)], points = [[0, 0], [c, 0], tip], low = Math.min(...points.map(([x]) => x)), wide = Math.max(...points.map(([x]) => x)) - low, scale = Math.min(230 / wide, 170 / tip[1]), left = 170 - wide * scale / 2, bottom = 26 + tip[1] * scale;
		const at = points.map(([x, y]) => [left + (x - low) * scale, bottom - y * scale]), centre = [0, 1].map(i => (at[0][i] + at[1][i] + at[2][i]) / 3);
		const beside = (one, two, name) => { const x = (one[0] + two[0]) / 2, y = (one[1] + two[1]) / 2, away = Math.hypot(x - centre[0], y - centre[1]) || 1; return text(x + (x - centre[0]) / away * 20, y + (y - centre[1]) / away * 15 + 4, name, 'strong'); };
		const inside = (corner, name) => { const away = Math.hypot(centre[0] - corner[0], centre[1] - corner[1]) || 1, far = Math.min(36, away * 0.6); return text(corner[0] + (centre[0] - corner[0]) / away * far, corner[1] + (centre[1] - corner[1]) / away * far + 4, name, 'small over'); };
		return svg(340, bottom + 30, `A triangle with sides ${sides.map(side => say(side)).join(', ')} and angles ${angles.map(angle => say(angle)).join(', ')} degrees`, path(at, 'fill-soft', true) + path(at, 'series look-main', true)
			+ (square ? path([[at[1][0] - 13, at[1][1]], [at[1][0] - 13, at[1][1] - 13], [at[1][0], at[1][1] - 13]], 'outline') : '')
			+ beside(at[1], at[2], names[0] ?? '') + beside(at[0], at[2], names[1] ?? '') + beside(at[0], at[1], names[2] ?? '') + corners.map((name, i) => name ? inside(at[i], name) : '').join(''));
	}

	function growing({ times }) {
		const one = 22, big = one * times, slant = 0.42, cube = (x, y, size, look) => { const s = size * slant; return path([[x, y], [x + s, y - s], [x + size + s, y - s], [x + size, y]], 'fill-faint', true) + path([[x + size, y], [x + size + s, y - s], [x + size + s, y + size - s], [x + size, y + size]], 'fill-soft', true) + rect(x, y, size, size, look) + path([[x, y], [x + s, y - s], [x + size + s, y - s], [x + size + s, y + size - s], [x + size, y + size]], 'outline') + line(x + size, y, x + size + s, y - s, 'outline'); };
		const bottom = 176;
		return svg(340, 200, `A cube, and one ${say(times)} times as wide`, cube(38, bottom - one, one, 'fill-main') + cube(140, bottom - big, big, 'fill-main') + text(38 + one / 2 + 4, 194, '1 wide') + text(140 + big / 2, 194, `${say(times)} wide`));
	}

	// parts: a matrix ({ rows, picked: [[row, column]], also: [[row, column]], bar: a line before this column }), or a sign to put between
	function grids({ parts, label = 'Matrices' }) {
		const high = 34, longest = Math.max(...parts.flatMap(part => part.rows ? part.rows.flat() : []).map(value => String(typeof value === 'number' ? say(value) : value).length)), cell = longest > 3 ? 48 : high, tall = Math.max(...parts.map(part => part.rows ? part.rows.length : 0)) * high, wides = parts.map(part => part.rows ? part.rows[0].length * cell + 18 : 24), all = wides.reduce((sum, wide) => sum + wide, 0), scale = Math.min(1, 336 / all), wide = 340 / scale, has = (list = [], i, j) => list.some(([a, b]) => a === i && b === j);
		let x = (wide - all) / 2;
		return `<svg viewBox="0 0 ${fixed(wide)} ${fixed(tall + 16)}" role="img" aria-label="${Draw.safe(`${label}: ${parts.map(part => part.rows ? part.rows.map(row => row.map(value => typeof value === 'number' ? say(value) : value).join(' ')).join('; ') : part).join(' ')}`)}">${parts.map((part, k) => {
			const left = x; x += wides[k];
			if (!part.rows) return text(left + 12, tall / 2 + 13, part, 'strong matrix-sign');
			const { rows, picked, also, bar } = part, deep = rows.length * high, top = 8 + (tall - deep) / 2, right = left + wides[k] - 4;
			return path([[left + 9, top], [left + 4, top], [left + 4, top + deep], [left + 9, top + deep]], 'outline') + path([[right - 5, top], [right, top], [right, top + deep], [right - 5, top + deep]], 'outline') + (bar ? line(left + 9 + bar * cell, top, left + 9 + bar * cell, top + deep, 'axis') : '')
				+ rows.map((row, i) => row.map((value, j) => { const at = [left + 9 + j * cell, top + i * high], look = has(picked, i, j) ? 'fill-main' : has(also, i, j) ? 'fill-second' : ''; return (look ? rect(at[0] + 2, at[1] + 2, cell - 4, high - 4, look, 6) : '') + text(at[0] + cell / 2, at[1] + high / 2 + 5, typeof value === 'number' ? say(value) : value, `matrix-number ${look ? 'on-colour' : 'strong'}`); }).join('')).join('');
		}).join('')}</svg>`;
	}

	// [[a, b], [c, d]] moves the flag. ways: extra arrows, [{ way: [x, y], look }], drawn where they end up
	function moved({ rows, span }) {
		const by = ([x, y]) => [rows[0][0] * x + rows[0][1] * y, rows[1][0] * x + rows[1][1] * y], flag = [[0, 0], [0, 2], [1.2, 2], [1.2, 1.2], [0.4, 1.2], [0.4, 0]], unit = [[0, 0], [1, 0], [1, 1], [0, 1]], far = Math.max(...[...flag, ...unit].map(by).flat().map(Math.abs));
		span ??= far <= 4 ? 4 : Math.ceil(far) + 1;  // room for all of it
		const thread = (from, to) => ({ points: Array.from({ length: 241 }, (_, i) => by([from[0] + (to[0] - from[0]) * i / 240, from[1] + (to[1] - from[1]) * i / 240])).filter(([x, y]) => Math.abs(x) <= span && Math.abs(y) <= span), look: 'look-faint thin' }), threads = [-4, -3, -2, -1, 0, 1, 2, 3, 4].flatMap(k => [thread([k, -4], [k, 4]), thread([-4, k], [4, k])]).filter(({ points }) => points.length > 1);
		return figures.graph({ label: `A flag, moved by the matrix ${rows.map(row => row.map(value => say(value)).join(' ')).join('; ')}`, square: true, x: { from: -span, to: span, name: 'x' }, y: { from: -span, to: span, name: 'y' }, areas: [{ points: flag, look: 'fill-faint' }, { points: unit.map(by), look: 'fill-soft' }], lines: [...threads, { points: [...flag, flag[0]], look: 'look-faint dashed' }, { points: [...flag, flag[0]].map(by), look: 'look-main' }], arrows: [{ from: [0, 0], to: by([1, 0]), look: 'look-second' }, { from: [0, 0], to: by([0, 1]), look: 'look-third' }] });
	}

	return { ...figures, hundred, scales, triangle, growing, grids, moved };
})();
