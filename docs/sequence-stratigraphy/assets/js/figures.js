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
const Figures = (function () {
	const { clamp, path, line, text, rect, dot, svg, arrow, say, whole, figures } = Draw, { rock, slab, edgeOf, beds, column } = Rocks, { COLOURS } = Sequences;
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

	return { ...figures, beds, column, slice, chart, level, hole, stack, shape, ends, valley, sloss };
})();
