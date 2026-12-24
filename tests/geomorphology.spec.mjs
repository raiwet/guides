// The Geomorphology Guide's tests
import { test, expect } from './.site/tests/kit/common.mjs';
import { load, guideTests, tool, type } from './.site/tests/kit/guide.mjs';

const DOCS = '../docs/geomorphology';
const made = await load(['land', 'landforms', 'figures', 'practice', 'explorers', 'lessons'], 'Land, Landforms, Figures, Practice, Explorers, Lessons', DOCS), { Land, Landforms, Practice } = made;
const TOOLS = ['find', 'slope', 'stable', 'river', 'grains', 'floods', 'waves'];
guideTests({ name: 'Geomorphology Guide', docs: DOCS, made, tools: TOOLS, examples: TOOLS.filter(name => name !== 'find') });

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
