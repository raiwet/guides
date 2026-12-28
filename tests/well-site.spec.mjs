// The Well-Site Guide's tests
import { test, expect } from './.site/tests/kit/common.mjs';
import { load, guideTests, tool, type, pick } from './.site/tests/kit/guide.mjs';

const DOCS = '../docs/well-site';
const made = await load(['../../../assets/js/rocks', '../../../assets/js/cases', 'wellsite', 'drilling', 'sums', 'facts', 'places', 'figures', 'questions', 'practice', 'explorers', 'lessons'], 'Rocks, Cases, Wellsite, Drilling, Sums, Facts, Places, Figures, Questions, Practice, Explorers, Lessons', DOCS), { Wellsite, Drilling, Sums, Facts, Practice, Lessons } = made;
const TOOLS = ['write', 'read', 'lag', 'when', 'tops', 'survey', 'land', 'steer', 'gas', 'pressure', 'tally', 'carbide', 'exponent', 'normal', 'dips', 'horner', 'waiting', 'cases', 'terms'];
guideTests({ name: 'Well-Site Guide', docs: DOCS, made, tools: TOOLS, examples: TOOLS.slice(1, -2) });

test('lag, by hand', () => {
	// A 200 mm hole and 100 mm pipe: pi/4 × (0.04 − 0.01) = 0.023562 m³ a metre. 1,000 m of it at 2 m³/min
	const one = Drilling.lag({ sections: [{ hole: 200, pipe: 100, long: 1000 }], pump: 2, stroke: 0.02, rate: 30 });
	expect(one.volume).toBeCloseTo(23.5619, 4); expect(one.minutes).toBeCloseTo(11.781, 3); expect(one.strokes).toBeCloseTo(1178.097, 3); expect(one.ahead).toBeCloseTo(5.8905, 4);
});

test('surveys agree with a perfect curve, and a perfect straight line', () => {
	// 10 degrees for each 30 m from straight down to flat is a quarter circle: radius 171.887 m, after 270 m
	const rows = Array.from({ length: 10 }, (_, i) => [1000 + i * 30, i * 10, 90]), made = Drilling.survey(rows), end = made.at(-1);
	expect(end.down).toBeCloseTo(1171.887, 3); expect(end.out).toBeCloseTo(171.887, 3); expect(end.east).toBeCloseTo(171.887, 3); expect(end.north).toBeCloseTo(0, 9); expect(end.bend).toBeCloseTo(10, 9);
	const line = Drilling.survey([[0, 60, 0], [100, 60, 0]]); expect(line[1].down).toBeCloseTo(50, 9); expect(line[1].north).toBeCloseTo(86.6025, 4);
	// Turning only: 90 degrees of turn while flat, over 90 m, is a quarter circle on its side
	const turn = Drilling.survey([[0, 90, 0], [90, 90, 90]], 0); expect(turn[1].down).toBeCloseTo(0, 9); expect(turn[1].north).toBeCloseTo(57.2958, 4); expect(turn[1].east).toBeCloseTo(57.2958, 4); expect(turn[1].bend).toBeCloseTo(30, 9);
});

test('landing and steering, by hand', () => {
	const one = Drilling.bend(0, 90, 10); expect(one.radius).toBeCloseTo(171.887, 3); expect(one.long).toBeCloseTo(270, 9); expect(one.down).toBeCloseTo(171.887, 3); expect(one.out).toBeCloseTo(171.887, 3);
	expect(Drilling.buildFor(60, 90, Drilling.bend(60, 90, 9).down)).toBeCloseTo(9, 9); expect(Drilling.bend(80, 90, 9).down).toBeCloseTo(2.9015, 4);
	expect(Drilling.drift(90, 0)).toBeCloseTo(0, 12); for (const dip of [-2, -0.5, 1, 3]) expect(Drilling.drift(90 - dip, dip), String(dip)).toBeCloseTo(0, 9);
	expect(Drilling.drift(89, 0)).toBeCloseTo(0.017452, 6); expect(Drilling.drift(90, 1)).toBeLessThan(0); expect(Drilling.dipOf(3.5, 400)).toBeCloseTo(0.5013, 4);
});

