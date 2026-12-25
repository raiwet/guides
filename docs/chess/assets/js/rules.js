// The rules of chess. Nothing here touches the page.
// A position is { board, turn, castle, passant, still, move }. board is 64 squares from a8 to h1: 'P' is a white pawn, 'p' a black one,
// and '' is empty. A move is { from, to, piece, take, turn: 'q' if a pawn becomes a queen, castle, passant }
const Rules = (function () {
	const START = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1', NAMES = { p: 'pawn', n: 'knight', b: 'bishop', r: 'rook', q: 'queen', k: 'king' }, WORTH = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 };
	const sideOf = piece => piece === '' ? '' : piece < 'a' ? 'w' : 'b', other = side => side === 'w' ? 'b' : 'w', name = at => 'abcdefgh'[at % 8] + (8 - (at >> 3)), at = name => 'abcdefgh'.indexOf(name[0]) + (8 - Number(name[1])) * 8;
	const isDark = square => (square % 8 + (square >> 3)) % 2 === 1;
	const JUMPS = [[1, 2], [2, 1], [2, -1], [1, -2], [-1, -2], [-2, -1], [-2, 1], [-1, 2]], STRAIGHT = [[1, 0], [-1, 0], [0, 1], [0, -1]], SLANT = [[1, 1], [1, -1], [-1, 1], [-1, -1]], ALL = [...STRAIGHT, ...SLANT];
	const WAYS = { n: JUMPS, b: SLANT, r: STRAIGHT, q: ALL, k: ALL }, step = (from, [x, y]) => { const file = from % 8 + x, row = (from >> 3) + y; return file < 0 || file > 7 || row < 0 || row > 7 ? -1 : row * 8 + file; };

	// Reads a position written as FEN. Gives { wrong } if it can't be one
	function read(text) {
		const [rows, turn = 'w', castle = '-', passant = '-', still = '0', move = '1'] = String(text).trim().split(/\s+/), lines = rows.split('/');
		if (lines.length !== 8) return { wrong: 'A position has eight rows, with / between them.' };
		const board = [];
		for (const line of lines) { let count = 0; for (const sign of line) if (/[1-8]/.test(sign)) { count += Number(sign); for (let i = 0; i < Number(sign); i++) board.push(''); } else if (/[pnbrqkPNBRQK]/.test(sign)) { count++; board.push(sign); } else return { wrong: `“${sign}” isn’t a piece.` }; if (count !== 8) return { wrong: `The row “${line.slice(0, 12)}” doesn’t have eight squares.` }; }
		if (!/^[wb]$/.test(turn)) return { wrong: 'After the rows, say whose turn it is: w or b.' };
		if (board.filter(piece => piece === 'K').length !== 1 || board.filter(piece => piece === 'k').length !== 1) return { wrong: 'Each side needs one king.' };
		if ([...board.slice(0, 8), ...board.slice(56)].some(piece => piece.toLowerCase() === 'p')) return { wrong: 'A pawn can’t be on the first or last row.' };
		const kept = [...castle].filter(sign => ({ K: board[60] === 'K' && board[63] === 'R', Q: board[60] === 'K' && board[56] === 'R', k: board[4] === 'k' && board[7] === 'r', q: board[4] === 'k' && board[0] === 'r' })[sign]).join('');
		const position = { board, turn, castle: kept, passant: /^[a-h][36]$/.test(passant) ? at(passant) : -1, still: Number(still) || 0, move: Number(move) || 1 };
		if (inCheck(position, other(turn))) return { wrong: `It’s ${turn === 'w' ? 'White' : 'Black'}’s turn, but the other king is in check. That can’t happen.` };
		return position;
	}
	function write({ board, turn, castle, passant, still, move }) {
		const rows = Array.from({ length: 8 }, (_, row) => board.slice(row * 8, row * 8 + 8).map(piece => piece || '1').join('').replace(/1+/g, ones => ones.length));
		return `${rows.join('/')} ${turn} ${castle || '-'} ${passant < 0 ? '-' : name(passant)} ${still} ${move}`;
	}

	// Which squares a side's pieces attack this one from
	function attackers(board, square, side) {
		const found = [], is = (at, kind) => at >= 0 && board[at] !== '' && sideOf(board[at]) === side && board[at].toLowerCase() === kind;
		for (const x of [-1, 1]) { const from = step(square, [x, side === 'w' ? 1 : -1]); if (is(from, 'p')) found.push(from); }
		for (const way of JUMPS) { const from = step(square, way); if (is(from, 'n')) found.push(from); }
		for (const way of ALL) { const near = step(square, way); if (is(near, 'k')) found.push(near); const kind = way[0] && way[1] ? 'b' : 'r'; let on = near; while (on >= 0 && board[on] === '') on = step(on, way); if (is(on, kind) || is(on, 'q')) found.push(on); }
		return found;
	}
	const kingOf = (board, side) => board.indexOf(side === 'w' ? 'K' : 'k'), inCheck = ({ board }, side) => attackers(board, kingOf(board, side), other(side)).length > 0;

	// Where a piece could go, before asking if it leaves its king in check
	function reach({ board, turn, castle, passant }, from) {
		const piece = board[from], kind = piece.toLowerCase(), found = [], add = (to, more = {}) => found.push({ from, to, piece, take: board[to], ...more });
		if (kind === 'p') {
			const up = turn === 'w' ? -1 : 1, last = turn === 'w' ? 0 : 7, put = (to, more) => { if (to >> 3 === last) for (const into of 'qrbn') add(to, { ...more, turn: into }); else add(to, more); };
			const one = step(from, [0, up]);
			if (one >= 0 && board[one] === '') { put(one); const two = step(one, [0, up]); if (from >> 3 === (turn === 'w' ? 6 : 1) && board[two] === '') put(two); }
			for (const x of [-1, 1]) { const to = step(from, [x, up]); if (to < 0) continue; if (board[to] !== '' && sideOf(board[to]) !== turn) put(to); else if (to === passant && board[to] === '') add(to, { passant: true, take: turn === 'w' ? 'p' : 'P' }); }
			return found;
		}
		for (const way of WAYS[kind]) { let to = step(from, way); while (to >= 0) { if (board[to] === '') add(to); else { if (sideOf(board[to]) !== turn) add(to); break; } if (kind === 'n' || kind === 'k') break; to = step(to, way); } }
		if (kind === 'k') {
			const home = turn === 'w' ? 60 : 4, foe = other(turn), free = list => list.every(at => board[at] === ''), safe = list => list.every(at => !attackers(board, at, foe).length);
			if (from === home && castle.includes(turn === 'w' ? 'K' : 'k') && free([home + 1, home + 2]) && safe([home, home + 1, home + 2])) add(home + 2, { castle: 'O-O' });
			if (from === home && castle.includes(turn === 'w' ? 'Q' : 'q') && free([home - 1, home - 2, home - 3]) && safe([home, home - 1, home - 2])) add(home - 2, { castle: 'O-O-O' });
		}
		return found;
	}
	function play(position, { from, to, piece, take, turn: into, castle: castled, passant: passing }) {
		const board = [...position.board], { turn } = position, isPawn = piece.toLowerCase() === 'p';
		board[to] = into ? (turn === 'w' ? into.toUpperCase() : into) : piece; board[from] = '';
		if (passing) board[to + (turn === 'w' ? 8 : -8)] = '';
		if (castled === 'O-O') { board[to - 1] = board[to + 1]; board[to + 1] = ''; }
		if (castled === 'O-O-O') { board[to + 1] = board[to - 2]; board[to - 2] = ''; }
		let castle = position.castle; if (castle) for (const [square, signs] of [[60, 'KQ'], [63, 'K'], [56, 'Q'], [4, 'kq'], [7, 'k'], [0, 'q']]) if (from === square || to === square) castle = [...castle].filter(sign => !signs.includes(sign)).join('');
		return { board, turn: other(turn), castle, passant: isPawn && Math.abs(to - from) === 16 ? (from + to) / 2 : -1, still: isPawn || take ? 0 : position.still + 1, move: position.move + (turn === 'b' ? 1 : 0) };
	}
	const legal = (position, move) => !inCheck(play(position, move), position.turn);
	function moves(position, from) { const all = []; position.board.forEach((piece, i) => { if (piece !== '' && sideOf(piece) === position.turn && (from === undefined || from === i)) all.push(...reach(position, i)); }); return all.filter(move => legal(position, move)); }
	const canMove = position => position.board.some((piece, i) => piece !== '' && sideOf(piece) === position.turn && reach(position, i).some(move => legal(position, move)));

	// Neither side could ever give mate
	function tooFew(board) {
		const left = board.map((piece, i) => [piece.toLowerCase(), i]).filter(([kind]) => kind && kind !== 'k');
		return !left.length || (left.length === 1 && 'nb'.includes(left[0][0])) || (left.every(([kind]) => kind === 'b') && new Set(left.map(([, i]) => isDark(i))).size === 1);
	}
	// playing, check, mate, stalemate, or a draw: few (nothing left to mate with) or fifty
	function status(position) { const check = inCheck(position, position.turn); if (!canMove(position)) return check ? 'mate' : 'stalemate'; return tooFew(position.board) ? 'few' : position.still >= 100 ? 'fifty' : check ? 'check' : 'playing'; }

	// A move, as chess players write it: Nf3, exd5, O-O, e8=Q+
	function say(position, move) {
		const { from, to, piece, take, turn: into, castle } = move, kind = piece.toLowerCase(), next = play(position, move), after = status(next), end = after === 'mate' ? '#' : inCheck(next, next.turn) ? '+' : '';
		if (castle) return castle + end;
		if (kind === 'p') return `${take ? `${name(from)[0]}x` : ''}${name(to)}${into ? `=${into.toUpperCase()}` : ''}${end}`;
		const twins = kind === 'k' ? [] : moves(position).filter(one => one.to === to && one.piece === piece && one.from !== from), [file, row] = name(from), which = !twins.length ? '' : twins.every(one => name(one.from)[0] !== file) ? file : twins.every(one => name(one.from)[1] !== row) ? row : file + row;
		return `${kind.toUpperCase()}${which}${take ? 'x' : ''}${name(to)}${end}`;
	}
	const bare = words => words.replace(/[+#!?]/g, '').replace(/0/g, 'O').replace('=', '').replace('x', '');
	const find = (position, words) => { const all = moves(position), want = bare(words); return all.find(move => bare(say(position, move)) === want) ?? all.find(move => { const { from, to, turn: into } = move; return name(from) + name(to) + (into ?? '') === words.toLowerCase(); }) ?? null; };
	// Plays a list of written moves. Gives every position along the way, and wrong: the first one that can't be played
	function follow(list, from = START) { let position = read(from); const all = [{ position, words: '' }]; for (const words of list) { const move = find(position, words); if (!move) return { all, wrong: words }; const said = say(position, move); position = play(position, move); all.push({ position, words: said, move }); } return { all, wrong: null }; }
	// The moves out of a pasted game: numbers, notes, and results taken off
	const words = text => String(text).replace(/\[[^\]]*\]/g, ' ').replace(/\{[^}]*\}/g, ' ').replace(/;[^\n]*/g, ' ').replace(/\$\d+/g, ' ').replace(/\d+\s*\.+/g, ' ').replace(/(1-0|0-1|1\/2-1\/2|½-½|\*)\s*$/, ' ').split(/\s+/).filter(Boolean);

	// What each side has, in pawns, and what a trade on one square comes to for whoever starts it
	const worth = board => board.reduce((all, piece) => { if (piece) all[sideOf(piece)] += WORTH[piece.toLowerCase()]; return all; }, { w: 0, b: 0 });
	function trade(position, move) {
		const next = play(position, move), gain = (WORTH[move.take.toLowerCase()] ?? 0) + (move.turn ? WORTH[move.turn] - 1 : 0), back = moves(next).filter(({ to, turn }) => to === move.to && (!turn || turn === 'q')).sort((a, b) => cost(a) - cost(b))[0];
		return gain - (back ? Math.max(0, trade(next, back)) : 0);
	}
	const cost = ({ piece }) => WORTH[piece.toLowerCase()] || 100;
	const count = (position, deep) => { const all = moves(position); return deep === 1 ? all.length : all.reduce((sum, move) => sum + count(play(position, move), deep - 1), 0); };
	return { START, NAMES, WORTH, sideOf, other, name, at, isDark, read, write, attackers, inCheck, reach, moves, play, status, say, find, follow, words, worth, trade, count };
})();
