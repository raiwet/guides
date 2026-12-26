// The Deposit Guide's tests
import { test, expect } from './.site/tests/kit/common.mjs';
import { load, guideTests, tab, tool, type } from './.site/tests/kit/guide.mjs';

const DOCS = '../docs/deposit', TOOLS = ['deposits', 'commodities', 'which', 'compare', 'metal', 'kinds', 'near', 'alteration', 'textures', 'next', 'size', 'rank', 'written', 'blanket', 'brine', 'helium', 'diamonds', 'when', 'home', 'cases', 'terms'];
const made = await load(['../../../assets/js/cases', 'places', 'deposits', 'sums', 'facts', 'sections', 'figures', 'practice', 'explorers', 'lessons'], 'Deposits, Sums, Facts, Sections, Figures, Practice, Explorers, Lessons', DOCS), { Deposits, Sums, Facts, Sections, Figures } = made;
guideTests({ name: 'Deposit Guide', docs: DOCS, made, tools: TOOLS, examples: ['size', 'rank', 'blanket', 'brine', 'helium', 'diamonds'] });
const { DEPOSITS, COMMODITIES } = Deposits;
const names = (list, how = {}) => Deposits.match(list).slice(0, how.most ?? 1).map(({ deposit }) => deposit.id);

test('every deposit is filled in, drawn, and linked to things that exist', () => {
	expect(new Set(DEPOSITS.map(({ id }) => id)).size).toBe(DEPOSITS.length);
	expect(Object.keys(Sections).sort()).toEqual(DEPOSITS.map(({ id }) => id).sort());
	for (const deposit of DEPOSITS) {
		const { id, family, main, also, alike, clues, rest, look, minerals } = deposit;
		for (const part of ['name', 'what', 'how', 'size', 'grade', 'rocks', 'shape', 'alteration', 'trap', 'survey', 'places']) expect(deposit[part], `${id} ${part}`).toMatch(/^\S.{4,}/s);
		expect(Deposits.FAMILIES[family], id).toBeTruthy();
		for (const metal of [...main, ...also]) expect(Deposits.nameOf(metal), `${id}: ${metal}`).toBeTruthy();
		for (const other of alike) { expect(Deposits.find(other), `${id}: ${other}`).toBeTruthy(); expect(other).not.toBe(id); expect(Deposits.apart(deposit, Deposits.find(other)).length, `${id} and ${other}`).toBeGreaterThan(0); expect(Deposits.apart(Deposits.find(other), deposit).length, `${other} and ${id}`).toBeGreaterThan(0); }
		for (const clue of [...clues, ...rest]) expect(Deposits.nameOfClue[clue], `${id}: ${clue}`).toBeTruthy();
		expect(new Set([...clues, ...rest]).size, id).toBe(clues.length + rest.length);
		expect(look.length, id).toBe(3); expect(minerals.length, id).toBeGreaterThan(3);
		expect(Figures.section({ id })).not.toMatch(/NaN|undefined|Infinity/);
	}
	// Every clue is used, and every commodity comes from somewhere
	for (const clue of Object.keys(Deposits.nameOfClue)) expect(DEPOSITS.some(({ clues, rest }) => clues.includes(clue) || rest.includes(clue)), clue).toBe(true);
	for (const { id } of COMMODITIES) { const { main, also } = Deposits.sourcesOf(id); expect(main.length + also.length, id).toBeGreaterThan(0); }
});

test('its own clues lead to each deposit, and textbook cases come out right', () => {
	for (const { id, clues } of DEPOSITS) { const [first, second] = Deposits.match(clues); expect(first.deposit.id).toBe(id); expect(first.score - second.score, `${id} against ${second.deposit.id}`).toBeGreaterThanOrEqual(2); }
	for (const [clues, wanted] of [['seavolcanic massive chlorite zinc copper', 'vms'], ['sandstone unconformity graphite uranium clay', 'unconformity'], ['sandstone uranium redbeds', 'rollfront'], ['limestone breccia zinc lead dolomite', 'mvt'], ['blackshale layers zinc lead barite', 'sedex'], ['greenstone veins carbonate gold arsenic', 'orogenic'], ['arcvolcanic veins banded silver gold', 'epithermal'], ['limestone skarn tungsten granite', 'skarn'], ['granite stockwork copper molybdenum', 'porphyry'], ['ultramafic massive nickel copper', 'magmaticnickel'], ['pegmatite lithium', 'pegmatite'], ['pipe indicator', 'kimberlite'], ['salt layers potash', 'potash']]) expect(names(clues.split(' ')), clues).toEqual([wanted]);
	expect(Deposits.match([])).toEqual([]);
});

