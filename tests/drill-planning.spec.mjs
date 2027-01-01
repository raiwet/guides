// The Drill Planning and Targeting Guide's tests
import { test, expect } from './.site/tests/kit/common.mjs';
import { load, guideTests, tool, type, pick } from './.site/tests/kit/guide.mjs';

const DOCS = '../docs/drill-planning';
const made = await load(['../../../assets/js/geometry', '../../../assets/js/cases', 'aim', 'plans', 'facts', 'places', 'figures', 'questions', 'practice', 'explorers', 'lessons'], 'Geometry, Aim, Plans, Facts, Places, Figures, Practice, Explorers, Lessons', DOCS), { Aim, Plans, Figures, Facts, Geometry, Practice } = made;
const TOOLS = ['aim', 'landing', 'dipfrom', 'plane', 'project', 'fan', 'fence', 'lines', 'grid', 'chain', 'worth', 'weigh', 'survey', 'stages', 'portfolio', 'rank', 'miss', 'calib', 'budget', 'bids', 'schedule', 'assays', 'land', 'track', 'claim', 'ready', 'cases', 'terms'];
guideTests({ name: 'Drill Planning and Targeting Guide', docs: DOCS, made, tools: TOOLS, examples: TOOLS.filter(name => !['ready', 'cases', 'terms'].includes(name)) });

const HERE = { east: 0, north: 0, up: 100 };
test('a straight hole ends where it should', () => {
	const end = Aim.path({ collar: HERE, azimuth: 90, dip: 60, length: 200 }).at(-1); expect(end.east).toBeCloseTo(100, 6); expect(end.north).toBeCloseTo(0, 6); expect(end.up).toBeCloseTo(100 - 173.205, 3); expect(end.at).toBe(200);
	const south = Aim.path({ collar: HERE, azimuth: 180, dip: 45, length: 100 }).at(-1); expect(south.north).toBeCloseTo(-70.711, 3); expect(Aim.path({ collar: HERE, azimuth: 0, dip: 90, length: 53 }).at(-1).up).toBeCloseTo(47, 6);
});

test('a bending hole follows its curve', () => {
	// Flattening at a steady rate makes part of a circle: 90° over 900 m has a radius of 1800 ÷ π. From straight down to level, it goes one radius across and one down
	const lift = Aim.path({ collar: { east: 0, north: 0, up: 0 }, azimuth: 90, dip: 90, lift: 10, length: 900 }).at(-1), radius = 1800 / Math.PI; expect(lift.east).toBeCloseTo(radius, 0); expect(-lift.up).toBeCloseTo(radius, 0); expect(lift.dip).toBeCloseTo(0, 6);
	const swing = Aim.path({ collar: { east: 0, north: 0, up: 0 }, azimuth: 0, dip: 5, walk: 3, length: 300 }).at(-1); expect(swing.east, 'right is clockwise: from north toward east').toBeGreaterThan(20); expect(swing.azimuth).toBeCloseTo(9, 9);
});

test('what a hole hits, by hand', () => {
	// A plane through (0, 0, 100) striking north and dipping 90: a hole from 100 m east at 45° gets there at 141.4 m, at 45° to the core
	const wall = { strike: 0, dip: 90, through: HERE }, one = Aim.hit({ collar: { east: 100, north: 0, up: 100 }, azimuth: 270, dip: 45, length: 200 }, wall); expect(one.at).toBeCloseTo(141.421, 2); expect(one.place.up).toBeCloseTo(0, 2); expect(one.alpha).toBeCloseTo(45, 6);
	expect(Aim.hit({ collar: { east: 100, north: 0, up: 100 }, azimuth: 270, dip: 45, length: 140 }, wall), 'too short').toBe(null); expect(Aim.hit({ collar: { east: 100, north: 0, up: 100 }, azimuth: 90, dip: 45, length: 900 }, wall), 'going away').toBe(null);
	// Dipping 60 east, drilled square on: 30° down to the west. From 200 m east of it at surface, that's 200 × sin 60
	const lean = { strike: 0, dip: 60, through: HERE }, square = Aim.hit({ collar: { east: 200, north: 0, up: 100 }, azimuth: 270, dip: 30, length: 400 }, lean); expect(square.at).toBeCloseTo(173.205, 2); expect(square.alpha).toBeCloseTo(90, 4);
	// The section's sum agrees with the 3D one
	for (const vein of [40, 60, 80]) for (const dip of [45, 60, 75]) { const flat = Aim.onSection({ out: 120, vein, dip }), solid = Aim.hit({ collar: { east: 120, north: 0, up: 100 }, azimuth: 270, dip, length: 900 }, { strike: 0, dip: vein, through: HERE }); expect(flat.long, `${vein} and ${dip}`).toBeCloseTo(solid.at, 1); expect(flat.alpha).toBeCloseTo(solid.alpha, 4); }
	expect(Aim.onSection({ out: 100, vein: 60, dip: 60, toward: false }), 'side by side').toBe(null);
});

