// The computer player. It looks ahead a few moves, and scores what it sees by pieces and where they stand. Nothing here touches the page.
const Thinker = (function () {
	const { moves, play, inCheck, WORTH, sideOf } = Rules, WORTHS = { p: 100, n: 310, b: 325, r: 500, q: 900, k: 0 };
	// A small bonus for a good square, seen from White's side. x and y are the file and row, from a8
	function place(kind, x, y, late) {
		const middle = 3.5 - Math.max(Math.abs(x - 3.5), Math.abs(y - 3.5));
		if (kind === 'p') return (6 - y) * (late ? 14 : 5) + (x > 1 && x < 6 && y < 5 && !late ? 14 : 0);
		if (kind === 'n') return middle * 14 - 20;
		if (kind === 'b') return middle * 7;
		if (kind === 'r') return y === 1 ? 18 : x > 2 && x < 5 ? 6 : 0;
		if (kind === 'q') return middle * (late ? 6 : 1);
		return late ? middle * 14 : y === 7 && (x > 5 || x < 3) ? 34 : y === 7 ? 4 : -30;
	}
	// How good it is for whoever's turn it is, in hundredths of a pawn
	function score({ board, turn }) {
		const late = board.reduce((sum, piece) => sum + (piece && !'pk'.includes(piece.toLowerCase()) ? WORTH[piece.toLowerCase()] : 0), 0) < 26; let sum = 0;
		board.forEach((piece, i) => { if (!piece) return; const isWhite = sideOf(piece) === 'w', kind = piece.toLowerCase(); sum += (isWhite ? 1 : -1) * (WORTHS[kind] + place(kind, i % 8, isWhite ? i >> 3 : 7 - (i >> 3), late)); });
		return turn === 'w' ? sum : -sum;
	}
	const order = all => all.sort((a, b) => (b.take ? WORTHS[b.take.toLowerCase()] * 10 - WORTHS[b.piece.toLowerCase()] : 0) + (b.turn === 'q' ? 9000 : 0) - (a.take ? WORTHS[a.take.toLowerCase()] * 10 - WORTHS[a.piece.toLowerCase()] : 0) - (a.turn === 'q' ? 9000 : 0));
	const MATE = 100000, LATE = {};
	// The best that can be done from here. When it's looked deep enough, it still follows every capture to the end
	function look(position, deep, low, high, until) {
		if (Date.now() > until) throw LATE;
		if (deep <= 0) {
			let best = score(position); if (best >= high) return best;
			for (const move of order(moves(position).filter(({ take, turn }) => take || turn === 'q'))) { best = Math.max(best, -look(play(position, move), deep - 1, -high, -Math.max(low, best), until)); if (best >= high || deep < -5) break; }
			return best;
		}
		const all = order(moves(position)); if (!all.length) return inCheck(position, position.turn) ? -MATE - deep : 0;
		if (position.still >= 100) return 0;
		let best = -Infinity;
		for (const move of all) { best = Math.max(best, -look(play(position, move), deep - 1, -high, -Math.max(low, best), until)); if (best >= high) break; }
		return best;
	}
	// Its move. deep is how many moves ahead it looks, time is the longest it may take (in thousandths of a second), and slip is
	// how often it plays any move at all, so that beginners can win
	function choose(position, { deep = 3, time = 900, slip = 0, random = Math.random } = {}) {
		let all = order(moves(position)); if (!all.length) return null;
		if (random() < slip) return { move: all[Math.floor(random() * all.length)], score: 0 };
		const until = Date.now() + time; let best = { move: all[0], score: 0 };
		for (let depth = 1; depth <= deep; depth++) try {
			const scored = []; let low = -Infinity;
			for (const move of all) { const value = -look(play(position, move), depth - 1, -Infinity, -low + 12, until) + (depth === 1 ? 0 : random() * 8); scored.push({ move, score: value }); low = Math.max(low, value); }
			scored.sort((a, b) => b.score - a.score); best = scored[0]; all = scored.map(({ move }) => move);
			if (best.score > MATE / 2) break;
		} catch (stopped) { if (stopped !== LATE) throw stopped; break; }
		return best;
	}
	return { choose, score, MATE };
})();
