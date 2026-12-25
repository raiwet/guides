// The Resource Estimation Guide's tests
import { test, expect } from './.site/tests/kit/common.mjs';
import { load, guideTests, tool, type, pick } from './.site/tests/kit/guide.mjs';

const DOCS = '../docs/resource-estimation';
const made = await load(['estimate', 'resources', 'figures', 'practice', 'explorers', 'lessons'], 'Estimate, Resources, Figures, Practice, Explorers, Lessons', DOCS), { Estimate: E, Resources } = made;
const TOOLS = ['size', 'composite', 'cap', 'cluster', 'variogram', 'krige', 'spacing', 'cutoff', 'curve', 'match', 'review', 'terms'];
guideTests({ name: 'Resource Estimation Guide', docs: DOCS, made, tools: TOOLS, examples: TOOLS.filter(name => !['review', 'terms'].includes(name)) });

// Seven samples around one point: chapters 11 and 12 of Isaaks and Srivastava, An Introduction to Applied Geostatistics (1989)
const SEVEN = [[61, 139, 477], [63, 140, 696], [64, 129, 227], [68, 128, 646], [71, 140, 606], [73, 141, 791], [75, 128, 783]].map(([x, y, grade]) => ({ x, y, grade })), SPOT = { x: 65, y: 137 };
test('kriging and inverse distance match a textbook’s worked example', () => {
	const one = E.krige(SEVEN, SPOT, { nugget: 0, sill: 10, range: 10, shape: 'curve' }); [0.173, 0.318, 0.129, 0.086, 0.151, 0.057, 0.086].forEach((weight, i) => expect(one.weights[i], `sample ${i + 1}`).toBeCloseTo(weight, 3));
	expect(one.grade).toBeCloseTo(592.7, 1); expect(one.variance).toBeCloseTo(8.96, 2); expect(E.inverse(SEVEN, SPOT, 1).grade).toBeCloseTo(594, 0); expect(E.nearest(SEVEN, SPOT).sample.grade).toBe(696);
});

test('kriging behaves as it should', () => {
	const model = { nugget: 0.3, sill: 1, range: 20, across: 8, turn: 40 };
	expect(E.krige(SEVEN, { x: 63, y: 140 }, { ...model }).grade, 'at a sample, it gives that sample').toBeCloseTo(696, 6); expect(E.krige(SEVEN, { x: 63, y: 140 }, model).variance).toBeCloseTo(0, 6);
	expect(E.sum(E.krige(SEVEN, SPOT, model, { wide: 5, tall: 5 }).weights)).toBeCloseTo(1, 9); for (const weight of E.krige(SEVEN, SPOT, { nugget: 1, sill: 1, range: 20 }).weights) expect(weight, 'all nugget').toBeCloseTo(1 / 7, 9);
	expect(E.krige(SEVEN, SPOT, model, { wide: 6, tall: 6 }).variance, 'a block is surer than a point').toBeLessThan(E.krige(SEVEN, SPOT, model).variance); expect(E.krige([...SEVEN, { ...SEVEN[0] }], SPOT, model), 'two in one place').toBe(null);
	// Turned to point east, 10 m east is 10 m, and 10 m north counts as 10 × 20 ÷ 8
	const east = { range: 20, across: 8, turn: 90 }; expect(E.apart({ x: 0, y: 0 }, { x: 10, y: 0 }, east)).toBeCloseTo(10, 9); expect(E.apart({ x: 0, y: 0 }, { x: 0, y: 10 }, east)).toBeCloseTo(25, 9);
});

