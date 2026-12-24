// The Literature Guide's tests
import { test, expect } from './.site/tests/kit/common.mjs';
import { load, guideTests, tool, type, pick } from './.site/tests/kit/guide.mjs';

const DOCS = '../docs/literature';
const made = await load(['books', 'verse', 'figures', 'practice', 'explorers', 'lessons'], 'Books, Verse, Figures, Practice, Explorers, Lessons', DOCS), { Books, Verse } = made;
const TOOLS = ['poem', 'level', 'device', 'form', 'when', 'next'];
guideTests({ name: 'Literature Guide', docs: DOCS, made, tools: TOOLS, examples: ['poem', 'level'] });

test('syllables', () => {
	const right = { cat: 1, table: 2, little: 2, beautiful: 3, hopes: 1, roses: 2, walked: 1, wanted: 2, created: 3, loved: 1, family: 3, question: 2, nation: 2, geology: 4, Saskatchewan: 4, through: 1, area: 3, rhythm: 2, idea: 3, quietly: 3, imagination: 5, moonlight: 2, temperature: 4, radio: 3, crying: 2, fire: 1, literature: 4, university: 5, experience: 4, bottles: 2, changed: 1, changes: 2, violet: 3, called: 1, strengths: 1, languages: 3, battled: 2, opened: 2, naked: 2, Ophelia: 4, Romeo: 3, voyage: 2, various: 3, million: 2, carried: 2, seventy: 3, league: 1, rescue: 2, 'didn\u2019t': 2, 'I\u2019m': 1 };
	expect(Object.entries(right).filter(([word, count]) => Verse.syllables(word) !== count).map(([word]) => `${word} ${Verse.syllables(word)}`)).toEqual([]);
});

test('words that rhyme, and words that only look as if they do', () => {
	for (const [a, b] of [['night', 'white'], ['snow', 'go'], ['through', 'blue'], ['bough', 'now'], ['tears', 'spears'], ['cried', 'wide'], ['hating', 'waiting'], ['stations', 'nations'], ['tables', 'fables'], ['great', 'late'], ['bear', 'hair'], ['world', 'curled'], ['prize', 'eyes'], ['shed', 'said']]) expect(Verse.scheme([a, b]).join(''), `${a} ${b}`).toBe('AA');
	for (const [a, b] of [['love', 'move'], ['bread', 'bead'], ['cough', 'bough'], ['stone', 'gone'], ['cat', 'dog'], ['wind', 'bright']]) expect(Verse.scheme([a, b]).join(''), `${a} ${b}`).not.toMatch(/[A-Z]/);
});

test('famous poems get their real schemes', () => {
	const scheme = ends => Verse.scheme(ends.split(' ').map(word => word === '/' ? '' : word)).map(letter => letter || ' ').join('');
	expect(scheme('day temperate May date shines dimmed declines untrimmed fade ow\u2019st shade grow\u2019st see thee')).toMatch(/^ABABCDCDEFEFGG$/);  // Sonnet 18
	expect(scheme('bright night eye symmetry')).toMatch(/^AA/); expect(scheme('blow row sky fly below')).toBe('AABBA'); expect(scheme('me pole be soul')).toBe('ABAB'); expect(scheme('know though here snow')).toBe('AA·A');
	const { form, usual, stanzas } = Verse.look('Tyger Tyger, burning bright,\nIn the forests of the night;\n\nWhat immortal hand or eye,\nCould frame thy fearful symmetry?\n'); expect(usual).toBe(7); expect(stanzas).toEqual([2, 2]); expect(form).toContain('stanzas of 2');
});

test('reading level', () => {
	const easy = Verse.level('The cat sat on the mat. It was a big cat. The dog ran up. The cat ran off.'), hard = Verse.level('Notwithstanding the aforementioned considerations, the interpretation of contractual obligations necessitates comprehensive examination of international regulations.');
	expect(easy.sentences).toBe(4); expect(easy.words).toBe(19); expect(easy.grade).toBeLessThan(2); expect(hard.grade).toBeGreaterThan(18); expect(Verse.level('Mr. Smith left. “Why?” she said.').sentences).toBe(3);
});

test('every quote is short and old, and every work is in order', () => {
	for (const { name, quote, from } of Books.DEVICES) { expect(quote.split(' ').length, name).toBeLessThan(26); expect(Number(from.match(/\d{4}/)[0]), name).toBeLessThan(1929); }
	Books.WORKS.forEach(({ name, at }, i, all) => { if (i) expect(at, name).toBeGreaterThanOrEqual(all[i - 1].at); }); Books.AGES.forEach(({ name, from }, i, all) => { if (i) expect(from, name).toBe(all[i - 1].to); });
	for (const { beats, line, id } of Books.METRES) expect(beats.filter(beat => beat !== '|').map(([part]) => part).join('').replace(/[-?,’ ]/g, ''), id).toBe(line.replace(/[-?,’ ]/g, ''));
});

test('the tools answer', async ({ page }) => {
	const answer = page.locator('#tool-answer');
	await page.goto('./'); await tool(page, 'poem'); await expect(answer).toContainText('Paste or type'); await type(page, { poem: 'Roses are red\nViolets are blue\nSugar is sweet\nAnd so are you' }); await expect(answer.locator('.result')).toHaveText('·A·A'); await expect(answer).toContainText('4 lines');
	await type(page, { poem: '<b>hi</b>\nsky' }); await expect(answer.locator('.verse')).toContainText('<b>hi</b>');
	await tool(page, 'level'); await type(page, { level: 'Too short.' }); await expect(answer).toContainText('too short');
	await tool(page, 'device'); await expect(answer).toContainText('Emily Dickinson'); await page.selectOption('#box-device', 'pun'); await expect(answer).toContainText('grave man');
	await tool(page, 'form'); await expect(answer.locator('a')).toHaveAttribute('href', '/library/?r=sonnet-130');
	await tool(page, 'when'); await expect(answer).toContainText('The Metamorphosis'); await pick(page, 'when-where', 'canada'); await expect(answer).toContainText('Halfbreed'); await expect(answer).not.toContainText('Metamorphosis');
	await tool(page, 'next'); await page.selectOption('#box-next-where', 'Russia'); await pick(page, 'next-free', 'free'); await expect(answer).toContainText('3 to pick from'); await page.selectOption('#box-next-kind', 'Play'); await expect(answer).toContainText('Nothing here fits');
});
