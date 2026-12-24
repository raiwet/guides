// The Geologic Time Guide's tests
import { test, expect } from './.site/tests/kit/common.mjs';
import { load, guideTests, tool, type, pick } from './.site/tests/kit/guide.mjs';

const DOCS = '../docs/geologic-time';
const made = await load(['../../../assets/js/time', 'ages', 'figures', 'practice', 'explorers', 'lessons'], 'Time, Ages, Figures, Practice, Explorers, Lessons', DOCS), { Time, Ages } = made;
const TOOLS = ['name', 'compare', 'chart', 'shrink', 'spikes', 'clocks', 'here'];
guideTests({ name: 'Geologic Time Guide', docs: DOCS, made, tools: TOOLS, examples: ['name', 'compare', 'shrink', 'clocks', 'here'] });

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
