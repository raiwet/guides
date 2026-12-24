// The Commodity Guide's tests
import { test, expect } from './.site/tests/kit/common.mjs';
import { load, guideTests, tool, type } from './.site/tests/kit/guide.mjs';

const DOCS = '../docs/commodity';
const made = await load(['commodities', 'money', 'figures', 'practice', 'explorers', 'lessons'], 'Commodities, Money, Figures, Practice, Explorers, Lessons', DOCS), { Commodities, Money } = made;
const TOOLS = ['find', 'compare', 'convert', 'oxide', 'concentrate', 'paid', 'equal', 'later'];
guideTests({ name: 'Commodity Guide', docs: DOCS, made, tools: TOOLS, examples: TOOLS.filter(name => !['find', 'compare'].includes(name)) });

test('every commodity is complete, and its shares add up to 100 at most', () => {
	const { LIST, GROUPS, SCRAP } = Commodities;
	expect(new Set(LIST.map(({ id }) => id)).size).toBe(LIST.length);
	for (const one of LIST) {
		for (const part of ['name', 'uses', 'ships', 'sold', 'made', 'swap', 'moves', 'canada']) expect(one[part]?.length, `${one.id}: ${part}`).toBeGreaterThan(3 - (part === 'name' ? 1 : 0));
		expect(GROUPS[one.group], one.id).toBeTruthy(); expect(SCRAP[one.scrap], one.id).toBeTruthy(); expect(one.critical.length, one.id).toBe(2);
		expect(one.top.reduce((sum, [, share]) => sum + share, 0), one.id).toBeLessThanOrEqual(104);  // rounding
		expect(one.top.map(([, share]) => share), one.id).toEqual([...one.top.map(([, share]) => share)].sort((a, b) => b - a));
	}
});

// The usual published factors
test('oxides agree with the published factors', () => {
	for (const [name, factor] of [['Li₂O', 2.153], ['Li₂CO₃', 5.323], ['LiOH·H₂O', 6.045], ['U₃O₈', 1.179], ['K₂O', 1.205], ['KCl', 1.907], ['WO₃', 1.261], ['Nb₂O₅', 1.431], ['Ta₂O₅', 1.221], ['V₂O₅', 1.785], ['TiO₂', 1.668], ['P₂O₅', 2.291], ['Fe₂O₃', 1.430], ['Al₂O₃', 1.889]]) expect(1 / Money.compound(name).share, name).toBeCloseTo(factor, 2);
	expect(Money.compound('CuFeS₂').share).toBeCloseTo(0.346, 3); expect(Money.compound('ZnS').share).toBeCloseTo(0.671, 3); expect(Money.compound('PbS').share).toBeCloseTo(0.866, 3);
});

test('by hand: prices, mills and smelters', () => {
	expect(Money.priceIn(1, 'lb', 't')).toBeCloseTo(2204.62, 2); expect(Money.priceIn(31.1034768, 'oz', 'g')).toBeCloseTo(1, 9); expect(Money.priceIn(1, 'carat', 'g')).toBeCloseTo(5, 9);
	const mill = Money.mill({ grade: 1, recovery: 90, target: 30 }); expect(mill.ratio).toBeCloseTo(33.333, 3); expect(mill.made * 30 + (1 - mill.made) * mill.left).toBeCloseTo(1, 9);  // all of the metal is somewhere
	const pay = Money.smelter({ grade: 30, price: 4, keep: 96.5, lose: 1, treatment: 80, refining: 0.08, freight: 100 });
	expect(pay.paid).toBeCloseTo(28.95, 9); expect(pay.net).toBeCloseTo(28.95 * 22.0462262 * 3.92 - 180, 6); expect(pay.net + pay.unpaid + pay.charge + pay.treatment + pay.freight).toBeCloseTo(pay.all, 6);
	expect(Money.smelter({ grade: 20, price: 4, keep: 96.5, lose: 1, treatment: 0, refining: 0, freight: 0 }).paid).toBe(19);
});

