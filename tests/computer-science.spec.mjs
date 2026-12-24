// The Computer Science Guide's tests
import { test, expect } from './.site/tests/kit/common.mjs';
import { load, guideTests, tool, type, pick } from './.site/tests/kit/guide.mjs';

const DOCS = '../docs/computer-science';
const made = await load(['bits', 'steps', 'figures', 'practice', 'explorers', 'lessons'], 'Bits, Steps, Figures, Practice, Explorers, Lessons', DOCS), { Bits, Steps } = made;
const TOOLS = ['number', 'bits', 'text', 'size', 'sort', 'growth', 'guess'];
guideTests({ name: 'Computer Science Guide', docs: DOCS, made, tools: TOOLS, examples: TOOLS });

test('numbers: reading, writing and storing', () => {
	for (const [said, base, right] of [['255', 10, 255n], ['0xff', 10, 255n], ['#FF', 10, 255n], ['0b1010', 10, 10n], ['0o17', 10, 15n], ['1010', 2, 10n], ['1,000,000', 10, 1000000n], ['1111 0000', 2, 240n], ['-42', 10, -42n], ['\u221242', 10, -42n], ['FF', 10, null], ['102', 2, null], ['', 10, null], ['0x', 10, null]]) expect(Bits.readNumber(said, base), said).toBe(right);
	expect(Bits.inBase(-255n, 16)).toBe('-FF'); expect(Bits.stored(-42n, 8)).toBe('11010110'); expect(Bits.unstored('11010110')).toBe(-42n); expect(Bits.fits(127n, 8)).toBe(true); expect(Bits.fits(128n, 8)).toBe(false); expect(Bits.fits(-128n, 8)).toBe(true); expect(Bits.grouped('11110000', 4)).toBe('1111 0000');
	expect(Bits.floating(0.1)).toBe('0.1000000000000000055511151231257827021181583404541015625'); expect(Bits.floating(0.5)).toBe('0.5'); expect(Bits.floating(-2.25)).toBe('-2.25'); expect(Bits.floating(3)).toBe('3'); expect(Bits.floating(1e21)).toBe('1000000000000000000000'); expect(Bits.floating(0)).toBe('0');
});

test('letters match the real UTF-8', () => {
	const words = 'Az09 é ß ñ — “q” ᓄ 中 🙂 👩‍👩‍👧 \u07ff\u0800\uffff\u{10000}\u{10ffff}';
	expect(Bits.letters(words).flatMap(({ bytes }) => bytes)).toEqual([...Buffer.from(words, 'utf8')]);
});

test('every sort sorts, and the counts are right', () => {
	let seed = 3; const dice = () => (seed = seed * 48271 % 2147483647) / 2147483647;
	for (const [name, { run }] of Object.entries(Steps.SORTS)) {
		for (let i = 0; i < 60; i++) { const list = Array.from({ length: 1 + Math.floor(dice() * 20) }, () => Math.floor(dice() * 30) - 10), { frames } = run(list); expect(frames.at(-1).list, name).toEqual([...list].sort((a, b) => a - b)); expect(frames.filter(frame => [...frame.list].sort((a, b) => a - b).join() !== [...list].sort((a, b) => a - b).join()).length, `${name} loses nothing`).toBe(0); }
	}
	expect(Steps.SORTS.selection.run([4, 3, 2, 1]).looks).toBe(6); expect(Steps.SORTS.bubble.run([1, 2, 3, 4]).looks).toBe(3); expect(Steps.SORTS.insertion.run([4, 3, 2, 1])).toMatchObject({ looks: 6, moves: 6 }); expect(Steps.SORTS.merge.run([2, 1, 4, 3])).toMatchObject({ looks: 4 });
});

