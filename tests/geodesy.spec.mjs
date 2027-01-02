// The Geodesy Guide's tests
import { test, expect } from './.site/tests/kit/common.mjs';
import { load, guideTests, tool, type } from './.site/tests/kit/guide.mjs';

const DOCS = '../docs/geodesy';
const made = await load(['../../../assets/js/cases', 'places', '../../../maps/assets/js/place', '../../../assets/js/canada', '../../../assets/js/geodesy', '../../../assets/js/geodesy-figures', 'earth', 'facts', 'figures', 'practice', 'explorers', 'lessons'], 'Places, Place, Geodesy, Earth, Facts, Figures, Practice, Explorers, Lessons', DOCS), { Places, Place, Geodesy: G, Earth, Facts, Lessons, Practice } = made;
const TOOLS = ['datum', 'mismatch', 'height', 'degree', 'xyz', 'path', 'horizon', 'gravity', 'plate', 'cases', 'terms'];
guideTests({ name: 'Geodesy Guide', docs: DOCS, made, tools: TOOLS, examples: ['datum', 'mismatch', 'height', 'degree', 'xyz', 'path', 'horizon', 'gravity', 'plate'] });

test('datum shifts and heights match the official grids', () => {
	// NTv2 and CGG2013a, read with PROJ. In metres of UTM, and metres of height
	for (const [lat, lon, e, n, geoid] of [[50.4452, -104.6189, -39.9, 223.1, -19.31], [52.13, -106.67, -37.9, 223.8, -20.95], [51.05, -114.07, -76.6, 222, -16.46], [43.65, -79.38, 12.3, 222.5, -36.07], [44.65, -63.57, 53.1, 224.9, -20.28], [58.77, -94.17, -0.9, 232, -47.68]]) {
		const old = { lat, lon }, now = G.fromNAD27(old), zone = G.zoneOf(lat, lon), a = G.utm(lat, lon, { zone, ellipsoid: 'clarke' }), b = G.utm(now.lat, now.lon, { zone }), again = G.toNAD27(now); expect(Math.hypot(b.east - a.east - e, b.north - a.north - n), `${lat}`).toBeLessThan(5); expect(Math.abs(G.geoid(lat, lon) - geoid), `${lat}`).toBeLessThan(0.8); expect(again.lat).toBeCloseTo(lat, 8); expect(again.lon).toBeCloseTo(lon, 8);
	}
	const there = G.toITRF(50.4452, -104.6189, 600, 2027); expect(there.lat).toBeCloseTo(50.4452059001, 9); expect(there.lon).toBeCloseTo(-104.6189198344, 9); expect(there.high).toBeCloseTo(599.4180, 3);
	expect(G.geoid(20, -100)).toBe(null); expect(G.fromNAD27({ lat: 20, lon: -100 })).toBe(null);
});

test('gravity, clocks, plates and horizons match published values', () => {
	expect(Earth.normal(0)).toBeCloseTo(9.7803267715, 9); expect(Earth.normal(90)).toBeCloseTo(9.8321863685, 8); expect(Earth.normal(45)).toBeCloseTo(9.806199203, 7);  // GRS80 (Moritz, 1980)
	expect((Earth.gravity(45, 0) - Earth.gravity(45, 1000)) * 1e5).toBeCloseTo(308.5, 0); expect(Earth.anomaly({ lat: 45, high: 1000, measured: Earth.gravity(45, 1000) * 1e5 }).air).toBeCloseTo(0, 6); expect(Earth.anomaly({ lat: 45, high: 1000, measured: Earth.gravity(45, 1000) * 1e5 }).rock).toBeCloseTo(-111.97, 1);
	expect(Earth.clock.gravity).toBeCloseTo(45.7, 0); expect(Earth.clock.motion).toBeCloseTo(-7.2, 1);  // Ashby (2003): 45.7 and 7.2
	expect(Earth.fromMiddle(Facts.PEAKS[1])).toBeGreaterThan(Earth.fromMiddle(Facts.PEAKS[0]) + 1900); expect(Earth.horizon(100) / 1000).toBeCloseTo(38.3, 0); expect(Earth.hidden(2, 1000)).toBe(0); expect(Earth.drop(1000)).toBeCloseTo(0.0785, 4);
	const speed = name => { const { plate, lat, lon } = Facts.SPOTS.find(one => one.name === name); return Earth.plate(lat, lon, Facts.PLATES[plate]); }; expect(speed('Regina').speed).toBeGreaterThan(15); expect(speed('Regina').speed).toBeLessThan(21); expect(speed('Regina').toward).toBeGreaterThan(230); expect(speed('Regina').toward).toBeLessThan(260); expect(speed('Honolulu').speed).toBeGreaterThan(65); expect(speed('Sydney').north).toBeGreaterThan(50);
	// The same place's movement, from NAD83's own numbers (geodesy.js), which were worked out separately
	const { north, east } = G.moved(G.toITRF(50.45, -104.62, 0, 2020), G.toITRF(50.45, -104.62, 0, 2030)); expect(Math.hypot(north * 100 - speed('Regina').north, east * 100 - speed('Regina').east)).toBeLessThan(3);
	const way = Earth.along({ lat: 50, lon: -100 }, { lat: 50, lon: 0 }); expect(way[20].lat).toBeGreaterThan(60); expect(way[0].lat).toBeCloseTo(50, 9); expect(way.at(-1).lon).toBeCloseTo(0, 9);
});
test('the facts are whole, and used', () => {
	const shown = id => Lessons.LIST.some(({ parts }) => parts.some(({ explore }) => explore === id));
	for (const [id, { items }] of Object.entries(Facts.SETS)) { for (const [name, words, steps] of items) { expect(words.length, name).toBeGreaterThan(5); expect(steps.length, name).toBe(3); } expect(shown(`set_${id}`), `${id} is in a lesson`).toBe(true); }
	for (const [id, { items }] of Object.entries(Facts.TALES)) { for (const [name, from, to] of items) if (to !== null) expect(to, name).toBeGreaterThan(from); expect(shown(`tale_${id}`), `${id} is in a lesson`).toBe(true); }
	for (const id of Object.keys(made.Explorers)) expect(shown(id), `${id} is in a lesson`).toBe(true);
	expect(new Set(Facts.TERMS.map(({ name }) => name)).size).toBe(Facts.TERMS.length); for (const { group, name } of Facts.TERMS) expect(Facts.GROUPS, name).toContain(group);
	for (const { name, region } of Places.all) expect(['Saskatchewan', 'Canada', 'World'], name).toContain(region);
	for (const { id, name } of Practice.KINDS) { expect(name.length, name).toBeLessThanOrEqual(25); expect(Practice.KINDS.filter(kind => kind.id === id).length, id).toBe(1); }
});