test('by hand: equal grades, cutoffs and money later', () => {
	expect(Money.equal([{ worth: 100, grade: 0.5, recovery: 80 }, { worth: 50, grade: 1, recovery: 80 }])).toBeCloseTo(1, 9); expect(Money.equal([{ worth: 100, grade: 0.5, recovery: 80 }, { worth: 50, grade: 1, recovery: 40 }])).toBeCloseTo(0.75, 9);
	expect(Money.cutoff({ cost: 45, worth: 100, recovery: 90 })).toBeCloseTo(0.5, 9); expect(Money.now(110, 10, 1)).toBeCloseTo(100, 9);
	expect(Money.project({ first: 100, yearly: 110, years: 1, rate: 10 }).worth).toBeCloseTo(0, 9); expect(Money.returns({ first: 100, yearly: 110, years: 1 })).toBeCloseTo(10, 6); expect(Money.returns({ first: 100, yearly: 10, years: 5 })).toBe(null);
	expect(Money.project({ first: 1000, yearly: 200, years: 10, rate: 8 }).worth).toBeCloseTo(342.02, 2);  // 200 × 6.7101 − 1000
});

test('a link opens a commodity', async ({ page }) => {
	await page.goto('./?commodity=potash'); await expect(page.locator('#tool-answer .result').first()).toHaveText('Potash (K)'); expect(page.url()).not.toContain('?');
	await page.goto('./?commodity=nonsense'); await expect(page.locator('.lesson-row').first()).toBeVisible();
});

test('the tools give the right answers, and say what’s wrong', async ({ page }) => {
	await page.goto('./');
	const result = page.locator('#tool-answer .result').first(), answer = page.locator('#tool-answer');
	await tool(page, 'find');
	await expect(result).toHaveText('Copper (Cu)'); await page.selectOption('#box-find-one', 'uranium'); await expect(answer).toContainText('Kazakhstan'); await expect(answer.locator('a')).toHaveAttribute('href', '/guides/deposit/?commodity=uranium');
	await tool(page, 'compare');
	await expect(answer).toContainText('DR Congo 74%'); await page.selectOption('#box-compare-two', 'lithium'); await expect(answer).toContainText('Pick two different ones');
	await tool(page, 'convert');
	await type(page, { 'convert-price': 1 }); await expect(result).toHaveText('$2,200 a tonne'); await type(page, { 'convert-grade': 1 }); await expect(result).toHaveText('$22.05 in each tonne of rock');
	await tool(page, 'oxide');
	await type(page, { 'oxide-metal': 1 }); await expect(result).toHaveText('2.15 Li₂O'); await expect(answer).toContainText('5.32');
	await tool(page, 'concentrate');
	await type(page, { 'concentrate-grade': 1, 'concentrate-recovery': 90, 'concentrate-target': 30 }); await expect(result).toHaveText('33.3 t of ore for each tonne'); await type(page, { 'concentrate-target': 0.5 }); await expect(answer).toContainText('richer than the ore');
	await tool(page, 'paid');
	await type(page, { 'paid-grade': 30, 'paid-price': 4, 'paid-treatment': 80, 'paid-refining': 8, 'paid-freight': 100 }); await expect(result).toHaveText('$2,322 a tonne'); await type(page, { 'paid-treatment': -100 }); await expect(result).toHaveText('$2,502 a tonne');
	await tool(page, 'equal');
	await type(page, { 'equal-one-grade': 0.5, 'equal-one-price': 4 }); await expect(answer).toContainText('first two'); await type(page, { 'equal-two-grade': 1, 'equal-two-price': 2742.94 }); await expect(result).toHaveText('1.5% equivalent');
	await tool(page, 'later');
	await type(page, { 'later-first': 1000, 'later-yearly': 200, 'later-years': 10, 'later-rate': 8 }); await expect(result).toHaveText('$342 million today'); await expect(answer).toContainText('15.1% a year');
});
