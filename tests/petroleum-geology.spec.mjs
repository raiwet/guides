// The Petroleum Geology Guide's tests
import { test, expect } from './.site/tests/kit/common.mjs';
import { load, guideTests, tool, type, pick } from './.site/tests/kit/guide.mjs';

const DOCS = '../docs/petroleum-geology';
const made = await load(['../../../assets/js/rocks', 'reservoir', 'plays', 'figures', 'practice', 'explorers', 'lessons'], 'Reservoir, Plays, Figures, Practice, Explorers, Lessons', DOCS), { Reservoir: R } = made;
const TOOLS = ['volume', 'api', 'pressure', 'steer', 'heat', 'column', 'decline'];
guideTests({ name: 'Petroleum Geology Guide', docs: DOCS, made, tools: TOOLS, examples: TOOLS });

test('oil in place matches the oilfield formula, and gas grows on its way up', () => {
	// 7758 × acres × feet × porosity × (1 − water) / Bo, in barrels, is what American books use
	const acres = 640, feet = 20, field = 7758 * acres * feet * 0.2 * 0.7 / 1.2;
	expect(R.oil({ area: acres * 0.00404686, thick: feet * 0.3048, holes: 0.2, water: 0.3, shrink: 1.2 }) * R.BARRELS / field).toBeCloseTo(1, 3);
	expect(R.grows({ pressure: 101.325, heat: 15, z: 1 })).toBeCloseTo(1, 6);
	expect(R.grows({ pressure: 20265, heat: 15, z: 1 })).toBeCloseTo(200, 6);
});

test('API gravity', () => {
	for (const [degrees, weight] of [[10, 999], [22.3, 919], [31.1, 870], [35, 849], [40, 825]]) expect(Math.abs(R.density(degrees) - weight), degrees).toBeLessThan(1.5);
	expect(R.api(R.density(27))).toBeCloseTo(27, 8);
	expect(['extra heavy', 'heavy', 'medium', 'light']).toEqual([8, 14, 28, 38].map(R.kind));
});

test('pressure, steering and columns', () => {
	expect(R.pressure(1000, 1000)).toBeCloseTo(9806.65, 2); expect(R.weightFor(R.pressure(1330, 2100), 2100)).toBeCloseTo(1330, 8);
	expect(R.through(100, 89, 1)).toBeCloseTo(0, 8); expect(R.through(100, 90, 1)).toBeCloseTo(-1.7455, 3); expect(R.through(100, 90, -1)).toBeCloseTo(1.7455, 3); expect(R.through(100, 88, 0)).toBeCloseTo(3.4899, 3);
	expect(R.dipBetween(1500, 1505.24, 300)).toBeCloseTo(1, 2);
	expect(R.column({ throat: 0.1, tension: 25, lighter: 300 })).toBeCloseTo(170, 0);  // 2 × 0.025 / 1e-7 = 500 kPa
});

test('flow matches the oilfield formula, and decline adds up', () => {
	// 0.00708 k h Δp / (μ ln(re/rw)), in barrels a day, millidarcies, feet and psi
	const k = 50, feet = 30, psi = 500, field = 0.00708 * k * feet * psi / (2 * Math.log(2000));
	expect(R.flow({ k, thick: feet * 0.3048, pull: psi * 6.89476, sticky: 2, out: 200, well: 0.1 }) * R.BARRELS / field).toBeCloseTo(1, 2);
	for (const bend of [0, 0.5, 0.9, 1]) {
		const fade = R.nominal(0.6, bend), set = { start: 25, fade, bend }; let sum = 0; for (let i = 0; i < 20000; i++) sum += R.rate({ ...set, years: (i + 0.5) / 2000 }) * 365.25 / 2000;
		expect(R.rate({ ...set, years: 1 }), `bend ${bend}`).toBeCloseTo(10, 6); expect(R.made({ ...set, years: 10 }) / sum, `bend ${bend}`).toBeCloseTo(1, 4);
	}
});

test('the tools say what’s wrong, and get it right', async ({ page }) => {
	await page.goto('./');
	await tool(page, 'steer'); await type(page, { 'steer-one': 1500, 'steer-two': 1500, 'steer-far': 200, 'steer-lean': 89, 'steer-thick': 4, 'steer-down': 2 });
	await expect(page.locator('#tool-answer')).toContainText('90° follows the bed'); await expect(page.locator('#tool-answer')).toContainText('Out the base in 115 m');
	await tool(page, 'pressure'); await type(page, { 'pressure-depth': 2000, 'pressure-mud': 1000, 'pressure-rock': 22000 }); await expect(page.locator('#tool-answer')).toContainText('fluid could flow in');
	await tool(page, 'volume'); await pick(page, 'volume-what', 'gas'); await type(page, { 'volume-area': 1, 'volume-thick': 10, 'volume-holes': 20, 'volume-water': 30, 'volume-kpa': 10000, 'volume-heat': 40 }); await expect(page.locator('#tool-answer .result').first()).toHaveText('141 million m³ in place');
	await type(page, { 'volume-holes': 'x' }); await expect(page.locator('#tool-answer')).toContainText('can’t be read');
	await tool(page, 'api'); await pick(page, 'api-from', 'weight'); await type(page, { 'api-value': 999.016 }); await expect(page.locator('#tool-answer .result')).toHaveText('10° API');
});
