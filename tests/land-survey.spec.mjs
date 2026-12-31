// The Land Survey Guide's tests
import { test, expect } from './.site/tests/kit/common.mjs';
import { load, guideTests, tool, type } from './.site/tests/kit/guide.mjs';

const DOCS = '../docs/land-survey';
const made = await load(['../../../assets/js/cases', 'places', '../../../maps/assets/js/place', 'survey', 'facts', 'figures', 'practice', 'explorers', 'lessons'], 'Places, Place, Survey, Facts, Figures, Practice, Explorers, Lessons', DOCS), { Places, Survey, Facts, Lessons, Practice } = made;
const TOOLS = ['location', 'between', 'roads', 'jog', 'owners', 'units', 'ways', 'systems', 'cases', 'terms'];
guideTests({ name: 'Land Survey Guide', docs: DOCS, made, tools: TOOLS, examples: ['location', 'between', 'roads', 'jog', 'owners', 'units', 'ways'] });

test('a location can be written many ways', () => {
	const read = words => { const one = Survey.read(words); return one.wrong === undefined ? Survey.write(one) : null; };
	for (const words of ['04-12-017-20W2', '4-12-17-20 W2M', 'LSD 4, Sec. 12, Twp. 17, Rge. 20, W2M', '04–12–017–20W2', '100/04-12-017-20W2/00', '100.04-12-017-20W2.00', '100041201720W200', '4 12 17 20 w2']) expect(read(words), words).toBe('04-12-017-20W2');
	for (const words of ['NW 12-17-20 W2', 'NW¼ 12-17-20-W2', 'NW-12-017-20W2', 'northwest quarter of section 12, township 17, range 20, W2']) expect(read(words), words).toBe('NW-12-017-20W2');
	expect(read('12-17-20W2')).toBe('12-017-20W2'); expect(read('17-20W2')).toBe('017-20W2'); expect(Survey.read('103/08-15-010-12W2/02').well).toEqual({ exception: '03', event: '02' });
	for (const words of ['17-12-017-20W2', '04-37-017-20W2', '04-12-127-20W2', '04-12-017-31W2', '04-12-017-20W7', '4-12-17-20', 'hello', '200/a-020-B/094-H-09/00']) expect(Survey.read(words).wrong, words).toBeTruthy();
});

// The Alberta Land Surveyors' Association gives these: jogs on the fourteenth correction line, and the distance between meridians
test('jogs and widths match published ones', () => {
	expect(Survey.jog(54, 10).chains).toBeCloseTo(36.23, 1); expect(Survey.jog(54, 25).chains).toBeCloseTo(96.6, 1); expect(Survey.jog(54, 1).chains).toBeCloseTo(0, 6);
	expect(Survey.between(49) / 1609.344).toBeCloseTo(182, 0); expect(Survey.between(60) / 1609.344).toBeCloseTo(139, 0); expect(Survey.latitudeOf(127)).toBeCloseTo(60, 1); expect(Survey.rangesAt(5, 1)).toBe(30); expect(Survey.rangesAt(5, 126)).toBe(23);
	for (const [township, line] of [[1, 2], [2, 2], [3, 2], [5, 6], [6, 6], [7, 6], [10, 10], [34, 34], [36, 38]]) expect(Survey.jog(township, 5).line, String(township)).toBe(line);
});

test('places come out where they are', () => {
	const near = (words, lat, lon, off) => { const at = Survey.where(Survey.read(words)); expect(Math.abs(at.lat - lat) * 111.2, words).toBeLessThan(off); expect(Math.abs(at.lon - lon) * 69, words).toBeLessThan(off); };
	near('08-24-017-20W2', 50.4452, -104.6189, 0.35); near('36-36-5W3', 52.145, -106.6, 3); near('48-26W2', 53.2, -105.75, 8); near('2-8W2', 49.14, -102.99, 8); near('70-22W2', 55.1, -105.29, 8);
	expect(Survey.roadsBy(Survey.read('36-36-5W3')).east).toBe('3050'); expect(Survey.roadsBy(Survey.read('2-38-26W4')).east).toBe('261');
});

