// The Resource Estimation Guide's tests
import { test, expect } from './.site/tests/kit/common.mjs';
import { load, guideTests, tool, type, pick } from './.site/tests/kit/guide.mjs';

const DOCS = '../docs/resource-estimation';
const made = await load(['estimate', 'solid', 'resources', 'facts', '../../../assets/js/cases', 'places', 'figures', 'questions', 'practice', 'models', 'explorers', 'lessons'], 'Estimate, Solid, Resources, Facts, Places, Figures, Questions, Practice, Models, Explorers, Lessons', DOCS), { Estimate: E, Solid: S, Resources } = made;
const TOOLS = ['size', 'compare', 'sections', 'mesh', 'surface', 'fault', 'width', 'contact', 'composite', 'probability', 'cap', 'cluster', 'variogram', 'krige', 'cross', 'swath', 'cutoff', 'curve', 'spacing', 'match', 'change', 'review', 'uranium', 'potash', 'brine', 'cases', 'terms'];
guideTests({ name: 'Resource Estimation Guide', docs: DOCS, made, tools: TOOLS, examples: TOOLS.filter(name => !['review', 'cases', 'terms'].includes(name)) });

// Seven samples around one point: chapters 11 and 12 of Isaaks and Srivastava, An Introduction to Applied Geostatistics (1989)
const SEVEN = [[61, 139, 477], [63, 140, 696], [64, 129, 227], [68, 128, 646], [71, 140, 606], [73, 141, 791], [75, 128, 783]].map(([x, y, grade]) => ({ x, y, grade })), SPOT = { x: 65, y: 137 };
test('kriging and inverse distance match a textbook’s worked example', () => {
	const one = E.krige(SEVEN, SPOT, { nugget: 0, sill: 10, range: 10, shape: 'curve' }); [0.173, 0.318, 0.129, 0.086, 0.151, 0.057, 0.086].forEach((weight, i) => expect(one.weights[i], `sample ${i + 1}`).toBeCloseTo(weight, 3));
	expect(one.grade).toBeCloseTo(592.7, 1); expect(one.variance).toBeCloseTo(8.96, 2); expect(E.inverse(SEVEN, SPOT, 1).grade).toBeCloseTo(594, 0); expect(E.nearest(SEVEN, SPOT).sample.grade).toBe(696);
});

test('kriging behaves as it should', () => {
	const model = { nugget: 0.3, sill: 1, range: 20, across: 8, turn: 40 };
	expect(E.krige(SEVEN, { x: 63, y: 140 }, { ...model }).grade, 'at a sample, it gives that sample').toBeCloseTo(696, 6); expect(E.krige(SEVEN, { x: 63, y: 140 }, model).variance).toBeCloseTo(0, 6);
	expect(E.sum(E.krige(SEVEN, SPOT, model, { wide: 5, tall: 5 }).weights)).toBeCloseTo(1, 9); for (const weight of E.krige(SEVEN, SPOT, { nugget: 1, sill: 1, range: 20 }).weights) expect(weight, 'all nugget').toBeCloseTo(1 / 7, 9);
	expect(E.krige(SEVEN, SPOT, model, { wide: 6, tall: 6 }).variance, 'a block is surer than a point').toBeLessThan(E.krige(SEVEN, SPOT, model).variance); expect(E.krige([...SEVEN, { ...SEVEN[0] }], SPOT, model), 'two in one place').toBe(null);
	// Turned to point east, 10 m east is 10 m, and 10 m north counts as 10 × 20 ÷ 8
	const east = { range: 20, across: 8, turn: 90 }; expect(E.apart({ x: 0, y: 0 }, { x: 10, y: 0 }, east)).toBeCloseTo(10, 9); expect(E.apart({ x: 0, y: 0 }, { x: 0, y: 10 }, east)).toBeCloseTo(25, 9);
});