test('working back to the collar, and drilling it, lands on the target', () => {
	const target = { east: 5000, north: 7000, up: -120 }; for (const azimuth of [0, 45, 200, 310]) for (const dip of [50, 65, 90]) for (const lift of [0, 3, -2]) for (const walk of [0, 4]) { const one = Aim.collarFor({ target, azimuth, dip, lift, walk, ground: 430 }), all = Aim.path({ collar: one.collar, azimuth, dip, lift, walk, length: one.length }), end = all.at(-1); expect(Math.hypot(end.east - target.east, end.north - target.north, end.up - target.up), JSON.stringify({ azimuth, dip, lift, walk })).toBeLessThan(0.3); }
	const plain = Aim.collarFor({ target: { east: 0, north: 0, up: 0 }, azimuth: 270, dip: 45, ground: 100 }); expect(plain.collar.east).toBeCloseTo(100, 6); expect(plain.length).toBeCloseTo(141.42, 1); expect(Aim.collarFor({ target: HERE, azimuth: 0, dip: 60, ground: 50 })).toBe(null); expect(Aim.collarFor({ target: { east: 0, north: 0, up: -3000 }, azimuth: 0, dip: 45, lift: 10, ground: 0 }), 'it goes flat first').toBe(null);
});

test('odds, by hand', () => {
	expect(Aim.once(0.1, 10)).toBeCloseTo(0.6513, 4); expect(Aim.tries(0.1, 0.8)).toBe(16); expect(Aim.all([0.8, 0.7, 0.4, 0.8])).toBeCloseTo(0.1792, 6); expect(Aim.afterMiss(0.4, 0.6)).toBeCloseTo(0.16 / 0.76, 9); expect(Aim.afterMiss(0.5, 0, 9)).toBeCloseTo(0.5, 9); expect(Aim.afterMiss(0.4, 0.6, 2)).toBeCloseTo(Aim.afterMiss(Aim.afterMiss(0.4, 0.6), 0.6), 9);
	expect(Aim.worth({ chance: 0.1, prize: 50, cost: 2 })).toEqual({ each: 3, needed: 0.04 });
});

test('grid odds match the exact answer', () => {
	for (const wide of [40, 70, 100]) expect(Aim.grid({ gap: 100, long: wide, wide }), `a circle ${wide} m across`).toBeCloseTo(Math.PI * wide * wide / 4 / 10000, 2);  // area over the square's, up to the spacing
	expect(Aim.grid({ gap: 100, long: 80, wide: 30 }), 'any ellipse shorter than the spacing').toBeCloseTo(Math.PI * 80 * 30 / 4 / 10000, 2); expect(Aim.grid({ gap: 100, along: 50, long: 40, wide: 40 })).toBeCloseTo(Math.PI * 400 / 5000, 2);
	expect(Aim.grid({ gap: 100, long: 142, wide: 142 }), 'too big to miss').toBe(1); expect(Aim.grid({ gap: 100, long: 300, wide: 20, turn: 0 }), 'along the lines, it’s only the width that counts').toBeCloseTo(0.2, 1);
});

test('money and claims, by hand', () => {
	const one = Aim.budget({ metres: 1000, drilling: 200, other: 300, fixed: 100000, spare: 10, rebate: Plans.REBATE }); expect(one.total).toBeCloseTo(660000, 6); expect(one.metre).toBeCloseTo(660, 6); expect(one.back).toBe(50000); expect(Aim.budget({ metres: 10000, drilling: 200, rebate: Plans.REBATE }).back).toBe(150000);
	const claim = (area, year) => Aim.claim({ area, year, rules: Plans.CLAIM }); expect(claim(1000, 1)).toBe(0); expect(claim(1000, 2)).toBe(15000); expect(claim(1000, 10)).toBe(15000); expect(claim(1000, 11)).toBe(25000); expect(claim(10, 5)).toBe(240); expect(claim(10, 30)).toBe(400);
});

