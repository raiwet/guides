// The Weather and Climate Guide's tests. The answers to match are Environment Canada's tables, MetPy, and the sources in about/weather.md
import { test, expect } from './.site/tests/kit/common.mjs';
import { load, guideTests, tool, type, pick } from './.site/tests/kit/guide.mjs';

const DOCS = '../docs/weather';
const made = await load(['air', 'skies', 'figures', 'practice', 'explorers', 'lessons'], 'Air, Skies, Figures, Practice, Explorers, Lessons', DOCS), { Air, Skies } = made;
const TOOLS = ['feels', 'damp', 'clouds', 'which', 'house', 'pressure', 'wind', 'isobars', 'chinook', 'storms', 'thunder', 'hail', 'tornado', 'snow', 'rain', 'frost', 'degrees', 'normals', 'chance', 'decide', 'score', 'metar', 'safe', 'terms'];
guideTests({ name: 'Weather and Climate Guide', docs: DOCS, made, tools: TOOLS, examples: TOOLS.filter(name => !['which', 'normals', 'safe', 'terms'].includes(name)) });

test('how it feels matches Environment Canada’s tables', () => {
	for (const [temp, wind, feels] of [[0, 35, -7], [-10, 35, -20], [-20, 35, -33], [-25, 35, -40], [-40, 35, -60], [-10, 50, -22], [-30, 50, -49], [0, 40, -7], [-35, 40, -54]]) expect(Math.round(Air.chill(temp, wind)), `${temp}, ${wind}`).toBe(feels);
	expect([-5, -20, -30, -43, -50, -60].map(Air.freezes)).toEqual([null, [30, null], [10, 30], [5, 10], [2, 5], [0, 2]]); expect(Math.round(Air.humidex(30, 15))).toBe(34); expect(Math.round(Air.humidex(30, 25))).toBe(42);
});

test('damp and rising air match MetPy', () => {
	expect(Air.dewOf(20, 50)).toBeCloseTo(9.26, 1); expect(Air.wet(20, 20)).toBeCloseTo(100, 9); expect(Air.wetBulb(20, 50)).toBeCloseTo(13.7, 1); expect(Air.most(0)).toBeCloseTo(6.11, 2); expect(Air.grams(20, 20)).toBeCloseTo(17.3, 1);
	const wet = Air.lift({ temp: 30, dew: 20, from: 940 }), dry = Air.lift({ temp: 20, dew: 5, from: 940 }); expect(Math.abs(wet.temp + 0.58)).toBeLessThan(0.15); expect(Math.abs(wet.cloud - 812.3)).toBeLessThan(1.5); expect(Math.abs(dry.temp + 18.95)).toBeLessThan(0.15); expect(Math.abs(dry.cloud - 751.1)).toBeLessThan(1.5);
	expect(Air.over({ temp: 8, dew: -30, foot: 0, top: 2000, end: 0 }).end).toBeCloseTo(8, 6); const over = Air.over({ temp: 8, dew: 5, foot: 0, top: 2800, end: 0 }); expect(over.end).toBeGreaterThan(14); expect(Air.over({ temp: 8, dew: 5, foot: 0, top: 2800, end: 0, share: 0 }).end).toBeCloseTo(8, 0);  // if none of it rains out, it gets nothing for its trouble
});

