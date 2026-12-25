// The Hydrogeology Guide's tests
import { test, expect } from './.site/tests/kit/common.mjs';
import { load, guideTests, tool, type, pick } from './.site/tests/kit/guide.mjs';

const DOCS = '../docs/hydrogeology';
const made = await load(['../../../assets/js/rocks', 'water', 'ground', 'figures', 'practice', 'explorers', 'lessons'], 'Rocks, Water, Ground, Figures, Practice, Explorers, Lessons', DOCS), { Water, Ground, Figures } = made;
const TOOLS = ['darcy', 'three', 'drawdown', 'test', 'slug', 'yield', 'capture', 'water', 'pit', 'convert', 'own', 'terms'];
guideTests({ name: 'Hydrogeology Guide', docs: DOCS, made, tools: TOOLS, examples: TOOLS.filter(name => !['own', 'terms'].includes(name)) });

const near = (value, right, part = 0.01) => { expect(value).toBeGreaterThan(right * (1 - part)); expect(value).toBeLessThan(right * (1 + part)); };

test('the well function matches the printed table', () => {
	for (const [u, w] of [[1e-10, 22.4486], [1e-4, 8.6332], [0.01, 4.0379], [0.1, 1.8229], [0.5, 0.5598], [1, 0.2194], [2, 0.0489], [3, 0.01305], [5, 0.001148]]) near(Water.wellOf(u), w, 0.001);
});

test('the Oude Korendijk pumping test gives the published answer', () => {
	// Kruseman and de Ridder: 788 m³ a day, 30 m away. By curve matching, T is 392 m² a day and S is 0.00016. By a straight line, 385 and 0.00017
	const rows = [[0.1, 0.04], [0.25, 0.08], [0.5, 0.13], [0.7, 0.18], [1, 0.23], [1.4, 0.28], [1.9, 0.33], [2.33, 0.36], [2.8, 0.39], [3.36, 0.42], [4, 0.45], [5.35, 0.5], [6.8, 0.54], [8.3, 0.57], [10, 0.6], [13.1, 0.64], [18, 0.68], [27, 0.742], [33, 0.753], [41, 0.779], [48, 0.793], [59, 0.819], [80, 0.855], [95, 0.873], [139, 0.915], [181, 0.935], [245, 0.966], [300, 0.99], [360, 1.007], [480, 1.05], [600, 1.053], [728, 1.072], [830, 1.088]];
	const one = Water.straight({ rows, rate: 788, far: 30, from: 1, to: 20 }); near(one.trans, 385, 0.05); near(one.store, 0.00017, 0.08);
	expect(Water.straight({ rows, rate: 788, far: 30 }).bend, 'it leaks, so it flattens later on').toBeLessThan(0.8);
});

test('a made-up test gives back what it was made with', () => {
	const rows = [1, 2, 5, 10, 20, 50, 100, 200, 500, 1000, 2000].map(t => [t, Water.theis({ rate: 500, trans: 200, store: 0.0002, far: 30, days: t / 1440 })]), one = Water.straight({ rows, rate: 500, far: 30 }); near(one.trans, 200, 0.02); near(one.store, 0.0002, 0.06); near(one.bend, 1, 0.03);
	const wall = rows.map(([t, s]) => [t, s + Water.theis({ rate: 500, trans: 200, store: 0.0002, far: 500, days: t / 1440 })]); expect(Water.straight({ rows: wall, rate: 500, far: 30 }).bend).toBeGreaterThan(1.4);
	const back = [1, 3, 10, 30, 100, 300, 1000].map(t => [t, Water.theis({ rate: 400, trans: 120, store: 0.0002, far: 0.1, days: (1440 + t) / 1440 }) - Water.theis({ rate: 400, trans: 120, store: 0.0002, far: 0.1, days: t / 1440 })]); near(Water.rising({ rows: back, rate: 400, pumped: 1440 }).trans, 120);
	// Hvorslev, by hand: a 5 cm pipe, a 15 cm hole, a 1.5 m screen and 20 s to 37%. 0.025² × ln(20) ÷ (2 × 1.5 × 20) = 0.0000312 m/s
	near(Water.slug({ rows: [0, 5, 10, 20, 40, 60].map(t => [t, Math.exp(-t / 20)]), pipe: 0.025, hole: 0.075, long: 1.5 }).k, 0.00003121 * 86400);
});

