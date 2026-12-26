// The Geochemistry Guide's tests
import { test, expect } from './.site/tests/kit/common.mjs';
import { load, guideTests, tab, tool, type, pick } from './.site/tests/kit/guide.mjs';

const DOCS = '../docs/geochemistry', TOOLS = ['intercepts', 'convert', 'rock', 'pattern', 'enrich', 'alteration', 'molar', 'gains', 'clays', 'sulphur', 'salt', 'checks', 'background', 'level', 'together', 'catchment', 'grains', 'equivalent', 'tenor', 'brine', 'cases', 'terms'];
const made = await load(['../../../assets/js/cases', 'places', 'elements', 'chemistry', 'sums', 'facts', 'figures', 'practice', 'explorers', 'lessons'], 'Elements, Chemistry, Sums, Facts, Figures, Practice, Explorers, Lessons', DOCS), { Elements, Chemistry, Sums, Facts, Figures, Practice, Explorers } = made;
guideTests({ name: 'Geochemistry Guide', docs: DOCS, made, tools: TOOLS, examples: TOOLS.filter(name => !['convert', 'cases', 'terms'].includes(name)) });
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

test('counting atoms, isotopes, salt and money', () => {
	const mica = Chemistry.inPpm({ K2O: 11.81, Al2O3: 38.4 }), spar = Chemistry.inPpm({ K2O: 16.92, Al2O3: 18.32 });  // the pure minerals
	expect(Sums.perAl(mica, 'K')).toBeCloseTo(1 / 3, 2); expect(Sums.perAl(spar, 'K')).toBeCloseTo(1, 2);
	expect(Sums.magnesiumNumber(Chemistry.inPpm({ MgO: 40.304, FeO: 71.844 }))).toBeCloseTo(50, 2);
	expect(Sums.aluminous(Chemistry.inPpm({ Al2O3: 101.961, CaO: 0, Na2O: 61.979, K2O: 0 }))).toBeCloseTo(1, 3);
	expect(Sums.carbonate(Chemistry.inPpm({ CO2: 44.009, CaO: 56.077 }))).toBeCloseTo(1, 4);
	expect(Chemistry.inPpm({ FeO: 1, Fe2O3: 1 }).Fe).toBeCloseTo(7773 + 6994, -1);  // iron both ways is added up
	expect(Sums.weathered(Chemistry.inPpm({ Al2O3: 18.9, CaO: 1.3, Na2O: 1.2, K2O: 3.7 }))).toBeCloseTo(69.4, 1);  // average shale
	// Seal (2006): 8.7 and 6.1 per mil give about 257 °C
	expect(Sums.sulphurHeat('sphalerite', 'galena', 2.6)).toBeCloseTo(256.7, 1); expect(Sums.sulphurGap('sphalerite', 'galena', 256.73)).toBeCloseTo(2.6, 3);
	// Bodnar (1993): ice and salt melt together at -21.2 °C, at 23.2%
	expect(Sums.saltiness(21.2)).toBeCloseTo(23.18, 2); expect(Sums.saltiness(0)).toBe(0);
	expect(Sums.decayed(4468.3, Sums.HALF.u238)).toBeCloseTo(0.5, 6);
	expect(Sums.uraniumLead(4567)).toBeCloseTo(0.625, 2);  // the first solids in the solar system
	expect(Sums.potash(63.17)).toBeCloseTo(100, 1); expect(Sums.LCE).toBeCloseTo(5.323, 2);
	expect(Sums.equivalent([{ grade: 1, unit: '%', price: 4.5, recovery: 88 }], { unit: '%', price: 4.5, recovery: 88 })).toBeCloseTo(1, 9);
	expect(Sums.rockValue([{ grade: 31.1034768, unit: 'g/t', price: 3000 }])).toBeCloseTo(3000, 6);
	expect(Sums.tenor(1.5, 30)).toBeCloseTo(1.785, 3);
});

