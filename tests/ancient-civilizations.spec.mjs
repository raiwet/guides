// The Ancient Civilizations Guide's tests. The answers to match are from the sources in about/ancient-civilizations.md
import { test, expect } from './.site/tests/kit/common.mjs';
import { load, guideTests, tool, type, pick } from './.site/tests/kit/guide.mjs';

const DOCS = '../docs/ancient-civilizations';
const made = await load(['../../../assets/js/years', 'reckon', 'realms', 'figures', 'practice', 'explorers', 'lessons'], 'Years, Reckon, Realms, Figures, Practice, Explorers, Lessons', DOCS), { Years, Reckon, Realms } = made;
const TOOLS = ['places', 'around', 'compare', 'numbers', 'latin', 'maya', 'journey', 'pyramid', 'earth', 'fields', 'measures', 'name', 'cipher', 'terms'];
guideTests({ name: 'Ancient Civilizations Guide', docs: DOCS, made, tools: TOOLS, examples: TOOLS.filter(name => !['places', 'compare', 'terms'].includes(name)) });

test('old numbers, there and back', () => {
	const off = []; for (let i = 1; i < 4000; i++) if (Reckon.fromRoman(Reckon.roman(i)) !== i) off.push(i); expect(off).toEqual([]); for (const [number, signs] of [[4, 'IV'], [1994, 'MCMXCIV'], [2026, 'MMXXVI'], [3999, 'MMMCMXCIX']]) expect(Reckon.roman(number)).toBe(signs);
	for (const wrong of ['IIII', 'IC', 'VX', 'MMMM', 'ABC', '', '12']) expect(Reckon.fromRoman(wrong), wrong).toBeNull(); expect(Reckon.digits(3661, 60)).toEqual([1, 1, 1]); expect(Reckon.digits(400, 20)).toEqual([1, 0, 0]); expect(Reckon.digits(0, 20)).toEqual([0]);
	expect(Reckon.egypt(1234).map(({ many }) => many)).toEqual([1, 2, 3, 4]);
});

test('the Maya calendar matches dates that are known', () => {
	const day = (year, month, day) => Years.dayNumber(year, month, day, false); expect(Reckon.maya(day(2012, 12, 21))).toMatchObject({ written: '13.0.0.0.0', day: '4 Ajaw', month: '3 K’ank’in' }); expect(Reckon.maya(Reckon.START)).toMatchObject({ written: '0.0.0.0.0', day: '4 Ajaw', month: '8 Kumk’u' });
	expect(Years.fromNumber(Reckon.START, false)).toEqual({ year: -3113, month: 8, day: 11 }); expect(Reckon.maya(Reckon.fromLong('9.12.11.5.18'))).toMatchObject({ day: '6 Etz’nab’', month: '11 Yax' });  // Pakal's death, as carved
	expect(Reckon.maya(Reckon.fromLong('9.8.9.13.0'))).toMatchObject({ day: '8 Ajaw', month: '13 Pop' });  // and his birth
	for (const wrong of ['9.12.11.18.5', '20.0.0.0.0', '9.12.11.5', 'nine', '9.12.11.5.20']) expect(Reckon.fromLong(wrong), wrong).toBeNull(); expect(Reckon.maya(Reckon.START - 1)).toBeNull(); const a = Reckon.maya(2e6), b = Reckon.maya(2e6 + Reckon.ROUND); expect([b.day, b.month]).toEqual([a.day, a.month]);
});

test('Roman dates', () => {
	const day = (...date) => Reckon.romanDay(...date); expect(day(-43, 3, 15).words).toBe('The Ides of March'); expect(day(1, 12, 25).latin).toBe('a.d. VIII Kalendas'); expect(day(1, 12, 31).words).toBe('The day before the Kalends of January'); expect(day(1, 7, 1).latin).toBe('Kalendae'); expect(day(1, 10, 7).words).toBe('The Nones of October'); expect(day(1, 11, 5).words).toBe('The Nones of November');
	expect(day(4, 2, 24)).toMatchObject({ twice: true, many: 6 }); expect(day(4, 2, 25).many).toBe(6); expect(day(4, 2, 29).latin).toBe('pridie Kalendas'); expect(day(5, 2, 24).many).toBe(6); expect(day(5, 2, 28).latin).toBe('pridie Kalendas'); expect([Reckon.city(-753), Reckon.city(-44), Reckon.city(-1), Reckon.city(1)]).toEqual([1, 710, 753, 754]);
});

test('pyramids, the Earth and fields', () => {
	const one = Reckon.pyramid({ base: 230.33, high: 146.6, years: 20 }); expect(one.seked).toBeCloseTo(5.5, 1); expect(one.slope).toBeCloseTo(51.85, 1); expect(one.volume / 1e6).toBeCloseTo(2.59, 2); expect(Reckon.earth({ angle: 7.2, far: 800 })).toMatchObject({ around: 40000, parts: 50 }); expect(Reckon.shadow({ stick: 100, shadow: 100 })).toBeCloseTo(45, 9);
	expect(Reckon.fields({ land: 100, grain: 1100, seed: 100, rest: 50, tax: 20, each: 200 })).toMatchObject({ sown: 50, left: 50000, taken: 10000, people: 200, others: 50, ratio: 11 });
});

