// Draws the pictures in the lessons, problems and tools, as SVG. Colours come from the page. graph, bars, flow and the rest are
// shared, from learn-parts.js, and rock is from the guides' rocks.js. The ones that are only for petroleum:
//   trap    { kind, plain }: a slice through a trap, with its oil. plain leaves the name off
//   logs    { layers, picked, names }: gamma, resistivity, density and neutron, down a hole
//   steer   { lean, dip, thick, at, long }: a hole running through a tilted bed
//   events  { trap }, spill { oil, gas }, tilted { lean }, faulted { slip }, map { contact }: the system, and what holds oil
//   saltout { stage }, subcrop { picked }, hung { on }: dissolved salt, eroded beds, and logs side by side
//   sagd    { grown, mudbed }, fracs { stages }, zones { rows, good }: steam, cracks and net pay
const Figures = (function () {
	const { path, line, text, rect, dot, svg, clamp } = Draw, { rock, slab, edgeOf, keep } = Rocks;
	const wideOf = 340, count = 48, xs = Array.from({ length: count + 1 }, (_, i) => i * wideOf / count);
	const bed = (top, low, kind) => { const points = [...xs.map(x => [x, top(x)]), ...[...xs].reverse().map(x => [x, low(x)])]; return { points, svg: rock(points, kind) + edgeOf(points) }; };
	const filled = (points, contact, name = 'oil') => { const inside = keep(points, 0, -1, -contact); return inside.length > 2 ? path(inside, name, true) : ''; };

	function trap({ kind, plain = false }) {
		const tall = 176; let drawn = slab(0, 0, wideOf, tall, 'mud'), at = [170, 60];
		if (kind === 'fold') { const top = x => 112 - 58 * Math.exp(-(((x - 170) / 62) ** 2)), sand = bed(top, x => top(x) + 30, 'sand'); drawn += sand.svg + bed(x => top(x) + 30, () => tall, 'lime').svg + filled(sand.points, 80); at = [170, 73]; }
		if (kind === 'fault') { const left = [[0, 118], [186, 66], [196, 94], [0, 148]], right = [[214, 140], [340, 112], [340, 142], [225, 168]]; drawn += rock(left, 'sand') + edgeOf(left) + rock(right, 'sand') + edgeOf(right) + filled(left, 92) + line(162, 0, 226, tall, 'worn'); at = [140, 88]; }
		if (kind === 'pinch') { const sand = [[0, 104], [266, 52], [0, 146]]; drawn += rock(sand, 'sand') + edgeOf(sand) + filled(sand, 86); at = [166, 81]; }
		if (kind === 'reef') { const reef = [[70, 140], [96, 92], [122, 62], [170, 52], [218, 62], [244, 92], [270, 140]]; drawn += slab(0, 140, wideOf, 36, 'lime') + edgeOf([[0, 140], [340, 140], [340, 176], [0, 176]]) + rock(reef, 'dolomite') + edgeOf(reef) + filled(reef, 88); at = [170, 76]; }
		if (kind === 'gap') { const tilt = (from, high, name) => { const whole = [[-200, from + 100], [540, from - 122], [540, from - 122 + high], [-200, from + 100 + high]], cut = keep(keep(keep(whole, 0, 1, 72), 1, 0, 0), -1, 0, -340).map(([x, y]) => [x, Math.min(y, tall)]); return { points: cut, svg: cut.length > 2 ? rock(cut, name) + edgeOf(cut) : '' }; }, all = [tilt(60, 40, 'lime'), tilt(100, 36, 'dolomite'), tilt(136, 40, 'lime'), tilt(176, 40, 'gypsum')]; drawn += all.map(one => one.svg).join('') + filled(all[1].points, 98) + slab(0, 44, wideOf, 28, 'silt') + line(0, 72, 340, 72, 'worn'); at = [172, 90]; }
		if (kind === 'salt') { const dome = [[128, tall], [134, 110], [146, 62], [170, 46], [194, 62], [206, 110], [212, tall]], left = [[0, 122], [90, 112], [140, 82], [137, 100], [92, 140], [0, 150]], right = left.map(([x, y]) => [340 - x, y]); drawn += [left, right].map(points => rock(points, 'sand') + edgeOf(points) + filled(points, 108)).join('') + rock(dome, 'salt') + edgeOf(dome); at = [104, 102]; }
		return svg(wideOf, tall + (plain ? 0 : 22), `A slice through the ground: ${Plays.TRAPS[kind][1]}, with oil at the top of the reservoir`, drawn + (plain ? '' : text(at[0], at[1] + 4, 'oil', 'small on-oil') + text(170, tall + 16, Plays.TRAPS[kind][0], 'strong')));
	}

	function logs({ layers, picked = -1, names = true }) {
		const parts = layers.map(id => Plays.LOGS[id]), total = parts.reduce((sum, { thick }) => sum + thick, 0), top = 34, long = 210, scale = long / total, tall = top + long + 6;
		const tracks = [[74, 84, 'Gamma'], [164, 84, 'Resistivity'], [254, 84, 'Dens. / neut.']], shake = (y, k) => Math.sin(y * 1.7 + k) * 0.6 + Math.sin(y * 0.61 + k * 2) * 0.4;
		const curve = (left, wide, value, k, size) => { const points = []; let y = top; for (const part of parts) { const high = part.thick * scale; for (let at = 0; at <= high; at += 2) points.push([clamp(left + wide * (value(part) + shake(y + at, k) * size), left, left + wide), y + at]); y += high; } return points.map(([, at], i) => { const near = points.slice(Math.max(0, i - 2), i + 3); return [near.reduce((sum, [x]) => sum + x, 0) / near.length, at]; }); };
		const density = curve(254, 84, ({ density }) => density - 1.95, 3, 0.02), neutron = curve(254, 84, ({ neutron }) => (45 - neutron) / 60, 5, 0.02); let y = top;
		return svg(wideOf, tall, `Well logs down a hole, from the top: ${parts.map(({ name, gamma, resist, density, neutron }) => `${names ? name : 'a layer'}, gamma ${gamma}, resistivity ${resist}, density ${density}, neutron ${neutron}%`).join('; ')}`,
			parts.map(({ name, rock: kind, thick }, i) => { const high = thick * scale, at = y; y += high; return (names ? slab(2, at, 62, high, kind) : rect(2, at, 62, high, 'fill-faint')) + edgeOf([[2, at], [64, at], [64, at + high], [2, at + high]]) + text(33, at + high / 2 + 4, names ? name.replace('Sand, ', '').replace('Tight limestone', 'tight').toLowerCase() : 'ABCDEFG'[i], names ? 'on-pale log-name' : 'strong') + (i === picked ? rect(1, at, 338, high, 'picked', 3) : ''); }).join('')
			+ tracks.map(([left, wide, name], i) => rect(left, top, wide, long, 'fill-none axis') + [0.25, 0.5, 0.75].map(part => line(left + wide * part, top, left + wide * part, top + long, 'grid')).join('') + text(left + wide / 2, 13, name, 'small strong') + text(left + 1, 28, ['0', '0.2', ''][i], 'small at-start') + text(left + wide - 1, 28, ['150', '2,000', ''][i], 'small at-end')).join('')
			+ path(curve(74, 84, ({ gamma }) => gamma / 150, 1, 0.03), 'series look-main') + path(curve(164, 84, ({ resist }) => Math.log10(resist / 0.2) / 4, 2, 0.015), 'series look-main') + path(density, 'series look-second') + path(neutron, 'series look-third dashed'));
	}

	function steer({ lean, dip, thick = 6, at = thick / 2, long = 1000 }) {
		const left = 6, right = 334, top = 8, tall = 170, tan = Math.tan(dip * Math.PI / 180), step = long / 60, well = Array.from({ length: 61 }, (_, i) => [Reservoir.across(i * step, lean), at + Reservoir.drop(i * step, lean)]), far = well.at(-1)[0];
		const lows = [0, far * tan, ...well.map(([, y]) => y)], low = Math.min(...lows) - 4, high = Math.max(...lows) + thick + 4, X = x => left + x / long * (right - left), Y = y => top + (y - low) / (high - low) * (tall - top);
		const zone = [[X(0), Y(0)], [X(long), Y(long * tan)], [X(long), Y(long * tan + thick)], [X(0), Y(thick)]], isIn = ([x, y]) => y - x * tan >= -1e-6 && y - x * tan <= thick + 1e-6, out = well.findIndex(point => !isIn(point));
		return svg(wideOf, tall + 22, `A hole at ${lean} degrees in a bed dipping ${dip} degrees, ${out < 0 ? 'staying in the zone' : `leaving the zone after ${Math.round(out * step)} metres`}`, slab(left, top, right - left, tall - top, 'mud') + rock(zone, 'sand') + path(zone, 'zone', true)
			+ path((out < 0 ? well : well.slice(0, out + 1)).map(([x, y]) => [X(x), Y(y)]), 'series look-main') + (out < 0 ? '' : path(well.slice(Math.max(0, out - 0)).map(([x, y]) => [X(x), Y(y)]), 'series look-second dashed') + dot(X(well[out][0]), Y(well[out][1]), 'spot fill-second', 6)) + text(left, tall + 16, 'heel', 'small at-start') + text(right, tall + 16, `toe, ${Draw.whole(long)} m on`, 'small at-end') + text(170, tall + 16, 'up and down is stretched', 'small'));
	}

	// ── Added December 2026 ──
	const curve = (from, to, f, step = 4) => { const out = []; for (let x = from; x <= to + 1e-9; x += step) out.push([x, f(x)]); return out; };
	const bedded = (top, low, kind, from = 0, to = wideOf) => { const points = [...curve(from, to, x => top(x)), ...curve(from, to, x => low(x)).reverse()]; return { points, svg: rock(points, kind) + edgeOf(points) }; };

	// What a petroleum system had, and when. trap is when the trap formed, in Ma. Oil's made from 90 to 60
	function events({ trap: made }) {
		const left = 92, right = 332, X = age => right - age / 400 * (right - left), rows = [['Source', 375, 365], ['Reservoir', 372, 350], ['Seal', 350, 330], ['Trap', made, 0], ['Oil made', 90, 60]], late = made < 60, partly = !late && made < 90;
		return svg(wideOf, 184, `An events chart, from 400 million years ago to now. ${rows.map(([name, from, to]) => `${name} ${from} to ${to}`).join(', ')}`, [400, 300, 200, 100, 0].map(age => line(X(age), 6, X(age), 146, 'grid') + text(X(age), 162, String(age), 'small')).join('')
			+ rect(X(90), 6, X(60) - X(90), 140, 'fill-soft') + rows.map(([name, from, to], i) => text(84, i * 28 + 26, name, 'bar-name at-end') + rect(X(from), i * 28 + 14, Math.max(4, X(to) - X(from)), 16, name === 'Trap' && (late || partly) ? 'fill-second' : 'fill-main', 3)).join('') + text(212, 179, 'million years ago', 'small'));
	}

	// Three traps, each higher than the last. oil and gas are how many traps' worth came in from the left
	function spill({ oil, gas }) {
		const tall = 170, tops = [70, 170, 270], roof = x => 128 - x * 0.2 - tops.reduce((sum, at) => sum + 30 * Math.exp(-(((x - at) / 25) ** 2)), 0), base = x => roof(x) + 26, sand = bedded(roof, base, 'sand');
		// each trap holds up to 1 of anything. Gas stays high in the first ones, and pushes oil on
		let g = gas, o = oil; const held = tops.map(() => { const fizz = Math.min(1, g); g -= fizz; const black = Math.min(1 - fizz, o); o -= black; return { fizz, black }; });
		// each one spills over the saddle on its high side
		const spills = tops.map(at => Math.max(...curve(at, Math.min(wideOf, at + 60), x => roof(x), 2).map(([, y]) => y)) - 1), fill = (i, share, name) => { if (share < 0.02) return ''; const at = tops[i], top = roof(at), low = top + (spills[i] - top) * Math.sqrt(share); let from = at, to = at; while (from > 0 && roof(from) < low) from -= 2; while (to < wideOf && roof(to) < low) to += 2; const points = keep([...curve(from, to, x => roof(x), 2), ...curve(from, to, x => base(x), 2).reverse()], 0, -1, -low); return points.length > 2 ? path(points, name, true) : ''; };
		return svg(wideOf, tall + 20, `Three traps, rising to the right. ${held.map(({ fizz, black }, i) => `Trap ${i + 1}: ${Math.round(fizz * 100)}% gas, ${Math.round(black * 100)}% oil`).join('. ')}`, slab(0, 0, wideOf, tall, 'mud') + sand.svg + held.map(({ fizz, black }, i) => fill(i, fizz + black, 'oil') + (fizz ? fill(i, fizz, 'gas-solid') : '')).join('') + tops.map((at, i) => text(at, roof(at) - 8, String(i + 1), 'on-pale')).join('') + text(6, tall + 15, 'source side', 'small at-start') + text(334, tall + 15, 'up the slope', 'small at-end'));
	}

	// A dome whose contact is tilted by moving water. lean is m a km, drawn stretched
	function tilted({ lean }) {
		const tall = 150, roof = x => 112 - 70 * Math.exp(-(((x - 170) / 78) ** 2)), sand = bedded(roof, x => roof(x) + 34, 'sand'), slope = clamp(lean, 0, 40) / 40 * 0.62;
		// the contact goes as low as it can and still be closed on both sides
		const span = shift => { const under = x => roof(x) < 92 + shift + (x - 170) * slope; let best = 170; for (let x = 60; x < 300; x += 2) if (92 + shift + (x - 170) * slope - roof(x) > 92 + shift + (best - 170) * slope - roof(best) && x < 250) best = x; if (!under(best)) return null; let from = best, to = best; while (from > 0 && under(from)) from -= 2; while (to < wideOf && under(to)) to += 2; return [from, to]; }, isOpen = ends => ends && (ends[0] <= 0 || ends[1] >= wideOf);
		let shift = 14, ends = span(shift); while (shift > -90 && isOpen(ends)) ends = span(--shift);
		const isHeld = ends && !isOpen(ends) && ends[1] - ends[0] > 8, pool = isHeld ? keep([...curve(ends[0], ends[1], x => roof(x), 2), ...curve(ends[0], ends[1], x => roof(x) + 34, 2).reverse()], slope, -1, -(92 + shift) + 170 * slope) : [];
		return svg(wideOf, tall + 22, isHeld ? `A dome with its oil contact tilted ${Math.round(lean)} metres each kilometre` : 'A dome whose oil has been swept out by moving water', slab(0, 0, wideOf, tall, 'mud') + sand.svg + (isHeld && pool.length > 2 ? path(pool, 'oil', true) : '') + (lean > 0.05 ? Draw.arrow(20, 138, 96, 138, 'ink-dark') + text(104, 142, 'water moves this way', 'on-pale at-start halo') : '') + text(170, tall + 16, 'up and down is stretched', 'small'));
	}

	// Beds on both sides of a fault. beds are [rock, thickness], and slip is how far the right side dropped
	const PILE = [['mud', 34], ['sand', 22], ['mud', 16], ['sand', 14], ['mud', 40], ['lime', 40]];
	function faulted({ slip }) {
		const tall = 168, cut = 170, side = (from, to, down) => { let y = -30 + down; return slab(from, 0, to - from, tall, 'mud') + PILE.map(([kind, thick]) => { const top = clamp(y + 30, 0, tall), low = clamp(y + 30 + thick, 0, tall); y += thick; return low - top < 1 ? '' : slab(from, top, to - from, low - top, kind) + line(from, top, to, top, 'rock-edge') + line(from, low, to, low, 'rock-edge'); }).join(''); };
		return svg(wideOf, tall + 20, `Beds either side of a fault that dropped the right side ${slip} metres`, side(0, cut, 0) + side(cut, wideOf, slip) + path([[0, 34], [cut, 34], [cut, 56], [0, 56]], 'oil', true) + line(cut, 0, cut, tall, 'worn') + text(85, tall + 15, 'stayed', 'small') + text(255, tall + 15, 'dropped', 'small'));
	}

	// A map of a dome's top. contact is a depth in metres below the sea: 820 at the top, 860 where it spills
	function map({ contact }) {
		const wide = wideOf, tall = 214, cx = 165, cy = 104, ring = (deep, name) => { const share = (deep - 815) / 45, points = Array.from({ length: 73 }, (_, i) => { const a = i / 72 * 2 * Math.PI, r = share * (1 + 0.1 * Math.cos(2 * a + 0.4) + 0.05 * Math.cos(3 * a)); return [cx + Math.cos(a) * 128 * r, cy + Math.sin(a) * 80 * r]; }); return { points, svg: path(points, name, true) }; };
		const depths = [820, 830, 840, 850, 860], shown = clamp(contact, 815, 860);
		return svg(wide, tall, `A structure map of a dome. Its top is at minus 820 metres, contours are every 10 metres, and the lowest closed one is minus 860. Oil goes down to minus ${contact}`, (contact > 816 ? ring(shown, 'oil-area').svg : '') + depths.map(deep => ring(deep, deep === 860 ? 'series look-second dashed' : 'series look-main thin').svg).join('') + depths.map(deep => { const [x, y] = ring(deep, '').points[18]; return text(x, y + 4, `−${deep}`, 'small over'); }).join('') + path([[0, 26], [50, 14], [120, 6]], 'series look-main thin') + path([[232, 208], [300, 196], [338, 176]], 'series look-main thin') + text(322, 206, '−870', 'small over'));
	}

	// Deep salt dissolving in two stages: 0 whole, 1 a hole at the middle and the sag filled, 2 buried, 3 the salt around it gone too
	function saltout({ stage }) {
		const tall = 176, sag = x => 30 * Math.exp(-(((x - 170) / 46) ** 8)), first = x => stage ? sag(x) : 0, late = x => stage === 3 ? 30 - sag(x) : 0, saltTop = x => 122 + first(x) + late(x), one = bedded(saltTop, () => 152, 'salt'), oldLow = saltTop, oldTop = x => stage ? 84 + late(x) : 84, young = x => (stage >= 2 ? 48 : 84) + late(x);
		return svg(wideOf, tall + 20, ['Salt under flat beds', 'Salt has dissolved in the middle, and extra sediment fills the sag', 'More beds are deposited, flat, over the top', 'The rest of the salt has dissolved, and the thick spot stands high'][stage], rect(0, 0, wideOf, tall, 'sky') + one.svg + slab(0, 152, wideOf, 24, 'lime') + line(0, 152, wideOf, 152, 'rock-edge') + bedded(oldTop, oldLow, 'dolomite').svg + (stage >= 2 ? bedded(young, oldTop, 'silt').svg + bedded(x => young(x) - 22, young, 'mud').svg : '') + (stage === 3 ? path(keep([...curve(0, wideOf, x => oldTop(x), 2), ...curve(0, wideOf, x => oldLow(x), 2).reverse()], 0, -1, -100), 'oil', true) : '') + text(6, 166, 'deep limestone', 'on-pale at-start halo') + (stage < 3 ? text(8, 140, 'salt', 'on-pale at-start halo') : '') + text(170, tall + 15, ['1. Whole', '2. A hole in the salt, filled as it sagged', '3. Buried', '4. The salt around it goes, and the middle’s left high'][stage], 'strong'));
	}

	// The same three wells, hung on sea level or on a marker
	const LOGGED = [{ marker: 30, sand: 26, thick: 14 }, { marker: 52, sand: 22, thick: 34 }, { marker: 82, sand: 26, thick: 12 }];
	function hung({ on }) {
		const tall = 176, shift = LOGGED.map(({ marker }) => on === 'marker' ? 46 - marker : 0), xs = [52, 170, 288], tie = (get, name) => path(LOGGED.map((one, i) => [xs[i], get(one) + shift[i]]), name);
		return svg(wideOf, tall + 20, on === 'marker' ? 'Three logs flattened on a marker bed. The sand is a thick channel cut in the middle' : 'Three logs hung on sea level. The beds go down to the right', LOGGED.map(({ marker, sand, thick }, i) => { const x = xs[i] - 17, s = shift[i], top = marker + sand + s; return slab(x, 6, 34, tall - 10, 'mud') + slab(x, top, 34, thick, 'sand') + slab(x, marker + s - 3, 34, 6, 'coal') + edgeOf([[x, 6], [x + 34, 6], [x + 34, tall - 4], [x, tall - 4]]) + text(xs[i], tall + 14, `Well ${i + 1}`, 'small'); }).join('') + [0, 1].map(i => [['marker', 0], ['sand', 0], ['base', 0]].map(([what]) => { const at = one => one.marker + (what === 'marker' ? 0 : one.sand + (what === 'base' ? one.thick : 0)); return line(xs[i] + 17, at(LOGGED[i]) + shift[i], xs[i + 1] - 17, at(LOGGED[i + 1]) + shift[i + 1], what === 'marker' ? 'series look-second' : 'series look-main thin'); }).join('')).join(''));
	}

	// Mississippian beds cut off under the Watrous, from south (left) to north. Named oldest last
	const CUT = [['Poplar', 'gypsum'], ['Ratcliffe', 'dolomite'], ['Midale', 'lime'], ['Frobisher', 'dolomite'], ['Alida', 'lime'], ['Tilston', 'dolomite'], ['Souris Valley', 'mud']];
	function subcrop({ picked }) {
		const tall = 182, flat = 62, slope = 0.42, each = 21, made = CUT.map(([name, kind], i) => { const top = x => 74 + i * each - (x - 40) * slope, whole = [[0, top(0)], [wideOf, top(wideOf)], [wideOf, top(wideOf) + (i === 6 ? 200 : each)], [0, top(0) + (i === 6 ? 200 : each)]], cut = keep(keep(whole, 0, 1, flat), 0, -1, -tall); return { name, kind, cut, isPicked: name === picked }; });
		const crop = ({ cut }) => { const on = cut.filter(([, y]) => Math.abs(y - flat) < 0.6).map(([x]) => x); return on.length ? (Math.min(...on) + Math.max(...on)) / 2 : 170; };
		return svg(wideOf, tall + 22, `Mississippian beds dipping south and cut off under the red Watrous beds. From south to north they are ${CUT.map(([name]) => name).join(', ')}. ${picked} is picked out`, slab(0, 0, wideOf, tall, 'mud') + made.map(({ cut, kind }) => cut.length > 2 ? rock(cut, kind) + edgeOf(cut) : '').join('') + made.filter(({ isPicked }) => isPicked).map(one => path(keep(one.cut, 0, -1, -(flat + 17)), 'oil', true) + path(one.cut, 'picked', true)).join('') + slab(0, 34, wideOf, flat - 34, 'silt') + line(0, flat, wideOf, flat, 'worn') + text(170, 53, 'Watrous red beds', 'on-pale halo') + text(170, 20, 'younger rock', 'on-pale halo') + made.filter(({ isPicked }) => isPicked).map(one => text(clamp(crop(one), 48, 292), flat + 36 + 4, one.name, 'on-pale halo')).join('') + text(6, tall + 16, 'south', 'small at-start') + text(334, tall + 16, 'north', 'small at-end'));
	}

	// Two horizontals and the steam over them. grown is 0 to 1. mudbed puts a shale bed across the middle
	function sagd({ grown, mudbed = false }) {
		const tall = 168, top = 30, base = 146, cx = 170, roof = mudbed ? 84 : top, up = clamp(grown * 2, 0, 1), out = clamp(grown * 2 - 0.35, 0.05, 1.65), high = 122 - (122 - roof) * up, half = 12 + 78 * out, room = up > 0.05 ? [[cx - 8, 128], [cx - half, high + 6], [cx - half + 8, high], [cx + half - 8, high], [cx + half, high + 6], [cx + 8, 128]] : null;
		return svg(wideOf, tall + 20, `A steam chamber ${Math.round(grown * 100)}% grown, over a pair of horizontal wells seen end on${mudbed ? ', stopped by a shale bed' : ''}`, slab(0, 0, wideOf, top, 'mud') + slab(0, top, wideOf, base - top, 'sand') + path([[0, top], [wideOf, top], [wideOf, base], [0, base]], 'oil-pale', true) + slab(0, base, wideOf, tall - base, 'lime') + (mudbed ? slab(0, 78, wideOf, 6, 'mud') : '') + (room ? path(room, 'steam', true) : '') + line(0, top, wideOf, top, 'rock-edge') + line(0, base, wideOf, base, 'rock-edge') + dot(cx, 120, 'spot fill-second', 5) + dot(cx, 138, 'spot fill-main', 5) + text(cx + 14, 139, 'oil out', 'on-pale at-start halo') + text(cx + 14, 118, 'steam in', 'on-pale at-start halo') + text(170, tall + 15, 'looking along the wells', 'small'));
	}

	// A horizontal and its cracks, from above. stages is how many
	function fracs({ stages }) {
		const tall = 130, left = 30, right = 314, gap = (right - left) / stages, half = 40;
		return svg(wideOf, tall + 20, `A horizontal well from above, cracked in ${stages} stages`, slab(0, 0, wideOf, tall, 'silt') + Array.from({ length: stages }, (_, i) => { const x = left + gap * (i + 0.5), wide = Math.min(gap, 26); return rect(x - wide / 2, 65 - half - 6, wide, half * 2 + 12, 'oil-pale', 5); }).join('') + Array.from({ length: stages }, (_, i) => { const x = left + gap * (i + 0.5); return line(x, 65 - half, x, 65 + half, 'crack'); }).join('') + line(6, 65, right + 8, 65, 'well') + dot(8, 65, 'spot fill-main', 6) + text(170, tall + 15, 'from above. Shaded rock is what drains in the first years', 'small'));
	}

	// Rows of a zone against its cutoffs. rows: [top, base, holes, shale, water], good: which pass
	function zones({ rows, good }) {
		const top = 26, tall = 200, from = rows[0][0], to = rows.at(-1)[1], Y = at => top + (at - from) / (to - from) * (tall - top), tracks = [[70, 'Porosity', 2, 40], [160, 'Shale', 3, 100], [250, 'Water', 4, 100]];
		return svg(wideOf, tall + 6, `A zone from ${from} to ${to} metres. ${rows.map(([a, b], i) => `${a} to ${b} ${good[i] ? 'is pay' : 'isn’t'}`).join(', ')}`, tracks.map(([x, name]) => text(x + 40, 14, name, 'small strong') + rect(x, top, 80, tall - top, 'fill-none axis')).join('') + rows.map((row, i) => { const y = Y(row[0]), high = Y(row[1]) - y; return (good[i] ? rect(2, y, 336, high, 'fill-soft') : '') + tracks.map(([x, , at, most]) => rect(x, y + 1, clamp(row[at] / most, 0, 1) * 80, Math.max(1, high - 2), good[i] ? 'fill-second' : 'fill-main')).join('') + (high > 11 ? text(62, y + high / 2 + 4, Draw.say(row[0], 6), 'small at-end') : ''); }).join(''));
	}

	return { ...Draw.figures, ...{ beds: Rocks.beds, column: Rocks.column }, trap, logs, steer, events, spill, tilted, faulted, map, saltout, hung, subcrop, sagd, fracs, zones };
})();
