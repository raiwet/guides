// The Biology Guide's tests
import { test, expect } from './.site/tests/kit/common.mjs';
import { load, guideTests, tool, type } from './.site/tests/kit/guide.mjs';

const DOCS = '../docs/biology';
const made = await load(['living', 'genes', 'figures', 'practice', 'explorers', 'lessons'], 'Living, Genes, Figures, Practice, Explorers, Lessons', DOCS), { Living, Genes, Figures } = made;
const TOOLS = ['cross', 'dna', 'pool', 'growth', 'variety', 'scale'];
guideTests({ name: 'Biology Guide', docs: DOCS, made, tools: TOOLS, examples: TOOLS });

// Checked against NCBI's standard table (transl_table 1), by its best-known entries and how many threes each acid has
test('the genetic code is the standard one', () => {
	for (const [three, acid] of [['ATG', 'M'], ['TGG', 'W'], ['TAA', '*'], ['TAG', '*'], ['TGA', '*'], ['TTT', 'F'], ['AAA', 'K'], ['GGG', 'G'], ['CCC', 'P'], ['GAA', 'E'], ['GAT', 'D'], ['CAC', 'H'], ['CAG', 'Q'], ['AGA', 'R'], ['AGC', 'S'], ['ATA', 'I'], ['AAC', 'N'], ['TGT', 'C'], ['TAC', 'Y'], ['ACG', 'T'], ['GCT', 'A'], ['GTC', 'V'], ['CTG', 'L'], ['TTA', 'L']]) expect(Genes.acid(three), three).toBe(acid);
	const many = {}; for (const one of Living.CODE) many[one] = (many[one] ?? 0) + 1;
	expect(many).toEqual({ F: 2, L: 6, S: 6, Y: 2, '*': 3, C: 2, W: 1, P: 4, H: 2, Q: 2, R: 6, I: 3, M: 1, T: 4, N: 2, K: 2, V: 4, A: 4, D: 2, E: 2, G: 4 });
	expect(Object.keys(Living.ACIDS).length).toBe(21);
});

test('DNA: the other strand, the message, and finding a gene', () => {
	expect(Genes.other('ATGC')).toBe('TACG'); expect(Genes.reversed('ATGCC')).toBe('GGCAT'); expect(Genes.message('ATGT')).toBe('AUGU');
	expect(Genes.read('>a gene\n1 aug gaa\n7 GTT').letters).toBe('ATGGAAGTT'); expect(Genes.read('ATGX').problem).toContain('X'); expect(Genes.read(' ').problem).toBeTruthy();
	expect(Genes.strong('GGCA')).toBe(0.75); expect(Genes.protein('ATGNAATAA')).toBe('M?*');
	expect(Genes.reading('CCATGGAAGTTTGACC')[0]).toMatchObject({ start: 3, end: 14, protein: 'MEV', strand: 'as typed' });
	expect(Genes.reading(Genes.reversed('CCATGGAAGTTTGACC'))[0]).toMatchObject({ start: 3, end: 14, protein: 'MEV', strand: 'the other strand' });
});

test('by hand: crosses and carriers', () => {
	const cross = (one, two) => Genes.cross(Genes.parent(one).pairs, Genes.parent(two).pairs), looks = made => made.looks.map(({ name, many }) => `${name} ${many}`).join();
	expect(looks(cross('Aa', 'aA'))).toBe('A 3,a 1'); expect(looks(cross('AaBb', 'AaBb'))).toBe('AB 9,Ab 3,aB 3,ab 1'); expect(looks(cross('AaBb', 'bbaa'))).toBe('AB 4,Ab 4,aB 4,ab 4'); expect(looks(cross('AA', 'aa'))).toBe('A 4');
	expect(cross('AaBbCc', 'AaBbCc').looks[0]).toMatchObject({ name: 'ABC', many: 27 }); expect(cross('Aa', 'Aa').kinds[0]).toMatchObject({ name: 'Aa', share: 0.5 });
	for (const words of ['', 'A', 'Ab', 'AaAa', 'AaBbCcDd']) expect(Genes.parent(words).problem, words).toBeTruthy();
	const { two, one, none } = Genes.mixed(0.9); expect(two).toBeCloseTo(0.81, 9); expect(one).toBeCloseTo(0.18, 9); expect(none).toBeCloseTo(0.01, 9);
	expect(Genes.select(0.5, 0, false)).toBe(0.5); expect(Genes.select(0.5, 1, false)).toBeCloseTo(1 / 1.75, 9);  // by hand: half of 2, over ¾ of 2 plus ¼
});

