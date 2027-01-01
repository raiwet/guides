// The lessons, in order. Nothing here touches the page.
//   id, title, about     about is the line under its name in the list
//   parts                what's in it, top to bottom: { text }, { heading }, { list } or
//                        { explore, start }: something to play with, from explorers.js
//   check                a question at the end: ask, and choices as [text, isRight, why]. The right one goes first
//   practice, tool       the kinds of problem, and the tool, that go with it
const Lessons = (function () {
	const PARTS = [
		{ title: 'Overview', lessons: [
			{ id: 'what', title: 'What the basin is', about: 'A wedge of layers on a tilted floor', parts: [
				{ text: 'The <b>Western Canada Sedimentary Basin</b> is the thick pile of layered rock between the Rockies and the Canadian Shield. It’s often shortened to <b>WCSB</b>. Many people write “Western Canadian”.' },
				{ explore: 'slice', start: { at: 340 } },
				{ text: 'It’s shaped like a wedge. Beside the foothills, it’s over <b>5 km thick</b>. Toward the northeast, it thins to <b>nothing</b>, where the Shield comes up.' },
				{ text: 'It covers about 1.4 million km², twice the size of Texas. Over 850,000 oil and gas wells have been drilled into it, so few places on Earth are known so well underground.' },
			], check: { ask: 'Where’s the basin thickest?', choices: [['Beside the foothills of the Rockies', true, 'Over 5 km, and it thins to the northeast.'], ['Beside the Canadian Shield', false, 'That’s where it thins to nothing.'], ['In the middle of Saskatchewan', false, 'It’s about 2 km there.']] }, practice: ['parts'], tool: 'town' },
			{ id: 'halves', title: 'Two basins, one on the other', about: 'Quiet seas, then mountains', parts: [
				{ text: 'The pile has two halves, and nearly everything about it follows from that.' },
				{ list: ['<b>The platform</b> (the lower half, about 510 to 160 million years old): limestone, reefs, salt and shale, left by warm, shallow seas on a quiet edge.', '<b>The foreland</b> (the upper half, about 160 to 56 million years old): mud and sand that washed off new mountains in the west.'] },
				{ explore: 'tale_life', start: { which: 'The foreland' } },
				{ text: 'You can see the change in any deep well. Below the Mannville it’s mostly pale carbonate and salt. Above, it’s mostly grey mud and sand.' },
			], check: { ask: 'A well passes from grey shale and sand into thick limestone and salt. What has it crossed?', choices: [['From the foreland into the platform', true, 'The great gap is between them.'], ['From the platform into the basement', false, 'Basement is granite and gneiss.'], ['From the ice age into the foreland', false, 'Ice left till, near the top.']] }, practice: ['phases'], tool: 'when' },
			{ id: 'bounds', title: 'Where it starts and stops', about: 'Two real edges, and two drawn ones', parts: [
				{ explore: 'set_bounds', start: { which: 'West' } },
				{ text: 'So the basin under Saskatchewan doesn’t stop at the US border or at Alberta. Only the <b>names</b> do. That’s the source of a lot of confusion, and a tool here helps with it.' },
				{ text: 'The Shield edge isn’t a shoreline either. Seas once went well past it. The rock they left has since worn away.' },
			], check: { ask: 'Why does the basin end at the Canadian Shield?', choices: [['Its thin edge has worn away', true, 'Seas once covered much more of the Shield.'], ['The seas never went any farther', false, 'They left scraps far out on the Shield.'], ['A large fault cuts it off', false, 'It thins gradually.']] }, practice: ['parts'] },
			{ id: 'pieces', title: 'The parts of the basin', about: 'Troughs, bowls and arches', parts: [
				{ explore: 'spots', start: { id: 'williston' } },
				{ text: 'Two parts matter most. The <b>Alberta Basin</b> is the deep trough along the mountains. The <b>Williston Basin</b> is a round bowl shared by Saskatchewan, Manitoba, North Dakota and Montana. A low rise separates them.' },
				{ text: 'People use “WCSB” for both together. In the US, the Williston is usually treated as a basin of its own.' },
			], check: { ask: 'Which one is mostly under Saskatchewan, Manitoba and North Dakota?', choices: [['The Williston Basin', true, 'It’s deepest in North Dakota, at about 4.9 km.'], ['The Alberta Basin', false, 'That’s the trough beside the Rockies.'], ['The Liard Basin', false, 'That’s far northwest, near Yukon.']] }, practice: ['parts'] },
			{ id: 'matters', title: 'Why it matters', about: 'Most of Canada’s oil and gas, and a third of the world’s potash', parts: [
				{ text: 'About <b>95% of Canada’s oil</b>, and all the natural gas it sells, comes from this basin (2025 figures from the industry’s association). In 2025, Canada made a record 5.35 million barrels a day.' },
				{ explore: 'products', start: { id: 'potash' } },
				{ text: 'It also holds about a <b>third of the world’s potash supply</b>, much of Canada’s coal, helium, lithium, and the fresh water under many farms. Waste brine and carbon dioxide are stored in it.' },
				{ text: 'These all share the same layers. So one layer’s use can get in the way of another’s. <b>Basin geology is how you work that out.</b>' },
			], check: { ask: 'What share of the world’s potash does Saskatchewan make?', choices: [['About a third', true, 'All from one layer, the Prairie Evaporite.'], ['About 3%', false, 'That’s closer to its share of helium.'], ['Nearly all of it', false, 'Russia, Belarus and China make a lot too.']] }, practice: ['products'], tool: 'products' },
		] },
		{ title: 'The floor', lessons: [
			{ id: 'basement', title: 'What’s under it all', about: 'The Shield, buried', parts: [
				{ text: 'Drill deep enough and you reach granite and gneiss: the <b>basement</b>. It’s the same rock as the Canadian Shield, and it goes on under the plains to the Rockies and beyond.' },
				{ explore: 'set_floors', start: { which: 'Trans-Hudson' } },
				{ text: 'The pieces joined by about 1.8 billion years ago. Then they wore flat for over a billion years. Cambrian sand lies right on that surface, with <b>over a billion years missing</b> between.' },
				{ text: 'The <a href="/guides/trans-hudson/">Trans-Hudson Guide</a> covers the rock under the middle of Saskatchewan.' },
			], check: { ask: 'What’s under the Williston Basin in Saskatchewan?', choices: [['The Trans-Hudson Orogen', true, 'The same belt that comes up around La Ronge and Flin Flon.'], ['Young volcanic rock', false, 'It’s about 1.8 billion years old and more.'], ['Ocean crust', false, 'The basin sits on a continent.']] }, practice: ['parts'] },
			{ id: 'depth', title: 'How deep it is', about: 'Depth and heat under 25 towns', parts: [
				{ explore: 'stack', start: { town: 'Regina' } },
				{ text: 'From Prince Albert to Hinton, the floor drops from about 1 km to over 5.5 km. On average that’s <b>a few metres for each kilometre</b>, far too gentle to see.' },
				{ text: 'But over a long distance it matters. A layer that outcrops in Manitoba can be 2 km down in Alberta. Oil and water feel that slope too.' },
				{ text: 'The depths and temperatures are from a 2021 study of heating towns with the basin’s hot water.' },
			], check: { ask: 'A layer’s top drops 300 m over 100 km. What’s its slope?', choices: [['3 m in each kilometre', true, 'That’s less than a fifth of a degree.'], ['30 m in each kilometre', false, 'That would be 3 km over 100 km.'], ['3 degrees', false, 'Three degrees is over 50 m in each kilometre.']] }, practice: ['depths'], tool: 'town' },
			{ id: 'arches', title: 'Arches and old hills', about: 'The floor was never flat', parts: [
				{ text: 'Some parts of the floor stayed high while seas came and went. Layers <b>thin over them, or are missing</b>. Others stayed low and got more.' },
				{ explore: 'spots', start: { id: 'peace' } },
				{ text: 'The Peace River Arch is the strangest. It was a mountainous island of granite for 150 million years. Then it <b>sank</b>, and became a low spot that filled with thick sand and limestone.' },
				{ text: 'Sand that washed off these islands is called <b>Granite Wash</b>. It’s oil-bearing in places.' },
			], check: { ask: 'A layer is 80 m thick on both sides of an arch, and 10 m on top. What’s the simplest reason?', choices: [['The arch was high while the layer formed, or was worn down after', true, 'You’d look at the layer’s top and base to tell which.'], ['The arch rose last week', false, 'That wouldn’t change the thickness.'], ['The logs must be wrong', false, 'It’s a common pattern.']] }, practice: ['parts'] },
			{ id: 'faults', title: 'Old faults that still matter', about: 'Weak lines in the basement', parts: [
				{ text: 'The basement is full of old faults. Most haven’t moved much in a billion years, but they’ve nudged the basin over and over.' },
				{ list: ['<b>Rivers and shores</b> lined up along them.', '<b>Reefs</b> often grew on their high sides.', '<b>Hot fluids</b> came up them and turned limestone to dolomite, and left ore.', '<b>Salt</b> dissolved along them.', '<b>Earthquakes</b> start on them, if pressure reaches them.'] },
				{ text: 'The movements are small: tens of metres, usually, which seismic can only just see. It’s easy to draw too many. Ask for more than one line of evidence.' },
			], check: { ask: 'A straight line of reefs, a magnetic edge and a row of salt collapses all lie along one trend. What’s the best guess?', choices: [['An old basement fault below', true, 'Three separate clues agree.'], ['A coincidence', false, 'One might be. Three are less likely.'], ['An ice-age river', false, 'That wouldn’t guide Devonian reefs.']] }, practice: ['phases'] },
			{ id: 'older', title: 'The basins underneath', about: 'Athabasca, Belt-Purcell and Windermere', parts: [
				{ text: 'Some basins were old before this one began.' },
				{ list: ['<b>Athabasca Basin</b> (about 1.7 billion years): river sand in northern Saskatchewan, with uranium at its base. The WCSB’s layers once covered at least part of it.', '<b>Belt-Purcell Basin</b> (about 1.5 to 1.4 billion years): up to 18 km of mud, in southeast BC and Montana. It holds the Sullivan lead-zinc ore.', '<b>Windermere</b> (about 720 to 540 million years): sand and mud from the rifting that made the west coast.'] },
				{ text: 'People leave these out of the WCSB, because long gaps separate them. But worn-down Belt rock made much of the <b>sand</b> that came later.' },
			], check: { ask: 'Is the Athabasca Basin part of the WCSB?', choices: [['No, it’s over a billion years older', true, 'It’s a separate basin, now at the surface north of the WCSB’s edge.'], ['Yes, it’s the northern part', false, 'They overlap on a map, but not in time.'], ['Yes, it’s the WCSB’s source rock', false, 'It has no oil source to speak of.']] }, practice: ['phases'] },
		] },
		{ title: 'The platform: 510 to 160 million years ago', lessons: [
			{ id: 'rift', title: 'How it began', about: 'A continent splits, and its edge sinks', parts: [
				{ text: 'About 720 to 540 million years ago, a supercontinent broke up. Something moved away from our west coast. Nobody’s sure what: Australia, Antarctica, Siberia and South China have all been suggested.' },
				{ text: 'The torn edge was hot and thin. As it <b>cooled, it sank</b>, slowly, for 200 million years. That’s a <b>passive margin</b>, like the Atlantic coast now.' },
				{ explore: 'sinking', start: { town: 'Calgary' } },
				{ text: 'The plains were inland from that edge, so they sank less. The thickest Cambrian rock is in the mountains, at Lake Louise and Yoho.' },
			], check: { ask: 'Why did the edge keep sinking after the rift was over?', choices: [['It was cooling, and cold rock is denser', true, 'The same thing is happening off Nova Scotia.'], ['Mountains were pressing on it', false, 'They came 350 million years later.'], ['The sea was wearing it away', false, 'It was being buried.']] }, practice: ['phases'], tool: 'when' },
			{ id: 'cambrian', title: 'The first sea', about: 'Basal sandstone and Deadwood', parts: [
				{ explore: 'scenes', start: { which: 0 } },
				{ text: 'Around 510 million years ago, the sea started across the plains. Its beach moved east for over 20 million years, leaving a sheet of sand that’s <b>younger in the east</b> than in the west.' },
				{ text: 'That sheet has many names: Basal Cambrian Sandstone in Alberta, the base of the <b>Deadwood</b> in Saskatchewan. It lies on the basement, far below fresh water, under good seals. So it’s where <b>carbon dioxide and waste brine</b> go, and where helium and hot water come from.' },
			], check: { ask: 'Why is the basal sand younger in the east?', choices: [['The shore took millions of years to get there', true, 'One layer of rock, but not one moment.'], ['It was dated wrong', false, 'Fossils show the same thing.'], ['Rivers moved it there later', false, 'Most of it’s beach and shelf sand.']] }, practice: ['phases', 'products'], tool: 'layers' },
			{ id: 'ordovician', title: 'The Williston begins', about: 'Winnipeg sand, Red River and Interlake', parts: [
				{ explore: 'scenes', start: { which: 1 } },
				{ text: 'By about 455 million years ago, the Williston area was sinking faster than what’s around it. Clean <b>Winnipeg</b> sand came first, then burrowed limestone of the <b>Red River</b>.' },
				{ text: 'You may have seen it. <b>Tyndall Stone</b>, from Garson in Manitoba, is Red River limestone. It’s in the Legislative Building in Regina, and in Parliament’s Centre Block.' },
				{ text: 'Silurian <b>Interlake</b> dolomite ends the run. Then the sea left for about 20 million years, and wore the older rock back. That’s the <b>sub-Elk Point</b> gap, second only to the one under the Mannville.' },
			], check: { ask: 'Tyndall Stone’s mottled look comes from…', choices: [['Burrows, later turned to dolomite', true, 'Animals dug through the lime mud.'], ['Heat from buried granite', false, 'It was never very hot.'], ['Modern weathering', false, 'It goes all the way through.']] }, practice: ['phases'] },
			{ id: 'salt', title: 'The salt sea', about: 'Elk Point Group and the Prairie Evaporite', parts: [
				{ explore: 'scenes', start: { which: 2 } },
				{ text: 'In the Middle Devonian, a long arm of the sea reached from the Northwest Territories to North Dakota. First, reefs grew in it: the <b>Winnipegosis</b> and <b>Keg River</b>.' },
				{ text: 'Then a reef barrier in the north cut it off. Saskatchewan was near the equator, and hot. Water evaporated faster than it came in, and <b>up to 200 m of salt</b> built up.' },
				{ text: 'It takes far more than one sea to make that much. Drying 1 km of seawater leaves only about 15 m of salt. So seawater must have <b>kept leaking in</b>, over and over.' },
			], check: { ask: 'How do we know the sea didn’t just dry up once?', choices: [['There’s far too much salt for that', true, 'One kilometre of seawater leaves about 15 m.'], ['There are fish in the salt', false, 'Nothing lived in that brine.'], ['The salt’s too pure', false, 'That doesn’t tell you how many times it filled.']] }, practice: ['phases'] },
			{ id: 'potashbeds', title: 'The last brine: potash', about: 'Four beds near the top of the salt', parts: [
				{ text: 'As brine dries, minerals come out in order: <b>gypsum, then salt, then potassium salts</b>. Potash needs nearly all the water gone. So it’s rare, and it’s at the top.' },
				{ list: ['<b>Patience Lake:</b> the highest bed, mined around Saskatoon', '<b>Belle Plaine:</b> just below', '<b>White Bear:</b> thin', '<b>Esterhazy:</b> the lowest, mined in the east'] },
				{ explore: 'spots', start: { id: 'potash' } },
				{ text: 'The layers tilt southwest, so the same bed is about 1 km down near Saskatoon and Esterhazy, and over 2 km near the border. Past about 1.1 km, mines <b>dissolve</b> it with hot water instead of sending people down.' },
			], check: { ask: 'Why is potash at the top of the salt?', choices: [['It’s the last thing to come out of drying brine', true, 'Only the most concentrated brine makes it.'], ['It’s lighter and floated up', false, 'It formed there.'], ['Groundwater carried it in later', false, 'Some was moved around, but it formed with the salt.']] }, practice: ['products'], tool: 'products' },
			{ id: 'reefs', title: 'Reef time', about: 'Swan Hills, Leduc and the mud between', parts: [
				{ explore: 'scenes', start: { which: 3 } },
				{ text: 'The sea came back deeper. On high parts of the shelf, sponges called <b>stromatoporoids</b>, with corals, built reefs hundreds of metres high. Dark mud, the <b>Duvernay</b> and <b>Ireton</b>, gathered between.' },
				{ explore: 'reef', start: { step: 2 } },
				{ text: 'That made a perfect oil system: <b>source rock, reservoir and seal side by side</b>. Later, hot brine turned many reefs to dolomite, with larger holes.' },
				{ text: 'Saskatchewan was the shallow, salty back of this shelf. So it got cycles of limestone and anhydrite instead, the <b>Duperow</b>. It’s the lithium target now.' },
			], check: { ask: 'The Leduc reefs and the Duperow are about the same age. Why are they so different?', choices: [['Open shelf edge in Alberta, and shallow, salty water in Saskatchewan', true, 'The same sea, in two settings.'], ['One is much older', false, 'Both are Late Devonian, Frasnian.'], ['One came from the mountains', false, 'There weren’t any yet.']] }, practice: ['names'], tool: 'names' },
			{ id: 'crisis', title: 'The end of the reefs', about: 'Extinctions, and black shale', parts: [
				{ text: 'About 372 million years ago, most reef builders died out. The <b>Wabamun</b> that follows is a broad limestone with hardly a reef in it.' },
				{ text: 'At the end of the Devonian, 359 million years ago, there was another crisis. A thin black shale spread over the whole basin. It’s the <b>Exshaw</b> in Alberta and the <b>Bakken</b> in Saskatchewan.' },
				{ explore: 'set_sources', start: { which: 'Exshaw and Bakken' } },
				{ text: 'The Bakken’s lower shale is Devonian and its upper shale is Carboniferous. So <b>the boundary’s inside the formation</b>.' },
			], check: { ask: 'What’s the Exshaw’s match in Saskatchewan?', choices: [['The Bakken', true, 'The same black shale, under two names.'], ['The Duperow', false, 'That’s from reef time, over 10 million years before.'], ['The Joli Fou', false, 'That’s Cretaceous.']] }, practice: ['names'], tool: 'names' },
			{ id: 'mississippian', title: 'The limestone sea', about: 'Rundle and Madison', parts: [
				{ explore: 'scenes', start: { which: 4 } },
				{ text: 'For 30 million years, clear water covered the south. Sea lilies, or <b>crinoids</b>, grew like meadows, and their broken stems made thick limestone.' },
				{ text: 'In the Rockies, it’s the <b>Rundle Group</b>: the grey cliff on Mount Rundle, above Banff. In Saskatchewan, it’s the <b>Madison Group</b>, which holds most of the southeast’s oil.' },
				{ text: 'Small mountains, from the <b>Antler</b> orogeny, had risen off the west coast by then. They added some mud, and a hint of what was coming.' },
			], check: { ask: 'What made most of the Rundle and Madison limestone?', choices: [['Broken sea lilies and other shells', true, 'Crinoid pieces are easy to spot in core.'], ['Reefs as large as the Leduc’s', false, 'Those builders were gone.'], ['Mud off the Rockies', false, 'The Rockies weren’t there.']] }, practice: ['names', 'phases'] },
			{ id: 'quiet', title: 'The long gap', about: 'Little rock for 150 million years', parts: [
				{ text: 'After about 330 million years ago, most of the plains stood above the sea. <b>Saskatchewan has almost nothing</b> from the Late Carboniferous, Permian or Early Triassic.' },
				{ text: 'Rock from then does exist in northeast BC, in the sunken Peace River area, and in the mountains. So the gap is a place as much as a time.' },
				{ explore: 'gap', start: { under: 'madison' } },
				{ text: 'The red <b>Watrous</b> mud covered the worn land in Saskatchewan. It’s hard to date, because almost nothing lived in it. Most people call it Triassic to Early Jurassic.' },
			], check: { ask: 'Why does the red Watrous matter to oil companies?', choices: [['It seals the cut-off edges of the Mississippian', true, 'Weyburn’s oil is trapped against it.'], ['It’s a rich source rock', false, 'Red means the plankton rusted away.'], ['It’s full of oil', false, 'It’s tight mud and anhydrite.']] }, practice: ['gaps'], tool: 'gap' },
			{ id: 'triassic', title: 'The Montney', about: 'Silt on the edge of Pangaea', parts: [
				{ explore: 'scenes', start: { which: 5 } },
				{ text: 'Just after the largest extinction ever, silt blew and washed off a dry continent into the sea in the northwest. It piled up 100 to 300 m thick, and it’s very fine-grained and even.' },
				{ text: 'For decades, companies drilled through it. Long horizontal wells and fracturing changed that after about 2005. In 2024, the Montney made <b>45% of Canada’s natural gas</b>.' },
				{ text: 'It’s often called shale gas. It’s really a <b>siltstone</b>, so “tight gas” is better.' },
			], check: { ask: 'What kind of rock is the Montney, mostly?', choices: [['Siltstone', true, 'Finer than sand, coarser than clay.'], ['Black shale', false, 'People say so, but it’s coarser.'], ['Reef limestone', false, 'Reefs were nearly gone after the extinction.']] }, practice: ['products'], tool: 'layers' },
			{ id: 'jurassic', title: 'The last quiet sea', about: 'Shaunavon, Fernie, and a new source of sand', parts: [
				{ explore: 'scenes', start: { which: 6 } },
				{ text: 'In the Middle Jurassic, a shallow sea left limestone and sand in southern Saskatchewan: the <b>Gravelbourg</b>, <b>Shaunavon</b> and <b>Vanguard</b>. In Alberta, dark <b>Fernie</b> mud gathered.' },
				{ text: 'Then something changed. For 350 million years, sand had come <b>from the east</b>, off the Shield. In the Late Jurassic, it started coming <b>from the west</b>.' },
				{ text: 'That’s how you see mountains begin, if all you have is the basin. Zircon ages and grain types both show the switch.' },
			], check: { ask: 'What’s the clearest sign in the basin that mountains had risen in the west?', choices: [['Sand started to arrive from the west', true, 'Before that, it came from the Shield.'], ['The limestone got thicker', false, 'Limestone nearly stopped.'], ['The salt dissolved', false, 'That depends on water, and has happened many times.']] }, practice: ['phases'], tool: 'when' },
		] },
		{ title: 'The foreland: 160 to 56 million years ago', lessons: [
			{ id: 'collision', title: 'Why everything changed', about: 'BC arrives', parts: [
				{ text: 'About 200 million years ago, the Atlantic began to open, and North America moved west. It ran into island chains and slabs of sea floor. These <b>terranes</b> now make up most of BC.' },
				{ text: 'The old edge of the continent was squeezed. Its layers broke, and <b>slid up over each other to the east</b> in sheets. In the south, it was shortened by about 170 km.' },
				{ explore: 'tale_pulses', start: { which: 'Kootenay' } },
				{ text: 'The <a href="/guides/tectonics/">Tectonics Guide</a> covers how mountain belts like this work.' },
			], check: { ask: 'What are the front ranges of the Rockies made of?', choices: [['The basin’s own older layers, stacked up', true, 'The same Cambrian to Mississippian rock as under the plains.'], ['Rock from island chains', false, 'That’s farther west, in BC’s interior and coast.'], ['Lava from the collision', false, 'There’s hardly any.']] }, practice: ['phases'] },
			{ id: 'flexure', title: 'How mountains bend a plate', about: 'The foreland, and how wide it is', parts: [
				{ text: 'A thrust sheet is a few kilometres of rock. Stack several, and the plate <b>sags under the weight</b>, and for a long way in front of it.' },
				{ explore: 'flex', start: { stiff: 50 } },
				{ text: 'The trough fills with what wears off the mountains. That adds weight, so it sinks more. On the far side, the plate flexes up a little. That’s the <b>forebulge</b>.' },
				{ text: 'The plate under Alberta is old, cold and stiff. That’s one reason the basin is <b>wide and gentle</b>. Real plates differ from place to place, so this drawing is only a start.' },
			], check: { ask: 'The same mountains sit on a weaker plate. What’s the basin like?', choices: [['Narrower and deeper', true, 'The bend stays close to the load.'], ['Wider and shallower', false, 'That’s a stiffer plate.'], ['The same', false, 'Stiffness sets the shape.']] }, practice: ['bending'] },
			{ id: 'kootenay', title: 'The first wedge', about: 'Kootenay coal, and the gap after it', parts: [
				{ text: 'The first foreland sand is the <b>Kootenay Group</b>, 149 to about 133 million years old. Its swamps became the steelmaking coal of the Elk Valley.' },
				{ text: 'You won’t find it under Calgary. After it formed, the basin <b>rose and was worn down</b> for over 10 million years. Only the thick western part survived.' },
				{ explore: 'wedges', start: { at: 140 } },
				{ text: 'Why would a foreland rise? When thrusting pauses, mountains wear down and the load gets lighter. The plate <b>rebounds</b>, and erosion spreads into the basin.' },
			], check: { ask: 'Why might a foreland basin be eroded while the mountains beside it still stand?', choices: [['The load got lighter, so the plate came back up', true, 'Wearing the mountains down does that.'], ['The sea rose', false, 'That brings more deposits, not fewer.'], ['The plate got colder', false, 'That happens far too slowly.']] }, practice: ['phases'] },
			{ id: 'greatgap', title: 'The sub-Mannville unconformity', about: 'The most important surface in the basin', parts: [
				{ text: 'The worn land under the Mannville cuts across <b>every older layer</b>. In the west, it’s on Jurassic rock. Go east, and it’s on Mississippian, then Devonian, then in places Ordovician.' },
				{ explore: 'subcrop', start: { at: 40 } },
				{ text: 'The platform had been <b>tilted west</b> by the first bending. Erosion planed it off. So older rock came up to the surface in the east.' },
				{ list: ['<b>Traps:</b> cut-off edges of reservoir, sealed from above', '<b>A highway:</b> oil from many layers met here and moved east', '<b>A landscape:</b> with hills, valleys and sinkholes, over 100 m high in places'] },
			], check: { ask: 'You’re drilling in eastern Alberta. Under the Mannville, what’s most likely?', choices: [['Devonian carbonate', true, 'Older rock meets the gap as you go east.'], ['Jurassic shale', false, 'That’s kept in the west and south.'], ['Triassic siltstone', false, 'That’s in the northwest.']] }, practice: ['gaps'], tool: 'gap' },
			{ id: 'mannville', title: 'The Mannville', about: 'Rivers, then a northern sea', parts: [
				{ explore: 'scenes', start: { which: 7 } },
				{ text: 'Rivers filled the valleys first, then spread over the hills. They ran <b>north</b>, along the basin, to a sea that was coming down from the Arctic.' },
				{ text: 'One huge river system drained much of the continent. Zircons in the <b>McMurray</b> sand seem to have come from as far as the Appalachians. Some geologists compare it with the Mississippi.' },
				{ text: 'As the sea moved south, the valleys became estuaries, then shorelines. So the Mannville changes from <b>river to sea and back</b>, and it’s hard to match from well to well.' },
			], check: { ask: 'Why is the Mannville so hard to correlate?', choices: [['Its rivers, estuaries and shores kept shifting', true, 'A sand can be there in one well, and gone in the next.'], ['It was folded', false, 'It’s nearly flat on the plains.'], ['It has no sand', false, 'It has plenty. That’s the trouble.']] }, practice: ['names'], tool: 'names' },
			{ id: 'seaway', title: 'The seaway', about: 'Joli Fou, Viking, and the Colorado mud', parts: [
				{ explore: 'scenes', start: { which: 8 } },
				{ text: 'The northern sea met one from the Gulf of Mexico. Around 103 million years ago, and for most of the next 30 million, a seaway cut North America in two.' },
				{ text: 'It left <b>grey mud</b>, the Colorado Group: about 100 m in the east, and over 1,500 m in the northwest. It’s the basin’s great seal.' },
				{ text: 'Now and then sand got out into it: the <b>Viking</b>, <b>Dunvegan</b> and <b>Cardium</b>. They’re thin, and they hold a lot of oil, because there’s mud all around.' },
			], check: { ask: 'Why are thin sands like the Cardium such good traps?', choices: [['They pinch out into mud that seals them', true, 'No fold is needed.'], ['They’re the thickest sands in the basin', false, 'They’re often only a few metres.'], ['They’re next to the basement', false, 'They’re in the upper part.']] }, practice: ['names'], tool: 'layers' },
			{ id: 'markers', title: 'Markers', about: 'Fish Scales, white specks and bentonite', parts: [
				{ text: 'In hundreds of metres of grey mud, geologists need signposts.' },
				{ list: ['<b>Fish Scales:</b> a layer full of fish bits, which reads high on gamma ray. It’s near the boundary between Lower and Upper Cretaceous.', '<b>Second White Specks:</b> dark mud, with pale dots of plankton waste. It’s from a time when much of the world’s sea floor ran short of oxygen.', '<b>Bentonite:</b> volcanic ash turned to clay. It fell in days, so it marks <b>one moment</b>, and its zircons can be dated.'] },
				{ text: 'Markers are the best way to check a pick. If the distance from a marker to your sand suddenly changes, something’s missing, repeated or wrong.' },
			], check: { ask: 'Which marks the same moment everywhere?', choices: [['A bentonite', true, 'Ash falls everywhere within days or weeks.'], ['The base of a sandstone', false, 'Shores move, so it differs in age.'], ['The top of a formation', false, 'It’s often worn, or changes age from place to place.']] }, practice: ['layers'], tool: 'layers' },
			{ id: 'belly', title: 'Sand against sea', about: 'Milk River, Belly River and Bearpaw', parts: [
				{ explore: 'wedges', start: { at: 77 } },
				{ text: 'For the last 30 million years, land and sea took turns. Each sheet of sand <b>thins east</b>, and each tongue of mud <b>thins west</b>.' },
				{ text: 'The <b>Belly River</b> sand reached western Saskatchewan. In the US, and in Saskatchewan’s older reports, it’s the <b>Judith River</b>. Dinosaur Provincial Park is cut into it.' },
				{ text: 'Then the <b>Bearpaw</b> sea flooded back. Its swelling clay is why slopes slide along the South Saskatchewan River, and why Gardiner Dam had to be built so wide.' },
			], check: { ask: 'In eastern Saskatchewan and Manitoba, there’s no Belly River sand. What’s there instead?', choices: [['Sea mud of the same age', true, 'The shore never got that far. It’s the Pierre Shale.'], ['Nothing. It was worn off', false, 'The same time is there, as mud.'], ['Salt', false, 'That’s far older.']] }, practice: ['names'], tool: 'names' },
			{ id: 'lastsea', title: 'The end of the sea', about: 'Horseshoe Canyon to Frenchman', parts: [
				{ explore: 'scenes', start: { which: 10 } },
				{ text: 'About 71 million years ago, the sea left for the last time. Deltas and swamps followed it out: the <b>Horseshoe Canyon</b> in Alberta, and the <b>Eastend</b> and <b>Whitemud</b> in Saskatchewan.' },
				{ text: 'The <b>Frenchman</b> is the last layer with dinosaurs. Right above it, in the valleys near Eastend and Rockglen, is a thin clay with <b>iridium</b> from the asteroid, 66 million years ago.' },
				{ text: 'Coal often sits just on top of it. So “the coal above the last dinosaur” is a good first guess for the boundary.' },
			], check: { ask: 'Which Saskatchewan formation has the last dinosaurs?', choices: [['The Frenchman', true, 'Scotty is from it.'], ['The Ravenscrag', false, 'That’s just after them.'], ['The Bearpaw', false, 'That’s sea mud, from a few million years before.']] }, practice: ['names'] },
			{ id: 'paleocene', title: 'The last wedge', about: 'Paskapoo and Ravenscrag', parts: [
				{ explore: 'scenes', start: { which: 11 } },
				{ text: 'After the dinosaurs, the mountains shed their last great load. The <b>Paskapoo</b> is over 800 m thick near the foothills, and it once was much thicker.' },
				{ text: 'In Saskatchewan, it’s the <b>Ravenscrag</b>, with the lignite that Estevan and Coronach burn for power.' },
				{ text: 'Around 56 million years ago, the squeezing stopped, and the basin stopped sinking. The pile was as thick as it ever got.' },
			], check: { ask: 'When was the basin at its thickest?', choices: [['About 56 to 60 million years ago', true, 'Just before erosion took over.'], ['Today', false, 'A kilometre or more has been lost in the west.'], ['About 385 million years ago', false, 'The foreland hadn’t even started.']] }, practice: ['rates'], tool: 'when' },
		] },
		{ title: 'Since then', lessons: [
			{ id: 'foothills', title: 'The edge of the mountains', about: 'Where the basin’s folded', parts: [
				{ text: 'The foothills are the basin too, only crumpled. Thrust faults climb through strong limestone and run flat along weak shale, and sheets pile up.' },
				{ text: 'At the front, the last thrust wedges <b>underneath</b> the plains’ layers and lifts them. That’s the <b>triangle zone</b>. West of Calgary, it’s why the youngest beds tilt up toward the mountains, then suddenly flip.' },
				{ text: 'Turner Valley’s oil is in a thrust sheet of Mississippian limestone. The same rock lies flat, a few kilometres deeper, just below.' },
			], check: { ask: 'A foothills well passes through the same Mississippian limestone twice. Why?', choices: [['A thrust fault stacked it', true, 'Older rock is on younger.'], ['It formed twice', false, 'The fossils would differ.'], ['The well curved up', false, 'Possible, but a thrust is the usual reason here.']] }, practice: ['phases'] },
			{ id: 'erosion', title: 'What’s been worn away', about: 'A kilometre or more, gone', parts: [
				{ text: 'Since about 56 million years ago, the basin has been <b>losing</b> rock. Near Fort Macleod, about 1.9 km is gone. In the mountains, over 4 km in places. In eastern Saskatchewan, much less.' },
				{ explore: 'rank', start: { top: 0.4, gradient: 0.35 } },
				{ text: 'How can you measure what isn’t there? Heat changes plant bits, and they don’t change back. <b>Vitrinite reflectance</b> climbs with depth in a steady way. Run the trend up past the ground, until it meets the value of fresh peat, about 0.2%.' },
				{ text: 'Squeezed shale and tiny tracks in apatite give other answers. They’re often hundreds of metres apart, so use more than one.' },
			], check: { ask: 'Coal at surface has a reflectance of 0.5%. Fresh peat has about 0.2%. What does that tell you?', choices: [['It was once buried much deeper', true, 'Coal doesn’t reach 0.5% at the surface.'], ['It’s very young', false, 'Young coal would be lower.'], ['It burned', false, 'That’s possible in places, but burial’s the usual cause.']] }, practice: ['eroding'], tool: 'eroded' },
			{ id: 'gravels', title: 'Gravel on the hilltops', about: 'The Cypress Hills, upside down', parts: [
				{ explore: 'scenes', start: { which: 12 } },
				{ text: 'The Cypress Hills are capped with river gravel from the Rockies. Rivers run in <b>valleys</b>, so how did it get on top?' },
				{ text: 'The gravel was tougher than the mud around it. As everything else wore down, the old valley floor was left as a <b>hill</b>. That’s called inverted relief.' },
				{ text: 'So the hilltop is a piece of an old landscape. It’s over 400 m above the plains around it, which is how much has gone there <b>since</b> the gravel. Wood Mountain and the Hand Hills have younger ones.' },
			], check: { ask: 'What do hilltop gravels tell you about the land around them?', choices: [['It used to be at least that high', true, 'Rivers flowed there.'], ['It was pushed up by a fault', false, 'The layers beneath are nearly flat.'], ['Glaciers put the gravel there', false, 'It’s far older, with mammal fossils.']] }, practice: ['eroding'] },
			{ id: 'iceage', title: 'Ice on the basin', about: 'Till, valleys and pushed water', parts: [
				{ text: 'Ice 2 km thick crossed the basin many times. It scraped off soft Cretaceous mud, and left till over 100 m thick in places. It filled old river valleys, which are now some of the best <b>aquifers</b>.' },
				{ text: 'It did two things deep down as well:' },
				{ list: ['<b>It pushed the basin down</b>, and the ground is still coming back up.', '<b>It forced meltwater into the edge.</b> Fresh, ice-age water has been found over 1 km down in the Williston Basin.'] },
				{ explore: 'flows', start: { kind: 'ice' } },
				{ text: 'The <a href="/guides/glacial/">Glacial</a> and <a href="/guides/geomorphology/">Geomorphology</a> guides have the rest.' },
			], check: { ask: 'How did fresh water get deep into salty Devonian rock in Manitoba?', choices: [['Ice sheets pushed meltwater in from the edge', true, 'Its isotopes match ice-age water.'], ['It’s rain from last year', false, 'It’s far too deep and too slow.'], ['It was always fresh', false, 'The brine around it says otherwise.']] }, practice: ['waters'] },
			{ id: 'odd', title: 'Things that came through', about: 'Kimberlites, dykes and impacts', parts: [
				{ list: ['<b>Kimberlites:</b> at Fort à la Corne, east of Prince Albert, they erupted into the seaway about 100 million years ago. They carry small diamonds.', '<b>Sweet Grass Hills:</b> magma pushed up on the Montana border about 50 to 54 million years ago, with thin dykes in southern Alberta.', '<b>Crowsnest Volcanics:</b> about 100 million years old, and some of the only lava in the basin.', '<b>Impacts:</b> Steen River in northern Alberta is a buried crater about 25 km across. Viewfield, near Stoughton, is small, and holds oil. It’s probably an impact too.'] },
				{ text: 'They’re rare. But each one breaks layers that should be flat, so a well beside one can look all wrong.' },
			], check: { ask: 'In flat country, one well finds broken, repeated and missing layers in a circle 2.5 km wide. What’s worth considering?', choices: [['A buried impact or a collapse', true, 'Look for shocked quartz, or missing salt.'], ['A thrust belt', false, 'Those are long, and far to the west.'], ['A reef', false, 'Reefs don’t break the layers under them.']] }, practice: ['phases'] },
		] },
		{ title: 'Salt and what it does', lessons: [
			{ id: 'dissolving', title: 'Where the salt’s gone', about: 'Dissolution edges, and collapse', parts: [
				{ text: 'The Prairie Evaporite once reached farther than it does now. Around its edge, and in holes inside it, fresh water has <b>dissolved it</b>. Everything above then sagged or broke.' },
				{ explore: 'collapse', start: { salt: 150, gone: 60, late: 'before' } },
				{ text: 'The layers above keep the date. If a layer is <b>thick</b> over the hole, the low spot was there first. If it’s bent, but the same thickness, the salt went later.' },
				{ text: 'At Hummingbird, in southern Saskatchewan, salt went in two stages. The thick fill from the first was left as a <b>high</b> by the second. It trapped oil.' },
			], check: { ask: 'A Mississippian bed is 40 m thicker in one spot. The Mannville above is flat. When did the salt below dissolve?', choices: [['While the Mississippian bed was forming', true, 'The bed filled the hole as it sank.'], ['After the Mannville', false, 'Then the Mannville would be bent too.'], ['Before the salt formed', false, 'There was nothing to dissolve.']] }, practice: ['collapse'] },
			{ id: 'saltrisk', title: 'Living with salt', about: 'Sinkholes, mines and caverns', parts: [
				{ text: 'Saltwater springs along Lake Winnipegosis, and sinkholes in Wood Buffalo National Park, show that salt and gypsum are <b>still dissolving</b>.' },
				{ list: ['<b>Potash mines:</b> the danger is water from the Dawson Bay, Souris River or Mannville finding a way down. The Patience Lake mine flooded in 1987, and now it’s mined by solution.', '<b>Wells:</b> fresh mud washes out the hole. Drillers use salt-saturated mud.', '<b>Caverns:</b> washed out on purpose, to store natural gas, propane and waste.'] },
				{ text: 'Salt also <b>flows</b>, slowly. In a mine 1 km down, rooms close by centimetres a year.' },
			], check: { ask: 'What’s the worst thing that can reach an underground potash mine?', choices: [['Fresh or weak brine from above', true, 'It dissolves its own way in, and the leak grows.'], ['Dry methane', false, 'It’s a hazard, but it won’t dissolve the mine.'], ['More salt', false, 'That’s what’s holding it up.']] }, practice: ['collapse'] },
		] },
		{ title: 'Heat and water', lessons: [
			{ id: 'heat', title: 'How warm it is', about: '25 to 40 °C for each kilometre', parts: [
				{ explore: 'warmth', start: { depth: 2200, gradient: 27 } },
				{ text: 'The basin isn’t equally warm. In southern Alberta it’s about 25 °C for each kilometre. Near Estevan it’s about 35, and around Fort Nelson it’s 38 or more.' },
				{ list: ['<b>The basement</b> makes heat, from uranium, thorium and potassium. Some of it makes more.', '<b>Shale</b> is a blanket. It slows heat leaving, so rock under it is warmer.', '<b>Salt</b> carries heat well. Rock under it’s cooler than you’d expect.'] },
				{ text: 'A single number hides all that. The gradient is steep in shale and gentle in salt, in the same well.' },
			], check: { ask: 'Ground is 5 °C. At 2 km, it’s 65 °C. What’s the gradient?', choices: [['30 °C for each kilometre', true, '60 °C over 2 km.'], ['32.5 °C for each kilometre', false, 'Take off the 5 °C at the surface first.'], ['60 °C for each kilometre', false, 'That’s the total rise.']] }, practice: ['warming'], tool: 'town' },
			{ id: 'pressure', title: 'Pressure, and water levels', about: 'Normal, under and over', parts: [
				{ text: 'Fresh water weighs 9.8 kPa for each metre of depth. If a layer’s pressure matches that, water from it would rise <b>to the surface</b>. Here, it often doesn’t.' },
				{ explore: 'level', start: { pressure: 8 } },
				{ text: 'Much of southern Alberta is <b>underpressured</b>. When erosion took weight off thick shale, the shale swelled slightly and <b>sucked in water</b> from the sands. It’s still doing it.' },
				{ text: 'Deep gas near the foothills can be overpressured. To compare wells, turn each pressure into a <b>head</b>. Water goes from high head to low, and the tool does the sum.' },
			], check: { ask: 'A sand 1,000 m down has a pressure of 7,500 kPa. What is it?', choices: [['Underpressured', true, 'Normal would be about 9,800 kPa.'], ['Normal', false, 'That’d be about 9.8 kPa for each metre.'], ['Overpressured', false, 'That would be well over 10,000 kPa.']] }, practice: ['pressures'], tool: 'head' },
			{ id: 'flow', title: 'How deep water moves', about: 'Slowly, and not all one way', parts: [
				{ explore: 'flows', start: { kind: 'now' } },
				{ text: 'The simple story is that rain falls on high ground in Montana and the foothills, sinks, and comes out at low ground in the northeast. That works for <b>some</b> layers.' },
				{ text: 'But the deepest brine is so heavy that the hills can barely push it. And in the southwest, shale is pulling water the other way. So the basin hasn’t settled down since the Rockies rose.' },
				{ text: 'How fast? Often <b>centimetres to metres a year, or less</b>. Water may take millions of years to cross.' },
			], check: { ask: 'Why don’t the deepest brines simply flow northeast to the low ground?', choices: [['They’re too heavy for the hills to push much', true, 'Salt makes water dense, and the slope’s against it.'], ['There are no holes in the rock', false, 'The Devonian has plenty.'], ['They’re frozen', false, 'They’re the warmest water in the basin.']] }, practice: ['waters'] },
			{ id: 'brines', title: 'Where the salt water came from', about: 'Old sea, or dissolved salt?', parts: [
				{ text: 'Brine in the Devonian can be <b>ten times saltier than the sea</b>. There are two easy ways to get that, and bromide tells them apart.' },
				{ explore: 'salts', start: { id: 'old' } },
				{ text: 'In the Alberta and Williston basins, the strongest brines are mostly <b>evaporated seawater</b>, hundreds of millions of years old, mixed with some water from later on. Water near salt edges has dissolved it.' },
				{ text: 'It isn’t only trivia. Evaporated brine is the kind with <b>lithium</b>, and dissolving water is the kind that threatens a potash mine.' },
			], check: { ask: 'A brine has 250,000 mg/L of salt, and a chloride to bromide ratio of 4,000. Where did the salt come from?', choices: [['Dissolved rock salt', true, 'Salt crystals hold very little bromide.'], ['Evaporated seawater', false, 'That would be under 290.'], ['Road salt last winter', false, 'At that depth, no.']] }, practice: ['waters'], tool: 'brine' },
			{ id: 'fresh', title: 'Fresh water', about: 'A thin skin on top', parts: [
				{ text: 'Nearly all the water in the basin is salty. Fresh water is in the top few hundred metres: in glacial sand, the <b>Paskapoo</b>, <b>Ravenscrag</b>, <b>Belly River</b> and <b>Milk River</b>.' },
				{ text: 'Thick Colorado and Bearpaw mud keeps the two apart. Where a sand comes up to the edge, like the <b>Mannville</b> in the northeast, it’s fresh near the edge and salty farther in.' },
				{ text: 'Alberta protects water with under <b>4,000 mg/L</b> of dissolved salt. Wells have to be cased and cemented past it. An old well that wasn’t is a path up for brine or gas.' },
				{ text: 'The <a href="/guides/hydrogeology/">Hydrogeology Guide</a> covers how wells and aquifers work.' },
			], check: { ask: 'What protects shallow fresh water from deep brine?', choices: [['Hundreds of metres of Cretaceous mud', true, 'And good cement in the wells that cross it.'], ['The water table', false, 'That’s only the top of the fresh water.'], ['Nothing. They mix freely', false, 'Then it’d all be salty.']] }, practice: ['waters'], tool: 'brine' },
		] },
		{ title: 'What comes out of it, and goes in', lessons: [
			{ id: 'oilgas', title: 'Oil and gas, in one page', about: 'Sources, paths, traps and seals', parts: [
				{ explore: 'set_sources', start: { which: 'Duvernay' } },
				{ text: 'The basin has at least six good source rocks. Most sat nearly cold for hundreds of millions of years. <b>The foreland cooked them</b>, between about 110 and 55 million years ago.' },
				{ explore: 'set_seals', start: { which: 'Watrous' } },
				{ text: 'So both halves were needed. The platform made the source rocks and reefs, and the mountains supplied the heat and slope. The <a href="/guides/petroleum-geology/">Petroleum Geology Guide</a> covers how pools form, and Saskatchewan’s plays.' },
			], check: { ask: 'The Duvernay is 375 million years old. When did it make most of its oil?', choices: [['About 110 to 55 million years ago', true, 'Only the foreland buried it deep enough.'], ['About 375 million years ago', false, 'It takes heat, and it was at the sea floor.'], ['During the ice ages', false, 'It was cooling by then.']] }, practice: ['products'], tool: 'products' },
			{ id: 'oilsands', title: 'The oil sands', about: 'Oil at the thin edge', parts: [
				{ explore: 'tale_journey', start: { which: 'Up the slope' } },
				{ text: 'It’s one of the largest amounts of oil anywhere, and it’s the whole basin’s story in one place. Oil from the deep west moved <b>up the slope</b> for hundreds of kilometres, in Mannville sand and along the gap below it.' },
				{ text: 'At the shallow end, the sand was cool, under about 80 °C. Bacteria ate the light oil. What’s left is <b>bitumen</b>, too thick to flow.' },
				{ text: 'Today, oil sands make about 58% of Canada’s oil. Most of it’s too deep to mine, and is heated with steam underground.' },
			], check: { ask: 'Why is the oil at Athabasca so thick?', choices: [['Bacteria ate the light parts, in cool, shallow rock', true, 'The same thing happened at Lloydminster, but less.'], ['It never got hot enough to be oil', false, 'It was proper oil when it left the west.'], ['It’s younger than other oil', false, 'Age doesn’t thicken it.']] }, practice: ['products'] },
			{ id: 'deepgas', title: 'The Deep Basin', about: 'Gas below water, with no trap', parts: [
				{ text: 'Usually gas floats above water. Along the foothills, it’s <b>upside down</b>: gas fills the deep end of tilted sands, and water’s above it, up the slope.' },
				{ explore: 'spots', start: { id: 'deepbasin' } },
				{ text: 'The sand’s so tight that gas made by nearby coal and mud pushed the water out, and water can’t get back in. There’s no clear trap, and no gas–water contact to find.' },
				{ text: 'It was a surprise in the 1970s. The same thinking, with long fractured wells, led to the <b>Montney</b> and <b>Duvernay</b>, where the question isn’t “where’s the trap?” but “where’s the best rock?”.' },
			], check: { ask: 'What’s odd about gas in the Deep Basin?', choices: [['It’s down-dip of the water', true, 'The opposite of a normal trap.'], ['It’s very shallow', false, 'It’s in the deepest part.'], ['It was made by volcanoes', false, 'It’s from coal and mud.']] }, practice: ['products'] },
			{ id: 'otherrocks', title: 'Salt, coal, clay and metals', about: 'What else has been mined', parts: [
				{ explore: 'set_minerals', start: { which: 'Lead and zinc' } },
				{ text: 'Coal gets <b>better toward the mountains</b>: lignite at Estevan, subbituminous around Edmonton, and steelmaking coal in the Rockies. It was buried deeper there. It’s the same pattern as oil turning to gas.' },
				{ text: 'Pine Point shows that basins make ore. Warm brine, the same kind that’s still down there, dissolved a little lead and zinc from a huge amount of rock, and dropped it in one reef. That’s a <b>Mississippi Valley-type</b> deposit.' },
			], check: { ask: 'Why does coal improve from Estevan to the Rockies?', choices: [['It was buried deeper and hotter in the west', true, 'Burial drives off water and gas.'], ['It’s older in the west, and age does it', false, 'Age alone doesn’t. Heat does.'], ['Different trees', false, 'That matters little for rank.']] }, practice: ['products'], tool: 'products' },
			{ id: 'helium', title: 'Helium', about: 'From the basement’s slow decay', parts: [
				{ text: 'Every uranium and thorium atom that decays gives off helium. Over a billion years, old basement makes a lot. Some leaks up into the <b>Deadwood</b> and <b>Winnipeg</b>.' },
				{ text: 'It needs the same things as oil: a source, a path, and a <b>very good seal</b>, because helium atoms are tiny. It also needs <b>nitrogen</b> or another gas to carry it.' },
				{ text: 'Southwest Saskatchewan has it at over 1%, in nitrogen, with almost no methane. Wells near Swift Current and Mankota made it in the 1960s and 70s, and it started again in the 2010s. The province says it now supplies about 3% of the world’s.' },
			], check: { ask: 'Where does the helium come from?', choices: [['Radioactive decay in the basement', true, 'Alpha particles are helium.'], ['Cooked plankton', false, 'That makes oil and methane.'], ['The air', false, 'Air has only about 5 parts in a million.']] }, practice: ['products'] },
			{ id: 'lithium', title: 'Lithium', about: 'Metal in the brine', parts: [
				{ text: 'Brine in the <b>Duperow</b> in Saskatchewan and the <b>Leduc</b> in Alberta has lithium: often 70 to 200 mg/L. That’s a few spoonfuls in a bathtub of water. So you need <b>a lot of brine</b>.' },
				{ text: 'The old way, drying it in ponds, doesn’t work on the prairies. Plants here use a material that grabs lithium and lets the rest go: <b>direct lithium extraction</b>. The brine then goes back down.' },
				{ text: 'In November 2026, Prairie Lithium brought up its first brine near Torquay, for a plant planned at 150 tonnes a year to start. Whether it pays at a large scale hasn’t been shown here yet.' },
				{ text: 'Geology decides it: lithium grade, and above all <b>how fast the rock gives up brine</b>.' },
			], check: { ask: 'Two wells have the same lithium grade. One flows 1,500 m³ a day, and the other 150. What’s different?', choices: [['The first makes ten times the lithium', true, 'Tonnes are grade times flow.'], ['Nothing. Grade’s what counts', false, 'It’s half of the sum.'], ['The second’s purer', false, 'They have the same grade.']] }, practice: ['lithiums'], tool: 'lithium' },
			{ id: 'storing', title: 'Storing carbon dioxide', about: 'Deep enough to be dense', parts: [
				{ explore: 'dense', start: { depth: 800 } },
				{ text: 'Below about 800 m, carbon dioxide gets squeezed until it’s nearly as dense as a liquid. So the same tonne takes up <b>hundreds of times less room</b>.' },
				{ text: 'You want a deep, salty sand with good flow, a thick seal above, and few old wells. The Basal Cambrian Sandstone has all of that. <b>Quest</b>, north of Edmonton, has put over 10 million tonnes in it, about 2 km down. <b>Aquistore</b>, near Estevan, uses the Deadwood.' },
				{ text: '<b>Weyburn</b> is different. There, it’s pumped into an oil field to push out more oil, and most stays behind.' },
			], check: { ask: 'Why not store it at 300 m?', choices: [['It would still be a gas, and take up far too much room', true, 'It’d also be close to fresh water.'], ['It’s too hot', false, 'It’s only about 15 °C.'], ['It would freeze', false, 'Not at that temperature.']] }, practice: ['storage'], tool: 'storage' },
			{ id: 'geothermal', title: 'Heat as a resource', about: 'Warm nearly everywhere, hot in a few places', parts: [
				{ text: 'For heating, 50 to 90 °C will do, and much of the basin has it within 3 km. For power, you want <b>over about 120 °C and a lot of water</b>. That’s only in the deepest parts.' },
				{ explore: 'stack', start: { town: 'Estevan' } },
				{ text: 'Regina tried first. In 1979, the University of Regina drilled a well 2,215 m deep, and found water at about 60 °C. Energy prices fell, and it was never hooked up.' },
				{ text: 'South of Estevan, <b>DEEP</b> has found 120 °C water in the Deadwood, over 3 km down, and plans a power plant. It didn’t seem to be making power yet at the end of 2026.' },
			], check: { ask: 'What does a geothermal well need, besides heat?', choices: [['Rock that lets a lot of water through', true, 'Hot, tight rock can’t carry heat to the surface.'], ['A volcano nearby', false, 'Not for this kind.'], ['Oil', false, 'It only complicates things.']] }, practice: ['warming'], tool: 'uses' },
			{ id: 'quakes', title: 'Earthquakes people cause', about: 'Pressure on old faults', parts: [
				{ text: 'The plains have few natural earthquakes. Most of the ones felt now are <b>set off by people</b>, when fluid reaches an old fault and holds it slightly apart.' },
				{ list: ['<b>Fracturing:</b> near Fox Creek (Duvernay), and Dawson Creek and Fort St. John (Montney). Most are small, and a few have passed magnitude 4.', '<b>Disposal:</b> near Peace River on November 30, 2022, magnitude 5.6. That’s the largest in Canada set off by people.', '<b>Potash mining:</b> small ones, as rock above the rooms settles.'] },
				{ text: 'The Peace River fault was in the <b>basement</b>. So the risk is highest where you pump into the lowest layers. That matters for storing carbon dioxide too. Most wells cause nothing at all.' },
			], check: { ask: 'Which disposal well is more likely to set off an earthquake?', choices: [['One in the basal sand, near a basement fault', true, 'Pressure reaches a fault that’s ready to slip.'], ['One in shallow sand, over thick shale', false, 'The shale keeps pressure from getting down.'], ['They’re equal', false, 'Depth and faults matter most.']] }, practice: ['storage'], tool: 'uses' },
			{ id: 'sharing', title: 'Who gets which layer?', about: 'One basin, many uses', parts: [
				{ text: 'Under one piece of land in southeast Saskatchewan there could be coal, oil, lithium, potash, stored carbon dioxide, helium and hot water. Each has its own <b>rights and rules</b>.' },
				{ list: ['<b>Pressure travels.</b> Pumping into a layer in one place raises it many kilometres away.', '<b>Old wells connect layers</b> that nature kept apart.', '<b>Order matters.</b> Oil first, then storage, can work. The other way round may not.'] },
				{ text: 'Who holds the rights is also unsettled history. Treaties cover most of the basin, and First Nations have long disputed who the minerals belong to. The <a href="/guides/reporting/">Reporting</a> and <a href="/guides/indigenous-history/">Indigenous History</a> guides have more.' },
			], check: { ask: 'A carbon storage well and a brine disposal well use the same sand, 20 km apart. What’s the worry?', choices: [['Each raises the pressure for the other', true, 'The sand has a limit that they share.'], ['The gas will reach the other well in days', false, 'The gas moves slowly. The pressure doesn’t.'], ['None. They’re too far apart', false, 'Pressure can reach tens of kilometres.']] }, practice: ['storage'], tool: 'uses' },
		] },
		{ title: 'Working with the basin', lessons: [
			{ id: 'names', title: 'One layer, many names', about: 'What changes at a border', parts: [
				{ text: 'Each province names its own layers, and often each region does. The Exshaw becomes the Bakken, and Lea Park becomes Pakowki, sometimes across a road.' },
				{ list: ['<b>Same rock, two names:</b> Belly River and Judith River.', '<b>Same time, different rock:</b> Leduc reef and Duperow cycles.', '<b>Same name, different rock:</b> “Nisku” in Manitoba is closest to Saskatchewan’s Birdbear.', '<b>One name, many ages:</b> “Granite Wash” is any sand off old granite.'] },
				{ text: 'So ask which one you mean: the <b>rock</b>, or the <b>time</b>. The tool lines them up roughly by age. For a real well, use the province’s own chart. The <a href="/geology/stratigraphy/">Stratigraphy reference</a> has each province’s.' },
			], check: { ask: 'An Alberta report says Exshaw. You’re working in Saskatchewan. What should you look for?', choices: [['The Bakken', true, 'Its black shales are the closest match.'], ['The Duperow', false, 'That’s well below it.'], ['The Viking', false, 'That’s Cretaceous.']] }, practice: ['names'], tool: 'names' },
			{ id: 'predict', title: 'Predicting a top', about: 'Three wells and a flat surface', parts: [
				{ text: 'On the plains, most surfaces are so smooth that a <b>flat plane through three wells</b> is a good first guess at a fourth.' },
				{ list: ['Turn each depth into a <b>height from sea level</b>: the kelly bushing’s elevation, less the depth.', 'Fit a plane through the three.', 'Read off the height at your well, and turn it back into a depth.'] },
				{ text: 'If you forget the elevations, you’re mapping hills. On a rise 60 m higher, the same flat layer is 60 m deeper.' },
				{ text: 'Don’t trust it across a salt edge, an arch, a reef or an unconformity. That’s where the surprises are. And a well <b>between</b> your three is safer than one outside them.' },
			], check: { ask: 'The Viking is at 700 m in a well at 650 m elevation. Your well’s at 690 m, and the layer’s flat. How deep will it be?', choices: [['740 m', true, 'It’s at −50 m. And 690 − (−50) is 740.'], ['700 m', false, 'That forgets the 40 m of hill.'], ['660 m', false, 'Higher ground means deeper, not shallower.']] }, practice: ['predicting'], tool: 'predict' },
			{ id: 'rates', title: 'How fast it built up', about: 'Metres for each million years', parts: [
				{ text: 'Thickness over time gives a rate. Across the basin, the two halves are very different.' },
				{ list: ['<b>Platform:</b> often 2 to 10 m for each million years', '<b>Salt:</b> up to 200 m in perhaps one to three million', '<b>Foreland, in the west:</b> 50 to over 100 m for each million years', '<b>Foreland, in Saskatchewan:</b> 10 to 20 m'] },
				{ explore: 'sinking', start: { town: 'Regina' } },
				{ text: 'These are averages that <b>include the gaps</b>, and the squeezing. While sediment was really building up, it was much faster. The shorter the time you measure, the faster it looks.' },
			], check: { ask: '900 m of mud and sand built up between 84 and 75 million years ago. What’s the average rate?', choices: [['100 m for each million years', true, '900 ÷ 9.'], ['10 m for each million years', false, 'Check the zeros.'], ['12 m for each million years', false, 'Divide by how long it lasted, and not by its age.']] }, practice: ['rates'], tool: 'gap' },
			{ id: 'sources', title: 'Where to look things up', about: 'The Atlas, well files and core', parts: [
				{ explore: 'set_data', start: { which: 'The Atlas' } },
				{ text: 'If you read one thing, read the <b>Atlas</b>. It’s old, but nothing since covers the whole basin. Its authors worked from about 200,000 wells, with one good well for each township.' },
				{ text: 'Then check it against the province’s newer work, and against real core. Tops in public files came from many people over 70 years. Treat them as a first draft.' },
			], check: { ask: 'The public file’s top is 30 m off from the wells around it. What’s the first thing to check?', choices: [['The log, and the well’s elevation', true, 'A bad pick, or the wrong elevation, is the usual reason.'], ['Whether there’s a fault', false, 'Possible, but check the simple things first.'], ['Nothing. It’s the official top', false, 'It’s only what someone typed in.']] }, practice: ['predicting'] },
			{ id: 'history', title: 'How we came to know it', about: 'From bitumen on a riverbank to 850,000 wells', parts: [
				{ explore: 'tale_wells', start: { which: 'Leduc' } },
				{ text: 'People here used what the basin gave long before any well: bitumen for canoes, and coal, clay and salt springs.' },
				{ text: 'Leduc is the turning point. Imperial Oil had drilled 133 dry holes in Alberta and Saskatchewan. It was about to give up, and trusted a small bump on seismic. Within a few years, most of Alberta’s reef fields had been found.' },
				{ text: 'Luck plays a part too. Potash, helium and the Leduc reef itself were all found by people <b>looking for something else</b>, or something shallower.' },
			], check: { ask: 'How was Saskatchewan’s potash found?', choices: [['In a hole drilled for oil', true, 'Near Radville, in 1943.'], ['On the surface', false, 'It would dissolve.'], ['By satellite', false, 'It’s a kilometre down.']] }, practice: ['dates'] },
		] },
		{ title: 'The bigger picture', lessons: [
			{ id: 'compare', title: 'Basins like this one', about: 'Persian Gulf, Michigan, the Ganges', parts: [
				{ explore: 'set_alike', start: { which: 'The Persian Gulf' } },
				{ text: 'The best match is the <b>Persian Gulf</b>. It too had a warm shelf for hundreds of millions of years, and now a mountain belt is loading it. It has far more oil in large, simple folds.' },
				{ text: 'Ours lost a lot. It was tilted so far that oil escaped to the edge, and it’s been eroding for 56 million years. The <b>oil sands are what’s left</b> of fields that might have been.' },
			], check: { ask: 'Which basin now looks most like Western Canada did 100 million years ago?', choices: [['The Persian Gulf', true, 'An old shelf, being bent by a new mountain belt.'], ['The US Gulf Coast', false, 'It has no mountain belt beside it. It’s like our first chapter.'], ['The Michigan Basin', false, 'It’s like the Williston, with no mountains.']] }, practice: ['cases-otherplaces'] },
			{ id: 'questions', title: 'What nobody knows yet', about: 'Open questions', parts: [
				{ explore: 'set_debates', start: { which: 'Why does the Williston Basin sink?' } },
				{ text: 'With 850,000 wells, you’d expect it all to be settled. But wells cluster where oil is. Large parts of northern Saskatchewan’s edge, and nearly all the <b>lowest sandstones</b>, have few.' },
				{ text: 'That’s changing, because helium, lithium, heat and carbon storage all need the deep layers that oil companies drilled past.' },
			], check: { ask: 'Which part of the basin has the fewest wells?', choices: [['The layers just above the basement', true, 'Oil was usually found well above them.'], ['The Viking', false, 'It has tens of thousands.'], ['The Mannville', false, 'Nearly every deep well goes through it.']] }, practice: ['parts'] },
			{ id: 'places', title: 'Notable Saskatchewan places', about: 'Oil, potash, helium and a T. rex', parts: [
				{ explore: 'cases_places', start: { which: 'Weyburn' } },
			], check: { ask: 'What traps the oil at Weyburn?', choices: [['Red mud over cut-off limestone', true, 'The unconformity makes the trap.'], ['A thrust fault', false, 'Those are far to the west.'], ['A Devonian reef', false, 'It’s Mississippian limestone.']] }, practice: ['cases-places'], tool: 'cases' },
			{ id: 'otherplaces', title: 'Notable places elsewhere', about: 'From Leduc to the Alps', parts: [
				{ explore: 'cases_otherplaces', start: { which: 'Leduc No. 1' } },
			], check: { ask: 'What do Miette and Leduc have in common?', choices: [['Both are Devonian reefs', true, 'One’s in the mountains, and one’s underground.'], ['Both are oil sands', false, 'Neither is.'], ['Both are in Saskatchewan', false, 'Both are in Alberta.']] }, practice: ['cases-otherplaces'], tool: 'cases' },
			{ id: 'glossary', title: 'Terminology', about: 'Pairs that are easily confused', parts: [
				{ list: ['<b>Platform</b> and <b>foreland:</b> before the mountains, and because of them.', '<b>Alberta Basin</b> and <b>Williston Basin:</b> the trough, and the bowl.', '<b>Basin</b> and <b>basement:</b> the layers, and the old rock under them.', '<b>Zero edge</b> and <b>shoreline:</b> where a layer ends now, and where it ended then.', '<b>Structure map</b> and <b>isopach:</b> how deep, and how thick.', '<b>Pressure</b> and <b>head:</b> what the gauge says, and which way water will go.', '<b>Oil sands</b> and <b>oil shale:</b> bitumen in sand, and rock that hasn’t made its oil yet.'] },
				{ text: 'The rest are in the glossary, under Tools.' },
			], check: { ask: 'Which map would you use to see where a sand thickens?', choices: [['An isopach', true, 'It shows thickness.'], ['A structure map', false, 'That shows how deep it is.'], ['A topographic map', false, 'That’s the ground.']] }, practice: ['terms'], tool: 'terms' },
		] },
	];
	const LIST = PARTS.flatMap(({ lessons }) => lessons);
	return { PARTS, LIST, find: id => LIST.find(lesson => lesson.id === id) };
})();
