// The Geochemistry Guide's tests
import fs from 'node:fs/promises';
import vm from 'node:vm';
import { test, expect, toolTests } from './.site/tests/kit/common.mjs';

toolTests({ name: 'Geochemistry Guide', docs: '../docs/geochemistry' });

const script = name => fs.readFile(`../docs/geochemistry/assets/js/${name}.js`, 'utf8');
const NAMES = ['elements', 'chemistry', 'figures', 'practice', 'explorers', 'lessons'];
const { Elements, Chemistry, Figures, Practice, Explorers, Lessons } = vm.runInNewContext(`${(await Promise.all(NAMES.map(script))).join('\n')}; ({ Elements, Chemistry, Figures, Practice, Explorers, Lessons })`);
const plain = made => JSON.parse(JSON.stringify(made));
const dice = seed => () => (seed = seed * 48271 % 2147483647) / 2147483647;

// ── Against published numbers ────────────────
test('minerals, oxides and units match the textbook factors', () => {
	for (const [element, formula, wanted] of [['Cu', 'CuFeS2', 34.63], ['Cu', 'Cu5FeS4', 63.31], ['Zn', 'ZnS', 67.10], ['Pb', 'PbS', 86.60], ['Mo', 'MoS2', 59.94], ['K', 'K2O', 83.01], ['Ti', 'TiO2', 59.95], ['Li', 'Li2O', 46.45], ['Al', 'Al2O3', 52.93], ['U', 'U3O8', 84.80], ['W', 'CaWO4', 63.85], ['Li', 'LiAlSi2O6', 3.73]]) expect(100 * Chemistry.share(element, formula), formula).toBeCloseTo(wanted, 1);
	expect(Chemistry.ironOf({ Fe2O3: 1 })).toBeCloseTo(0.8998, 4);
	expect(Chemistry.UNITS['oz/ton']).toBeCloseTo(34.2857, 3);
	for (const { name, formula, element } of Elements.MINERALS) expect(Chemistry.share(element, formula), name).toBeGreaterThan(0);
	expect(Chemistry.atoms('Xx2')).toBe(null);
});

// The values are pyrolite's copies of Sun and McDonough (1989) and Rudnick and Gao (2003)
test('the rocks are the published ones', () => {
	const { NORMS, ROCKS } = Elements;
	for (const [set, element, value] of [[NORMS.chondrite, 'La', 0.237], [NORMS.chondrite, 'Lu', 0.0254], [NORMS.chondrite, 'Eu', 0.058], [NORMS.mantle, 'Nb', 0.713], [NORMS.mantle, 'Yb', 0.493], [NORMS.mantle, 'Sr', 21.1], [NORMS.morb, 'Zr', 74], [NORMS.morb, 'Yb', 3.05], [ROCKS.oib, 'La', 37], [ROCKS.oib, 'Ti', 17200], [ROCKS.crust, 'Pb', 17], [ROCKS.crust, 'Yb', 1.96]]) expect(set.values[element], element).toBe(value);
	expect(ROCKS.crust.values.K).toBeCloseTo(28000 * Chemistry.share('K', 'K2O'), -1);
	expect(ROCKS.crust.values.Ti).toBeCloseTo(6400 * Chemistry.share('Ti', 'TiO2'), -1);
	expect(ROCKS.crust.values.P).toBeCloseTo(1500 * Chemistry.share('P', 'P2O5'), -1);
	// By hand: (1/0.058) / sqrt(4.7/0.153 × 4/0.2055) and (31/0.237) / (1.96/0.17)
	const found = Chemistry.patternNumbers(ROCKS.crust.values, NORMS.chondrite.values, NORMS.mantle.values);
	expect(found['Eu/Eu*']).toBeCloseTo(0.705, 3); expect(found['La/Yb']).toBeCloseTo(11.35, 2); expect(found['Nb/Nb*']).toBeLessThan(0.3);
	expect(Chemistry.patternNumbers(ROCKS.morb.values, NORMS.chondrite.values, NORMS.mantle.values)['La/Yb']).toBeLessThan(0.8);
});

