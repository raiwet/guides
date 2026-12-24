// The Philosophy Guide's tests
import { test, expect } from './.site/tests/kit/common.mjs';
import { load, guideTests, tool, type, pick } from './.site/tests/kit/guide.mjs';

const DOCS = '../docs/philosophy';
const made = await load(['thinkers', 'figures', 'practice', 'explorers', 'lessons'], 'Thinkers, Figures, Practice, Explorers, Lessons', DOCS), { Thinkers } = made;
const { LIST, FIELDS, LENSES, find, shared, alive, dates } = Thinkers, TOOLS = ['look', 'alive', 'dilemma', 'argue'];
guideTests({ name: 'Philosophy Guide', docs: DOCS, made, tools: TOOLS, examples: TOOLS });

test('the thinkers are complete, and their dates make sense', () => {
	expect(LIST.length).toBeGreaterThan(35); expect(new Set(LIST.map(({ name }) => name)).size).toBe(LIST.length); expect(new Set(LIST.map(({ idea }) => idea)).size).toBe(LIST.length);
	for (const { name, born, died, where, fields, idea, work } of LIST) { expect(where && idea && work, name).toBeTruthy(); expect(fields.every(id => FIELDS[id]), name).toBe(true); expect((died ?? new Date().getFullYear()) - born, name).toBeGreaterThan(30); expect((died ?? born + 50) - born, name).toBeLessThan(105); }
	for (const id of Object.keys(FIELDS)) expect(LIST.filter(({ fields }) => fields.includes(id)).length, id).toBeGreaterThan(1);
	expect(LENSES.length).toBe(5);
});

test('who was alive when', () => {
	expect(shared(find('David Hume'), find('Immanuel Kant'))).toBe(52); expect(shared(find('Plato'), find('Aristotle'))).toBe(36); expect(shared(find('Socrates'), find('Aristotle'))).toBeLessThan(0);
	expect(alive(find('Plato'), -400)).toBe(true); expect(alive(find('Plato'), -347)).toBe(false); expect(alive(find('Peter Singer'), 2020)).toBe(true);
	expect(dates(find('Epictetus'))).toBe('50 to 135'); expect(dates(find('Plato'))).toBe('428 BCE to 348 BCE');
});

test('the tools give the right answers, and say what’s wrong', async ({ page }) => {
	await page.goto('./');
	const result = page.locator('#tool-answer .result').first(), answer = page.locator('#tool-answer');
	await tool(page, 'look');
	await type(page, { 'look-for': 'hume' }); await expect(result).toHaveText('David Hume'); await expect(answer).toContainText('Alive at the same time'); await type(page, { 'look-for': 'soren' }); await expect(result).toHaveText('Søren Kierkegaard'); await type(page, { 'look-for': 'zzz' }); await expect(answer).toContainText('Nobody'); await type(page, { 'look-for': '' }); await page.selectOption('#box-look-field', 'faith'); await expect(result).toContainText('thinkers');
	await tool(page, 'alive');
	await page.selectOption('#box-alive-one', 'Socrates'); await page.selectOption('#box-alive-two', 'Aristotle'); await expect(result).toHaveText('They missed each other'); await expect(answer).toContainText('about 15 years before'); await page.selectOption('#box-alive-two', 'Plato'); await expect(result).toHaveText('Their lives overlapped'); await page.selectOption('#box-alive-two', 'Socrates'); await expect(answer).toContainText('two different');
	await tool(page, 'dilemma');
	await expect(answer).toContainText('Type the two things'); await type(page, { 'dilemma-one': 'Go', 'dilemma-two': 'Stay.' }); await expect(answer).toContainText('at least one'); await pick(page, 'dilemma-results', 'one'); await expect(result).toHaveText('They point one way'); await pick(page, 'dilemma-duty', 'two'); await expect(result).toHaveText('The lenses disagree'); await expect(answer).toContainText('“Stay”: duty');
	await tool(page, 'argue');
	await type(page, { 'argue-reasons': 'It is natural', 'argue-end': 'It is good.' }); await expect(answer).toContainText('From “is” to “ought”'); await expect(answer).toContainText('Only one reason'); await type(page, { 'argue-reasons': 'Everyone lies\nLying is bad' }); await expect(answer).toContainText('single exception'); await expect(answer).not.toContainText('From “is”'); await type(page, { 'argue-end': '' }); await expect(answer).toContainText('at least one reason');
});
