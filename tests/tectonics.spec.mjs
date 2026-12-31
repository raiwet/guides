// The Tectonics Guide's tests
import { test, expect } from './.site/tests/kit/common.mjs';
import { load, guideTests, tool, type, pick } from './.site/tests/kit/guide.mjs';

const DOCS = '../docs/tectonics';
const made = await load(['../../../assets/js/cases', 'places', 'tectonics', 'sums', 'facts', 'figures', 'practice', 'explorers', 'lessons'], 'Places, Tectonics, Sums, Facts, Figures, Practice, Explorers, Lessons', DOCS), { Places, Tectonics, Sums, Facts, Lessons, Practice } = made;
const TOOLS = ['speed', 'stages', 'belt', 'ocean', 'stretch', 'height', 'shortening', 'wedge', 'basin', 'exhumation', 'magnetism', 'orogenies', 'oceans', 'when', 'cases', 'terms'];
guideTests({ name: 'Tectonics Guide', docs: DOCS, made, tools: TOOLS, examples: TOOLS.filter(name => !['stages', 'orogenies', 'oceans', 'cases', 'terms'].includes(name)) });

const plate = id => Tectonics.find(Tectonics.PLATES, id), motion = (one, other, north, east) => Sums.motion(plate(one), plate(other), north, east);

// The same paper's Table 3 gives each plate against the Pacific, worked out separately
test('plate speeds match the paper’s other table, and well-known boundaries', () => {
	const pacific = { na: { north: 48.89, east: -71.71, turn: 0.750 }, nz: { north: 55.86, east: -87.76, turn: 1.311 }, jf: { north: -0.62, east: 37.84, turn: 0.625 } };
	for (const [id, pole] of Object.entries(pacific)) for (const [north, east] of [[45, -128], [0, -110], [36, -120]]) { const ours = motion(id, 'pa', north, east), theirs = Sums.motion(pole, null, north, east); expect(ours.north, id).toBeCloseTo(theirs.north, 0); expect(ours.east, id).toBeCloseTo(theirs.east, 0); }
	const andreas = motion('pa', 'na', 36, -120.6); expect(andreas.speed).toBeGreaterThan(48); expect(andreas.speed).toBeLessThan(53); expect(Sums.toward(andreas.heading)).toBe('northwest');
	const there = motion('jf', 'na', 48.5, -126.5), back = motion('na', 'jf', 48.5, -126.5); expect(there.speed).toBeCloseTo(back.speed, 9); expect(Math.abs(there.heading - back.heading)).toBeCloseTo(180, 6);
	expect(Sums.fromPole(1, 90)).toBeCloseTo(111.19, 1); expect(Sums.fromPole(1, 0)).toBe(0);  // a degree on the Earth is about 111 km
});

test('stretching: McKenzie, 1978', () => {
	expect(Sums.TAU).toBeCloseTo(62.4, 1);  // he gives 62.8, with slightly different numbers
	expect(Sums.stretched(1e6, 0).most).toBeCloseTo(3.2, 1); expect(Sums.stretched(1, 100).total).toBeCloseTo(0, 6); expect(Sums.stretched(2, 1e5).later).toBeCloseTo(Sums.stretched(2, 0).most, 6);
	expect(Sums.stretched(2, 0).crust).toBeCloseTo(15.6, 6); expect(Sums.filled(1)).toBeGreaterThan(2);
	for (let times = 1.1; times < 8; times += 0.3) expect(Sums.stretched(times + 0.3, 50).total).toBeGreaterThan(Sums.stretched(times, 50).total);
});

