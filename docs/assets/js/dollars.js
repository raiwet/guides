// What the money guides draw with: Markets, Mining Finance, Personal Finance and Small Business. Load it after learn-parts.js and before the
// guide's own scripts, with dollars.css. Nothing here touches the page.
//   cash    $1.25 million, $340,000, −$2,000
//   owners  { steps }   a bar for each step, cut into who has what. steps: [{ name, note, slices: [{ name, share }] }]
//   steps   { rows }    money coming in and going out, as a staircase: [{ name, value, isTotal }]
const Dollars = (function () {
	const { svg, rect, text, line } = Draw;
	const trim = (value, digits) => Number(value.toPrecision(digits)).toLocaleString('en-CA', { maximumFractionDigits: 10 });
	// $1.25 million, $340,000, −$2 million
	function cash(value, digits = 3) { const size = Math.abs(value), sign = value < 0 ? '−' : ''; return sign + (size >= 999.5e6 ? `$${trim(size / 1e9, digits)} billion` : size >= 999500 ? `$${trim(size / 1e6, digits)} million` : `$${Math.round(size).toLocaleString('en-CA')}`); }
	function owners({ steps }) {
		const names = [...new Set(steps.flatMap(({ slices }) => slices.map(({ name }) => name)))], high = 46, key = Math.ceil(names.length / 2) * 20;
		return svg(340, steps.length * high + key + 6, steps.map(({ name, slices }) => `${name}: ${slices.map(({ name, share }) => `${name} ${Math.round(share * 100)}%`).join(', ')}`).join('. '), steps.map(({ name, note = '', slices }, i) => { let x = 4; const y = i * high; return text(4, y + 14, name, 'bar-name at-start') + text(336, y + 14, note, 'small at-end') + slices.map(({ name: who, share }) => { const wide = share * 332, at = x; x += wide; return rect(at, y + 19, wide, 20, `slice slice-${names.indexOf(who) % 6}`) + (wide > 30 ? `<text x="${Draw.fixed(at + wide / 2)}" y="${y + 33}" class="slice-name">${Math.round(share * 100)}%</text>` : ''); }).join(''); }).join('') + names.map((name, i) => rect(4 + i % 2 * 168, steps.length * high + 7 + Math.floor(i / 2) * 20, 11, 11, `slice-${i % 6}`, 3) + text(21 + i % 2 * 168, steps.length * high + 17 + Math.floor(i / 2) * 20, name, 'bar-name at-start')).join(''));
	}
	function steps({ rows }) {
		let level = 0; const made = rows.map(({ name, value, isTotal }) => { const from = isTotal ? 0 : level, to = isTotal ? value : level + value; level = to; return { name, value, isTotal, low: Math.min(from, to), high: Math.max(from, to) }; }), low = Math.min(0, ...made.map(one => one.low)), top = Math.max(low + 1e-9, ...made.map(one => one.high)), X = at => 134 + (at - low) / (top - low) * 116, high = 27;
		return svg(340, rows.length * high + 4, rows.map(({ name, value }) => `${name}: ${cash(value)}`).join('. '), line(X(0), 0, X(0), rows.length * high, 'grid') + made.map(({ name, value, isTotal, low, high: up }, i) => text(126, i * high + 18, name, `bar-name at-end${isTotal ? ' strong' : ''}`) + rect(X(low), i * high + 6, Math.max(2, X(up) - X(low)), 16, isTotal ? 'fill-main' : value < 0 ? 'fill-third' : 'fill-second', 3) + text(336, i * high + 18, `${!isTotal && value > 0 ? '+' : ''}${cash(value)}`, 'bar-name at-end')).join(''));
	}
	return { cash, owners, steps };
})();
