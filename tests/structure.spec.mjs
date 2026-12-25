// The Structure Guide's tests
import fs from 'node:fs/promises';
import vm from 'node:vm';
import { test, expect, toolTests } from './.site/tests/kit/common.mjs';

toolTests({ name: 'Structure Guide', docs: '../docs/structure' });

const script = name => fs.readFile(`../docs/structure/assets/js/${name}.js`, 'utf8');
const { Geometry, Figures, Practice, Explorers, Lessons } = vm.runInNewContext(`${await fs.readFile('../docs/assets/js/geometry.js', 'utf8')}; ${await script('figures')}; ${await script('practice')}; ${await script('explorers')}; ${await script('lessons')}; ({ Geometry, Figures, Practice, Explorers, Lessons })`);
const line = (trend, plunge) => ({ trend, plunge }), plane = (strike, dip) => ({ strike, dip });
const apart = (a, b) => Geometry.angleBetween(Geometry.lineVector(a), Geometry.lineVector(b));

// ── Against other people's answers ───────────
test('core angles match published examples', () => {
	// The example in the structr package for R: hole 225/45, alpha 60, beta 320 is 70.030 towards 025.004
	const made = Geometry.planeFromCore(line(225, 45), 60, 320);
	expect(made.dip).toBeCloseTo(70.030, 2);
	expect(Geometry.dipDirection(made)).toBeCloseTo(25.004, 2);
	// Marjoribanks' worked example, read off a stereonet by hand: 54 towards 094
	const read = Geometry.planeFromCore(line(31, 44), 9, 227);
	expect(Math.abs(read.dip - 54)).toBeLessThan(1);
	expect(Math.abs(Geometry.dipDirection(read) - 94)).toBeLessThan(1);
	// His rules for doing it in your head: [azimuth, hole's dip, alpha, beta, dip, dip direction]
	for (const [azimuth, dip, alpha, beta, wantedDip, wantedDirection] of [[40, 60, 35, 180, 25, 40], [40, 50, 25, 0, 75, 40], [40, 60, 50, 0, 70, 220], [40, 30, 50, 180, 20, 220]]) {
		const found = Geometry.planeFromCore(line(azimuth, dip), alpha, beta);
		expect(found.dip).toBeCloseTo(wantedDip, 6);
		expect(Geometry.dipDirection(found)).toBeCloseTo(wantedDirection, 6);
	}
	const square = Geometry.planeFromCore(line(40, 60), 90, 0);
	expect(square.dip).toBeCloseTo(30, 6); expect(Geometry.dipDirection(square)).toBeCloseTo(220, 6);
	expect(Geometry.planeFromCore(line(0, 90), 35, 77).dip).toBeCloseTo(55, 6);
});

// Worked out with mplstereonet, a separate library for Python
test('planes, lines and folds match another library', () => {
	for (const [s1, d1, s2, d2, plunge, trend] of [[292, 24, 30, 28, 17.59, 66.6], [288, 55, 312, 13, 6.27, 103.59], [119, 59, 155, 47, 45.92, 260.65], [57, 68, 248, 12, 2.14, 57.87], [162, 80, 140, 50, 28.89, 167.58], [155, 56, 239, 23, 22.66, 318.64], [272, 72, 344, 32, 31.84, 80.36], [233, 65, 234, 78, 3.93, 234.84]]) expect(apart(Geometry.intersection(plane(s1, d1), plane(s2, d2)), line(trend, plunge)), `${s1}/${d1} and ${s2}/${d2}`).toBeLessThan(0.05);
	for (const [strike, dip, rake, plunge, trend] of [[292, 24, 19, 7.61, 309.46], [288, 55, 12, 9.81, 294.95], [119, 59, 26, 22.07, 133.1], [57, 68, 14, 12.96, 62.34], [162, 80, 39, 38.3, 170.0], [155, 56, 64, 48.17, 203.9], [272, 72, 30, 28.39, 282.12], [233, 65, 28, 25.18, 245.66]]) expect(apart(Geometry.lineFromRake(plane(strike, dip), rake), line(trend, plunge)), `${strike}/${dip} rake ${rake}`).toBeLessThan(0.05);
	for (const [strike, dip, plunge, trend] of [[292, 24, 66.0, 202.0], [288, 55, 35.0, 198.0], [119, 59, 31.0, 29.0], [57, 68, 22.0, 327.0], [162, 80, 10.0, 72.0], [155, 56, 34.0, 65.0], [272, 72, 18.0, 182.0], [233, 65, 25.0, 143.0]]) expect(apart(Geometry.pole(plane(strike, dip)), line(trend, plunge)), `${strike}/${dip}`).toBeLessThan(0.05);
	const fold = Geometry.summary([10, 30, 55, 80, 105, 130, 150].map((strike, i) => plane(strike, [60, 50, 42, 40, 42, 50, 60][i])));
	expect(fold.shape).toBe('girdle');
	expect(apart(fold.axis, line(170.0, 37.7))).toBeLessThan(0.3);
	const set = Geometry.summary([200, 205, 198, 210, 203].map((strike, i) => plane(strike, [60, 63, 58, 61, 66][i])));
	expect(set.shape).toBe('cluster');
	expect(Geometry.angleOfPlanes(set.mean, plane(203.2, 61.5))).toBeLessThan(0.3);
});

