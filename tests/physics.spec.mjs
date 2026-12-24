// The Physics Guide's tests
import { test, expect } from './.site/tests/kit/common.mjs';
import { load, guideTests, tool, type, pick } from './.site/tests/kit/guide.mjs';

const DOCS = '../docs/physics';
const made = await load(['substances', 'laws', 'figures', 'practice', 'explorers', 'lessons'], 'Substances, Laws, Figures, Practice, Explorers, Lessons', DOCS), { Substances, Laws } = made;
const TOOLS = ['motion', 'throw', 'slope', 'fluid', 'waves', 'circuit', 'decay'];
guideTests({ name: 'Physics Guide', docs: DOCS, made, tools: TOOLS, examples: TOOLS });

test('motion: any three give the same answer', () => {
	const whole = { u: 5, v: 17, a: 3, t: 4, s: 44 }, names = Object.keys(whole);  // by hand: 5 + 3 × 4 = 17, and (5 + 17) / 2 × 4 = 44
	for (const one of names) for (const other of names) if (one < other) {
		const given = { ...whole, [one]: null, [other]: null }, found = Laws.motion(given);
		expect(found.length, `without ${one} and ${other}`).toBeGreaterThan(0);
		expect(found.some(answer => names.every(name => Math.abs(answer[name] - whole[name]) < 1e-9)), `without ${one} and ${other}`).toBe(true);
	}
	// Thrown up at 20, it passes 15 m twice (g = 10): at 1 s and 3 s
	expect(Laws.motion({ u: 20, a: -10, s: 15 }).map(({ t }) => Math.round(t * 1e6) / 1e6).join()).toBe('1,3');
	expect(Laws.motion({ u: 5, a: -10, s: 50 }).length).toBe(0); expect(Laws.motion({ u: 5, a: 0, s: 50 })[0].t).toBe(10);
});

test('by hand: throwing, slopes, energy and crashes', () => {
	expect(Laws.thrown(20, 45).far).toBeCloseTo(400 / 9.81, 9); expect(Laws.thrown(0, 0, 19.62).time).toBeCloseTo(2, 9); expect(Laws.thrown(10, 90).top).toBeCloseTo(100 / 19.62, 9);
	expect(Laws.slope(100, 30, 0.6)).toMatchObject({ slides: false }); expect(Laws.slope(100, 32, 0.6).slides).toBe(true); expect(Laws.slope(1, 0, 0.577350269).steepest).toBeCloseTo(30, 6); expect(Laws.slope(100, 30, 0).speeding).toBeCloseTo(4.905, 9);
	expect(Laws.moving(1000, 20)).toBe(200000);
	for (const stick of [true, false]) { const [one, two] = Laws.collide(3, 4, 5, -2, stick); expect(3 * one + 5 * two).toBeCloseTo(2, 9); }
	const [one, two] = Laws.collide(3, 4, 5, -2, false); expect(Laws.moving(3, one) + Laws.moving(5, two)).toBeCloseTo(34, 9);
});

test('by hand: pressure, floating and heat', () => {
	expect(Laws.pressure(1000, 100)).toBeCloseTo(981000, 6); expect(Laws.under(917, 1025)).toBeCloseTo(0.8946, 4);
	expect(Laws.warmed(0).at).toBe(-20); expect(Laws.warmed(100)).toMatchObject({ at: 0, what: 'melting' }); expect(Laws.warmed(42 + 334 + 209).at).toBeCloseTo(50, 9); expect(Laws.warmed(2000).at).toBe(100); expect(Laws.warmed(42 + 334 + 418 + 2257 + 40).at).toBeCloseTo(120, 9);
});

