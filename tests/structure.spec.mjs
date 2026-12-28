// The Structure Guide's tests
import { test, expect } from './.site/tests/kit/common.mjs';
import { load, guideTests, tab, tool, type } from './.site/tests/kit/guide.mjs';

const DOCS = '../docs/structure', TOOLS = ['stereonet', 'convert', 'core', 'rings', 'plan', 'planes', 'limbs', 'apparent', 'rake', 'points', 'ground', 'untilt', 'slip', 'riedel', 'stress', 'mohr', 'shear', 'sense', 'slope', 'cases', 'terms'];
const made = await load(['../../../assets/js/cases', 'places', '../../../assets/js/geometry', 'forces', 'facts', 'indicators', 'figures', 'practice', 'explorers', 'lessons'], 'Geometry, Forces, Facts, Indicators, Figures, Practice, Explorers, Lessons', DOCS), { Geometry, Forces, Facts, Indicators, Figures, Practice, Explorers } = made;
guideTests({ name: 'Structure Guide', docs: DOCS, made, tools: TOOLS, examples: ['convert', 'rings', 'limbs', 'ground', 'untilt', 'slip', 'riedel', 'stress', 'mohr', 'shear', 'sense', 'slope'] });
const line = (trend, plunge) => ({ trend, plunge }), plane = (strike, dip) => ({ strike, dip });
const apart = (a, b) => Geometry.angleBetween(Geometry.lineVector(a), Geometry.lineVector(b));

// ── Against other people's answers ───────────
test('core angles match published examples', () => {
	// The example in the structr package for R: hole 225/45, alpha 60, beta 320 is 70.030 towards 025.004
	const made = Geometry.planeFromCore(line(225, 45), 60, 320);
	expect(made.dip).toBeCloseTo(70.030, 2);
	expect(Geometry.dipDirection(made)).toBeCloseTo(25.004, 2);
	// Marjoribanks' worked example, read off a stereonet by hand: 54 towards 094
	const read = Geometry.planeFromCore(line(31, 44), 9, 227);
	expect(Math.abs(read.dip - 54)).toBeLessThan(1);
	expect(Math.abs(Geometry.dipDirection(read) - 94)).toBeLessThan(1);
	// His rules for doing it in your head: [azimuth, hole's dip, alpha, beta, dip, dip direction]
	for (const [azimuth, dip, alpha, beta, wantedDip, wantedDirection] of [[40, 60, 35, 180, 25, 40], [40, 50, 25, 0, 75, 40], [40, 60, 50, 0, 70, 220], [40, 30, 50, 180, 20, 220]]) {
		const found = Geometry.planeFromCore(line(azimuth, dip), alpha, beta);
		expect(found.dip).toBeCloseTo(wantedDip, 6);
		expect(Geometry.dipDirection(found)).toBeCloseTo(wantedDirection, 6);
	}
	const square = Geometry.planeFromCore(line(40, 60), 90, 0);
	expect(square.dip).toBeCloseTo(30, 6); expect(Geometry.dipDirection(square)).toBeCloseTo(220, 6);
	expect(Geometry.planeFromCore(line(0, 90), 35, 77).dip).toBeCloseTo(55, 6);
});

// Worked out with mplstereonet, a separate library for Python
test('planes, lines and folds match another library', () => {
	for (const [s1, d1, s2, d2, plunge, trend] of [[292, 24, 30, 28, 17.59, 66.6], [288, 55, 312, 13, 6.27, 103.59], [119, 59, 155, 47, 45.92, 260.65], [57, 68, 248, 12, 2.14, 57.87], [162, 80, 140, 50, 28.89, 167.58], [155, 56, 239, 23, 22.66, 318.64], [272, 72, 344, 32, 31.84, 80.36], [233, 65, 234, 78, 3.93, 234.84]]) expect(apart(Geometry.intersection(plane(s1, d1), plane(s2, d2)), line(trend, plunge)), `${s1}/${d1} and ${s2}/${d2}`).toBeLessThan(0.05);
	for (const [strike, dip, rake, plunge, trend] of [[292, 24, 19, 7.61, 309.46], [288, 55, 12, 9.81, 294.95], [119, 59, 26, 22.07, 133.1], [57, 68, 14, 12.96, 62.34], [162, 80, 39, 38.3, 170.0], [155, 56, 64, 48.17, 203.9], [272, 72, 30, 28.39, 282.12], [233, 65, 28, 25.18, 245.66]]) expect(apart(Geometry.lineFromRake(plane(strike, dip), rake), line(trend, plunge)), `${strike}/${dip} rake ${rake}`).toBeLessThan(0.05);
	for (const [strike, dip, plunge, trend] of [[292, 24, 66.0, 202.0], [288, 55, 35.0, 198.0], [119, 59, 31.0, 29.0], [57, 68, 22.0, 327.0], [162, 80, 10.0, 72.0], [155, 56, 34.0, 65.0], [272, 72, 18.0, 182.0], [233, 65, 25.0, 143.0]]) expect(apart(Geometry.pole(plane(strike, dip)), line(trend, plunge)), `${strike}/${dip}`).toBeLessThan(0.05);
	const fold = Geometry.summary([10, 30, 55, 80, 105, 130, 150].map((strike, i) => plane(strike, [60, 50, 42, 40, 42, 50, 60][i])));
	expect(fold.shape).toBe('girdle');
	expect(apart(fold.axis, line(170.0, 37.7))).toBeLessThan(0.3);
	const set = Geometry.summary([200, 205, 198, 210, 203].map((strike, i) => plane(strike, [60, 63, 58, 61, 66][i])));
	expect(set.shape).toBe('cluster');
	expect(Geometry.angleOfPlanes(set.mean, plane(203.2, 61.5))).toBeLessThan(0.3);
});

