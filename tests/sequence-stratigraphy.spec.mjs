// The Sequence Stratigraphy Guide's tests
import { test, expect } from './.site/tests/kit/common.mjs';
import { load, guideTests, tool, type, pick } from './.site/tests/kit/guide.mjs';

const DOCS = '../docs/sequence-stratigraphy';
const made = await load(['../../../assets/js/rocks', '../../../assets/js/cases', 'margin', 'sequences', 'sums', 'facts', 'places', 'figures', 'practice', 'explorers', 'lessons'], 'Margin, Sequences, Sums, Facts, Places, Figures, Practice, Explorers, Lessons', DOCS), { Margin, Sequences, Sums, Facts, Places, Figures } = made;
const TOOLS = ['build', 'room', 'surfaces', 'fischer', 'beats', 'big', 'relative', 'picker', 'hang', 'shaw', 'rates', 'spectrum', 'clinoform', 'cases', 'terms'];
guideTests({ name: 'Sequence Stratigraphy Guide', docs: DOCS, made, tools: TOOLS, examples: ['build', 'room', 'fischer', 'beats', 'relative', 'picker', 'hang', 'shaw', 'rates', 'spectrum', 'clinoform'] });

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

test('relative sea level, against a sum done by hand and one done in small steps', () => {
	// 10 m each way in a million years: the fastest fall is 2π × 10
	const one = Sums.relative({ up: 10, years: 1, sink: 20 }); expect(one.fastest).toBeCloseTo(62.83, 2); expect(one.falls).toBe(true); expect(Sums.relative({ up: 10, years: 1, sink: 63 }).falls).toBe(false);
	for (const settings of [{ up: 10, years: 1, sink: 20 }, { up: 50, years: 0.1, sink: 100 }, { up: 30, years: 3, sink: 0 }]) {
		const { level, drop, lasts, start } = Sums.relative(settings); let time = 0, fall = 0; const step = settings.years / 20000;
		for (let i = 0; i < 20000; i++) { const change = level((i + 1) * step) - level(i * step); if (change < 0) { time += step; fall -= change; } }
		expect(time).toBeCloseTo(lasts, 3); expect(fall).toBeCloseTo(drop, 3); expect(level(start) - level(start + lasts)).toBeCloseTo(drop, 6);
	}
});

test('finds made-up cycles in a log, and how they stack', () => {
	const log = (many, cleaner, isBell) => { const out = []; for (let i = 0; i <= many * 40; i++) { const up = i * 0.25, at = Math.min(many - 1, Math.floor(up / 10)), part = (up - at * 10) / 10; out.push([1000 - up, 110 - (40 + at * cleaner) * (isBell ? 1 - part : part)]); } return out; };
	const out = Sums.cycles(log(5, 8), 5), back = Sums.cycles(log(5, -7), 5), even = Sums.cycles(log(5, 0), 5);
	expect(out.cycles).toHaveLength(5); expect(out.stack).toBe('out'); expect(back.stack).toBe('back'); expect(even.stack).toBe('up'); expect(out.cycles.every(({ shape }) => shape === 'funnel')).toBe(true);
	out.floods.slice(1).forEach(([depth], i) => expect(Math.abs(depth - (990 - i * 10))).toBeLessThan(1.5)); expect(Sums.cycles(log(1, 0).map(([depth]) => [depth, 50]), 5).cycles).toEqual([]);
});

test('hanging wells, matching sections and rates, by hand', () => {
	const { rows, change, climbs } = Sums.hang([['A', 100, 110, 120], ['B', 90, 105, 115], ['C', 80, 100, 110]]); expect(rows.map(({ top, thick }) => [top, thick])).toEqual([[-10, 10], [-15, 10], [-20, 10]]); expect(change).toBeCloseTo(-10, 9); expect(climbs).toBe('down');
	const gap = Sums.shared([['a', 0, 0], ['b', 10, 8], ['c', 20, 16], ['d', 40, 17], ['e', 50, 25]]); expect(gap.parts.map(({ thin }) => thin)).toEqual(['', '', 'b', '']); expect(Sums.shared([['a', 0, 0], ['b', 10, 8], ['c', 12, 6]]).crossed).toHaveLength(1);
	const { whole, parts } = Sums.rates([[100, 10], [150, 11], [152, 13], [252, 15]]); expect(whole).toBeCloseTo(30.4, 9); expect(parts.map(({ rate }) => rate)).toEqual([50, 1, 50]); expect(parts.map(({ kind }) => kind)).toEqual(['', 'slow', '']); expect(Sums.rates([[1, 5], [2, 4]]).wrong).toBe(true);
});