// Water's critical angle and the energy of green light are standard textbook values
test('by hand: light, circuits and decay', () => {
	expect(Laws.bend(30, 1, 1.5)).toBeCloseTo(19.471, 3); expect(Laws.critical(1.33, 1)).toBeCloseTo(48.75, 2); expect(Laws.bend(60, 1.33, 1)).toBe(null); expect(Laws.photon(1e-9)).toBeCloseTo(1239.84, 2);
	for (const [given] of [[{ V: 12, I: 3 }], [{ V: 12, R: 4 }], [{ I: 3, R: 4 }], [{ V: 12, P: 36 }], [{ I: 3, P: 36 }], [{ R: 4, P: 36 }]]) expect(Laws.circuit(given)).toMatchObject({ V: 12, I: 3, R: 4, P: 36 });
	expect(Laws.sideBySide([3, 6])).toBeCloseTo(2, 9); expect(Laws.inRow([3, 6])).toBe(9);
	expect(Laws.left(11400, 5700)).toBe(0.25); expect(Laws.age(0.125, 10)).toBe(30);
	expect(Substances.bandOf(5.3e-7)).toBe('Green light'); expect(Substances.bandOf(3)).toBe('Radio'); expect(Substances.bandOf(1e-10)).toBe('X-rays');
});

test('the tools give the right answers, and say what’s wrong', async ({ page }) => {
	await page.goto('./');
	const result = page.locator('#tool-answer .result').first(), answer = page.locator('#tool-answer');
	await tool(page, 'motion');
	await type(page, { 'motion-u': 5, 'motion-a': 3 }); await expect(answer).toContainText('Type 1 more');
	await type(page, { 'motion-t': 4, 'motion-mass': 10 }); await expect(result).toHaveText('44 m'); await expect(answer).toContainText('Force, on average30 N');
	await type(page, { 'motion-t': '', 'motion-u': 20, 'motion-a': -10, 'motion-s': 15 }); await expect(answer).toContainText('passes that spot twice');
	await type(page, { 'motion-s': 50 }); await expect(answer).toContainText('can’t do that');
	await tool(page, 'throw');
	await type(page, { 'throw-speed': 20, 'throw-angle': 45 }); await expect(result).toHaveText('Lands 40.8 m away');
	await type(page, { 'throw-speed': 0, 'throw-height': 19.62 }); await expect(result).toHaveText('2 s to land');
	await tool(page, 'slope');
	await type(page, { 'slope-angle': 30, 'slope-grip': 0.6 }); await expect(result).toHaveText('It stays'); await type(page, { 'slope-angle': 35 }); await expect(result).toHaveText('It slides');
	await tool(page, 'fluid');
	await type(page, { 'fluid-depth': 100, 'fluid-thing': 917 }); await expect(result).toHaveText('981 kPa'); await expect(answer).toContainText('It floats, 92% under');
	await type(page, { 'fluid-thing': 2.7 }); await expect(answer).toContainText('multiply by 1,000');
	await tool(page, 'waves');
	await type(page, { 'wave-speed': 340, 'wave-often': 170 }); await expect(result).toHaveText('2 m');
	await pick(page, 'wave-kind', 'light'); await type(page, { 'light-long': 550 }); await expect(result).toHaveText('Green light'); await expect(answer).toContainText('2.25 eV');
	await pick(page, 'wave-kind', 'bend'); await type(page, { 'bend-angle': 60 }); await page.selectOption('#box-bend-from', 'water'); await page.selectOption('#box-bend-to', 'air'); await expect(result).toHaveText('It all bounces back');
	await tool(page, 'circuit');
	await type(page, { 'circuit-v': 120, 'circuit-p': 1500, 'circuit-list': '3 6' }); await expect(result).toHaveText('12.5 A and 9.6 Ω'); await expect(answer).toContainText('9 Ω in a row'); await expect(answer).toContainText('2 Ω side by side');
	await tool(page, 'decay');
	await type(page, { 'decay-time': 11400 }); await expect(result).toHaveText('25% left');
	await type(page, { 'decay-time': '', 'decay-left': 12.5 }); await expect(result).toHaveText('17,100 years');
	await page.selectOption('#box-decay-pick', 'own'); await type(page, { 'decay-half': 10 }); await expect(result).toHaveText('30 years');
});
