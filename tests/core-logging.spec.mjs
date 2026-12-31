// The Drilling and Core Logging Guide's tests
import { test, expect } from './.site/tests/kit/common.mjs';
import { load, guideTests, tool, type, pick } from './.site/tests/kit/guide.mjs';

const DOCS = '../docs/core-logging';
const made = await load(['../../../assets/js/rocks', '../../../assets/js/cases', 'bench', 'shack', 'facts', 'places', 'figures', 'questions', 'practice', 'explorers', 'lessons'], 'Rocks, Bench, Shack, Facts, Places, Figures, Practice, Explorers, Lessons', DOCS), { Bench, Shack, Figures, Facts, Lessons, Practice } = made;
const TOOLS = ['rqd', 'blocks', 'spacing', 'mass', 'point', 'describe', 'metal', 'veins', 'samples', 'weight', 'rcweight', 'density', 'path', 'shift', 'dose', 'agree', 'speed', 'done', 'cases', 'terms'];
guideTests({ name: 'Drilling and Core Logging Guide', docs: DOCS, made, tools: TOOLS, examples: TOOLS.filter(name => !['done', 'cases', 'terms'].includes(name)) });

test('recovery and RQD, by hand', () => {
	// 1.5 m run: 38 + 17 + 20 + 43 = 118 of 150 is over 10 cm, and 5 more isn't
	const one = Bench.run({ from: 10, to: 11.5, pieces: [38, 17, 5, 20, 43] }); expect(one.recovery).toBeCloseTo(82, 6); expect(one.rqd).toBeCloseTo(118 / 1.5, 6); expect(one.good).toBe(4); expect(Bench.run({ from: 0, to: 1, pieces: [10, 9.9] }).rqd, '10 cm counts, and 9.9 doesn’t').toBeCloseTo(10, 9); expect(Bench.run({ from: 0, to: 1, pieces: [], rubble: 50 })).toMatchObject({ recovery: 50, rqd: 0 });
	expect([0, 24.9, 25, 50, 75, 90].map(Bench.quality)).toEqual(['very poor', 'very poor', 'poor', 'fair', 'good', 'excellent']);
	const hole = Bench.hole([{ from: 0, to: 3, got: 2.2 }, { from: 3, to: 6, got: 3.8 }]); expect(hole[0].off).toBeCloseTo(-0.8, 9); expect(hole[1].off).toBeCloseTo(0, 9); expect(hole[1].recovery).toBeCloseTo(126.667, 2);
});

test('rock mass scores, from the published tables', () => {
	// Strength 150 MPa is 12, RQD 70 is 13, 0.11 m apart is 8, slightly rough and badly weathered is 20, and wet is 7: 60, which is fair
	const one = Bench.rmr({ strength: 150, rqd: 70, spacing: 0.11, surface: 20, water: 7 }); expect(one.parts).toEqual([12, 13, 8, 20, 7]); expect(one.total).toBe(60); expect(one.name).toBe('fair'); expect(Bench.rmr({ strength: 300, rqd: 100, spacing: 3, surface: 30, water: 15 }).total, 'the best there is').toBe(100); expect(Bench.rmr({ strength: 0.5, rqd: 0, spacing: 0.01, surface: 0, water: 0 }).total).toBe(8);
	expect(Bench.q({ rqd: 90, sets: 9, rough: 1.5, coat: 1 }).value).toBeCloseTo(15, 9); expect(Bench.q({ rqd: 2, sets: 20, rough: 1, coat: 4 }).value, 'RQD under 10 counts as 10').toBeCloseTo(0.125, 9); expect(Bench.q({ rqd: 90, sets: 9, rough: 1.5, coat: 1 }).name).toBe('good');
});

test('samples never cross a contact', () => {
	const units = [{ from: 10, to: 12.5, name: 'a' }, { from: 12.5, to: 12.7, name: 'b' }, { from: 12.7, to: 16, name: 'c' }], all = Bench.samples(units, { least: 0.3, most: 1, every: 3, start: 501 }), cores = all.filter(one => !one.check);
	expect(cores.length).toBe(3 + 1 + 4); expect(all.map(({ number }) => number)).toEqual(all.map((_, i) => 501 + i)); expect(all.filter(one => one.check).map(({ check }) => check)).toEqual(['standard', 'blank']); cores.forEach((one, i) => { expect(one.to - one.from).toBeLessThanOrEqual(1 + 1e-9); if (i) expect(one.from).toBeCloseTo(cores[i - 1].to, 9); }); for (const edge of [12.5, 12.7]) expect(cores.some(({ from }) => Math.abs(from - edge) < 1e-9)).toBe(true); expect(cores.filter(({ short }) => short).map(({ name }) => name)).toEqual(['b']);
});

