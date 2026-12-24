// The Sedimentary Guide's tests
import { test, expect } from './.site/tests/kit/common.mjs';
import { load, guideTests, tool, type } from './.site/tests/kit/guide.mjs';

const DOCS = '../docs/sedimentary';
const made = await load(['../../../assets/js/rocks', 'grains', 'sediments', 'figures', 'practice', 'explorers', 'lessons'], 'Rocks, Grains, Sediments, Figures, Practice, Explorers, Lessons', DOCS), { Rocks, Grains, Sediments } = made;
const TOOLS = ['where', 'signs', 'burrows', 'sieve', 'flow', 'burial', 'drying'];
guideTests({ name: 'Sedimentary Guide', docs: DOCS, made, tools: TOOLS, examples: ['where', 'sieve', 'flow', 'burial', 'drying'] });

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
