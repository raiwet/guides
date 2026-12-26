// Real places that teach something, for any guide here: a set to flip through in a lesson, problems about them, and a tool to
// look them up. Load it after learn-parts.js, then the guide's own places.js, which gives the list. Nothing here touches the page.
//   Cases([[lesson, name, region, where, seen, why, shows], …])
//     region       'Saskatchewan', 'Canada' or 'World'
//     seen         what was there to see      why      what caused it, or how it was found      shows   what it teaches
//   explorers      one for each lesson, called cases_<lesson>, to spread into the guide's Explorers
//   problems(more) one kind for each lesson. more is { lesson: [its name in the list, [[question, answer, [[wrong, why]], worked]]] }
//   tool(parts)    the tool. parts is { el, box, result, problem, typed, select }
const Cases = list => {
	const all = list.map(([lesson, name, region, where, seen, why, shows]) => ({ lesson, name, region, where, seen, why, shows })), lessons = [...new Set(all.map(({ lesson }) => lesson))], of = lesson => all.filter(one => one.lesson === lesson);
	const stop = text => /[.?!]$/.test(text) ? text : `${text}.`;  // B.C. has its own
	const explorer = lesson => ({ controls: [{ id: 'which', name: 'Place', options: of(lesson).map(({ name }) => [name, name]) }], show({ which }) { const { name, where, seen, why, shows } = all.find(one => one.name === which); return { figures: [{ flow: { steps: [{ name: seen }, { name: why }, { name: shows, picked: true }], label: name } }], words: stop(`<b>${name}</b>, ${where}`) }; } });
	const about = (random, lesson) => { const { item, ...made } = Problems.which(random, of(lesson), { ask: ({ seen, why }) => `Which place is this? ${stop(seen)} ${stop(why)}`, why: ({ name, seen }) => stop(`${name}: ${seen.charAt(0).toLowerCase()}${seen.slice(1)}`), worked: ({ name, where, shows }) => `${stop(`${name}, ${where}`)} ${stop(shows)}` }); return made; };
	return {
		all, find: name => all.find(one => one.name === name),
		explorers: Object.fromEntries(lessons.map(lesson => [`cases_${lesson}`, explorer(lesson)])),
		problems: more => Object.entries(more).map(([lesson, [name, asks]]) => ({ id: `cases-${lesson}`, name, lesson, make: random => random() < 0.5 ? about(random, lesson) : Problems.asked(random, asks) })),
		tool: ({ el, box, result, problem, typed, select }) => ({ name: 'Notable places', about: 'Real examples from Saskatchewan, Canada and the world, and what each one teaches.', fields: () => [box('cases-find', 'Look for', 'A place, metal or word', 'search'), select('cases-region', 'Where', [['', 'Everywhere'], ['Saskatchewan', 'Saskatchewan'], ['Canada', 'The rest of Canada'], ['World', 'The rest of the world']])],
			answer() {
				const find = String(typed('cases-find') ?? '').trim().toLowerCase(), region = typed('cases-region') ?? '', found = all.filter(one => (!region || one.region === region) && `${one.name} ${one.where} ${one.seen} ${one.why} ${one.shows}`.toLowerCase().includes(find));
				if (!found.length) return problem('No place here matches that. Try part of a word, or look everywhere.');
				return [result(`${found.length} ${found.length === 1 ? 'place' : 'places'}`, find ? `With “${find}” in them.` : ''), ...found.map(({ name, where, seen, why, shows }) => el('div', { className: 'case' }, el('h3', { textContent: name }), el('p', { className: 'muted', textContent: `${where.charAt(0).toUpperCase()}${where.slice(1)}` }), el('p', { textContent: `${stop(seen)} ${stop(why)}` }), el('p', { textContent: stop(shows) }))), el('p', { className: 'muted', textContent: 'A selection. Figures are rounded, and sources can differ.' })];
			} }),
	};
};