test('by hand: apparent dip, thickness and three points', () => {
	expect(Geometry.apparentDip(plane(0, 45), 45).plunge).toBeCloseTo(35.264, 2);  // tan 45 × cos 45
	expect(Geometry.apparentDip(plane(0, 45), 0).plunge).toBeCloseTo(0, 6);
	expect(Geometry.apparentDip(plane(0, 45), 270)).toEqual({ trend: 90, plunge: expect.closeTo(45, 6) });
	expect(Geometry.trueThickness(20, 30)).toBeCloseTo(10, 6);
	// 100 m east of A it's 100 m lower, and north it's level: strike north, dipping 45 east
	const found = Geometry.threePoints({ east: 0, north: 0, up: 0 }, { east: 100, north: 0, up: -100 }, { east: 0, north: 50, up: 0 });
	expect(found.dip).toBeCloseTo(45, 6); expect(found.strike).toBeCloseTo(0, 6);
	expect(Geometry.threePoints({ east: 0, north: 0, up: 0 }, { east: 1, north: 1, up: 1 }, { east: 2, north: 2, up: 2 })).toBe(null);
	expect(Geometry.intersection(plane(10, 50), plane(10, 50))).toBe(null);
});

test('everything can be undone: core to plane and back, rake to line and back', () => {
	for (let trend = 0; trend < 360; trend += 40) for (const plunge of [20, 55, 80]) for (const alpha of [10, 45, 80]) for (let beta = 0; beta < 360; beta += 35) {
		const hole = line(trend, plunge), back = Geometry.coreFromPlane(hole, Geometry.planeFromCore(hole, alpha, beta));
		expect(back.alpha).toBeCloseTo(alpha, 5);
		expect(Math.abs(Geometry.sin(back.beta - beta))).toBeLessThan(1e-5); expect(Geometry.cos(back.beta - beta)).toBeGreaterThan(0.99);
	}
	for (const rake of [0, 20, 90, 135, 170]) expect(Geometry.rakeOf(plane(70, 40), Geometry.lineFromRake(plane(70, 40), rake))).toBeCloseTo(rake, 4);
});

test('the net puts things where they belong', () => {
	for (const equal of [false, true]) {
		expect(Geometry.onNet(line(90, 0), equal)[0]).toBeCloseTo(1, 6);
		expect(Math.hypot(...Geometry.onNet(line(90, 90), equal))).toBeCloseTo(0, 6);
		expect(Geometry.onNet(line(0, 30), equal)[1]).toBeGreaterThan(0);
	}
	// It bulges the way it dips
	const middle = Geometry.greatCircle(plane(0, 40))[30];
	expect(middle.trend).toBeCloseTo(90, 5); expect(middle.plunge).toBeCloseTo(40, 5);
});

// ── The lessons and problems ─────────────────
test('every problem has one right answer, different wrong ones, and a reason for each', () => {
	let seed = 5;
	const random = () => { seed = seed * 48271 % 2147483647; return seed / 2147483647; };
	for (const kind of Practice.KINDS) {
		expect(Lessons.find(kind.lesson), kind.id).toBeTruthy();
		for (let i = 0; i < 150; i++) {
			const { ask, choices, worked, figure, after } = kind.make(random);
			expect(choices.filter(({ right }) => right).length, kind.id).toBe(1);
			expect(choices.length, kind.id).toBeGreaterThan(2);
			expect(new Set(choices.map(({ text }) => text)).size, kind.id).toBe(choices.length);
			for (const { right, why } of choices) if (!right) expect(why.length).toBeGreaterThan(10);
			for (const drawing of [figure, after].filter(Boolean)) { const [name] = Object.keys(drawing); expect(Figures[name](drawing[name])).not.toMatch(/NaN|undefined|Infinity/); }
			expect(ask + worked).not.toMatch(/NaN|undefined/);
		}
	}
});

