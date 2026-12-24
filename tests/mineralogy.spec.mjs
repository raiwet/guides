// The Mineralogy Guide's tests
import fs from 'node:fs/promises';
import vm from 'node:vm';
import { test, expect, toolTests } from './.site/tests/kit/common.mjs';

toolTests({ name: 'Mineralogy Guide' });

const script = name => fs.readFile(`../docs/assets/js/${name}.js`, 'utf8');
const NAMES = ['minerals', 'optics', 'crystals', 'formulas', 'figures', 'practice', 'explorers', 'lessons'];
const { Minerals, Optics, Crystals, Formulas, Figures, Practice, Explorers, Lessons } = vm.runInNewContext(`${(await Promise.all(NAMES.map(script))).join('\n')}; ({ Minerals, Optics, Crystals, Formulas, Figures, Practice, Explorers, Lessons })`);
const plain = made => JSON.parse(JSON.stringify(made));
const dice = seed => () => (seed = seed * 48271 % 2147483647) / 2147483647;

// ── Against published numbers ────────────────
// The angles textbooks give between cleavages, from the size of each mineral's cell
test('cleavages meet at the angles they should', () => {
	const { angle } = Crystals, { CRYSTALS, BREAKS } = Minerals;
	expect(angle([9.9, 18, 5.3, 90, 105, 90], [1, 1, 0], [1, -1, 0])).toBeCloseTo(2 * BREAKS.amphibole.angles[0], 0);      // 56
	expect(Math.abs(180 - angle([9.7, 8.9, 5.25, 90, 106, 90], [1, 1, 0], [1, -1, 0]) - 2 * BREAKS.pyroxene.angles[0])).toBeLessThan(1);  // 87
	expect(angle(CRYSTALS.trigonal.cell, [1, 0, 4], [0, -1, 4])).toBeCloseTo(74.94, 1);  // calcite's 105 degrees 5 minutes, from the other side
	expect(angle(CRYSTALS.triclinic.cell, [0, 0, 1], [0, 1, 0])).toBeCloseTo(86.4, 0);   // albite
	expect(angle(CRYSTALS.hexagonal.cell, [1, 0, 0], [0, 1, 0])).toBeCloseTo(60, 6);
});

test('every crystal closes, and each face has its match', () => {
	for (const [name, crystal] of Object.entries(Minerals.CRYSTALS)) {
		const faces = Crystals.solid(crystal), corners = new Set(faces.flatMap(({ corners }) => corners.map(point => point.map(value => (value + 0).toFixed(3).replace('-0.000', '0.000')).join())));
		expect(faces.length, name).toBe(crystal.faces.length * 2);
		// Euler: faces + corners - edges is 2 for any closed solid
		expect(faces.length + corners.size - faces.reduce((sum, { corners }) => sum + corners.length, 0) / 2, name).toBe(2);
	}
});

test('interference colours come in the right order', () => {
	expect(Optics.colour(0)).toEqual([0, 0, 0]); expect(Optics.colour(600, 0)).toEqual([0, 0, 0]);
	const strongest = late => { const [red, green, blue] = Optics.colour(late); return red > green && red > blue ? 'red' : green > blue ? 'green' : 'blue'; };
	expect(strongest(480)).toBe('red'); expect(strongest(630)).toBe('blue'); expect(strongest(800)).toBe('green');
	const [red, green, blue] = Optics.colour(200); expect(Math.max(red, green, blue) - Math.min(red, green, blue)).toBeLessThan(50);  // grey
	const [r, g, b] = Optics.colour(5000); expect(Math.max(r, g, b) - Math.min(r, g, b)).toBeLessThan(40);  // washed out
	// 0.009 at 30 µm is 270 nm. Quartz should be grey or white, olivine second order or more
	expect(Optics.nameOf(Optics.retardation(0.009))).toBe('white'); expect(Optics.order(Optics.retardation(0.009))).toBe(1); expect(Optics.order(Optics.retardation(0.04))).toBe(3);
});

