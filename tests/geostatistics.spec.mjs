// The Geostatistics Guide's tests
import { readFileSync } from 'node:fs';
import { test, expect } from './.site/tests/kit/common.mjs';
import { load, guideTests, tool, type } from './.site/tests/kit/guide.mjs';

const DOCS = '../docs/geostatistics';
const made = await load(['../../../assets/js/cases', 'places', 'field', 'facts', 'figures', 'practice', 'explorers', 'lessons'], 'Places, Field, Facts, Figures, Practice, Explorers, Lessons', DOCS), { Places, Field: F, Facts, Lessons, Practice } = made;
const TOOLS = ['variogram', 'estimate', 'map', 'crosscheck', 'simulate', 'decluster', 'describe', 'scores', 'model', 'spacing', 'block', 'odds', 'logs', 'moran', 'method', 'cases', 'terms'];
guideTests({ name: 'Geostatistics Guide', docs: DOCS, made, tools: TOOLS, examples: ['variogram', 'estimate', 'map', 'crosscheck', 'simulate', 'decluster', 'describe', 'scores', 'model', 'spacing', 'block', 'odds', 'logs', 'moran'] });
const known = JSON.parse(readFileSync(new URL('fixtures-geostatistics.json', import.meta.url), 'utf8')), SAMPLES = known.samples.map(([x, y, v]) => ({ x, y, v }));

