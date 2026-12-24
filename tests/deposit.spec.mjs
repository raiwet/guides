// The Deposit Guide's tests
import fs from 'node:fs/promises';
import vm from 'node:vm';
import { test, expect, toolTests } from './.site/tests/kit/common.mjs';

toolTests({ name: 'Deposit Guide', docs: '../docs/deposit' });

const script = name => fs.readFile(`../docs/deposit/assets/js/${name}.js`, 'utf8');
const NAMES = ['deposits', 'sections', 'figures', 'practice', 'explorers', 'lessons'];
const { Deposits, Sections, Figures, Practice, Explorers, Lessons } = vm.runInNewContext(`${(await Promise.all(NAMES.map(script))).join('\n')}; ({ Deposits, Sections, Figures, Practice, Explorers, Lessons })`);
const { DEPOSITS, COMMODITIES } = Deposits;
const dice = seed => () => (seed = seed * 48271 % 2147483647) / 2147483647;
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

// ── The lessons and problems ─────────────────
test('every problem has one right answer, different wrong ones, and a reason for each', () => {
	const random = dice(5);
	for (const kind of Practice.KINDS) {
		expect(Lessons.find(kind.lesson)?.practice.includes(kind.id), kind.id).toBe(true);
		for (let i = 0; i < 250; i++) {
			const { ask, choices, worked, figure, after } = kind.make(random);
			expect(choices.filter(({ right }) => right).length, kind.id).toBe(1);
			expect(choices.length, kind.id).toBeGreaterThan(2);
			expect(new Set(choices.map(({ text }) => text)).size, `${kind.id}: ${ask}`).toBe(choices.length);
			for (const { right, why } of choices) if (!right) expect(why.length, kind.id).toBeGreaterThan(10);
			for (const drawing of [figure, after].filter(Boolean)) { const [name] = Object.keys(drawing); expect(Figures[name](drawing[name])).not.toMatch(/NaN|undefined|Infinity/); }
			expect(ask + worked + JSON.stringify(choices)).not.toMatch(/NaN|undefined|null|: \./);
		}
	}
});

test('every lesson is complete, and what you play with never breaks', () => {
	for (const { id, parts, check, practice } of Lessons.LIST) {
		expect(check.choices.filter(([, right]) => right).length, id).toBe(1);
		for (const kind of practice) expect(Practice.KINDS.some(({ id }) => id === kind), kind).toBe(true);
		for (const { explore, start } of parts.filter(part => part.explore)) {
			const { controls, show } = Explorers[explore], ends = controls.map(({ options, from, to, step }) => options ? options.map(([value]) => value) : Array.from({ length: Math.round((to - from) / step) + 1 }, (_, i) => from + i * step));
			for (const values of ends.reduce((all, list, i) => all.flatMap(values => list.map(value => ({ ...values, [controls[i].id]: value }))), [start])) {
				const { figures, words } = show(values);
				expect(words, `${id} ${JSON.stringify(values)}`).not.toMatch(/NaN|undefined|Infinity/);
				for (const drawing of figures) { const [name] = Object.keys(drawing); expect(Figures[name](drawing[name]), `${id} ${JSON.stringify(values)}`).not.toMatch(/NaN|undefined|Infinity/); }
			}
		}
	}
});

test('a sketch with its words hidden doesn\u2019t give the answer away', () => {
	for (const { id, name } of DEPOSITS) { const made = Figures.section({ id, quiet: true }); expect(made).not.toContain('<text'); expect(made).not.toContain(name); }
});

// ── The page ─────────────────────────────────
const tab = (page, name) => page.click(`label:has([name="view"][value="${name}"])`);
const tool = async (page, name) => { await tab(page, 'tools'); await page.click(`label:has([name="tool"][value="${name}"])`); };
const tick = (page, clue) => page.evaluate(clue => { document.querySelector(`[name="clue"][value="${clue}"]`).closest('details').open = true; }, clue).then(() => page.click(`label:has([name="clue"][value="${clue}"])`));
const TOOLS = ['deposits', 'commodities', 'which', 'compare', 'metal'];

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
	for (const name of TOOLS) { await tool(page, name); expect(await wide(), name).toBeLessThanOrEqual(360); }
	await tool(page, 'deposits');
	for (const { id } of DEPOSITS) { await page.selectOption('#box-deposit', id); expect(await wide(), id).toBeLessThanOrEqual(360); }
});
