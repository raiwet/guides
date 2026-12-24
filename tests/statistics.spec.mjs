// The Statistics Guide's tests
import { test, expect } from './.site/tests/kit/common.mjs';
import { load, guideTests, tool, type, pick } from './.site/tests/kit/guide.mjs';

const DOCS = '../docs/statistics';
const made = await load(['sums', 'figures', 'practice', 'explorers', 'lessons'], 'Sums, Figures, Practice, Explorers, Lessons', DOCS), { Sums, Figures } = made;
const TOOLS = ['list', 'groups', 'counts', 'line', 'many', 'curves', 'after', 'pairs'];
guideTests({ name: 'Statistics Guide', docs: DOCS, made, tools: TOOLS, examples: TOOLS });

test('the curves match the printed tables', () => {
	for (const [free, value] of [[1, 12.706], [2, 4.303], [5, 2.571], [10, 2.228], [30, 2.042], [120, 1.980]]) expect(Sums.sure(free), `t ${free}`).toBeCloseTo(value, 3);
	for (const [value, free] of [[3.841, 1], [5.991, 2], [7.815, 3], [11.070, 5], [18.307, 10], [43.773, 30]]) expect(Sums.squared(value, free), `chi ${free}`).toBeCloseTo(0.05, 4);
	for (const [z, share] of [[0, 0.5], [1, 0.8413], [1.645, 0.95], [1.96, 0.975], [2.576, 0.995], [-1, 0.1587], [-3, 0.00135]]) expect(Sums.normal(z), String(z)).toBeCloseTo(share, 4);
	expect(Sums.inverse(0.9)).toBeCloseTo(1.2816, 4); expect(Sums.binomial(3, 10, 0.5)).toBeCloseTo(120 / 1024, 9); expect(Sums.binomial(0, 5, 0)).toBe(1); expect(Sums.poisson(2, 3)).toBeCloseTo(0.2240, 4);
	expect(Sums.total(Array.from({ length: 41 }, (_, k) => Sums.binomial(k, 40, 0.3)))).toBeCloseTo(1, 9);
});

test('famous sets come out right', () => {
	// Student's sleep data, 1908: R's t.test gives t = -1.8608, df = 17.776, p = 0.07939
	const { t, free, p, low, high } = Sums.welch([0.7, -1.6, -0.2, -1.2, -0.1, 3.4, 3.7, 0.8, 0, 2], [1.9, 0.8, 1.1, 0.1, -0.1, 4.4, 5.5, 1.6, 4.6, 3.4]); expect(t).toBeCloseTo(-1.8608, 4); expect(free).toBeCloseTo(17.776, 3); expect(p).toBeCloseTo(0.07939, 5); expect(low).toBeCloseTo(-3.3655, 4); expect(high).toBeCloseTo(0.2055, 4);
	// Anscombe's first set, 1973: y = 3.0001 + 0.5001x, r = 0.8164, slope's standard error 0.1179, p = 0.00217
	const x = [10, 8, 13, 9, 11, 14, 6, 4, 12, 7, 5], y = [8.04, 6.95, 7.58, 8.81, 8.33, 9.96, 7.24, 4.26, 10.84, 4.82, 5.68], fit = Sums.line(x.map((value, i) => [value, y[i]])); expect(fit.slope).toBeCloseTo(0.5001, 4); expect(fit.start).toBeCloseTo(3.0001, 4); expect(fit.r).toBeCloseTo(0.8164, 4); expect(fit.error).toBeCloseTo(0.1179, 4); expect(fit.p).toBeCloseTo(0.00217, 5);
});

