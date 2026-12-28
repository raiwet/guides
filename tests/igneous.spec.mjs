// The Igneous Guide's tests
import { test, expect } from './.site/tests/kit/common.mjs';
import { load, guideTests, tool, type, pick } from './.site/tests/kit/guide.mjs';

const DOCS = '../docs/igneous';
const made = await load(['../../../assets/js/rocks', '../../../assets/js/heat', '../../../assets/js/cases', 'places', 'magma', 'igneous', 'sums', 'environments', 'facts', 'figures', 'practice', 'explorers', 'lessons'], 'Heat, Places, Magma, Igneous, Sums, Environments, Facts, Figures, Practice, Explorers, Lessons', DOCS), { Heat, Places, Magma, Igneous, Sums, Environments, Facts, Lessons } = made;
const TOOLS = ['rocks', 'melting', 'cooling', 'fraction', 'mixing', 'zircon', 'mantle', 'melts', 'norm', 'granites', 'gas', 'settling', 'source', 'taking', 'isotopes', 'warmth', 'environments', 'setting', 'thickness', 'textures', 'cases', 'terms'];
guideTests({ name: 'Igneous Guide', docs: DOCS, made, tools: TOOLS, examples: TOOLS.filter(name => !['rocks', 'environments', 'textures', 'cases', 'terms'].includes(name)) });

// Bowen, 1913 and 1915, as given in Winter's textbook: 60% anorthite starts to freeze at 1475 °C with crystals of 87%
test('the melting diagrams match Bowen’s', () => {
	const first = Magma.heatFor(60, 'liquid'); expect(Math.abs(first - 1475)).toBeLessThan(5); expect(Math.abs(Magma.loop(first).solid - 87)).toBeLessThan(3); expect(Math.abs(Magma.heatFor(60, 'solid') - 1325)).toBeLessThan(15);
	expect(Magma.pairMelts(0)).toBeCloseTo(1392, 6); expect(Magma.pairMelts(42)).toBeCloseTo(1274, 6); expect(Magma.pairMelts(100)).toBeCloseTo(1553, 6); expect(Magma.pairMelts(70)).toBeCloseTo(1450, 6);
	const at = Magma.pair(70, 1350); expect(at.first).toBe('anorthite'); expect(at.melt).toBeCloseTo(100 * 30 / (100 - at.liquid), 6); expect(Magma.pairMelts(at.liquid)).toBeCloseTo(1350, 6); expect(Magma.pair(20, 1270).melt).toBe(0);
	for (let share = 5; share < 100; share += 5) for (let heat = 1130; heat < 1550; heat += 20) { const { melt } = Magma.feldspar(share, heat); expect(melt).toBeGreaterThanOrEqual(0); expect(melt).toBeLessThanOrEqual(100); }
});

test('mantle melting: the published line, and ordinary mantle makes ordinary sea floor', () => {
	expect(Magma.solidus(0)).toBeCloseTo(1120.7, 6); expect(Magma.solidus(3)).toBeCloseTo(1473.5, 1); expect(Magma.solidus(6)).toBeCloseTo(1734.4, 0);
	const usual = Magma.melting(1350); expect(usual.km).toBeGreaterThan(60); expect(usual.km).toBeLessThan(75); expect(usual.crust).toBeGreaterThan(6); expect(usual.crust).toBeLessThan(10); expect(Magma.solidus(usual.squeeze)).toBeCloseTo(Magma.rising(1350, usual.squeeze), 6);
});

test('cooling: halfway at the edge, and four times as long for twice as wide', () => {
	const sheet = { wide: 10, magma: 1100, rock: 100 };
	expect(Heat.sheet({ ...sheet, away: 0, years: 0.01 })).toBeCloseTo(600, 0); expect(Heat.sheet({ ...sheet, away: -5, years: 0.0001 })).toBeCloseTo(1100, 0); expect(Heat.sheet({ ...sheet, away: 5, years: 1e8 })).toBeCloseTo(100, 0);
	const one = Heat.middle({ ...sheet, to: 900 }); expect(Heat.middle({ ...sheet, wide: 20, to: 900 }) / one).toBeCloseTo(4, 3); expect(Heat.sheet({ ...sheet, away: -5, years: one })).toBeCloseTo(900, 3);
	// By hand: the middle is at half the difference when erf = 0.5, which is at 0.4769. So t = 25 / (4 × 0.4769² × 0.000001) seconds, 318 days
	expect(Heat.middle({ ...sheet, to: 600 }) * 365.25).toBeCloseTo(318.1, 0);
	expect(Heat.write(1)).toBe('12 months'); expect(Heat.write(5000)).toBe('5,000 years');
});

