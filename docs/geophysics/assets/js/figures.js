// The drawings, as SVG. Nothing here touches the page. Colours are classes, in style.css.
//   anomaly   a buried ball or two, and what a survey reads above
//   mapped    a made-up magnetic map, seen through more or less cover
//   charged   resistivity against chargeability, and what plots where
//   decays    how long good and poor conductors keep ringing
//   counts    potassium, uranium and thorium, as bars against ordinary rock
//   echoes    flat layers, and the seismic trace they make
//   logs      a stretch of well: rocks beside gamma, density-neutron and resistivity
//   well      a hole with mud coming up the outside
//   ranges    how much each rock's property varies, on a log or plain scale
//   bars      a few named bars
//   electrodes  where each electrode goes in an array
//   rows      named bars from learn-parts.js. graph, ladder, flow and cells are from there too
const Figures = (function () {
	const { fixed, path, line, text, rect, dot, svg, clamp } = Draw;
	const say = value => { if (value === 0) return '0'; const rounded = Number(value.toPrecision(3)), size = Math.floor(Math.log10(Math.abs(rounded))); return (size >= 3 ? rounded.toLocaleString('en-CA') : rounded.toFixed(Math.max(0, 2 - size)).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '')).replace('-', '−'); };

	// bodies: [{ x, depth, radius, look, flat }]. flat squashes it into a lens. reads(x) is what the survey sees x metres along. half marks the half-width
	function anomaly({ bodies, reads, unit, span = 300, half, ends = ['', ''], most }) {
		const wide = 340, top = 14, middle = 118, ground = 150, tall = 290, X = x => wide / 2 + x / span * 160, points = Array.from({ length: 121 }, (_, i) => -span + i * span / 60).map(x => [x, reads(x)]), high = most ?? Math.max(...points.map(([, value]) => value)), low = Math.min(0, ...points.map(([, value]) => value)), Y = value => middle - (value - low) / (high - low || 1) * (middle - top), deep = Math.max(...bodies.map(({ depth, radius }) => depth + radius), span * 0.6), down = depth => ground + depth / deep * (tall - ground - 12);
		const peak = points.reduce((a, b) => b[1] > a[1] ? b : a), size = radius => radius / deep * (tall - ground - 12);
		return svg(wide, tall, `The reading peaks at ${say(peak[1])} ${unit}, above ${bodies.length === 1 ? 'a buried body' : 'two buried bodies'}`, line(10, Y(0), wide - 10, Y(0), 'grid') + rect(0, ground, wide, tall - ground, 'earth', 8) + line(0, ground, wide, ground, 'ground')
			+ bodies.map(({ x, depth, radius, look = 'body', flat = 1 }) => `<ellipse cx="${fixed(X(x))}" cy="${fixed(down(depth))}" rx="${fixed(Math.max(4, size(radius)))}" ry="${fixed(Math.max(4, size(radius)) * flat)}" class="${look}"/>`).join('') + path(points.map(([x, value]) => [X(x), Y(value)]), 'series look-main')
			+ (half ? line(X(0), Y(peak[1] / 2), X(half), Y(peak[1] / 2), 'measure') + line(X(half), Y(peak[1] / 2) - 5, X(half), Y(peak[1] / 2) + 5, 'measure') + text(X(half / 2), Y(peak[1] / 2) + 16, `${say(half)} m`, 'measure-name') + line(X(0), ground, X(0), down(bodies[0].depth), 'measure') + text(X(0) + 8, (ground + down(bodies[0].depth)) / 2 + 4, `${say(bodies[0].depth)} m`, 'measure-name at-start') : '')
			+ text(12, 12, `${say(peak[1])} ${unit}`, 'axis-name at-start') + text(8, ground - 8, ends[0], 'axis-name at-start') + text(wide - 8, ground - 8, ends[1], 'axis-name at-end'));
	}

	// Striped gneiss, a round intrusion, a dyke, and a fault that shifts it all. cover in metres blurs it
	function field(x, y, cover) {
		const z = 40 + cover, moved = x > 1150 + 0.25 * y ? 260 : 0, across = (x * 0.42 + (y + moved) * 0.91), stripe = (at, width, strong) => strong * (Math.atan((across - at + width) / z) - Math.atan((across - at - width) / z)) / Math.PI;
		const round = 240 * z * 90 ** 2 * 6 / ((x - 520) ** 2 + (y - 1080) ** 2 + (z + 60) ** 2) ** 1.5, dyke = 260 * (Math.atan((x * 0.94 - y * 0.34 - 1210 + 14) / z) - Math.atan((x * 0.94 - y * 0.34 - 1210 - 14) / z)) / Math.PI;
		return stripe(480, 60, 420) + stripe(760, 40, 300) + stripe(980, 90, 520) + stripe(1500, 70, 380) + stripe(1790, 50, 450) + round + dyke;
	}
	function mapped({ cover, sharp }) {
		const across = 42, tall = 30, cell = 8, size = 48, values = [];
		for (let j = 0; j < tall; j++) for (let i = 0; i < across; i++) { const x = i * size, y = (tall - j) * size; values.push(sharp ? (field(x, y, cover) - field(x, y, cover + 12)) / 12 : field(x, y, cover)); }
		const sorted = [...values].sort((a, b) => a - b), low = sorted[Math.floor(sorted.length * 0.03)], high = sorted[Math.floor(sorted.length * 0.97)];
		return svg(across * cell, tall * cell, `A magnetic map with ${cover} m of cover${sharp ? ', sharpened' : ''}: stripes, a round high, a thin dyke, and a fault that shifts them`, values.map((value, i) => `<rect x="${i % across * cell}" y="${Math.floor(i / across) * cell}" width="${cell + 0.4}" height="${cell + 0.4}" fill="${heat((value - low) / (high - low || 1))}"/>`).join(''));
	}
	// Blue through white to red, as most magnetic maps are drawn
	function heat(part) {
		const stops = [[38, 74, 160], [98, 168, 214], [236, 238, 226], [240, 160, 84], [186, 38, 46]], at = clamp(part, 0, 0.9999) * (stops.length - 1), i = Math.floor(at);
		return `rgb(${stops[i].map((value, j) => Math.round(value + (stops[i + 1][j] - value) * (at - i))).join(',')})`;
	}

	const SPOTS = { sulphide: ['Disseminated sulphide', 2.7, 34], massive: ['Massive sulphide', -0.6, 26], graphite: ['Graphite', 0.7, 40], clay: ['Wet clay', 1.2, 4], fresh: ['Fresh granite', 4.3, 3], broken: ['Wet, broken rock', 2.4, 3], silica: ['Silica with pyrite', 3.9, 24] };
	function charged({ at }) {
		const wide = 340, tall = 236, X = value => 46 + (value + 1) / 6 * (wide - 62), Y = value => 10 + (1 - value / 46) * (tall - 52);
		return svg(wide, tall, `Resistivity across, chargeability up. ${SPOTS[at][0]} is picked out`, [0, 1, 2, 3, 4, 5].map(power => line(X(power), 10, X(power), tall - 42, 'grid') + text(X(power), tall - 27, power > 3 ? `${10 ** (power - 3)}k` : 10 ** power, 'axis-name')).join('') + [0, 20, 40].map(value => line(46, Y(value), wide - 16, Y(value), 'grid') + text(40, Y(value) + 4, value, 'axis-left')).join('')
			+ Object.entries(SPOTS).map(([id, [name, x, y]]) => dot(X(x), Y(y), id === at ? 'spot fill-second' : 'known', id === at ? 11 : 7) + text(clamp(X(x), 84, wide - 58), Y(y) - (id === 'broken' ? 29 : 14), name, id === at ? 'figure-note-over picked' : 'figure-note-over')).join('') + text(wide / 2 + 16, tall - 8, 'Resistivity, ohm-metres →', 'axis-name') + `<text transform="translate(12 ${fixed(tall / 2 - 16)}) rotate(-90)" class="axis-name">Chargeability, mV/V →</text>`);
	}

	// lines: [{ name, constant (ms), look }], and the overburden, on log scales
	function decays({ lines, at }) {
		const wide = 340, tall = 220, left = 14, X = time => left + Math.log10(time / 0.1) / 2.3 * (wide - left - 12), Y = value => 10 + clamp(-Math.log10(value), 0, 4) / 4 * (tall - 48), times = Array.from({ length: 70 }, (_, i) => 0.1 * 10 ** (i * 2.3 / 69));
		return svg(wide, tall, `The signal dying away. ${lines.map(({ name }) => name).join(', ')}`, [0.1, 1, 10].map(time => line(X(time), 10, X(time), tall - 36, 'grid') + text(X(time), tall - 20, `${time} ms`, `axis-name${time === 0.1 ? ' at-start' : ''}`)).join('') + lines.map(({ constant, look }) => { const points = times.map(time => [time, 0.9 * Physics.decay(time, constant)]).filter(([, value]) => value > 1e-4); return points.length > 1 ? path(points.map(([time, value]) => [X(time), Y(value)]), `series ${look}`) : ''; }).join('') + line(left, tall - 40, wide - 12, tall - 40, 'ground') + (at ? line(X(at), 10, X(at), tall - 36, 'marker') : '') + text(wide / 2, tall - 4, 'After the transmitter shuts off →', 'axis-name'));
	}

	const ORDINARY = { K: 2.3, U: 2.7, Th: 10.5 };
	function counts({ K, U, Th }) {
		const wide = 340, rows = [['K', K, '%'], ['U', U, ' ppm'], ['Th', Th, ' ppm']], X = times => 40 + clamp(times / 5, 0, 1) * (wide - 112);
		return svg(wide, 128, rows.map(([name, value, unit]) => `${name} ${say(value)}${unit}`).join(', '), rows.map(([name, value, unit], i) => { const times = value / ORDINARY[name]; return text(30, i * 34 + 24, name, 'axis-left bar-name') + rect(40, i * 34 + 8, X(times) - 40, 22, `bar count-${name}`, 4) + text(X(times) + 7, i * 34 + 24, `${say(value)}${unit}`, 'bar-value'); }).join('') + line(X(1), 2, X(1), 106, 'marker') + text(X(1), 122, 'ordinary rock', 'axis-name'));
	}

	// layers: [{ name, colour, thick (m), density, velocity }]
	function echoes({ layers, hertz = 40 }) {
		const wide = 340, tall = 250, total = layers.reduce((sum, { thick }) => sum + thick, 0), Y = depth => 24 + depth / total * (tall - 34); let depth = 0;
		const drawn = layers.map((layer, i) => { const from = depth; depth += layer.thick; return { ...layer, from, to: depth, bounce: i ? Physics.reflection([layers[i - 1].density, layers[i - 1].velocity], [layer.density, layer.velocity]) : 0 }; });
		// Drawn against depth, so each echo sits at its layer. A pulse is a few tens of metres long
		const long = layer => layer.velocity * 1000 / hertz / 2, trace = Array.from({ length: 260 }, (_, i) => i / 259 * total).map(at => [drawn.reduce((sum, layer) => { if (!layer.bounce) return sum; const t = Math.PI * (at - layer.from) / long(layer); return sum + layer.bounce * (1 - 2 * t * t) * Math.exp(-t * t); }, 0), at]);
		const T = value => 268 + clamp(value / 0.3, -1.2, 1.2) * 48;
		return svg(wide, tall, `Layers and their echoes. ${drawn.slice(1).map(({ name, bounce }) => `Top of ${name}: ${say(bounce)}`).join('. ')}`, text(80, 14, 'Rock', 'axis-name') + text(268, 14, 'Echo', 'axis-name') + drawn.map(({ name, colour, from, to }) => rect(8, Y(from), 176, Y(to) - Y(from), `rock ${colour}`) + (Y(to) - Y(from) > 15 ? text(96, (Y(from) + Y(to)) / 2 + 4, name, 'rock-name') : '')).join('') + drawn.slice(1).map(({ from }) => line(184, Y(from), 326, Y(from), 'grid')).join('') + line(268, 24, 268, tall - 10, 'grid') + path([[268, 24], ...trace.map(([value, at]) => [T(Math.max(0, value)), Y(at)]), [268, tall - 10]], 'wiggle-fill', true) + path(trace.map(([value, at]) => [T(value), Y(at)]), 'series look-main thin'));
	}

	// beds: [{ rock, thick (m), holes, fluid: water | oil | gas, mix: [other rock, share] }], top is the depth it starts at
	function logs({ beds, top = 1000, names = true, at }) {
		const wide = 400, tall = 330, head = 46, total = beds.reduce((sum, { thick }) => sum + thick, 0), Y = depth => head + depth / total * (tall - head - 4), { LOGS } = Properties, columns = { rock: [40, 60], gamma: [106, 88], porous: [200, 104], resist: [310, 86] };
		let depth = 0; const drawn = beds.map(bed => { const from = depth; depth += bed.thick; return { ...bed, from, to: depth, ...reading(bed) }; });
		const wobble = i => Math.sin(i * 1.7) * 0.5 + Math.sin(i * 0.61 + 1) * 0.5, steps = 150, curve = (name, noise, isLog) => Array.from({ length: steps + 1 }, (_, i) => { const here = i / steps * total; let sum = 0, weight = 0; for (const bed of drawn) { const near = share(bed, here); sum += near * (isLog ? Math.log10(bed[name]) : bed[name]); weight += near; } return [sum / weight + wobble(i + name.length * 9) * noise, here]; });
		function share({ from, to }, here) { const soft = total / 170, edge = value => 1 / (1 + Math.exp(-value / soft)); return edge(here - from) - edge(here - to) + (from === 0 ? edge(from - here) : 0) + (to >= total ? edge(here - to) : 0); }
		const put = ([left, room], low, high) => value => left + clamp((value - low) / (high - low), 0, 1) * room, G = put(columns.gamma, 0, 150), D = put(columns.porous, 1.95, 2.95), N = put(columns.porous, 45, -15), R = put(columns.resist, -0.7, 3.3);
		const gamma = curve('gamma', 4), dense = curve('density', 0.012), holes = curve('neutron', 0.9), resist = curve('resistivity', 0.03, true);
		const frame = ([left, room], cuts) => rect(left, head, room, tall - head - 4, 'track') + Array.from({ length: cuts - 1 }, (_, i) => line(left + room * (i + 1) / cuts, head, left + room * (i + 1) / cuts, tall - 4, 'grid')).join('');
		const every = [1, 2, 5, 10, 20, 50, 100].find(size => total / size <= 8) ?? 200, marks = []; for (let mark = Math.ceil(top / every) * every; mark < top + total; mark += every) marks.push(mark);
		// Off the scale to the right, gamma comes back in from the left, as it does on paper
		const spill = gamma.map(([value, here]) => [value > 150 ? columns.gamma[0] + clamp((value - 150) / 450, 0, 1) * columns.gamma[1] : NaN, here]).filter(([value]) => value === value);
		return svg(wide, tall, `Logs from ${top} to ${Math.round(top + total)} m. ${names ? drawn.map(bed => `${LOGS[bed.rock].name}, ${say(bed.thick)} m`).join('. ') : 'The rocks aren’t named'}`, drawn.map(({ rock, from, to }) => rect(columns.rock[0], Y(from), columns.rock[1], Y(to) - Y(from), names ? `rock ${LOGS[rock].colour}` : 'rock unknown')).join('') + frame(columns.gamma, 3) + frame(columns.porous, 4) + frame(columns.resist, 4) + marks.map(mark => text(36, Y(mark - top) + 4, mark, 'axis-left')).join('')
			+ (at === undefined ? '' : `${rect(columns.rock[0], Y(drawn[at].from), wide - columns.rock[0] - 4, Y(drawn[at].to) - Y(drawn[at].from), 'bed-at')}`)
			+ path([[columns.gamma[0], Y(0)], ...gamma.map(([value, here]) => [G(value), Y(here)]), [columns.gamma[0], Y(total)]], 'gamma-fill', true) + path(gamma.map(([value, here]) => [G(value), Y(here)]), 'series log-gamma') + spill.map(([x, here]) => dot(x, Y(here), 'log-spill', 1.3)).join('')
			+ path(dense.map(([value, here]) => [D(value), Y(here)]), 'series log-density') + path(holes.map(([value, here]) => [N(value), Y(here)]), 'series log-neutron') + path(resist.map(([value, here]) => [R(value), Y(here)]), 'series log-resist')
			+ text(columns.gamma[0] + 44, 12, 'Gamma', 'log-title log-gamma-name') + text(columns.gamma[0], 38, '0', 'axis-name at-start') + text(columns.gamma[0] + 88, 38, '150', 'axis-name at-end') + text(columns.porous[0] + 52, 12, 'Density', 'log-title log-density-name') + text(columns.porous[0], 12, '1.95', 'axis-name at-start') + text(columns.porous[0] + 104, 12, '2.95', 'axis-name at-end') + text(columns.porous[0] + 52, 26, 'Neutron', 'log-title log-neutron-name') + text(columns.porous[0], 26, '45', 'axis-name at-start') + text(columns.porous[0] + 104, 26, '−15', 'axis-name at-end') + text(columns.resist[0] + 43, 12, 'Resistivity', 'log-title log-resist-name') + text(columns.resist[0], 38, '0.2', 'axis-name at-start') + text(columns.resist[0] + 86, 38, '2,000', 'axis-name at-end'));
	}
	// What each log reads in a bed
	function reading({ rock, holes = 0, fluid = 'water', mix }) {
		const made = Physics.reads(rock, holes, fluid === 'gas' ? 1 : 0);
		if (mix) { const other = Physics.reads(mix[0], 0); for (const name of ['gamma', 'density', 'neutron', 'sonic', 'pe']) made[name] = made[name] * (1 - mix[1]) + other[name] * mix[1]; }
		const tight = { shale: 6, coal: 300 }[rock] ?? 2000, wet = Math.min(2000, 0.05 / Math.max(0.005, holes) ** 2);  // water at 0.05 ohm-metres: salty, as it is deep in the basin
		return { ...made, resistivity: rock === 'shale' || rock === 'coal' ? tight : holes < 0.02 ? 2000 : Math.min(2000, wet * (fluid === 'water' ? 1 : 25)) };
	}

	function well({ up }) {
		const wide = 340, tall = 230, Y = part => 34 + part * 176, specks = Array.from({ length: 13 }, (_, i) => { const part = 1 - ((i / 13) * up + 0.02); return dot(i % 2 ? 137 : 203, Y(clamp(part, 0, 1)), i ? 'cutting' : 'cutting-first', i ? 2.6 : 5); }).join('');
		return svg(wide, tall, `A drill hole with cuttings ${Math.round(up * 100)}% of the way up`, rect(0, 34, wide, tall - 34, 'earth', 8) + rect(126, 34, 88, 184, 'mud') + rect(148, 6, 44, 204, 'pipe-steel') + rect(160, 6, 20, 204, 'mud') + path([[146, 208], [194, 208], [184, 222], [156, 222]], 'bit', true) + path([[170, 60], [170, 120]], 'flow') + path([[164, 112], [170, 122], [176, 112]], 'flow') + path([[137, 170], [137, 130]], 'flow') + path([[131, 138], [137, 128], [143, 138]], 'flow') + specks + line(0, 34, 126, 34, 'ground') + line(214, 34, wide, 34, 'ground') + text(100, 24, 'Shaker', 'axis-name at-end') + text(226, 24, 'Mud goes down', 'axis-name at-start') + text(226, 140, 'and back up', 'figure-note-over at-start'));
	}

	// rows: [{ name, from, to, at }]. isLog for things that vary by powers of ten
	function ranges({ rows, isLog, unit }) {
		const wide = 340, step = 24, left = 132, all = rows.flatMap(({ from, to }) => [from, to]).filter(value => !isLog || value > 0), low = isLog ? Math.floor(Math.log10(Math.min(...all))) - (rows.some(({ from }) => from === 0) && Math.min(...all) >= 1 ? 2 : 0) : Math.floor(Math.min(...all)), high = isLog ? Math.ceil(Math.log10(Math.max(...all))) : Math.ceil(Math.max(...all)), X = value => left + ((isLog ? Math.log10(Math.max(value, 10 ** low)) : value) - low) / (high - low || 1) * (wide - left - 14);
		const marks = isLog ? Array.from({ length: Math.floor((high - low) / 2) + 1 }, (_, i) => 10 ** (low + i * 2)) : Array.from({ length: high - low + 1 }, (_, i) => low + i), short = value => value >= 1e6 ? `${value / 1e6}M` : value >= 1000 ? `${value / 1000}k` : String(Number(value.toPrecision(2)));
		return svg(wide, rows.length * step + 38, rows.map(({ name, from, to }) => `${name} ${short(from)} to ${short(to)}`).join(', '), marks.map(value => line(X(value), 0, X(value), rows.length * step + 4, 'grid') + text(X(value), rows.length * step + 18, short(value), 'axis-name')).join('') + rows.map(({ name, from, to, picked }, i) => text(left - 7, i * step + 17, name, 'axis-left bar-name small') + rect(X(from) - 2, i * step + 6, X(to) - X(from) + 4, 13, `bar${picked ? '' : ' bar-faint'}`, 6)).join('') + text((left + wide) / 2, rows.length * step + 34, unit, 'axis-name'));
	}

	function bars({ rows, unit = '', most }) {
		const wide = 340, step = 34, left = 112, room = wide - left - 78, top = most ?? Math.max(...rows.map(({ value }) => value));
		return svg(wide, rows.length * step + 6, rows.map(({ name, value }) => `${name} ${say(value)}${unit}`).join(', '), rows.map(({ name, value, look = '' }, i) => { const size = room * clamp(value / (top || 1), 0, 1); return text(left - 8, i * step + 23, name, 'axis-left bar-name') + rect(left, i * step + 8, size, 20, `bar ${look}`, 4) + text(left + size + 7, i * step + 23, `${say(value)}${unit}`, 'bar-value'); }).join(''));
	}

	// at: [[metres, letter]]. median is the middle depth it sees, in the same units
	function electrodes({ at, median }) {
		const wide = 340, ground = 54, places = at.map(([x]) => x), low = Math.min(...places), long = Math.max(...places) - low, X = x => 34 + (x - low) / long * (wide - 68), down = ground + clamp(median / long * (wide - 68), 14, 118);
		return svg(wide, 190, `Electrodes in a line: ${at.map(([, letter]) => letter).join(', ')}. Half the signal comes from above the dashed line`, rect(0, ground, wide, 136, 'earth', 8) + line(0, ground, wide, ground, 'ground') + at.map(([x, letter]) => line(X(x), ground - 20, X(x), ground + 9, `series ${'AB'.includes(letter) ? 'look-second' : 'look-main'}`) + text(X(x), ground - 27, letter, 'strong')).join('') + line(14, down, wide - 14, down, 'marker') + text(wide - 14, down + 16, 'median depth', 'over marker-name at-end'));
	}

	return { ...Draw.figures, rows: Draw.figures.bars, electrodes, anomaly, mapped, charged, decays, counts, echoes, logs, reading, well, ranges, bars, say, SPOTS, ORDINARY };
})();
