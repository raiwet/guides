// The Chemistry Guide's tests
import { test, expect } from './.site/tests/kit/common.mjs';
import { load, guideTests, tool, type, pick } from './.site/tests/kit/guide.mjs';

const DOCS = '../docs/chemistry';
const made = await load(['elements', 'reactions', 'figures', 'practice', 'explorers', 'lessons'], 'Elements, Reactions, Figures, Practice, Explorers, Lessons', DOCS), { Elements, Reactions } = made;
const TOOLS = ['mass', 'balance', 'ph', 'solution', 'gas', 'elements'];
guideTests({ name: 'Chemistry Guide', docs: DOCS, made, tools: TOOLS, examples: TOOLS.filter(name => name !== 'elements') });

test('the elements are all there, each in its own place', () => {
	const { LIST, BY } = Elements;
	expect(LIST.length).toBe(118); expect(new Set(LIST.map(({ symbol }) => symbol)).size).toBe(118); expect(new Set(LIST.map(({ column, row }) => `${column} ${row}`)).size).toBe(118);
	for (const { column, row, mass } of LIST) expect(column >= 1 && column <= 18 && row >= 1 && row <= 9 && mass > 0).toBe(true);
	// IUPAC's standard atomic weights, and the Pauling scale as the CRC Handbook lists it
	for (const [symbol, number, mass, pull] of [['H', 1, 1.008, 2.2], ['O', 8, 15.999, 3.44], ['Cl', 17, 35.45, 3.16], ['Fe', 26, 55.845, 1.83], ['Au', 79, 196.967, 2.4], ['U', 92, 238.029, 1.7]]) expect(BY[symbol]).toMatchObject({ number, mass: expect.closeTo(mass, 2), pull: expect.closeTo(pull, 6) });
});

test('it reads formulas, and says what’s wrong with bad ones', () => {
	const { read, mass, pretty } = Reactions;
	for (const [words, counts] of [['H2O', { H: 2, O: 1 }], ['Ca(OH)2', { Ca: 1, O: 2, H: 2 }], ['CuSO4*5H2O', { Cu: 1, S: 1, O: 9, H: 10 }], ['CaSO₄·2H₂O', { Ca: 1, S: 1, O: 6, H: 4 }], ['K4[Fe(CN)6]', { K: 4, Fe: 1, C: 6, N: 6 }], ['Al2(SO4)3', { Al: 2, S: 3, O: 12 }], ['CO', { C: 1, O: 1 }], ['Co', { Co: 1 }], ['NaCl(aq)', { Na: 1, Cl: 1 }]]) expect({ ...read(words).counts }, words).toEqual(counts);
	for (const words of ['', 'nacl', 'Xx', 'H2(', 'H2)', 'NA', 'SO4^2-', 'H0', 'H2O*', '2', '<b>']) expect(read(words).problem, words).toBeTruthy();
	expect(mass('H2SO4')).toBeCloseTo(98.07, 1); expect(mass('CaCO3')).toBeCloseTo(100.09, 1); expect(mass('NaCl')).toBeCloseTo(58.44, 1);
	expect(2 * mass('KCl') / mass('K2O')).toBeCloseTo(1.583, 3);  // what the lesson on moles says
	expect(pretty('CuSO4*5H2O')).toBe('CuSO₄·5H₂O');
});

test('it balances, and every answer really does balance', () => {
	const { balance } = Reactions;
	for (const [words, numbers] of [['H2 + O2 -> H2O', '2,1,2'], ['Fe + O2 = Fe2O3', '4,3,2'], ['C3H8 + O2 → CO2 + H2O', '1,5,3,4'], ['KMnO4 + HCl -> KCl + MnCl2 + H2O + Cl2', '2,16,2,2,8,5'], ['FeS2 + O2 + H2O -> Fe(OH)3 + H2SO4', '4,15,14,4,8'], ['2H2O -> 2H2 + O2', '2,2,1'], ['CuSO4*5H2O -> CuSO4 + H2O', '1,1,5'], ['K4Fe(CN)6 + H2SO4 + H2O -> K2SO4 + FeSO4 + (NH4)2SO4 + CO', '1,6,6,2,1,3,6']]) {
		const { left, numbers: found, counts } = balance(words), total = {};
		expect(found.join(), words).toBe(numbers);
		counts.forEach((count, i) => { for (const [symbol, many] of Object.entries(count)) total[symbol] = (total[symbol] ?? 0) + many * found[i] * (i < left.length ? 1 : -1); });
		expect(Object.values(total).every(value => value === 0), words).toBe(true);
	}
	for (const words of ['Fe -> Cu', 'H2 + O2', 'H2 + O2 -> H2O2 + H2O', '-> H2O', 'H2 + -> H2O', 'CO -> CO2']) expect(balance(words).problem, words).toBeTruthy();
});