test('gas and pressure, by hand', () => {
	const oil = Drilling.gas([75, 10, 7, 5, 3]); expect(oil.wet).toBeCloseTo(25, 9); expect(oil.balance).toBeCloseTo(85 / 15, 9); expect(oil.character).toBeCloseTo(8 / 7, 9); expect(oil.first).toBeCloseTo(7.5, 9); expect(oil.says).toBe('Oil'); expect(oil.pixler).toBe('oil');
	expect(Drilling.gas([95, 4, 1, 0, 0]).says).toBe('Gas'); expect(Drilling.gas([95, 4, 1, 0, 0]).pixler).toBe('gas'); expect(Drilling.gas([99.8, 0.2, 0, 0, 0]).says).toBe('Very dry gas'); expect(Drilling.gas([40, 20, 20, 10, 10]).says).toContain('Heavy');
	expect(Drilling.push(1000, 1000)).toBeCloseTo(9810, 6); expect(Drilling.balance(9810, 1000)).toBeCloseTo(1000, 9);
});

test('the newer sums, by hand and against published examples', () => {
	// drillingformulas.com: 90 ft/h, 110 rpm, 20,000 lb, 8.5 in, mud 9 then 12 → 1.20, and 0.9 corrected
	const one = Sums.exponent({ rate: 90 / 3.28084, turns: 110, weight: 20000 / 2248.09, bit: 8.5 * 25.4, mud: 12, usual: 9 }); expect(one.d).toBeCloseTo(1.204, 3); expect(one.corrected).toBeCloseTo(0.903, 3);
	expect(Sums.eaton({ seen: 1.5, expected: 1.5 })).toBeCloseTo(10.1, 9); expect(Sums.eaton({ seen: 1.2, expected: 1.5 })).toBeGreaterThan(12);
	// A lag 20% too long means 20% more room around the pipe: 200² − 100² = 30,000, and 36,000 + 10,000 is 214.48²
	expect(Sums.openHole({ measured: 11.78097 * 1.2, pump: 2, pipe: 100, deep: 1000 }).wide).toBeCloseTo(214.476, 2);
	const room = Sums.window({ down: 2000, mud: 1200, rock: 10, crack: 16, rub: 1000 }); expect(room.still).toBeCloseTo(23544, 6); expect(room.under).toBeCloseTo(3544, 6); expect(room.over).toBeCloseTo(7456, 6); expect(room.ecd).toBeCloseTo(1250.97, 2);
	expect(Sums.normal({ gas: 200, rate: 40, bit: 200, pump: 1.6, usual: { rate: 20, bit: 200, pump: 1.6 } })).toBeCloseTo(100, 9); expect(Sums.normal({ gas: 100, rate: 20, bit: 100, pump: 1, usual: { rate: 20, bit: 200, pump: 1 } })).toBeCloseTo(400, 9);
	const rows = [5, 10, 20, 40, 80].map(t => [t, 15000 - 900 * Math.log10((60 + t) / t)]), line = Sums.horner(60, rows); expect(line.reaches).toBeCloseTo(15000, 6); expect(line.slope).toBeCloseTo(900, 6); expect(line.fit).toBeCloseTo(1, 9);
	expect(Sums.tally({ joints: [9.5, 9.6], tools: 30, above: 2 }).deep).toBeCloseTo(47.1, 9); expect(Sums.stretch({ long: 1000, mud: 0 }).pull).toBeCloseTo(9.81 * 1e6 * 7850 / 4.12e11, 9);
	expect(Sums.rise({ from: 1000, to: 1000, mud: 1000 })).toBe(1); expect(Sums.rise({ from: 1000, to: 0, mud: 1000 })).toBeCloseTo((101 + 9810) / 101, 9); expect(Sums.waiting({ day: 24000, hours: 2, mistake: 10000, chance: 30 })).toEqual({ stop: 2000, risk: 3000, even: 20, isWorth: true });
});