test('the tools answer', async ({ page }) => {
	const answer = page.locator('#tool-answer'), result = answer.locator('.result').first();
	await page.goto('./');
	await tool(page, 'mismatch'); await type(page, { 'mismatch-zone': 13, 'mismatch-e1': '527,100', 'mismatch-n1': '5,587,979', 'mismatch-e2': '527060', 'mismatch-n2': '5588202' }); await expect(result).toContainText('NAD27');
	await tool(page, 'datum'); await type(page, { 'datum-spot': '13U 527100 5587979', 'datum-year': 2027 }); await expect(answer).toContainText('m more north'); await page.fill('#box-datum-spot', '48.85, 2.35'); await expect(answer).toContainText('only covers Canada');
	await tool(page, 'height'); await type(page, { 'height-spot': '50.4452, -104.6189', 'height-high': 557.6 }); await expect(result).toContainText('577.0 m'); await page.selectOption('#box-height-kind', 'sea'); await expect(result).toContainText('538.2 m');
	await tool(page, 'degree'); await type(page, { 'degree-lat': 60 }); await expect(result).toContainText('55.8 km');
	await tool(page, 'xyz'); await page.click('#tool-fields .example'); await expect(result).toContainText('6,366'); await page.selectOption('#box-xyz-way', 'xyz'); const [x, y, z] = G.cube(50.4326, -104.6147, 558); await type(page, { 'xyz-x': x.toFixed(2), 'xyz-y': y.toFixed(2), 'xyz-z': z.toFixed(2) }); await expect(result).toContainText('50.432600, -104.614700'); await type(page, { 'xyz-x': -1027, 'xyz-y': -3938, 'xyz-z': 4895 }); await expect(answer).toContainText('kilometres');
	await tool(page, 'path'); await page.click('#tool-fields .example'); await expect(result).toContainText('6,661 km'); await page.fill('#box-path-to', '-50.45, 75.38'); await expect(answer).toContainText('opposite');  await page.fill('#box-path-to', '50.45, -104.60'); await expect(result).toContainText('km');
	await tool(page, 'horizon'); await page.click('#tool-fields .example'); await expect(result).toContainText('5.4'); await expect(answer).toContainText('The bottom'); await type(page, { 'horizon-high': 0 }); await expect(result).toContainText('0 m');
	await tool(page, 'gravity'); await page.click('#tool-fields .example'); await expect(result).toContainText('9.80932'); await expect(answer).toContainText('Bouguer'); await type(page, { 'gravity-measured': 50 }); await expect(answer).toContainText('base station');
	await tool(page, 'plate'); await page.click('#tool-fields .example'); await expect(result).toContainText('1.8 cm'); await page.selectOption('#box-plate-name', 'Pacific'); await expect(result).toContainText('cm');
});

test('what was done in the old guide comes along, once', async ({ page }) => {
	await page.goto('./'); await page.evaluate(() => { localStorage.clear(); localStorage.setItem('utm-geodesy-guide', JSON.stringify({ v: 1, done: { shadow: true, zones: true, glossary: true }, tried: { round: { right: 3, tried: 4 } } })); }); await page.reload();
	await expect(page.locator('.lesson-done')).toHaveCount(2); const kept = () => page.evaluate(() => JSON.parse(localStorage.getItem('geodesy-guide'))); expect((await kept()).tried.round).toEqual({ right: 3, tried: 4 });
	await page.evaluate(() => { const now = JSON.parse(localStorage.getItem('geodesy-guide')); now.done.shadow = false; localStorage.setItem('geodesy-guide', JSON.stringify(now)); const all = JSON.parse(localStorage.getItem('guides-progress') || '{}'); delete all.lessons; localStorage.setItem('guides-progress', JSON.stringify(all)); }); await page.reload();
	await expect(page.locator('.lesson-done')).toHaveCount(1); expect((await kept()).tried.round).toEqual({ right: 3, tried: 4 });  // not added twice
});