test('flow, speed and layers, by hand', () => {
	expect(Water.darcy({ k: 20, gradient: 0.003, area: 5000 })).toBeCloseTo(300, 9); expect(Water.speed({ k: 20, gradient: 0.003, porosity: 0.25 })).toBeCloseTo(0.24, 9);
	const layers = [{ k: 10, thick: 9 }, { k: 0.01, thick: 1 }]; expect(Water.along(layers)).toBeCloseTo(9.001, 9); expect(Water.across(layers)).toBeCloseTo(10 / 100.9, 9); near(Water.hazen(1), 864); expect(Water.upright({ shallow: 12, deep: 10, apart: 20 })).toBe(0.1);
});

test('three wells find the slope and the way it flows', () => {
	for (const turn of [0, 45, 90, 200, 315]) { const slope = 0.004, at = (x, y) => 500 - slope * (x * Math.sin(turn * Math.PI / 180) + y * Math.cos(turn * Math.PI / 180)), one = Water.three([[10, 20], [300, -50], [120, 260]].map(([x, y]) => ({ x, y, head: at(x, y) }))); expect(one.gradient).toBeCloseTo(slope, 9); expect(Math.min(Math.abs(one.to - turn), 360 - Math.abs(one.to - turn))).toBeLessThan(1e-6); }
	expect(Water.three([[0, 0], [1, 1], [2, 2]].map(([x, y]) => ({ x, y, head: 5 })))).toBe(null); expect([0, 44, 91, 226, 350].map(Water.compass)).toEqual(['north', 'northeast', 'east', 'southwest', 'north']);
});

test('capture zones, pits and floors, by hand', () => {
	const one = Water.capture({ rate: 600, trans: 200, gradient: 0.003 }); near(one.wide, 1000); near(one.beside, 500); near(one.below, 159.15); near(Water.circle({ rate: 500, days: 730.5, porosity: 0.25, thick: 15 }), Math.sqrt(365250 / (Math.PI * 3.75)));
	expect(Water.lift({ cover: 3, push: 8 })).toBe(0.75); expect(Water.held({ sticks: 0.2, porosity: 0.3 })).toBeCloseTo(2.2, 9); const pit = Water.pit({ k: 8.64, wet: 10, left: 6, area: 10000 }); near(pit.reach, 56.42 + 3000 * 4 * 0.01); near(pit.rate, Math.PI * 8.64 * 64 / Math.log(pit.reach / pit.near)); near(Water.twenty({ trans: 20, room: 33 }), 314.16); near(Water.holds(0.125), 12.27);
});

test('water chemistry, by hand', () => {
	// Sodium chloride: 58.44 mg/L is 1 meq of each
	const salt = Water.water({ na: 22.99, cl: 35.45 }); expect(salt.off).toBeCloseTo(0, 6); expect(salt.plus).toBeCloseTo(1, 6); expect(salt.type).toBe('sodium chloride'); expect(Water.water({ ca: 100, mg: 50 }).hard).toBeCloseTo(455.6, 6); expect(Water.water({ ca: 40.08, mg: 24.3, na: 45.98 }).sar).toBeCloseTo(2 / Math.sqrt(2), 3);
	for (const { ions, name } of Ground.WATERS) expect(Math.abs(Water.water(ions).off), `${name} balances`).toBeLessThan(5); expect(Object.fromEntries(Ground.WATERS.map(({ id, ions }) => [id, Water.water(ions).type]))).toEqual({ young: 'calcium bicarbonate', till: expect.stringContaining('sulphate'), judith: 'sodium bicarbonate', brine: 'sodium chloride' });
});

test('Saskatchewan’s limits are the published ones', () => {
	// Water Security Agency, June 2025
	const most = Object.fromEntries(Ground.LIMITS.map(({ id, most }) => [id, most])); expect(most).toEqual({ no3: 45, as: 0.01, u: 0.02, mn: 0.12, f: 1.5, pb: 0.01, se: 0.01, so4: 500, solids: 1500, hard: 800, na: 300, cl: 250, fe: 0.3 }); expect(Ground.HOME).toBe(5000);
});