test('composites, caps and crowded holes, by hand', () => {
	const rows = [{ from: 0, to: 0.5, grade: 10 }, { from: 0.5, to: 2, grade: 2 }, { from: 2, to: 3, grade: 1 }, { from: 4, to: 4.5, grade: 3 }], { made: list, dropped } = E.composite(rows, 2);
	expect(list.map(({ grade }) => grade)).toEqual([4, 1]); expect(list[1].cover).toBe(0.5); expect(dropped.length).toBe(1); expect(E.average(rows.slice(0, 3))).toBeCloseTo(3, 9);
	const cut = E.cap([1, 2, 3, 94], 14); expect(cut.after.mean).toBe(5); expect(cut.many).toBe(1); expect(cut.lost).toBeCloseTo(0.8, 9); expect(E.richest([...Array(9).fill(1), 91]).top).toBeCloseTo(0.91, 9);
	const even = [[5, 5], [15, 5], [5, 15], [15, 15]].map(([x, y]) => ({ x, y, grade: x })); expect(E.decluster(even, 10).mean).toBeCloseTo(10, 6);
	const crowd = [{ x: 0, y: 0, grade: 10 }, { x: 0.001, y: 0, grade: 10 }, { x: 0, y: 0.001, grade: 10 }, { x: 100, y: 100, grade: 2 }]; expect(E.decluster(crowd, 10).mean).toBeCloseTo(6, 2);
});

test('variograms, by hand', () => {
	const line = [1, 3, 2, 6].map((grade, i) => ({ x: i, y: 0, grade })), bins = E.pairs(line, { lag: 1, many: 3 }); expect(bins.map(({ count }) => count)).toEqual([3, 2, 1]); expect(bins[0].gamma).toBeCloseTo((4 + 1 + 16) / 6, 9); expect(bins[1].gamma).toBeCloseTo((1 + 9) / 4, 9); expect(E.pairs(line, { lag: 1, many: 3, turn: 0 })).toEqual([]); expect(E.pairs(line, { lag: 1, many: 3, turn: 90 }).length).toBe(3);
	const model = { nugget: 2, sill: 10, range: 100 }; expect(E.gamma(0, model)).toBe(0); expect(E.gamma(50, model)).toBeCloseTo(2 + 8 * 0.6875, 9); expect(E.gamma(100, model)).toBe(10); expect(E.gamma(500, model)).toBe(10); expect(E.gamma(100, { ...model, shape: 'curve' })).toBeCloseTo(2 + 8 * 0.9502, 3);
	const found = E.fit(Array.from({ length: 12 }, (_, i) => ({ far: (i + 1) * 10, gamma: E.gamma((i + 1) * 10, { nugget: 0.3, sill: 1, range: 75 }), count: 50 })), 1); expect(found.nugget).toBeCloseTo(0.3, 6); expect(found.sill).toBeCloseTo(1, 6); expect(found.range).toBeCloseTo(75, 0);
});

