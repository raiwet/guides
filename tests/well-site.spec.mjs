// The Well-Site Guide's tests
import { test, expect } from './.site/tests/kit/common.mjs';
import { load, guideTests, tool, type, pick } from './.site/tests/kit/guide.mjs';

const DOCS = '../docs/well-site';
const made = await load(['../../../assets/js/rocks', 'wellsite', 'drilling', 'figures', 'practice', 'explorers', 'lessons'], 'Rocks, Wellsite, Drilling, Figures, Practice, Explorers, Lessons', DOCS), { Wellsite, Drilling } = made;
const TOOLS = ['write', 'read', 'lag', 'when', 'tops', 'survey', 'land', 'steer', 'gas', 'pressure', 'terms'];
guideTests({ name: 'Well-Site Guide', docs: DOCS, made, tools: TOOLS, examples: TOOLS.slice(1, -1) });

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

test('shorthand turns into words', () => {
	expect(Drilling.shorthand('SS, lt gry, vf-f gr, w srt, NS').words).toBe('Sandstone, light grey, very fine to fine grained, well sorted, no show'); expect(Drilling.shorthand('30% SH a.a. zorp').missed).toContain('zorp');
	for (const [part, list] of Object.entries(Wellsite.PARTS)) for (const [short] of list) if (short) expect(Drilling.shorthand(short).missed, `${part}: ${short}`).toEqual([]);
});

test('every word has a meaning and a note, once', () => {
	const { TERMS } = Wellsite; expect(TERMS.length).toBeGreaterThan(45); expect(new Set(TERMS.map(({ id }) => id)).size).toBe(TERMS.length);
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
});
