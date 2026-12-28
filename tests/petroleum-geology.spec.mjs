// The Petroleum Geology Guide's tests
import { test, expect } from './.site/tests/kit/common.mjs';
import { load, guideTests, tool, type, pick } from './.site/tests/kit/guide.mjs';

const DOCS = '../docs/petroleum-geology';
const made = await load(['../../../assets/js/rocks', '../../../assets/js/cases', 'reservoir', 'plays', 'sums', 'facts', 'places', 'figures', 'questions', 'practice', 'explorers', 'lessons'], 'Reservoir, Plays, Sums, Facts, Places, Figures, Questions, Practice, Explorers, Lessons', DOCS), { Reservoir: R, Sums: S, Facts, Lessons, Practice, Places } = made;
const TOOLS = ['volume', 'source', 'heat', 'column', 'faults', 'tilted', 'layers', 'height', 'api', 'fluid', 'prospect', 'contact', 'pressure', 'pay', 'steer', 'inflow', 'balance', 'decline', 'money', 'cases', 'terms'];
guideTests({ name: 'Petroleum Geology Guide', docs: DOCS, made, tools: TOOLS, examples: TOOLS.slice(0, -2) });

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
	await tool(page, 'volume'); await pick(page, 'volume-what', 'gas'); await type(page, { 'volume-area': 1, 'volume-thick': 10, 'volume-holes': 20, 'volume-water': 30, 'volume-kpa': 10000, 'volume-heat': 40 }); await expect(page.locator('#tool-answer .result').first()).toHaveText('156 million m³ in place');
	await type(page, { 'volume-holes': 'x' }); await expect(page.locator('#tool-answer')).toContainText('can’t be read');
	await tool(page, 'api'); await pick(page, 'api-from', 'weight'); await type(page, { 'api-value': 999.016 }); await expect(page.locator('#tool-answer .result')).toHaveText('10° API');
});

test('source rocks: Rock-Eval, how much was made, and time and heat', () => {
	const one = S.rockEval({ toc: 4, s1: 1, s2: 16, s3: 1, peak: 440 });
	expect([one.hydrogen, one.oxygen, one.made]).toEqual([400, 25, 1 / 17]); expect(one.shine).toBeCloseTo(0.76, 6);
	expect([700, 400, 250, 100, 20].map(S.kerogen)).toEqual(['I', 'II', 'II/III', 'III', 'IV']);
	// 1 km² × 10 m × 2,400 kg × 10% × 300 mg/g = 720,000 t
	expect(S.charge({ area: 1, thick: 10, toc: 10, from: 500, to: 200 })).toBeCloseTo(7.2e8, 0);
	expect(S.timeHeat([[10, 105], [0, 105]]).total).toBeCloseTo(10, 6); expect(S.timeHeat([[10, 125], [0, 125]]).total).toBeCloseTo(40, 6);  // twice as fast every 10 °C
});

test('faults, tilted contacts, cracks and layers, by hand', () => {
	expect(S.gouge({ beds: [[10, 0], [10, 100], [10, 0]], point: 25, slip: 20 })).toBeCloseTo(50, 8); expect(S.gouge({ beds: [[10, 40], [10, 80]], point: 15, slip: 10 })).toBeCloseTo(60, 8);
	expect(S.tilt({ fall: 1, water: 1000, fluid: 800 })).toBeCloseTo(5, 8); expect(S.tilt({ fall: 0, water: 1000, fluid: 800 })).toBe(0);
	expect(S.cracks({ wide: 100, apart: 0.1 })).toBeCloseTo(844.4, 0); expect(S.cracks({ wide: 200, apart: 1 }) / S.cracks({ wide: 100, apart: 1 })).toBeCloseTo(8, 8);
	const two = S.averages([[1, 100], [1, 1]]); expect(two.along).toBeCloseTo(50.5, 8); expect(two.across).toBeCloseTo(1.9802, 3); expect(two.middle).toBeCloseTo(10, 8); expect(S.averages([[1, 5], [3, 5]]).uneven).toBeCloseTo(0, 8);
});

test('water rises with tighter rock, and falls with height', () => {
	const rock = { holes: 0.2, lighter: 250 }, wet = (k, high) => S.saturation({ ...rock, k, high });
	expect(wet(1, 20)).toBeGreaterThan(wet(100, 20)); expect(wet(100, 50)).toBeLessThan(wet(100, 10)); expect(S.saturation({ ...rock, k: 10, high: S.entry({ ...rock, k: 10 }) })).toBeCloseTo(1, 2);
	expect(S.cut(0.2)).toBe(0); expect(S.cut(0.75)).toBeCloseTo(1, 8); expect(S.cut(0.5, 1000)).toBeGreaterThan(S.cut(0.5, 2));
});

test('Standing’s own example, and gas against a reference library', () => {
	// 350 scf a barrel, gas gravity 0.75, 30° API and 200 °F: the textbooks give about 1,895 psi and 1.22
	const oil = { ratio: 350 / 5.614583, light: 0.75, api: 30, heat: (200 - 32) / 1.8 };
	expect(Math.abs(S.bubble(oil) / 6.894757 - 1895)).toBeLessThan(10); expect(S.shrink(oil)).toBeCloseTo(1.22, 2); expect(S.dissolved({ ...oil, kpa: S.bubble(oil) })).toBeCloseTo(oil.ratio, 1);
	// Methane's Z from CoolProp 7: kPa, °C, Z
	for (const [kpa, heat, z] of [[5000, 20, 0.9117], [10000, 40, 0.8806], [15000, 60, 0.8924], [25000, 90, 0.9615], [40000, 120, 1.0951]]) expect(Math.abs(S.z({ kpa, heat, light: 0.554 }) / z - 1), `${kpa} kPa`).toBeLessThan(0.02);
});