test('weights, density, metal and dose, by hand', () => {
	expect(Bench.weight({ core: 47.6, long: 1, density: 2.7 })).toBeCloseTo(2.402, 2); expect(Bench.weight({ core: 63.5, long: 2, density: 3, part: 1 })).toBeCloseTo(19, 1); expect(Bench.density(270, 170)).toBeCloseTo(2.7, 9);
	// 10% by volume of something twice as heavy is 20 parts to 90, or 18.18% by weight
	expect(Bench.metal({ share: 10, metal: 50, heavy: 5.4 }).byWeight).toBeCloseTo(18.182, 2); expect(Bench.metal({ share: 10, metal: 50, heavy: 5.4 }).metal).toBeCloseTo(9.091, 2); expect(Bench.metal({ share: 100, metal: 34.6, heavy: 4.2 }).metal).toBeCloseTo(34.6, 9);
	for (const { metal, heavy } of Shack.MINERALS) for (const share of [0.5, 5, 40]) expect(Bench.shareFor({ grade: Bench.metal({ share, metal, heavy }).metal, metal, heavy }), 'there and back').toBeCloseTo(share, 6); expect(Bench.shareFor({ grade: 40, metal: 34.6, heavy: 4.2 })).toBe(null);
	expect(Bench.mixed({ vein: 0.4, grade: 20, long: 2 })).toBeCloseTo(4, 9); expect(Bench.dose({ rate: 2, hours: 500 })).toBe(1);
});

test('chalcopyrite and the rest have the metal their formulas say', () => {
	const WEIGHS = { Cu: 63.546, Fe: 55.845, S: 32.06, Pb: 207.2, Mo: 95.95 }, share = (metal, formula) => 100 * formula[metal] * WEIGHS[metal] / Object.entries(formula).reduce((sum, [name, many]) => sum + many * WEIGHS[name], 0), of = id => Shack.find(Shack.MINERALS, id).metal;
	expect(of('cpy')).toBeCloseTo(share('Cu', { Cu: 1, Fe: 1, S: 2 }), 1); expect(of('bn')).toBeCloseTo(share('Cu', { Cu: 5, Fe: 1, S: 4 }), 1); expect(of('cc')).toBeCloseTo(share('Cu', { Cu: 2, S: 1 }), 0); expect(of('gn')).toBeCloseTo(share('Pb', { Pb: 1, S: 1 }), 1); expect(of('mo')).toBeCloseTo(share('Mo', { Mo: 1, S: 2 }), 1);
});

test('the specks cover as much as they say', () => {
	for (const share of [1, 5, 10, 20, 35, 40]) for (const size of [3, 5, 12]) for (const seed of [1, 77, 400]) { const made = [...Figures.specks({ share, size, seed }).matchAll(/ r="([\d.]+)"/g)].reduce((sum, [, r]) => sum + Math.PI * r * r, 0) / (324 * 130) * 100; expect(Math.abs(made - share), `${share}%, size ${size}, seed ${seed}`).toBeLessThan(Math.max(0.6, share * 0.07)); }
});

test('the simplified log loses thin units in the order the lesson says', () => {
	const has = (least, name) => Figures.lumped(least).some(unit => unit.name === name); expect(has(0.5, 'dyke')).toBe(true); expect(has(1, 'dyke')).toBe(false); expect(has(1, 'graphitic shale')).toBe(true); expect(has(1.5, 'graphitic shale')).toBe(false); expect(has(1.5, 'fault zone')).toBe(true); expect(has(2, 'fault zone')).toBe(false); for (const least of [0, 1, 3]) { const all = Figures.lumped(least); expect(all[0].from).toBe(0); expect(all.at(-1).to).toBe(60); all.forEach((unit, i) => { if (i) expect(unit.from).toBe(all[i - 1].to); }); }
});