test('a hole from a slope, and the dip it implies, agree with the 3D sums', () => {
	for (const slope of [-15, 0, 20]) for (const vein of [50, 70, 90]) for (const dip of [45, 60, 75]) { const out = 100, one = Aim.onSlope({ out, vein, dip, slope }), high = out * Math.tan(slope * Math.PI / 180), solid = Aim.hit({ collar: { east: out, north: 0, up: high }, azimuth: 270, dip, length: 2000 }, { strike: 0, dip: vein, through: { east: 0, north: 0, up: 0 } }); expect(one.long, JSON.stringify({ slope, vein, dip })).toBeCloseTo(solid.at, 1); expect(one.high - one.down).toBeCloseTo(solid.place.up, 1); }
	for (const vein of [40, 65, 90, 110]) for (const dip of [45, 60]) { const long = 100 * Math.sin(vein * Math.PI / 180) / Math.sin((vein + dip) * Math.PI / 180); expect(Aim.dipFrom({ out: 100, dip, long }).vein).toBeCloseTo(vein, 6); }
});

test('a fan’s holes cut the vein where they should, evenly apart', () => {
	for (const vein of [50, 75, 90]) { const all = Aim.fan({ out: 120, vein, from: 60, gap: 50, many: 3 }); all.forEach((one, i) => { const turned = one.dip > 90, hole = { collar: { east: 120, north: 0, up: 0 }, azimuth: turned ? 90 : 270, dip: turned ? 180 - one.dip : one.dip, length: 900 }, found = Aim.hit(hole, { strike: 0, dip: vein, through: { east: 0, north: 0, up: 0 } }); expect(found.at).toBeCloseTo(one.long, 1); expect(found.alpha).toBeCloseTo(one.alpha, 3); if (i) expect(Math.hypot(one.x - all[i - 1].x, one.down - all[i - 1].down)).toBeCloseTo(50, 6); }); }
});

test('a fence leaves no gap: each hole starts in the layer where the last one ended', () => {
	for (const layers of [60, 90, 110]) for (const cover of [0, 25]) { const dip = 50, long = 160, one = Aim.fence({ wide: 700, dip, long, layers, cover }), rad = Math.PI / 180, lean = 1 / Math.tan(layers * rad), at = (x, y) => x - (y - cover) * lean;  // where a layer comes up to the top of bedrock
		const start = cover / Math.sin(dip * rad), top = at(-start * Math.cos(dip * rad), cover), end = at(-long * Math.cos(dip * rad), long * Math.sin(dip * rad)); expect(top - end).toBeCloseTo(one.reach, 6); expect((one.many - 1) * one.apart + one.reach).toBeGreaterThanOrEqual(700 - 1e-6); expect((one.many - 2) * one.apart + one.reach).toBeLessThan(700); }
	expect(Aim.fence({ wide: 100, dip: 60, long: 20, cover: 30 }), 'never out of the cover').toBe(null); expect(Aim.fence({ wide: 100, dip: 60, long: 100, layers: 120 }), 'along the layers').toBe(null);
});

test('lines against a long target: Buffon’s needle, and the grid sum agrees', () => {
	expect(Aim.crossed({ gap: 200, long: 100 })).toBeCloseTo(2 * 100 / (Math.PI * 200), 4); expect(Aim.crossed({ gap: 100, long: 50, turn: 90 })).toBeCloseTo(0.5, 9); expect(Aim.crossed({ gap: 100, long: 50, turn: 0 })).toBe(0); expect(Aim.crossed({ gap: 100, long: 300, turn: 90 })).toBe(1);
	const ratio = 2, exact = 2 / Math.PI * Math.acos(1 / ratio) + 2 / Math.PI * (ratio - Math.sqrt(ratio ** 2 - 1)); expect(Aim.crossed({ gap: 100, long: 200 }), 'Buffon’s long needle').toBeCloseTo(exact, 3);
});

test('down a plunge, by hand', () => {
	const one = Aim.along({ from: { east: 0, north: 0, up: 0 }, trend: 90, plunge: 30, down: 100 }); expect(one.place.east).toBeCloseTo(173.205, 3); expect(one.place.up).toBeCloseTo(-100, 6); expect(one.far).toBeCloseTo(200, 6);
});

