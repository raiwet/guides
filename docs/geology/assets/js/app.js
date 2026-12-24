(function () {
	const { say, whole } = Draw;

	// The lessons, the problems and the tabs are the shared part of every guide: learn.js. ToolParts is in learn-parts.js
	const learn = Learn({ key: 'geology-guide' }), { el, data, start, number, box, pills, result, problem, showTool } = learn;
	const { typed, figure, pair, note, table, select, example, unread, UNREAD } = ToolParts(learn);
	const signedBox = (id, name, place) => box(id, name, place, 'text');  // an iPhone's number pad has no minus sign
	const small = name => name[0].toLowerCase() + name.slice(1), rounded = (value, digits = 3) => Number(value.toPrecision(digits));

	const TOOLS = {
		time: { name: 'Time', about: 'What time it was, and what was going on. Type an age, or pick a name.', fields: () => [box('time-at', 'Millions of years ago', '385'), select('time-name', 'Or pick a time', [['', 'Pick one'], ...[['Eon', Time.EONS], ['Era', Time.ERAS], ['Period', Time.PERIODS], ['Part of a period', Time.EPOCHS]].flatMap(([kind, list]) => list.map(({ name }) => [name, `${name} (${small(kind)})`]))]), example('time', { 'time-at': '385', 'time-name': '' })],
			answer() {
				const at = number('time-at'), name = typed('time-name');
				if (unread(['time-at'])) return problem(UNREAD);
				if (at === null && !name) return problem('Type an age, or pick a time.');
				const events = (from, to) => { const list = Time.EVENTS.filter(event => event.at <= from && event.at >= to); return list.length ? [el('h3', { textContent: 'What happened' }), table(null, list.map(event => [`${event.name}, ${Time.write(event.at)} ago`, event.what]))] : []; };
				if (at !== null) {
					if (at < 0 || at > 4567) return problem('The Earth is 4,567 million years old. Type something from 0 to that.');
					const { eon, era, period, epoch } = Time.where(at), rows = [['Eon', eon], ['Era', era], ['Period', period], ['Part of it', epoch]].filter(([, one]) => one), near = [...Time.EVENTS].sort((a, b) => Math.abs(Math.log((a.at + 0.01) / (at + 0.01))) - Math.abs(Math.log((b.at + 0.01) / (at + 0.01))))[0];
					return [result(epoch && at <= 66 ? `${epoch}, in the ${period}` : period ?? era ?? eon, `${Time.write(at)} ago.`.replace('now ago', 'Now'), `If all of time were one year, that’s ${Time.day(at)}.`), figure({ calendar: { at } }), table(null, rows), el('h3', { textContent: 'Closest big event' }), table(null, [[`${near.name}, ${Time.write(near.at)} ago`, near.what]])];
				}
				const one = [...Time.EONS, ...Time.ERAS, ...Time.PERIODS, ...Time.EPOCHS].find(other => other.name === name);
				return [result(one.name, `${say(one.from, 4)} to ${say(one.to, 4)} million years ago.`, `It lasted ${say(one.from - one.to)} million years.`), figure({ calendar: { at: (one.from + one.to) / 2 } }), ...events(one.from, one.to)];
			} },

		date: { name: 'Dating', about: 'How old a rock or bone is, from the atoms in it. Or what you’d expect to find at an age.', fields: () => [select('date-clock', 'Clock', Time.CLOCKS.map(({ id, name }) => [id, name]), 'uranium', () => showTool('date')), ...(typed('date-clock', 'uranium') === 'carbon' ? [pair(box('date-left', 'Carbon-14 left, %', '50'), box('date-age', 'Or age, years', ''))] : [pair(box('date-ratio', 'New atoms ÷ old atoms', '0.3'), box('date-age', 'Or age, million years', ''))]), example('date', typed('date-clock', 'uranium') === 'carbon' ? { 'date-left': '35', 'date-age': '' } : { 'date-ratio': '0.3216', 'date-age': '' })],
			answer() {
				const clock = Time.clock(typed('date-clock', 'uranium')), isCarbon = clock.id === 'carbon', given = number(isCarbon ? 'date-left' : 'date-ratio'), age = number('date-age');
				if (unread([isCarbon ? 'date-left' : 'date-ratio', 'date-age'])) return problem(UNREAD);
				if ((given === null) === (age === null)) return problem('Type one of them, and leave the other empty.');
				if (isCarbon && given !== null && !(given > 0 && given <= 100)) return problem('How much is left goes from just above 0 to 100%.');
				if ((given ?? age) < 0) return problem('That can’t be below zero.');
				const at = age !== null ? age / (isCarbon ? 1e6 : 1) : isCarbon ? clock.half * Math.log2(100 / given) : Time.age(clock.id, given), ratio = Time.ratio(clock.id, at), left = 0.5 ** (at / clock.half);
				if (at > 4567) return problem(`That comes to ${Time.write(rounded(at))}, older than the Earth. Check the ratio is new ÷ old, in atoms, not grams.`);
				const where = Time.where(at), notes = at > clock.to ? `Too old for this clock. It works up to about ${Time.write(clock.to)}.` : at < clock.from ? `Very young for this clock. It works best past about ${Time.write(clock.from)}.` : `That’s in the ${where.period ?? where.era ?? where.eon}.`;
				return [result(age !== null ? isCarbon ? `${say(left * 100)}% left` : `${say(ratio)} new for each old` : Time.write(rounded(at, 4)), notes, `${say(left * 100)}% of the old atoms are left. The half-life is ${Time.write(clock.half)}.`), table(null, [['Works on', clock.dates]]), note(isCarbon ? 'This is plain carbon-14 arithmetic, with a half-life of 5,700 years. A real date is corrected for how much was in the air back then.' : clock.id === 'potassium' ? 'Only about a tenth of potassium-40 becomes argon. The rest becomes calcium. This allows for that.' : 'This takes all of the new atoms as made in the crystal. Labs correct for any that were there from the start.')];
			} },

		layers: { name: 'Saskatchewan', about: 'The layers under the south, from the top down.', fields: () => [select('layer', 'Layer', Saskatchewan.LAYERS.map(({ id, name }) => [id, name]), 'prairie')],
			answer() {
				const all = Saskatchewan.LAYERS, i = all.findIndex(({ id }) => id === typed('layer', 'prairie')), one = all[i], period = Time.PERIODS.find(({ name }) => name === one.period) ?? Time.EPOCHS.find(({ name }) => name === one.period);
				return [result(one.name, `${one.made}.`, one.note), table(null, [['Age', period ? `${one.period}, somewhere from ${say(period.from)} to ${say(period.to)} million years ago` : `${one.period}. In the south it’s mostly about 1.8 billion years old`], ...(i ? [['Above it', all[i - 1].name]] : []), ...(i < all.length - 1 ? [['Below it', all[i + 1].name]] : [])]), figure({ column: { layers: all, picked: i, label: 'Under southern Saskatchewan' } }), note('Not every layer is everywhere, and how thick they’re drawn is only to fit the names. For real depths near a spot, look up a nearby well.')];
			} },

		grain: { name: 'Grain size', about: 'The name for a grain, from millimetres or phi.', fields: () => [pair(box('grain-size', 'Size, mm', '0.3'), signedBox('grain-phi', 'Or phi', '')), example('grain', { 'grain-size': '0.3', 'grain-phi': '' })],
			answer() {
				const size = number('grain-size'), given = number('grain-phi');
				if (unread(['grain-size', 'grain-phi'])) return problem(UNREAD);
				const all = table(['Name', 'Up to, mm', 'Phi'], Earth.GRAINS.map(({ name, to }) => [name, to === Infinity ? 'Any bigger' : say(to), to === Infinity ? `below ${say(Earth.phi(256))}` : say(Earth.phi(to))]));
				if (size === null && given === null) return [...[problem('Type a size in mm, or a phi.')].flat(), all];
				if (size !== null && given !== null) return problem('Type one of them, and leave the other empty.');
				if (size !== null && !(size > 0)) return problem('The size has to be above zero.');
				if (given !== null && Math.abs(given) > 20) return problem('Phi goes from about −12 for boulders to 14 for clay.');
				const mm = size ?? Earth.fromPhi(given), one = Earth.grain(mm);
				return [result(one.name, `${say(mm)} mm, or phi ${say(rounded(Earth.phi(mm)))}.`, `${one.feel}.`), all, note('Each phi is half the size of the one before. Finer grains have bigger numbers.')];
			} },

		plates: { name: 'Plates', about: 'How far, how fast or how long. Type any two.', fields: () => [box('plates-speed', 'Speed, cm a year', '7'), box('plates-years', 'Time, million years', '5'), box('plates-km', 'Distance, km', ''), example('plates', { 'plates-speed': '', 'plates-years': '4.5', 'plates-km': '500' })],
			answer() {
				const ids = ['plates-speed', 'plates-years', 'plates-km'], [speed, years, km] = ids.map(number), given = [speed, years, km].filter(value => value !== null);
				if (unread(ids)) return problem(UNREAD);
				if (given.length !== 2) return problem('Type two of the three, and leave the other empty.');
				if (!given.every(value => value > 0)) return problem('They all have to be above zero.');
				const all = { speed: speed ?? km / years / 10, years: years ?? km / speed / 10, km: km ?? speed * years * 10 };
				return [result(speed === null ? `${say(all.speed)} cm a year` : years === null ? `${say(all.years)} million years` : `${say(all.km)} km`, '1 cm a year is 10 km in a million years.', all.speed > 20 ? 'That’s faster than any plate moves today. The fastest go about 15.' : all.speed < 1 ? 'That’s slow for a plate.' : ''), table(['Today', 'cm a year'], [['Mid-Atlantic ridge, opening', 'About 2.5'], ['San Andreas fault', 'About 5'], ['India into Asia', 'About 4 to 5'], ['Pacific plate over Hawaii', 'About 7 to 10'], ['East Pacific rise, opening', 'Up to about 15']])];
			} },

		quake: { name: 'Earthquakes', about: 'Compare two magnitudes, or find how far away one was.', fields: () => { const kind = typed('quake-kind'); return [pills('quake-kind', 'What', [['', 'Compare'], ['far', 'How far']], () => showTool('quake')), ...(kind === 'far' ? [box('quake-wait', 'Seconds between the P and S waves', '30'), pair(box('quake-first', 'P speed, km/s', '6'), box('quake-second', 'S speed, km/s', '3.5')), example('quake', { 'quake-wait': '30', 'quake-first': '6', 'quake-second': '3.5' })] : [pair(box('quake-one', 'One magnitude', '7.8'), box('quake-two', 'The other', '6')), example('quake', { 'quake-one': '7.8', 'quake-two': '6' })])]; },
			answer() {
				if (typed('quake-kind') === 'far') {
					const ids = ['quake-wait', 'quake-first', 'quake-second'], [wait, first, second] = ids.map(number);
					if (unread(ids)) return problem(UNREAD);
					if (wait === null) return problem('Type the seconds between them.');
					const [fast, slow] = [first ?? 6, second ?? 3.5];
					if (!(wait >= 0 && fast > slow && slow > 0)) return problem('The P waves have to be the faster ones, and nothing can be below zero.');
					const each = 1 / (1 / slow - 1 / fast);
					return [result(`${say(wait * each)} km away`, `Each second between them is ${say(each)} km.`, 'You need three stations to say where. Draw a circle around each, and see where they cross.'), note('These speeds suit the crust, for quakes within a few hundred km. Past that, the waves dive into faster rock.')];
				}
				const [one, two] = ['quake-one', 'quake-two'].map(number);
				if (unread(['quake-one', 'quake-two'])) return problem(UNREAD);
				if (one === null || two === null) return problem('Type both magnitudes.');
				if (Math.max(one, two) > 10 || Math.min(one, two) < 0) return problem('Use magnitudes from 0 to 10. The biggest ever measured was 9.5, in Chile in 1960.');
				const steps = Math.abs(one - two);
				return [result(steps ? `${say(Earth.energy(steps))} times the energy` : 'The same size', steps ? `And the ground moves ${say(Earth.shaking(steps))} times as far, at the same distance.` : ''), note('What it feels like depends on more than this: how deep and how far it was, and what you’re standing on. Soft ground shakes much harder than rock.')];
			} },

		flow: { name: 'Groundwater', about: 'How fast water moves through the ground.', fields: () => [select('flow-ground', 'Ground', [...Earth.GROUND.map(({ id, name }) => [id, name]), ['own', 'Type my own']], 'sand', () => showTool('flow')), ...(typed('flow-ground', 'sand') === 'own' ? [pair(box('flow-ease', 'How easily (K), m a day', '10'), box('flow-pores', 'Pores, %', '30'))] : []), pair(box('flow-drop', 'Water level drops, m', '5'), box('flow-along', 'Over a distance of, m', '1000')), example('flow', { 'flow-ground': 'sand', 'flow-drop': '5', 'flow-along': '1000' })],
			answer() {
				const isOwn = typed('flow-ground', 'sand') === 'own', ids = ['flow-drop', 'flow-along', ...(isOwn ? ['flow-ease', 'flow-pores'] : [])], [drop, along, ease, pores] = ids.map(number), one = isOwn ? { ease: ease === null ? null : ease / 86400, pores: pores === null ? null : pores / 100 } : Earth.GROUND.find(({ id }) => id === typed('flow-ground', 'sand'));
				if (unread(ids)) return problem(UNREAD);
				if (drop === null || along === null) return problem('Type how far the water level drops, and over what distance.');
				if (one.ease === null || one.pores === null) return problem('Type how easily water gets through, and the pores.');
				if (!(drop >= 0 && along > 0 && one.ease > 0 && one.pores > 0 && one.pores < 1)) return problem('Everything has to be above zero, and pores under 100%.');
				const { through, speed } = Earth.flow(one.ease, drop / along, one.pores), day = speed * 86400, year = speed * Earth.YEAR, time = along / year, write = metres => metres >= 1 ? `${say(metres)} m` : metres >= 0.01 ? `${say(metres * 100)} cm` : `${say(metres * 1000)} mm`;
				if (!drop) return [result('It stays put', 'With no slope on the water table, nothing moves.')];
				return [result(day >= 0.1 ? `${write(day)} a day` : `${write(year)} a year`, `To go the ${say(along)} m, it takes ${time >= 1e6 ? `${say(time / 1e6)} million years` : time >= 1 ? `${say(time)} years` : `${say(time * 365.25)} days`}.`), table(null, [['How easily (K)', `${Draw.scientific(one.ease, 2)} m/s, or ${say(one.ease * 86400)} m a day`], ['Slope', say(drop / along)], ['Pores', `${say(one.pores * 100)}%`], ['Water through each m²', `${say(through * Earth.YEAR * 1000)} litres a year`]]), note('The same kind of ground can differ by thousands of times from place to place. For anything real, use a pumping test and a groundwater expert.')];
			} },
	};

	start(TOOLS);
})();