test('tonnes, cut-offs, dilution and curves, by hand', () => {
	expect(E.tonnes({ long: 100, wide: 50, thick: 2, density: 3 })).toBe(30000); expect(E.ounces(1e6, 1)).toBeCloseTo(32150.7, 0); expect(E.pounds(1e6, 1)).toBeCloseTo(22046200, 0);
	const gold = E.cutoff({ price: 3110.35, recovery: 90, milling: 18, mining: 9 }); expect(gold.worth).toBeCloseTo(90, 6); expect(gold.marginal).toBeCloseTo(0.2, 6); expect(gold.full).toBeCloseTo(0.3, 6); expect(E.cutoff({ price: 4, metal: 'lb', recovery: 100, milling: 22.0462 }).marginal).toBeCloseTo(0.25, 6);
	const mill = E.diluted({ many: 100, grade: 6, extra: 20, lost: 10 }); expect(mill.many).toBeCloseTo(108, 9); expect(mill.grade).toBeCloseTo(5, 9); expect(mill.metal).toBeCloseTo(0.9, 9);
	// Lognormal, average 1, CV 1: above 1, the share of tonnes is N(−0.4163), and of metal N(+0.4163)
	const one = E.above({ mean: 1, cv: 1, cut: 1 }); expect(one.tonnes).toBeCloseTo(0.3386, 3); expect(one.metal).toBeCloseTo(0.6614, 3); expect(one.grade).toBeCloseTo(0.6614 / 0.3386, 2); expect(E.normal(1.96)).toBeCloseTo(0.975, 4);
	for (const cv of [0.4, 1, 2]) { let last = null; for (let cut = 0; cut < 3; cut += 0.1) { const now = E.above({ mean: 1, cv, cut }); if (last) { expect(now.metal).toBeLessThanOrEqual(last.metal + 1e-9); expect(now.tonnes).toBeLessThanOrEqual(last.tonnes + 1e-9); if (now.tonnes > 1e-6) expect(now.grade).toBeGreaterThanOrEqual(cut - 1e-6); } last = now; } }
	expect(E.evened({ wide: 0, tall: 0 }, { nugget: 0, sill: 1, range: 50 })).toBeCloseTo(0, 6); expect(E.evened({ wide: 60, tall: 60 }, { nugget: 0.2, sill: 1, range: 50 })).toBeGreaterThan(E.evened({ wide: 10, tall: 10 }, { nugget: 0.2, sill: 1, range: 50 }));
});

test('the made-up deposit is what the lessons say it is', () => {
	const ore = E.blocks().filter(block => block.ore), spread = (list, by) => E.stats(list.map(block => block[by])); let last = 0;
	for (const gap of [100, 50, 25]) { const all = E.estimate({ gap }).filter(block => block.ore), now = spread(all, 'grade').spread; expect(now, `${gap} m: smoother than the rock`).toBeLessThan(spread(all, 'real').spread); expect(now, `${gap} m`).toBeGreaterThan(last); last = now; expect(spread(all, 'grade').mean / spread(all, 'real').mean, `${gap} m: the average holds up`).toBeGreaterThan(0.85); expect(spread(all, 'grade').mean / spread(all, 'real').mean).toBeLessThan(1.18); }
	expect(ore.length).toBeGreaterThan(150); const near = turn => E.pairs(E.truth().filter(spot => spot.ore).map(({ x, y, score }) => ({ x, y, grade: score })), { lag: 20, many: 2, turn, open: 3 })[1].gamma; expect(near(90), 'alike along the layer').toBeLessThan(near(0));
	// The pit: walls no steeper than 45°, never a loss, and a better price never makes it smaller
	const all = E.estimate({ gap: 50 }); let before = E.pit(all, { price: 1500, mining: 9, milling: 50 }); for (const price of [2000, 3000, 4500]) { const now = E.pit(all, { price, mining: 9, milling: 50 }); expect(now.made).toBeGreaterThanOrEqual(before.made); now.deep.forEach((deep, i) => { expect(deep, `${price}`).toBeGreaterThanOrEqual(before.deep[i]); if (i) expect(Math.abs(deep - now.deep[i - 1])).toBeLessThanOrEqual(1); }); expect(now.deep[0]).toBeLessThanOrEqual(1); before = now; }
	expect(E.pit(all, { price: 100 }).made).toBe(0);
});

// The sum of what's in the pit has to be what the search said it made, and no other pit tried does better
test('the pit is the best one', () => {
	const all = E.estimate({ gap: 100 }), deal = { price: 2400, recovery: 90, mining: 9, milling: 50 }, one = E.pit(all, deal), worth = deal.price / E.OUNCE * 0.9, made = deep => E.sum(all.filter(({ i, j }) => j < deep[i]).map(({ grade, size }) => size * size * E.DENSITY * (Math.max(0, grade * worth - deal.milling) - deal.mining)));
	expect(made(one.deep)).toBeCloseTo(one.made, 0); for (let from = 0; from < 40; from += 3) for (let to = from + 3; to <= 40; to += 3) for (let most = 1; most <= 14; most++) { const deep = one.deep.map((_, i) => i < from || i >= to ? 0 : Math.min(most, i - from + 1, to - i)); expect(made(deep)).toBeLessThanOrEqual(one.made + 1); }
});