test('by hand: apparent dip, thickness and three points', () => {
	expect(Geometry.apparentDip(plane(0, 45), 45).plunge).toBeCloseTo(35.264, 2);  // tan 45 × cos 45
	expect(Geometry.apparentDip(plane(0, 45), 0).plunge).toBeCloseTo(0, 6);
	expect(Geometry.apparentDip(plane(0, 45), 270)).toEqual({ trend: 90, plunge: expect.closeTo(45, 6) });
	expect(Geometry.trueThickness(20, 30)).toBeCloseTo(10, 6);
	// 100 m east of A it's 100 m lower, and north it's level: strike north, dipping 45 east
	const found = Geometry.threePoints({ east: 0, north: 0, up: 0 }, { east: 100, north: 0, up: -100 }, { east: 0, north: 50, up: 0 });
	expect(found.dip).toBeCloseTo(45, 6); expect(found.strike).toBeCloseTo(0, 6);
	expect(Geometry.threePoints({ east: 0, north: 0, up: 0 }, { east: 1, north: 1, up: 1 }, { east: 2, north: 2, up: 2 })).toBe(null);
	expect(Geometry.intersection(plane(10, 50), plane(10, 50))).toBe(null);
});

test('everything can be undone: core to plane and back, rake to line and back', () => {
	for (let trend = 0; trend < 360; trend += 40) for (const plunge of [20, 55, 80]) for (const alpha of [10, 45, 80]) for (let beta = 0; beta < 360; beta += 35) {
		const hole = line(trend, plunge), back = Geometry.coreFromPlane(hole, Geometry.planeFromCore(hole, alpha, beta));
		expect(back.alpha).toBeCloseTo(alpha, 5);
		expect(Math.abs(Geometry.sin(back.beta - beta))).toBeLessThan(1e-5); expect(Geometry.cos(back.beta - beta)).toBeGreaterThan(0.99);
	}
	for (const rake of [0, 20, 90, 135, 170]) expect(Geometry.rakeOf(plane(70, 40), Geometry.lineFromRake(plane(70, 40), rake))).toBeCloseTo(rake, 4);
});

test('the net puts things where they belong', () => {
	for (const equal of [false, true]) {
		expect(Geometry.onNet(line(90, 0), equal)[0]).toBeCloseTo(1, 6);
		expect(Math.hypot(...Geometry.onNet(line(90, 90), equal))).toBeCloseTo(0, 6);
		expect(Geometry.onNet(line(0, 30), equal)[1]).toBeGreaterThan(0);
	}
	// It bulges the way it dips
	const middle = Geometry.greatCircle(plane(0, 40))[30];
	expect(middle.trend).toBeCloseTo(90, 5); expect(middle.plunge).toBeCloseTo(40, 5);
});

test('spread, tilt, folds and lines in core', () => {
	const poles = list => list.map(([strike, dip]) => Geometry.poleVector(plane(strike, dip)));
	// mplstereonet's Fisher statistics: kappa, and the 95% cone
	const tight = Geometry.spread(poles([[200, 60], [205, 63], [198, 58], [210, 61], [203, 66]])), loose = Geometry.spread(poles([[40, 30], [70, 45], [10, 28], [55, 50], [30, 20], [60, 35]]));
	expect(tight.kappa).toBeCloseTo(254.430, 2); expect(tight.sure).toBeCloseTo(4.806, 2); expect(loose.kappa).toBeCloseTo(24.889, 2); expect(loose.sure).toBeCloseTo(13.694, 2);
	// A bed laid flat is flat, and an upside-down one ends up the right way up. What's square to it stays square
	for (const strike of [0, 75, 210]) for (const dip of [20, 60, 90]) { const bed = plane(strike, dip); expect(Geometry.layFlat(bed, Geometry.poleVector(bed))[2]).toBeCloseTo(-1, 9); expect(Geometry.layFlat(bed, Geometry.poleVector(bed), true)[2]).toBeCloseTo(1, 9); expect(Geometry.layFlat(bed, Geometry.dipVector(bed))[2]).toBeCloseTo(0, 9); }
	expect(Geometry.foldFrom(plane(0, 60), plane(180, 60)).between).toBeCloseTo(60, 9); expect(Geometry.foldFrom(plane(0, 60), plane(180, 60)).axial.dip).toBeCloseTo(90, 9);
	const over = Geometry.foldFrom(plane(180, 75), plane(180.001, 30), 1); expect(over.between).toBeCloseTo(45, 2); expect(over.axial.dip).toBeCloseTo(52.5, 2);
	// Gamma 0 is the ellipse's long axis, so it's alpha from the core. Otherwise cos(angle) = cos(alpha) cos(gamma), and it's always in the plane
	for (const alpha of [20, 50, 85]) for (const beta of [0, 110, 250]) for (const gamma of [0, 35, 90, 140]) { const hole = line(37, 62), made = Geometry.lineVector(Geometry.lineInCore(hole, alpha, beta, gamma)); expect(Math.abs(Geometry.dot(made, Geometry.lineVector(hole)))).toBeCloseTo(Math.abs(Geometry.cos(alpha) * Geometry.cos(gamma)), 6); expect(Geometry.dot(made, Geometry.poleVector(Geometry.planeFromCore(hole, alpha, beta)))).toBeCloseTo(0, 6); }
	// Down a vertical hole, clockwise from the south (away from azimuth 0) is west
	const west = Geometry.lineInCore(line(0, 90), 45, 0, 90); expect(west.plunge).toBeCloseTo(0, 6); expect(Geometry.sin(west.trend * 2)).toBeCloseTo(0, 6); expect(Math.abs(Geometry.sin(west.trend))).toBeCloseTo(1, 6);
});