test('by hand: alteration, gains, sampling and streams', () => {
	const rock = { K2O: 3, MgO: 1, Na2O: 4, CaO: 2, FeO: 2, Al2O3: 14 };
	expect(Chemistry.ishikawa(rock)).toBeCloseTo(40, 6); expect(Chemistry.chloriteIndex(rock)).toBeCloseTo(30, 6);
	expect(Chemistry.weathering({ Al2O3: 101.961, CaO: 0, Na2O: 61.979, K2O: 0 })).toBeCloseTo(50, 2);  // pure albite
	const { scale, massChange, changes } = Chemistry.gains({ TiO2: 0.6, K2O: 2 }, { TiO2: 0.5, K2O: 3 }, ['TiO2']);
	expect(scale).toBeCloseTo(1.2, 9); expect(massChange).toBeCloseTo(20, 6); expect(changes.K2O.change).toBeCloseTo(1.6, 9); expect(changes.K2O.percent).toBeCloseTo(80, 6); expect(changes.TiO2.change).toBeCloseTo(0, 9);
	// A 1 mm ball of gold weighs 10.1 mg. In 50 g at 2 g/t there's 0.1 mg of gold
	expect(Chemistry.grainWeight(1)).toBeCloseTo(0.0101, 4); expect(Chemistry.grainsIn(2, 50, 1)).toBeCloseTo(0.0099, 4);
	expect(Chemistry.chanceOf(0, 1)).toBeCloseTo(0.3679, 4); expect(Chemistry.chanceOf(2, 3)).toBeCloseTo(0.2240, 4);
	expect(Chemistry.bell(1.96)).toBeCloseTo(0.975, 4); expect(Chemistry.bell(-1)).toBeCloseTo(0.1587, 4);
	expect(Chemistry.downstream(500, 20, 0.2, 1)).toBeCloseTo(116, 6);
	expect(Chemistry.inMelt(0, 0.25)).toBe(4); expect(Chemistry.inMelt(1, 0.25)).toBe(1); expect(Chemistry.inMelt(2, 0.25)).toBe(0.25);
	expect(Chemistry.pairSpread([[9, 11]])).toBeCloseTo(14.142, 3);  // sqrt(2) over a mean of 10
	expect(plain(Chemistry.threshold([1, 2, 3, 4, 100], false))).toEqual({ median: 3, threshold: expect.closeTo(5.9652, 4), flat: false });
	expect(plain(Chemistry.checkStandard([3.1, 2.1, 2.2, -2.1, 0, -2.5, 2.5], 0, 1).failed)).toEqual(['far', 'pair', 'pair', '', '', '', '']);
});

test('intercepts: cut-off, barren rock, gaps and caps', () => {
	const from = (start, grades) => grades.map((grade, i) => ({ from: start + i, to: start + i + 1, grade })), find = (rows, how) => plain(Chemistry.intercepts(rows, how)).map(({ from, to, grade }) => [from, to, Number(grade.toFixed(3))]);
	const rows = from(10, [0, 1, 3, 0.1, 0.1, 2, 0]);
	expect(find(rows, { cutoff: 1 })).toEqual([[11, 13, 2], [15, 16, 2]]);
	expect(find(rows, { cutoff: 1, waste: 1 })).toEqual([[11, 13, 2], [15, 16, 2]]);
	expect(find(rows, { cutoff: 1, waste: 2 })).toEqual([[11, 16, 1.24]]);
	expect(find(rows, { cutoff: 1.4, waste: 9 })).toEqual([[12, 13, 3], [15, 16, 2]]);  // joined, it would only be 1.3
	expect(find(rows, { cutoff: 1, least: 1.5 })).toEqual([[11, 13, 2]]);
	expect(find(rows, { cutoff: 1, cap: 2 })).toEqual([[11, 13, 1.5], [15, 16, 2]]);
	// Lengths count, order doesn't, and ground with no assay is zero
	expect(find([{ from: 5, to: 8, grade: 2 }, { from: 4, to: 5, grade: 10 }], { cutoff: 1 })).toEqual([[4, 8, 4]]);
	const [gap] = Chemistry.intercepts([{ from: 0, to: 1, grade: 4 }, { from: 2, to: 3, grade: 4 }], { cutoff: 1, waste: 1 });
	expect(gap.missing).toBe(true); expect(gap.grade).toBeCloseTo(8 / 3, 6); expect(gap.bestShare).toBeCloseTo(0.5, 6); expect(gap.rest).toBeCloseTo(2, 6);
});

