// The Small Business Guide's tests
import { test, expect } from './.site/tests/kit/common.mjs';
import { load, guideTests, tool, type, pick } from './.site/tests/kit/guide.mjs';

const DOCS = '../docs/small-business';
const made = await load(['../../../assets/js/dollars', '../../../assets/js/taxes', 'rules', 'sums', 'figures', 'practice', 'explorers', 'lessons'], 'Dollars, Rules, Sums, Figures, Practice, Explorers, Lessons', DOCS), { Rules, Sums } = made;
const TOOLS = ['compare', 'real', 'rate', 'invoice', 'aside', 'quick', 'cash', 'even', 'share', 'dates', 'terms'];
guideTests({ name: 'Small Business Guide', docs: DOCS, made, tools: TOOLS, examples: TOOLS.filter(name => !['real', 'dates', 'terms'].includes(name)) });

// When the rates change each January, these change with them. From TaxTips.ca's table for Saskatchewan, 2027
test('2027 marginal rates match the published table', () => {
	const next = what => at => Sums.personal({ [what]: at + 1 }).tax - Sums.personal({ [what]: at }).tax;
	for (const [grossed, rate] of [[53000, 0.1489], [58000, 0.1719], [100000, 0.2467], [140000, 0.3099], [170000, 0.3329], [220000, 0.3707], [300000, 0.4134]]) expect(next('dividends')(grossed / 1.15), `dividends at ${grossed}`).toBeCloseTo(rate, 3);
	// Above the CPP ceiling, one more dollar of pay is taxed at the plain rate
	for (const [at, rate] of [[100000, 0.33], [140000, 0.385], [175000, 0.405], [230000, 0.4379], [300000, 0.475]]) expect(next('salary')(at), `salary at ${at}`).toBeCloseTo(rate, 3);
});

test('CPP reaches the published 2027 maximums', () => {
	const { base, extra } = Sums.pension(100000); expect(base + extra).toBeCloseTo(4209 + 428, 2); expect(Sums.personal({ self: 100000 }).cpp).toBeCloseTo(8418 + 856, 2); expect(Sums.pension(3500).base).toBe(0);
	expect(Sums.pension(50000).base + Sums.pension(50000).extra).toBeCloseTo(46500 * 0.0575, 6);
});

test('a sole proprietor’s tax, by hand', () => {
	// $50,000. CPP 46,500 × 11.5% = 5,347.50. Off income: the employer's half, 2,673.75, and the extra 1%, 465. Income 46,861.25
	// Federal 14% × (46,861.25 − 16,879 − 2,208.75) = 3,888.29. Saskatchewan 10.5% × (46,861.25 − 21,411 − 2,208.75) = 2,440.36
	const one = Sums.sole(50000); expect(one.income).toBeCloseTo(46861.25, 6); expect(one.federal).toBeCloseTo(3888.29, 2); expect(one.province).toBeCloseTo(2440.36, 2); expect(one.left).toBeCloseTo(50000 - 5347.5 - 6328.65, 1);
	expect(Sums.withJob(50000, 0).tax).toBeCloseTo(one.tax, 6); const side = Sums.withJob(20000, 100000); expect(side.cpp).toBe(0); expect(side.tax).toBeGreaterThan(20000 * 0.32); expect(side.tax).toBeLessThan(20000 * 0.34);
});

test('through a corporation, everything adds up', () => {
	expect(Sums.companyTax(100000)).toBeCloseTo(10000, 6); expect(Sums.companyTax(600000)).toBeCloseTo(66000, 6); expect(Sums.companyTax(700000)).toBeCloseTo(93000, 6);
	for (const profit of [30000, 80000, 150000, 300000]) { const { salary, dividends, some } = Sums.company({ profit, extra: 2500, need: 20000 }); expect(salary.pay + salary.company + 2500).toBeCloseTo(profit, 2); expect(dividends.pay + dividends.corporate + 2500).toBeCloseTo(profit, 6); expect(some.left).toBeCloseTo(20000, 2); expect(some.left + some.tax + some.corporate + some.kept + 2500).toBeCloseTo(profit, 2); expect(Sums.hired({ profit, extra: 2500 }).left).toBeLessThan(dividends.left); }
	expect(Sums.company({ profit: 40000, need: 60000 }).some).toBe(null);
});

