// The Sedimentary Guide's tests
import { test, expect } from './.site/tests/kit/common.mjs';
import { load, guideTests, tool, type, pick } from './.site/tests/kit/guide.mjs';

const DOCS = '../docs/sedimentary';
const made = await load(['../../../assets/js/rocks', '../../../assets/js/cases', 'places', 'grains', 'sums', 'sediments', 'facts', 'structures', 'marks', 'structure-figures', 'figures', 'practice', 'explorers', 'lessons'], 'Rocks, Places, Grains, Sums, Sediments, Facts, Structures, Marks, StructureFigures, Figures, Practice, Explorers, Lessons', DOCS), { Rocks, Places, Grains, Sums, Sediments, Facts } = made;
const TOOLS = ['where', 'signs', 'identify', 'younging', 'burrows', 'sieve', 'flow', 'burial', 'drying', 'settling', 'moving', 'dunes', 'currents', 'weathering', 'sandcount', 'ages', 'perm', 'maturity', 'backstrip', 'cases', 'terms'];
guideTests({ name: 'Sedimentary Guide', docs: DOCS, made, tools: TOOLS, examples: TOOLS.filter(name => !['signs', 'burrows', 'cases', 'terms'].includes(name)) });

// By hand from Folk and Ward's formulas: 5, 16, 50, 84 and 95% at phi 0, 1, 2, 3 and 4
test('grain statistics match Folk and Ward', () => {
	const { mean, spread, lean, sorted } = Grains.moments({ 5: 0, 16: 1, 50: 2, 84: 3, 95: 4 }); expect(mean).toBeCloseTo(2, 9); expect(spread).toBeCloseTo(0.5 + 4 / 6.6, 9); expect(lean).toBeCloseTo(0, 9); expect(sorted).toBe('Poorly sorted');
	expect(Grains.moments({ 5: 1, 16: 1.5, 50: 2, 84: 3.5, 95: 5 }).lean).toBeCloseTo((1.5 + 3.5 - 4) / 4 + (1 + 5 - 4) / 8, 9);
	const { at, total } = Grains.sieved([[0.25, 50], [1, 2], [0.5, 18], [0.125, 24], [0.0625, 5], [0, 1]]); expect(total).toBe(100); expect(at[50]).toBeCloseTo(1.6, 9); expect(at[84]).toBeCloseTo(2 + 14 / 24, 9);
	expect(Grains.phi(0.25)).toBe(2); expect(Grains.size(-3)).toBe(8); expect(Grains.named(0.3).name).toBe('Medium sand');
});

// Southard and Boguchwal, 1990: ripples from about 0.1 to 0.8 mm, none in coarser sand, and flat again at high speed
test('the bed goes from still, to ripples, to dunes, to flat', () => {
	const kinds = grain => [...new Set(Array.from({ length: 50 }, (_, i) => Grains.bed(grain, i * 0.05)))];
	expect(kinds(0.3)).toEqual(['still', 'ripples', 'dunes', 'flat', 'antidunes']); expect(kinds(0.1)).toEqual(['still', 'ripples', 'flat', 'antidunes']); expect(kinds(1)).toEqual(['still', 'lower', 'dunes', 'flat', 'antidunes']);
});

test('burial: the grains never change, and a fresh bed at the surface stays as it is', () => {
	const [sand, , mud] = Grains.BURIED; expect(Grains.pores(sand, 0)).toBe(0.49); expect(Grains.pores(mud, 2)).toBeCloseTo(0.63 * Math.exp(-1.02), 9);
	for (const one of Grains.BURIED) { const fresh = Grains.fresh(one, 2, 2.1); expect(Grains.solid(one, 0, fresh)).toBeCloseTo(Grains.solid(one, 2, 2.1), 9); expect(fresh).toBeGreaterThan(0.1); expect(Grains.fresh(one, 0, 0.1)).toBeCloseTo(0.1, 9); }
	expect(Grains.refills(13.3)).toBeCloseTo(1, 9); expect(Grains.refills(200, 'salt', 100)).toBeCloseTo(150.4, 1); expect(Grains.DRYING.reduce((sum, { metres }) => sum + metres, 0)).toBeCloseTo(17, 0);
});

