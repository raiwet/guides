// Draws the pictures in the lessons, problems and tools, as SVG. Colours come from the page. graph, bars, ladder, flow,
// cells and the rest are shared, from learn-parts.js. The others are for computers:
//   bulbs    { digits: '01000001', heads }: a row of bits, lit when they're 1, with what each is worth
//   swatch   { red, green, blue }: a colour, and how much of each light is in it
//   pixels   { across }: a circle, drawn with so many dots across
//   gate     { name, inputs, output }          code   { lines, at, values }: a program, the line it's on, and what's in memory
//   boxes    { items, from, to, at, heads }: a list in a row, with the part still being looked at
//   columns  { list, at, done }: numbers as bars, for sorting
//   network  { path, start, end }: towns and roads
const Figures = (function () {
	const { text, rect, dot, line, svg, path, say, clamp } = Draw, { TOWNS, ROADS } = Steps;
	function bulbs({ digits, heads = [...digits].map((_, i) => 2 ** (digits.length - 1 - i)), label = 'Bits' }) {
		const step = 340 / digits.length, size = Math.min(15, step * 0.4);
		return svg(340, 74, `${label}: ${digits}`, [...digits].map((digit, i) => { const x = (i + 0.5) * step; return text(x, 12, heads[i] ?? '', 'small') + dot(x, 36, `bulb ${digit === '1' ? 'bulb-on' : 'fill-faint'}`, size) + text(x, 69, digit, 'strong mono'); }).join(''));
	}
	function swatch({ red, green, blue }) {
		const all = [['Red', red, '#d6372f'], ['Green', green, '#2e9b46'], ['Blue', blue, '#3566d6']], code = [red, green, blue].map(value => Bits.hex(value)).join('');
		return svg(340, 104, `The colour #${code}`, `<rect x="4" y="4" width="112" height="96" rx="12" fill="#${code}" class="outline"/>` + all.map(([name, value, colour], i) => { const y = 8 + i * 33; return text(130, y + 10, name, 'bar-name at-start') + rect(130, y + 15, 160, 10, 'fill-faint', 5) + `<rect x="130" y="${y + 15}" width="${Draw.fixed(value / 255 * 160)}" height="10" rx="5" fill="${colour}"/>` + text(300, y + 25, Bits.hex(value), 'bar-value mono'); }).join(''));
	}
	function pixels({ across }) {
		const size = 200 / across, middle = across / 2, all = [];
		for (let y = 0; y < across; y++) for (let x = 0; x < across; x++) {
			let inside = 0; for (let i = 0; i < 16; i++) if (Math.hypot(x + (i % 4 + 0.5) / 4 - middle, y + (Math.floor(i / 4) + 0.5) / 4 - middle) < across * 0.42) inside++;
			if (inside) all.push(`<rect x="${(70 + x * size).toFixed(2)}" y="${(4 + y * size).toFixed(2)}" width="${(size + 0.15).toFixed(2)}" height="${(size + 0.15).toFixed(2)}" class="fill-main" opacity="${(inside / 16).toFixed(2)}"/>`);
		}
		return svg(340, 208, `A circle drawn with ${across} by ${across} dots`, rect(70, 4, 200, 200, 'fill-faint') + all.join(''));
	}
	function gate({ name, inputs, output }) {
		const [a, b] = inputs, wire = on => `series ${on ? 'look-second' : 'look-faint'}`;
		return svg(340, 110, `${name} gate: ${a} and ${b} give ${output}`, line(60, 34, 122, 34, wire(a)) + line(60, 76, 122, 76, wire(b)) + line(218, 55, 280, 55, wire(output)) + rect(120, 14, 100, 82, 'fill-main', 16) + text(170, 60, name, 'on-colour big') + [[44, 34, a], [44, 76, b], [296, 55, output]].map(([x, y, on]) => dot(x, y, `bulb ${on ? 'bulb-on' : 'fill-faint'}`, 14) + text(x, y + 5, on, `strong mono ${on ? 'on-pale' : ''}`)).join(''));
	}
	function code({ lines, at = -1, values = [], label = 'A program' }) {
		const high = 21, long = values.length ? 226 : 332, tall = Math.max(lines.length * high + 16, values.length * 44 + 8);
		return svg(340, tall, `${label}: ${lines.join(' ')}`, rect(2, 2, long, lines.length * high + 12, 'fill-faint', 9) + (at >= 0 ? rect(6, 7 + at * high, long - 8, high, 'fill-soft', 5) : '') + lines.map((words, i) => `<text x="${12 + words.match(/^ */)[0].length * 7}" y="${22 + i * high}" class="mono at-start code${values.length ? ' code-small' : ''}">${Draw.safe(words.trim())}</text>`).join('')
			+ values.map(([name, value, picked], i) => rect(240, 4 + i * 44, 96, 38, `fill-none ${picked ? 'outline-picked' : 'outline'}`, 8) + text(248, 27 + i * 44, name, 'mono at-start') + text(328, 28 + i * 44, value, 'strong mono at-end')).join(''));
	}
	function boxes({ items, from = 0, to = items.length - 1, at = [], heads, label = 'A list' }) {
		const wide = Math.min(46, 336 / items.length), start = (340 - wide * items.length) / 2;
		return svg(340, 66, `${label}: ${items.join(', ')}`, items.map((item, i) => { const x = start + i * wide, isIn = i >= from && i <= to; return rect(x + 1.5, 4, wide - 3, 36, `${at.includes(i) ? 'fill-second' : isIn ? 'fill-soft' : 'fill-faint'}`, 6) + text(x + wide / 2, 27, item, at.includes(i) ? 'on-colour' : isIn ? 'strong' : '') + text(x + wide / 2, 57, heads ? heads[i] : i, 'small'); }).join(''));
	}
	function columns({ list, at = [], done = [], label = 'The list' }) {
		const wide = 336 / list.length, most = Math.max(...list.map(Math.abs), 1e-9), low = Math.min(0, ...list), high = Math.max(0, ...list), span = high - low || most;
		return svg(340, 158, `${label}: ${list.map(value => say(value)).join(', ')}`, list.map((value, i) => { const tall = Math.max(3, Math.abs(value) / span * 122), zero = 16 + high / span * 122, y = value >= 0 ? zero - tall : zero; return rect(2 + i * wide + wide * 0.08, y, wide * 0.84, tall, at.includes(i) ? 'fill-second' : done.includes(i) ? 'fill-main' : 'fill-soft', Math.min(4, wide * 0.2)) + (wide > 22 ? text(2 + (i + 0.5) * wide, 153, say(value), 'small') : ''); }).join(''));
	}
	function network({ path: way = [], start = way[0], end = way.at(-1) }) {
		const used = (a, b) => way.some((name, i) => i && ((way[i - 1] === a && name === b) || (way[i - 1] === b && name === a)));
		return svg(340, 240, `Towns and roads. ${way.join(' to ')}`, ROADS.map(([a, b, long]) => { const [[x1, y1], [x2, y2]] = [TOWNS[a], TOWNS[b]]; return line(x1, y1, x2, y2, `series ${used(a, b) ? 'look-second wide-road' : 'look-faint'}`) + text((x1 + x2) / 2, (y1 + y2) / 2 + 4, long, 'over small'); }).join('') + Object.entries(TOWNS).map(([name, [x, y]]) => dot(x, y, `spot ${name === start || name === end ? 'fill-second' : way.includes(name) ? 'fill-main' : 'fill-soft'}`, 8) + (name === 'Saskatoon' ? text(x - 13, y + 1, name, 'over strong at-end') : text(clamp(x, 40, 300), y + (y > 180 ? 24 : -13), name, 'over strong'))).join(''));
	}
	return { ...Draw.figures, bulbs, swatch, pixels, gate, code, boxes, columns, network };
})();
