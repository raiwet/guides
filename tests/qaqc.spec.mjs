// The QA/QC Guide's tests
import { test, expect } from './.site/tests/kit/common.mjs';
import { load, guideTests, tool, type, pick } from './.site/tests/kit/guide.mjs';

const DOCS = '../docs/qaqc';
const made = await load(['checks', 'protocols', 'figures', 'practice', 'explorers', 'lessons'], 'Checks, Protocols, Figures, Practice, Explorers, Lessons', DOCS), { Checks, Protocols } = made;
const TOOLS = ['plan', 'standard', 'blank', 'pairs', 'labs', 'batch', 'fail', 'protocol', 'stages', 'screen', 'table', 'write', 'terms'];
guideTests({ name: 'QA/QC Guide', docs: DOCS, made, tools: TOOLS, examples: TOOLS.filter(name => !['fail', 'terms'].includes(name)) });

test('reading results as labs write them', () => {
	expect(Checks.read('<0.005')).toEqual({ value: 0.0025, under: true, over: false }); expect(Checks.read('>10')).toEqual({ value: 10, under: false, over: true }); expect(Checks.read('1,250').value).toBe(1250); expect(Checks.read('NS')).toBe(null); expect(Checks.read('')).toBe(null);
});

test('standards pass and fail by the rules', () => {
	const at = list => Checks.chart(list.map(z => 10 + z), 10, 1); expect(at([0, 1, -1.9]).failed).toEqual([]); expect(at([0, 3.1, 0]).failed).toEqual([1]); expect(at([0, 2.5, 0]).watched).toEqual([1]); expect(at([0, 2.5, 2.2, 0]).failed).toEqual([1, 2]); expect(at([0, 2.5, -2.5, 0]).failed).toEqual([]); expect(at([0, 2.5, 0, 2.5]).failed).toEqual([]);
	expect(at([1, 1, 1, 1, 1, 1, 1, 1, -1]).run).toBe(8); const lean = at([1.2, 0.8, 1.1, 0.9, 1.3, 0.7, 1, 1, 1.2, 0.8]); expect(lean.lean).toBeCloseTo(0.1, 9); expect(lean.isLean).toBe(true); expect(at([1, -1, 1, -1, 1, -1, 1, -1]).isLean).toBe(false);
	// A mix-up is far enough off that it's left out of the average
	expect(at([0.5, -0.5, 0.2, -0.2, -9]).average).toBeCloseTo(10, 9); expect(Checks.guess(1.02, [{ name: 'Low', value: 1.01, sd: 0.03 }, { name: 'High', value: 6.8, sd: 0.2 }]).name).toBe('Low'); expect(Checks.guess(1.8, [{ name: 'Low', value: 1.01, sd: 0.03 }])).toBe(null);
	expect(Checks.toSee(3, 3)).toBe(8); expect(Checks.toSee(3, 1.5)).toBe(32);
});

test('pairs, by hand', () => {
	expect(Checks.hard(1, 1.2)).toBeCloseTo(9.0909, 3); expect(Checks.cv([[1, 2], [3, 3]])).toBeCloseTo(33.3333, 3);
	// One pair: CV is its SD over its mean. 1 and 2: 0.7071 / 1.5
	expect(Checks.cv([[1, 2]])).toBeCloseTo(47.1405, 3); const one = Checks.pairs([[1, 2], [3, 3], [0.01, 0.03]], 0.05); expect(one.count).toBe(2); expect(one.left).toBe(1); expect(one.means).toEqual([2, 2.5]); expect(one.lean).toBeCloseTo(0.25, 9);
	expect(Checks.pairs(Array.from({ length: 40 }, (_, i) => [1, i < 32 ? 1.1 : 0.9])).isLean).toBe(true); expect(Checks.pairs(Array.from({ length: 40 }, (_, i) => [1, i < 22 ? 1.1 : 0.9])).isLean).toBe(false); expect(Checks.percentile([1, 2, 3, 4, 5], 90)).toBeCloseTo(4.6, 9);
	expect(Checks.stages({ field: 30, coarse: 18, pulp: 8 }).parts.map(part => Number(part.toFixed(4)))).toEqual([0.64, 0.2889, 0.0711]);
});