test('a plane comes back from its alphas alone', () => {
	const holes = [line(60, 60), line(330, 55), line(200, 70)];
	for (let strike = 0; strike < 360; strike += 24) for (const dip of [15, 40, 65, 85]) for (const many of [2, 3]) {
		const wanted = plane(strike, dip), found = Geometry.planesFromAlphas(holes.slice(0, many).map(hole => ({ hole, alpha: Geometry.coreFromPlane(hole, wanted).alpha })));
		expect(Math.min(...found.map(one => Geometry.angleOfPlanes(one, wanted))), `${strike}/${dip} from ${many}`).toBeLessThan(0.6); expect(found.length).toBeLessThanOrEqual(many === 2 ? 4 : 12); expect(found[0].off).toBeLessThan(0.3);
	}
	expect(Geometry.planesFromAlphas([{ hole: line(60, 60), alpha: 40 }, { hole: line(60, 60), alpha: 40 }])).toHaveLength(0);
});

test('planes are read however they’re written', () => {
	for (const [text, strike, dip, isDirection] of [['045/60', 45, 60], ['045/60 NW', 225, 60], ['N45E 60SE', 45, 60], ['N30W 40 NE', 330, 40], ['S45E, 60 SW', 135, 60], ['60/135', 45, 60, true], ['220 \u221235', 220, 35], ['N 45° E, 60° SE', 45, 60]]) expect(Geometry.planeFromText(text, isDirection), text).toEqual({ strike, dip });
	for (const text of ['045/60 NE', 'abc', '045/95', '400/20', 'N95E 20SE']) expect(Geometry.planeFromText(text), text).toBe(null);
	for (const strike of [0, 40, 90, 135, 220, 315]) expect(Geometry.angleOfPlanes(Geometry.planeFromText(Geometry.inQuarters(plane(strike, 50)).replace('N–S', 'N0E').replace('E–W', 'N90E')), plane(strike, 50)), String(strike)).toBeLessThan(0.01);
});

test('stress, slip and strain match sums done by hand', () => {
	const close = (made, wanted) => expect(made).toBeCloseTo(wanted, 3);
	const { normal, shear } = Forces.onPlane(100, 20, 30); close(normal, 40); close(shear, 34.641); close(Forces.breaksAt(0.6), 29.518); close(Forces.locksAt(0.6), 59.036); expect(Forces.restart(0.6, 60)).toBe(Infinity); close(Forces.restart(0.6, Forces.breaksAt(0.6)), (Math.sqrt(1.36) + 0.6) ** 2);
	// The rock breaks just as the circle touches the line, at the surface it should
	const needed = Forces.strength({ most: 0, least: 20, water: 5, mu: 0.6, grip: 10 }).needed, at = Forces.onPlane(needed, 20, Forces.breaksAt(0.6)); close(at.shear, 10 + 0.6 * (at.normal - 5));
	// A push from above makes a dipping fault normal, a level one makes it reverse, and sideways ones go the way they should
	const kind = (one, push) => { const made = Forces.onFault(one, { water: 0, ...push }); return Forces.nameSlip(one, made.way).name; };
	expect(kind(plane(0, 60), { up: 100, big: 70, small: 40, towards: 0 })).toBe('normal'); expect(kind(plane(0, 30), { up: 40, big: 100, small: 60, towards: 90 })).toBe('reverse'); expect(kind(plane(90, 90), { up: 70, big: 100, small: 40, towards: 120 })).toBe('right-lateral'); expect(kind(plane(90, 90), { up: 70, big: 100, small: 40, towards: 60 })).toBe('left-lateral');
	const same = Forces.onFault(plane(0, 60), { up: 100, big: 70, small: 40, towards: 0 }), flat = Forces.onPlane(100, 40, 30); close(same.normal, flat.normal); close(same.shear, flat.shear);
	// A bed dipping 45, shifted 40 by a fault that only went up and down, moved 40
	const slip = Forces.slipFrom({ fault: plane(90, 90), bed: plane(0, 45), shift: 40, rake: 90 }); close(slip.slip, 40); close(slip.up, 40); close(slip.sideways, 0); expect(Forces.slipFrom({ fault: plane(90, 90), bed: plane(90, 90), shift: 40, rake: 20 })).toBe(null); close(Forces.slipFrom({ fault: plane(90, 60), bed: plane(0, 45), shift: 40, rake: 0 }).slip, 40);
	close(Forces.stretchOf(1).long, 1.618); close(Forces.shearFrom(Figures.foliationAngle(1.7)), 1.7); close(Forces.waves(1, 6), 2 * Math.PI);
	close(Forces.acrossBed(plane(0, 30), { far: 100, towards: 90 }), 50); close(Forces.acrossBed(plane(0, 30), { far: 100, towards: 90, slope: -30 }), 0); close(Forces.acrossBed(plane(0, 30), { far: 100, towards: 90, slope: 30 }), 86.603); close(Forces.depthTo(plane(0, 60), { far: 100, towards: 90, rise: 20 }), 193.205); close(Forces.stretched(20, 3), 47.516);
	expect(Forces.beside(90, true).map(({ strike }) => strike)).toEqual([105, 165, 75, 135, 45]); expect(Forces.beside(90, false).map(({ strike }) => strike)).toEqual([75, 15, 105, 45, 135]);
	// The crust's strength peaks near 300 °C, about 12 km down where it warms by 25 °C a km, and shallower where it's hotter
	expect(Forces.turnsAt(25)).toBeGreaterThan(10); expect(Forces.turnsAt(25)).toBeLessThan(14); expect(Forces.turnsAt(40)).toBeLessThan(Forces.turnsAt(20));
	expect(Forces.slides(plane(0, 70), plane(10, 45), 30).could).toBe(true); expect(Forces.slides(plane(0, 70), plane(10, 25), 30).could).toBe(false); expect(Forces.slides(plane(0, 70), plane(60, 45), 30).could).toBe(false); expect(Forces.topples(plane(0, 70), plane(180, 70), 30).could).toBe(true); expect(Forces.wedge(plane(0, 70), plane(320, 60), plane(40, 60), 30).could).toBe(true);
});

