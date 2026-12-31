(function () {
	const { say, whole } = Draw, { STEPS, DOMAINS, MEANINGS, SOURCES, ROCKS, ORES } = Hudson;

	// The lessons, the problems and the tabs are the shared part of every guide: learn.js. ToolParts is in learn-parts.js
	const learn = Learn({ key: 'trans-hudson-guide' }), { el, start, number, box, pasteBox, result, problem } = learn;
	const { typed, figure, pair, note, table, select, example, unread, UNREAD } = ToolParts(learn);
	const small = text => text[0].toLowerCase() + text.slice(1), dotted = text => /[.?!]$/.test(text) ? text : `${text}.`, span = ({ from, to }) => `${whole(from)} to ${whole(to)} Ma`;
	const card = (title, under, ...lines) => el('div', { className: 'found-item' }, el('h3', { textContent: title }), el('p', { className: 'muted', textContent: under }), ...lines.filter(Boolean).map(textContent => el('p', { textContent })));
	const KINDS = [['igneous', 'Zircon core or granite'], ['heat', 'Rim, monazite or mica'], ['gold', 'Mineral that came with gold'], ['sand', 'A grain in sandstone']];

	const TOOLS = {
		domains: { name: 'Domains', about: 'What each block was, how old it is, and what’s in it.', fields: () => [select('domains-id', 'Domain', DOMAINS.map(({ id, name }) => [id, name]).sort((a, b) => a[1].localeCompare(b[1], 'en')), 'flin-flon')],
			answer() {
				const one = Hudson.find(DOMAINS, typed('domains-id', 'flin-flon'));
				return [result(one.name, dotted(one.was)), figure({ map: { picked: one.id } }), table(null, [['Rock', one.rock], ['Ages, Ma', one.ages], ['Metamorphic grade', one.grade], ['Ore', one.ore], ['Other names', one.also]]), el('p', {}, 'For its boundaries, structure and sources, see it in ', el('a', { href: `/geology/domains/?domain=${one.id}`, textContent: 'Geologic Domains' }), '.'), note('The map is simplified from the province’s. Contains information licensed under the Government of Saskatchewan Standard Unrestricted Use Data Licence (Version 2.0).')];
			} },

		when: { name: 'What was happening', about: 'Type an age, and see what the ocean and continents were doing.', fields: () => [box('when-age', 'Million years ago', '1850'), example('when', { 'when-age': '1838' })],
			answer() {
				const age = number('when-age');
				if (unread(['when-age'])) return problem(UNREAD);
				if (age === null) return problem('Type an age in millions of years. For 1.85 billion, type 1850.');
				if (age > 0 && age < 5) return problem(`If that’s in billions, type ${whole(age * 1000)}.`);
				if (!(age >= 0 && age <= 4540)) return problem('Use 0 to 4,540 million years.');
				const one = Hudson.at(age), others = MEANINGS.filter(each => age <= each.from && age >= each.to);
				if (!one && !others.length) return [result(age > 2100 ? 'Before the ocean opened' : 'After the mountains were gone', age > 2100 ? 'The old continents were forming, or sitting quietly.' : 'The belt has been quiet since, apart from small movements on old faults.')];
				return [result(one ? one.name : age > 2100 ? 'Before the ocean opened' : 'After the mountains were gone', one?.what), ...(one ? [figure({ step: { id: one.id } }), figure({ chart: { label: 'The steps', age, rows: STEPS.map(each => ({ name: each.name, from: each.from, to: each.to, picked: each === one })) } }), note(`What’s left: ${small(dotted(one.left))}`)] : []), ...(others.length ? [el('h3', { textContent: 'Also about then' }), ...others.map(each => card(each.name, span(each), each.words))] : []), note('The drawing isn’t to scale. It shows one common reading, and parts are argued over: see the lesson “Open questions”.')];
			} },

		date: { name: 'Interpreting an age', about: 'Type an age from this belt, and see what it could record.', fields: () => [pair(box('date-age', 'Age, million years', '1765'), box('date-off', 'Plus or minus', '6')), select('date-kind', 'What was dated', KINDS), select('date-domain', 'From', [['', 'Not sure, or elsewhere'], ...DOMAINS.map(({ id, name }) => [id, name])]), example('date', { 'date-age': '1808', 'date-off': '5', 'date-kind': 'heat', 'date-domain': 'glennie' })],
			answer() {
				const ids = ['date-age', 'date-off'], [age, given] = ids.map(number), off = given ?? 0, kind = typed('date-kind', 'igneous') || 'igneous', domain = typed('date-domain');
				if (unread(ids)) return problem(UNREAD);
				if (age === null) return problem('Type the age in millions of years, like 1765.');
				if (age > 0 && age < 5) return problem(`If that’s in billions, type ${whole(age * 1000)}.`);
				if (!(age > 0 && age <= 4540 && off >= 0 && off <= 1000)) return problem('Use an age up to 4,540 million years, and an uncertainty up to 1,000.');
				const found = Hudson.meanings(age, off, kind, domain), where = domain ? ` in the ${Hudson.find(DOMAINS, domain).name}` : '', about = { igneous: 'A core or an igneous rock dates freezing. But a granite can carry older grains, so check that several agree.', heat: 'These date heating, cooling or fluid, not when the rock first formed. Mica only starts below about 300 °C.', gold: 'It dates gold only if the mineral dated came in with the gold. Look at the thin section.', sand: 'A grain dates its source. The bed is that age or younger.' }[kind];
				if (!found.length) return [result('Nothing in this list fits', `${whole(age)} million years isn’t a usual age for that${where}.`, 'It could be mixed, from two ages averaged by one beam. It could be lead lost from the grain. Or it could be new.'), note(about)];
				return [result(found[0].name, found[0].words, found.length > 1 ? `${found.length - 1} other ${found.length === 2 ? 'possibility' : 'possibilities'} below.` : ''), figure({ chart: { label: 'What it could be', age, from: Math.max(age + 20, ...found.map(({ from }) => from)) + 10, to: Math.min(age - 20, ...found.map(({ to }) => to)) - 10, rows: found.map((one, i) => ({ name: one.name.length > 24 ? `${one.name.slice(0, 22)}…` : one.name, from: one.from, to: one.to, picked: !i })) } }), ...found.map(one => card(one.name, `${span(one)}${one.inside ? '' : '. Only within the uncertainty'}`, one.words)), note(`${about} The list is this guide’s own, from published ranges.`)];
			} },

		sand: { name: 'Detrital zircon sources', about: 'Paste zircon ages from a sandstone, and see where the grains came from.', fields: () => [pasteBox('sand-ages', 'Ages in million years, in any order', '1848, 1852, 1879\n1881 1890 2482', 5), example('sand', { 'sand-ages': '1846, 1849, 1852, 1858, 1866, 1874, 1878, 1880, 1881, 1883, 1885, 1886, 1889, 1892, 1901, 1912, 2466, 2481, 2489, 2598' })],
			answer() {
				const words = String(typed('sand-ages')).replace(/\b([1-4]),(?=\d{3}\b)/g, '$1').split(/[\s,;]+/).filter(Boolean), ages = words.map(Number), bad = words.find((_, i) => !(ages[i] > 0 && ages[i] <= 4540));
				if (!words.length) return problem('Paste the ages, with spaces, commas or new lines between them. Leave out uncertainties, and use one age for each grain.');
				if (bad !== undefined) return problem(`“${bad.slice(0, 20)}” isn’t an age. Leave out plus or minus, and any letters.`);
				if (ages.every(age => age < 5)) return problem('Those look like billions of years. Multiply by 1,000.');
				const counts = SOURCES.map(one => ({ ...one, count: ages.filter(age => Hudson.sourceOf(age) === one).length })).filter(({ count }) => count), most = counts.reduce((a, b) => b.count > a.count ? b : a), young = Hudson.youngest(ages);
				return [result(`Mostly ${small(most.name)}`, `${most.count} of ${ages.length} grains. ${most.words}.`, young ? `The bed is about ${whole(young.age)} million years old at most, from the youngest ${young.count} grains that agree.` : 'No three grains agree to within 1%, so there’s no good limit on the bed’s age.'), figure({ bars: { label: 'Grains', rows: counts.map(({ name, count }) => ({ name, value: count, note: `${count}`, look: name === most.name ? 'fill-second' : 'fill-main' })) } }), ...counts.map(one => card(one.name, one.to ? `${whole(one.from)} to ${whole(one.to)} Ma. ${one.count} ${one.count === 1 ? 'grain' : 'grains'}` : `Under ${whole(one.from)} Ma. ${one.count} ${one.count === 1 ? 'grain' : 'grains'}`, `${one.words}.`)), note(`${ages.length < 60 ? `With only ${ages.length} grains, a source that makes up 5% could be missed. Over 100 is better. ` : ''}Sources overlap, and sand gets reused, so this suggests and doesn’t prove. Metamorphic rims have to be left out first.`)];
			} },

		depth: { name: 'Depth and thermal gradient', about: 'From temperature and pressure to depth, next to rock from across the belt.', fields: () => [pair(box('depth-heat', 'Temperature, °C', '600'), box('depth-squeeze', 'Pressure, kilobars', '6')), example('depth', { 'depth-heat': '600', 'depth-squeeze': '6' })],
			answer() {
				const ids = ['depth-heat', 'depth-squeeze'], [heat, squeeze] = ids.map(number);
				if (unread(ids)) return problem(UNREAD);
				if (heat === null || squeeze === null) return problem('Type both. 1 gigapascal is 10 kilobars.');
				if (!(heat >= 50 && heat <= 1000 && squeeze >= 0.5 && squeeze <= 40)) return problem('Use 50 to 1,000 °C, and 0.5 to 40 kilobars.');
				const km = Hudson.depth(squeeze), each = Hudson.each(heat, squeeze), near = [...ROCKS].sort((a, b) => Math.hypot((a.heat - heat) / 100, a.squeeze - squeeze) - Math.hypot((b.heat - heat) / 100, b.squeeze - squeeze))[0];
				return [result(`About ${whole(km)} km down`, `It warmed by ${whole(each)} °C for each km.`, each < 12 ? 'Very cold for its depth: it went down on a sinking plate.' : each < 20 ? 'Cool: thick crust, buried fast.' : each < 30 ? 'Usual for a mountain belt.' : 'Hot for its depth, like much of this belt.'), figure({ pt: { heat, squeeze, picked: near.name } }), el('p', {}, el('b', { textContent: 'Nearest: ' }), `${near.name}, at about ${near.heat} °C and ${say(near.squeeze)} kilobars. ${dotted(near.words)}`), table(['Rock', '°C', 'kbar', 'km'], ROCKS.map(one => [one.name, String(one.heat), say(one.squeeze), whole(Hudson.depth(one.squeeze))])), note('For rock of 2,800 kg/m³. Most of these are middles of ranges, good to about 50 °C and 1 kilobar. The peak of heat often comes after the greatest depth.')];
			} },

		ores: { name: 'Ore deposits', about: 'The main deposits, and when in the story each one formed.', fields: () => [box('ores-find', 'Look for', 'gold, Manitoba, Thompson…', 'search'), select('ores-step', 'Formed when', [['', 'Any step'], ...STEPS.filter(({ id }) => ORES.some(({ step }) => step === id)).map(({ id, name }) => [id, name])])],
			answer() {
				const find = String(typed('ores-find')).trim().toLowerCase(), step = typed('ores-step'), all = ORES.filter(one => (!step || one.step === step) && `${one.name} ${one.metal} ${one.where} ${one.how} ${one.state}`.toLowerCase().includes(find));
				if (!all.length) return problem('No deposit here matches that. Try a metal or a province.');
				return [result(`${all.length} ${all.length === 1 ? 'deposit' : 'deposits'}`), ...all.map(one => card(one.name, `${one.metal}. ${one.where}`, dotted(one.how), `Step: ${small(Hudson.find(STEPS, one.step).name)}. ${dotted(one.state)}`)), note('A selection, as of late December 2026. Uranium and diamonds came long after the last step, so they’re listed under it.')];
			} },

		steps: { name: 'The steps', about: 'All eight in order, with a drawing and dates for each.', fields: () => [select('steps-id', 'Step', STEPS.map(({ id, name }, i) => [id, `${i + 1}. ${name}`]))],
			answer() {
				const one = Hudson.find(STEPS, typed('steps-id') || 'split');
				return [result(one.name, one.what), figure({ step: { id: one.id } }), table(null, [['When', span(one)], ['What’s left of it', one.left], ['Ore', ORES.filter(({ step }) => step === one.id).map(({ name }) => name).join('; ') || 'None listed']])];
			} },

		cases: Places.tool({ el, box, result, problem, typed, select }),

		terms: { name: 'Glossary', about: 'Names and terms used for this belt, with a note on each.', fields: () => [box('terms-find', 'Look for', 'Missi, window, Laurentia…', 'search'), select('terms-group', 'Or pick a subject', [...Facts.GROUPS.map(name => [name, name]), ['all', 'All of them']])],
			answer() {
				const find = String(typed('terms-find')).trim().toLowerCase(), group = typed('terms-group') || Facts.GROUPS[0], has = one => one.name.toLowerCase().includes(find), all = Facts.TERMS.filter(one => find ? `${one.name} ${one.means} ${one.note}`.toLowerCase().includes(find) : group === 'all' || one.group === group).sort((a, b) => (find ? has(b) - has(a) : 0) || a.name.localeCompare(b.name));
				if (!all.length) return problem('No term here matches that. Try part of it, or pick a subject.');
				return [el('div', { className: 'candidates' }, ...all.map(({ name, means, note: more }) => el('div', { className: 'found-item' }, el('h3', { textContent: name }), el('p', { textContent: dotted(means) }), el('p', { className: 'muted', textContent: more }))))];
			} },
	};

	start(TOOLS);
})();
