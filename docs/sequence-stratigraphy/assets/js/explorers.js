// The things to play with in the lessons: some sliders and choices, and what they draw and say.
//   controls   { id, name, from, to, step, show } for a slider, or { id, name, options } to pick one
//   show       takes their values, and gives back { figures, words }
// Nothing here touches the page.
const Explorers = (function () {
	const { say, whole } = Draw, small = name => name[0].toLowerCase() + name.slice(1), pick = (id, name, list) => ({ id, name, options: list.map(one => [one.id, one.name]) }), rate = value => `${say(value)} m a million years`;
	const USUAL = Margin.run({}), ONE = Margin.run({ cycles: 1, sea: 16 }), find = id => Sequences.TRACTS.find(one => one.id === id), KIND = { plain: 'land', shore: 'beach', shelf: 'sea floor', deep: 'deep mud' };
	const SETTINGS = { still: { sea: 0, sink: 15, supply: 2.4 }, sink: { sea: 0, sink: 45, supply: 1 }, wave: {}, fast: { cycles: 4, sea: 9, sink: 40, supply: 3 } };

	return {
		room: { controls: [{ id: 'rise', name: 'The sea', from: -80, to: 80, step: 5, show: value => value === 0 ? 'Stays put' : `${value > 0 ? 'Rises' : 'Falls'} ${Math.abs(value)} m` }, { id: 'sink', name: 'The floor sinks', from: 0, to: 60, step: 5, show: value => `${value} m` }, { id: 'pile', name: 'Sediment could fill', from: 5, to: 80, step: 5, show: value => `${value} m` }], show({ rise, sink, pile }) {
			const { room, spare, tract, even } = Margin.balance(rise, sink, pile), kind = tract === 'fall' ? 'down' : even ? 'up' : tract === 'rise' ? 'back' : 'out';
			return { figures: [{ stack: { kind } }], words: `Each is in a million years. Room: ${say(rise)} + ${sink} = <b>${say(room)} m</b>. ${{ down: '<b>Room is being lost.</b> The coast is forced out and down, however little sediment there is.', back: `<b>${say(spare)} m goes unfilled.</b> The coast backs up onto the land.`, out: `<b>There’s ${say(-spare)} m too much sediment.</b> The coast builds out, even with the sea ${rise > 0 ? 'rising' : 'where it is'}.`, up: '<b>They match.</b> The coast stays put, and it all piles straight up.' }[kind]}` };
		} },
		build: { controls: [{ id: 'step', name: 'Time', from: 1, to: 60, step: 1, show: value => `${say(value / 20)} million years` }], show({ step }) {
			const now = USUAL.steps[step - 1], tract = find(now.tract);
			return { figures: [{ level: { made: USUAL, upto: step } }, { slice: { made: Margin.run({ stop: step }), by: 'tract' } }], words: `<b>${tract.name}.</b> The sea there: ${small(tract.sea)}. The coast: ${small(tract.coast)}. ${tract.look}` };
		} },
		settings: { controls: [{ id: 'kind', name: 'What happens', options: [['still', 'Lots of sediment'], ['sink', 'Sinking fast'], ['wave', 'Sea up and down'], ['fast', 'Quick beats']] }], show({ kind }) {
			return { figures: [{ slice: { made: Margin.run(SETTINGS[kind]) } }], words: { still: 'The sea stays put. There’s more sediment than room, so <b>the coast marches out</b>. The dots are the coast through time.', sink: 'The floor sinks faster than it’s filled, so <b>the coast backs up</b>, and mud covers the old beaches.', wave: 'The sea goes up and down twice. The coast goes <b>out, back, and out again</b>. Look at how the beach sands are cut off from each other by mud.', fast: 'Four quicker, smaller beats, with lots of sediment. <b>Four thinner packages</b>, stacked up.' }[kind] };
		} },
		pieces: { controls: [pick('tract', 'Show', Sequences.TRACTS)], show({ tract }) {
			const one = find(tract);
			return { figures: [{ slice: { made: ONE, by: 'tract', picked: tract } }], words: `<b>${one.name}</b> (${one.letters}). ${one.look} <b>Worth knowing:</b> ${small(one.good)}` };
		} },
		stacks: { controls: [pick('kind', 'Pattern', Sequences.STACKS.map(({ id, plain }) => ({ id, name: plain })))], show({ kind }) {
			const one = Sequences.STACKS.find(({ id }) => id === kind);
			return { figures: [{ stack: { kind } }], words: `<b>${one.name}.</b> ${one.means} In one hole: ${small(one.look)}` };
		} },
		shapes: { controls: [pick('kind', 'Shape', Sequences.SHAPES)], show({ kind }) {
			const one = Sequences.SHAPES.find(({ id }) => id === kind);
			return { figures: [{ shape: { kind } }], words: `<b>${one.look}.</b> ${one.means}` };
		} },
		drill: { controls: [{ id: 'at', name: 'Drill at', from: 5, to: 115, step: 5, show: value => `${value} km` }], show({ at }) {
			const list = Margin.well(USUAL, at), kinds = [...new Set(list.map(({ depth }) => KIND[Margin.rockAt(depth)]))];
			return { figures: [{ slice: { made: USUAL, at } }, { hole: { made: USUAL, at } }], words: list.length ? `<b>${whole(list.at(-1).to)} m</b> of rock, from ${kinds.length > 1 ? `${kinds.slice(0, -1).join(', ')} and ${kinds.at(-1)}` : kinds[0]}. ${kinds.length === 1 ? 'With only one kind of rock, the edges are hard to find here.' : at < 45 ? 'Close to land, time goes missing at each fall.' : 'Look for the sharp jumps. Each one is a surface.'}` : 'Nothing was kept here.' };
		} },
		ends: { controls: [pick('kind', 'Kind', Sequences.ENDS)], show({ kind }) {
			const one = Sequences.ENDS.find(({ id }) => id === kind);
			return { figures: [{ ends: { kind } }], words: `<b>${one.look}.</b> ${one.means} <b>Look for it:</b> ${small(one.on)}.` };
		} },
		surfaces: { controls: [pick('id', 'Surface', Sequences.SURFACES.filter(({ id }) => id !== 'small').map(({ id, name }) => ({ id, name: name.replace('Regressive surface of marine erosion', 'Regressive erosion').replace(' surface', '') })))], show({ id }) {
			const one = Sequences.SURFACES.find(other => other.id === id), PLACE = { boundary: [], conformity: [], regressive: [], turn: [], ravine: [], flood: [] };
			const BEDS = { boundary: [['mud', 2, 0.3, 'sea mud'], ['sand', 2, 2.6, 'beach'], ['sand', 2.4, 3.6, 'river sand, sharp base'], ['mud', 1.4, 0.3, 'bay mud']], conformity: [['mud', 2.6, 0.2, 'deep mud'], ['mud', 2.4, 0.3, 'deep mud, a bit sandier'], ['sand', 1.6, 2.2, 'deep-sea sand']], regressive: [['mud', 3, 0.2, 'sea mud'], ['sand', 2.4, 3, 'beach, sharp base'], ['mud', 2, 0.3, 'sea mud']], turn: [['mud', 1.6, 0.3], ['silt', 1.2, 1.2], ['sand', 1.6, 2.8, 'shallowest'], ['silt', 1.4, 1.2, 'deeper again'], ['mud', 1.6, 0.3]], ravine: [['sand', 2, 2.8, 'old beach'], ['coal', 0.6, 0.3, 'coal'], ['gravel', 0.4, 4.6, 'pebbles, shells'], ['mud', 3, 0.2, 'sea mud']], flood: [['sand', 1.4, 2.4], ['silt', 1.4, 1.2], ['mud', 1.4, 0.3], ['coal', 0.7, 0.1, 'blackest shale'], ['mud', 1.4, 0.3], ['silt', 1.2, 1.2], ['sand', 1.2, 2.4]] }[id];
			return { figures: [{ beds: { beds: BEDS, label: one.name, ...PLACE[id] } }], words: `<b>${one.name}.</b> ${one.when}: ${small(one.what)} ${one.look} <b>On a log:</b> ${small(one.log)}.` };
		} },
		valley: { controls: [{ id: 'step', name: 'Step', from: 1, to: 4, step: 1, show: value => `${value} of 4` }], show({ step }) {
			return { figures: [{ valley: { step } }], words: ['A beach, on older sea mud. The sea is high.', '<b>The sea falls.</b> The river has farther to drop, so it cuts down. Sand goes right past, out to the new coast. The thick line is the <b>sequence boundary</b>.', '<b>The sea starts to rise.</b> The valley fills first, with river sand. Then it floods, and becomes a long bay, with mud.', '<b>The sea covers everything.</b> Waves plane off the top, and mud settles over it all. The sand is sealed in.'][step - 1] };
		} },
		time: { controls: [{ id: 'by', name: 'Colour by', options: [['rock', 'Where it formed'], ['tract', 'Tract']] }], show({ by }) {
			return { figures: [{ slice: { made: ONE, by } }, { chart: { made: ONE, by } }], words: 'Both show the same rock. The lower one has <b>time</b> going up instead of height. The blank part is time with <b>no rock to show for it</b>. It’s widest near the land. Follow one level across, and you see everything that was forming at that moment.' };
		} },
		beats: { controls: [{ id: 'metres', name: 'One cycle is', from: 1, to: 30, step: 1, show: value => `${value} m thick` }, { id: 'rate', name: 'It built up at', from: 10, to: 200, step: 10, show: rate }], show({ metres, rate: speed }) {
			const years = Margin.lasts(metres, speed), near = [...Margin.BEATS].sort((a, b) => Math.abs(Math.log(a.years / years)) - Math.abs(Math.log(b.years / years)))[0], isClose = Math.abs(Math.log(near.years / years)) < 0.2;
			return { figures: [{ ladder: { label: 'How long, in thousands of years', rows: [...Margin.BEATS.map(({ name, years: value }) => ({ name: name.replace('of the axis', '').replace('Shape of the orbit', 'Orbit').replace(' ,', ','), value })), { name: 'Yours', value: years, picked: true }] } }], words: `That’s about <b>${years >= 1000 ? `${say(years / 1000)} million` : `${whole(years)},000`} years</b>. ${isClose ? `Close to one of the orbit’s beats: ${small(near.name)}, about ${near.years},000 years. One match proves nothing. Look for the pattern across many cycles.` : years > 600 ? 'Longer than any of these beats. Look to sinking, or slow changes in the sea.' : 'Between the beats. A delta switching sides can also make cycles, with no help from the sea.'}` };
		} },
		big: { controls: [{ id: 'name', name: 'Sequence', options: Sequences.SLOSS.map(({ name }) => [name, name]) }], show({ name }) {
			const one = Sequences.SLOSS.find(other => other.name === name);
			return { figures: [{ sloss: { picked: name } }], words: `<b>${name}</b>, about ${one.from} to ${one.to || 0} million years ago. ${one.story} <b>Here:</b> ${one.here.replace(/^(Nearly|Maybe)/, first => first.toLowerCase())}. <b>Rock:</b> ${small(one.rock)}.` };
		} },
	};
})();
