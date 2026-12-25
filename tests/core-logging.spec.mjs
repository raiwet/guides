// The Drilling and Core Logging Guide's tests
import { test, expect } from './.site/tests/kit/common.mjs';
import { load, guideTests, tool, type, pick } from './.site/tests/kit/guide.mjs';

const DOCS = '../docs/core-logging';
const made = await load(['../../../assets/js/rocks', 'bench', 'shack', 'figures', 'practice', 'explorers', 'lessons'], 'Rocks, Bench, Shack, Figures, Practice, Explorers, Lessons', DOCS), { Bench, Shack, Figures } = made;
const TOOLS = ['rqd', 'blocks', 'mass', 'describe', 'metal', 'samples', 'weight', 'density', 'shift', 'dose', 'done', 'terms'];
guideTests({ name: 'Drilling and Core Logging Guide', docs: DOCS, made, tools: TOOLS, examples: TOOLS.filter(name => !['done', 'terms'].includes(name)) });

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
	const { TERMS } = Shack; expect(TERMS.length).toBeGreaterThan(38); expect(new Set(TERMS.map(({ id }) => id)).size).toBe(TERMS.length); for (const { name, means, note } of TERMS) { expect(means.length, name).toBeGreaterThan(9); expect(means.endsWith('.'), name).toBe(false); expect(note, name).toMatch(/[.?)”]$/); }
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
