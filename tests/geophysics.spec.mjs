// The Geophysics Guide's tests
import { test, expect } from './.site/tests/kit/common.mjs';
import { load, guideTests, tab, tool, type, pick } from './.site/tests/kit/guide.mjs';

const DOCS = '../docs/geophysics', TOOLS = ['choose', 'body', 'rocks', 'seismic', 'logs', 'lag', 'gravity', 'profile', 'lines', 'array', 'emdepth', 'conductor', 'radar', 'ratios', 'probe', 'refraction', 'stiffness', 'avo', 'water', 'imagedip', 'tools', 'province', 'checklist', 'cases', 'terms'];
const made = await load(['../../../assets/js/cases', 'places', 'properties', 'physics', 'sums', 'facts', 'figures', 'practice', 'explorers', 'lessons'], 'Properties, Physics, Sums, Facts, Figures, Practice, Explorers, Lessons', DOCS), { Properties, Physics, Sums, Facts } = made;
guideTests({ name: 'Geophysics Guide', docs: DOCS, made, tools: TOOLS, examples: TOOLS.filter(name => !['rocks', 'tools', 'province', 'checklist', 'cases', 'terms'].includes(name)) });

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

test('gravity corrections and arrays match the published values', () => {
	// GRS80: 978,032.68 mGal at the equator and 983,218.64 at the poles
	expect(Sums.normal(0)).toBeCloseTo(978032.68, 1); expect(Sums.normal(90)).toBeCloseTo(983218.64, 1); expect(Sums.normal(45)).toBeCloseTo(980619.92, 1);
	expect(Sums.freeAir(100)).toBeCloseTo(30.86, 2); expect(Sums.slab(100, 2.67)).toBeCloseTo(11.19, 1);
	// Edwards (1977), as given in Loke's tutorial
	for (const [kind, n, wanted] of [['wenner', 1, 0.519], ['polepole', 1, 0.867], ['dipole', 1, 0.416], ['dipole', 2, 0.697], ['dipole', 4, 1.220], ['dipole', 6, 1.730], ['poledipole', 1, 0.519], ['poledipole', 6, 2.478], ['schlumberger', 3, 1.318]]) expect(Math.abs(Sums.median(kind, 1, n) - wanted), `${kind} ${n}`).toBeLessThan(0.002);
	expect(Sums.factor('wenner', 10)).toBeCloseTo(20 * Math.PI, 6); expect(Sums.factor('dipole', 10, 1)).toBeCloseTo(60 * Math.PI, 6);
});

test('by hand: EM, radar, radiometrics, refraction and Archie', () => {
	expect(Sums.conductanceOf(Sums.timeConstant(50, 300), 300)).toBeCloseTo(50, 6); expect(Sums.timeConstant(50, 300)).toBeCloseTo(1.885, 3);
	expect(Sums.radarDepth(100, 9)).toBeCloseTo(5, 1);  // 0.1 m/ns, there and back
	expect(Sums.api({ K: 2.3, U: 2.7, Th: 10.5 })).toBeCloseTo(100.4, 1);
	expect(Sums.trueCount(100000, 5)).toBeCloseTo(200000, 0);
	for (const deep of [5, 20, 80]) expect(Sums.refractor({ intercept: Sums.interceptOf(deep, 1.5, 5), slow: 1.5, fast: 5 })).toBeCloseTo(deep, 6);
	const { poisson } = Sums.stiffness({ p: Math.sqrt(3), s: 1, density: 2.5 }); expect(poisson).toBeCloseTo(0.25, 6);
	expect(Sums.shuey({ p: 2.9, s: 1.35, density: 2.42 }, { p: 2.3, s: 1.45, density: 2.1 }).kind).toBe('3');
	expect(Sums.warmer(0.1, 25, 25)).toBeCloseTo(0.1, 9);
	// A body 100 m down on a sloping background: the half-width still gives the depth
	const { half, at } = Sums.residual(Array.from({ length: 81 }, (_, i) => [i * 25, Physics.ball(i * 25 - 1000, 100, 50, 2) + 3 + i * 0.01]), 4);
	expect(at).toBe(1000); expect(Math.abs(half * Physics.HALF.ball - 100)).toBeLessThan(4);
});

