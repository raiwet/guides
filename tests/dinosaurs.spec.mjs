// The Dinosaurs Guide's tests
import { test, expect } from './.site/tests/kit/common.mjs';
import { load, guideTests, tool, type, pick } from './.site/tests/kit/guide.mjs';

const DOCS = '../docs/dinosaurs';
const made = await load(['../../../assets/js/time', 'dinosaurs', 'outlines', 'figures', 'practice', 'explorers', 'lessons'], 'Time, Dinosaurs, Outlines, Figures, Practice, Explorers, Lessons', DOCS), { Dinosaurs, Outlines, Figures } = made;
const TOOLS = ['look', 'beside', 'met', 'speed', 'weight', 'here'];
guideTests({ name: 'Dinosaurs Guide', docs: DOCS, made, tools: TOOLS, examples: ['speed', 'weight'] });

test('every dinosaur is drawn, dated, and in a group', () => {
	for (const { id, name, shape, group, from, to, long, mass } of Dinosaurs.KINDS) { expect(Outlines.SHAPES[shape], name).toBeTruthy(); expect(Dinosaurs.group(group), name).toBeTruthy(); expect(from, name).toBeGreaterThan(to); expect(from <= 235 && to >= 66, name).toBe(true); expect(long > 0 && mass > 0, name).toBe(true); expect(Figures.dino({ id }), name).not.toMatch(/NaN|undefined/); expect(Figures.dino({ id, named: false }), name).not.toContain(name); }
});

test('weight, against the published ones: Scotty and Sue', () => {
	expect(Dinosaurs.weight({ thigh: 590 }) / 8870).toBeCloseTo(1, 2); expect(Dinosaurs.weight({ thigh: 580 }) / 8462).toBeCloseTo(1, 2);
	expect(Dinosaurs.weight({ thigh: 600 }) / Dinosaurs.weight({ thigh: 300 })).toBeCloseTo(6.75, 2); expect(Dinosaurs.weight({ thigh: 100, arm: 100 })).toBeGreaterThan(Dinosaurs.weight({ thigh: 100 }));
});

test('speed, by hand', () => {
	const { hip, speed, gait } = Dinosaurs.speed(0.25, 1); expect(hip).toBe(1); expect(speed).toBeCloseTo(0.783, 3); expect(gait).toBe('walking'); expect(Dinosaurs.speed(0.25, 2.5).gait).toBe('trotting'); expect(Dinosaurs.speed(0.25, 3).gait).toBe('running');
});

test('who lived with whom, and how T. rex grew', () => {
	const { find, together, grown } = Dinosaurs; expect(together(find('trex'), find('stego'))).toBe(null); expect(together(find('trex'), find('tri'))).toEqual({ from: 68, to: 66 }); expect(together(find('allo'), find('stego'))).toEqual({ from: 155, to: 145 });
	expect(grown(38, true)).toBeGreaterThan(0.9); expect(grown(20, true)).toBeLessThan(0.55); expect(grown(24, false)).toBeGreaterThan(0.95);
});

test('the tools answer', async ({ page }) => {
	const answer = page.locator('#tool-answer');
	await page.goto('./'); await tool(page, 'look'); await expect(answer).toContainText('king of the tyrant lizards'); await page.selectOption('#box-look', 'veloci'); await expect(answer).toContainText('18 kg');
	await tool(page, 'beside'); await expect(answer).toContainText('times as heavy'); await page.selectOption('#box-beside-two', 'trex'); await expect(answer).toContainText('two different');
	await tool(page, 'met'); await expect(answer).toContainText('missed by 77 million years'); await expect(answer).toContainText('closer in time to you'); await page.selectOption('#box-met-two', 'tri'); await expect(answer).toContainText('could have met'); await page.selectOption('#box-met-one', 'veloci'); await page.selectOption('#box-met-two', 'edmonto'); await expect(answer).toContainText('different lands');
	await tool(page, 'speed'); await type(page, { 'speed-foot': 50, 'speed-stride': 2.5 }); await expect(answer).toContainText('5.8 km/h'); await type(page, { 'speed-stride': 14 }); await expect(answer).toContainText('Check the units');
	await tool(page, 'weight'); await type(page, { 'weight-thigh': 59 }); await expect(answer).toContainText('About 8.9 t'); await pick(page, 'weight-legs', 'four'); await type(page, { 'weight-arm': 40 }); await expect(answer).toContainText(' t');
	await tool(page, 'here'); await expect(answer).toContainText('Big Bert'); await pick(page, 'here', 'Alberta'); await expect(answer).toContainText('Gorgosaurus');
});