test('dips and thickness agree with each other, and with steering', () => {
	for (const [dip, way] of [[2, 30], [5, 200], [12, 310]]) for (const [a, b] of [[0, 90], [45, 170], [250, 310]]) { const made = Sums.trueDip([Sums.apparent(dip, a - way), a], [Sums.apparent(dip, b - way), b]); expect(made.dip).toBeCloseTo(dip, 6); expect(made.way).toBeCloseTo(way, 6); }
	expect(Sums.apparent(10, 90)).toBeCloseTo(0, 9); expect(Sums.apparent(10, 180)).toBeCloseTo(-10, 9); expect(Sums.trueDip([1, 0], [1, 180])).toBeNull();
	expect(Sums.thickness({ long: 10, tilt: 0, way: 0, dip: 30, dipWay: 90 })).toMatchObject({ upright: expect.closeTo(10, 9), true: expect.closeTo(8.660254, 6) });
	// Straight down the slope, it's the same as the steering sum, turned to be square to the beds
	const one = Sums.thickness({ long: 100, tilt: 88, way: 90, dip: 1, dipWay: 90 }); expect(one.true).toBeCloseTo(100 * Drilling.drift(88, 1) * Math.cos(Math.PI / 180), 6); expect(one.goesUp).toBe(false);
});

test('a perfect hole gives perfect samples, and a mixed one hides the thin bed', () => {
	expect(Sums.smear({ from: 1441, to: 1446, mix: 0 }).sand).toBeCloseTo(1, 9); const all = Sums.smear({ from: 1420, to: 1425, mix: 8, cave: 0.2 }); expect(Object.values(all).reduce((a, b) => a + b, 0)).toBeCloseTo(1, 9); expect(all.lime).toBeLessThan(0.5);
});

test('every new question is whole, and the kinds are in the order of the lessons', async ({ page }) => {
	for (const [id, { items }] of Object.entries(Facts.SETS)) { expect(new Set(items.map(([name]) => name)).size, id).toBe(items.length); for (const [name, words, steps] of items) { expect(words.length, name).toBeGreaterThan(2); expect(steps.length, name).toBe(3); } }
	for (const { name } of Practice.KINDS) expect(name.length, name).toBeLessThanOrEqual(25);
	await page.goto('./'); const order = await page.evaluate(() => Practice.KINDS.map(({ lesson }) => Lessons.LIST.findIndex(({ id }) => id === lesson))); expect(order).toEqual([...order].sort((a, b) => a - b));
	expect(Lessons.LIST.filter(({ practice = [] }) => !practice.length).map(({ id }) => id)).toEqual([]);
});

test('shorthand turns into words', () => {
	expect(Drilling.shorthand('SS, lt gry, vf-f gr, w srt, NS').words).toBe('Sandstone, light grey, very fine to fine grained, well sorted, no show'); expect(Drilling.shorthand('30% SH a.a. zorp').missed).toContain('zorp');
	for (const [part, list] of Object.entries(Wellsite.PARTS)) for (const [short] of list) if (short) expect(Drilling.shorthand(short).missed, `${part}: ${short}`).toEqual([]);
});

test('every word has a meaning and a note, once', () => {
	const { TERMS } = Wellsite; expect(TERMS.length).toBeGreaterThan(95); expect(new Set(TERMS.map(({ id }) => id)).size).toBe(TERMS.length);
	for (const { name, means, note } of TERMS) { expect(means.length, name).toBeGreaterThan(12); expect(means.endsWith('.'), name).toBe(false); expect(note, name).toMatch(/[.?)”]$/); }
});

