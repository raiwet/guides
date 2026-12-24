// Draws the pictures in the lessons, problems and tools, as SVG. Colours come from the page. graph, bars, timeline, flow, cells
// and the rest are shared, from learn-parts.js. The one that's only for history:
//   spans   { spans: [{ name, at, to, picked }], from, to, mark }: stretches of time side by side, with a line at one year
const Figures = (function () {
	const { text, rect, line, svg, clamp } = Draw, { plain, line: flat } = Past;
	function spans({ spans, from = Math.min(...spans.map(({ at }) => at)), to = Math.max(...spans.map(({ to }) => to)), mark, label = 'Who was around when' }) {
		const left = 8, right = 332, high = 25, tall = spans.length * high + 30, X = at => left + (clamp(at, from, to) - from) / Math.max(1, to - from) * (right - left);
		return svg(340, tall, `${label}: ${spans.map(({ name, at, to }) => `${name}, ${plain(at)} to ${plain(to)}`).join('; ')}`, Draw.steps(from, to, 4).map(tick => line(X(tick), 0, X(tick), tall - 24, 'grid') + text(clamp(X(tick), 24, 316), tall - 8, tick === 0 ? '1' : plain(tick), 'small')).join('')
			+ spans.map(({ name, at, to: end, picked }, i) => { const a = X(at), b = X(end), wide = Math.max(4, b - a), middle = clamp((a + b) / 2, 70, 270); return rect(a, i * high + 4, wide, 17, picked ? 'fill-second' : 'fill-soft', 5) + text(middle, i * high + 17, name, 'over strong'); }).join('')
			+ (mark === undefined ? '' : line(X(mark), 0, X(mark), tall - 24, 'marker')));
	}
	return { ...Draw.figures, spans, timeline: set => Draw.figures.timeline({ when: plain, ...set }) };
})();