// Dahlen, 1984: western Taiwan slopes 2.9° over a base of 6°, with a pressure of about 0.675 and a base friction of 0.85
test('critical taper: Taiwan, and the way each thing changes it', () => {
	const taiwan = { inside: 1.1, base: 0.85, pressure: 0.675, dip: 6 }; expect(Math.abs(Sums.wedge(taiwan).slope - 2.9)).toBeLessThan(0.2);
	expect(Sums.wedge({ ...taiwan, base: 0.6 }).slope).toBeLessThan(Sums.wedge(taiwan).slope); expect(Sums.wedge({ ...taiwan, pressure: 0.9 }).slope).toBeLessThan(Sums.wedge(taiwan).slope); expect(Sums.wedge({ ...taiwan, base: 1.2 })).toBeNull();
});

test('floating, wearing down, bending, magnetism and the sea floor', () => {
	expect(Sums.height(35)).toBe(0); expect(Sums.height(70)).toBeCloseTo(35 * 500 / 3300, 9); expect(Sums.thickness(Sums.height(62))).toBeCloseTo(62, 9);
	const worn = Sums.worn(4, Sums.HALF); expect(worn.left).toBeCloseTo(2, 9); expect(worn.off).toBeCloseTo(2 / Sums.REBOUND, 9); expect(Sums.worn(4, 0).off).toBeCloseTo(0, 9);
	const bent = Sums.bend({ stiff: 50, high: 3, wide: 200 }), wide = Sums.bend({ stiff: 50, high: 3, wide: 20000 }); expect(bent.at(0)).toBeCloseTo(bent.deep, 9); expect(bent.at(1e-9)).toBeCloseTo(bent.at(-1e-9), 6); expect(wide.at(-10000)).toBeCloseTo(2700 * 3 / 800, 3);  // far inside a very wide belt, it simply floats
	expect(wide.edge / wide.reach).toBeCloseTo(Math.PI / 2, 1); expect(Sums.bend({ stiff: 90, high: 3, wide: 200 }).edge).toBeGreaterThan(bent.edge);
	expect(Sums.tilt(45)).toBeCloseTo(63.43, 1); for (const at of [0, 20, 50, 80]) expect(Sums.latitude(Sums.tilt(at))).toBeCloseTo(at, 9);
	expect(Sums.depth(100)).toBeCloseTo(5.5, 1); expect(Sums.sinks(2)).toBeLessThan(0); expect(Sums.sinks(100)).toBeGreaterThan(0); expect(Sums.wide(4, 100)).toBe(4000);
	expect(Sums.exhumed(110, 25, 20)).toEqual({ deep: 4, rate: 0.2 }); expect(Sums.shorten(300, 150)).toEqual({ short: 150, share: 0.5, thick: 70 });
});

test('facts are complete, and dates run the right way', () => {
	for (const { name, from, to, where, met, left } of Tectonics.OROGENIES) { expect(from, name).toBeGreaterThan(to); expect(where && met && left, name).toBeTruthy(); }
	for (const { name, opened, closed, remains } of Tectonics.OCEANS) { expect(opened, name).toBeGreaterThan(closed); expect(remains, name).toBeTruthy(); }
	Tectonics.SUPERS.forEach(({ whole: [from, to] }, i, all) => { expect(from).toBeGreaterThan(to); if (i) expect(all[i - 1].whole[1]).toBeGreaterThan(from); });
	for (const { name, ocean, from } of Tectonics.OROGENIES) { const closed = Tectonics.OCEANS.find(one => one.name === ocean); if (closed) expect(closed.opened, `${name}: ${ocean} was open before it closed`).toBeGreaterThan(from); }
	for (const { stage } of Tectonics.CLUES) expect(Tectonics.find(Tectonics.STAGES, stage)).toBeTruthy();
	for (const [id, { items }] of Object.entries(Facts.SETS)) { expect(items.length, id).toBeGreaterThan(2); for (const [name, words, steps] of items) { expect(words.length, name).toBeGreaterThan(3); expect(steps.length, name).toBe(3); } expect(Lessons.LIST.some(({ parts }) => parts.some(({ explore }) => explore === `set_${id}`)), `${id} is in a lesson`).toBe(true); }
	for (const [id, { items }] of Object.entries(Facts.TALES)) { for (const [name, from, to, words] of items) { expect(words.length, name).toBeGreaterThan(20); if (to !== null) expect(from, name).toBeGreaterThan(to); } expect(Lessons.LIST.some(({ parts }) => parts.some(({ explore }) => explore === `tale_${id}`)), `${id} is in a lesson`).toBe(true); }
	expect(new Set(Facts.TERMS.map(({ name }) => name)).size).toBe(Facts.TERMS.length); for (const { name, means, note } of Facts.TERMS) { expect(means.length, name).toBeGreaterThan(8); expect(note.length, name).toBeGreaterThan(5); }
	for (const { name, region } of Places.all) expect(['Saskatchewan', 'Canada', 'World'], name).toContain(region);
	for (const { id, name } of Practice.KINDS) { expect(name.length, name).toBeLessThanOrEqual(25); expect(Practice.KINDS.filter(kind => kind.id === id).length, id).toBe(1); }
});