test('two labs', () => {
	// x 1 to 5, y as below: both means and SDs by hand give slope 1.1216 and start −0.0648
	const one = Checks.line([[1, 1.1], [2, 2.1], [3, 3.4], [4, 4.3], [5, 5.6]]); expect(one.slope).toBeCloseTo(Math.sqrt(12.58 / 10), 3); expect(one.start).toBeCloseTo(3.3 - one.slope * 3, 9); expect(one.offSlope).toBeCloseTo(one.slope * Math.sqrt((1 - one.r ** 2) / 5), 9);
	const same = Checks.line(Array.from({ length: 20 }, (_, i) => [i + 1, (i + 1) * 1.1])); expect(same.slope).toBeCloseTo(1.1, 9); expect(same.start).toBeCloseTo(0, 9); expect(same.isLean).toBe(true); expect(Checks.line([[1, 1], [1, 1], [1, 1]])).toBe(null);
});

test('what to run again', () => {
	const list = Array.from({ length: 20 }, (_, i) => ({ id: String(i), kind: { 2: 'S', 9: 'S', 15: 'S', 5: 'B', 17: 'B' }[i] ?? '', value: { 2: 10, 9: 14, 15: 10.5 }[i] ?? 0.001 })), one = Checks.batch(list, { value: 10, sd: 1, limit: 0.05 }); expect(one.bad).toEqual([9]); expect(one.again).toEqual([3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14]); expect(one.checks).toBe(5);
	list[9].value = 10; list[5].value = 0.3; const two = Checks.batch(list, { value: 10, sd: 1, limit: 0.05 }); expect(two.bad).toEqual([5]); expect(two.again[0]).toBe(0); expect(two.again.at(-1)).toBe(16);
});

test('Gy’s formula, by hand', () => {
	// 2 mm rock, 0.1 mm gold, 2 g/t, 1,000 g from 5,000. c = 16 / 0.000002 = 8,000,000. l = 0.05^1.5 = 0.0111803. d³ = 0.008
	// 0.5 × 0.25 × 8,000,000 × 0.0111803 × 0.008 = 89.443. × (1/1000 − 1/5000) = 0.071554. √ = 26.75%
	expect(Checks.gy({ size: 2, grain: 0.1, from: 5000, take: 1000, grade: 2 })).toBeCloseTo(26.7496, 3); expect(Checks.gy({ size: 2, grain: 0.1, from: 500, take: 500, grade: 2 })).toBe(0);
	const far = take => Checks.gy({ size: 2, grain: 0.1, from: 1e9, take, grade: 2 }); expect(far(250) / far(1000)).toBeCloseTo(2, 4); const { each, all } = Checks.protocol([{ size: 2, from: 4000, take: 250 }, { size: 0.1, from: 250, take: 30 }], { grain: 0.1, grade: 2 }); expect(all).toBeCloseTo(Math.hypot(...each), 9);
});

test('screen assays, plans and tables', () => {
	// 2 mg, and 980 g at 1.6 g/t is 1.568 mg: 3.568 mg in 1,000 g
	const one = Checks.screen({ coarse: 2, over: 20, under: 980, fines: [1.5, 1.7] }); expect(one.grade).toBeCloseTo(3.568, 9); expect(one.share).toBeCloseTo(56.0538, 3); expect(one.top).toBeCloseTo(100, 9);
	const plan = Checks.plan({ samples: 1000, standard: 20, blank: 20, field: 20, coarse: 40, pulp: 40, umpire: 5, price: 45, crm: 15 }); expect(plan.checks).toBe(250); expect(plan.sent).toBe(1200); expect(plan.cost).toBe(250 * 45 + 50 * 15); const group = Checks.layout({ size: 40, standard: 2, blank: 2, field: 1, coarse: 1 }); expect(group.length).toBe(40); expect(group.filter(Boolean).sort()).toEqual(['B', 'B', 'D', 'D', 'S', 'S']);
	const row = (line, from, to, id, grade = 1, hole = 'A') => ({ line, hole, from, to, id, grade }), kinds = (rows, depths) => Checks.table(rows, depths).found.map(({ kind }) => kind); expect(kinds([row(1, 0, 1, 'a'), row(2, 1, 2, 'b')])).toEqual([]); expect(kinds([row(1, 0, 1, 'a'), row(2, 1.5, 2, 'b')])).toEqual(['gap']); expect(kinds([row(1, 0, 1, 'a'), row(2, 0.5, 2, 'a')])).toEqual(['twice', 'over']); expect(kinds([row(1, 2, 1, 'a')])).toEqual(['back']); expect(kinds([row(1, 0, 9, 'a', null)], { A: 5 })).toEqual(['deep', 'none']); expect(kinds([row(1, 0, 1, 'a', -9), row(2, 0, 1, 'b', 1, 'B')])).toEqual(['minus']);
});

