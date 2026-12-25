(function () {
	const { say, whole } = Draw, { sum, share, uneven, parties, readBallots, winners, over, margin, leadMargin, groups, settle } = Votes, { GAMES } = Ideas;

	// The lessons, the problems and the tabs are the shared part of every guide: learn.js. ToolParts is in learn-parts.js
	const learn = Learn({ key: 'political-science-guide' }), { el, start, number, box, pasteBox, pills, result, problem } = learn;
	const { typed, figure, pair, note, table, select, example, unread, UNREAD } = ToolParts(learn);
	const LOOKS = ['fill-second', 'fill-main', 'fill-third', 'fill-soft', 'fill-faint'], look = i => LOOKS[Math.min(i, 4)], list = names => names.length < 2 ? names.join('') : `${names.slice(0, -1).join(', ')} and ${names.at(-1)}`;
	// Lines like "Red 45" to { rows: [{ name, value }] }, or { problem }
	function readList(id, isWhole) {
		const rows = []; for (const [i, line] of String(typed(id)).split('\n').map(line => line.trim()).filter(Boolean).entries()) { const [, name, count] = line.match(/^(.*?)[\s:;,=]*(\d[\d,]*\.?\d*)\s*%?$/) ?? [], value = Number(count?.replace(/,/g, '')); if (count === undefined) return { problem: `Line ${i + 1} needs a name and a number, like: Red 45` }; if (isWhole && !Number.isInteger(value)) return { problem: `Line ${i + 1}: seats are whole numbers.` }; rows.push({ name: name.trim() || `Party ${i + 1}`, value }); }
		return rows.length ? { rows } : { problem: 'Type a party and a number on each line, like: Red 45' };
	}
	const WAYS = [['dhondt', 'D’Hondt'], ['sainte', 'Sainte-Laguë'], ['largest', 'Largest remainder']];

	const TOOLS = {
		seats: { name: 'Seat allocation', about: 'Shares out seats by votes, three ways, and says how close they are to matching.', fields: () => [pasteBox('seats-votes', 'Votes, one party on each line', 'Red 43.8\nBlue 41.3\nGreen 6.3', 6), pair(box('seats-many', 'Seats', '343'), box('seats-floor', 'Least share to get in, %', '0')), pills('seats-how', 'Shared out by', WAYS), example('seats', { 'seats-votes': 'Liberal 43.8\nConservative 41.3\nBloc Québécois 6.3\nNDP 6.3\nGreen 1.2', 'seats-many': '343', 'seats-floor': '0', 'seats-how': 'dhondt' })],
			answer() {
				if (!String(typed('seats-votes')).trim()) return problem('Type a party and its votes on each line, like: Red 45');
				const { rows, problem: wrong } = readList('seats-votes'), many = number('seats-many') ?? 100, floor = number('seats-floor') ?? 0, how = typed('seats-how', 'dhondt');
				if (wrong) return problem(wrong);
				if (unread(['seats-many', 'seats-floor'])) return problem(UNREAD);
				if (!(Number.isInteger(many) && many >= 1 && many <= 2000)) return problem('Seats are a whole number, from 1 to 2,000.');
				if (!(floor >= 0 && floor <= 50)) return problem('The least share goes from 0 to 50%.');
				if (rows.length > 20) return problem('Use up to 20 parties.');
				const votes = rows.map(({ value }) => value), total = sum(votes); if (!total) return problem('Somebody needs at least one vote.');
				const given = Object.fromEntries(WAYS.map(([id]) => [id, share(votes, many, id, floor / 100)])), mine = given[how], order = rows.map((_, i) => i).sort((a, b) => votes[b] - votes[a]), need = Math.floor(many / 2) + 1, top = order[0], lost = sum(votes.filter(vote => vote / total < floor / 100));
				if (!sum(mine)) return problem('Nobody reached the least share.');
				return [result(mine[top] >= need ? `${rows[top].name} has a majority` : 'Nobody has a majority', `It takes ${whole(need)} of ${whole(many)}. ${rows[top].name} would have ${whole(mine[top])}.`, lost ? `${say(lost / total * 100)}% of the votes were for parties under the minimum, and elected nobody.` : ''), ...(many <= 700 ? [figure({ chamber: { need, parties: order.filter(i => mine[i]).map((i, k) => ({ name: rows[i].name, seats: mine[i], look: look(k) })) } })] : []),
					table(['', 'Votes', ...WAYS.map(([, name]) => name)], order.map(i => [rows[i].name, `${say(votes[i] / total * 100)}%`, ...WAYS.map(([id]) => String(given[id][i]))])), table(null, [['How uneven (Gallagher)', say(uneven(votes, mine), 2)], ['Parties that count, by votes', say(parties(votes), 2)], ['Parties that count, by seats', say(parties(mine), 2)]]), note('Under 5 on Gallagher’s scale is a close match. Canada’s own elections have come out from about 5 to 13 since 2015. The example is Canada’s 2025 vote, as if the whole country were one district. Nobody would really do it that way, and people might vote differently if they did.')];
			} },

		ranked: { name: 'Ranked ballots', about: 'Who wins from the same ranked ballots, counted five ways.', fields: () => [pasteBox('ranked-ballots', 'Ballots: how many, then the order', '42: Ana > Ben > Cy\n35: Cy > Ben > Ana\n23: Ben > Cy > Ana', 7), note('One line for each kind of ballot. Leave out anyone a voter didn’t rank.'), example('ranked', { 'ranked-ballots': '42: Ana > Ben > Cy\n35: Cy > Ben > Ana\n23: Ben > Cy > Ana' })],
			answer() {
				const { ballots, names, problem: wrong } = readBallots(typed('ranked-ballots'));
				if (wrong) return problem(wrong);
				if (names.length < 2) return problem('There have to be at least two people to choose from.');
				const made = winners(ballots, names), all = sum(ballots.map(({ many }) => many)), WAY = [['Most first choices', made.most], ['Top two run off', made.runoff], ['Instant runoff', made.ranked], ['Points (Borda)', made.points], ['Beats everyone, one on one', made.pairs]], found = new Set(WAY.flatMap(([, who]) => who.length === 1 ? who : []));
				if (!all) return problem('There are no ballots yet. Put a number at the start of each line.');
				return [result(found.size === 1 && WAY.every(([, who]) => who.length === 1) ? `${[...found][0]} wins every way` : found.size > 1 ? 'It depends how you count' : 'It’s close', `${whole(all)} ballots, and ${names.length} to choose from.`), table(['Counted by', 'Winner'], WAY.map(([name, who], i) => [name, who.length === 1 ? who[0] : who.length ? `Tie: ${list(who)}` : i === 1 ? 'A tie for second' : 'Nobody does'])), el('h3', { textContent: 'Instant runoff, round by round' }), table(['', ...made.rounds.map((_, i) => `Round ${i + 1}`)], [...names].sort((a, b) => made.first[b] - made.first[a]).map(name => [name, ...made.rounds.map(round => name in round ? whole(round[name]) : 'out')])),
					el('h3', { textContent: 'One on one' }), table(['', ...names], names.map(a => [a, ...names.map(b => a === b ? '–' : `${whole(over(ballots, a, b))}`)])), note('Read across: how many voters put that one ahead of the one at the top. Anyone left off a ballot counts as tied for last on it. Tied for last place in a round, they all go out together.')];
			} },

		coalition: { name: 'Coalitions', about: 'Who could govern together, and how much each party is really needed.', fields: () => [pasteBox('coalition-seats', 'Seats, one party on each line', 'Red 45\nBlue 40\nGreen 15', 6), example('coalition', { 'coalition-seats': 'Red 48\nBlue 47\nGreen 5' })],
			answer() {
				if (!String(typed('coalition-seats')).trim()) return problem('Type a party and its seats on each line, like: Red 45');
				const { rows, problem: wrong } = readList('coalition-seats', true);
				if (wrong) return problem(wrong);
				const parties = rows.filter(({ value }) => value).sort((a, b) => b.value - a.value);
				if (parties.length < 1) return problem('Somebody needs at least one seat.');
				if (parties.length > 12) return problem('Use up to 12 parties.');
				const seats = parties.map(({ value }) => value), all = sum(seats), { need, least, power } = groups(seats);
				return [result(seats[0] >= need ? `${parties[0].name} can govern alone` : `${least.length} way${least.length === 1 ? '' : 's'} to a majority`, `It takes ${need} of ${all}.`), ...(all <= 700 ? [figure({ chamber: { need, parties: parties.map(({ name, value }, i) => ({ name, seats: value, look: look(i) })) } })] : []), table(['', 'Of the seats', 'Of the power'], parties.map(({ name, value }, i) => [name, `${say(value / all * 100, 2)}%`, `${say(power[i] * 100, 2)}%`])), ...(seats[0] >= need ? [] : [el('h3', { textContent: 'With nobody to spare' }), table(['Together', 'Seats'], least.slice(0, 15).map(({ inside, total }) => [inside.map(i => parties[i].name).join(' + '), String(total)])), ...(least.length > 15 ? [note(`Showing 15 of ${least.length}.`)] : [])]), note('Power here is how often a party can turn a win into a loss by leaving, out of every group there could be. It’s called the Banzhaf index. It doesn’t know who gets along with whom, and that often matters more.')];
			} },

		poll: { name: 'Poll accuracy', about: 'The margin of error for a poll, and whether a lead is real.', fields: () => [box('poll-people', 'People asked', '1000'), pair(box('poll-one', 'First party, %', '38'), box('poll-two', 'Second, % (if any)', '35')), example('poll', { 'poll-people': '1000', 'poll-one': '38', 'poll-two': '35' })],
			answer() {
				const ids = ['poll-people', 'poll-one', 'poll-two'], [people, one, two] = ids.map(number);
				if (unread(ids)) return problem(UNREAD);
				if (people === null || one === null) return problem('Type how many people were asked, and the first party’s percent.');
				if (!(people >= 10 && people <= 1e8)) return problem('Use at least 10 people.');
				if (!(one >= 0 && one <= 100) || (two !== null && !(two >= 0 && one + two <= 100))) return problem('Percents go from 0 to 100, and can’t add to more than that.');
				const shown = [one, two].filter(value => value !== null).map(value => ({ value, off: 100 * margin(value / 100, people) })), gap = two === null ? null : Math.abs(one - two), off = two === null ? null : 100 * leadMargin(one / 100, two / 100, people);
				return [result(two === null ? `${say(one)}%, give or take ${say(shown[0].off, 2)}` : gap === 0 ? 'It’s even' : gap > off ? 'The lead is likely real' : 'It’s too close to say', two === null ? '' : `The gap is ${say(gap)} points, and the margin on a gap is ${say(off, 2)}.`, `The usual margin quoted for ${whole(people)} people is ${say(98 / Math.sqrt(people), 2)} points, 19 times in 20.`), table(['', 'Poll', 'Likely between'], shown.map(({ value, off }, i) => [i ? 'Second' : 'First', `${say(value)}%`, `${say(Math.max(0, value - off))}% and ${say(Math.min(100, value + off))}%`])), note(`To cut that in half, they’d have to ask ${whole(people * 4)}.`), note('This only covers luck, for people picked at random. Online panels aren’t, and no margin covers bad wording, or the kind of people who don’t answer. Real polls miss by about twice as much as the margin says.')];
			} },

		game: { name: 'Game theory', about: 'Where two players will end up, when each does what’s best for them.', fields: () => { const kind = typed('game-kind', 'prisoner'), [, , names] = GAMES[kind] ?? [, , ['Yes', 'No']]; return [select('game-kind', 'Start from', [...Object.entries(GAMES).map(([id, [name]]) => [id, name]), ['own', 'My own numbers']], 'prisoner', () => learn.showTool('game')), ...(kind === 'own' ? [note('Each box is what you get, then what they get, like: 3, 3'), pair(box('game-a', 'Both say yes', '3, 3', 'text'), box('game-b', 'You yes, they no', '0, 5', 'text')), pair(box('game-c', 'You no, they yes', '5, 0', 'text'), box('game-d', 'Both say no', '1, 1', 'text'))] : [note(`Each picks one: ${names.join(', or ').toLowerCase()}.`)]), example('game', { 'game-kind': 'own', 'game-a': '3, 3', 'game-b': '1, 4', 'game-c': '4, 1', 'game-d': '2, 2' })]; },
			answer() {
				const kind = typed('game-kind', 'prisoner'); let [, game, names] = GAMES[kind] ?? [, null, ['Yes', 'No']];
				if (!game) { const cells = ['a', 'b', 'c', 'd'].map(id => String(typed(`game-${id}`)).replace(/\u2212/g, '-').split(/[\s,;/]+/).filter(Boolean).map(Number)), wrong = cells.findIndex(cell => cell.length !== 2 || !cell.every(Number.isFinite)); if (wrong >= 0) return problem('Fill in all four boxes with two numbers each, like: 3, 3'); game = [[cells[0], cells[1]], [cells[2], cells[3]]]; }
				const { stable, one, two } = settle(game), say2 = ([i, j]) => i === j ? `both pick “${names[i].toLowerCase()}”` : `you pick “${names[i].toLowerCase()}”, and they pick “${names[j].toLowerCase()}”`, better = stable.length === 1 && [[0, 0], [0, 1], [1, 0], [1, 1]].find(([i, j]) => [0, 1].every(k => game[i][j][k] > game[stable[0][0]][stable[0][1]][k]));
				return [result(stable.length === 0 ? 'It never settles' : stable.length === 1 ? 'One place to end up' : `${stable.length} places to end up`, stable.length ? stable.map(say2).join(', or ').replace(/^./, letter => letter.toUpperCase()) + '.' : 'Whatever happens, one of them would rather have picked the other. So keep them guessing.', one !== null ? `You do at least as well with “${names[one].toLowerCase()}”, whatever they do.` : 'What’s best for you depends on what they do.', better ? `And yet it would be better for both if ${say2(better)}. That’s the trap.` : ''), figure({ game: { game, names, stable } }), ...(two !== null && one === null ? [note(`They do at least as well with “${names[two].toLowerCase()}”, whatever you do.`)] : []), note('Outlined boxes are where neither would gain by changing alone (a Nash equilibrium). It takes each as only caring about their own number, and playing once. Real people often do better than this, because they care, talk, and meet again.')];
			} },
	};

	start(TOOLS);
})();
