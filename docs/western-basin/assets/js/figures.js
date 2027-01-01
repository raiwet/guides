// The drawings, as SVG. Nothing here touches the page. Colours are classes: learn-parts.css and style.css.
//   graph, bars, timeline, flow…   from the shared Draw
//   map        { sea, reefs, peaks, areas, dots }   the basin and the provinces. Everything's in [longitude, latitude]
//   slice      { at }                 from the foothills to the Shield, with a well at so many km
//   stack      { rows, picked }       layers, youngest at the top: [{ name, rock }]
//   subcrop    { at }                 tilted layers, cut off under the Mannville
//   flex       { stiff }              a plate bending under mountains
//   wedges     { at }                 sand and mud across the foreland through time, with a line at an age
//   reef       { step }               a reef, from start to oil trap: 0 to 4
//   collapse   { salt, gone, late }   what happens above salt when it dissolves
//   flows      { kind }               what moves the deep water
//   level      { rise }               how high a well's water stands, against the ground
const Figures = (function () {
	const { clamp, path, line, text, rect, dot, svg, arrow, say, whole, figures } = Draw, B = Basin, on = (x, y, said, look = 'small') => text(x, y, said, `on-land ${look}`), range = (from, to, step = 1) => Array.from({ length: Math.floor((to - from) / step + 1e-9) + 1 }, (_, i) => from + i * step);
	const X = lon => (lon + 125) * 11.6, Y = lat => 6 + (60.7 - lat) * 19.8, spot = ([lon, lat]) => [X(lon), Y(lat)], area = (points, look) => path(points.map(spot), look, true);

	const LINES = [[[-123, 49], [-95, 49]], [[-125, 60], [-96, 60]], [[-110, 49], [-110, 60]], [[-101.4, 49], [-102, 60]], [[-114.05, 49], [-114.7, 50.5], [-115.6, 51.2], [-117.3, 52.4], [-118.5, 53.3], [-120, 53.8], [-120, 60]]];
	const NAMES = [['BC', -121.6, 51.6], ['Alta.', -115.2, 57.2], ['Sask.', -106, 57.8], ['Man.', -98.6, 57.8]];
	function map({ sea = [], reefs = [], peaks = false, areas = [], dots = [], label = 'The basin, from northeast BC to southern Manitoba', names = true }) {
		const plain = !sea.length && !peaks;
		return svg(340, 250, label, rect(0, 4, 340, 242, 'rock') + area(B.ALL, 'land') + sea.map(points => area(points, 'water')).join('') + areas.map(({ points, look = 'ore edge' }) => area(points, look)).join('') + LINES.map(points => path(points.map(spot), 'border')).join('') + area(B.ALL, 'rim')
			+ (peaks ? B.FRONT.slice(0, 9).flatMap(([lon, lat]) => [[lon - 0.7, lat], [lon - 1.8, lat + 0.35]]).map(spot).map(([x, y]) => path([[x - 6, y + 5], [x, y - 6], [x + 6, y + 5]], 'wall edge', true)).join('') : '')
			+ reefs.map(spot).map(([x, y]) => dot(x, y, 'reef', 4)).join('') + (names ? NAMES.map(([name, lon, lat]) => on(X(lon), Y(lat), name)).join('') : '') + (plain && names ? on(X(-101), Y(56), 'Shield') : '')
			+ dots.map(({ lat, lon, name = '', picked }) => dot(X(lon), Y(lat), picked ? 'spot fill-second' : 'pin', picked ? 6 : 3) + (name && picked ? on(clamp(X(lon), 45, 290), Y(lat) - 10, name, 'strong') : '')).join(''));
	}

	function slice({ at }) {
		const A = km => 12 + (km + 50) / 880 * 320, D = km => 30 + km * 30, all = B.SLICE, top = all.map(one => [A(one.at), D(0)]), fore = all.map(one => [A(one.at), D(one.fore)]), base = all.map(one => [A(one.at), D(one.base)]), x = A(at);
		return svg(340, 236, `A slice from the foothills to the Shield, with a well ${whole(at)} km from Calgary`, rect(12, D(0), 320, 180, 'base') + path([...top, ...[...fore].reverse()], 'sandstone edge', true) + path([...fore, ...[...base].reverse()], 'limestone edge', true) + line(12, D(0), 332, D(0), 'heavy') + path([[x, D(0) - 10], [x, D(B.along(at, 'base'))]], 'way') + path([[x - 5, D(0) - 4], [x, D(0) - 18], [x + 5, D(0) - 4]], 'way')
			+ on(36, D(0.9), 'foreland', 'small at-start') + on(A(210), D(1.95), 'platform', 'small') + on(250, D(4.4), 'basement', 'strong') + text(12, 12, 'foothills', 'small at-start') + text(332, 12, 'Shield', 'small at-end') + text(172, 230, `about ${whole(0 + 880)} km across. Depth is stretched about 27 times`, 'small'));
	}

	const LOOK = { till: 'till', gravel: 'till', sandstone: 'sandstone', siltstone: 'siltstone', mudstone: 'mudstone', limestone: 'limestone', salt: 'salt' };
	function stack({ rows, picked = -1, label = 'Layers, youngest at the top' }) {
		const high = 21; return svg(340, (rows.length + 1) * high + 20, `${label}: ${rows.map(({ name }) => name).join(', ')}`, rows.map(({ name, rock }, i) => rect(20, 2 + i * high, 300, high, `${LOOK[rock]} edge`) + on(170, 17 + i * high, `${name}${i === picked ? ' ◂' : ''}`, i === picked ? 'strong' : '')).join('') + rect(20, 2 + rows.length * high, 300, high, 'base edge') + on(170, 17 + rows.length * high, 'Basement') + text(170, (rows.length + 1) * high + 16, 'order only, not to scale', 'small'));
	}

	// West is at the left. Older layers come up to the gap farther east
	const UNDER = [['Jurassic', 'mudstone', 0, 52], ['Triassic and Permian', 'siltstone', 52, 92], ['Mississippian', 'limestone', 92, 168], ['Upper Devonian', 'mudstone', 168, 268], ['Middle Devonian', 'salt', 268, 340]];
	function subcrop({ at }) {
		const cut = 84, x = at / 100 * 340, lean = 190, under = UNDER.find(([, , a, b]) => x >= a && x < b) ?? UNDER.at(-1);
		return svg(340, 206, `Tilted layers cut off under flat Mannville sand. Here, ${under[0]} rock is below it`, rect(0, 20, 340, 166, 'base') + UNDER.map(([, look, a, b]) => path([[a, cut], [b + (b === 340 ? 60 : 0), cut], [b + (b === 340 ? 60 : 0) - lean, 186], [a - lean, 186]].map(([px, py]) => [clamp(px, -200, 400), py]), `${look} edge`, true)).join('') + rect(0, 20, 340, 30, 'mudstone edge') + rect(0, 50, 340, cut - 50, 'sandstone edge') + path(range(0, 340, 10).map(px => [px, cut + Math.sin(px / 23) * 2]), 'heavy') + line(x, 10, x, cut + 26, 'way') + on(40, 40, 'sea mud') + on(292, 71, 'Mannville') + text(4, 202, 'west', 'small at-start') + text(336, 202, 'east', 'small at-end') + text(170, 202, 'not to scale', 'small'));
	}

	function flex({ stiff }) {
		const one = B.bend(stiff), A = km => 60 + km / 900 * 276, D = part => 66 + part * 84, points = range(0, 900, 10).map(km => [A(km), D(one.at(km))]), edge = A(one.edge);
		return svg(340, 206, `A plate ${stiff} km stiff, bent under mountains. The trough is about ${whole(one.edge)} km wide`, path([...points, [336, 186], [60, 186]], 'base', true) + rect(0, D(1), 61, 186 - D(1), 'base') + path([[60, D(0)], ...points.filter(([px]) => px <= edge), [edge, D(0)]], 'sandstone edge', true) + path([[0, D(1)], [0, 40], [18, 18], [30, 34], [42, 22], [60, D(0)], [60, D(1)]], 'wall edge', true) + path([[0, D(1)], [60, D(1)], ...points], 'heavy') + line(60, D(0), 336, D(0), 'dashes') + on(30, 104, 'mountains') + on(60 + Math.max(36, (edge - 60) * 0.3), D(0.25) + 6, 'basin', 'strong') + arrow(60, 52, edge, 52, 'look-second') + text((60 + edge) / 2, 44, `${whole(one.edge)} km`, 'strong') + text(170, 202, 'depth stretched many times', 'small'));
	}

	// How far east land reached, as a share of the way across, at each age
	const SHORE = [[165, 0.02], [150, 0.06], [143, 0.25], [136, 0.3], [133, 0.5], [121, 0.95], [115, 0.9], [110, 0.35], [107, 0.75], [104.5, 0.5], [103.5, 0.06], [101.5, 0.42], [100, 0.07], [97, 0.36], [94, 0.06], [90, 0.22], [88, 0.05], [84.5, 0.07], [83, 0.3], [81.5, 0.1], [77, 0.66], [75, 0.5], [73.5, 0.12], [71.5, 0.6], [69, 1], [56, 1]];
	const shoreAt = age => { const i = Math.max(1, SHORE.findIndex(([at]) => at <= age)), [a, p] = SHORE[i - 1], [b, q] = SHORE[i] ?? SHORE.at(-1); return a === b ? q : p + (q - p) * (a - age) / (a - b); };
	function wedges({ at }) {
		const A = part => 44 + part * 284, T = age => 198 - (165 - age) / 109 * 180, points = SHORE.map(([age, part]) => [A(part), T(age)]);
		return svg(340, 232, `Land and sea across the foreland through time, with a line at ${whole(at)} million years ago`, rect(44, 18, 284, 180, 'mudstone') + path([[44, T(165)], ...points, [44, T(56)]], 'sandstone edge', true) + rect(44, T(121), 284, T(133) - T(121), 'gap') + [60, 80, 100, 120, 140, 160].map(age => line(40, T(age), 44, T(age), 'grid') + text(37, T(age) + 4, String(age), 'small at-end')).join('') + line(44, T(at), 328, T(at), 'way') + on(276, T(95), 'sea mud') + on(80, T(64), 'sand and mud', 'small at-start') + on(112, T(127) + 4, 'the great gap', 'small at-start') + text(4, 12, 'million years ago', 'small at-start') + text(44, 214, 'mountains', 'small at-start') + text(328, 214, 'Saskatchewan', 'small at-end') + text(186, 228, 'a sketch', 'small'));
	}

	const REEF = ['A shelf', 'Growing', 'Drowned', 'Buried', 'Filled'];
	function reef({ step }) {
		const base = 158, tops = [150, 84, 74, 74, 74], sea = [128, 72, 44, 44, 0][step], mud = [0, 12, 18, 96, 124][step], top = tops[step], hill = (peak, wide, look) => path([[170 - wide - 26, base], [170 - wide, peak + 8], [170 - wide + 10, peak], [170 + wide - 10, peak], [170 + wide, peak + 8], [170 + wide + 26, base]], look, true);
		return svg(340, 206, `A reef: ${REEF[step]}`, rect(0, 10, 340, 176, 'sky') + (sea ? rect(0, sea, 340, 186 - sea, 'water') : '') + (step === 4 ? path([[0, 40], [90, 38], [170, 26], [250, 38], [340, 40], [340, 64], [250, 60], [170, 46], [90, 60], [0, 64]], 'limestone edge', true) + path([[0, 64], [90, 60], [170, 46], [250, 60], [340, 64], [340, base], [0, base]], 'mudstone edge', true) : mud ? rect(0, base - mud, 340, mud, 'mudstone edge') : '') + rect(0, base, 340, 28, 'limestone edge') + (step ? hill(top, 46, 'limestone edge') : '') + (step === 4 ? path([[122, 92], [124, 82], [134, 74], [206, 74], [216, 82], [218, 92]], 'oil', true) : '')
			+ on(170, base + 18, 'platform') + (step ? on(170, step === 4 ? 122 : 126, 'reef', 'strong') : '') + (step === 4 ? text(170, 88, 'oil', 'light') + on(40, 110, 'mud rock') : mud > 15 ? on(36, base - 6, 'black mud') : '') + text(170, 202, REEF[step], 'strong'));
	}

	function collapse({ salt, gone, late }) {
		const thick = 22 + salt / 200 * 44, lost = thick * gone / 100, base = 180, near = x => clamp((x - 130) / 40, 0, 1) * clamp((290 - x) / 40, 0, 1), xs = range(0, 340, 5), top = x => base - thick + lost * near(x), band = (high, low) => path([...xs.map(x => [x, high(x)]), ...[...xs].reverse().map(x => [x, low(x)])], '', true), dress = (shape, look) => shape.replace('class=""', `class="${look}"`);
		const one = x => top(x) - 34, flat = 72, two = late ? x => top(x) - 62 : () => flat;  // late: everything sags. early: the next layer fills the low spot
		return svg(340, 208, `${whole(gone)}% of the salt is gone. ${late ? 'The layers above have sagged' : 'The next layer filled the low spot, and is thicker there'}`, rect(0, 20, 340, 168, 'sky') + rect(0, base, 340, 10, 'limestone') + dress(band(top, () => base), 'salt edge') + dress(band(one, top), 'limestone edge') + dress(band(two, one), 'sandstone edge') + dress(band(late ? x => two(x) - 22 : () => flat - 22, two), 'mudstone edge') + on(52, base - thick / 2 + 4, 'salt') + on(52, base - thick - 13, 'limestone') + on(52, (two(52) + one(52)) / 2 + 4, 'sand') + text(170, 204, late ? 'dissolved after the sand' : 'dissolved before the sand', 'strong'));
	}

	function flows({ kind }) {
		const D = (x, part) => 60 + part * (118 - x / 340 * 108), ground = x => 54 - Math.exp(-x / 60) * 34, layer = (a, b, look) => path([...range(0, 340, 10).map(x => [x, a ? D(x, a) : ground(x)]), ...range(0, 340, 10).reverse().map(x => [x, D(x, b)])], look, true), go = list => list.map(([x1, y1, x2, y2]) => arrow(x1, y1, x2, y2, 'mark thick')).join('');
		const ARROWS = { squeeze: [[60, D(60, 0.55), 60, D(60, 0.24)], [110, D(110, 0.55), 110, D(110, 0.24)], [70, D(70, 0.84), 150, D(150, 0.84)], [170, D(170, 0.84), 250, D(250, 0.84)]], hills: [[22, 50, 40, D(40, 0.7)], [60, D(60, 0.84), 140, D(140, 0.84)], [160, D(160, 0.84), 240, D(240, 0.84)], [262, D(262, 0.84), 306, 56]], now: [[60, D(60, 0.16), 120, D(120, 0.16)], [150, D(150, 0.5), 84, D(84, 0.5)], [150, D(150, 0.86), 220, D(220, 0.86)], [262, D(262, 0.8), 306, 58]], ice: [[330, 34, 296, D(296, 0.6)], [290, D(290, 0.84), 214, D(214, 0.84)]] }[kind];
		return svg(340, 206, { squeeze: 'Squeezing mud pushes water up and east', hills: 'Water sinks in the mountains and comes out in the northeast', now: 'Several flows at once', ice: 'Ice pushes fresh water in at the edge' }[kind], rect(0, 10, 340, 176, 'sky') + path([...range(0, 340, 10).map(x => [x, D(x, 1)]), [340, 186], [0, 186]], 'base', true) + layer(0, 0.3, 'sandstone edge') + layer(0.3, 0.68, 'mudstone edge') + layer(0.68, 1, 'limestone edge') + (kind === 'ice' ? path([[190, ground(190)], [230, 22], [340, 14], [340, 54]], 'ice edge', true) + on(284, 38, 'ice') : '') + go(ARROWS) + text(4, 202, 'mountains', 'small at-start') + text(336, 202, 'Shield', 'small at-end') + text(170, 202, 'a sketch', 'small'));
	}

	function level({ rise }) {
		const ground = 56, deep = 156, y = clamp(deep - (deep - ground) * rise, 20, 150);
		return svg(340, 206, rise > 1.02 ? 'Water stands above the ground' : rise < 0.98 ? 'Water stands below the ground' : 'Water stands at the ground', rect(0, 10, 340, 46, 'sky') + rect(0, ground, 340, 84, 'mudstone') + rect(0, 140, 340, 30, 'sandstone edge') + rect(0, 170, 340, 16, 'mudstone') + rect(164, 14, 12, 144, 'paper edge') + rect(165, y, 10, 158 - y, 'water') + line(0, ground, 340, ground, 'heavy') + line(100, y, 240, y, 'dashes') + on(246, y + 4, 'water level', 'small at-start') + on(6, ground + 16, 'ground', 'small at-start') + on(60, 159, 'deep sand') + text(170, 202, `${Math.round(rise * 100)}% of the way up`, 'strong'));
	}
	return { ...figures, map, slice, stack, subcrop, flex, wedges, reef, collapse, flows, level, REEF, UNDER, shoreAt };
})();