// ── Kinematic indicators ─────────────────────
test('rock flows round a rolling grain the way it should', () => {
	const { flowPast, carried, moved, longest, rowOf, shiftOf, luck } = Indicators, close = (made, wanted, digits = 6) => expect(made).toBeCloseTo(wanted, digits);
	// Stuck to the grain at its edge, plain shear far away, and no rock made or lost anywhere
	for (const turn of [0, 40, 100, 200, 290]) { const [x, y] = [Geometry.cos(turn), Geometry.sin(turn)], edge = flowPast([x * 1.0000001, y * 1.0000001]), far = flowPast([x * 400, y * 400]); close(edge[0], y / 2, 4); close(edge[1], -x / 2, 4); close(far[0] / 400, y, 3); close(far[1] / 400, 0, 3);
		for (const size of [1.2, 2, 5]) { const h = 1e-4, at = [x * size, y * size]; close((flowPast([at[0] + h, at[1]])[0] - flowPast([at[0] - h, at[1]])[0] + flowPast([at[0], at[1] + h])[1] - flowPast([at[0], at[1] - h])[1]) / (2 * h), 0, 5); } }
	// Halfway round after a shear of 2 pi: it turns at half the shear rate, clockwise as the top goes right
	const half = carried([0.5, 0], 2 * Math.PI); close(half[0], -0.5, 4); close(half[1], 0, 4); expect(carried([0, 0.5], 1)[0]).toBeGreaterThan(0.2);
	// Squashing and shearing keep the same area. All shearing is plain shear, and all squashing has no sideways part
	for (const mix of [0, 0.3, 0.7, 1]) { const go = moved(mix, 1.4), [a, b] = [go([1, 0]), go([0, 1])]; close(a[0] * b[1] - a[1] * b[0], 1); } close(moved(1, 1.4)([0, 1])[0], 1.4); close(moved(0, 1.4)([0, 1])[0], 0);
	expect(longest(1)).toBe(Infinity); close(longest(0), 1); close(longest(0.6), 2);  // a grain twice as long as wide stops at W = (4 - 1) / (4 + 1)
	// Pieces that turned: both kinds make the row longer
	expect(rowOf(98, 46)).toBeGreaterThan(1); expect(rowOf(148, -13)).toBeGreaterThan(1); close(rowOf(90, 30), 1 / Geometry.cos(30));
	// Lifted 40 m, sheets dipping 45 shift 40 m the way they dip
	close(shiftOf({ up: 40, sideways: 0, dip: 45, isEast: true }), 40); close(shiftOf({ up: 40, sideways: 0, dip: 45, isEast: false }), -40); close(shiftOf({ up: 0, sideways: 25, dip: 45, isEast: false }), 25);
	// A coin toss: 18 of 20 or better, both ways, is 2 × (190 + 20 + 1) / 2^20
	close(luck(18, 2), 422 / 1048576, 9); close(luck(10, 10), 1); close(luck(3, 0), 0.25); close(luck(0, 0), 1);
});

