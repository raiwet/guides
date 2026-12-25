// The Personal Finance Guide's tests
import { test, expect } from './.site/tests/kit/common.mjs';
import { load, guideTests, tool, type, pick } from './.site/tests/kit/guide.mjs';

const DOCS = '../docs/personal-finance';
const made = await load(['../../../assets/js/dollars', '../../../assets/js/taxes', 'rules', 'sums', 'figures', 'practice', 'explorers', 'lessons'], 'Dollars, Taxes, Rules, Sums, Figures, Practice, Explorers, Lessons', DOCS), { Rules, Sums, Taxes } = made;
const TOOLS = ['pay', 'budget', 'grow', 'debt', 'debts', 'mortgage', 'home', 'shelter', 'room', 'fees', 'cpp', 'last', 'terms'];
guideTests({ name: 'Personal Finance Guide', docs: DOCS, made, tools: TOOLS, examples: TOOLS.filter(name => name !== 'terms') });

// When the rates change each January, these change with them
test('take-home pay, by hand', () => {
	// $80,000 in 2027. CPP 73,200 × 5.75% + 3,300 × 4% = 4,341. EI 70,800 × 1.64% = 1,161.12. Off income: 73,200 × 1% + 132 = 864. Income 79,136
	// Federal: 60,044 × 14% + 19,092 × 20.5% − 14% × (16,879 + 1,540 + 3,477 + 1,161.12). Saskatchewan: 55,950 × 10.5% + 23,186 × 12.5% − 10.5% × (21,411 + 3,477 + 1,161.12)
	const one = Sums.take(80000); expect(one.cpp).toBeCloseTo(4341, 6); expect(one.ei).toBeCloseTo(1161.12, 6); expect(one.income).toBeCloseTo(79136, 6);
	expect(one.federal).toBeCloseTo(60044 * 0.14 + 19092 * 0.205 - 0.14 * 23057.12, 2); expect(one.province).toBeCloseTo(55950 * 0.105 + 23186 * 0.125 - 0.105 * 26049.12, 2); expect(one.left).toBeCloseTo(80000 - one.tax - 4341 - 1161.12, 6); expect(Sums.take(200000).ei).toBeCloseTo(1161.12, 6);
	expect(Sums.refund(80000, 10000)).toBeCloseTo(3300, 6);
	// Rates don't go down as pay goes up, and nobody loses by a raise
	for (let pay = 5000; pay < 320000; pay += 5000) expect(Sums.take(pay + 1000).left, String(pay)).toBeGreaterThan(Sums.take(pay).left);
});

test('saving and inflation', () => {
	expect(Sums.grow({ start: 1000, rate: 5, years: 10 }).at(-1).value).toBeCloseTo(1628.8946, 3); const end = Sums.grow({ start: 500, each: 100, rate: 6, years: 20 }).at(-1); expect(end.put).toBe(24500); const month = 1.06 ** (1 / 12); expect(end.value).toBeCloseTo(500 * 1.06 ** 20 + 100 * (1.06 ** 20 - 1) / (month - 1), 4);
	const each = Sums.needed({ goal: 50000, start: 4000, rate: 5, years: 8 }); expect(Sums.grow({ start: 4000, each, rate: 5, years: 8 }).at(-1).value).toBeCloseTo(50000, 4); expect(Sums.needed({ goal: 1200, rate: 0, years: 1 })).toBeCloseTo(100, 9); expect(Sums.real(1000, 10, 2)).toBeCloseTo(820.3483, 3);
});

test('loans and cards', () => {
	expect(Sums.payment({ owe: 30000, rate: 7.5, months: 72 })).toBeCloseTo(518.70, 2); expect(Sums.payment({ owe: 1200, rate: 0, months: 12 })).toBe(100);
	const one = Sums.payoff({ owe: 5000, rate: 20.99, each: 200 }); expect(one.months).toBe(34); expect(one.paid).toBeGreaterThan(33 * 200); expect(one.paid).toBeLessThan(34 * 200); expect(Sums.payoff({ owe: 5000, rate: 24, each: 100 })).toBe(null); expect(Sums.payoff({ owe: 1000, rate: 0, each: 100 }).interest).toBeCloseTo(0, 9);
	const slow = Sums.card({ owe: 5000, rate: 20.99 }); expect(slow.ends).toBe(true); expect(slow.months).toBeGreaterThan(200); expect(slow.first).toBeCloseTo(5000 * (1 + 0.2099 / 12) * 0.03, 6); expect(Sums.card({ owe: 5000, rate: 40, share: 3 }).ends).toBe(false);
	const list = [{ name: 'a', owe: 6000, rate: 21, least: 180 }, { name: 'b', owe: 1500, rate: 8, least: 50 }, { name: 'c', owe: 12000, rate: 7.5, least: 240 }], [rate, size] = ['rate', 'size'].map(order => Sums.debts(list, 800, order)); expect(rate.interest).toBeLessThan(size.interest); expect(rate.order[0].name).toBe('a'); expect(size.order[0].name).toBe('b'); expect(Sums.debts(list, 400, 'rate')).toBe(null); expect(rate.paid - rate.interest).toBeCloseTo(19500, 4);
	const alone = Sums.debts([{ name: 'a', owe: 5000, rate: 20.99, least: 50 }], 200, 'rate'); expect(alone.months).toBe(34); expect(alone.interest).toBeCloseTo(one.interest, 2);
});