test('more holes mean less doubt', () => {
	const at = gap => E.spacing({ gap, wide: 60, long: 60, cv: 1, model: { nugget: 0.25, range: 130 } }); expect(at(25).quarter).toBeLessThan(at(50).quarter); expect(at(50).quarter).toBeLessThan(at(100).quarter); expect(at(50).year).toBeCloseTo(at(50).quarter / 2, 9);
});

test('every word has a meaning and a note, once', () => {
	const { TERMS } = Resources; expect(TERMS.length).toBeGreaterThan(45); expect(new Set(TERMS.map(({ id }) => id)).size).toBe(TERMS.length); for (const { name, means, note } of TERMS) { expect(means.length, name).toBeGreaterThan(12); expect(means.endsWith('.'), name).toBe(false); expect(note, name).toMatch(/[.?)”]$/); }
});

// ── Shapes ──
test('an implicit surface fits every contact, and a trend finds what’s between', () => {
	const real = S.fill(S.body, S.BODY).area, holes = S.drillBody([50, 150, 250]), points = S.signed(holes, S.BODY), share = trend => S.fill(S.implicit(points, { trend }), S.BODY).area / real;
	for (const trend of [undefined, { turn: 68, ratio: 5 }, { turn: 120, ratio: 4 }]) { const at = S.implicit(points, { trend }); for (const { x, hits } of holes) for (const y of hits.flat()) expect(at({ x, y })).toBeCloseTo(0, 6); for (const { x, y, value } of points) expect(at({ x, y })).toBeCloseTo(value, 6); }
	expect(share()).toBeLessThan(0.4); expect(share({ turn: 90 - S.BODY.dip, ratio: 6 })).toBeGreaterThan(0.93); expect(share({ turn: 90 - S.BODY.dip, ratio: 6 })).toBeLessThan(1.05);
	const folds = S.drillFold([30, 110, 190, 270]), plain = S.signed(folds, S.FOLD), area = list => S.fill(S.implicit(list), S.FOLD).area; expect(area([...plain, ...S.leaning(folds)]), 'dips help').toBeGreaterThan(area(plain) * 1.3);
	// A flat, tilted surface comes back exactly, and hiding a hole doesn't fool it
	const tilted = [[0, 0], [100, 0], [0, 100], [100, 100], [40, 60]].map(([x, y]) => ({ x, y, value: 300 + 0.2 * x - 0.1 * y })), made = S.surface(tilted, { plane: true }); expect(made.at({ x: 70, y: 20 })).toBeCloseTo(312, 6); for (const off of made.missed) expect(off).toBeCloseTo(0, 6); expect(S.surface([...tilted, tilted[0]], { plane: true })).toBe(null);
});

