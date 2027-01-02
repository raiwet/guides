// The drawings. Each takes what's drawn, and gives back SVG. Nothing here touches the page.
//   Graphs, bars, tables, steps and timelines come from the shared learn-parts.js
//   maps      { list: [{ values, name, low, high, limit, kinds }], samples, size, unit, target, cross }   one map, or two side by side
//   scatter   { points, x, y, line, label }          small dots on a graph. line is where both are equal
//   heap      { values, bins, from, to, marks, unit } how many fall in each step
//   weights   { samples, weights, target, half, block } samples around a spot, and how much each one counts
//   row       { values, lag, unit }                  samples in a line, with every pair that's lag apart joined
//   stream    { which }                              two gauges beside each other, on different streams
const Figures = (function () {
	const { clamp, path, line, text, rect, dot, svg, say, whole, steps } = Draw, on = (x, y, said, look = 'small') => text(x, y, said, `on-land ${look}`), LOOKS = 7;
	const round = value => Math.abs(value) >= 100 ? whole(value) : say(value, 2);

	// Cells with the same shade, side by side, are drawn as one
	function cells(values, n, left, top, wide, shade) {
		const cell = wide / n; let all = ''; for (let j = 0; j < n; j++) { const y = top + wide - (j + 1) * cell; let i = 0; while (i < n) { const look = shade(values[j * n + i]); let end = i + 1; while (end < n && shade(values[j * n + end]) === look) end++; all += `<rect x="${(left + i * cell).toFixed(1)}" y="${y.toFixed(1)}" width="${((end - i) * cell + 0.4).toFixed(1)}" height="${(cell + 0.4).toFixed(1)}" class="${look}"/>`; i = end; } } return all;
	}
	function maps({ list, samples = [], size = 2000, unit = '', target, cross = false, label = list.map(({ name }) => name).join(', and ') }) {
		const two = list.length > 1, wide = two ? 164 : 264, lefts = two ? [2, 174] : [38], top = two || list[0].name ? 22 : 4, foot = top + wide;
		return svg(340, foot + 32, `Map: ${label}`, list.map(({ values, name = '', low = Math.min(...values), high = Math.max(...values), limit, kinds, marked = samples }, i) => {
			const left = lefts[i], at = ({ x, y }) => [left + x / size * wide, top + wide - y / size * wide], shade = kinds ? value => `kind-${value}` : limit !== undefined ? value => value > limit ? 'shade-5' : 'shade-1' : value => `shade-${clamp(Math.floor((value - low) / Math.max(1e-12, high - low) * LOOKS), 0, LOOKS - 1)}`, small = two ? 2.4 : 3.6;
			const key = kinds ? kinds.map((kind, k) => rect(left + k * wide / kinds.length, foot + 8, 10, 10, `kind-${k} edge`, 2) + text(left + k * wide / kinds.length + 14, foot + 17, kind, 'small at-start')).join('') : limit !== undefined ? rect(left, foot + 8, 10, 10, 'shade-5 edge', 2) + text(left + 14, foot + 17, `over ${round(limit)}${unit}`, 'small at-start') : Array.from({ length: LOOKS }, (_, k) => rect(left + wide * 0.2 + k * wide * 0.6 / LOOKS, foot + 8, wide * 0.6 / LOOKS + 0.3, 9, `shade-${k}`)).join('') + text(left + wide * 0.2 - 4, foot + 16, round(low), 'small at-end') + text(left + wide * 0.8 + 4, foot + 16, round(high), 'small at-start');
			return (name ? text(left + wide / 2, 14, name, 'strong') : '') + cells(values, Math.round(Math.sqrt(values.length)), left, top, wide, shade) + rect(left, top, wide, wide, 'frame') + marked.map(one => dot(...at(one), 'sample', small)).join('') + (target ? (([x, y]) => dot(x, y, 'aim', 5))(at(target)) : '') + (cross ? line(left + wide / 2 - 6, top + wide / 2, left + wide / 2 + 6, top + wide / 2, 'heavy') + line(left + wide / 2, top + wide / 2 - 6, left + wide / 2, top + wide / 2 + 6, 'heavy') : '') + key;
		}).join(''));
	}

	function scatter({ points, x, y, line: same = false, label, look = 'fill-main' }) {
		const wide = 340, tall = 250, left = 46, right = wide - 14, top = 24, bottom = tall - 38, X = at => left + (at - x.from) / (x.to - x.from) * (right - left), Y = at => bottom - (at - y.from) / (y.to - y.from) * (bottom - top), [low, high] = [Math.max(x.from, y.from), Math.min(x.to, y.to)];
		return svg(wide, tall, label, steps(x.from, x.to).map(at => line(X(at), top, X(at), bottom, 'grid') + text(X(at), bottom + 15, say(at), 'small')).join('') + steps(y.from, y.to, 4).map(at => line(left, Y(at), right, Y(at), 'grid') + text(left - 6, Y(at) + 4, say(at), 'small at-end')).join('') + line(left, top, left, bottom, 'axis') + line(left, bottom, right, bottom, 'axis')
			+ points.filter(([a, b]) => a >= x.from && a <= x.to && b >= y.from && b <= y.to).map(([a, b, picked]) => dot(X(a), Y(b), picked ? 'fill-second' : `${look} faded`, picked ? 4.5 : 3)).join('') + (same ? line(X(low), Y(low), X(high), Y(high), 'series look-second') : '') + text(4, 13, y.name, 'at-start') + text(right, tall - 5, x.name, 'at-end'));
	}

	function heap({ values, bins = 20, from = Math.min(...values), to = Math.max(...values), marks = [], name = '', label = 'How many fall in each step' }) {
		const wide = 340, tall = 190, left = 12, right = 328, bottom = 150, step = (to - from) / bins || 1, counts = Array(bins).fill(0); for (const value of values) { const at = Math.floor((value - from) / step); if (at >= 0 && at <= bins) counts[Math.min(bins - 1, at)]++; } const most = Math.max(...counts, 1), X = at => left + (at - from) / (to - from) * (right - left);
		return svg(wide, tall, label, counts.map((count, i) => count ? rect(X(from + i * step) + 0.8, bottom - count / most * 112, (right - left) / bins - 1.6, count / most * 112, 'fill-main') : '').join('') + line(left, bottom, right, bottom, 'axis') + steps(from, to).map(at => text(clamp(X(at), 14, 322), bottom + 15, say(at), 'small')).join('')
			+ marks.filter(({ at }) => at >= from && at <= to).sort((a, b) => a.at - b.at).map(({ at, name: said }, i, all) => line(X(at), 20, X(at), bottom, 'marker') + (all.length > 1 ? text(X(at) + (i ? 5 : -5), 14, said, `over marker-name ${i ? 'at-start' : 'at-end'}`) : text(clamp(X(at), 30, 310), 14, said, 'over marker-name'))).join('') + text(right, tall - 4, name, 'at-end'));
	}

	function weights({ samples, weights: list, target = { x: 0, y: 0 }, half = 100, block = 0, names = true }) {
		const wide = 340, tall = 250, k = 112 / half, at = ({ x, y }) => [170 + (x - target.x) * k, 126 - (y - target.y) * k];
		return svg(wide, tall, `Samples around a spot. Weights: ${list.map(value => `${Math.round(value * 100)}%`).join(', ')}`, rect(0, 0, wide, tall, 'paper') + samples.map((one, i) => line(...at(one), 170, 126, list[i] < -0.005 ? 'dashes' : 'join')).join('') + (block ? rect(170 - block * k / 2, 126 - block * k / 2, block * k, block * k, 'block') : '') + line(163, 126, 177, 126, 'heavy') + line(170, 119, 170, 133, 'heavy')
			+ samples.map((one, i) => { const [x, y] = at(one), size = 4 + Math.sqrt(Math.abs(list[i])) * 17; return dot(x, y, list[i] < -0.005 ? 'less' : 'more', size) + (names && !samples.slice(0, i).some(other => { const [p, q] = at(other); return Math.hypot(p - x, q - y) < 20; }) ? on(x, y - size - 4 < 12 ? y + size + 14 : y - size - 4, `${Math.round(list[i] * 100) || 0}%`.replace('-', '−'), 'strong') : ''); }).join(''));
	}

	function row({ values, lag = 0, unit = 'm', step = 10 }) {
		const wide = 340, gap = 300 / Math.max(1, values.length - 1), X = i => 20 + i * gap, base = 112;
		return svg(wide, 158, `Samples in a line: ${values.join(', ')}`, rect(0, 0, wide, 158, 'paper') + (lag ? values.slice(0, -lag).map((_, i) => { const a = X(i), b = X(i + lag), high = Math.min(70, 18 + lag * 11 + i % Math.max(1, lag) * 6); return path(Array.from({ length: 21 }, (_, t) => [a + (b - a) * t / 20, base - 14 - high * Math.sin(Math.PI * t / 20)]), 'arc'); }).join('') : '') + line(8, base, 332, base, 'edge')
			+ values.map((value, i) => dot(X(i), base, 'bead', 12) + text(X(i), base + 4, String(value), 'bead-name')).join('') + on(170, 148, `samples every ${step} ${unit}`));
	}

	function stream({ which = 'straight' }) {
		return svg(340, 226, 'Two gauges on neighbouring streams, close in a straight line and far apart along the water', rect(0, 0, 340, 226, 'paper') + path([[60, 10], [72, 60], [96, 104], [140, 146], [170, 168]], 'river') + path([[150, 8], [146, 52], [158, 96], [168, 130], [170, 168]], 'river') + path([[170, 168], [196, 190], [246, 206], [334, 214]], 'river big') + path([[108, 6], [112, 50], [124, 88], [138, 112]], 'dashes')
			+ (which === 'straight' ? path([[72, 60], [146, 52]], 'way') : path([[72, 60], [96, 104], [140, 146], [170, 168], [168, 130], [158, 96], [146, 52]], 'way')) + dot(72, 60, 'sample', 7) + dot(146, 52, 'sample', 7) + on(50, 64, 'A', 'strong') + on(166, 48, 'B', 'strong') + on(216, 90, which === 'straight' ? '3 km, over the hill' : '19 km, along the water', 'at-start') + on(90, 26, 'divide'));
	}

	return { ...Draw.figures, maps, scatter, heap, weights, row, stream };
})();
