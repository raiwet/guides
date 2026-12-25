(function () {
	const { say, whole } = Draw;

	// The lessons, the problems and the tabs are the shared part of every guide: learn.js. ToolParts is in learn-parts.js
	const learn = Learn({ key: 'sequence-stratigraphy-guide' }), { el, start, number, box, pasteBox, pills, result, problem, showTool } = learn;
	const { typed, figure, pair, trio, note, table, select, example, unread, UNREAD } = ToolParts(learn);
	const signedBox = (id, name, place) => box(id, name, place, 'text');  // an iPhone's number pad has no minus sign
	const small = name => name[0].toLowerCase() + name.slice(1), KIND = { plain: 'Land', shore: 'Beach', shelf: 'Sea floor', deep: 'Deep mud' };
	const CYCLES = '4.2, 5.1, 4.8, 5.6, 4.4, 3.1, 2.6, 2.2, 2.9, 3.4, 4.1, 4.9';

	const TOOLS = {
		build: { name: 'Coastal model', about: 'Pick what the sea, the floor and the rivers do, then drill it.', fields: () => [trio(box('build-sea', 'Sea moves up and down by, m', '12'), box('build-cycles', 'How many times', '2'), box('build-years', 'In, million years', '3')), trio(box('build-sink', 'Floor sinks, m a million years', '28'), box('build-supply', 'Sediment, km² a million years', '1.9'), signedBox('build-rise', 'Steady rise too, m a million years', '0')), pills('build-by', 'Colour by', [['', 'Where it formed'], ['tract', 'Tract']]), box('build-at', 'Drill at, km from the land (0 to 120)', '50'), example('build', { 'build-sea': '12', 'build-cycles': '2', 'build-years': '3', 'build-sink': '28', 'build-supply': '1.9', 'build-rise': '0', 'build-at': '50' })],
			answer() {
				const USUAL = { sea: 12, cycles: 2, years: 3, sink: 28, supply: 1.9, rise: 0, at: 50 }, LIMITS = { sea: [0, 60, 'The sea’s movement goes from 0 to 60 m.'], cycles: [0, 6, 'Up to 6 times.'], years: [0.1, 20, 'Use 0.1 to 20 million years.'], sink: [0, 150, 'Sinking goes from 0 to 150 m.'], supply: [0.05, 20, 'Sediment goes from 0.05 to 20 km².'], rise: [-100, 100, 'The steady rise goes from −100 to 100 m.'], at: [0, 120, 'Drill from 0 to 120 km.'] }, ids = Object.keys(USUAL).map(id => `build-${id}`);
				if (unread(ids)) return problem(UNREAD);
				const set = Object.fromEntries(Object.entries(USUAL).map(([id, usual]) => [id, number(`build-${id}`) ?? usual])), off = Object.entries(LIMITS).find(([id, [low, high]]) => !(set[id] >= low && set[id] <= high));
				if (off) return problem(off[1][2]);
				const by = typed('build-by') || 'rock', { at, ...rest } = set, made = Margin.run({ ...rest, steps: 60 }), shores = made.steps.map(({ shore }) => shore), bottom = Margin.well(made, at), runs = [];
				made.steps.forEach(({ tract }) => { if (runs.at(-1)?.tract !== tract) runs.push({ tract, count: 0 }); runs.at(-1).count++; });
				const beds = []; bottom.forEach(({ from, to, depth }) => { const kind = Margin.rockAt(depth); if (beds.at(-1)?.kind === kind) beds.at(-1).to = to; else beds.push({ kind, from, to }); });
				const net = shores.at(-1) - 40, edge = Math.min(...shores) < 0.5 ? 'The coast went off the land edge of the picture, so that part isn’t shown.' : Math.max(...shores) > 119.5 ? 'The coast went off the sea edge of the picture, so that part isn’t shown.' : '';
				return [result(Math.abs(net) < 2 ? 'The coast ended where it began' : `The coast ended ${whole(Math.abs(net))} km ${net > 0 ? 'farther out' : 'farther in'}`, `On the way it went from ${whole(Math.min(...shores))} to ${whole(Math.max(...shores))} km. It started at 40.`, edge), figure({ slice: { made, by, at } }), el('h3', { textContent: 'The same, against time' }), figure({ chart: { made, by, at } }), el('h3', { textContent: 'The sea, and the tracts' }), figure({ level: { made } }), el('h3', { textContent: `Your hole, at ${say(at)} km` }), figure({ hole: { made, at } }), ...(beds.length ? [table(['From the top', 'Metres'], [...beds].reverse().slice(0, 14).map(({ kind, from, to }) => [KIND[kind], say(to - from, 2)]))] : []), el('h3', { textContent: 'Tracts, in order' }), table(null, runs.slice(0, 16).map(({ tract, count }) => [Sequences.TRACTS.find(({ id }) => id === tract).name, `${say(count / 60 * set.years, 2)} million years`])), note('A simple model, for learning. It has no waves, currents or squeezing, and the picture is stretched about 700 times taller than it is wide.')];
			} },

		room: { name: 'Accommodation', about: 'Whether a coast builds out or backs up, from the rates.', fields: () => [signedBox('room-rise', 'Sea rises (− if it falls), m a million years', '20'), pair(box('room-sink', 'Floor sinks, m a million years', '20'), box('room-pile', 'Sediment could fill, m a million years', '60')), example('room', { 'room-rise': '-50', 'room-sink': '20', 'room-pile': '30' })],
			answer() {
				const ids = ['room-rise', 'room-sink', 'room-pile'], [rise, sink, pile] = ids.map(number);
				if (unread(ids)) return problem(UNREAD);
				if ([rise, sink, pile].includes(null)) return problem('Type all three.');
				if (pile < 0) return problem('Sediment can’t be below zero.');
				const { room, spare, tract, even } = Margin.balance(rise, sink, pile), kind = tract === 'fall' ? 'down' : even ? 'up' : tract === 'rise' ? 'back' : 'out';
				return [result({ down: 'Forced out and down', back: 'Backs up', out: 'Builds out', up: 'Builds straight up' }[kind], `Room: ${say(rise)} + ${say(sink)} = ${say(room)} m in a million years.`, kind === 'down' ? 'Room is being lost, so land gets worn.' : kind === 'up' ? 'Sediment just fills it.' : spare > 0 ? `${say(spare)} m of it goes unfilled.` : `There’s ${say(-spare)} m more sediment than room.`), figure({ stack: { kind } }), table(null, [['Tract', { down: 'Falling stage', back: 'Transgressive', out: 'Lowstand, if the sea has just been low. Highstand, if it’s just been rising fast', up: 'Between two' }[kind]], ['Stacking', Sequences.STACKS.find(({ id }) => id === kind).name], ...(rise > 0 ? [['Counting the sediment’s weight', `A ${say(rise)} m rise could hold about ${say(Margin.filled(rise))} m, since the floor gets pressed down`]] : [])]), note('These are rates at the coast. The same moment can be building out at a river mouth and backing up along the coast.')];
			} },

		surfaces: { name: 'Surfaces', about: 'How to know each one, in core and on logs.', fields: () => [select('surface', 'Surface', Sequences.SURFACES.map(({ id, name }) => [id, name]), 'boundary')],
			answer() {
				const one = Sequences.SURFACES.find(({ id }) => id === typed('surface', 'boundary'));
				return [result(one.name, one.what, one.also ? `Also called: ${small(one.also)}.` : ''), table(null, [['When', one.when], ['In core', one.look], ['On a log', one.log], ['Following it', one.trace]]), ...(one.id === 'boundary' ? [figure({ valley: { step: 3 } })] : []), el('h3', { textContent: 'How beds end against surfaces' }), table(null, Sequences.ENDS.map(({ name, look, on }) => [name, `${look}. ${on}.`]))];
			} },

		fischer: { name: 'Fischer plot', about: 'Whether room was growing or shrinking, from how thick each cycle is.', fields: () => [pasteBox('fischer', 'Thickness of each cycle, m, from the bottom up', CYCLES, 4), example('fischer', { fischer: CYCLES })],
			answer() {
				const parts = typed('fischer').split(/[\s,;]+/).filter(Boolean), list = parts.map(Number), bad = list.findIndex(value => !(value > 0));
				if (!parts.length) return problem('Type or paste how thick each cycle is, with commas or new lines between.');
				if (bad >= 0) return problem(`“${parts[bad]}” can’t be read as a thickness.`);
				if (list.length < 3) return problem('Three cycles or more, please. It means much more with 50.');
				if (list.length > 400) return problem('That’s more than 400. Try part of it at a time.');
				const { mean, points } = Margin.fischer(list), tops = points.map(({ top }) => top), low = Math.min(0, ...points.map(({ before }) => before)), high = Math.max(...tops), most = points.reduce((best, point) => point.top > best.top ? point : best), least = points.reduce((best, point) => point.top < best.top ? point : best);
				return [result(`Most room by cycle ${most.cycle}`, `Least by cycle ${least.cycle}. The average is ${say(mean)} m.`, `${list.length} cycles, ${say(list.reduce((a, b) => a + b, 0))} m in all.`), figure({ graph: { label: 'Fischer plot', x: { from: 0, to: list.length, name: 'cycle' }, y: { from: low - mean * 0.3, to: high + mean * 0.3, name: 'm, less the average' }, lines: [{ points: points.flatMap(({ cycle, before, top }) => [[cycle - 1, before + mean], [cycle, before], [cycle, top]]), look: 'look-faint' }, { points: [[0, 0], ...points.map(({ cycle, top }) => [cycle, top])] }], dots: [{ x: most.cycle, y: most.top }] } }), note(`Going up means thicker cycles than usual, so room was growing. Going down means thinner. It assumes each cycle took about the same time.${list.length < 50 ? ' With under 50 cycles, a pattern can easily be chance.' : ''}`)];
			} },

		beats: { name: 'Cycle duration', about: 'How long a cycle took, next to the orbit’s beats.', fields: () => [pair(box('beats-metres', 'One cycle, m thick', '4'), box('beats-rate', 'Built up at, m a million years', '40')), example('beats', { 'beats-metres': '4', 'beats-rate': '40' })],
			answer() {
				const [metres, rate] = ['beats-metres', 'beats-rate'].map(number);
				if (unread(['beats-metres', 'beats-rate'])) return problem(UNREAD);
				if (metres === null || rate === null) return problem('Type how thick a cycle is, and how fast beds built up. For the rate, divide thickness between two dated beds by the time between them.');
				if (!(metres > 0 && rate > 0)) return problem('They both have to be above zero.');
				const years = Margin.lasts(metres, rate), near = [...Margin.BEATS].sort((a, b) => Math.abs(Math.log(a.years / years)) - Math.abs(Math.log(b.years / years)))[0], isClose = Math.abs(Math.log(near.years / years)) < 0.2, order = Sequences.order(years / 1000), write = value => value >= 1000 ? `${say(value / 1000)} million years` : value >= 1 ? `${whole(value)},000 years` : `${whole(value * 1000)} years`;
				return [result(`About ${write(years)}`, isClose ? `Close to this beat: ${small(near.name)}, about ${near.years},000 years.` : 'Not very close to any of the orbit’s beats.', `Often called ${small(order.name)} order: ${small(order.what)}.`), figure({ ladder: { label: 'Thousands of years', rows: [...Margin.BEATS.map(({ name, years: value }) => ({ name: name.replace(' of the axis', '').replace('Shape of the orbit', 'Orbit'), value })), { name: 'Yours', value: years, picked: true }] } }), note('One match proves little. If it really is the orbit, you should find two or more beats together, like five 20s in each 100. And squeezed mud makes a cycle look shorter than it was.')];
			} },

		big: { name: 'Cratonic sequences', about: 'North America’s six, and what each left in Saskatchewan.', fields: () => [select('big', 'Sequence', Sequences.SLOSS.map(({ name }) => [name, name]).reverse(), 'Zuni')],
			answer() {
				const i = Sequences.SLOSS.findIndex(({ name }) => name === typed('big', 'Zuni')), one = Sequences.SLOSS[i], next = Sequences.SLOSS[i + 1], before = Sequences.SLOSS[i - 1];
				return [result(one.name, `About ${one.from} to ${one.to || 0} million years ago.`, one.story), table(null, [['In Saskatchewan', one.here], ['Rock', one.rock], ['Under it', before ? `A worn surface, then the ${before.name}` : 'A worn surface, then the Shield'], ...(next ? [['Over it', `A worn surface, then the ${next.name}`]] : [])]), figure({ sloss: { picked: one.name } }), note('Ages are rough. In the middle of the continent the gaps are wide, and they’re wider in some places than others.')];
			} },
	};

	start(TOOLS);
})();
