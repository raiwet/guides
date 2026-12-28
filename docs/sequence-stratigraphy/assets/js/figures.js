// The drawings, as SVG. Nothing here touches the page. Colours are classes: learn-parts.css, the guides' rocks.css, and style.css.
//   graph, bars…   from the shared Draw. beds is from the guides' Rocks
//   slice       a coast built by the model in margin.js, cut open: by rock, or by tract
//   chart       the same one, with time going up instead of depth (a Wheeler diagram)
//   level       the sea going up and down, with the tracts marked
//   hole        what a hole through the model would find, as a log
//   stack       small coarsening-up cycles, building out, up, back or down
//   shape       a gamma log's shape
//   ends        how beds end against a surface
//   valley      a valley cut and filled
//   sloss       North America's big sequences, in time
//   trajectory  five beaches in a row, each so far out and up from the last
//   channels    river channels in a flood plain
//   platform    a limestone platform: keep, catch, give, bare or shed
//   lobes       a delta that switches sides, from above
//   shelfedge   a shelf and slope, with where the sand goes: high, fall, low or rise
//   estuary     a drowned valley from above, in three parts
//   wells       wells hung on a marker
//   track       a gamma log, with lines across it
const Figures = (function () {
	const { clamp, path, line, text, rect, dot, svg, arrow, say, whole, figures } = Draw, { rock, slab, edgeOf, beds, column } = Rocks, small = name => name[0].toLowerCase() + name.slice(1), { COLOURS } = Sequences;
	const curve = (rule, from, to, count = 60) => Array.from({ length: count + 1 }, (_, i) => { const x = from + (to - from) * i / count; return [x, rule(x)]; });
	const KEYS = { rock: [['plain', 'Land'], ['shore', 'Beach'], ['shelf', 'Sea floor'], ['deep', 'Deep mud']], tract: Sequences.TRACTS.map(({ id, name }) => [`tract-${id}`, name]) };
	const key = (kind, y) => KEYS[kind].map(([look, name], i) => { const x = kind === 'rock' ? 6 + i * 84 : [4, 94, 168, 260][i]; return rect(x, y, 11, 11, `${look} grain-edge`, 2) + text(x + 15, y + 9.5, name, 'small at-start'); }).join('');

	// made is what Margin.run gave back. by: 'rock' or 'tract'. at: a hole, in km. picked: one tract
	function slice({ made, by = 'rock', at, picked = '' }) {
		const { xs, layers, steps } = made, all = layers, sea = steps.at(-1).sea, high = Math.max(20, ...all.map(layer => Math.max(...layer)), sea) + 8, low = Math.min(...layers[0]) - 6, X = x => 4 + x / Margin.WIDE * 332, Y = y => 12 + (high - y) / (high - low) * 168, ground = all.at(-1);
		const base = path([...xs.map((x, j) => [X(x), Y(all[0][j])]), [X(Margin.WIDE), 184], [X(0), 184]], 'floor', true), water = path([...xs.filter((_, j) => ground[j] < sea).map(x => [X(x), Y(sea)]), ...xs.map((x, j) => [X(x), Y(ground[j])]).filter((_, j) => ground[j] < sea).reverse()], 'rock-water', true);
		const parts = steps.map((step, i) => {
			const lower = all[i], upper = all[i + 1], cells = []; let run = [];
			const flush = () => { if (run.length > 1) cells.push([run, run.look]); };
			xs.forEach((x, j) => { const thick = upper[j] - lower[j], look = by === 'tract' ? COLOURS[step.tract] : Margin.rockAt(step.depth[j]); if (thick < 0.12) { flush(); run = []; return; } if (run.look && run.look !== look) { run.push(j); flush(); run = [j]; } else run.push(j); run.look = look; }); flush();
			return cells.map(([list, look]) => path([...list.map(j => [X(xs[j]), Y(upper[j])]), ...[...list].reverse().map(j => [X(xs[j]), Y(lower[j])])], `${look}${picked && step.tract !== picked ? ' faded' : ''}`, true)).join('');
		}).join('');
		const lines = all.slice(1).map((layer, i) => i % 2 ? '' : xs.reduce((runs, x, j) => { if (layer[j] - all[0][j] > 0.3 && layer[j] - all[i][j] > 0.05) runs.at(-1).push([X(x), Y(layer[j])]); else if (runs.at(-1).length) runs.push([]); return runs; }, [[]]).filter(run => run.length > 1).map(run => path(run, 'time-line')).join('')).join('');
		const shores = steps.map(({ shore }, i) => { const j = clamp(Math.round(shore / made.wide), 0, xs.length - 1); return [X(shore), Y(all[i + 1][j])]; });
		return svg(340, 218, `A coast cut open, land at the left, coloured by ${by === 'tract' ? 'tract' : 'where it was laid down'}`, `<svg x="0" y="0" width="340" height="186" viewBox="0 0 340 186">${water}${base}${parts}${lines}${path(xs.map((x, j) => [X(x), Y(ground[j])]), 'outline-dark')}${line(X(Math.min(Margin.WIDE, steps.at(-1).shore)), Y(sea), X(Margin.WIDE), Y(sea), 'series look-water')}${at === undefined ? '' : line(X(at), 6, X(at), 184, 'series look-second') + dot(X(at), 7, 'fill-second', 4)}${by === 'tract' ? '' : shores.map(([x, y]) => dot(x, y, 'shore-dot', 1.6)).join('')}</svg>` + key(by, 196));
	}

	function chart({ made, by = 'rock', at }) {
		const { xs, steps, layers } = made, X = x => 34 + x / Margin.WIDE * 300, high = 168 / steps.length, Y = i => 184 - (i + 1) * high;
		const rows = steps.map((step, i) => { let out = '', from = 0; const look = j => layers[i + 1][j] - layers[i][j] < 0.12 ? step.depth[j] < 0 ? '' : step.grew[j] < 0.12 ? '' : 'gone' : by === 'tract' ? COLOURS[step.tract] : Margin.rockAt(step.depth[j]); for (let j = 1; j <= xs.length; j++) if (j === xs.length || look(j) !== look(from)) { if (look(from) && look(from) !== 'gone') out += rect(X(xs[from]), Y(i), X(xs[Math.min(j, xs.length - 1)]) - X(xs[from]), high + 0.4, look(from)); from = j; } return out; }).join('');
		return svg(340, 222, 'The same coast, with time going up the page. Blank is where nothing was kept', rect(34, 16, 300, 168, 'gap-fill') + rows + path(steps.map(({ shore }, i) => [X(shore), Y(i) + high / 2]), 'series ink') + (at === undefined ? '' : line(X(at), 16, X(at), 184, 'series look-second')) + text(30, 26, 'now', 'small at-end') + text(30, 184, 'old', 'small at-end') + text(36, 12, 'land', 'small at-start') + text(334, 12, 'deep water', 'small at-end') + key(by, 200));
	}

	function level({ made, upto = made.steps.length }) {
		const { steps } = made, seas = steps.map(({ sea }) => sea), [low, high] = [Math.min(...seas, 0) - 4, Math.max(...seas, 0) + 4], X = i => 10 + (i + 0.5) / steps.length * 322, Y = sea => 14 + (high - sea) / Math.max(1, high - low) * 66;
		return svg(340, 96, 'The sea’s height through time, coloured by tract', steps.map(({ tract }, i) => rect(X(i) - 161 / steps.length, 10, 322 / steps.length + 0.4, 74, `${COLOURS[tract]}${i < upto ? '' : ' faded'}`)).join('') + path(steps.map(({ sea }, i) => [X(i), Y(sea)]), 'series ink') + (upto ? dot(X(upto - 1), Y(seas[upto - 1]), 'spot fill-second', 6) : '') + text(10, 94, 'time', 'small at-start') + text(332, 94, 'sea level', 'small at-end'));
	}

	function hole({ made, at }) {
		const list = Margin.well(made, at), total = list.at(-1)?.to ?? 0, tall = 210;
		if (total < 1) return svg(340, 60, 'An empty hole', text(170, 34, 'Nothing was kept here', 'strong'));
		const Y = up => 14 + (total - up) / total * tall, mud = depth => depth < -0.5 ? 74 : depth < 14 ? 16 + depth * 1.6 : clamp(38 + (depth - 14) * 1.5, 0, 100), LOOK = { plain: 'Land', shore: 'Beach', shelf: 'Sea floor', deep: 'Deep mud' }, points = list.flatMap(({ from, to, depth }) => [[mud(depth), from], [mud(depth), to]]).map(([value, up]) => [150 + value * 0.86, Y(up)]), names = [];
		list.forEach((bed, i) => { const kind = Margin.rockAt(bed.depth); if (names.at(-1)?.kind === kind) names.at(-1).to = bed.to; else names.push({ kind, from: bed.from, to: bed.to }); });
		return svg(340, 240, `A hole at ${whole(at)} kilometres: from the bottom up, ${names.map(({ kind }) => LOOK[kind]).join(', ')}`, list.map(({ from, to, depth }) => rect(40, Y(to), 46, Y(from) - Y(to) + 0.3, Margin.rockAt(depth))).join('') + list.map(({ from, to, tract }) => rect(92, Y(to), 14, Y(from) - Y(to) + 0.3, COLOURS[tract])).join('') + rect(40, 14, 46, tall, 'frame') + rect(92, 14, 14, tall, 'frame') + rect(148, 14, 90, tall, 'grid fill-none') + path(points, 'series look-main') + Draw.steps(0, total, 5).map(up => text(36, Y(up) + 4, say(up), 'small at-end')).join('') + names.filter(({ from, to }) => (to - from) / total > 0.055).map(({ kind, from, to }) => text(246, Y((from + to) / 2) + 4, LOOK[kind], 'at-start')).join('') + text(36, 236, 'metres', 'small at-end') + text(150, 236, 'clean', 'small at-start') + text(238, 236, 'muddy', 'small at-end') + text(99, 10, 'tract', 'small'));
	}

	// Five small cycles from the side. In each, sand builds out over mud
	function stack({ kind, names = true }) {
		const step = { out: 34, up: 0, back: -34, down: 40 }[kind], first = { out: 92, up: 168, back: 236, down: 74 }[kind], drop = kind === 'down' ? -17 : 30, base = kind === 'down' ? 66 : 170;
		return svg(340, 190, names ? Sequences.STACKS.find(({ id }) => id === kind).name : 'Small cycles, stacked', rect(0, 0, 340, 182, 'rock-mud') + [0, 1, 2, 3, 4].map(i => { const top = base - 26 - i * drop, end = first + i * step, thick = kind === 'down' ? 18 : 30; return (kind === 'down' ? '' : path([[0, top], [end - 60, top], [end - 60, top + thick], [0, top + thick]], 'plain', true)) + path([[Math.max(0, end - 64), top], [end, top], [end + 42, top + thick], [Math.max(0, end - 84), top + thick]], 'shore grain-edge', true) + line(kind === 'down' ? end - 64 : 0, top, 340, top + (kind === 'down' ? 8 : 0), 'time-line'); }).join('') + (kind === 'down' ? path([[0, 0], [340, 0], [340, 182 - 150], [300, 116], [10, 30], [0, 30]], 'nothing') : '') + rect(1, 1, 338, 180, 'frame') + text(24, 176, 'land side', 'on-pale small at-start') + text(330, 176, 'sea side', 'on-pale small at-end'));
	}

	const LOGS = { funnel: t => 88 - 74 * t ** 1.1 + 5 * Math.sin(t * 34), bell: t => 14 + 72 * t ** 1.1 + 5 * Math.sin(t * 34), box: t => 14 + 4 * Math.sin(t * 40), saw: t => 48 + 34 * Math.sign(Math.sin(t * 38)) * Math.abs(Math.sin(t * 38)) ** 0.5, flat: t => 84 + 4 * Math.sin(t * 40) + 24 * Math.exp(-(((t - 0.55) / 0.03) ** 2)) };
	function shape({ kind, names = true }) {
		const one = Sequences.SHAPES.find(({ id }) => id === kind), points = [...curve(t => 88 + 4 * Math.sin(t * 60), 0, 1, 20).map(([t, value]) => [value, 200 - t * 44]), ...curve(LOGS[kind], 0, 1, 110).map(([t, value]) => [value, 156 - t * 112]), ...curve(t => 88 + 4 * Math.sin(t * 60 + 1), 0, 1, 14).map(([t, value]) => [value, 44 - t * 28])].map(([value, y]) => [110 + value * 1.1, y]);
		return svg(340, 218, names ? `A ${one.name.toLowerCase()}: ${one.look}` : 'A gamma log', rect(110, 14, 130, 188, 'fill-faint') + path([...points, [240, 16], [240, 200]], 'mud-side', true) + path(points, 'series look-main') + rect(110, 14, 130, 188, 'frame') + text(112, 214, 'clean', 'small at-start') + text(238, 214, 'muddy', 'small at-end') + text(100, 24, 'up', 'small at-end') + arrow(92, 60, 92, 32, 'look-faint'));
	}

	function ends({ kind, names = true }) {
		const one = Sequences.ENDS.find(({ id }) => id === kind), under = (points, look) => path([...points, [340, 170], [0, 170]], look, true), lines = list => list.map(points => path(points, 'reflector')).join('');
		const parts = {
			onlap: () => { const floor = x => 40 + 112 / (1 + Math.exp(-(x - 130) / 34)); return under(curve(floor, 0, 340), 'rock-gneiss') + lines([68, 86, 104, 122, 138].map(y => { let from = 0; while (floor(from) < y) from += 1; return [[from, y], [340, y + 2]]; })) + path(curve(floor, 0, 340), 'surface'); },
			downlap: () => rect(0, 142, 340, 28, 'rock-gneiss') + lines([0, 1, 2, 3, 4, 5].map(i => curve(x => 34 + 108 / (1 + Math.exp(-(x - 66 - i * 38) / 15)), 0, Math.min(340, 128 + i * 38)))) + line(0, 142, 340, 142, 'surface'),
			toplap: () => rect(0, 8, 340, 30, 'rock-gneiss') + lines([0, 1, 2, 3, 4, 5].map(i => curve(x => 38 + 100 * (1 - Math.exp(-(((x - 30 - i * 44) / 46) ** 1.4))), 30 + i * 44, Math.min(340, 150 + i * 44)))) + line(0, 38, 340, 38, 'surface'),
			truncation: () => rect(0, 8, 340, 52, 'rock-gneiss') + lines([-2, -1, 0, 1, 2, 3, 4, 5].map(i => [[Math.max(0, 40 + i * 48), Math.max(62, 62 + (0 - 40 - i * 48) * 0.42)], [340, 62 + (340 - 40 - i * 48) * 0.42]]).filter(([[, a], [, b]]) => a < 170 && b > 62).map(([[x1, y1], [x2, y2]]) => y2 > 170 ? [[x1, y1], [x1 + (170 - y1) / 0.42, 170]] : [[x1, y1], [x2, y2]])) + path(curve(x => 62 + 2 * Math.sin(x / 9), 0, 340), 'surface'),
			offlap: () => rect(0, 146, 340, 24, 'rock-gneiss') + lines([0, 1, 2, 3, 4].map(i => curve(x => 30 + i * 17 + (112 - i * 17) * (1 - Math.exp(-(((x - 24 - i * 46) / 48) ** 1.5))), 24 + i * 46, 24 + i * 46 + 106))) + path([[0, 22], [24, 30], [70, 47], [116, 64], [162, 81], [208, 98]], 'surface dashed'),
		}[kind]();
		return svg(340, 176, names ? `${one.name}: ${one.look}` : 'Beds ending against a surface', rect(0, 8, 340, 162, 'fill-faint') + parts + rect(1, 8, 338, 162, 'frame'));
	}

	// step 1: before. 2: the sea falls and a river cuts down. 3: it fills. 4: the sea covers it all
	function valley({ step }) {
		const cut = [[92, 60], [120, 112], [146, 130], [196, 130], [224, 106], [252, 60]], base = slab(0, 60, 340, 34, 'sand') + slab(0, 94, 340, 86, 'mud');
		return svg(340, 184, ['A coast, before', 'The sea fell, and a river cut a valley', 'The sea rose, and the valley filled: river sand, then bay mud', 'The sea covered it all in mud'][step - 1], base + (step > 1 ? path(cut, 'gap-fill', true) : '') + (step > 2 ? path([[108, 90], [120, 112], [146, 130], [196, 130], [224, 106], [232, 90]], 'plain', true) + path([[108, 90], [92, 60], [252, 60], [232, 90]], 'rock-silt', true) + text(170, 116, 'river sand', 'on-pale small') + text(172, 80, 'bay mud', 'on-pale small') : step === 2 ? path([[156, 130], [188, 130], [186, 125], [158, 125]], 'rock-water', true) : '') + (step > 1 ? path([[0, 60], ...cut, [340, 60]], 'surface') : '') + (step > 3 ? slab(0, 16, 340, 44, 'mud') + line(0, 60, 340, 60, 'series look-second') + text(170, 42, 'sea mud', 'on-pale') : '') + text(40, 82, 'old beach', 'on-pale small') + text(40, 134, 'older sea mud', 'on-pale small') + line(0, 60, step > 1 && step < 4 ? 92 : 340, 60, 'outline-dark'));
	}

	function sloss({ picked = '' }) {
		const y = age => 220 - (540 - age) / 540 * 210, ends = [[500, '500'], [400, '400'], [300, '300'], [200, '200'], [100, '100'], [0, 'now']];
		return svg(340, 232, `North America’s big sequences, oldest at the bottom: ${Sequences.SLOSS.map(({ name, from, to }) => `${name}, ${from} to ${to} million years ago`).join('; ')}`, rect(52, 10, 120, 210, 'gap-fill') + [...ends].map(([age, name]) => line(48, y(age), 52, y(age), 'axis') + text(44, y(age) + 4, name, 'small at-end')).join('') + Sequences.SLOSS.map(({ name, from, to }, i) => rect(52, y(to), 120, y(from) - y(to), `${['shore', 'shelf', 'rock-lime', 'plain', 'rock-mud', 'rock-till'][i]} grain-edge`) + (name === picked ? rect(50, y(to) - 1, 124, y(from) - y(to) + 2, 'picked', 3) : '') + text(182, (y(from) + y(to)) / 2 + 4, name, `at-start${name === picked ? ' strong' : ''}`)).join('') + text(182, y(403) + 4, 'gap', 'small at-start') + text(44, 231, 'million years', 'small'));
	}

	function trajectory({ out, up }) {
		const step = out * 1.05, lift = up * 0.55, first = clamp(150 - step * 2, 96, 236), base = clamp(92 + lift * 2, 34, 150), spots = [0, 1, 2, 3, 4].map(i => [first + step * i, base - lift * i]), body = ([x, y]) => path([[Math.max(0, x - 62), y], [x, y], [x + 46, y + 20], [Math.max(0, x - 80), y + 20]], 'shore grain-edge', true) + (x > 62 ? path([[0, y], [x - 62, y], [x - 74, y + 12], [0, y + 12]], 'plain', true) : '');
		return svg(340, 196, `Five beaches, each ${say(Math.abs(out))} km ${out < 0 ? 'farther in' : 'farther out'} and ${say(Math.abs(up))} m ${up < 0 ? 'lower' : 'higher'} than the last`, `<svg x="0" y="0" width="340" height="188" viewBox="0 0 340 188">${rect(0, 0, 340, 188, 'rock-mud')}${spots.map(body).join('')}${path(spots, 'surface')}${spots.map(([x, y]) => dot(x, y, 'shore-dot', 4)).join('')}</svg>` + rect(1, 1, 338, 186, 'frame') + text(8, 182, 'land side', 'on-pale small at-start') + text(332, 182, 'sea side', 'on-pale small at-end'));
	}

	function channels({ pace }) {
		const { list, deep, across } = Sums.channels(pace), tall = 150, shape = ({ x, up }) => { const top = tall - up - deep; return path([[x, top], ...curve(at => top + deep * Math.sin(Math.PI * (at - x) / across) ** 0.5, x, x + across, 14), [x + across, top]], 'shore grain-edge', true); };
		return svg(340, 156, `River sand in flood plain mud, ${pace < 0.35 ? 'with channels cut into each other' : pace < 1 ? 'with some channels touching' : 'with channels apart'}`, `<svg x="0" y="2" width="340" height="150" viewBox="0 0 340 150">${rect(0, 0, 340, tall, 'plain')}${list.map(shape).join('')}</svg>` + rect(1, 2, 338, 150, 'frame'));
	}

	function platform({ kind }) {
		const sea = { keep: 34, catch: 40, give: 20, bare: 108, shed: 34 }[kind], floor = rect(0, 150, 340, 30, 'rock-gneiss'), box = (points, look = 'rock-lime') => look === 'rock-lime' ? rock(points, 'lime') + path(points, 'grain-edge fill-none', true) : path(points, look, true), parts = {
			keep: () => box([[110, 150], [124, 38], [216, 38], [230, 150]]) + [122, 94, 66].map(y => line(113 + (150 - y) * 0.12, y, 227 - (150 - y) * 0.12, y, 'time-line')).join(''),
			catch: () => box([[80, 150], [104, 104], [120, 104], [126, 72], [142, 72], [146, 44], [206, 44], [212, 72], [226, 72], [232, 104], [246, 104], [270, 150]]) + line(104, 104, 246, 104, 'time-line') + line(126, 72, 226, 72, 'time-line'),
			give: () => path([[0, 150], [118, 150], [134, 108], [206, 108], [222, 150], [340, 150], [340, 84], [230, 84], [170, 78], [110, 84], [0, 84]], 'rock-mud', true) + box([[118, 150], [134, 108], [206, 108], [222, 150]]),
			bare: () => box([[70, 150], [90, 56], [250, 56], [270, 150]]) + [[118, 74, 8], [156, 84, 11], [196, 72, 7], [222, 90, 9], [140, 104, 6]].map(([x, y, size]) => dot(x, y, 'gap-fill grain-edge', size)).join('') + path([[90, 56], [112, 58], [130, 54], [170, 59], [210, 55], [250, 56]], 'surface'),
			shed: () => box([[60, 150], [104, 42], [236, 42], [280, 150]]) + [18, 36, 54].map(out => path([[104 - out * 0.1, 42], [104 - out, 92], [60 - out, 150]], 'time-line') + path([[236 + out * 0.1, 42], [236 + out, 92], [280 + out, 150]], 'time-line')).join('') + path([[60, 150], [104, 42], [98, 42], [46, 104], [6, 150]], 'shelf', true) + path([[280, 150], [236, 42], [242, 42], [294, 104], [334, 150]], 'shelf', true),
		}[kind]();
		return svg(340, 184, { keep: 'A platform that grew straight up with the sea', catch: 'A platform that fell behind, then caught up', give: 'A drowned platform, buried in mud', bare: 'A bare platform, with holes dissolved in it, above a low sea', shed: 'A platform that spills lime mud and sand down both sides' }[kind], rect(0, sea, 340, 150 - sea, 'rock-water') + floor + parts + line(0, sea, 340, sea, 'series look-water') + rect(1, 1, 338, 178, 'frame') + text(332, sea - 5, 'sea level', 'small at-end'));
	}

	// step: how many lobes so far, 1 to 5. The river is on the last one
	function lobes({ step }) {
		const ALL = [[178, 40, -22], [214, 128, 26], [196, 84, 0], [232, 48, -14], [246, 110, 14]], ring = ([x, y, tilt], size) => { const t = tilt * Math.PI / 180; return Array.from({ length: 30 }, (_, i) => { const a = i / 30 * 2 * Math.PI, u = Math.cos(a) * 58 * size, v = Math.sin(a) * 27 * size; return [x + u * Math.cos(t) - v * Math.sin(t), y + u * Math.sin(t) + v * Math.cos(t)]; }); };
		return svg(340, 176, `A delta from above, with ${step} ${step === 1 ? 'lobe' : 'lobes'}. The river feeds the last one`, `<svg x="0" y="0" width="340" height="170" viewBox="0 0 340 170">${rect(0, 0, 340, 170, 'rock-water')}${path([[0, 0], [112, 0], [128, 40], [118, 90], [130, 130], [116, 170], [0, 170]], 'plain', true)}${ALL.slice(0, step).map((lobe, i) => path(ring(lobe, i === step - 1 ? 1 : 0.94), i === step - 1 ? 'shore grain-edge' : 'shelf grain-edge', true)).join('')}${path([[0, 84], [60, 80], [104, 84], ALL[step - 1].slice(0, 2)], 'series look-water')}</svg>` + ALL.slice(0, step).map(([x, y], i) => text(x + 22, y + 5, String(i + 1), 'on-pale strong')).join('') + rect(1, 1, 338, 168, 'frame') + text(12, 162, 'land', 'on-pale small at-start') + text(330, 162, 'sea', 'on-pale small at-end'));
	}

	function shelfedge({ stage }) {
		const ground = x => 62 + 0.05 * x + 78 / (1 + Math.exp((206 - x) / 13)), sea = { high: 40, fall: 66, low: 78, rise: 54 }[stage], SAND = {
			high: path([[0, 34], [40, 38], [78, 62], [92, 66.6], [0, 62]], 'shore grain-edge', true) + path([...curve(x => ground(x) - 4, 92, 340, 40), ...curve(ground, 92, 340, 40).reverse()], 'deep', true),
			fall: path([[120, 62], [178, 66], [204, 84], [214, 108], [186, 78], [120, 68]], 'shore grain-edge', true) + path([[214, 112], [230, 132], [288, 150], [340, 157], [262, 157], [226, 146]], 'shelf grain-edge', true),
			low: path([[140, 66], [196, 76], [222, 104], [230, 132], [206, 100], [186, 78], [140, 69]], 'shore grain-edge', true) + path([[228, 138], [262, 140], [300, 148], [340, 155], [340, 159], [236, 152]], 'shore grain-edge', true),
			rise: path([[20, 48], [52, 52], [70, 65.5], [20, 63]], 'shore grain-edge', true) + path([...curve(x => ground(x) - 8, 70, 340, 40), ...curve(ground, 70, 340, 40).reverse()], 'deep', true),
		}[stage];
		return svg(340, 184, `A shelf, its edge and the deep sea floor. ${{ high: 'The coast is far in, and only mud reaches the deep', fall: 'The coast nears the shelf edge, and muddy flows start down the slope', low: 'The coast is at the shelf edge, and sand feeds a fan on the deep floor', rise: 'The coast has backed up, and mud covers the shelf' }[stage]}`, path([[0, sea], [340, sea], ...curve(ground, 0, 340).reverse()].filter(([, y]) => y >= sea), 'rock-water', true) + path([...curve(ground, 0, 340), [340, 178], [0, 178]], 'floor', true) + SAND + path(curve(ground, 0, 340), 'outline-dark') + line(0, sea, 340, sea, 'series look-water') + rect(1, 1, 338, 176, 'frame') + text(8, 172, 'shelf', 'on-pale small at-start') + text(196, 172, 'slope', 'on-pale small') + text(332, 172, 'deep floor', 'on-pale small at-end') + text(332, sea - 5, 'sea level', 'small at-end'));
	}

	function estuary({ part }) {
		const PARTS = { river: [[[0, 74], [96, 66], [120, 58], [120, 112], [96, 104], [0, 96]], 'shore'], middle: [[[120, 58], [232, 36], [232, 134], [120, 112]], 'deep'], mouth: [[[232, 36], [268, 26], [268, 144], [232, 134]], 'rock-sand'] };
		return svg(340, 176, 'A drowned valley from above: river sand at its head, mud in the middle, and sand at its mouth', rect(0, 0, 340, 170, 'plain') + rect(268, 0, 72, 170, 'rock-water') + Object.entries(PARTS).map(([id, [points, look]]) => path(points, `${look} grain-edge${part && part !== id ? ' faded' : ''}`, true)).join('') + path([[268, 78], [250, 82], [234, 85], [250, 89], [268, 93]], 'rock-water', true) + path([[0, 85], [60, 83], [112, 85]], 'series look-water') + (part ? path(PARTS[part][0], 'picked', true) : '') + rect(1, 1, 338, 168, 'frame') + text(60, 128, 'bay-head delta', 'on-pale small') + text(176, 160, 'central basin', 'on-pale small') + text(244, 18, 'barrier', 'on-pale small') + text(304, 90, 'sea', 'on-pale small'));
	}

	// rows: { name, top, base } in metres above the marker, which is drawn flat
	function wells({ rows, marker = 'Marker' }) {
		const highest = Math.max(2, ...rows.map(({ top }) => top)), lowest = Math.min(-2, ...rows.map(({ base }) => base)), pad = (highest - lowest) * 0.12, Y = up => 26 + (highest + pad - up) / (highest - lowest + 2 * pad) * 170, gap = 300 / rows.length, X = i => 38 + gap * (i + 0.5), wide = Math.min(26, gap * 0.5);
		return svg(340, 224, `Wells hung on ${small(marker)}: ${rows.map(({ name, top, base }) => `${name}, sand ${say(base)} to ${say(top)} metres from it`).join('; ')}`, rect(38, 26, 300, 170, 'rock-mud') + rows.slice(1).map(({ top, base }, i) => path([[X(i), Y(rows[i].top)], [X(i + 1), Y(top)], [X(i + 1), Y(base)], [X(i), Y(rows[i].base)]], 'shore', true)).join('') + rows.map(({ top, base }, i) => rect(X(i) - wide / 2, 26, wide, 170, 'fill-faint') + rect(X(i) - wide / 2, Y(top), wide, Math.max(1.5, Y(base) - Y(top)), 'rock-sand grain-edge') + rect(X(i) - wide / 2, 26, wide, 170, 'frame')).join('') + line(38, Y(0), 338, Y(0), 'surface') + rows.map(({ name }, i) => text(X(i), 18, name.slice(0, Math.max(2, Math.floor(gap / 7))), 'small')).join('') + Draw.steps(lowest, highest, 4).map(up => text(34, Y(up) + 4, say(up), 'small at-end')).join('') + text(338, 215, `metres from the marker. The heavy line is ${small(marker)}`, 'small at-end'));
	}

	// points: [depth, gamma], floods: depths to mark, bands: [{ from, to, name }]
	function track({ points, floods = [], bands = [], deepest }) {
		const all = [...points].sort((a, b) => a[0] - b[0]), from = all[0][0], to = all.at(-1)[0], values = all.map(([, value]) => value), low = Math.min(...values), high = Math.max(...values), X = value => 60 + (value - low) / Math.max(1e-9, high - low) * 170, Y = depth => 20 + (depth - from) / Math.max(1e-9, to - from) * 260;
		return svg(340, 304, `A gamma log from ${say(from, 4)} to ${say(to, 4)} metres${floods.length ? `, with flooding surfaces at ${floods.map(depth => say(depth, 4)).join(', ')}` : ''}`, rect(60, 20, 170, 260, 'fill-faint') + path([...all.map(([depth, value]) => [X(value), Y(depth)]), [230, 280], [230, 20]], 'mud-side', true) + path(all.map(([depth, value]) => [X(value), Y(depth)]), 'series look-main') + floods.map(depth => line(56, Y(depth), 236, Y(depth), depth === deepest ? 'surface' : 'series look-second')).join('') + bands.map(({ from: top, to: base, name }) => text(242, (Y(top) + Y(base)) / 2 + 4, name, 'small at-start')).join('') + rect(60, 20, 170, 260, 'frame') + Draw.steps(from, to, 6).map(depth => text(54, Y(depth) + 4, say(depth, 5), 'small at-end')).join('') + text(62, 12, 'clean', 'small at-start') + text(228, 12, 'muddy', 'small at-end') + text(54, 298, 'metres', 'small at-end'));
	}

	return { ...figures, beds, column, trajectory, channels, platform, lobes, shelfedge, estuary, wells, track, slice, chart, level, hole, stack, shape, ends, valley, sloss };
})();
