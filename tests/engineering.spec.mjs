// The Engineering Guide's tests
import { test, expect } from './.site/tests/kit/common.mjs';
import { load, guideTests, tool, type, pick } from './.site/tests/kit/guide.mjs';

const DOCS = '../docs/engineering';
const made = await load(['strength', 'things', 'figures', 'practice', 'explorers', 'lessons'], 'Strength, Things, Figures, Practice, Explorers, Lessons', DOCS), { Strength: S } = made;
const TOOLS = ['beam', 'stress', 'column', 'gears', 'pipe', 'wire', 'heat'];
guideTests({ name: 'Engineering Guide', docs: DOCS, made, tools: TOOLS, examples: TOOLS });

test('beams match the textbook: bending and sag', () => {
	const L = 6, P = 12, w = 3, E = 200, I = 2e7, EI = E * 1e3 * I / 1e12 * 1e3;  // kN·m²
	const cases = [
		[{ long: L, loads: [{ at: L / 2, push: P }] }, P * L / 4, P * L ** 3 / 48 / EI], [{ long: L, spread: w }, w * L ** 2 / 8, 5 * w * L ** 4 / 384 / EI],
		[{ long: L, held: 'wall', loads: [{ at: L, push: P }] }, P * L, P * L ** 3 / 3 / EI], [{ long: L, held: 'wall', spread: w }, w * L ** 2 / 2, w * L ** 4 / 8 / EI],
	];
	for (const [set, bend, sag] of cases) { expect(S.beam(set).most).toBeCloseTo(bend, 9); expect(S.sag(set, E, I).most / (sag * 1000), JSON.stringify(set)).toBeCloseTo(1, 3); }
	const both = S.beam({ long: 10, loads: [{ at: 2, push: 30 }], spread: 4 }); expect(both.left).toBeCloseTo(44, 9); expect(both.right).toBeCloseTo(26, 9);
	let worst = 0; for (let x = 0; x <= 10; x += 0.001) worst = Math.max(worst, Math.abs(both.bend(x))); expect(both.most).toBeCloseTo(worst, 4);
});

test('shapes and columns', () => {
	expect(S.SHAPES.plank({ wide: 38, tall: 235 }).shape / 1e6).toBeCloseTo(41.1, 1);  // a 2 × 10, from the lumber tables
	const { shape, area } = S.SHAPES.ibeam({ wide: 100, tall: 200, wall: 10 }); expect(shape).toBeCloseTo((100 * 200 ** 3 - 90 * 180 ** 3) / 12, 3); expect(area).toBe(3800);
	expect(S.SHAPES.tube({ wide: 60, wall: 30 }).shape).toBeCloseTo(S.SHAPES.rod({ wide: 60 }).shape, 6);
	expect(S.bows({ stiff: 200, weak: 1e6, long: 4 })).toBeCloseTo(Math.PI ** 2 * 200e9 * 1e-6 / 16 / 1000, 6); expect(S.bending(10, { edge: 100, shape: 1e7 })).toBeCloseTo(100, 9);
});

test('pipes, wires, heat, soil and power', () => {
	const slow = S.pipe({ rate: 0.01, wide: 20, long: 10 }); expect(slow.lost * 1000).toBeCloseTo(128 * 0.001 * 10 * 1e-5 / (Math.PI * 0.02 ** 4), 6);  // Hagen and Poiseuille
	const fast = S.pipe({ rate: 50, wide: 200, long: 100, rough: 0.045 }); expect(fast.drag).toBeGreaterThan(0.0155); expect(fast.drag).toBeLessThan(0.0165);  // about 0.016 on Moody's chart
	expect(S.gauge(14)).toBeCloseTo(2.08, 2); expect(S.gauge(10)).toBeCloseTo(5.26, 2); expect(S.wire({ area: S.gauge(12), long: 500, amps: 1 }).ohms).toBeCloseTo(5.29, 1);
	expect(S.power(100, 1000)).toBeCloseTo(10.472, 3); expect(S.leak(10, 20, -20, 4)).toBe(100);
	expect(S.soil({ grip: 0, angle: 30, weight: 18, wide: 2, deep: 1 })).toBeCloseTo(18 * 18.4 + 18 * 22.4, -1); expect(S.soil({ grip: 50, angle: 0, weight: 20, wide: 1, deep: 1 })).toBeCloseTo(277, 6);
	expect(S.spares(0.9, 2)).toBeCloseTo(0.99, 9); expect(S.chain([0.9, 0.9])).toBeCloseTo(0.81, 9);
});

test('the tools say what’s wrong, and get it right', async ({ page }) => {
	await page.goto('./');
	await tool(page, 'beam'); await type(page, { 'beam-long': 4, 'beam-push': 10, 'beam-at': 5 }); await expect(page.locator('#tool-answer')).toContainText('has to be on the beam');
	await tool(page, 'stress'); await pick(page, 'stress-shape', 'plank'); await type(page, { 'stress-push': 50, 'stress-wide': 20, 'stress-tall': 10 }); await expect(page.locator('#tool-answer .result').first()).toHaveText('250 MPa');
	await pick(page, 'stress-shape', 'tube'); await type(page, { 'stress-wide': 20, 'stress-wall': 15 }); await expect(page.locator('#tool-answer')).toContainText('too thick');
	await tool(page, 'gears'); await type(page, { 'gears-first': 10, 'gears-second': 40, 'gears-speed': 1000, 'gears-twist': 5, 'gears-loss': 0 }); await expect(page.locator('#tool-answer .result')).toHaveText('250 turns a minute, with 20 N·m');
	await tool(page, 'heat'); await type(page, { 'heat-in': 20, 'heat-out': '-30', 'heat-wall': 100 }); await expect(page.locator('#tool-answer')).toContainText('Walls need both');
	await tool(page, 'wire'); await page.locator('#box-wire-watts').fill('1200'); await type(page, { 'wire-volts': 120, 'wire-long': 15 }); await expect(page.locator('#tool-answer')).toContainText('It pulls 10 A');
});
