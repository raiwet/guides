(function () {
	const { whole } = Draw, { PEOPLES, PLACES, TREATIES, EVENTS, CASES, WORDS, REGIONS, plain, search, treaty } = Nations;

	// The lessons and the tabs are the shared part of every guide: learn.js. ToolParts is in learn-parts.js
	const learn = Learn({ key: 'indigenous-history-guide' }), { el, start, number, box, result, problem } = learn;
	const { typed, figure, note, table, select, example, unread, UNREAD } = ToolParts(learn);
	const html = innerHTML => el('p', { innerHTML });  // only ever this guide's own words
	const card = (title, about, ...words) => el('div', { className: 'panel' }, el('h3', { textContent: title }), ...(about ? [el('p', { className: 'muted', textContent: about })] : []), ...words.filter(Boolean).map(html));
	const thisYear = new Date().getFullYear(), called = id => /^\d+$/.test(id) ? `Treaty ${id}` : { Robinson: 'The Robinson Treaties', Douglas: 'The Douglas Treaties', 'Peace and Friendship': 'The Peace and Friendship Treaties', Niagara: 'The Treaty of Niagara', 'James Bay': 'The James Bay Agreement', Nunavut: 'The Nunavut Agreement' }[id] ?? `The ${id} Treaty`;

	const TOOLS = {
		land: { name: 'Territories', about: 'The treaty and nations for a town or city.', fields: () => [select('land-place', 'Town or city', [...PLACES].sort((a, b) => a.name.localeCompare(b.name, 'en')).map(({ name }) => [name, name]), 'Regina, SK'), note('Not there? Pick the closest, then look at native-land.ca, or ask your town.'), example('land', { 'land-place': 'Saskatoon, SK' })],
			answer() {
				const { name, treaty: id, who, words } = PLACES.find(({ name }) => name === typed('land-place', 'Regina, SK')) ?? PLACES[0], made = id ? treaty(id) : null;
				return [result(name, made ? `${called(id)}, ${made.year}` : 'No numbered or modern treaty'), card('Whose land', '', who + '.', words), ...(made ? [card(called(id), `${made.year}. With ${made.who}.`, made.words)] : []), note('It’s a general answer. Territories overlap, and people moved. If you’re writing a land acknowledgement, ask the nations themselves how they’d like it said, and say what you mean to do.')];
			} },

		nations: { name: 'Nations', about: 'Look up a nation by any of its names, or by place.', fields: () => [box('nations-find', 'Name or place', 'Cree', 'text'), select('nations-region', 'Region', [['', 'Anywhere'], ...Object.entries(REGIONS).map(([id, [name]]) => [id, name])], ''), example('nations', { 'nations-find': 'saskatchewan', 'nations-region': '' })],
			answer() {
				const want = String(typed('nations-find')).trim(), region = typed('nations-region'), found = (want ? search(PEOPLES, want, 'name', 'other', 'where', 'family') : PEOPLES).filter(one => !region || one.region === region);
				if (!found.length) return problem(`Nothing here for “${want.slice(0, 30)}”${region ? ' in that region' : ''}. It has ${PEOPLES.length} of more than 600 First Nations and peoples, so many are missing. Try a language or a province.`);
				return [result(`${found.length} ${found.length === 1 ? 'nation' : 'nations or peoples'}`), ...found.map(({ name, other, where, family, words, more }) => card(name, [other, where, `Language: ${family}`].filter(Boolean).join('. ').replace(/\.\./g, '.') + '.', words, more)), note('Marks on letters don’t matter when you search. Spellings vary, and some communities prefer others.')];
			} },

		years: { name: 'Timeline', about: 'What was happening around any year.', fields: () => [box('years-at', 'Year', '1885'), note('For long ago, type how many years ago, like “6000 years ago”.'), example('years', { 'years-at': '1885' })].map((one, i) => { if (!i) one.querySelector('input').inputMode = 'text'; return one; }),
			answer() {
				const words = String(typed('years-at')).trim(); if (!words) return problem('Type a year, like 1885.');
				const ago = words.match(/^([\d, ]+)\s*(years?)?\s*ago$/i), value = Number((ago ? ago[1] : words).replace(/[, ]/g, '')), at = ago ? thisYear - value : value;
				if (!Number.isFinite(value) || (!ago && !/^\d{1,4}$/.test(words.replace(/[, ]/g, '')))) return problem('I can’t read that. Try 1885, or “6000 years ago”.');
				if (at > thisYear) return problem('That hasn’t happened yet.');
				const near = [...EVENTS].sort((a, b) => Math.abs(a.at - at) - Math.abs(b.at - at)).slice(0, 9), made = TREATIES.filter(({ year }) => Math.abs(year - at) <= 5), tried = CASES.filter(({ year }) => Math.abs(year - at) <= 5);
				return [result(at < 1 ? `About ${whole(thisYear - at)} years ago` : String(at), at > 0 && at < thisYear ? `${whole(thisYear - at)} years ago.` : ''), figure({ timeline: { events: [...near.map(one => ({ ...one, picked: one.at === at })), ...(near.some(one => one.at === at) ? [] : [{ at, name: 'your year', picked: true }])] } }), ...(made.length ? [table(['Treaties near then', 'With'], made.map(({ id, year, who }) => [`${called(id)}, ${year}`, who]))] : []), ...(tried.length ? [table(['Court cases near then', 'About'], tried.map(({ name, year, about }) => [`${name}, ${year}`, about]))] : []), note(`It’s a list of ${EVENTS.length} events, so plenty is missing. Dates before 1500 are rounded, and some are argued over.`)];
			} },

		courts: { name: 'Court cases', about: 'What each big case was about, what it said, and what it changed.', fields: () => [select('courts-which', 'Case', CASES.map(({ id, name, year }) => [id, `${name}, ${year}`])), note('In plain words, as of December 2026. It isn’t legal advice, and some are still being appealed.'), example('courts', { 'courts-which': 'haida' })],
			answer() {
				const { name, year, court, about, said, means } = CASES.find(({ id }) => id === typed('courts-which', 'calder')) ?? CASES[0];
				return [result(`${name}, ${year}`, court), card('What it was about', '', about), card('What it said', '', said), card('What it means', '', means), figure({ timeline: { events: CASES.map(one => ({ at: one.year, name: one.name, picked: one.name === name })) } })];
			} },

		words: { name: 'Glossary', about: 'What a word means, and whether to use it.', fields: () => [box('words-find', 'Word (or leave empty for all)', 'status', 'text'), example('words', { 'words-find': 'treaty' })],
			answer() {
				const want = String(typed('words-find')).trim(), found = want ? [...new Set([...search(WORDS, want, 'word'), ...search(WORDS, want, 'means')])] : WORDS;
				if (!found.length) return problem(`Nothing here for “${want.slice(0, 30)}”.`);
				return [result(`${found.length} ${found.length === 1 ? 'word' : 'words'}`), ...found.map(({ word, means }) => card(word, '', means))];
			} },
	};
	start(TOOLS);
})();
