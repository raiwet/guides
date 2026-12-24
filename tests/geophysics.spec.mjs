// The Geophysics Guide's tests
import fs from 'node:fs/promises';
import vm from 'node:vm';
import { test, expect, toolTests } from './.site/tests/kit/common.mjs';

toolTests({ name: 'Geophysics Guide', docs: '../docs/geophysics' });

const script = name => fs.readFile(`../docs/geophysics/assets/js/${name}.js`, 'utf8');
const NAMES = ['properties', 'physics', 'figures', 'practice', 'explorers', 'lessons'];
const { Properties, Physics, Figures, Practice, Explorers, Lessons } = vm.runInNewContext(`${(await Promise.all(NAMES.map(script))).join('\n')}; ({ Properties, Physics, Figures, Practice, Explorers, Lessons })`);
const dice = seed => () => (seed = seed * 48271 % 2147483647) / 2147483647;

// ── Against published numbers ────────────────
// Schlumberger's and Crain's tables, the Kansas Geological Survey, and the Saskatchewan Geological Survey
test('the minerals read what the published tables say', () => {
	const { LOGS } = Properties;
	for (const [rock, name, value, within] of [['sandstone', 'density', 2.65, 0.01], ['limestone', 'density', 2.71, 0.01], ['dolomite', 'density', 2.87, 0.01], ['anhydrite', 'density', 2.98, 0.01], ['halite', 'density', 2.032, 0.01], ['sylvite', 'density', 1.863, 0.01], ['carnallite', 'density', 1.57, 0.01], ['sandstone', 'sonic', 182, 2], ['limestone', 'sonic', 155, 2], ['dolomite', 'sonic', 144, 2], ['anhydrite', 'sonic', 164, 2], ['halite', 'sonic', 220, 2], ['sylvite', 'sonic', 242, 2], ['sandstone', 'pe', 1.81, 0.02], ['dolomite', 'pe', 3.14, 0.02], ['limestone', 'pe', 5.08, 0.02], ['sylvite', 'gamma', 500, 1], ['carnallite', 'gamma', 210, 11], ['carnallite', 'neutron', 65, 1]]) expect(Math.abs(LOGS[rock][name] - value), `${rock} ${name}`).toBeLessThanOrEqual(within);
});

test('by hand: gravity, magnetics and depth', () => {
	// 4/3 π × 50³ × 2,000 kg is 1.0472e9 kg, and G × that / 100² is 6.989e-6 m/s²
	expect(Physics.ball(0, 100, 50, 2)).toBeCloseTo(0.6989, 3);
	expect(Physics.extraTonnes(Physics.ball(0, 100, 50, 2), 100)).toBeCloseTo(1047198, -1);
	expect(Physics.slab(10, 1)).toBeCloseTo(0.4194, 3);  // the textbook 0.04193 mGal a metre
	// Each half-width rule really is where its own curve is at half
	for (const [half, curve] of [[Physics.HALF.ball, x => Physics.ball(x, 100, 30, 1)], [Physics.HALF.pipe, x => Physics.pipe(x, 100, 30, 1)]]) expect(curve(100 / half) / curve(0)).toBeCloseTo(0.5, 6);
	expect(Physics.magnetBall(50, 100, 30, 50, 90) / Physics.magnetBall(0, 100, 30, 50, 90)).toBeCloseTo(0.5, 1);
	// At the pole, over the middle: 2/3 × 0.05 × 57,000 × (30/80)³
	expect(Physics.magnetBall(0, 80, 30, 50, 90)).toBeCloseTo(100.2, 1);
	// At the equator it's a low. In Saskatchewan the high is south, and the low is north
	expect(Physics.magnetBall(0, 80, 30, 50, 0)).toBeLessThan(0);
	expect(Physics.magnetBall(-10, 80, 30, 50)).toBeGreaterThan(Physics.magnetBall(10, 80, 30, 50));
	expect(Physics.magnetBall(150, 80, 30, 50)).toBeLessThan(0);
});

