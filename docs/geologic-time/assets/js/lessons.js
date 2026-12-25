// The lessons, in order. Nothing here touches the page.
//   id, title, about     about is the line under its name in the list
//   parts                what's in it, top to bottom: { text }, { heading }, { list } or
//                        { explore, start }: something to play with, from explorers.js
//   check                a question at the end: ask, and choices as [text, isRight, why]
//   practice, tool       the kinds of problem, and the tool, that go with it
const Lessons = (function () {
	const PARTS = [
		{ title: 'Understanding deep time', lessons: [
			{ id: 'deep', title: 'How old is old?', about: 'Four and a half billion years, and where we are in it', parts: [
				{ text: 'The Earth is about <b>4,567 million years</b> old. Nobody can picture that, so geologists cut it into named pieces, the way we cut a day into hours. That’s the <b>geologic time scale</b>.' },
				{ text: 'Slide back through it. Each step goes farther than the last, because <b>most of what we know about is recent</b>.' },
				{ explore: 'zoom', start: { step: 1.8 } },
				{ text: 'The top bar is all of time. Everything with shells or bones fits in the last piece of it, on the right. That piece is stretched out underneath, and its last part is stretched again.' },
				{ text: 'Gaps are bigger than they feel. <b>T. rex is closer in time to you than to Stegosaurus.</b>' },
			], check: { ask: 'How much of the Earth’s history went by before animals with shells?', choices: [['Nearly nine-tenths', true, 'Shells show up about 539 million years ago, of 4,567.'], ['About half', false, 'Half would be 2,280 million years ago. There were only microbes then.'], ['Hardly any', false, 'It’s the other way around. Shells came very late.']] }, practice: ['first', 'closer'], tool: 'name' },
			{ id: 'words', title: 'Time terms and units', about: 'Eon, era, period. Ma, Ga and ka. Early or Lower?', parts: [
				{ text: 'Time is cut into pieces, and the pieces into smaller ones. Each has <b>two names</b>: one for the time, and one for the rock laid down in it.' },
				{ list: ['<b>Eon</b> (rock: eonothem). Phanerozoic', '<b>Era</b> (erathem). Mesozoic', '<b>Period</b> (system). Cretaceous', '<b>Epoch</b> (series). Late Cretaceous for the time, Upper Cretaceous for the rock', '<b>Age</b> (stage). Maastrichtian'] },
				{ text: 'So <b>Early, Middle and Late</b> go with time. <b>Lower, Middle and Upper</b> go with rock. Scotty lived in the <i>Late</i> Cretaceous, and was dug out of <i>Upper</i> Cretaceous rock.' },
				{ heading: 'Writing ages' },
				{ list: ['<b>Ga:</b> billion years ago. <b>Ma:</b> million. <b>ka:</b> thousand', '<b>Myr:</b> how many million years something <i>took</i>', '1 Ga = 1,000 Ma. 1 Ma = 1,000 ka'] },
			], check: { ask: 'Which is written properly?', choices: [['The bed is Lower Triassic', true, 'A bed is rock, so it’s Lower.'], ['The bed is 20 Myr old', false, 'Myr is how long something took. An age is Ma.'], ['The fish lived in the Upper Devonian', false, 'It lived in time: the Late Devonian.']] }, practice: ['words', 'units'], tool: 'name' },
			{ id: 'before', title: 'A chart with no numbers', about: 'How the order was worked out first', parts: [
				{ text: 'The names came long before the dates. By the 1840s most of the chart was done, and <b>nobody knew how old any of it was</b>.' },
				{ text: 'They had two tools. <b>Lower layers are older.</b> And <b>each layer has its own fossils</b>, in the same order everywhere. William Smith saw that while digging canals in England, and mapped the whole country by it in 1815.' },
				{ text: 'So the names are a jumble. They come from wherever each piece was first studied:' },
				{ list: ['<b>Places:</b> Devon, Perm in Russia, the Jura Mountains', '<b>Tribes of old Wales:</b> Ordovician, Silurian', '<b>What the rock is:</b> coal for Carboniferous, chalk for Cretaceous', '<b>A count:</b> Triassic, for its three layers'] },
				{ text: 'And they drew the edges <b>where the fossils changed most</b>. That’s why so many big extinctions sit right at the end of a period.' },
			], check: { ask: 'Why do big extinctions line up with the edges on the chart?', choices: [['The edges were put where fossils changed most', true, 'And they change most when a lot has just died.'], ['Extinctions happen on a schedule', false, 'They don’t come at even times.'], ['It’s chance', false, 'The edges were picked for that reason.']] }, practice: ['build'], tool: 'chart' },
			{ id: 'scale', title: 'Shrink it', about: 'All of time in a field, a day or a drive', parts: [
				{ text: 'A good way to feel big numbers is to shrink them to something you know.' },
				{ explore: 'scale', start: { as: 'arms' } },
				{ text: 'The sum is always the same: <b>age ÷ 4,567 × the length</b>. That’s how far back from the end to go.' },
				{ text: 'Try it for real with a roll of toilet paper. At 200 sheets, each one is about 23 million years. The dinosaurs go on the third-last sheet.' },
			], check: { ask: 'On a 100 m field, the asteroid that ended the dinosaurs lands about where?', choices: [['1.4 m from the end', true, '66 ÷ 4,567 × 100.'], ['The middle', false, 'That’s 2,280 million years ago.'], ['14 m from the end', false, 'Ten times too far. Check the decimal.']] }, practice: ['scale'], tool: 'shrink' },
		] },
		{ title: 'The chart', lessons: [
			{ id: 'eons', title: 'The four eons', about: 'And why most of time has so little to say', parts: [
				{ text: 'The biggest pieces are the <b>eons</b>. Drawn to scale, the one we know best is a thin slice on top.' },
				{ explore: 'eons', start: { eon: 'Proterozoic' } },
				{ text: 'The first three together are often called the <b>Precambrian</b>. It’s nearly nine-tenths of all time. Its rocks are mostly bent, cooked and buried, and it left few fossils, so it isn’t split up as finely.' },
				{ text: 'The Canadian Shield is Precambrian. So is the Athabasca sandstone, and the rock under your feet, a couple of kilometres down, anywhere in southern Saskatchewan.' },
				{ text: 'The Phanerozoic has three eras: <b>Paleozoic</b> (old life), <b>Mesozoic</b> (middle life) and <b>Cenozoic</b> (new life).' },
				{ explore: 'periods', start: { era: 'Mesozoic', even: 'scale' } },
			], check: { ask: 'Which era is known for dinosaurs?', choices: [['Mesozoic', true, 'Triassic, Jurassic and Cretaceous.'], ['Paleozoic', false, 'That’s shellfish, fish and swamps.'], ['Cenozoic', false, 'That’s mammals, after the asteroid.']] }, practice: ['era'], tool: 'chart' },
			{ id: 'paleozoic', title: 'Old life: the Paleozoic', about: 'Six periods, from trilobites to the worst extinction', parts: [
				{ text: 'It starts with <b>animals showing up nearly everywhere</b>, and ends with nearly all of them dying. In between, life moves onto land.' },
				{ explore: 'old', start: { name: 'Devonian' } },
				{ text: 'For half of it, the middle of North America was under warm, shallow sea. Our <b>potash, limestone and much of our oil</b> are from then.' },
				{ text: 'In North America the Carboniferous is often split in two: the <b>Mississippian</b>, mostly limestone, and the <b>Pennsylvanian</b>, mostly coal swamps.' },
			], check: { ask: 'Saskatchewan’s potash formed in which period?', choices: [['Devonian', true, 'About 386 million years ago, as a sea dried up.'], ['Permian', false, 'Many of the world’s salts are Permian, but not ours.'], ['Cretaceous', false, 'There was a sea here then too. It left shale.']] }, practice: ['which'], tool: 'chart' },
			{ id: 'mesozoic', title: 'Middle life: the Mesozoic', about: 'Three periods, and the dinosaurs', parts: [
				{ text: 'It begins with a nearly empty world and one continent. It ends with flowers, birds, a split-up map, and <b>an asteroid</b>.' },
				{ explore: 'middle', start: { name: 'Triassic' } },
				{ text: 'The Cretaceous is the longest period since the Cambrian began: 77 million years, <b>longer than all the time since</b>.' },
				{ text: 'For much of it a sea ran from the Arctic to the Gulf of Mexico, right over Saskatchewan. That’s our grey shale.' },
			], check: { ask: 'Which order is right, oldest first?', choices: [['Triassic, Jurassic, Cretaceous', true, 'T, J, K on maps.'], ['Jurassic, Triassic, Cretaceous', false, 'The Triassic is first. Think tri, and start.'], ['Cretaceous, Jurassic, Triassic', false, 'That’s youngest first.']] }, practice: ['which'], tool: 'chart' },
			{ id: 'cenozoic', title: 'New life: the Cenozoic', about: 'Three periods, seven epochs, and a cooling world', parts: [
				{ text: 'This is the last 66 million years, so more of its rock is left, and it’s cut up more finely. People often use the <b>epochs</b>.' },
				{ explore: 'recent', start: { name: 'Paleogene' } },
				{ list: ['<b>Paleocene:</b> life recovers', '<b>Eocene:</b> hot, with crocodiles in the Arctic', '<b>Oligocene:</b> ice on Antarctica', '<b>Miocene:</b> grass spreads', '<b>Pliocene:</b> cooler, and our relatives walk upright', '<b>Pleistocene:</b> the ice ages', '<b>Holocene:</b> the last 11,700 years. Now'] },
				{ text: 'Older books call the first five the <b>Tertiary</b>. It isn’t official any more, but you’ll still see it on maps, as T.' },
			], check: { ask: 'Which epoch are we in?', choices: [['Holocene', true, 'It began 11,700 years ago, as the last cold spell ended.'], ['Pleistocene', false, 'That’s the one before, with the big ice sheets.'], ['Anthropocene', false, 'It was suggested, and turned down in 2024. There’s a lesson on it.']] }, practice: ['which'], tool: 'chart' },
			{ id: 'remember', title: 'Remembering it', about: 'Twelve names, in order', parts: [
				{ text: 'You need twelve periods. Learn them <b>in three groups</b>, not as one long list.' },
				{ list: ['<b>Six:</b> Cambrian, Ordovician, Silurian, Devonian, Carboniferous, Permian', '<b>Three:</b> Triassic, Jurassic, Cretaceous', '<b>Three:</b> Paleogene, Neogene, Quaternary'] },
				{ text: 'A sentence helps. Take the first letters, C O S D C P, T J C, P N Q: “<b>Cold oysters seldom develop costly pearls. Their juices congeal, probably not quickly.</b>”' },
				{ text: 'Your own will stick better. The sillier the better.' },
				{ text: 'Then learn <b>four numbers</b>, and the rest can hang from them: <b>539</b> (animals), <b>252</b> (the worst extinction), <b>66</b> (the asteroid), <b>2.6</b> (the ice ages).' },
				{ heading: 'On maps' },
				{ text: 'Each has a letter. Some are taken twice, so the odd ones are: <b>K</b> for Cretaceous, from the German for chalk, <b>Є</b> for Cambrian, <b>Pg</b> and <b>N</b> for Paleogene and Neogene.' },
			], check: { ask: 'What does K-Pg mean?', choices: [['The edge between the Cretaceous and the Paleogene', true, 'The asteroid. Older books say K-T, with T for Tertiary.'], ['The Cambrian and the Permian', false, 'K is Cretaceous. C was already busy.'], ['A kind of rock', false, 'It’s a moment in time, 66 million years ago.']] }, practice: ['next', 'gap'], tool: 'chart' },
			{ id: 'numbers', title: 'Putting numbers on it', about: 'From an age to a name, and back', parts: [
				{ text: 'With the four numbers you can place almost any age. Say it’s <b>150 million years</b>. That’s between 252 and 66, so it’s Mesozoic. It’s in the middle, so it’s likely <b>Jurassic</b>. It is.' },
				{ text: 'A few more, rounded, get you nearly everywhere:' },
				{ list: ['Devonian: about 420 to 360', 'Carboniferous: to 300', 'Triassic: 252 to 200', 'Jurassic: to 143', 'Cretaceous: to 66'] },
				{ text: 'If an older book says the Cretaceous began 145 million years ago, it isn’t wrong for its day. It’s 143.1 now.' },
				{ text: 'How long something lasted is just one take away the other: <b>bigger number first</b>.' },
			], check: { ask: 'An ash is 370 million years old. Where does it go?', choices: [['Devonian', true, 'Between 420 and 359. Near the Three Forks and Bakken.'], ['Jurassic', false, 'That’s 201 to 143.'], ['Permian', false, 'That’s 299 to 252.']] }, practice: ['date', 'edges', 'long'], tool: 'name' },
		] },
		{ title: 'How ages are set', lessons: [
			{ id: 'spikes', title: 'Golden spikes', about: 'One spot on Earth for each edge', parts: [
				{ text: 'If two people argue about where the Triassic starts, who’s right? To settle it, geologists pick <b>one spot in one cliff</b>, and agree that it starts there. That’s a <b>golden spike</b>.' },
				{ explore: 'spike', start: { name: 'Cambrian' } },
				{ text: 'A good one has no gaps, plenty of fossils that spread around the world, something near it that can be dated, and a way for people to visit.' },
				{ text: 'So <b>the edge is a place in rock, not a number</b>. If a better date comes along, the number changes and the spot doesn’t. About 80 of the 100 or so stages have one so far.' },
				{ text: 'Two of the twelve are in <b>Newfoundland</b>. Before the Cambrian, there are few fossils to go by, so most edges are just round numbers.' },
			], check: { ask: 'What’s special about the clay at El Kef, in Tunisia?', choices: [['It’s where the Paleogene starts, by agreement', true, 'It’s full of iridium from the asteroid.'], ['It’s the oldest rock on Earth', false, 'That’s in the Northwest Territories.'], ['It’s the only place the asteroid left anything', false, 'It’s all over the world, Saskatchewan too.']] }, practice: ['spike'], tool: 'spikes' },
			{ id: 'clocks', title: 'Clocks in rock', about: 'Where the numbers come from', parts: [
				{ text: 'Some atoms change into others at a <b>steady rate</b> that nothing in nature seems to alter. Measure how much has changed, and you know how long it’s been.' },
				{ explore: 'decay', start: { clock: 'uranium', halves: 1 } },
				{ text: 'The best clock is <b>uranium to lead</b>, in tiny crystals of <b>zircon</b>. It holds uranium in and keeps lead out as it grows. And it’s two clocks in one, so it checks itself.' },
				{ text: 'But fossils are in mud and sand, whose grains are older than the bed. So you look for <b>volcanic ash</b> above and below. The bed is between the two.' },
				{ list: ['<b>Ash or lava:</b> its real age', '<b>Sand grains:</b> the bed is <i>younger than</i> the youngest grain', '<b>Rock that cuts across:</b> the bed is <i>older than</i> it'] },
			], check: { ask: 'An ash below a fossil is 78 million years old, and one above it is 76. How old is the fossil?', choices: [['Between 76 and 78 million years', true, 'It’s caught between them.'], ['Exactly 77', false, 'It’s in between, but nothing says it’s in the middle.'], ['You can’t say anything', false, 'You can say a lot. It’s within 2 million years.']] }, practice: ['clock'], tool: 'clocks' },
			{ id: 'beats', title: 'Magnets, orbit and chemistry', about: 'Three other ways to line rocks up', parts: [
				{ text: 'The Earth’s magnetism <b>flips</b> now and then: a compass would point south. Rock remembers which way it was, so a stack of beds holds a pattern of thick and thin stripes, like a bar code.' },
				{ explore: 'magnet', start: { age: 2 } },
				{ text: 'One stripe tells you little. A run of them, with one fossil or date to get you close, can pin you down.' },
				{ list: ['<b>Orbit:</b> the Earth’s tilt and path change in beats of about 20, 41, 100 and 405 thousand years. So does climate, and so do some beds. Counting beats is the finest ruler there is', '<b>Chemistry:</b> carbon, strontium and oxygen in sea water drift over time, the same all over the world. A sharp jump makes a good marker'] },
				{ text: 'These don’t need the same fossils on both sides of the world, or any at all.' },
			], check: { ask: 'Why can’t one flipped bed be dated by its magnetism alone?', choices: [['It’s flipped hundreds of times', true, 'You need the pattern, and a rough idea of where to look.'], ['Rock can’t hold magnetism', false, 'Lava, and many muds and red beds, do.'], ['It’s only flipped once', false, 'It’s flipped many times in the last 5 million years.']] }, practice: ['beats'], tool: 'clocks' },
			{ id: 'error', title: 'How sure is it?', about: 'What ± means, and why the chart keeps changing', parts: [
				{ text: 'A date without its <b>±</b> is only half a date. 66.05 ± 0.1 says: very likely between 65.95 and 66.15.' },
				{ explore: 'error', start: { pair: 'close' } },
				{ text: 'So <b>don’t compare the middles. Compare the ranges.</b> A date with more digits isn’t better. A date with a smaller ± is, if nothing else went wrong.' },
				{ text: 'Things that go wrong: older crystals mixed into an ash, lead leaking out, or a sample from the wrong bed. The ± doesn’t cover those.' },
				{ text: 'As dates get better the chart moves. The Cambrian has started 570, 545, 541 and now 538.8 million years ago. <b>Nothing in the rock moved.</b> When it matters, say which chart you used.' },
			], check: { ask: 'Lab one: 100 ± 2 Ma. Lab two: 101.5 ± 1.5 Ma. What do you say?', choices: [['They agree', true, 'The ranges are 98 to 102, and 100 to 103.'], ['Lab two is right, because it’s more exact', false, 'It’s a bit surer. That doesn’t make the other wrong.'], ['One must have made a mistake', false, 'A gap of 1.5 is within what the ± allows.']] }, practice: ['dates'], tool: 'compare' },
			{ id: 'stages', title: 'Stages', about: 'The smallest pieces, and when you’ll need them', parts: [
				{ text: 'Under epochs come <b>ages</b>, and their rock, <b>stages</b>. There are about 100 since the Cambrian began, and most last 2 to 15 million years.' },
				{ explore: 'stages', start: { period: 'Cretaceous' } },
				{ text: 'You don’t need to learn them. You need to know <b>they exist, and where to look</b>. Papers and well reports use them all the time.' },
				{ text: 'For work in Saskatchewan, a few are worth knowing: <b>Givetian</b> (the potash), <b>Famennian and Tournaisian</b> (the Bakken), <b>Albian</b> (the Mannville and Viking), <b>Campanian and Maastrichtian</b> (Belly River to Scotty).' },
				{ text: 'Most end in <b>-ian</b>, and are named after places. A few in the Cambrian have only a number so far.' },
			], check: { ask: 'A report calls the Viking “upper Albian”. Which period is that?', choices: [['Cretaceous', true, 'The Albian is the last stage of the Early Cretaceous, 113 to 100.5 million years ago.'], ['Jurassic', false, 'That ended 143 million years ago.'], ['Devonian', false, 'Far too old. That’s the potash.']] }, practice: ['stage'], tool: 'name' },
		] },
		{ title: 'Applications', lessons: [
			{ id: 'local', title: 'Old names and local names', about: 'What you’ll meet in reports', parts: [
				{ text: 'Reports live a long time, and so do their words. You’ll meet names that are out of date, and ones only used in one part of the world.' },
				{ explore: 'local', start: { name: 'Helikian' } },
				{ text: 'If you read older work on the <b>Athabasca Basin</b>, you’ll see “Helikian” for the sandstone and “Aphebian” for the rock under it. They were Canada’s own names for the Precambrian.' },
				{ text: 'Land animals get their own scale too. Sea fossils aren’t in river mud, so western North America uses <b>mammals and dinosaurs</b> to split up its rocks: Lancian, Puercan and others.' },
				{ text: 'When you write, <b>use the world’s names</b>, and put the local one in brackets if it helps.' },
			], check: { ask: 'A 1975 report says the basement is Aphebian. What is it?', choices: [['Paleoproterozoic, about 2,500 to 1,800 million years old', true, 'It’s an older Canadian name.'], ['A kind of rock', false, 'It’s an age.'], ['Cambrian', false, 'It’s well over a billion years older.']] }, practice: ['local'], tool: 'chart' },
			{ id: 'here', title: 'Saskatchewan in time', about: 'What was going on here, and when we have no idea', parts: [
				{ text: 'Go up through the province’s rock, from the Shield to the last ice.' },
				{ explore: 'here', start: { i: 7 } },
				{ text: 'Notice the <b>gaps</b>. There’s over a billion years between the Athabasca and the Deadwood, and about 100 million between the Madison and the Watrous. Things happened then. Nothing here kept them.' },
				{ text: 'Three times to remember:' },
				{ list: ['<b>About 1,800 Ma:</b> the Shield comes together', '<b>About 386 Ma:</b> the potash sea dries up', '<b>66 Ma:</b> Scotty’s world ends. There’s a thin pale clay for it in the Frenchman River valley'] },
				{ text: 'If you’re logging a well, this is the order you’ll go through, from the bottom of the list to the top. The <a href="/guides/geology/">Geology Guide</a> has more on each layer.' },
			], check: { ask: 'How does nearly 100 million years go missing, with one bed sitting neatly on another?', choices: [['It was land, and wore away before the next was laid down', true, 'The surface between them is all that time.'], ['Rock formed very slowly', false, 'Then there’d be a thin bed for it. There’s none.'], ['The dates must be wrong', false, 'It’s seen all across the basin.']] }, practice: ['here'], tool: 'here' },
			{ id: 'human', title: 'Is it our turn?', about: 'The Anthropocene, and who gets to decide', parts: [
				{ text: 'People have moved so much earth, burned so much and spread so many new things that some asked for a new epoch: the <b>Anthropocene</b>.' },
				{ text: 'A group worked on it for 15 years. They picked 1952 or so for the start, when fallout from hydrogen bombs landed all over the world, and a spot for the golden spike: the mud of <b>Crawford Lake, in Ontario</b>.' },
				{ text: 'In March 2024 it was <b>voted down</b>. Hardly anyone doubts that people have changed the planet. The argument was over whether it belongs on this chart, and whether 1952 is the right place to start it.' },
				{ list: ['<b>For:</b> the marks are in the rock record already, worldwide, and will last', '<b>Against:</b> it’s one lifetime long, and people changed the land for thousands of years before that. It might be better thought of as an <i>event</i>'] },
				{ text: 'The word is still used everywhere outside the chart. It shows what the chart is: <b>something people agree on</b>, to talk about the same time.' },
			], check: { ask: 'On the official chart, when is now?', choices: [['Holocene, Meghalayan', true, 'The Meghalayan began 4,200 years ago, with a long drought.'], ['Anthropocene', false, 'It was turned down in 2024.'], ['Pleistocene', false, 'That ended 11,700 years ago.']] }, practice: ['build'], tool: 'spikes' },
		] },
	];
	const LIST = PARTS.flatMap(({ lessons }) => lessons);
	return { PARTS, LIST, find: id => LIST.find(lesson => lesson.id === id) };
})();
