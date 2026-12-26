// The Geology Guide's tests
import { test, expect } from './.site/tests/kit/common.mjs';
import { load, guideTests, tool, type, pick } from './.site/tests/kit/guide.mjs';

const DOCS = '../docs/geology';
const made = await load(['../../../assets/js/rocks', '../../../assets/js/time', 'earth', 'saskatchewan', 'canada', 'events', 'sums', 'facts', 'figures', 'practice', 'explorers', 'lessons'], 'Rocks, Time, Earth, Saskatchewan, Canada, Events, Sums, Facts, Figures, Practice, Explorers, Lessons', DOCS), { Rocks, Time, Earth, Saskatchewan, Canada, Events, Sums, Facts } = made;
const TOOLS = ['time', 'date', 'rate', 'layers', 'canada', 'events', 'rock', 'grain', 'plates', 'latitude', 'heat', 'float', 'quake', 'moment', 'chance', 'waves', 'eruption', 'slope', 'impact', 'thickness', 'flow', 'terms'];
guideTests({ name: 'Geology Guide', docs: DOCS, made, tools: TOOLS, examples: TOOLS.filter(name => !['layers', 'canada', 'events', 'terms'].includes(name)) });

test('time has no holes or overlaps, and every event is in order', () => {
	for (const list of [Time.EONS, Time.ERAS, Time.PERIODS]) list.forEach(({ from, to, name }, i) => { expect(from, name).toBeGreaterThan(to); if (i) expect(from, name).toBe(list[i - 1].to); });
	const all = [...Time.EVENTS].map(({ at }) => at); expect(all).toEqual([...all].sort((a, b) => b - a));
	expect(Time.where(66)).toMatchObject({ era: 'Cenozoic', period: 'Paleogene' }); expect(Time.where(66.1).period).toBe('Cretaceous'); expect(Time.where(385).period).toBe('Devonian'); expect(Time.where(0)).toMatchObject({ period: 'Quaternary', epoch: 'Holocene' }); expect(Time.where(4567).eon).toBe('Hadean');
	expect(Time.day(4567)).toBe('January 1'); expect(Time.day(66)).toBe('December 26'); expect(Time.day(0.3)).toContain('35 minutes before midnight');
});

// The decay constants of Steiger and Jäger (1977), which the half-lives come from, and the Acasta gneiss at 4.03 billion years
test('dating agrees with the published decay constants', () => {
	const by = rate => at => Math.exp(rate * at) - 1;
	for (const [id, rate] of [['uranium', 1.55125e-4], ['uranium-235', 9.8485e-4], ['rubidium', 1.3972e-5], ['samarium', 6.54e-6], ['rhenium', 1.666e-5]]) for (const at of [300, 1800, 4030]) expect(Time.age(id, by(rate)(at)) / at, `${id} at ${at}`).toBeCloseTo(1, 2);
	expect(Time.age('potassium', 0.581 / 5.543 * by(5.543e-4)(1800)) / 1800).toBeCloseTo(1, 2);
	for (const { id } of Time.CLOCKS) expect(Time.age(id, Time.ratio(id, 0.04)), id).toBeCloseTo(0.04, 9);
	expect(Time.age('uranium', 1)).toBeCloseTo(4468, 6);
});