test('interference figures: crosses, curves and signs', () => {
	const at = (x, y, how) => Optics.figure({ x, y, split: 0.027, ...how }), sum = colour => colour.reduce((all, value) => all + value, 0);
	for (const isPlus of [true, false]) { expect(sum(at(0.6, 0, { isPlus }))).toBeLessThan(30); expect(sum(at(0, 0.6, { isPlus }))).toBeLessThan(30); expect(sum(at(0.5, 0.5, { isPlus }))).toBeGreaterThan(300); }
	// With the plate in, the upper right goes blue for positive and yellow for negative
	const [red, , blue] = at(0.3, 0.3, { isPlus: true, plate: 551 }), [otherRed, , otherBlue] = at(0.3, 0.3, { isPlus: false, plate: 551 });
	expect(blue).toBeGreaterThan(red); expect(otherRed).toBeGreaterThan(otherBlue);
	// Biaxial: dark at each optic axis, and lit between them, at 45 degrees
	const spot = Math.sin(18 * Math.PI / 180) / Math.sin(38 * Math.PI / 180) / Math.SQRT2, mica = { split: 0.038, half: 18, isPlus: false };
	expect(sum(at(spot, spot, mica))).toBeLessThan(20); expect(sum(at(0, 0, mica))).toBeGreaterThan(150);
	const [between, , betweenBlue] = at(0, 0, { ...mica, plate: 551 }); expect(betweenBlue).toBeGreaterThan(between);
	const [plus, , plusBlue] = at(0, 0, { split: 0.042, half: 21.5, isPlus: true, plate: 551 }); expect(plus).toBeGreaterThan(plusBlue);
});

test('plagioclase, and heat and pressure, match the published values', () => {
	for (const [share, angle, name] of [[5, -16, 'Albite'], [30, 12, 'Andesine'], [50, 28, 'Labradorite'], [90, 52, 'Anorthite'], [20, 0, 'Oligoclase']]) { expect(Optics.stripes(share)).toBeCloseTo(angle, 6); expect(Optics.plagioclase(share)).toBe(name); }
	expect(plain(Optics.fromStripes(28))).toEqual([50]); expect(plain(Optics.fromStripes(12))).toEqual([10, 30]); expect(plain(Optics.fromStripes(60))).toEqual([]);
	expect(Optics.polymorph(500, 8)).toBe('Kyanite'); expect(Optics.polymorph(500, 2)).toBe('Andalusite'); expect(Optics.polymorph(700, 5)).toBe('Sillimanite');
	// Bohlen and others (1991): kyanite to sillimanite between 6.0 and 6.5 kbar at 600 degrees, and 9.5 to 10 at 800
	expect(Optics.polymorph(600, 6.6)).toBe('Kyanite'); expect(Optics.polymorph(800, 10.1)).toBe('Kyanite'); expect(Optics.polymorph(800, 9)).toBe('Sillimanite');
});

// ── Formulas ─────────────────────────────────
test('formulas are read, and weighed', () => {
	const share = (text, name) => { const { elements, oxides } = Formulas.contents(text); return [...elements, ...oxides].find(one => one.name === name).percent; };
	for (const [text, name, wanted] of [['CuFeS2', 'Cu', 34.63], ['PbS', 'Pb', 86.60], ['LiAlSi2O6', 'Li2O', 8.03], ['KAlSi3O8', 'K2O', 16.92], ['KMgCl3\u00b76H2O', 'K', 14.07], ['CaSO\u2084\u00b72H\u2082O', 'H', 2.34], ['CaMg(CO3)2', 'MgO', 21.86], ['Mg2SiO4', 'MgO', 57.29]]) expect(share(text, name), text).toBeCloseTo(wanted, 1);
	expect(share('KCl', 'K') * 1.20459).toBeCloseTo(63.17, 1);  // what pure sylvite grades, as K2O
	expect(plain(Formulas.atoms('(Mg,Fe)2SiO4'))).toEqual({ Mg: 1, Fe: 1, Si: 1, O: 4 }); expect(plain(Formulas.atoms('Ca2(Al,Fe)3(SiO4)3(OH)'))).toEqual({ Ca: 2, Al: 1.5, Fe: 1.5, Si: 3, O: 13, H: 1 });
	for (const bad of ['', 'Xx2', 'cu', 'Cu(', '(Cu', 'Cu)', 'Cu-S', '2']) expect(Formulas.atoms(bad), bad).toBe(null);
});

