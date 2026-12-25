// The Stocks, Trading and Markets Guide's tests. The numbers to match are from the sources in about/markets.md
import { test, expect } from './.site/tests/kit/common.mjs';
import { load, guideTests, tool, type, pick } from './.site/tests/kit/guide.mjs';

const DOCS = '../docs/markets';
const made = await load(['../../../assets/js/dollars', 'exchange', 'floor', 'figures', 'practice', 'explorers', 'lessons'], 'Dollars, Exchange, Floor, Figures, Practice, Explorers, Lessons', DOCS), { Exchange, Floor } = made;
const TOOLS = ['order', 'trade', 'returns', 'base', 'ratios', 'worth', 'bond', 'margin', 'short', 'option', 'size', 'edge', 'prices', 'terms'];
guideTests({ name: 'Stocks, Trading and Markets Guide', docs: DOCS, made, tools: TOOLS, examples: TOOLS.filter(name => name !== 'terms') });

test('an order fills from the best price, and stops at its limit', () => {
	const levels = [{ price: 0.2, size: 5000 }, { price: 0.21, size: 3000 }, { price: 0.24, size: 10000 }], all = Exchange.fill({ levels, size: 12000 }); expect(all.paid).toBeCloseTo(1000 + 630 + 960, 9); expect(all).toMatchObject({ got: 12000, left: 0, worst: 0.24 });
	expect(Exchange.fill({ levels, size: 12000, limit: 0.21 })).toMatchObject({ got: 8000, left: 4000 }); expect(Exchange.fill({ levels, size: 50000 })).toMatchObject({ got: 18000, left: 32000 }); expect(Exchange.fill({ levels, size: 10, limit: 0.1 }).average).toBeNull();
	expect(Exchange.fill({ levels: [{ price: 5, size: 100 }, { price: 4, size: 100 }], size: 200, limit: 4.5, side: 'sell' })).toMatchObject({ got: 100, average: 5 });
	expect([0.05, 0.1, 0.99, 1, 50].map(Exchange.lot)).toEqual([1000, 500, 500, 100, 100]); expect([0.05, 0.495, 0.5].map(Exchange.step)).toEqual([0.005, 0.005, 0.01]);
});

test('returns, swings and falls', () => {
	expect(Exchange.regain(50)).toBeCloseTo(100, 9); expect(Exchange.yearly({ start: 1000, end: 2000, years: 10 })).toBeCloseTo(7.177, 3); expect(Exchange.earned([{ at: 0, value: -1000 }, { at: 2, value: 1210 }])).toBeCloseTo(10, 6);
	expect(Exchange.earned([{ at: 0, value: -1000 }, { at: 1, value: -1000 }, { at: 2, value: 2310 }])).toBeCloseTo(10, 6); expect(Exchange.earned([{ at: 0, value: 5 }, { at: 1, value: 5 }])).toBeNull();
	const one = Exchange.history([100, 120, 90, 60, 100, 121], 1); expect(one.worst).toMatchObject({ drop: 50, from: 1, to: 3, back: 5 }); expect(one.change).toBeCloseTo(21, 9); expect(Exchange.history([100, 110, 121], 1).swing).toBeCloseTo(0, 9);
	expect(Exchange.daily([-10, 100 / 9], 3).at(-1)).toBeCloseTo(93.33, 2); expect(Exchange.mixed({ many: 1, each: 40, together: 0.3 })).toBeCloseTo(40, 9); expect(Exchange.mixed({ many: 1e6, each: 40, together: 0.25 })).toBeCloseTo(20, 2);
});

