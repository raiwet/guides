// The Drill Planning and Targeting Guide's tests
import { test, expect } from './.site/tests/kit/common.mjs';
import { load, guideTests, tool, type, pick } from './.site/tests/kit/guide.mjs';

const DOCS = '../docs/drill-planning';
const made = await load(['../../../assets/js/geometry', 'aim', 'plans', 'figures', 'practice', 'explorers', 'lessons'], 'Geometry, Aim, Plans, Figures, Practice, Explorers, Lessons', DOCS), { Aim, Plans, Figures } = made;
const TOOLS = ['aim', 'grid', 'chain', 'worth', 'rank', 'miss', 'budget', 'claim', 'ready', 'terms'];
guideTests({ name: 'Drill Planning and Targeting Guide', docs: DOCS, made, tools: TOOLS, examples: TOOLS.filter(name => !['ready', 'terms'].includes(name)) });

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
	await tool(page, 'terms'); await type(page, { 'terms-find': 'scissor' }); await expect(answer).toContainText('opposite sides');
});