test('landing odds match a simulation', () => {
	expect(Aim.bell(1)).toBeCloseTo(0.6827, 4); expect(Aim.bell(1.96)).toBeCloseTo(0.95, 4); const set = { long: 400, dip: 60, collar: 1, azimuth: 3, tilt: 1, wander: 1, wide: 20, tall: 30 }, one = Aim.landing(set); expect(one.side).toBeCloseTo(Math.hypot(1, 200 * 3 * Math.PI / 180, 4), 6);
	let seed = 7, hits = 0; const random = () => (seed = seed * 48271 % 2147483647) / 2147483647, bell = () => Math.sqrt(-2 * Math.log(random())) * Math.cos(2 * Math.PI * random()); for (let i = 0; i < 60000; i++) if (Math.abs(bell() * one.side) < 10 && Math.abs(bell() * one.updown) < 15) hits++; expect(hits / 60000).toBeCloseTo(one.chance, 1);
});

test('competing ideas, surveys and stages, by hand', () => {
	const [a, b] = Aim.weigh([{ before: 0.4, see: 0.8 }, { before: 0.6, see: 0.2 }]); expect(a).toBeCloseTo(0.32 / 0.44, 9); expect(a + b).toBeCloseTo(1, 9);
	// 10% chance, seen 80%, fooled 20%: a yes makes it 8 in 26. A perfect survey is worth the drilling it saves
	const one = Aim.survey({ chance: 0.1, seen: 0.8, fooled: 0.2, prize: 30, drill: 1.5, cost: 0.1 }); expect(one.after).toBeCloseTo(8 / 26, 9); expect(one.still).toBeCloseTo(2 / 74, 9); expect(one.gain).toBeCloseTo(one.with - one.without, 9);
	const sure = Aim.survey({ chance: 0.1, seen: 1, fooled: 0, prize: 30, drill: 1.5, cost: 0 }); expect(sure.most).toBeCloseTo(0.9 * 1.5, 9); expect(Aim.survey({ chance: 0.1, seen: 0.5, fooled: 0.5, prize: 30, drill: 1.5, cost: 0 }).most, 'a coin toss').toBeCloseTo(0, 9);
	const steps = Aim.stages([{ cost: 1, pass: 0.5 }, { cost: 10, pass: 0.2 }]); expect(steps.spent).toBeCloseTo(6, 9); expect(steps.chance).toBeCloseTo(0.1, 9); expect(steps.all).toBe(11); expect(Aim.shared({ idea: 0.5, each: 0.2, many: 1000 })).toBeCloseTo(0.5, 9);
});

test('scores and portfolios, by hand', () => {
	expect(Aim.brier([{ said: 0.9, came: true }, { said: 0.6, came: false }]).score).toBeCloseTo((0.01 + 0.36) / 2, 9); expect(Aim.brier(Array.from({ length: 10 }, (_, i) => ({ said: 0.5, came: i < 3 }))).score).toBeCloseTo(0.25, 9);
	const best = Aim.portfolio([{ name: 'big', chance: 0.5, prize: 20, cost: 5 }, { name: 'x', chance: 0.5, prize: 12, cost: 3 }, { name: 'y', chance: 0.5, prize: 12, cost: 2.5 }, { name: 'bad', chance: 0.01, prize: 10, cost: 1 }], 6); expect([...best.picks].map(({ name }) => name), 'two smaller ones beat the biggest').toEqual(['x', 'y']); expect(best.any).toBeCloseTo(0.75, 9);
});

test('time, land, samples and quotes, by hand', () => {
	const time = Aim.schedule({ metres: 1000, holes: 10, rate: 50, move: 1, rigs: 2, lost: 25, setup: 4 }); expect(time.working).toBe(15); expect(time.days).toBeCloseTo(24, 9); expect(Aim.cleared({ pads: 10, side: 20, trail: 6000, wide: 5 }).total).toBeCloseTo(3.4, 9);
	const lab = Aim.assays({ metres: 600, each: 1, checks: 15, price: 60, core: 47.6 }); expect(lab.all).toBe(690); expect(lab.cost).toBe(41400); expect(lab.heavy).toBeCloseTo(2.447, 2); expect(Aim.bid({ metres: 1000, holes: 5, mob: 1e4, price: 200, hourly: 500, hours: 20, move: 1000 }).total).toBe(225000);
	const now = Aim.track({ metres: 2500, money: 1.2e6, days: 50, done: 900, spent: 560000, gone: 22, fixed: 1e5 }); expect(now.total).toBeCloseTo(1e5 + 460000 / 900 * 2500, 3); expect(now.days).toBeCloseTo(61.11, 2);
});