test('every word has a meaning and a note, once', () => {
	const { TERMS } = Shack; expect(TERMS.length).toBeGreaterThan(65); expect(new Set(TERMS.map(({ id }) => id)).size).toBe(TERMS.length); for (const { name, means, note } of TERMS) { expect(means.length, name).toBeGreaterThan(9); expect(means.endsWith('.'), name).toBe(false); expect(note, name).toMatch(/[.?)”]$/); }
});

test('the tools answer', async ({ page }) => {
	const answer = page.locator('#tool-answer'); await page.goto('./');
	await tool(page, 'rqd'); await type(page, { 'rqd-from': '10', 'rqd-to': '11.5', 'rqd-pieces': '38 17 5 20 43' }); await expect(answer).toContainText('RQD 79%'); await expect(answer).toContainText('Recovery 82%'); await type(page, { 'rqd-to': '9' }); await expect(answer).toContainText('with the to deeper');
	await tool(page, 'blocks'); await type(page, { 'blocks-rows': '0 3 2.2\n3 6 3.8\n6 9 1.5' }); await expect(answer).toContainText('left behind'); await expect(answer).toContainText('1.5 m in 6–9'); await type(page, { 'blocks-rows': '0 3 3\n4 6 2' }); await expect(answer).toContainText('missing');
	await tool(page, 'mass'); await page.getByRole('button', { name: 'Fill in an example' }).click(); await expect(answer).toContainText('RMR 75'); await expect(answer).toContainText('Q′ 12: good');
	await tool(page, 'describe'); await page.getByRole('button', { name: 'Fill in an example' }).click(); await expect(answer).toContainText('Basalt, dark green, fine grained, with pillows. Moderate chlorite alteration, beside veins. 3% pyrite, in stringers. Lower contact sharp, at 60° to the core.');
	await tool(page, 'metal'); await type(page, { 'metal-share': '3' }); await expect(answer).toContainText('1.6% copper'); await pick(page, 'metal-way', 'lab'); await type(page, { 'metal-assay': '40' }); await expect(answer).toContainText('Even solid');
	await tool(page, 'samples'); await page.getByRole('button', { name: 'Fill in an example' }).click(); await expect(answer).toContainText('Standard'); await expect(answer).toContainText('87.1–87.3'); await type(page, { 'samples-rows': '1 2 a\n3 4 b' }); await expect(answer).toContainText('a gap or an overlap');
	await tool(page, 'weight'); await type(page, { 'weight-long': '1', 'weight-density': '2.7' }); await expect(answer).toContainText('2.4 kg');
	await tool(page, 'density'); await type(page, { 'density-dry': '270', 'density-wet': '170' }); await expect(answer).toContainText('2.7 t/m³'); await type(page, { 'density-wax': '279', 'density-wet': '169' }); await expect(answer.locator('.result')).toHaveText('2.7 t/m³');  // 10 cm³ of wax: 279 − 169 − 10 = 100
	await tool(page, 'shift'); await page.getByRole('button', { name: 'Fill in an example' }).click(); await expect(answer).toContainText('shifts');
	await tool(page, 'dose'); await type(page, { 'dose-rate': '2', 'dose-hours': '5', 'dose-days': '200' }); await expect(answer).toContainText('2 mSv a year'); await expect(answer).toContainText('Over the public limit');
	await tool(page, 'done'); await pick(page, 'done-photo', 'no'); await expect(answer).toContainText('Don’t cut it yet');
	await tool(page, 'terms'); await type(page, { 'terms-find': 'gouge' }); await expect(answer).toContainText('ground to clay');
});

