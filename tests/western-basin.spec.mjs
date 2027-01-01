// The Western Canada Sedimentary Basin Guide's tests
import { test, expect } from './.site/tests/kit/common.mjs';
import { load, guideTests, tool, type } from './.site/tests/kit/guide.mjs';

const DOCS = '../docs/western-basin';
const made = await load(['../../../assets/js/cases', '../../../assets/js/time', 'places', 'basin', 'facts', 'figures', 'practice', 'explorers', 'lessons'], 'Places, Time, Basin, Facts, Figures, Practice, Explorers, Lessons', DOCS), { Places, Time, Basin: B, Facts, Lessons, Practice } = made;
const TOOLS = ['town', 'when', 'layers', 'names', 'products', 'gap', 'predict', 'eroded', 'head', 'brine', 'lithium', 'storage', 'uses', 'cases', 'terms'];
guideTests({ name: 'Western Canada Sedimentary Basin Guide', docs: DOCS, made, tools: TOOLS, examples: ['when', 'gap', 'predict', 'eroded', 'head', 'brine', 'lithium', 'storage', 'uses'] });

test('planes, heads and missing rock', () => {
	// z = 100 - 3x + 4y: it drops toward the east and south
	const flat = B.plane([{ x: 0, y: 0, z: 100 }, { x: 10, y: 0, z: 70 }, { x: 0, y: 10, z: 140 }]); expect(flat.slope).toBeCloseTo(5, 9); expect(flat.at(5, 5)).toBeCloseTo(105, 9); expect(flat.toward).toBeCloseTo(180 - Math.atan2(3, 4) * 180 / Math.PI, 6);
	expect(B.plane([{ x: 0, y: 0, z: 1 }, { x: 1, y: 1, z: 2 }, { x: 2, y: 2, z: 9 }])).toBe(null);
	expect(B.head({ ground: 700, depth: 1000, pressure: 9806.65 })).toBeCloseTo(700, 9); expect(B.head({ ground: 700, depth: 1000, pressure: 9806.65, density: 1100 })).toBeCloseTo(-300 + 1000 / 1.1, 6);
	const fit = B.eroded([[0, 0.2 * Math.exp(0.5)], [1000, 0.2 * Math.exp(1)]]); expect(fit.gone).toBeCloseTo(1000, 6); expect(fit.surface).toBeCloseTo(0.2 * Math.exp(0.5), 9); expect(B.eroded([[0, 0.6], [1000, 0.5]]).gone).toBe(null);
});
test('brines, lithium and carbon dioxide', () => {
	expect(B.LCE).toBeCloseTo(73.891 / (2 * 6.94), 2);  // Li2CO3 over 2 Li
	expect(B.lithium({ flow: 1000, grade: 100, recovery: 1, days: 10 }).metal).toBeCloseTo(1, 9); expect(B.brine({ total: 35000, chloride: 19350, bromide: 67 }).from).toBe('sea'); expect(B.brine({ total: 3e5, chloride: 190000, bromide: 1500 }).from).toBe('evaporated'); expect(B.brine({ total: 3e5, chloride: 190000, bromide: 60 }).from).toBe('dissolved');
	// NIST's Chemistry WebBook: density at °C and kPa. This equation is known to run several percent low when it's dense
	for (const [t, p, density] of [[50, 20000, 784], [40, 10000, 628], [60, 20000, 724], [100, 30000, 662], [25, 101.325, 1.81]]) expect(Math.abs(B.dioxide(t, p) / density - 1), `${t} °C, ${p} kPa`).toBeLessThan(0.12);
	expect(B.store({ area: 1, thick: 10, porosity: 0.2, used: 0.5, density: 700 })).toBeCloseTo(700000, 4); expect(B.isDense(40, 9000)).toBe(true); expect(B.isDense(20, 9000)).toBe(false);
	const one = B.bend(50); expect(one.at(0)).toBe(1); expect(Math.abs(one.at(one.edge))).toBeLessThan(1e-9); expect(one.at(one.far)).toBeCloseTo(-Math.exp(-Math.PI), 9);
});

test('the basin’s facts hang together', () => {
	for (const one of B.LAYERS) { expect(one.from, one.name).toBeGreaterThan(one.to); const phase = B.PHASES.find(({ id }) => id === one.phase); expect(one.from > phase.to && one.to < phase.from, `${one.name} is in its phase`).toBe(true); }
	for (let i = 1; i < B.PHASES.length; i++) expect(B.PHASES[i].from).toBe(B.PHASES[i - 1].to);
	for (const { name } of B.TOWNS) { const rows = B.columnAt(name); expect(rows.length, name).toBeGreaterThan(5); for (let i = 1; i < rows.length; i++) { expect(rows[i], name).toBeTruthy(); expect(rows[i].from, `${name}: ${rows[i].name} is under ${rows[i - 1].name}`).toBeGreaterThanOrEqual(rows[i - 1].from - 8); } }
	for (const { deep, name, gradient } of B.TOWNS) { expect(deep, name).toBeLessThan(6); expect(gradient, name).toBeGreaterThan(20); expect(gradient, name).toBeLessThan(45); }
	for (const { base, fore } of B.SLICE) expect(fore).toBeLessThanOrEqual(base); for (const { name, base } of B.SLICE) { const town = B.TOWNS.find(one => one.name === name); if (town) expect(Math.abs(town.deep - base), name).toBeLessThan(0.15); }
	for (const { layers, name } of Facts.RESOURCES) for (const id of layers) expect(B.layer(id), `${name}: ${id}`).toBeTruthy(); for (const { names, what } of B.SAME) expect(names.length, what).toBe(4);
	for (let i = 1; i < B.SCENES.length; i++) expect(B.SCENES[i].at).toBeLessThan(B.SCENES[i - 1].at); expect(Time.STAGES.length).toBeGreaterThan(90);
});
test('the facts are whole, and used', () => {
	const shown = id => Lessons.LIST.some(({ parts }) => parts.some(({ explore }) => explore === id));
	for (const [id, { items }] of Object.entries(Facts.SETS)) for (const [name, words, steps] of items) { expect(words.length, name).toBeGreaterThan(5); expect(steps.length, `${id}: ${name}`).toBe(3); }
	for (const { items, when } of Object.values(Facts.TALES)) for (const [name, from, to] of items) if (to !== null) when === 'ma' ? expect(from, name).toBeGreaterThan(to) : expect(to, name).toBeGreaterThan(from);
	for (const id of Object.keys(made.Explorers)) expect(shown(id), `${id} is in a lesson`).toBe(true);
	expect(new Set(Facts.TERMS.map(({ name }) => name)).size).toBe(Facts.TERMS.length); for (const { group, name } of Facts.TERMS) expect(Facts.GROUPS, name).toContain(group);
	for (const { name, region } of Places.all) expect(['Saskatchewan', 'Canada', 'World'], name).toContain(region);
	for (const { id, name } of Practice.KINDS) { expect(name.length, name).toBeLessThanOrEqual(25); expect(Practice.KINDS.filter(kind => kind.id === id).length, id).toBe(1); }
});

