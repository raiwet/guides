// The lessons, in order. Nothing here touches the page.
//   id, title, about     about is the line under its name in the list
//   parts                what's in it, top to bottom: { text }, { heading }, { list } or
//                        { explore, start }: something to play with, from explorers.js
//   check                a question at the end: ask, and choices as [text, isRight, why]
//   practice, tool       the kinds of problem, and the tool, that go with it
const Lessons = (function () {
	const PARTS = [
		{ title: 'The idea', lessons: [
			{ id: 'idea', title: 'What it’s for', about: 'Sorting rock by time, not by type', parts: [
				{ text: 'Walk out from a beach today and you cross sand, then silt, then mud. All three are forming <b>right now</b>. In rock, though, people draw lines around “the sandstone” as if it were one moment. It isn’t. It’s a beach that moved.' },
				{ text: '<b>Sequence stratigraphy</b> sorts rock by <b>what formed together</b>. It looks for surfaces made at about one moment, and treats what’s between them as a package.' },
				{ explore: 'settings', start: { kind: 'wave' } },
				{ text: 'Do that, and you can <b>guess what’s between two holes</b>, and beyond them. It’s used most for oil and gas, but it works for coal, groundwater, uranium in sandstone and storing carbon dioxide too.' },
				{ text: 'It looks hard mostly because of its words. The idea is simple: <b>the sea comes in and goes out, and leaves a pattern</b>.' },
			], check: { ask: 'What does one of the thin lines in the drawing follow?', choices: [['One moment in time, from land to deep water', true, 'It’s the ground’s shape at that moment.'], ['One kind of rock', false, 'It crosses land, beach and mud.'], ['One height above the sea', false, 'It slopes down into deep water.']] }, practice: ['coast'], tool: 'build' },
			{ id: 'room', title: 'Room for sediment', about: 'The sum behind everything', parts: [
				{ text: 'Sediment can only pile up to about <b>sea level</b>. Above that, it washes away. So there has to be <b>room</b>, which geologists call <b>accommodation</b>.' },
				{ text: 'Room is made two ways: <b>the sea rises, or the floor sinks</b>. Sediment uses it up. The coast goes whichever way the sum comes out.' },
				{ explore: 'room', start: { rise: 20, sink: 20, pile: 60 } },
				{ list: ['<b>Sediment wins:</b> the coast moves out. A <b>regression</b>', '<b>Room wins:</b> the coast backs up. A <b>transgression</b>', '<b>Room is lost:</b> the coast is forced out and down. A <b>forced regression</b>'] },
				{ text: 'What matters is the sea next to <b>that spot’s own floor</b>: <b>relative</b> sea level. One coast can be drowning while another is building out, on the same day.' },
			], check: { ask: 'The sea rises slowly, and a big river dumps lots of sand. What does the coast do?', choices: [['Moves out', true, 'There’s more sand than room.'], ['Backs up, because the sea is rising', false, 'Only if the sand can’t keep up.'], ['Stays put', false, 'Only if they match.']] }, practice: ['coast', 'room'], tool: 'room' },
		] },
		{ title: 'The packages', lessons: [
			{ id: 'stacks', title: 'Small packages, and how they stack', about: 'Parasequences', parts: [
				{ text: 'The smallest package is a coast building out once, then being flooded. It gets <b>shallower going up</b>: mud, then silt, then beach sand. Then a sharp jump back to mud. That’s a <b>parasequence</b>, usually a few metres to tens of metres thick.' },
				{ text: 'One tells you little. How a <b>row of them stacks up</b> tells you a lot.' },
				{ explore: 'stacks', start: { kind: 'out' } },
				{ text: 'In one hole, compare the <b>tops</b>. Sandier each time means building out. Muddier each time means stepping back.' },
			], check: { ask: 'Going up a hole, each small cycle has less sand at its top. What was the coast doing?', choices: [['Backing up', true, 'Each one reached less far out.'], ['Building out', false, 'Then each would have more sand.'], ['Staying put', false, 'Then they’d all look alike.']] }, practice: ['stack'], tool: 'build' },
			{ id: 'tracts', title: 'Four parts to each cycle', about: 'Systems tracts', parts: [
				{ text: 'Let the sea go down and up once. Everything that formed in one part of that cycle, from land to deep water, is a <b>systems tract</b>.' },
				{ explore: 'build', start: { step: 18 } },
				{ list: ['<b>Falling stage:</b> the sea drops. Beaches step down and out', '<b>Lowstand:</b> it’s low, and just starting to rise. Sand piles up far out', '<b>Transgressive:</b> it rises fast. The coast backs up', '<b>Highstand:</b> it’s high, and slowing. The coast builds out again'] },
				{ text: 'You <b>don’t need to know what the sea did</b> to use these. Go by how the packages stack: down, out, back, out. The sea is just the usual reason.' },
				{ explore: 'pieces', start: { tract: 'rise' } },
			], check: { ask: 'The packages step back toward the land, one after another. Which tract is it?', choices: [['Transgressive', true, 'Room is being made faster than it’s filled.'], ['Highstand', false, 'There the coast builds out.'], ['Falling stage', false, 'There it steps down and out.']] }, practice: ['tract', 'when', 'order'], tool: 'build' },
			{ id: 'surfaces', title: 'The surfaces between', about: 'What to look for, and what each one means', parts: [
				{ text: 'The packages are only as good as their edges. There are about six kinds, and <b>each forms at its own point in the cycle</b>.' },
				{ explore: 'surfaces', start: { id: 'boundary' } },
				{ text: 'Two do most of the work:' },
				{ list: ['The <b>sequence boundary</b>, where land was worn while the sea was down. Things are missing here', 'The <b>maximum flooding surface</b>, from when the sea was farthest in. It’s the easiest to follow'] },
				{ text: 'Often two or three merge into one. Where the ground was high, waves can plane off the old land surface, so <b>pebbles, a gap and sea mud</b> all sit on one line. Write down what you see, then sort out which it is.' },
			], check: { ask: 'Which surface is best for lining up holes far apart?', choices: [['The maximum flooding surface', true, 'It’s wide, nearly flat, and nearly one moment.'], ['The base of the river sand', false, 'It goes up and down along valleys.'], ['The top of the sand', false, 'It’s a different age in each hole.']] }, practice: ['surface', 'moment'], tool: 'surfaces' },
			{ id: 'time', title: 'Drawing time', about: 'Charts that show what’s missing', parts: [
				{ text: 'A cross-section shows <b>how thick</b> things are. It hides how much time is missing, because a gap has no thickness. So geologists also draw the same thing with <b>time going up the page</b>. It’s called a <b>Wheeler diagram</b>.' },
				{ explore: 'time', start: { by: 'rock' } },
				{ list: ['<b>Blank:</b> nothing kept. Either nothing settled, or it was worn off', '<b>Widest blank near the land:</b> the sequence boundary', '<b>Thin in rock but long in time:</b> the deep mud around the flooding surface'] },
				{ text: 'That last one is a <b>condensed section</b>. A few centimetres can hold a million years. Watch for it in core: black shale, phosphate, piles of tiny fossils, high uranium.' },
			], check: { ask: 'On a time chart, where is the blank part widest?', choices: [['Near the land', true, 'It was out of the water longest.'], ['In deep water', false, 'Mud kept on settling there.'], ['It’s the same all over', false, 'It narrows seaward, until it’s gone.']] }, practice: ['chart'], tool: 'build' },
		] },
		{ title: 'Finding it in real rock', lessons: [
			{ id: 'logs', title: 'Reading it from logs', about: 'Funnels, bells and boxes', parts: [
				{ text: 'The <b>gamma ray</b> log goes left for clean sand and right for mud. So its shape shows how things changed going up.' },
				{ explore: 'shapes', start: { kind: 'funnel' } },
				{ text: 'A row of funnels is a row of parasequences. Watch whether the <b>left ends</b> reach farther each time, or less far.' },
				{ list: ['<b>Highest gamma ray in a thick shale:</b> likely a maximum flooding surface', '<b>Funnel cut off by a box with a sharp base:</b> maybe a sequence boundary', '<b>Funnel with no gradual base:</b> maybe a falling-stage beach'] },
				{ text: 'Shapes only hint. A delta, a beach and a deep-sea fan can all make a funnel. <b>Get core</b> for at least one hole. And feldspar, mica or uranium can make clean sand look muddy.' },
			], check: { ask: 'A log shows three funnels, each reaching farther left than the one below. What is it?', choices: [['A coast building out', true, 'Each cycle ends sandier.'], ['A coast backing up', false, 'Then each would reach less far.'], ['One river', false, 'That’s more like a bell or a box.']] }, practice: ['log'], tool: 'build' },
			{ id: 'drill', title: 'Drill it yourself', about: 'What each hole sees, and doesn’t', parts: [
				{ text: 'Here’s the same coast. Move the hole, and see how different the story looks.' },
				{ explore: 'drill', start: { at: 50 } },
				{ list: ['<b>Near land:</b> most of the time is missing, and what’s left is land on land', '<b>In the middle:</b> the best place. Beaches, mud and sharp jumps', '<b>Far out:</b> mud on mud. It’s all there, but you can hardly see the edges'] },
				{ text: 'So nobody works from one hole. You <b>find the surfaces where they’re clear</b>, then follow them to where they aren’t.' },
			], check: { ask: 'Why is it hard to find a sequence boundary in deep water?', choices: [['Nothing was worn away there', true, 'It’s mud on mud. The surface is real, but it hardly shows.'], ['There’s no rock there', false, 'There’s plenty. It’s mud.'], ['The sea never changed there', false, 'It did. The bottom was too deep to notice.']] }, practice: ['log', 'chart'], tool: 'build' },
			{ id: 'matching', title: 'Matching holes', about: 'The most useful skill here', parts: [
				{ text: 'It’s tempting to join sand to sand. Often it’s <b>wrong</b>. Beach sands lie like shingles on a roof, each sloping out and ending in mud. Join their tops, and you cross from one to the next without knowing it.' },
				{ heading: 'A way that works' },
				{ list: ['<b>Hang the logs</b> on a bentonite or a maximum flooding surface, so it’s flat', '<b>Mark the flooding surfaces</b> in each one. Match those first', '<b>Mark sharp-based sands</b> next. They may cut down through what you’ve matched', '<b>Then</b> fill in the sand between', '<b>Test it:</b> fossils, burrows, pressures, and what each well pumps'] },
				{ text: 'If two wells in “the same sand” have different pressures, they aren’t in the same sand.' },
			], check: { ask: 'What should you match first between two logs?', choices: [['Flooding surfaces and ash beds', true, 'They’re the closest thing to one moment.'], ['The thickest sands', false, 'They may be different shingles.'], ['The deepest beds', false, 'Depth changes with folding and sinking.']] }, practice: ['match'], tool: 'surfaces' },
			{ id: 'seismic', title: 'Seeing it on seismic', about: 'How beds end', parts: [
				{ text: 'This whole way of thinking came from <b>seismic</b>: sound bounced off layers under the sea floor. The bounces follow <b>bedding</b>, which is close to lines of time.' },
				{ explore: 'ends', start: { kind: 'onlap' } },
				{ text: 'Look at <b>where the lines stop</b>, not at the lines themselves. Lots of ends along one line means it’s a surface.' },
				{ list: ['<b>Onlap</b> above and <b>truncation</b> below: a sequence boundary', '<b>Downlap</b> onto a line: a maximum flooding surface'] },
				{ text: 'Seismic can miss anything thinner than about 10 to 20 m, so a bed that seems to end may only have got too thin to see.' },
			], check: { ask: 'Sloping beds end down onto a flat surface. What is that surface likely?', choices: [['A maximum flooding surface', true, 'A coast built out over it afterward.'], ['A sequence boundary', false, 'Look for onlap above, and cut-off beds below.'], ['A fault', false, 'A fault breaks beds. It doesn’t gather their ends like this.']] }, practice: ['ends'], tool: 'surfaces' },
		] },
		{ title: 'Special places', lessons: [
			{ id: 'valleys', title: 'Valleys cut and filled', about: 'Where the best sand hides', parts: [
				{ text: 'When the sea drops far enough, rivers <b>cut down</b> into what used to be sea floor. When it comes back, those valleys fill first.' },
				{ explore: 'valley', start: { step: 3 } },
				{ text: 'So you get river sand, sealed in mud, in a long narrow strip. The hole beside it misses completely. The valley’s edge is a <b>sequence boundary</b>, and so is the thin old soil on the ground between valleys.' },
				{ text: 'On the Prairies, the <b>Viking and Mannville</b> have several of these. Many hold oil or gas.' },
			], check: { ask: 'One well has 20 m of clean sand. Another, 1 km away, has none, only an old soil at that level. What’s likely?', choices: [['A filled valley, with one well in it and one beside it', true, 'The soil and the valley’s base are the same surface.'], ['A log error', false, 'A soil in the second one makes sense of it.'], ['A beach', false, 'Beaches are wider, and they thin out gently.']] }, practice: ['valley'], tool: 'surfaces' },
			{ id: 'lime', title: 'When it’s limestone', about: 'Reefs make their own rules', parts: [
				{ text: 'Sand is brought in from the land. <b>Limestone is made on the spot</b>, by living things in sunlit water. So it acts differently.' },
				{ list: ['<b>Keeps up:</b> reefs grow as fast as the sea rises. They go straight up', '<b>Catches up:</b> the sea gets ahead, then growth fills in. It gets shallower upward', '<b>Gives up:</b> it drowns. Black shale covers it'] },
				{ text: 'Most is made when the sea is <b>high</b> and the shelf is covered. When it’s low, the shelf is bare and rain eats <b>caves</b> in it. Sandy coasts are nearly the reverse.' },
				{ heading: 'And salt' },
				{ text: 'If the sea drops until a basin is nearly cut off, it dries, and <b>salt fills it fast</b>. That’s the Prairie Evaporite: Winnipegosis reefs grew while the sea was high, then salt filled the space between them once it was cut off.' },
			], check: { ask: 'The sea drops below the top of a limestone shelf. What happens on it?', choices: [['Rain dissolves holes in it', true, 'Growth stops, and caves and soils form.'], ['It grows faster', false, 'It’s out of the water.'], ['Rivers cut deep valleys full of sand', false, 'Less likely. Rain soaks in, and there’s often little sand around.']] }, practice: ['lime'] },
			{ id: 'cycles', title: 'What makes the sea go up and down', about: 'Slow, fast, and in between', parts: [
				{ list: ['<b>Tens of millions of years:</b> continents drift, and ridges swell and push water out', '<b>A few million:</b> basins sink faster or slower', '<b>Tens to hundreds of thousands:</b> ice sheets grow and melt. The sea was about 120 m lower 20,000 years ago', '<b>Any time:</b> a delta switches sides, and the old one sinks. No change in the sea needed'] },
				{ heading: 'The orbit’s beat' },
				{ text: 'The Earth wobbles, tilts and changes the shape of its orbit on a schedule. That nudges the climate, which moves ice and water. So some cycles have a <b>steady beat</b>.' },
				{ explore: 'beats', start: { metres: 5, rate: 50 } },
				{ text: 'These sizes are called <b>orders</b>: first is the longest, and fifth the shortest. People don’t agree on exactly where the lines are, so say how long you mean.' },
			], check: { ask: 'Cycles are 4 m thick, and the beds built up at 40 m in a million years. How long is each?', choices: [['About 100,000 years', true, '4 ÷ 40 is a tenth of a million.'], ['About 10,000 years', false, 'Check the zeros: 0.1 million.'], ['About 160 million years', false, 'Divide. Don’t multiply.']] }, practice: ['lasts'], tool: 'beats' },
			{ id: 'names', title: 'Why the books disagree', about: 'Same rock, different names', parts: [
				{ text: 'Everyone sees the same surfaces. They argue about <b>which one should start a new sequence</b>.' },
				{ list: ['<b>Exxon’s way</b> (Vail, Posamentier, Van Wagoner): at the worn land surface, and its match out at sea. The most common', '<b>Galloway’s way:</b> at the maximum flooding surface. The easiest to find', '<b>Transgressive–regressive</b> (Embry, of the Geological Survey of Canada): at the land surface, and where the coast turned around'] },
				{ text: 'Some have three tracts, and put the falling stage in with the highstand or the lowstand. In 2009, a big group of them agreed to <b>name the surfaces first</b>, and let people pick where to start. This guide does that.' },
				{ text: 'So when you read a report, <b>check which way it uses</b>. A “lowstand” in one may be a “falling stage” in another. If you write one, say which you used, and mark the surfaces.' },
			], check: { ask: 'Two reports draw sequences at different places in the same well. What’s the first thing to check?', choices: [['Which surface each one starts a sequence at', true, 'They may agree on everything but that.'], ['Which is newer', false, 'Neither has to be wrong.'], ['Whether the well was logged twice', false, 'That’s rarely it.']] }, practice: ['surface', 'moment'], tool: 'surfaces' },
		] },
		{ title: 'Putting it to work', lessons: [
			{ id: 'oil', title: 'Source, sand and seal', about: 'Where each one tends to be', parts: [
				{ list: ['<b>Source rock:</b> near the maximum flooding surface, where hardly any mud settled', '<b>Reservoir:</b> lowstand sand in valleys and at the shelf’s edge, falling-stage beaches, highstand beaches and deltas', '<b>Seal:</b> transgressive mud', '<b>Coal:</b> behind the coast, while it backs up'] },
				{ explore: 'pieces', start: { tract: 'low' } },
				{ text: 'The best part is that it gives you <b>traps with no fold or fault</b>. Sand pinches out in mud, or fills a valley. Those don’t show on a structure map, so others may have driven past them.' },
				{ text: 'It’s for more than oil. <b>Aquifers</b> are the same sands. For <b>carbon dioxide</b> storage, the seal matters most. And if <b>steam or water</b> isn’t going where it should, there’s often a flooding surface in the way.' },
			], check: { ask: 'You need a wide, reliable seal. Which part do you look for?', choices: [['Transgressive mud', true, 'It covers everything at once.'], ['Falling-stage sand', false, 'That’s a reservoir.'], ['The valley’s fill', false, 'Its mud is patchy.']] }, practice: ['oil'], tool: 'build' },
			{ id: 'big', title: 'The continent’s big six', about: 'Sloss’s sequences, under your feet', parts: [
				{ text: 'In 1963, Laurence Sloss showed that all of North America’s middle has <b>six giant packages</b>, with great worn surfaces between. He named them after Native American peoples and places. This was before “sequence stratigraphy” had a name.' },
				{ explore: 'big', start: { name: 'Kaskaskia' } },
				{ text: 'Saskatchewan has rock from all of them, though the Absaroka is nearly gone. The surface where it should be is the one that <b>traps oil at Weyburn and Steelman</b>.' },
				{ text: 'If you’re on a well in the southeast, you drill back through them: <b>Tejas, Zuni, Kaskaskia, Tippecanoe, Sauk</b>, then the Shield.' },
			], check: { ask: 'In southeast Saskatchewan, red beds sit on worn Mississippian limestone. What’s mostly missing between?', choices: [['The Absaroka', true, 'It was land here for over 100 million years.'], ['The Zuni', false, 'That’s above: Jurassic and Cretaceous.'], ['The Tippecanoe', false, 'That’s far below: Ordovician and Silurian.']] }, practice: ['sloss'], tool: 'big' },
			{ id: 'viking', title: 'A real one: the Viking', about: 'Thin sands with a complicated life', parts: [
				{ text: 'The <b>Viking</b> is about 100 to 106 million years old. It sits between two sea shales, the <b>Joli Fou</b> below and the <b>Westgate</b> above, and it’s only tens of metres thick. It has made oil and gas since the 1920s.' },
				{ text: 'For years people drew it as one sand sheet. Then, in the 1980s and 90s, core showed <b>worn surfaces</b> all through it, with pebbles and sharp burrows on them.' },
				{ list: ['<b>Coarsening-up muddy sands:</b> a coast building out', '<b>Sharp-based sands and pebbles, far out in mud:</b> the sea fell, and beaches formed way out', '<b>Filled valleys</b> with estuary sand: Crystal, in Alberta, is the famous one', '<b>Pebble layers under mud:</b> waves planing the sea floor as the sea came back'] },
				{ text: 'Around <b>Dodsland and Kindersley</b>, the oil is in thin, muddy, burrowed sands. They were too tight to bother with, until horizontal wells and fracturing. The surfaces show which layer to stay in.' },
				{ text: 'If you sit one of these wells, look for the <b>bentonites</b>. They’re thin, soft and pale, they glow under UV, and they’re the best markers you’ll have.' },
			], check: { ask: 'In Viking core, a layer of black pebbles sits between burrowed sand and sea mud. What is it, likely?', choices: [['Where waves planed the sea floor as the sea came in', true, 'A ravinement. It’s what was too heavy to move.'], ['A river bed', false, 'Then you’d expect more sand above it, not sea mud.'], ['A volcanic ash', false, 'That’s soft, pale clay.']] }, practice: ['surface', 'match'], tool: 'surfaces' },
		] },
	];
	const LIST = PARTS.flatMap(({ lessons }) => lessons);
	return { PARTS, LIST, find: id => LIST.find(lesson => lesson.id === id) };
})();
