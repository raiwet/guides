// The drawings. Each takes what's drawn and gives back SVG. graph, bars, flow and so on are in learn-parts.js, and owners
// and steps are in the guides' shared dollars.js. Nothing here touches the page.
//   months  { list }   what's in the bank after each month. list: [{ name, have }]
const Figures = (function () {
	const { owners, steps } = Dollars, { svg, rect, text, line, clamp } = Draw;
	function months({ list }) {
		const most = Math.max(1, ...list.map(({ have }) => have)), least = Math.min(0, ...list.map(({ have }) => have)), wide = 332 / list.length, Y = value => 24 + (most - value) / (most - least) * 136, low = list.reduce((a, b) => b.have < a.have ? b : a);
		return svg(340, 192, `Money in the bank after each month: ${list.map(({ name, have }) => `${name} ${Dollars.cash(have)}`).join(', ')}`, list.map((one, i) => { const { name, have } = one, x = 4 + i * wide; return rect(x + wide * 0.14, Math.min(Y(0), Y(have)), wide * 0.72, Math.max(1.5, Math.abs(Y(have) - Y(0))), have < 0 ? 'fill-second' : one === low ? 'fill-third' : 'fill-main', 2) + text(x + wide / 2, 184, list.length > 8 ? name.slice(0, 1) : name.slice(0, 3), 'small'); }).join('') + line(4, Y(0), 336, Y(0), 'axis') + text(4, 13, 'in the bank', 'small at-start') + text(clamp(4 + (list.indexOf(low) + 0.5) * wide, 40, 300), Math.max(24, Math.min(Y(Math.max(0, low.have)) - 6, 158)), Dollars.cash(low.have, 2), 'strong over'));
	}
	return { ...Draw.figures, owners, steps, months };
})();
