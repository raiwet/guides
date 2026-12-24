// The Math Guide's tests
import { test, expect } from './.site/tests/kit/common.mjs';
import { load, guideTests, tool, type, pick } from './.site/tests/kit/guide.mjs';

const made = await load(['maths', 'figures', 'practice', 'explorers', 'lessons'], 'Maths, Figures, Practice, Explorers, Lessons'), { Maths, Draw } = made;
guideTests({ name: 'Math Guide', made, tools: ['percents', 'equation', 'triangle', 'growth', 'numbers', 'graph'], examples: ['percents', 'equation', 'triangle', 'growth', 'numbers', 'graph'] });

test('numbers are written the way people write them', () => {
	const { say, scientific } = Draw;
	expect(say(1234.5)).toBe('1,230'); expect(say(0.0123456)).toBe('0.0123'); expect(say(-2.5)).toBe('−2.5'); expect(say(0)).toBe('0'); expect(say(999.9)).toBe('1,000');
	expect(say(6.02214e23)).toBe('6.02 × 10²³'); expect(say(0.00001)).toBe('1 × 10⁻⁵'); expect(scientific(-0.00042)).toBe('−4.2 × 10⁻⁴'); expect(say(8.8542, 5)).toBe('8.8542');
});

test('by hand: percents, equations and growth', () => {
	expect(Maths.change(80, 92)).toBe(15); expect(Maths.before(92, 15)).toBeCloseTo(80, 9);
	expect([...Maths.quadratic(1, -1, -6)]).toEqual([-2, 3]); expect([...Maths.quadratic(-1, 0, 4)]).toEqual([-2, 2]); expect([...Maths.quadratic(1, 2, 1)]).toEqual([-1]); expect(Maths.quadratic(1, 0, 1).length).toBe(0); expect([...Maths.quadratic(0, 2, -8)]).toEqual([4]);
	expect([...Maths.pair([2, 1, 7], [1, -1, 2])]).toEqual([3, 1]); expect(Maths.pair([1, 1, 2], [2, 2, 5])).toBe(null);
	expect(Maths.grow(1000, 5, 10)).toBeCloseTo(1628.89, 2); expect(Maths.doubling(7)).toBeCloseTo(10.245, 3); expect(Maths.timesTo(1000, 2000, 5)).toBeCloseTo(14.207, 3);
});

test('triangles: every way of giving three things agrees', () => {
	const only = given => { const found = Maths.triangle(given); expect(found.length, JSON.stringify(given)).toBe(1); return found[0]; };
	for (const given of [{ a: 3, b: 4, c: 5 }, { a: 3, b: 4, C: 90 }, { a: 3, c: 5, C: 90 }, { a: 3, B: 53.13010235, C: 90 }, { c: 5, A: 36.86989765, B: 53.13010235 }]) { const { sides, angles, area } = only(given); [3, 4, 5].forEach((side, i) => expect(sides[i]).toBeCloseTo(side, 6)); [36.8699, 53.1301, 90].forEach((angle, i) => expect(angles[i]).toBeCloseTo(angle, 3)); expect(area).toBeCloseTo(6, 6); }
	expect(Maths.triangle({ a: 6, b: 8, A: 40 }).length).toBe(2);
	expect(Maths.triangle({ a: 1, b: 8, A: 40 }).length).toBe(0); expect(Maths.triangle({ a: 1, b: 2, c: 5 }).length).toBe(0); expect(Maths.triangle({ a: 1, B: 100, C: 90 }).length).toBe(0);
});

// The bell curve's shares are from the standard normal table
test('by hand: lists, chance, slopes and areas', () => {
	const list = [2, 4, 4, 4, 5, 5, 7, 9];
	expect(Maths.mean(list)).toBe(5); expect(Maths.median(list)).toBe(4.5); expect(Maths.spread(list)).toBeCloseTo(2.13809, 5); expect(Maths.part([1, 2, 3, 4], 0.25)).toBe(1.75);
	const { slope, start, fit } = Maths.bestLine([[1, 2], [2, 4], [3, 5], [4, 4], [5, 5]]); expect(slope).toBeCloseTo(0.6, 9); expect(start).toBeCloseTo(2.2, 9); expect(fit).toBeCloseTo(0.6, 9);
	expect(Maths.atLeastOnce(1 / 6, 2)).toBeCloseTo(11 / 36, 9); expect(Maths.ways(49, 6)).toBe(13983816); expect(Maths.exactly(3, 3, 0.5)).toBe(0.125);
	for (const [z, share] of [[0, 0.5], [1, 0.84134], [1.96, 0.975], [-1, 0.15866], [3, 0.99865]]) expect(Maths.below(z)).toBeCloseTo(share, 5);
	expect(Maths.slopeAt(x => 3 * x * x + 4, 2)).toBeCloseTo(12, 5); expect(Maths.area(x => x * x, 0, 3)).toBeCloseTo(9, 9);
	expect(Maths.crossings(x => x ** 3 - x, -10, 10).length).toBe(3); expect([...Maths.crossings(Math.tan, -2, 2)]).toEqual([0]);
});