// From the sources in the README
test('typical sizes and grades agree with the published ones', () => {
	for (const [id, part, wanted] of [['porphyry', 'size', '240 Mt'], ['porphyry', 'grade', '0.44%'], ['sedex', 'size', '60 Mt'], ['sedex', 'grade', '48 g/t'], ['pegmatite', 'size', '21 Mt'], ['pegmatite', 'grade', '1.1% Li\u2082O'], ['mvt', 'grade', '5 to 10%'], ['potash', 'grade', '15 to 30% K\u2082O'], ['unconformity', 'grade', '0.3 to 3%'], ['rollfront', 'grade', '0.1 to 0.2%'], ['silverlead', 'grade', '300 to 900 g/t'], ['carlin', 'grade', '1 to 10 g/t'], ['redbed', 'grade', '1 to 5%']]) expect(Deposits.find(id)[part], id).toContain(wanted);
	const crust = id => Deposits.commodityOf(id).crust;
	expect([crust('copper'), crust('zinc'), crust('nickel'), crust('uranium'), crust('gold')]).toEqual([28, 67, 47, 2.7, 0.0015]);
	expect(Deposits.commodityOf('gold').sold[1]).toBeCloseTo(1e6 / 31.1034768, 2);
	expect(Deposits.commodityOf('copper').sold[1]).toBeCloseTo(1 / 0.00045359237, 2);
});

test('a sketch with its words hidden doesn\u2019t give the answer away', () => {
	for (const { id, name } of DEPOSITS) { const made = Figures.section({ id, quiet: true }); expect(made).not.toContain('<text'); expect(made).not.toContain(name); }
});

test('the facts are filled in, and link to things that exist', () => {
	const WEIGHTS = { U: 238.03, O: 15.999, Li: 6.94, K: 39.098, Cl: 35.45, P: 30.974, W: 183.84, Nb: 92.906, Ta: 180.95, Ti: 47.867, Fe: 55.845, Cr: 51.996, Al: 26.982, V: 50.942, C: 12.011 }, weigh = text => [...text.matchAll(/([A-Z][a-z]?)(\d*)/g)].reduce((sum, [, element, count]) => sum + WEIGHTS[element] * (Number(count) || 1), 0);
	for (const { forms } of Facts.WRITTEN) for (const [form, share] of forms.slice(1)) {
		const plain = form.replace(/ .*/, '').replace(/[₀-₉]/g, digit => String(digit.charCodeAt(0) - 0x2080)); if (/[a-z]{3}|BPL|·/.test(plain)) continue;
		const [, count] = plain.match(new RegExp(`${forms[0][0]}(\\d*)`)); expect(share, form).toBeCloseTo(WEIGHTS[forms[0][0]] * (Number(count) || 1) / weigh(plain), 3);
	}
	for (const id of [...Facts.KINDS, ...Facts.AGES, ...Facts.HALOS, ...Facts.NEXT, ...Facts.HOME].map(({ deposit }) => deposit).concat(Facts.TYPICAL.map(({ id }) => id), Facts.NEAR.flatMap(([one, other]) => [one, other]))) expect(Deposits.find(id), id).toBeTruthy();
	for (const { name, group, means, note } of Facts.TERMS) { expect(Facts.GROUPS, name).toContain(group); expect(means, name).not.toMatch(/\.$/); expect(note, name).toMatch(/[.?)”]$/); }
	expect(new Set(Facts.TERMS.map(({ name }) => name)).size).toBe(Facts.TERMS.length);
	for (const { size, grade } of Facts.TYPICAL) { expect(size[0]).toBeLessThan(size[1]); expect(grade[0]).toBeLessThan(grade[1]); }
	expect(Sums.helium({ uranium: 3, thorium: 12, years: 1000 })).toBeCloseTo(1.9e6, -5);
	expect(Sums.brine(1000, 100)).toBeCloseTo(36.5, 6); expect(Sums.ounces(1)).toBeCloseTo(32150.75, 1);
});

// ── The page ─────────────────────────────────
const tick = (page, clue) => page.evaluate(clue => { document.querySelector(`[name="clue"][value="${clue}"]`).closest('details').open = true; }, clue).then(() => page.click(`label:has([name="clue"][value="${clue}"])`));

test('a lesson: play, check yourself, and it\u2019s remembered', async ({ page }) => {
	await page.goto('./');
	await page.locator('.lesson-row', { hasText: 'What makes a deposit' }).click();
	await expect(page.locator('.explorer-words')).toContainText('180 times richer');
	await page.locator('.explorer label', { hasText: 'Gold' }).click();
	await expect(page.locator('.explorer-words')).toContainText('1,300 times richer');
	await page.locator('#lesson .answer-choice', { hasText: 'iron-rich rock' }).click();
	await expect(page.locator('#lesson .answer')).toContainText('Yes.');
	await page.reload();
	await expect(page.locator('.lesson-title')).toHaveText('What makes a deposit');
	await page.click('text=All lessons');
	await expect(page.locator('.lesson-done')).toHaveCount(1);
});

