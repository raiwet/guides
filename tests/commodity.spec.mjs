// The Commodity Guide's tests
import { test, expect } from './.site/tests/kit/common.mjs';
import { load, guideTests, tool, type } from './.site/tests/kit/guide.mjs';

const DOCS = '../docs/commodity';
const made = await load(['../../../assets/js/cases', 'commodities', 'money', 'sums', 'facts', 'places', 'figures', 'practice', 'explorers', 'lessons'], 'Commodities, Money, Sums, Facts, Places, Figures, Practice, Explorers, Lessons', DOCS), { Commodities, Money, Sums, Facts, Places } = made;
const TOOLS = ['find', 'compare', 'convert', 'oxide', 'concentrate', 'paid', 'equal', 'later', 'life', 'grind', 'balance', 'ship', 'curve', 'carry', 'hedge', 'real', 'sens', 'share', 'basket', 'fuel', 'cases', 'terms'];
guideTests({ name: 'Commodity Guide', docs: DOCS, made, tools: TOOLS, examples: TOOLS.filter(name => !['find', 'compare', 'cases', 'terms'].includes(name)) });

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

test('mills, freight and mine life, by hand', () => {
	expect(Sums.bond({ work: 14, from: 10000, to: 100 })).toBeCloseTo(12.6, 9); expect(Sums.life(16)).toBeCloseTo(13, 9); expect(Sums.scaled(100, 2)).toBeCloseTo(151.57, 2);
	const { recovery, ratio } = Sums.balance({ feed: 1, made: 25, left: 0.1 }); expect(recovery).toBeCloseTo(90.36, 2); expect(ratio).toBeCloseTo(24.9 / 0.9, 9);
	expect(Sums.ship({ wet: 8, lost: 0, each: 100 }).perDry).toBeCloseTo(108.7, 1); expect(Sums.ship({ wet: 0, lost: 0, each: 22.0462262, grade: 100 }).perPound).toBeCloseTo(0.01, 9);
});

test('prices, hedges and value, by hand', () => {
	const mines = [['B', 50, 3], ['A', 50, 2], ['C', 50, 5]]; expect(Sums.curve(mines, 90).sets.name).toBe('B'); expect(Sums.curve(mines, 120).sets.name).toBe('C'); expect(Sums.curve(mines, 90, 4).losing).toBeCloseTo(1 / 3, 9);
	expect(Sums.carry({ price: 10000, rate: 5, store: 12, months: 3 })).toBeCloseTo(10161, 6); expect(Sums.hedge({ price: 3, share: 50, locked: 4 })).toBeCloseTo(3.5, 9); expect(Sums.floor({ price: 3, low: 4, fee: 0.2 })).toBeCloseTo(3.8, 9); expect(Sums.floor({ price: 5, low: 4, fee: 0.2 })).toBeCloseTo(4.8, 9);
	expect(Sums.real(850, 1980, 2025) / 850).toBeCloseTo(3.91, 2); expect(Sums.real(10, 2000, 2000)).toBe(10); for (let year = Sums.YEARS[0]; year <= Sums.YEARS.at(-1); year++) expect(Sums.CPI[year], String(year)).toBeGreaterThan(0);
	const given = { first: 1000, amount: 100, price: 4, cost: 2, years: 12, rate: 8 }; expect(Sums.worth(given)).toBeCloseTo(507.2, 1); expect(Sums.worth({ ...given, price: Sums.even(given) })).toBeCloseTo(0, 6); expect(Sums.swings(given)[0].name).toBe('Price');
	expect(Sums.bunched([50, 50]).index).toBe(5000); expect(Sums.bunched([100]).as).toBeCloseTo(1, 9);
});

// The World Nuclear Association's own example is close to this: about 9 kg of natural uranium and 7 SWU for a kilogram at 4.5%
test('nuclear fuel agrees with published numbers', () => {
	const { feed, work, pounds } = Sums.fuel({ rich: 4.5, left: 0.25 }); expect(feed).toBeCloseTo(9.22, 2); expect(work).toBeCloseTo(6.87, 2); expect(pounds).toBeCloseTo(9.22 * 1.1792 * 2.20462, 1); expect(Sums.fuel({ rich: Sums.NATURAL, left: 0.25 }).feed).toBeCloseTo(1, 9);
});

