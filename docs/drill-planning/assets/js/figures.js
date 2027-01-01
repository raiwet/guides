// The drawings. Each takes what's drawn and gives back SVG. graph, bars, flow and so on are in learn-parts.js. Nothing here
// touches the page.
//   side    { wide, deep, veins, holes, marks, label }     a true-scale section. veins: [{ at, dip, thick, from, to }], at is where it meets
//                                                             the surface, and it dips to the right. holes: [{ points, look, name, collar }], as [across, down]. collar: false for a line that isn't a hole
//                                                             top: the ground, if it isn't flat, as [across, down]. fits: a number in the picture's name, if two on a page could match
//   map     { gap, along, long, wide, turn, half }         a grid of holes from above, with a target on it
//   long    { holes, picks, shoot, names }                    a vein face on, with where each hole cut it
//   layout  { way }                                         four ways to lay out the first holes
//   cores   { picked }                                     core sizes, side by side, to scale
//   across  { gap, long, turn }                             lines of holes from above, and a long, thin target
//   cloud   { side, updown, wide, tall }                    where a hole could land, and the target, looking along the hole
//   plan    { spots, strike, dip, next }                    holes on a map that cut one surface: [{ east, north, name }], with how it lies
const Figures = (function () {
	const { svg, rect, text, line, dot, path, clamp, whole } = Draw, { sin, cos, tan } = Geometry;
	const LONG = { holes: [[60, 60, 2], [120, 60, 6], [180, 62, 3], [120, 110, 5], [185, 112, 12], [60, 112, 1], [240, 112, 4], [185, 160, 3]], picks: { A: [185, 205], B: [250, 165], C: [310, 112], D: [60, 165] } };  // across, down, grade × thickness

	function side({ wide, deep, veins = [], holes = [], marks = [], label, top = null }) {
		const scale = Math.min(332 / wide, 250 / deep), across = wide * scale, left = (340 - across) / 2, X = x => left + x * scale, Y = y => 22 + y * scale, tall = Y(deep) + 22, bar = Draw.steps(0, wide, 5)[1];
		const land = top ? [...top, [wide, deep], [0, deep]].map(([x, y]) => [X(x), Y(y)]) : null, clip = `side${Math.round(wide)}${Math.round(deep)}${top ? Math.round(top.at(-1)[1] * 10 + top[0][1]) : ''}`, body = ({ at, dip, thick, from = 0, to = deep }) => { const lean = dip >= 89.9 ? 0 : 1 / tan(dip), span = thick / sin(dip), x = y => at + y * lean; return path([[X(x(from)), Y(from)], [X(x(from) + span), Y(from)], [X(x(to) + span), Y(to)], [X(x(to)), Y(to)]], 'ore-body', true); };
		return svg(340, tall, label, `<clipPath id="${clip}">${land ? path(land, '', true) : `<rect x="${X(0).toFixed(1)}" y="22" width="${across.toFixed(1)}" height="${(deep * scale).toFixed(1)}"/>`}</clipPath>` + (land ? path(land, 'ground', true) : rect(X(0), Y(0), across, deep * scale, 'ground')) + `<g clip-path="url(#${clip})">` + veins.map(body).join('') + holes.map(({ points, look = 'look-text' }) => path(points.map(([x, y]) => [X(x), Y(y)]), `series ${look}`)).join('') + '</g>'
			+ (top ? path(top.map(([x, y]) => [X(x), Y(y)]), 'axis outline') : line(X(0), Y(0), X(wide), Y(0), 'axis')) + holes.filter(({ collar = true }) => collar).map(({ points: [[x, y]], name = '' }) => dot(X(x), Y(y), 'spot fill-main', 5) + (name ? text(clamp(X(x), 18, 322), Y(y) - 9, name, 'strong') : '')).join('') + marks.map(({ x, y, name = '', side = 'right' }) => dot(X(x), Y(y), 'spot fill-second', 6) + (name ? text(X(x) + (side === 'left' ? -10 : 10), Y(y) + 4, name, `over strong ${side === 'left' ? 'at-end' : 'at-start'}`) : '')).join('')
			+ line(X(0), tall - 9, X(bar), tall - 9, 'series look-text') + text(X(bar) + 6, tall - 5, `${bar} m`, 'small at-start'));
	}

	function map({ gap, along = gap, long, wide, turn = 30, half = Math.max(gap, along) * 2.2, at = [0.35, 0.4] }) {
		const scale = 118 / half, X = x => 170 + x * scale, Y = y => 122 - y * scale, spots = [], I = Math.ceil(half / along), J = Math.ceil(half / gap), cx = at[0] * along, cy = at[1] * gap, inside = (x, y) => (((x - cx) * cos(turn) + (y - cy) * sin(turn)) / (long / 2)) ** 2 + (((y - cy) * cos(turn) - (x - cx) * sin(turn)) / (wide / 2)) ** 2 <= 1;
		for (let i = -I; i <= I; i++) for (let j = -J; j <= J; j++) if (Math.abs(i * along) <= half * 0.97 && Math.abs(j * gap) <= half * 0.97) spots.push([i * along, j * gap]);
		return svg(340, 244, `Holes every ${whole(gap)} m, and a target ${whole(long)} m by ${whole(wide)} m`, `<clipPath id="map-edge"><rect x="52" y="4" width="236" height="236"/></clipPath>` + rect(52, 4, 236, 236, 'ground') + `<g clip-path="url(#map-edge)"><ellipse cx="${X(cx).toFixed(1)}" cy="${Y(cy).toFixed(1)}" rx="${(long / 2 * scale).toFixed(1)}" ry="${(wide / 2 * scale).toFixed(1)}" transform="rotate(${(-turn).toFixed(1)} ${X(cx).toFixed(1)} ${Y(cy).toFixed(1)})" class="ore-body"/></g>` + spots.map(([x, y]) => dot(X(x), Y(y), `spot ${inside(x, y) ? 'fill-second' : 'fill-main'}`, spots.length > 80 ? 3.5 : inside(x, y) ? 7 : 5)).join(''));
	}

	function long({ picks = [], shoot = false, names = true, picked = '' }) {
		return svg(340, 250, `A vein seen face on. ${LONG.holes.map(([, , value]) => value).join(', ')}: grade times thickness where each hole cut it`, rect(4, 18, 332, 206, 'ground') + (shoot ? path([[80, 24], [140, 24], [306, 224], [214, 224]], 'ore-body', true) : '') + line(4, 18, 336, 18, 'axis') + text(8, 13, 'surface', 'small at-start') + text(332, 243, 'numbers are g/t × metres', 'small at-end')
			+ LONG.holes.map(([x, y, value]) => dot(x, y, 'spot fill-main', 4 + value * 0.55) + (names ? text(x + 8 + value * 0.5, y - 7, String(value), 'strong over at-start') : '')).join('') + picks.map(name => { const [x, y] = LONG.picks[name]; return `<circle cx="${x}" cy="${y}" r="12" class="fill-none outline-picked"/>${text(x, y + 4.5, name, picked === name ? 'strong marker-name over' : 'strong')}`; }).join(''));
	}

	function layout({ way }) {
		const vein = [{ at: 62, dip: 62, thick: 12 }], hole = (x, dip, long, name) => ({ points: [[x, 0], [x + (dip > 90 ? 1 : -1) * long * Math.abs(cos(dip)), long * sin(dip)]], name });
		const holes = { one: [hole(150, 50, 150, '1')], under: [hole(150, 45, 130, '1 and 2'), hole(150, 66, 175, '')], scissor: [hole(165, 50, 165, '1'), hole(26, 130, 150, '2')], fence: [hole(90, 50, 95, '1'), hole(148, 50, 95, '2'), hole(206, 50, 95, '3'), hole(264, 50, 95, '4')] }[way];
		return side({ wide: 280, deep: 170, veins: vein, holes, label: `First holes: ${{ one: 'one hole', under: 'two holes from one pad, one under the other', scissor: 'two holes drilled at each other', fence: 'four holes in a line, each starting above the end of the last' }[way]}` });
	}

	function cores({ picked = '' }) { let x = 14; return svg(340, 150, `Core sizes: ${Plans.SIZES.map(({ id, core }) => `${id} ${core} mm`).join(', ')}`, Plans.SIZES.map(({ id, core, hole }) => { const r = hole * 0.31, c = core * 0.31, cx = x + 38; x += 80; return dot(cx, 60, 'fill-faint', r) + dot(cx, 60, `spot ${id === picked ? 'fill-second' : 'fill-main'}`, c) + text(cx, 120, id, 'strong') + text(cx, 137, `${core} mm`, 'small'); }).join('')); }

	function across({ gap, long, turn }) {
		const half = Math.max(gap * 1.6, long * 0.62), scale = 118 / half, X = x => 170 + x * scale, Y = y => 122 - y * scale, at = gap * 0.28, many = Math.floor(half / gap + 0.5), lines = Array.from({ length: 2 * many + 2 }, (_, i) => (i - many - 0.5) * gap).filter(y => Math.abs(y) < half), dx = long / 2 * cos(turn), dy = long / 2 * sin(turn), crossed = y => Math.abs(y - at) <= Math.abs(dy) + 1e-9;
		return svg(340, 244, `Lines ${whole(gap)} m apart, and a target ${whole(long)} m long at ${whole(turn)}° to them`, rect(52, 4, 236, 236, 'ground') + lines.map(y => line(52, Y(y), 288, Y(y), `series ${crossed(y) ? 'look-second' : 'look-faint'}`)).join('') + line(X(-dx), Y(at - dy), X(dx), Y(at + dy), 'target-line') + lines.filter(crossed).map(y => dot(X(Math.abs(dy) < 1e-9 ? 0 : (y - at) / dy * dx), Y(y), 'spot fill-second', 6)).join(''));
	}

	function cloud({ side: wideOff, updown, wide, tall }) {
		const scale = 104 / Math.max(wideOff * 2.6, updown * 2.6, wide * 0.62, tall * 0.62), X = x => 170 + x * scale, Y = y => 118 - y * scale, ring = (times, look) => `<ellipse cx="170" cy="118" rx="${Math.max(1, wideOff * times * scale).toFixed(1)}" ry="${Math.max(1, updown * times * scale).toFixed(1)}" class="fill-none ${look}"/>`;
		return svg(340, 250, `Where the hole could land, against a target ${whole(wide)} by ${whole(tall)} m`, rect(4, 4, 332, 228, 'ground') + rect(X(-wide / 2), Y(tall / 2), wide * scale, tall * scale, 'ore-body') + Array.from({ length: 48 }, (_, i) => { const turn = i * 2.399963, far = Math.sqrt(-2 * Math.log(1 - (i + 0.5) / 48)); return dot(X(wideOff * far * Math.cos(turn)), Y(updown * far * Math.sin(turn)), 'spot fill-second', 3); }).join('') + ring(1, 'look-text series') + ring(2, 'look-text series') + dot(170, 118, 'spot fill-main', 5) + text(8, 246, 'dots are 48 tries. Rings: 39% and 86% land inside', 'small at-start'));
	}

	function plan({ spots, strike, dip, next = null }) {
		const all = next ? [...spots, next] : spots, xs = all.map(({ east }) => east), ys = all.map(({ north }) => north), mid = list => (Math.min(...list) + Math.max(...list)) / 2, half = Math.max(1, Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys)) * 0.72, scale = 104 / half, X = x => 170 + (x - mid(xs)) * scale, Y = y => 122 - (y - mid(ys)) * scale, cx = spots.reduce((sum, { east }) => sum + east, 0) / spots.length, cy = spots.reduce((sum, { north }) => sum + north, 0) / spots.length, e = sin(strike), n = cos(strike);
		return svg(340, 244, `A map of the holes. The surface strikes ${whole(strike)}° and dips ${whole(dip)}°`, rect(52, 4, 236, 236, 'ground') + (dip > 0.5 ? line(X(cx) - e * 46, Y(cy) + n * 46, X(cx) + e * 46, Y(cy) - n * 46, 'series look-second') + line(X(cx), Y(cy), X(cx) + n * 16, Y(cy) + e * 16, 'series look-second') + text(X(cx) + n * 30, Y(cy) + e * 30 + 4, `${whole(dip)}°`, 'strong over') : '') + all.map(({ east, north, name }) => dot(X(east), Y(north), `spot ${next && east === next.east && north === next.north ? 'fill-second' : 'fill-main'}`, 6) + text(X(east), Y(north) - 11, name, 'strong over')).join('') + text(276, 30, 'N', 'strong') + Draw.arrow(276, 62, 276, 36, 'look-text'));
	}
	return { ...Draw.figures, side, map, long, layout, cores, across, cloud, plan, LONG };
})();