test('kriging matches PyKrige and GSTools', () => {
	expect(known.cases.length).toBe(14);
	for (const { way, shape, nugget, sill, range, across, turn, mean, values, variances } of known.cases) { const model = { nugget, parts: [{ sill, range, shape, across, turn }] }, options = way === 'trend' ? { drift: [({ x }) => x, ({ y }) => y] } : way === 'simple' ? { mean } : {}; known.targets.forEach(([x, y], i) => { const one = F.krige(SAMPLES, { x, y }, model, options); expect(one.value, `${way} ${shape} ${nugget}`).toBeCloseTo(values[i], 3); expect(one.variance, `${way} ${shape} ${nugget}, variance`).toBeCloseTo(variances[i], 3); }); }
	const bins = F.bins(SAMPLES, { lag: known.bins.lag, many: known.bins.gamma.length }); bins.forEach(({ gamma, count }, i) => { expect(gamma).toBeCloseTo(known.bins.gamma[i], 6); expect(count).toBe(known.bins.count[i]); });
});
test('what kriging should always do', () => {
	const model = F.simple({ nugget: 2, sill: 12, range: 400 }), spot = { x: 500, y: 500 }, one = F.krige(SAMPLES, spot, model);
	expect(F.sum(one.weights)).toBeCloseTo(1, 9); expect(F.krige(SAMPLES, SAMPLES[3], model).value).toBeCloseTo(SAMPLES[3].v, 6); expect(F.krige(SAMPLES, SAMPLES[3], model).variance).toBeLessThan(1e-6);
	const triple = F.krige(SAMPLES, spot, F.simple({ nugget: 6, sill: 36, range: 400 })); expect(triple.value).toBeCloseTo(one.value, 8); expect(triple.variance).toBeCloseTo(one.variance * 3, 6);
	expect(F.krige(SAMPLES, SAMPLES[3], model, { error: 4 }).value).not.toBeCloseTo(SAMPLES[3].v, 2); expect(F.krige(SAMPLES, spot, model, { block: { wide: 200 } }).variance).toBeLessThan(one.variance);
	const flat = F.krige(SAMPLES, spot, F.simple({ nugget: 5, sill: 5, range: 100 })); for (const weight of flat.weights) expect(weight).toBeCloseTo(1 / SAMPLES.length, 9); expect(F.krige([SAMPLES[0], SAMPLES[0]], spot, F.simple({ sill: 1, range: 100 }))).toBe(null);
	// The lesson's rule for two samples
	const two = [{ x: -30, y: 0, v: 50 }, { x: 70, y: 0, v: 20 }], by = F.krige(two, { x: 0, y: 0 }, model), g = far => F.gamma(far, model); expect(by.weights[0]).toBeCloseTo(0.5 + (g(70) - g(30)) / 2 / g(100), 9);
});
test('the other sums', () => {
	expect(F.normal(1.96)).toBeCloseTo(0.975, 4); for (const share of [0.01, 0.2, 0.5, 0.9, 0.999]) expect(F.normal(F.score(share))).toBeCloseTo(share, 5); expect(F.fromLogs(Math.log(40), 0.36).mean).toBeCloseTo(40 * Math.exp(0.18), 9);
	const even = F.decluster([{ x: 0, y: 0 }, { x: 1, y: 1 }, { x: 2, y: 1 }, { x: 90, y: 90 }], 50, 1); expect(even[3]).toBeCloseTo(even[0] * 3, 9); expect(F.sum(even)).toBeCloseTo(4, 9);
	const { list, back } = F.scores([5, 1, 9]); expect(list[0]).toBeCloseTo(0, 9); expect(back(list[2])).toBe(9); expect(back(99)).toBe(9); expect(F.moran([0, 1, 0, 1, 0, 1, 0, 1, 0], 3)).toBeLessThan(-0.9);
	// Made-up ground has the variogram it's asked for, on average over many
	for (const shape of ['exponential', 'gaussian']) { const part = { range: 600, across: 300, turn: 30, shape }; let near = 0, all = 0; for (let seed = 1; seed <= 400; seed++) { const at = F.waves(seed, part), a = at(100, 100); all += a * a; near += (at(300, 100) - a) ** 2 / 2; } expect(Math.abs(all / 400 - 1)).toBeLessThan(0.15); expect(Math.abs(near / 400 / F.gammaAt(200, 0, { parts: [{ ...part, sill: 1 }] }) - 1)).toBeLessThan(0.15); }
	// Every version goes through the samples, and block averages lose what's inside the blocks
	const some = [{ x: 250, y: 250, v: 1.5 }, { x: 750, y: 750, v: -1 }]; for (const one of F.versions(some, F.simple({ sill: 1, range: 500, shape: 'exponential' }), { n: 2, size: 1000, many: 3 })) { expect(one[0]).toBeCloseTo(1.5, 6); expect(one[3]).toBeCloseTo(-1, 6); }
	expect(F.inside({ wide: 1 }, F.simple({ sill: 1, range: 1e6 }))).toBeLessThan(1e-4); expect(F.inside({ wide: 1e6 }, F.simple({ sill: 1, range: 1 }))).toBeGreaterThan(0.95);
});
test('the facts are whole, and used', () => {
	const shown = id => Lessons.LIST.some(({ parts }) => parts.some(({ explore }) => explore === id));
	for (const [id, { items }] of Object.entries(Facts.SETS)) for (const [name, words, steps] of items) { expect(words.length, name).toBeGreaterThan(5); expect(steps.length, `${id}: ${name}`).toBe(3); }
	for (const id of Object.keys(made.Explorers)) expect(shown(id), `${id} is in a lesson`).toBe(true); for (const { lesson, name } of Facts.METHODS) expect(Lessons.find(lesson), name).toBeTruthy();
	for (const { id, parts } of Lessons.LIST) for (const { explore, start } of parts.filter(part => part.explore)) for (const [key, value] of Object.entries(start)) { const control = made.Explorers[explore].controls.find(one => one.id === key); expect(control, `${id}: ${explore} has ${key}`).toBeTruthy(); if (control.options) expect(control.options.map(([one]) => one), `${id}: ${explore}`).toContain(value); }
	expect(new Set(Facts.TERMS.map(({ name }) => name)).size).toBe(Facts.TERMS.length); for (const { group, name } of Facts.TERMS) expect(Facts.GROUPS, name).toContain(group); for (const { name, region } of Places.all) expect(['Saskatchewan', 'Canada', 'World'], name).toContain(region);
	for (const { id, name } of Practice.KINDS) { expect(name.length, name).toBeLessThanOrEqual(25); expect(Practice.KINDS.filter(kind => kind.id === id).length, id).toBe(1); }
});