test('the facts are filled in, once each', () => {
	for (const { name, group, means, note } of Facts.TERMS) { expect(Facts.GROUPS, name).toContain(group); expect(means, name).not.toMatch(/\.$/); expect(note, name).toMatch(/[.?)”]$/); }
	expect(new Set(Facts.TERMS.map(({ name }) => name)).size).toBe(Facts.TERMS.length);
});

// ── The page ─────────────────────────────────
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
	await expect(page.locator('.lesson-title')).toHaveText('Seismic reflection');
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
	await expect(answer).toContainText('From density20%'); await expect(answer).toContainText('Water saturation50%'); await expect(answer).toContainText('50% at most');
	await page.fill('#box-log-density', '2320');
	await expect(answer).toContainText('divide by 1,000');
});

test('the newer tools answer', async ({ page }) => {
	await page.goto('./');
	const result = page.locator('#tool-answer .result').first(), answer = page.locator('#tool-answer');
	await tool(page, 'gravity'); await type(page, { 'gravity-reading': '980,619.92', 'gravity-latitude': 45, 'gravity-height': 0 });
	await expect(result).toHaveText('0.00 mGal, simple Bouguer');
	await tool(page, 'array'); await type(page, { 'array-spacing': 50, 'array-n': 6 });
	await expect(result).toHaveText('Median depth about 86.5 m');
	await page.selectOption('#box-array-kind', 'wenner'); await expect(page.locator('#box-array-n')).toHaveCount(0); await expect(result).toContainText('26');
	await tool(page, 'emdepth'); await type(page, { 'em-resistivity': 100, 'em-hertz': '1,000' }); await expect(result).toHaveText('Skin depth: 159 m');
	await tool(page, 'conductor'); await type(page, { 'conductor-tau': 1.885, 'conductor-size': 300 }); await expect(result).toHaveText('About 50 siemens');
	await tool(page, 'radar'); await type(page, { 'radar-time': 100, 'radar-own': 9 }); await expect(result).toHaveText('5 m deep');
	await tool(page, 'refraction'); await type(page, { 'refract-slow': 5, 'refract-fast': 2, 'refract-time': 20 }); await expect(answer).toContainText('has to be faster');
	await tool(page, 'water'); await type(page, { 'water-rt': 5, 'water-phi': 20, 'water-rw': 0.05 }); await expect(result).toHaveText('50% water');
	await page.fill('#box-water-phi', '0.2'); await expect(answer).toContainText('0.14 is 14');
	await tool(page, 'imagedip'); await type(page, { 'image-high': 96, 'image-hole': 96, 'image-low': 90 }); await expect(result).toHaveText('45° dip, toward 090');
	await tool(page, 'probe'); await type(page, { 'probe-rows': '1 200000\n2 200000', 'probe-dead': 4, 'probe-factor': '20,000' }); await expect(answer).toContainText('nearly blind');
	await tool(page, 'checklist'); await page.locator('#tool-answer input').first().check(); await expect(result).toContainText('1 of'); await page.reload(); await expect(result).toContainText('1 of');
	await tool(page, 'terms'); await page.fill('#box-terms-find', 'skin depth'); await expect(answer.locator('h3').first()).toHaveText('Skin depth');
});

test('notable places can be looked up', async ({ page }) => {
	await page.goto('./'); await tool(page, 'cases');
	const answer = page.locator('#tool-answer'); await expect(answer.locator('.case')).toHaveCount(26);
	await page.selectOption('#box-cases-region', 'Canada'); await expect(answer.locator('.case')).toHaveCount(9);
	await page.selectOption('#box-cases-region', ''); await page.fill('#box-cases-find', 'Lalor'); await expect(answer.locator('h3').first()).toHaveText('Lalor');
	await page.fill('#box-cases-find', 'zzz'); await expect(answer).toContainText('No place here matches');
});