test('deposits and commodities link to each other, and to the minerals', async ({ page }) => {
	const title = page.locator('#tool-answer h2');
	await page.goto('./');
	await tool(page, 'deposits');
	await expect(title).toHaveText('Orogenic gold');
	await page.selectOption('#box-deposit', 'vms');
	await expect(title).toHaveText('Volcanic massive sulphide');
	await expect(page.locator('#tool-answer .figure svg')).toBeVisible();
	await expect(page.locator('#tool-answer a', { hasText: 'Sphalerite' })).toHaveAttribute('href', '/mineral-identifier/?mineral=sphalerite');
	await page.locator('#tool-answer .go', { hasText: 'Zinc' }).click();
	await expect(title).toHaveText('Zinc (Zn)');
	await page.locator('#tool-answer .link', { hasText: 'Mississippi Valley' }).click();
	await expect(title).toHaveText('Mississippi Valley zinc-lead');
	await expect(page.locator('#box-deposit')).toHaveValue('mvt');
	await page.locator('#tool-answer .link', { hasText: 'Sediment-hosted' }).click();
	await expect(page.locator('#tool-answer .compare-line').first()).toContainText('black shale');
	await page.reload();
	await expect(page.locator('#box-other')).toHaveValue('sedex');
});

test('every page opens', async ({ page }) => {
	await page.goto('./');
	await tool(page, 'deposits');
	for (const { id, name } of DEPOSITS) { await page.selectOption('#box-deposit', id); await expect(page.locator('#tool-answer h2')).toHaveText(name); expect(await page.locator('#tool-answer').textContent()).not.toMatch(/undefined|NaN|\.\./); }
	await tool(page, 'commodities');
	for (const { id, name } of COMMODITIES) { await page.selectOption('#box-commodity', id); await expect(page.locator('#tool-answer h2')).toContainText(name); expect(await page.locator('#tool-answer').textContent()).not.toMatch(/undefined|NaN/); }
});

test('working it out from clues', async ({ page }) => {
	await page.goto('./');
	await tool(page, 'which');
	const answer = page.locator('#tool-answer');
	await expect(answer).toContainText('Tick a few clues');
	for (const clue of ['sandstone', 'uranium']) await tick(page, clue);
	await expect(answer.locator('.result')).toHaveText('Not clear yet');
	await expect(answer).toContainText('To tell them apart');
	for (const clue of ['graphite', 'unconformity']) await tick(page, clue);
	await expect(answer.locator('.result')).toHaveText('Unconformity uranium');
	await expect(answer).toContainText('Doesn\u2019t explain');
	await page.reload();
	await expect(answer.locator('.result')).toHaveText('Unconformity uranium');
	await page.setViewportSize({ width: 375, height: 700 });
	await expect(page.locator('#see-fits')).toHaveText('Unconformity uranium');
	await expect(page.locator('#see-fits')).toBeInViewport();
	await page.click('#see-fits');
	await expect(answer.locator('.result')).toBeInViewport();
	await page.click('#clear-clues');
	await expect(answer).toContainText('Tick a few clues');
	await tick(page, 'heavysand'); await tick(page, 'brine');
	await expect(answer).not.toContainText('undefined');
});

test('the metal in a deposit', async ({ page }) => {
	await page.goto('./');
	await tool(page, 'metal');
	const result = page.locator('#tool-answer .result');
	await page.fill('#box-tonnes', '5'); await page.fill('#box-grade', '2');
	await expect(result).toHaveText('322,000 ounces');  // 10 million g / 31.1035 = 321,507
	await page.selectOption('#box-metal', 'copper');
	await expect(page.locator('label[for="box-grade"]')).toHaveText('Grade, %');
	await expect(result).toHaveText('220 million pounds');  // 100,000 t × 2,204.6
	await expect(page.locator('#tool-answer .figure')).toBeVisible();
	await page.fill('#box-grade', '120');
	await expect(page.locator('#tool-answer')).toContainText('over 100%');
	await page.fill('#box-grade', 'x');
	await expect(page.locator('#tool-answer')).toContainText('above zero');
});