test('every lesson is complete, and what you play with never breaks', () => {
	for (const { id, parts, check, practice } of Lessons.LIST) {
		expect(check.choices.filter(([, right]) => right).length, id).toBe(1);
		for (const kind of practice) expect(Practice.KINDS.some(({ id }) => id === kind), kind).toBe(true);
		for (const { explore, start } of parts.filter(part => part.explore)) {
			const { controls, show } = Explorers[explore], ends = controls.map(({ options, from, to }) => options ? options.map(([value]) => value) : [from, to]);
			for (let pick = 0; pick < 2 ** controls.length; pick++) {
				const values = { ...start, ...Object.fromEntries(controls.map(({ id }, i) => [id, ends[i][pick >> i & 1]])) }, { figures, words } = show(values);
				expect(words, `${id} ${JSON.stringify(values)}`).not.toMatch(/NaN|undefined/);
				for (const drawing of figures) { const [name] = Object.keys(drawing); expect(Figures[name](drawing[name]), `${id} ${JSON.stringify(values)}`).not.toMatch(/NaN|undefined|Infinity/); }
			}
		}
	}
});

test('faults, folds and shear are drawn and described the right way round', () => {
	const words = (name, values) => Explorers[name].show(values).words;
	// Foliation: 45 degrees at first, and 31.7 at a shear strain of 1 (tan 2θ = 2/strain)
	expect(Figures.foliationAngle(0.0001)).toBeCloseTo(45, 2);
	expect(Figures.foliationAngle(1)).toBeCloseTo(31.717, 2);
	// Dipping 45, a 40 m lift shifts the bed 40 m the way it dips, east. From the south, the far side went right
	expect(words('traces', { up: 40, dip: 45 })).toMatch(/40 m.*right-lateral/);
	expect(words('traces', { up: -40, dip: 45 })).toContain('left-lateral');
	// Overturned only where the bed has turned past vertical, and only there is it steeper than the cleavage
	let turned = 0;
	for (let at = 0; at <= 100; at++) { const { dip, isUpright, sameWay } = Figures.spotOn(at); if (!isUpright) turned++; expect(!isUpright, `at ${at}`).toBe(sameWay && dip > Figures.LEAN); }
	expect(turned).toBeGreaterThan(10);
	// Left steps open on left-lateral faults, and right steps on right-lateral ones
	for (const [flipped, slip, opens] of [['', -20, true], ['', 20, false], ['yes', 20, true], ['yes', -20, false]]) expect(words('jog', { flipped, slip }).includes('pulls open')).toBe(opens);
	// A gap is drawn as a vein, and an overlap as crushed rock
	expect(Figures.jog({ slip: -20 })).toContain('vein-fill'); expect(Figures.jog({ slip: 20 })).toContain('crush-fill');
	expect(words('nose', { syncline: '', plunge: 20, trend: 90 })).toContain('towards 090');
	expect(words('nose', { syncline: 'yes', plunge: 20, trend: 90 })).toContain('towards 270');
});

test('bedding and cleavage problems never sit at the hinge', () => {
	let seed = 8;
	const random = () => { seed = seed * 48271 % 2147483647; return seed / 2147483647; }, kind = Practice.KINDS.find(({ id }) => id === 'cleavage');
	for (let i = 0; i < 300; i++) {
		const [, bedding, one, cleavage, two] = kind.make(random).ask.match(/dips (\d+)\u00b0 (\w+), and cleavage dips (\d+)\u00b0 (\w+)/), apart = one === two ? Math.abs(cleavage - bedding) : 180 - cleavage - bedding;
		expect(Math.abs(apart - 90), `${bedding} ${one}, ${cleavage} ${two}`).toBeGreaterThanOrEqual(20);
	}
});

