// Draws the pictures in the lessons, problems and tools, as SVG. Colours come from the page. graph, bars, flow, cells and the rest
// are shared, from learn-parts.js. The ones only for this guide:
//   whole   { show, plain }          the crust and mantle cut in half, with a system in it. show picks out one part: source, path, trap
//                                    or kept. plain leaves the names off
//   edge    { at }                   thick old lithosphere beside thin, with a marker at km from the edge: below zero is on the thick side
//   level   { deep, gone, name }     what's still in the ground: something at a depth in km, and how much has been worn off
//   squares { clue, found, picked }  a map in squares. clue is the squares with it, and found is the deposits, as numbers from 0 to 99
//   spans   { rows, from, to, at }   when things formed. rows: { name, spans: [[older, younger]], picked }, in millions of years ago
//   nest    { picked }               the four sizes, one inside another
const Figures = (function () {
	const { svg, text, line, rect, dot, path, clamp, fixed, say } = Draw;

	function whole({ show, plain = false }) {
		const look = id => show === id ? 'fill-second' : 'fill-third', word = (x, y, words, id) => plain ? '' : text(x, y, words, show === id ? 'over strong' : 'over small'), wide = show === 'path' ? 9 : 4;
		return svg(340, 300, 'The crust and mantle, cut in half. Metal comes from deep rock, up a big fault, to a trap near the surface', rect(4, 26, 332, 186, 'fill-soft') + rect(4, 212, 332, 84, 'fill-faint') + line(4, 26, 336, 26, 'series look-main')
			+ `<ellipse cx="118" cy="178" rx="92" ry="24" class="${look('source')}"/>` + path([[222, 296], [206, 212], [190, 150], [182, 92], [190, 26]], `series look-${show === 'path' ? 'second' : 'main'}`).replace('/>', ` style="stroke-width:${wide}"/>`) + path([[182, 100], [212, 72], [226, 40]], 'series look-main') + `<ellipse cx="217" cy="64" rx="17" ry="10" transform="rotate(-48 217 64)" class="${look('trap')}"/>`
			+ [[134, 158, 172, 132], [150, 170, 186, 146]].map(all => Draw.arrow(...all, 'series look-faint')).join('') + (show === 'kept' ? line(4, 40, 336, 40, 'series look-second') + word(66, 54, 'worn down to here?', 'kept') : '') + word(118, 182, 'source', 'source') + word(152, 104, 'path', 'path') + word(258, 74, 'trap', 'trap') + (plain ? '' : text(40, 206, 'crust', 'over small') + text(42, 288, 'mantle', 'over small') + text(292, 206, '35 km', 'over small') + text(292, 18, 'surface', 'over small')));
	}
	function edge({ at = null }) {
		const X = km => 170 + km * 0.14, bottom = [[4, 226], [130, 226], [186, 122], [336, 116]];
		return svg(340, 262, 'Thick old lithosphere on the left, thinning to the right over a short way', rect(4, 30, 332, 228, 'fill-faint') + path([[4, 30], ...bottom, [336, 30]], 'fill-soft', true) + path(bottom, 'series look-main') + line(4, 62, 336, 62, 'grid') + text(40, 50, 'crust', 'over small') + text(66, 140, 'thick, cold, old', 'over small') + text(268, 98, 'thin', 'over small') + text(262, 200, 'hot mantle', 'over small') + text(54, 246, '200 km down', 'over small') + rect(X(-200), 22, 56, 7, 'fill-third') + text(170, 14, 'within 200 km of the edge', 'over small') + (at === null ? '' : dot(clamp(X(at), 8, 332), 40, 'spot fill-second', 7)));
	}
	function level({ deep, gone, name }) {
		const most = Math.max(6, deep * 1.25, gone * 1.15), Y = km => 24 + km / most * 220, y = Y(deep), here = Y(gone), isLeft = deep > gone;
		return svg(340, 268, `${name} formed ${say(deep, 2)} km down, and ${say(gone, 2)} km has been worn off`, rect(4, here, 332, 246 - here, 'fill-soft') + line(4, 24, 336, 24, 'grid') + text(74, 18, 'surface back then', 'over small') + `<ellipse cx="170" cy="${fixed(y)}" rx="34" ry="13" class="${isLeft ? 'fill-second' : 'fill-faint'}"/>` + text(212 + name.length * 3, y + 4, name, 'over small') + line(4, here, 336, here, 'series look-main') + text(62, Math.min(here + 16, 260), 'surface now', 'over small'));
	}
	function squares({ clue = [], found = [], picked = [], label = 'A map in squares' }) {
		const at = i => [20 + (i % 10) * 30, 8 + Math.floor(i / 10) * 30];
		return svg(340, 316, `${label}: ${clue.length} of 100 squares have the clue, and ${found.filter(i => clue.includes(i)).length} of ${found.length} deposits are in them`, Array.from({ length: 100 }, (_, i) => rect(at(i)[0] + 1, at(i)[1] + 1, 28, 28, picked.includes(i) ? 'fill-second' : clue.includes(i) ? 'fill-third' : 'fill-soft', 2)).join('') + found.map(i => dot(at(i)[0] + 15, at(i)[1] + 15, 'spot fill-main', 6)).join(''));
	}
	function spans({ rows, from = 3000, to = 0, at = null }) {
		const X = age => 116 + (from - age) / (from - to) * 214, high = 23, end = rows.length * high + 8, ticks = (from >= 1000 ? [3000, 2000, 1000, 0] : [500, 250, 0]).filter(age => age <= from);
		return svg(340, end + 34, rows.map(({ name, spans }) => `${name}: ${spans.map(([a, b]) => `${a} to ${b}`).join(', ')}`).join('. '), ticks.map(age => line(X(age), 4, X(age), end, 'grid') + text(clamp(X(age), 116, 314), end + 14, age ? say(age) : 'now', 'small')).join('') + text(222, end + 30, 'millions of years ago', 'small') + rows.map(({ name, spans, picked }, i) => text(108, i * high + 20, name, `at-end${picked ? ' strong' : ''}`) + spans.map(([a, b]) => rect(X(a), i * high + 9, Math.max(3, X(b) - X(a)), 13, picked ? 'fill-second' : 'fill-main', 2)).join('')).join('') + (at === null ? '' : line(X(at), 2, X(at), end, 'series look-second')));
	}
	function nest({ picked = 0 }) {
		const boxes = [[4, 4, 332, 232, 'Province: 1,000 km'], [30, 40, 270, 184, 'District: 50 km'], [58, 76, 206, 136, 'Camp or cluster: 5 km'], [88, 112, 142, 88, 'Deposit: 500 m']];
		return svg(340, 240, 'Four sizes, one inside another: province, district, camp and deposit', boxes.map(([x, y, w, h, name], i) => rect(x, y, w, h, i === picked ? 'fill-second' : i % 2 ? 'fill-faint' : 'fill-soft', 6) + text(170, y + 23, name, `over ${i === picked ? 'strong' : 'small'}`)).join(''));
	}
	return { ...Draw.figures, whole, edge, level, squares, spans, nest };
})();
