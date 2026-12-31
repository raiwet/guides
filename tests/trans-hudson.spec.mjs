// The Trans-Hudson Guide's tests
import { test, expect } from './.site/tests/kit/common.mjs';
import { load, guideTests, tool, type } from './.site/tests/kit/guide.mjs';

const DOCS = '../docs/trans-hudson';
const made = await load(['../../../assets/js/cases', 'places', 'hudson', 'shapes', 'facts', 'figures', 'practice', 'explorers', 'lessons'], 'Places, Hudson, Shapes, Facts, Figures, Practice, Explorers, Lessons', DOCS), { Places, Hudson, Shapes, Facts, Lessons, Practice } = made;
const TOOLS = ['domains', 'when', 'date', 'sand', 'depth', 'ores', 'steps', 'cases', 'terms'];
guideTests({ name: 'Trans-Hudson Guide', docs: DOCS, made, tools: TOOLS, examples: ['when', 'date', 'sand', 'depth'] });

test('the steps follow each other, with no gaps', () => {
	Hudson.STEPS.forEach(({ from, to, name }, i, all) => { expect(from, name).toBeGreaterThan(to); if (i) expect(all[i - 1].to, name).toBe(from); });
	for (const [age, id] of [[2080, 'split'], [1900, 'arcs'], [1860, 'andes'], [1838, 'sask'], [1810, 'superior'], [1765, 'worn']]) expect(Hudson.at(age).id, String(age)).toBe(id);
	expect(Hudson.at(3000)).toBeUndefined(); expect(Hudson.at(100)).toBeUndefined();
});

// Dates from the studies, and what each author says it is
test('published dates come out as what their authors say', () => {
	for (const [age, off, kind, domain, name] of [[1754, 2, 'gold', 'glennie', 'Seabee’s gold'], [1764.2, 5.6, 'gold', 'glennie', 'Seabee’s gold'], [1807, 7, 'heat', 'glennie', 'Peak Trans-Hudson heat'], [1879, 1.3, 'igneous', 'glennie', 'Island arcs and ocean floor'], [1842, 5, 'igneous', 'glennie', 'Successor arc granites'], [1862, 3, 'igneous', 'wathaman', 'Wathaman Batholith'], [2480, 10, 'igneous', 'pelican', 'Sask Craton’s younger granite'], [2600, 10, 'igneous', 'wollaston', 'Hearne Craton'], [1910, 5, 'igneous', 'peter-lake', 'Magma at the Hearne’s edge']]) expect(Hudson.meanings(age, off, kind, domain)[0]?.name, `${age} ${domain}`).toBe(name);
	expect(Hudson.meanings(1000, 5, 'igneous', 'glennie')).toEqual([]);
});

test('sand: every age has one source, and the youngest group is right', () => {
	Hudson.SOURCES.forEach(({ from, name }, i, all) => { if (i) expect(all[i - 1].from, name).toBe(Hudson.SOURCES[i].to); });
	for (let age = 1; age <= 4500; age += 7) expect(Hudson.SOURCES.filter(({ from, to }) => age < from && age >= to).length <= 1 || age >= 4100, String(age)).toBe(true);
	expect(Hudson.sourceOf(2480).name).toContain('Sask'); expect(Hudson.sourceOf(1890).name).toBe('Island arcs'); expect(Hudson.sourceOf(2700).name).toContain('Superior');
	expect(Hudson.youngest([1700, 1845, 1850, 1855, 1900])).toEqual({ age: 1850, count: 3 }); expect(Hudson.youngest([1700, 1845, 1900])).toBeNull();
});

