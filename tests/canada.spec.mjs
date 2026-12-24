// The Canada Guide's tests
import { test, expect } from './.site/tests/kit/common.mjs';
import { load, guideTests, tool, type, pick } from './.site/tests/kit/guide.mjs';

const DOCS = '../docs/canada';
const made = await load(['facts', 'figures', 'practice', 'explorers', 'lessons'], 'Facts, Figures, Practice, Explorers, Lessons', DOCS), { Facts } = made;
const { PLACES, PROVINCES, LEADERS, KNOWN, EVENTS, ELECTIONS, CITIES, half, apart, amend, inOffice } = Facts, TOOLS = ['places', 'rank', 'far', 'leaders', 'house', 'amend'];
guideTests({ name: 'Canada Guide', docs: DOCS, made, tools: TOOLS, examples: TOOLS });

// The parts have to add up to the totals that Statistics Canada, Parliament and Elections Canada publish
test('the facts add up', () => {
	const sum = key => PLACES.reduce((all, one) => all + one[key], 0);
	expect(PLACES.length).toBe(13); expect(PROVINCES.length).toBe(10);
	expect(sum('people')).toBe(36991981); expect(sum('area')).toBe(9984670); expect(sum('seats')).toBe(343); expect(sum('senators')).toBe(105);
	for (const { id, seats, senators } of PROVINCES) expect(seats, id).toBeGreaterThanOrEqual(senators > 10 ? 78 : Math.min(senators, seats));
	expect(new Set(PLACES.map(({ tile }) => tile.join())).size).toBe(13);
	for (const { all, parties } of Object.values(ELECTIONS)) { expect(parties.reduce((total, [, seats]) => total + seats, 0)).toBe(all); expect(parties.reduce((total, [, , share]) => total + share, 0)).toBeLessThanOrEqual(100); }
	expect([...EVENTS].sort((a, b) => a.at - b.at)).toEqual(EVENTS);
});

test('prime ministers are in order, with no overlaps', () => {
	LEADERS.forEach(({ from, to }, i) => { if (to) expect(from <= to, from).toBe(true); if (i) { const gap = (new Date(from) - new Date(LEADERS[i - 1].to)) / 864e5; expect(gap, from).toBeGreaterThanOrEqual(0); expect(gap, from).toBeLessThanOrEqual(12); } });
	expect(new Set(LEADERS.map(({ name }) => name)).size).toBe(24); expect(LEADERS.filter(({ to }) => to === null).length).toBe(1);
	for (const name of Object.keys(KNOWN)) expect(LEADERS.some(one => one.name === name), name).toBe(true);
	for (const [day, name] of [['1885-11-07', 'John A. Macdonald'], ['1917-04-09', 'Robert Borden'], ['1944-06-06', 'Mackenzie King'], ['1965-02-15', 'Lester B. Pearson'], ['1982-04-17', 'Pierre Trudeau'], ['1995-10-30', 'Jean Chrétien']]) expect(inOffice(day).map(one => one.name), day).toEqual([name]);
});

test('by hand: majorities, distances and changing the constitution', () => {
	expect([343, 338, 61, 124, 1].map(half)).toEqual([172, 170, 31, 63, 1]);
	const city = name => CITIES.find(one => one.name === name); expect(apart(city('Regina'), city('Saskatoon'))).toBeGreaterThan(225); expect(apart(city('Regina'), city('Saskatoon'))).toBeLessThan(245); expect(Math.abs(apart(city('Toronto'), city('Vancouver')) - 3360)).toBeLessThan(30);
	const all = PROVINCES.map(({ id }) => id), but = (...out) => amend(all.filter(id => !out.includes(id)));
	expect(but().passes).toBe(true); expect(but('QC').passes).toBe(true); expect(but('ON').passes).toBe(true); expect(but('ON', 'QC')).toMatchObject({ count: 8, passes: false }); expect(but('SK', 'MB', 'NL')).toMatchObject({ count: 7, passes: true }); expect(but('SK', 'MB', 'NL', 'PE')).toMatchObject({ count: 6, passes: false });
});

test('the tools give the right answers, and say what’s wrong', async ({ page }) => {
	await page.goto('./');
	const result = page.locator('#tool-answer .result').first(), answer = page.locator('#tool-answer');
	await tool(page, 'places');
	await expect(result).toHaveText('Saskatchewan'); await expect(answer).toContainText('September 1, 1905'); await page.selectOption('#box-places-two', 'PE'); await expect(answer).toContainText('7.3 times as many people');
	await tool(page, 'rank');
	await expect(result).toHaveText('Ontario is first'); await expect(answer).toContainText('36,991,981'); await page.selectOption('#box-rank-by', 'crowd'); await expect(result).toHaveText('Prince Edward Island is first');
	await tool(page, 'far');
	await expect(result).toContainText('km'); await page.selectOption('#box-far-two', 'Regina'); await expect(answer).toContainText('two different');
	await tool(page, 'leaders');
	await type(page, { 'leaders-when': '1967' }); await expect(result).toHaveText('Lester B. Pearson'); await type(page, { 'leaders-when': '1926' }); await expect(result).toHaveText('Mackenzie King, then Arthur Meighen'); await type(page, { 'leaders-when': '1984-06-30' }); await expect(answer).toContainText('took over');
	await type(page, { 'leaders-when': '1850' }); await expect(answer).toContainText('first prime minister'); await type(page, { 'leaders-when': '1967-02-30' }); await expect(answer).toContainText('no such date'); await type(page, { 'leaders-when': '2999' }); await expect(answer).toContainText('hasn’t happened'); await type(page, { 'leaders-when': 'then' }); await expect(answer).toContainText('can’t read');
	await tool(page, 'house');
	await type(page, { 'house-a': 169, 'house-b': 144, 'house-c': 22, 'house-d': 7, 'house-e': 1 }); await expect(result).toHaveText('Party A leads a minority'); await expect(answer).toContainText('3 short'); await expect(answer).toContainText('Party A + Party D176'); await type(page, { 'house-a': 180 }); await expect(result).toHaveText('Party A has a majority');
	await tool(page, 'amend');
	await expect(result).toHaveText('It passes'); await pick(page, 'amend-ON', 'no'); await pick(page, 'amend-QC', 'no'); await expect(result).toHaveText('It fails');
});