test('pressure, wind, falling things and chances', () => {
	expect(Air.at(0)).toBeCloseTo(1013.25, 6); expect(Air.at(1500)).toBeCloseTo(845.6, 0); expect(Air.at(5500)).toBeCloseTo(505, 0); expect(Air.height(Air.at(3000))).toBeCloseTo(3000, 6); expect(Air.pushes(100, 15, 1013.25)).toBeCloseTo(472.6, 0); expect([0, 10, 30, 70, 120].map(Air.force)).toEqual([0, 2, 5, 8, 12]);
	expect(Air.blows({ step: 4, apart: 300, lat: 43 })).toBeCloseTo(38, 0); expect([89, 90, 134, 145, 245, 330].map(Air.rating)).toEqual([null, 0, 0, 1, 3, 5]); expect(Air.hail(50).punch / Air.hail(25).punch).toBeCloseTo(16, 6); expect(Air.thunder(30)).toBeCloseTo(10.3, 1); expect(Air.water(20)).toBe(20); expect(Air.water(20, 20)).toBe(10); expect(Air.catches(25, 100)).toBe(2500);
	expect(Air.degrees(26, 12)).toBe(14); expect(Air.degrees(6, -4)).toBe(0); expect(Air.heating(-10, -20)).toBe(33); expect(Air.once(100, 100)).toBeCloseTo(0.634, 3); expect(Air.brier([[100, 1], [0, 0]])).toBe(0); expect(Air.brier([[50, 1], [50, 0]])).toBe(0.25); expect(Air.ready({ chance: 30, cost: 200, loss: 1000 })).toMatchObject({ from: 0.2, isWorth: true, wait: 300 });
	const night = { temp: 11, dew: -4 }; expect(Air.tonight(night)).toBeLessThan(Air.tonight({ ...night, wind: 25 })); expect(Air.tonight(night)).toBeLessThan(Air.tonight({ ...night, cloud: 100 })); expect(Air.tonight(night)).toBeLessThan(Air.tonight({ ...night, dew: 9 }));
});

test('it reads airport reports', () => {
	const snow = Air.report('METAR CYQR 251800Z 30025G38KT 1 1/2SM -SN BLSN BKN012 OVC040 M18/M21 A3002 RMK SC6SC2 SLP210='); expect(snow).toMatchObject({ place: 'CYQR', day: 25, time: '18:00', miles: 1.5, temp: -18, dew: -21, weather: ['light snow', 'blowing snow'], unread: [] }); expect(snow.wind.speed).toBeCloseTo(46.3, 1); expect(snow.wind.gust).toBeCloseTo(70.4, 1); expect(snow.pressure).toBeCloseTo(1016.6, 1); expect(snow.sky.map(({ high }) => Math.round(high))).toEqual([366, 1219]);
	const storm = Air.report('SPECI CYXE 102245Z VRB08KT 3/4SM R09/4000FT/D +TSRAGR FEW008 BKN030CB 19/17 Q1006'); expect(storm).toMatchObject({ miles: 0.75, temp: 19, pressure: 1006, unread: [] }); expect(storm.wind.from).toBeNull(); expect(storm.weather).toEqual(['heavy thunderstorm with rain and hail']); expect(storm.sky[1].tall).toBe(true);
	expect(Air.report('CYPA 010000Z 00000KT 15SM SKC 05/04 A2992 HELLO').unread).toEqual(['HELLO']); expect(Air.report('CYVC 011200Z 27005KT 1/8SM FZFG VV001 M05/M05 A3010').weather).toEqual(['freezing fog']); expect([0, 45, 180, 300, 359].map(Air.point)).toEqual(['north', 'northeast', 'south', 'west-northwest', 'north']);
});

test('the lists hold together', () => {
	const { CLOUDS, TOWNS, MASSES, LOWS, HAZARDS, SCALE, TERMS } = Skies; for (const all of [CLOUDS, TOWNS, MASSES, LOWS, HAZARDS, TERMS]) expect(new Set(all.map(({ id }) => id)).size).toBe(all.length); expect(CLOUDS.length).toBe(10); expect(SCALE.length).toBe(6);
	const YEARS = { regina: [390.1, 104.6], saskatoon: [352.3, 76.6], estevan: [454.9, 110.7], swiftcurrent: [392.5, 119.1], princealbert: [432.3, 111.5], laronge: [513.5, 154.1] };  // the published totals for the year
	for (const one of TOWNS) { for (const all of [one.high, one.low, one.wet, one.snow]) expect(all).toHaveLength(12); const { wet, snow } = Skies.year(one); expect(Math.abs(wet - YEARS[one.id][0]), one.id).toBeLessThan(0.4); expect(Math.abs(snow - YEARS[one.id][1]), one.id).toBeLessThan(0.4); one.high.forEach((high, i) => { expect(high).toBeGreaterThan(one.low[i]); expect(one.warmest).toBeGreaterThan(high); }); }
	expect(TERMS.length).toBeGreaterThan(60); for (const { name, means, note } of TERMS) { expect(means, name).not.toMatch(/\.$/); expect(note, name).toMatch(/[.?)”]$/); }
});