test('composites, caps and crowded holes, by hand', () => {
	const rows = [{ from: 0, to: 0.5, grade: 10 }, { from: 0.5, to: 2, grade: 2 }, { from: 2, to: 3, grade: 1 }, { from: 4, to: 4.5, grade: 3 }], { made: list, dropped } = E.composite(rows, 2);
	expect(list.map(({ grade }) => grade)).toEqual([4, 1]); expect(list[1].cover).toBe(0.5); expect(dropped.length).toBe(1); expect(E.average(rows.slice(0, 3))).toBeCloseTo(3, 9);
	const cut = E.cap([1, 2, 3, 94], 14); expect(cut.after.mean).toBe(5); expect(cut.many).toBe(1); expect(cut.lost).toBeCloseTo(0.8, 9); expect(E.richest([...Array(9).fill(1), 91]).top).toBeCloseTo(0.91, 9);
	const even = [[5, 5], [15, 5], [5, 15], [15, 15]].map(([x, y]) => ({ x, y, grade: x })); expect(E.decluster(even, 10).mean).toBeCloseTo(10, 6);
	const crowd = [{ x: 0, y: 0, grade: 10 }, { x: 0.001, y: 0, grade: 10 }, { x: 0, y: 0.001, grade: 10 }, { x: 100, y: 100, grade: 2 }]; expect(E.decluster(crowd, 10).mean).toBeCloseTo(6, 2);
});

test('variograms, by hand', () => {
	const line = [1, 3, 2, 6].map((grade, i) => ({ x: i, y: 0, grade })), bins = E.pairs(line, { lag: 1, many: 3 }); expect(bins.map(({ count }) => count)).toEqual([3, 2, 1]); expect(bins[0].gamma).toBeCloseTo((4 + 1 + 16) / 6, 9); expect(bins[1].gamma).toBeCloseTo((1 + 9) / 4, 9); expect(E.pairs(line, { lag: 1, many: 3, turn: 0 })).toEqual([]); expect(E.pairs(line, { lag: 1, many: 3, turn: 90 }).length).toBe(3);
	const model = { nugget: 2, sill: 10, range: 100 }; expect(E.gamma(0, model)).toBe(0); expect(E.gamma(50, model)).toBeCloseTo(2 + 8 * 0.6875, 9); expect(E.gamma(100, model)).toBe(10); expect(E.gamma(500, model)).toBe(10); expect(E.gamma(100, { ...model, shape: 'curve' })).toBeCloseTo(2 + 8 * 0.9502, 3);
	const found = E.fit(Array.from({ length: 12 }, (_, i) => ({ far: (i + 1) * 10, gamma: E.gamma((i + 1) * 10, { nugget: 0.3, sill: 1, range: 75 }), count: 50 })), 1); expect(found.nugget).toBeCloseTo(0.3, 6); expect(found.sill).toBeCloseTo(1, 6); expect(found.range).toBeCloseTo(75, 0);
});

test('tonnes, cut-offs, dilution and curves, by hand', () => {
	expect(E.tonnes({ long: 100, wide: 50, thick: 2, density: 3 })).toBe(30000); expect(E.ounces(1e6, 1)).toBeCloseTo(32150.7, 0); expect(E.pounds(1e6, 1)).toBeCloseTo(22046200, 0);
	const gold = E.cutoff({ price: 3110.35, recovery: 90, milling: 18, mining: 9 }); expect(gold.worth).toBeCloseTo(90, 6); expect(gold.marginal).toBeCloseTo(0.2, 6); expect(gold.full).toBeCloseTo(0.3, 6); expect(E.cutoff({ price: 4, metal: 'lb', recovery: 100, milling: 22.0462 }).marginal).toBeCloseTo(0.25, 6);
	const mill = E.diluted({ many: 100, grade: 6, extra: 20, lost: 10 }); expect(mill.many).toBeCloseTo(108, 9); expect(mill.grade).toBeCloseTo(5, 9); expect(mill.metal).toBeCloseTo(0.9, 9);
	// Lognormal, average 1, CV 1: above 1, the share of tonnes is N(−0.4163), and of metal N(+0.4163)
	const one = E.above({ mean: 1, cv: 1, cut: 1 }); expect(one.tonnes).toBeCloseTo(0.3386, 3); expect(one.metal).toBeCloseTo(0.6614, 3); expect(one.grade).toBeCloseTo(0.6614 / 0.3386, 2); expect(E.normal(1.96)).toBeCloseTo(0.975, 4);
	for (const cv of [0.4, 1, 2]) { let last = null; for (let cut = 0; cut < 3; cut += 0.1) { const now = E.above({ mean: 1, cv, cut }); if (last) { expect(now.metal).toBeLessThanOrEqual(last.metal + 1e-9); expect(now.tonnes).toBeLessThanOrEqual(last.tonnes + 1e-9); if (now.tonnes > 1e-6) expect(now.grade).toBeGreaterThanOrEqual(cut - 1e-6); } last = now; } }
	expect(E.evened({ wide: 0, tall: 0 }, { nugget: 0, sill: 1, range: 50 })).toBeCloseTo(0, 6); expect(E.evened({ wide: 60, tall: 60 }, { nugget: 0.2, sill: 1, range: 50 })).toBeGreaterThan(E.evened({ wide: 10, tall: 10 }, { nugget: 0.2, sill: 1, range: 50 }));
});

