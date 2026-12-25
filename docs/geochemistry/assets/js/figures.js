// The drawings, as SVG. Nothing here touches the page. Colours are classes, in style.css.
//   pattern   rocks compared with a standard, element by element, on a log scale
//   scale     how much is a lot of gold, from background to bonanza
//   bars      a few named bars, one above another
//   stack     what a mineral or a rock is made of, by weight
//   table     the periodic table, with one family picked out
//   dissolved what each acid, or fusion, gets out of each kind of mineral
//   grains    ten bags from the same rock, with the gold in each
//   repeats   the same rock measured over and over
//   control   a standard's results through a job
//   melt      what's left in a melt as it crystallises
//   box       the alteration box plot
//   isocon    a fresh rock against an altered one
//   spread    background and anomaly, and where the line is drawn
//   counts    how many samples hold how much
//   stream    an anomaly fading downstream
//   hole      assays down a drill hole, and the intercepts
//   zones     what's found in the ore, close by, and farther out
//   layers    layers of soil, or of weathered ore, with how much metal is in each
//   boxplot   the middle half of each group, and what sticks out
//   spots     samples on a map, bigger and darker for higher
//   shapes    gold grains: sharp, bent and rounded
//   train     the trail that ice left, seen from above
//   bubble    a bubble of old fluid in a crystal
//   rows      named bars from learn-parts.js. graph, flow, cells, ladder and timeline are from there too
const Figures = (function () {
	const { ORDER, NORMS, TABLE, FAMILIES, METHODS, DISSOLVES } = Elements;
	const fixed = value => (Math.abs(value) < 0.05 ? 0 : value).toFixed(1);
	const safe = words => String(words).replace(/[&<>"]/g, sign => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[sign]);  // names can come from what's pasted
	const path = (points, name, closed) => `<path d="${points.length ? `M${points.map(([x, y]) => `${fixed(x)} ${fixed(y)}`).join('L')}${closed ? 'Z' : ''}` : ''}" class="${name}"/>`;
	const line = (x1, y1, x2, y2, name) => path([[x1, y1], [x2, y2]], name);
	const text = (x, y, words, name = '') => `<text x="${fixed(x)}" y="${fixed(y)}" class="${name}">${safe(words)}</text>`;
	const rect = (x, y, wide, tall, name, round = 0) => `<rect x="${fixed(x)}" y="${fixed(y)}" width="${fixed(Math.max(0, wide))}" height="${fixed(Math.max(0, tall))}" rx="${round}" class="${name}"/>`;
	const dot = (x, y, name, size = 5) => `<circle cx="${fixed(x)}" cy="${fixed(y)}" r="${size}" class="${name}"/>`;
	const svg = (wide, tall, label, inside) => `<svg viewBox="0 0 ${wide} ${tall}" role="img" aria-label="${safe(label)}">${inside}</svg>`;
	const clamp = (value, low, high) => Math.min(high, Math.max(low, value));
	// Three figures, never in the 1e5 style: 0.0123, 4.56, 12,300
	const say = value => { if (value === 0) return '0'; const rounded = Number(value.toPrecision(3)), size = Math.floor(Math.log10(Math.abs(rounded))); return size >= 3 ? rounded.toLocaleString('en-CA') : rounded.toFixed(Math.max(0, 2 - size)).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, ''); };

	// lines: [{ name, values (ppm), look }]
	function pattern({ set = 'ree', norm = 'chondrite', lines }) {
		const order = ORDER[set], wide = set === 'ree' ? 340 : 560, tall = 250, left = 44, right = 8, top = 12, bottom = 34, X = i => left + 10 + i * (wide - left - right - 20) / (order.length - 1);
		const drawn = lines.map(({ values, ...rest }) => ({ ...rest, points: order.map((element, i) => ({ i, value: values[element] / NORMS[norm].values[element] })).filter(({ value }) => value > 0 && Number.isFinite(value)) }));
		const all = drawn.flatMap(({ points }) => points.map(({ value }) => Math.log10(value))), low = all.length ? Math.floor(Math.min(...all) + 1e-9) : 0, high = all.length ? Math.max(low + 1, Math.ceil(Math.max(...all) - 1e-9)) : 2;
		const Y = value => top + (high - Math.log10(value)) / (high - low) * (tall - top - bottom);
		const marks = Array.from({ length: high - low + 1 }, (_, i) => low + i).map(power => line(left, Y(10 ** power), wide - right, Y(10 ** power), power === 0 ? 'axis-one' : 'axis-line') + text(left - 6, Y(10 ** power) + 4, say(10 ** power), 'axis-left')).join('');
		const names = order.map((element, i) => text(X(i), tall - bottom + (i % 2 && set !== 'ree' ? 27 : 15), element, 'axis-name')).join('');
		return svg(wide, tall, `A pattern plot, divided by ${NORMS[norm].name}: ${lines.map(({ name }) => name).join(', ')}`, marks + names + drawn.map(({ points, look }) => path(points.map(({ i, value }) => [X(i), Y(value)]), `series ${look}`) + points.map(({ i, value }) => dot(X(i), Y(value), `series-dot ${look}`, 3.4)).join('')).join(''));
	}

	// power is ppm as a power of ten
	function scale({ power }) {
		const wide = 340, X = value => 14 + (value + 3) / 7 * (wide - 28), marks = [[-2.6, 'ordinary', 'rock'], [0, 'open', 'pit'], [0.85, 'under-', 'ground'], [2, 'bonanza', ''], [4, '1%', '']];
		return svg(wide, 92, `${say(10 ** power)} ppm of gold, on a scale from ordinary rock to bonanza`, line(X(-3), 34, X(4), 34, 'axis-one') + [-3, -2, -1, 0, 1, 2, 3, 4].map(at => line(X(at), 28, X(at), 40, 'axis-one')).join('') + marks.map(([at, one, two], i) => text(X(at), 58, one, `axis-name${i === 4 ? ' at-end' : ''}`) + text(X(at), 73, two, 'axis-name')).join('') + dot(X(power), 34, 'series-dot look-second', 9));
	}

	// rows: [{ name, value, look, was }]. was draws an outline of what it used to be
	function bars({ rows, most, unit = '' }) {
		const wide = 340, step = 34, left = 92, room = wide - left - 62, top = most ?? Math.max(...rows.flatMap(({ value, was = 0 }) => [value, was])), size = value => room * clamp(value / top, 0, 1);
		return svg(wide, rows.length * step + 6, rows.map(({ name, value }) => `${name} ${say(value)}${unit}`).join(', '), rows.map(({ name, value, look = '', was }, i) => text(left - 8, i * step + 23, name, 'axis-left bar-name') + rect(left, i * step + 8, size(value), 20, `bar ${look}`, 4) + (was === undefined ? '' : rect(left, i * step + 8, size(was), 20, 'bar-was', 4)) + text(left + Math.max(size(value), size(was ?? 0)) + 7, i * step + 23, `${say(value)}${unit}`, 'bar-value')).join(''));
	}

	// parts: [{ name, share }], adding up to 1
	function stack({ parts }) {
		const wide = 340; let at = 4;
		return svg(wide, 74, parts.map(({ name, share }) => `${name} ${Math.round(share * 100)}%`).join(', '), parts.map(({ name, share }, i) => { const size = (wide - 8) * share, x = at; at += size; return rect(x + 1, 6, size - 2, 36, `part part-${i % 4}`, 4) + (size > 26 ? text(x + size / 2, 29, name, `part-name part-name-${i % 4}`) + text(x + size / 2, 60, `${(share * 100).toFixed(share < 0.1 ? 1 : 0)}%`, 'axis-name') : ''); }).join(''));
	}

	function table({ family }) {
		const cell = 20, picked = new Set(FAMILIES[family].elements);
		return svg(18 * cell + 4, 9 * cell + 6, `The periodic table, with the ${FAMILIES[family].name.toLowerCase()} elements picked out: ${FAMILIES[family].elements.join(', ')}`, TABLE.map(({ element, row, column }) => { const x = (column - 1) * cell + 2, y = (row - 1) * cell + 2 - (row > 7 ? 12 : 0), isIn = picked.has(element); return rect(x + 1, y + 1, cell - 2, cell - 2, isIn ? 'element element-in' : 'element', 3) + text(x + cell / 2, y + 14, element, isIn ? 'element-name element-name-in' : 'element-name'); }).join(''));
	}

	function dissolved({ method }) {
		const wide = 340, step = 30, left = 150, X = i => left + 32 + i * 62;
		return svg(wide, DISSOLVES.length * step + 34, DISSOLVES.map(row => `${row.name}: ${['hardly any', 'some', 'nearly all'][row[method]]}`).join('. '), rect(X(METHODS.findIndex(([id]) => id === method)) - 31, 1, 62, DISSOLVES.length * step + 32, 'method-picked', 10) + METHODS.map(([, name], i) => text(X(i), 18, name, 'axis-name')).join('')
			+ DISSOLVES.map((row, j) => text(left - 8, j * step + 48, row.name, 'axis-left') + METHODS.map(([id], i) => { const y = j * step + 44; return dot(X(i), y, 'amount-rim', 8) + (row[id] === 2 ? dot(X(i), y, 'amount', 8) : row[id] === 1 ? `<path d="M${X(i)} ${y - 8}A8 8 0 0 0 ${X(i)} ${y + 8}Z" class="amount"/>` : ''); }).join('')).join(''));
	}

	// counts: how many grains of gold landed in each bag
	function grains({ counts }) {
		const wide = 340, bag = 62, most = 60;
		return svg(wide, 172, `Ten bags from the same rock, holding ${counts.join(', ')} grains of gold`, counts.map((count, i) => {
			const x = 8 + i % 5 * (bag + 4), y = 4 + Math.floor(i / 5) * 84, dots = Array.from({ length: Math.min(count, most) }, (_, j) => dot(x + 8 + (j * 37.7 + i * 11) % (bag - 16), y + 8 + (j * 23.3 + i * 17) % 42, 'gold', count > 25 ? 1.8 : 3)).join('');
			return rect(x, y, bag, 56, 'bag', 8) + dots + text(x + bag / 2, y + 72, String(count), 'axis-name');
		}).join(''));
	}

	// points are results, true is the real value, and limit is the detection limit
	function repeats({ points, real, limit }) {
		const wide = 340, most = Math.max(limit * 2.5, ...points, real * 1.3), X = value => 14 + clamp(value / most, 0, 1) * (wide - 28);
		return svg(wide, 104, `The same rock measured ${points.length} times. It really holds ${say(real)}`, rect(14, 18, X(limit) - 14, 50, 'under-limit') + line(14, 68, wide - 14, 68, 'axis-one') + line(X(real), 18, X(real), 68, 'true-value') + points.map((value, i) => dot(X(value), 60 - i % 3 * 15, 'series-dot look-main', 5)).join('')
			+ text(X(limit), 84, 'limit', 'axis-name') + line(X(limit), 64, X(limit), 72, 'axis-one') + text(clamp(X(real), 36, wide - 36), 100, 'the truth', 'axis-name') + text(14, 84, '0', 'axis-name'));
	}

	// off: how many standard deviations each result is from what it should be
	function control({ off, failed = [] }) {
		const wide = 340, tall = 190, top = 12, Y = z => top + (4.5 - clamp(z, -4.3, 4.3)) / 9 * (tall - top - 24), X = i => 46 + (i + 0.5) * (wide - 54) / off.length;
		return svg(wide, tall, `A standard's results, in standard deviations from what it should be: ${off.map(z => z.toFixed(1)).join(', ')}`, rect(42, Y(3), wide - 46, Y(-3) - Y(3), 'control-3') + rect(42, Y(2), wide - 46, Y(-2) - Y(2), 'control-2') + line(42, Y(0), wide - 4, Y(0), 'axis-one')
			+ [3, 2, 0, -2, -3].map(z => text(36, Y(z) + 4, z > 0 ? `+${z}` : z < 0 ? `\u2212${-z}` : '0', 'axis-left')).join('') + path(off.map((z, i) => [X(i), Y(z)]), 'control-line') + off.map((z, i) => dot(X(i), Y(z), failed[i] ? 'series-dot look-second' : 'series-dot look-main', off.length > 40 ? 3 : 5)).join('') + text((wide + 42) / 2, tall - 6, 'Order through the job →', 'axis-name'));
	}

	// lines: [{ preference, look, name }], left from 0 to 1
	function melt({ lines, left: at }) {
		const wide = 340, tall = 220, left = 42, top = 12, bottom = 34, X = left => 42 + (1 - left) / 0.95 * (wide - 56), Y = value => top + (1.3 - clamp(Math.log10(value), -1.3, 1.3)) / 2.6 * (tall - top - bottom);
		return svg(wide, tall, `How much is in the melt as it crystallises, with ${Math.round(at * 100)}% melt left`, [0.1, 1, 10].map(value => line(left, Y(value), wide - 12, Y(value), value === 1 ? 'axis-one' : 'axis-line') + text(left - 6, Y(value) + 4, `${value}×`, 'axis-left')).join('')
			+ lines.map(({ preference, look }) => { const points = []; for (let left = 1; left >= 0.0499; left -= 0.01) { const value = Chemistry.inMelt(preference, left); if (Math.abs(Math.log10(value)) <= 1.3) points.push([X(left), Y(value)]); } const now = Chemistry.inMelt(preference, at); return path(points, `series ${look}`) + (Math.abs(Math.log10(now)) <= 1.3 ? dot(X(at), Y(now), `series-dot ${look}`, 6) : ''); }).join('')
			+ line(X(at), top, X(at), tall - bottom, 'marker') + [1, 0.5, 0.05].map(left => text(X(left) - (left === 0.05 ? 6 : 0), tall - 18, `${Math.round(left * 100)}%`, 'axis-name')).join('') + text((wide + left) / 2, tall - 3, 'Melt left', 'axis-name'));
	}

	// dots: [{ ai, index, look, name }]. Boxes for unaltered rocks, and minerals at the edges
	function box({ dots, joined }) {
		const wide = 340, tall = 316, left = 38, top = 22, size = 256, X = value => left + clamp(value, 0, 100) / 100 * (size + 30), Y = value => top + (100 - clamp(value, 0, 100)) / 100 * size;
		const edge = (ai, index, name, look, dx, dy) => dot(X(ai), Y(index), 'mineral-dot', 3.5) + text(X(ai) + dx, Y(index) + dy, name, `figure-note ${look}`);
		return svg(wide, tall, `The alteration box plot. ${dots.map(({ name = 'Rock', ai, index }) => `${name}: ${Math.round(ai)} across, ${Math.round(index)} up`).join('. ')}`, rect(X(0), Y(100), X(100) - X(0), size, 'box-frame')
			+ rect(X(20), Y(85), X(65) - X(20), Y(40) - Y(85), 'unaltered', 4) + rect(X(20), Y(45), X(65) - X(20), Y(15) - Y(45), 'unaltered unaltered-2', 4) + text(X(42.5), Y(77), 'Fresh andesite, basalt', 'figure-note') + text(X(42.5), Y(20), 'Fresh rhyolite', 'figure-note')
			+ edge(100, 100, 'Chlorite, pyrite', 'at-end', 0, -8) + edge(100, 1, 'Sericite', 'at-end', -7, -6) + edge(0, 0, 'Albite', 'at-start', 6, -7) + edge(0, 100, 'Epidote, calcite', 'at-start', 0, -8)
			+ (joined ? path(dots.map(({ ai, index }) => [X(ai), Y(index)]), 'dot-path') : '') + dots.map(({ ai, index, look = 'look-main' }) => dot(X(ai), Y(index), `series-dot ${look}`, 6)).join('')
			+ [0, 50, 100].map(value => text(X(value), tall - 22, String(value), 'axis-name') + text(left - 6, Y(value) + 4, String(value), 'axis-left')).join('') + text(X(50), tall - 5, 'Alteration index →', 'axis-name') + `<text transform="translate(12 ${Y(50)}) rotate(-90)" class="axis-name">Chlorite index →</text>`);
	}

	// Each one is spread along the bottom so they don't pile up. Its height keeps its ratio
	function isocon({ rows, scale, still = [] }) {
		const wide = 340, tall = 300, left = 34, top = 12, size = 254, most = 1.12, X = value => left + value / most * (size + 40), Y = value => top + size - value / most * size, slope = 1 / scale;
		const spots = rows.map(({ name, fresh, altered }, i) => ({ name, x: (i + 1) / rows.length, y: (i + 1) / rows.length * altered / fresh })), end = slope > 1 ? [1.12 / slope, 1.12] : [1.12, 1.12 * slope];
		return svg(wide, tall, `Fresh against altered. The line through ${still.join(' and ')} is what didn't move. ${rows.map(({ name, fresh, altered }) => `${name} ${altered / fresh * scale > 1.02 ? 'gained' : altered / fresh * scale < 0.98 ? 'lost' : 'the same'}`).join(', ')}`, rect(left, Y(most), X(most) - left, size, 'box-frame') + line(X(0), Y(0), X(1.12), Y(1.12), 'axis-dash') + line(X(0), Y(0), X(end[0]), Y(end[1]), 'isocon')
			+ spots.map(({ name, x, y }, i) => dot(X(x), Y(Math.min(y, 1.12)), `series-dot ${still.includes(name) ? 'look-still' : y > x * slope * 1.02 ? 'look-main' : y < x * slope * 0.98 ? 'look-second' : 'look-still'}`, 5) + (i && X(x) - X(spots[i - 1].x) < 45 && Math.abs(Y(Math.min(y, 1.12)) - Y(Math.min(spots[i - 1].y, 1.12))) < 12 ? text(X(x), Y(Math.min(y, 1.12)) + (y > 1 ? 18 : -10), name, 'figure-note-over') : text(X(x) - 8, Y(Math.min(y, 1.1)) + 4, name, 'axis-left figure-note-over'))).join('') + text(X(0.56), tall - 14, 'In the fresh rock →', 'axis-name') + `<text transform="translate(20 ${Y(0.56)}) rotate(-90)" class="axis-name">In the altered rock →</text>`);
	}

	// groups: [{ share, middle, spread, look }], each spread evenly on a log scale. spread is in log units
	function spread({ groups, cut, logs }) {
		const wide = 340, tall = 190, bottom = 34, top = 10, low = logs ? 0.5 : 0, high = logs ? 2.8 : 260, X = value => 10 + ((logs ? Math.log10(value) : value) - low) / (high - low) * (wide - 20), steps = 160;
		const density = ({ share, middle, spread }, value) => value <= 0 ? 0 : share * Math.exp(-(((Math.log10(value) - Math.log10(middle)) / spread) ** 2) / 2) / spread / (logs ? 1 : value * Math.LN10);
		const at = Array.from({ length: steps + 1 }, (_, i) => low + (high - low) * i / steps).map(value => logs ? 10 ** value : value), most = Math.max(...groups.flatMap(group => at.map(value => density(group, value)))), Y = value => top + (1 - value / most) * (tall - top - bottom);
		return svg(wide, tall, `Background and anomaly, with the line at ${say(cut)} ppm`, groups.map(group => path([[X(at[0]), Y(0)], ...at.map(value => [X(value), Y(density(group, value))]), [X(at.at(-1)), Y(0)]], `hump ${group.look}`, true)).join('') + line(10, Y(0), wide - 10, Y(0), 'axis-one') + line(X(cut), top, X(cut), Y(0), 'true-value')
			+ (logs ? [5, 20, 100, 500] : [0, 50, 100, 150, 200, 250]).map(value => text(X(value), tall - 18, String(value), 'axis-name')).join('') + text(wide / 2, tall - 3, 'Copper, ppm', 'axis-name'));
	}

	function counts({ values, cut, logs }) {
		const wide = 340, tall = 180, bottom = 32, to = value => logs ? Math.log10(value) : value, all = values.map(to), low = Math.min(...all, to(cut)), high = Math.max(...all, to(cut)), across = high - low || 1, bins = clamp(Math.round(Math.sqrt(values.length) * 1.6), 6, 24), X = value => 12 + (to(value) - low) / across * (wide - 24), found = Array(bins).fill(0);
		for (const value of all) found[Math.min(bins - 1, Math.floor((value - low) / across * bins))]++;
		const most = Math.max(...found), size = (wide - 24) / bins, at = portion => logs ? 10 ** (low + across * portion) : low + across * portion;
		return svg(wide, tall, `How many samples hold how much. The line is at ${say(cut)}`, found.map((count, i) => rect(12 + i * size + 1, 10 + (1 - count / most) * (tall - bottom - 10), size - 2, count / most * (tall - bottom - 10), `bar ${at((i + 0.5) / bins) > cut ? 'bar-second' : ''}`, 2)).join('') + line(12, tall - bottom, wide - 12, tall - bottom, 'axis-one') + line(X(cut), 4, X(cut), tall - bottom, 'true-value')
			+ [0, 0.5, 1].map(portion => text(12 + portion * (wide - 24), tall - 14, say(at(portion)), `axis-name${portion === 0 ? ' at-start' : portion === 1 ? ' at-end' : ''}`)).join(''));
	}

	// spots: [{ area, value }] going downstream. at is the one picked
	function stream({ spots, at, background }) {
		const wide = 340, tall = 190, X = i => 40 + i * (wide - 80) / (spots.length - 1), Y = i => 74 + Math.sin(i * 1.25) * 20, most = Math.max(...spots.map(({ value }) => value));
		const water = []; for (let i = -0.35; i <= spots.length - 0.5; i += 0.1) water.push([X(i), Y(i)]);
		const arms = spots.slice(1).map((_, i) => { const x = X(i + 0.5), y = Y(i + 0.5), up = i % 2 ? 1 : -1; return path([[x, y], [x - 12, y + up * 24], [x - 30, y + up * 46]], 'water-arm'); }).join('');
		return svg(wide, tall, `Samples going downstream: ${spots.map(({ value }) => `${Math.round(value)} ppm`).join(', ')}`, arms + path(water, 'water') + `<ellipse cx="22" cy="${Y(0) - 26}" rx="17" ry="12" class="source"/>` + spots.map(({ value }, i) => dot(X(i), Y(i), `stream-dot${i === at ? ' stream-dot-at' : ''}`, 5 + 11 * Math.sqrt((value - background) / (most - background || 1))) + text(X(i), 152, String(Math.round(value)), i === at ? 'bar-value at-middle' : 'axis-name')).join('') + text(wide / 2, 176, 'ppm in the sediment, going downstream →', 'axis-name'));
	}

	// rows: [{ from, to, grade }], found: from Chemistry.intercepts
	function hole({ rows, cutoff, found = [], unit = 'g/t' }) {
		const wide = 340, left = 48, room = wide - left - 66, start = Math.min(...rows.map(({ from }) => from)), end = Math.max(...rows.map(({ to }) => to)), tall = clamp(rows.length * 17, 130, 420), Y = depth => 8 + (depth - start) / (end - start) * (tall - 16), top = Math.max(cutoff * 2, ...rows.map(({ grade }) => grade)), X = grade => left + Math.sqrt(clamp(grade / top, 0, 1)) * room;
		const every = [1, 2, 5, 10, 20, 50, 100, 200, 500, 1000].find(size => (end - start) / size <= 9) ?? 2000, depths = []; for (let depth = Math.ceil(start / every) * every; depth <= end; depth += every) depths.push(depth);
		return svg(wide, tall, `Assays from ${say(start)} to ${say(end)} m. ${found.map(({ from, to, grade }) => `${say(to - from)} m at ${say(grade)} ${unit} from ${say(from)}`).join('. ')}`, depths.map(depth => text(left - 8, Y(depth) + 4, String(depth), 'axis-left')).join('') + line(left, Y(start), left, Y(end), 'axis-one')
			+ rows.map(({ from, to, grade }) => rect(left, Y(from) + 0.7, Math.max(1, X(grade) - left), Y(to) - Y(from) - 1.4, `bar ${grade >= cutoff ? '' : 'bar-low'}`, 2)).join('') + (cutoff > 0 ? line(X(cutoff), Y(start), X(cutoff), Y(end), 'true-value') : '')
			+ found.map(({ from, to, grade }) => path([[wide - 60, Y(from) + 1], [wide - 54, Y(from) + 1], [wide - 54, Y(to) - 1], [wide - 60, Y(to) - 1]], 'bracket') + text(wide - 48, (Y(from) + Y(to)) / 2 + 4, say(grade), 'bar-value')).join(''));
	}

	function zones({ core, near, far }) {
		const row = (words, y, name) => text(170, y, words.join('  '), name);
		return svg(340, 212, `In the ore: ${core.join(', ')}. Close by: ${near.join(', ')}. Farther out: ${far.join(', ')}`, `<ellipse cx="170" cy="106" rx="166" ry="103" class="zone zone-far"/><ellipse cx="170" cy="118" rx="122" ry="74" class="zone zone-near"/><ellipse cx="170" cy="138" rx="86" ry="40" class="zone zone-core"/>` + text(170, 20, 'Farther out', 'figure-note') + row(far, 37, 'zone-name') + text(170, 62, 'Close by', 'figure-note') + row(near, 82, 'zone-name') + text(170, 122, 'In the ore', 'zone-note-core') + row(core, 145, 'zone-name zone-name-core'));
	}

	// layers: [{ name, tall, look, value, note }], top to bottom. value is a share of the most, from 0 to 1
	function layers({ layers, metal = 'Metal', label = 'Layers' }) {
		const wide = 340, high = 230, all = layers.reduce((total, { tall }) => total + tall, 0); let y = 22;
		return svg(wide, high + 26, `${label}: ${layers.map(({ name, note = '', value }) => `${name}${note ? `, ${note}` : ''}, ${value > 0.66 ? 'high' : value > 0.25 ? 'middling' : 'low'}`).join('; ')}`, text(240, 14, `${metal} →`, 'at-start') + layers.map(({ name, tall, look, value, note = '' }) => {
			const top = y, size = tall / all * high; y += size;
			return rect(4, top, 180, size, `ground ${look}`) + text(94, top + size / 2 + (note ? -2 : 4), name, 'ground-name') + (note ? text(94, top + size / 2 + 13, note, 'ground-note') : '') + rect(192, top + 3, Math.max(3, value * 140), size - 6, 'bar', 4);
		}).join(''));
	}

	// boxes: [{ name, box, look }], box from Sums.boxOf
	function boxplot({ boxes, logs, unit = 'ppm' }) {
		const wide = 340, step = 46, to = value => logs ? Math.log10(Math.max(value, 1e-6)) : value, all = boxes.flatMap(({ box }) => [box.from, box.to, ...box.out]).map(to), low = Math.min(...all), high = Math.max(...all), X = value => 14 + (to(value) - low) / (high - low || 1) * (wide - 28), tall = boxes.length * step + 26, back = value => logs ? 10 ** value : value;
		return svg(wide, tall, boxes.map(({ name, box }) => `${name}: half are between ${say(box.low)} and ${say(box.high)}, the middle is ${say(box.middle)}, and ${box.out.length} stick out`).join('. '), boxes.map(({ name, box, look = '' }, i) => {
			const y = i * step + 30;
			return text(14, y - 14, name, 'at-start strong') + line(X(box.from), y, X(box.to), y, 'whisker') + line(X(box.from), y - 5, X(box.from), y + 5, 'whisker') + line(X(box.to), y - 5, X(box.to), y + 5, 'whisker') + rect(X(box.low), y - 9, Math.max(2, X(box.high) - X(box.low)), 18, `box-body ${look}`, 3) + line(X(box.middle), y - 9, X(box.middle), y + 9, 'box-middle') + box.out.map(value => dot(X(value), y, 'series-dot look-second', 4)).join('');
		}).join('') + [0, 0.5, 1].map(part => text(14 + part * (wide - 28), tall - 6, `${say(back(low + (high - low) * part))}${part === 1 ? ` ${unit}` : ''}`, part === 0 ? 'at-start' : part === 1 ? 'at-end' : '')).join(''));
	}

	// spots: [{ x, y, size, look }], places from 0 to 1. ore marks where it really is
	function spots({ spots, ore, label = 'Samples on a map' }) {
		return svg(340, 236, `${label}: ${spots.filter(({ look }) => look === 'high').length} of ${spots.length} stand out`, rect(1, 1, 338, 234, 'map-ground', 10) + (ore ? `<ellipse cx="${fixed(20 + ore.x * 300)}" cy="${fixed(20 + ore.y * 196)}" rx="26" ry="15" class="map-ore"/>` : '') + spots.map(({ x, y, size, look }) => dot(20 + x * 300, 20 + y * 196, `map-spot map-${look}`, size)).join(''));
	}

	// Each shape is drawn, not copied: a sharp leaf, a bent one, and a rounded one
	function shapes({ counts = [1, 1, 1], names = ['Sharp', 'Bent', 'Rounded'] }) {
		const draw = [[[-24, 6], [-14, -20], [-6, -8], [2, -26], [10, -10], [25, -14], [15, 6], [22, 22], [2, 14], [-12, 24]], [[-20, 8], [-15, -14], [-2, -12], [6, -20], [17, -9], [20, 6], [10, 16], [-6, 13], [-14, 18]], Array.from({ length: 20 }, (_, i) => [18 * Math.cos(i * Math.PI / 10), 14 * Math.sin(i * Math.PI / 10)])];
		return svg(340, 118, names.map((name, i) => `${name}: ${counts[i]}`).join(', '), draw.map((points, i) => path(points.map(([x, y]) => [58 + i * 112 + x, 40 + y]), 'gold gold-shape', true) + text(58 + i * 112, 88, names[i], 'strong') + text(58 + i * 112, 106, String(counts[i]), 'bar-name')).join(''));
	}

	// far: how far down-ice of the ore you are, from 0 to 1
	function train({ far, value }) {
		const wide = 340, X = at => 52 + at * 270, half = at => 12 + at * 30, edge = side => Array.from({ length: 21 }, (_, i) => [X(i / 20), 62 + side * half(i / 20)]);
		return svg(wide, 138, `Ice moved from left to right. The sample is ${Math.round(far * 100)}% of the way down the trail, and reads ${say(value)}`, [[1, 'train-far'], [0.55, 'train-near'], [0.22, 'train-head']].map(([to, look]) => path([...edge(-1).filter(([x]) => x <= X(to) + 0.1), ...edge(1).filter(([x]) => x <= X(to) + 0.1).reverse()], `train ${look}`, true)).join('') + rect(36, 48, 16, 28, 'source', 3) + text(44, 40, 'Ore', 'strong') + dot(X(far), 62, 'spot fill-second', 8) + Draw.arrow(120, 126, 220, 126, 'look-faint') + text(112, 130, 'Ice moved', 'at-end'));
	}

	// vapour and salt from 0 to 1: how much of it is gas, and whether a cube of salt grew
	function bubble({ gas, cube, ice }) {
		return svg(340, 180, `A bubble in quartz${gas ? ', with a gas bubble inside it' : ''}${cube ? ', and a cube of salt' : ''}${ice ? ', with ice in it' : ''}`, rect(2, 2, 336, 176, 'crystal', 12) + path([[96, 84], [120, 46], [176, 34], [236, 50], [262, 92], [238, 132], [176, 146], [118, 130]], 'old-fluid', true) + (gas ? dot(196, 82, 'old-gas', 8 + 34 * Math.sqrt(gas)) : '') + (cube ? rect(120, 88, 26, 26, 'old-salt', 2) : '') + (ice ? [[136, 66], [152, 116], [226, 112], [166, 60]].slice(0, Math.ceil(ice * 4)).map(([x, y]) => path([[x - 9, y], [x, y - 8], [x + 9, y], [x, y + 8]], 'old-ice', true)).join('') : ''));
	}

	return { ...Draw.figures, rows: Draw.figures.bars, layers, boxplot, spots, shapes, train, bubble, pattern, scale, bars, stack, table, dissolved, grains, repeats, control, melt, box, isocon, spread, counts, stream, hole, zones, say };
})();