test('the hardest push is midway between two faults', () => {
	let seed = 3;
	const random = () => { seed = seed * 48271 % 2147483647; return seed / 2147483647; }, kind = Practice.KINDS.find(({ id }) => id === 'push');
	for (let i = 0; i < 60; i++) {
		const { figure, choices } = kind.make(random), [one, two] = figure.net.planes, push = Geometry.lineVector(choices.find(({ right }) => right).value);
		const from = plane => 90 - Geometry.angleBetween(push, Geometry.poleVector(plane));  // between the push and each fault
		expect(Math.abs(from(one) - 30)).toBeLessThan(2); expect(Math.abs(from(two) - 30)).toBeLessThan(2);
		expect(90 - Geometry.angleBetween(push, Geometry.lineVector(Geometry.intersection(one, two)))).toBeLessThan(3);
	}
});

// ── The page ─────────────────────────────────
const tab = (page, name) => page.click(`label:has([name="view"][value="${name}"])`);
const tool = async (page, name) => { await tab(page, 'tools'); await page.click(`label:has([name="tool"][value="${name}"])`); };
const type = async (page, values) => { for (const [id, value] of Object.entries(values)) await page.fill(`#box-${id}`, String(value)); };

test('a lesson: play, check yourself, and it\u2019s remembered', async ({ page }) => {
	await page.goto('./');
	await page.locator('.lesson-row', { hasText: 'Strike and dip' }).click();
	await expect(page.locator('.explorer-words')).toContainText('045/60 SE');
	await page.locator('.slider input').first().fill('200');
	await expect(page.locator('.explorer-words')).toContainText('200/60 W');
	const before = await page.locator('.explorer .figure').innerHTML();
	await page.locator('.explorer .figure').focus();
	await page.keyboard.press('ArrowRight');
	expect(await page.locator('.explorer .figure').innerHTML()).not.toBe(before);
	await page.locator('#lesson .answer-choice', { hasText: '110' }).click();
	await expect(page.locator('#lesson .answer')).toContainText('Not quite');
	await page.click('#lesson .answer button');
	await page.locator('#lesson .answer-choice', { hasText: '290' }).click();
	await expect(page.locator('#lesson .answer')).toContainText('Yes.');
	await page.reload();
	await expect(page.locator('.lesson-title')).toHaveText('Strike and dip');
	await page.click('text=All lessons');
	await expect(page.locator('.lesson-done')).toHaveCount(1);
	await expect(page.locator('#lesson-list .main')).toHaveText('Next: Trend and plunge');
});

test('practice keeps score, and explains', async ({ page }) => {
	await page.goto('./');
	await tab(page, 'practice');
	await page.selectOption('#practice-kind', 'thickness');
	await page.locator('#problem .answer-choice').first().click();
	await expect(page.locator('#problem .answer')).toContainText('sin(');
	await expect(page.locator('#problem .answer-right')).toHaveCount(1);
	await expect(page.locator('#practice-kind option:checked')).toHaveText(/True thickness \([01] of 1\)/);
	await page.click('#practice-next');
	await expect(page.locator('#problem .answer-choice').first()).toBeEnabled();
	await page.locator('#problem .answer-choice').first().click();
	await page.click('text=Read the lesson');
	await expect(page.locator('.lesson-title')).toHaveText('True thickness');
});

test('core angles, in every convention, and as a list', async ({ page }) => {
	await page.goto('./');
	await tool(page, 'core');
	await type(page, { 'hole-trend': 225, 'hole-plunge': -45, alpha: 60, beta: 320, length: 10 });
	const result = page.locator('#tool-answer .result');
	await expect(result).toHaveText('295/70 NE');
	await expect(page.locator('#tool-answer')).toContainText('70/025');
	await expect(page.locator('#tool-answer')).toContainText('True thickness: 8.66');
	// The same vein, measured from the top line, anticlockwise: 180 + 40 = 220
	await page.click('text=How beta was measured');
	await page.click('label:has([name="pick-beta-line"][value="top"])');
	await page.click('label:has([name="pick-beta-turning"][value="anti"])');
	await page.fill('#box-beta', '220');
	await expect(result).toHaveText('295/70 NE');
	await page.click('text=Do a whole list');
	await page.fill('#core-paste', '101.4 225 -45 60 220\nnonsense 12\n110 225 -45 60 220');
	await expect(page.locator('#core-list tbody tr')).toHaveCount(3);
	await expect(page.locator('#core-list tbody tr').first()).toContainText('101.4');
	await expect(page.locator('#core-list tbody tr').first()).toContainText('295');
	await expect(page.locator('#core-list')).toContainText('Can\u2019t read');
	// Written the other way, it's still the same plane
	await page.click('label:has([name="pick-format"][value="direction"])');
	await expect(page.locator('#core-list tbody tr').first()).toContainText('025');
	await page.fill('#box-alpha', '95');
	await expect(page.locator('#tool-answer')).toContainText('Alpha goes from 0 to 90');
});