test('sand names follow Folk, and every place is found from its own clues', () => {
	for (const [name, ...mix] of [['Quartz arenite', 96, 2, 2], ['Subarkose', 85, 12, 3], ['Sublitharenite', 85, 3, 12], ['Arkose', 50, 45, 5], ['Lithic arkose', 50, 30, 20], ['Feldspathic litharenite', 50, 20, 30], ['Litharenite', 40, 5, 55]]) expect(Sediments.sand(...mix), mix.join()).toBe(name);
	for (const place of Sediments.PLACES) { const best = Object.fromEntries(Object.entries(place.fits).map(([kind, all]) => [kind, Object.entries(all).sort((a, b) => b[1] - a[1])[0][0]])), found = Sediments.finder(best); expect(found[0].share, place.name).toBeCloseTo(100, 6); expect(found.filter(({ share }) => share > 99.9).map(({ place: { name } }) => name), place.name).toContain(place.name); expect(place.beds.every(([kind]) => Rocks.NAMES[kind])).toBe(true); for (const [kind, all] of Object.entries(place.fits)) for (const id of Object.keys(all)) expect(id === 'burrowed' || Sediments.ASK[kind][1].some(([one]) => one === id), `${place.id} ${kind} ${id}`).toBe(true); }
});

test('the tools answer', async ({ page }) => {
	const answer = page.locator('#tool-answer');
	await page.goto('./'); await tool(page, 'where'); await page.selectOption('#box-where-sign', 'herring'); await expect(answer).toContainText('Tidal flat');
	await tool(page, 'sieve'); await type(page, { sieve: '1 10\n0.5 oops' }); await expect(answer).toContainText('Line 2 can’t be read'); await type(page, { sieve: '1, 2\n0.5, 18\n0.25, 50\n0.125, 24\n0.0625, 5\npan, 1' }); await expect(answer).toContainText('Medium sand, moderately sorted');
	await tool(page, 'burial'); await type(page, { 'burial-top': 1500, 'burial-bottom': 1600 }); await expect(answer).toContainText('thick when fresh');
	await tool(page, 'drying'); await type(page, { 'drying-metres': 200, 'drying-deep': 100 }); await expect(answer).toContainText('150 times over');
});

test('settling and moving: published values', () => {
	// Small grains obey Stokes: by hand, 1650 × 9.81 × (0.00001)² / (18 × 0.001002) at 20 °C, for 0.01 mm
	expect(Sums.settle(0.01, { heat: 20 }) / (1650 * 9.81 * 1e-10 / (18 * 1.002e-3))).toBeCloseTo(1, 1);
	// Large ones: the square root of 4/3 × 1.65 × 9.81 × d, which is what's left with their constants of 18 and 1
	expect(Sums.settle(50) / Math.sqrt(1.65 * 9.81 * 0.05 / 0.75)).toBeCloseTo(1, 1);
	expect(Sums.settle(Sums.equal(0.2, 17000))).toBeCloseTo(Sums.settle(0.2, { heavy: 17000 }), 9);
	// Shields: about 0.03 at its lowest, and 0.055 for gravel
	expect(Sums.moving(50).shields).toBeCloseTo(0.055, 3); expect(Math.min(...[0.2, 0.4, 0.6, 1, 2].map(size => Sums.moving(size).shields))).toBeCloseTo(0.03, 2);
	expect(Sums.stressFor(Sums.speedFor(2, 3, 0.5), 3, 0.5)).toBeCloseTo(2, 9);
});

test('by hand: directions, weathering, point counts and ages', () => {
	const near = Sums.directions([350, 10]); expect((near.mean + 1) % 360).toBeCloseTo(1, 6); expect(near.long).toBeCloseTo(Math.cos(Math.PI / 18), 9); expect(Sums.directions([0, 90, 180, 270]).long).toBeCloseTo(0, 9); expect(Sums.petals([359, 1, 90], 20)).toEqual([2, 0, 0, 0, 0, 1, ...Array(12).fill(0)]);
	expect(Sums.weathering({ Al2O3: 27.8, Na2O: 0, K2O: 0, CaO: 0 }).index).toBe(100); expect(Sums.weathering({ Al2O3: 101.961, Na2O: 61.979 / 2, K2O: 94.196 / 2 }).index).toBeCloseTo(50, 9);  // pure feldspar is 50
	// Post-Archean average shale (Taylor and McLennan, 1985): usually given as about 70
	expect(Math.abs(Sums.weathering({ Al2O3: 18.9, CaO: 1.3, Na2O: 1.2, K2O: 3.7, P2O5: 0.16 }).index - 70)).toBeLessThan(1.5);
	const got = Sums.counted({ quartz: 60, feldspar: 30, rock: 10, matrix: 20 }); expect(got.isWacke).toBe(true); expect(got.quartz).toBe(60); expect(got.between).toBeCloseTo(100 * 20 / 120, 9);
	expect(Sums.average([[100, 1], [102, 1]])).toMatchObject({ age: 101, scatter: 2 }); expect(Sums.average([[100, 1], [102, 1]]).error).toBeCloseTo(Math.SQRT1_2, 9);
	expect(Sums.youngest([[90, 1], [100, 1], [101, 1], [102, 1], [400, 5]])).toMatchObject({ age: 101, many: 3, single: [90, 1] }); expect(Sums.youngest([[100, 1], [200, 1], [300, 1]]).age).toBeUndefined();
});

