// The Maps and GIS Guide's tests
import { test, expect } from './.site/tests/kit/common.mjs';
import { load, guideTests, tool, type, pick } from './.site/tests/kit/guide.mjs';

const DOCS = '../docs/maps';
const made = await load(['place', 'magnet', 'atlas', 'figures', 'practice', 'explorers', 'lessons'], 'Place, Magnet, Atlas, Figures, Practice, Explorers, Lessons', DOCS), { Place, Magnet, Atlas, Figures } = made;
const TOOLS = ['scale', 'utm', 'distance', 'compass', 'township', 'area', 'fit', 'picture', 'classes', 'exact', 'guess', 'check', 'terms'];
guideTests({ name: 'Maps and GIS Guide', docs: DOCS, made, tools: TOOLS, examples: TOOLS.filter(name => !['check', 'terms'].includes(name)) });

test('UTM matches PROJ', () => {
	// lat, lon, zone, easting, northing, scale, convergence, from PROJ 9 with GRS80
	for (const [lat, lon, zone, east, north, scale, turn] of [[50.4452, -104.6189, 13, 527059.24104, 5588201.36733, 0.99960899, 0.29383592], [49.05, -109.9, 12, 580375.52054, 5433596.83881, 0.99967936, 0.83085422], [59.57, -108.6, 12, 635580.4872, 6605973.62089, 0.99982529, 2.06970869], [54.1, -101.9, 14, 310387.46326, 5998536.25536, 1.00004118, -2.34981530], [50.4452, -104.6189, 14, 101161.81893, 5603232.51136, 1.00155404, -4.33794173], [60, -102, 13, 667294.82113, 6655205.48351, 0.999943, 2.59867269]]) {
		const one = Place.utm(lat, lon, zone); expect(Math.abs(one.east - east)).toBeLessThan(0.001); expect(Math.abs(one.north - north)).toBeLessThan(0.001); expect(one.scale).toBeCloseTo(scale, 7); expect(one.turn).toBeCloseTo(turn, 6); const back = Place.back(one.east, one.north, zone); expect(back.lat).toBeCloseTo(lat, 8); expect(back.lon).toBeCloseTo(lon, 8);
	}
	expect([-110, -108.01, -107.99, -102.01, -101.9, 179.9].map(Place.zoneOf)).toEqual([12, 12, 13, 13, 14, 60]);
});

test('distances match PROJ', () => {
	const one = Place.apart({ lat: 50.4452, lon: -104.6189 }, { lat: 52.1332, lon: -106.67 }); expect(one.far).toBeCloseTo(236074.598, 2); expect(one.bearing).toBeCloseTo(360 - 36.507986, 5); expect(Place.apart({ lat: 59.57, lon: -108.6 }, { lat: 49.14, lon: -102.99 }).far).toBeCloseTo(1215852.998, 2); expect(Place.apart({ lat: 50, lon: -100 }, { lat: 50, lon: -100 }).far).toBe(0);
	expect(Math.abs(Place.degree(49).east - 73171.26)).toBeLessThan(3); expect(Math.abs(Place.degree(60).north - 111412.27)).toBeLessThan(3);
});

test('the compass matches the World Magnetic Model', () => {
	// From the pygeomag library, with the same model, at 2026.98: declination, dip and strength
	for (const [lat, lon, d, dip, flat] of [[50.45, -104.61, 8.215378, 73.80005, 15573.7], [59.57, -108.6, 11.730546, 79.243536, 10769.6], [43.65, -79.38, -10.128596, 68.785443, 19133.5], [-33.9, 151.2, 12.840679, -64.424713, 24602.6], [49.28, -123.12, 15.341999, 69.826975, 18356.7]]) { const one = Magnet.at({ lat, lon, when: 2026.98 }); expect(one.declination).toBeCloseTo(d, 4); expect(one.dip).toBeCloseTo(dip, 4); expect(Math.abs(one.flat - flat)).toBeLessThan(0.1); }
});

test('map sheets, sections and LSDs', () => {
	const sheet = (lat, lon) => { const { big, letter, small } = Place.sheet(lat, lon); return `${big}${letter}/${small}`; }; expect(sheet(50.4452, -104.6189)).toBe('72I/7'); expect(sheet(52.1332, -106.67)).toBe('73B/2'); expect(sheet(59.5689, -108.6106)).toBe('74N/10'); expect(sheet(45.42, -75.69)).toBe('31G/5'); expect(sheet(51.05, -114.07)).toBe('82O/1'); expect(Place.sheet(70, -100)).toBe(null);
	// The first row runs west from 1 to 6, and the next runs back east from 7 to 12
	expect([1, 6, 7, 12, 31, 36].map(n => { const { row, col } = Place.unsnake(n, 6); return [row, col]; })).toEqual([[0, 0], [0, 5], [1, 5], [1, 0], [5, 5], [5, 0]]); for (let n = 1; n <= 36; n++) { const { row, col } = Place.unsnake(n, 6); expect(Place.snake(row, col, 6)).toBe(n); }
	expect([1, 4, 5, 8, 9, 12, 13, 16].map(n => Place.legal(1, n).quarter)).toEqual(['SE', 'SW', 'SW', 'SE', 'NE', 'NW', 'NW', 'NE']); const far = Place.legal(36, 16); expect(far.west).toBeCloseTo(1609.344 / 8, 6); expect(far.north).toBeCloseTo(5 * 1609.344 + 2 * 20.1168 + 1609.344 * 7 / 8, 6);
});

