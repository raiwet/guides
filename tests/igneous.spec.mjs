// The Igneous Guide's tests
import { test, expect } from './.site/tests/kit/common.mjs';
import { load, guideTests, tool, type, pick } from './.site/tests/kit/guide.mjs';

const DOCS = '../docs/igneous';
const made = await load(['../../../assets/js/rocks', '../../../assets/js/heat', 'magma', 'igneous', 'figures', 'practice', 'explorers', 'lessons'], 'Heat, Magma, Igneous, Figures, Practice, Explorers, Lessons', DOCS), { Heat, Magma, Igneous } = made;
const TOOLS = ['rocks', 'melting', 'cooling', 'fraction', 'mixing', 'zircon', 'mantle'];
guideTests({ name: 'Igneous Guide', docs: DOCS, made, tools: TOOLS, examples: TOOLS.filter(name => name !== 'rocks') });

// Bowen, 1913 and 1915, as given in Winter's textbook: 60% anorthite starts to freeze at 1475 °C with crystals of 87%
test('the melting diagrams match Bowen’s', () => {
	const first = Magma.heatFor(60, 'liquid'); expect(Math.abs(first - 1475)).toBeLessThan(5); expect(Math.abs(Magma.loop(first).solid - 87)).toBeLessThan(3); expect(Math.abs(Magma.heatFor(60, 'solid') - 1325)).toBeLessThan(15);
	expect(Magma.pairMelts(0)).toBeCloseTo(1392, 6); expect(Magma.pairMelts(42)).toBeCloseTo(1274, 6); expect(Magma.pairMelts(100)).toBeCloseTo(1553, 6); expect(Magma.pairMelts(70)).toBeCloseTo(1450, 6);
	const at = Magma.pair(70, 1350); expect(at.first).toBe('anorthite'); expect(at.melt).toBeCloseTo(100 * 30 / (100 - at.liquid), 6); expect(Magma.pairMelts(at.liquid)).toBeCloseTo(1350, 6); expect(Magma.pair(20, 1270).melt).toBe(0);
	for (let share = 5; share < 100; share += 5) for (let heat = 1130; heat < 1550; heat += 20) { const { melt } = Magma.feldspar(share, heat); expect(melt).toBeGreaterThanOrEqual(0); expect(melt).toBeLessThanOrEqual(100); }
});

test('mantle melting: the published line, and ordinary mantle makes ordinary sea floor', () => {
	expect(Magma.solidus(0)).toBeCloseTo(1120.7, 6); expect(Magma.solidus(3)).toBeCloseTo(1473.5, 1); expect(Magma.solidus(6)).toBeCloseTo(1734.4, 0);
	const usual = Magma.melting(1350); expect(usual.km).toBeGreaterThan(60); expect(usual.km).toBeLessThan(75); expect(usual.crust).toBeGreaterThan(6); expect(usual.crust).toBeLessThan(10); expect(Magma.solidus(usual.squeeze)).toBeCloseTo(Magma.rising(1350, usual.squeeze), 6);
});

test('cooling: halfway at the edge, and four times as long for twice as wide', () => {
	const sheet = { wide: 10, magma: 1100, rock: 100 };
	expect(Heat.sheet({ ...sheet, away: 0, years: 0.01 })).toBeCloseTo(600, 0); expect(Heat.sheet({ ...sheet, away: -5, years: 0.0001 })).toBeCloseTo(1100, 0); expect(Heat.sheet({ ...sheet, away: 5, years: 1e8 })).toBeCloseTo(100, 0);
	const one = Heat.middle({ ...sheet, to: 900 }); expect(Heat.middle({ ...sheet, wide: 20, to: 900 }) / one).toBeCloseTo(4, 3); expect(Heat.sheet({ ...sheet, away: -5, years: one })).toBeCloseTo(900, 3);
	// By hand: the middle is at half the difference when erf = 0.5, which is at 0.4769. So t = 25 / (4 × 0.4769² × 0.000001) seconds, 318 days
	expect(Heat.middle({ ...sheet, to: 600 }) * 365.25).toBeCloseTo(318.1, 0);
	expect(Heat.write(1)).toBe('12 months'); expect(Heat.write(5000)).toBe('5,000 years');
});

// Zircon: by hand for M = 1.3 and 100 ppm, 12900 / (8.5124 + 2.95 + 1.105) − 273 = 753 °C (Watson and Harrison)
test('by hand: elements, zircon and olivine', () => {
	expect(Magma.leaving(100, 0, 0.5)).toBeCloseTo(200, 9); expect(Magma.leaving(100, 10, 0.9)).toBeCloseTo(38.74, 2); expect(Magma.staying(100, 2, 0.5)).toBeCloseTo(66.667, 3); expect(Magma.leaving(50, 1, 0.3)).toBeCloseTo(50, 9); expect(Magma.mixed(73, 50, 0.4)).toBeCloseTo(59.2, 9);
	const { loose, older } = Magma.zircon({ SiO2: 72, Al2O3: 14, CaO: 1.5, Na2O: 3.5, K2O: 4.5, FeO: 1.8, MgO: 0.4 }, 150); expect(older).toBeCloseTo(12900 / (Math.log(497644 / 150) + 3.8 + 0.85 * (loose - 1)) - 273.15, 6); expect(loose).toBeGreaterThan(1.3); expect(loose).toBeLessThan(1.5);
	expect(Magma.magnesium(10, 10).number).toBeCloseTo(66.45, 1); const { number, olivine } = Magma.magnesium(15, 9); expect((100 - olivine) / olivine / ((100 - number) / number)).toBeCloseTo(0.3, 9);
});

test('names from minerals follow the IUGS limits', () => {
	for (const [name, ...minerals] of [['Granite', 30, 35, 35], ['Granodiorite', 25, 15, 60], ['Tonalite', 30, 4, 66], ['Syenite', 2, 74, 24], ['Quartz monzonite', 12, 44, 44], ['Alkali feldspar granite', 30, 66, 4], ['Diorite or gabbro', 2, 4, 94], ['Quartz-rich granitoid', 70, 15, 15]]) expect(Igneous.named(...minerals), minerals.join()).toBe(name);
});

test('the tools answer', async ({ page }) => {
	const answer = page.locator('#tool-answer');
	await page.goto('./'); await tool(page, 'rocks'); await page.selectOption('#box-rock', 'andesite'); await expect(answer).toContainText('Diorite');
	await tool(page, 'melting'); await type(page, { 'melting-heat': 1350 }); await expect(answer).toContainText('Melts from 68 km down'); await type(page, { 'melting-heat': 200 }); await expect(answer).toContainText('from 1,100');
	await tool(page, 'fraction'); await type(page, { 'fraction-start': 100, 'fraction-likes': 0, 'fraction-frozen': 50 }); await expect(answer).toContainText('200 ppm');
	await tool(page, 'mixing'); await pick(page, 'mixing-kind', 'share'); await type(page, { 'mixing-one': 73, 'mixing-two': 50, 'mixing-made': 80 }); await expect(answer).toContainText('Not a mix');
	await tool(page, 'mantle'); await type(page, { 'mantle-MgO': 10, 'mantle-FeO': 10 }); await expect(answer).toContainText('66.4');
});