test('Caesar’s cipher, and names', () => {
	expect(Reckon.caesar('Veni, xyz', 3)).toBe('Yhql, abc'); expect(Reckon.caesar(Reckon.caesar('Hello', 7), -7)).toBe('Hello'); for (const by of [1, 5, 13, 22]) expect(Reckon.crack(Reckon.caesar('We need more grain before the winter storms close the sea', by))[0].by).toBe(by);
	expect(Reckon.name('Michael').map(({ sound }) => sound)).toEqual(['m', 'i', 'ch', 'a', 'i', 'l']); expect(Reckon.name('Max').map(({ sound }) => sound)).toEqual(['m', 'a', 'k', 's']); expect(Reckon.name('Zoë 2').length).toBe(3); expect(Reckon.name('漢')).toEqual([]);
});

test('the lists hold together', () => {
	const { CIVS, EVENTS, SCRIPTS, PLACES, TERMS, REGIONS } = Realms, ats = EVENTS.map(({ at }) => at); expect(ats).toEqual([...ats].sort((a, b) => a - b)); expect(EVENTS.every(({ name }) => name.length <= 35)).toBe(true); for (const { name, at, to, group } of CIVS) { expect(to, name).toBeGreaterThan(at); expect(REGIONS, name).toContain(group); }
	for (const all of [CIVS, SCRIPTS, PLACES, TERMS]) expect(new Set(all.map(({ id }) => id)).size).toBe(all.length); expect(TERMS.length).toBeGreaterThan(55); for (const { name, means, note } of TERMS) { expect(means.endsWith('.'), name).toBe(false); expect(note, name).toMatch(/[.?)”]$/); }
});

test('the tools answer', async ({ page }) => {
	const answer = page.locator('#tool-answer'), fill = () => page.getByRole('button', { name: 'Fill in an example' }).click(), says = words => expect(answer).toContainText(words); await page.goto('./');
	await tool(page, 'places'); await says('Along the Nile'); await page.selectOption('#box-places-civ', 'kush'); await says('more pyramids than Egypt'); await pick(page, 'places-what', 'script'); await page.selectOption('#box-places-script', 'lineara'); await says('Not read'); await pick(page, 'places-what', 'place'); await says('T-shaped pillars');
	await tool(page, 'around'); await type(page, { 'around-when': '1300 BCE' }); await says('Hittites'); await says('Tutankhamun is buried'); await type(page, { 'around-when': '1500' }); await says('The History Guide goes on'); await type(page, { 'around-when': '-9999' }); await says('None of this guide’s list'); await tool(page, 'compare'); await says('overlapped by about 422 years'); await page.selectOption('#box-compare-two', 'rome'); await says('two different ones');
	await tool(page, 'numbers'); await type(page, { 'numbers-one': '2026' }); await says('MMXXVI'); await type(page, { 'numbers-one': 'mmxxvi' }); await says('2,026'); await type(page, { 'numbers-one': 'IIII' }); await says('isn’t how'); await type(page, { 'numbers-one': '0' }); await says('no sign for nothing'); await type(page, { 'numbers-one': '7,200' }); await says('2 × 3,600');
	await tool(page, 'latin'); await fill(); await says('The Ides of March'); await says('Year 710'); await tool(page, 'maya'); await fill(); await says('13.0.0.0.0'); await pick(page, 'maya-from', 'theirs'); await type(page, { 'maya-long': '9.12.11.5.18' }); await says('683'); await says('6 Etz’nab’ 11 Yax');
	await tool(page, 'journey'); await fill(); await says('By royal relay, 11 days'); await tool(page, 'pyramid'); await fill(); await says('5.5 palms'); await tool(page, 'earth'); await fill(); await says('46,250 km around'); await type(page, { 'earth-far': '800' }); await page.selectOption('#box-earth-unit', 'km'); await says('That’s spot on'); await pick(page, 'earth-have', 'sticks'); await says('7.18°');
	await tool(page, 'fields'); await fill(); await says('people'); await tool(page, 'measures'); await fill(); await says('157 m'); await pick(page, 'measures-kind', 'heavy'); await type(page, { 'measures-much': '1' }); await says('30.3 kg'); await tool(page, 'name'); await type(page, { 'name-one': 'Ann' }); await says('vulture'); await tool(page, 'cipher'); await type(page, { 'cipher-words': 'Veni' }); await says('Yhql'); await pick(page, 'cipher-do', 'crack'); await type(page, { 'cipher-words': 'Fdhvdu vdlg wkdw wkh glh lv fdvw' }); await says('Caesar said that the die is cast'); await tool(page, 'terms'); await type(page, { 'terms-find': 'ziggurat' }); await says('mud brick');
});