test('inflow, gas in place, contacts, pay and money', () => {
	expect(S.inflow({ still: 2085, rate: 282, flowing: 1765, bubble: 2085 }).most).toBeCloseTo(1095.5, 0);  // Vogel, by hand: 282 ÷ (1 − 0.2 × 0.8465 − 0.8 × 0.8465²)
	const well = S.inflow({ still: 14000, rate: 18, flowing: 11000, bubble: 9000 }); expect(well.at(11000)).toBeCloseTo(18, 8); expect(well.at(9000.001)).toBeCloseTo(well.at(8999.999), 4); expect(well.at(14000)).toBe(0);
	const set = { heat: 45, light: 0.62 }, start = 12000 / S.z({ kpa: 12000, ...set }), rows = [12000, 10000, 7000, 4000].map(kpa => [200 * (1 - kpa / S.z({ kpa, ...set }) / start), kpa]); expect(S.straight(rows, set).there).toBeCloseTo(200, 6);
	expect(S.cross({ depth: 1500, kpa: 16000, grows: 8 }, { depth: 1600, kpa: 17000, grows: 11 })).toBeCloseTo(1533.33, 1);
	const pay = S.pay([[0, 2, 20, 10, 30], [2, 3, 5, 10, 30], [3, 5, 10, 10, 50]], { holes: 8, shale: 40, water: 60 }); expect([pay.gross, pay.net]).toEqual([5, 4]); expect(pay.holes).toBeCloseTo(0.15, 8); expect(pay.water).toBeCloseTo(0.22 / 0.6, 8);
	expect(S.chance([50, 50])).toBe(0.25); expect(S.expected({ good: 0.25, worth: 10, cost: 2 })).toBeCloseTo(1, 8); expect(S.spread({ low: 1, high: 4 }).mean).toBeCloseTo(2.3, 8); expect(S.netback({ price: 70, off: 10, royalty: 10, run: 20 })).toBeCloseTo(34, 8);
});

test('every lesson but one has practice, and everything looked up is in place', () => {
	expect(Lessons.LIST.filter(({ practice }) => !practice?.length).map(({ id }) => id)).toEqual(['drilling']);
	expect(new Set(Practice.KINDS.map(({ id }) => id)).size).toBe(Practice.KINDS.length); for (const { name } of Practice.KINDS) expect(name.length, name).toBeLessThan(26);
	expect(new Set(Facts.TERMS.map(({ name }) => name)).size).toBe(Facts.TERMS.length); for (const region of ['Saskatchewan', 'Canada', 'World']) expect(Places.all.some(one => one.region === region)).toBe(true);
});

test('the newer tools', async ({ page }) => {
	await page.goto('./'); const answer = page.locator('#tool-answer');
	await tool(page, 'source'); await type(page, { 'source-toc': 5, 'source-s1': 1, 'source-s2': 25, 'source-s3': 1, 'source-peak': 445 }); await expect(answer).toContainText('Type II, in the oil window'); await type(page, { 'source-peak': 425 }); await expect(answer).toContainText('immature');
	await tool(page, 'faults'); await type(page, { 'faults-list': '10, 0\n10, 100\n10, 0', 'faults-point': 25, 'faults-slip': 20 }); await expect(answer).toContainText('Shale gouge ratio: 50%'); await type(page, { 'faults-slip': 28 }); await expect(answer).toContainText('Add more at the top'); await type(page, { 'faults-list': '10, 0\nten' }); await expect(answer).toContainText('Line 2');
	await tool(page, 'contact'); await type(page, { 'contact-one': 1500, 'contact-kpa': '16,000', 'contact-weight': 800, 'contact-two': 1600, 'contact-below': 17000, 'contact-water': 1100 }); await expect(answer.locator('.result').first()).toContainText('About 1,527 m');
	await tool(page, 'pay'); await type(page, { 'pay-list': '1000, 1002, 20, 10, 30\n1002, 1004, 5, 10, 30', 'pay-holes': 10, 'pay-shale': 40, 'pay-water': 50 }); await expect(answer.locator('.result').first()).toContainText('2 m of net pay');
	await tool(page, 'prospect'); await type(page, { 'prospect-source': 100, 'prospect-timing': 80, 'prospect-rock': 70, 'prospect-trap': 60, 'prospect-seal': 80 }); await expect(answer).toContainText('27% chance of success'); await expect(answer).toContainText('weakest piece is the trap');
	await tool(page, 'money'); await type(page, { 'money-price': 70, 'money-off': 10, 'money-royalty': 10, 'money-run': 20, 'money-cost': '1,400,000', 'money-rate': 9, 'money-lost': 60 }); await expect(answer.locator('.result').first()).toHaveText('$34.00 a barrel'); await expect(answer).toContainText('short'); await expect(answer).not.toContainText('−$');
	await tool(page, 'terms'); await type(page, { 'terms-find': 'spill point' }); await expect(answer.locator('.found-item').first()).toContainText('Spill point');
	await tool(page, 'cases'); await type(page, { 'cases-find': 'Weyburn' }); await expect(answer).toContainText('Carbon dioxide'.toLowerCase());
});
