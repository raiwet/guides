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
	const lineText = line => `${two(line.plunge)} → ${three(line.trend)}`;

	const { anyOf, asked, which, words, numbers, mixed } = Problems, { say } = Draw, between = (random, from, to, step = 5) => Problems.between(random, from, to, step);
	const exact = (random, right, wrong, write) => numbers(random, right, wrong, write, 0.06);  // answers that are close together, but not the same
	const strike = (random, right, wrong) => choices(random, around(right), wrong.map(([value, why]) => [around(value), why]), (a, b) => Math.min(around(a - b), around(b - a)), 4, three);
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
	const degrees = (random, right, wrong) => choices(random, right, wrong.filter(([value]) => value >= 0 && value <= 90), (a, b) => Math.abs(a - b), 6, value => `${whole(value)}°`);
	const flipped = plane => ({ strike: around(plane.strike + 180), dip: plane.dip });

	const KINDS = [
		{ id: 'block', name: 'Read the block', lesson: 'strike', make(random) {
			const plane = randomPlane(random), direction = dipDirection(plane);
			return { ask: 'What are this plane’s strike and dip, by the right-hand rule? Drag the block to turn it.', figure: { block: { planes: [plane] } },
				choices: planes(random, plane, [[flipped(plane), 'The line is right, but it dips the other way. Face along the strike: the plane has to go down to your right.'], [{ strike: direction, dip: plane.dip }, 'That’s the dip direction. The strike is 90° back from it.'], [{ strike: plane.strike, dip: 90 - plane.dip }, 'The strike is right. The dip is measured down from flat, not from straight down.'], [{ strike: around(plane.strike + 45), dip: plane.dip }, 'The strike line runs another way. Turn the block until you’re looking along it, then compare it with north.']]),
				worked: `The level line across the top runs ${three(plane.strike)}–${three(plane.strike + 180)}. The plane goes down towards ${three(direction)}, so ${three(plane.strike)} is the end that keeps the dip on your right. It drops ${plane.dip}° from flat.` };
		} },
		{ id: 'direction', name: 'Which way does it dip?', lesson: 'strike', make(random) {
			const plane = randomPlane(random), direction = dipDirection(plane);
			return { ask: `A plane is written ${three(plane.strike)}/${two(plane.dip)}, by the right-hand rule. Which way does it dip?`,
				choices: choices(random, direction, [[around(direction + 180), 'That’s 90° to your left. The right-hand rule puts the dip on your right, so add 90.'], [plane.strike, 'That’s the strike itself. Nothing rolls down along the strike, because it’s level.'], [around(direction + 45), 'The dip is always square to the strike: exactly 90° more.']], (a, b) => Math.min(around(a - b), around(b - a)), 20, value => `Towards ${three(value)} (${compass(value)})`),
				worked: `Strike plus 90: ${plane.strike} + 90 = ${plane.strike + 90}${plane.strike + 90 >= 360 ? `, and past 360 you take 360 off: ${three(direction)}` : ''}.`, after: { block: { planes: [plane] } } };
		} },
		{ id: 'rake', name: 'Scratches on a fault', lesson: 'rake', make(random) {
			const plane = randomPlane(random, 40, 75), rake = anyOf(random, [between(random, 20, 70), between(random, 110, 160)]), line = lineFromRake(plane, rake);
			return { ask: `A fault is ${planeText(plane)}. Its scratches rake ${rake}°, measured down from the ${three(plane.strike)} end. Which way do they point?`, figure: { block: { planes: [plane] } },
				choices: lines(random, line, [[lineFromRake(plane, 180 - rake), 'That’s the same rake from the other end of the strike line. Always say which end you measured from.'], [{ trend: line.trend, plunge: rake > 90 ? 180 - rake : rake }, 'The rake is measured in the sloping plane, so the plunge is always gentler than it.'], [{ trend: dipDirection(plane), plunge: plane.dip }, 'That’s straight down the dip: a rake of 90°.'], [lineFromRake(plane, around(rake + 40) % 180), 'It isn’t in the right place on the plane. Start at the strike line and swing down.']]),
				worked: `Start at the ${three(plane.strike)} end of the strike line, and swing ${rake}° down through the plane. That’s a line plunging ${whole(line.plunge)}° towards ${three(line.trend)}.`, after: { block: { planes: [plane], line, rake } } };
		} },
		{ id: 'apparent', name: 'Dip on a section', lesson: 'apparent', make(random) {
			const plane = randomPlane(random, 30, 70), off = anyOf(random, [30, 45, 60, 75, 90]), section = around(dipDirection(plane) + off * anyOf(random, [-1, 1])), seen = apparentDip(plane, section).plunge;
			return { ask: `A bed is ${planeText(plane)}. You draw a section running towards ${three(section)}. How steeply does the bed dip on it?`, figure: { block: { planes: [plane] } },
				choices: degrees(random, seen, [[plane.dip, 'That’s the true dip. You only see it on a section square to the strike.'], [90 - plane.dip, 'That’s what’s left of 90°, which isn’t what the section shows.'], [seen + 12, 'Close, but too steep.'], [seen - 12, 'Close, but too gentle.'], [plane.dip + 12, 'A bed never looks steeper than it is on a vertical section.'], [seen + 25, 'Too steep. The farther the section is from the dip direction, the gentler the bed looks.']]),
				worked: off === 90 ? 'The section runs along the strike, so the bed looks flat on it.' : `The section is ${off}° off the dip direction. tan(apparent) = tan(${plane.dip}) × cos(${off}), which gives ${whole(seen)}°.`, after: { block: { planes: [plane], section } } };
		} },
		{ id: 'circle', name: 'Read a great circle', lesson: 'net', make(random) {
			const plane = randomPlane(random, 20, 80), direction = dipDirection(plane);
			return { ask: 'Which plane is this?', figure: { net: { planes: [plane] } },
				choices: planes(random, plane, [[flipped(plane), 'The curve bulges towards the side it dips to. You have the other side.'], [{ strike: plane.strike, dip: 90 - plane.dip }, 'The ends are right, but the dip is backwards. A curve near the middle is steep, and one near the rim is gentle.'], [{ strike: direction, dip: plane.dip }, 'That’s the direction it bulges, which is the dip direction. The strike is where the ends meet the rim.'], [{ strike: around(plane.strike + 40), dip: plane.dip }, 'Read where the ends touch the rim: that’s the strike.']]),
				worked: `The ends touch the rim at ${three(plane.strike)} and ${three(plane.strike + 180)}. It bulges towards ${three(direction)}, so that’s the way it dips. Counting in from the rim along that direction gives ${plane.dip}°.` };
		} },
		{ id: 'point', name: 'Read a line on the net', lesson: 'net', make(random) {
			const line = { trend: between(random, 0, 355), plunge: between(random, 15, 75) };
			return { ask: 'The square is a line. Which way does it point?', figure: { net: { lines: [line] } },
				choices: lines(random, line, [[{ trend: line.trend, plunge: 90 - line.plunge }, 'The direction is right, but the plunge is backwards. The rim is flat, and the middle is straight down.'], [{ trend: around(line.trend + 180), plunge: line.plunge }, 'It points towards the side of the net it’s on, not away from it.'], [{ trend: around(line.trend + 90), plunge: line.plunge }, 'Draw a straight line from the middle through the square to the rim, and read the direction there.'], [{ trend: around(line.trend + 40), plunge: line.plunge }, 'Draw a straight line from the middle through the square to the rim, and read the direction there.']]),
				worked: `From the middle, through the square, you reach the rim at ${three(line.trend)}. Counting in from the rim gives ${line.plunge}°.`, after: { block: { line } } };
		} },
		{ id: 'pole', name: 'From a pole to its plane', lesson: 'poles', make(random) {
			const plane = randomPlane(random, 20, 80), its = pole(plane);
			return { ask: 'The dot is the pole to a plane. Which plane?', figure: { net: { poles: [its] } },
				choices: planes(random, plane, [[flipped(plane), 'The pole sits on the opposite side from the dip. You have it on the same side.'], [{ strike: around(its.trend + 90), dip: its.plunge }, 'The strike is right. But a steep pole means a gentle plane: the dip is 90 less the pole’s plunge.'], [{ strike: its.trend, dip: plane.dip }, 'That’s the pole’s own direction. The strike is 90° from it.'], [{ strike: around(plane.strike + 45), dip: plane.dip }, 'The strike is exactly 90° from the pole’s direction.']]),
				worked: `The pole points ${lineText(its)}. The plane dips the opposite way, towards ${three(dipDirection(plane))}, at 90 \u2212 ${whole(its.plunge)} = ${plane.dip}°.`, after: { net: { poles: [its], planes: [plane] } } };
		} },
		{ id: 'meet', name: 'Where two planes meet', lesson: 'meet', make(random) {
			let one, other, line;
			do { one = randomPlane(random, 35, 80); other = randomPlane(random, 35, 80); line = intersection(one, other); } while (angleOfPlanes(one, other) < 35 || line.plunge < 15);
			return { ask: `A vein is ${planeText(one)}, and a shear zone is ${planeText(other)}. Ore is richest where they meet. Which way does that line point?`, figure: { net: { planes: [one, other] } },
				choices: lines(random, line, [[{ trend: around(line.trend + 180), plunge: line.plunge }, 'The plunge is right, but it points the other way. Go from the middle towards the crossing, not away from it.'], [{ trend: line.trend, plunge: 90 - line.plunge }, 'The direction is right. Count the plunge in from the rim, not out from the middle.'], [{ trend: dipDirection(one), plunge: one.dip }, 'That’s straight down the vein’s dip. The line has to be in both planes.'], [{ trend: dipDirection(other), plunge: other.dip }, 'That’s straight down the shear zone’s dip. The line has to be in both planes.']]),
				worked: `The only direction in both planes is where the curves cross: ${lineText(line)}. Drill for the shoot along that line.`, after: { net: { planes: [one, other], lines: [line] } } };
		} },
		{ id: 'fold', name: 'Find the fold axis', lesson: 'groups', make(random) {
			const axis = { trend: between(random, 0, 355), plunge: between(random, 10, 50) }, down = lineVector(axis);
			const level = Geometry.unit(Geometry.cross(down, [0, 0, 1])), up = Geometry.unit(Geometry.cross(level, down)), spread = between(random, 55, 75);
			const poles = Array.from({ length: 14 }, (_, i) => Geometry.lineFrom(Geometry.plus(Geometry.times(up, Math.cos((-spread + 2 * spread * i / 13) * Math.PI / 180)), Geometry.times(level, sin(-spread + 2 * spread * i / 13)), Geometry.times(down, (random() - 0.5) * 0.09))));
			const girdle = Geometry.planeFromPole(down), middle = poles[7];
			return { ask: 'These are poles to bedding across a fold. Which way does the fold’s axis point?', figure: { net: { poles } },
				choices: lines(random, axis, [[{ trend: around(axis.trend + 180), plunge: axis.plunge }, 'Right line, wrong end. The axis is on the empty side of the net, across from the band.'], [middle, 'That’s the middle of the band, where the beds near the hinge plot. The axis is 90° from the whole band.'], [{ trend: girdle.strike, plunge: 0 }, 'That’s where the band meets the rim. The axis is square to the band.'], [{ trend: axis.trend, plunge: 90 - axis.plunge }, 'The direction is right. The plunge is counted in from the rim.']]),
				worked: `The poles spread along one great circle (dashed). The axis is the line square to it: ${lineText(axis)}.`, after: { net: { poles, planes: [{ ...girdle, look: 'girdle' }], lines: [{ ...axis, look: 'axis' }] } } };
		} },
		{ id: 'vertical', name: 'Alpha in a vertical hole', lesson: 'alpha', make(random) {
			const alpha = between(random, 15, 75);
			return { ask: `A vertical hole cuts bedding at an alpha of ${alpha}°. The core isn’t oriented. What’s the dip?`, figure: { core: { alpha, beta: 0 } },
				choices: degrees(random, 90 - alpha, [[alpha, 'Alpha is measured from the core’s axis, which is straight down. Dip is measured from flat.'], [(90 - alpha) / 2, 'There’s no halving here: the two angles add up to 90.'], [90 - alpha + 15, 'The two angles add up to 90.'], [90 - alpha - 15, 'The two angles add up to 90.']]),
				worked: `In a vertical hole, dip = 90 \u2212 alpha = ${90 - alpha}°. The direction is unknown without orientation.` };
		} },
		{ id: 'oriented', name: 'Oriented core, made easy', lesson: 'beta', make(random) {
			const hole = { trend: between(random, 0, 350, 10), plunge: between(random, 45, 75) }, beta = anyOf(random, [0, 180]);
			let alpha;
			do alpha = between(random, 20, 70); while (Math.abs(hole.plunge + (beta ? -alpha : alpha) - (beta ? 0 : 90)) < 10);
			const plane = planeFromCore(hole, alpha, beta), sum = hole.plunge + alpha;
			return { ask: `A hole points towards ${three(hole.trend)} and dips ${hole.plunge}°. A vein has alpha ${alpha}° and beta ${beta}°. What’s its strike and dip?`, figure: { core: { alpha, beta } },
				choices: planes(random, plane, [[planeFromCore(hole, alpha, 180 - beta), `That would be a beta of ${180 - beta}°. Check which side of the core the down-hole end of the ellipse is on.`], [flipped(plane), 'The dip is right, but it goes the other way. Picture the core back in the hole.'], [{ strike: plane.strike, dip: 90 - plane.dip }, 'The strike is right. Check the dip: add or subtract alpha from the hole’s dip.'], [{ strike: around(hole.trend - 90), dip: alpha }, 'Alpha is measured from the core, not from flat, so the hole’s own dip has to come into it.']]),
				worked: beta === 0 ? sum < 90 ? `At beta 0, the vein is steeper than the hole and dips the same way: ${hole.plunge} + ${alpha} = ${sum}° towards ${three(hole.trend)}.` : `At beta 0, add them: ${hole.plunge} + ${alpha} = ${sum}°. That’s past vertical, so it dips back the other way at 180 \u2212 ${sum} = ${180 - sum}°, towards ${three(hole.trend + 180)}.`
					: alpha < hole.plunge ? `At beta 180, the vein is gentler than the hole and dips the same way: ${hole.plunge} \u2212 ${alpha} = ${hole.plunge - alpha}° towards ${three(hole.trend)}.` : `At beta 180, subtract: ${hole.plunge} \u2212 ${alpha} = ${hole.plunge - alpha}°. That’s past flat, so it dips ${alpha - hole.plunge}° the other way, towards ${three(hole.trend + 180)}.`,
				after: { block: { planes: [plane], line: hole } } };
		} },
		{ id: 'thickness', name: 'True thickness', lesson: 'thickness', make(random) {
			const alpha = anyOf(random, [15, 20, 30, 40, 45, 50, 60, 70]), length = between(random, 4, 30, 2), real = length * sin(alpha), metres = value => `${value.toFixed(1)} m`;
			return { ask: `You drill ${length} m of ore, with its edges at an alpha of ${alpha}°. How thick is it really?`, figure: { core: { alpha, beta: 0 } },
				choices: choices(random, real, [[length, 'That’s the length in the hole. It’s only the true thickness if alpha is 90°.'], [length * Math.cos(alpha * Math.PI / 180), 'That used cosine. Alpha is measured from the core’s axis, so it’s sine.'], [length / sin(alpha), 'It can’t be thicker than the length you drilled.'], [real * 1.35, 'Too thick. Multiply the length by the sine of alpha.'], [real * 0.65, 'Too thin. Multiply the length by the sine of alpha.']], (a, b) => Math.abs(a - b) / real, 0.12, metres),
				worked: `${length} × sin(${alpha}) = ${metres(real)}.` };
		} },
		{ id: 'aim', name: 'Pick the best hole', lesson: 'thickness', make(random) {
			const vein = randomPlane(random, 45, 80), away = around(dipDirection(vein) + 180), dip = 60, hole = (trend, plunge = dip) => ({ trend: around(trend), plunge });
			const alphaOf = its => coreFromPlane(its, vein).alpha, right = hole(away, 50), say = its => `Towards ${three(its.trend)}, dipping ${its.plunge}° (alpha ${whole(alphaOf(its))}°)`;
			return { ask: `You’re drilling a vein that’s ${planeText(vein)}. Which hole cuts it most squarely?`, figure: { block: { planes: [vein] } },
				choices: choices(random, right, [[hole(dipDirection(vein), 60), 'It goes the same way as the dip, so it runs down the vein.'], [hole(vein.strike, 50), 'It goes along the strike, so it cuts the vein at a slant.'], [hole(vein.strike + 180, 60), 'It goes along the strike, so it cuts the vein at a slant.']], () => 90, 0, its => `Towards ${three(its.trend)}, dipping ${its.plunge}°`),
				worked: `Drill against the dip. The vein dips towards ${three(dipDirection(vein))}, so go towards ${three(away)}. ${say(right)}. Alpha near 90° is best.`, after: { block: { planes: [vein], line: right } } };
		} },
		{ id: 'faults', name: 'Name the fault', lesson: 'faults', make(random) {
			const kind = anyOf(random, ['normal', 'reverse', 'left', 'right']), dip = between(random, 35, 65), isMap = kind === 'left' || kind === 'right';
			const NAMES = { normal: 'Normal', reverse: 'Reverse', left: 'Left-lateral', right: 'Right-lateral' }, onMap = 'That’s for sideways movement, which you see on a map. This is seen from the side.', onSide = 'That’s for up-and-down movement, which you see from the side. This is a map.';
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
				choices: lines(random, tidy(push), [[tidy(least), 'That’s in the middle of the wide angle between them: the way the rock gave.'], [tidy(middle), 'That’s where they cross. It’s the in-between push.'], [pole(pair[0]), 'That’s square to the first fault. The push has to work for both.'], [pole(pair[1]), 'That’s square to the second fault. The push has to work for both.']]),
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
				choices: choices(random, [syncline, trend], [[[!syncline, trend + 180], syncline ? 'The youngest beds are in the middle, so it’s a syncline.' : 'The oldest beds are in the middle, so it’s an anticline.'], [[syncline, trend + 180], syncline ? 'Right fold, wrong way. A syncline’s nose points away from its plunge.' : 'Right fold, wrong way. An anticline’s nose points the way it plunges.'], [[!syncline, trend], syncline ? 'Right way, wrong fold. The youngest beds are in the middle.' : 'Right way, wrong fold. The oldest beds are in the middle.']], () => 90, 0, say),
				worked: syncline ? `The youngest beds are in the middle, so it’s a syncline. Its nose points ${compass(trend + 180)}, and synclines plunge the other way: ${compass(trend)}.` : `The oldest beds are in the middle, so it’s an anticline. Its nose points ${compass(trend)}, and that’s the way it plunges.` };
		} },
		{ id: 'cleavage', name: 'Bedding and cleavage', lesson: 'cleavage', make(random) {
			const way = compass(between(random, 0, 315, 45)), cleavage = between(random, 45, 70), opposite = random() < 0.25;
			let bedding;  // never close to square with the cleavage, since that would be the hinge
			do bedding = opposite ? between(random, 15, 65) : anyOf(random, [between(random, 15, cleavage - 15), between(random, cleavage + 10, 85)]); while (opposite && Math.abs(bedding + cleavage - 90) < 20);
			const isUpright = opposite || bedding < cleavage;
			const NAMES = { up: 'The right way up', over: 'Overturned', axis: 'At the hinge' };
			return { ask: `Bedding dips ${bedding}° ${opposite ? compass(COMPASS.indexOf(way) * 45 + 180) : way}, and cleavage dips ${cleavage}° ${way}. The cleavage formed with the fold. What are the beds here?`,
				choices: choices(random, isUpright ? 'up' : 'over', [[isUpright ? 'over' : 'up', isUpright ? 'They’re only overturned if the bedding dips the same way as the cleavage, and more steeply.' : 'The bedding dips the same way as the cleavage, and more steeply. That means overturned.'], ['axis', 'At the hinge, they’d be about square to each other.']], () => 90, 0, value => NAMES[value]),
				worked: opposite ? 'They dip opposite ways, so the beds are the right way up.' : isUpright ? `They dip the same way, and the cleavage is steeper (${cleavage} against ${bedding}), so the beds are the right way up.` : `They dip the same way, and the bedding is steeper (${bedding} against ${cleavage}), so the beds are overturned.` };
		} },
		{ id: 'younging', name: 'Which way was up?', lesson: 'younging', make(random) {
			const clue = anyOf(random, ['graded', 'crossbeds', 'pillows', 'loads']), flipped = random() < 0.5, right = flipped ? 'down' : 'up';
			const why = { graded: 'Big grains settle first, so the coarse side is the bottom of each bed.', crossbeds: 'The layers curve in gently at the bottom, and are cut off sharply at the top.', pillows: 'The rounded side is the top, and the points hang down.', loads: 'The mud’s points squeeze upward, into the sand.' }[clue];
			return { ask: { graded: 'Grains in two beds. Which way was the top?', crossbeds: 'Cross-beds in sandstone. Which way was the top?', pillows: 'Pillow lava. Which way was the top?', loads: 'Sand (yellow) against mud. Which way was the top?' }[clue], figure: { younging: { clue, flipped } },
				choices: choices(random, right, [[flipped ? 'up' : 'down', why], ['none', `You can tell from this one. ${why}`]], () => 90, 0, value => ({ up: 'Up the page', down: 'Down the page: it’s upside down', none: 'You can’t tell' })[value]), worked: why };
		} },
		{ id: 'jog', name: 'Bends that open', lesson: 'shoots', make(random) {
			const flipped = random() < 0.5, opens = random() < 0.5, moved = opens ? -1 : 1, lateral = (flipped ? -moved : moved) < 0 ? 'left' : 'right';
			const NAMES = { open: 'It pulls open', shut: 'It’s squeezed', slide: 'It just slides past' };
			return { ask: `This fault moved ${lateral}-laterally. What happened at the bend?`, figure: { jog: { slip: 0, arrows: moved, flipped } },
				choices: choices(random, opens ? 'open' : 'shut', [[opens ? 'shut' : 'open', 'Slide the top side along its arrow in your mind. Does it move off the bend, or into it?'], ['slide', 'The straight parts do. The bend can’t, because it isn’t lined up with the movement.']], () => 90, 0, value => NAMES[value]),
				worked: opens ? `A ${lateral}-lateral fault stepping ${flipped ? 'right' : 'left'} opens. Left with left, or right with right, always does.` : `A ${lateral}-lateral fault stepping ${flipped ? 'right' : 'left'} is squeezed. When the two words don’t match, it shuts.`, after: { jog: { slip: moved * 28, flipped } } };
		} },

		// ── Planes and lines ──
		{ id: 'fix', name: 'Fix the compass reading', lesson: 'measure', make(random) {
			const isEast = random() < 0.6, off = between(random, 6, 18, 1), read = between(random, 0, 355), right = read + (isEast ? off : -off);
			return { ask: `Your compass isn’t corrected. It reads a strike of ${three(read)}, and declination is ${off}° ${isEast ? 'east' : 'west'}. What’s the true strike?`,
				choices: strike(random, right, [[read - (isEast ? off : -off), isEast ? 'Add an east declination. That takes it away.' : 'Take a west declination away. That adds it.'], [read, 'That’s from magnetic north.'], [right + 90, 'That’s the dip direction.']]),
				worked: `${isEast ? 'East, so add' : 'West, so take away'}: ${three(read)} ${isEast ? '+' : '−'} ${off} = ${three(right)}${right >= 360 || right < 0 ? ', going round past north' : ''}.` };
		} },
		{ id: 'points', name: 'Three drill holes', lesson: 'points', make(random) {
			// A and B hit it at one height, so the line between them is the strike. C is square across from them
			const plane = { strike: between(random, 0, 315, 45), dip: anyOf(random, [20, 30, 40, 45, 50, 60]) }, far = anyOf(random, [100, 150, 200]), drop = whole(far * Geometry.tan(plane.dip)), high = between(random, 300, 480, 10), isUp = random() < 0.3, way = compass(dipDirection(plane) + (isUp ? 180 : 0));
			return { ask: `Holes A and B hit a coal seam at ${high} m above sea level. B is ${compass(plane.strike + (random() < 0.5 ? 180 : 0))} of A. Hole C is ${far} m ${way} of the line between them, and hits it at ${isUp ? high + drop : high - drop} m. How does the seam lie?`,
				choices: planes(random, plane, [[flipped(plane), `It goes down away from the higher holes. ${isUp ? 'C is higher, so it dips away from C.' : 'C is lower, so it dips towards C.'}`], [{ strike: dipDirection(plane), dip: plane.dip }, 'A and B are at one height, so the line between them is the strike.'], [{ strike: plane.strike, dip: 90 - plane.dip }, 'Right strike. The dip’s tangent is the drop divided by the distance, not the other way up.'], [{ strike: around(plane.strike + 45), dip: plane.dip }, 'The strike runs exactly from A to B.']]),
				worked: `A and B are at the same height, so that’s the strike. It ${isUp ? 'rises' : 'drops'} ${drop} m in ${far} m towards C: ${drop} ÷ ${far} = ${say(drop / far, 2)}, the tangent of ${plane.dip}°. So it’s ${planeText(plane)}.`, after: { block: { planes: [plane] } } };
		} },
		{ id: 'vee', name: 'Read the V', lesson: 'vee', make(random) {
			const kind = anyOf(random, ['up', 'down', 'vertical', 'down', 'up']), strike = kind === 'vertical' ? between(random, 45, 135, 15) : (kind === 'up' ? 270 : 90) + anyOf(random, [-15, 0, 15]), dip = kind === 'vertical' ? 90 : between(random, 25, 55), NAMES = { up: 'North, up the valley', down: 'South, down the valley', vertical: 'It’s vertical', flat: 'It’s flat' };
			const why = { up: 'The V would point upstream, to the north.', down: 'The V would point downstream, to the south.', vertical: 'It would be a straight line.', flat: 'It would follow the thin contour lines, and never cross one.' };
			return { ask: 'The stream runs south, and the thick line is a fault. Which way does the fault dip?', figure: { valley: { strike, dip, plain: true } }, choices: words(random, NAMES[kind], mixed(random, Object.keys(NAMES).filter(other => other !== kind)).map(other => [NAMES[other], why[other]])),
				worked: kind === 'vertical' ? 'It’s a straight line over hill and valley, so it’s vertical.' : `The V points ${kind === 'up' ? 'upstream' : 'downstream'}, so it dips ${kind === 'up' ? 'up' : 'down'} the valley.`, after: { valley: { strike, dip } } };
		} },
		{ id: 'across', name: 'Thickness on the ground', lesson: 'width', make(random) {
			const slope = anyOf(random, [0, 0, 10, 15, 20]), isInto = random() < 0.5, dip = between(random, slope + 15, 65), angle = slope ? isInto ? dip + slope : dip - slope : dip, width = between(random, 20, 120, 10), right = width * sin(angle), write = value => `${say(value, 2)} m`;
			return { ask: `You walk straight across the strike of a bed that dips ${dip}°. It’s ${width} m wide on ${slope ? `ground that slopes ${slope}°, and the bed dips ${isInto ? 'into the hill' : 'the same way as the slope'}` : 'flat ground'}. How thick is it?`,
				choices: exact(random, right, [[width, 'That’s its width. It’s only as thick as that if you crossed it square on.'], ...(slope ? [[width * sin(dip), 'The ground isn’t flat, so the slope comes into it.'], [width * sin(isInto ? dip - slope : dip + slope), isInto ? 'If it dips into the hill, add the slope.' : 'If it dips the same way as the slope, take the slope away.']] : []), [width * Geometry.cos(angle), 'That’s cosine. It’s the sine of the angle between the ground and the bed.'], [width / sin(angle), 'It can’t be thicker than it is wide.'], [right * 1.4, 'That’s too thick.'], [right * 0.6, 'That’s too thin.']], write),
				worked: `${slope ? `The angle between the ground and the bed is ${dip} ${isInto ? '+' : '−'} ${slope} = ${angle}°. ` : ''}${width} × sin(${angle}) = ${write(right)}.`, after: { outcrop: { dip, slope: isInto ? slope : -slope } } };
		} },
		{ id: 'depth', name: 'How deep is it here?', lesson: 'width', make(random) {
			const dip = anyOf(random, [20, 30, 40, 45, 50, 60, 70]), far = between(random, 50, 400, 50), rise = anyOf(random, [0, 0, 20, -20]), right = far * Geometry.tan(dip) + rise, write = value => `${Draw.whole(value)} m`;
			return { ask: `A vein comes up at your feet, and dips ${dip}° east. You walk ${far} m east${rise ? `, and end up ${Math.abs(rise)} m ${rise > 0 ? 'higher' : 'lower'}` : ', on level ground'}. How far below you is it?`,
				choices: exact(random, right, [[far * sin(dip) + rise, 'That’s sine. Straight down is the tangent.'], [far / Geometry.tan(dip) + rise, 'That’s upside down. A steeper vein gets deeper faster.'], [far * Geometry.tan(dip) - rise, rise > 0 ? 'You went up, so the vein is farther below you.' : 'You went down, so the vein is closer.'], [far, 'Only at 45°, on level ground.'], [right * 1.5, 'That’s too deep.'], [right * 0.6, 'That’s too shallow.']].filter(([value]) => value > 0), write),
				worked: `${far} × tan(${dip}) = ${write(far * Geometry.tan(dip))}.${rise ? ` You’re ${Math.abs(rise)} m ${rise > 0 ? 'higher' : 'lower'}, so it’s ${write(right)}.` : ''}` };
		} },

		// ── Stereonets ──
		{ id: 'byhand', name: 'Plot it by hand', lesson: 'byhand', make: random => asked(random, [
			['You’ve marked a strike of 120 on the rim. What’s next, to plot the plane?', 'Turn the paper until that mark is at north', [['Count the dip in from that mark', 'Not yet. The net’s curves run north and south, so turn it first.'], ['Trace the curve nearest to it', 'The curves only fit once the strike’s at north.'], ['Turn it until that mark is at east', 'That’s for a line, or a dip direction.']], 'The curves on the net all run from north to south. Turning the strike to north lines them up.'],
			['The strike mark is at north. The plane dips 70°, by the right-hand rule. Where do you count?', '70 in from the east side of the rim', [['70 in from the west side of the rim', 'That dips to the left.'], ['70 out from the middle, to the east', 'The middle is straight down, so count from the rim.'], ['20 in from the east side of the rim', 'That’s a plane dipping 20°.']], 'The rim’s flat, so the dip’s counted in from it. The right-hand side is east.'],
			['How do you plot a line that plunges 30° towards 200?', 'Mark 200, turn it to one end of the cross, and count 30 in', [['Mark 200, turn it to north, and trace the curve', 'That’s for a plane. A line’s a dot.'], ['Mark 200, and count 30 out from the middle', 'The middle is straight down. Count in from the rim.'], ['Mark 110, and count 30 in', 'The trend is the direction you want. There’s no need to take 90 off.']], 'A line’s a dot. Count its plunge in from the rim, along one of the straight lines.'],
			['You’ve found where two curves cross. How do you read its trend?', 'Draw from the middle through it to the rim, with north at the top', [['Read the rim beside it, however the paper is turned', 'Directions only mean something with north at north.'], ['Read where the two curves meet the rim', 'Those are the two strikes.'], ['Count in from the rim', 'That’s its plunge.']], 'Turn the paper back first. Then go from the middle, through the crossing, to the rim.'],
			['How do you measure the angle between two lines on a net?', 'Turn the paper until both lie on one curve, and count along it', [['Use a ruler between the two dots', 'The net’s stretched, so distance isn’t angle.'], ['Take one trend from the other', 'Only if they’re both level.'], ['Count between them along the rim', 'That’s only the difference in their trends.']], 'Two lines share one plane. Count the degrees along it.'],
			['You have the poles of a folded bed along one curve. Where’s the axis?', '90° from that curve, along the straight line across the net', [['At the middle of the curve', 'That’s the pole of a bed at the hinge.'], ['Where the curve meets the rim', 'Those poles are vertical beds.'], ['At the centre of the net', 'Only if the axis is straight down.']], 'The axis is square to every pole, so it’s 90° from the whole curve.'],
		]) },
		{ id: 'spread', name: 'How sure is the average?', lesson: 'sure', make: random => asked(random, [
			['Twelve readings give an average that’s good to 8°. About how many would make it 4°?', '48', [['24', 'It goes with the square root, so twice as many gets you to about 6°.'], ['16', 'That hardly changes it.'], ['144', 'That gets you to about 2°.']], 'Twice as good takes four times as many.'],
			['Your compass is 9° out. You take 100 readings of one surface. How good is the average?', 'It’s still about 9° out', [['Good to better than 1°', 'More readings only fix scatter, not a mistake they all share.'], ['About 1° out', 'Every reading has the same 9° in it, so the average does too.'], ['You can’t average that many', 'You can, but it won’t help.']], 'Averaging gets rid of scatter. It can’t get rid of an error that’s in all of them.'],
			['You want to see where poles crowd together. Which net?', 'Equal area', [['Equal angle', 'It makes the same scatter look wider near the rim.'], ['Either, it’s only looks', 'It changes how crowded a spot seems.'], ['Neither: use a rose diagram', 'That only shows strikes, and drops the dips.']], 'Equal area keeps crowding fair, all over the net.'],
			['Can you average strikes of 350, 000 and 010 with a calculator?', 'No, you’d get 120', [['Yes: it’s 000', 'That’s the right answer, but the calculator gives (350 + 0 + 10) ÷ 3 = 120.'], ['Yes, if you round first', 'Rounding doesn’t help. The numbers go round past north.'], ['No, you’d get 180', 'Add them up and divide by three.']], 'Directions go round in a circle, so numbers either side of north don’t average. Average the poles.'],
			['Forty readings are from one ledge, and ten are from the rest of the hill. What’s wrong with one contoured net of all fifty?', 'The ledge swamps the rest', [['Fifty is too few', 'It’s enough. The trouble is where they’re from.'], ['Nothing, more is better', 'The peak shows where you stood, not what the hill does.'], ['Contours need a hundred', 'There’s no such rule.']], 'A peak can mean “common” or “easy to reach”. Take a few at each stop.'],
		]) },
		{ id: 'untilt', name: 'Lay the beds flat', lesson: 'flat', make(random) {
			const bed = { strike: between(random, 0, 315, 45), dip: between(random, 25, 70) }, now = anyOf(random, [-40, -30, -20, -10, 10, 20, 30, 40].map(by => bed.dip + by).filter(now => now >= 5 && now <= 85)), left = now - bed.dip, right = Math.abs(left), write = ([dip, way]) => `${dip}° towards ${three(way)}`, dir = dipDirection(bed), ways = left >= 0 ? dir : dir + 180;
			const far = (a, b) => a[0] === b[0] && Math.abs(around(a[1]) - around(b[1])) < 1 ? 0 : 90;
			return { ask: `Beds are ${planeText(bed)}. A vein in them strikes the same way, and dips ${now}° towards ${three(dir)}. How did the vein lie before the beds were tilted?`,
				choices: choices(random, [right, ways], [[[right, ways + 180], left >= 0 ? 'It’s steeper than the beds, so it still dips the same way once they’re flat.' : 'It’s gentler than the beds, so it ends up dipping the other way.'], [[now, dir], 'That’s how it lies now. Everything turns with the beds.'], [[bed.dip, dir], 'That’s the beds. They go flat.'], [[Math.min(90, now + bed.dip), dir], 'Take the beds’ dip off. Don’t add it.']], far, 1, write),
				worked: `Turning the beds flat takes ${bed.dip}° off everything that way: ${now} − ${bed.dip} = ${String(left).replace('-', '−')}.${left < 0 ? ' Below zero means it dipped the other way.' : ''} So it was ${write([right, ways])}.` };
		} },

		// ── Core ──
		{ id: 'gamma', name: 'A line in core', lesson: 'gamma', make(random) {
			const alpha = between(random, 25, 65), gamma = anyOf(random, [0, 90, 30, 45, 60]), right = Geometry.angleBetween(lineVector(Geometry.lineInCore({ trend: 0, plunge: 60 }, alpha, 40, gamma)), lineVector({ trend: 0, plunge: 60 }));
			return { ask: `Scratches lie on a plane with alpha ${alpha}°. Their gamma is ${gamma}°. What’s the angle between the scratches and the core’s axis?`, figure: { ellipse: { alpha, gamma } },
				choices: degrees(random, right, [[alpha, 'That’s the long axis of the ellipse, where gamma is 0.'], [90, 'That’s only when gamma is 90: straight across.'], [gamma, 'Gamma is measured in the plane, not from the core.'], [90 - alpha, 'That’s from the core’s cross-section, not its axis.'], [right - 14, 'That’s too small.'], [right + 12, 'That’s too big.']]),
				worked: gamma === 0 ? 'At gamma 0, the line is the ellipse’s long axis, so the angle is alpha.' : gamma === 90 ? 'At gamma 90, the line goes straight across the core, square to its axis.' : `cos(angle) = cos(${alpha}) × cos(${gamma}), which gives ${whole(right)}°. It’s always between alpha and 90.` };
		} },
		{ id: 'tworings', name: 'Two holes, no line', lesson: 'rings', make(random) {
			let plane, holes, alphas;
			do { plane = randomPlane(random, 30, 80); const first = between(random, 0, 330, 30); holes = [{ trend: first, plunge: 60 }, { trend: around(first + anyOf(random, [90, 120, 270])), plunge: 60 }]; alphas = holes.map(hole => whole(coreFromPlane(hole, plane).alpha)); } while (alphas.some(alpha => alpha < 15 || alpha > 80));
			const off = other => Math.max(...holes.map((hole, i) => Math.abs(coreFromPlane(hole, other).alpha - alphas[i]))), wrong = []; for (let i = 0; i < 400 && wrong.length < 3; i++) { const other = randomPlane(random, 30, 80), misses = holes.map((hole, j) => Math.abs(coreFromPlane(hole, other).alpha - alphas[j])); if (off(other) > 15 && angleOfPlanes(other, plane) > 25 && wrong.every(([one]) => angleOfPlanes(one, other) > 15)) { const bad = misses[0] > misses[1] ? 0 : 1; wrong.push([other, `In the ${bad ? 'second' : 'first'} hole, that would have an alpha of ${whole(coreFromPlane(holes[bad], other).alpha)}°.`]); } }
			return { ask: `Hole 1 goes towards ${three(holes[0].trend)} at 60°, and cuts a vein at alpha ${alphas[0]}°. Hole 2 goes towards ${three(holes[1].trend)} at 60°, and cuts it at alpha ${alphas[1]}°. Which plane fits both? Its pole has to be on both rings.`, figure: { net: { cones: holes.map((hole, i) => ({ hole, alpha: alphas[i] })), lines: holes } },
				choices: planes(random, plane, wrong), worked: `The pole to ${planeText(plane)} is ${lineText(pole(plane))}, where the rings cross. Other crossings fit too, so a third hole would settle it.`, after: { net: { cones: holes.map((hole, i) => ({ hole, alpha: alphas[i] })), lines: holes, poles: [pole(plane)] } } };
		} },
		{ id: 'bias', name: 'What the core missed', lesson: 'bias', make(random) {
			const alpha = anyOf(random, [15, 20, 30, 40, 50, 60]), along = anyOf(random, [1, 2, 3, 4, 5]), right = along * sin(alpha), write = value => `${say(value, 2)} m`;
			return { ask: `One set of joints turns up every ${along} m in the core, at an alpha of ${alpha}°. How far apart are they really?`,
				choices: exact(random, right, [[along, 'That’s along the core. They’re closer than that, because the hole cuts them at a slant.'], [along / sin(alpha), 'They can’t be farther apart than they look in the core.'], [along * Geometry.cos(alpha), 'That’s cosine. Alpha is from the core’s axis, so it’s sine.'], [right * 1.5, 'That’s too far.'], [right * 0.6, 'That’s too close.']], write),
				worked: `${along} × sin(${alpha}) = ${write(right)}.` };
		} },

		// ── Stress and strain ──
		{ id: 'ellipse', name: 'Read the strain', lesson: 'strain', make: random => asked(random, [
			['Round pebbles are now three times as long as they’re wide, all pointing north. What does that show?', 'The rock was stretched north–south', [['The hardest push was north–south', 'They got longer that way, so it wasn’t squeezed that way.'], ['A river left them like that', 'A river can line pebbles up, but it doesn’t make them all the same stretched shape.'], ['The rock turned', 'You can’t tell that from their shape.']], 'The long side of the oval is the direction it was stretched.'],
			['Which of these is strain?', 'A pebble that’s now flat', [['A push of 50 MPa', 'That’s stress.'], ['The weight of the rock above', 'That’s stress.'], ['Water pressure in a crack', 'That’s stress too.']], 'Strain is a change of shape. Stress is the push.'],
			['A square becomes a rectangle, and its corners are still square. What kind of strain?', 'Squashed, with no turning: pure shear', [['Sheared: simple shear', 'That would lean the square over.'], ['No strain', 'Its shape changed, so there was strain.'], ['It only turned', 'Then it would still be a square.']], 'In pure shear, the squashed and stretched directions don’t turn.'],
			['In one outcrop, east–west veins are folded, and north–south ones are pulled apart. Which way was it squeezed?', 'East–west', [['North–south', 'Veins that run north–south were stretched.'], ['Both ways', 'Then neither set would be pulled apart.'], ['From above', 'That wouldn’t fold one set and stretch the other.']], 'Whatever lies along the squeeze gets folded. Whatever lies along the stretch gets pulled apart.'],
			['Where in a strained rock do veins open?', 'Square to the longest stretch', [['Along the longest stretch', 'Cracks open against the stretch, so they lie across it.'], ['Square to the shortest side', 'That’s along the stretch.'], ['Anywhere at all', 'They have a favourite direction.']], 'Pull a thing, and it cracks across.'],
			['Cleavage formed at the same time as the strain. How does it lie?', 'Square to the squeeze', [['Along the squeeze', 'That’s how veins lie.'], ['Always vertical', 'Only if the squeeze was level.'], ['Along the bedding', 'It often crosses the bedding.']], 'Flat grains turn, and grow, across the squeeze.'],
		]) },
		{ id: 'mohr', name: 'Read the circle', lesson: 'mohr', make(random) {
			const least = between(random, 10, 40, 5), most = least + between(random, 40, 120, 20), isTop = random() < 0.5, right = isTop ? (most - least) / 2 : (most + least) / 2, write = value => `${whole(value)} MPa`;
			return { ask: `The hardest push is ${most} MPa, and the weakest is ${least} MPa. ${isTop ? 'What’s the most that any surface can be pushed sideways? It’s the top of the circle.' : 'How hard is a surface clamped, at 45° to the hardest push? It’s the middle of the circle.'}`, figure: { mohr: { most, least, mu: 0.6, grip: 40, angle: 45 } },
				choices: exact(random, right, [[isTop ? most - least : (most - least) / 2, isTop ? 'That’s the whole width of the circle. Its top is half that.' : 'That’s its radius: how hard it’s pushed sideways.'], [isTop ? (most + least) / 2 : most, isTop ? 'That’s the middle, across. You want how high it goes.' : 'Only a surface square to it feels the hardest push in full.'], [isTop ? most : least, isTop ? 'No surface is pushed sideways that hard.' : 'Only a surface along the hardest push feels just the weakest.'], [right * 1.5, 'Too much. Read it off the circle.'], [right * 0.7, 'Too little. Read it off the circle.']], write),
				worked: isTop ? `Half the difference: (${most} − ${least}) ÷ 2 = ${write(right)}.` : `Halfway between them: (${most} + ${least}) ÷ 2 = ${write(right)}.` };
		} },
		{ id: 'pore', name: 'Add water', lesson: 'mohr', make(random) {
			const normal = between(random, 40, 120, 10), water = between(random, 10, normal - 20, 10), mu = 0.6, right = mu * (normal - water), write = value => `${whole(value)} MPa`;
			return { ask: `A fault is clamped at ${normal} MPa. The water in it is at ${water} MPa, and its friction is 0.6. How hard does it have to be pushed sideways before it slides?`,
				choices: exact(random, right, [[mu * normal, 'That’s with no water. The water holds part of the load.'], [mu * (normal + water), 'Water takes away from the clamping. It doesn’t add to it.'], [normal - water, 'That’s how hard it’s still clamped. Multiply by the friction.'], [mu * water, 'That’s the friction times the water alone.'], [right * 1.4, 'That’s too much.']], write),
				worked: `The rock itself is clamped at ${normal} − ${water} = ${normal - water} MPa. Times 0.6, that’s ${write(right)}.` };
		} },
		{ id: 'brittle', name: 'Snap or flow?', lesson: 'crust', make: random => asked(random, [
			['A granite was sheared at 200 °C. What would you expect?', 'Crushed and broken rock', [['Ribbons of quartz', 'Quartz needs about 300 °C to flow.'], ['Feldspar that flowed', 'That takes about 450 °C.'], ['Melted rock', 'Not at 200 °C, unless it slid fast enough to melt itself.']], 'It’s too cool for even quartz to flow, so it breaks.'],
			['Quartz flowed, and feldspar cracked. About how hot was it?', 'About 350 to 450 °C', [['About 100 °C', 'Both would crack.'], ['About 700 °C', 'Both would flow.'], ['There’s no telling', 'These two are a good thermometer.']], 'Quartz lets go first, then feldspar about 100° hotter.'],
			['The same rock is pulled a thousand times faster. What’s it more likely to do?', 'Break', [['Flow', 'It needs time to flow.'], ['Neither, speed doesn’t matter', 'It matters a lot. Think of silly putty.'], ['Melt', 'Only if it slides fast on a crack.']], 'Flowing takes time. Rush it, and it snaps.'],
			['Crushed rock cuts across a mylonite. What’s the simplest story?', 'The zone moved while deep, then again once it was shallow', [['It moved while shallow, then deep', 'Then the crushed rock would have been smeared out.'], ['It all happened at once', 'They need different depths.'], ['Two different faults', 'It’s usually the same one, used again.']], 'As land wears down, deep rock rises and cools. If the zone moves again, it breaks.'],
			['Where in the crust is rock strongest?', 'Near the change from breaking to flowing', [['At the surface', 'It’s hardly clamped there, so it breaks easily.'], ['At the bottom', 'It’s hot there, so it flows easily.'], ['It’s the same all the way down', 'It gets stronger to about 10 or 15 km, then weaker.']], 'Down to there, more clamping makes it stronger. Below, heat makes it weaker.'],
			['A hot region has 40 °C for each km of depth. Compared with a cold one, where does rock start to flow?', 'Shallower', [['Deeper', 'It reaches 300 °C sooner.'], ['At the same depth', 'It’s heat that counts, and that comes sooner.'], ['It never flows', 'It flows wherever it’s hot enough.']], 'At 40 °C a km, you’re at 300 °C in about 7 km. At 20, it takes about 15.'],
		]) },
		{ id: 'joints', name: 'Which joints are older?', lesson: 'joints', make(random) {
			const older = anyOf(random, ['across', 'up']), NAMES = { across: 'The ones running side to side', up: 'The ones running up and down', same: 'They’re the same age' };
			return { ask: 'Two sets of joints on a flat outcrop. Which set is older?', figure: { abut: { older } }, choices: words(random, NAMES[older], [[NAMES[older === 'across' ? 'up' : 'across'], 'Those stop when they reach the others. A crack can’t cross a gap that’s already there.'], [NAMES.same, 'Then each set would stop at the other about as often.']]), worked: `${NAMES[older]} go straight through, and the others stop at them. So they were there first.` };
		} },

		// ── Faults ──
		{ id: 'slip', name: 'How far did it move?', lesson: 'slip', make(random) {
			const dip = anyOf(random, [30, 45, 60, 70]), rake = anyOf(random, [90, 90, 30, 45, 60]), up = between(random, 20, 200, 10), along = up / sin(dip), right = along / sin(rake), write = value => `${whole(value)} m`;
			return { ask: `A fault dips ${dip}°. A flat bed is ${up} m higher on one side of it, and the scratches rake ${rake}°. How far did it slide?`,
				choices: exact(random, right, [[up, 'That’s only the up-and-down part: the throw.'], ...(rake === 90 ? [] : [[along, 'That’s as if it slid straight down the dip. The scratches say it went at an angle.']]), [up * sin(dip), 'It slid farther than the throw, not less. Divide by the sine.'], [up / Geometry.cos(dip), 'That’s cosine. The throw is the slip times the sine of the dip.'], [right * 1.5, 'That’s too far.'], [right * 0.7, 'Not far enough.']], write),
				worked: `Up the fault: ${up} ÷ sin(${dip}) = ${write(along)}. ${rake === 90 ? 'The scratches go straight down the dip, so that’s all of it.' : `The scratches are at ${rake}°, so ÷ sin(${rake}) = ${write(right)}.`}` };
		} },
		{ id: 'repeat', name: 'Missing, or there twice', lesson: 'repeat', make(random) {
			const from = anyOf(random, [0, 1]), kind = anyOf(random, ['normal', 'reverse', 'fold']), all = 'ABCDEFG', list = kind === 'normal' ? [0, 1, 4, 5] : kind === 'reverse' ? [0, 1, 2, 1, 2, 3] : [0, 1, 2, 1, 0], NAMES = { normal: 'A normal fault', reverse: 'A reverse fault', fold: 'A fold', none: 'Nothing: that’s the usual order' };
			const why = { normal: 'That leaves beds out.', reverse: 'That repeats beds in the same order.', fold: 'That repeats beds in reverse order.', none: 'The usual order here is A, B, C, D, E, F, G, going down.' };
			return { ask: `Going down, the beds should be A, B, C, D, E, F, G. A vertical hole goes through ${list.map(i => all[i + from]).join(', ')}. What did it cross?`, choices: words(random, NAMES[kind], mixed(random, Object.keys(NAMES).filter(other => other !== kind)).map(other => [NAMES[other], why[other]])),
				worked: { normal: `${all[2 + from]} and ${all[3 + from]} are missing, so a normal fault dropped the upper part past them.`, reverse: `${all[1 + from]} and ${all[2 + from]} come twice, in the same order, so a reverse fault stacked them.`, fold: 'They come again in reverse, so the hole crossed a hinge.' }[kind], ...(kind === 'fold' ? {} : { after: { holed: { kind } } }) };
		} },
		{ id: 'steps', name: 'Steps on a fault', lesson: 'signs', make(random) {
			const toRight = random() < 0.5, right = toRight ? 'Right' : 'Left', wrong = toRight ? 'Left' : 'Right';
			return { ask: 'This is a fault’s surface from the side, with fibres grown on it. Which way did the missing side go?', figure: { steps: { toRight, plain: true } }, choices: words(random, right, [[wrong, 'It would have had to climb the steps. The gaps where fibres grow open behind each bump.'], ['You can’t tell', 'You can, from grown fibres. It’s broken steps that you can’t trust.']]), worked: `The steps go down to the ${right.toLowerCase()}, and so did the missing side.`, after: { steps: { toRight } } };
		} },
		{ id: 'thrust', name: 'Thrusts', lesson: 'ramps', make(random) {
			if (random() < 0.4) { const now = between(random, 4, 12, 1), was = now + between(random, 1, 6, 1), right = (was - now) / was * 100, write = value => `${whole(value)}%`; return { ask: `On a section ${now} km wide, one bed is ${was} km long, along all its bends and repeats. How much was it shortened?`, choices: exact(random, right, [[(was - now) / now * 100, 'Divide by how long it was to begin with, not by how wide it is now.'], [now / was * 100, 'That’s how much is left.'], [right * 1.5, 'That’s too much.'], [right * 0.6, 'That’s too little.']], write), worked: `It lost ${was - now} km out of ${was}: ${write(right)}.` }; }
			return asked(random, [
				['A thrust runs along shale, then cuts up through limestone. What’s the part in the limestone called?', 'A ramp', [['A flat', 'That’s the part along the shale.'], ['A graben', 'That’s a dropped block between normal faults.'], ['A jog', 'That’s a bend in a sideways fault.']], 'It climbs through stiff beds on ramps, and runs along weak ones on flats.'],
				['You drill a fold in a thrust belt, and there’s no fold below a flat fault. Why?', 'The fold grew over a ramp, and stops at the thrust', [['The fold’s been worn away', 'Not from underneath.'], ['The hole missed', 'Then you’d see it in the next one. This happens every time.'], ['The fault’s older than the fold', 'It’s the fault that made the fold.']], 'Beds bend to climb a ramp. Below the thrust, nothing had to bend.'],
				['On your section, one bed is 8 km long, and the bed under it is 11 km. What’s that telling you?', 'The section’s wrong somewhere, or a fault runs between them', [['The lower bed was stretched', 'It might be, but then it’d be thinner. Check the drawing first.'], ['Nothing, beds vary', 'They were laid down side by side, so they started out the same length.'], ['The upper bed’s older', 'Length has nothing to do with age.']], 'Pull them flat, and they should match.'],
				['Which usually forms last, in a stack of thrusts?', 'The one farthest forward', [['The one at the back', 'New ones usually break out in front, and carry the old ones along.'], ['The steepest one', 'Often that’s an old one, tilted by those below.'], ['They all form together', 'They go one at a time, more or less.']], 'It’s like snow in front of a plow.'],
				['What’s a duplex?', 'Slices stacked between a lower and an upper thrust', [['Two thrusts side by side', 'It’s what’s between them that counts.'], ['A fold with two hinges', 'That’s a box fold.'], ['A bed that’s twice as thick as it should be', 'It can look like that, but it’s because it’s stacked.']], 'The same beds, over and over, with a floor and a roof.'],
			]);
		} },
		{ id: 'rift', name: 'Pulled apart', lesson: 'rifts', make: random => asked(random, [
			['Beds in a road cut dip 20° west, then stop at a fault you can’t get to. It’s a stretched area. Which way does the fault likely dip?', 'East', [['West', 'Beds dip towards a normal fault, which dips back at them.'], ['It’s flat', 'It may be, deep down. Near the surface it’s steep.'], ['There’s no way to guess', 'It’s a guess, but a good one.']], 'Beds on the dropped side sag back, and dip towards the fault. So they dip opposite ways.'],
			['A sandstone is 40 m thick, and 120 m thick beside a normal fault. What does that tell you?', 'The fault moved while the sand was coming in', [['The fault’s much younger than the sand', 'Then it’d be 40 m on both sides.'], ['A thrust stacked it', 'Look for repeats before you say that. Normal faults don’t stack.'], ['The sand was squeezed', 'It’s thicker because there was more room.']], 'The dropping side made room, and sand filled it.'],
			['What’s a block that’s been left standing between two normal faults?', 'A horst', [['A graben', 'That’s the block that dropped.'], ['A duplex', 'That’s a stack of thrust slices.'], ['A ramp', 'That’s part of a thrust, or the ground between two normal faults.']], 'Horst is high, graben is in the ground.'],
			['Where along a line of normal faults is the rock most broken?', 'Where one dies out and the next takes over', [['In the middle of the longest one', 'It moved most there, but on one clean surface.'], ['Far from all of them', 'Hardly anything happened there.'], ['It’s the same everywhere', 'Overlaps are much worse.']], 'The overlap has to bend and crack to hand the movement over. Water likes it there.'],
			['Thick rift sediment now sits high, on the upper side of a steep reverse fault. What happened?', 'A normal fault was pushed back up', [['A reverse fault made a basin', 'Sediment piles up in low places. This one’s high now.'], ['The sediment was laid on a hill', 'It wouldn’t be thicker there.'], ['Ice moved it', 'Not a whole basin.']], 'It’s called inversion. The basin filled while it was low, then got shoved up.'],
			['A normal fault dips 60° at the surface, and 20° at 5 km. What’s that shape called?', 'Listric', [['A ramp', 'That’s where a thrust climbs.'], ['A flower', 'That’s faults spreading up from a sideways one.'], ['A jog', 'That’s a bend sideways.']], 'Listric means shaped like a spoon or shovel.'],
		]) },
		{ id: 'riedel', name: 'Fault strain', lesson: 'sideways', make(random) {
			const big = between(random, 0, 175), isRight = random() < 0.5, all = Forces.beside(big, isRight), one = anyOf(random, all), other = Forces.beside(big, !isRight).find(({ id }) => id === one.id), line = value => around(value) % 180, near = (a, b) => { const off = Math.abs(a - b) % 180; return Math.min(off, 180 - off); };
			return { ask: `A ${isRight ? 'right' : 'left'}-lateral fault strikes ${three(big)}. Which way should its ${{ R: 'R shears', R2: 'R′ shears', P: 'P shears', T: 'open veins', F: 'folds' }[one.id]} run?`,
				choices: choices(random, line(one.strike), [[line(other.strike), `That would be beside a ${isRight ? 'left' : 'right'}-lateral fault. Turn the other way from its strike.`], [line(big), 'That’s along the big fault itself.'], [line(one.strike + 90), 'That’s square to where they should be.'], ...all.filter(({ id }) => id !== one.id).map(({ name, strike }) => [line(strike), `That’s the ${name.replace(/^[A-Z](?=[a-z])/, first => first.toLowerCase())}.`])], near, 8, three),
				worked: `${one.name} start about ${Math.abs(one.turn)}° ${(one.turn > 0) === isRight ? 'clockwise' : 'anticlockwise'} from a ${isRight ? 'right' : 'left'}-lateral fault: ${three(line(one.strike))}.`, after: { riedel: { isRight, picked: one.id } } };
		} },
		{ id: 'reuse', name: 'Will it move again?', lesson: 'again', make(random) {
			const list = mixed(random, [30, anyOf(random, [10, 50]), anyOf(random, [70, 80])]), isBest = random() < 0.5, hard = angle => Forces.restart(0.6, angle), sorted = [...list].sort((a, b) => hard(a) - hard(b) || a - b), right = isBest ? sorted[0] : sorted.at(-1), write = angle => `The one at ${angle}°`;
			return { ask: `Three old faults, ${[...list].sort((a, b) => a - b).join('°, ')}° from the hardest push. All are ordinary rock, and dry. Which is ${isBest ? 'easiest to move again' : 'hardest to move again'}?`,
				choices: words(random, write(right), list.filter(angle => angle !== right).map(angle => [write(angle), isBest ? angle > 59 ? 'That’s past 60°, so it’s locked.' : 'It would move, but it’s not the best angle.' : 'It’s below 60°, so it can still move.'])),
				worked: 'About 30° from the push is best. It gets harder on either side, and past about 60° it’s locked.', after: { angled: { angle: right } } };
		} },
		{ id: 'faultrock', name: 'Name the fault rock', lesson: 'rocks', make(random) { const made = which(random, Facts.FAULT_ROCKS, { ask: ({ what }) => `What’s this called: ${what}?`, why: ({ name, what }) => `${name} is ${what}.`, worked: ({ name, where, clue }) => `${name}. ${where}. ${clue}.` }); return made; } },

		// ── Shear zones ──
		{ id: 'fabric', name: 'Sheets, lines or both', lesson: 'fabric', make: random => asked(random, [
			['A rock splits into pencils, with no flat sheets. What happened to it?', 'It was stretched one way', [['It was squashed flat', 'That makes sheets.'], ['It was never strained', 'Then it’d have no fabric.'], ['It was folded once', 'That alone doesn’t make pencils of stretched grains.']], 'All line and no sheet means it was drawn out, like toffee.'],
			['A shear zone’s stretching lineation goes straight down its dip. How did it mostly move?', 'Up or down', [['Sideways', 'Then the line would be level.'], ['Straight apart', 'That doesn’t make a stretching line.'], ['It didn’t move', 'It was stretched, so it did.']], 'The line follows the movement.'],
			['Which of these lines does NOT show which way a shear zone moved?', 'Where bedding and cleavage cross', [['Stretched pebbles', 'They’re drawn out along the movement.'], ['Streaks of mica', 'They lie along the movement.'], ['Needles all lined up', 'They usually line up along the movement.']], 'That line is parallel to a fold’s axis. It isn’t a stretch.'],
			['A stretching line plunges 50° northwest, on a zone dipping 55° northwest. The clues say top to the southeast. What kind of movement?', 'Reverse: the top went up', [['Normal: the top went down', 'It dips northwest, so going southeast is uphill.'], ['Right-lateral', 'The line’s nearly down the dip, so it hardly went sideways.'], ['Left-lateral', 'The line’s nearly down the dip, so it hardly went sideways.']], 'The upper side went up the slope, so it’s reverse.'],
			['The poles to a rock’s sheets make one tight cluster, and there’s no line. What’s that?', 'Squashed flat', [['Stretched like a rod', 'Then the poles would spread into a band.'], ['Folded', 'That spreads them into a band too.'], ['Undeformed', 'It has sheets, so it was deformed.']], 'Sheets and no line means it was flattened evenly.'],
		]) },
		{ id: 'cut', name: 'Look at the right face', lesson: 'fabric', make: random => asked(random, [
			['Where do you look for which way a shear zone moved?', 'Along the line, and square to the sheets', [['Along the line, and flat on the sheets', 'You see the line there, but not which way it went.'], ['Square to the line', 'Everything looks even from the end.'], ['Any clean face', 'Most faces will mislead you.']], 'The movement only shows on the face that holds it.'],
			['On a face square to the stretching line, all the grains look round and even. What does it mean?', 'You’re on the wrong face', [['There was no movement', 'You can’t see it from here. Turn the rock.'], ['It was squashed', 'You can’t say that from this face.'], ['It’s not a shear zone', 'Look along the line before you decide.']], 'It’s like looking at pencils end on.'],
			['Your core cuts a flat-lying shear zone, whose line runs north. How should you cut the core to see the clues?', 'Along the core, in a north–south plane', [['Along the core, in an east–west plane', 'That’s square to the line.'], ['Straight across', 'That’s along the sheets.'], ['It makes no difference', 'It’s the only thing that makes a difference.']], 'The cut has to hold the line, and go down through the sheets.'],
			['“Top to the right.” What’s wrong with that, in a report?', 'It depends which way you were looking', [['Nothing', 'Walk round the outcrop, and it’s left.'], ['It should say “dextral”', 'That’s for sideways movement, on a map.'], ['It should give an angle', 'It needs a compass direction first.']], 'Say “top to the northwest”.'],
			['Eleven grains say top east, and nine say top west. What’s the best answer?', 'Mostly squashed, with little shear', [['Top east', 'That’s nearly even. It’s not a vote.'], ['Top west', 'There are fewer of those.'], ['The clues don’t work', 'They work. They’re saying that it wasn’t sheared much.']], 'A strong shear gives you 18 out of 20.'],
		]) },
		{ id: 'grains', name: 'Tails and bands', lesson: 'grains', make(random) {
			const kind = anyOf(random, ['sigma', 'bands', 'delta']), toRight = random() < 0.5, right = toRight ? 'right' : 'left', wrong = toRight ? 'left' : 'right', say = way => `The top went ${way}`;
			return { ask: { sigma: 'A hard grain with tails, in a shear zone. Which way did it move?', delta: 'A grain that rolled, and wound up its tails. Which way did it move?', bands: 'Shear bands (straight) cutting foliation (thin). Which way did it move?' }[kind], figure: { clast: { kind, toRight, plain: true } },
				choices: words(random, say(right), [[say(wrong), { sigma: 'The higher tail is on the side the top went to.', delta: 'Roll the grain with your hand along its top. The tails trail behind.', bands: 'The bands cut down towards the way the top went.' }[kind]], ['Neither: it was only squashed', 'Then it’d look the same on both sides.']]),
				worked: { sigma: `The tail on the ${right} is higher, so the top went ${right}.`, delta: `It rolled ${toRight ? 'clockwise' : 'anticlockwise'}, so the top went ${right}.`, bands: `The bands cut down to the ${right}, and pull the foliation that way.` }[kind], after: { clast: { kind, toRight } } };
		} },

		// ── Folds ──
		{ id: 'tight', name: 'How tight is it?', lesson: 'tight', make(random) {
			let one, two, between180; const isOver = random() < 0.25; do { one = between(random, 10, 85); two = isOver ? between(random, 30, 85) : between(random, 10, 85); between180 = isOver ? Math.abs(two - one) : 180 - one - two; } while (between180 < 12 || [30, 70, 120].some(edge => Math.abs(edge - between180) < 4) || (isOver && one > two - 12));
			const name = Facts.called(Facts.TIGHT, between180), write = value => `${Facts.called(Facts.TIGHT, value)}: ${value}°`, wrong = [[isOver ? 180 - one - two : Math.abs(one - two), isOver ? 'One limb’s upside down, so both dip the same way. Take one dip from the other.' : 'They dip opposite ways, so take both from 180.'], [one + two, 'That’s how far the bed turned. The angle between the limbs is what’s left of 180.'], [180 - one, 'Take both dips off.'], [180 - two, 'Take both dips off.'], [between180 / 2, 'That’s only from one limb to the middle.'], [two, 'That’s one limb’s dip, not the angle between them.']].filter(([value]) => value > 2 && value < 180);
			return { ask: isOver ? `One limb dips ${one}° west, the right way up. The other dips ${two}° west, and it’s upside down. How tight is the fold?` : `One limb dips ${one}° east, and the other ${two}° west, both the right way up. How tight is the fold?`, choices: words(random, write(between180), wrong.map(([value, why]) => [write(value), why])),
				worked: isOver ? `Both dip west, so the angle between them is ${two} − ${one} = ${between180}°. That’s ${name.toLowerCase()}.` : `180 − ${one} − ${two} = ${between180}°. That’s ${name.toLowerCase()}.` };
		} },
		{ id: 'buckle', name: 'Thick beds, big folds', lesson: 'why', make(random) {
			const thin = anyOf(random, [5, 10, 20, 25]), times = anyOf(random, [2, 3, 4, 5, 10]), apart = anyOf(random, [8, 10, 12]) * thin, isBig = random() < 0.5, right = isBig ? apart * times : apart, write = value => value >= 100 ? `${say(value / 100, 3)} m` : `${say(value, 3)} cm`, [known, wanted] = isBig ? [thin, thin * times] : [thin * times, thin], seen = isBig ? apart : apart * times;
			return { ask: `In one mudstone, a sandstone ${write(known)} thick has folds ${write(seen)} apart. About how far apart are the folds in one ${write(wanted)} thick?`, choices: exact(random, right, [[seen, 'Then thickness wouldn’t matter, and it’s what matters most.'], [isBig ? seen / times : seen * times, 'It goes the other way: thicker beds make bigger folds.'], [isBig ? seen * Math.sqrt(times) : seen / Math.sqrt(times), 'It’s in step with the thickness, not its square root.'], [right * 1.6, 'Too far apart.'], [right * 0.6, 'That’s too close.']], write),
				worked: `${isBig ? `It’s ${times} times as thick, so the folds are ${times} times as far apart` : `It’s ${times} times thinner, so the folds are ${times} times closer`}: ${write(right)}.` };
		} },
		{ id: 'small', name: 'S, Z or M?', lesson: 'small', make(random) {
			const spot = anyOf(random, [28, 72, 50, 28, 72, 24, 76]), { shape } = Figures.smallShape(spot), NAMES = { S: 'An S fold: the arch is to the left', Z: 'A Z fold: the arch is to the right', M: 'An M fold: you’re at the hinge' };
			const why = { S: 'Trace it from one end to the other: long side, short side, long side. That’s not an S.', Z: 'Trace it from one end to the other: long side, short side, long side. That’s not a Z.', M: 'An M is even. Here, one side is much longer than the other.' };
			return { ask: 'Looking down the plunge. What’s in the lens, and what does it say?', figure: { parasitic: { at: spot, plain: true } }, choices: words(random, NAMES[shape], Object.keys(NAMES).filter(other => other !== shape).map(other => [NAMES[other], shape === 'M' ? 'It’s even on both sides, so it’s at the hinge.' : why[other]])), worked: shape === 'M' ? 'Both sides are the same, so it’s an M, right at the hinge.' : `Long, short, long: it’s ${shape === 'S' ? 'an S' : 'a Z'}. Looking down the plunge, the arch is to the ${shape === 'S' ? 'left' : 'right'}.`, after: { parasitic: { at: spot } } };
		} },
		{ id: 'refold', name: 'Folded twice', lesson: 'twice', make(random) {
			if (random() < 0.5) { const kind = between(random, 1, 3, 1), NAMES = { 1: 'Two upright foldings, at right angles', 2: 'Folds that lay over, then folds across them', 3: 'Two foldings with the same axis' }, why = { 1: 'That makes rings: domes and basins.', 2: 'That makes mushrooms and crescents.', 3: 'That makes hooks.' }; return { ask: 'This is a map of rock that was folded twice. How?', figure: { refold: { kind, much: 0.7 + random() * 0.3 } }, choices: words(random, NAMES[kind], [1, 2, 3].filter(other => other !== kind).map(other => [NAMES[other], why[other]])), worked: why[kind] }; }
			return asked(random, [
				['What’s the best proof that rock was folded twice?', 'A cleavage that’s been folded', [['Very tight folds', 'One strong squeeze can do that.'], ['Folds of two sizes', 'Small folds form on big ones at the same time.'], ['Steep beds', 'One folding can do that.']], 'Cleavage forms flat. If it’s bent, something came later.'],
				['On one map, F2 axial surfaces all strike about 030. What would you expect of F1’s?', 'They’d be bent round by F2', [['They’d all strike 030 too', 'Only if both came from the same push.'], ['They’d be gone', 'They’re still there, only folded.'], ['They’d all be flat', 'Nothing says so.']], 'The last folding leaves its own axial surfaces straight, and bends all the earlier ones.'],
				['Bedding poles from a whole map won’t sit on one curve. What should you try first?', 'Splitting the map into smaller areas', [['Drawing the best curve anyway', 'It’d describe nothing real.'], ['Throwing out the ones that don’t fit', 'They may be the ones that matter.'], ['Using an equal-angle net', 'That won’t change what they do.']], 'Each small area may have one clean fold. How they differ shows you the other one.'],
			]);
		} },
		{ id: 'order', name: 'Put it in order', lesson: 'order', make: random => asked(random, [
			['A dyke cuts a folded bed, and isn’t folded itself. It’s 1,850 million years old. How old is the folding?', 'Older than 1,850 million years', [['Younger than 1,850 million years', 'Then the dyke would be folded too.'], ['Exactly 1,850 million years', 'The dyke came later, and you can’t say how much later.'], ['You can’t say anything', 'You can: it was over before the dyke came.']], 'Whatever cuts is younger.'],
			['A vein is folded, and a second vein cuts straight across the folds. What’s the order?', 'First vein, folding, second vein', [['Folding, first vein, second vein', 'The first vein is bent, so it was there already.'], ['Second vein, folding, first vein', 'The second one isn’t bent, so it came after.'], ['Both veins, then folding', 'Then both would be folded.']], 'Bent is older. Cutting is younger.'],
			['What does S2 mean?', 'The second foliation to form', [['The second bed up', 'Beds are S0, all of them.'], ['The second fold', 'That’s F2.'], ['The second fault', 'Faults don’t get an S.']], 'S is for surface, numbered in the order they formed.'],
			['S1 is bent around a fold. Which fold is it?', 'F2, or later', [['F1', 'S1 formed along the middle of F1, so F1 can’t bend it.'], ['F0', 'There’s no such thing.'], ['It can’t happen', 'It’s common in old rock.']], 'It takes a later fold to bend S1.'],
			['Gold veins cut the cleavage, but are gently folded by the same folds. When did they form?', 'While the folding was going on', [['Before the folding', 'Then the cleavage would cut them.'], ['Long after', 'Then they wouldn’t be folded at all.'], ['When the beds were laid down', 'There was no cleavage to cut then.']], 'They came late enough to cut the cleavage, and early enough to be bent a bit.'],
			['A fault shifts an old bed by 80 m, and a young bed above it by 20 m. What happened?', 'It moved 60 m, the young bed was laid down, and then it moved 20 m', [['It moved 100 m in all', 'The old bed shows all the movement: 80 m.'], ['The young bed resisted', 'Beds don’t slow a fault down like that.'], ['It moved 80 m at once', 'Then both would be shifted the same.']], 'The young bed only saw the last 20 m.'],
		]) },
		{ id: 'crossed', name: 'Which vein came first?', lesson: 'order', make(random) {
			const first = anyOf(random, ['a', 'b']), older = first.toUpperCase(), younger = first === 'a' ? 'B' : 'A';
			return { ask: 'Two veins cross. Which is older?', figure: { crossed: { first } }, choices: words(random, `Vein ${older}`, [[`Vein ${younger}`, 'It runs straight through the other one, and shifts it. So it came later.'], ['They’re the same age', 'Then neither would be cut.']]), worked: `Vein ${younger} goes straight through, and vein ${older} is cut and shifted by it. So ${older} is older.` };
		} },

		// ── Veins and ore ──
		{ id: 'boudins', name: 'Boudinage', lesson: 'boudins', make: random => asked(random, [
			['A quartz vein is 2 m thick in one hole and missing in the next, 15 m on. The rock’s strongly stretched. What’s likely?', 'The hole went through a gap between boudins', [['The vein ended', 'It might have, but in stretched rock, check for a gap first.'], ['The hole was logged wrong', 'Worth a look, but this is what boudins do.'], ['A fault took it', 'It could, but you’d expect gouge or a sharp break.']], 'Stiff veins in soft rock break into pieces.'],
			['Which layer is likeliest to break into boudins?', 'Quartz, in schist', [['Schist, in quartz', 'It’s the stiff layer that breaks, not the soft one.'], ['Salt, in shale', 'Salt’s softer still. It flows.'], ['A mudstone, in mudstone', 'With no difference in stiffness, nothing breaks.']], 'It takes something stiff, with soft rock round it.'],
			['Boudins are long logs that plunge 30° north. Where’s the rich ground likely to carry on?', 'Down along the logs, to the north', [['Straight down the vein’s dip', 'You’d soon be off the log and into a gap.'], ['Across the logs', 'That’s where the gaps are.'], ['Level, along the strike', 'Only if the logs were level.']], 'A log’s long. Follow it.'],
			['The gaps between boudins are filled with quartz and gold. What does that say about time?', 'The gold in the gaps came in during or after the stretching', [['All the gold came before', 'The gaps weren’t there yet.'], ['The gold’s younger than everything', 'You only know that it’s no older than the gaps.'], ['Nothing', 'What fills a gap can’t be older than the gap.']], 'A filling’s never older than the hole.'],
			['A layer’s broken into pieces in both directions, like a bar of chocolate. What happened?', 'It was squashed flat, and spread every way', [['It was stretched one way', 'That makes logs, not squares.'], ['It was sheared', 'That would turn the pieces.'], ['It was folded', 'That bends it.']], 'It got longer in two directions at once.'],
		]) },
		{ id: 'gold', name: 'Where’s the gold?', lesson: 'valve', make: random => asked(random, [
			['A big crustal fault runs through a camp. Where would you look first?', 'Smaller faults branching off it, within a few kilometres', [['In the middle of the big fault', 'It’s often barren. Too much goes straight through.'], ['As far from it as you can', 'The fluid came up near it.'], ['Anywhere along the big fault', 'It’s a guide to the area, not the target.']], 'The big one’s the highway. The gold gets off at the side roads.'],
			['What makes the flat veins open, in a fault valve?', 'Fluid pressure higher than the weight of the rock above', [['The rock being pulled apart sideways', 'It’s being squeezed sideways.'], ['The fault slipping', 'They mostly fill before it slips.'], ['Cooling', 'That drops minerals, but doesn’t lift rock.']], 'The weakest push is down, so that’s the one the fluid beats.'],
			['A camp was only ever drilled with steep holes. What could it be missing?', 'Steep veins', [['Flat veins', 'Steep holes cut those well.'], ['Nothing', 'Every direction misses something.'], ['Deep ones', 'Steep holes are good at deep.']], 'A steep hole runs beside a steep vein, and may never cross it.'],
			['Why do veins like the edge between gabbro and schist?', 'The stiff side cracks, and the soft side slides', [['Gabbro is full of gold', 'It has hardly any.'], ['Schist melts there', 'It isn’t nearly hot enough.'], ['It’s easier to see there', 'It is, but that’s not why it’s there.']], 'Cracks need stiff rock, and movement needs soft rock.'],
			['A vein is striped, with slivers of wall rock between. What does that suggest?', 'It opened and sealed many times', [['It opened once', 'Then it would be plain.'], ['It’s a dyke', 'Dykes don’t have stripes of wall rock.'], ['It was folded', 'The stripes are straight, along the walls.']], 'Each stripe is one more turn of the valve, and one more dose of fluid.'],
			['Why might a fault that dips 70°, in a level squeeze, still slip?', 'Fluid pressure held it open', [['It’s the best angle', 'That’s about 30°.'], ['Steep faults always slip', 'Dry, it’d be locked past about 60°.'], ['It can’t have', 'Lots of gold sits in ones that did.']], 'High fluid pressure takes the clamp off.'],
		]) },

		// ── Putting it to work ──
		{ id: 'symbols', name: 'Read the symbol', lesson: 'map', make(random) { const turn = anyOf(random, [-60, -30, 0, 30, 60, 120, 150]), { item, ...made } = which(random, Facts.SYMBOLS, { ask: () => 'What does this symbol mean?', why: ({ name, why }) => `${name.replace(/^An? /, '').replace(/^./, first => first.toUpperCase())}: ${why.replace(/^./, first => first.toLowerCase())}`, worked: ({ why }) => why }); return { ...made, figure: { symbols: { one: item.id, turn } } }; } },
		{ id: 'stretched', name: 'Stretched sections', lesson: 'sections', make(random) {
			const times = anyOf(random, [2, 3, 5, 10]), dip = anyOf(random, [5, 10, 15, 20, 25, 30, 40]), drawn = Forces.stretched(dip, times), isBack = random() < 0.5, right = isBack ? dip : drawn;
			return { ask: isBack ? `A section’s stretched ${times} times upward, and a fault on it is drawn at ${whole(drawn)}°. How steep is it really?` : `A bed really dips ${dip}°. You draw it on a section that’s stretched ${times} times upward. How steep does it look?`,
				choices: degrees(random, right, [[isBack ? whole(drawn) : dip, isBack ? 'That’s how it’s drawn. Stretching makes it steeper than it is.' : 'That’s only if the section isn’t stretched.'], [isBack ? drawn / times : Math.min(89, dip * times), 'It’s the tangent that’s stretched, not the angle.'], [right + 14, 'Too steep.'], [right - 10, 'Too gentle.'], [right + 28, 'Much too steep.'], [right - 22, 'Much too gentle.']]),
				worked: isBack ? `tan(${whole(drawn)}) ÷ ${times} = ${say(Geometry.tan(dip), 2)}, which is ${dip}°.` : `tan(${dip}) × ${times} = ${say(Geometry.tan(dip) * times, 2)}, which is ${whole(drawn)}°.`, after: { slanted: { dip, times } } };
		} },
		{ id: 'slide', name: 'Rock slope stability', lesson: 'slopes', make(random) {
			const slope = between(random, 55, 80), grip = 30, kind = anyOf(random, ['yes', 'gentle', 'steep', 'into']), dip = { yes: between(random, 40, slope - 10), gentle: anyOf(random, [10, 15, 20]), steep: 85, into: between(random, -30, -15) }[kind], NAMES = { yes: 'Yes: it comes out of the face, and it’s steep enough', gentle: 'No: friction can hold it', steep: 'No: it never comes out of the face', into: 'No: it dips into the face' };
			const why = { yes: 'To slide, it has to come out of the face and be steeper than 30°.', gentle: 'It’s steeper than the friction angle, so friction isn’t enough.', steep: 'It’s gentler than the face, so it does come out.', into: 'It dips the same way as the face.' }, wrong = kind === 'yes' ? ['gentle', 'steep', 'into'] : ['yes', ...['gentle', 'steep', 'into'].filter(other => other !== kind)];
			const reason = other => other === 'yes' ? why.yes : kind === 'into' ? 'Look which way it goes: down into the rock, away from the face.' : other === 'gentle' ? kind === 'steep' ? 'It’s far steeper than 30°. What saves it is that it’s steeper than the face.' : why.gentle : other === 'steep' ? kind === 'gentle' ? 'It’s gentler than the face, so it does come out. Friction is what holds it.' : why.steep : why.into;
			return { ask: `A rock face slopes ${slope}°, and friction holds up to ${grip}°. Could slabs slide out along these joints?`, figure: { face: { slope, dip } }, choices: words(random, NAMES[kind], wrong.map(other => [NAMES[other], reason(other)])),
				worked: { yes: `The joints dip ${dip}°, the same way as the face. That’s gentler than the face and steeper than friction, so slabs could slide.`, gentle: `The joints dip only ${dip}°, so friction holds them, while it’s dry.`, steep: `The joints dip ${dip}°, steeper than the face, so they never come out of it.`, into: `The joints dip ${-dip}° into the rock, so there’s nowhere to slide.` }[kind], after: { face: { slope, dip, moves: kind === 'yes' } } };
		} },
		{ id: 'areas', name: 'One area, or two?', lesson: 'areas', make: random => asked(random, [
			['Foliation poles make two clean clusters. On the map, one cluster’s all from the north, and the other’s all from the south. What is it?', 'Two domains', [['Two foliations everywhere', 'Then both clusters would come from both halves.'], ['Bad measurements', 'They’re clean, and they match the map.'], ['One domain, with an average between', 'Nothing lies along that average.']], 'Each half has its own direction. Look for what’s between them.'],
			['Two clusters of vein poles, and both turn up in every outcrop. What is it?', 'One domain, with two sets of veins', [['Two domains', 'Then each cluster would have its own area.'], ['One set, measured badly', 'Both are there side by side.'], ['A fold', 'That would spread the poles into a band.']], 'They’re mixed together on the ground, so it’s one area.'],
			['Foliation swings steadily from 020 to 080 as you walk 3 km east. What does that suggest?', 'It bends round a big, later fold', [['A fault', 'That would make it jump.'], ['Poor measuring', 'That would scatter it, not swing it.'], ['Two domains', 'There’s no line to draw between them.']], 'A steady swing is a bend.'],
			['Why does a resource modeller want your domains?', 'So grades are joined up along the right direction in each', [['To count the rock types', 'That’s the geology model. This is about direction.'], ['To make the report longer', 'It does, but no.'], ['To plan the roads', 'Not from this.']], 'A search that points the wrong way smears ore across its edges.'],
			['One domain has 6 readings, and its neighbour has 80. What should you do before drawing conclusions?', 'Go and get more from the first', [['Average all 86', 'The 80 would drown the 6.'], ['Ignore the first', 'It’s still ground that you have to explain.'], ['Trust both the same', 'Six isn’t a pattern.']], 'Six readings can look like anything.'],
		]) },
		{ id: 'doubt', name: 'Testing an interpretation', lesson: 'doubt', make: random => asked(random, [
			['In the test with one made-up seismic picture, about how many saw the right kind of structure?', 'About 1 in 5', [['About 9 in 10', 'It was 21%.'], ['About half', 'It was 21%.'], ['Nobody', 'It was 21%, so about 1 in 5.']], 'It was 21% of 412.'],
			['What helped people most to get it right?', 'Checking that each step could really have happened', [['Drawing it in more colours', 'That wasn’t it.'], ['Doing it faster', 'Nothing says so.'], ['Knowing one style very well', 'That pulled people towards the style they knew.']], 'Those who worked out how it formed, one step at a time, did far better.'],
			['You have two ideas that both fit. What’s the best next hole?', 'One where they predict different things', [['One where they agree', 'It can’t tell them apart.'], ['One beside the best hole', 'It’ll make you feel good, and teach you little.'], ['No hole until you’re sure', 'You won’t get surer by waiting.']], 'Drill the disagreement.'],
			['Which part of a section should be drawn as a solid line?', 'Only what you’ve seen', [['Everything, so it’s clear', 'Then nobody can tell facts from guesses.'], ['Whatever you’re proud of', 'It isn’t about that.'], ['The faults', 'Only where you’ve seen them.']], 'Solid for seen, dashed for fairly sure, dotted for a guess.'],
			['Your section needs a kind of fold that nobody’s ever found in the district. What now?', 'Look hard for a simpler idea first', [['Publish it', 'Not before you’ve tried to prove it wrong.'], ['Change the measurements', 'Never do that. Take new ones.'], ['Assume everyone else is wrong', 'It happens, but rarely. Check first.']], 'It could be right, but it needs better proof than an ordinary one would.'],
		]) },
		{ id: 'home', name: 'Around Saskatchewan', lesson: 'home', make: random => which(random, Facts.HOME, { ask: ({ what }) => `Which one is ${what}?`, why: ({ name, what }) => `${name}: ${what}.`, worked: ({ name, where, lesson }) => `${name}. ${where}. ${lesson}.` }) },
		// Canada and the world: half are about a place, from places.js, and half are these
		...Places.problems({
			rockies: ['Thrust belts', [
				['In a thrust belt like the Rockies, which thrusts are usually youngest?', 'The ones closest to the plains', [['The ones farthest west', 'They came first, and were carried along.'], ['They’re all one age', 'They formed over tens of millions of years.'], ['The steepest ones', 'Older ones get steepened, so it’s often the reverse.']], 'Each new thrust forms in front of, and below, the last.'],
				['What is a klippe?', 'Part of a thrust sheet, cut off by erosion', [['A fold in soft shale', 'That’s simply a fold.'], ['A normal fault', 'It’s from thrusting.'], ['A lake behind a slide', 'It isn’t a landform of that kind.']], 'Chief Mountain, just south of Alberta, is a famous one.'],
				['Why did the Rockies’ sheets slide so far without breaking up the Shield?', 'They moved on weak layers above it', [['The Shield ends at Calgary', 'It carries on beneath the mountains.'], ['They floated on water', 'Fluid pressure helped, but they slid on shale.'], ['They melted at the base', 'It was far too cool.']], 'That’s called thin-skinned thrusting.'],
			]],
			strikeslip: ['Large strike-slip faults', [
				['Which way have western Canada’s big sideways faults moved?', 'Right-lateral', [['Left-lateral', 'That would have brought rock from the north.'], ['Straight down', 'Those are normal faults.'], ['They haven’t moved', 'The Queen Charlotte moves about 5 cm a year.']], 'The far side always moved to the right, so the west came north.'],
				['How is 400 km of slip on an old fault worked out?', 'By matching rocks on each side', [['From grooves on its surface', 'They only show the last bit of slip.'], ['From one earthquake', 'The largest slip only tens of metres.'], ['With a compass', 'That gives the fault’s direction, not how far.']], 'Two matching belts, or plutons, give the distance.'],
				['What forms where a right-lateral fault steps to the right?', 'A basin', [['A mountain range', 'That’s where it steps to the left.'], ['A volcano, always', 'Sometimes magma gets in, but not usually.'], ['A fold in salt', 'It doesn’t need salt.']], 'The step pulls open. The Dead Sea is one, on a left-lateral fault that steps left.'],
			]],
			goldfaults: ['Gold camp structures', [
				['Two large faults cross the Abitibi. Where’s most of the gold?', 'In smaller structures near them', [['Inside the main faults', 'Those are mostly barren.'], ['Far from any fault', 'Fluid needed a way up.'], ['In the lakes', 'That’s only where it washes to, a few grains at a time.']], 'The main faults moved the fluid. The small ones trapped it.'],
				['Why do veins favour a stiff sill inside soft schist?', 'It cracks while the schist flows', [['It’s heavier', 'Weight doesn’t matter.'], ['It holds more gold to begin with', 'The gold came in later.'], ['It’s always at the top', 'Position isn’t the reason.']], 'Cracks stay open in stiff rock.'],
				['Conglomerate lies in a narrow band along a big old fault. Why is it interesting?', 'It filled a basin on the fault, late in its life', [['It’s a glacier’s till', 'It’s billions of years old, and in a fault-bounded band.'], ['It has fossils', 'There were none that large then.'], ['It’s softer to drill', 'It isn’t.']], 'Gold came at about the same time in many camps.'],
			]],
			foldworld: ['Fold-controlled ore', [
				['What is a saddle reef?', 'A vein over the crest of a fold', [['A coral reef that was folded', 'The word reef is an old miners’ word for a vein.'], ['Ore in a flat bed', 'It’s curved over a hinge.'], ['A mountain pass', 'It’s a vein.']], 'Bendigo and Nova Scotia are known for them.'],
				['Soft sulphide in tightly folded rock is often thickest where?', 'In the hinges', [['On the limbs', 'It’s squeezed out from there.'], ['At the surface', 'Depth isn’t what decides it.'], ['In the youngest bed', 'It depends on the fold, not the bed’s age.']], 'It flows from high to low pressure.'],
				['At Siccar Point, what do upright beds under gently tilted ones prove?', 'A long time passed between them', [['An earthquake happened that year', 'It took mountains rising and wearing away.'], ['The rock was poured in place', 'They’re beds of sediment.'], ['The upper beds are older', 'They lie on top of worn edges.']], 'The lower beds had to be buried, folded, raised and worn flat first.'],
			]],
			riftworld: ['Rifts', [
				['Why does the Ottawa Valley have small earthquakes?', 'Old rift faults are being squeezed today', [['A volcano is waking', 'There isn’t one.'], ['It’s a plate boundary', 'That’s 2,000 km or more away.'], ['Rivers wear it down', 'Erosion isn’t enough.']], 'Weak old faults move under stress from across the plate.'],
				['What’s it called when a rift is squeezed later, and its faults push back up?', 'Inversion', [['Subduction', 'That’s one plate going under another.'], ['Exfoliation', 'That’s sheets peeling from an outcrop.'], ['Boudinage', 'That’s stretching of a stiff layer.']], 'It can turn a trough into an arch, and a trap.'],
				['Which is a sign that a fault was active while sediment settled?', 'Beds thicken toward it', [['Beds are all the same thickness', 'Then it likely came after.'], ['It’s dead straight', 'Shape alone doesn’t say.'], ['It’s filled with quartz', 'That says fluid came through.']], 'They’re called growth faults.'],
			]],
			failures: ['Failures and planes', [
				['What did the engineers miss at Malpasset?', 'A fault downstream that freed a wedge', [['The dam was too thick', 'It was unusually thin, but that wasn’t what failed.'], ['An earthquake', 'There wasn’t one.'], ['Too little cement', 'The concrete was sound.']], 'Water pressure lifted the wedge, and one side gave way.'],
				['Which plane can a slope slide on?', 'One dipping out of it, more gently than the slope', [['One dipping into it', 'It’s held in place.'], ['One steeper than the slope', 'It never comes out at the surface.'], ['A vertical one', 'Those topple, or form the back of a slide.']], 'It has to come out in the face, and dip more than friction can hold.'],
				['Why was nobody hurt at Bingham Canyon in 2013?', 'Movement was measured, and the pit was cleared', [['It was closed for good', 'It was working, and reopened.'], ['The slide was tiny', 'It was among the largest in North America’s records.'], ['It was slow', 'It ran faster than a car on a highway.']], 'Radar on the wall showed it speeding up.'],
			]],
		}),
		{ id: 'words', name: 'What’s the word?', lesson: 'words', make(random) { const { group } = anyOf(random, Facts.TERMS), same = Facts.TERMS.filter(one => one.group === group), { item, ...made } = which(random, same, { ask: ({ means }) => `What’s the word for this? ${means}.`, why: ({ name, means }) => `${name}: ${means.replace(/^./, first => /^[A-Z][A-Z′0-9]/.test(means) ? first : first.toLowerCase())}.`, worked: ({ name, note }) => `${name}. ${note}` }); return made; } },
	];
	return { KINDS, planeText, lineText, compass, three, two };
})();
