// Sums with matrices. Nothing here touches the page. A matrix is a list of rows: [[1, 2], [3, 4]].
const Matrices = (function () {
	const turned = rows => rows[0].map((_, j) => rows.map(row => row[j])), size = rows => [rows.length, rows[0].length], same = count => Array.from({ length: count }, (_, i) => Array.from({ length: count }, (_, j) => i === j ? 1 : 0));
	const dot = (a, b) => a.reduce((sum, value, i) => sum + value * b[i], 0), long = list => Math.hypot(...list), angle = (a, b) => Maths.degrees(Math.acos(Math.min(1, Math.max(-1, dot(a, b) / long(a) / long(b)))));
	const cross = ([a, b, c], [d, e, f]) => [b * f - c * e, c * d - a * f, a * e - b * d];
	const multiply = (a, b) => { const down = turned(b); return a.map(row => down.map(column => dot(row, column))); }, apply = (rows, list) => rows.map(row => dot(row, list));
	const largest = rows => Math.max(...rows.flat().map(Math.abs), 0), tidy = (rows, tiny) => rows.map(row => row.map(value => { const whole = Math.round(value); return Math.abs(value - whole) < tiny ? whole + 0 : value; }));

	// Elimination: clears each column but one, until each row says one thing. pivots are the columns that lead a row. Rows
	// are swapped to put the biggest number on top, which keeps rounding small. Only the first few columns are cleared
	function reduce(start, columns = start[0].length) {
		const rows = start.map(row => [...row]), tiny = 1e-10 * Math.max(1e-300, largest(start.map(row => row.slice(0, columns)))), pivots = [];
		let at = 0, turn = 1, volume = 1;
		for (let j = 0; j < columns && at < rows.length; j++) {
			let best = at;
			for (let i = at + 1; i < rows.length; i++) if (Math.abs(rows[i][j]) > Math.abs(rows[best][j])) best = i;
			if (Math.abs(rows[best][j]) <= tiny) continue;
			if (best !== at) { [rows[at], rows[best]] = [rows[best], rows[at]]; turn = -turn; }
			const lead = rows[at][j];
			volume *= lead;
			rows[at] = rows[at].map(value => value / lead);
			for (let i = 0; i < rows.length; i++) if (i !== at) { const by = rows[i][j]; if (by) rows[i] = rows[i].map((value, k) => k === j ? 0 : value - by * rows[at][k]); }
			pivots.push(j);
			at++;
		}
		return { rows, pivots, rank: pivots.length, volume: volume * turn };
	}
	const rank = rows => reduce(rows).rank;
	const determinant = rows => { const { rank, volume } = reduce(rows); return rank < rows.length ? 0 : volume; };
	function inverse(rows) { const count = rows.length, { rows: made, rank } = reduce(rows.map((row, i) => [...row, ...same(count)[i]]), count); return rank < count ? null : tidy(made.map(row => row.slice(count)), 1e-12); }
	// Ax = b. Gives { kind: 'one', x }, { kind: 'none' } or { kind: 'many', x, free }: one answer, and which way you can slide from it
	function solve(rows, b) {
		const count = rows[0].length, most = Math.max(largest(rows), 1e-300), { rows: made, pivots, rank } = reduce(rows.map((row, i) => [...row, b[i]]), count);
		if (made.slice(rank).some(row => Math.abs(row[count]) > 1e-9 * Math.max(most, ...b.map(Math.abs)))) return { kind: 'none' };
		const x = Array(count).fill(0);
		pivots.forEach((j, i) => { x[j] = made[i][count]; });
		const free = Array.from({ length: count }, (_, j) => j).filter(j => !pivots.includes(j)).map(j => { const way = Array(count).fill(0); way[j] = 1; pivots.forEach((k, i) => { way[k] = -made[i][j]; }); return tidy([way], 1e-12)[0]; });
		return { kind: free.length ? 'many' : 'one', x: tidy([x], 1e-12)[0], free };
	}
	// The closest there is to an answer, when there are more equations than unknowns: least squares. null if there isn't just one
	function closest(rows, b) { const down = turned(rows), made = solve(multiply(down, rows), apply(down, b)); if (made.kind !== 'one') return null; return { x: made.x, off: long(apply(rows, made.x).map((value, i) => value - b[i])) }; }

	const isEven = rows => rows.length === rows[0].length && rows.every((row, i) => row.every((value, j) => Math.abs(value - rows[j][i]) <= 1e-12 * largest(rows)));  // the same across its diagonal
	const unit = list => { const size = long(list), lead = list.find(value => Math.abs(value) > 1e-9 * size) ?? 1; return list.map(value => value / size * Math.sign(lead) + 0); };
	// Eigenvalues, biggest first, each with a direction. For a 2 by 2, or one that's the same across its diagonal.
	// Gives [{ value, way }], { turns: true } if nothing keeps its direction, or null if this can't do it
	function eigen(rows) {
		const count = rows.length;
		if (isEven(rows)) {  // Jacobi's way: turn it a little at a time until only the diagonal is left
			const now = rows.map(row => [...row]), ways = same(count);
			for (let sweep = 0; sweep < 100; sweep++) {
				let off = 0;
				for (let p = 0; p < count; p++) for (let q = p + 1; q < count; q++) {
					off += now[p][q] ** 2;
					if (Math.abs(now[p][q]) < 1e-300) continue;
					const half = (now[q][q] - now[p][p]) / (2 * now[p][q]), t = (half >= 0 ? 1 : -1) / (Math.abs(half) + Math.hypot(half, 1)), c = 1 / Math.hypot(t, 1), s = t * c;
					for (let k = 0; k < count; k++) { const [a, b] = [now[k][p], now[k][q]]; now[k][p] = c * a - s * b; now[k][q] = s * a + c * b; }
					for (let k = 0; k < count; k++) { const [a, b] = [now[p][k], now[q][k]]; now[p][k] = c * a - s * b; now[q][k] = s * a + c * b; }
					for (let k = 0; k < count; k++) { const [a, b] = [ways[k][p], ways[k][q]]; ways[k][p] = c * a - s * b; ways[k][q] = s * a + c * b; }
				}
				if (off <= 1e-28 * largest(rows) ** 2) break;
			}
			const tiny = 1e-12 * Math.max(1, largest(rows));
			return now.map((row, i) => ({ value: tidy([[row[i]]], tiny)[0][0], way: unit(ways.map(way => way[i])) })).sort((a, b) => b.value - a.value);
		}
		if (count !== 2) return null;
		const [[a, b], [c, d]] = rows, half = (a + d) / 2, inside = half * half - (a * d - b * c);
		if (inside < -1e-12 * largest(rows) ** 2) return { turns: true };
		const root = Math.sqrt(Math.max(0, inside)), wayOf = value => unit(Math.abs(b) > Math.abs(c) ? [b, value - a] : [value - d, c]);
		return (root === 0 ? [half] : [half + root, half - root]).map(value => ({ value: tidy([[value]], 1e-12 * Math.max(1, largest(rows)))[0][0], way: wayOf(value) }));
	}

	// Reads what's typed or pasted: a row on each line, or with ; between. Gives { rows } or { problem }
	function read(words, name = 'The matrix') {
		const lines = String(words).replace(/\u2212/g, '-').replace(/[[\](){}|]/g, ' ').split(/[\n;]/).map(line => line.trim()).filter(Boolean), rows = lines.map(line => line.split(/[\s,]+/).filter(Boolean).map(cell => { const [top, under, ...more] = cell.split('/'); return more.length || top === '' || under === '' ? NaN : Number(top) / (under === undefined ? 1 : Number(under)); }));
		if (!rows.length) return { problem: `${name} is empty. Type a row on each line, with spaces between the numbers.` };
		const bad = rows.findIndex(row => !row.every(Number.isFinite));
		if (bad >= 0) return { problem: `${name}: row ${bad + 1} has something that isn’t a number.` };
		const odd = rows.findIndex(row => row.length !== rows[0].length);
		if (odd >= 0) return { problem: `${name}: row ${odd + 1} has ${rows[odd].length} number${rows[odd].length === 1 ? '' : 's'}, but the first has ${rows[0].length}. Use a 0 for anything that isn’t there.` };
		return rows.length > 8 || rows[0].length > 8 ? { problem: `${name} is too big. Up to 8 by 8.` } : { rows };
	}

	return { turned, size, same, dot, long, angle, cross, multiply, apply, reduce, rank, determinant, inverse, solve, closest, isEven, eigen, read };
})();