test('by hand: plates, quakes, floating, grains and water', () => {
	expect(Earth.drift(1e6, 1)).toBeCloseTo(10, 9); expect(Earth.energy(2)).toBeCloseTo(1000, 6); expect(Earth.energy(1)).toBeCloseTo(31.62, 2); expect(Earth.shaking(2)).toBe(100);
	expect(Earth.away(10)).toBeCloseTo(84, 6); expect(Earth.wait(84)).toBeCloseTo(10, 6);
	expect(Earth.root(1)).toBeCloseTo(5.6, 9); expect(Earth.pressed(3)).toBeCloseTo(0.8336, 3);
	expect(Earth.grain(0.3).name).toBe('Medium sand'); expect(Earth.grain(0.05).name).toBe('Silt'); expect(Earth.grain(0.003).name).toBe('Clay'); expect(Earth.grain(64).name).toBe('Cobbles'); expect(Earth.phi(0.25)).toBe(2); expect(Earth.fromPhi(-6)).toBe(64);
	expect(Earth.thickness(200, 30)).toBeCloseTo(100, 9); expect(Earth.outcrop(100, 30)).toBeCloseTo(200, 9);
	expect(Earth.flow(1e-4, 0.01, 0.25).through).toBeCloseTo(1e-6, 12); expect(Earth.flow(1e-4, 0.01, 0.25).speed).toBeCloseTo(4e-6, 12);
	for (const silica of [40, 45, 53, 60, 66, 70, 76]) expect(Earth.mix(silica).reduce((sum, { share }) => sum + share, 0), String(silica)).toBeCloseTo(100, 6);
	expect(Earth.inside(1).shell.name).toBe('Crust'); expect(Earth.inside(5150).squeeze).toBe(329); expect(Earth.inside(6371).density).toBe(13.09);
});

test('Saskatchewan’s layers go from young to old', () => {
	const age = name => [...Time.EPOCHS, ...Time.PERIODS].find(one => one.name === name)?.from ?? 5000, ages = Saskatchewan.LAYERS.map(({ period }) => age(period));
	expect(ages).toEqual([...ages].sort((a, b) => a - b)); expect(Saskatchewan.LAYERS.every(({ rock }) => Rocks.NAMES[rock])).toBe(true);
	const at = id => Saskatchewan.LAYERS.findIndex(one => one.id === id); expect(at('prairie')).toBe(at('dawson') + 1); expect(at('winnipegosis')).toBe(at('prairie') + 1); expect(at('shield')).toBe(Saskatchewan.LAYERS.length - 1);
});

test('the tools give the right answers, and say what’s wrong', async ({ page }) => {
	await page.goto('./');
	const result = page.locator('#tool-answer .result').first(), answer = page.locator('#tool-answer');
	await tool(page, 'time');
	await type(page, { 'time-at': 385 }); await expect(result).toHaveText('Devonian'); await expect(answer).toContainText('The potash sea');
	await type(page, { 'time-at': 5000 }); await expect(answer).toContainText('4,567 million years old');
	await type(page, { 'time-at': '' }); await page.selectOption('#box-time-name', 'Cretaceous'); await expect(answer).toContainText('143.1 to 66 million years ago'); await expect(answer).toContainText('The asteroid');
	await tool(page, 'date');
	await type(page, { 'date-ratio': 1 }); await expect(result).toHaveText('4.468 billion years'); await type(page, { 'date-ratio': 3 }); await expect(answer).toContainText('older than the Earth');
	await page.selectOption('#box-date-clock', 'carbon'); await type(page, { 'date-left': 50 }); await expect(result).toHaveText('5,700 years'); await type(page, { 'date-left': '', 'date-age': 11400 }); await expect(result).toHaveText('25% left');
	await tool(page, 'layers');
	await page.selectOption('#box-layer', 'dawson'); await expect(result).toHaveText('Dawson Bay'); await expect(answer).toContainText('Below itPrairie Evaporite');
	await tool(page, 'grain');
	await type(page, { 'grain-size': 0.3 }); await expect(result).toHaveText('Medium sand'); await type(page, { 'grain-size': '', 'grain-phi': -5 }); await expect(result).toHaveText('Pebbles'); await expect(answer).toContainText('32 mm');
	await tool(page, 'plates');
	await type(page, { 'plates-years': 5, 'plates-km': 350 }); await expect(result).toHaveText('7 cm a year'); await type(page, { 'plates-speed': 7 }); await expect(answer).toContainText('Type two of the three');
	await tool(page, 'quake');
	await type(page, { 'quake-one': 7, 'quake-two': 5 }); await expect(result).toHaveText('1,000 times the energy');
	await pick(page, 'quake-kind', 'far'); await type(page, { 'quake-wait': 10 }); await expect(result).toHaveText('84 km away');
	await tool(page, 'flow');
	await type(page, { 'flow-drop': 10, 'flow-along': 1000 }); await expect(answer).toContainText('a year');
	await page.selectOption('#box-flow-ground', 'own'); await type(page, { 'flow-ease': 10, 'flow-pores': 25 }); await expect(result).toHaveText('40 cm a day');
});

