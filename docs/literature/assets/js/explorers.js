// The things to play with in the lessons: some choices, and what they draw and say.
//   controls   { id, name, from, to, step, show } for a slider, or { id, name, options } to pick one
//   show       takes their values, and gives back { figures, words }
// Nothing here touches the page.
const Explorers = (function () {
	const { DEVICES, FORMS, METRES, AGES, WORKS, VOICES, PLOT, find, year } = Books, pick = (id, name, list) => ({ id, name, options: list.map(one => [one.id ?? one.name, one.name]) }), group = names => DEVICES.filter(one => names.includes(one.group));
	const device = id => { const one = find(DEVICES, id); return { figures: [{ flow: { steps: [{ name: `“${one.quote}”`, note: one.from, picked: true }] } }], words: `<b>${one.what}.</b> ${one.why}` }; };
	const LINES = { plain: ['Plain', 'She sat down. She was angry.', 'You’re told. There’s nothing left for you to do.'], show: ['Shown', 'She sat down, and moved the salt an inch to the left. Then back.', 'Nobody says angry. <b>You worked it out</b>, so you believe it.'], said: ['Said', '“Is there salt?” she said. “There’s always salt, in this house.”', 'She’s talking about salt, and it isn’t about salt. That’s <b>subtext</b>.'] };
	const SCHEMES = { ABAB: [['The snow came down on field and road', 'A'], ['And covered up the plough', 'B'], ['It covered every heavy load', 'A'], ['There’s nothing moving now', 'B']], AABB: [['The snow came down on field and road', 'A'], ['And covered every heavy load', 'A'], ['It covered fence, and gate, and plough', 'B'], ['There’s nothing moving out there now', 'B']], ABBA: [['The snow came down on field and road', 'A'], ['And covered fence, and gate, and plough', 'B'], ['There’s nothing moving out there now', 'B'], ['Beneath that wide and silent load', 'A']], ABCB: [['The snow came down on field and gate', 'A'], ['And covered up the plough', 'B'], ['It covered all that I had left', 'C'], ['There’s nothing moving now', 'B']] };
	const FEEL = { ABAB: '<b>Woven.</b> You wait for each answer, so it pulls you on. The usual choice for a sonnet.', AABB: '<b>Couplets.</b> Each pair closes like a box. Neat, quick, and good for jokes and fables.', ABBA: '<b>Wrapped.</b> It opens, turns in, and comes back. Good for thinking something over.', ABCB: '<b>Ballad.</b> Only half the lines rhyme, so it’s easy to tell a story in.' };

	return {
		plot: { controls: [pick('part', 'Part', PLOT)], show({ part }) { const one = find(PLOT, part); return { figures: [{ arc: { picked: part } }], words: `<b>${one.what}.</b> In A Christmas Carol: ${one.like}.` }; } },
		showing: { controls: [{ id: 'how', name: 'The same moment', options: Object.entries(LINES).map(([id, [name]]) => [id, name]) }], show({ how }) { const [, line, words] = LINES[how]; return { figures: [{ flow: { steps: [{ name: line, picked: true }] } }], words }; } },
		voice: { controls: [pick('id', 'Who’s telling', VOICES)], show({ id }) { const one = find(VOICES, id); return { figures: [{ voice: { id } }], words: `<b>${one.looks}.</b> You get: ${one.gives[0].toLowerCase()}${one.gives.slice(1)}. It hides: ${one.hides[0].toLowerCase()}${one.hides.slice(1)}. ${one.like}.` }; } },
		comparing: { controls: [pick('id', 'Kind', group(['Comparing']))], show: ({ id }) => device(id) },
		opposites: { controls: [pick('id', 'Kind', group(['Saying more or less', 'Opposites']))], show: ({ id }) => device(id) },
		sounds: { controls: [pick('id', 'Kind', group(['Sound']))], show: ({ id }) => device(id) },
		patterns: { controls: [pick('id', 'Kind', group(['Pattern']))], show: ({ id }) => device(id) },
		meaning: { controls: [pick('id', 'Kind', group(['Meaning']))], show: ({ id }) => device(id) },
		beat: { controls: [pick('id', 'Beat', METRES)], show({ id }) { const one = find(METRES, id); return { figures: [{ beats: { id } }], words: `<b>${one.foot}.</b> ${one.feel}. ${one.from}. Say it, and tap the big dots.` }; } },
		rhyme: { controls: [{ id: 'kind', name: 'Scheme', options: Object.keys(SCHEMES).map(name => [name, name]) }], show: ({ kind }) => ({ figures: [{ scheme: { rows: SCHEMES[kind].map(([words, letter]) => ({ words, letter })) } }], words: FEEL[kind] }) },
		forms: { controls: [pick('id', 'Form', FORMS)], show({ id }) { const one = find(FORMS, id); return { figures: [], words: `<b>${one.shape}.</b> ${one.what}${one.read ? ` <a href="${Books.link(one.read)}">Read one in the Library</a>.` : ''}` }; } },
		ages: { controls: [pick('name', 'Age', AGES)], show({ name }) {
			const one = AGES.find(other => other.name === name), works = WORKS.filter(({ at }) => at >= one.from && at < one.to), some = works.length > 8 ? works.filter((_, i) => i % Math.ceil(works.length / 8) === 0) : works;
			return { figures: [{ timeline: { events: some.map(({ name, at }) => ({ name, at, note: at < 0 ? `${-at} BCE` : String(at) })), label: `Works from the ${name} age` } }], words: `<b>${one.from < 0 ? `${-one.from} BCE` : one.from} to ${one.to > 2000 ? 'now' : one.to}.</b> ${one.what}.` };
		} },
		canada: { controls: [{ id: 'name', name: 'Book', options: WORKS.filter(({ where }) => ['Canada', 'Saskatchewan', 'Manitoba'].includes(where)).map(({ name }) => [name, name]) }], show({ name }) { const one = WORKS.find(other => other.name === name); return { figures: [], words: `<b>${one.by}, ${one.at}.</b> ${one.about}${one.read ? ` <a href="${Books.link(one.read)}">Read it in the Library</a>.` : ''}` }; } },
	};
})();