test('clays add back up to the rock they came from', () => {
	const { CLAYS } = Sums, W = Elements.WEIGHTS, mix = { dravite: 0.4, illite: 1.2, sudoite: 0.6, kaolin: 0.8 }, ppm = { Al: 0, K: 0, Mg: 0, B: 0 };
	for (const [name, percent] of Object.entries(mix)) { const units = percent / CLAYS[name].weight, { by, count, al, mg } = CLAYS[name]; if (by !== 'Al') ppm[by] += units * count * W[by] * 1e4; ppm.Al += units * al * W.Al * 1e4; ppm.Mg += units * mg * W.Mg * 1e4; }
	for (const [name, percent] of Object.entries(mix)) expect(Sums.clays(ppm).found[name], name).toBeCloseTo(percent, 6);
	// Each clay's weight, from its own formula
	for (const [name, formula] of [['illite', 'K0.8Al2.8Si3.2O12H2'], ['sudoite', 'Mg2Al4Si3O18H8'], ['kaolin', 'Al2Si2O9H4'], ['dravite', 'NaMg3Al6B3Si6O31H4']]) expect(Chemistry.weight(formula), name).toBeCloseTo(CLAYS[name].weight, 0);
});

// The patterns were checked against numpy
test('a pile of data: boxes, levelling, ranks and patterns', () => {
	expect(plain(Sums.boxOf([1, 2, 3, 4, 5, 6, 7, 8, 9, 40]))).toEqual({ low: 3.25, middle: 5.5, high: 7.75, from: 1, to: 9, out: [40] });
	const rows = [1, 2, 4, 8, 16].flatMap(value => [{ group: 'a', value }, { group: 'b', value: value * 10 }]), { rows: done } = Sums.level(rows);
	for (let i = 0; i < rows.length; i += 2) expect(done[i].level).toBeCloseTo(done[i + 1].level, 9);  // ten times apart, and the same once levelled
	expect(Sums.spearman([1, 2, 3, 4, 6], [1, 5, 2, 8, 3])).toBeCloseTo(0.5, 9); expect(Sums.spearman([1, 2, 3], [1, 10, 1e6])).toBeCloseTo(1, 9);
	const [first, second] = Sums.directions([[1, 2, 3, 4, 6], [2, 1, 4, 3, 7], [5, 3, 3, 1, 0], [1, 5, 2, 8, 3]]);
	expect(first.share).toBeCloseTo(0.698385, 5); expect(second.share).toBeCloseTo(0.297472, 5);
	[0.996428, 0.841106, -0.978176, 0.369303].forEach((value, i) => expect(first.pull[i]).toBeCloseTo(value, 5));
	expect(Chemistry.mean(Sums.balanced([1, 20, 300]))).toBeCloseTo(0, 9);
});

