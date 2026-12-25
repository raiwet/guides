// Draws the pictures in the lessons, problems and tools, as SVG. Colours come from the page. graph, bars, flow and the rest are
// shared, from learn-parts.js, and rock is from the guides' rocks.js. The ones that are only for petroleum:
//   trap    { kind, plain }: a slice through a trap, with its oil. plain leaves the name off
//   logs    { layers, picked, names }: gamma, resistivity, density and neutron, down a hole
//   steer   { lean, dip, thick, at, long }: a hole running through a tilted bed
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
	return { ...Draw.figures, ...{ beds: Rocks.beds, column: Rocks.column }, trap, logs, steer };
})();
