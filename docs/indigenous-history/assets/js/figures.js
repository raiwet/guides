// Draws the pictures in the lessons, problems and tools, as SVG. Colours come from the page. They're all the shared ones,
// from learn-parts.js: timeline, flow, bars, crowd and cells. Old years are written here, since people have been here so long.
const Figures = (function () {
	const year = at => at < -1000 ? `${Draw.whole(Math.round((2000 - at) / 100) * 100)} years ago` : String(at);
	return { ...Draw.figures, timeline: set => Draw.figures.timeline({ when: year, ...set }) };
})();
