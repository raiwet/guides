// The drawings. Each takes what's drawn and gives back SVG. timeline, flow, cells and so on are in learn-parts.js.
// Nothing here touches the page.
//   beats   { id, plain }     a line of verse, cut into beats and feet. plain leaves out which are strong
//   arc     { picked }        the shape of a story, and its parts
//   scheme  { rows }          rhyme letters down the side. rows: [{ words, letter }]
//   voice   { id }            whose heads you can see into
const Figures = (function () {
	const { svg, rect, text, line, dot, path, arrow } = Draw;
	function beats({ id, plain = false }) {
		const one = Books.find(Books.METRES, id), all = one.beats, rows = [[]]; let wide = 0; for (const beat of all) { const size = beat === '|' ? 12 : Math.max(20, beat[0].length * 9 + 9); if (beat === '|' && wide > 250) { rows.push([]); wide = 0; continue; } rows.at(-1).push({ beat, size }); wide += size; }
		return svg(340, rows.length * 62 + 6, `${one.line} ${plain ? '' : all.filter(beat => beat !== '|').map(([, isStrong]) => isStrong ? 'DUM' : 'da').join(' ')}`, rows.map((row, r) => { let x = 170 - row.reduce((sum, { size }) => sum + size, 0) / 2; const y = r * 62; return row.map(({ beat, size }) => { const at = x + size / 2; x += size; if (beat === '|') return line(at, y + 6, at, y + 54, 'foot-line'); return text(at, y + 46, beat[0], !plain && beat[1] ? 'stress' : 'slack') + (plain ? '' : beat[1] ? dot(at, y + 18, 'fill-second', 7) : dot(at, y + 20, 'fill-faint', 4)); }).join(''); }).join(''));
	}
	function arc({ picked, names = true }) {
		const X = at => 20 + at * 3, Y = up => 168 - up * 1.45, parts = Books.PLOT, spots = parts.map(({ at, up }) => [X(at), Y(up)]);
		const curve = spots.slice(1).reduce((d, [x, y], i) => { const [a, b] = spots[i], [before, after] = [spots[i - 1] ?? spots[i], spots[i + 2] ?? [x, y]]; return `${d}C${(a + (x - before[0]) / 6).toFixed(1)} ${(b + (y - before[1]) / 6).toFixed(1)} ${(x - (after[0] - a) / 6).toFixed(1)} ${(y - (after[1] - b) / 6).toFixed(1)} ${x} ${y.toFixed(1)}`; }, `M${spots[0].join(' ')}`);
		return svg(340, 190, `The shape of a story: ${parts.map(({ name }) => name).join(', ')}`, line(14, 178, 330, 178, 'axis') + `<path d="${curve}" class="series look-main"/>` + parts.map(({ id, name }, i) => { const [x, y] = spots[i], isPicked = id === picked; return dot(x, y, `spot ${isPicked ? 'fill-second' : 'fill-main'}`, isPicked ? 8 : 5) + (names && isPicked ? text(Draw.clamp(x, 60, 268), y - 16, name, 'strong over') : ''); }).join('') + text(16, 12, 'tension', 'small at-start') + text(330, 189, 'the story →', 'small at-end'));
	}
	const scheme = ({ rows, blank = false }) => svg(340, rows.length * 24 + 6, blank ? 'Lines to find the rhyme scheme of' : `Rhyme scheme ${rows.map(({ letter }) => letter).join('')}`, rows.map(({ words, letter }, i) => { const y = i * 24 + 18, parts = words.split(' '), end = parts.pop(), look = { A: 'main', B: 'second', C: 'third' }[letter] ?? 'faint'; return `<text x="12" y="${y}" class="bar-name at-start">${Draw.safe(parts.join(' '))} <tspan class="strong">${Draw.safe(end)}</tspan></text>` + (blank ? '' : dot(314, y - 5, `fill-${look}`, 5) + text(330, y, letter, 'strong')); }).join(''));
	function voice({ id }) {
		const heads = [60, 170, 280], open = { first: [1], unreliable: [1], limited: [1], free: [1], all: [0, 1, 2], second: [] }[id], person = (x, isOpen, i) => dot(x, 92, isOpen ? 'fill-main' : 'fill-faint', 17) + path([[x - 24, 150], [x - 20, 122], [x + 20, 122], [x + 24, 150]], isOpen ? 'fill-main' : 'fill-faint', true) + (isOpen ? rect(x - 40, 22, 80, 34, 'fill-soft', 12) + dot(x - 6, 64, 'fill-soft', 4) + text(x, 44, id === 'unreliable' ? 'thoughts?' : 'thoughts', 'strong') : '') + (id === 'first' || id === 'unreliable' ? (i === 1 ? text(x, 168, '“I”', 'strong') : '') : id === 'second' ? '' : i === 1 && id !== 'all' ? text(x, 168, '“she”', 'strong') : '');
		return svg(340, 176, `${Books.find(Books.VOICES, id).name}: ${open.length === 3 ? 'you can see into everyone' : open.length ? 'you can see into one person' : 'it’s about you'}`, heads.map((x, i) => person(x, open.includes(i), i)).join('') + (id === 'second' ? text(170, 40, 'You are in the story.', 'strong') + arrow(170, 48, 170, 68, 'look-second') + text(170, 168, '“you”', 'strong') : '') + (id === 'all' ? text(170, 168, 'the narrator knows them all', 'small') : ''));
	}
	return { ...Draw.figures, beats, arc, scheme, voice };
})();
