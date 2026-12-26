// The Metamorphic Guide's tests
import { test, expect } from './.site/tests/kit/common.mjs';
import { load, guideTests, tool, type, pick } from './.site/tests/kit/guide.mjs';

const DOCS = '../docs/metamorphic';
const made = await load(['../../../assets/js/rocks', '../../../assets/js/heat', '../../../assets/js/cases', 'places', 'heating', 'sums', 'metamorphic', 'facts', 'figures', 'practice', 'explorers', 'lessons'], 'Heat, Places, Heating, Sums, Metamorphic, Facts, Figures, Practice, Explorers, Lessons', DOCS), { Heat, Places, Heating, Sums, Metamorphic, Facts } = made;
const TOOLS = ['facies', 'become', 'minerals', 'bake', 'garnet', 'assemblage', 'reactions', 'protolith', 'trace', 'pressure', 'route', 'closure', 'water', 'cases', 'terms'];
guideTests({ name: 'Metamorphic Guide', docs: DOCS, made, tools: TOOLS, examples: TOOLS.filter(name => !['minerals', 'reactions', 'cases', 'terms'].includes(name)) });

test('facies: well-known spots land where the textbooks put them', () => {
	for (const [heat, squeeze, id] of [[400, 4, 'greenschist'], [600, 6, 'amphibolite'], [800, 8, 'granulite'], [300, 9, 'blueschist'], [650, 18, 'eclogite'], [180, 2, 'zeolite'], [260, 3, 'prehnite'], [600, 1, 'hornfels'], [80, 1, 'burial'], [200, 17, 'cold']]) expect(Heating.facies(heat, squeeze).id, `${heat} °C, ${squeeze} kbar`).toBe(id);
	for (let heat = 0; heat <= 1200; heat += 20) for (let squeeze = 0; squeeze <= 25; squeeze += 0.5) expect(Heating.facies(heat, squeeze)?.name).toBeTruthy();
	expect(Heating.depth(1)).toBeCloseTo(1e8 / (2800 * 9.81) / 1000, 2); expect(Heating.warmth(20, 25)).toBe(510);
	for (const { id, each, makes } of Metamorphic.PLACES) { const seen = [...new Set(Array.from({ length: 200 }, (_, i) => { const km = i * 0.35, heat = Heating.warmth(km, each); return heat > 1000 ? '' : Heating.facies(heat, Heating.pressure(km)).id; }))]; expect(seen, `${id}: ${makes}`).toContain({ sinking: 'blueschist', mountains: 'amphibolite', arc: 'amphibolite', baked: 'hornfels' }[id]); if (id === 'sinking') expect(seen).toContain('eclogite'); }
});

// Holdaway, 1971: they meet near 501 °C and 3.76 kilobars, and at the surface andalusite turns to sillimanite near 770 °C
test('andalusite, kyanite and sillimanite match Holdaway', () => {
	for (const rule of Object.values(Heating.ALUMINIUM)) expect(rule(500)).toBeCloseTo(3.8, 9);
	expect(Heating.ALUMINIUM.andalusiteSillimanite(770)).toBeCloseTo(0, 1); expect(Heating.ALUMINIUM.kyaniteAndalusite(200)).toBeCloseTo(0, 1);
	for (const [heat, squeeze, name] of [[450, 2, 'Andalusite'], [450, 5, 'Kyanite'], [600, 4, 'Sillimanite'], [600, 8, 'Kyanite'], [600, 1, 'Andalusite'], [800, 1, 'Sillimanite']]) expect(Heating.aluminium(heat, squeeze), `${heat}, ${squeeze}`).toBe(name);
});