test('it reads what people paste', () => {
	const read = text => plain(Chemistry.samples(text));
	expect(read('Sample La Ce Nd\nA-1 1 2 <3\nB 4 5 6')).toEqual([{ name: 'A-1', values: { La: 1, Ce: 2, Nd: 1.5 } }, { name: 'B', values: { La: 4, Ce: 5, Nd: 6 } }]);
	expect(read('La_ppm\tCe (ppm)\tTiO2_%\n1\t2\t3')).toEqual([{ name: 'Sample 1', values: { La: 1, Ce: 2, TiO2: 3 } }]);
	expect(read('Sample\tLa\tCe\tNd\nA one\t1\t\t6')).toEqual([{ name: 'A one', values: { La: 1, Nd: 6 } }]);
	expect(read('La 5\nK2O 2.8\nnonsense')).toEqual([{ name: 'Your rock', values: { La: 5, K2O: 2.8 } }]);
	expect(read('hello')).toEqual([]);
	expect(Chemistry.inPpm({ K2O: 2.8 }).K).toBeCloseTo(23244, -1);
	expect(plain(Chemistry.reading('< 0.02'))).toMatchObject({ value: 0.01, under: true }); expect(Chemistry.reading('>10000').value).toBe(10000); expect(Chemistry.reading('abc')).toBe(null);
	expect([0, 0.0123, 4.5678, 34.28, 999.6, 12345, 0.00000004].map(Figures.say)).toEqual(['0', '0.0123', '4.57', '34.3', '1,000', '12,300', '0.00000004']);
});

test('every element has one family and one place in the table', () => {
	const inFamilies = Object.values(Elements.FAMILIES).flatMap(({ elements }) => elements), places = Elements.TABLE.map(({ row, column }) => `${row}/${column}`);
	expect(new Set(inFamilies).size).toBe(inFamilies.length); expect(new Set(places).size).toBe(places.length);
	expect([...inFamilies].sort()).toEqual(Elements.TABLE.map(({ element }) => element).sort());
});

// ── The lessons and problems ─────────────────
test('every problem has one right answer, different wrong ones, and a reason for each', () => {
	const random = dice(5);
	for (const kind of Practice.KINDS) {
		expect(Lessons.find(kind.lesson)?.practice.includes(kind.id), kind.id).toBe(true);
		for (let i = 0; i < 200; i++) {
			const { ask, choices, worked, figure, after } = kind.make(random);
			expect(choices.filter(({ right }) => right).length, kind.id).toBe(1);
			expect(choices.length, kind.id).toBeGreaterThan(2);
			expect(new Set(choices.map(({ text }) => text)).size, `${kind.id}: ${ask}`).toBe(choices.length);
			for (const { right, why } of choices) if (!right) expect(why.length, kind.id).toBeGreaterThan(10);
			for (const drawing of [figure, after].filter(Boolean)) { const [name] = Object.keys(drawing); expect(Figures[name](drawing[name])).not.toMatch(/NaN|undefined|Infinity/); }
			expect(ask + worked + JSON.stringify(choices)).not.toMatch(/NaN|undefined|null/);
		}
	}
});

test('the control charts and altered rocks really show what they say', () => {
	const random = dice(11), kind = id => Practice.KINDS.find(one => one.id === id);
	for (let i = 0; i < 300; i++) {
		const { figure: { control: { off } }, choices } = kind('control').make(random), { failed } = Chemistry.checkStandard(off, 0, 1), right = choices.find(({ right }) => right).text;
		expect(failed.filter(why => why === 'far').length, right).toBe(right === 'One result fails' ? 1 : 0);
		expect(failed.filter(why => why === 'pair').length, right).toBe(right === 'Two in a row fail together' ? 2 : 0);
		expect(off.every(z => z > 0) || off.every(z => z < 0)).toBe(right === 'It leans to one side');
	}
	for (let i = 0; i < 100; i++) {
		const { after: { box: { dots: [, { ai, index }] } }, choices } = kind('alteration').make(random), right = choices.find(({ right }) => right).text;
		if (right === 'Chlorite') { expect(ai).toBeGreaterThan(85); expect(index).toBeGreaterThan(85); }
		if (right === 'Sericite') { expect(ai).toBeGreaterThan(80); expect(index).toBeLessThan(50); }
		if (right === 'Albite') expect(ai).toBeLessThan(25);
	}
});