test('every word is complete, and there’s only one of each', () => {
	expect(new Set(Facts.TERMS.map(({ name }) => name)).size).toBe(Facts.TERMS.length); expect(Facts.TERMS.length).toBeGreaterThan(85);
	for (const { name, group, means, note } of Facts.TERMS) { expect(Facts.GROUPS, name).toContain(group); expect(means, name).not.toMatch(/\.$/); expect(note, name).toMatch(/[.?)”]$/); }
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
	// Units: beside the name, on the row under it, and beside the number
	expect(read('Sample Au_ppb Al_pct TiO2_ppm\nA 5 7 3000')).toEqual([{ name: 'A', values: { Au: 0.005, Al: 70000, TiO2: 0.3 } }]);
	expect(read('Sample\tAu\tAl\tAs\n\tppb\t%\tppm\nA\t5\t7\t9')).toEqual([{ name: 'A', values: { Au: 0.005, Al: 70000, As: 9 } }]);
	expect(read('Au 5 ppb\nAl_pct 7\nAs 9')).toEqual([{ name: 'Your rock', values: { Au: 0.005, Al: 70000, As: 9 } }]);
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

// ── The page ─────────────────────────────────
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

test('what a rock was, and what it turned to', async ({ page }) => {
	await page.goto('./');
	const result = page.locator('#tool-answer .result').first(), answer = page.locator('#tool-answer');
	await tool(page, 'rock');
	await page.fill('#box-rock-list', 'SiO2 44\nTiO2 1.2\nAl2O3 14\nFeO 10\nMgO 7\nCaO 9\nNa2O 2\nK2O 0.3\nLOI 12\nZr 72\nY 26');
	await expect(result).toHaveText('It adds up to 99.5%');
	await expect(answer.locator('tbody')).toContainText('SiO₂ without the LOI, %50.3');
	await expect(answer.locator('tbody')).toContainText('As a lava, it’s likeBasalt'); await expect(answer.locator('tbody')).toContainText('Familytholeiitic');
	await tool(page, 'molar');
	await page.fill('#box-molar-rows', 'Al2O3 38.4\nK2O 11.8\nNa2O 0.1');
	await expect(result).toHaveText('White mica');
	await tool(page, 'clays');
	await page.fill('#box-clay-rows', 'Al2O3 1.1\nK2O 0.1\nMgO 0.03\nB 43');
	await expect(result).toHaveText('Mostly kaolin');
	await tool(page, 'enrich');
	await page.fill('#box-enrich-rows', 'As 48\nCu 28');
	await expect(result).toHaveText('As stands out'); await expect(answer).toContainText('10 times average upper crust');
	await pick(page, 'enrich-with', 'shale');
	await page.fill('#box-enrich-rows', 'Al_pct 5\nMo 10');
	await expect(answer).toContainText('Mo is 20 times average shale, for the same amount of clay');
});

test('isotopes, old fluids and money', async ({ page }) => {
	await page.goto('./');
	const result = page.locator('#tool-answer .result').first(), answer = page.locator('#tool-answer');
	await tool(page, 'sulphur');
	await type(page, { 'iso-one-delta': '8.7', 'iso-two-delta': '6.1' });
	await expect(result).toHaveText('About 257 °C');  // Seal's worked example
	await page.fill('#box-iso-two-delta', '9.5');
	await expect(result).toHaveText('They’re the wrong way round');
	await tool(page, 'salt');
	await page.fill('#box-ice-melts', '\u22121.9');
	await expect(result).toHaveText('3.2% salt');
	await page.fill('#box-ice-melts', '-30');
	await expect(answer).toContainText('can’t go below');
	await tool(page, 'equivalent');
	await page.fill('#box-metal-rows', 'Cu 0.45% 4.50 88\nAu 0.3 g/t 3,000 70');
	await expect(result).toHaveText('0.682% Cu equivalent');
	await tool(page, 'tenor');
	await page.fill('#box-tenor-rows', '0.6 0.2 3\n1.5 0.2 30');
	await expect(result).toHaveText('7.14% nickel in the sulphide');
	await tool(page, 'brine');
	await type(page, { k2o: 25, li: 120, 'li-caught': 100, 'li-flow': '1,000' });
	await expect(result).toHaveText('39.6% sylvite'); await expect(answer).toContainText('233 tonnes a year');
});

test('surveys: levelling, creeks, gold grains and gangs', async ({ page }) => {
	await page.goto('./');
	const result = page.locator('#tool-answer .result').first(), answer = page.locator('#tool-answer');
	await tool(page, 'level'); await page.click('#tool-fields .example');
	await expect(result).toHaveText('1 sample stands out'); await expect(answer).toContainText('OLD-8');
	await tool(page, 'catchment');
	await type(page, { 'creek-background': 20, 'creek-rows': 'A 60 1\nB 45 20' });
	await expect(result).toHaveText('Walk up B');
	await tool(page, 'grains');
	await page.fill('#box-gold-rows', 'A 8 0 0 12\nB 10 10 2 2');
	await expect(result).toHaveText('Start up-ice of B'); await expect(answer.locator('tbody')).toContainText('A150%');
	await tool(page, 'together'); await page.click('#tool-fields .example');
	await expect(answer).toContainText('The biggest pattern is');
	await tool(page, 'terms'); await page.fill('#box-terms-find', 'tenor');
	await expect(answer.locator('h3').first()).toHaveText('Tenor');
});

test('notable places can be looked up', async ({ page }) => {
	await page.goto('./'); await tool(page, 'cases');
	const answer = page.locator('#tool-answer'); await expect(answer.locator('.case')).toHaveCount(31);
	await page.selectOption('#box-cases-region', 'Canada'); await expect(answer.locator('.case')).toHaveCount(12);
	await page.selectOption('#box-cases-region', ''); await page.fill('#box-cases-find', 'Casa Berardi'); await expect(answer.locator('h3').first()).toHaveText('Casa Berardi');
	await page.fill('#box-cases-find', 'zzz'); await expect(answer).toContainText('No place here matches');
});