test('volumes and wireframes, by hand', () => {
	const list = [{ at: 50, area: 600 }, { at: 0, area: 400 }], one = S.sections(list); expect(one.plain).toBe(25000); expect(one.cone).toBeCloseTo(50 * (1000 + Math.sqrt(240000)) / 3, 6); expect(S.sections([{ at: 0, area: 0 }, { at: 30, area: 90 }]).cone, 'a cone').toBeCloseTo(900, 6); expect(S.sections(list, true).plain).toBe(25000 + 25 * 1000);
	const cube = 'v 0 0 0\nv 2 0 0\nv 2 2 0\nv 0 2 0\nv 0 0 2\nv 2 0 2\nv 2 2 2\nv 0 2 2\nf 1 4 3 2\nf 5 6 7 8\nf 1 2 6 5\nf 2 3 7 6\nf 3 4 8 7\nf 4 1 5 8', at = text => S.mesh(S.readMesh(text)), good = at(cube); expect(good.volume).toBeCloseTo(8, 9); expect(good.area).toBeCloseTo(24, 9); expect([good.open, good.mixed, good.crowded, good.flat, good.faces]).toEqual([0, 0, 0, 0, 12]); expect(good.inside).toBe(false);
	expect(at(cube.replace('\nf 4 1 5 8', '')).open).toBe(4); expect(at(cube.replace('f 5 6 7 8', 'f 8 7 6 5')).mixed).toBe(4); expect(at(cube.replace(/f (\d) (\d) (\d) (\d)/g, 'f $4 $3 $2 $1')).inside).toBe(true); expect(at(cube.replace('f 5 6 7 8', 'f 5/1/1 6/2/1 7/3/1 8/4/1')).volume).toBeCloseTo(8, 9);
	// The same pyramid as STL text, where each corner is written out every time
	const tip = [[0, 0, 0], [3, 0, 0], [0, 3, 0], [0, 0, 3]], stl = [[0, 2, 1], [0, 1, 3], [1, 2, 3], [2, 0, 3]].map(face => `facet normal 0 0 0\nouter loop\n${face.map(i => `vertex ${tip[i].join(' ')}`).join('\n')}\nendloop\nendfacet`).join('\n'), made = at(`solid a\n${stl}\nendsolid a`); expect(made.volume).toBeCloseTo(4.5, 9); expect([made.open, made.mixed, made.corners]).toEqual([0, 0, 4]); expect(S.readMesh('hello')).toBe(null); expect(S.readMesh('v 0 0 0\nf 1 2 3')).toBe(null);
});

test('faults: a layer that’s moved comes back with the right throw', () => {
	const flat = S.offset({ one: 100, two: 130, far: 80, bed: 0, dip: 60, toward: 'two' }); expect(flat.drop).toBeCloseTo(30, 9); expect(flat.heave).toBeCloseTo(30 / Math.sqrt(3), 6); expect(flat.slip).toBeCloseTo(30 / Math.sin(Math.PI / 3), 6); expect(S.offset({ one: 100, two: 130, far: 80, bed: 0, dip: 60, toward: 'one' }).drop, 'the other way, it’s reverse').toBeCloseTo(-30, 9);
	// Move a dipping layer along a fault, drill it, and work backward
	const tan = at => Math.tan(at * Math.PI / 180); for (const toward of ['one', 'two']) for (const bed of [-20, 0, 15, 35]) for (const drop of [-25, 40]) { const side = toward === 'two' ? 1 : -1, heave = drop / tan(65) * side, layer = x => 100 + x * tan(bed), moved = x => layer(x - heave) + drop, [one, two] = toward === 'two' ? [layer(0), moved(200)] : [moved(0), layer(200)]; expect(S.offset({ one, two, far: 200, bed, dip: 65, toward }).drop, `${toward} ${bed} ${drop}`).toBeCloseTo(drop, 6); }
});

