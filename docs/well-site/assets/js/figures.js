// The drawings. Each takes what's drawn and gives back SVG. graph, bars, flow and so on are in learn-parts.js, and rock
// symbols are in the guides' shared rocks.js. Nothing here touches the page.
//   tray       { chips, seed, big }      chips in a dish. chips: [[kind, share]]. big: a kind drawn large (cavings)
//   mudloop    { }                       down the pipe, out of the bit, and up to the shaker
//   log        { to, lagged, tops }      gamma, drilling rate and gas for the made-up well, down to a depth
//   match      { shift, thick }          an offset well beside this one, with the tops joined
//   depths     { tilt }                  a hole that turns: measured depth against true depth
//   stack      { layers }                a few layers, one on another
//   section    { zone, path, bit, dip }  a well going through beds, from the side
const Figures = (function () {
	const { svg, rect, text, line, dot, path, say, clamp, fixed } = Draw;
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
	return { ...Draw.figures, stack, tray, mudloop, log, match, depths, section };
})();
