// The drawings, as SVG. Nothing here touches the page. Colours are classes: learn-parts.css and style.css.
// Many are in geodesy-figures.js, shared with the UTM Guide. These are this guide's own:
//   curve      { high }               how far you can see, from a height
//   plumb      { side }               a plumb line beside heavy rock: -1, 0 or 1
//   fix        { many }               distances from GPS satellites, and where they meet
//   moon       { hour }               the earth's tides, and where you are at an hour
//   dishes     { angle }              two telescopes and one quasar
//   twins      { step }               the GRACE satellites passing over something heavy: 0 to 3
//   axes       { lat, lon }           X, Y and Z from the earth's centre
const Figures = (function () {
	const { clamp, path, line, text, rect, dot, svg, arrow, say, whole } = Draw, on = (x, y, said, look = 'small') => text(x, y, said, `on-land ${look}`), range = (from, to, step) => Array.from({ length: Math.floor((to - from) / step + 1e-9) + 1 }, (_, i) => from + i * step), round = (cx, cy, rx, ry, look) => path(range(0, 360, 6).map(a => [cx + Math.cos(a * Math.PI / 180) * rx, cy + Math.sin(a * Math.PI / 180) * ry]), look, true);
	const km = metres => metres < 10000 ? `${say(metres / 1000, 2)} km` : `${whole(metres / 1000)} km`;

	function curve({ high }) {
		const R = 260, cx = 110, cy = 110 + R, tall = 12 + Math.sqrt(high) * 1.1, eye = 110 - tall, a = Math.acos(R / (R + tall)), x = cx + Math.sin(a) * R, y = cy - Math.cos(a) * R;
		return svg(340, 200, `From ${whole(high)} m up, the horizon is ${km(Earth.horizon(high))} away`, rect(0, 4, 340, 178, 'sky') + path([...range(-28, 62, 2).map(d => [cx + Math.sin(d * Math.PI / 180) * R, cy - Math.cos(d * Math.PI / 180) * R]), [340, 182], [0, 182]].map(([px, py]) => [clamp(px, 0, 340), Math.min(py, 182)]), 'sea edge', true) + line(cx, 110, cx, eye, 'heavy') + dot(cx, eye, 'fill-second', 4) + line(cx, eye, x + (x - cx) * 0.25, y + (y - eye) * 0.25, 'dashes') + dot(x, y, 'fill-main', 4) + on(clamp(cx - 8, 40, 300), clamp(eye - 8, 16, 100), `${whole(high)} m`, 'strong at-end') + on(clamp(x + 8, 120, 250), y - 12, km(Earth.horizon(high)), 'strong at-start') + text(170, 198, 'not to scale', 'small'));
	}
	function plumb({ side }) {
		const lean = side * 16, hill = side < 0 ? 62 : 278;
		return svg(340, 206, side ? 'A plumb line leans toward a mountain' : 'With nothing heavy beside it, a plumb line points straight down', rect(0, 4, 340, 178, 'sky') + (side ? path([[hill - 62, 124], [hill - 20, 44], [hill, 56], [hill + 18, 34], [hill + 62, 124]], 'ground edge', true) : '') + rect(0, 124, 340, 58, 'ground edge') + line(170, 20, 170, 164, 'dashes') + line(170, 30, 170 + lean, 112, 'heavy') + path([[164 + lean, 108], [176 + lean, 108], [170 + lean, 124]], 'fill-second', true) + on(170 - Math.sign(side || 1) * 10, 176, 'straight to the ellipsoid', 'small') + on(170 - Math.sign(side || 1) * 14, 66, 'plumb line', `small ${side < 0 ? 'at-start' : 'at-end'}`) + (side ? on(hill, 106, 'heavy rock') : '') + text(170, 200, side ? 'leaning far more than it really does' : 'nothing to pull it sideways', 'small'));
	}
	function fix({ many }) {
		const me = [176, 118], sky = [[62, 40, 'zone-a'], [286, 48, 'zone-b'], [214, 190, 'zone-c']].slice(0, Math.min(3, many)), far = ([x, y]) => Math.hypot(x - me[0], y - me[1]);
		return svg(340, 232, `${many} satellite${many > 1 ? 's' : ''}, each with a circle of places that are the right distance away`, rect(0, 0, 340, 210, 'paper') + sky.map(one => round(one[0], one[1], far(one), far(one), 'picked-edge')).join('') + rect(0, 210, 340, 22, 'sheet-edge') + sky.map(([x, y], i) => rect(x - 5, y - 5, 10, 10, 'fill-main') + line(x - 13, y, x + 13, y, 'heavy') + on(x, y - 12, String(i + 1), 'strong')).join('') + (many >= 3 ? dot(...me, 'fill-second', 6) + on(me[0] + 10, me[1] + 4, 'you', 'strong at-start') : '') + text(170, 227, ['one distance: anywhere on the circle', 'two: one of two spots', 'three: one spot', 'four: and the time, too'][many - 1], 'small')).replace(/<svg /, '<svg style="overflow: hidden" ');
	}
	function moon({ hour }) {
		const a = -hour * 15 * Math.PI / 180, x = 128 + Math.cos(a) * 62, y = 100 + Math.sin(a) * 62, k = Math.cos(a) ** 2, rx = 62 + 12, ry = 62 - 6, r = 1 / Math.sqrt((Math.cos(a) / rx) ** 2 + (Math.sin(a) / ry) ** 2);
		return svg(340, 200, 'The earth stretched a little toward the moon, and away from it', rect(0, 4, 340, 178, 'night') + round(128, 100, rx, ry, 'sea') + round(128, 100, 62, 62, 'ring') + dot(312, 100, 'moon', 11) + arrow(222, 100, 288, 100, 'moon-line') + dot(128 + Math.cos(a) * r, 100 + Math.sin(a) * r, 'fill-second', 6) + text(312, 128, 'moon', 'light') + text(20, 24, k > 0.8 ? 'high' : k < 0.2 ? 'low' : 'between', 'light at-start') + text(170, 197, 'stretched thousands of times', 'small'));
	}
	function dishes({ angle }) {
		const a = angle * Math.PI / 180, dish = (x, n) => line(x, 168, x, 146, 'heavy') + path(range(-60, 60, 10).map(d => { const t = (d * Math.PI / 180); return [x + Math.cos(a) * -4 + Math.sin(a) * 20 * Math.sin(t) + Math.cos(a) * 9 * (1 - Math.cos(t) * 1.6), 138 + Math.sin(a) * 4 + Math.cos(a) * 20 * Math.sin(t) - Math.sin(a) * 9 * (1 - Math.cos(t) * 1.6)]; }), 'heavy') + on(x, 184, n), ray = x => line(x + Math.cos(a) * 10, 138 - Math.sin(a) * 10, x + Math.cos(a) * 128, 138 - Math.sin(a) * 128, 'ray'), extra = 180 * Math.cos(a), px = 70 + Math.cos(a) * extra, py = 138 - Math.sin(a) * extra;
		return svg(340, 206, 'Two telescopes hear the same quasar at slightly different times', rect(0, 4, 340, 188, 'paper') + rect(0, 168, 340, 24, 'ground edge') + ray(70) + ray(250) + (extra > 12 ? line(250, 138, px, py, 'dashes') + line(70 + Math.cos(a) * 8, 138 - Math.sin(a) * 8, px, py, 'picked-edge') : '') + dish(70, 'first') + dish(250, 'second') + text(170, 203, extra > 12 ? 'the thick part is the extra distance' : 'straight overhead, they hear it together', 'small')).replace(/<svg /, '<svg style="overflow: hidden" ');
	}
	function twins({ step }) {
		const at = [[40, 100], [80, 154], [152, 200], [222, 282]][step], gap = at[1] - at[0];
		return svg(340, 196, `The two satellites are ${['their usual distance', 'farther apart', 'closer together', 'back to usual'][step]}`, rect(0, 4, 340, 108, 'night') + rect(0, 112, 340, 66, 'ground edge') + path([[140, 112], [150, 92], [170, 86], [190, 92], [200, 112]], 'ice edge', true) + on(170, 130, 'ice') + at.map(x => rect(x - 9, 42, 18, 9, 'moon')).join('') + line(at[0] + 9, 46, at[1] - 9, 46, 'ray') + text((at[0] + at[1]) / 2, 34, `${gap === 60 ? 'usual' : gap < 60 ? 'closer' : 'farther'}`, 'light') + arrow(20, 72, 60, 72, 'moon-line') + text(170, 193, 'changes too small to see, drawn large', 'small'));
	}
	function axes({ lat, lon }) {
		const c = [150, 112], R = 72, q = (x, y, z) => [c[0] + y * 0.86 * R - x * 0.42 * R, c[1] - z * 0.94 * R + x * 0.34 * R + y * 0.1 * R], [p, l] = [lat * Math.PI / 180, lon * Math.PI / 180], v = [Math.cos(p) * Math.cos(l), Math.cos(p) * Math.sin(l), Math.sin(p)], at = q(...v), flat = q(v[0], v[1], 0), axis = (e, name, dx, dy) => arrow(...c, ...q(...e), 'mark-a') + on(q(...e)[0] + dx, q(...e)[1] + dy, name, 'strong');
		return svg(340, 212, 'X, Y and Z from the middle of the earth', rect(0, 4, 340, 204, 'paper') + round(...c, R, R, 'earth edge') + path(range(0, 360, 8).map(d => q(Math.cos(d * Math.PI / 180), Math.sin(d * Math.PI / 180), 0)), 'dashes', true) + axis([1.45, 0, 0], 'X', -10, 8) + axis([0, 1.5, 0], 'Y', 12, 6) + axis([0, 0, 1.32], 'Z', 12, 4) + line(...c, ...flat, 'picked-edge') + line(...flat, ...at, 'picked-edge') + dot(...at, 'fill-second', 6) + on(266, 30, 'Z: to the North Pole', 'small') + on(262, 196, 'X: 0° on the equator', 'small'));
	}
	return { ...GeodesyFigures, curve, plumb, fix, moon, dishes, twins, axes };
})();