test('veins, density, contacts and lists, by hand', () => {
	const one = S.minable({ long: 2, angle: 30, grade: 12, least: 1.5, wall: 0.6 }); expect(one.thick).toBeCloseTo(1, 9); expect(one.metal).toBeCloseTo(12, 9); expect(one.grade).toBeCloseTo((12 + 0.3) / 1.5, 9); const both = S.veins([{ thick: 0.5, grade: 20 }, { thick: 2, grade: 4 }]); expect(both.grade).toBeCloseTo(7.2, 9); expect(both.plain).toBe(12);
	expect(S.weighted([{ long: 1, grade: 50, density: 4.5 }, { long: 1, grade: 1, density: 2.3 }]).mass).toBeCloseTo(33.43, 2); const bins = S.contact([[-3, 1], [-1, 2], [-0.5, 4], [0.5, 6], [1.9, 8], [2.1, 5]].map(([far, grade]) => ({ far, grade })), 2); expect(bins).toEqual([{ at: -3, grade: 1, many: 1 }, { at: -1, grade: 3, many: 2 }, { at: 1, grade: 7, many: 2 }, { at: 3, grade: 5, many: 1 }]);
	expect(S.score(0.975)).toBeCloseTo(1.959964, 5); expect(S.score(0.01)).toBeCloseTo(-2.326348, 5); expect(S.score(0.5)).toBeCloseTo(0, 9); for (const { one: a, two: b } of S.matched([5, 1, 3, 2, 4], [10, 2, 6, 4, 8])) expect(b).toBeCloseTo(2 * a, 9);
	const grew = S.change({ many: 10, grade: 2 }, { many: 15, grade: 1.6 }); expect(grew.all).toBeCloseTo(4, 9); expect(grew.tonnes + grew.grade).toBeCloseTo(4, 9); expect(grew.tonnes).toBeCloseTo(9, 9); const water = S.brine({ area: 1e6, thick: 10, drain: 10, strength: 100 }); expect(water.litres).toBe(1e9); expect(water.metal).toBeCloseTo(100, 9); expect(water.carbonate).toBeCloseTo(532.3, 1); expect(S.bed({ area: 1e6, thick: 2, density: 2, grade: 25, got: 40 })).toEqual({ rock: 4e6, metal: 1e6, kept: 4e5 });
});

test('kriging quality, hiding samples, and many versions', () => {
	const model = { nugget: 0.3, sill: 1, range: 120 }, grid = []; for (let i = -2.5; i <= 2.5; i++) for (let j = -2.5; j <= 2.5; j++) grid.push({ x: i * 50, y: j * 50, grade: 1 }); grid.sort((a, b) => Math.hypot(a.x, a.y) - Math.hypot(b.x, b.y) || a.x - b.x); const at = many => S.quality(grid.slice(0, many), { x: 0, y: 0 }, model, { wide: 20, tall: 20, cells: 6 });
	expect(at(4).slope).toBeLessThan(at(16).slope); expect(at(36).slope).toBeLessThanOrEqual(1.001); expect(at(36).slope).toBeGreaterThan(0.95); expect(at(16).use).toBeGreaterThan(0.4); expect(at(16).use).toBeLessThan(1);
	// The slope and the multiplier have to agree: cov = own − variance − m, spread = own − variance − 2m
	const one = at(8), own = 1 - E.evened({ wide: 20, tall: 20, cells: 6 }, model), m = own - one.variance; expect(one.use).toBeCloseTo(m / own, 9);
	const list = S.leave(SEVEN, { way: 'nearest', model }); expect(list.length).toBe(7); expect(list[0].guess).toBe(696); const fair = S.judged([{ real: 1, guess: 2 }, { real: 3, guess: 2 }, { real: 5, guess: 6 }]); expect(fair.bias).toBeCloseTo(1 / 3, 9); expect(fair.typical).toBe(1);
	const holes = [[0, 1], [40, 3], [100, 2]].map(([x, grade]) => ({ x, grade })), all = S.versions(holes, { long: 100, step: 5, model: { nugget: 0.05, sill: 0.5, range: 50 }, many: 200 }); for (const made of all.made) for (const { x, grade } of holes) expect(made[x / 5]).toBeCloseTo(grade, 6); const mid = all.made.map(made => made[14]), { mean, spread } = E.stats(mid); expect(Math.abs(mean - all.guess[14]), 'on average, it’s the kriged answer').toBeLessThan(0.2); expect(spread).toBeGreaterThan(0.4);
});