test('by hand: heat, isostasy, magnitude, waves, chance, slopes and craters', () => {
	expect(Sums.heatAt(3, 25, 5)).toBe(80); expect(Sums.depthOf(80, 25, 5)).toBe(3); expect(Sums.heatFlow(25, 2.6)).toBeCloseTo(65, 9);
	expect(Sums.root(1, 2.8, 3.3)).toBeCloseTo(Earth.root(1), 9); expect(Sums.lowered(1, 2.8, 3.3)).toBeCloseTo(0.1515, 4);
	expect(Sums.magnitude(Sums.ofMagnitude(7.8))).toBeCloseTo(7.8, 9); expect(Sums.magnitude(1.12e23)).toBeCloseTo(9.3, 1);  // Alaska 1964 to Sumatra 2004 are 9.1 to 9.3
	expect(Sums.waveSpeed(4000) * 3.6).toBeCloseTo(713, 0); expect(Sums.shoaled(1, 1600, 100)).toBeCloseTo(2, 9);
	expect(Sums.chance(50, 2475)).toBeCloseTo(0.02, 3); expect(Sums.chance(30, 100)).toBeCloseTo(0.259, 3);
	expect(Sums.safety({ cohesion: 0, friction: 30, weight: 20, deep: 3, slope: 30, wet: 0 })).toBeCloseTo(1, 9); expect(Sums.safety({ cohesion: 0, friction: 30, weight: 19.62, deep: 3, slope: 30, wet: 1 })).toBeCloseTo(0.5, 9);
	expect(Sums.tiltAt(45)).toBeCloseTo(63.43, 2); expect(Sums.latitudeOf(Sums.tiltAt(-32))).toBeCloseTo(-32, 9); expect(Sums.seaDepth(0)).toBe(2500);
	expect([0, 1e-4, 0.05, 1, 10, 150, 2000].map(Sums.explosivity)).toEqual([0, 1, 3, 5, 6, 7, 8]);
	const arizona = Sums.crater({ size: 50, density: 7800, speed: 12800 }), mexico = Sums.crater({ size: 14000, density: 3000, speed: 20000, angle: 60 });  // Meteor Crater, 1.2 km, and Chicxulub, 180
	expect(arizona.isSimple).toBe(true); expect(arizona.wide).toBeGreaterThan(1000); expect(arizona.wide).toBeLessThan(2000); expect(mexico.wide).toBeGreaterThan(130e3); expect(mexico.wide).toBeLessThan(200e3);
});

test('what’s looked up is complete, and in order', () => {
	expect(Canada.REGIONS.length).toBe(7); for (const { id, name, from, to } of Canada.REGIONS) { expect(from, name).toBeGreaterThan(to); expect(Canada.find(id).name).toBe(name); }
	for (const { name, group, means, note } of Facts.TERMS) { expect(Facts.GROUPS, name).toContain(group); expect(means, name).not.toMatch(/\.$/); expect(note, name).toMatch(/[.?)”]$/); }
	expect(new Set(Facts.TERMS.map(({ name }) => name)).size).toBe(Facts.TERMS.length);
	for (const { list, id } of Events.KINDS) { const years = list.map(({ year }) => year); expect(years, id).toEqual([...years].sort((a, b) => a - b)); expect(list.some(({ isCanadian }) => isCanadian) && list.some(({ isCanadian }) => !isCanadian), id).toBe(true); }
	for (const { name, size, note } of Events.ERUPTIONS) { expect(size, name).toBeLessThan(9); expect(note, name).toMatch(/[.]$/); }
	for (const rock of Facts.ROCKS) { const seen = { grain: rock.grain[0], acid: rock.acid[0], hard: rock.hard === 'some' ? '' : rock.hard, colour: rock.colour[0], look: rock.look[0] }; expect(Facts.matches(seen).filter(({ wrong }) => !wrong.length).map(({ name }) => name), rock.name).toContain(rock.name); }
});

