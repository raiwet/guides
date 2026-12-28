// The drawings that go with models.js, for the Machine Learning and the Mineral Prospectivity Mapping Guides. Load it after learn-parts.js,
// with learning.css, and spread it into the guide's Figures. Nothing here touches the page.
//   branches { root, names, says }             a small decision tree
//   matrix   { hit, miss, alarm, clear, names } the four counts. names: what the two rows are called
//   nodes    { inputs, inner, deep, out }      a neural network
//   filter   { grid, kernel, out }             a filter sliding over a grid
//   pushes   { base, parts, end, names }       what pushed one score up or down. names: the first bar and the last
//   cloud    { points, names }                 dots in groups. points: [{ x, y, group }]. A group below 0 is in none of them
const Learning = (function () {
	const { svg, rect, text, line, dot, clamp, say, arrow, wrap } = Draw;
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
	function matrix({ hit, miss, alarm, clear, names: [is, not] = ['Deposit', 'Not'] }) {
		const boxes = [[hit, 'Hits', 88, 30, 'fill-soft'], [miss, 'Misses', 212, 30, 'fill-faint'], [alarm, 'False alarms', 88, 104, 'fill-faint'], [clear, 'Correct “no”s', 212, 104, 'fill-soft']];
		return svg(340, 180, `Confusion matrix: ${boxes.map(([count, name]) => `${say(count, 6)} ${name.toLowerCase()}`).join(', ')}`, text(148, 18, 'It said yes', 'strong') + text(272, 18, 'It said no', 'strong') + text(80, 64, is, 'at-end strong') + text(80, 138, not, 'at-end strong') + boxes.map(([count, name, x, y, look]) => rect(x, y, 120, 70, look, 8) + text(x + 60, y + 34, Draw.whole(count), 'big-number') + text(x + 60, y + 55, name)).join(''));
	}
	function nodes({ inputs, inner, deep = 1, out = 'Score' }) {
		const columns = [inputs, ...Array(deep).fill(Array(inner).fill('')), [out]], gap = 220 / columns.length, tall = Math.max(inputs.length, inner) * 32 + 12, at = (list, i, column) => [100 + column * gap, (tall - list.length * 32) / 2 + i * 32 + 16];
		return svg(340, tall, `A neural network with ${inputs.length} ${inputs.length === 1 ? 'input' : 'inputs'}, and ${deep} hidden ${deep === 1 ? 'layer' : 'layers'} of ${inner}`, columns.slice(1).map((list, c) => list.map((_, i) => columns[c].map((_, j) => line(...at(columns[c], j, c), ...at(list, i, c + 1), 'wire')).join('')).join('')).join('') + columns.map((list, c) => list.map((name, i) => { const [x, y] = at(list, i, c); return dot(x, y, `spot ${c === columns.length - 1 ? 'fill-second' : c ? 'fill-main' : 'fill-soft'}`, 9) + (name ? text(c ? x + 15 : x - 15, y + 4, name, `small ${c ? 'at-start' : 'at-end'}`) : ''); }).join('')).join(''));
	}
	function filter({ grid, kernel, out }) {
		const size = 17, draw = (list, x, y, step = size) => { const flat = list.flat(), low = Math.min(...flat), high = Math.max(...flat); return list.map((row, j) => row.map((value, i) => rect(x + i * step, y + j * step, step - 0.6, step - 0.6, `shade-${Math.min(7, Math.floor((value - low) / (high - low || 1) * 8))}`)).join('')).join(''); }, right = 340 - out[0].length * size - 2;
		return svg(340, 204, 'A small grid of magnetics, a filter 3 squares wide, and what comes out', draw(grid, 2, 22) + kernel.map((row, j) => row.map((value, i) => rect(146 + i * 20, 70 + j * 20, 19, 19, 'fill-faint') + text(155.5 + i * 20, 84 + j * 20, String(value).replace('-', '−').replace('0.111', '⅑'), 'small')).join('')).join('') + draw(out, right, 22 + size) + text(68, 14, 'In') + text(176, 62, 'Filter') + text(right + out[0].length * size / 2, 14, 'Out') + arrow(150, 150, 200, 150, 'look-faint'));
	}
	function pushes({ base, parts, end, names: [start, finish] = ['Ordinary ground', 'This square'] }) {
		const high = 34, all = [base, ...parts.reduce((list, { value }) => [...list, list.at(-1) + value], [base]), end], most = Math.max(...all, 0.01) * 1.06, x = value => 6 + clamp(value / most, 0, 1) * 300; let at = base;
		const rows = [[start, 0, base, 'fill-faint', `${Math.round(base * 100)}%`], ...parts.map(({ name, value }) => { const from = at; at += value; return [name, from, at, value >= 0 ? 'fill-second' : 'fill-main', `${value >= 0 ? '+' : '−'}${Math.round(Math.abs(value) * 100)}`]; }), [finish, 0, end, 'fill-soft', `${Math.round(end * 100)}%`]];
		return svg(340, rows.length * high + 4, `What pushed the score: ${rows.map(([name, , , , note]) => `${name} ${note}`).join(', ')}`, rows.map(([name, from, to, look, note], i) => { const y = i * high, left = Math.min(x(from), x(to)); return text(6, y + 13, name, 'bar-name at-start') + text(336, y + 13, note, 'bar-name at-end strong') + rect(left, y + 18, Math.max(1.5, Math.abs(x(to) - x(from))), 10, look, 2); }).join(''));
	}
	function cloud({ points, names = ['', ''] }) {
		const xs = points.map(({ x }) => x), ys = points.map(({ y }) => y), [a, b, c, d] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)], at = (value, low, high, from, to) => from + (value - low) / (high - low || 1) * (to - from);
		return svg(340, 236, `${points.length} samples in ${new Set(points.map(({ group }) => group)).size} groups`, line(16, 6, 16, 206, 'axis') + line(16, 206, 334, 206, 'axis') + points.map(({ x, y, group }) => { const X = at(x, a, b, 28, 324), Y = at(y, c, d, 194, 18), look = ['fill-main', 'fill-second', 'fill-third', 'fill-ink', 'fill-faint edged'][group < 0 ? 4 : group % 4]; return group % 2 ? rect(X - 3.6, Y - 3.6, 7.2, 7.2, `spot ${look}`) : dot(X, Y, `spot ${look}`, 4.2); }).join('') + text(334, 224, names[0], 'at-end') + text(22, 14, names[1], 'at-start'));
	}
	return { branches, matrix, nodes, filter, pushes, cloud };
})();