test('by hand: electricity, seismic, logs and lag', () => {
	expect(Physics.skinDepth(100, 1000)).toBeCloseTo(159.2, 1);
	expect(Physics.depthOf(1000, 3)).toBe(1500); expect(Physics.thinnest(4, 40)).toBe(25); expect(Physics.critical(3, 6)).toBeCloseTo(30, 6);
	expect(Physics.reflection([2, 2], [2, 6])).toBeCloseTo(0.5, 6); expect(Physics.reflection([2, 6], [2, 2])).toBeCloseTo(-0.5, 6);
	expect(Physics.porosity(2.32, 2.65, 1)).toBeCloseTo(0.2, 6); expect(Physics.clay(65, 20, 110)).toBe(0.5); expect(Physics.clay(5, 20, 110)).toBe(0);
	// Archie: 0.05 / (0.2² × 5) is 0.25, and its root is 0.5
	expect(Physics.waterShare(5, 0.2, 0.05)).toBeCloseTo(0.5, 6); expect(Physics.waterShare(0.1, 0.2, 0.05)).toBe(1);
	expect(Physics.both(0.3, 0.1)).toBeCloseTo(0.2236, 4);
	expect(Physics.annulus([{ hole: 222, pipe: 127, length: 1800 }])).toBeCloseTo(46.87, 1);
});

test('the best survey for a target makes sense, with cover and without', () => {
	const best = (...given) => Properties.suited(...given)[0].method;
	expect(best('vms', 20, false)).toBe('em'); expect(best('porphyry', 10, false)).toBe('ip'); expect(best('potash', 1000, false)).toBe('seismic'); expect(best('zinc', 20, false)).toBe('gravity'); expect(best('kimberlite', 20, false)).toBe('magnetics');
	for (const { id } of Properties.TARGETS) for (const cover of [0, 40, 400, 5000]) for (const { score, method } of Properties.suited(id, cover, true)) { expect(score >= 0 && score <= 3, `${id} ${cover}`).toBe(true); if (method === 'radiometrics' && cover) expect(score).toBeLessThan(1); }
});

// ── The lessons and problems ─────────────────
test('every problem has one right answer, different wrong ones, and a reason for each', () => {
	const random = dice(5);
	for (const kind of Practice.KINDS) {
		expect(Lessons.find(kind.lesson)?.practice.includes(kind.id), kind.id).toBe(true);
		for (let i = 0; i < 200; i++) {
			const { ask, choices, worked, figure, after } = kind.make(random);
			expect(choices.filter(({ right }) => right).length, kind.id).toBe(1);
			expect(choices.length, kind.id).toBeGreaterThan(2);
			expect(new Set(choices.map(({ text }) => text)).size, `${kind.id}: ${ask}`).toBe(choices.length);
			for (const { right, why } of choices) if (!right) expect(why.length, kind.id).toBeGreaterThan(10);
			for (const drawing of [figure, after].filter(Boolean)) { const [name] = Object.keys(drawing); expect(Figures[name](drawing[name])).not.toMatch(/NaN|undefined|Infinity/); }
			expect(ask + worked + JSON.stringify(choices)).not.toMatch(/NaN|undefined|null/);
		}
	}
});

test('every lesson is complete, and what you play with never breaks', () => {
	for (const { id, parts, check } of Lessons.LIST) {
		expect(check.choices.filter(([, right]) => right).length, id).toBe(1);
		for (const { explore, start } of parts.filter(part => part.explore)) {
			const { controls, show } = Explorers[explore], ends = controls.map(({ options, from, to, step }) => options ? options.map(([value]) => value) : [from, from + Math.floor((to - from) / step / 2) * step, to]);
			const every = ends.reduce((all, list, i) => all.flatMap(values => list.map(value => ({ ...values, [controls[i].id]: value }))), [start]);
			for (const values of every) {
				const { figures, words } = show(values);
				expect(words, `${id} ${JSON.stringify(values)}`).not.toMatch(/NaN|undefined|Infinity/);
				for (const drawing of figures) { const [name] = Object.keys(drawing); expect(Figures[name](drawing[name]), `${id} ${JSON.stringify(values)}`).not.toMatch(/NaN|undefined|Infinity/); }
			}
		}
	}
});