test('every lesson is complete, and what you play with never breaks', () => {
	for (const { id, parts, check } of Lessons.LIST) {
		expect(check.choices.filter(([, right]) => right).length, id).toBe(1);
		for (const { explore, start } of parts.filter(part => part.explore)) {
			const { controls, show } = Explorers[explore], ends = controls.map(({ options, from, to, step }) => options ? options.map(([value]) => value) : [from, from + Math.floor((to - from) / step / 2) * step, to]);
			const every = ends.reduce((all, list, i) => all.flatMap(values => list.map(value => ({ ...values, [controls[i].id]: value }))), [start]);
			for (const values of every) {
				const { figures, words } = show(values);
				expect(words, `${id} ${JSON.stringify(values)}`).not.toMatch(/NaN|undefined|Infinity/);
				for (const drawing of figures) { const [name] = Object.keys(drawing); expect(Figures[name](drawing[name]), `${id} ${JSON.stringify(values)}`).not.toMatch(/NaN|undefined|Infinity/); }
			}
		}
	}
});

// ── The page ─────────────────────────────────
const tab = (page, name) => page.click(`label:has([name="view"][value="${name}"])`);
const tool = async (page, name) => { await tab(page, 'tools'); await page.click(`label:has([name="tool"][value="${name}"])`); };
const type = async (page, values) => { for (const [id, value] of Object.entries(values)) await page.fill(`#box-${id}`, String(value)); };
const pick = (page, id, value) => page.click(`label:has([name="pick-${id}"][value="${value}"])`);
const TOOLS = ['intercepts', 'convert', 'pattern', 'alteration', 'gains', 'checks', 'background'];

test('a lesson: play, check yourself, and it\u2019s remembered', async ({ page }) => {
	await page.goto('./');
	await page.locator('.lesson-row', { hasText: 'Elements, oxides and minerals' }).click();
	await expect(page.locator('.explorer-words')).toContainText('2.89% chalcopyrite');
	await page.locator('.explorer label', { hasText: 'Chalcocite' }).click();
	await expect(page.locator('.explorer-words')).toContainText('1.25% chalcocite');
	await page.locator('#lesson .answer-choice', { hasText: 'About 2%' }).click();
	await expect(page.locator('#lesson .answer')).toContainText('Yes.');
	await page.reload();
	await expect(page.locator('.lesson-title')).toHaveText('Elements, oxides and minerals');
	await page.click('text=All lessons');
	await expect(page.locator('.lesson-done')).toHaveCount(1);
});

test('practice keeps score, and explains', async ({ page }) => {
	await page.goto('./');
	await tab(page, 'practice');
	await page.selectOption('#practice-kind', 'average');
	await page.locator('#problem .answer-choice').first().click();
	await expect(page.locator('#problem .answer')).toContainText('Divided by');
	await expect(page.locator('#practice-kind option:checked')).toHaveText(/\([01] of 1\)/);
	await page.click('text=Read the lesson');
	await expect(page.locator('.lesson-title')).toHaveText('Drill intercepts');
});

test('intercepts from pasted assays, over two holes', async ({ page }) => {
	await page.goto('./');
	await tool(page, 'intercepts');
	await type(page, { 'hole-cutoff': 1, 'hole-waste': 2, 'hole-rows': 'A 10 11 1\nA 11 12 3\nA 12 14 0.1\nA 14 15 2\nB\t5\t6\t<0.5\nB\t6\t7\t9\nA 20 19 5' });
	await expect(page.locator('#tool-answer .result').first()).toHaveText('1 m at 9 g/t');
	await expect(page.locator('#tool-answer tbody tr')).toHaveCount(2);
	await expect(page.locator('#tool-answer tbody tr').first()).toHaveText(/A10155\s*1\.2448%/);
	await expect(page.locator('#tool-answer')).toContainText('1 result under the detection limit');
	await expect(page.locator('#tool-answer')).toContainText('1 row couldn\u2019t be read');
	await page.fill('#box-hole-rows', '10 12 3\n11 13 4');
	await expect(page.locator('#tool-answer')).toContainText('These rows overlap');
	await page.fill('#box-hole-cutoff', '');
	await expect(page.locator('#tool-answer')).toContainText('Type a cut-off');
});

test('converting', async ({ page }) => {
	await page.goto('./');
	await tool(page, 'convert');
	await page.fill('#box-amount', '0.45');
	await expect(page.locator('#tool-answer .result')).toHaveText('4,500 ppm');
	await page.selectOption('#box-substance', 'Cu');
	await expect(page.locator('#tool-answer')).toContainText('Chalcopyrite1.3%');
	await page.selectOption('#box-substance', 'K2O');
	await expect(page.locator('#tool-answer')).toContainText('K0.374%');
	await pick(page, 'amount-unit', 'oz/ton');
	await page.selectOption('#box-substance', '');
	await page.fill('#box-amount', '1');
	await expect(page.locator('#tool-answer')).toContainText('34.3 g/t');
});

