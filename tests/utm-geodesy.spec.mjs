// The UTM and Geodesy Guide's tests
import { test, expect } from './.site/tests/kit/common.mjs';
import { load, guideTests, tool, type } from './.site/tests/kit/guide.mjs';

const DOCS = '../docs/utm-geodesy';
const made = await load(['../../../assets/js/cases', 'places', '../../../maps/assets/js/place', 'canada', 'geodesy', 'facts', 'figures', 'practice', 'explorers', 'lessons'], 'Places, Place, Geodesy, Facts, Figures, Practice, Explorers, Lessons', DOCS), { Places, Place, Geodesy: G, Facts, Lessons, Practice } = made;
const TOOLS = ['read', 'zone', 'neighbour', 'distance', 'factor', 'norths', 'mismatch', 'datum', 'height', 'degree', 'grids', 'systems', 'cases', 'terms'];
guideTests({ name: 'UTM and Geodesy Guide', docs: DOCS, made, tools: TOOLS, examples: ['read', 'zone', 'neighbour', 'distance', 'factor', 'norths', 'mismatch', 'datum', 'height', 'degree', 'grids'] });

// Every number here that isn't worked out by hand is from PROJ 9.8 (pyproj), or the mgrs library, which uses the U.S. government's code
test('UTM matches PROJ, on both ellipsoids', () => {
	for (const [lat, lon, zone, ellipsoid, east, north, scale, turn] of [
		[50.4326, -104.6147, 13, 'grs80', 527364.7164, 5586801.8791, 0.9996091959, 0.2970202765], [57.5, -103.2, 13, 'grs80', 607868.0434, 6374475.0365, 0.9997426665, 1.5182496238], [49, -102, 13, 'grs80', 719413.7013, 5431792.8644, 1.0001914551, 2.2650272043], [59.9, -109.9, 13, 'grs80', 226031.1921, 6650419.1154, 1.0005199649, -4.2418536163],
	]) { const one = G.utm(lat, lon, { zone, ellipsoid }); expect(one.east).toBeCloseTo(east, 3); expect(one.north).toBeCloseTo(north, 3); expect(one.scale).toBeCloseTo(scale, 9); expect(one.turn).toBeCloseTo(turn, 8); const back = G.unUtm(one.east, one.north, zone, { ellipsoid }); expect(back.lat).toBeCloseTo(lat, 9); expect(back.lon).toBeCloseTo(lon, 9); }
	// The Maps Guide has its own, and they agree
	for (const [lat, lon] of [[50, -104], [-33.9, 18.4], [71, -130]]) { const a = G.utm(lat, lon), b = Place.utm(lat, lon); expect(a.zone).toBe(b.zone); expect(a.east).toBeCloseTo(b.east, 5); expect(a.north).toBeCloseTo(b.north, 5); }
});

test('zones, bands and the exceptions', () => {
	for (const [lat, lon, zone] of [[50, -108, 13], [50, -108.001, 12], [50, -102, 14], [50, 180, 1], [50, -180, 1], [60.4, 5.3, 32], [60.4, 2.9, 31], [78.2, 15.6, 33], [78, 8.9, 31], [78, 41, 37], [83, -70, 19]]) expect(G.zoneOf(lat, lon), `${lat}, ${lon}`).toBe(zone);
	expect([-80, 0, -0.1, 47.9, 48, 55.9, 56, 72, 83.9].map(G.bandOf).join('')).toBe('CNMTUUVXX'); expect(G.bandOf(85)).toBe(null); expect(G.middleOf(13)).toBe(-105);
	for (const [zone, code] of [[7, 3154], [13, 2957], [14, 3158], [22, 3761]]) expect(Facts.CODES(zone).find(([name]) => name === 'NAD83(CSRS)')[1]).toBe(code);
});

test('MGRS matches the government’s library, there and back', () => {
	expect(G.mgrs(50.4326, -104.6147)).toBe('13U ER 27364 86801'); expect(G.mgrs(50.4326, -104.6147, 2)).toBe('13U ER 27 86'); expect(G.mgrs(63.76011899, -52.31231621, 3)).toBe('22V DR 352 709');
	for (const lat of [-79, -40, -1, 1, 30, 47.9, 56.1, 72.5, 83.9]) for (const lon of [-177, -104.6, -3.01, 0.5, 9.2, 103.9, 179]) { const text = G.mgrs(lat, lon), back = G.unMgrs(text); expect(back.wrong, text).toBeUndefined(); expect(Math.abs(back.lat - lat), text).toBeLessThan(1e-4); }
	expect(G.unMgrs('13U ER 273 86').wrong).toBeTruthy(); expect(G.unMgrs('13U ZR 273 868').wrong).toContain('Zone 13'); expect(G.unMgrs('13A ER 1 1')).toBe(null);
});

