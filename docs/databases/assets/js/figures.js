// The drawings. Each takes what's drawn and gives back SVG. cells, flow, bars and so on are in learn-parts.js.
// Nothing here touches the page.
//   ask       { sql, heads, rows, picked }     a question in SQL, with its answer under it. rows can be left out
//   links     { boxes, links }                 tables and how they point to each other. boxes: [{ name, fields, x, y }], x 0 or 1. links: [[from, to, words]]
//   lanes     { rows, from, to }               intervals down a hole, side by side. rows: [{ name, pieces: [{ from, to, name, look }] }]
const Figures = (function () {
	const { svg, rect, text, line, path, wrap } = Draw, shown = value => value === null || value === undefined ? '·' : typeof value === 'number' ? String(Number(value.toPrecision(6))) : String(value);
	const KEYS = /\b(SELECT|DISTINCT|FROM|WHERE|GROUP BY|HAVING|ORDER BY|LIMIT|LEFT JOIN|JOIN|ON|AS|AND|OR|NOT|IN|IS NULL|IS NOT NULL|LIKE|BETWEEN|DESC|ASC|UPDATE|SET|DELETE|INSERT INTO|VALUES|CASE|WHEN|THEN|ELSE|END|COUNT|SUM|AVG|MIN|MAX|ROUND|NULL)\b/g;
	const code = words => Draw.safe(words).replace(KEYS, '<tspan class="strong">$1</tspan>');
	function ask({ sql, heads, rows, picked = [], label = 'A question in SQL' }) {
		const lines = sql.split('\n'), high = 18, deep = lines.length * high + 14, top = `${rect(1, 1, 338, deep, 'fill-faint', 8)}${lines.map((words, i) => `<text x="12" y="${20 + i * high}" class="mono at-start" xml:space="preserve">${code(words)}</text>`).join('')}`;
		if (!rows) return svg(340, deep + 3, `${label}: ${lines.map(words => words.trim()).join(' ')}`, top);
		const wide = 340, step = 23, long = heads.map((head, i) => Math.max(3, String(head).length, ...rows.map(row => shown(row[i]).length)) + 1.5), all = long.reduce((a, b) => a + b, 0), middle = i => (long.slice(0, i).reduce((a, b) => a + b, 0) + long[i] / 2) / all * wide, y = deep + 10;
		return svg(wide, y + (Math.max(1, rows.length) + 1) * step + 6, `${label}: ${lines.map(words => words.trim()).join(' ')}. The answer: ${rows.length ? rows.map(row => row.map((cell, i) => `${heads[i]} ${cell === null ? 'blank' : cell}`).join(', ')).join('; ') : 'no rows'}`, top + picked.map(row => rect(1, y + (row + 1) * step + 1, wide - 2, step, 'fill-soft', 6)).join('') + heads.map((head, i) => text(middle(i), y + 16, head, 'strong')).join('') + line(0, y + step, wide, y + step, 'axis')
			+ (rows.length ? rows.map((row, r) => row.map((cell, i) => text(middle(i), y + (r + 1) * step + 17, shown(cell), 'bar-name')).join('') + (r ? line(0, y + (r + 1) * step, wide, y + (r + 1) * step, 'grid') : '')).join('') : text(wide / 2, y + step + 18, 'No rows', '')));
	}
	function links({ boxes, links, label = 'Tables' }) {
		const wide = 150, size = ({ fields }) => 38 + fields.length * 17, X = ({ x }) => x ? 340 - wide - 2 : 2, tall = Math.max(...boxes.map(one => one.y + size(one))) + 4;
		return svg(340, tall, `${label}: ${boxes.map(({ name, fields }) => `${name} (${fields.join(', ')})`).join('; ')}. ${links.map(([from, to, words = 'points to']) => `${boxes[from].name} ${words} ${boxes[to].name}`).join('; ')}`, links.map(([from, to]) => {
			const a = boxes[from], b = boxes[to], y1 = a.y + 14, y2 = b.y + 14; if (a.x === b.x) { const down = b.y > a.y, x = X(a) + wide / 2; return Draw.arrow(x, down ? a.y + size(a) : a.y, x, down ? b.y - 2 : b.y + size(b) + 2, 'look-second'); } const from1 = a.x ? X(a) : X(a) + wide, to1 = b.x ? X(b) - 2 : X(b) + wide + 2; return Draw.arrow(from1, y1, to1, y2, 'look-second');
		}).join('') + boxes.map(one => rect(X(one), one.y, wide, size(one), 'fill-faint', 8) + rect(X(one), one.y, wide, 24, one.picked ? 'fill-second' : 'fill-soft', 8) + text(X(one) + wide / 2, one.y + 17, one.name, one.picked ? 'on-colour' : 'strong') + one.fields.map((field, i) => text(X(one) + 10, one.y + 41 + i * 17, field, `mono small at-start${/^(key|→)/.test(field) ? ' strong' : ''}`)).join('')).join(''));
	}
	function lanes({ rows, from, to, label = 'Down the hole' }) {
		const left = 66, X = at => left + (at - from) / (to - from) * (334 - left), high = 38, tall = rows.length * high + 22;
		return svg(340, tall, `${label}: ${rows.map(({ name, pieces }) => `${name}: ${pieces.map(one => `${one.from} to ${one.to} m ${one.name ?? ''}`.trim()).join(', ')}`).join('; ')}`, rows.map(({ name, pieces }, i) => { const y = i * high + 4; return text(left - 8, y + 19, name, 'bar-name at-end') + pieces.map(one => rect(X(one.from) + 0.7, y, X(one.to) - X(one.from) - 1.4, high - 10, one.look ?? 'fill-soft', 3) + (one.name ? text((X(one.from) + X(one.to)) / 2, y + 18, one.name, one.on ?? 'small strong') : '')).join(''); }).join('') + Draw.steps(from, to, 5).filter(at => X(at) < 322).map(at => text(X(at), tall - 5, `${at} m`, 'small')).join(''));
	}
	return { ...Draw.figures, ask, links, lanes };
})();
