// The drawings. Each takes what's drawn and gives back SVG. The fossils themselves are in shapes.js, the time chart in time.js,
// and graph, bars and so on are in learn-parts.js. Nothing here touches the page.
//   fossil  { id, named, mirror }       one fossil. named writes its name under it. mirror draws the line it's even across
//   several { ids, named, picked }      a few, side by side
//   kept    { id }                      what each way of keeping a fossil looks like, in a slice of rock
//   funnel  { rows }                    fewer and fewer: [{ name, share }]
//   colour  { picked }                  the conodont colours
const Figures = (function () {
	const { svg, rect, text, line, dot, path, lines } = Draw, find = id => Record.find(id), LINES = { clam: 'the join between the two shells', lampshell: 'the middle of each shell' };
	const fossil = ({ id, named = true, mirror }) => svg(340, named ? 196 : 176, named ? `${find(id).name}. ${find(id).look}` : 'A fossil to name', Shapes.draw(id, 170, 88, 1.6) + (mirror === 'lampshell' ? line(170, 6, 170, 170, 'mirror') : '') + (named ? text(170, 190, find(id).name, 'strong') : ''));
	function several({ ids, named = true, picked }) {
		const across = Math.min(ids.length, 3), step = 340 / across, high = named ? 118 : 100;
		return svg(340, Math.ceil(ids.length / across) * high + 4, named ? ids.map(id => find(id).name).join(', ') : `${ids.length} fossils`, ids.map((id, i) => { const x = (i % across + 0.5) * step, y = Math.floor(i / across) * high; return (id === picked ? rect(x - step / 2 + 4, y + 2, step - 8, high - 4, 'fill-none outline-picked', 10) : '') + Shapes.draw(id, x, y + 50, 0.82) + (named ? text(x, y + 110, find(id).name.replace(/ \(.*/, ''), 'bar-name') : ''); }).join(''));
	}
	function kept({ id }) {
		const back = rect(20, 10, 300, 130, 'bed', 10) + path([[20, 100], [320, 100], [320, 130], [310, 140], [30, 140], [20, 130]], 'bed-2', true), show = { same: Shapes.draw('shark', 170, 68, 1.05), filled: Shapes.draw('mammoth', 170, 68, 1.1), swapped: `<g class="gold">${Shapes.draw('ammonite', 166, 70, 1.05)}</g>`, film: Shapes.draw('fern', 170, 66, 1.05) };
		const inside = show[id] ?? (id === 'mould' ? `<ellipse cx="100" cy="68" rx="42" ry="30" class="hole"/>` + text(100, 122, 'mould', 'on-pale') + `<ellipse cx="240" cy="68" rx="42" ry="30" class="bed-2"/><path d="M204 74Q240 98 276 74M208 60Q240 84 272 60" class="crease"/>` + text(240, 122, 'cast', 'on-pale') : `<path d="M170 14Q218 52 214 86Q206 126 170 126Q134 126 126 86Q122 52 170 14Z" class="amber"/><ellipse cx="170" cy="82" rx="7" ry="13" class="hole"/><path d="M170 66v-8M164 76l-14-9M163 84l-16 1M165 92l-12 10M176 76l14-9M177 84l16 1M175 92l12 10" class="crease-bold"/>`);
		return svg(340, 150, Record.way(id).name, back + inside);
	}
	// Each bar is what's left of the one above, on a scale that goes up ten times at each step
	function funnel({ rows }) {
		return svg(340, rows.length * 40 + 4, rows.map(({ name, left }) => `${name}: ${left}`).join('. '), rows.map(({ name, left, size }, i) => { const y = i * 40, wide = Math.max(3, size * 328); return text(6, y + 14, name, 'bar-name at-start') + text(334, y + 14, left, 'bar-name strong at-end') + rect(6, y + 20, 328, 12, 'fill-faint', 6) + rect(6, y + 20, wide, 12, i === rows.length - 1 ? 'fill-second' : 'fill-main', 6); }).join(''));
	}
	const colour = ({ picked }) => svg(340, 96, Record.COLOURS.map(({ index, name }) => `${index}: ${name}`).join(', '), Record.COLOURS.map(({ index, from, to }, i) => { const x = 4 + i * 56; return (picked === i ? rect(x - 1, 1, 54, 92, 'fill-none outline-picked', 8) : '') + `<g transform="translate(${x + 26} 34) scale(0.46)"><path d="M-46 18Q-30 34 44 24Q46 16 40 12L35 14L32 4L27 14L23 2L18 13L13 -2L8 12L2 -6L-3 12L-8 -8L-14 11L-24 -36Q-34 -20 -34 8Z" class="heat-${i + 1}"/></g>` + text(x + 26, 68, String(index), 'strong') + text(x + 26, 84, `${from}\u2013${to}°`, 'small'); }).join(''));
	return { ...Draw.figures, ...Time.figures, fossil, several, kept, funnel, colour };
})();