test('spider plots, and names that aren\u2019t safe', async ({ page }) => {
	await page.goto('./');
	await tool(page, 'pattern');
	await page.fill('#box-pattern-rows', 'Sample\tLa\tCe\tSm\tEu\tGd\tYb\n<img src=x onerror=alert(1)>\t31\t63\t4.7\t1\t4\t1.96');
	await expect(page.locator('#tool-answer')).toContainText('0.705');
	await expect(page.locator('#tool-answer')).toContainText('Europium dips to 0.71');
	await expect(page.locator('#tool-answer .sample-key li')).toHaveText('<img src=x onerror=alert(1)>');
	await expect(page.locator('#tool-answer img')).toHaveCount(0);
	await pick(page, 'pattern-with', 'oib');
	await expect(page.locator('#tool-answer .sample-key li')).toHaveCount(2);
});

test('alteration, gains, lab checks and background', async ({ page }) => {
	await page.goto('./');
	const result = page.locator('#tool-answer .result').first(), answer = page.locator('#tool-answer');
	await tool(page, 'alteration');
	await type(page, { 'rock-K2O': 3, 'rock-MgO': 1, 'rock-Na2O': 4 });
	await expect(answer).toContainText('Still needs CaO');
	await type(page, { 'rock-CaO': 2, 'rock-FeO': 2 });
	await expect(result).toHaveText('Alteration index 40'); await expect(answer).toContainText('Chlorite index 30');
	await tool(page, 'gains');
	await type(page, { 'gain-rows': 'TiO2 0.6 0.5\nAl2O3 15 12.5\nK2O 2 3', 'gain-still': '' });
	await expect(result).toHaveText('Gained 20% of its mass'); await expect(answer.locator('tbody')).toContainText('+1.6+80%');
	await page.fill('#box-gain-still', 'Zr');
	await expect(answer).toContainText('isn\u2019t in the list');
	await tool(page, 'checks');
	await type(page, { 'standard-value': 10, 'standard-spread': 1, 'standard-rows': '10\n9\n14\n11' });
	await expect(result).toHaveText('1 of 4 fail'); await expect(answer).toContainText('Number 3 (14)');
	await pick(page, 'check-kind', 'pair');
	await page.fill('#box-pair-rows', '9 11\n9 11\n9 11');
	await expect(result).toContainText('14%');
	await pick(page, 'check-kind', 'blank');
	await type(page, { 'blank-limit': 0.005, 'blank-rows': '<0.005\n0.3' });
	await expect(result).toHaveText('1 blank isn\u2019t clean');
	await tool(page, 'background');
	await page.fill('#box-background-rows', 'a 9\nb 10\nc 11\nd 12\ne 10\nf 9\ng 11\nh 13\ni 8\nj 200');
	await expect(answer.locator('tbody tr')).toHaveCount(1); await expect(answer.locator('tbody')).toContainText('j200');
	await page.reload();
	await expect(answer.locator('tbody')).toContainText('j200');
});

test('every example works', async ({ page }) => {
	await page.goto('./');
	for (const name of TOOLS.filter(name => name !== 'convert')) {
		await tool(page, name);
		await page.click('#tool-fields .example');
		await expect(page.locator('#tool-answer .figure').first(), name).toBeVisible();
	}
});

test('on a phone, nothing is wider than the screen', async ({ page }) => {
	await page.setViewportSize({ width: 360, height: 740 });
	await page.goto('./');
	const wide = () => page.evaluate(() => document.documentElement.scrollWidth);
	for (const { title } of Lessons.LIST) {
		await page.locator('.lesson-row', { has: page.locator(`b:text-is("${title}")`) }).click();
		expect(await wide(), title).toBeLessThanOrEqual(360);
		await page.click('text=All lessons');
	}
	await tab(page, 'practice');
	for (const { id } of Practice.KINDS) { await page.selectOption('#practice-kind', id); await page.locator('#problem .answer-choice').first().click(); expect(await wide(), id).toBeLessThanOrEqual(360); }
	for (const name of TOOLS) { await tool(page, name); if (name !== 'convert') await page.click('#tool-fields .example'); expect(await wide(), name).toBeLessThanOrEqual(360); }
});
