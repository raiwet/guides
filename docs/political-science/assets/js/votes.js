// Turns votes into seats and winners, and works out polls, coalitions and games. Nothing here touches the page.
//   share(votes, seats, how, floor)   seats for each party. how: dhondt, sainte (Sainte-Laguë) or largest. floor is the least share, 0 to 1
//   uneven(votes, seats)              how far seats are from votes (Gallagher's index)      parties(list)  the effective number of parties
//   readBallots(words)                lines like "45: A > B > C" to { ballots: [{ many, order }], names } or { problem }
//   winners(ballots, names)           who wins by each way of counting
//   margin(share, people)             a poll's margin of error, 19 times in 20
//   groups(seats)                     who could govern together, and how often each one is needed (Banzhaf)
//   settle(game)                      where two players end up: { stable, one, two }
const Votes = (function () {
	const sum = list => list.reduce((a, b) => a + b, 0);
	function share(votes, seats, how = 'dhondt', floor = 0) {
		const all = sum(votes), counted = votes.map(vote => all && vote / all >= floor ? vote : 0), left = sum(counted), given = votes.map(() => 0);
		if (!left) return given;
		if (how === 'largest') {
			const exact = counted.map(vote => vote / left * seats); exact.forEach((value, i) => { given[i] = Math.floor(value + 1e-9); });
			const order = exact.map((value, i) => [value - given[i], counted[i], i]).filter(([, vote]) => vote).sort((a, b) => b[0] - a[0] || b[1] - a[1]);
			for (let i = 0, spare = seats - sum(given); i < spare; i++) given[order[i % order.length][2]]++;
			return given;
		}
		for (let i = 0; i < seats; i++) { let best = 0; counted.forEach((vote, j) => { const score = k => counted[k] / (how === 'sainte' ? 2 * given[k] + 1 : given[k] + 1); if (score(j) > score(best) + 1e-12) best = j; }); given[best]++; }
		return given;
	}
	const parts = list => { const all = sum(list); return list.map(value => all ? value / all : 0); };
	const uneven = (votes, seats) => { const v = parts(votes), s = parts(seats); return Math.sqrt(sum(v.map((value, i) => (100 * (value - s[i])) ** 2)) / 2); };
	const parties = list => { const all = sum(parts(list).map(value => value ** 2)); return all ? 1 / all : 0; };

	function readBallots(words) {
		const ballots = [], names = [];
		for (const [i, line] of String(words).split('\n').map(line => line.trim()).filter(Boolean).entries()) {
			const [, count, rest] = line.match(/^(\d[\d,]*)\s*[:x×]?\s*(.+)$/) ?? [];
			if (!count) return { problem: `Line ${i + 1} needs a number first, like: 45: A > B > C` };
			const order = rest.split(/\s*[>,]\s*/).map(name => name.trim()).filter(name => /[\p{L}\p{N}]/u.test(name)), again = order.find((name, j) => order.indexOf(name) !== j);
			if (!order.length) return { problem: `Line ${i + 1} doesn’t name anyone.` };
			if (again) return { problem: `Line ${i + 1} has ${again} twice.` };
			ballots.push({ many: Number(count.replace(/,/g, '')), order }); for (const name of order) if (!names.includes(name)) names.push(name);
		}
		if (names.length > 8) return { problem: 'That’s more than 8 names. Check the spelling is the same on each line.' };
		return ballots.length ? { ballots, names } : { problem: 'Type the ballots, one kind on each line, like: 45: A > B > C' };
	}
	// Whoever isn't on a ballot counts as tied for last on it
	const tops = (ballots, left) => Object.fromEntries(left.map(name => [name, sum(ballots.filter(({ order }) => order.find(one => left.includes(one)) === name).map(({ many }) => many))]));
	const best = scores => { const most = Math.max(...Object.values(scores)); return Object.keys(scores).filter(name => scores[name] === most); };
	const over = (ballots, a, b) => sum(ballots.filter(({ order }) => { const [i, j] = [order.indexOf(a), order.indexOf(b)]; return i >= 0 && (j < 0 || i < j); }).map(({ many }) => many));
	function winners(ballots, names) {
		const first = tops(ballots, names), rounds = []; let left = [...names];
		for (;;) { const now = tops(ballots, left), all = sum(Object.values(now)), [lead] = best(now), low = Math.min(...Object.values(now)); rounds.push(now); if (left.length < 2 || now[lead] * 2 > all) break; const out = left.filter(name => now[name] === low); if (out.length === left.length) break; left = left.filter(name => !out.includes(name)); }
		const ranked = [...names].sort((a, b) => first[b] - first[a]), second = ranked[1], clear = names.length < 3 || first[second] > first[ranked[2]], final = tops(ballots, ranked.slice(0, 2));
		const borda = Object.fromEntries(names.map(name => [name, sum(ballots.map(({ many, order }) => { const at = order.indexOf(name), missing = names.length - order.length; return many * (at >= 0 ? names.length - 1 - at : (missing - 1) / 2); }))]));
		const beats = names.filter(a => names.every(b => a === b || over(ballots, a, b) > over(ballots, b, a)));
		return { most: best(first), ranked: best(rounds.at(-1)), runoff: names.length < 2 ? names : clear ? best(final) : [], points: best(borda), pairs: beats, first, rounds, borda };
	}

	const margin = (part, people) => 1.96 * Math.sqrt(part * (1 - part) / people);
	const leadMargin = (a, b, people) => 1.96 * Math.sqrt((a + b - (a - b) ** 2) / people);

	function groups(seats) {
		const all = sum(seats), need = Math.floor(all / 2) + 1, least = [], key = seats.map(() => 0);
		for (let i = 1; i < 2 ** seats.length; i++) { const inside = seats.map((_, j) => j).filter(j => i >> j & 1 && seats[j]), total = sum(inside.map(j => seats[j])); if (inside.length !== seats.filter((_, j) => i >> j & 1).length || total < need) continue; const needed = inside.filter(j => total - seats[j] < need); for (const j of needed) key[j]++; if (needed.length === inside.length) least.push({ inside, total }); }
		const turns = sum(key); return { need, least: least.sort((a, b) => a.inside.length - b.inside.length || b.total - a.total), power: key.map(value => turns ? value / turns : 0) };
	}

	// game: [[[a, b], [a, b]], [[a, b], [a, b]]]: what each gets, by the first one's choice and then the second's
	function settle(game) {
		const stable = []; for (const i of [0, 1]) for (const j of [0, 1]) if (game[i][j][0] >= game[1 - i][j][0] && game[i][j][1] >= game[i][1 - j][1]) stable.push([i, j]);
		const always = gain => [0, 1].find(mine => [0, 1].every(theirs => gain(mine, theirs) >= gain(1 - mine, theirs)) && [0, 1].some(theirs => gain(mine, theirs) > gain(1 - mine, theirs)));
		return { stable, one: always((mine, theirs) => game[mine][theirs][0]) ?? null, two: always((mine, theirs) => game[theirs][mine][1]) ?? null };
	}

	// 25 people, 10 for one party and 15 for the other, cut into five districts three ways. Each string is a row
	const MAPS = { fair: ['ABCDE', 'ABCDE', 'ABCDE', 'ABCDE', 'ABCDE'], sweep: ['AAAAA', 'BBBBB', 'CCCCC', 'DDDDD', 'EEEEE'], upset: ['AAADD', 'BAADD', 'BBBBD', 'CCCCE', 'CEEEE'] }, isFirst = across => across < 2;
	const wins = map => { const count = {}; MAPS[map].forEach(row => [...row].forEach((name, x) => { count[name] = (count[name] ?? 0) + (isFirst(x) ? 1 : 0); })); return Object.values(count).filter(many => many >= 3).length; };

	return { sum, share, parts, uneven, parties, readBallots, winners, over, margin, leadMargin, groups, settle, MAPS, isFirst, wins };
})();