test('depth, the map and the facts', () => {
	expect(Hudson.depth(25)).toBeCloseTo(91, 0); expect(Hudson.each(735, 25)).toBeLessThan(10); expect(Hudson.each(770, 5)).toBeGreaterThan(35);
	for (const { id, points, holes } of Shapes) { expect(Hudson.PIECE[id], id).toBeTruthy(); for (const ring of [points, ...holes]) { expect(ring.length, id).toBeGreaterThan(2); for (const [west, north] of ring) expect(west > 101 && west < 110.5 && north > 48.9 && north < 60.2, `${id}: ${west}, ${north}`).toBe(true); } }
	for (const { id } of Hudson.DOMAINS) expect(Shapes.some(one => one.id === id && one.cover === 'shield'), id).toBe(true);
	for (const { step, name } of Hudson.ORES) expect(Hudson.find(Hudson.STEPS, step), name).toBeTruthy(); for (const { domains, name } of Hudson.MEANINGS) for (const id of domains) expect(Hudson.find(Hudson.DOMAINS, id), name).toBeTruthy();
	for (const [id, { items }] of Object.entries(Facts.SETS)) { expect(items.length, id).toBeGreaterThan(2); for (const [name, words, steps] of items) { expect(words.length, name).toBeGreaterThan(2); expect(steps.length, name).toBe(3); } expect(Lessons.LIST.some(({ parts }) => parts.some(({ explore }) => explore === `set_${id}`)), `${id} is in a lesson`).toBe(true); }
	for (const [id, { items }] of Object.entries(Facts.TALES)) { for (const [name, from, to, words] of items) { expect(words.length, name).toBeGreaterThan(12); expect(from, name).toBeGreaterThan(to); } expect(Lessons.LIST.some(({ parts }) => parts.some(({ explore }) => explore === `tale_${id}`)), `${id} is in a lesson`).toBe(true); }
	expect(new Set(Facts.TERMS.map(({ name }) => name)).size).toBe(Facts.TERMS.length); for (const { name, means, note } of Facts.TERMS) { expect(means.length, name).toBeGreaterThan(8); expect(note.length, name).toBeGreaterThan(5); }
	for (const { name, region } of Places.all) expect(['Saskatchewan', 'Canada', 'World'], name).toContain(region);
	for (const { id, name } of Practice.KINDS) { expect(name.length, name).toBeLessThanOrEqual(25); expect(Practice.KINDS.filter(kind => kind.id === id).length, id).toBe(1); }
});

test('the tools answer', async ({ page }) => {
	const answer = page.locator('#tool-answer');
	await page.goto('./'); await tool(page, 'domains'); await page.selectOption('#box-domains-id', 'glennie'); await expect(answer).toContainText('Seabee'); await expect(answer.locator('a')).toHaveAttribute('href', '/geology/domains/?domain=glennie');
	await tool(page, 'when'); await type(page, { 'when-age': 1860 }); await expect(answer).toContainText('Volcanoes on the coast'); await type(page, { 'when-age': 1.86 }); await expect(answer).toContainText('type 1,860'); await type(page, { 'when-age': 300 }); await expect(answer).toContainText('After the mountains were gone');
	await tool(page, 'date'); await type(page, { 'date-age': 1755, 'date-off': 2 }); await page.selectOption('#box-date-kind', 'gold'); await page.selectOption('#box-date-domain', 'glennie'); await expect(answer.locator('.result')).toHaveText('Seabee’s gold'); await type(page, { 'date-age': 900 }); await expect(answer).toContainText('Nothing in this list fits');
	await tool(page, 'sand'); await page.fill('#box-sand-ages', '1880 1882 1885, 2480'); await expect(answer).toContainText('Mostly island arcs'); await expect(answer).toContainText('1,882 million years old at most'); await page.fill('#box-sand-ages', '1,880, 1,882,1,885'); await expect(answer).toContainText('3 of 3 grains'); await page.fill('#box-sand-ages', '1880 x'); await expect(answer).toContainText('isn’t an age');
	await tool(page, 'depth'); await type(page, { 'depth-heat': 735, 'depth-squeeze': 25 }); await expect(answer).toContainText('About 91 km down'); await expect(answer).toContainText('sinking plate');
	await tool(page, 'ores'); await type(page, { 'ores-find': 'gold' }); await expect(answer).toContainText('Homestake');
});

test('the right answer in a lesson isn’t always in the same place', () => { for (const at of [0, 1, 2]) expect(Lessons.LIST.filter(({ check }) => check.choices[at][1]).length, String(at)).toBeGreaterThan(10); });