test('coordinates can be typed many ways', () => {
	for (const words of ['13U 527365 5586802', '527365 E 5586802 N zone 13', 'Zone 13N, 527,365 mE, 5,586,802 mN', '5586802N 527365E Z13', '5586802 527365 13U', '13 527365 5586802', '13U ER 27365 86802', '13uer2736586802', '50.4326, -104.6147', '50.4326 N 104.6147 W', 'N 50.4326 W 104.6147', '-104.6147, 50.4326', '50°25\'57.4" N 104°36\'52.9" W', '50 25.956\' N 104 36.882\' W']) { const one = G.read(words); expect(one.wrong, words).toBeUndefined(); expect(Math.abs(one.lat - 50.4326), words).toBeLessThan(2e-5); expect(Math.abs(one.lon + 104.6147), words).toBeLessThan(2e-5); }
	for (const words of ['', 'hello', '527365 5586802', '13U 527365', '61U 527365 5586802', '13U 27365 5586802', '95.1, -190.2']) expect(G.read(words).wrong, words).toBeTruthy();
	expect(G.read('50.4326, 104.6147').notes[0]).toContain('Asia'); expect(G.read('13T 527365 5586802').notes[0]).toContain('band'); expect(G.read('13S 527365 4000000').lat).toBeGreaterThan(0); expect(G.read('13S 527365 7000000').lat).toBeLessThan(0);
});

test('datum shifts and heights match the official grids', () => {
	// NTv2 and CGG2013a, read with PROJ. In metres of UTM, and metres of height
	for (const [lat, lon, e, n, geoid] of [[50.4452, -104.6189, -39.9, 223.1, -19.31], [52.13, -106.67, -37.9, 223.8, -20.95], [51.05, -114.07, -76.6, 222, -16.46], [43.65, -79.38, 12.3, 222.5, -36.07], [44.65, -63.57, 53.1, 224.9, -20.28], [58.77, -94.17, -0.9, 232, -47.68]]) {
		const old = { lat, lon }, now = G.fromNAD27(old), zone = G.zoneOf(lat, lon), a = G.utm(lat, lon, { zone, ellipsoid: 'clarke' }), b = G.utm(now.lat, now.lon, { zone }), again = G.toNAD27(now); expect(Math.hypot(b.east - a.east - e, b.north - a.north - n), `${lat}`).toBeLessThan(5); expect(Math.abs(G.geoid(lat, lon) - geoid), `${lat}`).toBeLessThan(0.8); expect(again.lat).toBeCloseTo(lat, 8); expect(again.lon).toBeCloseTo(lon, 8);
	}
	const there = G.toITRF(50.4452, -104.6189, 600, 2027); expect(there.lat).toBeCloseTo(50.4452059001, 9); expect(there.lon).toBeCloseTo(-104.6189198344, 9); expect(there.high).toBeCloseTo(599.4180, 3);
	expect(G.geoid(20, -100)).toBe(null); expect(G.fromNAD27({ lat: 20, lon: -100 })).toBe(null);
});

test('the other grids match PROJ', () => {
	const grid = (lat, lon, name) => { const one = G.grids(lat, lon).find(each => each.name === name); return [one.east, one.north]; }, near = ([a, b], [c, d]) => { expect(a).toBeCloseTo(c, 1); expect(b).toBeCloseTo(d, 1); };
	near(grid(50.4452, -104.6189, 'Canada Atlas Lambert'), [-677002.7292, 211591.8165]); near(grid(50.4452, -104.6189, 'Web Mercator'), [-11646122.6754, 6523736.6259]); near(grid(53.5, -113.5, 'Alberta 10TM'), [599455.6364, 5926568.2681]); near(grid(51.05, -114.07, 'Alberta 3TM'), [-4908.06, 5657084.73]); near(grid(45.5, -73.57, 'MTM'), [299329.4827, 5040011.0416]); near(grid(46.8, -71.2, 'MTM'), [251367.8876, 5184732.6692]);
});

