// The Environmental Science Guide's tests. The numbers to match are from the published sources in about/environmental-science.md
import { test, expect } from './.site/tests/kit/common.mjs';
import { load, guideTests, tool, type, pick } from './.site/tests/kit/guide.mjs';

const DOCS = '../docs/environmental-science';
const made = await load(['balance', 'planet', 'figures', 'practice', 'explorers', 'lessons'], 'Balance, Planet, Figures, Practice, Explorers, Lessons', DOCS), { Balance, Planet } = made;
const TOOLS = ['air', 'radon', 'footprint', 'lake', 'oxygen', 'erosion', 'soil', 'risk', 'fade', 'acid', 'variety', 'bottles', 'convert', 'terms'];
guideTests({ name: 'Environmental Science Guide', docs: DOCS, made, tools: TOOLS, examples: TOOLS.filter(name => !['bottles', 'terms'].includes(name)) });

test('the air index matches a published table', () => {
	// Yao and others (2019), table 2: three hours of each, and the index by the usual sum, and by the last hour's particles
	const mean = list => list.reduce((a, b) => a + b, 0) / list.length, ozone = mean([11, 9, 10]), nitrogen = mean([4, 6, 5]), first = Balance.airIndex({ ozone, nitrogen, particles: mean([10, 15, 51]), hour: 51 }), second = Balance.airIndex({ ozone, nitrogen, particles: mean([25, 60, 100]), hour: 100 });
	expect([first.usual, first.smoke, second.usual, second.smoke]).toEqual([2, 6, 4, 10]); expect(Balance.airIndex({}).index).toBe(1); expect(Balance.airIndex({ hour: 101 })).toMatchObject({ index: 11, risk: 'very high' }); expect(Balance.airIndex({ hour: 70 }).risk).toBe('high');
	expect(Balance.toMass(60, 48)).toBeCloseTo(117.8, 1); expect(Balance.toParts(Balance.toMass(42, 46.01), 46.01)).toBeCloseTo(42, 9);  // 60 ppb of ozone is 118 µg/m³, and 42 of NO₂ is 79
	expect(Math.round(Balance.toMass(42, 46.01))).toBe(79);
});

test('warming, and the tub', () => {
	expect(Balance.planet({})).toBeCloseTo(-18.6, 1); expect(Balance.planet({ blanket: 0.78 })).toBeCloseTo(14.9, 1); expect(Balance.warming({ now: 556 })).toMatchObject({ warm: 3 }); expect(Balance.warming({ now: 556 }).push).toBeCloseTo(3.71, 2); expect(Balance.tub({ start: 0, into: 10, share: 0.1, years: 200 }).at(-1)).toBeCloseTo(100, 3);
	expect(Planet.SECTORS.reduce((sum, { much }) => sum + much, 0)).toBeGreaterThan(682); expect(Planet.SECTORS.reduce((sum, { much }) => sum + much, 0)).toBeLessThan(688);
});

test('oxygen in water matches Standard Methods, and a river sags', () => {
	for (const [warm, most] of [[0, 14.621], [5, 12.770], [10, 11.288], [15, 10.084], [20, 9.092], [25, 8.263], [30, 7.559]]) expect(Balance.oxygen(warm), `${warm} °C`).toBeCloseTo(most, 2);
	const one = Balance.sag({ warm: 20, waste: 20 }), lows = Array.from({ length: 400 }, (_, i) => one.at(i / 40)); expect(Math.min(...lows)).toBeCloseTo(one.low, 3); expect(one.worst).toBeCloseTo(Math.log(2) / 0.3, 6); expect(one.at(0)).toBeCloseTo(one.full, 9);
	const same = Balance.sag({ warm: 20, waste: 20, eats: 0.4, mixes: 0.4 }); expect(same.worst).toBeCloseTo(2.5, 2); expect(same.low).toBeCloseTo(9.092 - 20 * Math.exp(-1), 1); expect(Balance.sag({ warm: 20, waste: 0, short: 3 })).toMatchObject({ worst: 0 }); expect(Balance.sag({ warm: 20, waste: 1, short: 6 }).worst).toBe(0); expect(Balance.sag({ warm: 20, waste: 200 }).low).toBe(0);
});

test('lakes, soil loss, dose and fading', () => {
	for (const [index, clear, phosphorus, green] of [[30, 8, 6, 0.94], [40, 4, 12, 2.6], [50, 2, 24, 7.3], [60, 1, 48, 20], [70, 0.5, 96, 56]]) for (const [name, value] of Object.entries({ clear, phosphorus, green })) expect(Math.abs(Balance.lake({ [name]: value }).index - index), `${name} ${value}`).toBeLessThan(0.6);  // Carlson's own table
	expect(Balance.steep({ slope: 9, long: 22.13 })).toBeCloseTo(1, 1); expect(Balance.erosion({ rain: 300, soil: 0.04, slope: 9, long: 22.13, cover: 0.5 })).toBeCloseTo(6, 0);  // the equation's own standard plot
	expect(Balance.dose({ soil: 100, eats: 80, weight: 16 })).toBeCloseTo(0.0005, 9); expect(Balance.left({ start: 800, half: 2, time: 6 })).toBe(100); expect(Balance.until({ start: 800, half: 2, level: 100 })).toBe(6); expect(Balance.until({ start: 5, half: 2, level: 100 })).toBe(0);
});

