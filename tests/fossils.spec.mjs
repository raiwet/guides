// The Fossils Guide's tests
import { test, expect } from './.site/tests/kit/common.mjs';
import { load, guideTests, tool, type } from './.site/tests/kit/guide.mjs';

const DOCS = '../docs/fossils';
const made = await load(['../../../assets/js/time', 'record', 'shapes', 'figures', 'practice', 'explorers', 'lessons'], 'Time, Record, Shapes, Figures, Practice, Explorers, Lessons', DOCS), { Record, Shapes, Figures } = made;
const TOOLS = ['clues', 'look', 'date', 'deaths', 'heat', 'found'];
guideTests({ name: 'Fossils Guide', docs: DOCS, made, tools: TOOLS, examples: ['date', 'heat'] });

test('every fossil is drawn, and has sound dates', () => {
	expect(Object.keys(Shapes.SHAPES).sort()).toEqual(Record.KINDS.map(({ id }) => id).sort());
	for (const { id, from, to } of Record.KINDS) { expect(from, id).toBeGreaterThan(to); expect(Figures.fossil({ id }), id).not.toMatch(/NaN|undefined/); }
	for (const { name, from, to } of Record.INDEX) expect(from, name).toBeGreaterThan(to);
	Record.DEATHS.forEach(({ at, lost }, i, all) => { if (i) expect(at).toBeLessThan(all[i - 1].at); expect(lost).toBeGreaterThan(70); });
});

test('a fossil’s name isn’t given away when it’s to be named', () => {
	for (const { id, name } of Record.KINDS) expect(Figures.fossil({ id, named: false }).toLowerCase(), id).not.toContain(name.toLowerCase().split(' ')[0]);
});

test('by hand: when they were all alive', () => {
	expect(Record.overlap([{ from: 521, to: 252 }, { from: 470, to: 252 }])).toEqual({ from: 470, to: 252 }); expect(Record.overlap([{ from: 90, to: 66 }, { from: 190, to: 66 }, { from: 68, to: 60 }])).toEqual({ from: 68, to: 66 });
	expect(Record.overlap([{ from: 521, to: 252 }, { from: 234, to: 66 }])).toBe(null);
});

test('the tools answer', async ({ page }) => {
	const answer = page.locator('#tool-answer');
	await page.goto('./'); await tool(page, 'clues'); await expect(answer).toContainText('Likely: Ammonite'); await page.selectOption('#box-clues-coil', 'snail'); await expect(answer).toContainText('Likely: Snail'); await page.selectOption('#box-clues-shape', 'two'); await expect(answer).toContainText('Likely: Clam'); await page.selectOption('#box-clues-shape', 'leaf'); await expect(answer).toContainText('Fern');
	await tool(page, 'look'); await expect(answer).toContainText('Cambrian to Permian'); await page.selectOption('#box-look', 'mammoth'); await expect(answer).toContainText('4,000 years ago');
	await tool(page, 'date'); await expect(answer).toContainText('Pick at least one'); await page.selectOption('#box-date-1', 'Any trilobite'); await page.selectOption('#box-date-2', 'Horn corals'); await expect(answer).toContainText('470 to 252'); await page.selectOption('#box-date-3', 'Mammoths'); await expect(answer).toContainText('never lived together');
	await tool(page, 'deaths'); await expect(answer).toContainText('81%'); await expect(answer).toContainText('Trilobite, Horn coral, Honeycomb coral'); await page.selectOption('#box-deaths', 'cretaceous'); await expect(answer).toContainText('Ammonite');
	await tool(page, 'heat'); await expect(answer).toContainText('60 to 140 °C'); await type(page, { 'heat-rise': 500 }); await expect(answer).toContainText('Use 5 to 100');
	await tool(page, 'found'); await expect(answer).toContainText('Royal Saskatchewan Museum'); await page.selectOption('#box-found', 'ab'); await expect(answer).toContainText('Royal Tyrrell');
});
