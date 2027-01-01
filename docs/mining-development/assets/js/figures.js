// The drawings, as SVG. Nothing here touches the page. Colours are classes: learn-parts.css and style.css.
//   graph, bars, timeline, flow…   from the shared Draw
//   site       { step }              one valley, from before exploration to long after: 0 to 7
//   gantt      { rows, picked }      stages side by side in time: [{ name, from, to }]
//   range      { rows, picked }      how far off each kind of estimate can be: [{ name, low, high }], as fractions
//   dots       { start, left }       many prospects, and how few are left
//   access     { kind, depth }       a ramp or a shaft, down to the ore
//   dam        { kind }              how each kind of tailings facility is built up
//   layers     { kind }              what's in a cover, from the top down
//   lake       { part }              a pit filling with water, part of the way
//   freeze     {}                    a ring of frozen ground around a shaft
//   cone       { at }                how much can still be changed, and how much has been spent
const Figures = (function () {
	const { clamp, path, line, text, rect, dot, svg, arrow, say, whole, figures } = Draw, on = (x, y, said, look = 'small') => text(x, y, said, `on-land ${look}`), range = (from, to, step = 1) => Array.from({ length: Math.floor((to - from) / step + 1e-9) + 1 }, (_, i) => from + i * step);

	const STEPS = ['Before', 'Exploration', 'Resource drilling', 'Construction', 'Operation', 'The last ore', 'Closure', 'Long after'];
	const tree = (x, y, big = 1) => path([[x, y - 20 * big], [x - 6 * big, y], [x + 6 * big, y]], 'green edge', true);
	function site({ step }) {
		const ground = 84, open = step >= 3 && step < 7, deep = [0, 0, 0, 22, 60, 76, 76, 76][step], wide = 26 + deep * 0.7, pit = [[110 - wide, ground], [110 - wide * 0.55, ground + deep * 0.5], [110 - 16, ground + deep], [110 + 16, ground + deep], [110 + wide * 0.55, ground + deep * 0.5], [110 + wide, ground]], holes = step === 1 ? [110] : step === 2 ? [86, 98, 110, 122, 134] : [], fill = step === 6 ? 0.35 : step === 7 ? 0.9 : 0, level = ground + deep * (1 - fill);
		const half = y => { const d = (y - ground) / Math.max(deep, 1); return d <= 0.5 ? wide + (wide * 0.55 - wide) * d / 0.5 : wide * 0.55 + (16 - wide * 0.55) * (d - 0.5) / 0.5; };
		const inside = () => path([...pit, [110 + wide, ground - 1]], 'sky', true) + path(pit, 'heavy') + (fill ? path((bend => [[110 - half(level), level], [110 - half(bend), bend], [94, ground + deep], [126, ground + deep], [110 + half(bend), bend], [110 + half(level), level]])(Math.max(level, ground + deep * 0.5)), 'water edge', true) : '');
		return svg(340, 206, `The same valley at this stage: ${STEPS[step]}`, rect(0, 6, 340, ground - 6, 'sky') + rect(0, ground, 340, 104, 'rock') + rect(0, ground, 340, 7, 'soil') + path([[96, ground + 16], [122, ground + 12], [136, ground + 62], [112, ground + 74], [94, ground + 52]], 'ore edge', true) + (step >= 3 ? inside() : '') + holes.map(x => line(x, ground, x + 8, ground + 72, 'way')).join('') + (step === 1 || step === 2 ? path([[104, ground], [110, ground - 24], [116, ground]], 'heavy') : '')
			+ (open && step < 6 ? rect(206, ground - 24, 34, 24, 'built edge') + rect(242, ground - 14, 20, 14, 'built edge') + line(214, ground - 24, 214, ground - 38, 'heavy') : '') + (step >= 4 ? path([[272, ground], [282, ground - 16], [322, ground - 16], [334, ground]], step >= 6 ? 'green edge' : 'mud edge', true) : step === 3 ? path([[272, ground], [278, ground - 7], [284, ground]], 'wall edge', true) : '') + (step >= 4 ? path([[2, ground], [9, ground - (step >= 6 ? 12 : 24)], [20, ground - (step >= 6 ? 12 : 24)], [28, ground]], step >= 6 ? 'green edge' : 'wall edge', true) : '')
			+ [...(step < 3 ? [20, 40, 64, 88, 112, 136, 160, 186, 214, 240, 270, 300, 322] : step === 7 ? [14, 200, 214, 232, 252, 290, 312] : step === 6 ? [214, 246] : [])].filter(x => !(step && step < 3 && x > 80 && x < 140)).map((x, i) => tree(x, ground - (step >= 6 && (x < 36 || x > 276) ? (x > 276 ? 15 : 13) : 0), step === 6 ? 0.5 : 0.8 + i % 3 * 0.12)).join('')
			+ text(170, 203, STEPS[step], 'strong') + (step < 3 ? on(146, ground + 46, 'ore', 'small at-start') : '') + (open && step >= 4 && step < 6 ? on(230, ground + 20, 'mill') + on(304, ground + 20, 'tailings') + on(24, ground + 20, 'waste') : '') + (step === 7 ? on(110, ground + 30, 'lake') : ''));
	}

	function gantt({ rows, picked }) {
		const from = Math.min(...rows.map(one => one.from)), to = Math.max(...rows.map(one => one.to)), high = 27, tall = rows.length * high + 24, X = at => 132 + (at - from) / Math.max(1e-9, to - from) * 196, ticks = Draw.steps(from, to, 4);
		return svg(340, tall, `Stages over time: ${rows.map(one => `${one.name}, ${say(one.from, 5)} to ${say(one.to, 5)}`).join('; ')}`, ticks.map(tick => line(X(tick), 2, X(tick), tall - 20, 'grid') + text(clamp(X(tick), 140, 322), tall - 5, String(tick), 'small')).join('') + rows.map(({ name, from: a, to: b }, i) => text(124, i * high + 19, name, `bar-name at-end${i === picked ? ' strong' : ''}`) + rect(X(a), i * high + 7, Math.max(4, X(b) - X(a)), 15, i === picked ? 'fill-second' : 'fill-main', 4)).join(''));
	}

	function spread({ rows, picked }) {
		const low = Math.min(-0.4, ...rows.map(one => one.low)), high = Math.max(0.6, ...rows.map(one => one.high)), X = at => 14 + (at - low) / (high - low) * 312, step = 46, tall = rows.length * step + 22, sign = value => `${value > 0 ? '+' : value < 0 ? '−' : ''}${Math.round(Math.abs(value) * 100)}%`;
		return svg(340, tall, `How far off each can be: ${rows.map(one => `${one.name}, ${sign(one.low)} to ${sign(one.high)}`).join('; ')}`, text(X(0), tall - 4, 'the estimate', 'small') + rows.map(({ name, low: a, high: b }, i) => text(4, i * step + 15, name, `bar-name at-start${i === picked ? ' strong' : ''}`) + rect(X(a), i * step + 22, X(b) - X(a), 14, i === picked ? 'fill-second' : 'fill-main', 5) + line(X(0), i * step + 19, X(0), i * step + 39, 'axis') + text(336, i * step + 15, `${sign(a)} to ${sign(b)}`, 'bar-name at-end')).join(''));
	}

	function dots({ left, start = 200 }) { const many = clamp(Math.round(left), 0, start); return figures.crowd({ across: 25, label: 'Prospects', groups: [{ many, look: 'fill-second', name: many === 1 ? 'still going' : 'still going' }, { many: start - many, look: 'fill-faint', name: 'dropped' }] }); }

	function access({ kind, depth = 400 }) {
		const top = 46, D = 130, bottom = top + D, turns = 5, zig = Array.from({ length: turns * 2 + 1 }, (_, i) => [i % 2 ? 196 : 92, top + D * i / (turns * 2)]);
		return svg(340, 206, kind === 'ramp' ? `A ramp winding down ${whole(depth)} m to the ore` : `A shaft straight down ${whole(depth)} m to the ore, with a headframe above`, rect(0, 6, 340, 40, 'sky') + rect(0, top, 340, 142, 'rock') + path([[236, top + 62], [286, top + 52], [300, bottom + 8], [246, bottom + 10]], 'ore edge', true) + (kind === 'ramp' ? path(zig, 'way') : path([[132, top], [132, bottom]], 'way') + path([[142, top], [142, bottom]], 'way') + path([[126, top], [137, 12], [148, top]], 'heavy')) + line(kind === 'ramp' ? zig.at(-1)[0] : 142, bottom, 246, bottom, 'way')
			+ on(270, bottom - 30, 'ore', 'strong') + on(44, top + 76, `${whole(depth)} m`, 'strong') + arrow(20, top + 2, 20, bottom, 'mark') + text(170, 202, 'not to scale', 'small'));
	}

	function dam({ kind }) {
		const base = 150, wall = points => path(points, 'wall edge', true), head = { 'Downstream dam': 'each raise leans on solid ground', 'Centreline dam': 'each raise goes straight up', 'Upstream dam': 'each raise sits on soft tailings', 'Filtered stack': 'damp sand, with no pond', 'In a pit': 'below the surface', 'Paste backfill': 'back where it came from' }[kind], ground = rect(0, base, 340, 34, 'rock');
		const parts = {
			'Downstream dam': () => path([[0, 62], [172, 62], [126, base], [0, base]], 'mud edge', true) + rect(0, 54, 168, 8, 'water') + wall([[126, base], [143, 118], [151, 118], [176, base]]) + wall([[143, 118], [160, 84], [168, 84], [218, base], [176, base], [151, 118]]) + wall([[160, 84], [176, 50], [186, 50], [262, base], [218, base], [168, 84]]),
			'Centreline dam': () => path([[0, 62], [164, 62], [164, 118], [140, base], [0, base]], 'mud edge', true) + rect(0, 54, 164, 8, 'water') + wall([[140, base], [160, 118], [170, 118], [194, base]]) + wall([[160, 118], [160, 84], [170, 84], [214, base], [194, base], [170, 118]]) + wall([[160, 84], [160, 50], [172, 50], [236, base], [214, base], [170, 84]]),
			'Upstream dam': () => path([[0, 62], [140, 62], [140, 84], [172, 84], [172, 118], [196, 118], [196, base], [0, base]], 'mud edge', true) + rect(0, 54, 112, 8, 'water') + wall([[176, base], [194, 118], [204, 118], [228, base]]) + wall([[160, 118], [174, 84], [184, 84], [204, 118]]) + wall([[126, 84], [144, 50], [154, 50], [184, 84]]),
			'Filtered stack': () => path([[60, base], [110, 84], [230, 84], [280, base]], 'mud edge', true) + [106, 128].map(y => line(60 + (base - y) * 50 / 66, y, 280 - (base - y) * 50 / 66, y, 'edge')).join(''),
			'In a pit': () => path([[70, base - 66], [120, base + 14], [220, base + 14], [270, base - 66]], 'sky edge', true) + path([[92, base - 31], [120, base + 14], [220, base + 14], [248, base - 31]], 'mud edge', true) + path([[85, base - 42], [92, base - 31], [248, base - 31], [255, base - 42]], 'water edge', true),
			'Paste backfill': () => [[80, 'mud'], [140, 'mud'], [200, 'ore'], [260, 'sky']].map(([x, look]) => rect(x - 26, 88, 52, 70, `${look} edge`)).join('') + on(80, 126, 'filled') + on(140, 126, 'filled') + on(200, 126, 'next') + on(260, 126, 'open'),
		};
		const under = kind === 'In a pit' ? rect(0, base - 66, 340, 100, 'rock') : kind === 'Paste backfill' ? rect(0, 50, 340, 134, 'rock') : ground;
		return svg(340, 208, `${kind}: ${head}`, rect(0, 6, 340, 178, 'sky') + under + parts[kind]() + (/dam/.test(kind) ? on(62, 112, 'tailings') + on(300, 172, 'ground') : kind === 'Filtered stack' ? on(170, 122, 'tailings') : kind === 'In a pit' ? on(170, 142, 'tailings') : '') + text(170, 202, head, 'strong'));
	}

	const COVERS = { simple: [['Topsoil', 18, 'soil'], ['Till or sand', 46, 'clay'], ['Waste rock', 74, 'wall']], sealed: [['Topsoil', 18, 'soil'], ['Till, to hold rain for plants', 44, 'clay'], ['Gravel, to drain', 16, 'wall'], ['Liner or packed clay', 12, 'built'], ['Tailings or acid rock', 62, 'mud']], water: [['Water, 1 to 2 m or more', 56, 'water'], ['Sand or mud', 16, 'soil'], ['Tailings', 74, 'mud']] };
	function layers({ kind }) { let y = 26; const made = COVERS[kind]; return svg(340, 198, `A cover, from the top: ${made.map(([name]) => name).join(', ')}`, (kind === 'water' ? '' : [40, 84, 130, 178, 226, 268, 306].map((x, i) => tree(x, 27, 0.5 + i % 3 * 0.14)).join('')) + made.map(([name, tall, look]) => { const at = y; y += tall; return rect(10, at, 320, tall, `${look} edge`) + on(170, at + tall / 2 + 4, name, tall < 20 ? 'small' : 'strong'); }).join('') + text(170, 194, 'not to scale', 'small')); }

	function lake({ part }) {
		const top = 40, D = 126, half = d => 126 - 92 * d, at = 1 - clamp(part, 0, 1) ** 0.6, y = top + D * at;  // a cone-like pit: the bottom fills faster
		return svg(340, 196, `A pit ${Math.round(part * 100)}% full of water`, rect(0, 6, 340, 34, 'sky') + rect(0, top, 340, 138, 'rock') + path([[170 - half(0), top - 1], [170 - half(1), top + D], [170 + half(1), top + D], [170 + half(0), top - 1]], 'sky', true) + (part > 0.001 ? path([[170 - half(at), y], [170 - half(1), top + D], [170 + half(1), top + D], [170 + half(at), y]], 'water edge', true) : '') + path([[170 - half(0), top], [170 - half(1), top + D], [170 + half(1), top + D], [170 + half(0), top]], 'heavy') + on(170, top + D - 12, `${Math.round(part * 100)}% full`, 'strong') + text(170, 192, 'not to scale', 'small'));
	}

	function freeze() { const ring = Array.from({ length: 16 }, (_, i) => [170 + 66 * Math.cos(i * Math.PI / 8), 96 + 66 * Math.sin(i * Math.PI / 8)]); return svg(340, 206, 'Looking down on a shaft, with a ring of pipes around it and the ground between them frozen', rect(20, 6, 300, 180, 'rock') + dot(170, 96, 'ice edge', 84) + dot(170, 96, 'rock edge', 48) + dot(170, 96, 'sky edge', 30) + ring.map(([x, y]) => dot(x, y, 'fill-second', 4)).join('') + on(170, 100, 'shaft', 'strong') + on(58, 170, 'wet rock') + on(170, 24, 'frozen', 'strong') + text(170, 202, 'dots: pipes of very cold brine', 'small')); }

	// Two curves that cross. at is how far along, 0 to 1
	const sway = at => 100 / (1 + Math.exp((at - 0.36) * 13)), gone = at => 100 / (1 + Math.exp((0.72 - at) * 15));
	function cone({ at }) { const points = f => range(0, 100).map(i => [i, f(i / 100)]); return figures.graph({ label: 'What can still be changed, and what’s been spent', x: { from: 0, to: 100, name: 'from first study to first production', ticks: [[0, 'PEA'], [22, 'PFS'], [44, 'FS'], [64, 'build'], [96, 'start']] }, y: { from: 0, to: 105, name: '% left to change, or % spent', ticks: [0, 50, 100] }, lines: [{ points: points(sway) }, { points: points(gone), look: 'look-second' }], dots: [{ x: at * 100, y: sway(at), look: 'fill-main' }, { x: at * 100, y: gone(at) }] }); }
	return { ...figures, site, gantt, range: spread, dots, access, dam, layers, lake, freeze, cone, STEPS, sway, gone };
})();