// By hand from Ferry and Spear: K = 0.2 at 5 kilobars. (12454 + 285) / (4.662 + 5.96151 × 1.60944) = 893.6 K
test('garnet heat, by hand, and heat beside magma', () => {
	expect(Heating.garnet(0.2, 1, 5)).toBeCloseTo(620.4, 0); expect(Heating.garnet(0.1, 0.5, 5)).toBeCloseTo(Heating.garnet(0.2, 1, 5), 9); expect(Heating.garnet(0.3, 1, 5)).toBeGreaterThan(Heating.garnet(0.2, 1, 5));
	const near = { wide: 1000, magma: 850, rock: 150 }; expect(Heat.peak({ ...near, away: 0 }).heat).toBe(500); const { heat, years } = Heat.peak({ ...near, away: 200 }); expect(heat).toBeGreaterThan(Heat.peak({ ...near, away: 400 }).heat); for (const times of [0.5, 0.9, 1.1, 2]) expect(Heat.sheet({ ...near, away: 200, years: years * times })).toBeLessThanOrEqual(heat + 1e-6);
	// Far from a thin sheet, the peak is width ÷ distance from the middle ÷ √(2πe): 0.242 of the difference, times width ÷ distance
	expect((Heat.peak({ ...near, away: 9500 }).heat - 150) / 700).toBeCloseTo(0.242 * 0.1, 3);
	expect(Heating.melts(4)).toBe(650); expect(Heating.melts(3)).toBeCloseTo(667.5, 6); expect(Heating.melts(0.5)).toBeGreaterThan(725);
});

test('what each rock becomes goes in order, up to melting', () => {
	for (const { steps, name } of Metamorphic.FROM) { steps.forEach(([to], i) => { if (i) expect(to, name).toBeGreaterThan(steps[i - 1][0]); }); expect(steps.at(-1)[0]).toBe(Infinity); }
	expect(Metamorphic.become('mud', 300).name).toBe('Slate'); expect(Metamorphic.become('basalt', 600).name).toBe('Amphibolite'); Metamorphic.ZONES.forEach(({ from }, i, all) => { if (i) expect(from).toBeGreaterThan(all[i - 1].from); });
});

test('the tools answer', async ({ page }) => {
	const answer = page.locator('#tool-answer');
	await page.goto('./'); await tool(page, 'facies'); await type(page, { 'facies-heat': 550, 'facies-squeeze': 5.5 }); await expect(answer).toContainText('Amphibolite'); await expect(answer).toContainText('20 km down'); await pick(page, 'facies-kind', 'each'); await type(page, { 'facies-each': 25 }); await expect(answer).toContainText('21.6 km');
	await tool(page, 'garnet'); await type(page, { 'garnet-mg': 0.2, 'garnet-fe': 1, 'garnet-biotite-mg': 1, 'garnet-biotite-fe': 1, 'garnet-squeeze': 5 }); await expect(answer).toContainText('About 620 °C'); await type(page, { 'garnet-mg': 2 }); await expect(answer).toContainText('swapped');
	await tool(page, 'bake'); await type(page, { 'bake-wide': 100, 'bake-away': 0, 'bake-magma': 1100, 'bake-rock': 100 }); await expect(answer).toContainText('Up to 600 °C');
});

test('thermometers and the barometer, against their papers', () => {
	// Henry and others, 2005: ln Ti = a + bT³ + c(XMg)³. Put 600 °C in, and get 600 back
	const titanium = Math.exp(-2.3594 + 4.6482e-9 * 600 ** 3 - 1.7283 * 0.45 ** 3); expect(Sums.biotite(titanium, 0.45)).toBeCloseTo(600, 6);
	// Tomkins and others, 2007, by hand in ordinary quartz: (83.9 + 4.1) / (0.1428 − 0.0083144 ln 100) = 842.1 K
	expect(Sums.rutile(100, 10)).toBeCloseTo(88 / (0.1428 - 0.0083144 * Math.log(100)) - 273.15, 6); expect(Sums.rutile(1000, 20)).toBeGreaterThan(Sums.rutile(1000, 10));
	expect(Sums.zircon(10 ** 0.911)).toBeCloseTo(1000 - 273.15, 6);  // Ferry and Watson, 2007: 5.711 − 4800 / 1000
	expect(Sums.carbon(0)).toBe(641); expect(Sums.carbon(0.7)).toBeCloseTo(329.5, 6);  // Beyssac and others: 330 to 650 °C
	// Koziol and Newton, 1988: pure anorthite breaks down near 22.8 bars for each °C. Their line goes through 1,000 to 1,250 °C
	for (const heat of [1000, 1100, 1200]) expect(Math.abs(Sums.barometer(heat, 1, 1) - (22.8 * heat - 1093) / 1000)).toBeLessThan(0.6);
	expect(Sums.barometer(600, 0.1, 0.3)).toBeGreaterThan(Sums.barometer(600, 0.05, 0.3)); expect(Sums.adjusted(0.2, 1, 5, 0)).toBeCloseTo(Heating.garnet(0.2, 1, 5), 9);
});

