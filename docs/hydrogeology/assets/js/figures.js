// The drawings. Each takes what's drawn and gives back SVG. graph, bars, flow and so on are in learn-parts.js, and rock
// symbols are in the guides' shared rocks.js. Nothing here touches the page.
//   valley   { level }                    hills, a creek and the water table. level is 0 (drought) to 1 (wet)
//   grains   { kind }                     a close look at the gaps: even, mixed, tight or cracks
//   layers   { well }                     a sand, a till and a gravel, with three wells. well is the one to point out
//   three    { wells, flow, names }       three wells from above. flow draws the lines of equal head, and which way it goes
//   nest     { shallow, deep }            two pipes side by side, and which way water's going
//   build    { kind, piece }              a bored or a drilled well, cut open
//   spill    { kind }                     something that floats, sinks or dissolves
//   stiff    { ions }                     a Stiff diagram: the shape of a water
const Figures = (function () {
	const { svg, rect, text, line, dot, path, arrow, say, clamp } = Draw;
	const smooth = part => (1 - Math.cos(Math.PI * part)) / 2, across = (from, to, step = 5) => Array.from({ length: Math.round((to - from) / step) + 1 }, (_, i) => from + i * step);

	function valley({ level }) {
		const hill = 46, creek = 122, land = x => creek - (creek - hill) * smooth(Math.min(1, Math.abs(x - 170) / 160)), edge = 76 + (1 - level) * 92, gains = edge < creek, middle = gains ? creek - 1 : creek + 4 + (edge - creek) * 0.55, table = x => middle + (edge - middle) * smooth(Math.min(1, Math.abs(x - 170) / 160)), xs = across(4, 336, 4);
		return svg(340, 218, `Two hills and a creek between them. The water table is ${gains ? 'higher than the creek, so water flows into it' : 'below the creek, so water leaks out of it'}`,
			path([...xs.map(x => [x, land(x)]), [336, 206], [4, 206]], 'land', true) + path([...xs.map(x => [x, Math.max(table(x), land(x))]), [336, 206], [4, 206]], 'wet', true) + path(xs.map(x => [x, Math.max(table(x), land(x))]), 'series water-line') + path(xs.map(x => [x, land(x)]), 'outline')
			+ path([[154, creek - 4], [186, creek - 4], [180, creek + 5], [160, creek + 5]], 'creek', true) + (gains ? arrow(92, 158, 150, 134, 'rust') + arrow(248, 158, 190, 134, 'rust') : arrow(158, creek + 12, 116, Math.min(196, table(110) + 14), 'rust') + arrow(182, creek + 12, 224, Math.min(196, table(230) + 14), 'rust'))
			+ text(170, creek - 14, 'creek', 'strong over') + text(10, 26, 'hill', 'at-start strong') + text(330, edge + 21, 'water table', 'at-end on-pale'));
	}

	function grains({ kind }) {
		const out = [], left = 90, top = 8, size = 160, step = 40;
		if (kind === 'cracks') out.push(rect(left, top, size, size, 'grain'), path([[left, 60], [150, 74], [200, 58], [left + size, 80]], 'gap-line'), path([[130, top], [146, 74], [138, 120], [156, top + size]], 'gap-line'), path([[200, 58], [214, 110], [206, top + size]], 'gap-line'));
		else { out.push(rect(left, top, size, size, kind === 'tight' ? 'cement' : 'wet')); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) out.push(dot(left + step / 2 + i * step, top + step / 2 + j * step, 'grain', step / 2 - 0.5)); if (kind !== 'even') for (let i = 1; i < 4; i++) for (let j = 1; j < 4; j++) out.push(dot(left + i * step, top + j * step, 'grain', 7.6)); }
		const words = { even: 'even grains', mixed: 'big and small grains', tight: 'glued with cement', cracks: 'solid, with cracks' }[kind]; return svg(340, 196, `A close look at the gaps: ${words}`, out.join('') + rect(left, top, size, size, 'fill-none outline') + text(170, 188, words, 'strong'));
	}

	function layers({ well = '' }) {
		const land = x => 34 + x * 84 / 340, table = x => land(x) + 16, press = x => 82 + x * 8 / 340, sand = x => land(x) + 36, xs = [0, 340], top = 166, wells = { shallow: { x: 64, name: '1', to: sand(64) - 3, at: table(64) }, deep: { x: 158, name: '2', to: 190, at: press(158) }, flowing: { x: 292, name: '3', to: 190, at: press(292) } };
		return svg(340, 226, 'A sand at surface, a till under it, and a gravel under that, with three wells. The first is in the sand. The second is in the gravel, and its water stands far above it. The third is in the gravel too, lower down the hill, and it flows',
			Rocks.rock([...xs.map(x => [x, land(x)]), [340, sand(340)], [0, sand(0)]], 'sand') + path([[0, table(0)], [340, table(340)], [340, sand(340)], [0, sand(0)]], 'wet-over', true) + Rocks.rock([[0, sand(0)], [340, sand(340)], [340, top], [0, top]], 'till') + Rocks.slab(0, top, 340, 34, 'gravel') + rect(0, top, 340, 34, 'wet-over') + Rocks.slab(0, 200, 340, 26, 'mud')
			+ path([[0, press(0)], [340, press(340)]], 'press-line') + Object.entries(wells).map(([id, { x, name, to, at }]) => { const mouth = land(x) - 8, full = Math.max(at, mouth); return rect(x - 6, mouth, 12, to - mouth, `pipe${id === well ? ' picked-pipe' : ''}`) + rect(x - 4, full, 8, to - full, 'pipe-water') + (at < mouth ? path([[x, mouth], [x - 5, mouth - 9], [x - 13, mouth - 2]], 'spray') + path([[x, mouth], [x + 5, mouth - 9], [x + 13, mouth - 2]], 'spray') : '') + text(x, mouth - (at < mouth ? 14 : 5), name, 'strong'); }).join('')
			+ text(100, 136, 'till', 'on-pale over-pale') + text(226, 188, 'gravel', 'on-pale over-pale') + text(226, 217, 'shale', 'on-pale over-pale') + text(222, land(222) + 24, 'sand', 'on-pale over-pale') + text(336, 14, 'dashed: how high the gravel’s water would stand', 'small at-end'));
	}

	function three({ wells, flow, names = true }) {
		const xs = wells.map(({ x }) => x), ys = wells.map(({ y }) => y), wide = Math.max(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys), 1), scale = 150 / wide, X = x => 170 + (x - (Math.max(...xs) + Math.min(...xs)) / 2) * scale, Y = y => 118 - (y - (Math.max(...ys) + Math.min(...ys)) / 2) * scale, out = [];
		const made = flow ? Water.three(wells) : null;
		if (made && made.gradient > 0) {
			const at = (x, y) => wells[0].head + made.east * (x - wells[0].x) + made.north * (y - wells[0].y), backX = px => (px - 170) / scale + (Math.max(...xs) + Math.min(...xs)) / 2, backY = py => (118 - py) / scale + (Math.max(...ys) + Math.min(...ys)) / 2, corners = [[6, 26], [334, 26], [334, 210], [6, 210]], heads = corners.map(([x, y]) => at(backX(x), backY(y))), ticks = Draw.steps(Math.min(...heads), Math.max(...heads), 6);
			for (const tick of ticks) { const ends = []; corners.forEach(([x, y], i) => { const [a, b] = corners[(i + 1) % 4], one = heads[i], two = heads[(i + 1) % 4]; if ((one - tick) * (two - tick) < 0) { const part = (tick - one) / (two - one); ends.push([x + (a - x) * part, y + (b - y) * part]); } }); if (ends.length === 2) { const [one, two] = ends, busy = [...wells.flatMap(({ x, y }) => [[X(x), Y(y)], [X(x), Y(y) - 14]]), [322, 48], [322, 70]], spots = [0.12, 0.25, 0.4, 0.6, 0.75, 0.88].map(part => [one[0] + (two[0] - one[0]) * part, one[1] + (two[1] - one[1]) * part]), room = ([a, b]) => Math.min(...busy.map(([c, d]) => Math.hypot(a - c, (b - d) * 1.6))), [x, y] = spots.reduce((best, spot) => room(spot) > room(best) ? spot : best); out.push(line(...one, ...two, 'series look-main thin') + text(clamp(x, 26, 314), clamp(y, 36, 206), say(tick, 6), 'over small')); } }
			const turn = made.to * Math.PI / 180, dx = Math.sin(turn) * 46, dy = -Math.cos(turn) * 46; out.push(arrow(170 - dx, 118 - dy, 170 + dx, 118 + dy, 'look-second thick'));
		}
		return svg(340, 218, `Three wells from above: ${wells.map(({ name, head }) => `${name}, ${say(head, 6)} m`).join('; ')}${made ? `. Water flows ${Water.compass(made.to)}` : ''}`, rect(4, 24, 332, 188, 'fill-none map-edge', 8) + out.join('') + wells.map(({ x, y, head, name }) => dot(X(x), Y(y), 'spot fill-main', 7) + text(X(x), Y(y) - 12, names ? `${name}: ${say(head, 6)} m` : name, 'strong over')).join('') + arrow(322, 60, 322, 34, 'look-text') + text(322, 74, 'N', 'strong over'));
	}

	function nest({ shallow, deep }) {
		const Y = head => 92 - (head - 10) * 10, down = shallow > deep, same = shallow === deep, pipe = (x, to, head) => rect(x - 7, 30, 14, to - 30, 'pipe') + rect(x - 5, Y(head), 10, to - Y(head), 'pipe-water') + rect(x - 7, to - 14, 14, 14, 'pipe-screen');
		return svg(340, 226, `Two pipes side by side. The shallow one stands at ${say(shallow)} m and the deep one at ${say(deep)} m, so water moves ${same ? 'neither up nor down' : down ? 'down' : 'up'}`, Rocks.slab(6, 42, 328, 62, 'sand') + Rocks.slab(6, 104, 328, 62, 'till') + Rocks.slab(6, 166, 328, 54, 'gravel') + pipe(104, 98, shallow) + pipe(152, 208, deep) + (same ? '' : down ? arrow(258, 112, 258, 160, 'rust thick') : arrow(258, 160, 258, 112, 'rust thick')) + text(258, 98, same ? 'no flow up or down' : down ? 'going down' : 'coming up', 'on-pale over-pale') + text(84, 24, `${say(shallow)} m`, 'strong') + text(170, 24, `${say(deep)} m`, 'strong') + text(222, 24, 'head', 'at-start'));
	}

	function build({ kind, piece = '' }) {
		const bored = kind === 'bored', half = bored ? 28 : 12, gap = bored ? 10 : 9, top = 40, deep = 214, screen = bored ? 156 : 180, level = bored ? 118 : 92, look = id => id === piece ? 'fill-second' : { casing: 'steel', grout: 'grout', pack: 'pack', screen: 'screen', pump: 'fill-main', cap: 'fill-main' }[id], c = 170;
		const slots = Array.from({ length: Math.floor((deep - screen - 6) / 7) }, (_, i) => line(c - half - 3, screen + 6 + i * 7, c - half + 2, screen + 6 + i * 7, 'slot') + line(c + half - 2, screen + 6 + i * 7, c + half + 3, screen + 6 + i * 7, 'slot')).join('');
		const name = (id, words, x, y, to) => text(x, y, words, `strong ${x < c ? 'at-end' : 'at-start'}`) + line(x + (x < c ? 4 : -4), y - 4, to, y - 4, 'pointer');
		return svg(340, 232, `A ${kind} well, cut open: cap, casing, grout, sand pack, screen and pump`, Rocks.slab(76, 62, 188, 84, 'till') + Rocks.slab(76, 146, 188, 80, 'sand') + rect(c - half - gap, 62, 2 * (half + gap), screen - 62, look('grout')) + rect(c - half - gap, screen - 10, 2 * (half + gap), deep - screen + 14, look('pack')) + rect(c - half - 3, top, 3, screen - top, look('casing')) + rect(c + half, top, 3, screen - top, look('casing')) + rect(c - half - 3, screen, 3, deep - screen, look('screen')) + rect(c + half, screen, 3, deep - screen, look('screen')) + rect(c - half, top, 2 * half, deep - top, 'inside') + rect(c - half, level, 2 * half, deep - level, 'wet') + slots + line(c, top, c, screen - 6, 'cable') + rect(c - 5, screen - 14, 10, 22, look('pump'), 3) + rect(c - half - 6, top - 7, 2 * half + 12, 8, look('cap'), 3)
			+ name('cap', 'cap', 64, 41, c - half - 7) + name('grout', 'grout', 64, 96, c - half - gap) + name('pack', 'sand pack', 64, screen + 22, c - half - gap) + name('casing', 'casing', 274, 56, c + half + 4) + name('level', 'water', 274, level + 14, c + half - 3) + name('pump', 'pump', 274, screen - 2, c + 6) + name('screen', 'screen', 274, screen + 26, c + half + 4));
	}

	function spill({ kind }) {
		const table = 96, floor = 186;
		return svg(340, 226, `A leak in sand. ${{ floats: 'It floats on the water table, and a little dissolves', sinks: 'It sinks through the water to the clay below, and dissolves as it goes', mixes: 'It dissolves, and moves with the water' }[kind]}`, Rocks.slab(4, 40, 332, floor - 40, 'sand') + rect(4, table, 332, floor - table, 'wet-over') + Rocks.slab(4, floor, 332, 34, 'mud') + line(4, table, 336, table, 'series water-line thin')
			+ rect(52, 20, 44, 20, 'tank', 5) + (kind === 'mixes' ? path([[68, 40], [80, 40], [90, table], [170, 104], [262, 122], [292, 140], [250, 158], [150, 152], [84, 130], [62, table]], 'faint-plume', true) : kind === 'floats' ? path([[68, 40], [80, 40], [88, 84], [160, 91], [176, table], [160, 101], [40, 101], [34, table], [60, 84]], 'oil', true) + path([[60, 102], [170, 102], [262, 112], [284, 124], [250, 136], [140, 130], [70, 116]], 'faint-plume', true) : path([[69, 40], [79, 40], [84, 130], [92, 176], [150, 181], [160, floor], [40, floor], [46, 180], [66, 174], [64, 130]], 'oil', true) + path([[84, 120], [180, 124], [280, 146], [306, 164], [280, 180], [160, 180], [100, 172]], 'faint-plume', true))
			+ arrow(238, 78, 296, 78, 'water-line') + text(267, 68, 'water flows', 'on-pale over-pale') + text(108, 34, 'leak', 'at-start strong') + text(330, table - 5 + 18, 'water table', 'at-end on-pale over-pale') + text(200, 208, 'clay', 'on-pale'));
	}

	function stiff({ ions, names = true }) {
		const { charges: c } = Water.water(ions), most = Math.max(2, c.na + c.k, c.ca, c.mg, c.cl, c.hco3 + c.co3, c.so4), scale = 104 / most, X = value => 170 + value * scale, rows = [[c.na + c.k, c.cl, 'Na + K', 'Cl'], [c.ca, c.hco3 + c.co3, 'Ca', 'HCO₃'], [c.mg, c.so4, 'Mg', 'SO₄']], Y = i => 34 + i * 44;
		return svg(340, 168, `The shape of a water, in milliequivalents a litre: ${rows.map(([a, b, one, two]) => `${one} ${say(a, 2)}, ${two} ${say(b, 2)}`).join('; ')}`, rows.map((_, i) => line(66, Y(i), 274, Y(i), 'grid')).join('') + path([...rows.map(([a], i) => [X(-a), Y(i)]), ...rows.map(([, b], i) => [X(b), Y(i)]).reverse()], 'stiff-shape', true) + line(170, 20, 170, 136, 'axis') + (names ? rows.map(([, , one, two], i) => text(60, Y(i) + 4, one, 'strong at-end') + text(280, Y(i) + 4, two, 'strong at-start')).join('') : '') + text(66, 158, say(most, 2), 'small') + text(170, 158, '0, in meq/L', 'small') + text(274, 158, say(most, 2), 'small'));
	}
	return { ...Draw.figures, valley, grains, layers, three, nest, build, spill, stiff };
})();