test('Canada and the world, and the glossary', async ({ page }) => {
	for (const region of ['Saskatchewan', 'Canada', 'World']) expect(Places.all.filter(one => one.region === region).length, region).toBeGreaterThan(5);
	expect(new Set(Facts.TERMS.map(({ name }) => name)).size).toBe(Facts.TERMS.length);
	const answer = page.locator('#tool-answer'); await page.goto('./'); await tool(page, 'cases'); await type(page, { 'cases-find': 'escondida' }); await expect(answer).toContainText('1 place'); await tool(page, 'terms'); await type(page, { 'terms-find': 'contango' }); await expect(answer.locator('h3').first()).toHaveText('Contango');
});

test('the newer tools answer, and say what’s wrong with what’s typed', async ({ page }) => {
	const answer = page.locator('#tool-answer'), result = page.locator('#tool-answer .result').first(); await page.goto('./');
	await tool(page, 'life'); await type(page, { 'life-ore': 16 }); await expect(result).toHaveText('About 13 years'); await type(page, { 'life-cost': 200 }); await expect(answer).toContainText('type both');
	await tool(page, 'grind'); await type(page, { 'grind-from': 10000, 'grind-to': 20000 }); await expect(answer).toContainText('finer than it starts'); await page.selectOption('#box-grind-ore', 'own'); await type(page, { 'grind-work': 14, 'grind-to': 100, 'grind-price': 10 }); await expect(result).toHaveText('12.6 kWh a tonne'); await expect(answer).toContainText('$1.26 a tonne');
	await tool(page, 'balance'); await type(page, { 'balance-feed': 1, 'balance-made': 25, 'balance-left': 0.1 }); await expect(result).toHaveText('90.4% recovered'); await type(page, { 'balance-left': 2 }); await expect(answer).toContainText('mixed up');
	await tool(page, 'ship'); await type(page, { 'ship-each': 100, 'ship-wet': 20 }); await expect(result).toHaveText('$125 a dry tonne'); await expect(answer).toContainText('tip it');
	await tool(page, 'curve'); await type(page, { 'curve-mines': 'Mine, Amount, Cost\nA, 50, 2\nB, 50, x' }); await expect(answer).toContainText('Line 3 can’t be read'); await type(page, { 'curve-mines': 'Mine, Amount, Cost\nA, 50, 2\nB, 50, 3', 'curve-need': 90 }); await expect(result).toHaveText('The price settles near 3'); await type(page, { 'curve-need': 200 }); await expect(result).toHaveText('Not enough supply');
	await tool(page, 'carry'); await type(page, { 'carry-price': 10000, 'carry-months': 3, 'carry-rate': 5, 'carry-store': 12 }); await expect(result).toContainText('in 3 months'); await type(page, { 'carry-later': 9900 }); await expect(result).toContainText('Backwardation');
	await tool(page, 'hedge'); await type(page, { 'hedge-locked': 4, 'hedge-share': 50, 'hedge-cost': 3 }); await expect(result).toHaveText(/^Breaks even at \$2(\.00)?$/); await type(page, { 'hedge-share': 120 }); await expect(answer).toContainText('0 to 100%');
	await tool(page, 'real'); await type(page, { 'real-price': 850 }); await page.selectOption('#box-real-from', '1980'); await expect(result).toContainText('in 2025 dollars'); await expect(answer).toContainText('3.91 times');
	await tool(page, 'sens'); await type(page, { 'sens-first': 1000, 'sens-amount': 100, 'sens-years': 12, 'sens-price': 4, 'sens-cost': 2 }); await expect(result).toHaveText('Worth $507 M today'); await expect(answer).toContainText('depends most on the price');
	await tool(page, 'share'); await type(page, { 'share-list': 'A, 50\nB, 50' }); await expect(result).toHaveText('HHI 5,000'); await type(page, { 'share-list': 'A, 500\nB, 50' }); await expect(answer).toContainText('divide each by the total');
	await tool(page, 'basket'); await type(page, { 'basket-list': 'Nd, 50, 100\nLa, 50, 0' }); await expect(result).toHaveText(/^\$50(\.00)? a kg$/); await expect(answer).toContainText('50% of the mix, and 100% of the value');
	await tool(page, 'fuel'); await type(page, { 'fuel-rich': 4.5, 'fuel-left': 0.25 }); await expect(result).toHaveText('24 lb of U₃O₈ for each kg'); await type(page, { 'fuel-left': 0.8 }); await expect(answer).toContainText('between 0.01 and 0.711%');
});
