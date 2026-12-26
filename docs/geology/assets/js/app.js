(function () {
	const { say, whole } = Draw;

	// The lessons, the problems and the tabs are the shared part of every guide: learn.js. ToolParts is in learn-parts.js
	const learn = Learn({ key: 'geology-guide' }), { el, start, box, pills, result, problem, showTool } = learn;
	const { typed, figure, pair, trio, note, table, select, example, UNREAD } = ToolParts(learn), { given, or, unread } = Amounts(typed);
	const signedBox = (id, name, place) => box(id, name, place, 'text');  // an iPhone's number pad has no minus sign
	const small = name => name[0].toLowerCase() + name.slice(1), rounded = (value, digits = 3) => Number(value.toPrecision(digits)), yearOf = year => year === -5700 ? 'about 7,700 years ago' : year < 0 ? `about ${-year} BCE` : String(year);
	const facts = pairs => el('dl', { className: 'facts' }, ...pairs.map(([name, value]) => el('div', {}, el('dt', { textContent: name }), el('dd', { textContent: value }))));
	// For the slope tool: id, name, cohesion in kPa, friction in degrees, weight in kN/m³. Typical values, for learning
	const SOILS = [['till', 'Glacial till', 8, 32, 21], ['sand', 'Clean sand', 0, 33, 19], ['clay', 'Lake clay', 5, 21, 18], ['shale', 'Bearpaw shale, already sheared', 0, 10, 20], ['silt', 'Silt', 3, 28, 18]];

	const TOOLS = {
		time: { name: 'Geologic time', about: 'The period for an age, and what was happening. Type an age, or pick a name.', fields: () => [box('time-at', 'Millions of years ago', '385'), select('time-name', 'Or pick a time', [['', 'Pick one'], ...[['Eon', Time.EONS], ['Era', Time.ERAS], ['Period', Time.PERIODS], ['Part of a period', Time.EPOCHS]].flatMap(([kind, list]) => list.map(({ name }) => [name, `${name} (${small(kind)})`]))]), example('time', { 'time-at': '385', 'time-name': '' })],
			answer() {
				const at = given('time-at'), name = typed('time-name');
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

		date: { name: 'Radiometric dating', about: 'The age of a rock or bone from its isotopes, or the ratio expected at an age.', fields: () => [select('date-clock', 'Clock', Time.CLOCKS.map(({ id, name }) => [id, name]), 'uranium', () => showTool('date')), ...(typed('date-clock', 'uranium') === 'carbon' ? [pair(box('date-left', 'Carbon-14 left, %', '50'), box('date-age', 'Or age, years', ''))] : [pair(box('date-ratio', 'New atoms ÷ old atoms', '0.3'), box('date-age', 'Or age, million years', ''))]), example('date', typed('date-clock', 'uranium') === 'carbon' ? { 'date-left': '35', 'date-age': '' } : { 'date-ratio': '0.3216', 'date-age': '' })],
			answer() {
				const clock = Time.clock(typed('date-clock', 'uranium')), isCarbon = clock.id === 'carbon', typedIn = given(isCarbon ? 'date-left' : 'date-ratio'), age = given('date-age');
				if (unread([isCarbon ? 'date-left' : 'date-ratio', 'date-age'])) return problem(UNREAD);
				if ((typedIn === null) === (age === null)) return problem('Type one of them, and leave the other empty.');
				if (isCarbon && typedIn !== null && !(typedIn > 0 && typedIn <= 100)) return problem('How much is left goes from just above 0 to 100%.');
				if ((typedIn ?? age) < 0) return problem('That can’t be below zero.');
				const at = age !== null ? age / (isCarbon ? 1e6 : 1) : isCarbon ? clock.half * Math.log2(100 / typedIn) : Time.age(clock.id, typedIn), ratio = Time.ratio(clock.id, at), left = 0.5 ** (at / clock.half);
				if (at > 4567) return problem(`That comes to ${Time.write(rounded(at))}, older than the Earth. Check the ratio is new ÷ old, in atoms, not grams.`);
				const where = Time.where(at), notes = at > clock.to ? `Too old for this clock. It works up to about ${Time.write(clock.to)}.` : at < clock.from ? `Very young for this clock. It works best past about ${Time.write(clock.from)}.` : `That’s in the ${where.period ?? where.era ?? where.eon}.`;
				return [result(age !== null ? isCarbon ? `${say(left * 100)}% left` : `${say(ratio)} new for each old` : Time.write(rounded(at, 4)), notes, `${say(left * 100)}% of the old atoms are left. The half-life is ${Time.write(clock.half)}.`), table(null, [['Works on', clock.dates]]), note(isCarbon ? 'This is plain carbon-14 arithmetic, with a half-life of 5,700 years. A real date is corrected for how much was in the air back then.' : clock.id === 'potassium' ? 'Only about a tenth of potassium-40 becomes argon. The rest becomes calcium. This allows for that.' : 'This takes all of the new atoms as made in the crystal. Labs correct for any that were there from the start.')];
			} },

		rate: { name: 'Rates', about: 'How fast something builds up, wears down or moves. Type any two.', fields: () => [trio(box('rate-metres', 'Amount, m', '200'), box('rate-years', 'Time, million years', '10'), box('rate-speed', 'Rate, mm in 1,000 years', '')), example('rate', { 'rate-metres': '350', 'rate-years': '4', 'rate-speed': '' })],
			answer() {
				const ids = ['rate-metres', 'rate-years', 'rate-speed'], [metres, years, speed] = ids.map(given), all = [metres, years, speed].filter(value => value !== null);
				if (unread(ids)) return problem(UNREAD);
				if (all.length !== 2) return problem('Type two of the three, and leave the other empty.');
				if (!all.every(value => value > 0)) return problem('They all have to be above zero.');
				const found = { metres: metres ?? years * speed, years: years ?? metres / speed, speed: speed ?? metres / years };
				return [result(speed === null ? `${say(found.speed)} mm in 1,000 years` : years === null ? `${say(found.years)} million years` : `${say(found.metres)} m`, '1 mm in 1,000 years is 1 m in a million years.', `At this rate, a centimetre takes ${say(1e4 / found.speed)} years.`), el('h3', { textContent: 'To compare' }), table(['What', 'mm in 1,000 years'], [['Deep sea clay settling', '1 to 10'], ['The Shield wearing down', 'About 2 to 10'], ['Shallow limestone building up', '10 to 100 or more'], ['The Himalayas wearing down', '1,000 to 10,000'], ['Land rising at Hudson Bay', 'About 10,000'], ['A large delta building', '1,000 to 10,000']]), note('Rock in a column has been compacted, and has gaps in it. So the true rate was usually faster than this works out, and it varied.')];
			} },

		layers: { name: 'Saskatchewan’s layers', about: 'What’s under the south, from the top down.', fields: () => [select('layer', 'Layer', Saskatchewan.LAYERS.map(({ id, name }) => [id, name]), 'prairie')],
			answer() {
				const all = Saskatchewan.LAYERS, i = all.findIndex(({ id }) => id === typed('layer', 'prairie')), one = all[i], period = Time.PERIODS.find(({ name }) => name === one.period) ?? Time.EPOCHS.find(({ name }) => name === one.period);
				return [result(one.name, `${one.made}.`, one.note), table(null, [['Age', period ? `${one.period}, somewhere from ${say(period.from)} to ${say(period.to)} million years ago` : `${one.period}. In the south it’s mostly about 1.8 billion years old`], ...(i ? [['Above it', all[i - 1].name]] : []), ...(i < all.length - 1 ? [['Below it', all[i + 1].name]] : [])]), figure({ column: { layers: all, picked: i, label: 'Under southern Saskatchewan' } }), note('Not every layer is everywhere, and how thick they’re drawn is only to fit the names. For real depths near a spot, look up a nearby well.')];
			} },

		canada: { name: 'Canada’s regions', about: 'Rocks, history, resources and hazards, region by region. Also impact craters and fossil sites.', fields: () => [select('canada-kind', 'What', [['region', 'A region'], ['shield', 'Parts of the Shield'], ['crater', 'Impact craters'], ['fossil', 'Fossil sites']], 'region', () => showTool('canada')), ...(typed('canada-kind', 'region') === 'region' ? [select('canada-region', 'Region', Canada.REGIONS.map(({ id, name }) => [id, name]), 'shield')] : [])],
			answer() {
				const kind = typed('canada-kind', 'region');
				if (kind === 'shield') return [result('Seven provinces', 'The Canadian Shield, oldest parts first.'), table(['Province', 'Where', 'When', 'Known for'], Canada.PROVINCES.map(({ name, where, when, note }) => [name, where, when, note])), note('A geological province has nothing to do with the political ones.')];
				if (kind === 'crater') return [result(`${Canada.CRATERS.length} craters`, 'The best known in Canada, and every one confirmed in Saskatchewan.'), table(['Name', 'Where', 'Width, km', 'Age, million years', ''], [...Canada.CRATERS].sort((a, b) => b.size - a.size).map(({ name, where, size, at, note }) => [name, where, String(size), name === 'Maple Creek' ? `under ${at}` : whole(at), note])), note('Worn craters are hard to measure, so other lists give other widths. Sudbury has been squeezed out of shape, and may have been wider.')];
				if (kind === 'fossil') return [result(`${Canada.FOSSILS.length} sites`, 'From the oldest large life to the end of the dinosaurs.'), table(['Site', 'Where', 'Age, million years', 'What’s there', ''], Canada.FOSSILS.map(({ name, where, at, what, status }) => [name, where, String(at), what, status])), note('Ages are rounded.')];
				const one = Canada.find(typed('canada-region', 'shield')) ?? Canada.REGIONS[0];
				return [result(one.name, `${one.where}.`, one.how), figure({ across: { which: one.id } }), facts([['When', one.when], ['Rocks', one.rocks], ['Resources', one.worth], ['Look for', one.see]]), ...(one.id === 'arctic' ? [note('The drawing runs from west to east, so the Arctic isn’t on it.')] : []), note('The drawing isn’t to scale. Heights are stretched many times over.')];
			} },

		events: { name: 'Notable events', about: 'Earthquakes, eruptions and landslides, in Canada and around the world.', fields: () => [select('events-kind', 'What', Events.KINDS.map(({ id, name }) => [id, name]), 'quakes'), select('events-where', 'Where', [['all', 'Everywhere'], ['canada', 'Only Canada'], ['world', 'Outside Canada']], 'all'), select('events-order', 'In order of', [['time', 'Date, newest first'], ['size', 'Size, largest first']], 'time')],
			answer() {
				const kind = Events.kind(typed('events-kind', 'quakes')) ?? Events.KINDS[0], where = typed('events-where', 'all'), order = typed('events-order', 'time'), list = kind.list.filter(({ isCanadian }) => where === 'all' || isCanadian === (where === 'canada')).sort((a, b) => order === 'size' ? b.size - a.size || b.year - a.year : b.year - a.year), most = [...list].sort((a, b) => b.size - a.size)[0];
				return [result(`${list.length} ${kind.name.toLowerCase()}`, `The largest here is ${most.name}, ${yearOf(most.year)}: ${kind.id === 'quakes' ? 'magnitude ' : ''}${kind.write(most.size)}.`), el('div', { className: 'candidates' }, ...list.map(one => el('div', { className: 'found-item' }, el('h3', { textContent: `${one.name}, ${yearOf(one.year)}` }), el('p', { textContent: `${one.where}. ${kind.id === 'quakes' ? 'Magnitude ' : ''}${kind.write(one.size)}. Deaths: ${small(one.deaths)}.` }), el('p', { className: 'muted', textContent: one.note })))), note('A selection, not a full list. Deaths and older sizes are estimates, and sources differ.')];
			} },

		rock: { name: 'Rock identification', about: 'Pick what you can see and test. Leave out what you’re not sure of.', fields: () => [select('rock-grain', 'Grains', [['', 'Not sure'], ['coarse', 'Crystals you can see'], ['fine', 'Too fine to see'], ['grains', 'Sand-sized, stuck together'], ['pebbles', 'Pebbles or pieces']]), select('rock-look', 'Pattern', [['', 'Not sure'], ['even', 'The same all over'], ['layers', 'Layers or beds'], ['sheets', 'Splits into sheets'], ['stripes', 'Light and dark bands'], ['holes', 'Holes']]), select('rock-acid', 'In dilute acid', [['', 'Not tested'], ['none', 'No fizz'], ['weak', 'Only when powdered'], ['strong', 'Fizzes right away']]), select('rock-hard', 'Scratches a knife?', [['', 'Not tested'], ['yes', 'Yes'], ['no', 'No, the knife scratches it']]), select('rock-colour', 'Colour', [['', 'Not sure'], ['pale', 'White, grey, buff or pale'], ['red', 'Pink or red'], ['dark', 'Dark grey or black'], ['green', 'Green']]), example('rock', { 'rock-grain': 'coarse', 'rock-look': 'stripes', 'rock-acid': 'none', 'rock-hard': 'yes', 'rock-colour': 'pale' })],
			answer() {
				const seen = Object.fromEntries(['grain', 'look', 'acid', 'hard', 'colour'].map(id => [id, typed(`rock-${id}`)])), count = Object.values(seen).filter(Boolean).length;
				if (count < 2) return problem('Pick at least two things about it.');
				const all = Facts.matches(seen), good = all.filter(({ wrong }) => !wrong.length), WORD = { grain: 'grains', look: 'pattern', acid: 'acid', hard: 'hardness', colour: 'colour' }, close = all.filter(({ wrong }) => wrong.length === 1).slice(0, good.length ? 3 : 6), card = one => el('div', { className: 'found-item' }, el('h3', { textContent: `${one.name} (${small(one.kind)})` }), el('p', { textContent: `${one.note}.` }), ...(one.wrong.length ? [el('p', { className: 'muted', textContent: `Doesn’t fit: ${one.wrong.map(key => WORD[key]).join(', ')}.` })] : []));
				return [result(good.length ? good.length > 3 ? `${good.length} possibilities` : good.map(({ name }) => name).join(' or ') : 'No exact match', good.length ? `Everything you picked fits.` : 'These are close, with one thing that doesn’t fit.'), ...(good.length ? [el('div', { className: 'candidates' }, ...good.map(card))] : []), ...(close.length ? [el('h3', { textContent: good.length ? 'Also close' : 'Closest' }), el('div', { className: 'candidates' }, ...close.map(card))] : []), note(`This covers ${Facts.ROCKS.length} common rocks. Look at a fresh surface, not a weathered one. For a full name from the minerals in it, use the Rock Classifier.`)];
			} },

		grain: { name: 'Grain size', about: 'The name for a grain, from millimetres or phi.', fields: () => [pair(box('grain-size', 'Size, mm', '0.3'), signedBox('grain-phi', 'Or phi', '')), example('grain', { 'grain-size': '0.3', 'grain-phi': '' })],
			answer() {
				const size = given('grain-size'), typedIn = given('grain-phi');
				if (unread(['grain-size', 'grain-phi'])) return problem(UNREAD);
				const all = table(['Name', 'Up to, mm', 'Phi'], Earth.GRAINS.map(({ name, to }) => [name, to === Infinity ? 'Any bigger' : say(to), to === Infinity ? `below ${say(Earth.phi(256))}` : say(Earth.phi(to))]));
				if (size === null && typedIn === null) return [...[problem('Type a size in mm, or a phi.')].flat(), all];
				if (size !== null && typedIn !== null) return problem('Type one of them, and leave the other empty.');
				if (size !== null && !(size > 0)) return problem('The size has to be above zero.');
				if (typedIn !== null && Math.abs(typedIn) > 20) return problem('Phi goes from about −12 for boulders to 14 for clay.');
				const mm = size ?? Earth.fromPhi(typedIn), one = Earth.grain(mm);
				return [result(one.name, `${say(mm)} mm, or phi ${say(rounded(Earth.phi(mm)))}.`, `${one.feel}.`), all, note('Each phi is half the size of the one before. Finer grains have bigger numbers.')];
			} },

		plates: { name: 'Plate motion', about: 'How far, how fast or how long. Type any two.', fields: () => [box('plates-speed', 'Speed, cm a year', '7'), box('plates-years', 'Time, million years', '5'), box('plates-km', 'Distance, km', ''), example('plates', { 'plates-speed': '', 'plates-years': '4.5', 'plates-km': '500' })],
			answer() {
				const ids = ['plates-speed', 'plates-years', 'plates-km'], [speed, years, km] = ids.map(given), typedIn = [speed, years, km].filter(value => value !== null);
				if (unread(ids)) return problem(UNREAD);
				if (typedIn.length !== 2) return problem('Type two of the three, and leave the other empty.');
				if (!typedIn.every(value => value > 0)) return problem('They all have to be above zero.');
				const all = { speed: speed ?? km / years / 10, years: years ?? km / speed / 10, km: km ?? speed * years * 10 };
				return [result(speed === null ? `${say(all.speed)} cm a year` : years === null ? `${say(all.years)} million years` : `${say(all.km)} km`, '1 cm a year is 10 km in a million years.', all.speed > 20 ? 'That’s faster than any plate moves today. The fastest go about 15.' : all.speed < 1 ? 'That’s slow for a plate.' : ''), table(['Today', 'cm a year'], [['Mid-Atlantic ridge, opening', 'About 2.5'], ['San Andreas fault', 'About 5'], ['India into Asia', 'About 4 to 5'], ['Pacific plate over Hawaii', 'About 7 to 10'], ['East Pacific rise, opening', 'Up to about 15']])];
			} },

		latitude: { name: 'Magnetism and latitude', about: 'Where a rock formed, from the tilt of its magnetism.', fields: () => [pair(box('latitude-tilt', 'Tilt from level, °', '40', 'text'), box('latitude-now', 'Latitude there now, °', 'Optional', 'text')), note('Down is positive. If you leave the tilt empty, you get the tilt expected at the latitude.'), example('latitude', { 'latitude-tilt': '22', 'latitude-now': '54' })],
			answer() {
				const ids = ['latitude-tilt', 'latitude-now'], [tilt, now] = ids.map(given);
				if (unread(ids)) return problem(UNREAD);
				if (tilt === null && now === null) return problem('Type a tilt, a latitude, or both.');
				if ([tilt, now].some(value => value !== null && Math.abs(value) > 90)) return problem('Both go from −90 to 90°.');
				const write = value => Math.abs(value) < 0.5 ? 'The equator' : `${say(Math.abs(value))}° ${value < 0 ? 'south' : 'north'}`;
				if (tilt === null) return [result(`${say(Sums.tiltAt(now))}°`, `The average tilt expected at ${say(now)}°.`), note('For an average over thousands of years. The field on any one day can be 10° or more off.')];
				const then = Sums.latitudeOf(tilt), moved = now === null ? null : now - then;
				return [result(write(then), `tan(${say(tilt)}°) ÷ 2 is the tangent of ${say(then)}°.`, moved === null ? '' : `It’s now at ${say(now)}°, so it has moved about ${whole(Math.round(Math.abs(moved) * 111 / 50) * 50)} km ${moved < 0 ? 'south' : 'north'}, or been tilted since.`), figure({ graph: { label: 'Tilt against latitude', x: { from: 0, to: 90, name: 'latitude, °', ticks: [0, 30, 60, 90] }, y: { from: 0, to: 90, name: 'tilt, °', ticks: [0, 30, 60, 90] }, lines: [{ points: Array.from({ length: 90 }, (_, i) => [i, Sums.tiltAt(i)]) }], dots: [{ x: Math.abs(then), y: Math.abs(tilt) }] } }), note('Correct for any tilting of the beds first. Because the field flips, one sample can’t say north or south for certain. It says nothing about longitude.')];
			} },

		heat: { name: 'Temperature at depth', about: 'How hot it is, how deep to drill for a temperature, and heat flow.', fields: () => [pair(box('heat-surface', 'At the surface, °C', '5', 'text'), box('heat-rate', 'Warms by, °C a km', '25')), pair(box('heat-depth', 'Depth, m', '3000'), box('heat-want', 'Or temperature, °C', '')), box('heat-carry', 'Conductivity of the rock, W/m·K', '2.5'), example('heat', { 'heat-surface': '5', 'heat-rate': '35', 'heat-depth': '3500', 'heat-want': '', 'heat-carry': '2' })],
			answer() {
				const ids = ['heat-surface', 'heat-rate', 'heat-depth', 'heat-want', 'heat-carry'], surface = or('heat-surface', 5), rate = or('heat-rate', 25), deep = given('heat-depth'), want = given('heat-want'), carry = or('heat-carry', 2.5);
				if (unread(ids)) return problem(UNREAD);
				if ((deep === null) === (want === null)) return problem('Type a depth or a temperature, and leave the other empty.');
				if (!(rate > 0 && carry > 0) || (deep !== null && deep < 0)) return problem('The rate and conductivity have to be above zero, and depth can’t be below it.');
				if (want !== null && want < surface) return problem('That’s cooler than the surface.');
				const km = deep !== null ? deep / 1000 : Sums.depthOf(want, rate, surface), hot = Sums.heatAt(km, rate, surface);
				if (km > 50) return problem('That’s past where a steady rise makes sense. Try something shallower.');
				return [result(deep !== null ? `${whole(hot)} °C` : `${whole(km * 1000)} m`, deep !== null ? `At ${whole(deep)} m.` : `To reach ${say(want)} °C.`, km > 15 ? 'Below about 15 km, it warms more slowly than this, so treat it as a maximum.' : ''), facts([['Heat flow', `${whole(Sums.heatFlow(rate, carry))} mW/m²`], ['Good for', hot < 30 ? 'Heat pumps' : hot < 90 ? 'Direct heating' : hot < 120 ? 'Heating, and marginal power' : 'Electricity, if water flows'], ['What happens to rock', hot < 60 ? 'Compaction only' : hot < 120 ? 'Oil forms, in rich shale' : hot < 200 ? 'Gas forms' : hot < 650 ? 'Metamorphism' : 'Wet rock starts to melt']]), table(['Typical', '°C a km', 'mW/m²'], [['Old Shield', '10 to 20', '35 to 45'], ['Average continent', '25 to 30', 'About 65'], ['Southeast Saskatchewan', '30 to 40', '60 to 80'], ['Volcanic areas', '50 to 200', 'Over 100']]), note('Conductivity is about 1.2 to 2 for shale, 2.5 to 3.5 for granite and limestone, and 5 to 6 for salt. In layered rock, the rate changes from one layer to the next.')];
			} },

		float: { name: 'Isostasy', about: 'Mountain roots, land pressed down by ice, and what erosion does.', fields: () => { const kind = typed('float-kind', 'root'); return [select('float-kind', 'What', [['root', 'The root under mountains'], ['ice', 'Land under an ice sheet'], ['worn', 'Rock worn off']], 'root', () => showTool('float')), box('float-size', { root: 'Mountains stand, km', ice: 'Ice thickness, km', worn: 'Rock worn off, km' }[kind], { root: '4', ice: '3', worn: '5' }[kind]), pair(box('float-crust', kind === 'ice' ? 'Ice, g/cm³' : 'Crust, g/cm³', kind === 'ice' ? '0.917' : '2.8'), box('float-mantle', 'Mantle, g/cm³', '3.3')), example('float', { 'float-size': { root: '5', ice: '3', worn: '10' }[kind], 'float-crust': '', 'float-mantle': '' })]; },
			answer() {
				const kind = typed('float-kind', 'root'), ids = ['float-size', 'float-crust', 'float-mantle'], size = given('float-size'), crust = or('float-crust', kind === 'ice' ? 0.917 : 2.8), mantle = or('float-mantle', 3.3);
				if (unread(ids)) return problem(UNREAD);
				if (size === null) return problem('Type a size in km.');
				if (!(size >= 0 && size <= 30)) return problem('Use 0 to 30 km.');
				if (!(crust > 0 && mantle > crust)) return problem('The mantle has to be denser than what floats on it.');
				const metres = value => value < 1 ? `${whole(value * 1000)} m` : `${say(value)} km`;
				if (kind === 'root') return [result(`${say(Sums.root(size, crust, mantle))} km of root`, `Height × ${say(crust)} ÷ (${say(mantle)} − ${say(crust)}).`, `With 35 km of ordinary crust, that’s ${say(35 + size + Sums.root(size, crust, mantle))} km in all.`), figure({ block: { high: Math.min(6, size) } }), note('Real mountains are also held up partly by the strength of the plate and by hot mantle, so the root is often less than this.')];
				if (kind === 'ice') return [result(`Pressed down ${metres(Sums.pressed(size, crust, mantle))}`, `Thickness × ${say(crust)} ÷ ${say(mantle)}.`, 'It takes thousands of years to sink or rise all the way.'), note('The land just beyond the ice bulges up a little, and sinks once the ice is gone. That’s happening south of the Great Lakes.')];
				return [result(`Ends up ${metres(Sums.lowered(size, crust, mantle))} lower`, `The root lifts it back by ${metres(size * crust / mantle)}.`, 'So wearing mountains flat takes many times their height in erosion.'), note('This is how rock from 20 km down gets to the surface.')];
			} },

		quake: { name: 'Earthquakes', about: 'Compare two magnitudes, or find how far away one was.', fields: () => { const kind = typed('quake-kind'); return [pills('quake-kind', 'What', [['', 'Compare'], ['far', 'How far']], () => showTool('quake')), ...(kind === 'far' ? [box('quake-wait', 'Seconds between the P and S waves', '30'), pair(box('quake-first', 'P speed, km/s', '6'), box('quake-second', 'S speed, km/s', '3.5')), example('quake', { 'quake-wait': '30', 'quake-first': '6', 'quake-second': '3.5' })] : [pair(box('quake-one', 'One magnitude', '7.8'), box('quake-two', 'The other', '6')), example('quake', { 'quake-one': '7.8', 'quake-two': '6' })])]; },
			answer() {
				if (typed('quake-kind') === 'far') {
					const ids = ['quake-wait', 'quake-first', 'quake-second'], [wait, first, second] = ids.map(given);
					if (unread(ids)) return problem(UNREAD);
					if (wait === null) return problem('Type the seconds between them.');
					const [fast, slow] = [first ?? 6, second ?? 3.5];
					if (!(wait >= 0 && fast > slow && slow > 0)) return problem('The P waves have to be the faster ones, and nothing can be below zero.');
					const each = 1 / (1 / slow - 1 / fast);
					return [result(`${say(wait * each)} km away`, `Each second between them is ${say(each)} km.`, 'You need three stations to say where. Draw a circle around each, and see where they cross.'), note('These speeds suit the crust, for quakes within a few hundred km. Past that, the waves dive into faster rock.')];
				}
				const [one, two] = ['quake-one', 'quake-two'].map(given);
				if (unread(['quake-one', 'quake-two'])) return problem(UNREAD);
				if (one === null || two === null) return problem('Type both magnitudes.');
				if (Math.max(one, two) > 10 || Math.min(one, two) < 0) return problem('Use magnitudes from 0 to 10. The biggest ever measured was 9.5, in Chile in 1960.');
				const steps = Math.abs(one - two);
				return [result(steps ? `${say(Earth.energy(steps))} times the energy` : 'The same size', steps ? `And the ground moves ${say(Earth.shaking(steps))} times as far, at the same distance.` : ''), note('What it feels like depends on more than this: how deep and how far it was, and what you’re standing on. Soft ground shakes much harder than rock.')];
			} },

		moment: { name: 'Magnitude from a fault', about: 'How large an earthquake is, from how much of a fault slips.', fields: () => [pair(box('moment-long', 'Length, km', '100'), box('moment-deep', 'Width down the fault, km', '15')), pair(box('moment-slip', 'Slip, m', '2'), box('moment-stiff', 'Stiffness, GPa', '30')), example('moment', { 'moment-long': '1000', 'moment-deep': '80', 'moment-slip': '18', 'moment-stiff': '40' })],
			answer() {
				const ids = ['moment-long', 'moment-deep', 'moment-slip', 'moment-stiff'], [long, deep, slip] = ids.map(given), stiff = or('moment-stiff', 30);
				if (unread(ids)) return problem(UNREAD);
				if ([long, deep, slip].includes(null)) return problem('Type the length, width and slip.');
				if (!(long > 0 && deep > 0 && slip > 0 && stiff > 0)) return problem('Everything has to be above zero.');
				const size = Sums.moment(long, deep, slip, stiff), value = Sums.magnitude(size), near = [...Events.QUAKES].sort((a, b) => Math.abs(a.size - value) - Math.abs(b.size - value))[0];
				return [result(`Magnitude ${value.toFixed(1)}`, `The moment is ${Draw.scientific(size, 2)} N·m: area × slip × stiffness.`, value > 9.6 ? 'That’s more than any known fault could do.' : value < 0 ? 'Far too small to feel.' : `Close in size to ${near.name}, ${yearOf(near.year)}, at ${near.size}.`), table(['Magnitude', 'Typical length', 'Typical slip'], [['5', '3 km', '10 cm'], ['6', '10 to 15 km', '40 cm'], ['7', '50 km', '1 to 2 m'], ['8', '200 km', '5 m'], ['9', '800 km or more', '10 to 20 m']]), note('This is moment magnitude (Hanks and Kanamori). The example is close to Cascadia’s 1700 earthquake, whose size is itself an estimate.')];
			} },

		chance: { name: 'Chance over time', about: 'How likely a rare event is within a span of years.', fields: () => [pair(box('chance-every', 'Happens about every, years', '500'), box('chance-years', 'Over the next, years', '50')), example('chance', { 'chance-every': '2475', 'chance-years': '50' })],
			answer() {
				const ids = ['chance-every', 'chance-years'], [every, years] = ids.map(given);
				if (unread(ids)) return problem(UNREAD);
				if (every === null || years === null) return problem('Type both.');
				if (!(every > 0 && years > 0)) return problem('Both have to be above zero.');
				const value = 100 * Sums.chance(years, every), write = number => number >= 99.95 ? 'Nearly certain' : number < 0.01 ? 'Under 0.01%' : `${say(number)}%`;
				return [result(write(value), `The chance of at least one in ${say(years)} years.`, `Each year, it’s about ${write(100 * Sums.chance(1, every))}.`), table(['In the next', 'Chance'], [1, 10, 30, 50, 100, 500].map(span => [`${span} year${span === 1 ? '' : 's'}`, write(100 * Sums.chance(span, every))])), note('This takes events as random, with no memory: having one last year changes nothing. It suits floods and earthquakes over wide areas. For one fault, forecasts also count the time since the last. A “100-year flood” still has a 26% chance in 30 years.')];
			} },

		waves: { name: 'Tsunami travel', about: 'How fast it goes, how long it takes, and how it grows near shore.', fields: () => [pair(box('waves-deep', 'Average depth, m', '4000'), box('waves-km', 'Distance, km', '7500')), pair(box('waves-high', 'Height offshore, m', '0.5'), box('waves-shallow', 'Depth near shore, m', '10')), example('waves', { 'waves-deep': '4000', 'waves-km': '7500', 'waves-high': '0.5', 'waves-shallow': '10' })],
			answer() {
				const ids = ['waves-deep', 'waves-km', 'waves-high', 'waves-shallow'], [deep, km, high, shallow] = ids.map(given);
				if (unread(ids)) return problem(UNREAD);
				if (deep === null) return problem('Type the average depth of water.');
				if (![deep, km, high, shallow].every(value => value === null || value > 0) || deep > 11000) return problem('Everything has to be above zero, and no ocean is deeper than 11,000 m.');
				const speed = Sums.waveSpeed(deep) * 3.6, hours = km === null ? null : km / speed;
				return [result(hours === null ? `${whole(speed)} km/h` : hours < 1 ? `${whole(hours * 60)} minutes` : `${say(hours)} hours`, hours === null ? 'The square root of gravity × depth.' : `At about ${whole(speed)} km/h.`, high !== null && shallow !== null ? `${say(high)} m high there becomes about ${say(Sums.shoaled(high, deep, shallow), 2)} m in ${say(shallow)} m of water.` : ''), table(['Depth', 'Speed'], [6000, 4000, 1000, 100, 10].map(value => [`${whole(value)} m`, `${whole(Sums.waveSpeed(value) * 3.6)} km/h`])), note('A rough guide. Bays and inlets can raise the water several times higher than this. In an emergency, follow the official warning, and if you feel long or strong shaking on the coast, go uphill without waiting for one.')];
			} },

		eruption: { name: 'Eruption size', about: 'The explosivity index, from how much came out.', fields: () => [box('eruption-volume', 'Volume thrown out, km³', '1'), example('eruption', { 'eruption-volume': '10' })],
			answer() {
				const volume = given('eruption-volume');
				if (unread(['eruption-volume'])) return problem(UNREAD);
				if (volume === null) return problem('Type a volume in km³. A cube 100 m on a side is 0.001.');
				if (!(volume >= 0) || volume > 20000) return problem('Use 0 to 20,000 km³.');
				const size = Sums.explosivity(volume), like = Events.ERUPTIONS.filter(one => one.size === size), LEVELS = ['Under 0.00001', '0.00001 to 0.001', '0.001 to 0.01', '0.01 to 0.1', '0.1 to 1', '1 to 10', '10 to 100', '100 to 1,000', 'Over 1,000'];
				return [result(`VEI ${size}`, like.length ? `Like ${like.map(({ name, year }) => `${name} (${yearOf(year)})`).join(', ')}.` : size === 8 ? 'Like Yellowstone 630,000 years ago, or Taupō about 25,500 years ago.' : 'Small, and common.'), table(['VEI', 'Volume, km³', 'About how often'], LEVELS.map((level, i) => [String(i), level, ['All the time', 'Daily', 'Every week or two', 'A few a year', 'Every year or two', 'Every 10 years or so', 'Once or twice a century', 'Once or twice in 1,000 years', 'Every 50,000 years or so'][i]])), note('The volume is loose ash and pumice, not solid rock. Lava doesn’t count, so a huge lava flow can still have a low number.')];
			} },

		slope: { name: 'Slope stability', about: 'The factor of safety of a long, even slope.', fields: () => [select('slope-soil', 'Material', [...SOILS.map(([id, name]) => [id, name]), ['own', 'Type my own']], 'till', () => showTool('slope')), ...(typed('slope-soil', 'till') === 'own' ? [trio(box('slope-cohesion', 'Cohesion, kPa', '5'), box('slope-friction', 'Friction, °', '28'), box('slope-weight', 'Weight, kN/m³', '19'))] : []), trio(box('slope-angle', 'Slope, °', '20'), box('slope-deep', 'Depth of slide, m', '3'), box('slope-wet', 'Full of water, %', '50')), example('slope', { 'slope-soil': 'shale', 'slope-angle': '9', 'slope-deep': '6', 'slope-wet': '80' })],
			answer() {
				const isOwn = typed('slope-soil', 'till') === 'own', ids = ['slope-angle', 'slope-deep', 'slope-wet', ...(isOwn ? ['slope-cohesion', 'slope-friction', 'slope-weight'] : [])], [slope, deep] = ids.map(given), wet = or('slope-wet', 0), soil = SOILS.find(([id]) => id === typed('slope-soil', 'till')), [cohesion, friction, weight] = isOwn ? [or('slope-cohesion', 0), or('slope-friction', 28), or('slope-weight', 19)] : soil.slice(2);
				if (unread(ids)) return problem(UNREAD);
				if (slope === null || deep === null) return problem('Type the slope and the depth.');
				if (!(slope > 0 && slope < 80 && deep > 0 && wet >= 0 && wet <= 100 && cohesion >= 0 && friction > 0 && friction < 60 && weight > 10 && weight < 30)) return problem('Slopes go from above 0 to 80°, water from 0 to 100%, friction up to 60° and weight from 10 to 30.');
				const at = share => Sums.safety({ cohesion, friction, weight, deep, slope, wet: share }), value = at(wet / 100);
				return [result(`Factor of safety ${value.toFixed(2)}`, value < 1 ? 'It fails: what pulls it down is more than what holds it.' : value < 1.3 ? 'Standing, but close to moving.' : value < 1.5 ? 'Fair. 1.5 is a common target for permanent slopes.' : 'Stable, by this measure.', wet < 100 ? `Fully soaked, it would be ${at(1).toFixed(2)}. Dry, ${at(0).toFixed(2)}.` : `Dry, it would be ${at(0).toFixed(2)}.`), figure({ slope: { slope: Math.min(45, Math.round(slope)), wet: wet / 100 } }), table(null, [['Cohesion', `${say(cohesion)} kPa`], ['Friction angle', `${say(friction)}°`], ['Weight', `${say(weight)} kN/m³`]]), note('For learning only. It’s for a shallow slide with the same depth all along, and the soil values are typical ones. A real slope near people or buildings needs a geotechnical engineer.')];
			} },

		impact: { name: 'Impact craters', about: 'How wide a crater an object would make.', fields: () => [pair(box('impact-size', 'Object’s width, m', '100'), select('impact-kind', 'Made of', [['stone', 'Stone'], ['iron', 'Iron'], ['comet', 'Ice (a comet)']], 'stone')), pair(box('impact-speed', 'Speed, km/s', '17'), box('impact-angle', 'Angle from level, °', '45')), example('impact', { 'impact-size': '14000', 'impact-kind': 'stone', 'impact-speed': '20', 'impact-angle': '60' })],
			answer() {
				const ids = ['impact-size', 'impact-speed', 'impact-angle'], size = given('impact-size'), speed = or('impact-speed', 17), angle = or('impact-angle', 45), kind = typed('impact-kind', 'stone'), density = { stone: 3000, iron: 7800, comet: 1000 }[kind];
				if (unread(ids)) return problem(UNREAD);
				if (size === null) return problem('Type how wide the object is, in metres.');
				if (!(size > 0 && size <= 100000 && speed >= 11 && speed <= 72 && angle > 0 && angle <= 90)) return problem('Use up to 100,000 m wide, 11 to 72 km/s, and an angle up to 90°. Nothing from space arrives slower than 11.');
				const { wide, isSimple, energy } = Sums.crater({ size, density, speed: speed * 1000, angle }), like = [...Canada.CRATERS, { name: 'Chicxulub', where: 'Mexico', size: 180 }].sort((a, b) => Math.abs(Math.log(a.size * 1000 / wide)) - Math.abs(Math.log(b.size * 1000 / wide)))[0], tons = energy / 4.184e15, burst = kind === 'iron' ? size < 20 : size < 100;
				return [result(wide >= 1000 ? `${say(wide / 1000)} km wide` : `${say(wide)} m wide`, isSimple ? 'A simple bowl.' : 'A complex crater, with a central peak or ring.', `${wide >= 1500 ? `Closest here: ${like.name}, ${like.where}, about ${like.size} km. ` : ''}${burst ? 'One this small would most likely break up or explode in the air, as over Chelyabinsk in 2013.' : ''}`), figure({ bowl: { isSimple } }), table(null, [['Energy', tons >= 1 ? `${tons >= 1e6 ? `${say(tons / 1e6)} million` : whole(Number(tons.toPrecision(3)))} megatons of TNT` : `${say(tons * 1000)} kilotons of TNT`], ['Crater ÷ object', `${whole(wide / size)} times as wide`]]), note('From the scaling rules of Collins, Melosh and Marcus (2005), into sedimentary rock, with no slowing in the air. Good to within a factor of two or so.')];
			} },

		thickness: { name: 'Bed thickness', about: 'True thickness from a map or a hole, and dip on a stretched section.', fields: () => { const kind = typed('thickness-kind', 'map'); return [select('thickness-kind', 'From', [['map', 'Width on a map'], ['hole', 'Length in a vertical hole'], ['section', 'A stretched section']], 'map', () => showTool('thickness')), ...(kind === 'section' ? [pair(box('thickness-dip', 'True dip, °', '2'), box('thickness-times', 'Exaggeration, times', '20')), example('thickness', { 'thickness-dip': '1', 'thickness-times': '50' })] : [pair(box('thickness-wide', kind === 'map' ? 'Width across strike, m' : 'Length in the hole, m', '300'), box('thickness-dip', 'Dip, °', '30')), example('thickness', { 'thickness-wide': '250', 'thickness-dip': '25' })])]; },
			answer() {
				const kind = typed('thickness-kind', 'map'), dip = given('thickness-dip'), wide = given('thickness-wide'), times = given('thickness-times'), angle = (dip ?? 0) * Math.PI / 180;
				if (unread(kind === 'section' ? ['thickness-dip', 'thickness-times'] : ['thickness-dip', 'thickness-wide'])) return problem(UNREAD);
				if (dip === null || (kind === 'section' ? times : wide) === null) return problem('Type both.');
				if (!(dip >= 0 && dip <= 90) || !((kind === 'section' ? times : wide) > 0)) return problem('Dip goes from 0 to 90°, and the other has to be above zero.');
				if (kind === 'section') { const seen = Math.atan(Math.tan(angle) * times) * 180 / Math.PI; return [result(`Looks like ${say(seen)}°`, `tan ${say(dip)}° × ${say(times)}.`), note('This is for a section drawn straight down the dip.')]; }
				const thick = kind === 'map' ? Earth.thickness(wide, dip) : wide * Math.cos(angle);
				return [result(`${say(thick)} m thick`, kind === 'map' ? `${say(wide)} × sin ${say(dip)}°.` : `${say(wide)} × cos ${say(dip)}°.`), ...(kind === 'map' && dip >= 10 ? [figure({ seen: { dip: Math.round(dip), thick: 40 } })] : []), note(kind === 'map' ? 'For flat ground, measured square to strike. On a slope, add or subtract its angle. The Structure Guide’s tools do that.' : 'For a vertical hole. For an angled one, use the angle between the core and the bed. The Structure Guide has that.')];
			} },

		flow: { name: 'Groundwater flow', about: 'How fast water moves through the ground.', fields: () => [select('flow-ground', 'Ground', [...Earth.GROUND.map(({ id, name }) => [id, name]), ['own', 'Type my own']], 'sand', () => showTool('flow')), ...(typed('flow-ground', 'sand') === 'own' ? [pair(box('flow-ease', 'How easily (K), m a day', '10'), box('flow-pores', 'Pores, %', '30'))] : []), pair(box('flow-drop', 'Water level drops, m', '5'), box('flow-along', 'Over a distance of, m', '1000')), example('flow', { 'flow-ground': 'sand', 'flow-drop': '5', 'flow-along': '1000' })],
			answer() {
				const isOwn = typed('flow-ground', 'sand') === 'own', ids = ['flow-drop', 'flow-along', ...(isOwn ? ['flow-ease', 'flow-pores'] : [])], [drop, along, ease, pores] = ids.map(given), one = isOwn ? { ease: ease === null ? null : ease / 86400, pores: pores === null ? null : pores / 100 } : Earth.GROUND.find(({ id }) => id === typed('flow-ground', 'sand'));
				if (unread(ids)) return problem(UNREAD);
				if (drop === null || along === null) return problem('Type how far the water level drops, and over what distance.');
				if (one.ease === null || one.pores === null) return problem('Type how easily water gets through, and the pores.');
				if (!(drop >= 0 && along > 0 && one.ease > 0 && one.pores > 0 && one.pores < 1)) return problem('Everything has to be above zero, and pores under 100%.');
				const { through, speed } = Earth.flow(one.ease, drop / along, one.pores), day = speed * 86400, year = speed * Earth.YEAR, time = along / year, write = metres => metres >= 1 ? `${say(metres)} m` : metres >= 0.01 ? `${say(metres * 100)} cm` : `${say(metres * 1000)} mm`;
				if (!drop) return [result('It stays put', 'With no slope on the water table, nothing moves.')];
				return [result(day >= 0.1 ? `${write(day)} a day` : `${write(year)} a year`, `To go the ${say(along)} m, it takes ${time >= 1e6 ? `${say(time / 1e6)} million years` : time >= 1 ? `${say(time)} years` : `${say(time * 365.25)} days`}.`), table(null, [['How easily (K)', `${Draw.scientific(one.ease, 2)} m/s, or ${say(one.ease * 86400)} m a day`], ['Slope', say(drop / along)], ['Pores', `${say(one.pores * 100)}%`], ['Water through each m²', `${say(through * Earth.YEAR * 1000)} litres a year`]]), note('The same kind of ground can differ by thousands of times from place to place. For anything real, use a pumping test and a groundwater expert.')];
			} },

		terms: { name: 'Glossary', about: 'Terms used in geology, with a note on each.', fields: () => [box('terms-find', 'Look for', 'terrane, lahar, esker…', 'search'), select('terms-group', 'Or pick a subject', [...Facts.GROUPS.map(name => [name, name]), ['all', 'All of them']])],
			answer() {
				const find = String(typed('terms-find')).trim().toLowerCase(), group = typed('terms-group') || Facts.GROUPS[0], has = one => one.name.toLowerCase().includes(find), all = Facts.TERMS.filter(one => find ? `${one.name} ${one.means} ${one.note}`.toLowerCase().includes(find) : group === 'all' || one.group === group).sort((a, b) => (find ? has(b) - has(a) : 0) || a.name.localeCompare(b.name));
				if (!all.length) return problem('No term here matches that. Try part of it, or pick a subject.');
				return [el('div', { className: 'candidates' }, ...all.map(({ name, means, note: more }) => el('div', { className: 'found-item' }, el('h3', { textContent: name }), el('p', { textContent: `${means}.` }), el('p', { className: 'muted', textContent: more }))))];
			} },
	};

	start(TOOLS);
})();