test('closing: Harrison, 1981, and cooling between two clocks', () => {
	const clock = id => Sums.CLOCKS.find(one => one.id === id), hornblende = clock('hornblende');
	for (const [rate, heat] of [[500, 578], [5, 490]]) expect(Math.abs(Sums.closure(hornblende, 80, rate) - heat)).toBeLessThan(3);  // as printed in his abstract
	expect(Math.abs(Sums.closure(clock('apatite'), 60, 10) - 67)).toBeLessThan(5); expect(Sums.closure(hornblende, 160, 5)).toBeGreaterThan(Sums.closure(hornblende, 80, 5));
	const { rate, from, to } = Sums.cooling([hornblende, 80, 1795], [clock('biotite'), 150, 1750]); expect((from - to) / 45).toBeCloseTo(rate, 6); expect(from).toBeCloseTo(Sums.closure(hornblende, 80, rate), 6);
});

test('what minerals share, where rock came from, water and paths', () => {
	expect(Sums.together('mud', ['Garnet', 'Staurolite']).heat).toEqual([530, 660]); expect(Sums.together('mud', ['Chlorite', 'Orthopyroxene']).clash).toBe(true);
	const { heat, squeeze } = Sums.together('mud', ['Andalusite', 'Biotite']); expect(heat[1]).toBeLessThanOrEqual(770); expect(squeeze[1]).toBeLessThan(3.9);
	// Average shale (Taylor and McLennan), ordinary sea-floor basalt, granite, komatiite and iron formation
	for (const [id, set] of [['mud', [62.8, 18.9, 6.5, 2.2, 1.3, 1.2, 3.7]], ['basalt', [50.5, 15, 10.4, 7.6, 11.3, 2.7, 0.1]], ['granite', [72, 14.4, 2.2, 0.7, 1.8, 3.7, 4.1]], ['peridotite', [45, 5, 11, 28, 5, 0.4, 0.1]], ['iron', [48, 1, 45, 2, 1, 0.1, 0.1]], ['lime', [5, 1, 0.5, 2, 50, 0.1, 0.2]], ['sand', [96, 1.5, 0.5, 0.1, 0.1, 0.1, 0.4]], ['altered', [58, 15, 12.5, 9, 0.4, 0.6, 1]]]) expect(Sums.source(Object.fromEntries(['SiO2', 'Al2O3', 'FeO', 'MgO', 'CaO', 'Na2O', 'K2O'].map((name, i) => [name, set[i]]))).id, id).toBe(id);
	const { tonnes, gold, ounces } = Sums.water({ from: 3.5, to: 1.5, cube: 1, carries: 10 }); expect(tonnes).toBeCloseTo(56e6, 3); expect(gold).toBeCloseTo(0.56, 9); expect(ounces).toBeCloseTo(560000 / 31.1035, 6);
	expect(Sums.path([[300, 6], [600, 9], [700, 6], [400, 2]])).toMatchObject({ deepFirst: true, deepest: [600, 9], hottest: [700, 6] }); expect(Sums.path([[300, 2], [700, 4], [600, 8]]).deepFirst).toBe(false);
});