test('the newer sums, by hand', () => {
	// Priest and Hudson: 10 a metre gives 100 × e^-1 × 2
	expect(Bench.rqdFrom(10)).toBeCloseTo(73.576, 2); expect(Bench.rqdFrom(0)).toBe(100);
	const one = Bench.pointLoad({ load: 12.5, wide: 50 }); expect(one.index).toBeCloseTo(5, 9); expect(one.ucs).toBeCloseTo(120, 6); expect(Bench.pointLoad({ load: 12.5, wide: 63.5 }).index).toBeCloseTo(3.1 * 1.27 ** 0.45, 2);
	expect(Bench.chips({ hole: 140, long: 1, density: 2.7 }).full).toBeCloseTo(41.56, 1); expect(Bench.turns({ rpm: 900, rate: 6 })).toBeCloseTo(90, 9); expect(Bench.pace({ hours: 10, jobs: [4, 2, 2] })).toBe(75);
	const veins = Bench.veins({ many: 5, thick: 10, alpha: 30 }); expect(veins.inCore).toBeCloseTo(20, 9); expect(veins.share).toBeCloseTo(10, 9); expect(veins.square).toBeCloseTo(10, 9);
	expect(Bench.kappa({ same: 0.8, common: 0.5 })).toBeCloseTo(0.6, 9); const pair = Bench.agree(['a', 'a', 'b', 'b'], ['a', 'b', 'b', 'b']); expect(pair.same).toBe(0.75); expect(pair.kappa).toBeCloseTo(0.5, 9); expect(pair.swaps).toEqual([['a and b', 1]]); expect(Bench.agree(['a', 'a'], ['a', 'a']).kappa).toBe(null);
});

test('a hole’s path, by hand', () => {
	const straight = Bench.path([{ depth: 0, azimuth: 90, dip: -60 }, { depth: 100, azimuth: 90, dip: -60 }])[1]; expect(straight.east).toBeCloseTo(50, 6); expect(straight.north).toBeCloseTo(0, 6); expect(straight.down).toBeCloseTo(86.603, 2);
	// A quarter circle from straight down to flat: across and down are both the radius, 2 × length ÷ π
	const bent = Bench.path([{ depth: 0, azimuth: 0, dip: -90 }, { depth: 100, azimuth: 0, dip: 0 }])[1]; expect(bent.north).toBeCloseTo(63.662, 2); expect(bent.down).toBeCloseTo(63.662, 2); expect(bent.bend).toBeCloseTo(27, 6);
});

test('every lesson has practice, and every set is used', () => {
	const used = JSON.stringify(Lessons.LIST.map(({ parts }) => parts.map(({ explore }) => explore))); expect(Lessons.LIST.length).toBe(71); for (const { id, practice } of Lessons.LIST) expect(practice.length, id).toBeGreaterThan(0);
	for (const [id, { items }] of Object.entries(Facts.SETS)) { expect(used, id).toContain(`"set_${id}"`); for (const [name, words, steps] of items) expect(Boolean(name && words) && steps.length === 3 && steps.every(Boolean), name).toBe(true); }
	for (const { name } of Practice.KINDS) expect(name.length, name).toBeLessThanOrEqual(25); expect(new Set(Practice.KINDS.map(({ name }) => name)).size).toBe(Practice.KINDS.length);
});

test('the newer tools answer', async ({ page }) => {
	const answer = page.locator('#tool-answer'), fill = () => page.getByRole('button', { name: 'Fill in an example' }).click(); await page.goto('./');
	await tool(page, 'spacing'); await type(page, { 'spacing-many': '30', 'spacing-long': '3' }); await expect(answer).toContainText('10 a metre'); await expect(answer).toContainText('near 74');
	await tool(page, 'point'); await type(page, { 'point-wide': '50', 'point-loads': '12.5', 'point-times': '24' }); await expect(answer).toContainText('120 MPa');
	await tool(page, 'rcweight'); await fill(); await expect(answer).toContainText('The bag from 64 m is heavy'); await expect(answer).toContainText('Light: 67, 68, 69 m');
	await tool(page, 'veins'); await type(page, { 'veins-rows': '5 10 30', 'veins-long': '1' }); await expect(answer).toContainText('10% vein'); await type(page, { 'veins-rows': '5 10 0' }); await expect(answer).toContainText('just over 0');
	await tool(page, 'path'); await fill(); await expect(answer).toContainText('Look at the shot at 200 m'); await type(page, { 'path-shots': '0 90 -60\n100 90 -60', 'path-end': '' }); await expect(answer).toContainText('50 m east'); await type(page, { 'path-shots': '100 90 -60\n50 90 -60' }); await expect(answer).toContainText('deeper than the one above');
	await tool(page, 'agree'); await fill(); await expect(answer).toContainText('ANDS and BSLT'); await type(page, { 'agree-two': 'A B C D E' }); await expect(answer).toContainText('same metres');
	await tool(page, 'speed'); await fill(); await expect(answer).toContainText('further behind');
	await tool(page, 'cases'); await type(page, { 'cases-find': 'meteorite' }); await expect(answer).toContainText('Carswell');
});