test('the newer tools give the right answers, and say what’s wrong', async ({ page }) => {
	await page.goto('./');
	const result = page.locator('#tool-answer .result').first(), answer = page.locator('#tool-answer');
	await tool(page, 'rate'); await type(page, { 'rate-metres': 200, 'rate-years': 10 }); await expect(result).toHaveText('20 mm in 1,000 years');
	await tool(page, 'canada'); await expect(result).toHaveText('Canadian Shield'); await page.selectOption('#box-canada-region', 'margin'); await expect(answer).toContainText('Hibernia'); await page.selectOption('#box-canada-kind', 'crater'); await expect(answer).toContainText('Viewfield');
	await tool(page, 'events'); await expect(answer.locator('h3').first()).toHaveText('Venezuela, 2026'); await page.selectOption('#box-events-where', 'canada'); await page.selectOption('#box-events-order', 'size'); await expect(answer.locator('h3').first()).toHaveText('Cascadia, 1700'); await expect(answer).not.toContainText('Chile');
	await tool(page, 'rock'); await page.selectOption('#box-rock-grain', 'coarse'); await page.selectOption('#box-rock-look', 'stripes'); await page.selectOption('#box-rock-acid', 'none'); await expect(result).toHaveText('Gneiss');
	await tool(page, 'latitude'); await type(page, { 'latitude-tilt': 45 }); await expect(result).toHaveText('26.6° north'); await type(page, { 'latitude-tilt': '-45' }); await expect(result).toHaveText('26.6° south'); await type(page, { 'latitude-tilt': 95 }); await expect(answer).toContainText('−90 to 90°');
	await tool(page, 'heat'); await type(page, { 'heat-rate': 35, 'heat-depth': '3,500' }); await expect(result).toHaveText('128 °C'); await type(page, { 'heat-depth': '', 'heat-want': 110 }); await expect(result).toHaveText('3,000 m');
	await tool(page, 'float'); await type(page, { 'float-size': 4 }); await expect(result).toHaveText('22.4 km of root'); await page.selectOption('#box-float-kind', 'ice'); await type(page, { 'float-size': 3 }); await expect(result).toHaveText('Pressed down 834 m');
	await tool(page, 'moment'); await type(page, { 'moment-long': 100, 'moment-deep': 15, 'moment-slip': 2 }); await expect(result).toHaveText('Magnitude 7.2');
	await tool(page, 'chance'); await type(page, { 'chance-every': 500, 'chance-years': 50 }); await expect(result).toHaveText('9.52%');
	await tool(page, 'waves'); await type(page, { 'waves-deep': 4000, 'waves-km': 7500 }); await expect(result).toHaveText('10.5 hours');
	await tool(page, 'eruption'); await type(page, { 'eruption-volume': 10 }); await expect(result).toHaveText('VEI 6'); await expect(answer).toContainText('Pinatubo');
	await tool(page, 'slope'); await type(page, { 'slope-angle': 9, 'slope-deep': 6, 'slope-wet': 80 }); await page.selectOption('#box-slope-soil', 'shale'); await expect(answer).toContainText('It fails');
	await tool(page, 'impact'); await type(page, { 'impact-size': 100, 'impact-speed': 5 }); await expect(answer).toContainText('slower than 11');
	await tool(page, 'thickness'); await type(page, { 'thickness-wide': 300, 'thickness-dip': 30 }); await expect(result).toHaveText('150 m thick'); await page.selectOption('#box-thickness-kind', 'section'); await type(page, { 'thickness-dip': 1, 'thickness-times': 50 }); await expect(result).toHaveText('Looks like 41.1°');
	await tool(page, 'terms'); await page.fill('#box-terms-find', 'lahar'); await expect(answer.locator('h3').first()).toHaveText('Lahar');
});
