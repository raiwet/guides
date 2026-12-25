// Draws the pictures in the lessons, problems and tools, as SVG. Colours come from the page. graph, bars, timeline and the rest
// are shared, from learn-parts.js. The one that's only for chess:
//   board   { board or fen, marks, dots, arrows, plain }: marks are squares to colour in, dots are where something can go,
//           and arrows are [from, to]. Squares are numbered from a8 (0) to h1 (63). plain leaves off the letters and numbers
// Pieces.draw gives one piece, for a square 40 wide. They're drawn for this guide
const Pieces = (function () {
	const SHAPES = {
		p: '<path d="M13 33c0-8 4-10 4-14h6c0 4 4 6 4 14z"/><circle cx="20" cy="13.5" r="6"/>',
		r: '<path d="M12 33l1.5-15h13L28 33z"/><path d="M10.5 8.5h4.6v3h2.6v-3h4.6v3h2.6v-3h4.6V18h-19z"/>',
		n: '<path d="M12 33c0-10 8-12 7.4-17.5L13.5 19 9 16.5 14 9l2-4 3 3c9 .5 13 10 12 25z"/><circle class="detail" cx="17" cy="12.3" r="0.6"/>',
		b: '<path d="M13 33c2.5-4 .5-6.5 0-9.5-.8-6.5 5.5-9.5 7-13.5 1.5 4 7.8 7 7 13.5-.5 3-2.5 5.5 0 9.5z"/><circle cx="20" cy="7" r="2.5"/><path class="detail" d="M20 16v7.5M16.5 19.5h7"/>',
		q: '<path d="M11.5 33L7 14.5l7 7.5 1.5-12L20 20.5 24.5 10 26 22l7-7.5L28.5 33z"/><circle cx="7" cy="12.5" r="2"/><circle cx="15.5" cy="8" r="2"/><circle cx="24.5" cy="8" r="2"/><circle cx="33" cy="12.5" r="2"/>',
		k: '<path d="M12.5 33C5 25 7 16.5 13.5 16.5c4 0 6.5 3 6.5 6 0-3 2.5-6 6.5-6C33 16.5 35 25 27.5 33z"/><path class="detail" d="M20 5v12M16 9h8"/><path d="M18.6 4.5h2.8v3h3v2.8h-3V17h-2.8v-6.7h-3V7.5h3z"/>',
	}, BASE = '<rect x="9.5" y="32.5" width="21" height="4" rx="1.5"/>';
	return { draw: piece => `<g class="piece piece-${Rules.sideOf(piece) === 'w' ? 'white' : 'black'}">${SHAPES[piece.toLowerCase()]}${BASE}</g>` };
})();
const Figures = (function () {
	const { text, rect, dot, svg, arrow } = Draw, { NAMES, sideOf, name, isDark } = Rules;
	function board({ board: given, fen, marks = [], dots = [], arrows = [], plain = false }) {
		const all = given ?? Rules.read(fen).board, left = plain ? 10 : 18, middle = square => [left + (square % 8 + 0.5) * 40, 2 + ((square >> 3) + 0.5) * 40], there = all.map((piece, i) => piece && `${sideOf(piece) === 'w' ? 'white' : 'black'} ${NAMES[piece.toLowerCase()]} ${name(i)}`).filter(Boolean);
		return svg(340, plain ? 324 : 340, there.length ? `A chess board: ${there.join(', ')}${marks.length ? `. Marked: ${marks.map(name).join(', ')}` : ''}` : `An empty chess board${marks.length && !plain ? `. Marked: ${marks.map(name).join(', ')}` : marks.length ? ', with one square marked' : ''}`,
			all.map((piece, i) => { const x = left + i % 8 * 40, y = 2 + (i >> 3) * 40; return rect(x, y, 40, 40, isDark(i) ? 'square-dark' : 'square-light') + (marks.includes(i) ? rect(x, y, 40, 40, 'square-mark') : '') + (piece ? `<g transform="translate(${x} ${y})">${Pieces.draw(piece)}</g>` : '') + (dots.includes(i) ? dot(x + 20, y + 20, 'square-dot', 6) : ''); }).join('')
			+ arrows.map(([from, to]) => arrow(...middle(from), ...middle(to), 'look-second')).join('')
			+ (plain ? '' : Array.from({ length: 8 }, (_, i) => text(left + i * 40 + 20, 336, 'abcdefgh'[i], 'small') + text(8, 26 + i * 40, String(8 - i), 'small')).join('')));
	}
	return { ...Draw.figures, board };
})();
