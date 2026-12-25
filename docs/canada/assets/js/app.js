(function () {
	const { say, whole } = Draw, { PLACES, PROVINCES, place, CITIES, KNOWN, inOffice, LEADERS, EVENTS, half, apart, amend, MEASURES } = Facts;

	// The lessons, the problems and the tabs are the shared part of every guide: learn.js. ToolParts is in learn-parts.js
	const learn = Learn({ key: 'canada-guide' }), { el, start, number, box, pills, result, problem } = learn;
	const { typed, figure, pair, note, table, select, example } = ToolParts(learn);
	const NAMES = PLACES.map(({ id, name }) => [id, name]), LOOKS = ['fill-second', 'fill-main', 'fill-third', 'fill-soft', 'fill-faint'], long = day => day === null ? 'now' : new Date(`${day}T12:00`).toLocaleDateString('en-CA', { year: 'numeric', month: 'long', day: 'numeric' });
	const today = () => { const now = new Date(); return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`; };

	const TOOLS = {
		places: { name: 'Places', about: 'Look up a province or territory, or put two side by side.', fields: () => [select('places-one', 'Province or territory', NAMES, 'SK'), select('places-two', 'Compare with', [['', 'Nothing'], ...NAMES], ''), example('places', { 'places-one': 'SK', 'places-two': 'NS' })],
			answer() {
				const one = place(typed('places-one', 'SK')), two = typed('places-two') && typed('places-two') !== one.id ? place(typed('places-two')) : null, all = [one, two].filter(Boolean), row = (name, write) => [name, ...all.map(write)];
				return [result(two ? `${one.name} and ${two.name}` : one.name, ...all.map(({ note }) => note)), figure({ map: { looks: Object.fromEntries(all.map(({ id }, i) => [id, i ? 'fill-main' : 'fill-second'])) } }),
					table(two ? ['', one.name, two.name] : null, [row('Capital', ({ capital }) => capital), row('Biggest city', ({ biggest }) => biggest), row('Joined', ({ joined }) => long(joined)), row('People, 2021', ({ people }) => whole(people)), row('Area, km²', ({ area }) => whole(area)), row('People for each km²', ({ people, area }) => say(people / area, 2)), row('Seats in the House', ({ seats }) => String(seats)), row('Senators', ({ senators }) => String(senators)), row('Kind', ({ isTerritory }) => isTerritory ? 'Territory' : 'Province')]), ...(two ? [note(`${two.people > one.people ? two.name : one.name} has ${say(Math.max(one.people, two.people) / Math.min(one.people, two.people), 2)} times as many people. ${two.area > one.area ? two.name : one.name} is ${say(Math.max(one.area, two.area) / Math.min(one.area, two.area), 2)} times as big.`)] : [])];
			} },

		rank: { name: 'Rankings', about: 'All 13 in order, by whichever number you like.', fields: () => [select('rank-by', 'Rank by', Object.entries(MEASURES).map(([id, [name]]) => [id, name])), example('rank', { 'rank-by': 'each' })],
			answer() {
				const id = typed('rank-by', 'people'), [name, rule, unit] = MEASURES[id], sorted = [...PLACES].sort((a, b) => rule(b) - rule(a)), all = sorted.reduce((sum, one) => sum + rule(one), 0), adds = ['people', 'area', 'seats'].includes(id);
				return [result(`${sorted[0].name} is first`, `${sorted.at(-1).name} is last. ${name}: from ${say(rule(sorted.at(-1)), 3)} to ${say(rule(sorted[0]), 3)}${unit}.`, adds ? `All of Canada: ${whole(all)}${unit}.` : id === 'crowd' ? `All of Canada: ${say(PLACES.reduce((sum, one) => sum + one.people, 0) / PLACES.reduce((sum, one) => sum + one.area, 0), 2)}.` : `All of Canada: ${whole(PLACES.reduce((sum, one) => sum + one.people, 0) / PLACES.reduce((sum, one) => sum + (id === 'each' ? one.seats : one.senators), 0))}.`), figure({ bars: { label: name, rows: sorted.map(one => ({ name: `${one.name}${adds ? ` · ${say(100 * rule(one) / all, 2)}%` : ''}`, value: rule(one), note: rule(one) >= 1000 ? whole(rule(one)) : say(rule(one), 2) })) } })];
			} },

		far: { name: 'Distance', about: 'How far apart two cities are, in a straight line.', fields: () => { const all = CITIES.map(({ name, where }) => [name, `${name}, ${where}`]).sort((a, b) => a[1].localeCompare(b[1])); return [select('far-one', 'From', all, 'Regina'), select('far-two', 'To', all, 'Ottawa'), example('far', { 'far-one': 'Victoria', 'far-two': 'St. John’s' })]; },
			answer() {
				const [one, two] = ['far-one', 'far-two'].map((id, i) => CITIES.find(({ name }) => name === typed(id, ['Regina', 'Ottawa'][i])));
				if (one === two) return problem('Pick two different cities.');
				const far = apart(one, two), near = CITIES.filter(city => city !== one).map(city => ({ name: city.name, value: apart(one, city) })).sort((a, b) => a.value - b.value);
				return [result(`About ${whole(Math.round(far / 10) * 10)} km`, `${one.name} to ${two.name}, straight over the ground.`, `That’s about ${say(far / 800 + 0.5, 2)} hours by jet, gate to gate. By road, it’s often a quarter to a half farther${['Iqaluit', 'Alert'].some(name => [one.name, two.name].includes(name)) ? ', but there’s no road to this one' : ''}.`), el('h3', { textContent: `From ${one.name}` }), figure({ bars: { label: `Distance from ${one.name}`, unit: ' km', rows: near.map(({ name, value }) => ({ name, value, note: `${whole(value)} km`, look: name === two.name ? 'fill-second' : 'fill-main' })) } })];
			} },

		leaders: { name: 'Prime ministers', about: 'Who was prime minister on any date, and what was going on.', fields: () => [box('leaders-when', 'Year, or a date', '1967 or 1967-07-01', 'text'), example('leaders', { 'leaders-when': '1967' })],
			answer() {
				const words = String(typed('leaders-when')).trim(), [, year, , month, day] = words.match(/^(\d{4})(-(\d{1,2})-(\d{1,2}))?$/) ?? [];
				if (!words) return problem('Type a year, like 1967, or a date, like 1967-07-01.');
				if (!year) return problem('I can’t read that. Type a year, like 1967, or a date, like 1967-07-01.');
				if (month && (Number(month) < 1 || Number(month) > 12 || Number(day) < 1 || new Date(Number(year), Number(month), 0).getDate() < Number(day))) return problem('There’s no such date.');
				const exact = month ? `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}` : null, now = today();
				if ((exact ?? `${year}-12-31`) < '1867-07-01') return problem('Canada’s first prime minister took office on July 1, 1867.');
				if ((exact ?? `${year}-01-01`) > now) return problem('That hasn’t happened yet.');
				const all = exact ? inOffice(exact) : LEADERS.filter(({ from, to }) => from <= `${year}-12-31` && (to === null || to >= `${year}-01-01`)), names = [...new Set(all.map(({ name }) => name))];
				if (!all.length) return [result('Nobody', 'There was a gap of a few days between prime ministers.')];
				const near = EVENTS.filter(({ at }) => Math.abs(at - Number(year)) <= 12);
				return [result(names.join(', then '), exact && names.length > 1 ? 'One took over from the other that day.' : ''), table(['', 'Party', 'In office'], all.map(({ name, party, from, to }) => [name, party, `${long(from)} to ${long(to)}`])), ...names.filter(name => KNOWN[name]).map(name => el('p', {}, el('b', { textContent: `${name}: ` }), KNOWN[name])), ...(near.length > 1 ? [el('h3', { textContent: 'Around then' }), figure({ timeline: { events: near.map(event => ({ ...event, picked: event.at === Number(year) })) } })] : []), note('Conservative parties have gone by several names. This list goes up to December 2026.')];
			} },

		house: { name: 'Parliament', about: 'Who can govern, from how many seats each party has.', fields: () => [pair(box('house-a', 'Party A', '169'), box('house-b', 'Party B', '144')), pair(box('house-c', 'Party C', '22'), box('house-d', 'Party D', '7')), box('house-e', 'Everyone else', '1'), example('house', { 'house-a': '169', 'house-b': '144', 'house-c': '22', 'house-d': '7', 'house-e': '1' })],
			answer() {
				const all = ['a', 'b', 'c', 'd', 'e'].map(id => ({ id, name: id === 'e' ? 'Others' : `Party ${id.toUpperCase()}`, seats: number(`house-${id}`) ?? 0 })), total = all.reduce((sum, { seats }) => sum + seats, 0);
				if (all.some(({ seats }) => !(Number.isInteger(seats) && seats >= 0))) return problem('Seats are whole numbers, from 0.');
				if (!total) return problem('Type how many seats each party has.');
				if (total > 1000) return problem('Use up to 1,000 seats in all.');
				const need = half(total), parties = all.filter(({ seats }) => seats).sort((a, b) => b.seats - a.seats), [first, second] = parties, groups = [];
				for (let i = 1; i < 2 ** parties.length; i++) { const group = parties.filter((_, j) => i >> j & 1), sum = group.reduce((a, { seats }) => a + seats, 0); if (sum >= need && group.every(({ seats }) => sum - seats < need)) groups.push([group, sum]); }
				groups.sort((a, b) => a[0].length - b[0].length || b[1] - a[1]);
				return [result(first.seats >= need ? `${first.name} has a majority` : second && first.seats === second.seats ? 'It’s a tie for first' : `${first.name} leads a minority`, `It takes ${need} of ${total}. ${first.seats >= need ? `That’s ${first.seats - need} to spare.` : `${first.name} is ${need - first.seats} short.`}`), figure({ chamber: { need, parties: parties.map(({ name, seats }, i) => ({ name, seats, look: LOOKS[i] })) } }), ...(first.seats >= need ? [] : [el('h3', { textContent: 'Who could pass a bill together' }), table(['Together', 'Seats'], groups.map(([group, sum]) => [group.map(({ name }) => name).join(' + '), String(sum)]))]), note('The Speaker comes from one of the parties and only votes to break a tie, so a majority of one is shaky. This works for a province too. The example is how the 2025 election came out.')];
			} },

		amend: { name: 'Amending formula', about: 'Whether enough provinces agree to change the constitution.', fields: () => [note('Say what each province does. Parliament has to agree as well.'), ...PROVINCES.map(({ id, name }) => pills(`amend-${id}`, name, [['yes', 'Yes'], ['no', 'No']])), example('amend', Object.fromEntries(PROVINCES.map(({ id }) => [`amend-${id}`, ['QC', 'AB', 'SK'].includes(id) ? 'no' : 'yes'])))],
			answer() {
				const ids = PROVINCES.filter(({ id }) => typed(`amend-${id}`, 'yes') === 'yes').map(({ id }) => id), { count, share, passes } = amend(ids);
				return [result(passes ? 'It passes' : 'It fails', `${count} of 10 provinces, with ${say(share * 100)}% of their people. It takes 7, with at least 50%.`, passes && count < 10 ? 'A province that said no can opt out, if the change takes away some of its powers.' : ''), figure({ map: { looks: Object.fromEntries(PLACES.map(({ id }) => [id, ids.includes(id) ? 'fill-main' : 'fill-faint'])) } }), table(null, [['The usual way: 7 with half the people', passes ? 'Yes' : 'No'], ['The Crown, the top court’s make-up, or this rule itself: all 10', count === 10 ? 'Yes' : 'No']]), note('Shares use the 2021 census. Territories don’t get a vote on this. A federal law from 1996 also asks for Ontario, Quebec, B.C., and enough of the Prairies and the Atlantic to agree before Ottawa will.')];
			} },
	};

	start(TOOLS);
})();