test('the drawings say what the sums say', () => {
	expect(Figures.valley({ level: 1 })).toContain('flows into it'); expect(Figures.valley({ level: 0.2 })).toContain('leaks out'); expect(Figures.nest({ shallow: 12, deep: 11 })).toContain('moves down'); expect(Figures.nest({ shallow: 11, deep: 12 })).toContain('moves up');
	for (const { k: [low, high], pores: [few, many], name } of Ground.MATERIALS) { expect(low, name).toBeLessThan(high); expect(few, name).toBeLessThan(many); }
	const { TERMS } = Ground; expect(TERMS.length).toBeGreaterThan(40); expect(new Set(TERMS.map(({ id }) => id)).size).toBe(TERMS.length); for (const { name, means, note } of TERMS) { expect(means.endsWith('.'), name).toBe(false); expect(note, name).toMatch(/[.?)”]$/); }
});

test('the tools answer', async ({ page }) => {
	const answer = page.locator('#tool-answer'), example = () => page.getByRole('button', { name: 'Fill in an example' }).click(); await page.goto('./');
	await tool(page, 'darcy'); await example(); await expect(answer).toContainText('88 m a year'); await expect(answer).toContainText('300 m³ a day'); await type(page, { 'darcy-slow': '4' }); await expect(answer).toContainText('22 m a year');
	await tool(page, 'three'); await example(); await expect(answer.locator('.result')).toHaveText('Southeast'); await page.selectOption('#box-three-b-across', '-1'); await expect(answer.locator('.result')).toHaveText('West'); await page.selectOption('#box-three-b-across', '1'); await type(page, { 'three-c-east': '800', 'three-c-north': '100' }); await expect(answer).toContainText('in a line');
	await tool(page, 'drawdown'); await type(page, { 'drawdown-rate': '1,000', 'drawdown-trans': '100', 'drawdown-far': '100', 'drawdown-days': '10' }); await page.selectOption('#box-drawdown-unit', 'day'); await expect(answer.locator('.result')).toHaveText('5.6 m');  // u is 0.0005, W is 7.02, and 1,000 ÷ 4π100 is 0.796
	await tool(page, 'test'); await example(); await expect(answer).toContainText('T is about 390 m² a day'); await expect(answer).toContainText('S is about 0.00016'); await type(page, { 'test-from': '', 'test-to': '' }); await expect(answer).toContainText('flatter later on'); await pick(page, 'test-way', 'up'); await example(); await expect(answer).toContainText('T is about 120 m² a day');
	await tool(page, 'slug'); await example(); await expect(answer).toContainText('K is about 2.7 m a day');
	await tool(page, 'yield'); await example(); await expect(answer).toContainText('Likely enough'); await expect(answer).toContainText('310 m³ a day');
	await tool(page, 'capture'); await example(); await expect(answer).toContainText('560 m wide');
	await tool(page, 'water'); await example(); await expect(answer).toContainText('Over a health limit: manganese'); await expect(answer).toContainText('Not checked: lead, selenium, and bacteria'); await type(page, { 'water-no3': '80' }); await expect(answer).toContainText('don’t boil it');
	await tool(page, 'pit'); await example(); await expect(answer).toContainText('The floor should hold'); await type(page, { 'pit-push': '10' }); await expect(answer).toContainText('could burst');
	await tool(page, 'convert'); await type(page, { 'convert-value': '1 x 10^-5' }); await expect(answer.locator('.result')).toHaveText('0.864 m a day'); await pick(page, 'convert-kind', 'flow'); await type(page, { 'convert-rate': '10' }); await expect(answer.locator('.result')).toHaveText('14.4 m³ a day');
	await tool(page, 'own'); await pick(page, 'own-cap', 'no'); await expect(answer).toContainText('There’s something to fix');
	await tool(page, 'terms'); await type(page, { 'terms-find': 'perched' }); await expect(answer).toContainText('held up on a clay layer');
});