test('stopes hold together, and never beat free choice', () => {
	const all = E.estimate({ gap: 50 }); for (const size of [10, 20, 40]) { const one = S.stopes(all, { wide: size, tall: size, cut: 1 }); expect(one.total.grade).toBeGreaterThanOrEqual(1); const over = list => E.sum(list.map(({ grade }) => grade - 1)); expect(over(one.picked)).toBeLessThanOrEqual(over(all.filter(({ grade }) => grade >= 1)) + 1e-9); } expect(S.stopes(all, { wide: 10, tall: 10, cut: 1 }).poor).toBe(0);
});

test('every real estimate is complete', () => {
	expect(made.Places.all.length).toBeGreaterThanOrEqual(15); for (const region of ['Saskatchewan', 'Canada', 'World']) expect(made.Places.all.filter(one => one.region === region).length, region).toBeGreaterThanOrEqual(5); for (const { name, shows } of made.Places.all) expect(shows.length, name).toBeGreaterThan(30);
});

test('the tools for shapes and comparing answer', async ({ page }) => {
	const answer = page.locator('#tool-answer'), fill = () => page.getByRole('button', { name: 'Fill in an example' }).click(); await page.goto('./');
	await tool(page, 'sections'); await type(page, { 'sections-rows': '0 400\n50 600', 'sections-density': '2' }); await expect(answer).toContainText('25,000 m³'); await expect(answer).toContainText('50,000 tonnes');
	await tool(page, 'mesh'); await fill(); await expect(answer).toContainText('Closed, and facing out'); await type(page, { 'mesh-text': 'v 0 0 0\nv 1 0 0\nv 0 1 0\nf 1 2 3' }); await expect(answer).toContainText('Not closed'); await type(page, { 'mesh-text': 'nothing here' }); await expect(answer).toContainText('No triangles');
	await tool(page, 'surface'); await type(page, { 'surface-rows': '0 0 100\n100 0 120\n0 100 90\n100 100 110\n50 40 106', 'surface-x': '70', 'surface-y': '20' }); await expect(answer.locator('.result')).toContainText('112 m'); await expect(answer).toContainText('toward 297');
	await tool(page, 'fault'); await type(page, { 'fault-one': '100', 'fault-two': '130', 'fault-far': '80', 'fault-bed': '0', 'fault-dip': '45' }); await expect(answer.locator('.result')).toContainText('Throw 30 m'); await expect(answer).toContainText('normal fault'); await pick(page, 'fault-side', 'one'); await expect(answer).toContainText('reverse fault');
	await tool(page, 'width'); await type(page, { 'width-rows': '2 30 12', 'width-least': '1.5', 'width-wall': '0' }); await expect(answer.locator('.result')).toContainText('8 over 1.5 m');
	await tool(page, 'contact'); await fill(); await expect(answer).toContainText('hard boundary'); await tool(page, 'compare'); await fill(); await expect(answer).toContainText('They part ways'); await tool(page, 'probability'); await fill(); await expect(answer).toContainText('not straight');
	await tool(page, 'cross'); await fill(); await expect(answer).toContainText('typically'); await tool(page, 'swath'); await fill(); await expect(answer).toContainText('Look at 1 of 5 slices');
	await tool(page, 'change'); await type(page, { 'change-many': '10,000,000', 'change-grade': '2', 'change-now': '15,000,000', 'change-new': '1.6' }); await expect(answer.locator('.result')).toContainText('+20% metal'); await expect(answer).toContainText('lower cut-off');
	await tool(page, 'uranium'); await type(page, { 'uranium-rows': '1 50 4.5\n1 1 2.3' }); await expect(answer.locator('.result')).toContainText('33.4%');
	await tool(page, 'potash'); await pick(page, 'potash-from', 'area'); await type(page, { 'potash-area': '1', 'potash-thick': '2', 'potash-density': '2', 'potash-grade': '25', 'potash-got': '40' }); await expect(answer.locator('.result')).toContainText('4 million tonnes');
	await tool(page, 'brine'); await type(page, { 'brine-area': '1', 'brine-thick': '10', 'brine-pores': '20', 'brine-drain': '10', 'brine-strength': '100' }); await expect(answer.locator('.result')).toContainText('532 tonnes LCE'); await expect(answer).toContainText('2 times as much');
	await tool(page, 'cases'); await type(page, { 'cases-find': 'kriged' }); await expect(answer).toContainText('Cigar Lake');
});