test('the tools answer', async ({ page }) => {
	const answer = page.locator('#tool-answer'), result = answer.locator('.result').first(), example = () => page.click('#tool-fields .example'), every = async id => { for (const value of await page.locator(`#box-${id} option`).evaluateAll(all => all.map(({ value }) => value))) { await page.selectOption(`#box-${id}`, value); await expect(answer).not.toBeEmpty(); expect(await answer.innerHTML(), value).not.toMatch(/NaN|undefined|>null/); } };
	await page.goto('./'); await tool(page, 'town'); await every('town-name'); await page.selectOption('#box-town-name', 'Regina'); await expect(result).toContainText('2.1 km'); await expect(answer).toContainText('About 61 °C');
	await tool(page, 'when'); await example(); await expect(result).toContainText('Foreland'); await expect(answer).toContainText('Second White Specks'); for (const age of [0, 2.58, 56, 200, 300, 386, 485, 600, 720]) { await type(page, { 'when-age': age }); expect(await answer.innerHTML(), String(age)).not.toMatch(/NaN|undefined/); } await type(page, { 'when-age': 386 }); await expect(answer).toContainText('Prairie Evaporite'); await type(page, { 'when-age': 900 }); await expect(answer).toContainText('from 0 to 720');
	await tool(page, 'layers'); await type(page, { 'layers-find': 'helium' }); await expect(answer.locator('.found-item').first()).toContainText('Deadwood'); await type(page, { 'layers-find': 'zzz' }); await expect(answer).toContainText('No main layer');
	await tool(page, 'names'); await type(page, { 'names-find': 'Exshaw Formation' }); await expect(answer).toContainText('Bakken'); await expect(answer.locator('.found-item')).toHaveCount(1);
	await tool(page, 'products'); await every('products-what');
	await tool(page, 'gap'); await example(); await expect(result).toContainText('At least 209 million years'); await page.selectOption('#box-gap-under', 'viking'); await expect(answer).toContainText('Maybe none'); await page.selectOption('#box-gap-under', 'cardium'); await expect(answer).toContainText('is younger than');
	await tool(page, 'predict'); await example(); await expect(answer).toContainText('Between the three'); const deep = B.plane([{ x: 0, y: 0, z: -172 }, { x: 20, y: 4, z: -115 }, { x: 5, y: 25, z: -105 }]).at(10, 10); await expect(result).toContainText(`${Math.round(648 - deep)} m`); await type(page, { 'predict-x': 200 }); await expect(answer).toContainText('Outside the three'); await page.click('.flip-row:has(#box-predict-x) .flip'); await expect(page.locator('#box-predict-x')).toHaveValue('-200'); await type(page, { 'predict-x1': 10, 'predict-y1': 50 }); await expect(answer).toContainText('make a triangle');
	await tool(page, 'eroded'); await example(); await expect(result).toContainText('1.9 km'); await type(page, { 'eroded-z2': '', 'eroded-r2': '' }); await expect(result).toContainText('km'); await type(page, { 'eroded-r1': 0.3 }); await expect(answer).toContainText('should go up with depth');
	await tool(page, 'head'); await example(); await expect(result).toContainText('Underpressured'); await type(page, { 'head-pressure': 11000 }); await expect(result).toContainText('About normal'); await type(page, { 'head-pressure': 14000 }); await expect(result).toContainText('Overpressured');
	await tool(page, 'brine'); await example(); await expect(result).toContainText('Evaporated seawater'); await type(page, { 'brine-bromide': 50 }); await expect(result).toContainText('Dissolved rock salt'); await type(page, { 'brine-total': 1000 }); await expect(answer).toContainText('Check the units');
	await tool(page, 'lithium'); await example(); await expect(result).toContainText('224 tonnes'); await expect(answer).toContainText('5');
	await tool(page, 'storage'); await example(); await expect(answer).toContainText('supercritical there, which'); await type(page, { 'storage-depth': 400 }); await expect(answer).toContainText('wouldn’t be');
	await tool(page, 'uses'); await example(); await expect(answer).toContainText('Worth a closer look'); await type(page, { 'uses-depth': 100, 'uses-salt': 900 }); await expect(answer.locator('.found-item').first()).toContainText('Water supply'); await page.selectOption('#box-uses-flow', 'poor'); await expect(result).toContainText('Nothing stands out');
});