// Zircon: by hand for M = 1.3 and 100 ppm, 12900 / (8.5124 + 2.95 + 1.105) − 273 = 753 °C (Watson and Harrison)
test('by hand: elements, zircon and olivine', () => {
	expect(Magma.leaving(100, 0, 0.5)).toBeCloseTo(200, 9); expect(Magma.leaving(100, 10, 0.9)).toBeCloseTo(38.74, 2); expect(Magma.staying(100, 2, 0.5)).toBeCloseTo(66.667, 3); expect(Magma.leaving(50, 1, 0.3)).toBeCloseTo(50, 9); expect(Magma.mixed(73, 50, 0.4)).toBeCloseTo(59.2, 9);
	const { loose, older } = Magma.zircon({ SiO2: 72, Al2O3: 14, CaO: 1.5, Na2O: 3.5, K2O: 4.5, FeO: 1.8, MgO: 0.4 }, 150); expect(older).toBeCloseTo(12900 / (Math.log(497644 / 150) + 3.8 + 0.85 * (loose - 1)) - 273.15, 6); expect(loose).toBeGreaterThan(1.3); expect(loose).toBeLessThan(1.5);
	expect(Magma.magnesium(10, 10).number).toBeCloseTo(66.45, 1); const { number, olivine } = Magma.magnesium(15, 9); expect((100 - olivine) / olivine / ((100 - number) / number)).toBeCloseTo(0.3, 9);
});

test('names from minerals follow the IUGS limits', () => {
	for (const [name, ...minerals] of [['Granite', 30, 35, 35], ['Granodiorite', 25, 15, 60], ['Tonalite', 30, 4, 66], ['Syenite', 2, 74, 24], ['Quartz monzonite', 12, 44, 44], ['Alkali feldspar granite', 30, 66, 4], ['Diorite or gabbro', 2, 4, 94], ['Quartz-rich granitoid', 70, 15, 15]]) expect(Igneous.named(...minerals), minerals.join()).toBe(name);
});

test('the tools answer', async ({ page }) => {
	const answer = page.locator('#tool-answer');
	await page.goto('./'); await tool(page, 'rocks'); await page.selectOption('#box-rock', 'andesite'); await expect(answer).toContainText('Diorite');
	await tool(page, 'melting'); await type(page, { 'melting-heat': 1350 }); await expect(answer).toContainText('Melts from 68 km down'); await type(page, { 'melting-heat': 200 }); await expect(answer).toContainText('from 1,100');
	await tool(page, 'fraction'); await type(page, { 'fraction-start': 100, 'fraction-likes': 0, 'fraction-frozen': 50 }); await expect(answer).toContainText('200 ppm');
	await tool(page, 'mixing'); await pick(page, 'mixing-kind', 'share'); await type(page, { 'mixing-one': 73, 'mixing-two': 50, 'mixing-made': 80 }); await expect(answer).toContainText('Not a mix');
	await tool(page, 'mantle'); await type(page, { 'mantle-MgO': 10, 'mantle-FeO': 10 }); await expect(answer).toContainText('66.4');
});

// The authors' own example: iron-free andesite with 2% water at 1000 °C, log viscosity 3.67 (Giordano, Russell and Dingwell's tutorial, 2008)
test('viscosity matches the published example', () => {
	const moles = { SiO2: 62.38, TiO2: 0.41, Al2O3: 11.79, FeO: 0.03, MnO: 0.02, MgO: 4.8, CaO: 9.73, Na2O: 3.41, K2O: 0.59, P2O5: 0.05 }, parts = Object.fromEntries(Object.entries(moles).map(([name, many]) => [name, many * Sums.WEIGHTS[name]])), water = 6.8 * Sums.WEIGHTS.H2O, total = Object.values(parts).reduce((a, b) => a + b, 0) + water;
	expect(Math.log10(Sums.viscosity(parts, 1000, 100 * water / total))).toBeCloseTo(3.67, 1);
	const { basalt, rhyolite } = Sums.TYPICAL; expect(Sums.density(basalt, 1200)).toBeGreaterThan(2600); expect(Sums.density(basalt, 1200)).toBeLessThan(2750); expect(Sums.density(rhyolite, 800)).toBeLessThan(2400);
	for (const one of Object.values(Sums.TYPICAL)) if (one.name !== 'Komatiite') for (let water = 0.5; water <= 4; water += 0.5) expect(Sums.viscosity(one, one.heat, water)).toBeLessThan(Sums.viscosity(one, one.heat, water - 0.5));
});