test('left is always the mirror of right, and each indicator is described the right way round', () => {
	const words = (name, values) => Explorers[name].show({ way: 'right', much: 100, kind: '', view: '', ...values }).words;
	for (const id of Indicators.IDS) for (const kind of id === 'axes' ? ['cool', 'medium', 'hot', 'hottest'] : [undefined, 'bands', 'delta', 'low', 'shearband', 'across', 'off', 'two', 'reverse']) { const strip = made => made.replace(/kin-\d+/g, ''), right = strip(Figures.indicator({ id, kind, plain: true })), left = strip(Figures.indicator({ id, kind, toRight: false, plain: true })); expect(left.replace('<g transform="translate(320 0) scale(-1 1)">', '').replace('</g></g></g>', '</g></g>'), id).toBe(right); }
	// Foliation leans up towards the way the top went, and what cuts down that way slid with it
	expect(words('kinsc', { kind: 'sc' })).toContain('leans <b>right'); expect(words('kinsc', { kind: 'bands' })).toContain('down to the right'); expect(words('kinfolds', { much: 80 })).toContain('a Z'); expect(words('kinfolds', { much: 80, way: 'left' })).toContain('an S'); expect(words('kingashes', { kind: 'one' })).toContain('<b>Z</b>');
	// A delta tail really does cross the middle line, and a sigma tail doesn't: the rim, just right of the grain, goes from above the line to below it
	const rim = shear => Array.from({ length: 720 }, (_, i) => Indicators.carried([1.42 * Geometry.cos(i / 2), 1.42 * Geometry.sin(i / 2)], shear)).filter(([x, y]) => x > 1 && x < 1.9 && Math.abs(y) < 0.6), lowest = shear => Math.min(...rim(shear).map(([, y]) => y));
	expect(lowest(9)).toBeLessThan(0); const far = Array.from({ length: 720 }, (_, i) => Indicators.carried([1.42 * Geometry.cos(i / 2), 1.42 * Geometry.sin(i / 2)], 9)).filter(([x]) => x > 4); expect(far.length).toBeGreaterThan(5); for (const [, y] of far) expect(y).toBeGreaterThan(0);
	expect(words('kinoffset', { up: 40, sideways: 0, dip: 45 })).toMatch(/dips east looks shifted <b>40 m right.*dips west looks shifted <b>40 m left/); expect(words('kincount', { right: 9, left: 7 })).toContain('No clear sense'); expect(words('kincount', { right: 18, left: 2 })).toContain('Top to the right');
});

test('a sense becomes a direction, on an outcrop and in core', () => {
	const kind = (one, way) => Forces.nameSlip(one, way).name, seen = (one, on, looking, went) => Forces.seenOn({ plane: one, line: on, looking, went });
	expect(kind(plane(45, 60), seen(plane(45, 60), line(135, 60), 45, 'up'))).toBe('reverse'); expect(kind(plane(45, 60), seen(plane(45, 60), line(135, 60), 45, 'down'))).toBe('normal'); expect(kind(plane(45, 60), seen(plane(45, 60), line(135, 60), 45, 'right'))).toBe('normal');  // looking along the strike, the dip is to the right
	// Looking north at a flat zone, right is east. From behind, it's west
	expect(seen(plane(0, 0), line(90, 0), 0, 'right')[0]).toBeCloseTo(1, 6); expect(seen(plane(0, 0), line(90, 0), 180, 'right')[0]).toBeCloseTo(-1, 6); expect(seen(plane(0, 0), line(0, 0), 0, 'right')).toBe(null); expect(seen(plane(0, 60), line(0, 0), 90, 'up')).toBe(null);
	// The south side of a vertical, east-west fault goes west: the far side, north, went right. The upper side is on the right of the strike
	expect(kind(plane(90, 90), seen(plane(90, 90), line(90, 0), 180, 'right'))).toBe('right-lateral');
	// Down a vertical hole through a plane dipping 45 to azimuth 0's far side: gamma 0 is down the dip, so the upper side going that way is normal
	const core = more => { const { plane, way } = Forces.seenInCore({ hole: line(0, 90), alpha: 45, beta: 0, gamma: 0, isAlong: true, ...more }); return kind(plane, way); };
	expect(core({})).toBe('normal'); expect(core({ isAlong: false })).toBe('reverse'); expect(core({ gamma: 180 })).toBe('reverse');
	// A hole that comes at a plane from below has the upper side down the hole, so the same words mean the opposite
	const under = { hole: line(90, 20), alpha: Geometry.coreFromPlane(line(90, 20), plane(0, 60)).alpha, beta: Geometry.coreFromPlane(line(90, 20), plane(0, 60)).beta }, along = Geometry.arrowInCore(under.hole, under.alpha, under.beta, 0), made = Forces.seenInCore({ ...under, gamma: 0, isAlong: true });
	expect(Geometry.angleOfPlanes(made.plane, plane(0, 60))).toBeLessThan(0.01); expect(Geometry.dot(along, made.way)).toBeCloseTo(Geometry.dot(Geometry.lineVector(under.hole), Geometry.poleVector(plane(0, 60))) >= 0 ? 1 : -1, 6);
	for (const gamma of [0, 50, 120, 180, 300]) expect(apart(Geometry.lineFrom(Geometry.arrowInCore(line(37, 62), 40, 110, gamma)), Geometry.lineInCore(line(37, 62), 40, 110, gamma))).toBeLessThan(1e-4);
});

test('the lists hold together', () => {
	const { TERMS, GROUPS, HOME, FAULT_ROCKS, SYMBOLS, TIGHT } = Facts; expect(TERMS.length).toBeGreaterThan(100); for (const all of [TERMS, HOME, FAULT_ROCKS, SYMBOLS]) expect(new Set(all.map(({ name }) => name)).size).toBe(all.length);
	for (const { name, means, note, group } of TERMS) { expect(means, name).not.toMatch(/\.$/); expect(note, name).toMatch(/[.?)”]$/); expect(GROUPS).toContain(group); } expect([5, 20, 50, 100, 150].map(angle => Facts.called(TIGHT, angle))).toEqual(['Isoclinal', 'Tight', 'Close', 'Open', 'Gentle']);
	for (const { name } of Practice.KINDS) expect(name.length, name).toBeLessThanOrEqual(25);
});

