// The Geologic Time Guide's tests
import { test, expect } from './.site/tests/kit/common.mjs';
import { load, guideTests, tool, type, pick } from './.site/tests/kit/guide.mjs';

const DOCS = '../docs/geologic-time';
const made = await load(['../../../assets/js/time', '../../../assets/js/cases', 'ages', 'sums', 'facts', 'places', 'figures', 'practice', 'explorers', 'lessons'], 'Time, Ages, Sums, Facts, Places, Figures, Practice, Explorers, Lessons', DOCS), { Time, Ages, Sums, Facts, Places } = made;
const TOOLS = ['name', 'compare', 'chart', 'shrink', 'spikes', 'clocks', 'here', 'unit', 'concordia', 'isochron', 'average', 'grains', 'carbon', 'depth', 'polarity', 'cases', 'terms'];
guideTests({ name: 'Geologic Time Guide', docs: DOCS, made, tools: TOOLS, examples: TOOLS.filter(name => !['chart', 'spikes', 'cases', 'terms'].includes(name)) });

test('the chart has no holes: each piece ends where the next one starts, and they fit inside each other', () => {
	for (const [name, list, end] of [['EONS', Time.EONS, 0], ['ERAS', Time.ERAS, 0], ['PERIODS', Time.PERIODS, 0], ['STAGES', Time.STAGES, 0]]) list.forEach(({ from, to }, i) => { expect(from, name).toBeGreaterThan(to); expect(to, `${name} ${i}`).toBe(list[i + 1]?.from ?? end); });
	const starts = new Set(Time.STAGES.map(({ from }) => from)); for (const { name, from } of Time.PERIODS.slice(-12)) expect(starts.has(from), name).toBe(true);
	for (const { name, from, to, period } of Time.STAGES) { const whole = Time.PERIODS.find(one => one.name === period); expect(from <= whole.from && to >= whole.to, name).toBe(true); }
	expect(Time.STAGES.length).toBe(102);
	expect(Ages.STORIES.every(({ from }) => from > 0)).toBe(true); expect(Ages.STORIES.map(({ name }) => name)).toEqual(Time.PERIODS.slice(-12).map(({ name }) => name));
});

test('ages get the right names', () => {
	for (const [at, period, stage] of [[66.5, 'Cretaceous', 'Maastrichtian'], [65, 'Paleogene', 'Danian'], [386, 'Devonian', 'Givetian'], [359, 'Devonian', 'Famennian'], [102, 'Cretaceous', 'Albian'], [260, 'Permian', 'Capitanian'], [0.5, 'Quaternary', 'Chibanian'], [0, 'Quaternary', 'Meghalayan'], [530, 'Cambrian', 'Fortunian']]) expect(Time.where(at), String(at)).toMatchObject({ period, stage });
	expect(Time.where(1700)).toMatchObject({ eon: 'Proterozoic', era: 'Paleoproterozoic', period: 'Statherian', stage: null }); expect(Time.where(4500)).toMatchObject({ eon: 'Hadean', era: null });
});

test('by hand: dates, magnets and gaps', () => {
	expect(Ages.apart(66.05, 0.1, 66, 0.1)).toBeCloseTo(0.707, 3); expect(Ages.apart(100, 6, 90, 8)).toBeCloseTo(2, 9);
	expect(Ages.isNormal(0.1)).toBe(true); expect(Ages.isNormal(0.8)).toBe(false); expect(Ages.isNormal(1.0)).toBe(true); expect(Ages.isNormal(2)).toBe(false); expect(Ages.isNormal(3)).toBe(true); expect(Ages.isNormal(3.1)).toBe(false);
	expect(Ages.here(386).map(({ name }) => name)).toEqual(['Prairie Evaporite']); expect(Ages.here(300)).toEqual([]);
	Ages.HERE.forEach(({ name, from, to }, i, all) => { expect(from, name).toBeGreaterThan(to); if (i) expect(all[i - 1].to, name).toBeGreaterThanOrEqual(from); });
});

