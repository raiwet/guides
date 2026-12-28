// The drawings. Each takes what's drawn and gives back SVG. graph, bars, flow and so on are in learn-parts.js.
// Nothing here touches the page. The maps are the made-up belt (belt.js)
//   map      { of, scores, dots, top, strips, taught, only }   of: a layer, 'rock' or 'score'. dots: 'found', 'all', 'hidden' or ''. top: ring the best share of the ground
//   coarse   { size }                       the belt cut into bigger squares, with how many deposits are in each
//   plane    { cells, labels, model }       two layers against each other, shaded by what a model says. It's taught on [arsenic, fault]
//   branches { root, names, says }          a small decision tree
//   matrix   { hit, miss, alarm, clear }    the four counts
//   nodes    { inputs, inner, deep }        a neural network
//   filter   { grid, kernel, out }          a filter sliding over a grid
//   pushes   { base, parts, end }           what pushed one score up or down
//   cloud    { points, names }              dots in groups. points: [{ x, y, group }]
const Figures = (function () {
	const { svg, rect, text, line, dot, clamp, say, path, arrow, wrap } = Draw, SIZE = 8.3, LEFT = 4;
	const X = x => LEFT + x * SIZE, Y = y => 4 + y * SIZE, WIDE = Belt.WIDE * SIZE + LEFT * 2, HIGH = Belt.TALL * SIZE + 8;
	const ROCKS = { granite: ['rock-a', 'Granite'], volcanic: ['rock-b', 'Volcanic rock'], sediment: ['rock-c', 'Sediment'], gneiss: ['rock-d', 'Gneiss'] };
	const ends = {}, spanOf = layer => ends[layer] ??= (() => { const all = Belt.CELLS.map(cell => Belt.read(cell, layer)).sort((a, b) => a - b); return [all[Math.floor(all.length * 0.02)], all[Math.floor(all.length * 0.98)]]; })();
	// Squares of one shade side by side are drawn as one, so a map stays small
	const squares = shades => { const by = {}; for (let y = 0; y < Belt.TALL; y++) for (let x = 0; x < Belt.WIDE;) { const shade = shades[y * Belt.WIDE + x]; let to = x + 1; while (to < Belt.WIDE && shades[y * Belt.WIDE + to] === shade) to++; (by[shade] ??= []).push(`M${X(x).toFixed(1)} ${Y(y).toFixed(1)}h${((to - x) * SIZE + 0.15).toFixed(1)}v${SIZE + 0.15}h-${((to - x) * SIZE + 0.15).toFixed(1)}z`); x = to; } return Object.entries(by).map(([shade, pieces]) => `<path d="${pieces.join('')}" class="${shade}"/>`).join(''); };
	const key = items => { let x = 4; return items.map(([look, name, isDot]) => { const at = x; x += name.length * 6.2 + 26; return (isDot ? `<circle cx="${at + 6}" cy="${HIGH + 13}" r="4.4" class="${look}"/>` : rect(at, HIGH + 7, 12, 12, look, 2)) + text(at + 17, HIGH + 17, name, 'small at-start'); }).join(''); };
	const lineOf = (points, look) => path(points.map(([x, y]) => [X(x), Y(y)]), look);
	function map({ of, scores, dots = 'found', top = 0, strips = null, taught = null, label }) {
		const isRock = of === 'rock', [low, high] = of === 'score' ? [0, Math.max(...scores)] : isRock ? [0, 1] : spanOf(of), isClose = ['fault', 'contact', 'road'].includes(of);
		const shades = Belt.CELLS.map((cell, i) => { if (isRock) return ROCKS[cell.rock][0]; let share = clamp(((of === 'score' ? scores[i] : Belt.read(cell, of)) - low) / (high - low || 1), 0, 1); if (isClose) share = 1 - Math.sqrt(share); return `shade-${Math.min(7, Math.floor(share * 8))}`; });
		const cut = top ? [...scores].sort((a, b) => b - a)[Math.max(0, Math.round(scores.length * top) - 1)] : 0, ring = top ? squares(scores.map(score => score >= cut ? 'best' : 'none')).replace(/<path d="[^"]*" class="none"\/>/, '') : '';
		const spots = (dots === 'all' ? Belt.DEPOSITS : dots === 'hidden' ? Belt.HIDDEN : dots === 'found' ? Belt.FOUND : []).map(cell => `<circle cx="${(X(cell.x) + SIZE / 2).toFixed(1)}" cy="${(Y(cell.y) + SIZE / 2).toFixed(1)}" r="4.2" class="${cell.isFound ? 'deposit' : 'deposit-hidden'}"/>`).join('');
		const bare = taught ? taught.filter(cell => !cell.isFound).map(cell => rect(X(cell.x) + 1.4, Y(cell.y) + 1.4, 5.5, 5.5, 'taught')).join('') : '';
		const items = isRock ? Object.values(ROCKS) : [['shade-0', isClose ? 'Far' : 'Low'], ['shade-7', isClose ? 'Close' : 'High'], ...(top ? [['best', `Best ${say(top * 100, 2)}%`]] : []), ...(taught ? [['taught', 'Used as a “no”']] : []), ...(dots ? [['deposit', 'Found', true]] : []), ...(dots === 'all' ? [['deposit-hidden', 'Not found yet', true]] : [])];
		return svg(WIDE, HIGH + 24, label ?? `The made-up belt: ${isRock ? 'rock types' : of === 'score' ? 'a model’s score' : Belt.LAYERS[of].name.toLowerCase()}${dots ? `, with ${dots === 'all' ? 44 : dots === 'found' ? 26 : 18} deposits` : ''}`, squares(shades) + ring + (isRock || of === 'fault' ? Belt.FAULTS.map(points => lineOf(points, 'fault-line')).join('') : '') + (of === 'road' ? lineOf(Belt.ROAD, 'road-line') : '') + (strips ? [1, 2, 3, 4].map(n => line(X(n * 8), 4, X(n * 8), HIGH - 4, 'strip-line')).join('') : '') + (strips === 'one' ? rect(X(16), 4, SIZE * 8, HIGH - 8, 'left-out') : '') + bare + spots + `<g class="map-key">${key(items)}</g>`);
	}
	function coarse({ size }) {
		const wide = Math.ceil(Belt.WIDE / size), tall = Math.ceil(Belt.TALL / size), counts = Array(wide * tall).fill(0); for (const cell of Belt.FOUND) counts[Math.floor(cell.y / size) * wide + Math.floor(cell.x / size)]++;
		return svg(WIDE, HIGH, `The belt in squares ${size} km across. ${counts.filter(Boolean).length} of ${counts.length} have a deposit`, counts.map((count, i) => { const x = i % wide, y = Math.floor(i / wide), right = Math.min(Belt.WIDE, (x + 1) * size), bottom = Math.min(Belt.TALL, (y + 1) * size); return rect(X(x * size) + 0.3, Y(y * size) + 0.3, (right - x * size) * SIZE - 0.6, (bottom - y * size) * SIZE - 0.6, count ? 'shade-5' : 'shade-0') + (count && size > 2 ? text(X((x * size + right) / 2), Y((y * size + bottom) / 2) + 4, String(count), 'on-shade') : ''); }).join(''));
	}
	const PLANE = { x: [Math.log(2), Math.log(80)], y: [0, 12] };
	function plane({ cells, labels, model, label = 'Arsenic against distance to a fault' }) {
		const left = 38, top = 12, wide = 288, tall = 206, across = 26, down = 18, at = ([a, b]) => [left + clamp((a - PLANE.x[0]) / (PLANE.x[1] - PLANE.x[0]), 0, 1) * wide, top + clamp(b / PLANE.y[1], 0, 1) * tall];
		const back = model ? Array.from({ length: across * down }, (_, i) => { const a = i % across, b = Math.floor(i / across), score = model([PLANE.x[0] + (a + 0.5) / across * (PLANE.x[1] - PLANE.x[0]), (b + 0.5) / down * PLANE.y[1]]); return rect(left + a * wide / across, top + b * tall / down, wide / across + 0.3, tall / down + 0.3, `shade-${Math.min(7, Math.floor(clamp(score, 0, 1) * 8))}`); }).join('') : rect(left, top, wide, tall, 'shade-0');
		return svg(340, 258, label, back + cells.map((cell, i) => { const [x, y] = at([Math.log(cell.arsenic), cell.fault]); return labels[i] ? `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="5" class="deposit"/>` : rect(x - 3, y - 3, 6, 6, 'taught'); }).join('') + [3, 10, 30].map(value => text(at([Math.log(value), 0])[0], top + tall + 15, String(value), 'small')).join('') + [0, 4, 8, 12].map(value => text(left - 5, at([0, value])[1] + 4, String(value), 'small at-end')).join('') + text(left + wide, top + tall + 32, 'Arsenic in till, ppm', 'at-end') + text(4, top + tall + 32, 'Up is closer to a fault, km', 'at-start'));
	}
	function branches({ root, names, says }) {
		const deepest = node => node.low ? 1 + Math.max(deepest(node.low), deepest(node.high)) : 0, levels = Math.min(3, deepest(root)), high = 66, out = [], words = [];
		function draw(node, level, x, wide) {
			const y = 6 + level * high, isLeaf = !node.low || level === levels, box = Math.min(wide - 6, 150), [name, unit] = isLeaf ? [] : names[node.layer], lines = isLeaf ? [`${Math.round(node.value * 100)}%`, `${node.count}`] : wrap(`${name} ${unit === 'yes' ? 'yes?' : `over ${says(node.layer, node.at)}?`}`, box / 6.1);
			if (!isLeaf) { for (const [child, side] of [[node.low, -1], [node.high, 1]]) { const to = x + side * wide / 4; out.push(line(x, y + 34, to, y + high, 'series look-faint'), text((x + to) / 2 + side * 12, y + 52, side < 0 ? 'No' : 'Yes', 'small')); draw(child, level + 1, to, wide / 2); } }
			out.push(rect(x - box / 2, y, box, 36, isLeaf ? node.value > 0.5 ? 'fill-none outline-picked' : 'fill-soft' : 'fill-faint', 7)); lines.slice(0, 2).forEach((one, i, all) => out.push(text(x, y + (all.length === 1 ? 22 : 15 + i * 14), isLeaf && i ? `of ${one}` : one, isLeaf && !i ? 'strong' : 'small')));
			words.push(isLeaf ? `${Math.round(node.value * 100)}% of ${node.count}` : lines.join(' '));
		}
		draw(root, 0, 170, 336); return svg(340, levels * high + 48, `A decision tree: ${words.join('; ')}`, out.join(''));
	}
	function matrix({ hit, miss, alarm, clear }) {
		const boxes = [[hit, 'Hits', 88, 30, 'fill-soft'], [miss, 'Misses', 212, 30, 'fill-faint'], [alarm, 'False alarms', 88, 104, 'fill-faint'], [clear, 'Correct “no”s', 212, 104, 'fill-soft']];
		return svg(340, 180, `Confusion matrix: ${boxes.map(([count, name]) => `${say(count, 6)} ${name.toLowerCase()}`).join(', ')}`, text(148, 18, 'It said yes', 'strong') + text(272, 18, 'It said no', 'strong') + text(80, 64, 'Deposit', 'at-end strong') + text(80, 138, 'Not', 'at-end strong') + boxes.map(([count, name, x, y, look]) => rect(x, y, 120, 70, look, 8) + text(x + 60, y + 34, Draw.whole(count), 'big-number') + text(x + 60, y + 55, name)).join(''));
	}
	function nodes({ inputs, inner, deep = 1 }) {
		const columns = [inputs, ...Array(deep).fill(Array(inner).fill('')), ['Score']], gap = 220 / columns.length, tall = Math.max(inputs.length, inner) * 32 + 12, at = (list, i, column) => [100 + column * gap, (tall - list.length * 32) / 2 + i * 32 + 16];
		return svg(340, tall, `A neural network with ${inputs.length} inputs, and ${deep} hidden ${deep === 1 ? 'layer' : 'layers'} of ${inner}`, columns.slice(1).map((list, c) => list.map((_, i) => columns[c].map((_, j) => line(...at(columns[c], j, c), ...at(list, i, c + 1), 'wire')).join('')).join('')).join('') + columns.map((list, c) => list.map((name, i) => { const [x, y] = at(list, i, c); return dot(x, y, `spot ${c === columns.length - 1 ? 'fill-second' : c ? 'fill-main' : 'fill-soft'}`, 9) + (name ? text(c ? x + 15 : x - 15, y + 4, name, `small ${c ? 'at-start' : 'at-end'}`) : ''); }).join('')).join(''));
	}
	function filter({ grid, kernel, out }) {
		const size = 17, draw = (list, x, y, step = size) => { const flat = list.flat(), low = Math.min(...flat), high = Math.max(...flat); return list.map((row, j) => row.map((value, i) => rect(x + i * step, y + j * step, step - 0.6, step - 0.6, `shade-${Math.min(7, Math.floor((value - low) / (high - low || 1) * 8))}`)).join('')).join(''); }, right = 340 - out[0].length * size - 2;
		return svg(340, 204, 'A small grid of magnetics, a filter 3 squares wide, and what comes out', draw(grid, 2, 22) + kernel.map((row, j) => row.map((value, i) => rect(146 + i * 20, 70 + j * 20, 19, 19, 'fill-faint') + text(155.5 + i * 20, 84 + j * 20, String(value).replace('-', '−').replace('0.111', '⅑'), 'small')).join('')).join('') + draw(out, right, 22 + size) + text(68, 14, 'In') + text(176, 62, 'Filter') + text(right + out[0].length * size / 2, 14, 'Out') + arrow(150, 150, 200, 150, 'look-faint'));
	}
	function pushes({ base, parts, end }) {
		const high = 34, all = [base, ...parts.reduce((list, { value }) => [...list, list.at(-1) + value], [base]), end], most = Math.max(...all, 0.01) * 1.06, x = value => 6 + clamp(value / most, 0, 1) * 300; let at = base;
		const rows = [['Ordinary ground', 0, base, 'fill-faint', `${Math.round(base * 100)}%`], ...parts.map(({ name, value }) => { const from = at; at += value; return [name, from, at, value >= 0 ? 'fill-second' : 'fill-main', `${value >= 0 ? '+' : '−'}${Math.round(Math.abs(value) * 100)}`]; }), ['This square', 0, end, 'fill-soft', `${Math.round(end * 100)}%`]];
		return svg(340, rows.length * high + 4, `What pushed the score: ${rows.map(([name, , , , note]) => `${name} ${note}`).join(', ')}`, rows.map(([name, from, to, look, note], i) => { const y = i * high, start = Math.min(x(from), x(to)); return text(6, y + 13, name, 'bar-name at-start') + text(336, y + 13, note, 'bar-name at-end strong') + rect(start, y + 18, Math.max(1.5, Math.abs(x(to) - x(from))), 10, look, 2); }).join(''));
	}
	function cloud({ points, names = ['', ''] }) {
		const xs = points.map(({ x }) => x), ys = points.map(({ y }) => y), [a, b, c, d] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)], at = (value, low, high, from, to) => from + (value - low) / (high - low || 1) * (to - from);
		return svg(340, 236, `${points.length} samples in ${new Set(points.map(({ group }) => group)).size} groups`, line(16, 6, 16, 206, 'axis') + line(16, 206, 334, 206, 'axis') + points.map(({ x, y, group }) => { const X = at(x, a, b, 28, 324), Y = at(y, c, d, 194, 18), look = ['fill-main', 'fill-second', 'fill-third', 'fill-ink'][group % 4]; return group % 2 ? rect(X - 3.6, Y - 3.6, 7.2, 7.2, `spot ${look}`) : dot(X, Y, `spot ${look}`, 4.2); }).join('') + text(334, 224, names[0], 'at-end') + text(22, 14, names[1], 'at-start'));
	}
	return { ...Draw.figures, map, coarse, plane, branches, matrix, nodes, filter, pushes, cloud, ROCKS };
})();
