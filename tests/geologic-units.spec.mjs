// The Geologic Units Guide's tests
import { test, expect } from './.site/tests/kit/common.mjs';
import { load, guideTests, tool, type } from './.site/tests/kit/guide.mjs';

const DOCS = '../docs/geologic-units';
const made = await load(['units', 'figures', 'practice', 'explorers', 'lessons'], 'Units, Figures, Practice, Explorers, Lessons', DOCS), { Units } = made;
const { TERMS, SYSTEMS, SPOTS, readName, choose } = Units, TOOLS = ['reader', 'choose', 'compare', 'spots', 'terms'];
guideTests({ name: 'Geologic Units Guide', docs: DOCS, made, tools: TOOLS, examples: TOOLS });

test('names are read by their last word', () => {
	for (const [name, id] of [['Bakken Formation', 'formation'], ['Mannville Group', 'group'], ['Athabasca Supergroup', 'supergroup'], ['Midale Beds', 'bed'], ['Wathaman Intrusive Suite', 'suite'], ['Trans-Hudson Igneous Supersuite', 'supersuite'], ['Peter Lake Complex', 'complex'], ['Sahli Granite', 'lithodeme'], ['Parker Lake Gneisses', 'lithodeme'], ['Bearpaw Shale', 'formation'], ['Wollaston domain', 'domain'], ['Stikine terrane', 'terrane'], ['Hearne Province', 'province'], ['Sask Craton', 'craton'], ['Trans-Hudson Orogen', 'orogen'], ['Wathaman Batholith', 'batholith'], ['Reindeer Zone', 'zone'], ['Pine Lake greenstone belt', 'belt'], ['Cretaceous', 'period'], ['Paleoproterozoic', 'era'], ['Archean', 'eon'], ['Flin Flon Arc Assemblage', 'assemblage']]) expect(readName(name)?.term?.id, name).toBe(id);
	expect(readName('the Wollaston').term).toBe(null); expect(readName('')).toBe(null); expect(readName('Province of Saskatchewan').political).toBe(true);
});

test('every term is filled in, and every place uses real systems', () => {
	expect(new Set(TERMS.map(({ id }) => id)).size).toBe(TERMS.length);
	for (const term of TERMS) { for (const part of ['name', 'what', 'real', 'trap']) expect(term[part], term.id).toBeTruthy(); expect(SYSTEMS[term.system], term.id).toBeTruthy(); }
	for (const { name, rows, words } of Object.values(SPOTS)) { expect(words, name).toBeTruthy(); for (const [system] of rows) expect(SYSTEMS[system], name).toBeTruthy(); }
	// A name in a place's list is read as the system it's listed under, where its last word says
	for (const { rows } of Object.values(SPOTS)) for (const [system, name] of rows) { const read = readName(name.split(',')[0]); if (read.term && read.term.id !== 'zone') expect(read.term.system, name).toBe(system); }
});

test('the right kind of unit, by the Code', () => {
	for (const [origin, order, size, id] of [['sediment', 'yes', 'one', 'formation'], ['sediment', 'yes', 'part', 'member'], ['sediment', 'yes', 'several', 'group'], ['sediment', 'no', 'one', 'lithodeme'], ['intrusion', 'no', 'one', 'lithodeme'], ['intrusion', 'yes', 'several', 'suite'], ['unknown', 'no', 'mixed', 'complex'], ['intrusion', 'no', 'part', null], ['sediment', 'yes', 'region', 'domain']]) expect(choose({ origin, order, size }).id, `${origin} ${order} ${size}`).toBe(id);
});

test('the tools answer', async ({ page }) => {
	await page.goto('./'); await tool(page, 'reader'); await type(page, { 'reader-name': 'Wollaston Supergroup' });
	await expect(page.locator('#tool-answer')).toContainText('Lithostratigraphic units');
	await tool(page, 'compare'); await expect(page.locator('#tool-answer')).toContainText('same level');
});
