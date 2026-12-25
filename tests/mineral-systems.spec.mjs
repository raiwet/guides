// The Mineral Systems Guide's tests. The answers to match are published numbers, and the sources are in about/mineral-systems.md
import { test, expect } from './.site/tests/kit/common.mjs';
import { load, guideTests, tool, type } from './.site/tests/kit/guide.mjs';
import { readFileSync } from 'node:fs';

const DOCS = '../docs/mineral-systems';
const made = await load(['flow', 'systems', 'figures', 'practice', 'explorers', 'lessons'], 'Flow, Systems, Figures, Practice, Explorers, Lessons', DOCS), { Flow, Systems } = made;
const TOOLS = ['system', 'compare', 'setting', 'table', 'chain', 'play', 'metal', 'source', 'water', 'fertile', 'worn', 'when', 'weights', 'update', 'test', 'belts', 'terms'];
guideTests({ name: 'Mineral Systems Guide', docs: DOCS, made, tools: TOOLS, examples: TOOLS.filter(name => !['system', 'compare', 'table', 'belts', 'terms'].includes(name)) });

test('the sums match known answers', () => {
	// Otago: about 2 t of gold from each cubic km, so Macraes' 125 t could come from a cube about 5 km a side, if half of it was caught
	const otago = Flow.source({ metal: 125, ppm: 0.001, out: 75, caught: 50 }); expect(otago.each).toBeCloseTo(2, 1); expect(otago.side).toBeCloseTo(5, 0);
	expect(Flow.water({ metal: 100, ppm: 0.01, dropped: 100 }).volume).toBeCloseTo(10, 9); expect(Flow.years(1e9, 31.6888)).toBeCloseTo(1000, 0); expect(Flow.worn({ deep: 2, rate: 0.05, age: 60 })).toMatchObject({ gone: 3, left: -1, when: 40 });
	// Weights of evidence, by hand: P(clue | ore) = 0.8, P(clue | none) = 12 ÷ 90
	const one = Flow.weights({ cells: 100, found: 10, on: 20, hit: 8 }); expect(one.plus).toBeCloseTo(Math.log(0.8 / (12 / 90)), 9); expect(one.minus).toBeCloseTo(Math.log(0.2 / (78 / 90)), 9); expect(one.on).toBeCloseTo(8 / 20, 9); expect(one.off).toBeCloseTo(2 / 80, 9); expect(one.lift).toBeCloseTo(4, 9);
	expect(Flow.after(0.01, [4, 5])).toBeCloseTo(20 / 119, 9); expect(Flow.chain([0.9, 0.5, 0.2])).toBeCloseTo(0.09, 9); const play = Flow.play({ shared: 0.25, each: 1, many: 50 }); expect(play.any).toBeCloseTo(0.25, 9); expect(play.wrong).toBeGreaterThan(0.99);
	expect(Flow.holds(450)).toBeGreaterThan(95); expect(Flow.holds(340)).toBeLessThan(8);  // Bingham: most of the copper drops between about 425 and 350 °C
	const { METALS, find } = Systems; expect(Flow.richer(find(METALS, 'copper').ore, find(METALS, 'copper').crust)).toBeCloseTo(179, 0); expect(Flow.richer(find(METALS, 'gold').ore, find(METALS, 'gold').crust)).toBeCloseTo(2000, 0);
});

test('the lists hold together', () => {
	const { SYSTEMS, METALS, SETTINGS, BELTS, PARTS, TERMS, find } = Systems, known = SETTINGS.map(([id]) => id), deposits = readFileSync('../docs/deposit/assets/js/deposits.js', 'utf8'); for (const all of [SYSTEMS, METALS, BELTS, TERMS]) expect(new Set(all.map(({ id }) => id)).size).toBe(all.length);
	for (const one of SYSTEMS) { for (const { id } of PARTS) expect(one[id], `${one.id} ${id}`).toBeTruthy(); expect(one.clues).toHaveLength(3); expect(one.tags.length).toBeGreaterThan(0); expect(one.tags.filter(tag => !known.includes(tag)), one.id).toEqual([]); for (const [a, b] of [...one.spans]) expect(a, one.id).toBeGreaterThan(b); for (const [a, b] of [one.deep, one.warm]) expect(b).toBeGreaterThan(a); if (one.deposit) expect(deposits, one.id).toContain(`'${one.deposit}'`); }
	expect(known.filter(id => !SYSTEMS.some(({ tags }) => tags.includes(id)))).toEqual([]); for (const { best } of BELTS) expect(find(SYSTEMS, best)).toBeTruthy(); expect(TERMS.length).toBeGreaterThan(50); for (const { name, means, note } of TERMS) { expect(means, name).not.toMatch(/\.$/); expect(note, name).toMatch(/[.?)”]$/); }
});

test('the tools answer', async ({ page }) => {
	const answer = page.locator('#tool-answer'), fill = () => page.getByRole('button', { name: 'Fill in an example' }).click(), says = words => expect(answer).toContainText(words); await page.goto('./');
	await tool(page, 'system'); await says('Seabee'); await page.selectOption('#box-system-what', 'helium'); await says('Swift Current'); await tool(page, 'compare'); await says('Open cracks'); await page.selectOption('#box-compare-two', 'orogenic'); await says('Pick two');
	await tool(page, 'setting'); await fill(); await says('The best fit'); await says('Orogenic gold'); await says('Likely worn off'); await type(page, { 'setting-age': '9,000' }); await says('older than the Earth'); await tool(page, 'table'); await says('0 of 6 seen'); await page.selectOption('#box-table-source', 'no'); await says('Trouble: source');
	await tool(page, 'chain'); await fill(); await says('12%'); await says('Look into the trap'); await type(page, { 'chain-trap': '140' }); await says('0 to 100'); await tool(page, 'play'); await fill(); await says('22%'); await tool(page, 'metal'); await fill(); await says('210 times'); await type(page, { 'metal-grade': '400' }); await says('over 100%');
	await tool(page, 'source'); await fill(); await says('5.6 km on each side'); await tool(page, 'water'); await fill(); await says('25 km³'); await page.getByRole('button', { name: 'Or a copper one' }).click(); await says('9,900 years'); await tool(page, 'fertile'); await fill(); await says('It looks fertile'); await type(page, { 'fertile-eu': '0.1' }); await says('Mixed');
	await tool(page, 'worn'); await fill(); await says('Some would be left'); await type(page, { 'worn-rate': '1' }); await says('worn off'); await page.selectOption('#box-worn-what', 'own'); await type(page, { 'worn-deep': '100', 'worn-rate': '0' }); await says('100 km down'); await tool(page, 'when'); await fill(); await says('Orosirian'); await says('Volcanic massive sulphide'); await type(page, { 'when-age': '3,500' }); await says('Not a busy time');
	await tool(page, 'weights'); await fill(); await says('Contrast 2.30'); await type(page, { 'weights-hit': '20' }); await says('All of them'); await type(page, { 'weights-hit': '30' }); await says('more deposits'); await tool(page, 'update'); await fill(); await says('11%'); await tool(page, 'test'); await fill(); await says('4.5 times'); await type(page, { 'test-hit': '2' }); await says('proves nothing');
	await tool(page, 'belts'); await page.selectOption('#box-belts-what', 'athabasca'); await says('Unconformity uranium'); await tool(page, 'terms'); await type(page, { 'terms-find': 'ligand' }); await says('chloride');
});