test('acid rock and variety', () => {
	expect(Balance.acid({ sulphur: 2, buffer: 30 })).toMatchObject({ makes: 62.5, net: -32.5, ratio: 0.48, kind: 'acid' }); expect(Balance.acid({ sulphur: 1, buffer: 31.25 }).kind).toBe('unsure'); expect(Balance.acid({ sulphur: 1, buffer: 63 }).kind).toBe('safe'); expect(Balance.acid({ sulphur: 0, buffer: 5 }).kind).toBe('safe');
	expect(Balance.variety([10, 10, 10, 10])).toMatchObject({ kinds: 4, even: 1, simpson: 0.75 }); expect(Balance.variety([10, 10, 10, 10]).like).toBeCloseTo(4, 9); expect(Balance.variety([97, 1, 1, 1]).like).toBeLessThan(1.3); expect(Balance.variety([5]).shannon).toBe(0);
});

test('the limits are the published ones, and every word has a meaning and a note, once', () => {
	const most = id => Planet.find(Planet.SOIL, id).most; expect(most('arsenic')).toEqual([12, 12, 12, 12]); expect(most('zinc')).toEqual([250, 250, 410, 410]); expect(most('lead')).toEqual([61, 61, 82, 600]); expect(Planet.LEAD).toEqual([70, 113, 154, 600]); expect(Planet.find(Planet.GRIDS, 'sk').grams).toBe(581);
	const { TERMS } = Planet; expect(TERMS.length).toBeGreaterThan(48); expect(new Set(TERMS.map(({ id }) => id)).size).toBe(TERMS.length); for (const { name, means, note } of TERMS) { expect(means.endsWith('.'), name).toBe(false); expect(note, name).toMatch(/[.?)”]$/); }
});

test('the tools answer', async ({ page }) => {
	const answer = page.locator('#tool-answer'), fill = () => page.getByRole('button', { name: 'Fill in an example' }).click(); await page.goto('./');
	await tool(page, 'air'); await fill(); await expect(answer).toContainText('9: high risk'); await type(page, { 'air-hour': '120' }); await expect(answer).toContainText('10+: very high risk'); await tool(page, 'radon'); await fill(); await expect(answer).toContainText('Fix it within two years'); await page.selectOption('#box-radon-unit', 'pci'); await expect(answer).toContainText('8,880 Bq/m³');
	await tool(page, 'footprint'); await fill(); await expect(answer).toContainText('15 t a year'); await page.selectOption('#box-foot-place', 'mb'); await expect(answer).toContainText('10 t a year'); await tool(page, 'lake'); await fill(); await expect(answer).toContainText('eutrophic');
	await tool(page, 'oxygen'); await type(page, { 'oxygen-warm': '0' }); await expect(answer).toContainText('14.6 mg/L'); await fill(); await expect(answer).toContainText('Lowest: 4.6 mg/L'); await tool(page, 'erosion'); await fill(); await expect(answer).toContainText('t a hectare, each year');
	await tool(page, 'soil'); await fill(); await expect(answer).toContainText('3 of 6 over'); await expect(answer).toContainText('yours is under that'); await type(page, { 'soil-list': 'Pb: 1,200 mg/kg\nAs <20\ngold 5' }); await expect(answer).toContainText('1 of 2 over'); await expect(answer).toContainText('you can’t tell'); await expect(answer).toContainText('It skipped: gold 5');
	await tool(page, 'risk'); await fill(); await expect(answer).toContainText('Hazard quotient: 1.3'); await tool(page, 'fade'); await fill(); await expect(answer).toContainText('At the limit in 6 years'); await pick(page, 'fade-way', 'two'); await type(page, { 'fade-then': '1,600', 'fade-now': '800', 'fade-between': '3' }); await expect(answer).toContainText('It halves every 3 years'); await type(page, { 'fade-then': '700' }); await expect(answer).toContainText('It isn’t fading');
	await tool(page, 'acid'); await fill(); await expect(answer).toContainText('1 of 5 likely to make acid'); await tool(page, 'variety'); await fill(); await expect(answer).toContainText('The first is more varied'); await expect(answer).toContainText('2 kinds are in both'); await tool(page, 'bottles'); await page.selectOption('#box-bottles-what', 'bugs'); await expect(answer).toContainText('About a day');
	await tool(page, 'convert'); await fill(); await expect(answer).toContainText('117.8 μg/m³'); await pick(page, 'convert-what', 'soil'); await page.selectOption('#box-convert-from', 'percent'); await type(page, { 'convert-much': '0.5' }); await expect(answer).toContainText('5,000 mg/kg'); await tool(page, 'terms'); await type(page, { 'terms-find': 'albedo' }); await expect(answer).toContainText('sunlight');
});