test('the average cost, and losses that don’t count yet', () => {
	const buy = (day, shares, price, fee = 0) => ({ day, what: 'buy', shares, price, fee }), sell = (day, shares, price, fee = 0) => ({ day, what: 'sell', shares, price, fee });
	// The CRA's own example of average cost: 100 at $15, 150 at $20 and so on works the same way
	const plain = Exchange.base([buy(0, 100, 15), buy(50, 150, 20), sell(100, 200, 30)]); expect(plain.gain).toBeCloseTo(200 * (30 - 18), 9); expect(plain).toMatchObject({ shares: 50, refused: 0 }); expect(plain.cost).toBeCloseTo(900, 9);
	const all = Exchange.base([buy(0, 100, 50), sell(100, 100, 30), buy(110, 100, 32)]); expect(all.gain).toBeCloseTo(0, 9); expect(all.refused).toBeCloseTo(2000, 9); expect(all.cost).toBeCloseTo(5200, 9);
	const some = Exchange.base([buy(0, 100, 50), sell(100, 100, 30), buy(110, 25, 32)]); expect(some.refused).toBeCloseTo(500, 9); expect(some.gain).toBeCloseTo(-1500, 9);  // only as much as was bought back
	expect(Exchange.base([buy(0, 100, 50), sell(100, 100, 30), buy(131, 100, 32)]).refused).toBe(0); expect(Exchange.base([buy(0, 100, 50), sell(100, 100, 30), buy(130, 100, 32)]).refused).toBeCloseTo(2000, 9);  // 30 days counts, and 31 doesn't
	expect(Exchange.base([buy(0, 100, 50), sell(100, 100, 30), buy(110, 100, 32), sell(120, 100, 33)]).refused).toBe(0);  // none held at the end of the 30 days
	expect(Exchange.base([buy(0, 10, 5), sell(1, 11, 5)])).toMatchObject({ had: 10 }); expect(Exchange.base([buy(0, 10, 5), { day: 3, what: 'back', shares: 0, price: 20 }]).cost).toBe(30); expect(Exchange.base([buy(0, 10, 5), { day: 3, what: 'back', shares: 0, price: 70 }])).toMatchObject({ cost: 0, gain: 20 });
});

test('bonds, and what a price assumes', () => {
	expect(Exchange.bond({ coupon: 5, years: 10, want: 5 }).worth).toBeCloseTo(100, 9); expect(Exchange.bond({ coupon: 6, years: 2, want: 6.8 }).worth).toBeCloseTo(98.53, 1); expect(Exchange.bond({ coupon: 0, years: 10, want: 4 }).worth).toBeCloseTo(100 / 1.02 ** 20, 9); expect(Exchange.yieldOf({ coupon: 3, years: 10, at: Exchange.bond({ coupon: 3, years: 10, want: 4.2 }).worth })).toBeCloseTo(4.2, 6);
	expect(Exchange.worth({ cash: 5, grows: 3, years: 10, later: 3, want: 8 }).worth).toBeCloseTo(5 * 1.03 / 0.05, 6);  // the same growth all along is the Gordon sum
	expect(Exchange.hoped({ cash: 2, at: Exchange.worth({ cash: 2, grows: 12, years: 10, later: 2, want: 9 }).worth, years: 10, later: 2, want: 9 })).toBeCloseTo(12, 5);
});

test('margin and shorting', () => {
	expect([1.49, 1.5, 1.75, 2].map(at => Exchange.least(at))).toEqual([100, 80, 60, 50]); expect(Exchange.least(30, true)).toBe(30); const one = Exchange.margin({ shares: 500, at: 40, mine: 10000, need: 30, now: 30 }); expect(one).toMatchObject({ loan: 10000, left: 5000, made: -50 }); expect(one.call).toBeCloseTo(28.57, 2); expect(Exchange.margin({ shares: 500, at: 40, mine: 10000, need: 30, now: one.call }).share).toBeCloseTo(30, 9);
	const short = Exchange.short({ shares: 100, at: 50, now: 60, put: 2500, need: 130 }); expect(short.made).toBe(-1000); expect(short.call).toBeCloseTo(57.69, 2); expect(short.room).toBeCloseTo(-300, 9);
});

test('options match Hull’s textbook, and calls and puts agree', () => {
	const hull = { at: 42, strike: 40, years: 0.5, swing: 20, rate: 10 }, call = Exchange.option({ kind: 'call', ...hull }), put = Exchange.option({ kind: 'put', ...hull }); expect(call.worth).toBeCloseTo(4.76, 2); expect(put.worth).toBeCloseTo(0.81, 2); expect(call.worth - put.worth).toBeCloseTo(42 - 40 * Math.exp(-0.05), 6); expect(call.moves).toBeCloseTo(0.7791, 3);
	expect(Exchange.option({ kind: 'put', at: 30, strike: 40, years: 0, swing: 20, rate: 1 })).toMatchObject({ worth: 10, time: 0 });
	for (const [id, plan] of Object.entries(Exchange.PLANS)) { const one = { start: 50, strike: 52, paid: 2 }, all = Array.from({ length: 2001 }, (_, i) => plan.at({ ...one, end: i / 10 })); expect(plan.at({ ...one, end: plan.back(one) }), id).toBeCloseTo(0, 9); if (plan.most(one) !== null) expect(Math.max(...all), id).toBeCloseTo(plan.most(one), 9); if (plan.least(one) !== null) expect(Math.min(...all), id).toBeCloseTo(plan.least(one), 9); }
});