test('sets of facts are complete, and every new lesson has its own problems', () => {
	for (const [id, { label, items }] of Object.entries(Facts.SETS)) { expect(label, id).toBeTruthy(); expect(items.length, id).toBeGreaterThan(3); expect(new Set(items.map(([name]) => name)).size, id).toBe(items.length); for (const [name, words, steps] of items) { expect(words, name).toBeTruthy(); expect(steps.length, name).toBe(3); } }
	for (const { name } of Practice.KINDS) expect(name.length, name).toBeLessThan(26);
});

test('on the long section, B is down the line of the best holes', () => {
	const { holes, picks: { A, B, C, D } } = Figures.LONG, best = [...holes].sort((a, b) => b[2] - a[2]).slice(0, 3).sort((a, b) => a[1] - b[1]), slope = (best[2][0] - best[0][0]) / (best[2][1] - best[0][1]), off = ([x, y]) => Math.abs(x - best[0][0] - (y - best[0][1]) * slope); for (const other of [A, C, D]) expect(off(B)).toBeLessThan(off(other));
});

test('every word has a meaning and a note, once', () => {
	const { TERMS } = Plans; expect(TERMS.length).toBeGreaterThan(42); expect(new Set(TERMS.map(({ id }) => id)).size).toBe(TERMS.length); for (const { name, means, note } of TERMS) { expect(means.length, name).toBeGreaterThan(9); expect(means.endsWith('.'), name).toBe(false); expect(note, name).toMatch(/[.?)”]$/); }
});