// ── The page ─────────────────────────────────
const tab = (page, name) => page.click(`label:has([name="view"][value="${name}"])`);
const tool = async (page, name) => { await tab(page, 'tools'); await page.click(`label:has([name="tool"][value="${name}"])`); };
const type = async (page, values) => { for (const [id, value] of Object.entries(values)) await page.fill(`#box-${id}`, String(value)); };
const pick = (page, id, value) => page.click(`label:has([name="pick-${id}"][value="${value}"])`);
const TOOLS = ['choose', 'body', 'rocks', 'seismic', 'logs', 'lag'], WITH_EXAMPLES = ['choose', 'body', 'seismic', 'logs', 'lag'];

test('a lesson: play, check yourself, and it\u2019s remembered', async ({ page }) => {
	await page.goto('./');
	await page.locator('.lesson-row', { hasText: 'Resistivity and IP' }).click();
	await page.locator('.explorer label', { hasText: 'Graphite' }).click();
	await expect(page.locator('.explorer-words')).toContainText('better than most ore');
	await page.locator('#lesson .answer-choice', { hasText: 'Graphite' }).click();
	await expect(page.locator('#lesson .answer')).toContainText('Yes.');
	await page.reload();
	await expect(page.locator('.lesson-title')).toHaveText('Resistivity and IP');
	await page.click('text=All lessons');
	await expect(page.locator('.lesson-done')).toHaveCount(1);
});

test('practice keeps score, and explains', async ({ page }) => {
	await page.goto('./');
	await tab(page, 'practice');
	await page.selectOption('#practice-kind', 'echo');
	await page.locator('#problem .answer-choice').first().click();
	await expect(page.locator('#problem .answer')).toContainText('each millisecond');
	await expect(page.locator('#practice-kind option:checked')).toHaveText(/\([01] of 1\)/);
	await page.click('text=Read the lesson');
	await expect(page.locator('.lesson-title')).toHaveText('Echoes from layers');
});

test('choosing a survey', async ({ page }) => {
	await page.goto('./');
	await tool(page, 'choose');
	const result = page.locator('#tool-answer .result').first(), answer = page.locator('#tool-answer');
	await expect(result).toHaveText('Electromagnetics');
	await expect(answer.locator('a')).toHaveAttribute('href', '/guides/deposit/?deposit=vms');
	await page.selectOption('#box-target', 'potash'); await page.fill('#box-cover', '1000');
	await expect(result).toHaveText('Seismic');
	await page.fill('#box-cover', 'deep');
	await expect(answer).toContainText('Type the depth of cover');
});

test('depth, rocks, seismic and lag', async ({ page }) => {
	await page.goto('./');
	const result = page.locator('#tool-answer .result').first(), answer = page.locator('#tool-answer');
	await tool(page, 'body');
	await type(page, { 'body-half': 76.64, 'body-peak': 0.6989, 'body-contrast': 2 });
	await expect(result).toHaveText('About 100 m deep'); await expect(answer).toContainText('50 m in radius'); await expect(answer).toContainText('1,050,000 tonnes');
	await pick(page, 'body-shape', 'pipe');
	await expect(result).toHaveText('About 76.6 m deep');
	await pick(page, 'body-field', 'magnetic');
	await expect(result).toHaveText('About 153 m deep');
	await tool(page, 'rocks');
	await expect(result).toContainText('gravity');
	await page.selectOption('#box-rock-other', 'pyrite');
	await expect(answer).toContainText('same rock twice');
	await tool(page, 'seismic');
	await type(page, { velocity: 3, 'two-way': 1000 });
	await expect(result).toHaveText('1,500 m deep');
	await type(page, { 'two-way': '', 'echo-depth': 1500 });
	await expect(result).toHaveText('1,000 ms');
	await page.fill('#box-velocity', '3000');
	await expect(answer).toContainText('3,000 m/s is 3');
	await tool(page, 'lag');
	await type(page, { 'lag-sections': '222 127 1800', 'lag-pump': 2, 'lag-stroke': 0.01, 'lag-rate': 20, 'lag-depth': 1800 });
	await expect(result).toHaveText('23 minutes'); await expect(answer).toContainText('4,687 strokes'); await expect(answer).toContainText('1,792.2 m');
	await page.fill('#box-lag-sections', '127 222 1800');
	await expect(answer).toContainText('Row 1 needs three numbers');
	await page.fill('#box-lag-sections', '8.75 5 1800');
	await expect(answer).toContainText('multiply by 25.4');
});