test('GST, cash and breaking even, by hand', () => {
	const one = Sums.gst({ sales: 100000, bought: 1000 }); expect(one.usual).toBeCloseTo(4000, 9); expect(one.quick).toBeCloseTo(105000 * 0.036 - 300, 9); expect(Sums.gst({ sales: 390000 }).fits).toBe(false);
	expect(Sums.starts([12000, 12000, 12000])).toEqual({ at: 2, alone: false }); expect(Sums.starts([5000, 31000])).toEqual({ at: 1, alone: true }); expect(Sums.starts([7000, 7000, 7000, 7000, 7000])).toBe(null);
	const flow = Sums.cashflow(1000, [{ name: 'a', into: 0, out: 1500 }, { name: 'b', into: 2000, out: 0 }]); expect(flow.low.have).toBe(-500); expect(flow.broke.name).toBe('a'); expect(flow.end).toBe(1500);
	expect(Sums.breakEven({ fixed: 3000, price: 100, each: 60 })).toBe(75); expect(Sums.breakEven({ fixed: 1, price: 5, each: 5 })).toBe(null); expect(Sums.late({ amount: 3650, rate: 10, days: 30 })).toBeCloseTo(30, 9);
});

test('the dates are right', () => {
	const find = (options, words) => Sums.dates(options).filter(([, , what]) => what.includes(words)).map(([month, day]) => `${month}-${day}`);
	expect(find({ kind: 'sole' }, 'File your tax return')).toEqual(['6-15']); expect(find({ kind: 'sole', gst: 'quarter' }, 'quarter’s GST')).toEqual(['1-31', '4-30', '7-31', '10-31']);
	expect(find({ kind: 'company', yearEnd: 11 }, 'T2')).toEqual(['6-30']); expect(find({ kind: 'company', yearEnd: 7 }, 'T2')).toEqual(['2-28']); expect(find({ kind: 'company', yearEnd: 11 }, 'rest of the company')).toEqual(['3-31']); expect(find({ kind: 'company', born: 11 }, 'registry')).toEqual(['1-0']);
	expect(find({ kind: 'company', yearEnd: 11, gst: 'quarter' }, 'quarter’s GST')).toEqual(['1-31', '4-30', '7-31', '10-31']);
});

test('every word has a meaning and a note, once', () => {
	const { TERMS } = Rules; expect(TERMS.length).toBeGreaterThan(40); expect(new Set(TERMS.map(({ id }) => id)).size).toBe(TERMS.length);
	for (const { name, means, note } of TERMS) { expect(means.length, name).toBeGreaterThan(12); expect(means.endsWith('.'), name).toBe(false); expect(note, name).toMatch(/[.?)”]$/); }
});

test('the tools answer', async ({ page }) => {
	const answer = page.locator('#tool-answer'); await page.goto('./');
	await tool(page, 'compare'); await type(page, { 'compare-profit': '$150,000', 'compare-need': '60,000', 'compare-extra': '2500' }); await expect(answer).toContainText('A corporation could hold'); await type(page, { 'compare-profit': '60000', 'compare-need': '60000' }); await expect(answer).toContainText('isn’t enough');
	await tool(page, 'real'); await expect(answer).toContainText('Looks like a business'); await pick(page, 'real-clients', '-2'); await pick(page, 'real-control', '-2'); await pick(page, 'real-money', '-2'); await expect(answer).toContainText('job');
	await tool(page, 'rate'); await type(page, { 'rate-want': '100000', 'rate-costs': '20000', 'rate-days': '120', 'rate-extra': '0' }); await expect(answer).toContainText('$1,000 a day');
	await tool(page, 'invoice'); await type(page, { 'invoice-days': '6', 'invoice-price': '900' }); await expect(answer).toContainText('$5,670.00'); await pick(page, 'invoice-pst', 'yes'); await expect(answer).toContainText('$5,994.00');
	await tool(page, 'aside'); await type(page, { 'aside-profit': '50000' }); await expect(answer).toContainText('Put away 23%');
	await tool(page, 'cash'); await type(page, { 'cash-start': '1000', 'cash-list': 'Jan, 0, 1,500\nFeb $2,000 0' }); await expect(answer).toContainText('Out of money in Jan'); await type(page, { 'cash-list': 'Jan 5' }); await expect(answer).toContainText('can’t be read');
	await tool(page, 'even'); await page.getByRole('button', { name: 'Fill in an example' }).click(); await expect(answer).toContainText('Sell 75 a month');
	await tool(page, 'dates'); await pick(page, 'dates-kind', 'company'); await expect(page.locator('#box-dates-end')).toBeVisible(); await page.locator('#box-dates-end').selectOption('7'); await expect(answer).toContainText('Feb\u00a028');
});
