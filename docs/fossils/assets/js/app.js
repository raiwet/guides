(function () {
	const { say } = Draw, { KINDS, INDEX, DEATHS, COLOURS, FINDS } = Record;

	// The lessons, the problems and the tabs are the shared part of every guide: learn.js. ToolParts is in learn-parts.js
	const learn = Learn({ key: 'fossils-guide' }), { el, start, number, box, pills, result, problem, showTool } = learn;
	const { typed, figure, note, table, select, example } = ToolParts(learn);
	const sub = text => el('h3', { textContent: text }), years = at => at >= 1 ? `${say(at)} million years` : `${say(at * 1e6)} years`, when = ({ from, to }) => to ? `${years(from)} to ${years(to)} ago` : `From ${years(from)} ago to now`;
	const period = at => Time.where(Math.max(0, at)).period ?? Time.where(at).era, range = ({ from, to }) => { const [a, b] = [period(from * 0.9999), to ? period(to * 1.0001) : 'now']; return a === b ? a : `${a} to ${b}`; };
	// The shapes for Name it, and what tells the ones that share a shape apart
	const SHAPES = [['coil', 'A coil'], ['two', 'A shell with two halves'], ['straight', 'A straight tube or bullet'], ['cone', 'A cone or a tooth'], ['ribbed', 'Ribs or ridges'], ['disc', 'A disc, star or ball'], ['holes', 'Lots of holes or cells'], ['saw', 'A comb or saw blade'], ['leaf', 'A leaf'], ['layers', 'Domes of thin layers'], ['tiny', 'Too small to see well']];
	const TELL = { ammonite: 'Lies flat, with lines or walls across it', snail: 'Rises to a point, and has no walls inside', clam: 'Each half is lopsided', lampshell: 'Each half is even, left to right', baculite: 'Frilly lines across it, and flattened sides', nautiloid: 'Plain, evenly spaced lines across it, tapering', belemnite: 'Solid stone, with rays in a broken end', horncoral: 'Thin walls inside, like spokes', shark: 'Shiny, with a dull root', trilobite: 'Three lobes, and two grooves from front to back', mammoth: 'A heavy block, as big as a shoebox', sealily: 'Small, with a hole through the middle', urchin: 'Bigger, with a five-part flower pattern', honeycomb: 'Many-sided tubes, packed like a honeycomb', sunflower: 'Diamonds spiralling out from the middle', graptolite: 'A dark mark on shale, a few centimetres long', conodont: 'Shiny, and under a millimetre', fern: 'It has veins and a stem', mat: 'The layers are thickest on top of the domes', foram: 'Little chambers, like popcorn or a coil' };
	const card = one => [figure({ fossil: { id: one.id } }), table(null, [['What it was', one.was], ['How to tell', one.look], ['When', `${when(one)} (${range(one)})`], ['Where it lived', one.where], ['Mixed up with', one.mix], ['Good to know', one.note]])];
	const PLACES = {
		sk: ['Leave it, and tell the museum', 'In Saskatchewan, fossils belong to the Crown, on private land too. Collecting or disturbing them takes a permit.', [['Who to tell', 'The Royal Saskatchewan Museum, in Regina'], ['The law', 'The Heritage Property Act'], ['Can you keep it?', 'No. It belongs to the Crown'], ['On private land', 'The same. Ask the landowner before you go on it']]],
		ab: ['Loose on the surface: you may keep it. Buried: leave it', 'In Alberta, the province owns every fossil. You can look after one you picked up from the surface.', [['Who to tell', 'The Royal Tyrrell Museum, in Drumheller'], ['The law', 'The Historical Resources Act'], ['Can you keep it?', 'As its keeper, not its owner, if you live in Alberta. You can’t sell it or take it out without permission'], ['Where not to', 'In any park or protected area, or on private land without permission']]],
		bc: ['Common ones on the surface: a few. Bones and tracks: leave them', 'In British Columbia, you can pick up common fossils from the surface as their keeper. Rare ones, and ones from animals with backbones, are off limits.', [['Who to tell', 'The province’s Fossil Management Office, or the Royal BC Museum'], ['Can you keep it?', 'As its keeper, not its owner'], ['Where not to', 'In parks and reserves, or on private land without permission']]],
		park: ['Take a photo, and nothing else', 'Collecting isn’t allowed in national or provincial parks, anywhere in Canada.', [['Who to tell', 'The park’s staff. They really do want to know'], ['For example', 'Grasslands National Park, where a mosasaur skull was found']]],
	};

	const TOOLS = {
		clues: { name: 'Identify a fossil', about: 'Answer two questions about what you see.', fields: () => { const shape = typed('clues-shape', 'coil'), list = KINDS.filter(one => one.shape === shape); return [select('clues-shape', 'What shape is it?', SHAPES, 'coil', () => showTool('clues')), ...(list.length > 1 ? [select(`clues-${shape}`, 'Which is closest?', list.map(({ id }) => [id, TELL[id]]))] : [])]; },
			answer() {
				const shape = typed('clues-shape', 'coil'), list = KINDS.filter(one => one.shape === shape), one = list.find(({ id }) => id === typed(`clues-${shape}`)) ?? list[0], others = list.filter(other => other !== one);
				return [result(`Likely: ${one.name}`, one.look + '.', `Watch out for: ${one.mix}.`), ...card(one), ...(others.length ? [sub('Others with that shape'), figure({ several: { ids: list.map(({ id }) => id), picked: one.id } })] : []), note('It only knows the common ones. If yours doesn’t fit, take a photo to a museum.')];
			} },

		look: { name: 'Fossil groups', about: 'What it was, when it lived, and what it gets mixed up with.', fields: () => [select('look', 'Fossil', [...KINDS].sort((a, b) => a.name.localeCompare(b.name)).map(({ id, name }) => [id, name]), 'trilobite')],
			answer() { const one = Record.find(typed('look', 'trilobite')); return [result(one.name, `${one.group}. ${range(one)}.`), ...card(one)]; } },

		date: { name: 'Date a bed', about: 'Pick what’s in it, and see when they were all alive.', fields: () => [...[1, 2, 3, 4].map(i => select(`date-${i}`, i === 1 ? 'What’s in the bed?' : 'And', [['', i < 3 ? 'Pick one' : 'Nothing else'], ...INDEX.map(({ name }) => [name, name])], '')), example('date', { 'date-1': 'Baculites', 'date-2': 'Giant flat clams (inoceramids)', 'date-3': 'Belemnites', 'date-4': '' })],
			answer() {
				const rows = [1, 2, 3, 4].map(i => INDEX.find(({ name }) => name === typed(`date-${i}`))).filter((one, i, all) => one && all.indexOf(one) === i);
				if (!rows.length) return problem('Pick at least one fossil.');
				const both = Record.overlap(rows), top = Math.max(...rows.map(({ from }) => from)), low = Math.min(...rows.map(({ to }) => to)), room = Math.max(1, (top - low) * 0.05), drawn = figure({ spans: { rows: rows.map(one => ({ ...one, name: one.name.replace(/ \(.*/, '') })), from: top + room, to: Math.max(0, low - room), shade: both ? [both.from, both.to] : undefined } });
				if (!both) return [result('They never lived together', 'So something’s off.', 'One may have washed out of older rock, or been named wrongly. Worn, rounded ones are the usual suspects.'), drawn];
				return [result(both.to ? `${say(both.from)} to ${say(both.to)} million years` : `Younger than ${say(both.from)} million years`, `${range(both)}.`, rows.length > 1 ? 'That’s the only time they were all alive.' : 'Add another fossil to narrow it down.'), drawn, note('Ranges are rounded, and grow as more fossils are found. A specialist naming the exact species can do far better, often to within a million years.')];
			} },

		deaths: { name: 'Extinctions', about: 'The five worst, and what each one changed.', fields: () => [select('deaths', 'Extinction', DEATHS.map(({ id, name, at }) => [id, `${name}, ${at} Ma`]), 'permian')],
			answer() {
				const one = Record.death(typed('deaths', 'permian')), ended = KINDS.filter(({ to }) => Math.abs(to - one.at) < 6), i = DEATHS.indexOf(one), next = DEATHS[i + 1];
				return [result(`About ${one.lost}% of kinds lost`, `${one.name}, ${one.at} million years ago.`), figure({ bars: { rows: DEATHS.map(other => ({ name: `${other.name}, ${other.at} Ma`, value: other.lost, look: other === one ? 'fill-second' : 'fill-main' })), unit: '%', most: 100, label: 'Share of kinds lost' } }), table(null, [['Why', one.cause], ['Who was lost', one.gone], ...(ended.length ? [['Gone for good, from this guide', ended.map(({ name }) => name.replace(/ \(.*/, '')).join(', ')]] : []), ['What came next', one.after], ['Until the next one', next ? `${one.at - next.at} million years` : `${one.at} million years, so far`]]), note('Shares are estimates, mostly for sea life with hard parts. Different ways of counting give different numbers, so don’t rank them by this. Most geologists still call the end of the Permian the worst.')];
			} },

		heat: { name: 'Conodont colour', about: 'From the colour of conodonts to how hot a rock got.', fields: () => [select('heat', 'Colour', COLOURS.map(({ index, name }) => [String(index), `${name} (${index})`]), '2'), box('heat-rise', 'Heating with depth, °C per km', '30'), example('heat', { heat: '3', 'heat-rise': '35' })],
			answer() {
				const i = COLOURS.findIndex(({ index }) => String(index) === typed('heat', '2')), one = COLOURS[i], rise = number('heat-rise') ?? 30;
				if (!(rise >= 5 && rise <= 100)) return problem('Heating with depth is usually 15 to 60 °C per km. Use 5 to 100.');
				const deep = heat => Math.max(0, (heat - 5) / rise);
				return [result(`${one.from} to ${one.to} °C`, `${one.oil}.`, `At ${say(rise)} °C per km, about ${say(deep(one.from), 2)} to ${say(deep(one.to), 2)} km deep.`), figure({ colour: { picked: i } }), note('It shows the hottest the rock ever got, not how hot it is now. Time counts too: a long warm spell darkens them like a short hot one. Hot water or a nearby intrusion can fool you.')];
			} },

		found: { name: 'Reporting a find', about: 'What to do, and what the rules are.', fields: () => [select('found', 'Where are you?', [['sk', 'Saskatchewan'], ['ab', 'Alberta'], ['bc', 'British Columbia'], ['park', 'A national or provincial park']], 'sk')],
			answer() {
				const where = typed('found', 'sk'), [title, words, rows] = PLACES[where];
				return [result(title, words), el('ol', {}, ...['Leave it as it is. Don’t dig, brush or glue it.', 'Photograph it up close, with a coin or a pen for size.', 'Photograph the spot from farther back, so it can be found again.', 'Save the place on your phone’s map.', 'Send all of that to the people below.'].map(textContent => el('li', { textContent }))), table(null, rows), ...(where === 'sk' ? [sub('Found that way, or nearly'), table(['Find', 'Where'], FINDS.map(({ name, what, where }) => [`${name}: ${what[0].toLowerCase()}${what.slice(1)}`.replace(': tyrannosaurus', ': Tyrannosaurus'), where]))] : []), note('This is a summary, not legal advice, and rules change. Check with the museum. Indigenous lands have their own rules: ask the community.')];
			} },
	};

	start(TOOLS);
})();