test('by hand: permeability, heat and subsidence', () => {
	expect(Sums.dunes(0.3).tall).toBeCloseTo(0.87, 9); expect(Sums.krumbein(1, 0)).toBeCloseTo(760000, 6); expect(Sums.krumbein(0.5, 1) / Sums.krumbein(1, 1)).toBeCloseTo(0.25, 9);
	// Barker and Pawlewicz: ln(Ro) = 0.0124 T − 1.68, so 0.6% is 94 °C
	expect(Sums.heatFrom(0.6)).toBeCloseTo(94.3, 1); expect(Sums.shine(Sums.heatFrom(1.3))).toBeCloseTo(1.3, 9); expect(Sums.rank(0.35)).toBe('Lignite'); expect(Sums.stage(0.8)).toContain('at its best');
	// With only water on it, nothing has to be taken off. Sediment as heavy as the mantle would mean it never sank by itself
	const { sank, by, heavy, room } = Sums.backstrip({ kind: 'sand', fresh: 2, water: 0.1 }); expect(sank).toBeCloseTo(2 * (3300 - heavy) / 2270 + 0.1, 9); expect(by).toBeCloseTo(2.1, 9); expect(heavy).toBeCloseTo(room * 1030 + (1 - room) * 2650, 9); expect(sank / by).toBeGreaterThan(0.45); expect(sank / by).toBeLessThan(0.65);
});

test('facts are complete', () => {
	expect(new Set(Facts.TERMS.map(({ name }) => name)).size).toBe(Facts.TERMS.length); for (const { name, means, note } of Facts.TERMS) { expect(means.length, name).toBeGreaterThan(8); expect(note.length, name).toBeGreaterThan(5); }
	for (const [id, { items }] of Object.entries(Facts.SETS)) { expect(items.length, id).toBeGreaterThan(3); for (const [name, words, steps] of items) { expect(words.length, name).toBeGreaterThan(5); expect(steps.length, name).toBeGreaterThan(1); } }
	for (const { name, region } of Places.all) expect(['Saskatchewan', 'Canada', 'World'], name).toContain(region);
});

test('the newer tools answer', async ({ page }) => {
	const answer = page.locator('#tool-answer');
	await page.goto('./'); await tool(page, 'settling'); await type(page, { 'settling-size': 1, 'settling-deep': 10 }); await expect(answer).toContainText('13 cm a second'); await page.selectOption('#box-settling-what', '17000'); await expect(answer).toContainText('Falls as fast as quartz');
	await tool(page, 'moving'); await type(page, { 'moving-size': 20, 'moving-speed': 0.5, 'moving-deep': 2 }); await expect(answer).toContainText('It stays put'); await type(page, { 'moving-size': 0.1, 'moving-speed': 2 }); await expect(answer).toContainText('washes along');
	await tool(page, 'dunes'); await type(page, { 'dunes-sets': '30, 30 30' }); await expect(answer).toContainText('87 cm'); await type(page, { 'dunes-sets': '2, 1.5' }); await expect(answer).toContainText('ripples');
	await tool(page, 'currents'); await type(page, { 'currents-list': '350, 10, 340, 20' }); await expect(answer).toContainText('Toward the north, 0°'); await type(page, { 'currents-list': '40, 45, 50, 220, 225, 230' }); await expect(answer).toContainText('Two opposite directions'); await type(page, { 'currents-list': '10, 100, 190, 280, 55, 145' }); await expect(answer).toContainText('No clear direction');
	await tool(page, 'weathering'); await type(page, { 'weathering-Al2O3': 18.9, 'weathering-CaO': 1.3, 'weathering-Na2O': 1.2, 'weathering-K2O': 3.7, 'weathering-P2O5': 0.16 }); await expect(answer).toContainText('CIA 70');
	await tool(page, 'sandcount'); await type(page, { 'sandcount-quartz': 100, 'sandcount-feldspar': 60, 'sandcount-rock': 40, 'sandcount-matrix': 80 }); await expect(answer).toContainText('Feldspathic wacke');
	await tool(page, 'ages'); await type(page, { 'ages-list': '100, 1\n101 1\n102 ± 1\n2700, 20' }); await expect(answer).toContainText('No older than about 101'); await type(page, { 'ages-list': '100, 1\nold' }); await expect(answer).toContainText('Line 2');
	await tool(page, 'maturity'); await type(page, { 'maturity-km': 3, 'maturity-rise': 30, 'maturity-top': 10 }); await expect(answer).toContainText('0.64%'); await pick(page, 'maturity-kind', 'shine'); await type(page, { 'maturity-shine': 1.6 }); await expect(answer).toContainText('wet gas');
	await tool(page, 'cases'); await page.selectOption('#box-cases-region', 'Saskatchewan'); await expect(answer.locator('.case')).toHaveCount(11); await page.selectOption('#box-cases-region', ''); await page.fill('#box-cases-find', 'Joggins'); await expect(answer.locator('h3').first()).toHaveText('Joggins');
	await tool(page, 'terms'); await page.fill('#box-terms-find', 'varve'); await expect(answer).toContainText('Varve');
});

