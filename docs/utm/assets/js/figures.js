// The drawings, as SVG. Nothing here touches the page. Colours are classes: learn-parts.css and style.css.
// Most are in geodesy-figures.js, shared with the Geodesy Guide. These are this guide's own:
//   ray        { bearing }            a line out from one point, and how far it goes each way
//   patch      { corners }            a piece of ground, with its corners numbered: [{ east, north }]
const Figures = (function () {
	const { clamp, path, line, text, rect, dot, svg, arrow, say, whole } = Draw, on = (x, y, said, look = 'small') => text(x, y, said, `on-land ${look}`);
	function ray({ bearing, far = 1000 }) {
		const a = bearing * Math.PI / 180, x = 170 + Math.sin(a) * 78, y = 100 - Math.cos(a) * 78, e = Math.sin(a) * far, n = Math.cos(a) * far;
		return svg(340, 212, `A line at ${say(bearing)}° for ${whole(far)} m`, rect(0, 4, 340, 190, 'paper') + line(170, 12, 170, 188, 'grid') + line(60, 100, 280, 100, 'grid') + line(170, 100, x, 100, 'dashes') + line(x, 100, x, y, 'dashes') + arrow(170, 100, x, y, 'mark-b thick') + dot(170, 100, 'fill-main', 4) + on(170, 20, 'grid north') + on(clamp((170 + x) / 2, 40, 300), y < 100 ? 116 : 92, `${whole(Math.abs(e))} m ${e < 0 ? 'west' : 'east'}`) + on(clamp(x + (e < 0 ? -8 : 8), 70, 270), clamp((100 + y) / 2 + 4, 30, 180), `${whole(Math.abs(n))} m ${n < 0 ? 'south' : 'north'}`, e < 0 ? 'small at-end' : 'small at-start') + text(170, 209, `${say(bearing)}° from grid north`, 'strong'));
	}
	function patch({ corners }) {
		const es = corners.map(({ east }) => east), ns = corners.map(({ north }) => north), [w, s] = [Math.min(...es), Math.min(...ns)], big = Math.max(Math.max(...es) - w, (Math.max(...ns) - s) * 1.5, 1), k = 230 / big, wide = (Math.max(...es) - w) * k, high = (Math.max(...ns) - s) * k, at = ({ east, north }) => [170 - wide / 2 + (east - w) * k, 98 + high / 2 - (north - s) * k];
		return svg(340, 200, `A piece of ground with ${corners.length} corners`, rect(0, 4, 340, 190, 'paper') + path(corners.map(at), 'zone-b heavy-edge', true) + corners.map((one, i) => { const [x, y] = at(one); return dot(x, y, 'fill-second', 4) + on(clamp(x + (x < 170 ? -12 : 12), 10, 330), clamp(y + (y < 98 ? -6 : 14), 16, 190), String(i + 1), 'strong'); }).join(''));
	}
	return { ...GeodesyFigures, ray, patch };
})();
