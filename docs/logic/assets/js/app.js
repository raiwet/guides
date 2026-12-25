(function () {
	const { say, whole } = Draw, { read, write, letters, rows, kind, same, check, saying, empty, groups, update } = Reasoning;

	// The lessons, the problems and the tabs are the shared part of every guide: learn.js. ToolParts is in learn-parts.js
	const learn = Learn({ key: 'logic-guide' }), { el, start, number, box, pasteBox, result, problem } = learn;
	const { typed, figure, pair, trio, note, table, select, example, unread, UNREAD } = ToolParts(learn);
	const TF = value => value ? 'T' : 'F', percent = value => `${say(value * 100)}%`, MOST = 7;  // letters: past that, a table is too long to read
	const HOW = 'Use a letter for each statement, with and, or, not, -> and <->. Brackets work too.', values = one => Object.entries(one).map(([name, value]) => `${name} is ${value ? 'true' : 'false'}`).join(', ');
	const lines = id => String(typed(id)).split(/\n|,/).map(line => line.trim()).filter(Boolean);
	const tooMany = trees => letters(...trees).length > MOST ? `That’s ${letters(...trees).length} letters. It can take up to ${MOST}.` : null;
	const truthTable = trees => table([...letters(...trees), ...trees.map(one => write(one))], rows(trees).map(({ values, worths }) => [...Object.values(values).map(TF), ...worths.map(TF)]));

	const TOOLS = {
		table: { name: 'Truth table', about: 'Every case for a statement, and whether it’s always true, never true, or it depends.', fields: () => [box('table-words', 'Statement', '(P and Q) -> R', 'text'), note(HOW), example('table', { 'table-words': '(P and not Q) -> R' })],
			answer() {
				if (!String(typed('table-words')).trim()) return problem('Type a statement, like: P -> Q');
				const { tree, problem: wrong } = read(typed('table-words')), many = tree && tooMany([tree]);
				if (wrong || many) return problem(wrong ?? many);
				const all = rows([tree]), good = all.filter(({ worths }) => worths[0]).length;
				return [result({ always: 'Always true', never: 'Never true', sometimes: 'It depends' }[kind(tree)], `${write(tree)} is true in ${good} of its ${all.length} rows.`, { always: 'That’s a tautology.', never: 'That’s a contradiction.', sometimes: '' }[kind(tree)]), truthTable([tree])];
			} },

		argument: { name: 'Argument', about: 'Whether a conclusion follows from its premises. If not, it shows you a way out.', fields: () => [pasteBox('argument-premises', 'Premises, one on each line', 'P -> Q\nP', 4), box('argument-end', 'Conclusion', 'Q', 'text'), note(HOW), example('argument', { 'argument-premises': 'R -> W\nW', 'argument-end': 'R' })],
			answer() {
				const said = lines('argument-premises');
				if (!said.length || !String(typed('argument-end')).trim()) return problem('Type at least one premise, and a conclusion.');
				const all = [...said, typed('argument-end')].map(read), at = all.findIndex(({ problem }) => problem);
				if (at >= 0) return problem(`${at === all.length - 1 ? 'In the conclusion' : `In premise ${at + 1}`}: ${all[at].problem}`);
				const trees = all.map(({ tree }) => tree), many = tooMany(trees);
				if (many) return problem(many);
				const { valid, against, form, clash } = check(trees.slice(0, -1), trees.at(-1));
				return [result(valid ? 'It’s valid' : 'It isn’t valid', clash ? 'But only because the premises can’t all be true at once. From a contradiction, anything follows.' : valid ? 'Whenever the premises are true, the conclusion is too.' : `Here’s a way out: ${values(against)}. Every premise is true, and the conclusion is false.`, form && !clash ? `This shape has a name: ${form}.` : ''),
					figure({ flow: { steps: [...trees.slice(0, -1).map(one => ({ name: write(one) })), { name: `So ${write(trees.at(-1))}`, picked: true }], join: ' ', label: 'The argument' } }), ...(valid ? [note('It can’t say whether the premises are true. That part is up to you.')] : []), el('details', {}, el('summary', { textContent: 'The whole table' }), truthTable(trees))];
			} },

		same: { name: 'Equivalence', about: 'Whether two statements say the same thing.', fields: () => [box('same-one', 'One', 'not (P and Q)', 'text'), box('same-two', 'The other', 'not P or not Q', 'text'), note(HOW), example('same', { 'same-one': 'P -> Q', 'same-two': 'not P or Q' })],
			answer() {
				if (!String(typed('same-one')).trim() || !String(typed('same-two')).trim()) return problem('Type two statements.');
				const all = ['same-one', 'same-two'].map(id => read(typed(id))), at = all.findIndex(({ problem }) => problem);
				if (at >= 0) return problem(`In the ${at ? 'second' : 'first'} one: ${all[at].problem}`);
				const [one, two] = all.map(({ tree }) => tree), many = tooMany([one, two]);
				if (many) return problem(many);
				const every = rows([one, two]), off = every.filter(({ worths: [a, b] }) => a !== b), oneWay = check([one], two).valid, otherWay = check([two], one).valid;
				return [result(same(one, two) ? 'They say the same thing' : 'They’re different', same(one, two) ? 'They’re true in exactly the same cases.' : off.length === every.length ? 'They’re exact opposites: one is true whenever the other is false.' : `They come apart in ${off.length} of ${every.length} rows, like when ${values(off[0].values)}.`, same(one, two) || off.length === every.length ? '' : oneWay ? 'The first is the stronger claim. If it’s true, so is the second.' : otherWay ? 'The second is the stronger claim. If it’s true, so is the first.' : ''), truthTable([one, two])];
			} },

		groups: { name: 'Venn diagrams', about: 'Whether an argument about all, some or none works, with the circles drawn.', fields: () => { const how = [['all', 'All are'], ['no', 'None are'], ['some', 'Some are'], ['not', 'Some aren’t']], names = [['A', 'A'], ['B', 'B'], ['C', 'C']], row = (id, title, [a, b, c]) => [el('h3', { textContent: title }), trio(select(`groups-${id}-how`, 'Says', how, a), select(`groups-${id}-one`, 'First', names, b), select(`groups-${id}-two`, 'Second', names, c))]; return [trio(box('groups-A', 'A is', 'dogs', 'text'), box('groups-B', 'B is', 'mammals', 'text'), box('groups-C', 'C is', 'animals', 'text')), ...row('p', 'Premise 1', FIRST.p), ...row('q', 'Premise 2', FIRST.q), ...row('end', 'Conclusion', FIRST.end), example('groups', { 'groups-A': 'geologists', 'groups-B': 'rock lovers', 'groups-C': 'climbers', 'groups-p-how': 'all', 'groups-p-one': 'A', 'groups-p-two': 'B', 'groups-q-how': 'some', 'groups-q-one': 'B', 'groups-q-two': 'C', 'groups-end-how': 'some', 'groups-end-one': 'A', 'groups-end-two': 'C' })]; },
			answer() {
				const [p, q, end] = ['p', 'q', 'end'].map(id => ({ how: typed(`groups-${id}-how`, FIRST[id][0]), one: typed(`groups-${id}-one`, FIRST[id][1]), two: typed(`groups-${id}-two`, FIRST[id][2]) })), names = Object.fromEntries(['A', 'B', 'C'].map(name => [name, String(typed(`groups-${name}`)).trim() || `${name}’s`]));
				if ([p, q, end].some(({ one, two }) => one === two)) return problem('Each line needs two different groups.');
				const { valid, ifReal, against, clash } = groups([p, q], end), marks = valid ? [] : [1, 2, 3, 4, 5, 6, 7].filter(r => against >> r & 1);
				return [result(valid ? 'It follows' : 'It doesn’t follow', `${saying(p, names)}. ${saying(q, names)}. So ${saying(end, names).replace(/^./, letter => letter.toLowerCase())}.`, clash ? 'The premises can’t both be true.' : valid ? 'There’s no way to fill the circles that makes the premises true and the end false.' : ifReal ? `It would follow if there’s at least one of each group. “All” and “no” don’t promise that there are any.` : 'Both premises can be true with the end false. The drawing shows one way.'),
					figure({ venn: { sets: ['A', 'B', 'C'].map(name => names[name].slice(0, 18)), empty: [...empty(p), ...empty(q)], marks } }), note(valid ? 'Striped parts are empty: the premises rule them out.' : 'Striped parts are empty: the premises rule them out. Each X is something that’s there.')];
			} },

		evidence: { name: 'Evidence', about: 'How sure to be after a clue: a test, a tip or a find.', fields: () => [box('evidence-before', 'How likely it was before, %', '5'), pair(box('evidence-right', 'You’d see the clue if it’s so, %', '90'), box('evidence-wrong', 'You’d see it if it isn’t, %', '10')), box('evidence-times', 'How many clues like that, each on its own', '1'), example('evidence', { 'evidence-before': '5', 'evidence-right': '90', 'evidence-wrong': '10', 'evidence-times': '2' })],
			answer() {
				const ids = ['evidence-before', 'evidence-right', 'evidence-wrong'], given = ids.map(number), times = number('evidence-times') ?? 1;
				if (unread([...ids, 'evidence-times'])) return problem(UNREAD);
				if (given.some(value => value === null)) return problem('Type all three percents. A rough guess is fine.');
				if (!given.every(value => value >= 0 && value <= 100)) return problem('Percents go from 0 to 100.');
				if (!(Number.isInteger(times) && times >= 1 && times <= 20)) return problem('The number of clues is a whole number, from 1 to 20.');
				const [before, right, wrong] = given.map(value => value / 100), all = [before]; for (let i = 0; i < times; i++) all.push(update(all.at(-1), right, wrong));
				if (all.at(-1) === null) return problem('With those numbers, you’d never see that clue at all.');
				const after = all.at(-1), strength = wrong ? right / wrong : Infinity, none = update(before, 1 - right, 1 - wrong);
				return [result(`${percent(after)} likely`, `Up from ${percent(before)}.`.replace('Up', after > before ? 'Up' : after < before ? 'Down' : 'No change'), strength === Infinity ? 'You’d never see it if you were wrong, so one is enough.' : strength === 1 ? 'You’d see it just as often either way, so it tells you nothing.' : strength > 1 ? `Each clue is ${say(strength)} times as likely if you’re right. ${strength < 3 ? 'That’s weak.' : strength < 10 ? 'That’s fair.' : 'That’s strong.'}` : 'You’d see it more often if you were wrong, so it counts against you.'),
					figure({ bars: { label: 'How likely', unit: '%', most: 100, rows: all.slice(0, 8).map((value, i) => ({ name: i ? `After ${i} clue${i === 1 ? '' : 's'}` : 'Before', value: value * 100, look: i ? 'fill-main' : 'fill-third' })) } }), ...(none === null ? [] : [note(`If you looked and didn’t find the clue, it would be ${percent(none)} likely.`)]), note('This is Bayes’ rule. It takes each clue as being on its own: two people who heard the same rumour are one clue. For a medical test, ask your doctor what a result means for you.')];
			} },
	};
	const FIRST = { p: ['all', 'A', 'B'], q: ['all', 'B', 'C'], end: ['all', 'A', 'C'] };

	start(TOOLS);
})();
