// Draws the pictures in the lessons, problems and tools, as SVG. Colours come from the page. graph, bars, flow, cells and the rest
// are shared, from learn-parts.js, and timeline and spans are in the guides' shared years.js. The ones only for this guide:
//   wedges   { digits }      a number in Babylon's wedges, in base 60
//   barsdots { digits }      a number in Maya bars, dots and shells, in base 20, biggest on top
//   egypt    { signs }       how many of each Egyptian sign, from Reckon.egypt
//   slope    { base, high, name }   a pyramid from the side, to scale, with its angle
//   shadows  { angle }       two sticks on a round Earth, and the sun's rays
const Figures = (function () {
	const { svg, text, line, rect, dot, path, clamp } = Draw;
	function wedges({ digits }) {
		const wide = 340 / Math.max(2, digits.length), left = (340 - wide * digits.length) / 2, one = (x, y) => path([[x - 5, y], [x + 5, y], [x, y + 7], [x - 5, y]], 'fill-main') + line(x, y + 5, x, y + 19, 'series look-main'), ten = (x, y) => path([[x + 8, y], [x - 2, y + 10], [x + 8, y + 20], [x + 3, y + 10], [x + 8, y]], 'fill-main');
		return svg(340, 112, `In Babylon’s signs: ${digits.map(digit => digit || 'a gap').join(', ')}`, digits.map((digit, i) => { const x = left + i * wide, tens = Math.floor(digit / 10), ones = digit % 10, across = Math.min(3, ones), size = tens * 9 + across * 12 + 8, start = x + (wide - size) / 2 + 6; const bigger = Math.min(ones > 6 ? 1.2 : 1.6, wide / (size + 14)), middle = x + wide / 2; return (i ? line(x, 8, x, 88, 'grid') : '') + `<g transform="translate(${Draw.fixed(middle)} 46) scale(${Draw.fixed(bigger)}) translate(${Draw.fixed(-middle)} -36)">` + Array.from({ length: tens }, (_, j) => ten(start + (tens > 3 ? j % 3 : j) * 11, tens > 3 ? 8 + Math.floor(j / 3) * 26 : 26)).join('') + Array.from({ length: ones }, (_, j) => one(start + Math.min(tens, 3) * 11 + 6 + j % 3 * 13, (ones > 6 ? 6 : ones > 3 ? 14 : 26) + Math.floor(j / 3) * 24)).join('') + '</g>' + text(x + wide / 2, 106, digit ? String(digit) : 'nothing', 'small'); }).join(''));
	}
	function barsdots({ digits }) {
		const high = 54; return svg(340, digits.length * high + 6, `In Maya signs, top to bottom: ${digits.join(', ')}`, digits.map((digit, i) => { const y = i * high, bars = Math.floor(digit / 5), dots = digit % 5, tall = bars * 10 + (dots ? 12 : 0), top = y + (high - tall) / 2; return (i ? line(90, y, 250, y, 'grid') : '') + (digit ? Array.from({ length: dots }, (_, j) => dot(170 + (j - (dots - 1) / 2) * 17, top + 5, 'fill-main', 5)).join('') + Array.from({ length: bars }, (_, j) => rect(134, top + (dots ? 14 : 0) + j * 10, 72, 7, 'fill-main', 2)).join('') : `<ellipse cx="170" cy="${y + high / 2}" rx="24" ry="11" class="fill-soft"/>` + [-10, 0, 10].map(x => line(170 + x, y + high / 2 - 8, 170 + x, y + high / 2 + 8, 'grid')).join('')) + text(300, y + high / 2 + 4, String(digit), 'small') + text(40, y + high / 2 + 4, `× ${Draw.whole(20 ** (digits.length - 1 - i))}`, 'small'); }).join(''));
	}
	function egypt({ signs }) {
		const high = 28; return svg(340, signs.length * high + 6, `In Egypt’s signs: ${signs.map(({ many, sign }) => `${many} of ${sign}`).join(', ')}`, signs.map(({ value, sign, many }, i) => { const y = i * high + 18; return text(62, y, Draw.whole(value), 'at-end strong') + Array.from({ length: many }, (_, j) => dot(82 + j * 12, y - 4, 'fill-main', 4.5)).join('') + text(336, y, sign, 'at-end small'); }).join(''));
	}
	function slope({ base, high, name = '' }) {
		const scale = Math.min(300 / base, 150 / high), wide = base * scale, tall = high * scale, y = tall + 22, x = 170 - wide / 2, angle = Math.atan(high / (base / 2)) * 180 / Math.PI;
		return svg(340, y + 26, `A pyramid ${Draw.say(base)} m wide and ${Draw.say(high)} m high, at ${angle.toFixed(1)} degrees`, path([[x, y], [170, 22], [x + wide, y], [x, y]], 'fill-soft') + path([[x, y], [170, 22], [x + wide, y], [x, y]], 'series look-main') + line(170, 22, 170, y, 'marker') + text(170, 14, name, 'strong') + text(clamp(x + 34, 50, 140), y - 6, `${angle.toFixed(1)}°`, 'over strong') + text(176, Math.max(50, y - tall * 0.35), `${Draw.say(high, 4)} m`, 'over at-start') + text(170, y + 18, `${Draw.say(base, 4)} m`, 'small'));
	}
	function shadows({ angle }) {
		const turn = clamp(angle, 2, 40) * Math.PI / 180, middle = [150, 330], big = 250, at = (a, far) => [middle[0] + Math.sin(a) * far, middle[1] - Math.cos(a) * far], edge = Array.from({ length: 41 }, (_, i) => at((-22 + i * 2) * Math.PI / 180, big)), [ax, ay] = at(0, big), [bx, by] = at(turn, big), [tx, ty] = at(turn, big + 42);
		return svg(340, 180, `Two sticks, ${Draw.say(angle)} degrees apart around the Earth. One has no shadow at noon`, path(edge, 'series look-main') + line(ax, 8, ax, ay, 'grid') + line(tx, 8, tx, ty, 'grid') + line(ax, ay, ax, ay - 42, 'series look-second') + line(bx, by, tx, ty, 'series look-second') + line(ax, ay, middle[0], 180, 'marker') + line(bx, by, middle[0] + (bx - middle[0]) * (330 - 180) / (330 - by), 180, 'marker') + text(ax - 8, ay - 20, 'no shadow', 'at-end small') + text(clamp(tx + 12, 60, 330), ty + 16, 'a shadow', 'at-start small') + text(middle[0] + (bx - middle[0]) * 150 / (330 - by) + 8, 174, `${Draw.say(angle, 3)}°`, 'strong at-start') + text(24, 20, 'sunlight', 'at-start small'));
	}
	return { ...Draw.figures, ...Years.figures, wedges, barsdots, egypt, slope, shadows };
})();