// ── Structures ──
test('every structure is complete, and drawn', () => {
	const { Structures, Marks } = made, ids = Structures.LIST.map(({ id }) => id);
	expect(new Set(ids).size).toBe(ids.length); expect([...Marks.IDS].sort()).toEqual([...ids].sort());
	for (const { id, name, group, rock, at, form, look, means, steps, up, trust, limit, core, like, hole } of Structures.LIST) {
		expect(Structures.GROUPS[group], id).toBeTruthy(); expect(steps.length, id).toBe(3); expect([0, 1, 2, 3], id).toContain(trust); expect(Boolean(up), `${id}: a clue, or none`).toBe(trust > 0);
		for (const words of [name, look, means, limit, core, ...steps]) expect(words.length, id).toBeGreaterThan(4);
		for (const [kind, values] of Object.entries({ rock, at, form })) for (const value of values) expect(Structures.ASK[kind][1].some(([one]) => one === value), `${id} ${kind} ${value}`).toBe(true);
		expect(ids, id).toContain(like[0]); expect(like[0], id).not.toBe(id); expect(like.length, id).toBe(3); expect(hole > 30 && hole < 310, id).toBe(true);
		for (const step of [1, 2, 3]) expect(Marks.art(id, step), `${id} ${step}`).not.toMatch(/NaN|undefined|<text/);  // no words: problems show these
	}
	// Asked for just what it is, each structure comes out at the top, or level with it
	for (const one of Structures.LIST) { const found = Structures.identify({ rock: one.rock[0], at: one.at[0], form: one.form[0] }); expect(found[0].share).toBeCloseTo(100, 6); expect(found.filter(({ share }) => share > 99.9).map(({ one: { id } }) => id), one.id).toContain(one.id); }
	expect(Structures.identify({})).toEqual([]);
});

test('beds that move: later ones cut earlier ones, and nothing is above the last', () => {
	const { Marks } = made, rows = Marks.moving({ base: 90, long: 60, high: 14, go: 5, rise: 1, count: 30 }); expect(rows.length).toBe(30); expect(Math.min(...rows[0])).toBeGreaterThan(75); expect(Math.max(...rows[0])).toBeLessThanOrEqual(90);
	const drawn = Marks.laid(rows), top = Math.min(...rows.at(-1)), heights = [...drawn.matchAll(/d="M([^"]+)" class="layer"/g)].flatMap(([, points]) => points.split('L').map(point => Number(point.split(' ')[1]))); expect(heights.length).toBeGreaterThan(50); expect(Math.min(...heights)).toBeGreaterThanOrEqual(top - 0.1);
});

test('by hand: apparent dip, climb, antidunes and strain', () => {
	const { StructureFigures: { seen, climbOf, strainedAngle } } = made;
	expect(seen(0)).toBeCloseTo(28, 9); expect(seen(90)).toBeCloseTo(0, 6); expect(seen(60)).toBeCloseTo(Math.atan(Math.tan(28 * Math.PI / 180) / 2) * 180 / Math.PI, 9); expect(climbOf(10)).toBeCloseTo(45, 9);
	// A surface wave in deep water: speed squared is g times its length, over 2 pi. 1 m is 1.25 m/s
	expect(Sums.antidune(1)).toBeCloseTo(1.2495, 3); expect(Sums.antidune(4) / Sums.antidune(1)).toBeCloseTo(2, 9);
	expect(strainedAngle(1, 0)).toBeCloseTo(28, 9); expect(strainedAngle(0.25, 0)).toBeCloseTo(Math.atan(Math.tan(28 * Math.PI / 180) * 0.25) * 180 / Math.PI, 9); expect(strainedAngle(1, 3)).toBeGreaterThan(90);
});

