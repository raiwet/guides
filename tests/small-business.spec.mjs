// The Small Business Guide's tests
import { test, expect } from './.site/tests/kit/common.mjs';
import { load, guideTests, tool, type, pick } from './.site/tests/kit/guide.mjs';

const DOCS = '../docs/small-business';
const made = await load(['../../../assets/js/dollars', '../../../assets/js/taxes', 'rules', 'sums', 'facts', 'figures', 'questions', 'practice', 'explorers', 'lessons'], 'Dollars, Rules, Sums, Facts, Figures, Practice, Explorers, Lessons', DOCS), { Rules, Sums, Facts, Lessons, Practice } = made;
const TOOLS = ['runway', 'compare', 'real', 'rate', 'even', 'discount', 'invoice', 'cash', 'quick', 'aside', 'late', 'share', 'cca', 'mix', 'payroll', 'loan', 'worth', 'dates', 'cases', 'terms'];
guideTests({ name: 'Small Business Guide', docs: DOCS, made, tools: TOOLS, examples: TOOLS.filter(name => !['real', 'dates', 'cases', 'terms'].includes(name)) });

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
	const { TERMS } = Rules; expect(TERMS.length).toBeGreaterThan(75); expect(new Set(TERMS.map(({ id }) => id)).size).toBe(TERMS.length);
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

test('writing things off, late penalties and loans, by hand', () => {
	// $30,000 at 30%: 45% in the first year, then 30% of what's left
	const list = Sums.cca({ cost: 30000, rate: 0.3 }); expect(list[0].claim).toBeCloseTo(13500, 6); expect(list[1].claim).toBeCloseTo(4950, 6); expect(list[1].left).toBeCloseTo(11550, 6); expect(Sums.cca({ cost: 1000, rate: 1 })[0].claim).toBe(1000); expect(Sums.cca({ cost: 2000, rate: 0.2, first: 'half' })[0].claim).toBeCloseTo(200, 9); expect(Sums.cca({ cost: 2000, rate: 0.2, first: 'all' })[1].claim).toBe(0);
	const one = Sums.overdue({ owed: 10000, months: 5 }); expect(one.penalty).toBeCloseTo(1000, 9); expect(Sums.overdue({ owed: 10000, months: 40 }).penalty).toBeCloseTo(1700, 9); expect(Sums.interest(10000, 12)).toBeCloseTo(725.01, 1); expect(Sums.overdue({ owed: 100, months: 0 }).total).toBe(100);
	// The usual table: $10,000 at 6% over 5 years is $193.33 a month
	const loan = Sums.loan({ amount: 10000, rate: 6, years: 5 }); expect(loan.payment).toBeCloseTo(193.33, 2); expect(loan.list.at(-1).left).toBeCloseTo(0, 6); expect(Sums.loan({ amount: 1200, rate: 0, years: 1 }).payment).toBe(100); expect(Sums.loan({ amount: 10000, rate: 6, years: 5, last: 4000 }).list.at(-1).left).toBeCloseTo(4000, 6);
});

test('salary and dividends together match each one alone', () => {
	const both = Sums.company({ profit: 140000, extra: 2500 }), none = Sums.mix({ profit: 140000, extra: 2500, salary: 0 }), all = Sums.mix({ profit: 140000, extra: 2500, salary: 1e6 }), some = Sums.mix({ profit: 140000, extra: 2500, salary: 60000 });
	expect(none.left).toBeCloseTo(both.dividends.left, 2); expect(all.left).toBeCloseTo(both.salary.left, 2); for (const one of [none, all, some]) expect(one.left + one.tax + one.cpp + 2500).toBeCloseTo(140000, 2); expect(some.room).toBeCloseTo(10800, 6);
});