// From pyrolite's CIPW_norm, which follows Verma and others (2003)
test('the norm matches a published program', () => {
	const near = (parts, wanted) => { const { minerals, all } = Sums.norm(parts); expect(Math.abs(all - 100)).toBeLessThan(0.02); for (const [id, share] of Object.entries(wanted)) expect(Math.abs((minerals.find(one => one.id === id)?.share ?? 0) - share), id).toBeLessThan(0.05); expect(minerals.length).toBe(Object.keys(wanted).length); };
	near({ SiO2: 42, TiO2: 2.5, Al2O3: 13, Fe2O3: 4, FeO: 8, MnO: 0.2, MgO: 9, CaO: 12, Na2O: 4.5, K2O: 1.8, P2O5: 0.8 }, { An: 10.18, Or: 7.44, Ne: 21.09, Lc: 2.69, Ap: 1.9, Il: 4.86, Mt: 5.93, Di: 36.35, Ol: 9.56 });
	const { basalt, rhyolite } = Sums.TYPICAL; near({ ...basalt, ...Sums.splitIron(basalt.FeO) }, { An: 28.5, Ab: 22.1, Or: 1.78, Ap: 0.47, Il: 3.05, Mt: 2.02, Di: 20.43, Hy: 16.2, Ol: 5.44 });
	near({ ...rhyolite, ...Sums.splitIron(rhyolite.FeO) }, { Q: 31.36, An: 5.64, Ab: 31.36, Or: 27.23, Ap: 0.12, Il: 0.38, C: 0.17, Mt: 0.36, Hy: 3.38 });
});

test('by hand: gas, settling, melting, assimilation, isotopes, heat and granites', () => {
	expect(Sums.holds('rhyolite', 200)).toBeCloseTo(100 * 4.11e-6 * Math.sqrt(2e8), 9); expect(Sums.holds('basalt', Sums.opens('basalt', 0.5))).toBeCloseTo(0.5, 9); expect(Sums.deep(Sums.megapascals(5))).toBeCloseTo(5, 9);
	const at = Sums.shatters('rhyolite', 5, 800, 2300); expect(Sums.bubbles('rhyolite', 5, at, 800, 2300)).toBeCloseTo(0.75, 6);
	expect(Sums.settles({ wide: 2, solid: 3300, melt: 2700, thick: 100 })).toBeCloseTo(2 * 9.81 * 600 * 1e-6 / 900, 12);
	expect(Sums.batch(10, 0.1, 0.1)).toBeCloseTo(52.63, 2); expect(Sums.batch(10, 1, 0.3)).toBeCloseTo(10, 9); expect(Sums.escaping(10, 0.1, 1e-9)).toBeCloseTo(100, 3);
	expect(Sums.taking({ first: 100, wall: 500, D: 2, r: 0, left: 0.5 })).toBeCloseTo(Magma.leaving(100, 2, 0.5), 9); expect(Sums.takingRatio({ first: 100, wall: 500, D: 2, r: 0, left: 0.5, ratio: 0.704, wallRatio: 0.72 })).toBeCloseTo(0.704, 9);
	// Followed in small steps, it should come to the same place
	let melt = 1, held = 400, strange = 400 * 0.7035; for (let i = 0; i < 200000 && melt > 0.6; i++) { const grown = 1e-5, now = held / melt, ratio = strange / held; held += grown * (0.3 * 250 - 1.3 * now); strange += grown * (0.3 * 250 * 0.725 - 1.3 * now * ratio); melt -= grown * 0.7; }
	const given = { first: 400, wall: 250, D: 1.3, r: 0.3, left: 0.6, ratio: 0.7035, wallRatio: 0.725 }; expect(held / melt).toBeCloseTo(Sums.taking(given), 1); expect(strange / held).toBeCloseTo(Sums.takingRatio(given), 4);
	expect(Sums.epsilon(0.51263, 0.196, 2000)).toBeCloseTo(0, 6); expect(Sums.modelAge(Sums.back(0.51315, 0.2137, 2700, Sums.DECAY.samarium) + 0.11 * (Math.exp(Sums.DECAY.samarium * 2700) - 1), 0.11)).toBeCloseTo(2700, 6);
	expect(Sums.heatMade({ u: 4, th: 18, k: 3.5 })).toBeCloseTo(2.57, 2); expect(Sums.heatDown({ km: 4, made: 0, thick: 8, below: 30, spread: 3 })).toBeCloseTo(45, 9);
	const { full, alkaline } = Sums.granite({ SiO2: 72, Al2O3: 10.196, CaO: 0, Na2O: 6.198, K2O: 0, FeO: 2, MgO: 1 }); expect(full).toBeCloseTo(1, 2); expect(alkaline).toBeCloseTo(1, 2);
	const garnet = Sums.pattern('garnet', 0.02), spinel = Sums.pattern('spinel', 0.02); expect(garnet[0].times / garnet.at(-1).times).toBeGreaterThan(3 * spinel[0].times / spinel.at(-1).times);
});

