// The Geomorphology Guide's tests
import { test, expect } from './.site/tests/kit/common.mjs';
import { load, guideTests, tool, type } from './.site/tests/kit/guide.mjs';

const DOCS = '../docs/geomorphology';
const made = await load(['../../../assets/js/cases', 'land', 'landforms', 'sums', 'facts', 'places', 'figures', 'practice', 'explorers', 'lessons'], 'Land, Landforms, Sums, Facts, Places, Figures, Practice, Explorers, Lessons', DOCS), { Land, Landforms, Sums, Facts, Places, Practice } = made;
const TOOLS = ['find', 'slope', 'stable', 'river', 'grains', 'floods', 'waves', 'wash', 'storm', 'record', 'bends', 'burst', 'drift', 'glacier', 'exposure', 'scarp', 'change', 'cases', 'terms'];
guideTests({ name: 'Geomorphology Guide', docs: DOCS, made, tools: TOOLS, examples: TOOLS.filter(name => !['find', 'cases', 'terms'].includes(name)) });

test('by hand: slopes', () => {
	expect(Land.percent(45)).toBeCloseTo(100, 9); expect(Land.degrees(100)).toBeCloseTo(45, 9);
	const dry = { angle: 20, deep: 3, holds: 30, sticks: 0, heavy: 19.62, wet: 0 };
	expect(Land.safety(dry)).toBeCloseTo(Math.tan(Math.PI / 6) / Math.tan(Math.PI / 9), 9); expect(Land.safety({ ...dry, deep: 30 })).toBeCloseTo(Land.safety(dry), 9);
	expect(Land.safety({ ...dry, wet: 1 })).toBeCloseTo(Land.safety(dry) / 2, 9);  // water is half its weight
	expect(Land.safety({ angle: 45, deep: 2, holds: 0, sticks: 20, heavy: 20, wet: 0 })).toBeCloseTo(1, 9);  // 20 ÷ (20 × 2 × ½)
});

// The table is USGS SIR 2008-5093's. A 0.1 mm grain sinks at about 8 mm/s and a 1 mm one at about 15 cm/s, as measured
test('rivers and grains agree with published numbers', () => {
	const river = Land.river({ wide: 10, deep: 2, slope: 0.001, rough: 0.03 });
	expect(river.radius).toBeCloseTo(20 / 14, 9); expect(river.speed).toBeCloseTo((20 / 14) ** (2 / 3) * Math.sqrt(0.001) / 0.03, 9); expect(river.amount).toBeCloseTo(river.speed * 20, 9); expect(river.drag).toBeCloseTo(9810 * 20 / 14 * 0.001, 6);
	expect(Land.needs(64)).toBeCloseTo(53.8, 6); expect(Land.needs(0.25)).toBeCloseTo(0.194, 9); for (const mm of [0.02, 0.3, 5, 40, 200, 600]) expect(Land.carries(Land.needs(mm)) / mm).toBeCloseTo(1, 6);
	expect(Land.sinks(0.1)).toBeGreaterThan(0.007); expect(Land.sinks(0.1)).toBeLessThan(0.009); expect(Land.sinks(1)).toBeGreaterThan(0.1); expect(Land.sinks(1)).toBeLessThan(0.16);
	for (const mm of [0.001, 0.02, 0.1, 1, 10, 100]) expect(Land.lifts(mm), String(mm)).toBeGreaterThan(Land.drops(mm));
});

test('by hand: floods, waves and rising land', () => {
	expect(Land.flood(100, 30)).toBeCloseTo(0.2603, 4); expect(Land.flood(2, 1)).toBe(0.5); expect(Land.wave(10).long).toBeCloseTo(156.1, 1); expect(Land.wave(10).touches).toBeCloseTo(78.07, 1);
	expect(Land.height({ rise: 2, wear: 0.5, years: 1000 })).toBeCloseTo(4, 6); expect(Land.height({ rise: 0, wear: 1, years: Math.log(2), start: 6 })).toBeCloseTo(3, 9);
});