test('the made-up deposit is what the lessons say it is', () => {
	const ore = E.blocks().filter(block => block.ore), spread = (list, by) => E.stats(list.map(block => block[by])); let last = 0;
	for (const gap of [100, 50, 25]) { const all = E.estimate({ gap }).filter(block => block.ore), now = spread(all, 'grade').spread; expect(now, `${gap} m: smoother than the rock`).toBeLessThan(spread(all, 'real').spread); expect(now, `${gap} m`).toBeGreaterThan(last); last = now; expect(spread(all, 'grade').mean / spread(all, 'real').mean, `${gap} m: the average holds up`).toBeGreaterThan(0.85); expect(spread(all, 'grade').mean / spread(all, 'real').mean).toBeLessThan(1.18); }
	expect(ore.length).toBeGreaterThan(150); const near = turn => E.pairs(E.truth().filter(spot => spot.ore).map(({ x, y, score }) => ({ x, y, grade: score })), { lag: 20, many: 2, turn, open: 3 })[1].gamma; expect(near(90), 'alike along the layer').toBeLessThan(near(0));
	// The pit: walls no steeper than 45°, never a loss, and a better price never makes it smaller
	const all = E.estimate({ gap: 50 }); let before = E.pit(all, { price: 1500, mining: 9, milling: 50 }); for (const price of [2000, 3000, 4500]) { const now = E.pit(all, { price, mining: 9, milling: 50 }); expect(now.made).toBeGreaterThanOrEqual(before.made); now.deep.forEach((deep, i) => { expect(deep, `${price}`).toBeGreaterThanOrEqual(before.deep[i]); if (i) expect(Math.abs(deep - now.deep[i - 1])).toBeLessThanOrEqual(1); }); expect(now.deep[0]).toBeLessThanOrEqual(1); before = now; }
	expect(E.pit(all, { price: 100 }).made).toBe(0);
});

// The sum of what's in the pit has to be what the search said it made, and no other pit tried does better
test('the pit is the best one', () => {
	const all = E.estimate({ gap: 100 }), deal = { price: 2400, recovery: 90, mining: 9, milling: 50 }, one = E.pit(all, deal), worth = deal.price / E.OUNCE * 0.9, made = deep => E.sum(all.filter(({ i, j }) => j < deep[i]).map(({ grade, size }) => size * size * E.DENSITY * (Math.max(0, grade * worth - deal.milling) - deal.mining)));
	expect(made(one.deep)).toBeCloseTo(one.made, 0); for (let from = 0; from < 40; from += 3) for (let to = from + 3; to <= 40; to += 3) for (let most = 1; most <= 14; most++) { const deep = one.deep.map((_, i) => i < from || i >= to ? 0 : Math.min(most, i - from + 1, to - i)); expect(made(deep)).toBeLessThanOrEqual(one.made + 1); }
});

test('more holes mean less doubt', () => {
	const at = gap => E.spacing({ gap, wide: 60, long: 60, cv: 1, model: { nugget: 0.25, range: 130 } }); expect(at(25).quarter).toBeLessThan(at(50).quarter); expect(at(50).quarter).toBeLessThan(at(100).quarter); expect(at(50).year).toBeCloseTo(at(50).quarter / 2, 9);
});

