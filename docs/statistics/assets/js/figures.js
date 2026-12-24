// The drawings. Each takes what's drawn and gives back SVG. graph, bars, crowd and so on are in learn-parts.js.
// Nothing here touches the page.
//   histogram { values, bins, name, mark }         mark: [{ at, name }]
//   strip     { rows, name }                       dots along a line, with the mean and its interval. rows: [{ name, values, look }]
//   intervals { rows, truth, name }                many error bars, and which missed. rows: [{ low, high }]
//   curve     { mean, sd, from, to, shade, name }  a bell curve, shaded between two values
//   scatter   { points, line, band, x, y }         points, and a line through them
//   grid      { heads, rows, side }                counts, with row names down the side
const Figures = (function () {
	const { svg, rect, text, line, dot, say, steps, clamp } = Draw, { mean, sort } = Sums;
	const ends = values => { const low = Math.min(...values), high = Math.max(...values), room = (high - low) * 0.06 || Math.abs(low) * 0.1 || 1; return [low - room, high + room]; };
	// Sturges's rule gives a sensible number of bars. They start on round numbers
	function bars(values, wanted) {
		const [low, high] = [Math.min(...values), Math.max(...values)], count = wanted ?? Math.ceil(Math.log2(values.length) + 1); if (low === high) return { size: 1, from: low - 0.5, counts: [values.length] };
		const rough = (high - low) / count, power = 10 ** Math.floor(Math.log10(rough)), size = wanted ? rough : [1, 2, 2.5, 5, 10].map(times => times * power).find(step => step >= rough * 0.999), from = wanted ? low : Math.floor(low / size + 1e-9) * size, counts = Array(Math.max(1, Math.ceil((high - from) / size - 1e-9) + (wanted ? 0 : Math.abs((high - from) / size - Math.round((high - from) / size)) < 1e-9 ? 1 : 0))).fill(0);
		for (const value of values) counts[Math.min(counts.length - 1, Math.floor((value - from) / size + 1e-9))]++;
		return { size, from, counts };
	}
	function histogram({ values, bins, name = '', mark = [] }) {
		const { size, from, counts } = bars(values, bins), to = from + size * counts.length, most = Math.max(...counts), X = at => 34 + (at - from) / (to - from) * 292, Y = count => 150 - count / most * 118;
		return svg(340, 186, `How many fall in each range, from ${say(from)} to ${say(to)}`, steps(0, most, 3).filter(Number.isInteger).map(tick => line(34, Y(tick), 326, Y(tick), 'grid') + text(28, Y(tick) + 4, say(tick), 'small at-end')).join('') + counts.map((count, i) => count ? rect(X(from + i * size) + 1, Y(count), X(from + size) - X(from) - 2, 150 - Y(count), 'fill-main', 2) : '').join('') + line(34, 150, 326, 150, 'axis') + steps(from, to, 5).map(tick => text(X(tick), 165, say(tick, 4), 'small')).join('') + mark.map(({ at, name, look = 'second' }, i) => line(X(clamp(at, from, to)), 26, X(clamp(at, from, to)), 150, `series look-${look}`) + text(clamp(X(at), 40, 300), i % 2 ? 12 : 23, name, 'strong over')).join('') + text(326, 182, name, 'at-end'));
	}
	function strip({ rows, name = '' }) {
		const [from, to] = ends(rows.flatMap(({ values, low, high }) => [...values, low ?? values[0], high ?? values[0]])), X = at => 70 + (at - from) / (to - from) * 262, high = 52, tall = rows.length * high + 26;
		return svg(340, tall + (name ? 14 : 0), rows.map(({ name, values }) => `${name}: ${values.length} values, averaging ${say(mean(values))}`).join('. '), steps(from, to, 4).map(tick => line(X(tick), 0, X(tick), tall - 24, 'grid') + text(X(tick), tall - 10, say(tick, 4), 'small')).join('') + rows.map(({ name, values, low, high: top, look = 'main' }, i) => { const y = i * high + 18, seen = {}; return text(62, y + 12, name, 'bar-name at-end') + values.map(value => { const x = Math.round(X(value) / 5), up = seen[x] = (seen[x] ?? -1) + 1; return dot(X(value), y - Math.min(up, 3) * 4, `fill-${look}`, 3); }).join('') + (low === undefined ? '' : line(X(low), y + 16, X(top), y + 16, `series look-${look}`) + line(X(low), y + 11, X(low), y + 21, `series look-${look}`) + line(X(top), y + 11, X(top), y + 21, `series look-${look}`)) + dot(X(mean(values)), y + 16, `spot fill-${look}`, 5.5); }).join('') + text(332, tall + 6, name, 'small at-end'));
	}
	function intervals({ rows, truth, name = 'the true value' }) {
		const [from, to] = ends([...rows.flatMap(({ low, high }) => [low, high]), truth]), X = at => 10 + (at - from) / (to - from) * 320, step = Math.min(14, 200 / rows.length), tall = rows.length * step + 30;
		return svg(340, tall, `${rows.length} intervals. ${rows.filter(({ low, high }) => low > truth || high < truth).length} miss the true value`, rows.map(({ low, high }, i) => { const isMissed = low > truth || high < truth, y = 24 + i * step; return line(X(low), y, X(high), y, isMissed ? 'spread-line-missed' : 'spread-line') + dot((X(low) + X(high)) / 2, y, isMissed ? 'fill-second' : 'fill-main', 3); }).join('') + line(X(truth), 14, X(truth), tall - 4, 'true-line') + text(clamp(X(truth), 50, 290), 10, name, 'small'));
	}
	function curve({ mean: middle = 0, sd = 1, from = middle - 4 * sd, to = middle + 4 * sd, shade = [], name = '', free, marks = [] }) {
		const rule = x => { const z = (x - middle) / sd; return free ? (1 + z * z / free) ** (-(free + 1) / 2) : Math.exp(-z * z / 2); }, points = (a, b) => Array.from({ length: 121 }, (_, i) => { const x = a + (b - a) * i / 120; return [x, rule(x)]; });
		return Draw.figures.graph({ label: 'A bell curve', x: { from, to, name }, y: { from: 0, to: 1.12, ticks: [] }, areas: shade.map(([a, b]) => { const [low, high] = [clamp(a, from, to), clamp(b, from, to)]; return { points: [[low, 0], ...points(low, high), [high, 0]], look: 'fill-soft' }; }), lines: [{ points: points(from, to) }], marks, tall: 176 });
	}
	function scatter({ points, fit, band = false, picked, x = 'x', y = 'y', tall = 236 }) {
		const [left, right] = ends(points.map(([a]) => a)), all = points.map(([, b]) => b), over = Array.from({ length: 41 }, (_, i) => left + (right - left) * i / 40), edges = fit && band ? over.map(at => ({ at, ...fit.at(at) })) : [], [low, high] = ends([...all, ...edges.flatMap(({ low, high }) => [low, high])]);
		return Draw.figures.graph({ label: `${points.length} points${fit ? ', with a line through them' : ''}`, x: { from: left, to: right, name: x }, y: { from: low, to: high, name: y }, tall, areas: edges.length ? [{ points: [...edges.map(({ at, high }) => [at, high]), ...[...edges].reverse().map(({ at, low }) => [at, low])] }] : [], lines: fit ? [{ points: [left, right].map(at => [at, fit.start + fit.slope * at]) }] : [], dots: points.map(([a, b], i) => ({ x: a, y: b, look: i === picked ? 'fill-second' : 'fill-main' })) });
	}
	const grid = ({ heads, rows, picked = [] }) => Draw.figures.cells({ heads, rows, picked, label: 'Counts' });
	return { ...Draw.figures, histogram, strip, intervals, curve, scatter, grid, binned: bars, sort };
})();
