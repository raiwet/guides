(function () {
	const { say, whole } = Draw, { MERIDIANS, QUARTERS, OWNERS, UNITS, AREAS } = Survey;

	// The lessons, the problems and the tabs are the shared part of every guide: learn.js. ToolParts is in learn-parts.js
	const learn = Learn({ key: 'land-survey-guide' }), { el, start, number, box, result, problem } = learn;
	const { typed, figure, pair, note, table, select, example, unread, UNREAD } = ToolParts(learn);
	const dotted = text => /[.?!]$/.test(text) ? text : `${text}.`, list = all => all.join(', ').replace(/, (\S+)$/, ' and $1'), along = metres => metres < 1000 ? `${whole(metres)} m` : `${say(metres / 1000)} km`;
	const card = (title, under, ...lines) => el('div', { className: 'found-item' }, el('h3', { textContent: title }), el('p', { className: 'muted', textContent: under }), ...lines.filter(Boolean).map(textContent => el('p', { textContent })));
	const PLACE = 'LSD, section, township, range and meridian', converter = () => el('p', {}, 'For better coordinates, or a list, use the ', el('a', { href: '/coordinate-converter/', textContent: 'Coordinate Converter' }), '.');
	const land = id => { const text = String(typed(id)).trim(); if (!text) return { empty: true }; const one = Survey.read(text); return one.wrong ? { wrong: one.wrong } : { one }; };
	const compass = turn => ['north', 'northeast', 'east', 'southeast', 'south', 'southwest', 'west', 'northwest'][Math.round(turn / 45) % 8];
	const spoken = ({ lsd, quarter, section, township, range, meridian }) => [lsd ? `LSD ${lsd}` : quarter ? `The ${quarter} quarter` : null, section ? `${lsd || quarter ? 'section' : 'Section'} ${section}` : null, `${section ? 'township' : 'Township'} ${township}`, `range ${range}`, `west of the ${MERIDIANS[meridian - 1].name}`].filter(Boolean).join(', ');

	const TOOLS = {
		location: { name: 'Read a land location', about: 'Type an LSD, quarter, section or UWI, and see what each part means and where it is.', fields: () => [box('location-land', PLACE, '04-12-017-20W2', 'text'), example('location', { 'location-land': '100/04-12-017-20W2/00' })],
			answer() {
				const { empty, wrong, one } = land('location-land'); if (empty) return problem('Type one, such as 04-12-017-20W2, NW 12-17-20 W2, or a well’s UWI.'); if (wrong) return problem(wrong);
				const { lsd, quarter, section, well } = one, { lat, lon } = Survey.where(one), acres = lsd ? 40 : quarter ? 160 : section ? 640 : 23040, next = lsd ?? section, wide = lsd ? 4 : 6, sides = [['North', 1, 0], ['South', -1, 0], ['East', 0, -1], ['West', 0, 1]], north = (one.township - 1) * 483 * Survey.CHAIN / 1000;
				return [result(Survey.write(one), dotted(spoken(one)), `About ${whole(acres)} acres, or ${whole(acres * 0.40468564)} hectares.`), figure({ code: { land: one } }), ...(section ? [figure({ township: { section, system: Survey.isFirst(one) ? 1 : 3 } })] : []), ...(lsd || quarter ? [figure({ section: { lsd: lsd ?? undefined, quarter: quarter ?? undefined } })] : []), figure({ prairies: { at: [{ lat, lon }] } }),
					table(null, [['Near', `${lat.toFixed(3)}, ${lon.toFixed(3)}`], ['North of the U.S. border', `${whole(north)} km`], ...(lsd ? [['Quarter', Survey.quarterOf(lsd)]] : quarter ? [['LSDs in it', list(QUARTERS[quarter])]] : []), ...(next && !quarter ? sides.map(([name, a, b]) => { const beside = Survey.beside(next, wide, a, b); return [name, beside ? `${lsd ? 'LSD' : 'Section'} ${beside}` : `In the next ${lsd ? 'section' : 'township'}`]; }) : []), ['System of survey', Survey.isFirst(one) ? 'Probably the first: wider roads, around every section' : 'Probably the third']]),
					...(well ? [note(`As a well: ${well.exception === '00' ? 'the first in that LSD' : `location exception ${well.exception}, so not the first there`}, and ${well.event === '00' ? 'its first event' : `event ${well.event}, a later hole or completion`}. This is where the bottom of the hole is. The rig may have been elsewhere.`)] : []), note('The coordinates are for the middle, worked out from the survey’s rules. In southern Saskatchewan they’re usually within about 200 m. It doesn’t know about lakes, reserves, river lots or cut-off ranges, so it may describe land that isn’t there. Not for legal use.'), converter()];
			} },

		between: { name: 'Distance between two locations', about: 'About how far apart two land locations are, and which way.', fields: () => [box('between-one', 'From', '04-12-017-20W2', 'text'), box('between-two', 'To', 'NE 36-36-5W3', 'text'), example('between', { 'between-one': '04-12-017-20W2', 'between-two': 'NE 36-36-5 W3' })],
			answer() {
				const [a, b] = ['between-one', 'between-two'].map(land); if (a.empty || b.empty) return problem('Type both, such as 04-12-017-20W2 and NE 36-36-5 W3.'); if (a.wrong || b.wrong) return problem(`${a.wrong ? 'The first' : 'The second'}: ${a.wrong ?? b.wrong}`);
				const { far, bearing } = Survey.apart(a.one, b.one), [one, two] = [a.one, b.one].map(Survey.where); if (far < 1) return [result('The same place', 'Both have the same middle.')];
				return [result(along(far), `${say(far / 1609.344)} miles, to the ${compass(bearing)}.`, `The bearing is ${whole(bearing) === '360' ? 0 : whole(bearing)}° from true north.`), figure({ prairies: { at: [{ ...one, name: 'from' }, { ...two, name: far > 90000 ? 'to' : '' }] } }), note(`A straight line between their middles, over the ground. It’s good to about 400 m, so ${far < 4000 ? 'it’s only rough at this distance' : 'it’s fine at this distance'}.`)];
			} },

		roads: { name: 'Rural road numbers', about: 'Find the roads around a section, or read a road’s number.', fields: () => [box('roads-land', 'A section, such as 36-36-5 W3', '36-36-5W3', 'text'), box('roads-number', 'Or a range road number', '3054'), example('roads', { 'roads-land': '36-36-5 W3', 'roads-number': '' })],
			answer() {
				const code = String(typed('roads-number')).trim(), { empty, wrong, one } = land('roads-land');
				if (code) {
					const four = code.match(/^([123])(\d\d)([0-5])$/), three = code.match(/^(\d{1,2})([0-5])$/); if (!four && !three) return problem('Range roads have three or four digits, and end in 0 to 5. Saskatchewan’s are like 3054, and Alberta’s are like 261.');
					const [range, mile] = four ? [Number(four[2]), Number(four[3])] : [Number(three[1]), Number(three[2])]; if (range < 1 || range > 34) return problem('Ranges go from 1 to about 34.');
					return [result(`Range ${range}, ${mile} ${mile === 1 ? 'mile' : 'miles'} in`, four ? `West of the ${MERIDIANS[four[1] - 1].name}. It runs north and south, ${mile ? `${mile} ${mile === 1 ? 'mile' : 'miles'} west of` : 'along'} the range’s east side.` : `In Alberta, where the meridian is left out. It runs north and south, ${mile ? `${mile} ${mile === 1 ? 'mile' : 'miles'} west of` : 'along'} the range’s east side.`), mile ? note(`In the bottom row, it’s between sections ${mile} and ${mile + 1}.`) : note(`It’s the line between ranges ${range} and ${range - 1 || 'the meridian'}.`), note('Range roads only. A township road’s number works the same way: 372 is township 37, 2 miles north of its south side.')];
				}
				if (empty) return problem('Type a section, or a road number.'); if (wrong) return problem(wrong); if (!one.section) return problem('Add the section: 36-36-5 W3 is section 36.');
				if (one.meridian === 1 && one.range < 30) return problem('That’s in Manitoba, where roads are numbered by miles instead.');
				const { east, west, north, south } = Survey.roadsBy(one), first = Survey.isFirst(one), blind = 'None. It’s a blind line';
				return [result(`Around section ${one.section}`, `Township ${one.township}, range ${one.range}, ${MERIDIANS[one.meridian - 1].short}.`), figure({ township: { section: one.section, system: first ? 1 : 3 } }), table(null, [['East side', `Range Road ${east}`], ['West side', `Range Road ${west}`], ['North side', north ? `Township Road ${north}` : first ? 'A road allowance: ask the municipality for its number' : blind], ['South side', south ? `Township Road ${south}` : first ? 'A road allowance: ask the municipality for its number' : blind]]), note('These are the numbers for each road allowance. There may be no road on it, and some municipalities use names. In a fractional range, the west side is the next meridian.')];
			} },

		jog: { name: 'Correction line jog', about: 'How far north-south roads step sideways, at the correction line nearest a township.', fields: () => [pair(box('jog-township', 'Township', '34'), box('jog-range', 'Range', '5')), select('jog-meridian', 'West of the', MERIDIANS.map(({ id, name }) => [String(id), name]), '3'), example('jog', { 'jog-township': '54', 'jog-range': '25', 'jog-meridian': '4' })],
			answer() {
				const ids = ['jog-township', 'jog-range'], [township, range] = ids.map(number), meridian = Number(typed('jog-meridian', '3')); if (unread(ids)) return problem(UNREAD); if (township === null || range === null) return problem('Type a township and a range.');
				if (!(Number.isInteger(township) && township >= 1 && township <= 126)) return problem('Townships go from 1 to 126.'); const most = Survey.rangesAt(meridian, township); if (!(Number.isInteger(range) && range >= 1 && range <= most)) return problem(`At township ${township}, ranges west of the ${MERIDIANS[meridian - 1].name} go from 1 to about ${most}.`);
				const { line, chains } = Survey.jog(township, range), metres = chains * Survey.CHAIN;
				return [result(range === 1 ? 'No jog' : along(metres), range === 1 ? 'The east side of range 1 is the meridian itself, and it runs straight through.' : `${say(chains, 4)} chains, on the east side of range ${range}.`, `The nearest correction line is between townships ${line} and ${line + 1}.`), figure({ jogs: { range, township } }), note(`Going north, roads carry on farther west. ${chains > 80 ? 'It’s over a mile, so another road will be closer. ' : ''}It’s worked out from the shape of the earth. The real one also has the surveyors’ errors in it.`)];
			} },

		owners: { name: 'Who a section was for', about: 'What the government set each section number aside for, before settlement.', fields: () => [box('owners-land', 'A section, such as 26-15-20 W2', '26-15-20W2', 'text'), example('owners', { 'owners-land': '26-15-20 W2' })],
			answer() {
				const { empty, wrong, one } = land('owners-land'); if (empty) return problem('Type a section, with its township, range and meridian.'); if (wrong) return problem(wrong); if (!one.section) return problem('Add the section: 26-15-20 W2 is section 26.');
				const owner = Survey.ownerOf(one.section, one.township), corner = one.quarter ?? (one.lsd ? Survey.quarterOf(one.lsd) : null), home = owner === 'part' && corner === 'NE', [name, words] = OWNERS[home ? 'homestead' : owner];
				return [result(home ? 'Homestead land' : name, home ? 'The Company got all of section 26 here except this quarter.' : dotted(words)), figure({ township: { section: one.section, colours: true, township: one.township } }), el('ul', {}, ...['Homestead land: even numbers', 'Railway land: odd numbers', 'Hudson’s Bay Company: 8, and most of 26', 'School land: 11 and 29'].map(textContent => el('li', { textContent }))), note('This is the plan by number, for the fertile belt. It isn’t a record of who got it. Land already settled, reserves, parks and river lots were left out, and railways took much less in the dry southwest. For the real story, look up the homestead file or the first title.')];
			} },

		units: { name: 'Survey units', about: 'Chains, links, feet, metres, acres, hectares and LSDs.', fields: () => [pair(box('units-many', 'How much', '40'), select('units-from', 'In', [...UNITS, ...AREAS].map(([id, name]) => [id, name]), 'chain')), example('units', { 'units-many': '486', 'units-from': 'chain' })],
			answer() {
				const many = number('units-many'), from = typed('units-from', 'chain'); if (unread(['units-many'])) return problem(UNREAD); if (many === null) return problem('Type a number.'); if (!(many >= 0 && many <= 1e9)) return problem('Use a number from 0 to a billion.');
				const set = UNITS.some(([id]) => id === from) ? UNITS : AREAS, one = set.find(([id]) => id === from), size = many * one[2], main = set === UNITS ? 'metre' : 'hectare', shown = from === main ? (set === UNITS ? 'chain' : 'acre') : main, [, name, each] = set.find(([id]) => id === shown);
				return [result(`${say(size / each, 5)} ${name.toLowerCase()}`, `${say(many, 6)} ${one[1].startsWith('LSD') ? 'LSDs' : one[1].toLowerCase()}.`), table(null, set.filter(([id]) => id !== from).map(([, unit, per]) => [unit, say(size / per, 5)])), note(set === UNITS ? 'A chain is 66 feet: 20.1168 m, with 100 links. An LSD is 20 chains a side, a quarter is 40, and a section is 80.' : 'LSDs, quarters and sections here are the full size: 40, 160 and 640 acres. Real ones vary. The title has the real area.')];
			} },

		ways: { name: 'One place, several systems', about: 'A land location in latitude and longitude, UTM and NTS.', fields: () => [box('ways-land', PLACE, '04-12-017-20W2', 'text'), example('ways', { 'ways-land': '04-12-017-20W2' })],
			answer() {
				const { empty, wrong, one } = land('ways-land'); if (empty) return problem('Type a land location, such as 04-12-017-20W2.'); if (wrong) return problem(wrong);
				const { lat, lon } = Survey.where(one), { zone, east, north, turn } = Place.utm(lat, lon), sheet = Place.sheet(lat, lon), half = one.lsd ? 280 : one.quarter ? 570 : one.section ? 1140 : 6900;
				return [result(Survey.write(one), 'Its middle, in three other systems.'), table(null, [['Latitude and longitude', `${lat.toFixed(4)}, ${lon.toFixed(4)}`], ['UTM, NAD83', `Zone ${zone}, ${Math.round(east / 10) * 10} E, ${Math.round(north / 10) * 10} N`], ...(sheet ? [['NTS map sheet', `${sheet.big}${sheet.letter}/${sheet.small}`]] : []), ['Size', `Anywhere in it is within about ${half < 1000 ? `${half} m` : `${say(half / 1000)} km`} of the middle`]]), figure({ prairies: { at: [{ lat, lon }] } }), note(`UTM’s north is ${say(Math.abs(turn), 2)}° ${turn > 0 ? 'east' : 'west'} of true north here, so its lines don’t run along the section lines.`), note('Worked out from the survey’s rules, so it’s usually within about 200 m in southern Saskatchewan, on top of the size above.'), converter()];
			} },

		systems: { name: 'Compare location systems', about: 'What each way of describing land is, and what it’s good for.', fields: () => [select('systems-id', 'System', [['Dominion Land Survey', 'Dominion Land Survey'], ...Facts.SETS.others.items.map(([name]) => [name, name]), ['United States', 'United States (PLSS)']])],
			answer() {
				const id = typed('systems-id', 'Dominion Land Survey'), [name, words, steps] = [['Dominion Land Survey', 'Squares on the ground, such as 04-12-017-20W2', ['Titles, licences and claims on the Prairies', 'Tied to posts, so it needs no datum', 'An LSD is only good to about 280 m']], ['United States', 'Squares too, such as SW¼NE¼ sec. 14, T. 162 N., R. 90 W.', ['Section 1 is in the northeast corner', 'No numbered LSDs, and no road allowances', 'Townships can go south, and ranges east']], ...Facts.SETS.others.items].find(([each]) => each === id);
				return [result(name, dotted(words)), el('ul', {}, ...steps.map(textContent => el('li', { textContent }))), ...(name === 'River lots' ? [figure({ strips: { kind: 'lots' } })] : name === 'Dominion Land Survey' ? [figure({ township: { section: 12 } })] : [])];
			} },

		cases: Places.tool({ el, box, result, problem, typed, select }),

		terms: { name: 'Glossary', about: 'Words and abbreviations used in land surveys, with a note on each.', fields: () => [box('terms-find', 'Look for', 'LSD, chain, blind line…', 'search'), select('terms-group', 'Or pick a subject', [...Facts.GROUPS.map(name => [name, name]), ['all', 'All of them']])],
			answer() {
				const find = String(typed('terms-find')).trim().toLowerCase(), group = typed('terms-group') || Facts.GROUPS[0], has = one => one.name.toLowerCase().includes(find), all = Facts.TERMS.filter(one => find ? `${one.name} ${one.means} ${one.note}`.toLowerCase().includes(find) : group === 'all' || one.group === group).sort((a, b) => (find ? has(b) - has(a) : 0) || a.name.localeCompare(b.name));
				if (!all.length) return problem('No term here matches that. Try part of it, or pick a subject.');
				return [el('div', { className: 'candidates' }, ...all.map(({ name, means, note: more }) => card(name, dotted(means), dotted(more))))];
			} },
	};

	start(TOOLS);
})();