test('a pure mineral\u2019s oxides give back its formula and its name', () => {
	const oxides = text => Object.fromEntries(Formulas.contents(text).oxides.map(({ name, percent }) => [name, percent]));
	for (const [text, id, name] of [['NaAlSi3O8', 'feldspar', 'Albite'], ['KAlSi3O8', 'feldspar', 'K-feldspar'], ['CaAl2Si2O8', 'feldspar', 'Anorthite'], ['Mg2SiO4', 'olivine', 'Forsterite'], ['CaMgSi2O6', 'pyroxene', 'Diopside'], ['MgSiO3', 'pyroxene', 'Orthopyroxene'], ['NaAlSi2O6', 'pyroxene', 'Jadeite'], ['NaFeSi2O6', 'pyroxene', 'Aegirine'], ['Fe3Al2Si3O12', 'garnet', 'Almandine'], ['Ca3Fe2Si3O12', 'garnet', 'Andradite'], ['KAl3Si3O12H2', 'mica', 'Muscovite'], ['KMg3AlSi3O12H2', 'mica', 'Phlogopite'], ['Ca2Mg5Si8O24H2', 'amphibole', 'Tremolite'], ['NaCa2Mg4Al3Si6O24H2', 'amphibole', 'Hornblende'], ['Na2Mg3Al2Si8O24H2', 'amphibole', 'Glaucophane'], ['Ca2Al2FeSi3O13H', 'epidote', 'Epidote'], ['FeCr2O4', 'spinel', 'Chromite'], ['Fe3O4', 'spinel', 'Magnetite']]) { const made = Formulas.work(oxides(text), id); expect(made.name, text).toBe(name); expect(made.isGood, `${text} ${JSON.stringify(made.checks)}`).toBe(true); }
	// Magnetite and andradite: iron given as FeO, and split by the charges
	const magnetite = Formulas.work({ FeO: 93.09 }, 'spinel').atom; expect(magnetite.Fe3).toBeCloseTo(2, 3); expect(magnetite.Fe).toBeCloseTo(1, 3);
	expect(Formulas.work(oxides('Ca3Fe2Si3O12'), 'garnet').atom.Fe3).toBeCloseTo(2, 3);
	// By hand, from the lesson: 40.8, 49.4 and 9.8 is Fo90
	expect(Formulas.work({ SiO2: 40.8, MgO: 49.4, FeO: 9.8 }, 'olivine').mix[0][1]).toBeCloseTo(90, 0);
	// A real garnet that shouldn't be trusted: USGS Open-File Report 03-395, WS479, which adds up to 103.8
	const bad = Formulas.work({ SiO2: 37.34, TiO2: 0.08, Al2O3: 21.93, Cr2O3: 0.02, V2O3: 0.02, FeO: 32.23, NiO: 0.01, MnO: 1.7, MgO: 8.83, CaO: 1.62 }, 'garnet');
	expect(bad.isGood).toBe(false); expect(bad.name).toBe('Almandine'); expect(bad.atom.Si).toBeCloseTo(2.8, 1); expect(bad.sum).toBeCloseTo(103.78, 2);
});

test('by hand: weighing in water, and a mix', () => {
	expect(Formulas.heft(450, 350)).toBe(4.5);
	const { volume, weight } = Formulas.mixed(3.135, 2.65, 7.5); expect(volume).toBeCloseTo(0.1, 6); expect(weight).toBeCloseTo(0.2392, 3);
});