test('by hand: pH, gases, bonds and what dissolves', () => {
	const { pH, gas, bond, settle, dissolves, enough, ionic } = Reactions;
	expect(pH(0.01, null, false)).toBeCloseTo(2, 6); expect(pH(0.01, null, true)).toBeCloseTo(12, 6); expect(pH(0, null, false)).toBeCloseTo(7, 6);
	expect(pH(0.1, 1.75e-5, false)).toBeCloseTo(2.88, 2); expect(pH(0.1, 1.77e-5, true)).toBeCloseTo(11.12, 2); expect(pH(1e-8, null, false)).toBeCloseTo(6.98, 2);  // water's own share counts
	expect(gas({ P: 101.325, n: 1, T: 0 })).toBeCloseTo(22.414, 3); expect(gas({ V: 22.414, n: 1, T: 0 })).toBeCloseTo(101.325, 2); expect(gas({ P: 101.325, V: 22.414, T: 0 })).toBeCloseTo(1, 4); expect(gas({ P: 101.325, V: 22.414, n: 1 })).toBeCloseTo(0, 1);
	expect(bond(0.93, 3.16).kind).toBe('ionic'); expect(bond(2.2, 3.44).kind).toBe('polar'); expect(bond(2.55, 2.2).kind).toBe('even');
	expect([...settle(100, 0, 4)]).toEqual([20, 80]); expect([...settle(0, 100, 4)]).toEqual([20, 80]);
	expect(dissolves('sylvite', 20)).toBe(34.2); expect(dissolves('sylvite', 100)).toBeCloseTo(56.3, 3); expect(dissolves('halite', 10)).toBeCloseTo(35.85, 6);
	expect(enough(50, 35) / enough(50, 25)).toBeCloseTo(1.92, 2);  // the "10 degrees doubles it" rule, for a hill of 50
	expect(ionic(['Ca', 2], ['PO4', 3])).toBe('Ca3(PO4)2'); expect(ionic(['Mg', 2], ['O', 2])).toBe('MgO'); expect(ionic(['Al', 3], ['OH', 1])).toBe('Al(OH)3');
});

test('the tools give the right answers, and say what’s wrong', async ({ page }) => {
	await page.goto('./');
	const result = page.locator('#tool-answer .result').first(), answer = page.locator('#tool-answer');
	await tool(page, 'mass');
	await type(page, { formula: 'Fe2O3', 'formula-grams': 100 }); await expect(result).toHaveText('159.69 g a mole'); await expect(answer).toContainText('Iron269.94%69.94');
	await type(page, { formula: 'nacl' }); await expect(answer).toContainText('“na” should be “Na”');
	await tool(page, 'balance');
	await type(page, { reaction: 'H2 + O2 -> H2O', 'reaction-grams': 4.032 }); await expect(result).toHaveText('2 H₂ + O₂ → 2 H₂O'); await expect(answer).toContainText('H₂O (made)236.03');
	await expect(page.locator('#box-reaction-which option')).toHaveText(['H₂', 'O₂', 'H₂O']);
	await page.selectOption('#box-reaction-which', '1'); await type(page, { 'reaction-grams': 32 }); await expect(answer).toContainText('H₂O (made)2');
	await tool(page, 'ph');
	await type(page, { 'ph-strength': 0.1 }); await expect(result).toHaveText('pH 2.88'); await page.selectOption('#box-ph-what', 'hydrochloric'); await expect(result).toHaveText('pH 1.00');
	await tool(page, 'solution');
	await type(page, { 'solution-formula': 'NaCl', 'solution-strength': 1, 'solution-volume': 1000 }); await expect(result).toHaveText('Weigh out 58.44 g');
	await pick(page, 'solution-kind', 'dilute'); await type(page, { 'dilute-from': 12, 'dilute-to': 1, 'dilute-final': 600 }); await expect(result).toHaveText('50 mL, topped up to 600 mL');
	await type(page, { 'dilute-to': 20 }); await expect(answer).toContainText('can’t make it stronger');
	await tool(page, 'gas');
	await type(page, { 'gas-pressure': 101.325, 'gas-moles': 1, 'gas-warm': 0, 'gas-formula': 'H2S' }); await expect(result).toHaveText('22.41 L'); await expect(answer).toContainText('settles in low spots');
	await type(page, { 'gas-warm': -300 }); await expect(answer).toContainText('as cold as');
	await tool(page, 'elements');
	await expect(result).toHaveText('Copper, Cu'); await page.selectOption('#box-element-one', 'Na'); await page.selectOption('#box-element-other', 'Cl'); await expect(answer).toContainText('ionic');
	await page.selectOption('#box-element-other', 'K'); await expect(answer).toContainText('alloy'); await page.selectOption('#box-element-other', 'He'); await expect(answer).toContainText('hardly bonds');
});