test('links open a page', async ({ page }) => {
	const title = page.locator('#tool-answer h2');
	await page.goto('./?deposit=unconformity'); await expect(title).toHaveText('Unconformity uranium'); await expect(title).toBeVisible();
	await expect(page).toHaveURL(/guides\/deposit\/$/);
	await page.goto('./?deposit=Massive-sulphide'); await expect(title).toHaveText('Volcanic massive sulphide');
	await page.goto('./?commodity=Rare-Earths'); await expect(title).toHaveText('Rare earths (REE)');
	await page.goto('./?deposit=%3Cimg%20src=x%3E'); await expect(page.locator('#tool-names')).toHaveCount(1);
});

test('on a phone, no deposit is wider than the screen', async ({ page }) => {
	await page.setViewportSize({ width: 360, height: 740 });
	await page.goto('./');
	const wide = () => page.evaluate(() => document.documentElement.scrollWidth);
	for (const [name, box, all] of [['deposits', 'deposit', DEPOSITS.map(({ id }) => id)], ['kinds', 'family', Facts.KINDS.map(({ id }) => id)], ['near', 'found', DEPOSITS.map(({ id }) => id)], ['textures', 'texture', Facts.TEXTURES.map(({ name }) => name)], ['next', 'drilled', [...new Set(Facts.NEXT.map(({ deposit }) => deposit))]], ['home', 'home-name', Facts.HOME.map(({ name }) => name)], ['when', 'when-name', Facts.AGES.map(({ name }) => name)]]) {
		await tool(page, name);
		for (const value of all) { await page.selectOption(`#box-${box}`, value); expect(await wide(), value).toBeLessThanOrEqual(360); expect(await page.locator('#tool-answer').textContent(), value).not.toMatch(/undefined|NaN|\.\.|\?\./); }
	}
});

test('the number tools agree with sums done by hand', async ({ page }) => {
	await page.goto('./');
	const result = page.locator('#tool-answer .result').first(), answer = page.locator('#tool-answer');
	await tool(page, 'size');
	await type(page, { 'size-long': '1,000', 'size-deep': 100, 'size-thick': 10, 'size-density': 4, 'size-full': 50, 'size-grade': 10 });
	await expect(result).toHaveText('2 Mt'); await expect(answer).toContainText('200,000 tonnes of copper and zinc');
	await page.selectOption('#box-size-kind', 'orogenic');
	await expect(page.locator('label[for="box-size-grade"]')).toHaveText('Grade, g/t'); await expect(answer).toContainText('643,000 ounces of gold');  // 20 million g / 31.1035
	await type(page, { 'size-density': 40 }); await expect(answer).toContainText('No ore is that heavy');
	await tool(page, 'written');
	await type(page, { 'written-grade': 1 }); await expect(result).toHaveText('0.848% U');
	await page.selectOption('#box-written-metal', 'lithium'); await expect(result).toHaveText('0.465% Li'); await expect(answer).toContainText('2.47%');
	await tool(page, 'brine');
	await type(page, { 'brine-flow': '1,000', 'brine-lithium': 100, 'brine-got': 100 }); await expect(result).toHaveText('194 tonnes of lithium carbonate a year');  // 36.5 t of lithium × 5.323
	await tool(page, 'rank');
	await page.fill('#box-rank-rows', 'Big one 100 0.5\nRich one 10 4\nnonsense'); await expect(result).toHaveText('Big one holds the most'); await expect(answer).toContainText('nonsense');
	await tool(page, 'blanket');
	await type(page, { 'blanket-fresh': 0.4, 'blanket-top': 0, 'blanket-cap': 50, 'blanket-layer': 50 }); await expect(result).toHaveText('About 0.8% copper');
	await tool(page, 'diamonds');
	await type(page, { 'diamonds-carats': 50, 'diamonds-price': 100 }); await expect(result).toHaveText('$50 in a tonne');
	await tool(page, 'alteration');
	await expect(answer).toContainText('Tick a mineral');
	for (const mineral of ['Alunite', 'Spongy quartz']) await page.click(`label:has([value="${mineral}"])`);
	await expect(result).toHaveText('Very acid clay');
	await tool(page, 'terms'); await page.fill('#box-term-find', 'gossan'); await expect(answer.locator('h3').first()).toHaveText('Gossan');
});

test('notable places can be looked up', async ({ page }) => {
	await page.goto('./'); await tool(page, 'cases');
	const answer = page.locator('#tool-answer'); await expect(answer.locator('.case')).toHaveCount(32);
	await page.selectOption('#box-cases-region', 'Canada'); await expect(answer.locator('.case')).toHaveCount(19);
	await page.selectOption('#box-cases-region', ''); await page.fill('#box-cases-find', 'Sudbury'); await expect(answer.locator('h3').first()).toHaveText('Sudbury');
	await page.fill('#box-cases-find', 'zzz'); await expect(answer).toContainText('No place here matches');
});
