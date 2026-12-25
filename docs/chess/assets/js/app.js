(function () {
	const { say, whole } = Draw, { NAMES, sideOf, name, isDark } = Rules;

	// The lessons, the problems and the tabs are the shared part of every guide: learn.js. ToolParts is in learn-parts.js
	const learn = Learn({ key: 'chess-guide', more: { game: [] } }), { el, data, keep, start, number, isIn, box, pasteBox, pills, result, problem, showTool, showAnswer } = learn;
	const { typed, figure, pair, note, table, select, example, unread, UNREAD } = ToolParts(learn);

	// A board you can tap. can gives the squares a piece may go to, and go is told where from and to. below is which side is at the bottom
	function board({ position, below = 'w', picked = -1, can = [], last = [], tap }) {
		const squares = Array.from({ length: 64 }, (_, i) => below === 'w' ? i : 63 - i), made = el('div', { className: 'chess-board' });
		made.setAttribute('role', 'group'); made.setAttribute('aria-label', 'Chess board');
		made.append(...squares.map(at => {
			const piece = position.board[at], button = el('button', { type: 'button', className: `chess-square${isDark(at) ? ' chess-dark' : ''}${at === picked ? ' chess-picked' : ''}${last.includes(at) ? ' chess-last' : ''}${can.includes(at) ? ' chess-can' : ''}`, onclick: () => tap(at) });
			button.dataset.square = name(at);
			button.setAttribute('aria-label', `${name(at)}, ${piece ? `${sideOf(piece) === 'w' ? 'white' : 'black'} ${NAMES[piece.toLowerCase()]}` : 'empty'}${can.includes(at) ? ', can go here' : ''}`);
			if (piece) button.innerHTML = `<svg viewBox="0 0 40 40" aria-hidden="true">${Pieces.draw(piece)}</svg>`;
			return button;
		}));
		return made;
	}
	const listed = moves => el('p', { className: 'chess-moves', textContent: moves.map((said, i) => i % 2 ? said : `${i / 2 + 1}. ${said}`).join(' ') });

	// ── Playing the computer ──
	const FROM = { whole: Rules.START, queen: '4k3/8/8/8/8/8/8/3QK3 w - - 0 1', rook: '4k3/8/8/8/8/8/8/4K2R w - - 0 1', ladder: '4k3/8/8/8/8/8/8/R3K2R w - - 0 1', pawn: '4k3/8/8/8/8/8/4P3/4K3 w - - 0 1', pawns: '4k3/pppppppp/8/8/8/8/PPPPPPPP/4K3 w - - 0 1' };
	const LEVELS = { easy: { deep: 1, slip: 0.25 }, medium: { deep: 2, slip: 0.04 }, hard: { deep: 4, slip: 0, time: 1500 } };
	let picked = -1, thinking = 0;
	const fresh = () => { data.game = []; picked = -1; thinking++; keep(); showAnswer(); };
	const repeated = all => { const same = ({ position }) => Rules.write(position).split(' ').slice(0, 4).join(' '), now = same(all.at(-1)); return all.filter(one => same(one) === now).length >= 3; };
	function replyLater(all, side) {
		const mine = ++thinking;
		setTimeout(() => {
			if (mine !== thinking) return;
			const { position } = all.at(-1), found = Thinker.choose(position, LEVELS[typed('play-level', 'easy')]);
			if (!found || position.turn === side) return;
			data.game.push(Rules.say(position, found.move)); keep(); showAnswer();
		}, 250);
	}

	const TOOLS = {
		play: { name: 'Play', about: 'Play a simple computer. Tap a piece, then where it should go.', fields: () => [pills('play-level', 'It plays', [['easy', 'Easy'], ['medium', 'Medium'], ['hard', 'Hard']]), pills('play-side', 'You are', [['w', 'White'], ['b', 'Black']], fresh), select('play-from', 'Start from', [['whole', 'A whole game'], ['queen', 'King and queen'], ['rook', 'King and rook'], ['ladder', 'Two rooks'], ['pawn', 'One pawn'], ['pawns', 'Only pawns']], 'whole', fresh), el('div', { className: 'row' }, el('button', { type: 'button', id: 'play-new', textContent: 'New game', onclick: fresh }), el('button', { type: 'button', id: 'play-back', textContent: 'Take back', onclick() { thinking++; picked = -1; const side = typed('play-side', 'w'), first = side === 'w' ? 0 : 1; do data.game.pop(); while (data.game.length > first && data.game.length % 2 !== first); if (data.game.length < first) data.game = []; keep(); showAnswer(); } }))],
			answer() {
				const side = typed('play-side', 'w'), { all, wrong } = Rules.follow(data.game, FROM[typed('play-from', 'whole')] ?? Rules.START);
				if (wrong) { data.game = data.game.slice(0, all.length - 1); keep(); }
				const { position, move: lastMove } = all.at(-1), state = Rules.status(position), threes = repeated(all), over = ['mate', 'stalemate', 'few', 'fifty'].includes(state) || threes, mine = position.turn === side && !over, can = mine && picked >= 0 ? Rules.moves(position, picked) : [];
				if (!over && !mine) replyLater(all, side);
				const words = state === 'mate' ? position.turn === side ? 'Checkmate. It got you.' : 'Checkmate. You win!' : state === 'stalemate' ? 'Stalemate: a draw' : state === 'few' ? 'A draw: not enough left to mate' : state === 'fifty' ? 'A draw: fifty moves with nothing taken' : threes ? 'A draw: the same position three times' : mine ? state === 'check' ? 'You’re in check' : 'Your move' : 'It’s thinking…';
				const worth = Rules.worth(position.board), ahead = side === 'w' ? worth.w - worth.b : worth.b - worth.w;
				return [result(words, ahead ? `You’re ${Math.abs(ahead)} ${ahead > 0 ? 'ahead' : 'behind'}, counting pieces.` : ''), board({ position, below: side, picked, can: can.map(({ to }) => to), last: lastMove ? [lastMove.from, lastMove.to] : [], tap(at) {
					if (!mine) return;
					const move = can.find(({ to, turn }) => to === at && (!turn || turn === 'q'));
					if (move) { data.game.push(Rules.say(position, move)); picked = -1; keep(); }
					else picked = at === picked || !position.board[at] || sideOf(position.board[at]) !== side ? -1 : at;
					showAnswer(); document.querySelector(`[data-square="${name(at)}"]`)?.focus({ preventScroll: true });
				} }), ...(data.game.length ? [listed(all.slice(1).map(({ words }) => words))] : []), note('A pawn that gets across becomes a queen. To keep a game, copy its moves into Replay.')];
			} },

		read: { name: 'Replay', about: 'Paste a game’s moves, and step through it.', fields: () => [pasteBox('read-moves', 'The moves', '1. e4 e5 2. Nf3 Nc6 3. Bb5 a6'), el('div', { className: 'row' }, ...[['read-first', 'Start', () => 0], ['read-prev', 'Back', at => at - 1], ['read-next', 'Next', at => at + 1], ['read-last', 'End', () => Infinity]].map(([id, textContent, to]) => el('button', { type: 'button', id, textContent, onclick() { const count = Rules.follow(Rules.words(typed('read-moves'))).all.length - 1; data.typed['read-at'] = Math.max(0, Math.min(count, to(Math.min(count, Number(typed('read-at', 0)))))); keep(); showAnswer(); } }))), pills('read-below', 'At the bottom', [['w', 'White'], ['b', 'Black']]), note('It takes a list of moves, or a whole PGN file with its notes.'), example('read', { 'read-moves': '1. e4 e5 2. Nf3 d6 3. d4 Bg4 4. dxe5 Bxf3 5. Qxf3 dxe5 6. Bc4 Nf6 7. Qb3 Qe7 8. Nc3 c6 9. Bg5 b5 10. Nxb5 cxb5 11. Bxb5+ Nbd7 12. O-O-O Rd8 13. Rxd7 Rxd7 14. Rd1 Qe6 15. Bxd7+ Nxd7 16. Qb8+ Nxb8 17. Rd8# 1-0', 'read-at': 33 })],
			answer() {
				const list = Rules.words(typed('read-moves')); if (!list.length) return problem('Paste some moves, like 1. e4 e5 2. Nf3 Nc6. The example is a famous game from 1858: Paul Morphy, against a duke and a count, at the opera in Paris.');
				const { all, wrong } = Rules.follow(list), count = all.length - 1; if (!count) return problem(`“${wrong.slice(0, 20)}” isn’t a move that can be played first. Moves look like e4 or Nf3.`);
				const at = Math.min(count, Number(typed('read-at', 0))), { position, words, move } = all[at], state = Rules.status(position), worth = Rules.worth(position.board), gap = worth.w - worth.b;
				return [result(at ? `${Math.ceil(at / 2)}${at % 2 ? '.' : '…'} ${words}` : 'The start', `Move ${at} of ${count}. ${state === 'mate' ? 'Checkmate.' : state === 'stalemate' ? 'Stalemate.' : gap ? `${gap > 0 ? 'White' : 'Black'} is ${Math.abs(gap)} ahead, counting pieces.` : 'Even, counting pieces.'}`, wrong ? `It stops there: “${wrong.slice(0, 20)}” can’t be played after move ${count}.` : ''), board({ position, below: typed('read-below', 'w'), last: move ? [move.from, move.to] : [], tap() {} }), listed(all.slice(1, at + 1).map(({ words }) => words)), el('p', { className: 'muted chess-line', textContent: `This position: ${Rules.write(position)}` })];
			} },

		look: { name: 'Look into it', about: 'Paste a position, and see what’s going on: checks, captures, and a good move.', fields: () => [box('look-fen', 'The position (FEN)', Rules.START, 'text'), note('FEN is a line that says where everything is. Replay gives you one, and so does any chess site.'), example('look', { 'look-fen': 'r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 4 4' })],
			answer() {
				if (!String(typed('look-fen')).trim()) return problem('Paste a position. It looks like the grey line in the box.');
				const position = Rules.read(typed('look-fen')); if (position.wrong) return problem(position.wrong);
				const all = Rules.moves(position), state = Rules.status(position), who = position.turn === 'w' ? 'White' : 'Black', worth = Rules.worth(position.board), gap = worth.w - worth.b, draw = figure({ board: { board: position.board } });
				if (['mate', 'stalemate', 'few'].includes(state)) return [result({ mate: `Checkmate. ${position.turn === 'w' ? 'Black' : 'White'} has won`, stalemate: 'Stalemate: a draw', few: 'A draw: not enough left to mate' }[state]), draw];
				const best = Thinker.choose(position, { deep: 4, time: 700, random: () => 0.999 }), said = Rules.say(position, best.move), checks = all.filter(move => Rules.inCheck(Rules.play(position, move), Rules.other(position.turn))), takes = all.filter(({ take }) => take).map(move => ({ move, gain: Rules.trade(position, move) })).sort((a, b) => b.gain - a.gain), loose = position.board.map((piece, i) => piece && 'k' !== piece.toLowerCase() && Rules.attackers(position.board, i, Rules.other(sideOf(piece))).length && !Rules.attackers(position.board, i, sideOf(piece)).length ? i : -1).filter(i => i >= 0), list = moves => moves.map(move => Rules.say(position, move)).join(', ') || 'none', ahead = best.score / 100 * (position.turn === 'w' ? 1 : -1);
				return [result(`${said}${/#/.test(said) ? ' is mate' : ' looks good'}`, `${who} to move${state === 'check' ? ', and in check' : ''}. ${gap ? `${gap > 0 ? 'White' : 'Black'} is ${Math.abs(gap)} ahead, counting pieces.` : 'Even, counting pieces.'}`, Math.abs(best.score) > Thinker.MATE / 2 ? /#/.test(said) ? '' : `${(best.score > 0) === (position.turn === 'w') ? 'White' : 'Black'} can force mate.` : `Looking a few moves ahead, ${Math.abs(ahead) < 0.6 ? 'it’s about even' : `${ahead > 0 ? 'White' : 'Black'} is better, by about ${say(Math.abs(ahead), 1)}`}.`), figure({ board: { board: position.board, arrows: [[best.move.from, best.move.to]] } }), table(null, [['Moves it can make', String(all.length)], ['Checks', list(checks)], ['Attacked, with no guard', loose.map(i => `${NAMES[position.board[i].toLowerCase()]} on ${name(i)}`).join(', ') || 'none']]), ...(takes.length ? [table(['Capture', 'If they trade on that square'], takes.slice(0, 8).map(({ move, gain }) => [Rules.say(position, move), gain > 0 ? `${gain} ahead` : gain < 0 ? `${-gain} behind` : 'even']))] : []), note('It only looks about four moves ahead, so a strong engine may find better. Lichess has one, free.')];
			} },

		elo: { name: 'Ratings', about: 'How often you should win, and what a result does to your rating.', fields: () => [pair(box('elo-me', 'Your rating', '1200'), box('elo-them', 'Theirs', '1350')), box('elo-k', 'How fast it moves (K)', '20'), note('K is 40 for new players, 20 for most, and 10 for the very best, in official games.'), example('elo', { 'elo-me': '1200', 'elo-them': '1350', 'elo-k': '20' })],
			answer() {
				const ids = ['elo-me', 'elo-them'];
				if (ids.some(id => number(id) === null)) return problem('Type both ratings.');
				if (unread([...ids, 'elo-k'])) return problem(UNREAD);
				const [me, them] = ids.map(number), k = number('elo-k') ?? 20;
				if (!isIn(me, 0, 4000) || !isIn(them, 0, 4000) || !isIn(k, 1, 100)) return problem('Ratings run from 0 to 4,000, and K from 1 to 100.');
				const share = Positions.expects(me, them), show = value => `${value > 0 ? '+' : value < 0 ? '−' : ''}${say(Math.abs(value), 2)}`;
				return [result(`${whole(share * 100)}% of the points`, 'That’s with a win as 1 point, and a draw as half.'), figure({ bars: { label: 'Share of the points', most: 100, rows: [{ name: 'You', value: share * 100, note: `${whole(share * 100)}%` }, { name: 'Them', value: 100 - share * 100, look: 'fill-second', note: `${whole(100 - share * 100)}%` }] } }), table(['If you', 'Your rating changes by', 'To'], [['Win', 1], ['Draw', 0.5], ['Lose', 0]].map(([what, points]) => [what, show(k * (points - share)), whole(me + k * (points - share))])), note('It’s Arpad Elo’s formula. Websites use a newer one (Glicko) that also tracks how sure they are of you.')];
			} },
	};
	start(TOOLS);
})();