test('the tools answer', async ({ page }) => {
	const answer = page.locator('#tool-answer'), fill = () => page.getByRole('button', { name: 'Fill in an example' }).click(), says = words => expect(answer).toContainText(words); await page.goto('./');
	await tool(page, 'feels'); await fill(); await says('Like −39'); await type(page, { 'feels-temp': '25' }); await page.locator('.flip').first().click(); await expect(page.locator('#box-feels-temp')).toHaveValue('-25'); await says('10 to 30 minutes'); await type(page, { 'feels-temp': '32', 'feels-dew': '20' }); await says('Like 40'); await type(page, { 'feels-temp': '90' }); await says('57 °C');
	await tool(page, 'damp'); await fill(); await says('54% humidity'); await says('water comes out'); await pick(page, 'damp-have', 'share'); await says('Dew point 14.4'); await tool(page, 'clouds'); await fill(); await says('1,750 m up'); await tool(page, 'which'); await page.selectOption('#box-which-shape', 'sheet'); await page.selectOption('#box-which-sun', 'ring'); await says('Cirrostratus'); await page.selectOption('#box-which-shape', 'heap'); await page.selectOption('#box-which-sun', 'gone'); await page.selectOption('#box-which-wet', 'hard'); await says('Cumulonimbus');
	await tool(page, 'house'); await fill(); await says('stay dry'); await type(page, { 'house-share': '60' }); await says('will sweat'); await tool(page, 'pressure'); await fill(); await says('945.6 hPa'); await pick(page, 'pressure-have', 'read'); await says('1,019 hPa at sea level'); await tool(page, 'wind'); await fill(); await says('70 km/h'); await says('Gale'); await tool(page, 'isobars'); await fill(); await says('50 km/h, up high'); await says('south, up high');
	await tool(page, 'chinook'); await fill(); await says('warmer than if it had stayed dry'); await type(page, { 'chinook-top': '500' }); await says('highest of the three'); await tool(page, 'storms'); await fill(); await says('could be severe'); await type(page, { 'storms-dew': '3' }); await says('Not likely'); await tool(page, 'thunder'); await fill(); await says('6.2 km away'); await says('Coming');
	await tool(page, 'hail'); await fill(); await says('90 km/h'); await tool(page, 'tornado'); await fill(); await says('EF3'); await pick(page, 'tornado-have', 'wind'); await says('Oxbow'); await tool(page, 'snow'); await fill(); await says('1.2 tonnes'); await tool(page, 'rain'); await fill(); await says('2,613 litres'); await tool(page, 'frost'); await fill(); await says('likely'); await page.selectOption('#box-frost-cloud', '100'); await says('Not likely');
	await tool(page, 'degrees'); await fill(); await says('62 growing degree days'); await page.selectOption('#box-degrees-from', 'heat'); await says('heating degree days'); await type(page, { 'degrees-list': '24' }); await says('Line 1 needs two numbers'); await tool(page, 'normals'); await says('−9.3 °C'); await type(page, { 'normals-high': '10' }); await says('19 °C warmer than normal'); await tool(page, 'chance'); await fill(); await says('22%'); await tool(page, 'decide'); await fill(); await says('Get ready');
	await tool(page, 'score'); await fill(); await says('0.101'); await type(page, { 'score-list': 'maybe' }); await says('Line 1 needs'); await tool(page, 'metar'); await fill(); await says('Regina, on the 25th at 12:00 p.m.'); await says('blowing snow'); await type(page, { 'metar-text': 'hello there' }); await says('doesn’t look like'); await tool(page, 'safe'); await says('overpass'); await page.selectOption('#box-safe-what', 'blizzard'); await says('stay with the vehicle'); await tool(page, 'terms'); await type(page, { 'terms-find': 'virga' }); await says('dries up');
});