test('mortgages and buying a home', () => {
	// Interest counted twice a year: (1 + 5%/2)^2 = 5.0625% a year
	const one = Sums.mortgage({ owe: 300000, rate: 5, years: 25 }), step = 1.050625 ** (1 / 12) - 1; expect(one.base).toBeCloseTo(300000 * step / (1 - (1 + step) ** -300), 6); expect(one.base).toBeCloseTo(1744.81, 2); expect(one.months).toBe(300); expect(one.list.at(-1).left).toBeCloseTo(0, 2); expect(one.interest).toBeCloseTo(one.base * 300 - 300000, 1);
	const more = Sums.mortgage({ owe: 300000, rate: 5, years: 25, extra: 200 }); expect(more.months).toBeLessThan(260); expect(more.interest).toBeLessThan(one.interest); expect(Sums.mortgage({ owe: 120000, rate: 0, years: 10 }).base).toBeCloseTo(1000, 9);
	// CMHC's own example: a $760,000 home needs $51,000
	expect(Sums.least(760000)).toBe(51000); expect(Sums.least(400000)).toBe(20000); expect(Sums.least(1500000)).toBe(300000);
	const home = Sums.buy({ price: 400000, down: 40000 }); expect(home.premium).toBeCloseTo(360000 * 0.031, 6); expect(home.pst).toBeCloseTo(360000 * 0.031 * 0.06, 6); expect(home.title).toBe(1600); expect(Sums.buy({ price: 400000, down: 20000 }).rate).toBe(0.04); expect(Sums.buy({ price: 400000, down: 60000 }).rate).toBe(0.028); expect(Sums.buy({ price: 400000, down: 80000 }).premium).toBe(0); expect(Sums.buy({ price: 400000, down: 20000, years: 30 }).premium).toBeCloseTo(380000 * 0.042, 6); expect(Sums.buy({ price: 400000, down: 10000 }).enough).toBe(false);
	const most = Sums.afford({ income: 90000, down: 40000, owing: 400, rate: 4.8 }); expect(most.test).toBeCloseTo(6.8, 9); expect(most.each).toBeCloseTo(7500 * 0.44 - 900, 6); expect(Sums.mortgage({ owe: most.loan, rate: 6.8, years: 25 }).base).toBeCloseTo(most.each, 4); expect(Sums.buy({ price: most.price, down: 40000 }).owe).toBeCloseTo(most.loan, -1); expect(Sums.afford({ income: 90000, down: 40000, rate: 2 }).test).toBeCloseTo(5.25, 9);
});

test('TFSA, RRSP and fees', () => {
	expect(Sums.room(2009)).toBe(116500); expect(Sums.room(2027)).toBe(7500); expect(Sums.room(2020)).toBe(6000 * 3 + 6500 + 21000 + 7500);
	const same = Sums.shelter({ put: 5000, now: 33, later: 33, rate: 6, years: 20 }); expect(same.rrsp).toBeCloseTo(same.tfsa, 6); expect(Sums.shelter({ put: 5000, now: 40, later: 20, rate: 6, years: 20 }).rrsp).toBeCloseTo(same.tfsa * 0.8 / 0.6, 6);
	const into = Sums.deposit(85000, 5000); expect(into - Sums.refund(85000, into)).toBeCloseTo(5000, 4); expect(Sums.outRate(45000)).toBeCloseTo(0.245, 6);
	const { cheap, dear, lost } = Sums.fees({ start: 1000, rate: 6, years: 10, low: 0, high: 2 }); expect(cheap.at(-1).value).toBeCloseTo(1000 * 1.06 ** 10, 6); expect(dear.at(-1).value).toBeCloseTo(1000 * 1.04 ** 10, 6); expect(lost).toBeCloseTo(cheap.at(-1).value - dear.at(-1).value, 9);
});

