// The Sequence Stratigraphy Guide's tests
import { test, expect } from './.site/tests/kit/common.mjs';
import { load, guideTests, tool, type, pick } from './.site/tests/kit/guide.mjs';

const DOCS = '../docs/sequence-stratigraphy';
const made = await load(['../../../assets/js/rocks', 'margin', 'sequences', 'figures', 'practice', 'explorers', 'lessons'], 'Margin, Sequences, Figures, Practice, Explorers, Lessons', DOCS), { Margin, Sequences, Figures } = made;
const TOOLS = ['build', 'room', 'surfaces', 'fischer', 'beats', 'big'];
guideTests({ name: 'Sequence Stratigraphy Guide', docs: DOCS, made, tools: TOOLS, examples: ['build', 'room', 'fischer', 'beats'] });

const runs = steps => steps.map(({ tract }) => tract).filter((tract, i, all) => tract !== all[i - 1]);

test('the coast does what the books say it should', () => {
	// One full cycle goes through all four tracts, in order
	const order = runs(Margin.run({ cycles: 2 }).steps).join(' '); expect(order).toContain('high fall low rise high fall low rise');
	// A still sea with plenty of sediment builds out, and a fast-sinking floor with little backs up
	const out = Margin.run({ sea: 0, sink: 10, supply: 3 }), back = Margin.run({ sea: 0, sink: 60, supply: 0.6 }); expect(runs(out.steps)).toEqual(['high']); expect(out.steps.at(-1).shore).toBeGreaterThan(out.steps[0].shore + 20); expect(back.steps[10].shore).toBeLessThan(back.steps[0].shore);
	// The coast is farthest out when the tract turns from lowstand to transgressive
	const { steps } = Margin.run({ cycles: 1 }), far = steps.reduce((best, step) => step.shore > best.shore ? step : best); expect(steps[steps.indexOf(far) + 1].tract).toBe('rise');
});

test('the model keeps its books: layers never cross, and what arrives is what’s laid down', () => {
	for (const settings of [{}, { sea: 40, cycles: 4 }, { sea: 0, sink: 0 }, { sink: 120, supply: 0.2 }, { sea: 60, sink: 0, cycles: 6, supply: 12 }, { rise: -80 }]) {
		const { layers, steps, xs } = Margin.run(settings);
		expect(layers.every((layer, i) => layer.every((y, j) => Number.isFinite(y) && (!i || y - layers[i - 1][j] > -1e-9)))).toBe(true);
		for (const { shore } of steps) { expect(shore).toBeGreaterThanOrEqual(0); expect(shore).toBeLessThanOrEqual(Margin.WIDE); }
		for (const at of [0, 30, 60, 120]) { const well = Margin.well({ xs, layers, steps }, at); well.forEach(({ from, to }, i) => { expect(to).toBeGreaterThan(from); if (i) expect(from).toBeGreaterThanOrEqual(well[i - 1].to - 0.06); }); expect(Figures.hole({ made: { xs, layers, steps }, at })).not.toMatch(/NaN/); }
	}
	// With no wearing down and the mud taken off, the first step's sediment is the supply times the time
	const { steps, wide } = Margin.run({ sea: 0, sink: 0, supply: 2, years: 3, steps: 60 }), grew = steps[0].grew.reduce((sum, thick, j) => sum + Math.max(0, thick - (steps[0].depth[j] + thick > 4 ? 7 * 0.05 : 0)), 0) * wide / 1000; expect(grew).toBeCloseTo(0.1, 2);
});

test('by hand: room, weight, Fischer plots and beats', () => {
	expect(Margin.balance(20, 20, 60)).toMatchObject({ room: 40, spare: -20, tract: 'out' }); expect(Margin.balance(-50, 20, 5).tract).toBe('fall'); expect(Margin.balance(50, 30, 40).tract).toBe('rise'); expect(Margin.balance(10, 30, 40).even).toBe(true);
	expect(Margin.filled(10)).toBeCloseTo(20.64, 2); expect(Margin.lasts(4, 40)).toBeCloseTo(100, 9);
	const { mean, points } = Margin.fischer([2, 4, 6]); expect(mean).toBe(4); expect(points.map(({ top }) => top)).toEqual([-2, -2, 0]);
	expect(Sequences.order(10).name).toBe('Second'); expect(Sequences.order(0.1).name).toBe('Fourth'); expect(Sequences.order(0.02).name).toBe('Fifth');
	Sequences.SLOSS.forEach(({ from, to, name }, i, all) => { expect(from, name).toBeGreaterThan(to); if (i) expect(all[i - 1].to, name).toBeGreaterThanOrEqual(from); });
});

test('the tools answer', async ({ page }) => {
	const answer = page.locator('#tool-answer');
	await page.goto('./'); await tool(page, 'build'); await expect(answer).toContainText('The coast ended'); await expect(answer.locator('figure')).toHaveCount(4); await type(page, { 'build-sea': 0, 'build-sink': 5, 'build-supply': 4 }); await expect(answer).toContainText('farther out'); await pick(page, 'build-by', 'tract'); await expect(answer).toContainText('Lowstand'); await type(page, { 'build-at': 500 }); await expect(answer).toContainText('Drill from 0 to 120');
	await tool(page, 'room'); await type(page, { 'room-rise': '-50', 'room-sink': 20, 'room-pile': 30 }); await expect(answer).toContainText('Forced out and down');
	await tool(page, 'fischer'); await type(page, { fischer: '2, x, 4' }); await expect(answer).toContainText('“x” can’t be read'); await type(page, { fischer: '2\n6\n2\n2' }); await expect(answer).toContainText('Most room by cycle 2');
	await tool(page, 'beats'); await type(page, { 'beats-metres': 4, 'beats-rate': 40 }); await expect(answer).toContainText('About 100,000 years');
});
