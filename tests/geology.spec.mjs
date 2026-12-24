// The Geology Guide's tests
import { test, expect } from './.site/tests/kit/common.mjs';
import { load, guideTests, tool, type, pick } from './.site/tests/kit/guide.mjs';

const DOCS = '../docs/geology';
const made = await load(['../../../assets/js/rocks', '../../../assets/js/time', 'earth', 'saskatchewan', 'figures', 'practice', 'explorers', 'lessons'], 'Rocks, Time, Earth, Saskatchewan, Figures, Practice, Explorers, Lessons', DOCS), { Rocks, Time, Earth, Saskatchewan } = made;
const TOOLS = ['time', 'date', 'layers', 'grain', 'plates', 'quake', 'flow'];
guideTests({ name: 'Geology Guide', docs: DOCS, made, tools: TOOLS, examples: TOOLS.filter(name => name !== 'layers') });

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
