// The Chess Guide's tests
import { test, expect } from './.site/tests/kit/common.mjs';
import { load, guideTests, tool, type, pick } from './.site/tests/kit/guide.mjs';

const DOCS = '../docs/chess';
const made = await load(['rules', 'thinker', 'positions', 'figures', 'practice', 'explorers', 'lessons'], 'Rules, Thinker, Positions, Figures, Practice, Explorers, Lessons', DOCS), { Rules, Thinker, Positions, Practice } = made;
const TOOLS = ['play', 'read', 'look', 'elo'];
guideTests({ name: 'Chess Guide', docs: DOCS, made, tools: TOOLS, examples: TOOLS.slice(1) });

test('every legal move, counted: it matches the published counts', () => {
	for (const [fen, deep, count] of [[Rules.START, 4, 197281], ['r3k2r/p1ppqpb1/bn2pnp1/3PN3/1p2P3/2N2Q1p/PPPBBPPP/R3K2R w KQkq - 0 1', 3, 97862], ['8/2p5/3p4/KP5r/1R3p1k/8/4P1P1/8 w - - 0 1', 4, 43238], ['r3k2r/Pppp1ppp/1b3nbN/nP6/BBP1P3/q4N2/Pp1P2PP/R2Q1RK1 w kq - 0 1', 3, 9467], ['rnbq1k1r/pp1Pbppp/2p5/8/2B5/8/PPP1NnPP/RNBQK2R w KQ - 1 8', 3, 62379], ['r4rk1/1pp1qppp/p1np1n2/2b1p1B1/2B1P1b1/P1NP1N2/1PP1QPPP/R4RK1 w - - 0 10', 3, 89890]]) expect(Rules.count(Rules.read(fen), deep), fen).toBe(count);
});

test('every position in the lessons plays through, and every mate is mate', () => {
	for (const { name, fen, moves, words } of [...Object.values(Positions.TACTICS), ...Object.values(Positions.MATES)]) { const { all, wrong } = Rules.follow(moves, fen); expect(wrong, name).toBe(null); expect(all.slice(1).map(({ words }) => words), name).toEqual([...moves]); expect(words.length, name).toBe(moves.length + 1); }
	for (const { name, fen, moves } of Object.values(Positions.MATES)) expect(Rules.status(Rules.follow(moves, fen).all.at(-1).position), name).toBe('mate');
	for (const { name, moves } of Positions.OPENINGS) expect(Rules.follow(moves).wrong, name).toBe(null);
	expect(Rules.status(Rules.read(Positions.ENDINGS.stale.fen))).toBe('stalemate');
	const { all: won } = Rules.follow(['Kd6', 'Kf7', 'Kd7', 'Kf6', 'e8=Q'], Positions.ENDINGS.stale.fen.replace(' b ', ' w ')); expect(won.length).toBe(6); expect(Rules.moves(won[1].position).map(({ to }) => Rules.name(to))).toEqual(['f7']);  // the same position, with White to move, is won
	const last = Rules.read('7k/4Q3/6K1/8/8/8/8/8 w - - 0 1'); for (const words of ['Qg7', 'Qe8']) expect(Rules.say(last, Rules.find(last, words))).toBe(`${words}#`);
	expect(Rules.status(Rules.read('7k/5Q2/8/8/8/8/8/4K3 b - - 0 1'))).toBe('stalemate'); expect(Rules.moves(Rules.read('7k/4Q3/8/8/8/4K3/8/8 b - - 0 1')).map(({ to }) => Rules.name(to))).toEqual(['g8']);
});

test('reading and writing: moves, positions and pasted games', () => {
	const game = '[Event "Paris"]\n1. e4 e5 2. Nf3 {a note} d6 3. d4 Bg4 4. dxe5 Bxf3 5. Qxf3 dxe5 6. Bc4 Nf6 7. Qb3 Qe7 8. Nc3 c6 9. Bg5 b5 10. Nxb5 cxb5 11. Bxb5+ Nbd7 12. O-O-O Rd8 13. Rxd7 Rxd7 14. Rd1 Qe6 15. Bxd7+ Nxd7 16. Qb8+ Nxb8 17. Rd8# 1-0', { all, wrong } = Rules.follow(Rules.words(game));
	expect(wrong).toBe(null); expect(all.length).toBe(34); expect(all.at(-1).words).toBe('Rd8#'); expect(all[22].words).toBe('Nbd7');
	for (const { position } of all) expect(Rules.write(Rules.read(Rules.write(position)))).toBe(Rules.write(position));
	expect(Rules.follow(['e4', 'e5', 'Ke3']).wrong).toBe('Ke3'); expect(Rules.read('8/8/8/8 w').wrong).toContain('eight rows'); expect(Rules.read('4k3/8/8/8/8/8/8/4R1K1 w - - 0 1').wrong).toContain('in check');
	const passing = Rules.read('4k3/8/8/3pP3/8/8/8/4K3 w - d6 0 1'), after = Rules.play(passing, Rules.find(passing, 'exd6')); expect(Rules.write(after).split(' ')[0]).toBe('4k3/8/3P4/8/8/8/8/4K3');
});