test('reading a belt, and what was happening', () => {
	const clue = words => Tectonics.CLUES.find(({ name }) => name.startsWith(words)).id, { got, missing, last } = Tectonics.read([clue('Coarse red'), clue('Kyanite')]);
	expect(got.map(({ id }) => id)).toEqual(['rift', 'suture']); expect(last.id).toBe('suture'); expect(missing.map(({ id }) => id)).toEqual(['young', 'mature', 'declining', 'terminal']);
	const now = Tectonics.at(0); expect(now.active.map(({ name }) => name)).toContain('Himalayan'); expect(now.older.id).toBe('pangaea'); expect(now.newer).toBeUndefined(); expect(Tectonics.at(1820).active.map(({ name }) => name)).toContain('Trans-Hudson'); expect(Tectonics.at(250).whole.id).toBe('pangaea');
});

test('the tools answer', async ({ page }) => {
	const answer = page.locator('#tool-answer');
	await page.goto('./'); await tool(page, 'speed'); await page.selectOption('#box-speed-place', 'Nepal'); await expect(answer).toContainText('4.5 cm a year, north'); await expect(page.locator('#box-speed-east')).toHaveValue('84'); await type(page, { 'speed-north': 95 }); await expect(answer).toContainText('0 to 90');
	await tool(page, 'height'); await type(page, { 'height-thick': 70 }); await expect(answer).toContainText('About 5.3 km high'); await pick(page, 'height-kind', 'high'); await type(page, { 'height-high': 5 }); await expect(answer).toContainText('Crust about 68 km thick');
	await tool(page, 'shortening'); await type(page, { 'shortening-before': 300, 'shortening-after': 150 }); await expect(answer).toContainText('150 km, or 50%'); await type(page, { 'shortening-after': 600 }); await expect(answer).toContainText('stretching');
	await tool(page, 'belt'); await expect(answer).toContainText('Tick everything'); await page.click('label:has([value="c0"])'); await expect(answer).toContainText('failed rift');
	await tool(page, 'when'); await type(page, { 'when-age': 1820 }); await expect(answer).toContainText('Trans-Hudson'); await type(page, { 'when-age': 3500 }); await expect(answer).toContainText('Before this list'); await type(page, { 'when-age': 0 }); await expect(answer).toContainText('Himalayan');
	await tool(page, 'orogenies'); await type(page, { 'orogenies-find': 'saskatchewan' }); await expect(answer).toContainText('Trans-Hudson'); await expect(answer.locator('.found-item')).toHaveCount(2);
	await tool(page, 'oceans'); await type(page, { 'oceans-find': 'newfoundland' }); await expect(answer).toContainText('Iapetus');
	await tool(page, 'wedge'); await page.click('#tool-fields .example'); await expect(answer).toContainText('Surface slope 2.8°'); await tool(page, 'magnetism'); await type(page, { 'magnetism-one': 63.43 }); await expect(answer).toContainText('45° from the equator');
});
