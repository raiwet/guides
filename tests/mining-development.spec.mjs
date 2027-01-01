// The Mining Development Guide's tests
import { test, expect } from './.site/tests/kit/common.mjs';
import { load, guideTests, tool, type } from './.site/tests/kit/guide.mjs';

const DOCS = '../docs/mining-development';
const made = await load(['../../../assets/js/cases', 'places', 'sums', 'facts', 'figures', 'practice', 'explorers', 'lessons'], 'Places, Project, Facts, Figures, Practice, Explorers, Lessons', DOCS), { Places, Project: P, Facts, Lessons, Practice } = made;
const TOOLS = ['stage', 'approvals', 'timeline', 'odds', 'estimate', 'value', 'access', 'rampup', 'tailings', 'cover', 'pitlake', 'care', 'cases', 'terms'];
guideTests({ name: 'Mining Development Guide', docs: DOCS, made, tools: TOOLS, examples: TOOLS.filter(id => !['stage', 'cases', 'terms'].includes(id)) });

// Answers here were worked out by hand, or with a spreadsheet's own NPV, IRR and PV
test('money: NPV, IRR, payback and care funds', () => {
	const flows = P.cash({ build: 300, years: 3, yearly: 110, life: 10 }); expect([...flows]).toEqual([-100, -100, -100, ...Array(10).fill(110), -0]);
	const by = 110 * (1 - 1.1 ** -10) / 0.1 / 1.1 ** 3 - 100 * (1 - 1.1 ** -3) / 0.1; expect(P.npv(0.1, flows)).toBeCloseTo(by, 9); expect(P.npv(P.irr(flows), flows)).toBeCloseTo(0, 6); expect(P.payback(flows)).toBeCloseTo(300 / 110, 9);
	expect(P.irr([-100, 110])).toBeCloseTo(0.1, 9); expect(P.irr([-100, 60, 60])).toBeCloseTo(0.1306623863, 9); expect(P.irr([-100, 50])).toBe(null); expect(P.payback([-100, 30, 30])).toBe(null);
	const late = P.cash({ build: 300, years: 3, yearly: 110, life: 10, over: 0.5, delay: 2, close: 20, sustain: 10 }); expect(late.length).toBe(16); expect(P.sum(late.slice(0, 5))).toBeCloseTo(-450, 9); expect(late[5]).toBe(100); expect(late.at(-1)).toBe(-20);
	expect(P.care(200000, 0.02)).toBeCloseTo(1e7, 4); expect(P.care(1, 0.03, 50)).toBeCloseTo(25.72976401, 7); expect(P.care(5, 0, 10)).toBe(50);
});
test('odds, time, ramps and waste', () => {
	expect(P.reach([0.5, 0.1]).at(-1)).toBeCloseTo(0.05, 12); expect(P.needed(0.5, 0.5)).toBe(1); expect(P.needed(0.5, 0.9)).toBe(4); expect(P.needed(0.01, 0.5)).toBe(69);
	expect(P.schedule(2000, [{ name: 'a', years: 4 }, { name: 'b', years: 5, overlap: 2 }, { name: 'c', years: 3 }]).map(({ from, to }) => [from, to]).join(' ')).toBe('2000,4 2002,2007 2007,2010'.replace('2000,4', '2000,2004'));
	expect(P.ramp(150, 0.15).length).toBeCloseTo(Math.hypot(150, 1000), 6); expect(P.ramp(150, 0.15).angle).toBeCloseTo(8.5308, 3);
	const pile = P.tailings({ tonnes: 20e6, recovered: 0.05, back: 0.5, density: 1.25, deep: 10 }); expect(pile.volume).toBeCloseTo(7.6e6, 3); expect(pile.hectares).toBeCloseTo(76, 9);
	expect(P.cover(10, [{ thick: 0.5, each: 10 }])[0]).toEqual({ volume: 50000, cost: 500000 }); const lake = P.lake({ volume: 50, hectares: 100, rain: 400, evaporation: 600, ground: 1.2 }); expect(lake.gain).toBeCloseTo(1, 9); expect(lake.years).toBeCloseTo(50, 6); expect(P.lake({ volume: 50, hectares: 100, rain: 400, evaporation: 600 }).years).toBe(null);
	const climb = P.startup(0.5, 1, 2); expect(climb[0]).toBeCloseTo(0.75, 9); expect(climb[1]).toBe(1);
});