test('who catches a running pawn: the square rule against playing it out', () => {
	const run = (pawn, king, first) => {  // the king tries everything, and the pawn just runs
		const catches = (pawn, king, turn) => { if (pawn === king) return true; if (pawn < 8) return turn === 'b' && Math.abs(pawn % 8 - king % 8) <= 1 && king >> 3 <= 1; if (turn === 'w') { const next = pawn >> 3 === 6 && king !== pawn - 8 && king !== pawn - 16 ? pawn - 16 : pawn - 8; return king === pawn - 8 ? true : catches(next, king, 'b'); }
			for (let x = -1; x <= 1; x++) for (let y = -1; y <= 1; y++) { const file = king % 8 + x, row = (king >> 3) + y, to = row * 8 + file; if ((x || y) && file >= 0 && file < 8 && row >= 0 && row < 8 && !(row === (pawn >> 3) - 1 && Math.abs(file - pawn % 8) === 1) && catches(pawn, to, 'w')) return true; } return false; };
		return catches(pawn, king, first);
	};
	let random = 7; const dice = () => (random = random * 48271 % 2147483647) / 2147483647, kind = Practice.KINDS.find(({ id }) => id === 'race');
	for (let i = 0; i < 400; i++) { const { figure, ask, choices } = kind.make(dice), { board } = figure.board, pawn = board.indexOf('P'), king = board.indexOf('k'); if (pawn >> 3 > 4) continue; const first = ask.startsWith('White') ? 'w' : 'b'; expect(choices.find(({ right }) => right).text.startsWith('Yes'), `${Rules.name(pawn)} ${Rules.name(king)} ${first}`).toBe(run(pawn, king, first)); }
});

test('the puzzles’ answers are right', () => {
	let random = 11; const dice = () => (random = random * 48271 % 2147483647) / 2147483647, of = id => Practice.KINDS.find(kind => kind.id === id);
	for (let i = 0; i < 60; i++) {
		const { figure, choices } = of('mate').make(dice), position = { board: figure.board.board, turn: 'w', castle: '', passant: -1, still: 0, move: 1 };
		for (const { text, right } of choices) expect(Rules.status(Rules.play(position, Rules.find(position, text))) === 'mate', `${Rules.write(position)} ${text}`).toBe(right);
	}
});

test('the computer takes what’s free, and finds mate', () => {
	const best = (fen, set) => { const position = Rules.read(fen); return Rules.say(position, Thinker.choose(position, { deep: 3, time: 5000, random: () => 0.5, ...set }).move); };
	expect(best('6k1/5ppp/8/8/8/8/8/R5K1 w - - 0 1')).toBe('Ra8#'); expect(best('4k3/8/8/3q4/4P3/8/8/4K3 w - - 0 1')).toBe('exd5');
	expect(best('kbK5/pp6/1P6/8/8/8/8/R7 w - - 0 1', { deep: 4, time: 20000 })).toBe('Ra6');  // Paul Morphy's own puzzle: mate in two
	expect(Positions.expects(1400, 1200)).toBeCloseTo(0.76, 2);
});

test('you can play it, take back, and come back to the game later', async ({ page }) => {
	await page.goto('./'); await tool(page, 'play');
	const square = at => page.locator(`[data-square="${at}"]`);
	await square('e2').click(); await expect(page.locator('.chess-can')).toHaveCount(2); await square('e4').click();
	await expect(page.locator('.chess-moves')).toHaveText(/^1\. e4 \S+$/, { timeout: 5000 }); await expect(page.locator('#tool-answer .result')).toHaveText('Your move');
	await page.reload(); await expect(page.locator('.chess-moves')).toHaveText(/^1\. e4 \S+$/); await expect(square('e4')).toHaveAttribute('aria-label', 'e4, white pawn');
	await page.click('#play-back'); await expect(page.locator('.chess-moves')).toHaveCount(0); await expect(square('e2')).toHaveAttribute('aria-label', 'e2, white pawn');
	await pick(page, 'play-side', 'b'); await expect(page.locator('.chess-moves')).toHaveText(/^1\. \S+$/, { timeout: 5000 }); await expect(page.locator('.chess-square').first()).toHaveAttribute('data-square', 'h1');
	await pick(page, 'play-side', 'w'); await page.selectOption('#box-play-from', 'ladder'); await expect(page.locator('.chess-square svg')).toHaveCount(4);
});

test('replay steps through a game, and says where it stops', async ({ page }) => {
	await page.goto('./'); await tool(page, 'read'); await type(page, { 'read-moves': '1. e4 e5 2. Nf3 Nc6 3. Qa8' }); await page.click('#read-last');
	await expect(page.locator('#tool-answer')).toContainText('“Qa8” can’t be played after move 4'); await page.click('#read-prev'); await expect(page.locator('#tool-answer .result')).toHaveText('2. Nf3');
	await tool(page, 'look'); await type(page, { 'look-fen': '6k1/5ppp/8/8/8/8/8/R5K1 w - - 0 1' }); await expect(page.locator('#tool-answer .result')).toHaveText('Ra8# is mate');
});