test('areas, lines and scans, by hand', () => {
	expect(Place.area([[0, 0], [800, 0], [800, 400], [400, 400], [400, 800], [0, 800]])).toBe(480000); expect(Place.edge([[0, 0], [3, 0], [3, 4]])).toBe(12); expect(Place.crossed([[0, 0], [1, 1], [1, 0], [0, 1]])).toBe(true); expect(Place.crossed([[0, 0], [1, 0], [1, 1], [0, 1]])).toBe(false); expect(Place.toLine([5, 3], [0, 0], [10, 0])).toBe(3); expect(Place.toLine([13, 4], [0, 0], [10, 0])).toBe(5);
	const turn = 0.02, points = [[0, 0], [1000, 0], [1000, 800], [0, 800], [500, 300]].map(([x, y]) => [x, y, 5e5 + 2 * (x * Math.cos(turn) + y * Math.sin(turn)), 5.6e6 - 2 * (y * Math.cos(turn) - x * Math.sin(turn))]), one = Place.lineUp(points); expect(one.whole).toBeLessThan(1e-6); expect(one.wide).toBeCloseTo(2, 9); expect(one.tall).toBeCloseTo(2, 9); expect(Place.lineUp([[0, 0, 1, 1], [1, 1, 2, 2], [2, 2, 3, 3]])).toBe(null);
	for (let i = 0; i < 5; i++) { const bad = points.map((point, j) => j === i ? [point[0], point[1], point[2] + 100, point[3]] : point); expect(Place.culprit(bad).at, `point ${i + 1}`).toBe(i); expect(Place.culprit(bad).whole).toBeLessThan(1e-6); } expect(Place.culprit(points.slice(0, 4))).toBe(null);
});

test('slopes and light, by hand', () => {
	// Ground that rises 1 m in each metre to the east: 45°, facing west
	const rise = Array.from({ length: 5 }, () => [0, 10, 20, 30, 40]), one = Place.lean(rise, 2, 2, 10); expect(one.slope).toBeCloseTo(45, 9); expect(one.faces).toBeCloseTo(270, 9); expect(Place.shade(one, 270, 45)).toBeCloseTo(1, 9); expect(Place.shade(one, 90, 45)).toBeCloseTo(0, 9); expect(Place.shade({ x: 0, y: 0 }, 315, 30)).toBeCloseTo(0.5, 9);
	expect(Place.between([[0, 0, 10], [10, 0, 20]], 5, 0)).toBeCloseTo(15, 9); expect(Place.between([[0, 0, 10], [10, 0, 20]], 0, 0)).toBe(10); expect(Place.nearest([[0, 0, 10], [10, 0, 20]], 6, 0)).toBe(20);
});

test('classes, by hand', () => {
	expect([...Place.natural([1, 2, 2, 3, 10, 11, 12, 40, 42], 3)]).toEqual([3, 12, 42]); expect([...Place.equal([6, 1, 3, 2, 5, 4], 3)]).toEqual([2, 4, 6]); expect([...Place.even([0, 3, 10], 5)]).toEqual([2, 4, 6, 8, 10]);
	// Natural gaps: no other split into three does better
	const all = [2, 3, 3, 5, 9, 14, 15, 21, 40, 44], cost = groups => groups.reduce((sum, list) => { const mean = list.reduce((a, b) => a + b, 0) / list.length; return sum + list.reduce((a, b) => a + (b - mean) ** 2, 0); }, 0); let best = Infinity; for (let i = 1; i < 9; i++) for (let j = i + 1; j < 10; j++) best = Math.min(best, cost([all.slice(0, i), all.slice(i, j), all.slice(j)])); const tops = Place.natural(all, 3); expect(cost([0, 1, 2].map(k => all.filter(value => Place.classOf(value, tops) === k)))).toBeCloseTo(best, 9);
});

test('what the lessons say about the drawings is true', () => {
	expect(Math.abs(Figures.squares.area(5) - Figures.squares.real)).toBeLessThan(0.4); expect(Figures.near.many(50)).toBeLessThan(Figures.near.many(500)); const { TERMS, CODES } = Atlas; expect(CODES.map(({ id }) => id)).toContain('2957'); expect(TERMS.length).toBeGreaterThan(40); expect(new Set(TERMS.map(({ id }) => id)).size).toBe(TERMS.length); for (const { name, means, note } of TERMS) { expect(means.endsWith('.'), name).toBe(false); expect(note, name).toMatch(/[.?)”]$/); }
});