test('by hand: growth, drifting and variety', () => {
	expect(Genes.crowded(20, 0.3, 600, 0)).toBeCloseTo(20, 9); expect(Genes.crowded(20, 0.3, 600, 1000)).toBeCloseTo(600, 6); expect(Genes.crowded(20, 0.3, 600, Math.log(29) / 0.3)).toBeCloseTo(300, 6);
	expect(Genes.wait(1e-4)).toBeCloseTo(2.5, 9);
	expect(Genes.variety([10, 10, 10, 10])).toMatchObject({ kinds: 4, simpson: 0.75, evenly: expect.closeTo(1, 9), like: expect.closeTo(4, 9) }); expect(Genes.variety([5, 0])).toMatchObject({ kinds: 1, shannon: expect.closeTo(0, 9) });
	expect(Genes.drift(50, 40, 0.02, 3)).toEqual(Genes.drift(50, 40, 0.02, 3));  // the same every time
	expect(Figures.time(2270)).toBe('12:00 pm'); expect(Figures.time(66)).toBe('11:39 pm');
});

test('the tools give the right answers, and say what’s wrong', async ({ page }) => {
	await page.goto('./');
	const result = page.locator('#tool-answer .result').first(), answer = page.locator('#tool-answer');
	await tool(page, 'cross');
	await type(page, { 'cross-one': 'Aa', 'cross-two': 'Aa' }); await expect(result).toHaveText('3 : 1'); await expect(answer).toContainText('no A1 in 425%');
	await type(page, { 'cross-one': 'AABb', 'cross-two': 'aaBb' }); await expect(result).toHaveText('3 : 1');
	await type(page, { 'cross-one': 'AA' }); await expect(answer).toContainText('same genes'); await type(page, { 'cross-two': 'aa' }); await expect(result).toHaveText('They all look the same');
	await type(page, { 'cross-one': 'AaBbCc', 'cross-two': 'AaBbCc' }); await expect(result).toHaveText('27 : 9 : 9 : 9 : 3 : 3 : 3 : 1');
	await tool(page, 'dna');
	await type(page, { 'dna-letters': 'atg gaa gtt tga' }); await expect(result).toHaveText('12 letters'); await expect(answer).toContainText('Met Glu Val Stop'); await expect(answer).toContainText('TCAAACTTCCAT');
	await type(page, { 'dna-letters': 'hello' }); await expect(answer).toContainText('isn’t one of the letters');
	await tool(page, 'pool');
	await type(page, { 'pool-shows': 1 }); await expect(result).toHaveText('18% carry it');
	await tool(page, 'growth');
	await type(page, { 'growth-start': 100, 'growth-rate': 100, 'growth-time': 3 }); await expect(result).toHaveText('About 800'); await type(page, { 'growth-limit': 100 }); await expect(result).toHaveText('About 100');
	await tool(page, 'variety');
	await type(page, { 'variety-list': 'Spruce 10\nPine, 10\nBlack ash\t10\nBirch: 10\nnothing here' }); await expect(result).toHaveText('4 kinds'); await expect(answer).toContainText('4 equally common'); await expect(answer).toContainText('Left out 1 line');
	await tool(page, 'scale');
	await type(page, { 'scale-shown': 30, 'scale-times': 400 }); await expect(result).toHaveText('Really 75 µm'); await type(page, { 'scale-times': '', 'scale-real': 75 }); await expect(result).toHaveText('400 times');
});