test('it reads formulas the way they’re written', () => {
	for (const [words, x, value] of [['2x^2 - 3x + 1', 3, 10], ['-x^2', 3, -9], ['y = 3(x+1)(x-1)', 2, 9], ['2^-1', 0, 0.5], ['2^3^2', 0, 512], ['x²', 5, 25], ['sqrt(x)', 16, 4], ['10 / 2 / 5', 0, 1], ['8 - 3 - 2', 0, 3], ['log(1000)', 0, 3], ['ln(e)', 0, 1], ['2pi', 0, 2 * Math.PI], ['x × 3 ÷ 2', 4, 6]]) expect(Maths.read(words).rule(x), words).toBeCloseTo(value, 9);
	for (const words of ['', 'sin x', '(x+1', 'x)', 'x+', '2 y', '*3', 'alert(1)', 'x..2']) expect(Maths.read(words).problem, words).toBeTruthy();
});

test('the tools give the right answers, and say what’s wrong', async ({ page }) => {
	await page.goto('./');
	const result = page.locator('#tool-answer .result').first(), answer = page.locator('#tool-answer');
	await tool(page, 'percents');
	await type(page, { 'percent-from': 80, 'percent-to': 92 }); await expect(result).toHaveText('Up 15%');
	await pick(page, 'percent-kind', 'back'); await type(page, { 'percent-after': 92, 'percent-rate': 15 }); await expect(result).toHaveText('80');
	await type(page, { 'percent-after': 'abc' }); await expect(answer).toContainText('can’t be read');
	await tool(page, 'equation');
	await type(page, { 'square-a': 1, 'square-b': -1, 'square-c': -6 }); await expect(result).toHaveText('x = −2 or 3');
	await type(page, { 'square-c': 6 }); await expect(result).toHaveText('No answer');
	await pick(page, 'equation-kind', 'pair'); await type(page, { 'first-a': 2, 'first-b': 1, 'first-c': 7, 'second-a': 1, 'second-b': -1, 'second-c': 2 }); await expect(result).toHaveText('x = 3, y = 1');
	await tool(page, 'triangle');
	await type(page, { 'side-a': 3, 'side-b': 4 }); await expect(answer).toContainText('Type 1 more');
	await type(page, { 'angle-c': 90 }); await expect(result).toHaveText('Sides 3, 4, 5');
	await type(page, { 'side-c': 9 }); await expect(answer).toContainText('more than three');
	await type(page, { 'angle-c': '' }); await expect(answer).toContainText('can’t meet');
	await tool(page, 'growth');
	await type(page, { 'grow-start': 1000, 'grow-rate': 5, 'grow-times': 10 }); await expect(result).toHaveText('1,628.89');
	await type(page, { 'grow-times': '', 'grow-end': 2000 }); await expect(result).toHaveText('14.21 steps to reach 2,000');
	await type(page, { 'grow-end': 500 }); await expect(answer).toContainText('won’t get to 500');
	await tool(page, 'numbers');
	await type(page, { 'number-list': '2 4 4 4 5 5 7 9' }); await expect(result).toHaveText('Average 5'); await expect(answer).toContainText('Standard deviation2.138');
	await type(page, { 'number-list': 'x\ty\n1\t2\n2\t4\n3\t5\n4\t4\n5\t5' }); await expect(result).toHaveText('y = 0.6x + 2.2'); await expect(answer).toContainText('Left out 1 line with words in it');
	await tool(page, 'graph');
	await type(page, { formula: 'x^2 - 4', 'graph-at': 1 }); await expect(result).toHaveText('At 1, the slope is 2'); await expect(answer).toContainText('Zero at−2, 2');
	await type(page, { formula: '1/x' }); await expect(answer).toContainText('Nowhere');
	await type(page, { formula: '2 +' }); await expect(answer).toContainText('stops too soon');
	await type(page, { formula: '<img src=x>' }); await expect(answer).toContainText('can’t read');
});
