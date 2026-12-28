// The drawings. Each takes what's drawn and gives back SVG. graph, bars, flow and so on are in learn-parts.js, and rock
// symbols are in the guides' shared rocks.js. Nothing here touches the page.
//   tray       { chips, seed, big }      chips in a dish. chips: [[kind, share]]. big: a kind drawn large (cavings)
//   mudloop    { }                       down the pipe, out of the bit, and up to the shaker
//   log        { to, lagged, tops }      gamma, drilling rate and gas for the made-up well, down to a depth
//   match      { shift, thick }          an offset well beside this one, with the tops joined
//   depths     { tilt }                  a hole that turns: measured depth against true depth
//   stack      { layers }                a few layers, one on another
//   section    { zone, path, bit, dip }  a well going through beds, from the side
//   lease      { wind }                  the site from above, with gas blowing one way
//   casing     { kind }                  a well's strings of steel, from the side
//   tools      { picked }                what's behind the bit, and how far
//   percent    { mix, cave }             the rock, what the trays hold, and why they differ
//   grains     { size, sort, cement }    sand under the microscope
//   core       { turned, seen }          a core with its lines, right way up or not
//   offsets    { change }                two gamma logs, joined, where the second well differs
//   faulted    { throw, tilt }           a flat well that meets a fault
const Figures = (function () {
	const { svg, rect, text, line, dot, path, say, clamp, fixed, arrow } = Draw;
	const chance = seed => () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
	const FILL = { steel: 'chip-steel', cement: 'chip-cement', fibre: 'chip-fibre' };

	function tray({ chips, seed = 7, big = '', names = true }) {
		const random = chance(seed), all = 96, spots = [], bag = chips.flatMap(([kind, share]) => Array(Math.round(share * all)).fill(kind));
		while (bag.length < all) bag.push(chips[0][0]); bag.length = all;
		for (let i = all - 1; i > 0; i--) { const j = Math.floor(random() * (i + 1)); [bag[i], bag[j]] = [bag[j], bag[i]]; }
		for (let row = 0; row < 8; row++) for (let i = 0; i < 12; i++) spots.push([32 + i * 25 + (random() - 0.5) * 17, 27 + row * 18.5 + (random() - 0.5) * 13]);
		const chip = (kind, [x, y]) => { const size = (kind === big ? 13 : 6.6) + random() * 2, flat = kind === 'mud' ? 0.62 : 0.9, sides = kind === 'mud' || kind === 'coal' ? 5 : 7, turn = random() * 6; return path(Array.from({ length: sides }, (_, i) => { const a = turn + i / sides * Math.PI * 2, far = size * (0.78 + random() * 0.34); return [x + Math.cos(a) * far, y + Math.sin(a) * far * flat]; }), `chip ${FILL[kind] ?? `rock-${kind}`}`, true); };
		const kinds = chips.map(([kind]) => kind), order = bag.map((kind, i) => [kind, spots[i]]).sort(([a], [b]) => (a === big) - (b === big));
		return svg(340, names ? 206 : 184, names ? `A tray of chips: ${chips.map(([kind, share]) => `${Rocks.NAMES[kind] ?? kind} ${Math.round(share * 100)}%`).join(', ')}` : 'A tray of chips of two kinds', rect(6, 6, 328, 172, 'tray', 12) + order.map(([kind, spot]) => chip(kind, spot)).join('') + (names ? kinds.map((kind, i) => rect(8 + i * 112, 188, 11, 11, `chip ${FILL[kind] ?? `rock-${kind}`}`, 3) + text(24 + i * 112, 198, `${kind === big ? 'big ' : ''}${Rocks.NAMES[kind] ?? kind}`, 'bar-name at-start')).join('') : ''));
	}

	function mudloop() {
		return svg(340, 262, 'Mud goes down inside the pipe, out through the bit, and up around the pipe with the cuttings, over the shaker and back to the tanks', Rocks.slab(8, 74, 324, 60, 'mud') + Rocks.slab(8, 134, 324, 60, 'lime') + Rocks.slab(8, 194, 324, 60, 'sand')
			+ rect(92, 60, 52, 178, 'hole') + rect(108, 20, 20, 204, 'steel', 2) + rect(113, 20, 10, 200, 'hole') + path([[104, 224], [132, 224], [140, 238], [118, 244], [96, 238]], 'bit', true) + path([[90, 74], [90, 128]], 'casing') + path([[146, 74], [146, 128]], 'casing')
			+ rect(188, 40, 58, 14, 'steel', 3) + rect(262, 36, 66, 26, 'hole', 4) + path([[146, 62], [186, 50]], 'mud-up') + path([[246, 48], [260, 48]], 'mud-up') + path([[295, 34], [295, 12], [118, 12], [118, 20]], 'mud-down')
			+ [60, 120, 180].map(y => path([[118, y], [118, y + 26], [114, y + 20], [118, y + 26], [122, y + 20]], 'mud-down')).join('') + [90, 150, 210].map(y => path([[100, y + 16], [100, y - 8], [96, y - 2], [100, y - 8], [104, y - 2]], 'mud-up') + path([[136, y + 16], [136, y - 8], [132, y - 2], [136, y - 8], [140, y - 2]], 'mud-up')).join('')
			+ text(206, 27, 'pump', 'strong') + text(217, 70, 'shaker', 'strong on-pale-none') + text(295, 53, 'mud tank', 'on-pale small') + `<text x="160" y="106" class="on-pale strong at-start over-rock">casing</text><text x="160" y="164" class="on-pale strong at-start over-rock">mud and cuttings, up</text><text x="160" y="240" class="on-pale strong at-start over-rock">bit</text>`);
	}

	const TOP = 1400, Y = deep => 34 + (deep - TOP) * 3.3;
	function log({ to = Drilling.END, lagged = to, tops = true, gas = true }) {
		const { WELL, END, at } = Drilling, tall = Y(END) + 8, step = 0.4, down = until => Array.from({ length: Math.max(0, Math.floor((until - TOP) / step)) + 1 }, (_, i) => TOP + i * step), G = value => 88 + clamp(value, 0, 150) / 150 * 88, R = value => 184 + (1 - clamp(value, 0, 14) / 14) * 70, A = value => 262 + clamp(value, 0, 200) / 200 * 72;
		return svg(340, tall, `A log of the made-up well, drilled to ${Math.round(to)} m, with samples up to ${Math.round(lagged)} m`, text(63, 13, 'rock', 'small') + text(132, 13, 'gamma', 'strong') + text(219, 13, 'faster →', 'strong') + (gas ? text(298, 13, 'gas', 'strong') : '')
			+ [[42, 42], [88, 88], [184, 70], [262, 72]].map(([x, wide]) => rect(x, 22, wide, tall - 28, 'track')).join('') + [1400, 1410, 1420, 1430, 1440, 1450, 1460, 1470].map(deep => line(42, Y(deep), 334, Y(deep), 'grid') + text(37, Y(deep) + 4, String(deep), 'small at-end')).join('')
			+ WELL.map(({ top, rock }, i) => { const base = Math.min(WELL[i + 1]?.top ?? END, lagged); return base > top ? Rocks.slab(42, Y(top), 42, Y(base) - Y(top), rock) : ''; }).join('')
			+ path(down(to).map(deep => [G(at(deep).gamma), Y(deep)]), 'series look-main') + path(down(to).map(deep => [R(at(deep).slow), Y(deep)]), 'series look-second') + (gas ? path(down(lagged).map(deep => [A(at(deep).gas), Y(deep)]), 'series look-third') : '')
			+ (tops ? WELL.slice(1).filter(({ top }) => top <= lagged).map(({ name, top }) => line(42, Y(top), 334, Y(top), 'marker') + text(92, Y(top) + 12, name, 'over at-start marker-name')).join('') : '')
			+ (to < END ? line(42, Y(to), 334, Y(to), 'axis') + text(330, Y(to) + 14, 'bit', 'strong at-end') : ''));
	}

	function match({ shift = 0, thick = 1 }) {
		const { WELL, END } = Drilling, scale = 2.4, high = deep => 40 + (deep - 1385) * scale, moved = WELL.map(({ top }, i) => 1400 + shift + (top - 1400) * (i > 2 ? 1 : 1) + (i > 3 ? (thick - 1) * 8 : 0)), end = END + shift, tall = high(1500);
		const column = (x, tops, last) => WELL.map(({ rock }, i) => Rocks.slab(x, high(tops[i]), 62, high(tops[i + 1] ?? last) - high(tops[i]), rock)).join('');
		return svg(340, tall, `An offset well beside this one. This one’s target top is ${say(Math.abs(shift))} m ${shift < 0 ? 'higher' : shift ? 'lower' : 'different'}`, text(63, 16, 'offset', 'strong') + text(277, 16, 'this well', 'strong') + text(170, 16, 'same sea level', 'small') + column(32, WELL.map(({ top }) => top), END) + column(246, moved, end)
			+ WELL.slice(1).map(({ name, top }, i) => line(94, high(top), 246, high(moved[i + 1]), i === 2 ? 'series look-second' : 'series look-faint') + text(170, (high(top) + high(moved[i + 1])) / 2 - 4, name, `over ${i === 2 ? 'strong' : 'small'}`)).join(''));
	}

	function depths({ tilt }) {
		// 100 m straight down, then 200 m at this angle
		const a = tilt * Drilling.RAD, X = 60, Z = 24, scale = 0.72, turn = Z + 100 * scale, x = X + 200 * Math.sin(a) * scale, y = turn + 200 * Math.cos(a) * scale;
		return svg(340, 262, `A hole 300 m long that turns to ${tilt}° part way down. Its end is ${Math.round(100 + 200 * Math.cos(a))} m straight down`, Rocks.slab(6, Z, 328, 232, 'mud') + line(6, Z, 334, Z, 'axis') + path([[X, Z], [X, turn], [x, y]], 'well-halo') + path([[X, Z], [X, turn], [x, y]], 'well') + dot(x, y, 'bit', 6)
			+ (y - Z > 30 ? line(x + 44, Z, x + 44, y, 'marker') + line(x + 6, y, x + 48, y, 'marker') : '') + `<text x="${fixed(Math.min(x + 50, 246))}" y="${fixed((Z + y) / 2)}" class="on-pale strong at-start">TVD ${Math.round(100 + 200 * Math.cos(a))} m</text><text x="14" y="${turn + 34}" class="on-pale strong at-start">MD</text><text x="14" y="${turn + 50}" class="on-pale strong at-start">300 m</text>` + text(X, 15, 'KB', 'strong'));
	}

	// beds: [{ rock, thick }] from the top down, in metres. zone: which one is the target. path: [[out, down]], from the top of the first bed
	// at the left. dip: how far beds fall for each metre across
	function section({ beds, zone, path: well, dip = 0, wide, tall = 200, bit = true, label, planned = [] }) {
		const high = beds.reduce((sum, { thick }) => sum + thick, 0), room = Math.abs(dip) * wide, X = out => 40 + out / wide * 290, scale = (tall - 34) / (high + room), Z = down => 10 + (down + (dip < 0 ? room : 0)) * scale; let from = 0;
		const drawn = beds.map(({ rock, thick }, i) => { const top = from; from += thick; return Rocks.rock([[X(0), Z(top)], [X(wide), Z(top + dip * wide)], [X(wide), Z(top + thick + dip * wide)], [X(0), Z(top + thick)]], rock) + (i === zone ? path([[X(0), Z(top)], [X(wide), Z(top + dip * wide)]], 'series look-second') + path([[X(0), Z(top + thick)], [X(wide), Z(top + thick + dip * wide)]], 'series look-second') + text(34, Z(top + thick / 2) + 4, 'target', 'small at-end strong') : ''); }).join(''), points = well.map(([out, down]) => [X(out), Z(down)]);
		return svg(340, tall, label, drawn + (planned.length ? path(planned.map(([out, down]) => [X(out), Z(down)]), 'marker') : '') + path(points, 'well-halo') + path(points, 'well') + (bit ? dot(...points.at(-1), 'bit', 6) : '') + text(330, tall - 6, `${Math.round(wide)} m across. Up and down is stretched`, 'small at-end'));
	}
	// layers: [{ rock, thick, name, picked }], from the top down
	function stack({ layers }) { const scale = 170 / layers.reduce((sum, { thick }) => sum + thick, 0); let y = 4; return svg(340, 180, `From the top down: ${layers.map(({ name }) => name).join(', ')}`, layers.map(({ rock, thick, name, picked }) => { const top = y, tall = thick * scale; y += tall; return Rocks.slab(8, top, 130, tall, rock) + (picked ? rect(8, top, 130, tall, 'fill-none outline-picked') : '') + text(150, top + tall / 2 + 4, name, `bar-name at-start${picked ? ' strong' : ''}`); }).join('')); }
	const label = (x, y, words, name = '') => `<text x="${fixed(x)}" y="${fixed(y)}" class="on-pale halo ${name}">${words}</text>`;
	// wind is where it's blowing from. The gas goes the other way
	function lease({ wind }) {
		const go = { west: [1, 0], east: [-1, 0], north: [0, 1], south: [0, -1] }[wind], well = [170, 118], side = [-go[1], go[0]], far = wind === 'west' || wind === 'east' ? 128 : 86, P = (along, across) => [well[0] + go[0] * along + side[0] * across, well[1] + go[1] * along + side[1] * across];
		const spots = [['gate', 40, 118, 'west'], ['back gate', 300, 118, 'east'], ['muster 1', 74, 40, 'north'], ['muster 2', 266, 198, 'south']], bad = { west: ['back gate', 'muster 2'], east: ['gate', 'muster 1'], north: ['muster 2'], south: ['muster 1'] }[wind];
		return svg(340, 238, `The lease from above. Wind from the ${wind} carries gas away from the well, toward the ${{ west: 'east', east: 'west', north: 'south', south: 'north' }[wind]}`, rect(14, 14, 312, 208, 'lease', 8) + path([P(6, -7), P(far, -46), P(far + 12, 0), P(far, 46), P(6, 7)], 'gas-cloud', true)
			+ rect(158, 106, 24, 24, 'steel', 3) + label(170, 146, 'well', 'strong') + rect(196, 74, 46, 18, 'hole', 3) + label(219, 87, 'tanks', 'small') + rect(96, 152, 44, 20, 'shack', 3) + label(118, 166, 'shack', 'small')
			+ spots.map(([name, x, y]) => dot(x, y, `spot ${bad.includes(name) ? 'fill-second' : 'fill-main'}`, 7) + label(x, y + 20, name, 'small strong')).join('')
			+ arrow(...(({ west: [22, 192, 62, 192], east: [318, 30, 278, 30], north: [300, 24, 300, 62], south: [40, 214, 40, 176] })[wind]), 'ink-dark') + label(({ west: 42, east: 298, north: 270, south: 68 })[wind], ({ west: 210, east: 50, north: 46, south: 200 })[wind], 'wind', 'small'));
	}

	// Each string: how wide it's drawn, how deep, and its name
	function casing({ kind }) {
		const strings = { surface: [[34, 62, 'surface casing']], intermediate: [[40, 62, 'surface casing'], [24, 168, 'intermediate casing']], production: [[34, 62, 'surface casing'], [15, 238, 'production casing']], open: [[40, 62, 'surface casing'], [24, 168, 'intermediate casing']] }[kind], X = 110, end = kind === 'surface' ? 66 : kind === 'intermediate' ? 172 : 244, wide = kind === 'surface' ? 34 : kind === 'intermediate' ? 24 : 15;
		return svg(340, 262, `A well with ${strings.map(([, , name]) => name).join(' and ')}`, Rocks.slab(6, 14, 328, 40, 'till') + Rocks.slab(6, 54, 328, 118, 'mud') + Rocks.slab(6, 172, 328, 40, 'sand') + Rocks.slab(6, 212, 328, 40, 'mud')
			+ strings.map(([half, deep]) => rect(X - half - 5, 14, half * 2 + 10, deep, 'chip-cement')).join('') + [...strings.map(([half, deep]) => [half, deep + 14 - 0]), [wide, end]].sort((a, b) => b[0] - a[0]).map(([half, deep]) => rect(X - half, 14, half * 2, deep - 14 + (deep === end ? 0 : 0), 'hole')).join('')
			+ strings.map(([half, deep]) => path([[X - half, 14], [X - half, deep + 14]], 'casing') + path([[X + half, 14], [X + half, deep + 14]], 'casing')).join('') + strings.map(([half, deep, name], i) => line(X + half + 3, deep + (i ? 4 : 0), 176, deep + (i ? 4 : 0), 'ink') + label(180, deep + (i ? 8 : 4), name, 'strong at-start')).join('')
			+ label(244, 32, 'fresh water', 'at-start small') + (kind === 'surface' ? '' : label(244, 196, 'target', 'at-start small')) + (kind === 'open' ? label(180, 232, 'open hole', 'strong at-start') : ''));
	}

	// [name, metres behind the bit, look]
	const TOOLS = [['bit', 0, 'bit'], ['motor', 4, 'tool-motor'], ['gamma', 13, 'tool-gamma'], ['survey', 17, 'tool-survey'], ['pulser', 21, 'tool-pulse'], ['collars', 28, 'steel']];
	function tools({ picked }) {
		const Y = back => 214 - back * 6.6, bodies = [['motor', 1, 9], ['gamma', 11, 15], ['survey', 15, 19], ['pulser', 19, 24], ['collars', 24, 30]];
		return svg(340, 240, `The tools behind the bit. ${picked} is picked out`, Rocks.slab(6, 8, 328, 222, 'mud') + rect(58, 8, 44, 214, 'hole') + rect(70, Y(11), 20, 20, 'steel') + bodies.map(([name, low, high]) => rect(68, Y(high), 24, (high - low) * 6.6 - 1, `${TOOLS.find(([one]) => one === name)[2]}${name === picked ? ' tool-picked' : ''}`, 2)).join('') + path([[70, Y(1)], [90, Y(1)], [102, 216], [80, 224], [58, 216]], `bit${picked === 'bit' ? ' tool-picked' : ''}`, true)
			+ TOOLS.map(([name, back]) => line(104, Y(back), 128, Y(back), 'ink') + label(132, Y(back) + 4, back ? `${name}: ${back} m back` : 'bit', `at-start${name === picked ? ' strong' : ''}`)).join(''));
	}

	// Left: the rock. Middle: what's in each 5 m tray. Right: the rock the trays alone would give
	function percent({ mix, cave = 0 }) {
		const { WELL } = Drilling, from = 1410, to = 1465, Y = deep => 26 + (deep - from) * 3.7, layers = WELL.map((one, i) => [Math.max(from, one.top), Math.min(to, WELL[i + 1]?.top ?? to), one.rock]).filter(([a, b]) => b > a), order = ['mud', 'silt', 'sand', 'lime'], trays = Array.from({ length: (to - from) / 5 }, (_, i) => [from + i * 5, Sums.smear({ from: from + i * 5, to: from + i * 5 + 5, mix, cave })]);
		return svg(340, Y(to) + 24, 'The rock beside what the sample trays hold', text(66, 14, 'the rock', 'strong') + text(182, 14, 'in the trays', 'strong') + text(300, 14, 'the most', 'strong') + [1410, 1420, 1430, 1440, 1450, 1460].map(deep => text(32, Y(deep) + 4, String(deep), 'small at-end')).join('') + layers.map(([a, b, rock]) => Rocks.slab(38, Y(a), 56, Y(b) - Y(a), rock)).join('')
			+ trays.map(([deep, all]) => { let x = 108; return order.filter(rock => all[rock] > 0.005).map(rock => { const wide = all[rock] * 148, at = x; x += wide; return rect(at, Y(deep), wide, 18, `rock-${rock}`); }).join('') + rect(108, Y(deep), 148, 18.5, 'track') + Rocks.slab(272, Y(deep), 56, 18.5, order.reduce((a, b) => (all[b] ?? 0) > (all[a] ?? 0) ? b : a)); }).join('')
			+ order.map((rock, i) => rect(38 + i * 74, Y(to) + 9, 10, 10, `rock-${rock}`, 2) + text(52 + i * 74, Y(to) + 18, Rocks.NAMES[rock], 'small at-start')).join(''));
	}

	// size: 0 very fine to 4 very coarse. sort: 0 poor, 1 moderate, 2 well. cement: share of the space filled, 0 to 1
	function grains({ size, sort, cement, round = 1 }) {
		const random = chance(41), base = [6, 9, 13, 18, 24][size], spread = [0.62, 0.34, 0.08][sort], placed = [], cx = 170, cy = 104, R = 94;
		for (let tries = 0; tries < 9000 && placed.length < 700; tries++) { const wide = Math.max(2.4, base * (1 + (random() * 2 - 1) * spread) * (sort === 0 && tries > 2500 ? 0.35 : 1)), a = random() * Math.PI * 2, far = Math.sqrt(random()) * (R - wide), x = cx + Math.cos(a) * far, y = cy + Math.sin(a) * far; if (placed.every(([x2, y2, w2]) => Math.hypot(x - x2, y - y2) > (wide + w2) * 0.93)) placed.push([x, y, wide]); }
		const shape = ([x, y, wide]) => path(Array.from({ length: round ? 14 : 6 }, (_, i, all = round ? 14 : 6) => { const a = i / all * Math.PI * 2 + x, far = wide * (round ? 0.97 + random() * 0.06 : 0.72 + random() * 0.42); return [x + Math.cos(a) * far, y + Math.sin(a) * far]; }), 'grain', true);
		return svg(340, 228, 'Sand grains under the microscope', dot(cx, cy, 'pore-space', R + 4) + dot(cx, cy, `cement-${cement > 0.66 ? 3 : cement > 0.33 ? 2 : cement > 0 ? 1 : 0}`, R + 4) + placed.map(shape).join('') + text(170, 222, cement > 0.66 ? 'pale between grains: cement' : 'blue between grains: pores', 'small'));
	}

	function core({ turned }) {
		const pieces = [[24, 88], [115, 74], [192, 96], [291, 38]].map(([x, wide], i) => ({ x, wide, flip: turned === 'one' ? i === 1 : turned === 'all' })), top = 34, tall = 70;
		return svg(340, 158, turned === 'none' ? 'A core the right way up, with the red line on the right' : turned === 'one' ? 'A core with one piece turned end for end' : 'A core in the box upside down', text(24, 18, 'top', 'strong at-start') + text(326, 18, 'bottom', 'strong at-end')
			+ pieces.map(({ x, wide, flip }, i) => rect(x, top, wide, tall, 'core-rock', 5) + [0, 1, 2, 3].map(n => { const at = x + 12 + n * (wide - 20) / 3.4; return path(Array.from({ length: 7 }, (_, j) => { const part = j / 6, bend = part * part * 9; return [flip ? at + bend : at + 9 - bend, top + 4 + part * (tall - 8)]; }), 'core-bed'); }).join('') + line(x + 3, top + (flip ? 26 : 44), x + wide - 3, top + (flip ? 26 : 44), 'core-black') + line(x + 3, top + (flip ? 44 : 26), x + wide - 3, top + (flip ? 44 : 26), 'core-red') + arrow(flip ? x + 10 : x + wide - 10, top + 60, flip ? x + wide * 0.62 : x + wide * 0.38, top + 60, 'ink-dark')).join('')
			+ text(170, 128, 'Stand it up with its top at the top: red on the right', 'small') + text(170, 146, 'Arrows point up the hole', 'small'));
	}

	const LAYERS = [['a', 'mud', 16, 105], ['b', 'lime', 7, 26], ['c', 'mud', 18, 122], ['d', 'sand', 10, 42], ['e', 'mud', 12, 100], ['f', 'lime', 6, 30], ['g', 'mud', 14, 118]];
	function offsets({ change }) {
		const second = { same: LAYERS, thick: LAYERS.map(one => one[0] === 'c' ? ['c', 'mud', 29, 122] : one), gone: LAYERS.filter(([id]) => id !== 'c').map(one => one[0] === 'b' ? ['b', 'lime', 4, 26] : one), twice: [...LAYERS.slice(0, 4), ['c', 'mud', 9, 122], ['d', 'sand', 10, 42], ...LAYERS.slice(4)], side: LAYERS.map(one => one[0] === 'd' ? ['d', 'silt', 10, 88] : one) }[change], scale = 2.5, stack = (list, from = 0) => { let y = from; return list.map(([id, rock, thick, gamma]) => { const top = y; y += thick; return { id, rock, top, thick, gamma }; }); };
		const left = stack(LAYERS), right = stack(second), Y = deep => 28 + deep * scale, end = Math.max(...[left, right].map(all => all.at(-1).top + all.at(-1).thick)), curve = (all, x) => path(Array.from({ length: Math.floor((all.at(-1).top + all.at(-1).thick) * 2) }, (_, i) => { const deep = i / 2, one = all.findLast(({ top }) => deep >= top); return [x + clamp(one.gamma + Math.sin(deep * 2.1) * 6 + Math.sin(deep * 4.7) * 4, 0, 150) / 150 * 58, Y(deep)]; }), 'series look-main');
		const side = (all, x, log) => all.map(({ rock, top, thick }) => Rocks.slab(x, Y(top), 40, thick * scale, rock)).join('') + rect(log, Y(0), 58, (all.at(-1).top + all.at(-1).thick) * scale, 'track') + curve(all, log), joins = left.flatMap(one => { const same = right.filter(({ id }) => id === one.id); return same.length ? same.map(other => line(112, Y(one.top), 222, Y(other.top), one.id === 'd' ? 'series look-second' : 'series look-faint')) : []; }).join('');
		return svg(340, Y(end) + 8, `Two gamma logs side by side: ${change}`, text(58, 14, 'offset', 'strong') + text(278, 14, 'this well', 'strong') + side(left, 6, 52) + joins + side(right, 292, 226));
	}

	// throw: metres the far side dropped (minus is up). The target's 6 m thick
	function faulted({ throw: drop }) {
		const X = out => 36 + out / 200 * 296, Z = down => 14 + down * 6.2, block = (from, to, off) => [['mud', -30, 9], ['sand', 9, 15], ['mud', 15, 60]].map(([rock, a, b]) => { const top = clamp(a + off, 0, 26), base = clamp(b + off, 0, 26); return base > top ? Rocks.slab(X(from), Z(top), X(to) - X(from), Z(base) - Z(top), rock) : ''; }).join(''), well = [[X(0), Z(12)], [X(200), Z(12)]];
		return svg(340, 192, `A flat well crosses a fault. The far side went ${drop > 0 ? 'down' : 'up'} ${Math.abs(drop)} m`, block(0, 104, 0) + block(104, 200, drop) + path([[X(104), Z(0)], [X(104), Z(26)]], 'worn') + path(well, 'well-halo') + path(well, 'well') + dot(...well[1], 'bit', 6) + text(X(104), Z(26) + 14, 'fault', 'strong'));
	}
	return { ...Draw.figures, stack, tray, mudloop, log, match, depths, section, lease, casing, tools, percent, grains, core, offsets, faulted, TOOLS };
})();
