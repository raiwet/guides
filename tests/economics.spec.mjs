// The Economics Guide's tests
import { test, expect } from './.site/tests/kit/common.mjs';
import { load, guideTests, tool, type, pick } from './.site/tests/kit/guide.mjs';

const DOCS = '../docs/economics';
const made = await load(['sums', 'facts', 'figures', 'practice', 'explorers', 'lessons'], 'Sums, Facts, Figures, Practice, Explorers, Lessons', DOCS), { Sums } = made;
const TOOLS = ['market', 'elastic', 'prices', 'trade', 'loan', 'share'];
guideTests({ name: 'Economics Guide', docs: DOCS, made, tools: TOOLS, examples: TOOLS });

test('markets: where they meet, taxes and limits', () => {
	const set = { top: 20, fall: 1, low: 2, rise: 0.5 }, free = Sums.market(set), taxed = Sums.market({ ...set, tax: 3 });
	expect([free.amount, free.pay]).toEqual([12, 8]); expect([taxed.amount, taxed.pay, taxed.get]).toEqual([10, 10, 7]); expect(taxed.taken).toBe(30); expect(taxed.lost).toBe(3);
	// Everything lost to buyers and sellers is either taken in tax or gone
	expect(free.buyers + free.sellers - taxed.buyers - taxed.sellers).toBeCloseTo(taxed.taken + taxed.lost, 9);
	expect(Sums.held(set, 5)).toEqual({ wanted: 15, offered: 6, sold: 6, short: 9 });
});

test('elasticity, growth, loans and trade', () => {
	expect(Sums.elastic(4, 6, 120, 80)).toBeCloseTo(-1, 9); expect(Sums.elastic(6, 4, 80, 120)).toBeCloseTo(-1, 9);
	expect(Sums.grow(100, 10, 2)).toBeCloseTo(121, 9); expect(Sums.rateFor(100, 121, 2)).toBeCloseTo(10, 9); expect(Sums.doubling(7)).toBeCloseTo(10.24, 2); expect(Sums.real(5, 7)).toBeCloseTo(-1.869, 3);
	expect(Sums.payment(200000, 6, 30)).toBeCloseTo(1199.10, 2); expect(Sums.payment(1200, 0, 1)).toBe(100);
	let owed = 20000; const each = Sums.payment(20000, 6, 5); for (let i = 0; i < 60; i++) owed = owed * 1.005 - each; expect(owed).toBeCloseTo(0, 6);
	// Ricardo's own example: England and Portugal, cloth and wine, in hours
	expect(Sums.trade([1 / 100, 1 / 120], [1 / 90, 1 / 80]).first).toBe(0);
	expect(Sums.bands(51000, [[0, 20], [50000, 30]])).toBeCloseTo(10300, 6); expect(Sums.basket([[2, 3, 10], [5, 5, 4]])).toBeCloseTo(125, 9);
});

test('how evenly things are shared', () => {
	expect(Sums.shared([5, 5, 5, 5]).gini).toBeCloseTo(0, 9); expect(Sums.shared([0, 0, 0, 100]).gini).toBeCloseTo(0.75, 9);
	const { gini, curve } = Sums.shared([1, 2, 3, 4]); let area = 0; for (let i = 1; i < curve.length; i++) area += (curve[i][0] - curve[i - 1][0]) * (curve[i][1] + curve[i - 1][1]) / 2;
	expect(gini).toBeCloseTo(1 - 2 * area, 9);
});

test('the tools say what’s wrong, and get it right', async ({ page }) => {
	await page.goto('./');
	await tool(page, 'market'); await type(page, { 'market-want1': 40, 'market-want2': 80, 'market-offer1': 30, 'market-offer2': 90, 'market-low': 5, 'market-high': 10 }); await expect(page.locator('#tool-answer')).toContainText('Buyers should take more');
	await type(page, { 'market-want1': 80, 'market-want2': 40, 'market-tax': 0 }); await expect(page.locator('#tool-answer .result')).toHaveText('$7.50, with 60 sold');
	await tool(page, 'loan'); await type(page, { 'loan-sum': 200000, 'loan-rate': 6, 'loan-years': 30 }); await expect(page.locator('#tool-answer .result')).toHaveText('$1,199 a month');
	await pick(page, 'loan-what', 'save'); await type(page, { 'loan-sum': 100, 'loan-rate': 10, 'loan-years': 2 }); await expect(page.locator('#tool-answer .result')).toHaveText('$121.00');
	await tool(page, 'share'); await type(page, { 'share-list': '$1,000 2,000\n3000 cat' }); await expect(page.locator('#tool-answer')).toContainText('“cat”'); await type(page, { 'share-list': '$1,000 2,000\n3000' }); await expect(page.locator('#tool-answer')).toContainText('2,000');
});