test('how much to risk, and losing streaks', () => {
	expect(Exchange.size({ account: 25000, risk: 1, buy: 20, stop: 18 })).toMatchObject({ lose: 250, shares: 125, cost: 2500 }); expect(Exchange.edge({ wins: 40, win: 300, lose: 100 }).each).toBeCloseTo(60, 9); expect(Exchange.edge({ wins: 40, win: 300, lose: 100 }).need).toBeCloseTo(25, 9);
	expect(Exchange.streak({ wins: 50, trades: 3, row: 3 })).toBeCloseTo(12.5, 9); expect(Exchange.streak({ wins: 50, trades: 4, row: 3 })).toBeCloseTo(18.75, 9); expect(Exchange.streak({ wins: 0, trades: 5, row: 5 })).toBeCloseTo(100, 9);
});

test('every word has a meaning and a note, once, and the shares of the market add up', () => {
	const { TERMS, SECTORS } = Floor; expect(SECTORS.reduce((sum, { share }) => sum + share, 0)).toBe(100); expect(TERMS.length).toBeGreaterThan(50); expect(new Set(TERMS.map(({ id }) => id)).size).toBe(TERMS.length); for (const { name, means, note } of TERMS) { expect(means.endsWith('.'), name).toBe(false); expect(note, name).toMatch(/[.?)”]$/); }
});

test('the tools answer', async ({ page }) => {
	const answer = page.locator('#tool-answer'), fill = () => page.getByRole('button', { name: 'Fill in an example' }).click(), says = words => expect(answer).toContainText(words); await page.goto('./');
	await tool(page, 'order'); await fill(); await says('$0.2158 each, on average'); await type(page, { 'order-limit': '0.21' }); await says('4,000 don’t fill, because of your limit'); await pick(page, 'order-side', 'sell'); await type(page, { 'order-limit': '', 'order-size': '1,000' }); await says('$0.2700 each');
	await tool(page, 'trade'); await fill(); await says('You made $322.52'); await type(page, { 'trade-fee': '0', 'trade-swap': '0', 'trade-sell': '' }); await says('You break even at $50.00');
	await tool(page, 'returns'); await type(page, { 'returns-list': '2021-01-01 1000', 'returns-now': '1,210', 'returns-day': '2023-01-01' }); await says('10% a year'); await type(page, { 'returns-fund': '12' }); await says('behind the fund'); await type(page, { 'returns-list': '2020-13-01 1000' }); await says('can’t be read');
	await tool(page, 'base'); await fill(); await says('don’t count yet'); await type(page, { 'base-list': '2026-01-05 buy 100 $10.00\n2026-06-05 sell 100 $1,200.00 9.99' }); await says('2026: gain of $118,990'); await type(page, { 'base-list': '2026-01-05 sell 5 10' }); await says('only had 0');
	await tool(page, 'ratios'); await fill(); await says('Worth $2 billion'); await says('It pays out 50% of its profit'); await type(page, { 'ratios-profit': '-20' }); await says('It lost money'); await tool(page, 'worth'); await fill(); await says('The price needs'); await type(page, { 'worth-price': '' }); await says('About $4');
	await tool(page, 'bond'); await fill(); await says('$91.82 for each $100'); await pick(page, 'bond-want', 'yield'); await type(page, { 'bond-price': '100' }); await says('3% a year'); await tool(page, 'margin'); await fill(); await says('The call comes at $28.57'); await type(page, { 'margin-now': '15' }); await says('Margin call'); await says('you owe $2,500 more');
	await tool(page, 'short'); await fill(); await says('You’ve lost $2,066'); await says('no limit on what you can lose'); await tool(page, 'option'); await fill(); await says('$54.00 to break even'); await page.selectOption('#box-option-plan', 'naked'); await says('no limit'); await pick(page, 'option-want', 'worth'); await type(page, { 'option-start': '42', 'option-strike': '40', 'option-days': '182.5', 'option-swing': '20', 'option-rate': '10' }); await says('About $4.76 a share'); await pick(page, 'option-kind', 'put'); await says('About $0.81 a share');
	await tool(page, 'size'); await fill(); await says('125 shares'); await tool(page, 'edge'); await fill(); await says('Makes $16 a trade'); await tool(page, 'prices'); await fill(); await says('Its worst fall was 22.3%'); await type(page, { 'prices-list': '2026-01-05, 1,020.50\n2026-01-06, 1,010.00\n2026-01-07, 1,122.55' }); await says('Up 10% overall'); await tool(page, 'terms'); await type(page, { 'terms-find': 'spread' }); await says('Spread');
});
