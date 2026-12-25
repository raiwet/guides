// Draws the pictures in the lessons, problems and tools, as SVG. Colours come from the page. graph, bars, flow, cells and the rest
// are shared, from learn-parts.js. The ones only for this guide:
//   ladderOfClouds { picked, names }  the ten clouds at their heights. names: false leaves the words off
//   cloud    { id }                   one cloud by itself
//   front    { kind }                 a cold or warm front, cut in half
//   low      { names, spot }          a low from above, with its fronts, wind and rain. spot is where you are, 0 to 5
//   lines    { apart, name }          pressure lines, close or far apart, with the wind along them
//   turn     { lat, name }            a thing thrown north, and how far it seems to turn
//   belts    { picked }               half the Earth, with its belts of rising and sinking air
//   storm    { show }                 a thunderstorm, cut in half, with one part picked out: up, down, hail, anvil or wall
//   layers   { warm, ground }         what falls through a warm layer so many m thick, onto ground at a temperature
//   mountain { steps, wet }           air going over a mountain, with temperatures. steps are [height in m, °C]
//   year     { town }                 a town's usual highs and lows through the year, and its wet
const Figures = (function () {
	const { svg, text, line, rect, dot, path, clamp, fixed, say, arrow } = Draw;
	const blob = (x, y, r, look) => dot(x, y, look, r), smooth = (d, look) => `<path d="${d}" class="${look}"/>`;

	// Each cloud's shape, about a middle, some 60 wide
	const SHAPES = {
		cirrus: (x, y) => [[-26, 4], [-6, -4], [14, 2]].map(([a, b]) => smooth(`M${x + a} ${y + b}q10 -9 24 -3M${x + a + 3} ${y + b + 4}q9 -5 18 -2`, 'series look-faint')).join(''),
		cirrostratus: (x, y) => rect(x - 34, y - 4, 68, 7, 'fill-faint', 3) + smooth(`M${x - 13} ${y + 1}a13 13 0 0 1 26 0`, 'series look-faint'),
		cirrocumulus: (x, y) => [-24, -16, -8, 0, 8, 16, 24].map((a, i) => blob(x + a, y + (i % 2) * 6 - 3, 3, 'fill-faint')).join(''),
		altostratus: (x, y) => rect(x - 36, y - 7, 72, 14, 'fill-faint', 6),
		altocumulus: (x, y) => [-27, -15, -3, 9, 21].map((a, i) => blob(x + a, y + (i % 2) * 7 - 3, 6, 'fill-faint')).join(''),
		nimbostratus: (x, y) => rect(x - 36, y - 13, 72, 24, 'fill-soft', 6) + [-26, -13, 0, 13, 26].map(a => line(x + a, y + 13, x + a - 3, y + 22, 'series look-second')).join(''),
		stratus: (x, y) => rect(x - 36, y - 4, 72, 9, 'fill-soft', 4),
		stratocumulus: (x, y) => [-26, -9, 9, 26].map(a => `<ellipse cx="${x + a}" cy="${y}" rx="11" ry="7" class="fill-soft"/>`).join(''),
		cumulus: (x, y) => blob(x - 12, y - 2, 9, 'fill-soft') + blob(x + 1, y - 8, 12, 'fill-soft') + blob(x + 14, y - 1, 8, 'fill-soft') + rect(x - 21, y - 1, 43, 8, 'fill-soft', 3),
		cumulonimbus: (x, y) => { const t = y - 128; return smooth(`M${x - 38} ${t}L${x + 46} ${t}L${x + 22} ${t + 14}Q${x + 30} ${t + 44} ${x + 24} ${y}L${x - 24} ${y}Q${x - 30} ${t + 44} ${x - 16} ${t + 14}Z`, 'fill-soft') + [-16, -4, 8, 18].map(a => line(x + a, y + 2, x + a - 4, y + 16, 'series look-second')).join(''); },
	};
	function ladderOfClouds({ picked = null, names = true }) {
		const spots = { cirrus: [50, 34], cirrostratus: [142, 30], cirrocumulus: [232, 32], altostratus: [60, 104], altocumulus: [152, 100], nimbostratus: [64, 172], stratus: [60, 216], stratocumulus: [148, 206], cumulus: [214, 192], cumulonimbus: [292, 206] }, Y = high => 240 - high / 12000 * 220;
		return svg(340, 268, 'The ten main clouds, at their heights', [0, 2000, 6000, 12000].map(high => line(4, Y(high), 336, Y(high), 'grid')).join('') + Object.entries(spots).map(([id, [x, y]]) => { const made = SHAPES[id](x, y); return (id === picked ? made.replaceAll('fill-soft', 'fill-second').replaceAll('fill-faint', 'fill-second').replaceAll('look-faint', 'look-second') : made) + (names ? text(clamp(x, 40, 296), id === 'cumulonimbus' ? y + 28 : y + (id === 'nimbostratus' ? 32 : 19), Skies.find(Skies.CLOUDS, id).name.toLowerCase(), `over ${id === picked ? 'strong' : 'small'}`) : ''); }).join('') + [[2000, '2 km'], [6000, '6 km']].map(([high, name]) => text(214, Y(high) - 4, name, 'over small')).join('') + line(4, 240, 336, 240, 'series look-main'));
	}
	const cloud = ({ id }) => { const tall = id === 'cumulonimbus'; return svg(340, tall ? 190 : 100, 'A cloud', `<g transform="translate(170 ${tall ? 156 : 50}) scale(${tall ? 1 : 1.5})">${SHAPES[id](0, 0)}</g>` + line(4, tall ? 184 : 94, 336, tall ? 184 : 94, 'series look-main')); };

	function front({ kind }) {
		const isCold = kind === 'cold', edge = isCold ? [[4, 60], [90, 74], [160, 110], [196, 170], [200, 200]] : [[60, 200], [140, 172], [240, 118], [336, 66]];
		return svg(340, 236, isCold ? 'A cold front: cold air pushes under warm air, steeply, with tall clouds at its edge' : 'A warm front: warm air slides up over cold air, slowly, with layers of cloud far ahead', rect(4, 20, 332, 180, 'fill-faint') + path(isCold ? [...edge, [4, 200]] : [...edge, [336, 200]], 'fill-third', true) + path(edge, 'series look-main')
			+ (isCold ? `<g transform="translate(232 184)">${SHAPES.cumulonimbus(0, 0)}</g>` : `<g transform="translate(122 140)">${SHAPES.nimbostratus(0, 0)}</g><g transform="translate(212 92)">${SHAPES.altostratus(0, 0)}</g><g transform="translate(296 44)">${SHAPES.cirrus(0, 0)}</g>`) + (isCold ? arrow(40, 176, 110, 176, 'series look-second') + arrow(306, 150, 262, 90, 'series look-second') : arrow(20, 178, 66, 160, 'series look-second') + arrow(300, 184, 250, 184, 'series look-faint'))
			+ text(isCold ? 74 : 280, isCold ? 150 : 166, 'cold air', 'over strong') + text(isCold ? 304 : 40, isCold ? 186 : 130, 'warm air', 'over strong') + line(4, 200, 336, 200, 'series look-main') + text(170, 220, isCold ? 'it’s moving this way →' : 'it’s moving this way →, slowly', 'small'));
	}
	function low({ names = true, spot = null }) {
		const mid = [150, 110], spots = [[286, 96], [196, 76], [214, 172], [132, 200], [62, 132], [120, 56]];
		return svg(340, 268, 'A low from above, with a warm front to the east and a cold front to the south', [30, 58, 88, 120].map((r, i) => `<ellipse cx="${mid[0]}" cy="${mid[1]}" rx="${r * 1.25}" ry="${r}" class="${'grid'}" style="fill:none"/>`).join('')
			+ smooth('M152 104Q200 62 292 72L286 116Q210 104 160 112Z', 'fill-faint') + smooth('M150 114Q176 180 136 252L116 246Q144 176 140 116Z', 'fill-faint') + smooth('M140 104Q96 60 150 44Q220 40 250 60Q190 66 152 100Z', 'fill-faint')
			+ smooth('M150 110Q210 96 300 122', 'series look-second') + [[192, 103], [232, 106], [270, 114]].map(([x, y]) => smooth(`M${x - 8} ${y}a8 8 0 0 1 16 2z`, 'fill-second')).join('') + smooth('M150 110Q182 176 140 256', 'series look-main') + [[164, 146], [167, 184], [157, 222]].map(([x, y]) => path([[x, y - 9], [x + 13, y + 1], [x - 2, y + 9]], 'fill-main', true)).join('')
			+ [[250, 214, 236, 178], [262, 40, 214, 32], [66, 60, 48, 98], [54, 196, 88, 224]].map(all => arrow(...all, 'series look-faint')).join('') + text(mid[0] - 14, mid[1] + 6, 'L', 'over strong') + (names ? text(262, 160, 'warm sector', 'over small') + text(282, 92, 'steady rain', 'over small') + text(66, 168, 'cold, gusty', 'over small') + text(116, 34, 'snow in winter', 'over small') + text(214, 236, 'storms', 'over small') : '') + (spot === null ? '' : dot(...spots[spot], 'spot fill-third', 8) + text(spots[spot][0], spots[spot][1] - 13, 'you', 'over strong')) + text(22, 18, 'N ↑', 'small'));
	}
	function lines({ apart, name = '' }) {
		const gap = clamp(apart, 14, 80), many = Math.floor(190 / gap) + 1; let made = ''; for (let i = 0; i < many; i++) made += line(20, 24 + i * gap, 320, 24 + i * gap, 'series look-main') + text(332, 28 + i * gap, String(1012 - i * 4).slice(-4), 'over small at-end');
		const long = clamp(1500 / gap, 18, 110); return svg(340, 230, name || 'Pressure lines, and the wind along them', made + Array.from({ length: Math.max(1, many - 1) }, (_, i) => arrow(60, 24 + (i + 0.5) * gap, 60 + long * 1.7, 24 + (i + 0.5) * gap, 'series look-second')).slice(0, 6).join('') + text(170, 12, 'high', 'over strong') + text(170, 226, 'low', 'over strong'));
	}
	function turn({ lat }) {
		const bend = 90 * Math.sin(lat * Math.PI / 180), end = [170 + bend, 40];
		return svg(340, 210, `Thrown north at ${Math.abs(lat)}° ${lat < 0 ? 'south' : 'north'}, it seems to turn ${bend > 1 ? 'right' : bend < -1 ? 'left' : 'not at all'}`, line(170, 186, 170, 30, 'grid') + smooth(`M170 186Q170 100 ${fixed(end[0])} ${end[1]}`, 'series look-second') + dot(170, 186, 'spot fill-main', 6) + dot(...end, 'spot fill-second', 7) + text(170, 22, 'aimed here', 'small') + text(170, 206, 'thrown from here', 'small') + (Math.abs(bend) > 14 ? text(clamp(end[0], 44, 296), 62, 'lands here', 'over strong') : ''));
	}
	function belts({ picked = null }) {
		const cy = 150, R = 118, cx = 150, on = (lat, r = R) => [cx + r * Math.cos(lat * Math.PI / 180), cy - r * Math.sin(lat * Math.PI / 180)], look = id => id === picked ? 'over strong' : 'over small';
		const zone = (from, to, id) => { const all = []; for (let a = from; a <= to; a += 3) all.push(on(a)); all.push(on(to)); const [, y1] = on(from), [, y2] = on(to); return path([[cx, y1], ...all, [cx, y2]], id === picked ? 'fill-second' : 'fill-soft', true); };
		return svg(340, 300, 'Half the Earth: air rises at the equator and about 60°, and sinks at about 30° and the poles', zone(-10, 10, 'rain') + zone(10, 38, 'desert') + zone(38, 65, 'us') + zone(65, 90, 'pole') + `<path d="M${cx} ${cy - R}A${R} ${R} 0 0 1 ${cx} ${cy + R}" class="series look-main"/>` + line(cx, cy - R, cx, cy + R, 'grid')
			+ [[2, true], [30, false], [60, true], [86, false]].map(([lat, isUp]) => { const a = on(lat, isUp ? R + 4 : R + 30), b = on(lat, isUp ? R + 30 : R + 4); return arrow(...a, ...b, 'series look-second'); }).join('') + text(78, 154, 'equator: rain', look('rain')) + text(66, 100, '30°: deserts', look('desert')) + text(62, 62, '50°: us', look('us')) + text(84, 28, 'pole: dry, cold', look('pole')) + text(312, 156, 'up', 'small') + text(278, 74, 'down', 'small') + text(236, 24, 'up', 'small') + text(204, 286, 'the south’s the same, flipped', 'small'));
	}
	function storm({ show = null }) {
		const pick = id => show === id ? 'fill-second' : 'fill-soft', word = id => show === id ? 'over strong' : 'over small', way = id => `series look-${show === id ? 'second' : 'main'}`;
		return svg(340, 286, 'A thunderstorm cut in half: warm air goes up, spreads out in an anvil, and cold air and rain come down', smooth('M12 34L326 34L262 58L96 58Z', pick('anvil')) + smooth('M96 56Q84 120 108 196L236 196Q258 120 262 56Z', 'fill-soft') + smooth('M174 196L222 196L214 216L182 216Z', pick('wall')) + smooth('M112 120Q128 96 150 120L146 250L104 250Z', show === 'down' ? 'fill-second' : 'fill-faint')
			+ [[150, 226], [158, 208], [152, 186], [162, 164], [156, 240]].map(([x, y]) => dot(x, y, show === 'hail' ? 'fill-second' : 'fill-main', 4.5)).join('') + arrow(262, 244, 206, 214, way('up')) + arrow(200, 192, 196, 78, way('up')) + arrow(122, 140, 120, 236, way('down')) + arrow(116, 250, 62, 250, way('down')) + line(4, 260, 336, 260, 'series look-main')
			+ text(170, 26, 'anvil', word('anvil')) + text(236, 136, 'updraft', word('up')) + text(74, 170, 'rain, downdraft', word('down')) + text(162, 256, 'hail', word('hail')) + text(250, 212, 'wall cloud', word('wall')) + text(284, 256, 'warm, damp', 'over small') + text(52, 240, 'cold gust', 'over small') + text(170, 278, 'it’s moving this way →', 'small'));
	}
	function layers({ warm, ground }) {
		const thick = clamp(warm / 1500 * 80, 0, 90), top = 92, melted = warm > 700, half = warm > 250 && !melted, end = ground > 1 ? 'rain' : melted ? (warm > 700 && ground <= 0 ? 'freezing' : 'rain') : half ? 'pellets' : 'snow', word = { rain: 'rain', freezing: 'rain, then ice', pellets: 'ice pellets', snow: 'snow' }[end];
		const flake = (x, y) => [0, 60, 120].map(a => { const c = 6 * Math.cos(a * Math.PI / 180), s = 6 * Math.sin(a * Math.PI / 180); return line(x - c, y - s, x + c, y + s, 'series look-main'); }).join(''), drop = (x, y) => dot(x, y, 'fill-main', 5);
		return svg(340, 236, `Snow falls through ${warm} m of warm air, onto ground at ${ground} °C: ${word}`, rect(4, 4, 332, 206, 'fill-soft') + (thick ? rect(4, top, 332, thick, 'fill-second') : '') + (ground > 1 ? rect(4, top + thick, 332, 210 - top - thick, 'fill-second') : '') + flake(170, 36) + flake(170, 68) + (thick > 24 ? (melted ? drop(170, top + thick / 2) : dot(170, top + thick / 2, 'fill-faint', 7)) : '') + (end === 'snow' ? flake(170, 196) : end === 'pellets' ? rect(164, 190, 11, 11, 'fill-main', 2) : drop(170, 196)) + (end === 'freezing' ? rect(4, 205, 332, 6, 'fill-main') : '') + text(60, 40, 'cold, with cloud', 'over small') + (thick > 16 ? text(60, top + thick / 2 + 4, 'above 0 °C', 'over small') : '') + text(56, 198, `${say(ground)} °C here`, 'over small') + text(252, 198, word, 'over strong') + line(4, 211, 336, 211, 'series look-main'));
	}
	function mountain({ steps, wet = true }) {
		const top = Math.max(...steps.map(([high]) => high)), most = Math.max(top * 1.12, 1500), Y = high => 212 - high / most * 180, foot = steps[0], end = steps.at(-1), peak = steps.findIndex(([high]) => high === top), X = (i, high) => i <= peak ? 30 + (high - foot[0]) / Math.max(1, top - foot[0]) * 130 : 180 + (top - high) / Math.max(1, top - end[0]) * 126;
		return svg(340, 250, `Air starts at ${say(foot[1], 2)} °C, and comes down the other side at ${say(end[1], 2)} °C`, path([[4, Y(foot[0])], [30, Y(foot[0])], [168, Y(top)], [306, Y(end[0])], [336, Y(end[0])], [336, 226], [4, 226]], 'fill-soft', true) + (wet ? `<g transform="translate(128 ${fixed(Math.max(34, Y(top) - 4))})">${SHAPES.nimbostratus(0, 0)}</g>` : '') + path(steps.map(([high], i) => [X(i, high), Y(high) - 9]), 'series look-second') + steps.map(([high, temp], i) => dot(X(i, high), Y(high) - 9, 'spot fill-second', 5) + (i === 0 || i === peak || i === steps.length - 1 ? text(clamp(X(i, high), 34, 306), Y(high) + (i === peak ? 18 : 16), `${say(temp, 2)} °C`, 'over strong') : '')).join('') + text(54, 244, 'the wet side', 'small') + text(284, 244, 'the dry side', 'small'));
	}
	function year({ town, picked = null }) {
		const X = i => 38 + i * 25, Y = temp => 130 - temp * 3.6, last = 244, one = i => rect(X(i) - 6, Y(town.high[i]), 12, Y(town.low[i]) - Y(town.high[i]), i === picked ? 'fill-second' : 'fill-main', 4) + rect(X(i) - 6, last - town.wet[i] * 0.4, 12, town.wet[i] * 0.4, i === picked ? 'fill-second' : 'fill-third');
		return svg(340, 264, `${town.name}: usual highs and lows, and rain and snow, for each month`, [-20, 0, 20].map(temp => line(26, Y(temp), 334, Y(temp), temp ? 'grid' : 'axis') + text(22, Y(temp) + 4, say(temp), 'at-end small')).join('') + Array.from({ length: 12 }, (_, i) => one(i) + text(X(i), 260, Skies.MONTHS[i][0], i === picked ? 'strong' : 'small')).join('') + text(26, 12, '°C, low to high', 'at-start small') + text(24, 244, 'mm', 'at-end small'));
	}
	return { ...Draw.figures, ladderOfClouds, cloud, front, low, lines, turn, belts, storm, layers, mountain, year };
})();
