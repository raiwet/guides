// The Logic Guide's tests
import { test, expect } from './.site/tests/kit/common.mjs';
import { load, guideTests, tool, type } from './.site/tests/kit/guide.mjs';

const DOCS = '../docs/logic';
const made = await load(['reasoning', 'fallacies', 'figures', 'practice', 'explorers', 'lessons'], 'Reasoning, Fallacies, Figures, Practice, Explorers, Lessons', DOCS), { Reasoning, Fallacies } = made;
const { read, write, tree, kind, same, check, groups, update, rows, FORMS } = Reasoning, TOOLS = ['table', 'argument', 'same', 'groups', 'evidence'];
guideTests({ name: 'Logic Guide', docs: DOCS, made, tools: TOOLS, examples: TOOLS });

test('it reads statements the usual ways', () => {
	for (const [said, right] of [['P and Q', 'P ∧ Q'], ['p&q', 'P ∧ Q'], ['P ^ Q', 'P ∧ Q'], ['P v Q', 'P ∨ Q'], ['P || Q', 'P ∨ Q'], ['~P', '¬P'], ['!!P', '¬¬P'], ['not P and Q', '¬P ∧ Q'], ['not (P and Q)', '¬(P ∧ Q)'], ['P or Q and R', 'P ∨ Q ∧ R'], ['(P or Q) and R', '(P ∨ Q) ∧ R'], ['P -> Q -> R', 'P → Q → R'], ['(P -> Q) -> R', '(P → Q) → R'], ['P <-> Q', 'P ↔ Q'], ['P iff Q', 'P ↔ Q'], ['P implies Q', 'P → Q'], ['P <=> Q', 'P ↔ Q'], ['[P & {Q}]', 'P ∧ Q'], ['P ⊕ Q', 'P ⊕ Q']]) expect(write(read(said).tree), said).toBe(right);
	for (const said of ['', 'P and', 'and P', '(P', 'P)', 'P Q', 'rain and P', 'P # Q', '()', 'not', 'P -> -> Q']) expect(read(said).problem, said).toBeTruthy();
	expect(same(tree('P or Q and R'), tree('P or (Q and R)'))).toBe(true); expect(same(tree('P -> Q -> R'), tree('P -> (Q -> R)'))).toBe(true); expect(same(tree('P -> Q -> R'), tree('(P -> Q) -> R'))).toBe(false);
	// What's written back always means the same as what went in
	for (const said of ['P xor Q xor R', 'P or (Q xor R)', '(P or Q) xor R', 'P - Q'.replace('-', '->'), '(P <-> Q) <-> R', 'P <-> (Q <-> R)', 'not (P -> Q) and R', 'P and (Q and R)', '(P -> Q) or R', 'P -> (Q or R)']) expect(same(tree(said), read(write(tree(said))).tree), said).toBe(true);
});

test('tables, kinds and arguments', () => {
	expect(rows([tree('P -> Q')]).map(({ worths }) => worths[0])).toEqual([true, false, true, true]);
	expect(rows([tree('P xor Q')]).map(({ worths }) => worths[0])).toEqual([false, true, true, false]);
	expect(kind(tree('P or not P'))).toBe('always'); expect(kind(tree('P and not P'))).toBe('never'); expect(kind(tree('((P -> Q) -> P) -> P'))).toBe('always'); expect(kind(tree('P -> Q'))).toBe('sometimes');
	for (const [one, two] of [['not (P and Q)', 'not P or not Q'], ['not (P or Q)', 'not P and not Q'], ['P -> Q', 'not Q -> not P'], ['P <-> Q', '(P and Q) or (not P and not Q)']]) expect(same(tree(one), tree(two)), one).toBe(true);
	for (const { name, premises, end, valid } of FORMS) expect(check(premises, end), name).toMatchObject({ valid, form: name });
	const argue = (premises, end) => check(premises.map(tree), tree(end));
	expect(argue(['(A and B) -> C', 'A and B'], 'C').form).toBe('Modus ponens'); expect(argue(['Q', 'P -> Q'], 'P')).toMatchObject({ valid: false, form: 'Affirming the consequent', against: { P: false, Q: true } });
	expect(argue(['P', 'not P'], 'Q')).toMatchObject({ valid: true, clash: true }); expect(argue(['P'], 'P or Q')).toMatchObject({ valid: true, form: null });
});