test('by hand: halving, routes, ciphers, hashes and learning', () => {
	expect([1, 2, 3, 4, 7, 8, 1000, 1e6, 1e9].map(Steps.most)).toEqual([1, 2, 2, 3, 3, 4, 10, 20, 30]);
	for (let i = 0; i < 15; i++) { const looks = Steps.halving(15, i); expect(looks.at(-1).at).toBe(i); expect(looks.length).toBeLessThanOrEqual(4); }
	expect(Steps.route(Steps.ROADS, 'Yorkton', 'Moose Jaw')).toMatchObject({ far: 265, path: ['Yorkton', 'Regina', 'Moose Jaw'] }); expect(Steps.route(Steps.ROADS, 'Regina', 'Prince Albert').far).toBe(400); expect(Steps.route([['A', 'B', 1]], 'A', 'C')).toBe(null);
	expect(Steps.shifted('Dig, now!', 3)).toBe('Glj, qrz!'); expect(Steps.shifted(Steps.shifted('Prairie', 7), -7)).toBe('Prairie'); expect(Steps.shifted('ABC', -1)).toBe('ZAB');
	expect(Steps.hash('')).toBe(0x811c9dc5); expect(Steps.hash('a')).toBe(0xe40c292c); expect(Steps.hash('foobar')).toBe(0xbf9cf968);  // from the FNV authors' own list
	expect(Steps.fit(5000).slope).toBeCloseTo(40.05 / 42, 6); expect(Steps.fit(300).off).toBeLessThan(Steps.fit(20).off);
	expect(Bits.size(931)).toBe('931 bytes'); expect(Bits.size(36e6)).toBe('36 MB'); expect(Bits.size(999999)).toBe('1 MB'); expect(Bits.lasting(400)).toBe('6.67 minutes'); expect(Bits.lasting(1e-7)).toBe('100 billionths of a second');
});

test('the tools give the right answers, and say what’s wrong', async ({ page }) => {
	await page.goto('./');
	const result = page.locator('#tool-answer .result').first(), answer = page.locator('#tool-answer');
	await tool(page, 'number');
	await type(page, { 'number-words': '255' }); await expect(answer).toContainText('1111 1111'); await expect(answer).toContainText('would be −1'); await type(page, { 'number-words': '256' }); await expect(answer).toContainText('doesn’t fit in 8 bits');
	await type(page, { 'number-words': '-42' }); await expect(answer).toContainText('would be 214'); await type(page, { 'number-words': '0.1' }); await expect(answer).toContainText('0.1000000000000000055511'); await type(page, { 'number-words': '0.5' }); await expect(answer).toContainText('exactly'); await type(page, { 'number-words': 'FF' }); await expect(answer).toContainText('pick that above'); await pick(page, 'number-base', '16'); await expect(result).toHaveText('255');
	await tool(page, 'bits');
	await type(page, { 'bits-one': '0xF0', 'bits-two': '0x3C' }); await expect(result).toHaveText('48'); await pick(page, 'bits-how', 'xor'); await expect(result).toHaveText('204'); await type(page, { 'bits-two': '2' }); await pick(page, 'bits-how', 'left'); await expect(result).toHaveText('960');
	await tool(page, 'text');
	await type(page, { 'text-words': 'a\u200bé' }); await expect(result).toHaveText('3 characters'); await expect(answer).toContainText('zero-width space'); await expect(answer).toContainText('6 bytes');
	await tool(page, 'size');
	await type(page, { 'size-many': 5, 'size-speed': 100 }); await expect(result).toHaveText('About 6.67 minutes'); await pick(page, 'size-what', 'photo'); await type(page, { 'size-wide': 4000, 'size-tall': 3000 }); await expect(result).toHaveText('36 MB'); await pick(page, 'size-what', 'sound'); await type(page, { 'size-minutes': 1 }); await expect(result).toHaveText('10.6 MB');
	await tool(page, 'sort');
	await type(page, { 'sort-list': '3 1 2' }); await expect(answer).toContainText('1, 2, 3'); await type(page, { 'sort-step': 0 }); await expect(result).toContainText('Step 0'); await type(page, { 'sort-list': '3 x' }); await expect(answer).toContainText('“x”');
	await tool(page, 'growth');
	await type(page, { 'growth-now': 1000, 'growth-time': 1, 'growth-then': 10000 }); await expect(result).toHaveText('10 times the data'); await expect(answer).toContainText('1.67 minutes'); await expect(answer).toContainText('longer than the universe');
	await tool(page, 'guess');
	await type(page, { 'guess-long': 5 }); await expect(result).toHaveText(/About 4\.5\d years/); await pick(page, 'guess-kind', 'digits'); await type(page, { 'guess-long': 4 }); await expect(result).toContainText('billionths');
});
