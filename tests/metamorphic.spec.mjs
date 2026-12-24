// The Metamorphic Guide's tests
import { test, expect } from './.site/tests/kit/common.mjs';
import { load, guideTests, tool, type, pick } from './.site/tests/kit/guide.mjs';

const DOCS = '../docs/metamorphic';
const made = await load(['../../../assets/js/rocks', '../../../assets/js/heat', 'heating', 'metamorphic', 'figures', 'practice', 'explorers', 'lessons'], 'Heat, Heating, Metamorphic, Figures, Practice, Explorers, Lessons', DOCS), { Heat, Heating, Metamorphic } = made;
const TOOLS = ['facies', 'become', 'minerals', 'bake', 'garnet'];
guideTests({ name: 'Metamorphic Guide', docs: DOCS, made, tools: TOOLS, examples: TOOLS.filter(name => name !== 'minerals') });

test('facies: well-known spots land where the textbooks put them', () => {
	for (const [heat, squeeze, id] of [[400, 4, 'greenschist'], [600, 6, 'amphibolite'], [800, 8, 'granulite'], [300, 9, 'blueschist'], [650, 18, 'eclogite'], [180, 2, 'zeolite'], [260, 3, 'prehnite'], [600, 1, 'hornfels'], [80, 1, 'burial'], [200, 17, 'cold']]) expect(Heating.facies(heat, squeeze).id, `${heat} °C, ${squeeze} kbar`).toBe(id);
	for (let heat = 0; heat <= 1200; heat += 20) for (let squeeze = 0; squeeze <= 25; squeeze += 0.5) expect(Heating.facies(heat, squeeze)?.name).toBeTruthy();
	expect(Heating.depth(1)).toBeCloseTo(1e8 / (2800 * 9.81) / 1000, 2); expect(Heating.warmth(20, 25)).toBe(510);
	for (const { id, each, makes } of Metamorphic.PLACES) { const seen = [...new Set(Array.from({ length: 200 }, (_, i) => { const km = i * 0.35, heat = Heating.warmth(km, each); return heat > 1000 ? '' : Heating.facies(heat, Heating.pressure(km)).id; }))]; expect(seen, `${id}: ${makes}`).toContain({ sinking: 'blueschist', mountains: 'amphibolite', arc: 'amphibolite', baked: 'hornfels' }[id]); if (id === 'sinking') expect(seen).toContain('eclogite'); }
});

// Holdaway, 1971: they meet near 501 °C and 3.76 kilobars, and at the surface andalusite turns to sillimanite near 770 °C
test('andalusite, kyanite and sillimanite match Holdaway', () => {
	for (const rule of Object.values(Heating.ALUMINIUM)) expect(rule(500)).toBeCloseTo(3.8, 9);
	expect(Heating.ALUMINIUM.andalusiteSillimanite(770)).toBeCloseTo(0, 1); expect(Heating.ALUMINIUM.kyaniteAndalusite(200)).toBeCloseTo(0, 1);
	for (const [heat, squeeze, name] of [[450, 2, 'Andalusite'], [450, 5, 'Kyanite'], [600, 4, 'Sillimanite'], [600, 8, 'Kyanite'], [600, 1, 'Andalusite'], [800, 1, 'Sillimanite']]) expect(Heating.aluminium(heat, squeeze), `${heat}, ${squeeze}`).toBe(name);
});

// By hand from Ferry and Spear: K = 0.2 at 5 kilobars. (12454 + 285) / (4.662 + 5.96151 × 1.60944) = 893.6 K
test('garnet heat, by hand, and heat beside magma', () => {
	expect(Heating.garnet(0.2, 1, 5)).toBeCloseTo(620.4, 0); expect(Heating.garnet(0.1, 0.5, 5)).toBeCloseTo(Heating.garnet(0.2, 1, 5), 9); expect(Heating.garnet(0.3, 1, 5)).toBeGreaterThan(Heating.garnet(0.2, 1, 5));
	const near = { wide: 1000, magma: 850, rock: 150 }; expect(Heat.peak({ ...near, away: 0 }).heat).toBe(500); const { heat, years } = Heat.peak({ ...near, away: 200 }); expect(heat).toBeGreaterThan(Heat.peak({ ...near, away: 400 }).heat); for (const times of [0.5, 0.9, 1.1, 2]) expect(Heat.sheet({ ...near, away: 200, years: years * times })).toBeLessThanOrEqual(heat + 1e-6);
	// Far from a thin sheet, the peak is width ÷ distance from the middle ÷ √(2πe): 0.242 of the difference, times width ÷ distance
	expect((Heat.peak({ ...near, away: 9500 }).heat - 150) / 700).toBeCloseTo(0.242 * 0.1, 3);
	expect(Heating.melts(4)).toBe(650); expect(Heating.melts(3)).toBeCloseTo(667.5, 6); expect(Heating.melts(0.5)).toBeGreaterThan(725);
});

test('what each rock becomes goes in order, up to melting', () => {
	for (const { steps, name } of Metamorphic.FROM) { steps.forEach(([to], i) => { if (i) expect(to, name).toBeGreaterThan(steps[i - 1][0]); }); expect(steps.at(-1)[0]).toBe(Infinity); }
	expect(Metamorphic.become('mud', 300).name).toBe('Slate'); expect(Metamorphic.become('basalt', 600).name).toBe('Amphibolite'); Metamorphic.ZONES.forEach(({ from }, i, all) => { if (i) expect(from).toBeGreaterThan(all[i - 1].from); });
});

test('the tools answer', async ({ page }) => {
	const answer = page.locator('#tool-answer');
	await page.goto('./'); await tool(page, 'facies'); await type(page, { 'facies-heat': 550, 'facies-squeeze': 5.5 }); await expect(answer).toContainText('Amphibolite'); await expect(answer).toContainText('20 km down'); await pick(page, 'facies-kind', 'each'); await type(page, { 'facies-each': 25 }); await expect(answer).toContainText('21.6 km');
	await tool(page, 'garnet'); await type(page, { 'garnet-mg': 0.2, 'garnet-fe': 1, 'garnet-biotite-mg': 1, 'garnet-biotite-fe': 1, 'garnet-squeeze': 5 }); await expect(answer).toContainText('About 620 °C'); await type(page, { 'garnet-mg': 2 }); await expect(answer).toContainText('swapped');
	await tool(page, 'bake'); await type(page, { 'bake-wide': 100, 'bake-away': 0, 'bake-magma': 1100, 'bake-rock': 100 }); await expect(answer).toContainText('Up to 600 °C');
});
