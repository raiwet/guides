// The Math Guide's tests
import { test, expect } from './.site/tests/kit/common.mjs';
import { load, guideTests, tool, type, pick } from './.site/tests/kit/guide.mjs';

const DOCS = '../docs/math';
const made = await load(['symbols', 'maths', 'matrices', 'figures', 'practice', 'explorers', 'lessons'], 'Symbols, Maths, Matrices, Figures, Practice, Explorers, Lessons', DOCS), { Symbols, Maths, Matrices, Draw } = made;
const TOOLS = ['percents', 'equation', 'triangle', 'growth', 'numbers', 'graph', 'derivative', 'matrix'];
guideTests({ name: 'Math Guide', docs: DOCS, made, tools: TOOLS, examples: TOOLS });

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

// Answers from a table of derivatives
test('derivatives: the way you’d write them', () => {
	for (const [words, slope] of [['x^2', '2x'], ['2x^3 - 3x + 1', '6x² − 3'], ['sin(2x)', '2·cos(2x)'], ['e^(5x)', '5e^(5x)'], ['x ln(x)', 'ln(x) + 1'], ['1/x', '−1 / x²'], ['sqrt(x)', '1 / (2√x)'], ['tan(x)', '1 / cos²(x)'], ['(3x+1)^5', '15(3x + 1)⁴'], ['2^x', '2^x·ln(2)'], ['ln(x^2+1)', '2x / (x² + 1)'], ['7', '0'], ['pi x^2', '2πx'], ['(x+1)(x-2)', '2x − 1'], ['sin(x)^2 + cos(x)^2', '0']]) expect(Symbols.write(Symbols.derive(Maths.read(words).form)), words).toBe(slope);
});

test('derivatives: the algebra agrees with small steps', () => {
	for (const words of ['x^2 e^x', 'x sin(x)', 'sqrt(x^2+1)', 'x/(x^2+1)', '(x+1)/(x-4)', 'x^x', 'e^(-x^2/2)', 'cos(x)^3', 'log(x)', 'abs(x-1)', 'x^(1/3)', '5/(2x)', 'sqrt(2)x', 'x sqrt(x)', 'sqrt(4x)', 'sqrt(x^2)', '-x^-2', 'sin(cos(x))', 'x^e', '1/(5-x)^3', 'ln(3x)/x', 'e^x/(1+e^x)', 'tan(x/3)', '3^(2x)', 'x^2/(4x)', 'exp(sin(x))', 'sqrt(x)sqrt(x)']) {
		const { rule, form } = Maths.read(words), slope = Symbols.derive(form), bend = Symbols.derive(slope);
		for (const x of [0.3, 0.7, 1.4, 2.6]) {
			expect(Symbols.at(form, x), `${words} at ${x}`).toBeCloseTo(rule(x), 8);
			const near = Maths.slopeAt(rule, x), next = Maths.slopeAt(at => Symbols.at(slope, at), x);
			expect(Math.abs(Symbols.at(slope, x) - near), `slope of ${words} at ${x}`).toBeLessThan(1e-5 * Math.max(1, Math.abs(near)));
			expect(Math.abs(Symbols.at(bend, x) - next), `bend of ${words} at ${x}`).toBeLessThan(1e-4 * Math.max(1, Math.abs(next)));
		}
		expect(Symbols.write(slope) + Symbols.write(bend), words).not.toMatch(/NaN|undefined|Infinity/);
	}
});

test('by hand: matrices', () => {
	const near = (a, b) => a.flat().forEach((value, i) => expect(value).toBeCloseTo(b.flat()[i], 8));
	near(Matrices.multiply([[1, 2], [3, 4]], [[5, 6], [7, 8]]), [[19, 22], [43, 50]]);
	expect(Matrices.determinant([[1, 2], [3, 4]])).toBeCloseTo(-2, 10); expect(Matrices.determinant([[2, 0, 1], [1, 3, 2], [1, 1, 1]])).toBeCloseTo(0, 10); expect(Matrices.determinant([[0, 1], [1, 0]])).toBe(-1); expect(Matrices.determinant([[6, 1, 1], [4, -2, 5], [2, 8, 7]])).toBeCloseTo(-306, 8);
	near(Matrices.inverse([[4, 7], [2, 6]]), [[0.6, -0.7], [-0.2, 0.4]]); expect(Matrices.inverse([[4, 2], [6, 3]])).toBe(null);
	expect(Matrices.rank([[1, 2, 3], [4, 5, 6], [7, 8, 9]])).toBe(2); expect(Matrices.rank([[0, 0], [0, 0]])).toBe(0); expect(Matrices.rank([[1e-6, 0], [0, 1e-6]])).toBe(2);
	expect(Matrices.solve([[1, 1, 1], [0, 2, 5], [2, 5, -1]], [6, -4, 27])).toMatchObject({ kind: 'one', x: [5, 3, -2] }); expect(Matrices.solve([[1, 2], [2, 4]], [3, 7]).kind).toBe('none'); expect(Matrices.solve([[1, 2], [2, 4]], [3, 6])).toMatchObject({ kind: 'many', free: [[-2, 1]] });
	near(Matrices.closest([[1, 1], [2, 1], [3, 1], [4, 1], [5, 1]], [2, 4, 5, 4, 5]).x, [0.6, 2.2]);  // the same line as bestLine
	expect([...Matrices.cross([1, 0, 0], [0, 1, 0])]).toEqual([0, 0, 1]); expect(Matrices.angle([1, 0], [1, 1])).toBeCloseTo(45, 9);
});

