// The Mining Finance Guide's tests
import { test, expect } from './.site/tests/kit/common.mjs';
import { load, guideTests, tool, type, pick } from './.site/tests/kit/guide.mjs';

const DOCS = '../docs/mining-finance';
const made = await load(['../../../assets/js/dollars', 'finance', 'deals', 'figures', 'practice', 'explorers', 'lessons'], 'Dollars, Finance, Deals, Figures, Practice, Explorers, Lessons', DOCS), { Finance, Deals, Lessons } = made;
const TOOLS = ['terms', 'ways', 'raise', 'rounds', 'unit', 'flow', 'runway', 'value', 'joint'];
guideTests({ name: 'Mining Finance Guide', docs: DOCS, made, tools: TOOLS, examples: TOOLS.slice(2) });

test('a financing, by hand', () => {
	// 40 million shares at 20 cents is $8 million. $3 million more makes 15 million shares, of 55 million
	const one = Deals.raise({ shares: 40e6, price: 0.2, amount: 3e6, warrant: 0.5, strike: 0.3, fee: 7, held: 1e6, others: 6e6 });
	expect(one.made).toBeCloseTo(15e6, 3); expect(one.pre).toBeCloseTo(8e6, 3); expect(one.post).toBeCloseTo(11e6, 3); expect(one.dilution).toBeCloseTo(3 / 11, 9); expect(one.now).toBeCloseTo(1 / 55, 9);
	expect(one.full).toBeCloseTo(68.5e6, 3); expect(one.later).toBeCloseTo(2.25e6, 3); expect(one.net).toBeCloseTo(2.79e6, 3); expect(one.keep).toBeCloseTo(75000, 6);
	const { steps } = Deals.rounds([{ name: 'a', price: 0.01, amount: 50000 }, { name: 'b', price: 0.05, amount: 250000 }]); expect(steps[1].all).toBeCloseTo(10e6, 3); expect(steps[1].slices[0].share).toBeCloseTo(0.5, 9); expect(steps[1].cap).toBeCloseTo(500000, 3);
	const unit = Deals.holder({ paid: 0.2, warrant: 0.5, strike: 0.3, later: 0.5 }); expect(unit.all).toBeCloseTo(0.4, 9); expect(Deals.holder({ paid: 0.2, warrant: 0.5, strike: 0.3, later: 0.25 }).spare).toBe(0);
	expect(Deals.joint({ share: 0.3, spent: 10, program: 5 })).toBeCloseTo(0.2, 9); expect(Deals.value({ shares: 80e6, price: 0.5, cash: 10e6, ounces: 1.5e6 }).each).toBeCloseTo(20, 9); expect(Deals.runway({ cash: 2.5e6, burn: 1e5, program: 1.5e6 }).months).toBeCloseTo(10, 9);
});

test('flow-through follows PDAC’s method', () => {
	// Ontario, 53.53%, a critical mineral. Deduction 535.30; provincial 50; federal 30% of 950 = 285; tax on 335 = 179.33
	const one = Deals.flow({ amount: 1000, top: 53.53, credit: 30, local: 5 }); expect(one.deducted).toBeCloseTo(535.3, 6); expect(one.federal).toBeCloseTo(285, 6); expect(one.back).toBeCloseTo(179.3255, 4); expect(one.cost).toBeCloseTo(309.0255, 4);
	// Selling for the break-even price, and paying tax on half of all of it, leaves just what it cost
	expect(one.even * 1000 * (1 - 0.5 * 0.5353)).toBeCloseTo(one.cost, 6); expect(Deals.flow({ amount: 1000, top: 47.5, credit: 0, local: 0 }).cost).toBeCloseTo(525, 9);
});

test('the exchange’s discounts and the LIFE limit', () => {
	for (const [at, low] of [[0.04, 0.04], [0.05, 0.05], [0.06, 0.05], [0.2, 0.15], [0.5, 0.375], [0.51, 0.408], [2, 1.6], [2.01, 1.7085], [4, 3.4]]) expect(Finance.lowest(at), String(at)).toBeCloseTo(low, 6);
	for (const [cap, limit] of [[10e6, 25e6], [125e6, 25e6], [200e6, 40e6], [900e6, 50e6]]) expect(Finance.lifeLimit(cap)).toBe(limit);
	expect([Deals.cash(2.5e6), Deals.cash(999900), Deals.cash(-3000), Deals.cash(1.25e9), Deals.price(0.375), Deals.price(0.05), Deals.price(0.075)]).toEqual(['$2.5 million', '$1 million', '−$3,000', '$1.25 billion', '$0.38', '$0.05', '$0.075']);
});

test('every word has a meaning and a note, once', () => {
	const { TERMS } = Finance; expect(TERMS.length).toBeGreaterThan(80); expect(new Set(TERMS.map(({ id }) => id)).size).toBe(TERMS.length);
	for (const { name, means, note } of TERMS) { expect(means.length, name).toBeGreaterThan(12); expect(means.endsWith('.'), name).toBe(false); expect(note, name).toMatch(/[.?)”]$/); }
	expect(Lessons.LIST.length).toBeGreaterThan(20);
});

test('the tools answer', async ({ page }) => {
	const answer = page.locator('#tool-answer'); await page.goto('./');
	await tool(page, 'terms'); await type(page, { 'terms-find': 'greenshoe' }); await expect(answer).toContainText('Over-allotment'); await type(page, { 'terms-find': 'zzz' }); await expect(answer).toContainText('isn’t here');
	await tool(page, 'raise'); await page.getByRole('button', { name: 'Fill in an example' }).click(); await expect(answer).toContainText('27.3% goes to the new buyers'); await type(page, { 'raise-held': '90' }); await expect(answer).toContainText('more shares than there are');
	await tool(page, 'rounds'); await type(page, { 'rounds-list': 'Us, 0.01, $50,000\nSeed, 0.05, 250k\nBig, 0.50, 2.5m' }); await expect(answer).toContainText('$7.5 million after Big'); await type(page, { 'rounds-list': 'Us 50000' }); await expect(answer).toContainText('can’t be read');
	await tool(page, 'flow'); await type(page, { 'flow-amount': '1000' }); await expect(answer).toContainText('$312'); await page.locator('#box-flow-province').selectOption('ab'); await expect(answer).toContainText('48% tax rate');
	await tool(page, 'runway'); await page.getByRole('button', { name: 'Fill in an example' }).click(); await expect(answer).toContainText('About 11 months'); await type(page, { 'runway-owed': '3' }); await expect(answer).toContainText('out of hard dollars');
	await tool(page, 'joint'); await page.getByRole('button', { name: 'Fill in an example' }).click(); await expect(answer).toContainText('30% becomes 21.4%');
});