test('the facts are whole, and used', () => {
	const shown = id => Lessons.LIST.some(({ parts }) => parts.some(({ explore }) => explore === id));
	for (const [id, { items }] of Object.entries(Facts.SETS)) for (const [name, words, steps] of items) { expect(words.length, name).toBeGreaterThan(5); expect(steps.length, `${id}: ${name}`).toBe(3); }
	for (const { items } of Object.values(Facts.TALES)) for (const [name, from, to] of items) if (to !== null) expect(to, name).toBeGreaterThan(from);
	for (const id of Object.keys(made.Explorers)) expect(shown(id), `${id} is in a lesson`).toBe(true);
	expect(new Set(Facts.TERMS.map(({ name }) => name)).size).toBe(Facts.TERMS.length); for (const { group, name } of Facts.TERMS) expect(Facts.GROUPS, name).toContain(group);
	for (const { name, region } of Places.all) expect(['Saskatchewan', 'Canada', 'World'], name).toContain(region);
	for (const { id, name } of Practice.KINDS) { expect(name.length, name).toBeLessThanOrEqual(25); expect(Practice.KINDS.filter(kind => kind.id === id).length, id).toBe(1); }
});

test('the tools answer', async ({ page }) => {
	const answer = page.locator('#tool-answer'), result = answer.locator('.result').first(), example = () => page.click('#tool-fields .example');
	await page.goto('./'); await tool(page, 'stage'); for (const id of await page.locator('#box-stage-has option').evaluateAll(all => all.map(({ value }) => value))) { await page.selectOption('#box-stage-has', id); await expect(result).toBeVisible(); expect(await answer.innerHTML(), id).not.toMatch(/NaN|undefined|null/); }
	await tool(page, 'approvals'); await example(); await expect(answer).toContainText('under the federal limit'); await type(page, { 'approvals-size': 5000 }); await expect(answer).toContainText('federal impact assessment is likely'); await page.selectOption('#box-approvals-kind', 'uranium'); await expect(answer).toContainText('another to operate'); await page.selectOption('#box-approvals-what', 'drill'); await expect(answer).toContainText('Exploration permits');
	await tool(page, 'timeline'); await example(); await expect(result).toContainText('2038'); await type(page, { 'timeline-lap': 9 }); await expect(answer).toContainText('can’t be longer');
	await tool(page, 'odds'); await example(); await expect(result).toContainText('1 in 444');
	await tool(page, 'estimate'); await example(); await expect(result).toContainText('$584 million to $746 million'); await type(page, { 'estimate-has': 0 }); await expect(answer).toContainText('any surprise is an overrun');
	await tool(page, 'value'); await example(); await expect(result).toContainText('$306 million'); await expect(answer).toContainText('Over and late'); await type(page, { 'value-over': 0, 'value-delay': 0 }); await expect(answer).not.toContainText('Over and late'); await type(page, { 'value-yearly': 20 }); await expect(answer).toContainText('Never');
	await tool(page, 'access'); await example(); await expect(answer).toContainText('3,034 m'); await expect(answer).toContainText('About the same time'); await type(page, { 'access-deep': 200 }); await expect(result).toContainText('The ramp gets there first');
	await tool(page, 'rampup'); await example(); await expect(result).toContainText('0.7 years');
	await tool(page, 'tailings'); await example(); await expect(result).toContainText('8.31 million m³'); await expect(answer).toContainText('41.6 hectares');
	await tool(page, 'cover'); await example(); await expect(result).toContainText('$8.82 million');
	await tool(page, 'pitlake'); await example(); await expect(result).toContainText('About 43 years'); await type(page, { 'pitlake-ground': 0, 'pitlake-run': 0 }); await expect(result).toContainText('never fill');
	await tool(page, 'care'); await example(); await expect(answer).toContainText('$10 million'); await type(page, { 'care-rate': 0 }); await expect(answer).toContainText('no fund lasts forever'); await type(page, { 'care-years': 10, 'care-big': '' }); await expect(result).toContainText('$2 million');
});