test('the tools answer', async ({ page }) => {
	const answer = page.locator('#tool-answer'); await page.goto('./');
	await tool(page, 'size'); await type(page, { 'size-long': '1,000', 'size-wide': '100', 'size-thick': '10', 'size-density': '3', 'size-grade': '3.11035' }); await expect(answer).toContainText('300,000 ounces'); await pick(page, 'size-from', 'tonnes'); await type(page, { 'size-tonnes': '2,000,000', 'size-grade': '1' }); await pick(page, 'size-unit', 'percent'); await expect(answer).toContainText('20,000 tonnes of metal');
	await tool(page, 'composite'); await type(page, { 'composite-rows': 'from, to, au\n0 0.5 10\n0.5 2 2\n2 4 1', 'composite-long': '2' }); await expect(answer).toContainText('2 composites'); await type(page, { 'composite-rows': '0 2 1\n1 3 1' }); await expect(answer).toContainText('before the one above it ends'); await type(page, { 'composite-rows': '0 2 1\nsoft clay' }); await expect(answer).toContainText('can’t be read');
	await tool(page, 'cap'); await page.getByRole('button', { name: 'Fill in an example' }).click(); await expect(answer).toContainText('Think about a cap'); await type(page, { 'cap-rows': '1 1 1 1 1 1 1 1 1 1 1 1', 'cap-limit': '' }); await expect(answer).toContainText('No strong case');
	await tool(page, 'cluster'); await page.getByRole('button', { name: 'Fill in an example' }).click(); await expect(answer).toContainText('too high');
	await tool(page, 'variogram'); await page.getByRole('button', { name: 'Fill in an example' }).click(); await expect(answer).toContainText('Range about'); await type(page, { 'variogram-nugget': '0.05', 'variogram-sill': '0.3', 'variogram-range': '12' }); await expect(answer).toContainText('Your curve'); await pick(page, 'variogram-kind', 'map'); await expect(page.locator('#box-variogram-map')).toBeVisible();
	await tool(page, 'krige'); await type(page, { 'krige-rows': SEVEN.map(({ x, y, grade }) => `${x} ${y} ${grade}`).join('\n'), 'krige-x': '63', 'krige-y': '140', 'krige-size': '0', 'krige-range': '10', 'krige-nugget': '0' }); await expect(answer.locator('.result')).toContainText('696'); await type(page, { 'krige-rows': '1 1 1\n1 1 2' }); await expect(answer).toContainText('in the same place');
	await tool(page, 'spacing'); await page.getByRole('button', { name: 'Fill in an example' }).click(); await expect(answer).toContainText('Nine times in ten');
	await tool(page, 'cutoff'); await type(page, { 'cutoff-price': '3,110.35', 'cutoff-back': '90', 'cutoff-paid': '100', 'cutoff-milling': '18', 'cutoff-mining': '9' }); await expect(answer.locator('.result')).toContainText('0.2 g/t'); await expect(answer).toContainText('0.3 g/t if it has to pay');
	await tool(page, 'match'); await type(page, { 'match-many': '100,000', 'match-grade': '2', 'match-mill': '115,000', 'match-got': '1.75' }); await expect(answer).toContainText('Extra waste');
	await tool(page, 'review'); await pick(page, 'review-held', 'no'); await pick(page, 'review-cut', 'no'); await expect(answer).toContainText('Don’t lean on it yet');
	await tool(page, 'terms'); await type(page, { 'terms-find': 'sill' }); await expect(answer).toContainText('levels off');
});