test('eigenvectors really do keep their direction', () => {
	const values = rows => Matrices.eigen(rows).map(({ value }) => value);
	expect(values([[2, 1], [1, 2]])).toEqual([3, 1]); expect(values([[4, 1], [2, 3]])).toEqual([5, 2]); expect(values([[2, 0, 0], [0, 3, 4], [0, 4, 9]])).toEqual([11, 2, 1]);
	expect(Matrices.eigen([[0, -1], [1, 0]]).turns).toBe(true); expect(Matrices.eigen([[1, 2, 3], [0, 1, 1], [1, 0, 1]])).toBe(null);
	for (const rows of [[[4, 1], [2, 3]], [[2, 1], [0, 2]], [[1, 0], [5, 3]], [[4, 1, 2], [1, 3, 0], [2, 0, 5]], [[1, 2, 3, 4], [2, 5, 6, 7], [3, 6, 8, 9], [4, 7, 9, 1]], [[0, 0], [0, 0]]]) for (const { value, way } of Matrices.eigen(rows)) { Matrices.apply(rows, way).forEach((moved, i) => expect(moved, JSON.stringify(rows)).toBeCloseTo(value * way[i], 7)); expect(Matrices.long(way)).toBeCloseTo(1, 7); }
});

test('it reads matrices, and says what’s wrong with bad ones', () => {
	expect(JSON.stringify(Matrices.read('[1 2; 3 1/2]').rows)).toBe('[[1,2],[3,0.5]]'); expect(JSON.stringify(Matrices.read('1\t2\n−3, 4\n').rows)).toBe('[[1,2],[-3,4]]');
	for (const words of ['', '1 2\n3', 'a b', '1 /2', '1/0', Array(9).fill('1').join('\n')]) expect(Matrices.read(words).problem, words).toBeTruthy();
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
	await tool(page, 'derivative');
	await type(page, { 'slope-formula': 'x^3 - 3x', 'slope-at': 2 }); await expect(result).toHaveText('y′ = 3x² − 3'); await expect(answer).toContainText('−1 (a top), 1 (a bottom)'); await expect(answer).toContainText('y = 9x − 16'); await expect(answer).toContainText('y ≈ 2 + 9(x − 2) + 6(x − 2)² + (x − 2)³');
	await type(page, { 'slope-formula': 'x^3' }); await expect(answer).toContainText('0 (a pause)'); await type(page, { 'slope-formula': '5' }); await expect(answer).toContainText('Everywhere'); await type(page, { 'slope-formula': 'ln(x)', 'slope-at': -1 }); await expect(answer).toContainText('no slope there');
	await tool(page, 'matrix');
	await type(page, { 'matrix-a': '2 1\n1 2' }); await expect(result).toHaveText('Determinant 3'); await expect(answer).toContainText('3(0.7071, 0.7071)'); await expect(answer.locator('.matrix-number').first()).toHaveText('2/3');
	await type(page, { 'matrix-a': '4 2\n6 3' }); await expect(result).toHaveText('Determinant 0'); await type(page, { 'matrix-a': '1 2\n3' }); await expect(answer).toContainText('row 2 has 1 number');
	await pick(page, 'matrix-kind', 'solve'); await type(page, { 'matrix-a': '1 2\n3 1', 'matrix-b': '8\n9' }); await expect(result).toHaveText('x = 2, y = 3');
	await type(page, { 'matrix-a': '1 1\n2 1\n3 1\n4 1\n5 1', 'matrix-b': '2 4 5 4 5' }); await expect(result).toHaveText('No exact answer'); await expect(answer).toContainText('x = 0.6, y = 2.2');
	await type(page, { 'matrix-a': '1 2\n2 4', 'matrix-b': '3 6' }); await expect(result).toHaveText('No end of answers');
	await pick(page, 'matrix-kind', 'times'); await type(page, { 'matrix-times': '1 2 3' }); await expect(answer).toContainText('have to match');
	await pick(page, 'matrix-kind', 'vectors'); await type(page, { 'vector-one': '1 0 0', 'vector-two': '0 2 0' }); await expect(result).toHaveText('90° apart'); await expect(answer).toContainText('(0, 0, 2)');
});