test('names for lavas and dark rocks', () => {
	for (const [silica, alkalis, name] of [[50, 3, 'Basalt'], [55, 4, 'Basaltic andesite'], [60, 5, 'Andesite'], [66, 6, 'Dacite'], [74, 8, 'Rhyolite'], [48, 6, 'Trachybasalt'], [58, 13, 'Phonolite'], [65, 12, 'Trachyte'], [43, 5, 'Tephrite or basanite'], [42, 12, 'Foidite']]) expect(Igneous.lavaName(silica, alkalis), `${silica}, ${alkalis}`).toBe(name);
	for (const [name, ...minerals] of [['Anorthosite', 95, 3, 2], ['Dunite', 0, 5, 95], ['Peridotite', 0, 40, 60], ['Pyroxenite', 2, 97, 1], ['Gabbro or norite', 55, 43, 2], ['Troctolite', 60, 2, 38], ['Olivine gabbro', 50, 30, 20]]) expect(Igneous.darkName(...minerals), minerals.join()).toBe(name);
});

test('facts are complete', () => {
	expect(new Set(Facts.TERMS.map(({ name }) => name)).size).toBe(Facts.TERMS.length); for (const { name, means, note } of Facts.TERMS) { expect(means.length, name).toBeGreaterThan(8); expect(note.length, name).toBeGreaterThan(5); }
	for (const [id, { items }] of Object.entries(Facts.SETS)) { expect(items.length, id).toBeGreaterThan(3); for (const [name, words, steps] of items) { expect(words.length, name).toBeGreaterThan(5); expect(steps.length, name).toBeGreaterThan(1); } }
	for (const list of Object.values(Facts.LINE)) expect(list.length).toBe(Facts.LINE.SiO2.length);
	for (const { name, region } of Places.all) expect(['Saskatchewan', 'Canada', 'World'], name).toContain(region);
});

test('the newer tools answer', async ({ page }) => {
	const answer = page.locator('#tool-answer');
	await page.goto('./'); await tool(page, 'melts'); await page.selectOption('#box-melts-typical', 'basalt'); await type(page, { 'melts-water': 0, 'melts-crystals': 0 }); await expect(answer).toContainText('48 Pa·s'); await type(page, { 'melts-crystals': 70 }); await expect(answer).toContainText('Locked up');
	await tool(page, 'norm'); await expect(answer).toContainText('A little short of silica'); await expect(answer).toContainText('Hypersthene');
	await tool(page, 'granites'); await expect(answer).toContainText('52 to 80%'); await page.selectOption('#box-granites-typical', 'rhyolite'); await expect(answer).toContainText('Peraluminous');
	await tool(page, 'gas'); await type(page, { 'gas-water': 5, 'gas-km': 3 }); await expect(answer).toContainText('Bubbles start at 5.8 km');
	await tool(page, 'isotopes'); await type(page, { 'isotopes-now': 0.5115, 'isotopes-age': 1855, 'isotopes-parent': 5, 'isotopes-child': 27 }); await expect(answer).toContainText('Epsilon'); await pick(page, 'isotopes-kind', 'sr'); await type(page, { 'isotopes-now': 0.70, 'isotopes-age': 1855, 'isotopes-parent': 120, 'isotopes-child': 300 }); await expect(answer).toContainText('Impossible');
	await tool(page, 'textures'); await page.selectOption('#box-textures-one', 'welded'); await expect(answer).toContainText('Eutaxitic');
	await tool(page, 'cases'); await page.selectOption('#box-cases-region', 'Saskatchewan'); await expect(answer.locator('.case')).toHaveCount(8); await page.selectOption('#box-cases-region', ''); await page.fill('#box-cases-find', 'Tseax'); await expect(answer.locator('h3').first()).toHaveText('Tseax');
	await tool(page, 'terms'); await page.fill('#box-terms-find', 'tuya'); await expect(answer).toContainText('under ice');
});