test('the tools answer', async ({ page }) => {
	const answer = page.locator('#tool-answer');
	await page.goto('./'); await tool(page, 'name'); await type(page, { 'name-at': 66.5 }); await expect(answer).toContainText('Late Cretaceous'); await expect(answer).toContainText('Frenchman'); await type(page, { 'name-at': 5000 }); await expect(answer).toContainText('0 to 4,567'); await type(page, { 'name-at': 0 }); await expect(answer).toContainText('Meghalayan');
	await tool(page, 'compare'); await type(page, { 'compare-one': 150, 'compare-two': 67 }); await expect(answer).toContainText('83 million years apart'); await expect(answer).toContainText('closer in time to us'); await type(page, { 'compare-one': '66.05', 'compare-plus': '0.1', 'compare-two': '65.6', 'compare-more': '0.1' }); await expect(answer).toContainText('different ages');
	await tool(page, 'chart'); await expect(answer).toContainText('538.8 to 486.85'); await page.selectOption('#box-chart', 'Cretaceous'); await expect(answer).toContainText('Maastrichtian'); await pick(page, 'chart-as', 'scale'); await expect(answer).toContainText('Chalk');
	await tool(page, 'shrink'); await type(page, { 'shrink-long': 100 }); await expect(answer.locator('tr', { hasText: 'The asteroid' })).toContainText('1.45 m');
	await tool(page, 'spikes'); await expect(answer).toContainText('Fortune Head'); await page.selectOption('#box-spikes', 'Cretaceous'); await expect(answer).toContainText('Not agreed yet');
	await tool(page, 'clocks'); await type(page, { 'clocks-at': 0.03 }); await expect(answer.locator('.result')).toContainText('Carbon');
	await tool(page, 'here'); await expect(answer).toContainText('potash'); await page.selectOption('#box-here', ''); await type(page, { 'here-at': 300 }); await expect(answer).toContainText('A gap'); await expect(answer).toContainText('About 98 million years');
});

// 0.33243 and 5.1842 are the usual table values at 1,850 Ma. 207/206 is 0.0463 for lead made today
test('uranium and lead agree with published ratios, and undo themselves', () => {
	const at = Sums.concordia(1850); expect(at.slow).toBeCloseTo(0.3324, 4); expect(at.fast).toBeCloseTo(5.184, 3); expect(Sums.leadRatio(0)).toBeCloseTo(0.04607, 4); expect(Sums.leadRatio(1850)).toBeCloseTo(0.1131, 3);
	for (const age of [75, 500, 1850, 2700, 4030]) { const { one, two, three, off } = Sums.crystal(Sums.concordia(age)); expect(one).toBeCloseTo(age, 6); expect(two).toBeCloseTo(age, 6); expect(three).toBeCloseTo(age, 3); expect(Math.abs(off)).toBeLessThan(0.001); }
	const grains = [0.03, 0.1, 0.22, 0.4].map(share => Sums.leaked({ made: 1851, lost: 101, share })), found = Sums.crossings(Sums.fit(grains.map(({ fast, slow }) => [fast, slow]))); expect(found.length).toBe(2); expect(found[0]).toBeCloseTo(101, 3); expect(found[1]).toBeCloseTo(1851, 3);
	expect(Sums.crystal(Sums.leaked({ made: 1850, lost: 0, share: 0.4 })).three).toBeCloseTo(1850, 3);  // lead lost today doesn't change it
});

test('isochrons, averages and sand grains, by hand', () => {
	for (const id of ['rubidium', 'samarium', 'rhenium']) expect(Sums.fromSlope(id, Sums.slopeAt(id, 1850))).toBeCloseTo(1850, 6); expect(Sums.slopeAt('rubidium', 1850)).toBeCloseTo(0.02618, 4);
	const same = Sums.average([{ at: 100, plus: 2 }, { at: 100, plus: 2 }, { at: 100, plus: 2 }, { at: 100, plus: 2 }]); expect(same).toMatchObject({ at: 100, plus: 1, spread: 0 });
	const two = Sums.average([{ at: 100, plus: 2 }, { at: 102, plus: 2 }]); expect(two.at).toBe(101); expect(two.spread).toBeCloseTo(2, 9); expect(two.plus).toBeCloseTo(Math.SQRT2, 9); expect(Sums.average([{ at: 100, plus: 1 }, { at: 110, plus: 1 }]).isScattered).toBe(true);
	const { youngest, group, cluster } = Sums.grains([[90, 1], [100, 3], [101, 3], [102, 3], [500, 5]].map(([at, plus]) => ({ at, plus }))); expect(youngest.at).toBe(90); expect(group.length).toBe(3); expect(cluster.at).toBeCloseTo(101, 9);  // the lone young one doesn't count
	expect(Sums.grains([[90, 1], [100, 1], [110, 1]].map(([at, plus]) => ({ at, plus }))).group).toBe(null);
});