test('pensions, retiring and estates', () => {
	expect(Sums.cpp(1000, 60)).toBeCloseTo(640, 9); expect(Sums.cpp(1000, 65)).toBe(1000); expect(Sums.cpp(1000, 70)).toBeCloseTo(1420, 9); expect(Sums.oas(1000, 70)).toBeCloseTo(1360, 9);
	const even = Sums.evens(60, 640, 65, 1000); expect(Sums.total(640, 60, even)).toBeCloseTo(Sums.total(1000, 65, even), 6);
	const need = Sums.nest({ spend: 30000, rate: 3, years: 30 }); expect(Sums.last({ have: need, spend: 30000, rate: 3 }).years).toBeCloseTo(30, 1); expect(Sums.last({ have: 300000, spend: 30000, rate: 0 }).years).toBeCloseTo(10, 6); expect(Sums.nest({ spend: 30000, rate: 0, years: 20 })).toBe(600000); expect(Sums.last({ have: 1e6, spend: 10000, rate: 3 }).years).toBe(null);
	expect(Sums.estate({ worth: 500000, spouse: true, kids: 'ours' })[0][1]).toBe(500000); expect(Sums.estate({ worth: 500000, spouse: true, kids: 'mine', many: 2 }).map(([, value]) => Math.round(value))).toEqual([300000, 200000]); expect(Sums.estate({ worth: 500000, spouse: true, kids: 'mine', many: 1 }).map(([, value]) => Math.round(value))).toEqual([350000, 150000]); expect(Sums.estate({ worth: 150000, spouse: true, kids: 'mine', many: 1 }).map(([, value]) => value)).toEqual([150000, 0]);
	expect(Sums.probate(350000)).toBe(2450); expect(Sums.probate(350001)).toBe(2457);
});

test('every word has a meaning and a note, once', () => {
	const { TERMS } = Rules; expect(TERMS.length).toBeGreaterThan(60); expect(new Set(TERMS.map(({ id }) => id)).size).toBe(TERMS.length); expect(Taxes.YEAR).toBe(Rules.YEAR);
	for (const { name, means, note } of TERMS) { expect(means.length, name).toBeGreaterThan(12); expect(means.endsWith('.'), name).toBe(false); expect(note, name).toMatch(/[.?)”]$/); }
});

test('the tools answer', async ({ page }) => {
	const answer = page.locator('#tool-answer'); await page.goto('./');
	await tool(page, 'pay'); await type(page, { 'pay-salary': '$80,000' }); await expect(answer).toContainText('$4,947 a month'); await expect(answer).toContainText('31.7%');
	await tool(page, 'budget'); await type(page, { 'budget-pay': '4000', 'budget-home': '3000', 'budget-year': '2400', 'budget-fun': '1000' }); await expect(answer).toContainText('$200 short');
	await tool(page, 'grow'); await type(page, { 'grow-start': '1000', 'grow-rate': '5', 'grow-years': '10' }); await expect(answer).toContainText('$1,629'); await pick(page, 'grow-want', 'need'); await type(page, { 'grow-goal': '50000' }); await expect(answer).toContainText('a month');
	await tool(page, 'debt'); await type(page, { 'debt-owe': '5000', 'debt-rate': '20.99', 'debt-each': '200' }); await expect(answer).toContainText('2 years and 10 months'); await type(page, { 'debt-each': '80' }); await expect(answer).toContainText('never paid off'); await pick(page, 'debt-want', 'each'); await type(page, { 'debt-months': '48' }); await expect(answer).toContainText('For 4 years');
	await tool(page, 'debts'); await type(page, { 'debts-list': 'Visa, $6,000, 21%, 180\nCar 14000', 'debts-spend': '800' }); await expect(answer).toContainText('can’t be read'); await type(page, { 'debts-list': 'Visa, $6,000, 21%, 180\nLoan, 1200, 9, 40' }); await expect(answer).toContainText('Done in'); await type(page, { 'debts-spend': '100' }); await expect(answer).toContainText('free help');
	await tool(page, 'mortgage'); await type(page, { 'mortgage-owe': '300,000', 'mortgage-rate': '5' }); await expect(answer).toContainText('$1,744.81');
	await tool(page, 'home'); await type(page, { 'home-price': '760000', 'home-down': '40000' }); await expect(answer).toContainText('$51,000 down'); await type(page, { 'home-down': '60000', 'home-income': '60000' }); await expect(answer).toContainText('more than a bank would lend');
	await tool(page, 'shelter'); await type(page, { 'shelter-income': '150000', 'shelter-later': '40000', 'shelter-put': '5000', 'shelter-rate': '5', 'shelter-years': '20' }); await expect(answer).toContainText('The RRSP, by'); await type(page, { 'shelter-income': '40000', 'shelter-later': '100000' }); await expect(answer).toContainText('The TFSA, by');
	await tool(page, 'room'); await type(page, { 'room-year': '1990', 'room-put': '20000', 'room-out': '5000' }); await expect(answer).toContainText('$101,500 of room'); await type(page, { 'room-put': '200000' }); await expect(answer).toContainText('Over by');
	await tool(page, 'cpp'); await type(page, { 'cpp-full': '1000', 'cpp-until': '90' }); await expect(answer).toContainText('ahead after 73'); await expect(answer).toContainText('$640');
	await tool(page, 'last'); await type(page, { 'last-spend': '30000', 'last-have': '300000', 'last-rate': '0' }); await expect(answer).toContainText('About 10 years'); await type(page, { 'last-pension': '40000' }); await expect(answer).toContainText('pensions cover it');
});