test('every word has a meaning and a note, once', () => {
	const { TERMS } = Resources; expect(TERMS.length).toBeGreaterThan(45); expect(new Set(TERMS.map(({ id }) => id)).size).toBe(TERMS.length); for (const { name, means, note } of TERMS) { expect(means.length, name).toBeGreaterThan(12); expect(means.endsWith('.'), name).toBe(false); expect(note, name).toMatch(/[.?)”]$/); }
});

test('the tools answer', async ({ page }) => {
	const answer = page.locator('#tool-answer'); await page.goto('./');
	await tool(page, 'size'); await type(page, { 'size-long': '1,000', 'size-wide': '100', 'size-thick': '10', 'size-density': '3', 'size-grade': '3.11035' }); await expect(answer).toContainText('300,000 ounces'); await pick(page, 'size-from', 'tonnes'); await type(page, { 'size-tonnes': '2,000,000', 'size-grade': '1' }); await pick(page, 'size-unit', 'percent'); await expect(answer).toContainText('20,000 tonnes of metal');
	await tool(page, 'composite'); await type(page, { 'composite-rows': 'from, to, au\n0 0.5 10\n0.5 2 2\n2 4 1', 'composite-long': '2' }); await expect(answer).toContainText('2 composites'); await type(page, { 'composite-rows': '0 2 1\n1 3 1' }); await expect(answer).toContainText('before the one above it ends'); await type(page, { 'composite-rows': '0 2 1\nsoft clay' }); await expect(answer).toContainText('can’t be read');
	await tool(page, 'cap'); await page.getByRole('button', { name: 'Fill in an example' }).click(); await expect(answer).toContainText('Think about a cap'); await type(page, { 'cap-rows': '1 1 1 1 1 1 1 1 1 1 1 1', 'cap-limit': '' }); await expect(answer).toContainText('No strong case');
	await tool(page, 'cluster'); await page.getByRole('button', { name: 'Fill in an example' }).click(); await expect(answer).toContainText('too high');
	await tool(page, 'variogram'); await page.getByRole('button', { name: 'Fill in an example' }).click(); await expect(answer).toContainText('Range about'); await type(page, { 'variogram-nugget': '0.05', 'variogram-sill': '0.3', 'variogram-range': '12' }); await expect(answer).toContainText('Your curve'); await pick(page, 'variogram-kind', 'map'); await expect(page.locator('#box-variogram-map')).toBeVisible();
	await tool(page, 'krige'); await type(page, { 'krige-rows': SEVEN.map(({ x, y, grade }) => `${x} ${y} ${grade}`).join('\n'), 'krige-x': '63', 'krige-y': '140', 'krige-size': '0', 'krige-range': '10', 'krige-nugget': '0' }); await expect(answer.locator('.result')).toContainText('696'); await type(page, { 'krige-rows': '1 1 1\n1 1 2' }); await expect(answer).toContainText('in the same place');
	await tool(page, 'spacing'); await page.getByRole('button', { name: 'Fill in an example' }).click(); await expect(answer).toContainText('Nine times in ten');
	await tool(page, 'cutoff'); await type(page, { 'cutoff-price': '3,110.35', 'cutoff-back': '90', 'cutoff-paid': '100', 'cutoff-milling': '18', 'cutoff-mining': '9' }); await expect(answer.locator('.result')).toContainText('0.2 g/t'); await expect(answer).toContainText('0.3 g/t if it has to pay');
	await tool(page, 'match'); await type(page, { 'match-many': '100,000', 'match-grade': '2', 'match-mill': '115,000', 'match-got': '1.75' }); await expect(answer).toContainText('Extra waste');
	await tool(page, 'review'); await pick(page, 'review-held', 'no'); await pick(page, 'review-cut', 'no'); await expect(answer).toContainText('Don’t lean on it yet');
	await tool(page, 'terms'); await type(page, { 'terms-find': 'sill' }); await expect(answer).toContainText('levels off');
});
