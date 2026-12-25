// The positions and openings that the lessons use, and the champions. The tests play every one of these through.
// Nothing here touches the page.
const Positions = (function () {
	// moves are played from fen. ends is what the last one gives: mate, check, or wins (someone's piece). words may hold <b>
	const TACTICS = {
		fork: { name: 'Knight fork', fen: 'r3k3/6p1/8/3N4/8/8/6P1/4K3 w - - 0 1', moves: ['Nc7+', 'Kd7', 'Nxa8'], words: ['The king is on e8, and a rook is in the corner. Look for a square where the knight hits both.', '<b>Check, and the rook too.</b> The king has to move.', 'So it moves, and can’t save the rook.', 'A rook, for one move’s work. Knights are the best forkers, because nothing can block them.'] },
		pawn: { name: 'Pawn fork', fen: '4k3/8/2n1b3/8/3P4/8/8/4K3 w - - 0 1', moves: ['d5', 'Kd7', 'dxe6+'], words: ['A knight and a bishop, with one square between them.', '<b>The pawn hits both.</b> A pawn attacking anything is a threat, since it’s worth the least.', 'Black can only do so much.', 'It wins a piece for a pawn, at most.'] },
		pin: { name: 'Pin', fen: '4k3/8/8/4n3/8/8/3P4/4RK2 w - - 0 1', moves: ['d4', 'Kd7', 'dxe5'], words: ['The knight is stuck: if it moves, the rook hits the king. It’s <b>pinned</b>.', 'So attack it again, with something cheap.', 'It can’t run away.', '<b>Pile up on a pinned piece.</b> It won’t be going anywhere.'] },
		skewer: { name: 'Skewer', fen: '8/8/8/q2k4/8/8/8/6KR w - - 0 1', moves: ['Rh5+', 'Kd6', 'Rxa5'], words: ['The black king and queen are on one row. The king is in front.', '<b>Check.</b> The king must step aside.', 'And behind it…', 'A queen. It’s a pin the other way around: the big piece is in front.'] },
		discover: { name: 'Discovered check', fen: '4k3/8/2q5/4N3/8/8/8/4R1K1 w - - 0 1', moves: ['Nxc6+', 'Kd7', 'Nb8+'], words: ['The knight is in the rook’s way. What if it moved, with a threat of its own?', '<b>The rook gives check, and the knight has taken the queen.</b> One move, two threats.', 'Black has to deal with the check first.', 'And the knight gets away. A discovered check is the strongest move in chess.'] },
	};
	const MATES = {
		back: { name: 'Back rank', fen: '6k1/5ppp/8/8/8/8/8/R5K1 w - - 0 1', moves: ['Ra8#'], words: ['The king is shut in by its own pawns.', '<b>The commonest mate there is.</b> To stop it, move one of those pawns up a square when things are quiet.'] },
		ladder: { name: 'Ladder', fen: '7k/R7/1R6/8/8/8/8/6K1 w - - 0 1', moves: ['Rb8#'], words: ['Two rooks. One holds the seventh row, so the king can’t come out.', '<b>The other checks on the last row.</b> They climb the board like steps on a ladder.'] },
		queen: { name: 'Queen, with help', fen: '7k/8/5K2/8/8/8/6Q1/8 w - - 0 1', moves: ['Qg7#'], words: ['The queen can go right beside the king, if something guards her.', '<b>Guarded by her king.</b> She covers every way out.'] },
		scholar: { name: 'Scholar’s mate', fen: 'r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 4 4', moves: ['Qxf7#'], words: ['Four moves in. The queen and bishop both aim at f7, which only the king guards.', '<b>Every beginner falls for it once.</b> To stop it, guard f7, or play g6 when the queen comes out.'] },
		smother: { name: 'Smothered', fen: '6rk/6pp/8/6N1/8/8/8/6K1 w - - 0 1', moves: ['Nf7#'], words: ['The king is boxed in by its own rook and pawns.', '<b>Only a knight can do this.</b> Nothing can block it, and nothing can take it.'] },
	};
	const OPENINGS = [
		['italian', 'Italian Game', 'e4 e5 Nf3 Nc6 Bc4', 'White aims at f7, the weakest square Black has. <b>The best one to learn first.</b>'],
		['spanish', 'Ruy Lopez', 'e4 e5 Nf3 Nc6 Bb5', 'White leans on the knight that guards e5. Named for a Spanish priest who wrote about it in 1561.'],
		['sicilian', 'Sicilian Defence', 'e4 c5', 'Black fights for the middle from the side. Sharp, and the most popular answer to e4 among strong players.'],
		['french', 'French Defence', 'e4 e6 d4 d5', 'Solid. Black hits the middle at once, but the bishop on c8 gets shut in.'],
		['caro', 'Caro-Kann', 'e4 c6 d4 d5', 'Like the French, but the bishop can get out. Hard to break down.'],
		['scandi', 'Scandinavian', 'e4 d5 exd5 Qxd5 Nc3 Qa5', 'Simple to learn. The queen comes out early, and gets chased a bit.'],
		['gambit', 'Queen’s Gambit', 'd4 d5 c4', 'White offers a side pawn for more of the middle. Black can’t safely hang on to it.'],
		['london', 'London System', 'd4 d5 Bf4 Nf6 e3 e6 Nf3', 'White plays nearly the same moves whatever Black does. Easy to learn, and solid.'],
		['indian', 'King’s Indian', 'd4 Nf6 c4 g6 Nc3 Bg7 e4 d6', 'Black lets White have the middle, then tries to blow it up.'],
		['english', 'English Opening', 'c4 e5 Nc3 Nf6', 'White comes at the middle from the side. Slow and tricky.'],
	].map(([id, name, moves, words]) => ({ id, name, moves: moves.split(' '), words }));
	const ENDINGS = { stale: { name: 'A stalemate trap', fen: '4k3/4P3/4K3/8/8/8/8/8 b - - 0 1' } };
	// World champions, by the year each first won it
	const CHAMPIONS = [[1886, 'Wilhelm Steinitz', 'Austria, then the US'], [1894, 'Emanuel Lasker', 'Germany'], [1921, 'José Raúl Capablanca', 'Cuba'], [1927, 'Alexander Alekhine', 'Russia, then France'], [1935, 'Max Euwe', 'Netherlands'], [1948, 'Mikhail Botvinnik', 'Soviet Union'], [1957, 'Vasily Smyslov', 'Soviet Union'], [1960, 'Mikhail Tal', 'Soviet Union'], [1963, 'Tigran Petrosian', 'Soviet Union'], [1969, 'Boris Spassky', 'Soviet Union'], [1972, 'Bobby Fischer', 'United States'], [1975, 'Anatoly Karpov', 'Soviet Union'], [1985, 'Garry Kasparov', 'Soviet Union, then Russia'], [2000, 'Vladimir Kramnik', 'Russia'], [2007, 'Viswanathan Anand', 'India'], [2013, 'Magnus Carlsen', 'Norway'], [2023, 'Ding Liren', 'China'], [2024, 'Gukesh Dommaraju', 'India'], [2026, 'Javokhir Sindarov', 'Uzbekistan']].map(([at, name, from]) => ({ at, name, from }));
	const WOMEN = { when: 'December 2026', name: 'Ju Wenjun', from: 'China', next: 'Vaishali Rameshbabu, of India' };
	// Elo's formula: how much of the points a player should score
	const expects = (mine, theirs) => 1 / (1 + 10 ** ((theirs - mine) / 400));
	// Can a lone king catch a pawn that runs? pawn is White's. first is whose move it is
	function catches(pawn, king, first) { const file = pawn % 8, row = pawn >> 3, steps = row === 6 ? 5 : row, far = Math.max(Math.abs(king % 8 - file), king >> 3); return far <= steps + (first === 'b' ? 1 : 0); }
	return { TACTICS, MATES, OPENINGS, ENDINGS, CHAMPIONS, WOMEN, expects, catches };
})();