test('the tools answer', async ({ page }) => {
	const answer = page.locator('#tool-answer'); await page.goto('./');
	await tool(page, 'aim'); await type(page, { 'aim-east': '1,000', 'aim-north': '2,000', 'aim-up': '300', 'aim-ground': '400', 'aim-azimuth': '270', 'aim-dip': '-45' }); await expect(answer).toContainText('1,100 E, 2,000 N'); await expect(answer).toContainText('141 m'); await type(page, { 'aim-strike': '0', 'aim-vein': '45' }); await expect(answer).toContainText('90° to the core');
	await pick(page, 'aim-way', 'hit'); await page.getByRole('button', { name: 'Fill in an example' }).click(); await expect(answer).toContainText('Hits at'); await type(page, { 'aim-azimuth': '90' }); await expect(answer).toContainText('It misses');
	await tool(page, 'grid'); await type(page, { 'grid-gap': '100', 'grid-long': '50', 'grid-wide': '50' }); await expect(answer).toContainText('20%');
	await tool(page, 'chain'); await page.getByRole('button', { name: 'Fill in an example' }).click(); await expect(answer).toContainText('13%');
	await tool(page, 'worth'); await type(page, { 'worth-chance': '1', 'worth-prize': '$50,000,000', 'worth-cost': '1,000,000' }); await expect(answer).toContainText('Not at those odds'); await expect(answer).toContainText('−$500,000');
	await tool(page, 'rank'); await type(page, { 'rank-rows': 'A, 9, 9, 9\nB, 1, 1, 1' }); await expect(answer).toContainText('Clearly ahead'); await type(page, { 'rank-rows': 'A, 9, 9\nB, 1, 1, 1' }); await expect(answer).toContainText('can’t be read');
	await tool(page, 'miss'); await type(page, { 'miss-chance': '40', 'miss-seen': '60', 'miss-many': '1' }); await expect(answer).toContainText('21%');
	await tool(page, 'budget'); await type(page, { 'budget-metres': '1,000', 'budget-drill': '200', 'budget-other': '300', 'budget-fixed': '100,000', 'budget-spare': '10' }); await expect(answer).toContainText('$660,000'); await pick(page, 'budget-way', 'money'); await type(page, { 'budget-money': '660,000' }); await expect(answer).toContainText('1,000 m');
	await tool(page, 'claim'); await type(page, { 'claim-area': '2,000', 'claim-year': '10', 'claim-spent': '80,000' }); await expect(answer).toContainText('$30,000 this year'); await expect(answer).toContainText('hold it for 2 years');
	await tool(page, 'ready'); await pick(page, 'ready-why', 'no'); await expect(answer).toContainText('Not yet');
	// The ones added on 2027-01-01
	await tool(page, 'landing'); await type(page, { 'landing-long': '400', 'landing-dip': '-60', 'landing-azimuth': '2', 'landing-wide': '30', 'landing-tall': '60' }); await expect(answer).toContainText('97%'); await type(page, { 'landing-wide': '' }); await expect(answer).toContainText('It needs');
	await tool(page, 'dipfrom'); await type(page, { 'dipfrom-out': '100', 'dipfrom-dip': '50', 'dipfrom-long': '78' }); await expect(answer).toContainText('50°'); await type(page, { 'dipfrom-plan': '70' }); await expect(answer).toContainText('so it’s flatter'); await type(page, { 'dipfrom-long': '190' }); await expect(answer).toContainText('the other way');
	await tool(page, 'plane'); await type(page, { 'plane-rows': '0, 0, 0\n0, 100, 0\n100, 50, -100' }); await expect(answer).toContainText('000/45'); await type(page, { 'plane-east': '200', 'plane-north': '0', 'plane-up': '0', 'plane-azimuth': '270', 'plane-dip': '90' }); await expect(answer).toContainText('200 m, at 45° to the core'); await type(page, { 'plane-rows': '0, 0, 0\n1, 1, 0\n2, 2, 0' }); await expect(answer).toContainText('straight line');
	await tool(page, 'project'); await type(page, { 'project-east': '0', 'project-north': '0', 'project-up': '100', 'project-trend': '90', 'project-plunge': '45', 'project-down': '100' }); await expect(answer).toContainText('100 E, 0 N');
	await tool(page, 'fan'); await type(page, { 'fan-out': '100', 'fan-vein': '90', 'fan-from': '100', 'fan-gap': '73.2', 'fan-many': '2' }); await expect(answer).toContainText('45°, 60°');
	await tool(page, 'fence'); await type(page, { 'fence-wide': '500', 'fence-layers': '90', 'fence-dip': '60', 'fence-long': '200' }); await expect(answer).toContainText('5 holes'); await type(page, { 'fence-layers': '120' }); await expect(answer).toContainText('other side');
	await tool(page, 'lines'); await type(page, { 'lines-gap': '200', 'lines-long': '100' }); await expect(answer).toContainText('32%');
	await tool(page, 'weigh'); await type(page, { 'weigh-before1': '40', 'weigh-see1': '80', 'weigh-before2': '60', 'weigh-see2': '20' }); await expect(answer).toContainText('73%');
	await tool(page, 'survey'); await page.getByRole('button', { name: 'Fill in an example' }).click(); await expect(answer).toContainText('Yes, do the survey'); await type(page, { 'survey-fooled': '80' }); await expect(answer).toContainText('wouldn’t change anything');
	await tool(page, 'stages'); await type(page, { 'stages-rows': 'One, 100, 50\nTwo, 1000, 20' }); await expect(answer).toContainText('$600');
	await tool(page, 'portfolio'); await type(page, { 'portfolio-rows': 'A, 50, 20, 5\nB, 50, 12, 3\nC, 50, 12, 2.5', 'portfolio-money': '6' }); await expect(answer).toContainText('B, C'); await expect(answer).toContainText('75%');
	await tool(page, 'calib'); await type(page, { 'calib-rows': '90, yes\n50% no' }); await expect(answer).toContainText('0.13');
	await tool(page, 'bids'); await page.getByRole('button', { name: 'Fill in an example' }).click(); await expect(answer).toContainText('About the same'); await expect(answer).toContainText('They cost the same at');
	await tool(page, 'schedule'); await type(page, { 'schedule-metres': '1,000', 'schedule-rate': '50', 'schedule-from': '2027-01-10', 'schedule-by': '2027-01-20' }); await expect(answer).toContainText('From 2027-01-10 to 2027-01-29'); await expect(answer).toContainText('9 days too long'); await type(page, { 'schedule-from': '2027-02-30' }); await expect(answer).toContainText('Write dates as');
	await tool(page, 'assays'); await type(page, { 'assays-metres': '600', 'assays-each': '1', 'assays-checks': '15', 'assays-price': '60' }); await expect(answer).toContainText('$41,400');
	await tool(page, 'land'); await type(page, { 'land-pads': '10', 'land-trail': '6,000', 'land-wide': '5' }); await expect(answer).toContainText('3.4 hectares');
	await tool(page, 'track'); await page.getByRole('button', { name: 'Fill in an example' }).click(); await expect(answer).toContainText('Late, and over budget');
	await tool(page, 'cases'); await type(page, { 'cases-find': 'unassayed nothing' }); await expect(answer).toContainText('No place'); await type(page, { 'cases-find': 'conductor' }); await expect(answer).toContainText('Nova');
	await tool(page, 'terms'); await type(page, { 'terms-find': 'scissor' }); await expect(answer).toContainText('opposite sides');
});
