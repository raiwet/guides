// The History Guide's tests
import { test, expect } from './.site/tests/kit/common.mjs';
import { load, guideTests, tool, type, pick } from './.site/tests/kit/guide.mjs';

const DOCS = '../docs/history';
const made = await load(['../../../assets/js/years', 'past', 'figures', 'practice', 'explorers', 'lessons'], 'Years, Past, Figures, Practice, Explorers, Lessons', DOCS), { Past } = made;
const TOOLS = ['between', 'around', 'day', 'carbon', 'crowds'];
guideTests({ name: 'History Guide', docs: DOCS, made, tools: TOOLS, examples: TOOLS });

test('years: reading, counting and centuries', () => {
	for (const [said, right] of [['1066', 1066], ['44 BCE', -44], ['44BC', -44], ['44 b.c.', -44], ['-44', -44], ['\u221244', -44], ['AD 79', 79], ['79 CE', 79], ['10,000 BCE', -10000], ['0', null], ['', null], ['soon', null], ['1066-67', null]]) expect(Past.readYear(said), said).toBe(right);
	expect(Past.between(-1, 1)).toBe(1); expect(Past.between(-27, 14)).toBe(40); expect(Past.between(-753, 476)).toBe(1228); expect(Past.between(1914, 1918)).toBe(4); expect(Past.between(-500, -400)).toBe(100);
	for (const [at, name] of [[1, '1st century'], [100, '1st century'], [101, '2nd century'], [1900, '19th century'], [1901, '20th century'], [2026, '21st century'], [-44, '1st century BCE'], [-100, '1st century BCE'], [-101, '2nd century BCE'], [1066, '11th century'], [1250, '13th century']]) expect(Past.century(at), String(at)).toBe(name);
});

test('both calendars, against dates that are known', () => {
	const { dayNumber, fromNumber, weekday, line } = Past;
	expect(dayNumber(1582, 10, 15, false) - dayNumber(1582, 10, 4, true)).toBe(1);  // the day after October 4 was October 15
	expect(dayNumber(2000, 1, 1, false)).toBe(2451545);
	for (const [date, day] of [[[1867, 7, 1], 'Monday'], [[1969, 7, 20], 'Sunday'], [[1945, 5, 8], 'Tuesday'], [[2001, 9, 11], 'Tuesday'], [[1776, 7, 4], 'Thursday']]) expect(weekday(dayNumber(...date, false)), date.join()).toBe(day);
	expect(weekday(dayNumber(1066, 10, 14, true))).toBe('Saturday'); expect(weekday(dayNumber(1215, 6, 15, true))).toBe('Monday');
	expect(fromNumber(dayNumber(1917, 10, 25, true), false)).toEqual({ year: 1917, month: 11, day: 7 }); expect(fromNumber(dayNumber(1732, 2, 11, true), false)).toEqual({ year: 1732, month: 2, day: 22 });
	const off = []; for (let i = 0; i < 4000; i++) { const count = 200000 + i * 601; for (const isJulian of [true, false]) { const { year, month, day } = fromNumber(count, isJulian); if (dayNumber(year, month, day, isJulian) !== count) off.push(count); } const date = new Date(Date.UTC(2000, 0, 1) + (count - 2451545) * 864e5), { year, month, day } = fromNumber(count, false); if (date.getUTCFullYear() !== year || date.getUTCMonth() + 1 !== month || date.getUTCDate() !== day) off.push(count); }
	expect(off).toEqual([]);  // there and back, and the same as JavaScript's own
	expect(line(-1)).toBe(0); expect(line(1)).toBe(1);
});

test('the lists are in order, and radiocarbon is right', () => {
	const ats = Past.EVENTS.map(({ at }) => at); expect(ats).toEqual([...ats].sort((a, b) => a - b)); for (const { at, to, name } of Past.SPANS) expect(to, name).toBeGreaterThan(at);
	expect(new Set(Past.EVENTS.map(({ name }) => name)).size).toBe(ats.length); expect(Past.EVENTS.every(({ name }) => name.length < 40)).toBe(true);
	expect(Past.left(5730)).toBe(0.5); expect(Past.age(0.25)).toBeCloseTo(11460, 6); expect(Past.age(1)).toBeCloseTo(0, 9);
});

test('the tools give the right answers, and say what’s wrong', async ({ page }) => {
	await page.goto('./');
	const result = page.locator('#tool-answer .result').first(), answer = page.locator('#tool-answer');
	await tool(page, 'between');
	await type(page, { 'between-one': '27 BCE', 'between-two': '14' }); await expect(result).toHaveText('40 years'); await type(page, { 'between-two': '' }); await expect(result).toContainText('years'); await type(page, { 'between-one': '0' }); await expect(answer).toContainText('no year 0');
	await tool(page, 'around');
	await type(page, { 'around-when': '1324' }); await expect(answer).toContainText('Mansa Musa'); await expect(answer).toContainText('Mali Empire'); await type(page, { 'around-when': '-3000' }); await expect(result).toHaveText('3000 BCE'); await type(page, { 'around-when': '9999' }); await expect(answer).toContainText('hasn’t happened');
	await tool(page, 'day');
	await type(page, { 'day-year': '1867', 'day-day': 1 }); await expect(result).toHaveText('Monday'); await page.selectOption('#box-day-month', '2'); await type(page, { 'day-day': 29 }); await expect(answer).toContainText('didn’t have that day');
	await type(page, { 'day-year': '1917', 'day-day': 25 }); await page.selectOption('#box-day-month', '10'); await pick(page, 'day-style', 'old'); await expect(answer).toContainText('November 7, 1917'); await expect(answer).toContainText('13 days'); await type(page, { 'day-year': '44 BCE', 'day-day': 15 }); await page.selectOption('#box-day-month', '3'); await expect(answer).toContainText('March 15, 44 BCE');
	await tool(page, 'carbon');
	await type(page, { 'carbon-share': 50 }); await expect(result).toHaveText('About 5,730 years'); await pick(page, 'carbon-from', 'lab'); await type(page, { 'carbon-lab': 3340 }); await expect(result).toContainText('1391 BCE'); await pick(page, 'carbon-from', 'age'); await type(page, { 'carbon-age': 11460 }); await expect(result).toHaveText('25% left');
	await tool(page, 'crowds');
	await type(page, { 'crowds-when': '1500' }); await expect(result).toHaveText('About 500 million'); await type(page, { 'crowds-when': '3000' }); await expect(answer).toContainText('to 2022');
});