// ── The lessons and problems ─────────────────
test('faults, folds and shear are drawn and described the right way round', () => {
	const words = (name, values) => Explorers[name].show(values).words;
	// Foliation: 45 degrees at first, and 31.7 at a shear strain of 1 (tan 2θ = 2/strain)
	expect(Figures.foliationAngle(0.0001)).toBeCloseTo(45, 2);
	expect(Figures.foliationAngle(1)).toBeCloseTo(31.717, 2);
	// Dipping 45, a 40 m lift shifts the bed 40 m the way it dips, east. From the south, the far side went right
	expect(words('traces', { up: 40, dip: 45 })).toMatch(/40 m.*right-lateral/);
	expect(words('traces', { up: -40, dip: 45 })).toContain('left-lateral');
	// Overturned only where the bed has turned past vertical, and only there is it steeper than the cleavage
	let turned = 0;
	for (let at = 0; at <= 100; at++) { const { dip, isUpright, sameWay } = Figures.spotOn(at); if (!isUpright) turned++; expect(!isUpright, `at ${at}`).toBe(sameWay && dip > Figures.LEAN); }
	expect(turned).toBeGreaterThan(10);
	// Left steps open on left-lateral faults, and right steps on right-lateral ones
	for (const [flipped, slip, opens] of [['', -20, true], ['', 20, false], ['yes', 20, true], ['yes', -20, false]]) expect(words('jog', { flipped, slip }).includes('pulls open')).toBe(opens);
	// A gap is drawn as a vein, and an overlap as crushed rock
	expect(Figures.jog({ slip: -20 })).toContain('vein-fill'); expect(Figures.jog({ slip: 20 })).toContain('crush-fill');
	expect(words('nose', { syncline: '', plunge: 20, trend: 90 })).toContain('towards 090');
	expect(words('nose', { syncline: 'yes', plunge: 20, trend: 90 })).toContain('towards 270');
});

test('bedding and cleavage problems never sit at the hinge', () => {
	let seed = 8;
	const random = () => { seed = seed * 48271 % 2147483647; return seed / 2147483647; }, kind = Practice.KINDS.find(({ id }) => id === 'cleavage');
	for (let i = 0; i < 300; i++) {
		const [, bedding, one, cleavage, two] = kind.make(random).ask.match(/dips (\d+)\u00b0 (\w+), and cleavage dips (\d+)\u00b0 (\w+)/), apart = one === two ? Math.abs(cleavage - bedding) : 180 - cleavage - bedding;
		expect(Math.abs(apart - 90), `${bedding} ${one}, ${cleavage} ${two}`).toBeGreaterThanOrEqual(20);
	}
});

test('the hardest push is midway between two faults', () => {
	let seed = 3;
	const random = () => { seed = seed * 48271 % 2147483647; return seed / 2147483647; }, kind = Practice.KINDS.find(({ id }) => id === 'push');
	for (let i = 0; i < 60; i++) {
		const { figure, choices } = kind.make(random), [one, two] = figure.net.planes, push = Geometry.lineVector(choices.find(({ right }) => right).value);
		const from = plane => 90 - Geometry.angleBetween(push, Geometry.poleVector(plane));  // between the push and each fault
		expect(Math.abs(from(one) - 30)).toBeLessThan(2); expect(Math.abs(from(two) - 30)).toBeLessThan(2);
		expect(90 - Geometry.angleBetween(push, Geometry.lineVector(Geometry.intersection(one, two)))).toBeLessThan(3);
	}
});

// ── The page ─────────────────────────────────

test('a lesson: play, check yourself, and it\u2019s remembered', async ({ page }) => {
	await page.goto('./');
	await page.locator('.lesson-row', { hasText: 'How to say which way' }).click();
	await expect(page.locator('.explorer-words')).toContainText('045/60 SE');
	await page.locator('.slider input').first().fill('200');
	await expect(page.locator('.explorer-words')).toContainText('200/60 W');
	const before = await page.locator('.explorer .figure').innerHTML();
	await page.locator('.explorer .figure').focus();
	await page.keyboard.press('ArrowRight');
	expect(await page.locator('.explorer .figure').innerHTML()).not.toBe(before);
	await page.locator('#lesson .answer-choice', { hasText: '110' }).click();
	await expect(page.locator('#lesson .answer')).toContainText('Not quite');
	await page.click('#lesson .answer button');
	await page.locator('#lesson .answer-choice', { hasText: '290' }).click();
	await expect(page.locator('#lesson .answer')).toContainText('Yes.');
	await page.reload();
	await expect(page.locator('.lesson-title')).toHaveText('Strike and dip');
	await page.click('text=All lessons');
	await expect(page.locator('.lesson-done')).toHaveCount(1);
	await expect(page.locator('#lesson-list .main')).toHaveText('Next: Trend and plunge');
});

test('practice keeps score, and explains', async ({ page }) => {
	await page.goto('./');
	await tab(page, 'practice');
	await page.selectOption('#practice-kind', 'thickness');
	await page.locator('#problem .answer-choice').first().click();
	await expect(page.locator('#problem .answer')).toContainText('sin(');
	await expect(page.locator('#problem .answer-right')).toHaveCount(1);
	await expect(page.locator('#practice-kind option:checked')).toHaveText(/True thickness \([01] of 1\)/);
	await page.click('#practice-next');
	await expect(page.locator('#problem .answer-choice').first()).toBeEnabled();
	await page.locator('#problem .answer-choice').first().click();
	await page.click('text=Read the lesson');
	await expect(page.locator('.lesson-title')).toHaveText('True thickness');
});