test('the fold: age, way-up and cleavage agree with each other', () => {
	const { limb, ageAt, pointOf, holeRuns, LONG } = made.StructureFigures; let over = 0;
	for (let at = 0; at < LONG; at += 5) {
		expect(ageAt(...pointOf(at, 4.5)), `age at ${at}`).toBeCloseTo(4.5, 6);
		const { spot: [x, y], isOver, dip, side, cleavage } = limb(at); if (dip > 88) continue;
		expect(ageAt(x, y - 0.5) < ageAt(x, y + 0.5), `overturned at ${at}`).toBe(isOver);  // older above means overturned
		expect(side === 'right' && dip > cleavage, `the rule at ${at}`).toBe(isOver); over += isOver;
	}
	expect(over).toBeGreaterThan(5); for (let x = 10; x <= 250; x += 5) { const runs = holeRuns(x); expect(runs.length, `hole at ${x}`).toBeGreaterThan(0); runs.slice(1).forEach(({ way }, i) => expect(way).not.toBe(runs[i].way)); }
});

test('a younging log finds the flips, and sets weak ones aside', () => {
	const { younging, named } = made.Structures, log = list => younging(list.map(([depth, way, weight = 3]) => ({ depth, way, weight })));
	expect(log([[10, 'up'], [20, 'up'], [30, 'down'], [40, 'up']]).flips.map(({ from, to, now }) => [from, to, now])).toEqual([[20, 30, 'down'], [30, 40, 'up']]);
	const weak = log([[30, 'up'], [10, 'up'], [20, 'down', 1]]); expect(weak.flips.length).toBe(0); expect(weak.doubts.map(({ depth }) => depth)).toEqual([20]); expect(weak.runs[0]).toMatchObject({ from: 10, to: 30, weight: 6 });
	expect(log([[10, 'up'], [20, 'down', 0]])).toMatchObject({ flips: [], doubts: [{ depth: 20 }] }); expect(log([[10, 'up', 0]]).runs).toEqual([]);
	for (const [words, id] of [['graded', 'graded'], ['Flames', 'loads'], ['load casts', 'loads'], ['pillow lava', 'pillow'], ['bubbles', 'lava'], ['cross-beds', 'cross'], ['HCS', 'hummock'], ['scour', 'scour'], ['wave ripples', 'wave']]) expect(named(words)?.id, words).toBe(id);
	expect(named('zzz')).toBeUndefined(); expect(named('')).toBeUndefined();
});

test('the structure tools answer', async ({ page }) => {
	const answer = page.locator('#tool-answer'), { Structures } = made;
	await page.goto('./'); await tool(page, 'signs'); await expect(answer).toContainText('Current ripples');
	for (const group of Object.keys(Structures.GROUPS)) { await page.selectOption('#box-sign-group', group); for (const { id, name } of Structures.LIST.filter(one => one.group === group)) { await page.selectOption('#box-sign', id); await expect(answer.locator('.result')).toContainText(name); expect(await answer.innerHTML(), id).not.toMatch(/NaN|undefined/); } }
	await page.selectOption('#box-sign-group', 'igneous'); await page.selectOption('#box-sign', 'spinifex'); await page.reload(); await expect(answer.locator('.result')).toContainText('Spinifex');
	await tool(page, 'identify'); await page.selectOption('#box-identify-form', 'fold'); await expect(answer).toContainText('Convolute bedding'); await expect(answer.locator('.found-item').first()).toBeVisible();
	await tool(page, 'younging'); await page.click('#tool-fields .example'); await expect(answer).toContainText('It turns over twice'); await expect(answer).toContainText('110 and 152 m'); await expect(answer).toContainText('Set aside');
	await type(page, { 'younging-list': '10, graded, up\n20, nonsense' }); await expect(answer).toContainText('Line 2 can’t be read'); await type(page, { 'younging-list': '10 m, graded?, up\n20; scour; u' }); await expect(answer).toContainText('Younger up the hole, all the way'); await type(page, { 'younging-list': '10, stylolites, up' }); await expect(answer).toContainText('None of these');
});