// The 15 arguments that work with nothing taken for granted, and 9 more that need each group to have something in it
test('groups: exactly the classic valid ones', () => {
	const HOW = ['all', 'no', 'some', 'not'], good = [], extra = [];
	for (const a of HOW) for (const b of HOW) for (const c of HOW) for (const [i, [first, second]] of [[['B', 'C'], ['A', 'B']], [['C', 'B'], ['A', 'B']], [['B', 'C'], ['B', 'A']], [['C', 'B'], ['B', 'A']]].entries()) {
		const { valid, ifReal } = groups([{ how: a, one: first[0], two: first[1] }, { how: b, one: second[0], two: second[1] }], { how: c, one: 'A', two: 'C' }), name = [a, b, c].map(how => ({ all: 'A', no: 'E', some: 'I', not: 'O' })[how]).join('') + (i + 1);
		if (valid) good.push(name); else if (ifReal) extra.push(name);
	}
	expect(good.sort()).toEqual(['AAA1', 'AEE2', 'AEE4', 'AII1', 'AII3', 'AOO2', 'EAE1', 'EAE2', 'EIO1', 'EIO2', 'EIO3', 'EIO4', 'IAI3', 'IAI4', 'OAO3']);
	expect(extra.sort()).toEqual(['AAI1', 'AAI3', 'AAI4', 'AEO2', 'AEO4', 'EAO1', 'EAO2', 'EAO3', 'EAO4']);
});

test('by hand: evidence, and Euler’s guess', () => {
	expect(update(0.05, 0.9, 0.1)).toBeCloseTo(0.045 / 0.14, 9); expect(update(0.5, 0.7, 0.7)).toBeCloseTo(0.5, 9); expect(update(0.01, 1, 0)).toBe(1); expect(update(0.5, 0, 0)).toBe(null);
	expect(2682440n ** 4n + 15365639n ** 4n + 18796760n ** 4n === 20615673n ** 4n).toBe(true);
	expect(new Set(Fallacies.map(({ id }) => id)).size).toBe(Fallacies.length); for (const { name, examples } of Fallacies) expect(examples.length, name).toBeGreaterThan(2);
});

test('the tools give the right answers, and say what’s wrong', async ({ page }) => {
	await page.goto('./');
	const result = page.locator('#tool-answer .result').first(), answer = page.locator('#tool-answer');
	await tool(page, 'table');
	await type(page, { 'table-words': 'P or ~P' }); await expect(result).toHaveText('Always true'); await type(page, { 'table-words': 'P -> Q' }); await expect(result).toHaveText('It depends'); await expect(answer).toContainText('3 of its 4');
	await type(page, { 'table-words': 'P and' }); await expect(answer).toContainText('stops too soon'); await type(page, { 'table-words': 'A&B&C&D&E&F&G&H' }); await expect(answer).toContainText('8 letters');
	await tool(page, 'argument');
	await type(page, { 'argument-premises': 'P -> Q\nnot Q', 'argument-end': 'not P' }); await expect(result).toHaveText('It’s valid'); await expect(answer).toContainText('Modus tollens');
	await type(page, { 'argument-premises': 'P -> Q\nQ', 'argument-end': 'P' }); await expect(result).toHaveText('It isn’t valid'); await expect(answer).toContainText('P is false, Q is true');
	await type(page, { 'argument-premises': 'P -> Q\nQ ?' }); await expect(answer).toContainText('In premise 2');
	await tool(page, 'same');
	await type(page, { 'same-one': 'P and Q', 'same-two': 'P or Q' }); await expect(result).toHaveText('They’re different'); await expect(answer).toContainText('The first is the stronger'); await type(page, { 'same-two': 'not (not P or not Q)' }); await expect(result).toHaveText('They say the same thing');
	await tool(page, 'groups');
	await expect(result).toHaveText('It follows'); await page.selectOption('#box-groups-end-how', 'some'); await expect(result).toHaveText('It doesn’t follow'); await expect(answer).toContainText('at least one of each');
	await page.selectOption('#box-groups-end-one', 'C'); await expect(answer).toContainText('two different groups');
	await tool(page, 'evidence');
	await type(page, { 'evidence-before': 5, 'evidence-right': 90, 'evidence-wrong': 10 }); await expect(result).toHaveText('32.1% likely'); await type(page, { 'evidence-times': 2 }); await expect(result).toHaveText('81% likely'); await type(page, { 'evidence-times': 'x' }); await expect(answer).toContainText('can’t be read');
});