test('two coordinates that don’t match are explained', () => {
	const lat = 50.4452, lon = -104.6189, here = G.utm(lat, lon), was = G.toNAD27({ lat, lon }), old = G.utm(was.lat, was.lon, { ellipsoid: 'clarke' }), why = (a, b) => G.mismatch(a, b, 13).found[0]?.name ?? '';
	expect(why(old, here)).toContain('first is in NAD27'); expect(why(here, old)).toContain('second is in NAD27'); expect(why(here, G.utm(lat, lon, { zone: 12 }))).toContain('zone'); expect(why(here, { east: here.north, north: here.east })).toContain('swapped'); expect(why(here, here)).toBe('They match');
	expect(why(here, { east: here.east - 1.4, north: here.north + 0.66 })).toContain('WGS84'); expect(why({ east: 527365, north: 5586802 }, { east: 572365, north: 5586802 })).toContain('switched'); expect(why({ east: 527365, north: 5586802 }, { east: 527365, north: 5596802 })).toContain('digit'); expect(why(here, { east: here.east + 5, north: here.north - 4 })).toContain('phone'); expect(why(here, { east: here.east + 900, north: here.north - 700 })).toBe('');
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
	await page.goto('./'); await tool(page, 'read'); await page.fill('#box-read-spot', '50.4326, -104.6147'); await expect(result).toContainText('13U 527365 5586802'); await expect(answer).toContainText('13U ER 27364 86801'); await expect(answer).toContainText('72I/7'); await page.fill('#box-read-spot', '527365 5586802'); await expect(answer).toContainText('no zone'); await page.fill('#box-read-spot', '86, -104'); await expect(answer).toContainText(/polar|can’t be read/);
	await tool(page, 'zone'); await type(page, { 'zone-lon': '104.6', 'zone-lat': '50.4' }); await expect(result).toContainText('Zone 13U'); await expect(answer).toContainText('2957'); await expect(answer).toContainText('read as west'); await type(page, { 'zone-lon': '5.3', 'zone-lat': '60.4' }); await expect(result).toContainText('Zone 32V');
	await tool(page, 'neighbour'); await page.fill('#box-neighbour-spot', '52, -108.05'); await expect(result).toContainText('zone 12');
	await tool(page, 'distance'); await type(page, { 'distance-one': '13U 527000 5586000', 'distance-two': '13U 527600 5585200' }); await expect(answer).toContainText('143.1°'); await expect(answer).toContainText('1 km'); await page.fill('#box-distance-two', '12U 714000 5586000'); await expect(answer).toContainText('put into zone 13');
	await tool(page, 'factor'); await type(page, { 'factor-spot': '13U 527365 5586802', 'factor-high': 577, 'factor-far': 1000 }); await expect(result).toContainText('0.99952'); await expect(answer).toContainText('999.522 m'); await page.selectOption('#box-factor-way', 'grid'); await expect(answer).toContainText('1000.478 m');
	await tool(page, 'norths'); await type(page, { 'norths-spot': '49, -102.0001', 'norths-way': 120 }); await expect(result).toContainText('2.26° east'); await expect(answer).toContainText('122.3°');
	await tool(page, 'mismatch'); await type(page, { 'mismatch-zone': 13, 'mismatch-e1': '527,100', 'mismatch-n1': '5,587,979', 'mismatch-e2': '527060', 'mismatch-n2': '5588202' }); await expect(result).toContainText('NAD27');
	await tool(page, 'datum'); await type(page, { 'datum-spot': '13U 527100 5587979', 'datum-year': 2027 }); await expect(answer).toContainText('m more north'); await page.fill('#box-datum-spot', '48.85, 2.35'); await expect(answer).toContainText('only covers Canada');
	await tool(page, 'height'); await type(page, { 'height-spot': '50.4452, -104.6189', 'height-high': 557.6 }); await expect(result).toContainText('577.0 m'); await page.selectOption('#box-height-kind', 'sea'); await expect(result).toContainText('538.2 m');
	await tool(page, 'degree'); await type(page, { 'degree-lat': 60 }); await expect(result).toContainText('55.8 km');
	await tool(page, 'grids'); await page.fill('#box-grids-spot', '51.05, -114.07'); await expect(answer).toContainText('−4,908'); await expect(answer).toContainText('Alberta 10TM');
});