test('staff, notice, prices, runway and the rest, by hand', () => {
	const one = Sums.staff({ pay: 52000, holiday: false }); expect(one.cpp).toBeCloseTo(48500 * 0.0575, 6); expect(one.ei).toBeCloseTo(52000 * 0.0164 * 1.4, 6); expect(one.wcb).toBeCloseTo(634.4, 6); expect(Sums.staff({ pay: 52000 }).off).toBeCloseTo(3000, 6);
	expect([0.1, 0.5, 1, 2, 3, 4, 5, 9, 10, 11].map(Sums.notice)).toEqual([0, 1, 1, 2, 2, 4, 4, 6, 6, 8]);
	expect(Sums.early({ discount: 2, within: 10, due: 30 })).toBeCloseTo(37.24, 2); expect(Sums.sellMore(0.3, -0.1)).toBeCloseTo(0.5, 9); expect(Sums.sellMore(0.4, 0.1)).toBeCloseTo(-0.2, 9); expect(Sums.sellMore(0.1, -0.1)).toBe(null);
	expect(Sums.runway({ saved: 24000, spend: 4000 })).toBe(6); expect(Sums.runway({ saved: 1, spend: 5, other: 5 })).toBe(null); expect(Sums.passive(50000)).toBe(500000); expect(Sums.passive(80000)).toBe(350000); expect(Sums.passive(150000)).toBe(0);
	expect(Sums.payback({ cost: 1000, saves: 500, years: 3, rate: 10 }).now).toBeCloseTo(243.43, 2); expect(Sums.ratios({ cash: 10000, owed: 20000, soon: 20000, sales: 73000, profit: 7300 })).toEqual({ current: 1.5, days: 100, margin: 0.1 });
	const year = Sums.seasons({ days: 120, rate: 1000, costs: 0, wait: 0 }); expect(year.end).toBeCloseTo(120000, 6); expect(year.list[3].into).toBeLessThan(year.list[0].into / 3);
	expect(Sums.worth({ profit: 180000, wage: 110000, low: 2, high: 3, things: 0 })).toEqual({ real: 70000, low: 140000, high: 210000 });
});

test('every lesson has practice, and every set and case is used', () => {
	const used = JSON.stringify(Lessons.LIST.map(({ parts }) => parts.map(({ explore }) => explore))); expect(Lessons.LIST.length).toBe(78);
	for (const { id, practice } of Lessons.LIST) if (id !== 'borrow') expect(practice.length, id).toBeGreaterThan(0);
	for (const id of Object.keys(Facts.SETS)) expect(used, id).toContain(`"set_${id}"`); for (const { items } of Object.values(Facts.SETS)) for (const [name, words, steps] of items) expect([name, words, steps.length].every(Boolean) && steps.length === 3, name).toBe(true);
	for (const { name } of Practice.KINDS) expect(name.length, name).toBeLessThanOrEqual(25); expect(new Set(Practice.KINDS.map(({ name }) => name)).size).toBe(Practice.KINDS.length);
});

test('the newer tools answer', async ({ page }) => {
	const answer = page.locator('#tool-answer'); await page.goto('./');
	await tool(page, 'runway'); await type(page, { 'runway-saved': '27,000', 'runway-spend': '4000', 'runway-start': '3000', 'runway-wait': '3' }); await expect(answer).toContainText('6 months'); await type(page, { 'runway-other': '5000' }); await expect(answer).toContainText('doesn’t run out');
	await tool(page, 'discount'); await type(page, { 'discount-price': '100', 'discount-each': '70', 'discount-new': '90', 'discount-many': '10' }); await expect(answer).toContainText('Sell 50% more'); await type(page, { 'discount-new': '60' }); await expect(answer).toContainText('can’t be made up');
	await tool(page, 'cca'); await type(page, { 'cca-cost': '30000' }); await expect(answer).toContainText('$13,500 in the first year'); await page.locator('#box-cca-kind').selectOption('101'); await type(page, { 'cca-cost': '60000' }); await expect(answer).toContainText('Only $40,000'); await pick(page, 'cca-first', 'all'); await expect(answer).toContainText('Bill C-43');
	await tool(page, 'late'); await type(page, { 'late-owed': '10000', 'late-months': '5' }); await expect(answer).toContainText('$1,000'); await pick(page, 'late-filed', 'yes'); await expect(answer).toContainText('Filing on time saved');
	await tool(page, 'mix'); await type(page, { 'mix-profit': '140000', 'mix-extra': '2500', 'mix-salary': '999999' }); await expect(answer).toContainText('most salary');
	await tool(page, 'payroll'); await type(page, { 'payroll-hour': '15', 'payroll-hours': '40' }); await expect(answer).toContainText('minimum wage');
	await tool(page, 'loan'); await type(page, { 'loan-amount': '10000', 'loan-rate': '6', 'loan-years': '5' }); await expect(answer).toContainText('$193.33 a month');
	await tool(page, 'worth'); await type(page, { 'worth-profit': '100000', 'worth-wage': '120000' }); await expect(answer).toContainText('a job that you own');
	await tool(page, 'cases'); await type(page, { 'cases-find': 'thumbs' }); await expect(answer).toContainText('Achter'); await type(page, { 'cases-find': 'zzz' }); await expect(answer).toContainText('Nothing here');
});
