// The lessons, in order. Nothing here touches the page.
//   id, title, about     about is the line under its name in the list
//   parts                what's in it, top to bottom: { text }, { heading }, { list } or
//                        { explore, start }: something to play with, from explorers.js
//   check                a question at the end: ask, and choices as [text, isRight, why]
//   practice, tool       the kinds of problem, and the tool, that go with it
const Lessons = (function () {
	const PARTS = [
		{ title: 'From rock to sediment', lessons: [
			{ id: 'travel', title: 'Breaking down and moving on', about: 'Why the world is mostly sand and mud', parts: [
				{ text: 'Rain, air, frost and roots take rock apart. Some of it <b>breaks</b> into bits. Some of it <b>dissolves</b>, and ends up in the sea. Some <b>turns to clay</b>.' },
				{ list: ['<b>Quartz</b> survives. It becomes sand', '<b>Feldspar and mica</b> turn to clay. They become mud', '<b>Olivine and pyroxene</b> rot quickly, and leave rust and clay', '<b>Calcium, sodium and potassium</b> wash away. They come back as limestone and salt'] },
				{ text: 'So one granite can end up as sandstone, shale, limestone and salt, in four different places.' },
				{ heading: 'Reading the trip' },
				{ text: 'The longer sediment has been moved around, the more it’s <b>rounded</b> (corners gone), <b>sorted</b> (all one size), and <b>nearly all quartz</b>. People call that <b>mature</b>. But sand gets reused, so round grains may have been rounded long before.' },
			], check: { ask: 'What does feldspar mostly turn into at the surface?', choices: [['Clay', true, 'That’s why there’s so much mud and shale.'], ['Quartz', false, 'Quartz is what’s left when the feldspar’s gone.'], ['Sand', false, 'Some does make it into sand, if it’s buried soon.']] }, practice: ['travel'] },
			{ id: 'grains', title: 'Size and sorting', about: 'Millimetres, phi, and what a sieve says', parts: [
				{ text: 'Grain size goes by doubling, from clay to boulders. So geologists often use <b>phi</b>: 1 mm is 0, and every step up is <b>half as big</b>.' },
				{ list: ['<b>Gravel:</b> over 2 mm (below −1)', '<b>Sand:</b> 2 to 0.0625 mm (−1 to 4)', '<b>Silt:</b> down to 0.0039 mm (4 to 8). Gritty on your teeth', '<b>Clay:</b> finer still. Smooth'] },
				{ explore: 'sizes', start: { even: 0.5, middle: 2 } },
				{ text: '<b>Sorting</b> is how spread out the sizes are. Even sand packs with big gaps, so it holds and passes water and oil well. Mixed sand doesn’t, because small grains plug the gaps between big ones.' },
				{ text: 'A <b>tail of fine grains</b> often means a river. Beaches lose their fines, so they can have a tail of coarse ones. It’s a hint, not proof.' },
			], check: { ask: 'Which sand lets water through best?', choices: [['Coarse and all one size', true, 'Big gaps, with nothing in them.'], ['Fine and all one size', false, 'As much room, but the gaps are tiny.'], ['Coarse and mixed with silt', false, 'The silt fills the gaps.']] }, practice: ['phi'], tool: 'sieve' },
		] },
		{ title: 'Marks in the rock', lessons: [
			{ id: 'flow', title: 'Ripples, dunes and flat beds', about: 'What sand does as water speeds up', parts: [
				{ text: 'Sand under moving water doesn’t stay flat. What it does depends on <b>how fast</b> the water is, and <b>how big</b> the grains are.' },
				{ explore: 'flow', start: { speed: 0.7, grain: '0.3' } },
				{ text: 'Dunes creep downstream: sand goes up the gentle side and slides down the steep one. Each slide leaves a slanted layer, and together they make <b>cross-beds</b>. So a cross-bed is one side of a dune that isn’t there anymore.' },
				{ text: 'Bed after bed can show a flood dying down: flat layers, then dunes, then ripples, then mud. That’s the usual story in a river, and in a muddy rush under the sea.' },
			], check: { ask: 'A bed has cross-beds at the bottom and ripples at the top. What did the water do?', choices: [['Slowed down', true, 'Ripples need less speed than dunes.'], ['Sped up', false, 'Then ripples would be at the bottom.'], ['Changed direction', false, 'Then the slant would change.']] }, practice: ['flow'], tool: 'flow' },
			{ id: 'marks', title: 'Marks and what made them', about: 'Cross-beds, cracks, flutes and more', parts: [
				{ text: 'These are the clues you’ll use most. Learn a few well, and look for <b>two or three that agree</b>.' },
				{ explore: 'marks', start: { kind: 'cross' } },
				{ text: 'Several of them point <b>which way the water went</b>. Measure lots, turn them back to flat if the beds are tilted, and you can say where the sand came from. That’s how people work out which way to look for the source of a gold or uranium-bearing gravel.' },
			], check: { ask: 'A bed has ripples with the same slope on both sides. What made them?', choices: [['Waves', true, 'They push both ways, so it was shallow.'], ['A river', false, 'Going one way makes one side steeper.'], ['Wind', false, 'It goes one way too, and makes low, uneven ones.']] }, practice: ['sign', 'way'], tool: 'signs' },
			{ id: 'up', title: 'Which way was up?', about: 'Beds can be upside down', parts: [
				{ text: 'In mountains and in the Shield, folds can turn beds <b>right over</b>. Then the oldest is on top, and every map drawn from it is backward. Some marks look different upside down, so they give it away.' },
				{ explore: 'up', start: { kind: 'graded', way: '' } },
				{ text: 'In old greenstone belts, <b>pillow lava</b> and <b>graded beds</b> are the two people lean on. Draw a little arrow or a Y on your map for each one. If they flip across a line, there’s a fold.' },
				{ text: 'Cross-beds only work if you can see the <b>curve at the bottom and the sharp cut at the top</b>. Straight ones look the same both ways.' },
			], check: { ask: 'In core, a sandstone bed is fine at its bottom and coarse at its top. What’s likely?', choices: [['It’s upside down', true, 'Most graded beds are coarse at the bottom. Look for a second clue.'], ['It’s the right way up', false, 'Usually it’s the other way. Some beds do get coarser upward, so check.'], ['It’s been burrowed', false, 'That mixes sizes together.']] }, practice: ['up'], tool: 'signs' },
			{ id: 'burrows', title: 'Burrows and tracks', about: 'Animals that stayed put', parts: [
				{ text: 'Shells wash around. <b>Burrows don’t</b>, so they tell you about that very spot. They’re the most useful fossils in Prairie core, because shells are often gone.' },
				{ explore: 'burrows', start: { kind: 'skolithos' } },
				{ list: ['<b>Moving, clean sand:</b> upright tubes. The food’s in the water', '<b>Quiet mud:</b> level tubes. The food’s in the mud', '<b>Few kinds, all small:</b> something was wrong. Brackish water, or not much oxygen', '<b>All churned up:</b> it built up slowly, with plenty of life', '<b>Sharp burrows filled with coarser sand:</b> the mud was already stiff. Something cut down to it, so it may be a big surface'] },
				{ text: 'That last one matters in the <a href="/guides/sequence-stratigraphy/">Sequence Stratigraphy Guide</a>.' },
			], check: { ask: 'Core has only one kind of burrow, all of them tiny. What might that mean?', choices: [['Water that most animals couldn’t stand', true, 'Brackish water in a bay does this.'], ['A healthy open sea floor', false, 'There you’d see many kinds and sizes.'], ['A desert', false, 'There’d be hardly any, and rarely tubes like these.']] }, practice: ['burrow'], tool: 'burrows' },
		] },
		{ title: 'Kinds of rock', lessons: [
			{ id: 'sand', title: 'Naming sandstone', about: 'Quartz, feldspar and rock bits', parts: [
				{ text: 'Count the grains, and leave out the mud and cement. Three things matter: <b>quartz, feldspar and bits of other rock</b>.' },
				{ explore: 'sand', start: { quartz: 80, share: 60 } },
				{ list: ['<b>Quartz arenite:</b> clean, nearly all quartz', '<b>Arkose:</b> lots of feldspar, often pink', '<b>Litharenite:</b> lots of rock bits, often salt-and-pepper', '<b>Wacke</b> (WAK-ee): any of them, with over 15% mud between the grains'] },
				{ text: 'The Athabasca sandstone in northern Saskatchewan is a <b>quartz arenite</b>. There’s so little in it to react that hot, salty, uranium-carrying water could move through it for ages. The <a href="/rock-classifier/">Rock Classifier</a> has the full names.' },
			], check: { ask: 'A sandstone is 50% quartz, 45% feldspar and 5% rock bits. What is it?', choices: [['Arkose', true, 'Under 75% quartz, and the rest is mostly feldspar.'], ['Quartz arenite', false, 'That needs 95% quartz.'], ['Litharenite', false, 'That’s for rock bits.']] }, practice: ['sand'] },
			{ id: 'source', title: 'Where the sand came from', about: 'Reading mountains that are long gone', parts: [
				{ text: 'Sand remembers what it was worn from. That’s called <b>provenance</b>.' },
				{ explore: 'sources', start: { kind: 'granite' } },
				{ text: 'It works because plates decide what’s sticking up. But a long trip, a hot wet climate or deep burial can use up the feldspar and rock bits, so <b>any sand can end up looking old and quartz-rich</b>.' },
				{ heading: 'Better: ask the zircons' },
				{ text: 'Zircon hardly wears at all, and each grain has its own age. Date a hundred, and you get a list of every kind of rock upstream. Young ones also say the sand can’t be older than them.' },
			], check: { ask: 'A sandstone is full of plagioclase and bits of lava. What was nearby?', choices: [['Volcanoes', true, 'Andesite gives lots of both, and little quartz.'], ['Old, flat land', false, 'That gives nearly pure quartz.'], ['A reef', false, 'That gives shell bits.']] }, practice: ['source'] },
			{ id: 'mud', title: 'Mud, shale and colour', about: 'The most common sedimentary rock', parts: [
				{ text: 'Over half of all sedimentary rock is <b>mud</b>: silt and clay. It settles where water is nearly still. Geologists used to skip past it. Now it’s where a lot of the oil and gas comes from.' },
				{ list: ['<b>Shale</b> splits into sheets. <b>Mudstone</b> breaks in chunks. <b>Siltstone</b> is gritty on your teeth', '<b>Red or brown:</b> rusted, so there was air', '<b>Grey or green:</b> less oxygen', '<b>Black:</b> no oxygen, and lots of carbon. It could be a source of oil, and it can hold uranium, vanadium and nickel'] },
				{ text: 'Colour can change after burial, so check it with something else.' },
				{ heading: 'Clays that make trouble' },
				{ text: '<b>Smectite</b> swells when it’s wet, and it’s common in the Prairies’ Cretaceous shale and in bentonite. It squeezes in on a drill hole, and it makes slopes slide. With heat, past about 100 °C, it slowly turns to <b>illite</b>, which doesn’t swell, and gives off water.' },
			], check: { ask: 'Why is black shale black?', choices: [['Carbon from dead things that didn’t rot', true, 'Rotting needs oxygen, and there wasn’t any.'], ['Magnetite', false, 'There’s hardly any in shale.'], ['It’s been burned', false, 'It’s heated later, but it was dark from the start.']] }, practice: ['mud'] },
			{ id: 'lime', title: 'Limestone', about: 'Rock made by living things', parts: [
				{ text: 'Most limestone is <b>shells, skeletons and lime mud</b>, from warm, shallow, clear water. It doesn’t travel far. It’s made about where you find it.' },
				{ text: 'Its names go by <b>how it’s packed</b>: is there mud, and do the grains touch?' },
				{ explore: 'limes', start: { kind: 'packstone' } },
				{ text: 'The mud is the clue. If waves could reach the bottom, they’d wash it out. So <b>no mud means moving water</b>.' },
				{ heading: 'Grains to know' },
				{ list: ['<b>Shell bits</b>', '<b>Ooids:</b> tiny round balls with rings, from rolling in warm water', '<b>Pellets:</b> droppings. Really', '<b>Crinoids:</b> little discs with a hole, like beads. Common in the Mississippian under southeast Saskatchewan'] },
			], check: { ask: 'A limestone is all touching shells, with clear calcite between and no mud. What was the water like?', choices: [['Moving, with waves or currents', true, 'It’s a grainstone. The mud was washed away.'], ['Still', false, 'Then mud would have settled.'], ['Deep and dark', false, 'Mud settles there too.']] }, practice: ['lime'] },
			{ id: 'dolomite', title: 'Dolomite and chert', about: 'What limestone turns into', parts: [
				{ text: '<b>Dolomite</b> is limestone where magnesium swapped in for about half of the calcium. Hardly any forms straight from today’s sea, which is an old puzzle. Most came <b>later</b>, as salty or warm water moved through.' },
				{ text: 'The new crystals take up a little less room, and they’re tough. So dolomite often keeps better holes than limestone. Much of Saskatchewan’s <b>Red River and Midale</b> oil is in it.' },
				{ list: ['<b>Limestone</b> fizzes in cold, dilute acid', '<b>Dolomite</b> barely does, until you scratch it to powder', '<b>Neither</b> scratches steel. <b>Chert</b> does'] },
				{ text: '<b>Chert</b> is silica, from tiny skeletons that dissolved and grew back as hard lumps or beds. Flint is a dark kind. It’s murder on drill bits.' },
			], check: { ask: 'Why do people care if a limestone has turned to dolomite?', choices: [['It often holds and passes more oil', true, 'It tends to keep its holes open.'], ['It’s worth more by itself', false, 'It’s mostly just crushed stone.'], ['It’s radioactive', false, 'Neither one is.']] }, practice: ['carbon'] },
			{ id: 'salt', title: 'Salt, potash and gypsum', about: 'What a drying sea leaves', parts: [
				{ text: 'Sea water has about 35 grams of salts in each litre. Dry it up, and they drop out <b>in order</b>: the hardest to dissolve first.' },
				{ explore: 'drying', start: { gone: 92 } },
				{ text: 'About 385 million years ago, a long arm of the sea reached down from the northwest, nearly cut off by reefs. It dried and refilled for ages, and left the <b>Prairie Evaporite</b>: up to 200 m of salt. Near its top are four beds with <b>potash</b>, and that’s what Saskatchewan mines.' },
				{ heading: 'Things salt does later' },
				{ list: ['It <b>flows</b>, slowly, like very stiff putty. Under deep burial it rises in domes', 'It <b>dissolves</b> if fresh water gets in, and the rock above sags or falls in. There are places in south-central Saskatchewan where it’s all gone', 'It <b>seals</b>. Nothing gets through it'] },
			], check: { ask: 'Which comes last as sea water dries up?', choices: [['Potash', true, 'It dissolves the easiest, so it stays in the water longest.'], ['Gypsum', false, 'That’s early, with about 15% of the water left.'], ['Calcite', false, 'That’s first.']] }, practice: ['drying', 'refill'], tool: 'drying' },
			{ id: 'odd', title: 'Coal and other odd ones', about: 'Coal, iron, phosphate and breccia', parts: [
				{ text: '<b>Coal</b> is squashed swamp. It takes metres of peat to make one metre of it. With heat it goes from <b>lignite</b> to <b>bituminous</b> to <b>anthracite</b>. The coal at Estevan, about 60 million years old, is lignite: it never got very hot.' },
				{ list: ['<b>Iron formation:</b> bands of iron and chert, nearly all over 1.8 billion years old. Most of the world’s iron', '<b>Phosphate:</b> bones, teeth and pellets, where hardly any mud settled. Fertilizer', '<b>Conglomerate:</b> round stones. <b>Breccia:</b> jagged ones', '<b>Tillite:</b> old till turned to rock. Every size, with scratched stones', '<b>Placers:</b> heavy grains left behind by water. Gold, diamonds, zircon'] },
				{ text: 'Coal beds are also good markers on a log: very light, and low on the gamma ray.' },
			], check: { ask: 'Why hasn’t the coal at Estevan become bituminous?', choices: [['It was never buried deep enough to heat up', true, 'It’s still lignite.'], ['It’s too old', false, 'It’s young, and age matters less than heat.'], ['It formed in the sea', false, 'It formed in swamps.']] }, practice: ['coal'] },
		] },
		{ title: 'Where it was laid down', lessons: [
			{ id: 'land', title: 'On land', about: 'Rivers, fans, lakes, deserts and ice', parts: [
				{ text: 'Now put the clues together. Look at <b>the whole stack</b>, not one bed: what’s there, in what order, and what’s missing.' },
				{ explore: 'places', start: { place: 'river' } },
				{ heading: 'Good signs of land' },
				{ list: ['<b>Roots and old soils,</b> with lumps of calcite or red and grey blotches', '<b>Red</b> colour', '<b>Mud cracks,</b> raindrop marks, footprints', '<b>No</b> sea fossils. That’s weaker, since fossils are often missing anyway'] },
				{ text: '<b>Rivers</b> get finer going up. <b>Winding</b> ones leave ribbons of sand in lots of mud. <b>Braided</b> ones, steep and full of gravel, leave wide sheets with hardly any mud.' },
			], check: { ask: 'You find sand with cross-beds, then mud with roots. What was it?', choices: [['A river', true, 'The channel moved on, and plants grew on its flood plain.'], ['Deep sea', false, 'No plants there.'], ['A reef', false, 'That’s limestone.']] }, practice: ['place'], tool: 'where' },
			{ id: 'coast', title: 'Along the coast', about: 'Deltas, beaches and tides', parts: [
				{ text: 'At the coast, <b>rivers, waves and tides</b> fight over the sand. Whoever wins shapes it.' },
				{ list: ['<b>River wins:</b> a delta like a bird’s foot. Sand in fingers, with plant bits and squashed mud', '<b>Waves win:</b> long, straight, clean beach sand. The easiest to follow from hole to hole', '<b>Tides win:</b> winding channels and flats, with thin sand and mud in pairs'] },
				{ explore: 'places', start: { place: 'shore' } },
				{ text: 'Beaches and deltas both <b>get coarser going up</b>, because shallower sand builds out over deeper mud. The difference is in the details: clean, with lots of burrows, for a beach. Dirty, with plant bits and few burrows, for a delta.' },
				{ text: '<b>The shape matters for drilling.</b> A beach runs along the old coast. A river channel runs across it. Get it wrong, and the next hole’s dry.' },
			], check: { ask: 'Clean sand with lots of burrows gets coarser upward, and ends in flat layers. Which way would the sand body run?', choices: [['Along the old coast', true, 'It’s a beach.'], ['Out to sea from the old coast', false, 'That’s for a river or a tidal channel.'], ['No particular way', false, 'Beaches are long and narrow.']] }, practice: ['place', 'shape'], tool: 'where' },
			{ id: 'sea', title: 'Out at sea', about: 'Shelves, slopes and reefs', parts: [
				{ text: 'Ordinary waves stir the bottom down to about 5 to 15 m. Storms reach several times deeper. Below that it’s <b>quiet, and mud settles</b>.' },
				{ explore: 'places', start: { place: 'deep' } },
				{ text: 'Down a slope, sand travels in <b>turbidity currents</b>: muddy, heavy rushes that race along the bottom. In 1929, one off Newfoundland snapped telegraph cables one after another, which is how we know how fast they go. Each leaves one <b>graded bed</b>.' },
				{ heading: 'Reefs' },
				{ text: 'Reefs grow in clear, sunlit water. They’ve been built by different things at different times: microbes, then sponges and corals. The <b>Winnipegosis</b> reefs under Saskatchewan are buried in salt, and the Leduc reefs in Alberta are full of oil.' },
			], check: { ask: 'Fifty graded sand beds, with dark mud between and no wave ripples. Where?', choices: [['At the foot of a slope, in deep water', true, 'Each bed is one muddy rush.'], ['On a beach', false, 'Waves would leave their own marks.'], ['In a river', false, 'You’d see roots, and big cross-beds.']] }, practice: ['place', 'shape'], tool: 'where' },
		] },
		{ title: 'After it’s buried', lessons: [
			{ id: 'burial', title: 'Squeezed', about: 'How pores shrink with depth', parts: [
				{ text: 'Fresh sand is nearly half water. Fresh mud is over 60%. Pile more on top, and the water’s pushed out.' },
				{ explore: 'bury', start: { kind: 'mud', deep: 2 } },
				{ text: 'The <b>grains themselves don’t shrink</b>. So if you know the pores before and after, you can work out how thick a bed once was. That matters when you’re rebuilding a basin’s history.' },
				{ text: 'If mud is buried so fast that its water can’t get out, the water ends up holding part of the weight. That’s <b>overpressure</b>. Drillers watch for it: rock that drills faster than it should, and gas in the mud.' },
			], check: { ask: 'Mud drops from 60% to 20% pores. What happened to its thickness?', choices: [['It halved', true, '40% solid became 80% solid.'], ['It dropped by a third', false, 'Work from the solid part: 0.4 ÷ 0.8.'], ['Nothing', false, 'All that water went somewhere.']] }, practice: ['squash'], tool: 'burial' },
			{ id: 'cement', title: 'Glued, or eaten away', about: 'Cement, clay and new holes', parts: [
				{ text: 'Everything that happens after burial, short of metamorphism, is <b>diagenesis</b>. It decides whether a sandstone is a good reservoir or a kitchen counter.' },
				{ explore: 'pores', start: { kind: 'quartz' } },
				{ list: ['<b>Porosity</b> is how much room there is', '<b>Permeability</b> is how easily things move through it. Measured in <b>millidarcies</b>', 'Shale and pumice have plenty of the first and little of the second'] },
				{ text: 'Rough numbers for sandstone: 5 to 10% is poor, 15 is fair, and over 20 is good. It’s tight under 1 millidarcy, and good over 100.' },
			], check: { ask: 'Can a rock have lots of pores and still not let oil through?', choices: [['Yes, if the pores aren’t joined, or clay clogs them', true, 'Shale does this all the time.'], ['No, pores always connect', false, 'Think of pumice. It floats because they don’t.'], ['Only if it’s limestone', false, 'It happens in sandstone and shale as well.']] }, practice: ['after'], tool: 'burial' },
		] },
		{ title: 'Putting it to work', lessons: [
			{ id: 'logging', title: 'Drawing a core log', about: 'The habit that makes sense of it all', parts: [
				{ text: 'Lay the core out, wet it, and <b>look at all of it first</b>. Find the sharp breaks. Then draw a column from the bottom up, with <b>grain size as the width</b>.' },
				{ list: ['<b>Rock and grain size</b>', '<b>Marks:</b> cross-beds, ripples, graded', '<b>Burrows:</b> which, how many, how big', '<b>Fossils, plant bits, colour</b>', '<b>Contacts:</b> sharp, worn or fading. Sharp ones matter most', '<b>Oil stain, pores, cement</b>'] },
				{ text: 'Write down <b>what you see before what you think it is</b>. “Cross-bedded fine sand” is still true if you change your mind about the river.' },
				{ text: 'Then ask what the order means. Beds that sit on top of each other with no break were once <b>side by side</b>. If a deep-sea shale sits right on river sand, something’s missing between.' },
			], check: { ask: 'Which should go in your notes first?', choices: [['“Fine sand, ripples, plant bits”', true, 'What you see. It stays true.'], ['“Delta front”', false, 'That’s what you think. Put it after.'], ['“Good reservoir”', false, 'That’s for the end, once you’ve measured it.']] }, practice: ['place', 'burrow', 'sign'], tool: 'where' },
			{ id: 'home', title: 'Saskatchewan’s layers', about: 'Each one, and what it was', parts: [
				{ text: 'From the bottom up, in the south:' },
				{ list: ['<b>Deadwood:</b> beach and shallow sea sand, as the sea first came in', '<b>Red River, Winnipegosis, Birdbear:</b> warm shallow limestone and dolomite, with reefs', '<b>Prairie Evaporite:</b> a sea that dried up', '<b>Bakken:</b> black shale, a thin silty middle, and black shale again', '<b>Mission Canyon and Charles:</b> crinoid limestone, then anhydrite as it dried', '<b>Mannville:</b> rivers, deltas and bays. Heavy oil around Lloydminster', '<b>Viking:</b> thin sands from beaches and a stormy sea floor', '<b>Bearpaw and the other grey shales:</b> the last wide sea, with ash beds in it', '<b>Ravenscrag:</b> rivers and swamps after the sea left. Coal'] },
				{ text: 'In the far north, the <b>Athabasca Basin</b> is up to about 1.5 km of quartz sandstone, mostly from rivers, over 1.5 billion years old.' },
				{ text: 'The <a href="/guides/geology/">Geology Guide</a> has the whole stack drawn out, and the <a href="/guides/sequence-stratigraphy/">Sequence Stratigraphy Guide</a> explains why it repeats.' },
			], check: { ask: 'The Bakken has black shale above and below a silty middle. Why does that work for oil?', choices: [['The shale makes the oil, and the middle holds it', true, 'It hardly had to move at all.'], ['The silt makes the oil', false, 'There’s too little carbon in it.'], ['The shale lets it flow', false, 'It’s far too tight. That’s why it stays.']] }, practice: ['place', 'mud', 'drying'] },
		] },
	];
	const LIST = PARTS.flatMap(({ lessons }) => lessons);
	return { PARTS, LIST, find: id => LIST.find(lesson => lesson.id === id) };
})();