test('every made-up stream follows the rule for orders', () => {
	let seed = 9; const random = () => (seed = seed * 48271 % 2147483647) / 2147483647;
	for (let i = 0; i < 300; i++) {
		const order = 2 + i % 3, lines = Practice.tree(random, order); expect(lines[0].order).toBe(order);
		for (const line of lines) { const kids = lines.filter(({ to }) => to === line.from || (to[0] === line.from[0] && to[1] === line.from[1])).map(kid => kid.order).sort((a, b) => b - a); expect(line.order).toBe(kids.length ? kids[0] + (kids[0] === kids[1] ? 1 : 0) : 1); }
	}
});

test('every landform is complete', () => {
	expect(new Set(Landforms.LIST.map(({ id }) => id)).size).toBe(Landforms.LIST.length);
	for (const { id, name, kind, what, made: how, spot } of Landforms.LIST) { expect(Landforms.KINDS[kind], id).toBeTruthy(); for (const words of [name, what, how, spot]) expect(words.length, id).toBeGreaterThan(3); }
});

test('the tools give the right answers, and say what’s wrong', async ({ page }) => {
	await page.goto('./');
	const result = page.locator('#tool-answer .result').first(), answer = page.locator('#tool-answer');
	await tool(page, 'find');
	await expect(answer).toContainText('Drumlin'); await page.selectOption('#box-find-kind', 'wind'); await expect(answer).not.toContainText('Drumlin'); await page.selectOption('#box-find-one', 'parabolic'); await expect(result).toHaveText('Parabolic dune'); await expect(answer).toContainText('Great Sand Hills');
	await tool(page, 'slope');
	await type(page, { 'slope-share': 100 }); await expect(result).toHaveText('45°, or 100%'); await type(page, { 'slope-angle': 10 }); await expect(answer).toContainText('just one of the three'); await type(page, { 'slope-share': '', 'slope-angle': '', 'slope-up': 50, 'slope-along': 500 }); await expect(result).toHaveText('5.71°, or 10%');
	await tool(page, 'stable');
	await page.selectOption('#box-stable-soil', 'own'); await type(page, { 'stable-holds': 30, 'stable-sticks': 0, 'stable-heavy': 19.62, 'stable-angle': 30, 'stable-deep': 3, 'stable-wet': 0 }); await expect(result).toHaveText('Safety factor 1.00'); await type(page, { 'stable-wet': 100 }); await expect(result).toHaveText('Safety factor 0.50'); await expect(answer).toContainText('would slide');
	await tool(page, 'river');
	await type(page, { 'river-wide': 10, 'river-deep': 2 }); await expect(answer).toContainText('Type the width'); await type(page, { 'river-slope': 1 }); await expect(result).toHaveText('20.1 m³ a second');
	await tool(page, 'grains');
	await type(page, { 'grains-size': 64 }); await expect(answer).toContainText('53.8 Pa');
	await tool(page, 'floods');
	await type(page, { 'floods-every': 100, 'floods-years': 30 }); await expect(result).toHaveText('26% chance'); await expect(answer).toContainText('1-in-285-year');
	await tool(page, 'waves');
	await type(page, { 'waves-seconds': 10, 'waves-high': 2 }); await expect(result).toHaveText('156 m apart'); await expect(answer).toContainText('2.56 m deep');
});

test('soil loss and storm runoff, against the equations worked by hand', () => {
	// A slope 22.13 m long at 9% is the equation's standard plot, so its slope factor is 1
	const plot = Sums.wash({ rain: 1000, soil: 0.03, long: 22.13, share: 9, cover: 1 }); expect(plot.length).toBeCloseTo(1, 9); expect(plot.both).toBeCloseTo(1, 1); expect(plot.lost).toBeCloseTo(30, 0);
	const half = Sums.wash({ rain: 1000, soil: 0.03, long: 22.13, share: 9, cover: 0.5 }); expect(half.lost).toBeCloseTo(plot.lost / 2, 9);
	expect(Sums.peak({ share: 0.5, rain: 36, area: 100 })).toBeCloseTo(5, 9);  // 50 ha × 10,000 m² × 0.036 m ÷ 3,600 s
	expect(Sums.arrives(1000, 10)).toBeCloseTo(0.0195 * 1000 ** 0.77 * 0.01 ** -0.385, 9); expect(Sums.swell(3, 3)).toBe(1);
});

