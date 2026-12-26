(function () {
	const { say, whole } = Draw, { DEVICES, FORMS, AGES, WORKS, find, year, age } = Books;

	// The lessons, the problems and the tabs are the shared part of every guide: learn.js. ToolParts is in learn-parts.js
	const learn = Learn({ key: 'literature-guide' }), { el, start, number, box, pasteBox, pills, result, problem } = learn;
	const { typed, figure, note, table, select, example, UNREAD } = ToolParts(learn);
	const sub = text => el('h3', { textContent: text }), read = (id, words = 'Read it in the Library') => el('p', {}, el('a', { href: Books.link(id), textContent: words })), MOST = 60000;
	const BLAKE = 'Tyger Tyger, burning bright,\nIn the forests of the night;\nWhat immortal hand or eye,\nCould frame thy fearful symmetry?', DICKENS = 'Marley was dead: to begin with. There is no doubt whatever about that. The register of his burial was signed by the clergyman, the clerk, the undertaker, and the chief mourner. Scrooge signed it: and Scrooge’s name was good upon ’Change, for anything he chose to put his hand to. Old Marley was as dead as a door-nail.';
	// One line of the poem, with its rhyme letter, its last word marked, and its count
	function row({ text, letter, count }) { if (!text.trim()) return el('li', { className: 'gap' }); const at = text.search(/[A-Za-zÀ-ÿ’'\-]+[^A-Za-zÀ-ÿ]*$/), last = at < 0 ? '' : text.slice(at); return el('li', {}, el('b', { textContent: letter }), el('span', {}, at < 0 ? text : text.slice(0, at), el('b', { textContent: last })), el('span', { className: 'count', textContent: String(count) })); }
	const EASE = [[90, 'Very easy: a child of 10 could read it'], [80, 'Easy'], [70, 'Fairly easy'], [60, 'Plain English'], [50, 'Fairly hard'], [30, 'Hard: university level'], [-Infinity, 'Very hard: a contract, or a scientific paper']];

	const TOOLS = {
		poem: { name: 'Poem analysis', about: 'Paste a poem. See its rhymes, its syllables and its repeated sounds.', fields: () => [pasteBox('poem', 'The poem', 'One line on each line, with a gap between stanzas', 7), example('poem', { poem: BLAKE })],
			answer() {
				const text = String(typed('poem'));
				if (!Verse.words(text).length) return problem('Paste or type a poem. Even two lines will do.');
				if (text.length > MOST) return problem('That’s very long. Try a part of it.');
				const { lines, stanzas, usual, near, form } = Verse.look(text), full = lines.filter(({ text }) => text.trim()), scheme = lines.map(({ letter, text }) => text.trim() ? letter : ' ').join('').replace(/ +/g, ' '), sounds = full.flatMap(({ starts, text }) => starts.map(one => ({ ...one, text }))).slice(0, 12), half = /[a-z]/.test(scheme);
				if (full.length > 400) return problem('Up to 400 lines, please.');
				return [result(scheme.length > 60 ? `${scheme.slice(0, 60)}…` : scheme, `${whole(full.length)} line${full.length === 1 ? '' : 's'}${stanzas.length > 1 ? ` in ${stanzas.length} stanzas` : ''}. Most have ${usual} syllables, or close to it${near < 0.6 ? ', but they vary a lot' : ''}.`, form), el('ul', { className: 'verse' }, ...lines.map(row)), note(`Left: the rhyme. A dot means it has no partner. ${half ? 'Small letters are near rhymes: they look or half-sound alike. ' : ''}Right: syllables.`), ...(sounds.length ? [sub('Words that start alike'), table(['Sound', 'Words'], sounds.map(({ sound, words }) => [sound, words.join(', ')]))] : []), note('It works from spelling, so it gets most of this right, and not all. Your ear is the judge. Then ask the real question: what is the sound doing here?')];
			} },

		level: { name: 'Reading level', about: 'How hard a page is to read. Good for your own writing too.', fields: () => [pasteBox('level', 'A page or a paragraph', 'Paste at least a few sentences', 7), example('level', { level: DICKENS })],
			answer() {
				const text = String(typed('level')), one = Verse.level(text.slice(0, MOST * 5));
				if (!one.words) return problem('Paste something to read. A hundred words or more is best.');
				if (one.words < 10) return problem('That’s too short to judge. Give it a few sentences.');
				const grade = Math.max(0, one.grade), many = Object.entries(Verse.words(text).map(word => word.toLowerCase()).filter(word => word.length > 4).reduce((all, word) => { all[word] = (all[word] ?? 0) + 1; return all; }, Object.create(null))).filter(([, count]) => count > 2).sort((a, b) => b[1] - a[1]).slice(0, 8);
				return [result(`About grade ${grade < 1 ? 1 : grade > 18 ? '18 or more' : Math.round(grade)}`, `${EASE.find(([from]) => one.ease >= from)[1]}. Its ease score is ${say(Math.max(-99, one.ease), 2)}, where 60 to 70 is plain English.`, one.words < 100 ? 'With under 100 words, take this as rough.' : ''), table(null, [['Words', whole(one.words)], ['Sentences', whole(one.sentences)], ['Words in a sentence', say(one.each, 3)], ['Syllables in a word', say(one.per, 3)], ['Words of 3 syllables or more', `${say(one.share * 100, 2)}%`], ['Different words', whole(one.different)], ...(one.long.length ? [['Some of the long ones', one.long.slice(0, 10).join(', ')]] : []), ...(many.length ? [['Used a lot', many.map(([word, count]) => `${word} (${count})`).join(', ')]] : [])]), note('Shorter sentences and shorter words bring the grade down. It only counts. It can’t tell if the writing is clear, or any good: Hemingway and a cereal box can score the same.')];
			} },

		device: { name: 'Devices', about: 'What it’s called, what it does, and a line that uses it.', fields: () => [select('device', 'Device', [...DEVICES].sort((a, b) => a.name.localeCompare(b.name)).map(({ id, name }) => [id, name]), 'metaphor')],
			answer() { const one = find(DEVICES, typed('device', 'metaphor')), kin = DEVICES.filter(other => other.group === one.group && other !== one); return [result(one.name, `${one.what}.`), el('blockquote', { textContent: `“${one.quote}”` }), table(null, [['From', one.from], ['What it does there', one.why], ['Easily mixed up with', kin.map(({ name, what }) => `${name}: ${what[0].toLowerCase()}${what.slice(1)}`).slice(0, 3).join('. ')]]), note('Naming it is only the start. Say what it does in that line, and what would be lost without it.')]; } },

		form: { name: 'Forms', about: 'The rules of each kind of poem, and one to read.', fields: () => [select('form', 'Form', FORMS.map(({ id, name }) => [id, name]), 'shakespeare')],
			answer() { const one = find(FORMS, typed('form', 'shakespeare')); return [result(one.name, `${one.shape}.`, one.what), ...(one.read ? [read(one.read, 'Read one in the Library')] : []), note('Want to try one? Write it, then paste it into the Poem tool to check your lines and rhymes.')]; } },

		when: { name: 'Timeline', about: 'What was being written at any time, and what came before and after.', fields: () => [select('when', 'Around', AGES.map(({ name }) => [name, name]), 'Modernist'), pills('when-where', 'Show', [['', 'Everywhere'], ['canada', 'Canada only']])],
			answer() {
				const isHere = typed('when-where') === 'canada', one = AGES.find(({ name }) => name === typed('when', 'Modernist')), list = WORKS.filter(({ at, where }) => isHere ? ['Canada', 'Saskatchewan', 'Manitoba'].includes(where) : at >= one.from && at < one.to), row = ({ name, by, at, about }) => [at < 0 ? `${-at} BCE` : String(at), `${name}, ${by}. ${about}`];
				return [isHere ? result('Canadian works in this guide', 'From every age, oldest first. The oldest of all, Indigenous stories and songs, were told and not written, so they have no date here.') : result(one.name, `${one.from < 0 ? `${-one.from} BCE` : one.from} to ${one.to > 2000 ? 'now' : one.to}. ${one.what}.`, `Look for: ${one.like}.`), ...(list.length > 1 ? [figure({ timeline: { events: (list.length > 12 ? list.filter((_, i) => i % 2 === 0) : list).map(({ name, at }) => ({ name, at, note: at < 0 ? `${-at} BCE` : String(at) })), label: 'Works' } })] : []), table(['Year', 'What'], list.map(row)), note('Very old dates are rough. Works are here because they’re often read, or matter to the story of what came next. There are many thousands more.')];
			} },

		next: { name: 'Reading suggestions', about: 'Something to read next, by what you’re in the mood for.', fields: () => [select('next-kind', 'Kind', [['', 'Anything'], ...[...new Set(WORKS.map(({ kind }) => kind))].sort().map(kind => [kind, kind])], ''), select('next-where', 'From', [['', 'Anywhere'], ['here', 'Canada'], ...['England', 'Russia', 'United States', 'France', 'Ireland', 'Greece'].map(name => [name, name])], ''), pills('next-free', 'Show', [['', 'All'], ['free', 'Free in the Library']])],
			answer() {
				const kind = typed('next-kind'), where = typed('next-where'), isFree = typed('next-free') === 'free', list = WORKS.filter(one => (!kind || one.kind === kind) && (!where || (where === 'here' ? ['Canada', 'Saskatchewan', 'Manitoba'].includes(one.where) : one.where === where)) && (!isFree || one.read));
				if (!list.length) return problem('Nothing here fits all of that. Change one of them.');
				return [result(`${list.length} to pick from`, 'Oldest first.'), ...list.map(one => el('div', { className: 'found-item' }, sub(one.name), el('p', { textContent: `${one.by}, ${year(one.at)}. ${one.kind}, ${one.where}. ${one.about}` }), ...(one.read ? [read(one.read)] : [])))];
			} },
	};

	start(TOOLS);
})();