test('every word has a meaning and a note, once', () => {
	const { TERMS } = Protocols; expect(TERMS.length).toBeGreaterThan(40); expect(new Set(TERMS.map(({ id }) => id)).size).toBe(TERMS.length);
	for (const { name, means, note } of TERMS) { expect(means.length, name).toBeGreaterThan(12); expect(means.endsWith('.'), name).toBe(false); expect(note, name).toMatch(/[.?)”]$/); }
});

test('the tools answer', async ({ page }) => {
	const answer = page.locator('#tool-answer'), fill = () => page.getByRole('button', { name: 'Fill in an example' }).click(); await page.goto('./');
	await tool(page, 'plan'); await type(page, { 'plan-samples': '1,000', 'plan-price': '45' }); await expect(answer).toContainText('250 checks'); await type(page, { 'plan-standard': '60' }); await expect(answer).toContainText('no standard');
	await tool(page, 'standard'); await fill(); await expect(answer).toContainText('3 of 12 fail'); await expect(answer).toContainText('“Low”'); await type(page, { 'standard-rows': '2.5\nabc' }); await expect(answer).toContainText('isn’t a number');
	await tool(page, 'blank'); await fill(); await expect(answer).toContainText('2 of 6 fail'); await expect(answer).toContainText('0.39%'); await type(page, { 'blank-rows': '<0.005\n0.004' }); await expect(answer).toContainText('All 2 pass');
	await tool(page, 'pairs'); await fill(); await expect(answer).toContainText('1 left out'); await pick(page, 'pairs-kind', 'pulp'); await expect(answer).toContainText('pulp pairs');
	await tool(page, 'labs'); await fill(); await expect(answer).toContainText('higher'); await expect(answer).toContainText('grows with the grade');
	await tool(page, 'batch'); await fill(); await expect(answer).toContainText('1017 (standard, 2.84) fails'); await expect(answer).toContainText('1007 to 1011'); await type(page, { 'batch-rows': '1 - 0.3\n2 - 0.4' }); await expect(answer).toContainText('no standards or blanks');
	await tool(page, 'fail'); await page.locator('#box-fail-what').selectOption('blank'); await expect(answer).toContainText('just before it');
	await tool(page, 'protocol'); await fill(); await expect(answer).toContainText('About ±'); await type(page, { 'protocol-split': '5000' }); await expect(answer).toContainText('more than the sample weighs');
	await tool(page, 'stages'); await type(page, { 'stages-field': '30', 'stages-coarse': '18', 'stages-pulp': '8' }); await expect(answer).toContainText('64%');
	await tool(page, 'screen'); await type(page, { 'screen-coarse': '2', 'screen-over': '20', 'screen-under': '980', 'screen-fines': '1.5 1.7' }); await expect(answer).toContainText('3.57 g/t');
	await tool(page, 'table'); await fill(); await expect(answer).toContainText('0.5 m is missing'); await expect(answer).toContainText('also on line 3'); await expect(answer).toContainText('past the end');
	await tool(page, 'write'); await fill(); await expect(answer).toContainText('34 certified reference materials, 32 blanks and 30 field duplicates with 640 samples (15%)'); await expect(answer).toContainText('1 of 34 reference materials'); await type(page, { 'write-bad-standards': '50' }); await expect(answer).toContainText('More failed than went in');
});