test('floods from a record: the curve’s average and spread are the record’s', () => {
	const { mean, spread, size, every, ranked } = Sums.record([10, 20, 30, 40, 50]); expect(mean).toBe(30); expect(spread).toBeCloseTo(15.811, 3);
	expect(size(100)).toBeCloseTo(30 + 15.8114 * (4.60015 * 0.779697 - 0.5772 * 0.779697), 2);  // Gumbel's K for 1 in 100 is 3.137
	expect((size(100) - mean) / spread).toBeCloseTo(3.137, 2); expect(every(size(50))).toBeCloseTo(50, 6); expect(ranked[0]).toEqual({ flow: 50, every: 6 }); expect(size(2.328)).toBeCloseTo(mean, 0);
});

test('bends, ice dams, beaches and glaciers, against published numbers', () => {
	const { long, belt } = Sums.bends(50); expect(long / 50).toBeGreaterThan(10); expect(long / 50).toBeLessThan(14); expect(belt).toBeLessThan(long); expect(Sums.wideFrom(long)).toBeCloseTo(50, 9); expect(Sums.flowFrom(54.3)).toBeCloseTo(1, 9);
	expect(Sums.burst(1)).toEqual({ tunnel: 46, over: 1100 }); expect(Sums.burst(100).tunnel).toBeCloseTo(46 * 100 ** 0.66, 6);
	expect(Sums.retreat(0.5, 600, 10)).toBe(25); expect(Sums.beach(100, 0.6)).toBeGreaterThan(Sums.beach(100, 0.2)); expect(Sums.along({ high: 1, angle: 0 })).toBe(0); expect(Sums.along({ high: 2, angle: 10 }) / Sums.along({ high: 1, angle: 10 })).toBeCloseTo(2 ** 2.5, 9);
	const ice = Sums.glacier({ thick: 200, angle: 5 }); expect(ice.pull / 1000).toBeCloseTo(156.8, 1); expect(Sums.glacier({ thick: 400, angle: 5 }).creep / ice.creep).toBeCloseTo(16, 6); expect(ice.creep).toBeGreaterThan(20); expect(ice.creep).toBeLessThan(40);
	expect(Sums.buoyed(600)).toBeCloseTo(500, 6); expect(Sums.reach(50, 45)).toBeCloseTo(50, 9); expect(Sums.sinksBy(3, 40)).toBeCloseTo(1.2, 9); expect(Sums.rainNeeded(1)).toBe(14.82);
});

test('exposure and scarp ages undo themselves', () => {
	for (const years of [500, 12000, 300000]) expect(Sums.age(Sums.made(years, 4), 4) / years).toBeCloseTo(1, 6);
	expect(Sums.made(Sums.HALF, 4)).toBeCloseTo(4 / Sums.FADES / 2, 0); expect(Sums.higher(0)).toBeCloseTo(1, 9); expect(Sums.higher(1000)).toBeGreaterThan(2); expect(Sums.higher(1000)).toBeLessThan(2.6); expect(Sums.higher(3000)).toBeGreaterThan(8); expect(Sums.higher(3000)).toBeLessThan(12);
	expect(Sums.wearFrom(Sums.made(1e7, 4, 20), 4)).toBeCloseTo(20, 1);  // worn long enough, it settles at one count
	// The steepest slope of a made-up scarp gives back the age it was made with
	for (const [high, years, mix] of [[3, 10, 1], [6, 25, 2]]) { const steep = Math.atan((Sums.scarp(0.001, high, years, mix) - Sums.scarp(-0.001, high, years, mix)) / 0.002) * 180 / Math.PI; expect(Sums.scarpAge({ high, steep, mix }) / years).toBeCloseTo(1, 2); }
	expect(Sums.scarpAge({ high: 3, steep: 5, flat: 6 })).toBe(null);
	const { error, least, isReal } = Sums.change({ first: 0.03, second: 0.04, moved: 0.09, area: 100 }); expect(error).toBeCloseTo(0.05, 9); expect(least).toBeCloseTo(0.098, 9); expect(isReal).toBe(false);
});