test('the tools answer', async ({ page }) => {
	const answer = page.locator('#tool-answer'), big = answer.locator('.result'), example = () => page.getByRole('button', { name: 'Fill in an example' }).click(); await page.goto('./');
	await tool(page, 'scale'); await example(); await expect(big).toHaveText('1,200 m'); await pick(page, 'scale-way', 'fits'); await example(); await expect(big).toHaveText('1:50,000'); await pick(page, 'scale-way', 'find'); await example(); await expect(big).toHaveText('1:20,000');
	await tool(page, 'utm'); await example(); await expect(big).toHaveText('13N 527,059 E, 5,588,201 N'); await expect(answer).toContainText('72I/7'); for (const text of ['13 527059 5588201', '13 5,588,201 527,059', 'Zone 13, 527,059 E, 5,588,201 N']) { await type(page, { 'utm-place': text }); await expect(big, text).toHaveText('50.44520, -104.61890'); } for (const text of ['50.4452,-104.6189', '50.4452, 104.6189', '-104.6189 50.4452', '50 26 42.72 N 104 37 08.04 W', '50° 26.712′ N, 104° 37.134′ W']) { await type(page, { 'utm-place': text }); await expect(big, text).toHaveText('13N 527,059 E, 5,588,201 N'); } await type(page, { 'utm-place': '527059 5588201' }); await expect(answer).toContainText('Which UTM zone?'); await type(page, { 'utm-place': '50 75 104 10' }); await expect(answer).toContainText('under 60');
	await tool(page, 'distance'); await example(); await expect(big).toHaveText('236.1 km'); await expect(answer).toContainText('323° from true north');
	await tool(page, 'compass'); await example(); await expect(big).toHaveText('8.18° east'); await expect(answer).toContainText('128°'); await type(page, { 'compass-year': '1985' }); await expect(answer).toContainText('good from 2025');
	await tool(page, 'township'); await example(); await expect(big).toHaveText('LSD 4, in the SW quarter'); await expect(answer).toContainText('Section 13'); await type(page, { 'township-land': 'NE-36-17-20W2' }); await expect(big).toHaveText('The NE quarter'); await type(page, { 'township-land': '04-40-017-20W2' }); await expect(answer).toContainText('1 to 36');
	await tool(page, 'area'); await example(); await expect(big).toHaveText('48 hectares'); await type(page, { 'area-rows': '526000,5588000\n526100,5588000\n526100,5588100\n526000,5588100' }); await expect(big).toHaveText('1 hectare'); await type(page, { 'area-rows': '50, -104\n50, -103.99\n50.01, -103.99\n50.01, -104' }); await expect(answer).toContainText('zone 13');
	await tool(page, 'fit'); await example(); await expect(answer).toContainText('2.121 m wide on the ground'); await expect(answer).not.toContainText('likely wrong'); await type(page, { 'fit-rows': '0 0 500000 5600000\n1000 0 502000 5600000\n1000 1000 502900 5598000\n0 1000 500000 5598000\n500 500 501000 5599000\n250 750 500500 5598500' }); await expect(answer).toContainText('can’t say which'); await type(page, { 'fit-rows': '0 0 500000 5600000\n1000 0 502000 5600000\n1000 1000 502900 5598000\n0 1000 500000 5598000\n500 500 501000 5599000\n250 300 500500 5599400' }); await expect(answer).toContainText('Point 3 is likely wrong');
	await tool(page, 'picture'); await example(); await expect(big).toHaveText('400 MB'); await pick(page, 'picture-way', 'scan'); await example(); await expect(big).toContainText('1.693 m a dot'); await pick(page, 'picture-way', 'drone'); await example(); await expect(big).toContainText('2.74 cm a dot');
	await tool(page, 'classes'); await example(); await expect(big).toHaveText('Natural gaps'); await type(page, { 'classes-rows': '1 2 <0.5' }); await expect(answer).toContainText('use half of it');
	await tool(page, 'exact'); await example(); await expect(big).toHaveText('Within about 560 m'); await type(page, { 'exact-place': '50.445217345, -104.618912345' }); await expect(answer).toContainText('more digits than it deserves');
	await tool(page, 'guess'); await example(); await expect(answer).toContainText('Northing, then easting, UTM zone 13'); await expect(answer).toContainText('It lands in Saskatchewan'); await type(page, { 'guess-text': '50.4452 104.6189' }); await expect(big).toHaveText('Latitude, then longitude, with the minus left off'); await type(page, { 'guess-text': '-11646122 6522500' }); await expect(big).toHaveText('Web Mercator'); await type(page, { 'guess-text': '0 0' }); await expect(answer).toContainText('blank');
	await tool(page, 'check'); await pick(page, 'check-datum', 'no'); await expect(big).toHaveText('Don’t send it yet');
	await tool(page, 'terms'); await type(page, { 'terms-find': 'geoid' }); await expect(answer).toContainText('if it ran under the land');
});
