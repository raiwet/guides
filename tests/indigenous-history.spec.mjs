// The Indigenous History Guide's tests
import { test, expect } from './.site/tests/kit/common.mjs';
import { load, guideTests, tool, type } from './.site/tests/kit/guide.mjs';

const DOCS = '../docs/indigenous-history';
const made = await load(['nations', 'figures', 'practice', 'explorers', 'lessons'], 'Nations, Figures, Practice, Explorers, Lessons', DOCS), { Nations, Lessons } = made;
const TOOLS = ['land', 'nations', 'years', 'courts', 'words'];
guideTests({ name: 'Indigenous History Guide', docs: DOCS, made, tools: TOOLS, examples: TOOLS });

test('the facts fit together: treaties, places and numbers', () => {
	const { TREATIES, PLACES, PEOPLES, REGIONS, EVENTS, CASES, NOW, treaty } = Nations;
	expect(TREATIES.filter(({ id }) => /^\d+$/.test(id)).map(({ id, year }) => [id, year])).toEqual([['1', 1871], ['2', 1871], ['3', 1873], ['4', 1874], ['5', 1875], ['6', 1876], ['7', 1877], ['8', 1899], ['9', 1905], ['10', 1906], ['11', 1921]]);
	for (const { name, treaty: id } of PLACES) if (id) expect(treaty(id), name).toBeTruthy();
	for (const [town, id] of [['Regina, SK', '4'], ['Saskatoon, SK', '6'], ['Estevan, SK', '2'], ['Winnipeg, MB', '1'], ['Calgary, AB', '7'], ['Edmonton, AB', '6'], ['Vancouver, BC', '']]) expect(PLACES.find(({ name }) => name === town).treaty, town).toBe(id);
	for (const { name, region } of PEOPLES) expect(REGIONS[region], name).toBeTruthy();
	for (const id of Object.keys(REGIONS)) expect(PEOPLES.some(({ region }) => region === id), id).toBe(true);
	expect(EVENTS.map(({ at }) => at)).toEqual(EVENTS.map(({ at }) => at).sort((a, b) => a - b)); expect(CASES.map(({ year }) => year)).toEqual(CASES.map(({ year }) => year).sort((a, b) => a - b));
	for (const { name } of EVENTS) expect(name.length, `${name}: too long for the timeline`).toBeLessThanOrEqual(35);
	expect(NOW.first + NOW.metis + NOW.inuit).toBeLessThan(NOW.all);  // the rest gave more than one answer, or another
});

test('the crisis line is in the schools lesson, near the top, and in the Guide', async ({ page }) => {
	const at = Lessons.find('schools').parts.findIndex(({ text = '' }) => text.includes('1-866-925-4419')); expect(at).toBeGreaterThan(-1); expect(at).toBeLessThan(2);
	await page.goto('./'); await page.click('#open-guide'); await expect(page.locator('#guide')).toContainText('1-866-925-4419'); await expect(page.locator('#guide')).toContainText('1-855-242-3310');
});

test('you can search without marks on letters, and read years both ways', async ({ page }) => {
	await page.goto('./');
	await tool(page, 'nations'); for (const [words, name] of [['nehiyawak', 'nêhiyawak'], ['nisgaa', 'Nisg̱a’a'], ['chilcotin', 'Tŝilhqot’in'], ['denesuline', 'Denesųłiné'], ['mikmaq', 'Mi’kmaq'], ['kwakwakawakw', 'Kwakwa̱ka̱ʼwakw']]) { await type(page, { 'nations-find': words }); await expect(page.locator('#tool-answer h3').filter({ hasText: name }).first(), words).toBeVisible(); }
	await type(page, { 'nations-find': 'zzz' }); await expect(page.locator('#tool-answer')).toContainText('Nothing here');
	await tool(page, 'years'); await type(page, { 'years-at': '6000 years ago' }); await expect(page.locator('#tool-answer .result')).toHaveText('About 6,000 years ago'); await type(page, { 'years-at': '1876' }); await expect(page.locator('#tool-answer')).toContainText('Treaty 6, 1876'); await type(page, { 'years-at': 'soon' }); await expect(page.locator('#tool-answer')).toContainText('can’t read');
	await tool(page, 'land'); await page.selectOption('#box-land-place', 'Regina, SK'); await expect(page.locator('#tool-answer')).toContainText('Treaty 4, 1874'); await page.selectOption('#box-land-place', 'Vancouver, BC'); await expect(page.locator('#tool-answer')).toContainText('Musqueam');
});