test('carbon-14, age models and magnetism, by hand', () => {
	expect(Sums.carbonAge(0.5)).toBeCloseTo(5568, 0); expect(Sums.carbonLeft(Sums.carbonAge(0.2))).toBeCloseTo(0.2, 9); expect(Sums.mixedCarbon(1e6, 0.01)).toBeCloseTo(36993, 0);
	const levels = [{ height: 0, at: 80, plus: 0.2 }, { height: 100, at: 78, plus: 0.2 }], made = Sums.between(levels, 25); expect(made).toMatchObject({ at: 79.5, isInside: true, isFlipped: false }); expect(made.rate).toBe(50); expect(made.plus).toBeCloseTo(0.2 * Math.hypot(0.75, 0.25), 9); expect(Sums.between(levels, 150)).toMatchObject({ at: 77, isInside: false }); expect(Sums.between([{ height: 0, at: 78, plus: 0 }, { height: 10, at: 80, plus: 0 }], 5).isFlipped).toBe(true);
	for (let at = 0.005; at < 5.2; at += 0.01) { const { big, short } = Sums.chron(at); expect((short ?? big).isNormal, String(at)).toBe(Ages.isNormal(at)); }  // the names match the drawing
	expect(Sums.chron(1.02).short.name).toBe('Jaramillo'); expect(Sums.chron(100).still.name).toContain('Cretaceous');
});

test('Canada and the world, and the glossary', async ({ page }) => {
	for (const region of ['Saskatchewan', 'Canada', 'World']) expect(Places.all.filter(one => one.region === region).length, region).toBeGreaterThan(5);
	expect(new Set(Facts.TERMS.map(({ name }) => name)).size).toBe(Facts.TERMS.length);
	const answer = page.locator('#tool-answer'); await page.goto('./'); await tool(page, 'cases'); await type(page, { 'cases-find': 'siccar' }); await expect(answer).toContainText('1 place'); await tool(page, 'terms'); await type(page, { 'terms-find': 'isochron' }); await expect(answer.locator('h3').first()).toHaveText('Isochron');
});

test('the newer tools answer, and say what’s wrong with what’s typed', async ({ page }) => {
	const answer = page.locator('#tool-answer'), result = page.locator('#tool-answer .result').first(); await page.goto('./');
	await tool(page, 'unit'); await type(page, { unit: 'Upper Albian' }); await expect(result).toHaveText('Albian'); await expect(answer).toContainText('113.2 to 100.5'); await expect(answer).toContainText('Viking'); await type(page, { unit: 'Helik' }); await expect(result).toHaveText('Helikian'); await type(page, { unit: 'zzz' }); await expect(answer).toContainText('No name here');
	await tool(page, 'concordia'); await type(page, { concordia: '5.1842, 0.33243' }); await expect(result).toHaveText('1,850 Ma'); await expect(answer).toContainText('agree'); await type(page, { concordia: '0.33, 5.18' }); await expect(answer).toContainText('older than the Earth'); await type(page, { concordia: 'Grain, a, b\nG1, 5, x' }); await expect(answer).toContainText('Line 2 can’t be read');
	await tool(page, 'isochron'); await type(page, { isochron: '0, 0.7\n1, 0.72618\n2, 0.75237' }); await expect(result).toContainText('1,850'); await type(page, { isochron: '0, 0.7\n1, 0.72' }); await expect(answer).toContainText('Three samples or more');
	await tool(page, 'average'); await type(page, { average: '100, 2\n100, 2\n100, 2\n100, 2' }); await expect(result).toHaveText('100 ± 1 Ma'); await type(page, { average: 'A, 100, 1\nB, 110, 1' }); await expect(answer).toContainText('scatter more than they should');
	await tool(page, 'grains'); await type(page, { grains: '100, 3\n101 ± 3\n102, 3\n500, 5' }); await expect(result).toHaveText('No older than about 101 Ma');
	await tool(page, 'carbon'); await type(page, { 'carbon-left': 50 }); await expect(result).toHaveText('5,570 years BP'); await type(page, { 'carbon-left': 1, 'carbon-fresh': 1 }); await expect(answer).toContainText('It could be any age'); await type(page, { 'carbon-age': 500 }); await expect(answer).toContainText('Just one of them');
	await tool(page, 'depth'); await type(page, { depth: 'Low, 0, 80, 0.2\nHigh, 100, 78, 0.2', 'depth-at': 25 }); await expect(result).toContainText('79.5'); await type(page, { depth: 'Low, 0, 78, 0.2\nHigh, 100, 80, 0.2' }); await expect(answer).toContainText('older than lower ones'); await pick(page, 'depth-as', 'down'); await expect(result).toContainText('78.5'); await expect(answer).not.toContainText('older than lower ones');
	await tool(page, 'polarity'); await type(page, { polarity: 1.02 }); await expect(result).toHaveText('Normal, as it is now'); await expect(answer).toContainText('Jaramillo'); await type(page, { polarity: 1.5 }); await expect(result).toHaveText('Flipped'); await type(page, { polarity: 200 }); await expect(result).toHaveText('Not listed here');
});