test('facts are complete', () => {
	expect(new Set(Facts.TERMS.map(({ name }) => name)).size).toBe(Facts.TERMS.length); for (const { name, means, note } of Facts.TERMS) { expect(means.length, name).toBeGreaterThan(8); expect(note.length, name).toBeGreaterThan(5); }
	for (const [id, { items }] of Object.entries(Facts.SETS)) { expect(items.length, id).toBeGreaterThan(3); for (const [name, words, steps] of items) { expect(words.length, name).toBeGreaterThan(5); expect(steps.length, name).toBeGreaterThan(1); } }
	for (const { name, region } of Places.all) expect(['Saskatchewan', 'Canada', 'World'], name).toContain(region);
	for (const { from, to, heat } of Metamorphic.REACTIONS) { expect(heat, from).toBeGreaterThan(200); expect(to.length, from).toBeGreaterThan(8); }
});

test('the newer tools answer', async ({ page }) => {
	const answer = page.locator('#tool-answer'), tick = name => page.click(`#tool-fields label:has(input[value="${name}"])`);
	await page.goto('./'); await tool(page, 'assemblage'); await tick('Garnet'); await tick('Staurolite'); await expect(answer).toContainText('530 to 660 °C'); await tick('Orthopyroxene'); await expect(answer).toContainText('don’t fit together'); await page.reload(); await expect(answer).toContainText('don’t fit together');
	await tool(page, 'reactions'); await expect(answer.locator('.found-item')).toHaveCount(9); await page.fill('#box-reactions-find', 'wollastonite'); await expect(answer.locator('.found-item')).toHaveCount(1);
	await tool(page, 'protolith'); await type(page, { 'protolith-SiO2': 50, 'protolith-Al2O3': 15, 'protolith-FeO': 10, 'protolith-MgO': 7.5, 'protolith-CaO': 11, 'protolith-Na2O': 2.7, 'protolith-K2O': 0.1 }); await expect(answer).toContainText('Basalt or gabbro');
	await tool(page, 'trace'); await page.selectOption('#box-trace-kind', 'carbon'); await type(page, { 'trace-carbon': 0.2 }); await expect(answer).toContainText('About 550 °C'); await type(page, { 'trace-carbon': 0.9 }); await expect(answer).toContainText('Below about 330');
	await tool(page, 'pressure'); await type(page, { 'pressure-garnet': 8, 'pressure-feldspar': 25, 'pressure-heat': 600 }); await expect(answer).toContainText('About 8.8 kilobars'); await expect(answer).toContainText('kyanite');
	await tool(page, 'route'); await type(page, { 'route-points': '300, 6\n600 9\n700, 6\n400, 2' }); await expect(answer).toContainText('Deepest first, then hottest'); await type(page, { 'route-points': '300, 6\nup' }); await expect(answer).toContainText('Line 2');
	await tool(page, 'closure'); await type(page, { 'closure-size': 150, 'closure-rate': 10 }); await expect(answer).toContainText('About 310 °C'); await pick(page, 'closure-kind', 'two'); await type(page, { 'closure-first-age': 100, 'closure-first-size': 80, 'closure-second-age': 90, 'closure-second-size': 150 }); await expect(answer).toContainText('in a million years'); await type(page, { 'closure-second-age': 120 }); await expect(answer).toContainText('older one');
	await tool(page, 'water'); await type(page, { 'water-cube': 100, 'water-gold': 10 }); await expect(answer).toContainText('5.6 billion tonnes'); await expect(answer).toContainText('1.8 million oz'); await page.selectOption('#box-water-to', '0'); await expect(answer).toContainText('cooler to hotter');
	await tool(page, 'cases'); await page.selectOption('#box-cases-region', 'Saskatchewan'); await expect(answer.locator('.case')).toHaveCount(7); await page.selectOption('#box-cases-region', ''); await page.fill('#box-cases-find', 'Acasta'); await expect(answer.locator('h3').first()).toHaveText('Acasta Gneiss');
	await tool(page, 'terms'); await page.fill('#box-terms-find', 'isograd'); await expect(answer).toContainText('Isograd');
});