test('the tools answer', async ({ page }) => {
	const answer = page.locator('#tool-answer'), result = answer.locator('.result').first(), example = () => page.click('#tool-fields .example'), whole = async () => expect(await answer.innerHTML()).not.toMatch(/NaN|undefined|Infinity/);
	await page.goto('./'); await tool(page, 'variogram'); await example(); await expect(result).toContainText('Range'); await expect(answer).toContainText('Pairs'); for (const of of ['logs', 'scores']) { await page.selectOption('#box-vario-of', of); await whole(); } await type(page, { 'vario-turn': 25 }); await whole();
	// Paste once, and the next tool has them
	await tool(page, 'estimate'); await expect(answer).toContainText('Type the spot’s x and y'); await example(); await expect(answer).toContainText('nine times in ten'); await whole(); await page.selectOption('#box-spot-kind', 'simple'); await type(page, { 'spot-mean': 41 }); await expect(answer).toContainText('The mean gets what’s left'); await page.selectOption('#box-spot-kind', 'trend'); await whole(); await page.selectOption('#box-spot-kind', 'ordinary');
	await type(page, { samples: '-30 0 50\n70 0 20', 'spot-x': 0, 'spot-y': 0 }); await page.selectOption('#box-model-from', 'typed'); await type(page, { 'model-nugget': '', 'model-sill': 10, 'model-range': 1000 }); await expect(result).toContainText('41'); await type(page, { 'model-nugget': 11 }); await expect(answer).toContainText('can’t be more than the sill'); await type(page, { samples: '1 2' }); await expect(answer).toContainText('needs three numbers'); await type(page, { samples: '-104.61 50.45 3\n-104.62 50.46 5\n-104.63 50.44 4', 'model-nugget': '' }); await expect(answer).toContainText('look like degrees');
	await tool(page, 'map'); await example(); await expect(answer.locator('svg')).toHaveCount(1); await expect(answer).toContainText('Your samples average 42.7'); await page.selectOption('#box-map-way', 'nearest'); await whole();
	await tool(page, 'crosscheck'); await example(); await expect(result).toContainText('about even'); await whole();
	await tool(page, 'simulate'); await example(); await expect(answer).toContainText('eight versions out of ten'); await whole(); await type(page, { 'sim-which': 40 }); await whole(); await type(page, { 'sim-which': 41 }); await expect(answer).toContainText('There are 40');
	await tool(page, 'decluster'); await example(); await expect(answer).toContainText('too high'); await type(page, { 'cluster-size': '' }); await whole();
	await tool(page, 'describe'); await example(); await expect(answer).toContainText('Skewness'); await type(page, { 'describe-list': '1 2 3 x' }); await expect(answer).toContainText('isn’t a number'); await type(page, { 'describe-list': '2, 4, 4, 4, 5, 5, 7, 9' }); await expect(result).toContainText('Mean 5'); await expect(answer).toContainText('standard deviation is 2.');
	await tool(page, 'scores'); await example(); await expect(answer.locator('tbody tr')).toHaveCount(10);
	await tool(page, 'model'); await example(); await type(page, { 'model-nugget': 0, 'model-sill': 10, 'model-range': 100, 'model-far': 50 }); await expect(result).toContainText('6.88'); await type(page, { 'model-far': 500 }); await expect(answer).toContainText('past the range');
	await tool(page, 'spacing'); await example(); await expect(answer).toContainText('44'); await type(page, { 'space-gap': 2000 }); await expect(answer).toContainText('past the range');
	await tool(page, 'block'); await example(); await expect(answer).toContainText('Blocks over the limit'); await type(page, { 'block-limit': '' }); await whole();
	await tool(page, 'odds'); await example(); await expect(result).toContainText('16%'); await expect(answer).toContainText('It isn’t, so leave it'); await type(page, { 'odds-miss': 9 }); await expect(answer).toContainText('so act'); await page.selectOption('#box-odds-curve', 'log'); await whole();
	await tool(page, 'logs'); await example(); await expect(result).toContainText('38.5'); await page.selectOption('#box-log-base', '10'); await whole();
	await tool(page, 'moran'); await example(); await expect(answer).toContainText('more alike than luck'); await whole();
	await tool(page, 'method'); await expect(result).toContainText('Ordinary kriging'); await page.selectOption('#box-pick-mean', 'slope'); await expect(result).toContainText('Universal'); await page.selectOption('#box-pick-want', 'chance'); await page.selectOption('#box-pick-tail', 'yes'); await expect(result).toContainText('Indicator'); await page.selectOption('#box-pick-many', 'few'); await expect(result).toContainText('More samples');
});
