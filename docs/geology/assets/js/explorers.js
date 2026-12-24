// The things to play with in the lessons: some sliders and choices, and what they draw and say.
//   controls   { id, name, from, to, step, show } for a slider, or { id, name, options } to pick one
//   show       takes their values, and gives back { figures, words }
// Nothing here touches the page.
const Explorers = (function () {
	const { say, whole } = Draw, unit = name => value => `${say(value)} ${name}`, small = name => name[0].toLowerCase() + name.slice(1), pick = (id, name, list) => ({ id, name, options: list.map(one => [one.id, one.name]) });
	const curve = (rule, from, to, count = 100) => Array.from({ length: count + 1 }, (_, i) => { const x = from + (to - from) * i / count; return [x, rule(x)]; });

	const STORY = [['beds', 'Layers settle, one on another, <b>flat</b>. The oldest is at the bottom.'], ['tilt', 'Something squeezes them, and they <b>tilt</b>. They had to be there first.'], ['dyke', 'Melted rock pushes up through a crack, and hardens as a <b>dyke</b>. It cuts the beds, so it’s younger.'], ['fault', 'The rock breaks and slides. The <b>fault</b> cuts the dyke, so it’s younger still.'], ['cover', 'It’s all worn flat, and new beds are laid on top. The red line is a <b>gap in time</b>. The new beds aren’t cut by anything.'], ['valley', 'A river cuts a <b>valley</b>. It’s the youngest thing here.']];
	const GAPS = [['angular', 'Tilted, then flat', '<b>Angular unconformity.</b> Beds were laid down, tilted, lifted up and worn flat. Then the sea came back. The gap can be hundreds of millions of years.'], ['disconformity', 'Flat, but worn', '<b>Disconformity.</b> Nothing tilted, but there are old valleys and soils between the beds.'], ['nonconformity', 'On top of granite', '<b>Nonconformity.</b> Granite forms kilometres down. For sand to lie on it, all of that had to be worn off first. The bottom of the Athabasca Basin is one, and that’s where the uranium is.'], ['paraconformity', 'Nothing to see', '<b>Paraconformity.</b> It looks like ordinary flat beds. Only the fossils show that time is missing.']].map(([id, name, words]) => ({ id, name, words }));
	const TRAPS = [['fold', 'Fold', 'Rock bent up into an arch. Oil and gas float on the water in the sand, and collect at the top.'], ['fault', 'Fault', 'The sand broke, and slid until it was against shale. The oil can’t get past.'], ['pinch', 'Pinch-out', 'The sand gets thinner going up, then ends. The Viking oil near Kindersley is held in ways like this.'], ['gap', 'Unconformity', 'Tilted limestone was worn off, then red beds sealed it. This is the big one in southeast Saskatchewan: Weyburn, Midale and Steelman.'], ['reef', 'Reef', 'An old coral reef, full of holes, buried in salt or shale. Alberta’s Leduc oil was found in one in 1947.']].map(([id, name, words]) => ({ id, name, words }));
	const LEVELS = [['sand', 2.4, 3.2, 'beach'], ['mud', 2.4, 0.6, 'sea shells'], ['lime', 2.4, 1.6, 'shells']];
	const SEDIMENTS = [[0.15, 0.85, 'Too rough and mixed to have gone far. Think of the foot of a cliff, or an ice sheet.'], [0.5, 0.5, 'A river has worked on it for a while.'], [2, 0, 'Clean, round and all one size. It’s been washed or blown around for a long time, on a beach or a dune.']];

	return {
		dig: { controls: [{ id: 'km', name: 'How deep', from: 0, to: 6370, step: 10, show: value => `${whole(value)} km` }], show({ km }) {
			const { heat, squeeze, density, shell } = Earth.inside(km);
			return { figures: [{ inside: { km } }], words: `<b>${shell.name}.</b> ${shell.what} Here it’s about ${whole(Math.round(heat / 50) * 50 || 10)} °C, squeezed ${squeeze < 0.05 ? 'hardly at all' : `by ${whole(squeeze * 9870)} times the air’s pressure`}, and ${say(density)} g/cm³.` };
		} },
		edges: { controls: [pick('kind', 'What the plates do', Earth.EDGES)], show({ kind }) {
			const edge = Earth.EDGES.find(({ id }) => id === kind);
			return { figures: [{ edge: { kind } }], words: `The plates <b>${edge.moves}</b>. ${edge.makes} <b>Where:</b> ${small(edge.where).replace(/^(japan|haw|hawaii)/, name => name[0].toUpperCase() + name.slice(1))}. <b>Signs:</b> ${small(edge.signs)}`.replace('hawaii', 'Hawaii') };
		} },
		shake: { controls: [{ id: 'small', name: 'Smaller quake', from: 2, to: 9, step: 0.5, show: say }, { id: 'big', name: 'Bigger quake', from: 2, to: 9, step: 0.5, show: say }], show({ small: low, big: high }) {
			const steps = Math.abs(high - low), [a, b] = [Math.min(low, high), Math.max(low, high)], round = value => whole(Number(value.toPrecision(value < 100 ? 2 : 1)));
			return { figures: [{ ladder: { label: 'How much more', rows: [{ name: 'Ground moves', value: Math.max(1, Earth.shaking(steps)) }, { name: 'Energy', value: Math.max(1, Earth.energy(steps)), picked: true }, { name: 'Same as', value: 1 }] } }], words: steps === 0 ? 'The same size. Move one of them.' : `A ${say(b)} moves the ground <b>${round(Earth.shaking(steps))} times</b> as far as a ${say(a)}, and gives off about <b>${round(Earth.energy(steps))} times</b> the energy. ${b >= 8.5 ? 'Only sinking sea floor makes them this big.' : b >= 7 ? 'This does serious damage over a wide area.' : b >= 5 ? 'People feel it widely, and weak buildings can crack.' : 'Many of these go unnoticed.'}` };
		} },
		root: { controls: [{ id: 'high', name: 'Mountains', from: 0, to: 6, step: 0.5, show: unit('km high') }], show({ high }) {
			return { figures: [{ block: { high } }], words: high === 0 ? 'Flat land near sea level has crust about 35 km thick.' : `To hold up ${say(high)} km of mountains, there has to be ${say(Earth.root(high))} km of extra root. Wear 1 km off the top, and the root lifts the land most of the way back, about 850 m. <b>That’s how rocks from deep down end up at the surface.</b>` };
		} },
		around: { controls: [{ id: 'way', name: 'What happens', options: [['0', 'Cools'], ['1', 'Wears down'], ['2', 'Is buried'], ['3', 'Is cooked'], ['4', 'Melts']] }], show({ way }) {
			const [from, to] = Figures.WAYS[Number(way)];
			return { figures: [{ cycle: { from, to } }], words: ['<b>Magma cools</b> into igneous rock: granite deep down, basalt at the surface.', '<b>Rain, frost and rivers</b> break rock up, and carry it off as sediment. This works on any kind of rock.', '<b>Buried sediment</b> gets squeezed, and minerals from the water in it glue it together.', '<b>Heat and pressure</b> change a rock while it’s still solid. New minerals grow, and it may get stripes.', '<b>Hot enough, and with some water,</b> it melts, and the cycle starts over. The grey arrows are short cuts.'][Number(way)] };
		} },
		silica: { controls: [{ id: 'silica', name: 'Silica', from: 41, to: 76, step: 1, show: value => `${value}%` }, { id: 'cool', name: 'It cools', options: [['slow', 'Slowly, deep down'], ['fast', 'Fast, at the surface']] }], show({ silica, cool }) {
			const melt = Earth.melt(silica), LOOKS = ['fill-second', 'fill-third', 'fill-soft'];
			return { figures: [{ bars: { label: 'Minerals in it', unit: '%', most: 80, rows: Earth.mix(silica).filter(({ share }) => share >= 1).map(({ name, share }) => ({ name, value: Math.round(share), look: ['Quartz', 'Potassium feldspar', 'Plagioclase'].includes(name) ? 'fill-second' : 'fill-main' })) } }], words: `<b>${(cool === 'slow' ? melt.slow : melt.fast).replace(/^./, first => first.toUpperCase())}</b>, which is ${small(melt.kind)}. ${cool === 'slow' ? 'The crystals had time to grow, so you can see them.' : 'It hardened too fast for crystals you can see.'} The melt is ${small(melt.heat)}. ${melt.runs}. Look for it in: ${small(melt.where).replace('hawaii', 'Hawaii')}.` };
		} },
		sorting: { controls: [{ id: 'trip', name: 'How far it’s travelled', options: [['0', 'Hardly'], ['1', 'Down a river'], ['2', 'Around and around']] }, { id: 'size', name: 'Grain size', from: -7, to: 9, step: 1, show: value => { const size = Earth.fromPhi(value); return size >= 10 ? `${whole(size)} mm` : `${say(size, 2)} mm`; } }], show({ trip, size }) {
			const [mix, sharp] = [[0.95, 1], [0.45, 0.5], [0.03, 0.05]][Number(trip)], one = Earth.grain(Earth.fromPhi(size));
			return { figures: [{ grains: { size: 0.9 - (size + 7) / 16 * 0.8, mix, sharp } }], words: `${SEDIMENTS[Number(trip)][2]} Most of these grains are <b>${small(one.name)}</b>. ${one.feel}.` };
		} },
		places: { controls: [pick('place', 'Where', Earth.PLACES)], show({ place }) {
			const one = Earth.PLACES.find(({ id }) => id === place);
			return { figures: [{ beds: { beds: one.beds, label: one.name } }], words: `<b>${one.clue}</b> ${one.why}` };
		} },
		cook: { controls: [{ id: 'rock', name: 'Start with', options: Object.entries(Earth.COOKED).map(([id, [name]]) => [id, name]) }, { id: 'heat', name: 'Heat', from: 50, to: 800, step: 10, show: value => `${value} °C` }], show({ rock, heat }) {
			const { name, what } = Earth.cooked(rock, heat), depth = Earth.depthOf(heat), steps = Earth.COOKED[rock][1];
			return { figures: [{ bars: { label: 'How hot', unit: ' °C', most: 900, rows: steps.map(([to, one], i) => ({ name: one, value: heat >= to ? to : Math.max(0, Math.min(heat, to)), note: `${i ? steps[i - 1][0] : 0} to ${to}°`, look: one === name ? 'fill-second' : 'fill-soft' })).filter((_, i) => i === 0 || heat >= steps[i - 1][0]) } }], words: `<b>${name}.</b> ${what} That’s about ${whole(depth)} km down, if it gets 25 °C hotter with each km.` };
		} },
		story: { controls: [{ id: 'step', name: 'Step', from: 1, to: 6, step: 1, show: value => `${value} of 6` }], show({ step }) {
			return { figures: [{ cutaway: { steps: STORY.slice(0, step).map(([id]) => id) } }], words: STORY[step - 1][1] };
		} },
		missing: { controls: [pick('kind', 'Kind', GAPS)], show: ({ kind }) => ({ figures: [{ gap: { kind } }], words: GAPS.find(({ id }) => id === kind).words }) },
		clocks: { controls: [pick('id', 'Clock', Time.CLOCKS), { id: 'share', name: 'Of the longest it can do', from: 0, to: 100, step: 1, show: value => `${value}%` }], show({ id, share }) {
			const clock = Time.clock(id), at = clock.to * share / 100, left = 0.5 ** (at / clock.half), size = clock.to < 1 ? 1e6 : 1;
			return { figures: [{ graph: { label: 'Old atoms left, against age', x: { from: 0, to: clock.to * size, name: size > 1 ? 'years' : 'million years' }, y: { from: 0, to: 100, name: '% left' }, lines: [{ points: curve(x => 100 * 0.5 ** (x / size / clock.half), 0, clock.to * size) }, { points: curve(x => 100 - 100 * 0.5 ** (x / size / clock.half), 0, clock.to * size), look: 'look-second' }], dots: [{ x: at * size, y: left * 100, look: 'fill-main' }, { x: at * size, y: 100 - left * 100 }] } }], words: `After ${at ? Time.write(at) : 'no time at all'}, <b>${say(left * 100)}%</b> of it is left. The falling line is the old atoms, and the rising one is what they turned into. <b>Works on:</b> ${small(clock.dates)}.` };
		} },
		overlap: { controls: [{ id: 'second', name: 'Second fossil appears', from: 380, to: 470, step: 5, show: value => `${value} million` }, { id: 'third', name: 'Third fossil dies out', from: 350, to: 420, step: 5, show: value => `${value} million` }], show({ second, third }) {
			const rows = [{ name: 'Trilobite', from: 480, to: 370 }, { name: 'Coral', from: second, to: 340 }, { name: 'Graptolite', from: 490, to: third }], from = second, to = Math.max(370, third), good = from > to;
			return { figures: [{ spans: { rows, from: 500, to: 320, ...(good ? { shade: [from, to] } : {}) } }], words: good ? `All three lived together only from <b>${from} to ${to} million years ago</b>, so that’s when the bed was laid down. That’s ${from - to} million years, much narrower than any one of them.` : 'They never lived together, so they can’t all belong in one bed. One of them was probably <b>washed out of older rock</b> and buried again.' };
		} },
		history: { controls: [{ id: 'step', name: 'What happened', from: 1, to: Time.EVENTS.length, step: 1, show: value => Time.EVENTS[value - 1].name }], show({ step }) {
			const { name, at, what } = Time.EVENTS[step - 1], { eon, era, period } = Time.where(at);
			return { figures: [{ calendar: { at } }], words: `<b>${name}.</b> ${what} That’s in the ${[period, era ?? eon].filter(Boolean).join(', in the ')}. If all of the Earth’s history were one year, it would be <b>${Time.day(at)}</b>.` };
		} },
		width: { controls: [{ id: 'dip', name: 'Dip', from: 10, to: 90, step: 1 }], show({ dip }) {
			return { figures: [{ seen: { dip, thick: 40 } }], words: dip === 90 ? 'It’s upright, so you see its true thickness.' : `On the map it’s <b>${say(1 / Math.sin(dip * Math.PI / 180))} times</b> as wide as it’s thick. ${dip < 25 ? 'A thin, flat bed can cover most of a map.' : 'To get the thickness, multiply the width by sin(dip).'}` };
		} },
		valley: { controls: [{ id: 'dip', name: 'The bed', options: [['0', 'Flat'], ['-45', 'Dips upstream'], ['90', 'Upright'], ['50', 'Dips downstream']] }], show({ dip }) {
			return { figures: [{ vees: { dip: Number(dip) } }], words: { 0: 'A flat bed stays at one height, so it <b>follows the contour lines</b>: a sharp V, pointing upstream.', '-45': 'A V pointing <b>upstream</b>, but blunter than the contour lines.', 90: '<b>Straight across.</b> Hills and valleys make no difference.', 50: 'A V pointing <b>downstream</b>, the way it dips.' }[dip] };
		} },
		shore: { controls: [{ id: 'way', name: 'The sea', options: [['up', 'Comes in'], ['down', 'Goes out'], ['both', 'In, then out']] }], show({ way }) {
			const [sand, mud, lime] = LEVELS, beds = { up: [sand, mud, lime], down: [lime, mud, sand], both: [sand, mud, lime, mud, sand] }[way];
			return { figures: [{ beds: { beds } }], words: { up: '<b>Sand, mud, then limestone, going up.</b> The beach moved inland, so deeper water covered this spot.', down: '<b>Limestone, mud, then sand, going up.</b> The beach moved out past this spot.', both: '<b>One whole trip of the sea.</b> The rocks under Saskatchewan do this again and again.' }[way] };
		} },
		hole: { controls: [{ id: 'layer', name: 'Going down', from: 1, to: Saskatchewan.LAYERS.length, step: 1, show: value => Saskatchewan.LAYERS[value - 1].name }], show({ layer }) {
			const one = Saskatchewan.LAYERS[layer - 1];
			return { figures: [{ column: { layers: Saskatchewan.LAYERS, picked: layer - 1, label: 'Under southern Saskatchewan' } }], words: `<b>${one.name}</b> (${one.period}). ${one.made}. ${one.note}` };
		} },
		seep: { controls: [pick('ground', 'Ground', Earth.GROUND), { id: 'slope', name: 'Water table drops', from: 1, to: 50, step: 1, show: unit('m in each km') }], show({ ground, slope }) {
			const all = Earth.GROUND, one = all.find(({ id }) => id === ground), year = Earth.flow(one.ease, slope / 1000, one.pores).speed * Earth.YEAR;
			return { figures: [{ ladder: { label: 'How easily water gets through, in metres a second', rows: all.map(({ name, ease, id }) => ({ name: name === 'Fine or silty sand' ? 'Silty sand' : name, value: ease, picked: id === ground, note: `${Draw.scientific(ease, 1)} metres a second` })) } }], words: `The water moves about <b>${year >= 1000 ? `${say(year / 365.25, 2)} m a day` : year >= 1 ? `${say(year, 2)} m a year` : year >= 0.01 ? `${say(year * 100, 2)} cm a year` : `${say(year * 1000, 2)} mm a year`}</b>. To go 100 m, it takes ${100 / year >= 1e6 ? `${say(100 / year / 1e6, 2)} million years` : 100 / year >= 2 ? `${whole(Number((100 / year).toPrecision(2)))} years` : `${whole(100 / year * 365.25)} days`}. ${one.ease < 1e-8 ? 'This holds water in. It’s a seal, or a liner.' : one.ease > 1e-5 ? 'This makes a good well.' : 'You might get a small well out of it.'}` };
		} },
		traps: { controls: [pick('kind', 'Kind', TRAPS)], show: ({ kind }) => ({ figures: [{ trap: { kind } }], words: TRAPS.find(({ id }) => id === kind).words }) },
	};
})();
