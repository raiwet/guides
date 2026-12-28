(function () {
	const { say, whole } = Draw;

	// The lessons, the problems and the tabs are the shared part of every guide: learn.js. ToolParts is in learn-parts.js
	const learn = Learn({ key: 'sequence-stratigraphy-guide' }), { el, start, number, box, pasteBox, pills, result, problem, showTool } = learn;
	const { typed, figure, pair, trio, note, table, select, example, unread, UNREAD } = ToolParts(learn);
	const signedBox = (id, name, place) => box(id, name, place, 'text');  // an iPhone's number pad has no minus sign
	const small = name => name[0].toLowerCase() + name.slice(1), KIND = { plain: 'Land', shore: 'Beach', shelf: 'Sea floor', deep: 'Deep mud' };
	const LOG = '780, 42\n780.5, 49\n781, 50\n781.5, 52\n782, 61\n782.5, 66\n783, 66\n783.5, 71\n784, 80\n784.5, 83\n785, 83\n785.5, 90\n786, 97\n786.5, 99\n787, 100\n787.5, 109\n788, 115\n788.5, 55\n789, 58\n789.5, 66\n790, 69\n790.5, 69\n791, 74\n791.5, 82\n792, 83\n792.5, 83\n793, 91\n793.5, 96\n794, 96\n794.5, 98\n795, 107\n795.5, 110\n796, 109\n796.5, 66\n797, 73\n797.5, 74\n798, 73\n798.5, 79\n799, 85\n799.5, 84\n800, 85\n800.5, 93\n801, 96\n801.5, 95\n802, 98\n802.5, 106\n803, 107\n803.5, 106\n804, 112\n804.5, 80\n805, 79\n805.5, 79\n806, 86\n806.5, 89\n807, 87\n807.5, 89\n808, 96\n808.5, 97\n809, 95\n809.5, 100\n810, 106\n810.5, 105\n811, 104\n811.5, 111\n812, 137\n812.5, 86\n813, 87\n813.5, 93\n814, 94\n814.5, 92\n815, 95\n815.5, 100\n816, 99\n816.5, 98\n817, 103\n817.5, 107\n818, 104\n818.5, 105\n819, 111\n819.5, 113\n820, 110';
	const BEAT_LOG = '0, 85\n0.25, 97\n0.5, 94\n0.75, 92\n1, 81\n1.25, 71\n1.5, 78\n1.75, 79\n2, 81\n2.25, 82\n2.5, 69\n2.75, 67\n3, 72\n3.25, 78\n3.5, 95\n3.75, 99\n4, 93\n4.25, 91\n4.5, 82\n4.75, 84\n5, 91\n5.25, 87\n5.5, 84\n5.75, 72\n6, 56\n6.25, 58\n6.5, 60\n6.75, 67\n7, 76\n7.25, 69\n7.5, 66\n7.75, 66\n8, 65\n8.25, 78\n8.5, 83\n8.75, 75\n9, 70\n9.25, 54\n9.5, 46\n9.75, 52\n10, 51\n10.25, 55\n10.5, 53\n10.75, 41\n11, 43\n11.25, 48\n11.5, 57\n11.75, 73\n12, 73\n12.25, 69\n12.5, 65\n12.75, 56\n13, 62\n13.25, 69\n13.5, 65\n13.75, 65\n14, 53\n14.25, 44\n14.5, 51\n14.75, 57\n15, 70\n15.25, 80\n15.5, 74\n15.75, 75\n16, 76\n16.25, 79\n16.5, 94\n16.75, 95\n17, 90\n17.25, 84\n17.5, 69\n17.75, 67\n18, 74\n18.25, 76\n18.5, 83\n18.75, 79\n19, 71\n19.25, 76\n19.5, 80\n19.75, 91\n20, 104\n20.25, 99\n20.5, 93\n20.75, 85\n21, 75\n21.25, 81\n21.5, 83\n21.75, 78\n22, 75\n22.25, 59\n22.5, 54\n22.75, 60\n23, 64\n23.25, 77\n23.5, 81\n23.75, 72\n24, 71\n24.25, 67\n24.5, 69\n24.75, 79\n25, 74\n25.25, 67\n25.5, 57\n25.75, 41\n26, 43\n26.25, 48\n26.5, 51\n26.75, 58\n27, 52\n27.25, 46\n27.5, 52\n27.75, 56\n28, 70\n28.25, 79\n28.5, 71\n28.75, 67\n29, 57\n29.25, 51\n29.5, 61\n29.75, 61\n30, 61\n30.25, 59\n30.5, 47\n30.75, 49\n31, 59\n31.25, 67\n31.5, 84\n31.75, 85\n32, 80\n32.25, 81\n32.5, 77\n32.75, 84\n33, 93\n33.25, 87\n33.5, 83\n33.75, 72\n34, 61\n34.25, 68\n34.5, 74\n34.75, 81\n35, 88\n35.25, 80\n35.5, 79\n35.75, 84\n36, 87\n36.25, 101\n36.5, 104\n36.75, 93\n37, 87\n37.25, 73\n37.5, 69\n37.75, 76\n38, 74\n38.25, 74\n38.5, 68\n38.75, 55\n39, 60\n39.25, 66\n39.5, 74\n39.75, 87\n40, 81';
	const WELLS = '6-12, 742, 748, 764\n8-13, 739.5, 748, 763\n10-14, 736, 749, 763\n1-23, 731, 748, 761\n6-30, 733, 754, 766';
	const SHARED = 'Bentonite 1, 5, 4\nLast Neogastroplites, 18, 14.5\nBentonite 2, 30, 24\nFirst Inoceramus, 42, 34\nBentonite 3, 58, 35\nFish bed, 70, 45\nBentonite 4, 84, 56';
	const DATED = '612, 91.4\n655, 93.9\n662, 97.2\n718, 100.5\n790, 104.0';
	const CYCLES = '4.2, 5.1, 4.8, 5.6, 4.4, 3.1, 2.6, 2.2, 2.9, 3.4, 4.1, 4.9';

	// Lines of numbers, with a name first if named. Gives back { rows } or { wrong }: what to say about the first bad line
	function lines(id, count, named, looks) {
		const all = String(typed(id)).split('\n').map(line => line.trim()).filter(Boolean), rows = [];
		for (const [i, line] of all.entries()) {
			const parts = named ? line.split(/\s*[,;\t]\s*/) : line.split(/[\s,;]+/), name = named ? parts.shift() : '', values = parts.filter(Boolean).map(Number);
			if (i === 0 && all.length > 1 && values.length && values.every(Number.isNaN)) continue;  // a row of headings
			if (values.length < count || !values.slice(0, count).every(Number.isFinite) || (named && !name)) return { wrong: `Line ${i + 1} can’t be read: “${line.slice(0, 40)}”. It should look like ${looks}.` };
			rows.push(named ? [name, ...values.slice(0, count)] : values.slice(0, count));
		}
		return { rows };
	}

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

		relative: { name: 'Relative sea level', about: 'Whether a fall in the ocean is felt where the floor is sinking.', fields: () => [pair(box('relative-up', 'Sea swings, m each way', '20'), box('relative-years', 'One swing, million years', '1')), box('relative-sink', 'Floor sinks, m a million years', '50'), example('relative', { 'relative-up': '20', 'relative-years': '1', 'relative-sink': '50' })],
			answer() {
				const ids = ['relative-up', 'relative-years', 'relative-sink'], [up, years, sink] = ids.map(number);
				if (unread(ids)) return problem(UNREAD);
				if ([up, years, sink].includes(null)) return problem('Type all three. Half the total swing goes in the first box.');
				if (!(up > 0 && up <= 200 && years >= 0.001 && years <= 100 && sink >= 0 && sink <= 5000)) return problem('Use a swing from 0 to 200 m, a time from 0.001 to 100 million years, and sinking from 0 to 5,000 m.');
				const { fastest, falls, part, lasts, drop, level } = Sums.relative({ up, years, sink }), points = Array.from({ length: 161 }, (_, i) => i * years * 2 / 160), top = Math.max(up, level(years * 2) + up) * 1.05, long = value => value >= 1 ? `${say(value, 2)} million years` : `${whole(Number((value * 1e6).toPrecision(2)))} years`;
				return [result(falls ? `It falls ${say(drop, 2)} m here` : 'It never falls here', falls ? `For ${long(lasts)} of each swing.` : 'The floor sinks faster than the sea ever drops.', falls ? 'So expect a falling stage, and a worn surface near the coast.' : 'So expect no falling stage, and no worn surface from this swing.'), figure({ graph: { label: 'The ocean, and the level here', x: { from: 0, to: years * 2, name: 'million years' }, y: { from: -up * 1.2, to: top, name: 'metres' }, lines: [{ points: points.map(time => [time, up * Math.sin(2 * Math.PI * time / years)]), look: 'look-faint' }, { points: points.map(time => [time, level(time)]) }] } }), table(null, [['The ocean’s fastest fall', `${whole(Number(fastest.toPrecision(3)))} m a million years`], ['Sinking that would hide it', `Over ${whole(Number(fastest.toPrecision(3)))} m a million years`], ['Share of the time it’s falling here', `${whole(part * 100)}%`], ['Room made in one swing', `${say(sink * years)} m, before the sediment’s weight`]]), note('It treats the sea’s swing as an even wave. Ice-age swings aren’t: they fall slowly and rise quickly. Many passive margins sink 10 to 50 m in a million years, and basins beside mountains 50 to 300.')];
			} },

		picker: { name: 'Gamma-ray cycles', about: 'Finds flooding surfaces and stacking in a gamma-ray log you paste.', fields: () => [pasteBox('picker-log', 'Depth and gamma ray, one reading to a line', '780, 95\n780.5, 88\n781, 74', 6), box('picker-least', 'Thinnest cycle to look for, m', '5'), example('picker', { 'picker-log': LOG, 'picker-least': '5' })],
			answer() {
				const { rows, wrong } = lines('picker-log', 2, false, '780.5, 88'), least = number('picker-least') ?? 5;
				if (wrong) return problem(wrong);
				if (unread(['picker-least']) || !(least > 0)) return problem('The thinnest cycle has to be a number above zero.');
				if (rows.length < 20) return problem('Paste at least 20 readings. Copy two columns out of a spreadsheet, or type them.');
				if (rows.length > 6000) return problem('That’s over 6,000 readings. Try part of it at a time.');
				const long = Math.max(...rows.map(([depth]) => depth)) - Math.min(...rows.map(([depth]) => depth));
				if (least > long / 2) return problem(`The log is only ${say(long)} m long. Look for thinner cycles.`);
				const { cycles, floods, stack, deepest } = Sums.cycles(rows, least), one = Sequences.STACKS.find(({ id }) => id === stack), SHAPE = { funnel: 'Cleaner upward', bell: 'Muddier upward', even: 'Cleanest in the middle' };
				if (!cycles.length) return problem('No clear cycles that thick. Try a smaller number, or a longer piece of log.');
				return [result(`${cycles.length} ${cycles.length === 1 ? 'cycle' : 'cycles'}`, one ? `${one.name}: ${small(one.means)}` : 'Too few to say how they stack. It takes three.', `Highest gamma ray at ${say(deepest[0], 5)} m: the first place to check for a maximum flooding surface.`), figure({ track: { points: rows, floods: floods.map(([depth]) => depth), deepest: deepest[0] } }), table(['Base, m', 'Top, m', 'Shape', 'Cleanest'], [...cycles].reverse().map(({ base, top, shape, cleanest }) => [say(base, 5), say(top, 5), SHAPE[shape], whole(cleanest)])), note('The thick line is the highest reading. It only sees shapes: uranium, feldspar or mica can make clean sand look muddy, and a coal reads clean. Check the picks against core, and against the wells around it.')];
			} },

		hang: { name: 'Well correlation', about: 'Hangs wells on a marker, to see whether a sand climbs, drops or stays level.', fields: () => [pasteBox('hang-wells', 'Well, marker depth, sand top, sand base, in order along the line', '6-12, 742, 748, 764', 5), example('hang', { 'hang-wells': WELLS })],
			answer() {
				const { rows, wrong } = lines('hang-wells', 3, true, '6-12, 742, 748, 764');
				if (wrong) return problem(wrong);
				if (rows.length < 2) return problem('Two wells or more, please. Put them in order along your line.');
				if (rows.length > 14) return problem('Up to 14 wells at a time.');
				const bad = rows.find(([, , top, base]) => base <= top);
				if (bad) return problem(`In ${bad[0]}, the base has to be deeper than the top.`);
				const { rows: hung, change, climbs, usual } = Sums.hang(rows), above = hung.every(({ base }) => base >= 0), below = hung.every(({ top }) => top <= 0), first = hung[0].name, last = hung.at(-1).name, cut = !above && !below, thickest = hung.reduce((a, b) => b.thick > a.thick ? b : a), isOdd = hung.length > 2 && thickest.thick > usual * 1.6;
				return [result({ up: `The sand climbs toward ${last}`, down: `The sand drops toward ${last}`, level: 'The sand stays level' }[climbs], `Its top changes by ${say(Math.abs(change), 2)} m, against the marker, from ${first} to ${last}.`), figure({ wells: { rows: hung } }), table(['Well', 'Top from marker', 'Thickness'], hung.map(({ name, top, thick }) => [name, `${say(Math.abs(top))} m ${top >= 0 ? 'above' : 'below'}`, `${say(thick)} m`])), note(climbs === 'level' ? 'So it may be one sheet, close to one age. Check with a second marker.' : 'So it isn’t one flat sheet. It may be several shingles, each a bit younger or older. Look for a thin shale between them, and compare pressures.'), ...(cut ? [note('The sand crosses the marker, so one of those picks is likely wrong, or the sand cuts down through it.')] : []), ...(isOdd ? [note(`It’s much thicker in ${thickest.name} than usual. Check there for a channel or valley.`)] : []), note('Use measured depths from vertical wells, or true vertical depths. The marker should be a flooding surface or an ash bed, close to the sand.')];
			} },

		shaw: { name: 'Graphic correlation', about: 'Plots what two sections share, to find gaps and slow beds.', fields: () => [pasteBox('shaw-points', 'Marker, metres up section A, metres up section B', 'Bentonite 1, 5, 4', 6), example('shaw', { 'shaw-points': SHARED })],
			answer() {
				const { rows, wrong } = lines('shaw-points', 2, true, 'Bentonite 1, 5, 4');
				if (wrong) return problem(wrong);
				if (rows.length < 3) return problem('Three shared markers or more, please.');
				if (rows.length > 60) return problem('Up to 60 markers at a time.');
				const { all, parts, crossed, slope } = Sums.shared(rows), gaps = parts.filter(({ thin }) => thin === 'a' || thin === 'b'), as = all.map(([, a]) => a), bs = all.map(([, , b]) => b), pad = list => (Math.max(...list) - Math.min(...list)) * 0.06 || 1;
				if (Math.max(...as) === Math.min(...as) || Math.max(...bs) === Math.min(...bs)) return problem('All the markers are at one height in one of the sections, so there’s nothing to compare.');
				return [result(crossed.length ? 'Some markers are in a different order' : gaps.length ? `${gaps.length} ${gaps.length === 1 ? 'place' : 'places'} to look for a gap` : 'One steady line', crossed.length ? `Between ${crossed[0].from} and ${crossed[0].to}, for one.` : gaps.length ? '' : 'Both seem complete, or both have the same gaps.', slope > 0 ? `Usually, 1 m in A is ${say(slope, 2)} m in B.` : ''), figure({ graph: { label: 'Shared markers', x: { from: Math.min(...as) - pad(as), to: Math.max(...as) + pad(as), name: 'metres up section A' }, y: { from: Math.min(...bs) - pad(bs), to: Math.max(...bs) + pad(bs), name: 'metres up section B' }, lines: [{ points: all.map(([, a, b]) => [a, b]) }], dots: all.map(([, x, y]) => ({ x, y, look: 'fill-main' })) } }), ...(gaps.length ? [table(['Between', 'Look in'], gaps.map(({ from, to, thin, a, b }) => [`${from} and ${to}`, thin === 'b' ? `B: ${say(b, 2)} m there, and ${say(a, 2)} m in A` : `A: ${say(a, 2)} m there, and ${say(b, 2)} m in B`]))] : []), note(crossed.length ? 'A fossil’s first or last find is only as good as the search for it, so those can cross. Ash beds can’t: if two cross, one is matched wrongly.' : 'A gap and a condensed bed look the same here. If fossil zones are missing, it’s a gap. If they’re squeezed together, it’s slow mud.')];
			} },

		rates: { name: 'Accumulation rates', about: 'How fast beds built up between dated levels, and where it was slow.', fields: () => [pasteBox('rates-dated', 'Depth in metres, and age in millions of years', '612, 91.4', 5), example('rates', { 'rates-dated': DATED })],
			answer() {
				const { rows, wrong } = lines('rates-dated', 2, false, '612, 91.4');
				if (wrong) return problem(wrong);
				if (rows.length < 2) return problem('Two dated levels or more, please.');
				if (rows.length > 60) return problem('Up to 60 levels at a time.');
				if (new Set(rows.map(([, age]) => age)).size < 2) return problem('They’re all the same age, so there’s no rate to work out.');
				const { all, parts, whole: mean, wrong: isBack } = Sums.rates(rows), slow = parts.filter(({ kind }) => kind === 'slow'), pace = value => Number.isFinite(value) ? `${say(value)} m a million years` : 'Too fast to tell';
				if (isBack) { const bad = parts.find(({ years }) => years < 0); return problem(`Ages should get older going down. Between ${say(bad.from, 5)} and ${say(bad.to, 5)} m they get younger, so check those dates, or look for a fault.`); }
				const ages = all.map(([, age]) => age), depths = all.map(([depth]) => depth), room = (Math.max(...depths) - Math.min(...depths)) * 0.06;
				return [result(`About ${pace(mean)} overall`, slow.length ? `Slowest from ${say(slow[0].from, 5)} to ${say(slow[0].to, 5)} m.` : 'No part is much slower than the rest.'), figure({ graph: { label: 'Depth against age', x: { from: Math.min(...ages) - 0.02 * (Math.max(...ages) - Math.min(...ages)), to: Math.max(...ages) * 1.0001, name: 'million years ago' }, y: { from: -Math.max(...depths) - room, to: -Math.min(...depths) + room, name: 'm deep', ticks: Draw.steps(Math.min(...depths), Math.max(...depths), 4).map(at => [-at, say(at, 5)]) }, lines: [{ points: all.map(([depth, age]) => [age, -depth]) }], dots: all.map(([depth, age]) => ({ x: age, y: -depth, look: 'fill-main' })) } }), table(['Metres', 'Rate', ''], parts.map(({ from, to, rate, kind }) => [`${say(from, 5)} to ${say(to, 5)}`, pace(rate), kind === 'slow' ? 'Slow, or a gap' : kind === 'fast' ? 'Fast' : ''])), note('These are for rock as it is now. Mud may have been two or three times thicker when it was laid down. Rates also look slower the longer the time you average over, because more gaps are counted in, so compare only stretches of about the same length.')];
			} },

		spectrum: { name: 'Orbital cycles in a log', about: 'Finds regular beats in a log or a set of readings, and tries them against the orbit’s.', fields: () => [pasteBox('spectrum-log', 'Metres and a reading, one pair to a line', '0, 70\n0.25, 78', 6), box('spectrum-rate', 'Built up at, m a million years (if you know)', ''), example('spectrum', { 'spectrum-log': BEAT_LOG, 'spectrum-rate': '' })],
			answer() {
				const { rows, wrong } = lines('spectrum-log', 2, false, '0.25, 78'), rate = number('spectrum-rate');
				if (wrong) return problem(wrong);
				if (unread(['spectrum-rate']) || (rate !== null && !(rate > 0))) return problem('The rate has to be a number above zero, or left blank.');
				if (rows.length < 40) return problem('Paste at least 40 readings, evenly spaced if you can. A few hundred is better.');
				if (rows.length > 3000) return problem('That’s over 3,000 readings. Take every second or third one.');
				const { long, list, peaks, gap } = Sums.spectrum(rows);
				if (!list.length) return problem('Every reading is the same, so there’s no beat to find.');
				if (!peaks.length) return [result('No clear beats', 'No one length explains more than about 6% of the wiggle.'), note('That’s a common result, and an honest one. A longer stretch of log may help.')];
				const best = rate === null && peaks.length >= 3 ? Sums.tune(peaks.map(({ metres }) => metres)) : null, years = metres => metres / rate * 1000, write = value => value >= 1000 ? `${say(value / 1000, 2)} million years` : `${whole(value)},000 years`, most = Math.max(...list.map(({ share }) => share)), isGood = best && best.off < 0.08;
				return [result(`Beats every ${peaks.map(({ metres }) => say(metres, 2)).join(', ')} m`, isGood ? `They fit the orbit if it built up at about ${say(best.rate, 2)} m a million years.` : best ? 'Together, they don’t fit the orbit’s beats well at any one rate.' : rate === null ? 'It takes three to try them against the orbit’s.' : ''), figure({ graph: { label: 'How much of the wiggle each length explains', x: { from: 0, to: list.at(-1).beat, name: 'cycles in each metre' }, y: { from: 0, to: Math.max(10, most * 110), name: '% explained' }, lines: [{ points: list.map(({ beat, share }) => [beat, share * 100]) }], dots: peaks.map(({ beat, metres, share }) => ({ x: beat, y: share * 100, name: `${say(metres, 2)} m` })) } }), table(['Every', 'Explains', rate !== null || best ? 'Would be' : ''], peaks.map(({ metres, share }, i) => [`${say(metres, 2)} m`, `${whole(share * 100)}%`, rate !== null ? write(years(metres)) : best ? `${write(best.found[i].years)}${isGood ? `, near ${best.found[i].near},000` : ''}` : ''])), note(`Treat a fit as a hint, not a proof: with an unknown rate, three beats in any log can often be made to fit something. Look for the same ratios in another section, and get a date. It can’t see beats longer than about half your log (${say(long / 2, 2)} m) well, or shorter than ${say(gap * 2.5, 2)} m.`)];
			} },

		clinoform: { name: 'Clinoforms on seismic', about: 'Height, slope and rough water depth, from two-way time.', fields: () => [pair(box('clinoform-time', 'Height, ms two-way time', '120'), box('clinoform-speed', 'Speed in the rock, m/s', '2600')), pair(box('clinoform-across', 'Top to toe, km across', '6'), box('clinoform-beat', 'Main frequency, Hz', '40')), example('clinoform', { 'clinoform-time': '120', 'clinoform-speed': '2600', 'clinoform-across': '6', 'clinoform-beat': '40' })],
			answer() {
				const ids = ['clinoform-time', 'clinoform-speed', 'clinoform-across', 'clinoform-beat'], [time, speed, across, beat] = ids.map(number);
				if (unread(ids)) return problem(UNREAD);
				if ([time, speed, across, beat].includes(null)) return problem('Type all four. Around 2,000 to 3,000 m/s suits young sand and mud, and 3,000 to 4,500 older rock.');
				if (!(time > 0 && time <= 5000 && speed >= 1400 && speed <= 7500 && across > 0 && across <= 500 && beat >= 3 && beat <= 500)) return problem('Use a time up to 5,000 ms, a speed from 1,400 to 7,500 m/s, a width up to 500 km, and 3 to 500 Hz.');
				const { tall, slope, thin } = Sums.clinoform({ time, speed, across, beat }), kind = tall < 100 ? 'A delta or shoreface on a shelf' : tall < 250 ? 'A large delta, or a small shelf edge' : 'The edge of a shelf or continent';
				return [result(`About ${whole(tall)} m high`, `${kind}, by its size.`, `It slopes ${say(slope, 2)}° on average.`), table(null, [['Water depth, at least', `About ${whole(tall)} m, from top to toe`], ['If mud has squeezed by a quarter', `About ${whole(tall / 0.75)} m`], ['Thinnest bed you can see', `About ${say(thin, 2)} m`], ['Its height, against that', `${say(tall / thin, 2)} times`]]), ...(tall < thin * 2 ? [note('That’s close to the thinnest thing this seismic can show, so its shape may not be real. Tie it to a well.')] : []), note('Two-way time is down and back, so it’s halved. On a printed section slopes look 10 to 30 times steeper than they are.')];
			} },

		cases: Places.tool({ el, box, result, problem, typed, select }),

		terms: { name: 'Glossary', about: 'Terms used in sequence stratigraphy, with a note on each.', fields: () => [box('terms-find', 'Look for', 'offlap, lag, eustasy…', 'search'), select('terms-group', 'Or pick a subject', [...Facts.GROUPS.map(name => [name, name]), ['all', 'All of them']])],
			answer() {
				const find = String(typed('terms-find')).trim().toLowerCase(), group = typed('terms-group') || Facts.GROUPS[0], has = one => one.name.toLowerCase().includes(find), all = Facts.TERMS.filter(one => find ? `${one.name} ${one.means} ${one.note}`.toLowerCase().includes(find) : group === 'all' || one.group === group).sort((a, b) => (find ? has(b) - has(a) : 0) || a.name.localeCompare(b.name)), stop = words => /[.?!]$/.test(words) ? words : `${words}.`;
				if (!all.length) return problem('No term here matches that. Try part of it, or pick a subject.');
				return [el('div', { className: 'candidates' }, ...all.map(({ name, means, note: more }) => el('div', { className: 'found-item' }, el('h3', { textContent: name }), el('p', { textContent: stop(means) }), el('p', { className: 'muted', textContent: more }))))];
			} },
	};

	start(TOOLS);
})();