test('core angles, in every convention, and as a list', async ({ page }) => {
	await page.goto('./');
	await tool(page, 'core');
	await type(page, { 'hole-trend': 225, 'hole-plunge': -45, alpha: 60, beta: 320, length: 10 });
	const result = page.locator('#tool-answer .result');
	await expect(result).toHaveText('295/70 NE');
	await expect(page.locator('#tool-answer')).toContainText('70/025');
	await expect(page.locator('#tool-answer')).toContainText('True thickness: 8.66');
	// The same vein, measured from the top line, anticlockwise: 180 + 40 = 220
	await page.click('text=How beta was measured');
	await page.click('label:has([name="pick-beta-line"][value="top"])');
	await page.click('label:has([name="pick-beta-turning"][value="anti"])');
	await page.fill('#box-beta', '220');
	await expect(result).toHaveText('295/70 NE');
	await page.click('text=Do a whole list');
	await page.fill('#core-paste', '101.4 225 -45 60 220\nnonsense 12\n110 225 -45 60 220');
	await expect(page.locator('#core-list tbody tr')).toHaveCount(3);
	await expect(page.locator('#core-list tbody tr').first()).toContainText('101.4');
	await expect(page.locator('#core-list tbody tr').first()).toContainText('295');
	await expect(page.locator('#core-list')).toContainText('Can\u2019t read');
	// Written the other way, it's still the same plane
	await page.click('label:has([name="pick-format"][value="direction"])');
	await expect(page.locator('#core-list tbody tr').first()).toContainText('025');
	await page.fill('#box-alpha', '95');
	await expect(page.locator('#tool-answer')).toContainText('Alpha goes from 0 to 90');
});

test('planning a hole gives back what core angles would', async ({ page }) => {
	await page.goto('./');
	await tool(page, 'plan');
	await type(page, { 'target-direction': 295, 'target-dip': 70, 'plan-trend': 225, 'plan-plunge': 45 });
	await expect(page.locator('#tool-answer .result')).toHaveText('Alpha 60\u00b0, beta 320\u00b0');
	await expect(page.locator('#tool-answer')).toContainText('87% of the length');
	// Changing how planes are written keeps the plane
	await page.click('label:has([name="pick-format"][value="direction"])');
	await expect(page.locator('#box-target-direction')).toHaveValue('025');
	await expect(page.locator('#tool-answer .result')).toHaveText('Alpha 60\u00b0, beta 320\u00b0');
});

test('the stereonet: add, paste, a fold, remove and put back', async ({ page }) => {
	await page.goto('./');
	await tool(page, 'stereonet');
	await type(page, { 'net-direction': '045', 'net-dip': 60 });
	await page.click('#net-add');
	await expect(page.locator('.net-list li')).toHaveCount(1);
	await page.click('#net-clear');
	await page.click('text=Paste a list');
	await page.fill('#net-paste', '10 60\n30/50\n55, 42\n80\t40\n105 42 SW\n130 50\n150 60\n999 10');
	await page.click('#net-paste-add');
	await expect(page.locator('#net-paste-status')).toContainText('Added 7. 1 couldn\u2019t be read');
	await expect(page.locator('#tool-answer .result')).toHaveText(/^Fold axis/);
	await page.reload();
	await expect(page.locator('.net-list li')).toHaveCount(7);
	await page.click('#net-clear');
	await expect(page.locator('.net-list')).toHaveCount(0);
	await page.click('#net-undo');
	await expect(page.locator('.net-list li')).toHaveCount(7);
});

test('the other tools', async ({ page }) => {
	await page.goto('./');
	const result = page.locator('#tool-answer .result');
	await tool(page, 'apparent');
	await type(page, { 'bed-direction': 0, 'bed-dip': 45, section: 45 });
	await expect(result).toHaveText('35\u00b0');
	await tool(page, 'planes');
	await type(page, { 'one-direction': 0, 'one-dip': 90, 'two-direction': 270, 'two-dip': 30 });
	await expect(result).toHaveText('30 \u2192 000');
	await tool(page, 'rake');
	await type(page, { 'fault-direction': 90, 'fault-dip': 90, rake: 25 });
	await expect(result).toHaveText('25 \u2192 090');
	await page.click('label:has([name="pick-rake-from"][value="line"])');
	await type(page, { 'scratch-trend': 0, 'scratch-plunge': 10 });
	await expect(page.locator('#tool-answer')).toContainText('isn\u2019t in the plane');
	await tool(page, 'points');
	await type(page, { 'A-east': 0, 'A-north': 0, 'A-elevation': 0, 'B-east': 100, 'B-north': 0, 'B-elevation': -100, 'C-east': 0, 'C-north': 50, 'C-elevation': 0 });
	await expect(result).toHaveText('000/45 E');
});