test('planning a hole gives back what core angles would', async ({ page }) => {
	await page.goto('./');
	await tool(page, 'plan');
	await type(page, { 'target-direction': 295, 'target-dip': 70, 'plan-trend': 225, 'plan-plunge': 45 });
	await expect(page.locator('#tool-answer .result')).toHaveText('Alpha 60\u00b0, beta 320\u00b0');
	await expect(page.locator('#tool-answer')).toContainText('87% of the length');
	// Changing how planes are written keeps the plane
	await page.click('label:has([name="pick-format"][value="direction"])');
	await expect(page.locator('#box-target-direction')).toHaveValue('025');
	await expect(page.locator('#tool-answer .result')).toHaveText('Alpha 60\u00b0, beta 320\u00b0');
});

test('the stereonet: add, paste, a fold, remove and put back', async ({ page }) => {
	await page.goto('./');
	await tool(page, 'stereonet');
	await type(page, { 'net-direction': '045', 'net-dip': 60 });
	await page.click('#net-add');
	await expect(page.locator('.net-list li')).toHaveCount(1);
	await page.click('#net-clear');
	await page.click('text=Paste a list');
	await page.fill('#net-paste', '10 60\n30/50\n55, 42\n80\t40\n105 42 SW\n130 50\n150 60\n999 10');
	await page.click('#net-paste-add');
	await expect(page.locator('#net-paste-status')).toContainText('Added 7. 1 couldn\u2019t be read');
	await expect(page.locator('#tool-answer .result')).toHaveText(/^Fold axis/);
	await page.reload();
	await expect(page.locator('.net-list li')).toHaveCount(7);
	await page.click('#net-clear');
	await expect(page.locator('.net-list')).toHaveCount(0);
	await page.click('#net-undo');
	await expect(page.locator('.net-list li')).toHaveCount(7);
});

test('the other tools', async ({ page }) => {
	await page.goto('./');
	const result = page.locator('#tool-answer .result');
	await tool(page, 'apparent');
	await type(page, { 'bed-direction': 0, 'bed-dip': 45, section: 45 });
	await expect(result).toHaveText('35\u00b0');
	await tool(page, 'planes');
	await type(page, { 'one-direction': 0, 'one-dip': 90, 'two-direction': 270, 'two-dip': 30 });
	await expect(result).toHaveText('30 \u2192 000');
	await tool(page, 'rake');
	await type(page, { 'fault-direction': 90, 'fault-dip': 90, rake: 25 });
	await expect(result).toHaveText('25 \u2192 090');
	await page.click('label:has([name="pick-rake-from"][value="line"])');
	await type(page, { 'scratch-trend': 0, 'scratch-plunge': 10 });
	await expect(page.locator('#tool-answer')).toContainText('isn\u2019t in the plane');
	await tool(page, 'points');
	await type(page, { 'A-east': 0, 'A-north': 0, 'A-elevation': 0, 'B-east': 100, 'B-north': 0, 'B-elevation': -100, 'C-east': 0, 'C-north': 50, 'C-elevation': 0 });
	await expect(result).toHaveText('000/45 E');
});

test('on a phone, nothing is wider than the screen', async ({ page }) => {
	await page.setViewportSize({ width: 360, height: 740 });
	await page.goto('./');
	const wide = () => page.evaluate(() => document.documentElement.scrollWidth);
	for (const { title } of Lessons.LIST) {
		await page.locator('.lesson-row', { has: page.locator(`b:text-is("${title}")`) }).click();
		expect(await wide(), title).toBeLessThanOrEqual(360);
		await page.click('text=All lessons');
	}
	await tab(page, 'practice');
	for (const { id } of Practice.KINDS) { await page.selectOption('#practice-kind', id); await page.locator('#problem .answer-choice').first().click(); expect(await wide(), id).toBeLessThanOrEqual(360); }
	for (const name of ['stereonet', 'core', 'plan', 'planes', 'apparent', 'rake', 'points']) { await tool(page, name); expect(await wide(), name).toBeLessThanOrEqual(360); }
});
