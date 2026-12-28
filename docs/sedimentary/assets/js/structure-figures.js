// The ways of looking at a structure, as SVG: marks.js draws each one, and these turn, cut and pair them. figures.js passes
// them on with the rest. Nothing here touches the page.
//   formation   how it forms, in three steps            upright    the right way up, and overturned
//   incore      in a cliff, and in the core cut from it  mixup      beside what it's mistaken for
//   surface     on the surface of the bed                piece      one with no words. turn: 0, 180 (overturned), 90 or -90
//   corepiece   one with no words, as core               tilted     turned by any angle
//   block       cut open three ways                      cutface    cross-beds, cut at an angle to the flow
//   climbing    ripples, by how fast the bed builds up   mudmix     ripples, by how much mud there is
//   strained    cross-beds, squashed and sheared         foldview   bedding and cleavage around a fold
//   foldhole    a drill hole through a fold              younglog   way-up readings down a hole
const StructureFigures = (function () {
	const { say, whole, clamp, path, line, text, lines, wrap, rect, dot, svg, arrow } = Draw, { W, H, art, plan, laid, moving, all, range, DUNE } = Marks;
	const named = id => Structures.find(id).name;
	// Part of a drawing: from is how far along it starts, and wide how much of it shows
	const pane = (inside, { x = 0, y = 0, wide = W, tall = H, from = 0, scale = 1, top = 0 } = {}) => `<svg x="${x}" y="${y}" width="${wide}" height="${tall}" viewBox="${from} ${top} ${wide / scale} ${tall / scale}">${inside}</svg>`;
	const overturned = inside => `<g transform="translate(0 ${H}) scale(1 -1)">${inside}</g>`, edge = (x, y, wide, tall) => rect(x, y, wide, tall, 'frame');

	function formation({ kind }) {
		const { name, steps } = Structures.find(kind); let y = 1;
		const made = steps.map((step, i) => { const at = y, words = wrap(step, 50); y += H + 8 + words.length * 15 + 9; return pane(art(kind, i + 1), { x: 1, y: at, wide: 338, scale: 338 / W }) + edge(1, at, 338, H) + dot(16, at + H + 16, 'fill-main', 9) + text(16, at + H + 20, String(i + 1), 'on-colour') + words.map((words, k) => text(32, at + H + 20 + k * 15, words, 'at-start')).join(''); }).join('');
		return svg(340, y - 4, `How ${name[0].toLowerCase()}${name.slice(1)} form${/s$/.test(name.split(' (')[0]) ? '' : 's'}: ${steps.map((step, i) => `${i + 1}, ${step}`).join('; ')}`, made);
	}
	const windowOf = (kind, wide) => clamp(Structures.find(kind).hole - wide / 2, 0, W - wide);
	function upright({ kind }) {
		const { name, trust } = Structures.find(kind), wide = 146, from = windowOf(kind, wide), inside = art(kind);
		return svg(340, H + 40, `${name}, the right way up and overturned`, text(18 + wide / 2, 13, 'Right way up', 'strong') + text(176 + wide / 2, 13, 'Overturned', 'strong') + pane(inside, { x: 18, y: 20, wide, from }) + pane(overturned(inside), { x: 176, y: 20, wide, from }) + edge(18, 20, wide, H) + edge(176, 20, wide, H) + arrow(8, 122, 8, 28, 'look-second') + arrow(332, 28, 332, 122, 'look-second') + text(18 + wide / 2, H + 35, trust ? 'younger: up' : 'no clue in it', 'small') + text(176 + wide / 2, H + 35, trust ? 'younger: down' : 'looks the same', 'small'));
	}
	// A length of core: a strip of a drawing, larger, with rounded shading and ends
	function core(inside, { x, y, wide, tall, from, scale }) {
		return pane(inside, { x, y, wide, tall, from, scale }) + rect(x, y, wide * 0.13, tall, 'core-shade') + rect(x + wide * 0.8, y, wide * 0.2, tall, 'core-shade') + `<ellipse cx="${x + wide / 2}" cy="${y}" rx="${wide / 2}" ry="6" class="core-end rock-edge"/>` + path([[x, y], [x, y + tall]], 'rock-edge') + path([[x + wide, y], [x + wide, y + tall]], 'rock-edge') + `<path d="M${x} ${y + tall}q${wide / 2} 12 ${wide} 0" class="rock-edge fill-none"/>`;
	}
	function incore({ kind }) {
		const { name, hole } = Structures.find(kind), wide = 216, from = windowOf(kind, wide), narrow = 40, at = 2 + hole - from - narrow / 2, scale = 2;
		return svg(340, 254, `${name} in a cliff, and in core drilled through it`, text(110, 13, 'In a cliff', 'strong') + pane(art(kind), { x: 2, y: 66, wide, from }) + edge(2, 66, wide, H) + path([[at, 40], [at, 66 + H]], 'hole-line') + path([[at + narrow, 40], [at + narrow, 66 + H]], 'hole-line') + text(at + narrow / 2, 34, 'drill hole', 'small') + line(at + narrow, 66, 246, 28, 'grid') + line(at + narrow, 66 + H, 246, 24 + H * scale, 'grid') + text(287, 13, 'In core', 'strong') + core(art(kind), { x: 246, y: 28, wide: narrow * scale, tall: H * scale - 4, from: hole - narrow / 2, scale }));
	}
	function mixup({ kind }) {
		const { like: [other, mine, theirs] } = Structures.find(kind), wide = 164, one = (id, x, words) => pane(art(id), { x, y: 20, wide, from: windowOf(id, wide) }) + edge(x, 20, wide, H) + lines(x + wide / 2, 13, named(id).split(' (')[0].replace(', wavy and lenticular bedding', ' bedding').replace('Hummocky cross-stratification', 'Hummocky beds').replace('Upright and U-shaped burrows', 'Burrows').replace('Mud drapes and tidal bundles', 'Mud drapes'), 40, 'strong') + lines(x + wide / 2, H + 38, words, 25);
		return svg(340, H + 42 + 15 * Math.max(wrap(mine, 25).length, wrap(theirs, 25).length), `${named(kind)}: ${mine}. ${named(other)}: ${theirs}`, one(kind, 2, mine) + one(other, 174, theirs));
	}
	const ON = { flutes: 'The underside of the sandstone. It flowed left to right', grooves: 'The underside of the sandstone', loads: 'The underside of the sandstone', saltcast: 'The underside of the bed above', cracks: 'The top of the mud', syneresis: 'The top of the mud', rain: 'The top of the mud', mats: 'From above', current: 'From above. It flowed left to right', wave: 'From above', trough: 'From above, worn flat. It flowed left to right', flat: 'On a split face. It flowed along the streaks' };
	const surface = ({ kind }) => svg(340, H + 24, `${named(kind)}. ${ON[kind]}`, pane(plan(kind), { x: 1, y: 1, wide: 338, scale: 338 / W }) + edge(1, 1, 338, H) + text(170, H + 18, ON[kind], 'strong'));
	function piece({ kind, turn = 0 }) {
		if (turn === 0 || turn === 180) return svg(340, H + 2, 'Marks in a rock face', pane(turn ? overturned(art(kind)) : art(kind), { x: 1, y: 1, wide: 338, scale: 338 / W }) + edge(1, 1, 338, H));
		const wide = 170, from = windowOf(kind, wide);
		return svg(340, wide + 2, 'Marks in a rock face, with the beds standing on end', `<g transform="translate(170 ${wide / 2 + 1}) rotate(${turn})">${pane(art(kind), { x: -wide / 2, y: -H / 2, wide, from })}${edge(-wide / 2, -H / 2, wide, H)}</g>`);
	}
	function corepiece({ kind, flip = false }) {
		const { hole } = Structures.find(kind);
		return svg(340, 216, 'A length of drill core', core(flip ? overturned(art(kind)) : art(kind), { x: 122, y: 8, wide: 96, tall: 196, from: hole - 27, scale: 196 / H }) + arrow(250, 40, 250, 170, 'look-faint') + text(262, 100, 'down the', 'small at-start') + text(262, 114, 'hole', 'small at-start'));
	}
	// Turned clockwise by angle, 0 to 180. The arrow's the way it gets younger
	function tilted({ kind, angle }) {
		const wide = 150, from = windowOf(kind, wide), turn = angle * Math.PI / 180, tip = far => [170 + far * Math.sin(turn), 110 - far * Math.cos(turn)];
		return svg(340, 220, `${named(kind)}, turned ${angle} degrees from how it was laid down`, `<g transform="translate(170 110) rotate(${angle})">${pane(art(kind), { x: -wide / 2, y: -H / 2, wide, from })}${edge(-wide / 2, -H / 2, wide, H)}</g>` + arrow(...tip(59), ...tip(94), 'look-second') + text(...(([x, y]) => [clamp(x, 34, 306), clamp(y + 4, 12, 216)])(tip(angle < 25 || angle > 155 ? 104 : 118)), 'younger', 'over marker-name'));
	}

	// ── In three dimensions ──
	const still = (count, gap) => range(gap, H, gap).map(y => line(0, y, W, y, 'layer')).join('');
	const FACES = {
		tabular: { name: 'Straight-crested dunes', front: () => all('sand') + Marks.fore(() => 60, () => 108, { gap: 14 }) + Marks.fore(() => 8, () => 60, { gap: 14 }), side: () => all('sand') + [108, 60, 8].map(y => line(0, y, W, y, 'rock-edge')).join('') + [104, 99, 91, 80, 68, 56, 51, 43, 32, 19].map(y => line(0, y, W, y, 'layer')).join(''), top: () => all('sand') + range(4, W, 14).map(x => line(x, 0, x, H, 'layer-dark')).join('') },
		trough: { name: 'Curved dunes', front: () => all('sand') + Marks.fore(x => 74 + 5 * Math.sin(x / 50), () => 109, { gap: 13 }) + Marks.fore(x => 38 + 6 * Math.sin(x / 44 + 2), x => 74 + 5 * Math.sin(x / 50), { gap: 13 }) + Marks.fore(() => 2, x => 38 + 6 * Math.sin(x / 44 + 2), { gap: 13 }), side: () => all('sand') + Marks.BOWLS.map(one => Marks.bowl(one)).join('') + Marks.bowl([20, 2, 80, 28]) + Marks.bowl([170, 2, 90, 26]) + Marks.bowl([310, 2, 80, 28]), top: () => plan('trough') },
		ripples: { name: 'Current ripples', front: () => art('current'), side: () => all('mud') + rect(0, 40, W, 44, 'rock-sand') + range(0, 3, 1).map(row => range(-1, 8, 1).map(i => Marks.bowl([i * 50 + (row % 2) * 25, 76 - row * 11, 30, 11])).join('')).join('') + line(0, 86, W, 86, 'rock-edge'), top: () => plan('current') },
		wave: { name: 'Wave ripples', front: () => art('wave'), side: () => all('mud') + rect(0, 26, W, 64, 'rock-sand') + range(32, 88, 6).map(y => line(0, y, W, y, 'layer')).join('') + line(0, 26, W, 26, 'rock-edge') + line(0, 90, W, 90, 'rock-edge'), top: () => plan('wave') },
		hummock: { name: 'Hummocky beds', front: () => art('hummock'), side: () => `<g transform="translate(340 0) scale(-1 1)">${art('hummock')}</g>`, top: () => all('sand') + [[60, 34], [170, 74], [280, 30], [330, 96], [20, 100]].map(([x, y]) => range(1, 4, 1).map(k => `<ellipse cx="${x}" cy="${y}" rx="${k * 14}" ry="${k * 11}" class="layer"/>`).join('')).join('') },
	};
	function block({ kind }) {
		const { name, front, side, top } = FACES[kind], wide = 206, deep = 128, tall = 104, x = 8, y = 78, over = 0.8, rise = 0.5;
		return svg(340, 218, `${name}, cut open along the flow, across it, and seen from above`, `<g transform="matrix(1 0 ${-over} ${rise} ${x + over * deep} ${y - rise * deep})">${pane(top(), { wide, tall: deep, scale: 1.17 })}${edge(0, 0, wide, deep)}</g><g transform="matrix(${over} ${-rise} 0 1 ${x + wide} ${y})">${pane(side(), { wide: deep, tall })}${edge(0, 0, deep, tall)}</g>${pane(front(), { x, y, wide, tall })}${edge(x, y, wide, tall)}`
			+ (kind === 'wave' ? arrow(110, 200, 50, 200, 'look-second') + arrow(118, 200, 178, 200, 'look-second') + text(188, 204, 'waves', 'at-start') : kind === 'hummock' ? text(110, 204, 'much the same on every side') : arrow(40, 200, 150, 200, 'look-second') + text(160, 204, 'current', 'at-start')));
	}
	FACES.list = ['tabular', 'trough', 'ripples', 'wave', 'hummock'];
	// The slope seen on a face at an angle to the flow. The true one is 28°
	const seen = angle => Math.atan(Math.tan(28 * Math.PI / 180) * Math.cos(angle * Math.PI / 180)) * 180 / Math.PI;
	function cutface({ angle }) {
		const slope = Math.tan(seen(angle) * Math.PI / 180), set = (top, low) => range(-160, W + 160, 15).map(at => { const points = range(0, 1, 0.1).map(t => { const y = low - (low - top) * (1 - t) ** 1.25, fall = y - top; return [at + (slope > 0.03 ? fall / slope : fall * 40), y]; }).filter(([x]) => x >= 0 && x <= W); return points.length > 1 ? path(points, 'layer') : ''; }).join(''), rows = [[6, 40], [40, 74], [74, 106]], turn = angle * Math.PI / 180;
		return svg(340, H + 106, `Cross-beds on a face cut ${whole(angle)} degrees from the flow. The slope looks like ${whole(seen(angle))} degrees`, pane(all('sand') + rows.map(([top, low]) => (slope > 0.06 ? set(top, low) : range(top + 6, low - 2, 6).map(y => line(0, y, W, y, 'layer')).join('')) + line(0, top, W, top, 'rock-edge') + line(0, low, W, low, 'rock-edge')).join(''), { x: 1, y: 1, wide: 338, scale: 338 / W }) + edge(1, 1, 338, H) + text(12, H + 40, 'From above', 'at-start small') + arrow(100, H + 56, 240, H + 56, 'look-second') + text(250, H + 60, 'flow', 'at-start') + path([[170 - 44 * Math.cos(turn), H + 56 + 44 * Math.sin(turn)], [170 + 44 * Math.cos(turn), H + 56 - 44 * Math.sin(turn)]], 'series look-main') + text(12, H + 58, 'Your cut', 'at-start strong'));
	}

	// ── Ripples by how much sand and mud comes down ──
	// rise is how much the bed builds up for each 10 the ripple moves along
	const climbOf = rise => Math.atan(rise / 10) * 180 / Math.PI;
	function climbing({ rise }) {
		const go = 3, up = rise / 10 * go, count = Math.min(300, Math.max(26, Math.round(74 / Math.max(up, 0.25)))), rows = moving({ base: 104, long: 74, high: 15, go, rise: up, count });
		return svg(340, H + 2, `Ripples climbing at ${whole(climbOf(rise))} degrees`, pane(laid(rows, { above: 'water', below: 'sand', every: 2 }), { x: 1, y: 1, wide: 338, scale: 338 / W }) + edge(1, 1, 338, H));
	}
	// mud is its share, 5 to 95%. One layer of sand and one of mud, over and over
	function mudmix({ mud }) {
		const step = 27, share = mud / 100, hill = u => DUNE(((u % 1) + 1) % 1), rows = range(0, 5, 1).map(i => { const low = 112 - i * step, high = 13 * (1 - share) + 5, body = Math.max(0, (0.55 - share) * step * 1.3), top = x => low - body - high * Math.max(0, hill((x + i * 31) / 62) - Math.max(0, share - 0.5) * 1.1); return `${path([...range(0, W, 3).map(x => [x, top(x)]), [W, low], [0, low]], 'rock-sand', true)}${path(range(0, W, 3).map(x => [x, top(x)]), 'layer')}${range(-1, 6, 1).map(k => { const x = k * 62 - (i * 31) % 62 + 34; return [0, 9, 18].map(shift => [[x + shift - 6, low - body - high * 0.5], [x + shift, low - body - 1]]).filter(([[a, b], [c]]) => c > 0 && a < W && b > top(clamp(a, 0, W))).map(points => path(points, 'layer')).join(''); }).join('')}`; });
		return svg(340, H + 2, `Rippled sand with ${mud}% mud`, pane(all('mud').replace('rock-mud', 'mud-fill') + rows.join(''), { x: 1, y: 1, wide: 338, scale: 338 / W }) + edge(1, 1, 338, H));
	}
	// Cross-beds after squashing to a share of their height, and shearing sideways
	const strainedAngle = (squash, shear) => { const run = 1 / Math.tan(28 * Math.PI / 180) / Math.sqrt(squash), fall = Math.sqrt(squash); return Math.atan2(fall, run - shear * fall) * 180 / Math.PI; };
	function strained({ squash, shear, flip = false }) {
		const inside = `<g transform="matrix(${(1 / Math.sqrt(squash)).toFixed(3)} 0 ${(-shear).toFixed(3)} ${Math.sqrt(squash).toFixed(3)} ${(170 - 170 / Math.sqrt(squash) + shear * 55 * 1).toFixed(1)} ${(55 - 55 * Math.sqrt(squash)).toFixed(1)})">${art('cross')}</g>`;
		return svg(340, H + 2, `Cross-beds squashed to ${whole(squash * 100)}% and sheared by ${say(shear)}`, pane(rect(0, 0, W, H, 'rock-mud') + (flip ? overturned(inside) : inside), { x: 1, y: 1, wide: 338, scale: 338 / W }) + edge(1, 1, 338, H));
	}

	// ── Folds ──
	// Beds folded into overturned folds. Each bed is the last one, moved along the fold's axis, so any point can be worked back
	// to its bed: age is 0 at the oldest, and grows upward
	const AXIS = 40 * Math.PI / 180, SIZE = 84, LONG = 250, THICK = 21, LEAN = [-Math.cos(AXIS), -Math.sin(AXIS)], BASE = 196;
	const swing = at => SIZE * Math.sin(at / LONG * 2 * Math.PI), pointOf = (at, age) => { const far = swing(at) + age * THICK; return [at + LEAN[0] * far, BASE + LEAN[1] * far]; };
	function ageAt(x, y) { const far = (y - BASE) / LEAN[1]; return (far - swing(x - LEAN[0] * far)) / THICK; }
	// At a place along a bed: how it dips, and whether it's overturned
	function limb(at, age = 5.5) {
		const [a, b] = pointOf(at - 0.5, age), [c, d] = pointOf(at + 0.5, age), along = [c - a, d - b], isOver = along[0] < 0, dip = Math.atan(Math.abs(along[1] / (along[0] || 1e-9))) * 180 / Math.PI;
		return { spot: pointOf(at, age), dip, isOver, side: along[1] / along[0] > 0 ? 'right' : 'left', cleavage: 40 };
	}
	const LOOKS = ['sand', 'mud', 'silt', 'sand', 'mud', 'lime', 'mud', 'sand', 'silt', 'mud', 'sand', 'mud', 'silt', 'sand'];
	const foldBeds = (tall, first = -3, last = 20) => range(first, last - 1, 1).map(age => path([...range(-120, W + 200, 5).map(at => pointOf(at, age)), ...range(-120, W + 200, 5).reverse().map(at => pointOf(at, age + 1))], `rock-${LOOKS[(age + 14) % LOOKS.length]} rock-edge`, true)).join('');
	function foldview({ at }) {
		const { spot: [x, y], isOver, dip, side } = limb(at), tall = 200, slope = (degrees, side, cx, cy, far, look) => { const turn = degrees * Math.PI / 180, lean = side === 'right' ? 1 : -1; return path([[cx - far * Math.cos(turn), cy - far * Math.sin(turn) * lean], [cx + far * Math.cos(turn), cy + far * Math.sin(turn) * lean]], look); };
		const zoom = [60, 262], offsets = (degrees, lean, gap, look, count) => range(-count, count, 1).map(k => { const turn = degrees * Math.PI / 180, nx = Math.sin(turn) * gap * k, ny = -Math.cos(turn) * gap * k * lean; return slope(degrees, lean > 0 ? 'right' : 'left', zoom[0] + 110 + nx, zoom[1] + ny, Math.sqrt(Math.max(0, 46 ** 2 - (gap * k) ** 2)), look); }).join('');
		return svg(340, 316, `An overturned fold with cleavage along its axis. At the spot, beds dip ${whole(dip)} degrees and are ${isOver ? 'overturned' : 'the right way up'}`, pane(rect(0, 0, W, tall, 'rock-mud') + foldBeds(tall) + range(-60, W + 260, 13).map(at => line(at, tall, at + LEAN[0] * 300, tall + LEAN[1] * 300, 'cleave')).join('') + dot(x, y, 'spot fill-second', 7), { x: 1, y: 1, wide: 338, tall: tall - 2 }) + edge(1, 1, 338, tall - 2)
			+ `<circle cx="170" cy="262" r="47" class="rock-sand rock-edge"/>` + offsets(dip, side === 'right' ? 1 : -1, 13, 'layer-dark', 3) + offsets(40, 1, 8, 'cleave', 5) + text(110, 240, 'At the spot', 'at-end strong') + rect(224, 238, 26, 40, 'rock-sand', 4) + line(228, 247, 246, 247, 'layer-dark') + text(256, 251, 'bedding', 'at-start') + line(228, 269, 246, 269, 'cleave') + text(256, 273, 'cleavage', 'at-start'));
	}
	// Where a hole at x is, bed by bed: { from, to, way }
	function holeRuns(x, tall = 196) {
		const runs = [];
		for (let y = 2; y < tall; y++) { const way = ageAt(x, y) > ageAt(x, y + 1) ? 'up' : 'down'; if (runs.at(-1)?.way === way) runs.at(-1).to = y; else runs.push({ from: y, to: y, way }); }
		return runs.filter(({ from, to }) => to - from > 5);
	}
	function foldhole({ x }) {
		const tall = 198, runs = holeRuns(x);
		return svg(340, tall + 26, `A drill hole through an overturned fold. Down the hole, beds get younger ${runs.map(({ way }) => `${way} the hole`).join(', then ')}`, pane(rect(0, 0, W, tall, 'rock-mud') + foldBeds(tall), { x: 1, y: 1, wide: 262, tall }) + edge(1, 1, 262, tall) + line(x, 1, x, tall, 'hole-line') + runs.map(({ from, to, way }) => { const middle = (from + to) / 2, half = Math.min(24, (to - from) / 2 - 2); return rect(284, from + 1, 22, to - from, way === 'up' ? 'fill-soft' : 'fill-second') + arrow(320, middle + (way === 'up' ? half : -half), 320, middle + (way === 'up' ? -half : half), way === 'up' ? 'look-main' : 'look-second'); }).join('') + rect(284, 1, 22, tall, 'outline fill-none') + text(132, tall + 19, 'Cross-section', 'small') + text(338, tall + 19, 'way it gets younger', 'small at-end'));
	}
	// readings: [{ depth, way, name }]. runs, from Structures.younging, are shaded if given
	function younglog({ readings, runs = [] }) {
		const depths = readings.map(({ depth }) => depth), low = Math.min(...depths), high = Math.max(...depths), tall = Math.max(190, readings.length * 19 + 24), Y = depth => 24 + (depth - low) / Math.max(1e-9, high - low) * (tall - 44), sorted = [...readings].sort((a, b) => a.depth - b.depth), rows = sorted.map(({ depth }) => Y(depth));
		rows.forEach((_, i) => { if (i) rows[i] = Math.max(rows[i], rows[i - 1] + 17); }); if (rows.at(-1) > tall - 8) { rows[rows.length - 1] = tall - 8; for (let i = rows.length - 2; i >= 0; i--) rows[i] = Math.min(rows[i], rows[i + 1] - 17); }
		return svg(340, tall, `Way-up readings down a hole: ${sorted.map(({ depth, way }) => `${say(depth, 5)} m, younger ${way}`).join('; ')}`, rect(50, 10, 26, tall - 16, 'outline fill-faint') + runs.map(({ from, to, way }) => rect(51, Y(from) - 7, 24, Y(to) - Y(from) + 14, way === 'up' ? 'fill-soft' : 'fill-second')).join('') + sorted.map(({ depth, way, name = '' }, i) => { const y = Y(depth), at = rows[i]; return path([[78, y], [90, y], [100, at], [106, at]], 'grid') + arrow(118, at + (way === 'up' ? 7 : -7), 118, at + (way === 'up' ? -7 : 7), way === 'up' ? 'look-main' : 'look-second') + text(44, at + 4, `${say(depth, 5)}`, 'small at-end') + text(132, at + 4, name, 'at-start'); }).join(''));
	}

	return { FACES, seen, climbOf, strainedAngle, limb, holeRuns, ageAt, pointOf, LONG, figures: { formation, upright, incore, mixup, surface, piece, corepiece, tilted, block, cutface, climbing, mudmix, strained, foldview, foldhole, younglog } };
})();