test('the newer tools answer', async ({ page }) => {
	const answer = page.locator('#tool-answer'), says = words => expect(answer).toContainText(words), fill = async name => { await tool(page, name); await page.locator('#tool-fields .example').click(); }, pick = (id, value) => page.click(`label:has([name="pick-${id}"][value="${value}"])`);
	await page.goto('./');
	await fill('convert'); await says('4 converted'); await says('054/60 SE'); await says('229/35 NW'); await says('N54E 60SE'); await page.fill('#box-convert-list', '045/60 NE\n045/60'); await says('Can’t read: 045/60 NE'); await pick('format', 'direction'); await page.fill('#box-convert-list', '60/135'); await says('054/60 SE'); await pick('format', 'strike');
	await fill('rings'); await says('084/55 S'); await says('off by'); await page.fill('#box-rings-list', '060 60 50\n330 55 35'); await says('2 planes fit'); await page.fill('#box-rings-list', '060 60 50\n062 61 35'); await says('nearly the same way'); await page.fill('#box-rings-list', '060 60 5\n240 60 85\n150 60 85'); await says('Nothing fits'); await page.fill('#box-rings-list', '060 60'); await says('Can’t read');
	await fill('limbs'); await says('Open, steeply inclined'); await page.fill('#box-limb1-direction', '215'); await page.fill('#box-limb1-dip', '20'); await pick('limb-over', '2'); await says('Close'); await page.fill('#box-limb2-dip', '20'); await says('parallel');
	await fill('ground'); await says('thick'); await type(page, { 'ground-direction': 0, 'ground-dip': 30, 'ground-towards': 90, 'ground-far': '1,000', 'ground-slope': 0 }); await says('500 thick'); await pick('ground-what', 'deep'); await type(page, { 'ground-dip': 45, 'ground-far': 100, 'ground-rise': 20 }); await says('120 below you'); await type(page, { 'ground-towards': 270, 'ground-rise': 0 }); await says('worn away');
	await fill('untilt'); await says('went towards'); await type(page, { 'tilt-direction': 0, 'tilt-dip': 60, 'inside-direction': 0, 'inside-dip': 60 }); await says('Flat'); await pick('tilt-kind', 'line'); await type(page, { 'inside-trend': 90, 'inside-plunge': 60 }); await says('Towards 090'); await says('It was level');
	await fill('slip'); await says('of slip'); await type(page, { 'marker-direction': 0, 'slip-rake': 90, 'slip-shift': 40, 'slipped-dip': 90 }); await says('40 of slip'); await type(page, { 'marker-direction': '090', 'marker-dip': 90 }); await says('can’t tell you');
	await fill('riedel'); await says('near 115'); await says('085'); await pick('riedel-way', 'left'); await says('near 025');
	await fill('stress'); await says('left-lateral'); await says('strike-slip faulting'); await type(page, { 'stress-water': '28' }); await says('It would slip'); await type(page, { 'stress-water': '45' }); await says('It would open'); await type(page, { 'stress-small': '70' }); await says('Swap them');
	await fill('mohr'); await says('It holds'); await type(page, { 'mohr-water': '24' }); await says('It breaks'); await says('30° from the hardest push');
	await fill('shear'); await says('2.4'); await type(page, { 'shear-angle': '45' }); await says('No shear yet'); await type(page, { 'shear-angle': '60' }); await says('steeper than that');
	await fill('sense'); await says('Reverse'); await says('Top to the 315 (NW), going up at 60°'); await pick('sense-went', 'down'); await says('Normal'); await type(page, { 'streak-trend': 45, 'streak-plunge': 0, 'sense-looking': 315 }); await says('nearly level'); await pick('sense-went', ''); await says('ateral'); await type(page, { 'streak-trend': 315, 'streak-plunge': 40 }); await says('can’t lie on it'); await pick('sense-from', 'core'); await page.locator('#tool-fields .example').click(); await says('The plane is');
	await fill('slope'); await says('It could move'); await says('as a wedge'); await type(page, { 'joint1-direction': 180, 'joint1-dip': 80, 'joint2-direction': '', 'joint2-dip': '' }); await says('leaning into the face'); await type(page, { 'joint1-dip': 10 }); await says('Not by these joints');
	await tool(page, 'terms'); await type(page, { 'terms-find': 'dextral' }); await says('Strike-slip fault'); await type(page, { 'terms-find': 'zzz' }); await says('isn’t here');
	// What was added to the older ones
	await tool(page, 'core'); await type(page, { 'hole-trend': 0, 'hole-plunge': 90, alpha: 45, beta: 0, gamma: 90 }); await says('The line on it points 00 → '); await tool(page, 'apparent'); await type(page, { 'bed-direction': 0, 'bed-dip': 20, section: 90, 'section-times': 10 }); await says('draw it at 75°');
	await tool(page, 'stereonet'); await page.click('text=Paste a list'); await page.fill('#net-paste', '200 60\n205 63\n198 58\n210 61\n203 66'); await page.click('#net-paste-add'); await says('good to about 5° either way'); await pick('net-crowd', 'yes'); await expect(page.locator('.net-crowd').first()).toBeAttached();
	await tool(page, 'points'); await type(page, { 'A-east': '512,000', 'A-north': '5,592,000', 'A-elevation': '400', 'B-east': '512,100', 'B-north': '5,592,000', 'B-elevation': '300', 'C-east': '512,000', 'C-north': '5,592,050', 'C-elevation': '400' }); await says('000/45 E');
});

test('notable places can be looked up', async ({ page }) => {
	await page.goto('./'); await tool(page, 'cases');
	const answer = page.locator('#tool-answer'); await expect(answer.locator('.case')).toHaveCount(40);
	await page.selectOption('#box-cases-region', 'Canada'); await expect(answer.locator('.case')).toHaveCount(16);
	await page.selectOption('#box-cases-region', ''); await page.fill('#box-cases-find', 'Lewis Thrust'); await expect(answer.locator('h3').first()).toHaveText('Lewis Thrust');
	await page.fill('#box-cases-find', 'zzz'); await expect(answer).toContainText('No place here matches');
});