test('the reference data holds together', () => {
	const names = new Set(Minerals.HAND.map(({ name }) => name)), { SLIDES, LOOKALIKES, CLASHES, GROUPS, SEEN, CHANGES } = Minerals;
	for (const { id, link, n, split, look, usual } of SLIDES) { expect(names.has(link), id).toBe(true); expect(n[0] <= n[1] && split[0] <= split[1] && usual <= split[1] && usual >= split[0], id).toBe(true); expect(look.length, id).toBe(2); }
	for (const [one, other] of LOOKALIKES) for (const name of [one, other]) expect(names.has(name), name).toBe(true);
	for (const name of [...CLASHES.flatMap(([one, other]) => [one, other]), ...GROUPS.flatMap(([all, any]) => [...all, ...any])]) expect(SEEN, name).toContain(name);
	for (const [fresh, after] of Object.values(CHANGES)) for (const name of [fresh, ...after]) expect(names.has(name), name).toBe(true);
	// No group of minerals that goes together holds a pair that doesn't
	for (const [all, , name] of GROUPS) for (const [one, other] of CLASHES) expect(all.includes(one) && all.includes(other), `${name}: ${one} and ${other}`).toBe(false);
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
const TOOLS = ['slide', 'colours', 'stripes', 'analysis', 'contents', 'density', 'together'], WITH_EXAMPLES = TOOLS.filter(name => name !== 'colours');

test('a lesson: play, check yourself, and it\u2019s remembered', async ({ page }) => {
	await page.goto('./');
	await page.locator('.lesson-row', { hasText: 'Silica: the building block' }).click();
	await page.locator('.explorer label', { hasText: 'Single chain' }).click();
	await expect(page.locator('.explorer-words')).toContainText('1 : 3');
	await page.locator('#lesson .answer-choice', { hasText: 'In single chains' }).click();
	await expect(page.locator('#lesson .answer')).toContainText('Yes.');
	await page.reload();
	await expect(page.locator('.lesson-title')).toHaveText('Silica: the building block');
	await page.click('text=All lessons');
	await expect(page.locator('.lesson-done')).toHaveCount(1);
});

test('practice keeps score, and explains', async ({ page }) => {
	await page.goto('./');
	await tab(page, 'practice');
	await page.selectOption('#practice-kind', 'heft');
	await page.locator('#problem .answer-choice').first().click();
	await expect(page.locator('#problem .answer')).toContainText('=');
	await expect(page.locator('#practice-kind option:checked')).toHaveText(/\([01] of 1\)/);
	await page.click('text=Read the lesson');
	await expect(page.locator('.lesson-title')).toHaveText('Weight');
});

test('naming a grain finds each common mineral from what it shows', async ({ page }) => {
	await page.goto('./');
	await tool(page, 'slide');
	const pickAll = async values => { for (const id of ['colour', 'relief', 'crossed', 'breaks', 'dark', 'twins', 'figure']) await page.selectOption(`#box-slide-${id}`, values[id] ?? ''); };
	for (const [name, values] of Object.entries({
		Quartz: { colour: 'none', relief: 'low', crossed: 'grey', breaks: 'none', dark: 'wavy', twins: 'none' }, Microcline: { colour: 'none', relief: 'low', crossed: 'grey', twins: 'tartan' }, Plagioclase: { colour: 'none', relief: 'low', crossed: 'grey', twins: 'stripes' },
		Biotite: { colour: 'brown', crossed: 'third', breaks: 'one', dark: 'parallel' }, Muscovite: { colour: 'none', relief: 'fair', crossed: 'third', breaks: 'one', dark: 'parallel', figure: 'b-' }, Hornblende: { colour: 'green', relief: 'high', crossed: 'second', breaks: 'slanted', dark: 'inclined' },
		Augite: { colour: 'none', relief: 'high', crossed: 'second', breaks: 'square', dark: 'inclined', twins: 'simple' }, Olivine: { colour: 'none', relief: 'high', crossed: 'second', breaks: 'cracks' }, Garnet: { colour: 'pink', relief: 'very', crossed: 'black' }, Calcite: { colour: 'none', crossed: 'pearl', breaks: 'slanted', twins: 'stripes' },
		Fluorite: { colour: 'none', relief: 'sunk', crossed: 'black', breaks: 'slanted' }, Staurolite: { colour: 'yellow', relief: 'very', crossed: 'yellow', dark: 'parallel' }, Glaucophane: { colour: 'blue', crossed: 'second', breaks: 'slanted' }, Halite: { colour: 'none', relief: 'low', crossed: 'black', breaks: 'square' }, 'Magnetite, or another opaque': { colour: 'black' },
	})) { await pickAll(values); await expect(page.locator('.candidate h3 a').first(), name).toHaveText(name === 'Augite' ? /Augite|Diopside/ : name); }
	await pickAll({ colour: 'black', crossed: 'pearl', twins: 'tartan' });
	await expect(page.locator('#tool-answer')).toContainText('Nothing in the list fits');
	await page.locator('#tool-fields button', { hasText: 'Clear' }).click();
	await expect(page.locator('#tool-answer')).toContainText('Start with the colour');
});

test('colours and plagioclase', async ({ page }) => {
	await page.goto('./');
	const result = page.locator('#tool-answer .result').first(), answer = page.locator('#tool-answer');
	await tool(page, 'colours');
	await page.fill('#box-colours-split', '0.009');
	await expect(result).toHaveText('First-order white'); await expect(answer).toContainText('270 nm'); await expect(answer).toContainText('Quartz');
	await pick(page, 'colours-from', 'colour');
	await page.selectOption('#box-colours-order', '2'); await page.selectOption('#box-colours-colour', 'blue');
	await expect(result).toHaveText('About 0.022'); await expect(answer).toContainText('Sillimanite');
	await page.selectOption('#box-colours-order', '1');
	await expect(answer).toContainText('no first-order blue');
	await tool(page, 'stripes');
	await page.fill('#box-stripes-rows', '27 29\n20 22\n10 30');
	await expect(result).toHaveText('About An50: labradorite'); await expect(answer).toContainText('Left out 1');
	await page.fill('#box-stripes-rows', '12 12');
	await expect(result).toContainText('or An30');
	await pick(page, 'stripes-relief', 'lower');
	await expect(result).toHaveText('About An10: oligoclase');
	await page.fill('#box-stripes-rows', '12 x');
	await expect(answer).toContainText('Row 1');
});

test('analysis, formulas, density and what goes together', async ({ page }) => {
	await page.goto('./');
	const result = page.locator('#tool-answer .result').first(), answer = page.locator('#tool-answer');
	await tool(page, 'analysis');
	await page.fill('#box-analysis-rows', 'SiO2 40.8\nFeOT: 9,8\nMgO\t49.4 %\nTotal 100\n<img src=x>');
	await expect(result).toHaveText('Forsterite'); await expect(answer).toContainText('Couldn\u2019t read: <img src=x>'); await expect(answer.locator('img')).toHaveCount(0);
	await page.selectOption('#box-analysis-kind', 'garnet');
	await expect(result).toHaveText('It doesn\u2019t fit'); await expect(answer).toContainText('It fits olivine');
	for (const [id, name] of [['garnet', 'Almandine'], ['feldspar', 'Labradorite']]) { await page.selectOption('#box-analysis-kind', id); await page.click('#tool-fields .example'); await expect(result).toHaveText(name); }
	await tool(page, 'contents');
	await page.fill('#box-contents-formula', 'KCl');
	await expect(answer).toContainText('63.2%');
	await page.fill('#box-contents-formula', 'hello');
	await expect(answer).toContainText('can\u2019t be read');
	await tool(page, 'density');
	await type(page, { 'heft-dry': 450, 'heft-wet': 350 });
	await expect(result).toHaveText('4.50 g/cm\u00b3'); await expect(answer.locator('a').first()).toHaveText('Barite');
	await page.fill('#box-heft-wet', '500');
	await expect(answer).toContainText('less in water');
	await tool(page, 'together');
	const tap = name => page.locator('#tool-fields label', { has: page.locator(`[value="${name}"]`) }).click();
	await tap('Quartz'); await tap('Nepheline');
	await expect(result).toHaveText('Two of those don\u2019t belong together');
	await tap('Nepheline'); await tap('Garnet'); await tap('Staurolite');
	await expect(result).toContainText('Mudstone');
	await page.reload();
	await expect(result).toContainText('Mudstone');
});

test('every example works', async ({ page }) => {
	await page.goto('./');
	for (const name of WITH_EXAMPLES) { await tool(page, name); await page.locator('#tool-fields .example').first().click(); await expect(page.locator('#tool-answer .result').first(), name).toBeVisible(); }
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
	for (const name of TOOLS) { await tool(page, name); if (WITH_EXAMPLES.includes(name)) await page.locator('#tool-fields .example').first().click(); expect(await wide(), name).toBeLessThanOrEqual(360); }
});
