// Draws the pictures in the lessons, problems and tools, as SVG. Colours come from the page. bars, flow, cells, chamber and the
// rest are shared, from learn-parts.js. The others are for politics:
//   districts   { map: 'fair' }: the same 25 people, cut into five districts
//   game        { game, names, stable }: what two players get, with the places they'd settle picked out
//   compass     { spots: [{ name, x, y, look }] }: two scales at once, each from -1 to 1
//   curve       { at, other }: voters along a line, and where two parties stand
const Figures = (function () {
	const { text, rect, dot, line, svg, path, say } = Draw, { MAPS, isFirst } = Votes;
	function districts({ map }) {
		const size = 40, left = 70, rows = MAPS[map], at = (x, y) => rows[y]?.[x], win = name => rows.join('').split('').filter((one, i) => one === name && isFirst(i % 5)).length >= 3;
		return svg(340, 210, `25 voters in five districts. The party with 10 wins ${Votes.wins(map)} and the one with 15 wins ${5 - Votes.wins(map)}`, rows.flatMap((row, y) => [...row].map((name, x) => rect(left + x * size, 5 + y * size, size, size, win(name) ? 'fill-soft' : 'fill-faint') + dot(left + (x + 0.5) * size, 5 + (y + 0.5) * size, isFirst(x) ? 'fill-second' : 'fill-main', 9))).join('')
			+ rows.flatMap((row, y) => [...row].map((name, x) => (at(x - 1, y) !== name ? line(left + x * size, 5 + y * size, left + x * size, 5 + (y + 1) * size, 'border') : '') + (at(x, y - 1) !== name ? line(left + x * size, 5 + y * size, left + (x + 1) * size, 5 + y * size, 'border') : ''))).join('') + line(left + 5 * size, 5, left + 5 * size, 205, 'border') + line(left, 205, left + 5 * size, 205, 'border'));
	}
	function game({ game, names, stable = [] }) {
		const wide = 112, high = 58, left = 104, top = 44, box = (i, j) => [left + j * (wide + 4), top + i * (high + 4)];
		return svg(340, 172, `A game. ${[0, 1].flatMap(i => [0, 1].map(j => `One: ${names[i]}, other: ${names[j]}: ${game[i][j].join(' and ')}`)).join('; ')}`, text(left + wide + 2, 13, 'The other one', 'marker-name') + names.map((name, j) => text(box(0, j)[0] + wide / 2, 34, name, 'strong')).join('') + text(4, 34, 'You', 'at-start you') + names.map((name, i) => Draw.lines(48, box(i, 0)[1] + 26, name, 12, 'strong')).join('')
			+ [0, 1].flatMap(i => [0, 1].map(j => { const [x, y] = box(i, j), picked = stable.some(([a, b]) => a === i && b === j); return rect(x, y, wide, high, `${picked ? 'fill-none outline-picked' : 'fill-faint'}`, 9) + text(x + wide * 0.3, y + 37, say(game[i][j][0]), 'payoff you') + text(x + wide * 0.7, y + 37, say(game[i][j][1]), 'payoff marker-name'); })).join(''));
	}
	function compass({ spots, ends = ['Equality', 'Free markets', 'Authority', 'Liberty'] }) {
		const X = x => 170 + x * 110, Y = y => 128 - y * 96;
		return svg(340, 256, `Two scales. ${spots.map(({ name }) => name).join(', ')}`, rect(60, 32, 220, 192, 'fill-faint', 8) + line(170, 32, 170, 224, 'axis') + line(60, 128, 280, 128, 'axis') + text(170, 22, ends[2]) + text(170, 244, ends[3]) + text(56, 122, ends[0], 'at-start over') + text(284, 122, ends[1], 'at-end over') + spots.map(({ name, x, y, look = 'fill-main' }) => dot(X(x), Y(y), `spot ${look}`, 8) + text(X(x), Y(y) - 13, name, 'over strong')).join(''));
	}
	function curve({ at, other }) {
		const X = x => 20 + x * 3, Y = height => 130 - height * 100, bell = x => Math.exp(-(((x - 50) / 20) ** 2) / 2), points = Array.from({ length: 101 }, (_, x) => [X(x), Y(bell(x))]), split = (at + other) / 2, mine = at === other ? null : points.filter((_, x) => at < other ? x <= split : x >= split);
		return svg(340, 172, 'Voters on a line, with most near the middle', path([[X(0), Y(0)], ...points, [X(100), Y(0)]], 'fill-faint', true) + (mine ? path([[mine[0][0], Y(0)], ...mine, [mine.at(-1)[0], Y(0)]], 'fill-soft', true) : '') + path(points, 'series look-faint') + line(20, 130, 320, 130, 'axis') + dot(X(at), 130, 'spot fill-second', 8) + text(X(at), 152, 'You', 'strong') + dot(X(other), 130, 'spot fill-main', 8) + text(X(other), Math.abs(at - other) < 12 ? 166 : 152, 'Them', 'strong') + text(20, 14, 'Left', 'at-start') + text(320, 14, 'Right', 'at-end'));
	}
	return { ...Draw.figures, districts, game, compass, curve };
})();
