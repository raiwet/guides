// The drawings. Each takes what's drawn and gives back SVG. graph, bars, flow and so on are in learn-parts.js, and trees, networks, the four counts and clouds of
// dots in the shared learning.js. Nothing here touches the page.
//   field    { rows, labels, model, ring }     two kinds of sample, shaded by what a model says. ring: which examples to circle
//   blobs    { rows, own, ovals }              samples in groups. −1 is in none. ovals: a mixture's groups, { middle, shape }
//   joins    { steps, cut }                    a dendrogram, with a line where it's cut into groups
//   tiles    { wide, tall, shades, names }     a self-organizing map, shaded
//   logs     { metres, says }                  a well's rock, metre by metre, beside what a model called it
//   report   { names, table }                  a confusion matrix for several kinds
const Figures = (function () {
	const { svg, rect, text, line, dot, clamp, path } = Draw, EDGE = 1.25, SIZE = 236, LEFT = 52, across = 30, X = x => LEFT + (x + EDGE) / (2 * EDGE) * SIZE, Y = y => 4 + (EDGE - y) / (2 * EDGE) * SIZE, shade = value => `shade-${Math.min(7, Math.floor(clamp(value, 0, 1) * 8))}`;
	const DOTS = ['fill-main', 'fill-second', 'fill-third', 'fill-ink'], ROCKS = { Sandstone: 'rock-a', Shale: 'rock-b', Limestone: 'rock-c', Dolostone: 'rock-d' };
	function field({ rows, labels, model, ring = [], label = 'Two kinds of sample, and where a model draws the line' }) {
		const step = SIZE / across, back = model ? Array.from({ length: across }, (_, j) => { const pieces = []; let from = 0, last = null; const y = EDGE - (j + 0.5) / across * 2 * EDGE; for (let i = 0; i <= across; i++) { const now = i < across ? shade(model([(i + 0.5) / across * 2 * EDGE - EDGE, y])) : null; if (now !== last) { if (last) pieces.push(rect(LEFT + from * step, 4 + j * step, (i - from) * step + 0.4, step + 0.6, last)); from = i; last = now; } } return pieces.join(''); }).join('') : rect(LEFT, 4, SIZE, SIZE, 'shade-0');
		const kinds = labels ? `<g class="field-key">${rect(LEFT, SIZE + 13, 9, 9, 'kind-no')}${text(LEFT + 15, SIZE + 22, 'One kind', 'small at-start')}${dot(LEFT + 86, SIZE + 17.5, 'kind-yes', 5)}${text(LEFT + 97, SIZE + 22, 'The other', 'small at-start')}</g>` : '';
		return svg(340, SIZE + 28, label, back + rows.map(([x, y], i) => ring.includes(i) ? `<circle cx="${X(x).toFixed(1)}" cy="${Y(y).toFixed(1)}" r="8" class="picked-ring"/>` : '').join('') + rows.map(([x, y], i) => labels[i] ? `<circle cx="${X(x).toFixed(1)}" cy="${Y(y).toFixed(1)}" r="4.4" class="kind-yes"/>` : rect(X(x) - 3.4, Y(y) - 3.4, 6.8, 6.8, 'kind-no')).join('') + kinds);
	}
	function blobs({ rows, own, ovals = [], label = 'Samples, by group' }) {
		const round = ({ middle: [a, b], shape: [[p, q], [, r]] }) => { const half = Math.sqrt(((p - r) / 2) ** 2 + q * q), mid = (p + r) / 2, turn = 0.5 * Math.atan2(2 * q, p - r), scale = SIZE / (2 * EDGE) * 2; return `<ellipse cx="${X(a).toFixed(1)}" cy="${Y(b).toFixed(1)}" rx="${(Math.sqrt(mid + half) * scale).toFixed(1)}" ry="${(Math.sqrt(Math.max(1e-6, mid - half)) * scale).toFixed(1)}" transform="rotate(${(-turn * 180 / Math.PI).toFixed(1)} ${X(a).toFixed(1)} ${Y(b).toFixed(1)})" class="oval"/>`; };
		return svg(340, SIZE + 8, label, rect(LEFT, 4, SIZE, SIZE, 'shade-0') + rows.map(([x, y], i) => own[i] < 0 ? path([[X(x) - 3.5, Y(y) - 3.5], [X(x) + 3.5, Y(y) + 3.5]], 'stray') + path([[X(x) - 3.5, Y(y) + 3.5], [X(x) + 3.5, Y(y) - 3.5]], 'stray') : own[i] % 2 ? rect(X(x) - 3.6, Y(y) - 3.6, 7.2, 7.2, `spot ${DOTS[own[i] % 4]}`) : dot(X(x), Y(y), `spot ${DOTS[own[i] % 4]}`, 4.2)).join('') + ovals.map(round).join(''));
	}
	function joins({ steps, cut, label = 'A tree of which samples were joined first' }) {
		const size = steps.length + 1, order = i => i < size ? [i] : [...order(steps[i - size][0]), ...order(steps[i - size][1])], leaves = order(size * 2 - 2), top = steps.at(-1)[2] * 1.05, at = {}, Yes = high => 186 - high / top * 170, out = [];
		leaves.forEach((leaf, i) => { at[leaf] = [20 + (i + 0.5) / size * 306, 0]; });
		steps.forEach(([a, b, high], n) => { const [p, q] = [at[a], at[b]]; out.push(path([[p[0], Yes(p[1])], [p[0], Yes(high)], [q[0], Yes(high)], [q[0], Yes(q[1])]], 'series look-main thin')); at[size + n] = [(p[0] + q[0]) / 2, high]; });
		return svg(340, 206, label, out.join('') + (cut ? line(10, Yes(cut), 336, Yes(cut), 'cut-line') : '') + text(173, 202, 'Samples', 'small') + text(4, 12, 'Farther apart', 'small at-start'));
	}
	function tiles({ wide, tall, shades, names = [], label = 'A self-organizing map' }) {
		const size = Math.min(52, 332 / wide); return svg(340, tall * size + 4, label, shades.map((value, i) => { const x = 4 + i % wide * size, y = 2 + Math.floor(i / wide) * size; return rect(x, y, size - 3, size - 3, value === null ? 'shade-0' : shade(value), 7) + (names[i] ? text(x + size / 2 - 1.5, y + size / 2 + 3, names[i], value !== null && value > 0.55 ? 'on-shade' : 'small') : ''); }).join(''));
	}
	function logs({ metres, says, label = 'The rock in a well, and what a model called it' }) {
		const high = 228 / metres.length, bars = (x, wide, name) => metres.map((_, i) => rect(x, 22 + i * high, wide, high + 0.3, ROCKS[name(i)])).join(''), gamma = path(metres.map(({ row }, i) => [120 + clamp(row[0], 0, 150) / 150 * 96, 22 + (i + 0.5) * high]), 'series look-main thin');
		return svg(340, 284, label, text(80, 14, 'Core', 'strong') + text(168, 14, 'Gamma ray', 'strong') + text(254, 14, 'Model', 'strong') + bars(54, 52, i => metres[i].rock) + rect(120, 22, 96, 228, 'fill-none edged') + gamma + bars(228, 52, i => says[i]) + metres.map(({ rock }, i) => rock === says[i] ? '' : rect(284, 22 + i * high, 7, high + 0.3, 'fill-second')).join('') + (metres.some(({ rock }, i) => rock !== says[i]) ? rect(300, 30, 7, 11, 'fill-second') + text(311, 40, 'Miss', 'small at-start') : '') + [0, 20, 40].map(n => text(48, 26 + n * high, String(metres[n].depth), 'small at-end')).join('') + Object.entries(ROCKS).map(([name, look], i) => rect(20 + i * 80, 264, 11, 11, look, 2) + text(35 + i * 80, 274, name, 'small at-start')).join(''));
	}
	function report({ names, table, label = 'What was there, and what the model said' }) {
		const size = Math.min(56, 236 / names.length), most = Math.max(...table.flat(), 1), short = name => name.length > 10 ? `${name.slice(0, 9)}…` : name, left = 92, tight = names.some(name => name.length * 6.4 > size), top = tight ? 50 : 38;
		return svg(340, names.length * size + top + 6, `${label}: ${names.map((name, i) => `${name}: ${names.map((said, j) => `${table[i][j]} called ${said}`).join(', ')}`).join('; ')}`, text(left + names.length * size / 2, 12, 'The model said', 'strong') + names.map((name, j) => text(left + (j + 0.5) * size, tight && j % 2 ? 29 : tight ? 41 : 29, tight ? short(name).slice(0, Math.floor(size * 2 / 6.4)) : name, 'small')).join('') + table.map((row, i) => text(left - 8, top + (i + 0.5) * size + 4, short(names[i]), 'small at-end') + row.map((count, j) => rect(left + j * size, top + i * size, size - 2, size - 2, count ? shade(0.12 + 0.86 * count / most) : 'shade-0', 4) + (i === j ? rect(left + j * size + 1, top + 1 + i * size, size - 4, size - 4, 'fill-none edged', 4) : '') + text(left + (j + 0.5) * size - 1, top + (i + 0.5) * size + 4, String(count), count / most > 0.65 ? 'on-shade' : 'bar-name')).join('')).join(''));
	}
	return { ...Draw.figures, ...Learning, field, blobs, joins, tiles, logs, report, ROCKS };
})();