// ── Igneous environments ──
test('every environment is complete, and its lesson is there', () => {
	expect(new Set(Environments.ALL.map(({ id }) => id)).size).toBe(Environments.ALL.length);
	for (const one of Environments.ALL) { for (const part of ['name', 'group', 'what', 'melts', 'rocks', 'chemistry', 'look', 'now', 'old']) expect(one[part]?.length, `${one.id}: ${part}`).toBeGreaterThan(3); expect(Lessons.find(one.lesson), one.id).toBeTruthy(); }
});

// The corners are those in Pearce, Harris and Tindle (1984), as in GeoPyTool. The rocks are typical ones from each setting
test('the granite charts split where the published ones do', () => {
	const at = (y, nb, rb) => { const { first, second } = Environments.granite({ y, nb, rb }); return [first, second].join(); };
	expect(at(15, 8, 90)).toBe('either,arc'); expect(at(15, 10, 350)).toBe('either,collision'); expect(at(75, 60, 200)).toBe('within,within'); expect(at(200, 10, 5)).toBe('ridge,ridge');
	expect(at(49, 9.5)).toBe('either,'); expect(at(49, 11)).toBe('within,'); expect(at(51, 9.5)).toBe('ridge,'); expect(at(45, 1.2)).toBe('ridge,'); expect(at(999, 101)).toBe('within,'); expect(at(999, 99)).toBe('ridge,');
	expect(at(40, 14, 250)).toBe('within,arc'); expect(at(40, 14, 310)).toBe('within,collision'); expect(at(40, 16, 250)).toBe('within,within'); expect(at(1, 1, 79)).toBe('either,arc'); expect(at(1, 1, 81)).toBe('either,collision');
});

test('by hand: titanium, distances, speeds and crust', () => {
	expect(Environments.titanium(1)).toBeCloseTo(5993.4, 1); expect(Environments.basalt(15).short).toBe('arc'); expect(Environments.basalt(5).short).toBe('boninite'); expect(Environments.basalt(30).short).toBe('ridge'); expect(Environments.basalt(70).short).toBe('alkaline');
	expect(Environments.wide(45, 105)).toBeCloseTo(105, 6); expect(Environments.wide(30, 100)).toBeCloseTo(173.2, 1);
	expect(Environments.speed(330, 14.5)).toBeCloseTo(2.28, 2); expect(Environments.age(900, 9)).toBeCloseTo(10, 6);  // the Anahim belt, and the Pacific plate
	// Sundell and others, 2021: 19.6 ln(Sr/Y) − 24, and 17 ln(La/Yb) + 6.9. The two should nearly agree on the same crust
	const { strontium, lanthanum, both } = Environments.thick; expect(strontium(Math.E ** 3)).toBeCloseTo(34.8, 6); expect(lanthanum(Math.E ** 2)).toBeCloseTo(40.9, 6); expect(both(30, 10)).toBeCloseTo(-10.6 + 10.3 * 3.4012 + 8.8 * 2.3026, 2); expect(Math.abs(strontium(35) - lanthanum(11))).toBeLessThan(5);
	expect(Environments.CHONDRITE).toBeCloseTo(1.472, 3);
});

test('the environment tools answer', async ({ page }) => {
	const answer = page.locator('#tool-answer');
	await page.goto('./'); await tool(page, 'environments'); await expect(answer).toContainText('Marianas'); await page.selectOption('#box-environments-one', 'backarc'); await expect(answer).toContainText('Lau Basin');
	await tool(page, 'setting'); await type(page, { 'setting-ti': 0.9, 'setting-v': 320 }); await expect(answer).toContainText('Island arc'); await expect(answer).toContainText('16.9'); await type(page, { 'setting-v': 0 }); await expect(answer).toContainText('goes up to');
	await pick(page, 'setting-kind', 'granite'); await type(page, { 'setting-y': 15, 'setting-nb': 8 }); await expect(answer).toContainText('Volcanic arc or collision'); await type(page, { 'setting-rb': 350 }); await expect(answer.locator('.result')).toContainText('Collision'); await page.click('#tool-fields .example'); await expect(answer).toContainText('Within a plate');
	await tool(page, 'thickness'); await type(page, { 'thickness-sr': 600, 'thickness-y': 20 }); await expect(answer).toContainText('About 43 km'); await type(page, { 'thickness-la': 22, 'thickness-yb': 1.5 }); await expect(answer).toContainText('Both together'); await type(page, { 'thickness-sr': 20 }); await expect(answer).toContainText('Outside the range');
});
