// Draws the pictures in the lessons, problems and tools, as SVG. Colours come from the page. graph, bars, flow, cells and
// the rest are shared, from learn-parts.js. The others are for logic:
//   venn     { sets: ['Dogs', 'Animals'], empty, marks, picked }: two or three circles. Dots mean nothing is there, and an X means something is
//   cards    { cards: [{ word, picked, right }] }: cards on a table
const Figures = (function () {
	const { text, rect, dot, line, svg, path } = Draw;
	function venn({ sets, empty = [], marks = [], picked = [], label = 'Circles for groups' }) {
		const three = sets.length > 2, circles = three ? [[126, 96], [214, 96], [170, 168]] : [[126, 100], [214, 100]], size = 72, tall = three ? 262 : 196;
		const region = (x, y) => circles.reduce((all, [a, b], i) => all + (Math.hypot(x - a, y - b) < size ? 1 << i : 0), 0);
		const near = (x, y) => circles.some(([a, b]) => Math.abs(Math.hypot(x - a, y - b) - size) < 4), specks = [], fill = [];
		if (empty.length) for (let y = 22; y < 246; y += 8) for (let x = 48 + (y / 2 % 8 ? 0 : 4); x < 292; x += 8) if (empty.includes(region(x, y)) && !near(x, y)) specks.push(`M${x - 2.4} ${y + 2.4}l4.8 -4.8`);
		if (picked.length) for (let y = 22; y < 246; y += 4) { let from = null; for (let x = 48; x <= 292; x += 1) { const good = x < 292 && picked.includes(region(x, y + 2)); if (good && from === null) from = x; if (!good && from !== null) { fill.push(`<rect x="${from}" y="${y}" width="${x - from}" height="4.4" class="fill-soft"/>`); from = null; } } }
		const spots = three ? { 0: [306, 226], 1: [92, 82], 2: [248, 82], 3: [170, 74], 4: [170, 208], 5: [121, 142], 6: [219, 142], 7: [170, 118] } : { 0: [310, 176], 1: [90, 102], 2: [250, 102], 3: [170, 102] };
		return svg(340, tall, `${label}: ${sets.join(', ')}`, fill.join('') + (specks.length ? `<path d="${specks.join('')}" class="specks"/>` : '') + circles.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${size}" class="fill-none ring"/>`).join('')
			+ marks.map(r => { const [x, y] = spots[r]; return path([[x - 6, y - 6], [x + 6, y + 6]], 'series look-second') + path([[x + 6, y - 6], [x - 6, y + 6]], 'series look-second'); }).join('')
			+ text(84, 14, sets[0], 'strong') + text(256, 14, sets[1], 'strong') + (three ? text(170, 256, sets[2], 'strong') : ''));
	}
	const cards = ({ cards, label = 'Cards' }) => svg(340, 104, `${label}: ${cards.map(({ word }) => word).join(', ')}`, cards.map(({ word, picked, right }, i) => { const wide = 76, x = 6 + i * 84, words = Draw.wrap(word, 9); return rect(x, 6, wide, 92, `${right ? 'fill-soft' : 'fill-faint'} ${picked ? 'card-picked' : 'card'}`, 10) + words.map((one, j) => text(x + wide / 2, 57 + (j - (words.length - 1) / 2) * 17, one, String(word).length < 3 ? 'card-big' : 'strong')).join(''); }).join(''));
	return { ...Draw.figures, venn, cards };
})();
