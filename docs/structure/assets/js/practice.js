// The practice problems. Each kind makes a new one every time, with wrong answers that come from
// real mistakes, so a wrong pick can say what likely happened. Nothing here touches the page.
//   id, name, lesson    lesson is where it's taught (lessons.js)
//   make(random)        { ask, figure, choices: [{ text, right, why }], worked, after }
//                       figure and after are { block }, { net } and so on: what figures.js draws
const Practice = (function () {
	const { around, dipDirection, pole, intersection, angleOfPlanes, angleBetween, lineVector, apparentDip, lineFromRake, planeFromCore, coreFromPlane, sin } = Geometry;
	const whole = value => Math.round(value), three = value => String(whole(around(value)) % 360).padStart(3, '0'), two = value => String(whole(value)).padStart(2, '0');
	const COMPASS = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'], compass = angle => COMPASS[Math.round(around(angle) / 45) % 8];
	const planeText = plane => `${three(plane.strike)}/${two(plane.dip)}${plane.dip > 0.5 && plane.dip < 89.5 ? ` ${compass(dipDirection(plane))}` : ''}`;
	const lineText = line => `${two(line.plunge)} \u2192 ${three(line.trend)}`;

	const between = (random, from, to, step = 5) => from + step * Math.floor(random() * (Math.floor((to - from) / step) + 1));
	const anyOf = (random, list) => list[Math.floor(random() * list.length)];
	const randomPlane = (random, from = 20, to = 75) => ({ strike: between(random, 0, 355), dip: between(random, from, to) });
	// The right answer and up to three wrong ones, each far enough from the rest, in any order
	function choices(random, right, wrong, distance, least, text) {
		const kept = [{ value: right, right: true }];
		for (const [value, why] of wrong) if (value !== null && kept.length < 4 && kept.every(other => distance(other.value, value) >= least)) kept.push({ value, right: false, why });
		for (let i = kept.length - 1; i > 0; i--) { const j = Math.floor(random() * (i + 1)); [kept[i], kept[j]] = [kept[j], kept[i]]; }
		return kept.map(({ value, right, why = '' }) => ({ text: text(value), value, right, why }));
	}
	const planes = (random, right, wrong) => choices(random, right, wrong, angleOfPlanes, 12, planeText);
	const lines = (random, right, wrong) => choices(random, right, wrong, (a, b) => angleBetween(lineVector(a), lineVector(b)), 12, lineText);
	const degrees = (random, right, wrong) => choices(random, right, wrong.filter(([value]) => value >= 0 && value <= 90), (a, b) => Math.abs(a - b), 6, value => `${whole(value)}\u00b0`);
	const flipped = plane => ({ strike: around(plane.strike + 180), dip: plane.dip });

	const KINDS = [
		{ id: 'block', name: 'Read the block', lesson: 'strike', make(random) {
			const plane = randomPlane(random), direction = dipDirection(plane);
			return { ask: 'What are this plane\u2019s strike and dip, by the right-hand rule? Drag the block to turn it.', figure: { block: { planes: [plane] } },
				choices: planes(random, plane, [[flipped(plane), 'The line is right, but it dips the other way. Face along the strike: the plane has to go down to your right.'], [{ strike: direction, dip: plane.dip }, 'That\u2019s the dip direction. The strike is 90\u00b0 back from it.'], [{ strike: plane.strike, dip: 90 - plane.dip }, 'The strike is right. The dip is measured down from flat, not from straight down.'], [{ strike: around(plane.strike + 45), dip: plane.dip }, 'The strike line runs another way. Turn the block until you\u2019re looking along it, then compare it with north.']]),
				worked: `The level line across the top runs ${three(plane.strike)}\u2013${three(plane.strike + 180)}. The plane goes down towards ${three(direction)}, so ${three(plane.strike)} is the end that keeps the dip on your right. It drops ${plane.dip}\u00b0 from flat.` };
		} },
		{ id: 'direction', name: 'Which way does it dip?', lesson: 'strike', make(random) {
			const plane = randomPlane(random), direction = dipDirection(plane);
			return { ask: `A plane is written ${three(plane.strike)}/${two(plane.dip)}, by the right-hand rule. Which way does it dip?`,
				choices: choices(random, direction, [[around(direction + 180), 'That\u2019s 90\u00b0 to your left. The right-hand rule puts the dip on your right, so add 90.'], [plane.strike, 'That\u2019s the strike itself. Nothing rolls down along the strike, because it\u2019s level.'], [around(direction + 45), 'The dip is always square to the strike: exactly 90\u00b0 more.']], (a, b) => Math.min(around(a - b), around(b - a)), 20, value => `Towards ${three(value)} (${compass(value)})`),
				worked: `Strike plus 90: ${plane.strike} + 90 = ${plane.strike + 90}${plane.strike + 90 >= 360 ? `, and past 360 you take 360 off: ${three(direction)}` : ''}.`, after: { block: { planes: [plane] } } };
		} },
		{ id: 'rake', name: 'Scratches on a fault', lesson: 'rake', make(random) {
			const plane = randomPlane(random, 40, 75), rake = anyOf(random, [between(random, 20, 70), between(random, 110, 160)]), line = lineFromRake(plane, rake);
			return { ask: `A fault is ${planeText(plane)}. Its scratches rake ${rake}\u00b0, measured down from the ${three(plane.strike)} end. Which way do they point?`, figure: { block: { planes: [plane] } },
				choices: lines(random, line, [[lineFromRake(plane, 180 - rake), 'That\u2019s the same rake from the other end of the strike line. Always say which end you measured from.'], [{ trend: line.trend, plunge: rake > 90 ? 180 - rake : rake }, 'The rake is measured in the sloping plane, so the plunge is always gentler than it.'], [{ trend: dipDirection(plane), plunge: plane.dip }, 'That\u2019s straight down the dip: a rake of 90\u00b0.'], [lineFromRake(plane, around(rake + 40) % 180), 'It isn\u2019t in the right place on the plane. Start at the strike line and swing down.']]),
				worked: `Start at the ${three(plane.strike)} end of the strike line, and swing ${rake}\u00b0 down through the plane. That\u2019s a line plunging ${whole(line.plunge)}\u00b0 towards ${three(line.trend)}.`, after: { block: { planes: [plane], line, rake } } };
		} },
		{ id: 'apparent', name: 'Dip on a section', lesson: 'apparent', make(random) {
			const plane = randomPlane(random, 30, 70), off = anyOf(random, [30, 45, 60, 75, 90]), section = around(dipDirection(plane) + off * anyOf(random, [-1, 1])), seen = apparentDip(plane, section).plunge;
			return { ask: `A bed is ${planeText(plane)}. You draw a section running towards ${three(section)}. How steeply does the bed dip on it?`, figure: { block: { planes: [plane] } },
				choices: degrees(random, seen, [[plane.dip, 'That\u2019s the true dip. You only see it on a section square to the strike.'], [90 - plane.dip, 'That\u2019s what\u2019s left of 90\u00b0, which isn\u2019t what the section shows.'], [seen + 12, 'Close, but too steep.'], [seen - 12, 'Close, but too gentle.'], [plane.dip + 12, 'A bed never looks steeper than it is on a vertical section.'], [seen + 25, 'Too steep. The farther the section is from the dip direction, the gentler the bed looks.']]),
				worked: off === 90 ? 'The section runs along the strike, so the bed looks flat on it.' : `The section is ${off}\u00b0 off the dip direction. tan(apparent) = tan(${plane.dip}) \u00d7 cos(${off}), which gives ${whole(seen)}\u00b0.`, after: { block: { planes: [plane], section } } };
		} },
		{ id: 'circle', name: 'Read a great circle', lesson: 'net', make(random) {
			const plane = randomPlane(random, 20, 80), direction = dipDirection(plane);
			return { ask: 'Which plane is this?', figure: { net: { planes: [plane] } },
				choices: planes(random, plane, [[flipped(plane), 'The curve bulges towards the side it dips to. You have the other side.'], [{ strike: plane.strike, dip: 90 - plane.dip }, 'The ends are right, but the dip is backwards. A curve near the middle is steep, and one near the rim is gentle.'], [{ strike: direction, dip: plane.dip }, 'That\u2019s the direction it bulges, which is the dip direction. The strike is where the ends meet the rim.'], [{ strike: around(plane.strike + 40), dip: plane.dip }, 'Read where the ends touch the rim: that\u2019s the strike.']]),
				worked: `The ends touch the rim at ${three(plane.strike)} and ${three(plane.strike + 180)}. It bulges towards ${three(direction)}, so that\u2019s the way it dips. Counting in from the rim along that direction gives ${plane.dip}\u00b0.` };
		} },
		{ id: 'point', name: 'Read a line on the net', lesson: 'net', make(random) {
			const line = { trend: between(random, 0, 355), plunge: between(random, 15, 75) };
			return { ask: 'The square is a line. Which way does it point?', figure: { net: { lines: [line] } },
				choices: lines(random, line, [[{ trend: line.trend, plunge: 90 - line.plunge }, 'The direction is right, but the plunge is backwards. The rim is flat, and the middle is straight down.'], [{ trend: around(line.trend + 180), plunge: line.plunge }, 'It points towards the side of the net it\u2019s on, not away from it.'], [{ trend: around(line.trend + 90), plunge: line.plunge }, 'Draw a straight line from the middle through the square to the rim, and read the direction there.'], [{ trend: around(line.trend + 40), plunge: line.plunge }, 'Draw a straight line from the middle through the square to the rim, and read the direction there.']]),
				worked: `From the middle, through the square, you reach the rim at ${three(line.trend)}. Counting in from the rim gives ${line.plunge}\u00b0.`, after: { block: { line } } };
		} },
		{ id: 'pole', name: 'From a pole to its plane', lesson: 'poles', make(random) {
			const plane = randomPlane(random, 20, 80), its = pole(plane);
			return { ask: 'The dot is the pole to a plane. Which plane?', figure: { net: { poles: [its] } },
				choices: planes(random, plane, [[flipped(plane), 'The pole sits on the opposite side from the dip. You have it on the same side.'], [{ strike: around(its.trend + 90), dip: its.plunge }, 'The strike is right. But a steep pole means a gentle plane: the dip is 90 less the pole\u2019s plunge.'], [{ strike: its.trend, dip: plane.dip }, 'That\u2019s the pole\u2019s own direction. The strike is 90\u00b0 from it.'], [{ strike: around(plane.strike + 45), dip: plane.dip }, 'The strike is exactly 90\u00b0 from the pole\u2019s direction.']]),
				worked: `The pole points ${lineText(its)}. The plane dips the opposite way, towards ${three(dipDirection(plane))}, at 90 \u2212 ${whole(its.plunge)} = ${plane.dip}\u00b0.`, after: { net: { poles: [its], planes: [plane] } } };
		} },
		{ id: 'meet', name: 'Where two planes meet', lesson: 'meet', make(random) {
			let one, other, line;
			do { one = randomPlane(random, 35, 80); other = randomPlane(random, 35, 80); line = intersection(one, other); } while (angleOfPlanes(one, other) < 35 || line.plunge < 15);
			return { ask: `A vein is ${planeText(one)}, and a shear zone is ${planeText(other)}. Ore is richest where they meet. Which way does that line point?`, figure: { net: { planes: [one, other] } },
				choices: lines(random, line, [[{ trend: around(line.trend + 180), plunge: line.plunge }, 'The plunge is right, but it points the other way. Go from the middle towards the crossing, not away from it.'], [{ trend: line.trend, plunge: 90 - line.plunge }, 'The direction is right. Count the plunge in from the rim, not out from the middle.'], [{ trend: dipDirection(one), plunge: one.dip }, 'That\u2019s straight down the vein\u2019s dip. The line has to be in both planes.'], [{ trend: dipDirection(other), plunge: other.dip }, 'That\u2019s straight down the shear zone\u2019s dip. The line has to be in both planes.']]),
				worked: `The only direction in both planes is where the curves cross: ${lineText(line)}. Drill for the shoot along that line.`, after: { net: { planes: [one, other], lines: [line] } } };
		} },
		{ id: 'fold', name: 'Find the fold axis', lesson: 'groups', make(random) {
			const axis = { trend: between(random, 0, 355), plunge: between(random, 10, 50) }, down = lineVector(axis);
			const level = Geometry.unit(Geometry.cross(down, [0, 0, 1])), up = Geometry.unit(Geometry.cross(level, down)), spread = between(random, 55, 75);
			const poles = Array.from({ length: 14 }, (_, i) => Geometry.lineFrom(Geometry.plus(Geometry.times(up, Math.cos((-spread + 2 * spread * i / 13) * Math.PI / 180)), Geometry.times(level, sin(-spread + 2 * spread * i / 13)), Geometry.times(down, (random() - 0.5) * 0.09))));
			const girdle = Geometry.planeFromPole(down), middle = poles[7];
			return { ask: 'These are poles to bedding across a fold. Which way does the fold\u2019s axis point?', figure: { net: { poles } },
				choices: lines(random, axis, [[{ trend: around(axis.trend + 180), plunge: axis.plunge }, 'Right line, wrong end. The axis is on the empty side of the net, across from the band.'], [middle, 'That\u2019s the middle of the band, where the beds near the hinge plot. The axis is 90\u00b0 from the whole band.'], [{ trend: girdle.strike, plunge: 0 }, 'That\u2019s where the band meets the rim. The axis is square to the band.'], [{ trend: axis.trend, plunge: 90 - axis.plunge }, 'The direction is right. The plunge is counted in from the rim.']]),
				worked: `The poles spread along one great circle (dashed). The axis is the line square to it: ${lineText(axis)}.`, after: { net: { poles, planes: [{ ...girdle, look: 'girdle' }], lines: [{ ...axis, look: 'axis' }] } } };
		} },
		{ id: 'vertical', name: 'Alpha in a vertical hole', lesson: 'alpha', make(random) {
			const alpha = between(random, 15, 75);
			return { ask: `A vertical hole cuts bedding at an alpha of ${alpha}\u00b0. The core isn\u2019t oriented. What\u2019s the dip?`, figure: { core: { alpha, beta: 0 } },
				choices: degrees(random, 90 - alpha, [[alpha, 'Alpha is measured from the core\u2019s axis, which is straight down. Dip is measured from flat.'], [(90 - alpha) / 2, 'There\u2019s no halving here: the two angles add up to 90.'], [90 - alpha + 15, 'The two angles add up to 90.'], [90 - alpha - 15, 'The two angles add up to 90.']]),
				worked: `In a vertical hole, dip = 90 \u2212 alpha = ${90 - alpha}\u00b0. The direction is unknown without orientation.` };
		} },
		{ id: 'oriented', name: 'Oriented core, the easy way', lesson: 'beta', make(random) {
			const hole = { trend: between(random, 0, 350, 10), plunge: between(random, 45, 75) }, beta = anyOf(random, [0, 180]);
			let alpha;
			do alpha = between(random, 20, 70); while (Math.abs(hole.plunge + (beta ? -alpha : alpha) - (beta ? 0 : 90)) < 10);
			const plane = planeFromCore(hole, alpha, beta), sum = hole.plunge + alpha;
			return { ask: `A hole points towards ${three(hole.trend)} and dips ${hole.plunge}\u00b0. A vein has alpha ${alpha}\u00b0 and beta ${beta}\u00b0. What\u2019s its strike and dip?`, figure: { core: { alpha, beta } },
				choices: planes(random, plane, [[planeFromCore(hole, alpha, 180 - beta), `That would be a beta of ${180 - beta}\u00b0. Check which side of the core the down-hole end of the ellipse is on.`], [flipped(plane), 'The dip is right, but it goes the other way. Picture the core back in the hole.'], [{ strike: plane.strike, dip: 90 - plane.dip }, 'The strike is right. Check the dip: add or subtract alpha from the hole\u2019s dip.'], [{ strike: around(hole.trend - 90), dip: alpha }, 'Alpha is measured from the core, not from flat, so the hole\u2019s own dip has to come into it.']]),
				worked: beta === 0 ? sum < 90 ? `At beta 0, the vein is steeper than the hole and dips the same way: ${hole.plunge} + ${alpha} = ${sum}\u00b0 towards ${three(hole.trend)}.` : `At beta 0, add them: ${hole.plunge} + ${alpha} = ${sum}\u00b0. That\u2019s past vertical, so it dips back the other way at 180 \u2212 ${sum} = ${180 - sum}\u00b0, towards ${three(hole.trend + 180)}.`
					: alpha < hole.plunge ? `At beta 180, the vein is gentler than the hole and dips the same way: ${hole.plunge} \u2212 ${alpha} = ${hole.plunge - alpha}\u00b0 towards ${three(hole.trend)}.` : `At beta 180, subtract: ${hole.plunge} \u2212 ${alpha} = ${hole.plunge - alpha}\u00b0. That\u2019s past flat, so it dips ${alpha - hole.plunge}\u00b0 the other way, towards ${three(hole.trend + 180)}.`,
				after: { block: { planes: [plane], line: hole } } };
		} },
		{ id: 'thickness', name: 'True thickness', lesson: 'thickness', make(random) {
			const alpha = anyOf(random, [15, 20, 30, 40, 45, 50, 60, 70]), length = between(random, 4, 30, 2), real = length * sin(alpha), metres = value => `${value.toFixed(1)} m`;
			return { ask: `You drill ${length} m of ore, with its edges at an alpha of ${alpha}\u00b0. How thick is it really?`, figure: { core: { alpha, beta: 0 } },
				choices: choices(random, real, [[length, 'That\u2019s the length in the hole. It\u2019s only the true thickness if alpha is 90\u00b0.'], [length * Math.cos(alpha * Math.PI / 180), 'That used cosine. Alpha is measured from the core\u2019s axis, so it\u2019s sine.'], [length / sin(alpha), 'It can\u2019t be thicker than the length you drilled.'], [real * 1.35, 'Too thick. Multiply the length by the sine of alpha.'], [real * 0.65, 'Too thin. Multiply the length by the sine of alpha.']], (a, b) => Math.abs(a - b) / real, 0.12, metres),
				worked: `${length} \u00d7 sin(${alpha}) = ${metres(real)}.` };
		} },
		{ id: 'aim', name: 'Pick the best hole', lesson: 'thickness', make(random) {
			const vein = randomPlane(random, 45, 80), away = around(dipDirection(vein) + 180), dip = 60, hole = (trend, plunge = dip) => ({ trend: around(trend), plunge });
			const alphaOf = its => coreFromPlane(its, vein).alpha, right = hole(away, 50), say = its => `Towards ${three(its.trend)}, dipping ${its.plunge}\u00b0 (alpha ${whole(alphaOf(its))}\u00b0)`;
			return { ask: `You\u2019re drilling a vein that\u2019s ${planeText(vein)}. Which hole cuts it most squarely?`, figure: { block: { planes: [vein] } },
				choices: choices(random, right, [[hole(dipDirection(vein), 60), 'It goes the same way as the dip, so it runs down the vein.'], [hole(vein.strike, 50), 'It goes along the strike, so it cuts the vein at a slant.'], [hole(vein.strike + 180, 60), 'It goes along the strike, so it cuts the vein at a slant.']], () => 90, 0, its => `Towards ${three(its.trend)}, dipping ${its.plunge}\u00b0`),
				worked: `Drill against the dip. The vein dips towards ${three(dipDirection(vein))}, so go towards ${three(away)}. ${say(right)}. Alpha near 90\u00b0 is best.`, after: { block: { planes: [vein], line: right } } };
		} },
		{ id: 'faults', name: 'Name the fault', lesson: 'faults', make(random) {
			const kind = anyOf(random, ['normal', 'reverse', 'left', 'right']), dip = between(random, 35, 65), isMap = kind === 'left' || kind === 'right';
			const NAMES = { normal: 'Normal', reverse: 'Reverse', left: 'Left-lateral', right: 'Right-lateral' }, onMap = 'That\u2019s for sideways movement, which you see on a map. This is seen from the side.', onSide = 'That\u2019s for up-and-down movement, which you see from the side. This is a map.';
			const why = { normal: isMap ? onSide : 'The hanging wall is the side above the fault. Here, it went up.', reverse: isMap ? onSide : 'The hanging wall is the side above the fault. Here, it went down.', left: isMap ? 'Stand on one side of the fault and look across. The other side went right.' : onMap, right: isMap ? 'Stand on one side of the fault and look across. The other side went left.' : onMap };
			return { ask: 'What kind of fault is this? Match up the yellow layer on each side.', figure: { fault: { kind, dip, plain: true } }, choices: choices(random, kind, Object.keys(NAMES).filter(other => other !== kind).map(other => [other, why[other]]), () => 90, 0, value => NAMES[value]),
				worked: { normal: 'The hanging wall, above the fault, went down.', reverse: 'The hanging wall, above the fault, went up.', left: 'From either side, the other side went left.', right: 'From either side, the other side went right.' }[kind], after: { fault: { kind, dip } } };
		} },
		{ id: 'push', name: 'Which way was it pushed?', lesson: 'stress', make(random) {
			// Two faults 60 degrees apart, with the hardest push halfway between them
			let push, middle, pair;
			do {
				middle = lineVector({ trend: between(random, 0, 355), plunge: between(random, 0, 85) });
				const other = lineVector({ trend: between(random, 0, 355), plunge: between(random, 0, 85) }), across = Geometry.unit(Geometry.cross(middle, other));
				push = Geometry.unit(Geometry.cross(across, middle));
				const third = across;
				pair = [30, -30].map(angle => Geometry.planeFromPole(Geometry.plus(Geometry.times(push, sin(angle)), Geometry.times(third, Math.cos(angle * Math.PI / 180)))));
				pair = pair.map(({ strike, dip }) => ({ strike: whole(strike) % 360, dip: whole(dip) }));
			} while (!middle.every(Number.isFinite) || pair.some(({ dip }) => dip < 15 || dip > 88) || Geometry.lineFrom(push).plunge > 80);
			const least = Geometry.unit(Geometry.cross(push, middle)), tidy = vector => Geometry.lineFrom(vector);
			return { ask: `Two sets of faults moved at the same time: ${planeText(pair[0])} and ${planeText(pair[1])}. Which way was the hardest push?`, figure: { net: { planes: pair } },
				choices: lines(random, tidy(push), [[tidy(least), 'That\u2019s in the middle of the wide angle between them: the way the rock gave.'], [tidy(middle), 'That\u2019s where they cross. It\u2019s the in-between push.'], [pole(pair[0]), 'That\u2019s square to the first fault. The push has to work for both.'], [pole(pair[1]), 'That\u2019s square to the second fault. The push has to work for both.']]),
				worked: `The push is in the middle of the narrow angle between them, square to the line where they cross: ${lineText(tidy(push))}.`, after: { net: { planes: pair, lines: [tidy(push)] } } };
		} },
		{ id: 'sense', name: 'Shear sense', lesson: 'shear', make(random) {
			const toRight = random() < 0.5, show = anyOf(random, ['foliation', 'gashes']), strain = show === 'gashes' ? anyOf(random, [0.2, 0.6, 1]) : anyOf(random, [0.6, 1, 1.6, 2.4]);
			const say = way => way === 'none' ? 'Neither: it was only squeezed' : `The top went ${way}`, right = toRight ? 'right' : 'left', wrong = toRight ? 'left' : 'right';
			return { ask: show === 'gashes' ? 'These veins opened inside a shear zone. Which way did it move?' : 'This is a shear zone, with foliation between the shear planes. Which way did it move?', figure: { shear: { strain, toRight, show, plain: true } },
				choices: choices(random, right, [[wrong, show === 'gashes' ? 'Gashes lean back against the movement, the opposite of foliation.' : 'Foliation leans the way the top went, like grass bent by the wind.'], ['none', 'If it were only squeezed, nothing would lean.']], () => 90, 0, say),
				worked: show === 'gashes' ? `The tips lean ${wrong}, against the movement, so the top went ${right}.` : `The foliation leans ${right}, so the top went ${right}.`, after: { shear: { strain, toRight, show } } };
		} },
		{ id: 'nose', name: 'Folds on a map', lesson: 'folds', make(random) {
			const syncline = random() < 0.5, trend = between(random, 0, 315, 45), plunge = between(random, 15, 45), say = ([isSyncline, way]) => `${isSyncline ? 'A syncline' : 'An anticline'}, plunging ${compass(way)}`;
			return { ask: 'What is this fold, and which way does it plunge? Older beds are darker.', figure: { nose: { syncline, plunge, turn: trend } },
				choices: choices(random, [syncline, trend], [[[!syncline, trend + 180], syncline ? 'The youngest beds are in the middle, so it\u2019s a syncline.' : 'The oldest beds are in the middle, so it\u2019s an anticline.'], [[syncline, trend + 180], syncline ? 'Right fold, wrong way. A syncline\u2019s nose points away from its plunge.' : 'Right fold, wrong way. An anticline\u2019s nose points the way it plunges.'], [[!syncline, trend], syncline ? 'Right way, wrong fold. The youngest beds are in the middle.' : 'Right way, wrong fold. The oldest beds are in the middle.']], () => 90, 0, say),
				worked: syncline ? `The youngest beds are in the middle, so it\u2019s a syncline. Its nose points ${compass(trend + 180)}, and synclines plunge the other way: ${compass(trend)}.` : `The oldest beds are in the middle, so it\u2019s an anticline. Its nose points ${compass(trend)}, and that\u2019s the way it plunges.` };
		} },
		{ id: 'cleavage', name: 'Bedding and cleavage', lesson: 'cleavage', make(random) {
			const way = compass(between(random, 0, 315, 45)), cleavage = between(random, 45, 70), opposite = random() < 0.25;
			let bedding;  // never close to square with the cleavage, since that would be the hinge
			do bedding = opposite ? between(random, 15, 65) : anyOf(random, [between(random, 15, cleavage - 15), between(random, cleavage + 10, 85)]); while (opposite && Math.abs(bedding + cleavage - 90) < 20);
			const isUpright = opposite || bedding < cleavage;
			const NAMES = { up: 'The right way up', over: 'Overturned', axis: 'At the hinge' };
			return { ask: `Bedding dips ${bedding}\u00b0 ${opposite ? compass(COMPASS.indexOf(way) * 45 + 180) : way}, and cleavage dips ${cleavage}\u00b0 ${way}. The cleavage formed with the fold. What are the beds here?`,
				choices: choices(random, isUpright ? 'up' : 'over', [[isUpright ? 'over' : 'up', isUpright ? 'They\u2019re only overturned if the bedding dips the same way as the cleavage, and more steeply.' : 'The bedding dips the same way as the cleavage, and more steeply. That means overturned.'], ['axis', 'At the hinge, they\u2019d be about square to each other.']], () => 90, 0, value => NAMES[value]),
				worked: opposite ? 'They dip opposite ways, so the beds are the right way up.' : isUpright ? `They dip the same way, and the cleavage is steeper (${cleavage} against ${bedding}), so the beds are the right way up.` : `They dip the same way, and the bedding is steeper (${bedding} against ${cleavage}), so the beds are overturned.` };
		} },
		{ id: 'younging', name: 'Which way was up?', lesson: 'younging', make(random) {
			const clue = anyOf(random, ['graded', 'crossbeds', 'pillows', 'loads']), flipped = random() < 0.5, right = flipped ? 'down' : 'up';
			const why = { graded: 'Big grains settle first, so the coarse side is the bottom of each bed.', crossbeds: 'The layers curve in gently at the bottom, and are cut off sharply at the top.', pillows: 'The rounded side is the top, and the points hang down.', loads: 'The mud\u2019s points squeeze upward, into the sand.' }[clue];
			return { ask: { graded: 'Grains in two beds. Which way was the top?', crossbeds: 'Cross-beds in sandstone. Which way was the top?', pillows: 'Pillow lava. Which way was the top?', loads: 'Sand (yellow) against mud. Which way was the top?' }[clue], figure: { younging: { clue, flipped } },
				choices: choices(random, right, [[flipped ? 'up' : 'down', why], ['none', `You can tell from this one. ${why}`]], () => 90, 0, value => ({ up: 'Up the page', down: 'Down the page: it\u2019s upside down', none: 'You can\u2019t tell' })[value]), worked: why };
		} },
		{ id: 'jog', name: 'Bends that open', lesson: 'shoots', make(random) {
			const flipped = random() < 0.5, opens = random() < 0.5, moved = opens ? -1 : 1, lateral = (flipped ? -moved : moved) < 0 ? 'left' : 'right';
			const NAMES = { open: 'It pulls open', shut: 'It\u2019s squeezed', slide: 'It just slides past' };
			return { ask: `This fault moved ${lateral}-laterally. What happened at the bend?`, figure: { jog: { slip: 0, arrows: moved, flipped } },
				choices: choices(random, opens ? 'open' : 'shut', [[opens ? 'shut' : 'open', 'Slide the top side along its arrow in your mind. Does it move off the bend, or into it?'], ['slide', 'The straight parts do. The bend can\u2019t, because it isn\u2019t lined up with the movement.']], () => 90, 0, value => NAMES[value]),
				worked: opens ? `A ${lateral}-lateral fault stepping ${flipped ? 'right' : 'left'} opens. Left with left, or right with right, always does.` : `A ${lateral}-lateral fault stepping ${flipped ? 'right' : 'left'} is squeezed. When the two words don\u2019t match, it shuts.`, after: { jog: { slip: moved * 28, flipped } } };
		} },
	];
	return { KINDS, planeText, lineText, compass, three, two };
})();
