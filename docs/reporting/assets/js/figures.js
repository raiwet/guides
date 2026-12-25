// The drawings. Each takes what's drawn and gives back SVG. graph, bars, flow and so on are in learn-parts.js.
// Nothing here touches the page.
//   strip     { rows, made, cut, unit }    assays down a hole, drawn left to right. Taller is richer. made is the intervals, bracketed underneath
//   pages     { parts, picked }            a report as a stack of pages, wider where there's more. parts: [{ name, pages }]
const Figures = (function () {
	const { svg, rect, text, line, say } = Draw;
	function strip({ rows, made = [], cut = 0, unit = 'g/t', label = 'Assays down the hole' }) {
		const left = 34, right = 334, top = 20, base = 142, from = rows[0].from, to = rows.at(-1).to, X = at => left + (at - from) / (to - from) * (right - left), most = Math.max(...rows.map(({ grade }) => grade), cut * 1.3, 1e-9) * 1.05, Y = grade => base - grade / most * (base - top), inside = row => made.some(one => row.from >= one.from - 1e-6 && row.to <= one.to + 1e-6), rich = row => made.some(({ inside: one }) => one && row.from >= one.from - 1e-6 && row.to <= one.to + 1e-6), high = 20;
		return svg(340, base + 26 + made.length * high + 6, `${label}: ${rows.map(row => `${say(row.from, 4)} to ${say(row.to, 4)}, ${say(row.grade)}`).join('; ')}`, rows.map(row => rect(X(row.from) + 0.6, Y(row.grade), Math.max(1, X(row.to) - X(row.from) - 1.2), Math.max(1.5, base - Y(row.grade)), rich(row) ? 'fill-second' : inside(row) ? 'fill-main' : 'fill-faint', 1.5)).join('')
			+ line(left, base, right, base, 'axis') + (cut > 0 ? line(left, Y(cut), right, Y(cut), 'cut-line') + text(left - 4, Y(cut) + 4, say(cut), 'small at-end') : '') + text(left, 13, unit, 'small at-start') + text(left, base + 15, `${say(from, 4)} m`, 'small at-start') + text(right, base + 15, `${say(to, 4)} m`, 'small at-end')
			+ made.map((one, i) => { const y = base + 24 + i * high, a = X(one.from), b = X(one.to), words = `${say(one.long)} m at ${say(one.grade)}`, room = words.length * 6.2, after = b + room + 8 < 336; return line(a, y, b, y, 'series look-main') + line(a, y - 4, a, y + 4, 'series look-main') + line(b, y - 4, b, y + 4, 'series look-main') + text(after ? b + 6 : a - 6, y + 4, words, `bar-name ${after ? 'at-start' : 'at-end'}`); }).join(''));
	}
	function pages({ parts, picked = -1, label = 'A report' }) {
		const most = Math.max(...parts.map(({ pages }) => pages)), high = 25;
		return svg(340, parts.length * high + 4, `${label}: ${parts.map(({ name, pages }) => `${name}, ${pages} pages`).join('; ')}`, parts.map(({ name, pages }, i) => { const y = i * high + 3, wide = 12 + pages / most * 134; return rect(168, y, wide, high - 6, i === picked ? 'fill-second' : 'fill-soft', 4) + text(160, y + 14, name, `bar-name at-end${i === picked ? ' strong' : ''}`) + text(168 + wide + 6, y + 14, String(pages), 'small at-start'); }).join(''));
	}
	return { ...Draw.figures, strip, pages };
})();
