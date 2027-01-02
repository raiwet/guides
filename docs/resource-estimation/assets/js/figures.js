// The drawings. Each takes what's drawn and gives back SVG. graph, bars, flow and so on are in learn-parts.js. Nothing here
// touches the page.
//   section  { blocks, by, holes, classes, pit, cut, edge, names }   the made-up deposit from the side, in colour by grade or class
//   core     { rows, made, names }                          samples beside the composites made from them
//   heap     { values, cut, unit, from, to }                       how many samples there are of each grade
//   around   { samples, weights, block, reach, label }             samples around a block, and how much each one counts
//   plan     { points, weights, wide, tall }                       samples on a map, bigger where they count for more
//   joins    { way }                                               three ways to join the same hits
//   drift    { deep, off }                                         a hole that isn't where you think
//   slice    { wide, deep, runs, shapes, holes, marks, label }     any section, in metres, with y going down. runs is from Solid.fill,
//            shapes { points, look, closed }, holes { x, hits, name } or { points }, marks { x, y, name, side, look }
//   relief   { cells, points, wide, tall }                 a surface from above, in five shades
//   wire     { corners, faces, bad }                               a wireframe, seen from one corner. bad is the edges to point out
const Figures = (function () {
	const { svg, rect, text, line, dot, path, say, clamp, whole } = Draw, { MODEL } = Estimate;
	const STEPS = [0.4, 0.8, 1.2, 2], SHADE = grade => 1 + STEPS.filter(step => grade >= step).length, CLASS = { measured: 5, indicated: 3, inferred: 2 };
	const key = (y, list) => list.map(([look, name], i) => rect(6 + i * 332 / list.length, y, 13, 13, look, 3) + text(23 + i * 332 / list.length, y + 11, name, 'small at-start')).join('');

	function section({ blocks, by = 'grade', holes = 0, classes, pit, cut = 0, edge = false, label = 'The deposit from the side' }) {
		const scale = 0.83, X = x => 4 + x * scale, Y = y => 12 + y * scale, bottom = Y(200), spots = holes ? [...new Set(Estimate.drill(holes).map(({ x }) => x))] : [];
		const outline = side => Array.from({ length: 41 }, (_, i) => i * 10).map(x => [X(x), Y(Estimate.middle(x) + side * Estimate.half(x))]);
		return svg(340, classes ? 206 : 206, `${label}${holes ? `, with holes every ${holes} m` : ''}`, rect(X(0), Y(0), 332, 166, 'ground')
			+ blocks.filter(block => classes ? classes(block) : block[by] >= Math.max(0.2, cut)).map(block => rect(X(block.x - block.size / 2), Y(block.y - block.size / 2), block.size * scale, block.size * scale, `shade-${classes ? CLASS[classes(block)] : SHADE(block[by])}`)).join('')
			+ (edge ? path(outline(-1), 'edge') + path(outline(1), 'edge') : '') + (pit ? path([[X(0), Y(0)], ...pit.flatMap((deep, i) => [[X(i * 10 + 5), Y(deep * 10)]]), [X(400), Y(0)]], 'series look-second') : '')
			+ spots.map(x => line(X(x), Y(0) - 7, X(x), bottom, 'hole-line')).join('') + line(X(0), Y(0), X(400), Y(0), 'axis')
			+ (classes ? key(186, [['shade-5', 'measured'], ['shade-3', 'indicated'], ['shade-2', 'inferred']]) : key(186, [['shade-1', 'less'], ['shade-2', '0.4'], ['shade-3', '0.8'], ['shade-4', '1.2'], ['shade-5', '2 g/t up']])));
	}

	function core({ rows, made = [], names = true, unit = 'g/t' }) {
		const top = rows[0].from, end = Math.max(rows.at(-1).to, ...made.map(({ to }) => to)), tall = 250, Y = at => 26 + (at - top) / (end - top) * (tall - 34), most = Math.max(...rows.map(({ grade }) => grade)), column = (x, list, look) => list.map(({ from, to, grade }) => { const high = Y(to) - Y(from); return rect(x, Y(from), 20, high, 'core') + rect(x + 22, Y(from) + 1, Math.max(1.5, grade / most * 62), high - 2, look, 2) + (names && high > 11 ? text(x + 28 + Math.max(1.5, grade / most * 62), (Y(from) + Y(to)) / 2 + 4, say(grade), 'small at-start strong over') : ''); }).join('');
		return svg(340, tall, `Samples: ${rows.map(({ from, to, grade }) => `${from} to ${to} m, ${say(grade)} ${unit}`).join('; ')}${made.length ? `. Composites: ${made.map(({ from, to, grade }) => `${say(from)} to ${say(to)} m, ${say(grade)}`).join('; ')}` : ''}`, text(40, 14, 'samples', 'strong at-start') + (made.length ? text(212, 14, 'composites', 'strong at-start') : '') + Draw.steps(top, end, 5).map(at => line(34, Y(at), 334, Y(at), 'grid') + text(30, Y(at) + 4, `${say(at)} m`, 'small at-end')).join('') + column(40, rows, 'fill-main') + column(212, made, 'fill-second'));
	}

	function heap({ values, cut, from = 0, to = Math.max(...values) * 1.02, bins = 24, unit = 'g/t', logs = false }) {
		const at = logs ? Math.log10 : value => value, [a, b] = logs ? [Math.log10(from), Math.log10(to)] : [from, to], many = Array(bins).fill(0); for (const value of values) many[clamp(Math.floor((at(value) - a) / (b - a) * bins), 0, bins - 1)]++;
		const most = Math.max(...many), X = value => 10 + (at(value) - a) / (b - a) * 320, ticks = logs ? Array.from({ length: Math.floor(b + 1e-9) - Math.ceil(a - 1e-9) + 1 }, (_, i) => 10 ** (Math.ceil(a - 1e-9) + i)) : Draw.steps(from, to, 5);
		return svg(340, 190, `${values.length} samples: most are low, and a few run up to ${say(Math.max(...values))} ${unit}`, ticks.map(tick => line(X(tick), 20, X(tick), 156, 'grid') + text(clamp(X(tick), 12, 326), 171, say(tick), 'small')).join('') + many.map((count, i) => rect(10 + i * 320 / bins + 0.7, 156 - count / most * 128, 320 / bins - 1.4, count ? Math.max(2, count / most * 128) : 0, cut !== undefined && a + i / bins * (b - a) >= at(cut) - 1e-9 ? 'fill-second' : 'fill-main', 2)).join('') + line(10, 156, 330, 156, 'axis') + (cut !== undefined ? line(X(cut), 20, X(cut), 156, 'marker') + text(clamp(X(cut), 40, 296), 14, `cap ${say(cut)}`, 'marker-name') : '') + text(330, 186, unit, 'small at-end'));
	}

	function around({ samples, weights, block = 0, target = { x: 0, y: 0 }, half = 60, names = true }) {
		const X = x => 170 + (x - target.x) / half * 118, Y = y => 128 - (y - target.y) / half * 118, big = block / half * 118;
		return svg(340, 256, weights ? `Samples around a block, and their share: ${samples.map(({ grade }, i) => `${say(grade)} counts ${whole(weights[i] * 100)}%`).join(', ')}` : `Samples around a block: ${samples.map(({ grade }) => say(grade)).join(', ')}`, rect(52, 10, 236, 236, 'ground') + (weights ? samples.map((sample, i) => line(X(sample.x), Y(sample.y), X(target.x), Y(target.y), 'grid')).join('') : '') + (block ? rect(X(target.x) - big / 2, Y(target.y) - big / 2, big, big, 'fill-none outline-picked') : path([[X(target.x) - 7, Y(target.y)], [X(target.x) + 7, Y(target.y)]], 'series look-second') + path([[X(target.x), Y(target.y) - 7], [X(target.x), Y(target.y) + 7]], 'series look-second'))
			+ samples.map((sample, i) => dot(X(sample.x), Y(sample.y), `spot fill-main`, weights ? 4 + Math.sqrt(Math.max(0, weights[i])) * 13 : 6) + (names ? text(X(sample.x), Y(sample.y) - (weights ? 8 + Math.sqrt(Math.max(0, weights[i])) * 13 : 11), weights ? `${whole(weights[i] * 100)}%` : say(sample.grade), 'strong over') : '')).join(''));
	}

	function plan({ points, weights, wide = 100, tall = 70, cell = 0 }) {
		const scale = 332 / wide, X = x => 4 + x * scale, Y = y => 4 + (tall - y) * scale, big = weights ? Math.max(...weights) : 1, lines = size => [...Array.from({ length: Math.ceil(wide / size) - 1 }, (_, i) => line(X((i + 1) * size), Y(tall), X((i + 1) * size), Y(0), 'grid')), ...Array.from({ length: Math.ceil(tall / size) - 1 }, (_, i) => line(X(0), Y((i + 1) * size), X(wide), Y((i + 1) * size), 'grid'))].join('');
		return svg(340, tall * scale + 34, `${points.length} holes on a map, crowded where grades are high`, rect(4, 4, 332, tall * scale, 'ground') + (cell ? lines(cell) : '') + points.map((point, i) => dot(X(point.x), Y(point.y), `spot shade-${SHADE(point.grade)}`, weights ? 3.5 + 9 * Math.sqrt(weights[i] / big) : 7)).join('') + key(tall * scale + 14, [['shade-1', 'less'], ['shade-2', '0.4'], ['shade-3', '0.8'], ['shade-4', '1.2'], ['shade-5', '2 g/t up']]));
	}

	// Three holes, each with a hit or two. The same hits, joined in different ways
	function joins({ way }) {
		const HOLES = [[70, [[62, 82], [128, 140]]], [170, [[84, 108]]], [270, [[60, 74], [118, 142]]]], bar = ([x, hits]) => line(x, 14, x, 186, 'hole-line') + hits.map(([a, b]) => rect(x - 5, a, 10, b - a, 'fill-second', 2)).join(''), body = points => path(points, 'ore-body', true);
		const shape = { flat: body([[14, 60], [70, 62], [170, 84], [270, 118], [326, 130], [326, 152], [270, 142], [170, 108], [70, 82], [14, 76]]) + body([[42, 126], [70, 128], [98, 132], [98, 136], [70, 140], [42, 138]]) + body([[242, 64], [270, 60], [298, 64], [298, 70], [270, 74], [242, 70]]), fold: body([[14, 74], [70, 62], [170, 84], [270, 60], [326, 48], [326, 64], [270, 74], [170, 108], [70, 82], [14, 92]]) + body([[14, 122], [70, 128], [120, 146], [170, 158], [220, 142], [270, 118], [326, 104], [326, 128], [270, 142], [220, 158], [170, 172], [120, 158], [70, 140], [14, 134]]), pods: [[70, 62, 82], [70, 128, 140], [170, 84, 108], [270, 60, 74], [270, 118, 142]].map(([x, a, b]) => body([[x - 34, (a + b) / 2], [x - 18, a + 2], [x, a], [x + 18, a + 2], [x + 34, (a + b) / 2], [x + 18, b - 2], [x, b], [x - 18, b - 2]])).join('') }[way];
		return svg(340, 194, `Three holes with ore in them, joined as ${{ flat: 'one dipping layer with two small pieces', fold: 'two layers', pods: 'five separate pods' }[way]}`, rect(4, 14, 332, 174, 'ground') + shape + HOLES.map(bar).join('') + line(4, 14, 336, 14, 'axis'));
	}

	function drift({ deep, off }) {
		const real = Math.sin(off * Math.PI / 180) * deep, most = 620, X = far => 60 + far / most * 250 * 1.6, Y = down => 24 + down / most * 200, bend = Array.from({ length: 21 }, (_, i) => i / 20 * deep);
		return svg(340, 240, `A hole planned straight down that ends ${whole(real)} m to one side at ${whole(deep)} m`, rect(4, 24, 332, 208, 'ground') + line(4, 24, 336, 24, 'axis') + path(bend.map(at => [X(0), Y(at)]), 'series look-faint dashed') + path(bend.map(at => [X(Math.sin(off * Math.PI / 180) * at), Y(Math.cos(off * Math.PI / 180) * at)]), 'series look-second') + dot(X(0), Y(deep), 'spot fill-main', 6) + dot(X(real), Y(Math.cos(off * Math.PI / 180) * deep), 'spot fill-second', 6) + text(X(0) - 10, Y(deep) - 10, 'plan', 'strong at-end over') + text(X(real) + 12, Y(Math.cos(off * Math.PI / 180) * deep) - 6, 'really', 'strong at-start over'));
	}

	function slice({ wide, deep, runs = [], runLook = 'shade-2', shapes = [], holes = [], marks = [], label }) {
		const scale = 332 / wide, X = x => 4 + clamp(x, 0, wide) * scale, Y = y => 20 + clamp(y, 0, deep) * scale;
		return svg(340, 26 + deep * scale, label, rect(4, 20, 332, deep * scale, 'ground') + runs.map(({ x, y, wide: long, tall, look = runLook }) => rect(X(x), Y(y), long * scale + 0.4, tall * scale + 0.4, look)).join('') + shapes.map(({ points, look, closed = false }) => path(points.map(([x, y]) => [X(x), Y(y)]), look, closed)).join('') + line(4, 20, 336, 20, 'axis')
			+ holes.map(({ x, hits = [], points, name = '', to = deep }) => (points ? path(points.map(([a, b]) => [X(a), Y(b)]), 'hole-line') : line(X(x), 14, X(x), Y(to), 'hole-line')) + hits.map(([a, b]) => rect(X(x) - 4.5, Y(a), 9, Math.max(2, (b - a) * scale), 'fill-second', 2)).join('') + (name ? text(clamp(X(x), 20, 320), 11, name, 'small') : '')).join('')
			+ marks.map(({ x, y, name = '', side = 'right', look = 'fill-second', size = 5 }) => (size ? dot(X(x), Y(y), `spot ${look}`, size) : '') + (name ? text(X(x) + (side === 'left' ? -9 : side === 'over' ? 0 : 9), Y(y) + (side === 'over' ? -9 : 4), name, `strong over${side === 'over' ? '' : side === 'left' ? ' at-end' : ' at-start'}`) : '')).join(''));
	}

	// A surface from above, in a stronger colour where it's higher. The key gives where each shade starts. y goes up
	function relief({ cells, points, wide, tall, label }) {
		const scale = Math.min(332 / wide, 300 / tall), values = cells.map(({ value }) => value), low = Math.min(...values), high = Math.max(...values), X = x => 4 + x * scale, Y = y => 4 + (tall - y) * scale;
		return svg(340, tall * scale + 36, label, cells.map(({ x, y, size, value }) => { const bottom = Math.min(Y(y), 4 + tall * scale), top = Math.max(4, Y(y + size)); return rect(X(x), top, size * scale + 0.5, bottom - top + 0.5, `shade-${high > low ? Math.min(5, 1 + Math.floor((value - low) / (high - low) * 5)) : 3}`); }).join('') + points.map(({ x, y, picked }) => dot(X(x), Y(y), `spot ${picked ? 'fill-second' : 'fill-third'}`, picked ? 8 : 5)).join('') + key(tall * scale + 14, Array.from({ length: 5 }, (_, i) => [`shade-${i + 1}`, say(low + (high - low) * i / 5, 3)])));
	}

	function wire({ corners, faces, bad = [], gap, label }) {
		const turn = 0.6, tilt = 0.45, seen = corners.map(([x, y, z]) => { const a = x * Math.cos(turn) - y * Math.sin(turn), b = x * Math.sin(turn) + y * Math.cos(turn); return [a, -(z * Math.cos(tilt) + b * Math.sin(tilt)), b * Math.cos(tilt) - z * Math.sin(tilt)]; }), xs = seen.map(([x]) => x), ys = seen.map(([, y]) => y), scale = Math.min(300 / (Math.max(...xs) - Math.min(...xs)), 190 / (Math.max(...ys) - Math.min(...ys))), left = 170 - (Math.max(...xs) + Math.min(...xs)) / 2 * scale, top = 105 - (Math.max(...ys) + Math.min(...ys)) / 2 * scale, at = i => [left + seen[i][0] * scale, top + seen[i][1] * scale], far = face => face.reduce((all, i) => all + seen[i][2], 0);
		return svg(340, 210, label, faces.map((face, i) => ({ face, i })).sort((a, b) => far(b.face) - far(a.face)).map(({ face, i }) => path(face.map(at), `face ${i === gap ? 'fill-second' : 'shade-2'}`, true)).join('') + bad.map(([a, b]) => path([at(a), at(b)], 'series look-second')).join(''));
	}
	return { ...Draw.figures, slice, relief, wire, section, core, heap, around, plan, joins, drift };
})();