test('who each section was for adds up', () => {
	const count = township => Array.from({ length: 36 }, (_, i) => Survey.ownerOf(i + 1, township)).reduce((all, one) => ({ ...all, [one]: (all[one] ?? 0) + 1 }), {});
	expect(count(17)).toEqual({ railway: 16, homestead: 16, bay: 1, school: 2, part: 1 }); expect(count(15).bay).toBe(2);
	expect((4 * 1.75 + 2) / 180).toBeCloseTo(0.05, 10);  // the Company's share over five townships: one-twentieth
});

test('the facts are whole, and used', () => {
	for (const [id, { items }] of Object.entries(Facts.SETS)) { for (const [name, words, steps] of items) { expect(words.length, name).toBeGreaterThan(5); expect(steps.length, name).toBe(3); } if (id !== 'uwi') expect(Lessons.LIST.some(({ parts }) => parts.some(({ explore }) => explore === `set_${id}`)), `${id} is in a lesson`).toBe(true); }
	for (const [id, { items }] of Object.entries(Facts.TALES)) { for (const [name, from, to] of items) if (to !== null) expect(to, name).toBeGreaterThan(from); expect(Lessons.LIST.some(({ parts }) => parts.some(({ explore }) => explore === `tale_${id}`)), `${id} is in a lesson`).toBe(true); }
	expect(new Set(Facts.TERMS.map(({ name }) => name)).size).toBe(Facts.TERMS.length); for (const { group, name } of Facts.TERMS) expect(Facts.GROUPS, name).toContain(group);
	for (const { name, region } of Places.all) expect(['Saskatchewan', 'Canada', 'World'], name).toContain(region);
	for (const { id, name } of Practice.KINDS) { expect(name.length, name).toBeLessThanOrEqual(25); expect(Practice.KINDS.filter(kind => kind.id === id).length, id).toBe(1); }
});

test('the tools answer', async ({ page }) => {
	const answer = page.locator('#tool-answer'), result = answer.locator('.result').first();
	await page.goto('./'); await tool(page, 'location'); await page.fill('#box-location-land', 'NW 12-17-20 W2'); await expect(result).toHaveText('NW-12-017-20W2'); await expect(answer).toContainText('11, 12, 13 and 14'); await page.fill('#box-location-land', '12-17-20'); await expect(answer).toContainText('no meridian'); await page.fill('#box-location-land', '102/04-12-017-20W2/00'); await expect(answer).toContainText('not the first there');
	await tool(page, 'between'); await page.fill('#box-between-one', '4-12-17-20W2'); await page.fill('#box-between-two', '4-12-17-20W2'); await expect(result).toHaveText('The same place'); await page.fill('#box-between-two', '4-13-17-20W2'); await expect(answer).toContainText('to the north');
	await tool(page, 'roads'); await type(page, { 'roads-number': 3054 }); await expect(result).toHaveText('Range 5, 4 miles in'); await type(page, { 'roads-number': '' }); await page.fill('#box-roads-land', '36-36-5W3'); await expect(answer).toContainText('Range Road 3050'); await expect(answer).toContainText('Township Road 370'); await expect(answer).toContainText('blind line');
	await tool(page, 'jog'); await type(page, { 'jog-township': 54, 'jog-range': 25 }); await page.selectOption('#box-jog-meridian', '4'); await expect(result).toHaveText('1.94 km'); await type(page, { 'jog-range': 40 }); await expect(answer).toContainText('go from 1 to about');
	await tool(page, 'owners'); await page.fill('#box-owners-land', 'NE 26-17-20W2'); await expect(result).toHaveText('Homestead land'); await page.fill('#box-owners-land', 'NE 26-15-20W2'); await expect(result).toHaveText('Hudson’s Bay Company');
	await tool(page, 'units'); await type(page, { 'units-many': 80 }); await page.selectOption('#box-units-from', 'chain'); await expect(answer).toContainText('1,609.3 metres'); await page.selectOption('#box-units-from', 'acre'); await expect(answer).toContainText('32.375 hectares');
	await tool(page, 'ways'); await page.fill('#box-ways-land', '04-12-017-20W2'); await expect(answer).toContainText('72I/7'); await expect(answer).toContainText('Zone 13');
});