test('Canada and the world, and the glossary', async ({ page }) => {
	for (const region of ['Saskatchewan', 'Canada', 'World']) expect(Places.all.filter(one => one.region === region).length, region).toBeGreaterThan(5);
	expect(new Set(Facts.TERMS.map(({ name }) => name)).size).toBe(Facts.TERMS.length);
	const answer = page.locator('#tool-answer'); await page.goto('./'); await tool(page, 'cases'); await type(page, { 'cases-find': 'vajont' }); await expect(answer).toContainText('1 place'); await tool(page, 'terms'); await type(page, { 'terms-find': 'knickpoint' }); await expect(answer.locator('h3').first()).toHaveText('Knickpoint');
});

test('the newer tools answer, and say what’s wrong with what’s typed', async ({ page }) => {
	const answer = page.locator('#tool-answer'), result = page.locator('#tool-answer .result').first(); await page.goto('./');
	await tool(page, 'wash'); await type(page, { 'wash-rain': 300, 'wash-long': 100, 'wash-share': 80 }); await expect(answer).toContainText('0.2 to 60%'); await type(page, { 'wash-share': 5 }); await page.selectOption('#box-wash-cover', 'bare'); await expect(result).toContainText('13 tonnes');
	await tool(page, 'storm'); await type(page, { 'storm-rain': 36, 'storm-area': 100 }); await page.selectOption('#box-storm-land', 'field'); await expect(result).toHaveText('5 m³ a second'); await type(page, { 'storm-long': 500 }); await expect(answer).toContainText('both the path and the drop');
	await tool(page, 'record'); await type(page, { record: 'Year, Flow\n2001, 10\n2002, x' }); await expect(answer).toContainText('Line 3 can’t be read'); await type(page, { record: '10\n20\n30' }); await expect(answer).toContainText('Ten years or more');
	await tool(page, 'bends'); await type(page, { 'bends-wide': 50, 'bends-long': 600 }); await expect(answer).toContainText('Use just one'); await type(page, { 'bends-long': '' }); await expect(result).toHaveText('Bends about 600 m long');
	await tool(page, 'burst'); await type(page, { 'burst-lake': 1 }); await expect(result).toHaveText('46 to 1,100 m³ a second'); await tool(page, 'drift'); await type(page, { 'drift-high': 1, 'drift-angle': 60, 'drift-part': 10 }); await expect(answer).toContainText('0 to 45°');
	await tool(page, 'glacier'); await type(page, { 'glacier-thick': 200, 'glacier-angle': 5, 'glacier-moves': 60 }); await expect(answer).toContainText('is sliding'); await type(page, { 'glacier-moves': 10 }); await expect(answer).toContainText('more than it was measured at');
	await tool(page, 'exposure'); await type(page, { 'exposure-atoms': 48000, 'exposure-high': 0 }); await expect(result).toContainText('12,000 years'); await type(page, { 'exposure-atoms': 90000000 }); await expect(answer).toContainText('It can’t hold that many');
	await tool(page, 'scarp'); await type(page, { 'scarp-high': 3, 'scarp-steep': 40 }); await expect(answer).toContainText('This can’t date it'); await type(page, { 'scarp-steep': 5, 'scarp-flat': 8 }); await expect(answer).toContainText('steeper than the ground around it');
	await tool(page, 'change'); await type(page, { 'change-first': 10, 'change-second': 10, 'change-moved': '-12' }); await expect(answer).toContainText('Too small to be sure'); await type(page, { 'change-moved': '-40', 'change-area': 100 }); await expect(answer).toContainText('40 m³ lost');
});