test('the log tool names every rock from its own readings, and does the sums', async ({ page }) => {
	await page.goto('./');
	await tool(page, 'logs');
	const result = page.locator('#tool-answer .result').first(), answer = page.locator('#tool-answer');
	for (const [rock, holes] of [['sandstone', 0.2], ['limestone', 0.08], ['dolomite', 0.1], ['shale', 0], ['anhydrite', 0], ['halite', 0], ['sylvite', 0], ['carnallite', 0], ['coal', 0]]) {
		const { gamma, density, neutron } = Physics.reads(rock, holes);
		await type(page, { 'log-gamma': gamma.toFixed(0), 'log-density': density.toFixed(2), 'log-neutron': neutron.toFixed(0) });
		await expect(result, rock).toHaveText(Properties.LOGS[rock].name);
	}
	// Potash the way it really comes: with salt
	await type(page, { 'log-gamma': 230, 'log-density': 1.96, 'log-neutron': -3 });
	await expect(result).toHaveText(Properties.LOGS.sylvite.name);
	const gas = Physics.reads('sandstone', 0.25, 1);
	await type(page, { 'log-gamma': 20, 'log-density': gas.density.toFixed(2), 'log-neutron': gas.neutron.toFixed(0) });
	await expect(result).toContainText('maybe with gas');
	await type(page, { 'log-gamma': 65, 'log-density': 2.32, 'log-neutron': 16, 'log-resist': 5, 'log-water': 0.05 });
	await page.selectOption('#box-log-rock', 'sandstone');
	await expect(answer).toContainText('From density20%'); await expect(answer).toContainText('Water in the holes50%'); await expect(answer).toContainText('50% at most');
	await page.fill('#box-log-density', '2320');
	await expect(answer).toContainText('divide by 1,000');
});

test('every example works', async ({ page }) => {
	await page.goto('./');
	for (const name of WITH_EXAMPLES) { await tool(page, name); await page.click('#tool-fields .example'); await expect(page.locator('#tool-answer .result').first(), name).toBeVisible(); }
});

test('on a phone, nothing is wider than the screen', async ({ page }) => {
	await page.setViewportSize({ width: 360, height: 740 });
	await page.goto('./');
	const wide = () => page.evaluate(() => document.documentElement.scrollWidth);
	for (const { title } of Lessons.LIST) {
		await page.locator('.lesson-row', { has: page.locator(`b:text-is("${title}")`) }).click();
		expect(await wide(), title).toBeLessThanOrEqual(360);
		await page.click('text=All lessons');
	}
	await tab(page, 'practice');
	for (const { id } of Practice.KINDS) { await page.selectOption('#practice-kind', id); await page.locator('#problem .answer-choice').first().click(); expect(await wide(), id).toBeLessThanOrEqual(360); }
	for (const name of TOOLS) { await tool(page, name); if (WITH_EXAMPLES.includes(name)) await page.click('#tool-fields .example'); expect(await wide(), name).toBeLessThanOrEqual(360); }
});