test('finds beats that were put in, and the rate that fits the orbit', () => {
	const rate = 40, points = Array.from({ length: 401 }, (_, i) => { const x = i * 0.2; return [x, 50 + 0.2 * x + 10 * Math.sin(2 * Math.PI * x / (0.405 * rate)) + 8 * Math.sin(2 * Math.PI * x / (0.095 * rate) + 1) + 6 * Math.sin(2 * Math.PI * x / (0.041 * rate) + 2)]; }), { peaks } = Sums.spectrum(points);
	expect(peaks).toHaveLength(3); [16.2, 3.8, 1.64].forEach((metres, i) => expect(Math.abs(peaks[i].metres / metres - 1)).toBeLessThan(0.05)); expect(peaks.reduce((sum, { share }) => sum + share, 0)).toBeGreaterThan(0.9);
	const best = Sums.tune(peaks.map(({ metres }) => metres)); expect(Math.abs(best.rate / rate - 1)).toBeLessThan(0.05); expect(best.found.map(({ near }) => near)).toEqual([405, 95, 41]); expect(Sums.spectrum(points.map(([x]) => [x, 3])).peaks).toEqual([]);
});

test('small sums, against published numbers', () => {
	expect(Sums.melted(52)).toBeGreaterThan(125); expect(Sums.melted(52)).toBeLessThan(137);  // Lambeck and others, 2014: 52 million km³ and 134 m
	expect(Sums.dried(12.9)).toBeCloseTo(1000, 6); const { tall, slope, thin } = Sums.clinoform({ time: 200, speed: 3000, across: 10, beat: 50 }); expect(tall).toBe(300); expect(slope).toBeCloseTo(1.718, 3); expect(thin).toBe(15);
	expect(Sums.trajectory(20, 20).name).toBe('Ascending regressive'); expect(Sums.trajectory(20, -5).kind).toBe('down'); expect(Sums.trajectory(-5, 10).kind).toBe('back');
	expect(Sums.channels(0.1).sand).toBeGreaterThan(Sums.channels(0.5).sand); expect(Sums.channels(0.5).sand).toBeGreaterThan(Sums.channels(1.4).sand); expect(Sums.hits(1, 4)).toBe(0.25); expect(Sums.rebound(100, 1.8)).toBe(50);
});

test('Canada and the world, and the glossary', async ({ page }) => {
	for (const region of ['Saskatchewan', 'Canada', 'World']) expect(Places.all.filter(one => one.region === region).length, region).toBeGreaterThan(5);
	expect(new Set(Facts.TERMS.map(({ name }) => name)).size).toBe(Facts.TERMS.length);
	const answer = page.locator('#tool-answer'); await page.goto('./'); await tool(page, 'cases'); await type(page, { 'cases-find': 'joggins' }); await expect(answer).toContainText('1 place'); await tool(page, 'terms'); await type(page, { 'terms-find': 'eustasy' }); await expect(answer.locator('h3').first()).toHaveText('Eustasy');
});

test('the newer tools say what’s wrong with what’s typed', async ({ page }) => {
	const answer = page.locator('#tool-answer'); await page.goto('./');
	await tool(page, 'hang'); await type(page, { 'hang-wells': 'A, 100, 110, 120\nB, 90, x, 115' }); await expect(answer).toContainText('Line 2 can’t be read'); await type(page, { 'hang-wells': 'A, 100, 110, 120\nB, 90, 105, 115\nC, 80, 100, 110' }); await expect(answer).toContainText('drops toward C');
	await tool(page, 'rates'); await type(page, { 'rates-dated': 'Depth, Age\n10, 5\n20, 4' }); await expect(answer).toContainText('Ages should get older'); await tool(page, 'relative'); await type(page, { 'relative-up': 10, 'relative-years': 1, 'relative-sink': 70 }); await expect(answer).toContainText('never falls here');
	await tool(page, 'picker'); await page.click('text=Fill in an example'); await expect(answer).toContainText('Progradational'); await tool(page, 'spectrum'); await page.click('text=Fill in an example'); await expect(answer).toContainText('They fit the orbit'); await tool(page, 'shaw'); await page.click('text=Fill in an example'); await expect(answer).toContainText('to look for a gap');
});