test('by hand: lists, shares, counts, sizes and Bayes', () => {
	const one = Sums.about([2, 4, 4, 4, 5, 5, 7, 9]); expect(one.mean).toBe(5); expect(one.sd).toBeCloseTo(2.1381, 4); expect(one.median).toBe(4.5);
	const eight = Sums.share(8, 10); expect(eight.low).toBeCloseTo(0.4902, 4); expect(eight.high).toBeCloseTo(0.9433, 4);
	const test = Sums.counts([[10, 20], [20, 10]]); expect(test.value).toBeCloseTo(6.6667, 4); expect(test.p).toBeCloseTo(0.00982, 5); expect(test.free).toBe(1); expect(test.expected[0][0]).toBe(15);
	expect(Sums.manyShare(0.5, 0.03)).toBe(1068); expect(Sums.manyEach(1, 0.5)).toBe(63); expect(Sums.many(20, 5)).toBe(62); expect(Sums.after(0.01, 0.9, 0.1)).toBeCloseTo(1 / 12, 9);
	const { each, within } = Sums.pairs([[1, 1.5], [2, 2], [3, 5]]); expect(each[0].half).toBeCloseTo(20, 9); expect(within(20)).toBeCloseTo(2 / 3, 9);
});

test('numbers are read however they’re pasted', () => {
	expect(Sums.read('1.2, 3.4;5 6\n7\t8')).toEqual({ values: [1.2, 3.4, 5, 6, 7, 8], bad: [] }); expect(Sums.read('1,2,3').values).toEqual([1, 2, 3]); expect(Sums.read('1,200\n3,400').values).toEqual([1200, 3400]); expect(Sums.read('\u22125, 40%, $3').values).toEqual([-5, 40, 3]); expect(Sums.read('1, <0.01, 2').bad).toEqual(['<0.01']); expect(Sums.read('').values).toEqual([]);
});

test('every value is in a bar, even at the edges', () => { for (const values of [[1, 2, 2, 3, 3, 3, 4, 4, 5], [0, 10], [5, 5, 5], [0.1, 0.2, 0.3], Sums.draws(4, 333)]) for (const wanted of [undefined, 7]) expect(Sums.total(Figures.binned(values, wanted).counts)).toBe(values.length); });

test('the tools answer', async ({ page }) => {
	const answer = page.locator('#tool-answer');
	await page.goto('./'); await tool(page, 'list'); await type(page, { list: '2 4 4 4 5 5 7 9' }); await expect(answer).toContainText('Average 5'); await expect(answer).toContainText('3.213 to 6.787'); await type(page, { list: '1, x, 3' }); await expect(answer).toContainText('“x” can’t be read'); await type(page, { list: '3 3 3' }); await expect(answer).toContainText('all the same');
	await tool(page, 'groups'); await type(page, { 'groups-a': '1 2 3', 'groups-b': '11 12 13' }); await expect(answer).toContainText('likely different'); await expect(answer).toContainText('The gap is 10');
	await tool(page, 'counts'); await type(page, { counts: 'gold none\n10 20\n20 10' }); await expect(answer).toContainText('They go together'); await expect(answer).toContainText('6.667'); await type(page, { counts: '10 20\n30' }); await expect(answer).toContainText('same number');
	await tool(page, 'line'); await type(page, { line: '1 2\n2 4\n3 6.1\n4 8', 'line-at': 9 }); await expect(answer).toContainText('outside your points');
	await tool(page, 'many'); await pick(page, 'many-kind', 'share'); await type(page, { 'many-guess': 50, 'many-points': 3 }); await expect(answer).toContainText('1,068 samples');
	await tool(page, 'curves'); await type(page, { 'curves-mean': 100, 'curves-sd': 15, 'curves-at': 130 }); await expect(answer).toContainText('97.7% are below'); await pick(page, 'curves-kind', 'binomial'); await type(page, { 'curves-tries': 10, 'curves-each': 50, 'curves-hits': 3 }); await expect(answer).toContainText('Exactly 3: 11.7%'); await expect(answer).toContainText('3 or fewer: 17.2%'); await pick(page, 'curves-kind', 'poisson'); await type(page, { 'curves-rate': 4, 'curves-count': 7 }); await expect(answer).toContainText('7 or more: 11.1%'); await pick(page, 'curves-kind', 't'); await type(page, { 'curves-t': '-2.228', 'curves-free': 10 }); await expect(answer).toContainText('p = 0.05');
	await tool(page, 'after'); await type(page, { 'after-have': 1, 'after-catches': 90, 'after-alarms': 10 }); await expect(answer).toContainText('8.33% likely');
	await tool(page, 'pairs'); await type(page, { pairs: '1 1\n2 2\n3 5' }); await expect(answer).toContainText('67% of pairs');
});
