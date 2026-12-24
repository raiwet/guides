// The drawings, as SVG. Nothing here touches the page. Colours are classes: learn-parts.css, and style.css for rocks.
//   graph, bars, ladder   from the shared Draw
//   inside      the Earth cut open, with a mark at a depth
//   edge        two plates meeting
//   block       crust floating on the mantle, with its root
//   beds        a stack of beds, drawn as wide as they're coarse, with what's in them
//   column      a stack of rock with names, and one picked out
//   cutaway     tilted beds, a dyke, a fault and flat beds on top, in any order
//   gap         the kinds of unconformity
//   grains      grains of a size, sorted well or badly
//   seen        dipping beds under flat ground, with the map of them above
//   vees        a bed crossing a valley, on the map
//   spans       bars along a line of time
//   calendar    all of time as one bar, with one moment marked
//   trap        where oil and gas get caught
//   cycle       the rock cycle, with one path picked out
const Figures = (function () {
	const { clamp, path, line, text, rect, dot, svg, arrow, say, figures } = Draw;

	// ── Rock, drawn as geologists draw it: a colour, and small marks inside its edges ──
	const isIn = ([x, y], points) => { let within = false; for (let i = 0, j = points.length - 1; i < points.length; j = i++) { const [a, b] = points[i], [c, d] = points[j]; if ((b > y) !== (d > y) && x < (c - a) * (y - b) / (d - b) + a) within = !within; } return within; };
	const MARKS = {
		mud: [18, 7, (x, y) => [[[x - 5, y], [x + 5, y]]]], silt: [18, 8, (x, y) => [[[x - 6, y], [x - 1, y]], [[x + 3, y], [x + 4, y]]]], sand: [11, 7, (x, y) => [[[x, y], [x + 0.9, y]]]], gravel: [17, 12, 'round'],
		lime: [24, 9, (x, y) => [[[x - 12, y - 4.5], [x + 12, y - 4.5]], [[x, y - 4.5], [x, y + 4.5]]]], dolomite: [24, 9, (x, y) => [[[x - 12, y - 4.5], [x + 12, y - 4.5]], [[x + 2, y - 4.5], [x - 2, y + 4.5]]]], salt: [13, 11, (x, y) => [[[x - 3, y], [x + 3, y]], [[x, y - 3], [x, y + 3]]]], gypsum: [14, 10, (x, y) => [[[x - 3, y + 3], [x + 3, y - 3]]]],
		coal: [400, 400, () => []], till: [17, 11, (x, y, i) => i % 3 ? [[[x, y], [x + 0.9, y]]] : [[[x - 3, y + 2], [x, y - 3], [x + 3, y + 2], [x - 3, y + 2]]]], granite: [15, 12, (x, y) => [[[x - 3, y], [x + 3, y]], [[x, y - 3], [x, y + 3]]]], basalt: [15, 11, (x, y) => [[[x - 3, y - 3], [x, y + 3], [x + 3, y - 3]]]], gneiss: [22, 8, (x, y) => [[[x - 8, y], [x - 4, y - 2.5], [x, y], [x + 4, y + 2.5], [x + 8, y]]]], mantle: [400, 400, () => []], water: [400, 400, () => []],
	};
	function rock(points, kind) {
		const [wide, high, draw] = MARKS[kind], xs = points.map(([x]) => x), ys = points.map(([, y]) => y), out = [];
		if (points.length < 3) return '';
		for (let row = 0, y = Math.floor(Math.min(...ys) / high) * high + high / 2; y < Math.max(...ys); y += high, row++) for (let i = 0, x = Math.floor(Math.min(...xs) / wide) * wide + (Math.round(y / high) % 2 ? wide / 2 : 0); x < Math.max(...xs) + wide; x += wide, i++) {
			if (draw === 'round') { if ([[x - 5, y - 4], [x + 5, y - 4], [x + 5, y + 4], [x - 5, y + 4]].every(point => isIn(point, points))) out.push(`<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="5" ry="3.4" class="rock-mark"/>`); continue; }
			for (const mark of draw(x, y, i + row)) if (mark.every(point => isIn(point, points))) out.push(path(mark, 'rock-mark'));
		}
		return path(points, `rock-${kind}`, true) + out.join('');
	}
	const slab = (x, y, wide, tall, kind) => rock([[x, y], [x + wide, y], [x + wide, y + tall], [x, y + tall]], kind);
	const edgeOf = (points, name = 'rock-edge', closed = true) => path(points, name, closed);
	// The part of a shape on one side of a line, where a·x + b·y ≥ c
	function keep(points, a, b, c) {
		const out = [], far = ([x, y]) => a * x + b * y - c;
		points.forEach((point, i) => { const next = points[(i + 1) % points.length], one = far(point), two = far(next); if (one >= 0) out.push(point); if ((one > 0 && two < 0) || (one < 0 && two > 0)) out.push([point[0] + (next[0] - point[0]) * one / (one - two), point[1] + (next[1] - point[1]) * one / (one - two)]); });
		return out;
	}
	const shift = (points, x, y) => points.map(([a, b]) => [a + x, b + y]);

	function inside({ km }) {
		const middle = [150, 190], big = 172, size = depth => big * (1 - depth / 6371), half = (depth, look) => { const r = size(depth); return `<path d="M${middle[0] - r} ${middle[1]}A${r} ${r} 0 0 1 ${middle[0] + r} ${middle[1]}Z" class="${look}"/>`; }, turn = 1.02, at = depth => [middle[0] + size(depth) * Math.cos(turn), middle[1] - size(depth) * Math.sin(turn)], [x, y] = at(km);
		return svg(340, 200, `The Earth cut open, with a mark ${say(km)} kilometres down`, half(0, 'rock-basalt') + half(30, 'shell-mantle') + half(660, 'shell-lower') + half(2891, 'shell-core') + half(5150, 'shell-middle') + text(56, 178, 'Mantle', 'on-pale') + text(100, 178, 'Outer core', 'on-pale small at-start') + line(...at(0), x, y, 'series ink') + dot(x, y, 'spot fill-second', 7) + text(Math.min(x + 14, 272), y - 8, `${Draw.whole(km)} km`, 'over strong at-start'));
	}

	function edge({ kind }) {
		const sea = 52, water = (from, to, deep = sea + 16) => path([[from, sea], [to, sea], [to, deep], [from, deep]], 'rock-water', true), base = path([[0, 66], [340, 66], [340, 200], [0, 200]], 'shell-mantle', true), volcano = (x, y, size = 1) => path([[x - 13 * size, y], [x - 3, y - 17 * size], [x + 3, y - 17 * size], [x + 13 * size, y]], 'rock-basalt', true) + path([[x - 3, y - 17 * size], [x + 3, y - 17 * size], [x, y - 11 * size]], 'fill-second', true), blob = (x, y, r) => dot(x, y, 'fill-second', r);
		const parts = {
			spreading: () => water(0, 340) + rock([[0, 74], [150, 66], [164, 58], [166, 78], [0, 100]], 'basalt') + rock([[340, 74], [190, 66], [176, 58], [174, 78], [340, 100]], 'basalt') + path([[160, 128], [170, 60], [180, 128]], 'fill-second', true) + arrow(120, 116, 60, 116, 'ink') + arrow(220, 116, 280, 116, 'ink') + text(170, 146, 'melt rises', 'on-pale') + text(60, 92, 'sea floor', 'on-pale small'),
			subduction: () => water(0, 150) + rock([[0, 68], [128, 68], [250, 172], [232, 188], [118, 86], [0, 86]], 'basalt') + rock([[134, 70], [152, 50], [196, 44], [226, 34], [262, 42], [340, 42], [340, 92], [166, 96]], 'granite') + volcano(226, 36) + blob(226, 116, 8) + blob(228, 98, 6) + line(227, 92, 226, 30, 'series look-second') + arrow(46, 104, 98, 104, 'ink') + arrow(318, 110, 272, 110, 'ink') + text(60, 82, 'sea floor', 'on-pale small') + text(296, 72, 'continent', 'on-pale') + text(150, 160, 'it sinks', 'on-pale'),
			islands: () => water(0, 340) + rock([[0, 68], [128, 68], [250, 172], [232, 188], [118, 86], [0, 86]], 'basalt') + rock([[134, 72], [160, 66], [340, 66], [340, 86], [152, 88]], 'basalt') + volcano(228, 66, 1.4) + blob(228, 116, 7) + line(228, 110, 228, 48, 'series look-second') + arrow(46, 104, 98, 104, 'ink') + text(128, 44, 'trench', 'small') + text(228, 30, 'islands', 'strong') + text(150, 160, 'it sinks', 'on-pale'),
			collision: () => rock([[0, 64], [90, 60], [130, 42], [152, 26], [168, 14], [184, 28], [210, 44], [250, 60], [340, 64], [340, 104], [230, 112], [190, 146], [150, 146], [110, 112], [0, 104]], 'granite') + path([[96, 100], [150, 40], [160, 62]], 'series ink') + path([[244, 100], [196, 44], [186, 66]], 'series ink') + arrow(18, 126, 76, 126, 'ink') + arrow(322, 126, 264, 126, 'ink') + text(172, 164, 'a deep root', 'on-pale') + text(40, 88, 'continent', 'on-pale small') + text(300, 88, 'continent', 'on-pale small'),
			sideways: () => path([[0, 40], [340, 40], [340, 200], [0, 200]], 'rock-sand', true) + path([[0, 126], [340, 96], [340, 200], [0, 200]], 'rock-till', true) + line(0, 126, 340, 96, 'series ink') + path([[90, 200], [104, 117], [104, 117]], 'series stream') + path([[176, 111], [190, 40]], 'series stream') + line(104, 117, 176, 111, 'series stream') + arrow(230, 82, 300, 76, 'ink') + arrow(110, 150, 40, 156, 'ink') + text(170, 190, 'from above: a stream, bent by the fault', 'on-pale small'),
			hotspot: () => water(0, 340) + rock([[0, 70], [340, 70], [340, 90], [0, 90]], 'basalt') + volcano(210, 70, 2) + path([[104, 70], [118, 52], [132, 52], [146, 70]], 'rock-basalt', true) + path([[30, 70], [40, 61], [54, 61], [64, 70]], 'rock-basalt', true) + path([[196, 200], [204, 90], [216, 90], [224, 200]], 'fill-second', true) + arrow(130, 112, 60, 112, 'ink') + text(94, 130, 'plate drifts', 'on-pale') + text(210, 26, 'now', 'strong') + text(125, 44, 'older', 'small') + text(47, 44, 'oldest', 'small'),
		}[kind];
		return svg(340, 200, `${Earth.EDGES.find(({ id }) => id === kind).name}, cut open`, (kind === 'sideways' ? '' : base) + parts());
	}

	// Crust 35 km thick at sea level, floating, with high km of land on top
	function block({ high }) {
		const scale = 1.55, ground = 60, bottom = 35 + Earth.root(high);
		return svg(340, 190, `Land ${say(high)} kilometres high, with crust ${say(high + bottom)} kilometres thick`, path([[0, ground + 20], [340, ground + 20], [340, 190], [0, 190]], 'shell-mantle', true) + rock([[0, ground], [110, ground], [130, ground - high * scale * 2.2], [210, ground - high * scale * 2.2], [230, ground], [340, ground], [340, ground + 35 * scale], [234, ground + 35 * scale], [212, ground + bottom * scale], [128, ground + bottom * scale], [106, ground + 35 * scale], [0, ground + 35 * scale]], 'granite') + (high ? text(170, ground + 26, `${say(high + bottom)} km thick`, 'on-pale') : '') + text(52, ground + 26, '35 km', 'on-pale') + text(38, 180, 'Mantle', 'on-pale') + (high ? text(236, Math.max(14, ground - high * scale * 2.2 + 8), `${say(high)} km high`, 'at-start') : ''));
	}

	// beds from the bottom up: [rock, thickness, coarseness 0 to 5, sign]
	function beds({ beds: list, names = true, label = 'A stack of beds' }) {
		const total = list.reduce((sum, [, thick]) => sum + thick, 0), tall = 196, scale = tall / total, left = 8, wide = coarse => 46 + coarse * 20;
		let y = tall + 4;
		const drawn = list.map(([kind, thick, coarse, sign]) => { const high = thick * scale, top = y - high, w = wide(coarse); y = top; return slab(left, top, w, high, kind) + edgeOf([[left, top], [left + w, top], [left + w, top + high], [left, top + high]]) + (names && sign ? text(left + w + 8, top + high / 2 + 4, sign, 'at-start') : ''); }).join('');
		return svg(340, 222, `${label}, from the bottom up: ${list.map(([kind, , , sign]) => `${Earth.ROCKS[kind]}${sign ? ` with ${sign}` : ''}`).join(', ')}`, drawn + text(wide(0) + left - 20, 218, 'mud', 'small') + text(wide(3) + left - 12, 218, 'sand', 'small') + text(wide(5) + left - 4, 218, 'gravel', 'small'));
	}

	// layers: [{ rock, name, thick }] from the top down
	function column({ layers, picked = -1, label = 'Layers of rock' }) {
		const total = layers.reduce((sum, { thick }) => sum + thick, 0), tall = Math.max(200, layers.length * 15), scale = tall / total, last = [];
		let y = 2;
		return svg(340, tall + 4, `${label}, from the top down: ${layers.map(({ name }) => name).join(', ')}`, layers.map(({ rock: kind, name, thick }, i) => { const top = y, high = thick * scale; y += high; const at = Math.max((last.at(-1) ?? -9) + 13, top + high / 2 + 4); last.push(Math.min(at, tall - (layers.length - 1 - i) * 13)); return slab(6, top, 78, high, kind) + edgeOf([[6, top], [84, top], [84, top + high], [6, top + high]]) + (i === picked ? rect(3, top - 1, 84, high + 2, 'picked', 3) : '') + line(86, top + high / 2, 96, last[i] - 4, 'grid') + text(100, last[i], name, `at-start${i === picked ? ' strong' : ' small'}`); }).join(''));
	}

	// steps, in the order they happened: beds, tilt, dyke, fault, cover, valley. names puts letters on them
	function cutaway({ steps, names = {} }) {
		const done = name => steps.includes(name), before = (one, two) => done(one) && (!done(two) || steps.indexOf(one) < steps.indexOf(two)), covered = done('cover'), lean = done('tilt') ? 0.32 : 0, floor = 200, ground = covered ? 34 : 60, worn = 84, top = covered ? worn : ground, slide = [16, 44], cutLine = [1, -0.36, 146];  // the fault: x - 0.36y = 146
		const under = [['mud', 1], ['sand', 1], ['lime', 1], ['mud', 1], ['sand', 1], ['silt', 1], ['lime', 1], ['mud', 1], ['sand', 1], ['silt', 1], ['lime', 1], ['mud', 1], ['sand', 1]], thick = 30, first = -70;
		const moved = (shape, isMoved) => isMoved ? [keep(shape, -1, 0.36, -146), keep(shift(shape, ...slide), 1, -0.36, 146)] : [shape], clip = (shape, from) => keep(keep(shape, 0, 1, from), 0, -1, -floor), inView = shape => keep(keep(shape, 1, 0, 0), -1, 0, -340), faulted = done('fault');
		const lower = under.flatMap(([kind], i) => { const y = first + i * thick, tilt = x => (x - 170) * lean, shape = [[-90, y + tilt(-90)], [430, y + tilt(430)], [430, y + thick + tilt(430)], [-90, y + thick + tilt(-90)]]; return moved(shape, faulted).map(part => inView(clip(part, top))).filter(part => part.length > 2).map(part => rock(part, kind) + edgeOf(part)); }).join('');
		// The flat beds on top, and the worn surface under them. A later fault cuts them too
		const cutCover = before('cover', 'fault') && faulted, coverBeds = covered ? [['gravel', ground - 90, worn - 34], ['sand', worn - 34, worn - 14], ['gravel', worn - 14, worn]].slice(1) : [], tops = covered ? [['silt', ground - 60, worn - 32], ...coverBeds] : [];
		const upper = tops.flatMap(([kind, from, to]) => (cutCover ? moved([[-90, from], [430, from], [430, to], [-90, to]], true) : [[[0, from], [340, from], [340, to], [0, to]]]).map(part => inView(clip(part, ground))).filter(part => part.length > 2).map(part => rock(part, kind) + edgeOf(part))).join('');
		const dykeTop = before('cover', 'dyke') && covered ? ground : top, dyke = [[296 + 4, -40], [322 + 4, -40], [122, 260], [96, 260]], dykeMoved = faulted && before('dyke', 'fault'), dykeParts = done('dyke') ? moved(dyke, dykeMoved).map((part, i) => inView(clip(part, dykeTop + (cutCover && dykeTop === worn && i ? slide[1] : 0)))).filter(part => part.length > 2) : [];
		const dykes = dykeParts.map(part => rock(part, 'granite') + edgeOf(part)).join(''), faultTop = !covered || cutCover ? ground : worn, faultLine = faulted ? line(146 + 0.36 * faultTop, faultTop, 146 + 0.36 * floor, floor, 'series ink') : '';
		const valley = done('valley') ? path([[34, ground - 1], [52, ground + 26], [76, ground + 26], [96, ground - 1]], 'sky', true) + path([[52, ground + 26], [76, ground + 26], [73, ground + 21], [55, ground + 21]], 'rock-water', true) : '';
		const tag = (name, x, y) => names[name] ? dot(x, y, 'tag', 10) + text(x, y + 4.5, names[name], 'tag-name') : '', firstDyke = dykeParts.at(-1)?.reduce((best, [x, y]) => [best[0] + x / dykeParts.at(-1).length, best[1] + y / dykeParts.at(-1).length], [0, 0]) ?? [0, 0];
				return svg(340, 204, `Rock layers cut open. In order: ${steps.map(step => ({ beds: 'the lower beds', tilt: 'tilting', dyke: 'a dyke', fault: 'a fault', cover: 'wearing down, and flat beds on top', valley: 'a valley' })[step]).join(', ')}`, lower + upper + (dykeMoved ? dykes + faultLine : faultLine + dykes) + (covered ? wornLine(cutCover) : '') + valley + line(0, ground, 340, ground, 'outline') + tag('beds', 40, 176) + tag('cover', 40, ground + 24) + tag('dyke', ...firstDyke) + tag('fault', 146 + 0.36 * 184, 184));
		function wornLine(cut) { return cut ? wavy(0, 146 + 0.36 * worn, worn) + wavy(146 + 0.36 * (worn + slide[1]), 340, worn + slide[1]) : wavy(0, 340, worn); }
	}
	const wavy = (from, to, y) => { const count = Math.max(2, Math.round((to - from) / 4)); return path(Array.from({ length: count + 1 }, (_, i) => { const x = from + (to - from) * i / count; return [x, y + Math.sin(x / 6) * 2]; }), 'worn'); };

	function gap({ kind }) {
		const flat = (y, look) => slab(0, y, 340, 24, look), over = flat(14, 'mud') + flat(38, 'lime') + flat(62, 'sand');
		const below = {
			angular: () => ['mud', 'lime', 'silt', 'sand', 'mud', 'lime', 'silt', 'sand', 'mud', 'lime'].map((look, i) => { const x = -130 + i * 52, shape = keep(keep(keep(keep([[x, 86], [x + 52, 86], [x + 152, 176], [x + 100, 176]], 1, 0, 0), -1, 0, -340), 0, 1, 86), 0, -1, -176); return shape.length > 2 ? rock(shape, look) + edgeOf(shape) : ''; }).join(''),
			disconformity: () => { const worn = [[0, 98], [50, 94], [90, 116], [140, 120], [180, 98], [240, 90], [290, 108], [340, 102]]; return slab(0, 86, 340, 90, 'mud') + rock([...worn, [340, 134], [0, 134]], 'lime') + slab(0, 134, 340, 42, 'silt') + rock([[0, 80], [340, 80], ...[...worn].reverse()], 'sand') + path(worn, 'worn'); },
			nonconformity: () => slab(0, 86, 340, 90, 'granite') + path([[60, 176], [92, 86], [106, 86], [76, 176]], 'rock-basalt', true),
			paraconformity: () => slab(0, 86, 340, 28, 'lime') + slab(0, 114, 340, 30, 'mud') + slab(0, 144, 340, 32, 'lime'),
		}[kind];
		return svg(340, 180, { angular: 'Flat beds on tilted ones', disconformity: 'Flat beds on flat beds, with a worn surface between', nonconformity: 'Flat beds on granite', paraconformity: 'Flat beds on flat beds, with nothing to show the gap' }[kind], (kind === 'disconformity' ? flat(14, 'mud') + flat(38, 'lime') + flat(62, 'sand') : over) + below() + (kind === 'disconformity' ? '' : kind === 'paraconformity' ? line(0, 86, 340, 86, 'outline') : wavy(0, 340, 86)));
	}

	// size: 0 to 1 for how big. mix: 0 all the same, 1 all sizes. sharp: 0 round, 1 jagged
	function grains({ size, mix, sharp }) {
		const wide = 340, tall = 150, random = (seed => () => (seed = seed * 48271 % 2147483647) / 2147483647)(77), base = 5 + size * 17, placed = [];
		for (let tries = 0; tries < 2600 && placed.length < 420; tries++) { const r = clamp(base * Math.exp((random() - 0.5) * 3 * mix) * (tries > 900 ? 1 - 0.6 * mix * random() : 1), 2, 40), x = r + random() * (wide - 2 * r), y = r + random() * (tall - 2 * r); if (placed.every(([a, b, c]) => Math.hypot(a - x, b - y) > (c + r) * 0.98)) placed.push([x, y, r]); }
		return svg(wide, tall, `Grains, ${mix < 0.3 ? 'nearly all one size' : mix < 0.7 ? 'of a few sizes' : 'of every size'}, and ${sharp < 0.35 ? 'round' : sharp < 0.7 ? 'partly rounded' : 'jagged'}`, rect(0, 0, wide, tall, 'fill-faint', 8) + placed.map(([x, y, r], i) => { const count = sharp > 0.6 ? 7 : 14, turn = i; return path(Array.from({ length: count }, (_, j) => { const angle = turn + j / count * Math.PI * 2, far = r * (1 - sharp * 0.45 * ((i * 7 + j * 13) % 5) / 4); return [x + far * Math.cos(angle), y + far * Math.sin(angle)]; }), 'rock-sand rock-edge', true); }).join(''));
	}

	// Beds going down at an angle under flat ground, and how wide they look from above
	function seen({ dip, thick }) {
		const lean = dip * Math.PI / 180, wide = thick / Math.sin(lean), ground = 74, start = 60, deep = 200, along = Math.cos(lean) / Math.sin(lean), right = y => (y - ground) * along, shape = keep([[start, ground], [start + wide, ground], [start + wide + right(deep), deep], [start + right(deep), deep]], -1, 0, -340), clipped = keep(shape, 1, 0, 0), up = Math.min(340, start + wide);
		return svg(340, 204, `A bed dipping ${say(dip)} degrees. It looks ${say(wide / thick)} times as wide on the map as it is thick`, rect(0, 16, 340, 40, 'rock-mud') + rect(start, 16, up - start, 40, 'rock-lime') + text(6, 11, 'From above', 'small at-start') + text((start + up) / 2, 41, `${say(wide / thick)} × as wide`, 'on-pale small') + path([[0, ground], [340, ground], [340, deep], [0, deep]], 'rock-mud', true) + rock(clipped, 'lime') + edgeOf(clipped) + line(0, ground, 340, ground, 'outline') + text(6, ground - 5, 'Cut open', 'small at-start') + line(start, 56, start, ground, 'marker') + (up < 340 ? line(up, 56, up, ground, 'marker') : ''));
	}

	// The map of a bed crossing a valley that runs down the page. dip: down the valley above zero, up it below; 0 is flat, 90 upright
	function vees({ dip }) {
		const slope = 0.12, side = 0.5, cross = x => Math.abs(x - 170) / 150, high = x => 60 * side * cross(x);  // how far up the valley's side
		// Along the valley (down the page), the ground falls. The bed meets it where their heights match
		const fall = Math.tan(dip * Math.PI / 180), points = Array.from({ length: 61 }, (_, i) => { const x = 20 + i * 5, up = high(x); return [x, 104 + (Math.abs(dip) >= 89 ? 0 : clamp(up / (slope - fall), -900, 900))]; });
		const half = list => keep(keep([...list.map(([x, y]) => [x, y - 11]), ...[...list].reverse().map(([x, y]) => [x, y + 11])], 0, 1, 4), 0, -1, -204);
		return svg(340, 208, 'A bed crossing a valley, on a map', rect(0, 0, 340, 208, 'fill-faint', 8) + [half(points.slice(0, 31)), half(points.slice(30))].map(shape => path(shape, 'rock-lime rock-edge', true)).join('') + path([[170, 0], [170, 208]], 'series stream') + arrow(170, 150, 170, 190, 'look-water') + text(182, 200, 'downstream', 'over small at-start'));
	}

	// rows: [{ name, from, to, look }] in millions of years, older at the left
	function spans({ rows, from, to, shade }) {
		const left = 104, wide = 226, X = at => left + (from - at) / (from - to) * wide, high = 28, tall = rows.length * high + 26, ticks = Draw.steps(to, from, 4);
		return svg(340, tall, rows.map(({ name, from: a, to: b }) => `${name}, ${say(a)} to ${say(b)} million years ago`).join('. '), (shade ? rect(X(shade[0]), 0, X(shade[1]) - X(shade[0]), tall - 22, 'fill-soft') : '') + ticks.map(tick => line(X(tick), 0, X(tick), tall - 22, 'grid') + text(X(tick), tall - 7, say(tick), 'small')).join('') + rows.map(({ name, from: a, to: b, look = 'fill-main' }, i) => text(left - 8, i * high + 19, name, 'bar-name at-end') + rect(X(a), i * high + 8, Math.max(3, X(b) - X(a)), 13, look, 6)).join(''));
	}

	function calendar({ at }) {
		const X = age => 6 + (4567 - age) / 4567 * 328, LOOKS = ['rock-basalt', 'rock-gneiss', 'rock-lime', 'rock-sand'], place = X(at);
		return svg(340, 96, `All of the Earth’s history as a bar, with a mark ${Time.write(at)} ago`, Time.EONS.map(({ name, from, to }, i) => rect(X(from), 34, X(to) - X(from), 30, LOOKS[i]) + text((X(from) + X(to)) / 2, 54, name === 'Phanerozoic' ? 'Ph.' : name, 'on-pale small')).join('') + line(place, 24, place, 70, 'series look-second') + dot(place, 22, 'spot fill-second', 7) + text(clamp(place, 66, 268), 11, at < 0.5 ? 'just now' : `${Time.write(at)} ago`, 'strong') + [4000, 3000, 2000, 1000].map(tick => line(X(tick), 64, X(tick), 70, 'axis') + text(X(tick), 84, `${tick / 1000} bn`, 'small')).join('') + text(334, 84, 'now', 'small at-end'));
	}

	function trap({ kind }) {
		const oil = points => path(points, 'oil', true), frame = body => svg(340, 180, { fold: 'Oil caught under an arch of rock', fault: 'Oil caught against a fault', pinch: 'Oil caught where a sand thins out', gap: 'Oil caught under a gap in the layers', reef: 'Oil caught in a buried reef' }[kind], slab(0, 4, 340, 172, 'mud') + body), arch = (y, x) => y + 0.0021 * (x - 170) ** 2, xs = Array.from({ length: 35 }, (_, i) => i * 10);
		if (kind === 'fold') { const sand = [...xs.map(x => [x, arch(64, x)]), ...[...xs].reverse().map(x => [x, arch(104, x)])].map(([x, y]) => [x, Math.min(y, 176)]), top = 64, level = 84, half = Math.sqrt((level - top) / 0.0021); return frame(rock(sand, 'sand') + oil([...xs.filter(x => Math.abs(x - 170) < half).map(x => [x, arch(top, x)]), [170 + half, level], [170 - half, level]]) + text(170, 40, 'shale seals it', 'on-pale') + text(170, 128, 'sand under it is full of water', 'on-pale small')); }
		if (kind === 'fault') return frame(rock([[0, 130], [196, 74], [182, 114], [0, 168]], 'sand') + rock([[232, 118], [340, 88], [340, 126], [218, 160]], 'sand') + oil([[196, 74], [118, 96], [189, 96]]) + line(222, 4, 160, 176, 'series ink') + text(94, 34, 'shale slid against the sand', 'on-pale small'));
		if (kind === 'pinch') return frame(rock([[0, 118], [250, 62], [0, 166]], 'sand') + oil([[250, 62], [146, 85], [205, 85]]) + text(170, 30, 'the sand ends, going up', 'on-pale small'));
		if (kind === 'gap') return frame(['lime', 'mud', 'lime', 'mud', 'dolomite'].map((look, i) => { const y = 70 + i * 34, shape = keep(keep([[0, y - 60], [340, y + 60], [340, y + 94], [0, y - 26]].map(([x, b]) => [x, b]), 0, 1, 74), 0, -1, -176); return shape.length > 2 && look !== 'mud' ? rock(shape, look) : ''; }).join('') + slab(0, 44, 340, 30, 'silt') + wavy(0, 340, 74) + oil([[182, 75], [276, 75], [276, 88], [217, 88]]) + text(170, 30, 'red beds seal the worn top', 'on-pale small'));
		return frame(slab(0, 130, 340, 46, 'lime') + rock([[96, 132], [122, 78], [150, 62], [196, 62], [222, 80], [246, 132]], 'dolomite') + oil([[122, 78], [150, 62], [196, 62], [222, 80], [226, 88], [117, 88]]) + text(170, 40, 'salt or shale all around it', 'on-pale small') + text(170, 116, 'reef', 'on-pale'));
	}

	const CYCLE = { melt: [170, 176, 'Magma'], igneous: [54, 104, 'Igneous'], sediment: [170, 26, 'Sediment'], sedimentary: [286, 76, 'Sedimentary'], metamorphic: [276, 142, 'Metamorphic'] }, WAYS = [['melt', 'igneous'], ['igneous', 'sediment'], ['sediment', 'sedimentary'], ['sedimentary', 'metamorphic'], ['metamorphic', 'melt'], ['igneous', 'metamorphic'], ['sedimentary', 'sediment'], ['metamorphic', 'sediment']];
	function cycle({ from, to }) {
		return svg(340, 204, `The rock cycle, from ${CYCLE[from][2]} to ${CYCLE[to][2]}`, WAYS.map(([a, b]) => { const [x1, y1] = CYCLE[a], [x2, y2] = CYCLE[b], long = Math.hypot((x2 - x1), (y2 - y1) * 2.2), gap = 52 / long, isPicked = a === from && b === to, side = a === 'sedimentary' && b === 'sediment' ? -9 : a === 'sediment' && b === 'sedimentary' ? 5 : 0; return arrow(x1 + (x2 - x1) * gap, y1 + (y2 - y1) * gap + side, x2 - (x2 - x1) * gap, y2 - (y2 - y1) * gap + side, isPicked ? 'look-second' : 'look-faint'); }).join('') + Object.entries(CYCLE).map(([id, [x, y, name]]) => rect(x - 50, y - 15, 100, 30, id === from || id === to ? 'fill-main' : 'fill-soft', 15) + text(x, y + 5, name, id === from || id === to ? 'on-colour' : 'strong')).join(''));
	}

	return { ...figures, inside, edge, block, beds, column, cutaway, gap, grains, seen, vees, spans, calendar, trap, cycle, WAYS };
})();
