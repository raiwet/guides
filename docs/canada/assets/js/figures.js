// Draws the pictures in the lessons, problems and tools, as SVG. Colours come from the page. bars, timeline, flow, cells,
// chamber and the rest are shared, from learn-parts.js. Only the map is Canada's own:
//   map   { looks: { SK: 'fill-second' }, notes: { SK: '14' }, names }: a tile for each province and territory
const Figures = (function () {
	const { text, rect, svg } = Draw;
	function map({ looks = {}, notes, names = true, label = 'Map of Canada in tiles' }) {
		const size = 40, step = 42;
		return svg(340, step * 4 + 4, `${label}. ${Facts.PLACES.filter(({ id }) => looks[id]).map(({ name, id }) => notes?.[id] ? `${name}: ${notes[id]}` : names ? name : '').filter(Boolean).join(', ')}`, Facts.PLACES.map(({ id, tile: [x, y] }) => {
			const look = looks[id] ?? 'fill-faint', dark = ['fill-main', 'fill-second', 'fill-third'].includes(look), left = 3 + x * step, top = 3 + y * step, note = notes?.[id];
			return rect(left, top, size, size, look, 7) + (names ? text(left + size / 2, top + (note ? 17 : 25), id, dark ? 'on-colour' : 'strong') : '') + (note ? text(left + size / 2, top + (names ? 32 : 25), note, `tile-note ${dark ? 'on-colour' : ''}`) : '');
		}).join(''));
	}
	return { ...Draw.figures, map };
})();