test('the tools answer', async ({ page }) => {
	const answer = page.locator('#tool-answer'); await page.goto('./');
	await tool(page, 'write'); await type(page, { 'write-share': '70' }); await page.locator('#box-write-grain').selectOption('f'); await page.locator('#box-write-show').selectOption('spty stn'); await expect(answer).toContainText('70% SS, lt gry, f gr, spty stn'); await expect(answer).toContainText('no cut noted'); await page.locator('#box-write-rock').selectOption('dol'); await expect(page.locator('#box-write-crystal')).toBeVisible(); await expect(answer).toContainText('70% DOL');
	await tool(page, 'lag'); await type(page, { 'lag-bit': '1,000', 'lag-hole': '200', 'lag-pipe': '100', 'lag-pump': '2', 'lag-rate': '30' }); await expect(answer).toContainText('11.8 minutes'); await expect(answer).toContainText('994.1 m'); await type(page, { 'lag-pipe': '300' }); await expect(answer).toContainText('smaller than the hole');
	await tool(page, 'when'); await type(page, { 'when-now': '1,380', 'when-to': '1,440', 'when-rate': '5' }); await expect(answer).toContainText('5 h 0 min');
	await tool(page, 'tops'); await type(page, { 'tops-kb': '630', 'tops-other': '650', 'tops-list': 'Second White Specks 1500 1,472\nBakken, 1,600' }); await expect(answer).toContainText('8 m high'); await expect(answer).toContainText('1,572 m');
	await tool(page, 'survey'); await type(page, { 'survey-list': Array.from({ length: 10 }, (_, i) => `${1000 + i * 30} ${i * 10} 90`).join('\n') }); await expect(answer).toContainText('1,171.89 m straight down'); await type(page, { 'survey-list': '1000 0 0\n990 1 0' }); await expect(answer).toContainText('deeper than the last');
	await tool(page, 'land'); await page.getByRole('button', { name: 'Fill in an example' }).click(); await expect(answer).toContainText('It needs 8.86°');
	await tool(page, 'steer'); await page.getByRole('button', { name: 'Fill in an example' }).click(); await expect(answer).toContainText('hold 89.5°'); await expect(answer).toContainText('the top in about 343 m');
	const example = () => page.getByRole('button', { name: 'Fill in an example' }).click();
	await tool(page, 'pressure'); await type(page, { 'pressure-down': '2,000', 'pressure-mud': '1200', 'pressure-crack': '12', 'pressure-rub': '1000' }); await expect(answer).toContainText('23,544 kPa'); await expect(answer).toContainText('mud would be lost');
	await tool(page, 'tally'); await type(page, { 'tally-list': '9.5 9.6', 'tally-tools': '30', 'tally-above': '2' }); await expect(answer).toContainText('Bit at 47.1 m'); await type(page, { 'tally-list': '9.5 95' }); await expect(answer).toContainText('usually 9 to 10 m');
	await tool(page, 'carbide'); await example(); await expect(answer).toContainText('Lag: 28.8 minutes');
	await tool(page, 'exponent'); await example(); await expect(answer).toContainText('bending back');
	await tool(page, 'normal'); await example(); await expect(answer).toContainText('120');
	await tool(page, 'dips'); await example(); await expect(answer).toContainText('1.4° down ahead'); await page.locator('#box-dips-kind').selectOption('true'); await type(page, { 'dips-a': '0.8', 'dips-wayA': '90', 'dips-b': '-0.5', 'dips-wayB': '0' }); await expect(answer).toContainText('0.94°, toward 122°'); await type(page, { 'dips-wayB': '270' }); await expect(answer).toContainText('almost the same line');
	await page.locator('#box-dips-kind').selectOption('thick'); await example(); await expect(answer).toContainText('square to the beds');
	await tool(page, 'horner'); await example(); await expect(answer).toContainText('points used'.replace('p', 'P')); await expect(answer).toContainText('kPa');
	await tool(page, 'waiting'); await type(page, { 'waiting-day': '24,000', 'waiting-hours': '2', 'waiting-mistake': '10,000', 'waiting-chance': '10' }); await expect(answer).toContainText('Cheaper to drill on');
	await tool(page, 'cases'); await type(page, { 'cases-find': 'helium' }); await expect(answer).toContainText('Swift Current');
});
