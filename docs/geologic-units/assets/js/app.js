(function () {
	const { SYSTEMS, TERMS, SPOTS, GROUPS, find, readName, choose } = Units;

	// The lessons, the problems and the tabs are the shared part of every guide: learn.js. ToolParts is in learn-parts.js
	const learn = Learn({ key: 'geologic-units-guide' }), { el, start, box, pills, result, problem } = learn;
	const { typed, pair, note, table, select, example } = ToolParts(learn);
	const systemOf = ({ system }) => SYSTEMS[system].name;
	const options = Object.entries(SYSTEMS).flatMap(([id]) => TERMS.filter(({ system }) => system === id)).map(({ id, name }) => [id, name]);
	const holds = (one, two) => one.system !== two.system ? 'They’re from different systems, so neither one holds the other. The same ground can have both.' : !one.rank ? 'They’re both descriptions, and don’t have ranks.' : one.rank === two.rank ? 'They’re at about the same level.' : `${one.rank > two.rank ? one.name : two.name} is the bigger one, and can hold ${one.rank > two.rank ? two.name.toLowerCase() : one.name.toLowerCase()}s.`;

	const TOOLS = {
		reader: { name: 'Name reader', about: 'Type a name from a map or report, to see what kind of thing it is.', fields: () => [box('reader-name', 'Name', 'Wollaston Domain', 'text'), note('It goes by the last word, so give the whole name.'), example('reader', { 'reader-name': 'Peter Lake Complex' })],
			answer() {
				const read = readName(typed('reader-name'));
				if (!read) return problem('Type a name, like Bakken Formation or Sask Craton.');
				if (read.political) return [result('A political province', 'Not a geological one.', 'Geological provinces, like the Superior or the Hearne, cross these borders.')];
				if (!read.term) return problem('The last word doesn’t say what kind of thing it is. Try the full name. If the report only says “the Wollaston” or “the Flin Flon”, look for where it’s first mentioned.');
				const { term } = read, { ask, by, rules } = SYSTEMS[term.system];
				return [result(term.name, term.what, read.byRock ? 'It ends in a rock type, so this is the likeliest reading.' : ''), table(null, [['System', systemOf(term)], ['It answers', ask], ['Set apart by', by], ['Rules', rules], ['For example', term.real]]), note(term.trap)];
			} },

		choose: { name: 'Formation or lithodeme?', about: 'Describe the rock, and see which kind of unit suits it.', fields: () => [pills('choose-origin', 'It was', [['sediment', 'Sediment or lava'], ['intrusion', 'An intrusion'], ['unknown', 'Can’t tell']]), pills('choose-order', 'Can you still follow its original layers in order?', [['yes', 'Yes'], ['no', 'No']]), pills('choose-size', 'You want to name', [['part', 'Part of a unit'], ['one', 'One unit you can map'], ['several', 'Several that are alike'], ['mixed', 'A mixture'], ['region', 'A whole region']]), example('choose', { 'choose-origin': 'sediment', 'choose-order': 'no', 'choose-size': 'one' })],
			answer() {
				const { id, name, why } = choose({ origin: typed('choose-origin', 'sediment'), order: typed('choose-order', 'yes'), size: typed('choose-size', 'one') }), term = id && find(id);
				return [result(term ? term.name : name, why), ...(term ? [table(null, [['What it is', term.what], ['For example', term.real], ['Watch for', term.trap]])] : []), note('To name something formally, it has to be described and published the way the North American Stratigraphic Code asks.')];
			} },

		compare: { name: 'Compare two terms', about: 'Two words side by side, and how they relate.', fields: () => [pair(select('compare-one', 'First', options, 'domain'), select('compare-two', 'Second', options, 'terrane')), example('compare', { 'compare-one': 'craton', 'compare-two': 'province' })],
			answer() {
				const one = find(typed('compare-one', 'domain')), two = find(typed('compare-two', 'terrane'));
				if (one.id === two.id) return problem('Pick two different words.');
				return [result(`${one.name} and ${two.name.toLowerCase()}`, holds(one, two)), ...[one, two].map(term => el('section', { className: 'found-item' }, el('h3', { textContent: term.name }), el('p', { textContent: term.what }), el('p', { textContent: `For example: ${term.real}.` }), el('p', { textContent: term.trap }), el('p', { className: 'muted', textContent: systemOf(term) })))];
			} },

		spots: { name: 'One place, every name', about: 'Real places, with all the names that are true of them.', fields: () => [select('spots-place', 'Place', Object.entries(SPOTS).map(([id, { name }]) => [id, name])), example('spots', { 'spots-place': 'mcarthur' })],
			answer() {
				const { name, rows, words } = SPOTS[typed('spots-place', 'santoy')];
				return [result(name, `${rows.length} names, all true at once.`), table(['Name', 'Kind', 'What it is here'], rows.map(([system, name, what]) => [name, systemOf({ system }), what])), el('p', { innerHTML: words })];
			} },

		terms: { name: 'Glossary', about: 'What each word means, a real one, and the usual mix-up.', fields: () => [box('terms-find', 'Look for', 'terrane, suite, belt…', 'search'), select('terms-group', 'Or pick a system', [...GROUPS, ['all', 'All of them']]), example('terms', { 'terms-find': 'terrane' })],
			answer() {
				const wanted = String(typed('terms-find')).trim().toLowerCase(), group = typed('terms-group', GROUPS[0][0]), found = TERMS.filter(({ name, what, real, trap, system }) => wanted ? `${name} ${what} ${real} ${trap}`.toLowerCase().includes(wanted) : group === 'all' || system === group);
				if (!found.length) return problem('Nothing here by that name. Try a shorter piece of it.');
				return [result(`${found.length} ${found.length === 1 ? 'word' : 'words'}`, wanted ? '' : group === 'all' ? '' : `The question they answer: ${SYSTEMS[group].ask}`), ...found.map(term => el('section', { className: 'found-item' }, el('h3', { textContent: term.name }), el('p', { textContent: term.what }), el('p', { textContent: `For example: ${term.real}.` }), el('p', { textContent: term.trap }), el('p', { className: 'muted', textContent: systemOf(term) })))];
			} },
	};
	start(TOOLS);
})();
