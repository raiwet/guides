// The lessons, in order. Nothing here touches the page.
//   id, title, about     about is the line under its name in the list
//   parts                what's in it, top to bottom: { text }, { heading }, { list: [] } or
//                        { explore, start }: something to play with, from explorers.js
//   check                a question at the end: ask, and choices as [text, isRight, why]
//   practice, tool       the kinds of problem, and the tool, that go with it
const Lessons = (function () {
	const PARTS = [
		{ title: 'The systems approach', lessons: [
			{ id: 'start', title: 'Ore is the end of a story', about: 'What a mineral system is', parts: [
				{ text: 'A deposit’s the last page. Before it, metal was in ordinary rock, something picked it up, something moved it, and something made it stop. <b>All of that is the mineral system.</b> The ore’s often less than a thousandth of it.' },
				{ explore: 'links', start: { what: 'none' } },
				{ text: 'Oil people have worked this way for decades: source, carrier, trap and seal. In 1994, three geologists, Lesley Wyborn, Chris Heinrich and Lynton Jaques, <b>did the same for ore</b>. They meant everything in the Earth that controls how a deposit’s made, and how it’s kept.' },
				{ heading: 'Why bother?' },
				{ list: ['<b>It’s bigger,</b> so it’s easier to hit. You find the system, then the ore', '<b>It works where nobody’s found anything yet,</b> since it asks what must have happened, not what the last one looked like', '<b>It tells you what to check next,</b> and when to quit'] } ],
				check: { ask: 'What’s in a mineral system?', choices: [['Everything it took to make the ore, and to keep it', true, 'Yes. Source, carrier, energy, pathway, trap, and still being there.'], ['The ore, and the altered rock around it', false, 'That’s the deposit and its halo. The system goes back to where the metal came from.'], ['The mine and its equipment', false, 'It’s all about geology.'], ['A list of minerals in the ore', false, 'That’s only the last page of the story.']] }, practice: ['missing', 'words'], tool: 'system' },
			{ id: 'odds', title: 'Six things have to go right', about: 'And why ore is rare', parts: [
				{ list: Systems.PARTS.map(({ name, ask }) => `<b>${name}.</b> ${ask}`) },
				{ text: 'If one fails, there’s no ore. So you <b>multiply</b> the chances. You don’t average them.' },
				{ explore: 'odds', start: { each: 60 } },
				{ text: 'This is borrowed from oil too, and it’s a fine way to think. But the numbers are guesses. <b>Use them to find the weakest link, not to sound sure.</b> The Drill Planning and Targeting Guide does this for one target. Here it’s for a whole belt.' } ],
				check: { ask: 'Five links look 90% likely. The trap’s at 10%. What’s the chance that it all worked?', choices: [['About 6%', true, 'Right: 0.9 × 0.9 × 0.9 × 0.9 × 0.9 × 0.1. One bad link sinks it.'], ['About 77%', false, 'That’s the average. If one’s missing, there’s no ore, so multiply.'], ['10%', false, 'Close. The other five aren’t certain, so it’s less.'], ['90%', false, 'That leaves out the worst one.']] }, practice: ['chain', 'weakest'], tool: 'chain' },
			{ id: 'model', title: 'A system isn’t a deposit model', about: 'Two tools, for two jobs', parts: [
				{ text: 'A <b>deposit model</b> says what one looks like: shapes, minerals, zones, grades. It’s great when you’re standing on one. The Deposit Guide has 27 of them.' },
				{ text: 'A <b>system</b> says why it’s there. It’s for when you’re looking at a map of all of northern Saskatchewan, and have to pick 50 km of it.' },
				{ explore: 'gold', start: { what: 'orogenic' } },
				{ text: 'Both of those are gold in quartz veins. In a box of core, they can look a lot alike. <b>As systems, they’re worlds apart</b>, and so are the places you’d look.' },
				{ heading: 'Where models let you down' },
				{ list: ['They’re built from the ones we’ve found, so they can’t show you a new kind', 'People tick boxes: “seven out of ten features”. <b>But three of those may not matter, and one may be deadly</b>', 'Real deposits are odd. Hardly any fit the drawing'] } ],
				check: { ask: 'You’re choosing between three belts that nobody’s explored. Which helps more?', choices: [['Systems: does each belt have a source, energy and plumbing?', true, 'Yes. There’s no deposit to compare yet.'], ['A deposit model: does it look like the last one we found?', false, 'There’s nothing to look at yet. That comes later.'], ['The nearest mine’s grade', false, 'It says little about the next belt over.'], ['Whichever has the best road', false, 'It’s cheaper, but cheap holes in barren ground find nothing.']] }, practice: ['whichtool', 'gold'], tool: 'compare' },
			{ id: 'scales', title: 'Four sizes', about: 'Each asks its own question', parts: [
				{ text: 'The same system looks different at each size. <b>Most mistakes come from using the wrong clue at the wrong size</b>, like looking for quartz veins on a map of Canada.' },
				{ explore: 'nest', start: { size: '0' } },
				{ text: 'As you go in, the target shrinks, and the cost goes up by about ten times each step. So <b>do as much as you can while it’s cheap</b>. The first two sizes can nearly all be done from a chair.' },
				{ text: 'Deposits aren’t spread evenly, either. In most belts, a few giants hold most of the metal, and most deposits are small. If you’re in the right district, there’s likely more than one.' } ],
				check: { ask: 'Which clue belongs at the size of a whole province?', choices: [['The edge of thick old lithosphere', true, 'Yes. It’s hundreds of km long, and it says which part of the continent.'], ['Banded quartz veins', false, 'You could cover them with a truck. That’s at the deposit.'], ['A bend in a small fault', false, 'That’s for picking a camp.'], ['Clay types in core', false, 'That’s for the last few hundred metres.']] }, practice: ['size', 'clue'], tool: 'table' },
			{ id: 'turn', title: 'From process to map', about: 'You can’t map “fluid flow”', parts: [
				{ text: 'Nobody can see something that happened 1.8 billion years ago. So you step down: <b>what had to happen, what it’d leave behind, and what data would show it</b>.' },
				{ explore: 'turn', start: { what: 'deep' } },
				{ text: 'Do this for each of the six links, and at each size. You get a table, and <b>that table’s your exploration plan</b>. If a row has no data, that’s what to go and get.' },
				{ text: 'Keep the reason beside each clue. In three years, someone will ask why you wanted magnetic lows, and <b>“because the last one had one” isn’t an answer</b>.' } ],
				check: { ask: 'Which of these could you put on a map?', choices: [['Bleached sandstone', true, 'Yes. It’s what the fluid left. It stands in for the flow.'], ['Oxidized brine moving through', false, 'That’s the process. It’s long gone, so what did it leave?'], ['Uranium dropping out', false, 'You can’t see it happen. You can map the graphite that made it.'], ['A favourable setting', false, 'What would that look like? Say what you’d measure.']] }, practice: ['proxy', 'turn'], tool: 'table' },
		] },
		{ title: 'Metal and fluid sources', lessons: [
			{ id: 'rich', title: 'How much richer is ore?', about: 'Iron is easy, and gold isn’t', parts: [
				{ text: 'There’s some of every metal in the rock under your house. Ore’s just much more of it, in one place.' },
				{ explore: 'rich', start: { metal: 'copper' } },
				{ text: 'The higher that number, <b>the more steps it usually took</b>. Copper needs one good event. Gold may be gathered first by black mud on a sea floor, then again when the mud’s cooked.' },
				{ text: 'So look for that first step too. Geologists call it <b>pre-concentration</b>.' } ],
				check: { ask: 'The crust has about 28 ppm copper. An ore has 0.6%. How much richer is it?', choices: [['About 200 times', true, 'Right. 0.6% is 6,000 ppm, and 6,000 ÷ 28 is 214.'], ['About 20 times', false, 'Check the percent: 1% is 10,000 ppm.'], ['About 2,000 times', false, 'That’s one zero too many. 0.6% is 6,000 ppm.'], ['0.02 times', false, 'That’s without turning percent into ppm.']] }, practice: ['richer', 'metal'], tool: 'metal' },
			{ id: 'source', title: 'How much rock does it take?', about: 'Less than you’d think', parts: [
				{ text: 'Say a deposit has 125 tonnes of gold. Ordinary mudstone has about 1 part per billion. Where did it all come from?' },
				{ explore: 'rock', start: { metal: 120, out: 70, caught: 10 } },
				{ text: 'In Otago, New Zealand, people measured it. The same mudstone has less and less gold the more it’s been cooked. Each cubic km gave up about <b>2 tonnes of gold, and 24,000 tonnes of arsenic</b>. That belt could’ve made thousands of mines like its biggest one, and it made one of that size.' },
				{ text: 'So <b>the source is hardly ever what’s rare</b>. The gathering is. Most of the gold’s still spread through the rock above, or gone to sea.' } ],
				check: { ask: 'A belt has plenty of source rock, and no known gold. What does that tell you?', choices: [['Not much. Look at the plumbing and the traps next', true, 'Yes. Source is easy. The gathering’s the hard part.'], ['There must be a big one', false, 'Most of the gold that moves is never caught.'], ['The source must be bad', false, 'Even good source rock mostly makes nothing.'], ['It’s been eroded', false, 'Maybe, but there’s nothing here that says so.']] }, practice: ['sourcerock', 'cube'], tool: 'source' },
			{ id: 'cook', title: 'Wringing it out', about: 'Why gold likes one temperature', parts: [
				{ text: 'Gold sits in pyrite. Heat it past about 450 to 500 °C, and pyrite turns to pyrrhotite. <b>It lets go of sulphur and gold.</b> At nearly the same heat, chlorite breaks down and gives off water.' },
				{ explore: 'cook', start: { temp: 400 } },
				{ text: 'Metal, sulphur to carry it and water to move it, <b>all at once</b>. That’s why so many gold belts are in greenschist, with amphibolite just below.' },
				{ text: 'It isn’t the only story. Some deposits have dates much younger than the heating of their own rocks, so their fluid came from deeper, or from somewhere else. <b>People have argued about where orogenic gold’s fluid comes from for over a century.</b> See the Metamorphic Guide for the reactions.' } ],
				check: { ask: 'You’re mapping gneiss that reached 650 °C. Its mudstones have almost no gold or arsenic. What’s the best guess?', choices: [['They lost it, and it may be in the cooler rock that was above', true, 'Yes. It’s a used teabag. Look up and out.'], ['There was never any here', false, 'Compare it with the same rock that wasn’t cooked. It’s often lower for a reason.'], ['Drill deeper', false, 'It’s hotter below, so there’s even less.'], ['Your lab made a mistake', false, 'It could, but this is just what’s expected.']] }, practice: ['temp', 'missing'], tool: 'source' },
			{ id: 'fertile', title: 'Fertile or barren?', about: 'Is the magma special?', parts: [
				{ text: 'Most granites have no ore. People look for signs that a magma <b>could</b> have made some.' },
				{ explore: 'fertile', start: { what: 'arc' } },
				{ text: 'They work, more or less. In one study of thousands of zircons, two simple cut-offs found about <b>7 in 10 of the fertile ones, and wrongly passed 1 in 10 of the barren ones</b>.' },
				{ text: 'Now do the sum. If 1 intrusion in 100 is fertile, then in 100 you’d keep about 11, and <b>10 of those are barren</b>. It’s still a good trade: you’ve dropped 89 for the price of some sand.' } ],
				check: { ask: 'A granite has strontium ÷ yttrium of 60. What does that mean?', choices: [['It was likely wet, so it’s worth a closer look', true, 'Yes. It says “could”. It doesn’t say “did”.'], ['There’s a copper deposit here', false, 'Most granites like that have none.'], ['It’s a tin granite', false, 'Those have low strontium.'], ['It’s been weathered', false, 'Weathering usually takes strontium away.']] }, practice: ['fertile', 'screen'], tool: 'fertile' },
			{ id: 'fluids', title: 'Five kinds of water', about: 'What each one can carry', parts: [
				{ text: 'Metal doesn’t dissolve much in plain water. It has to hold on to something: <b>chloride from salt, or hydrogen sulphide</b>. Which one’s there decides what gets carried.' },
				{ explore: 'fluids', start: { what: 'basin' } },
				{ text: 'This works backward too. <b>Look at which metals are in the ore, and you know what the water was like.</b> Gold alone means not salty. Gold with lots of copper means salty and hot. Zinc and lead with no gold means basin brine.' },
				{ text: 'And some systems have no water at all. Nickel and diamonds ride in magma.' } ],
				check: { ask: 'A vein has gold, arsenic and antimony, and next to no copper, lead or zinc. What carried it?', choices: [['Water with sulphur and not much salt', true, 'Yes. Metamorphic water does this.'], ['Basin brine', false, 'That would bring zinc and lead, and not gold.'], ['Seawater at 350 °C', false, 'That brings copper and zinc.'], ['Rain', false, 'It’s cool, and it doesn’t carry much gold.']] }, practice: ['fluid', 'metal'], tool: 'metal' },
		] },
		{ title: 'Energy and pathways', lessons: [
			{ id: 'drive', title: 'What makes it move?', about: 'Something has to push', parts: [
				{ text: 'Water sits still unless it’s pushed. And metal in the water is thin, so <b>it takes an enormous amount going through one place</b>.' },
				{ explore: 'drive', start: { what: 'heat' } },
				{ text: 'The push leaves a date. So ask: <b>did anything happen here at the right time?</b> If there was no heat, squeezing or stretching, the rest hardly matters.' } ],
				check: { ask: 'What drove the Mississippi Valley zinc deposits?', choices: [['Mountains rising far away, pushing water through the basin', true, 'Yes. It went hundreds of km.'], ['A granite right below', false, 'There usually isn’t one. That puzzled people for years.'], ['A meteorite', false, 'It’s a nice thought, but no.'], ['Hot springs on the sea floor', false, 'That’s for volcanic massive sulphide.']] }, practice: ['engine', 'missing'], tool: 'system' },
			{ id: 'bursts', title: 'Slow, then all at once', about: 'Why ore comes in bursts', parts: [
				{ text: 'The Earth feeds energy in slowly. Rock holds it back, until it can’t. Then it lets go in a hurry.' },
				{ explore: 'bursts', start: { strong: 10, rate: 2 } },
				{ text: 'A steady trickle through a whole mountain leaves nothing worth finding. <b>A flood through one crack does.</b> So good systems need something that holds them back: a tight layer, a sealed fault, a squeeze.' },
				{ text: 'Many geologists think ore systems organize themselves this way, like earthquakes or a sand pile. It would explain why there are so many small deposits and a few giants. <b>It’s an idea, and a good one, but it’s hard to prove.</b>' },
				{ list: ['<b>Look for seals,</b> not just faults', '<b>Look for short changes:</b> when plates turned, or squeezing let up for a while', '<b>Banded veins</b> are a record of many bursts'] } ],
				check: { ask: 'Why might a tight rock over a fault be a good sign?', choices: [['It holds pressure in, so the flow comes in bursts', true, 'Yes. No seal, no build-up.'], ['It stops all the fluid, so there’s nothing here', false, 'It stops it for a while. Then it breaks.'], ['It’s easier to drill', false, 'That’s not about ore.'], ['It has more gold in it', false, 'It’s a lid. It needn’t have any.']] }, practice: ['burst', 'engine'], tool: 'water' },
			{ id: 'long', title: 'How long does it take?', about: 'Thousands of years, or millions', parts: [
				{ explore: 'when', start: { volume: 25, rate: '500' } },
				{ text: 'For copper deposits, people still argue. Models and tiny timers in minerals say the main part of one can form in <b>tens of thousands of years</b>. At Chuquicamata in Chile, careful dates show ore going in, on and off, for <b>more than 2.5 million</b>.' },
				{ text: 'Both can be right: short bursts, over and over. <b>The giants seem to be the ones that kept getting refilled.</b> So at the size of a district, look for signs that it went on and on: many intrusions, crossing each other, over a few million years.' } ],
				check: { ask: 'What do the biggest copper deposits seem to need?', choices: [['Many pulses, over a long time', true, 'Yes. Lots of magma, for a long time.'], ['One very hot intrusion', false, 'One cools in thousands of years.'], ['A slow drip for 100 million years', false, 'No system stays hot that long.'], ['Very odd magma, every time', false, 'Some studies say ordinary magma does fine, if there’s enough.']] }, practice: ['howlong', 'water'], tool: 'water' },
			{ id: 'path', title: 'The pipe and the bucket', about: 'Why ore’s beside the big fault', parts: [
				{ explore: 'where', start: { what: 'first' } },
				{ text: 'Every gold belt has its big fault. Timmins has one, and so do Kalgoorlie and the Mother Lode in California. <b>The mines are nearly all beside it, not in it.</b>' },
				{ heading: 'How to spot a deep one' },
				{ list: ['It’s long: over 100 km', 'Rocks don’t match across it', 'It’s in the gravity and magnetics, and it stays there when you filter for deep things', 'There are odd little intrusions along it, such as lamprophyre, that came from the mantle', 'There’s a string of small coarse-sandstone basins beside it, in very old belts'] },
				{ text: 'Then find where it’s <b>untidy</b>: bends, forks and crossings.' } ],
				check: { ask: 'You’ve found a fault that’s 200 km long and goes through the crust. Where do you look for gold?', choices: [['In smaller faults beside it, near its bends', true, 'Yes. The big one’s the pipe. These are the buckets.'], ['Right in the middle of it', false, 'It’s mostly just a pathway. There are exceptions, but it’s not where to start.'], ['As far from it as you can', false, 'Then you’re off the plumbing.'], ['Evenly, all the way along', false, 'You’d run out of money. It’s clustered.']] }, practice: ['pathway', 'deepfault'], tool: 'table' },
			{ id: 'edges', title: 'The edges of old continents', about: 'A third of the land, and most of the metal', parts: [
				{ text: 'Under old continents, the stiff outer shell’s over 200 km thick. Under younger ones, it might be 100. <b>Where it steps from one to the other, there’s ore.</b>' },
				{ explore: 'edge', start: { at: 0 } },
				{ text: 'That was shown in 2020, with a map made from earthquake waves. It’s one of the best things that systems thinking has given us, since <b>it works for deposits that nobody’s found yet</b>.' },
				{ heading: 'Why there?' },
				{ list: ['When a continent’s stretched, it breaks at the edge of the thick part, over and over', 'So there are deep faults, and basins filled with sand, mud and salt', 'Thick crust keeps the basin cool enough for brine to work at the right heat', 'And afterward, <b>the thick part protects it</b>'] } ],
				check: { ask: 'How does the edge of a craton help zinc and copper in sediments?', choices: [['It’s where rifts and deep faults form, again and again, and it’s kept after', true, 'Yes: pathway, basin and safekeeping, in one place.'], ['It’s where all the magma is', false, 'These don’t need magma.'], ['It’s the coldest place', false, 'The middle’s colder.'], ['It has more copper in it', false, 'It’s the structure that matters, not the rock.']] }, practice: ['edge', 'size'], tool: 'setting' },
		] },
		{ title: 'Traps and deposition', lessons: [
			{ id: 'drop', title: 'Something has to change', about: 'Five ways to drop metal', parts: [
				{ text: 'Water that can carry metal will go on carrying it, until <b>something changes, and quickly</b>.' },
				{ explore: 'drops', start: { what: 'boil' } },
				{ text: 'Quickly matters most. If the change is spread over 5 km, so’s the metal. <b>Ore’s where the change is steep.</b> So look for where two different things touch: red against grey, tight against open, hot against wet.' } ],
				check: { ask: 'Why does boiling drop gold?', choices: [['The sulphur that held it leaves with the steam', true, 'Yes. No sulphur, nothing to hold on to.'], ['Gold boils away', false, 'Gold boils at nearly 2,900 °C.'], ['Steam’s too heavy for it', false, 'Steam’s light. It’s about what’s in it.'], ['It gets hotter', false, 'It gets a bit cooler.']] }, practice: ['why', 'trap'], tool: 'metal' },
			{ id: 'cooling', title: 'Copper falls out in one narrow band', about: 'What happens at 400 °C', parts: [
				{ explore: 'cooling', start: { temp: 450 } },
				{ text: 'Tiny bubbles of old fluid, trapped in quartz at Bingham in Utah, show this: rich in copper when hot, and <b>nearly empty by about 350 °C</b>.' },
				{ text: 'So a copper deposit’s a shell, shaped like the place where the heat was right. If cooling went on in one spot for a long time, it’s rich. <b>If the hot zone kept moving, it’s low grade and huge.</b>' } ],
				check: { ask: 'Your hole goes from clay and pyrite into weak copper, and it’s getting better with depth. What’s likely?', choices: [['You came in from the cool outside. Keep going', true, 'Yes. The shell’s likely below or beside you.'], ['You’ve gone through it', false, 'Then it would be getting worse, and the quartz barren.'], ['It’s not a porphyry', false, 'It’s behaving just like one.'], ['The copper’s been washed out', false, 'Weathering works from the top, and it isn’t this neat.']] }, practice: ['trap', 'shell'], tool: 'system' },
			{ id: 'redox', title: 'Rust and no rust', about: 'How uranium stops', parts: [
				{ text: 'With oxygen around, uranium dissolves. Take the oxygen away, and it can’t. <b>There’s hardly any in between.</b>' },
				{ explore: 'redox', start: { at: 20 } },
				{ text: 'Under the Athabasca, the water was astonishing: up to ten times as salty as the sea, acid, and with <b>as much as 600 ppm uranium</b>. Even in parts of the basin with no known ore, the old water was rich. So the carrier was everywhere, <b>and the traps were few</b>.' },
				{ text: 'What took the oxygen? Graphite, gas made from it, iron in the basement, or hydrogen sulphide. It’s likely a mix, and it’s still argued over.' },
				{ text: 'Copper in sediments works much the same: red beds carry, grey beds catch.' } ],
				check: { ask: 'In the Athabasca, what do most geologists chase to find the trap?', choices: [['Faults with graphite, where they cut the unconformity', true, 'Yes. A pathway and a trap in one, and geophysics can see it.'], ['The most uranium-rich granite', false, 'That’s source. There’s lots of it.'], ['The thickest sandstone', false, 'It carried the water. It’s nearly everywhere.'], ['Radioactivity at surface', false, 'Boulders have helped, but ore 400 m down can’t be sensed from above.']] }, practice: ['trap', 'missing'], tool: 'system' },
			{ id: 'sulphur', title: 'How nickel stops', about: 'Magma that eats sulphur', parts: [
				{ text: 'There’s nickel in all magma from the mantle. If a bit too much sulphur gets in, <b>drops of sulphide form, like fat in soup</b>. They grab nickel, copper and platinum, and sink.' },
				{ text: 'The best way to add sulphur is to melt some in, from sulphide-rich mudstone or gypsum on the way up.' },
				{ explore: 'nickel', start: { ratio: 3 } },
				{ text: 'So a dead-end chamber’s no good. <b>You want a pipe, with magma always going by.</b> Many of the best ones are small intrusions that look like nothing much on a map: Voisey’s Bay and Jinchuan are both like that.' } ],
				check: { ask: 'Which is the best place for nickel?', choices: [['A small, long-lived pipe through sulphur-rich mudstone', true, 'Yes. Lots of magma, and sulphur to hand.'], ['A huge intrusion in clean granite', false, 'Where’s the sulphur?'], ['Rhyolite', false, 'It has almost no nickel.'], ['Gabbro that lost its sulphur deep down', false, 'Then the nickel’s down there too.']] }, practice: ['why', 'nickel'], tool: 'system' },
			{ id: 'halo', title: 'The footprint', about: 'It’s far bigger than the ore', parts: [
				{ explore: 'halo', start: { what: 'wide' } },
				{ text: 'Ore that’s 500 m across can sit in changed rock 5 km across. As an area, <b>that’s 100 times easier to hit</b>.' },
				{ text: 'And it points inward: metals and minerals come in rings. Zinc outside copper. One clay outside another. So a miss <b>isn’t only a miss</b>. It can tell you which way to go. The Geochemistry Guide and the Drill Planning and Targeting Guide go into how.' },
				{ text: 'Not every system has one. Nickel and diamonds hardly touch the rock around them.' } ],
				check: { ask: 'Your target’s 400 m wide, and its halo’s 4 km wide. How many times bigger is the halo’s area?', choices: [['100 times', true, 'Yes. Ten times as wide, and ten times as long.'], ['10 times', false, 'That’s its width. Area goes up by the square.'], ['1,000 times', false, 'That’s for volume.'], ['4 times', false, 'Both in metres first: 4,000 ÷ 400 is 10. Then square it.']] }, practice: ['halo', 'far'], tool: 'metal' },
		] },
		{ title: 'Preservation', lessons: [
			{ id: 'worn', title: 'Too deep, or gone', about: 'You need the right slice', parts: [
				{ text: 'Every kind forms at its own depth. Then the land rises and wears down. <b>You only get to see one slice.</b>' },
				{ explore: 'worn', start: { what: '2.5', gone: 1 } },
				{ text: 'So before anything else, ask how much has come off, and compare that with how deep your target formed. Metamorphic minerals tell you how deep the rocks at surface once were.' },
				{ list: ['<b>If your belt was 12 km down,</b> forget hot-spring gold', '<b>If its lava still has bubbles and glass,</b> a porphyry might be below you', '<b>If there’s thick young sediment on top,</b> it may have been kept from the weather for ages'] } ],
				check: { ask: 'The volcanic rocks at surface were once 10 km down. Which could still be here?', choices: [['Orogenic gold', true, 'Yes. It forms at 3 to 15 km.'], ['Hot-spring gold from the same time', false, 'It formed in the top km or so. It’s 9 km gone.'], ['A porphyry from the same time', false, 'It’d have been 1 to 5 km down. It’s gone.'], ['None at all', false, 'Some form deep.']] }, practice: ['level', 'worn'], tool: 'worn' },
			{ id: 'lost', title: 'Most of them are gone', about: 'The ones we’ll never see', parts: [
				{ text: 'Two geologists once worked out how many porphyry copper deposits have formed in the last half billion years. Their answer was <b>over 125,000</b>. We know of perhaps a thousand. Most are still too deep, and many have been worn away.' },
				{ explore: 'lost', start: { age: 50 } },
				{ text: 'So when old ones are rare, don’t say that they didn’t form. <b>Ask what would’ve kept them.</b> Old porphyries do exist, in Sweden, Australia and Canada, and each one was lucky.' } ],
				check: { ask: 'Few porphyries are older than 500 million years. What’s the main reason?', choices: [['They form shallow, in mountains, so most wore away', true, 'Yes. It’s more about keeping than making.'], ['There were no volcanic arcs', false, 'There were. We have their rocks.'], ['There was no copper', false, 'There’s old copper in other kinds of deposit.'], ['Nobody’s looked', false, 'Old rocks have been looked over well.']] }, practice: ['kept', 'level'], tool: 'worn' },
			{ id: 'epochs', title: 'A time for everything', about: 'When each kind formed', parts: [
				{ explore: 'epochs', start: { what: 'all' } },
				{ text: 'Some gaps are real changes in the Earth. <b>Uranium couldn’t dissolve until there was oxygen in the air</b>, about 2.4 billion years ago. Kinds that need old salt or shelly limestone had to wait too. Nickel in very hot lava is nearly all older than 1.8 billion, since the mantle’s cooled.' },
				{ text: 'Other gaps are just luck in what was kept. Continents crashing together, then sitting still, protects things.' },
				{ text: 'Either way, <b>the age of your rocks is a cheap, strong clue</b>. It’s often on the government’s map already.' } ],
				check: { ask: 'Why is there no unconformity uranium older than about 2.4 billion years?', choices: [['There was no oxygen to dissolve uranium', true, 'Yes. The carrier couldn’t work yet.'], ['There was no uranium', false, 'There was plenty. It just stayed put, even as grains in rivers.'], ['There was no sandstone', false, 'There was. Some of it has grains of uraninite in it.'], ['It all wore away', false, 'Some should be left. There’s a chemical reason.']] }, practice: ['age', 'epoch'], tool: 'when' },
			{ id: 'again', title: 'What happened after', about: 'Better, worse, or just confusing', parts: [
				{ explore: 'again', start: { what: 'water' } },
				{ text: 'The same scars open again and again. So one fault can have copper from 1,900 million years ago, and gold from 1,760. <b>It’s two systems, in one place.</b> Work them out one at a time, or neither will make sense.' },
				{ text: 'Athabasca uranium’s like this. It dropped, dissolved and dropped again, for hundreds of millions of years. Many of its dates are for the last time that it moved, not the first.' } ],
				check: { ask: 'An ore gives an age of 1,250 million years. Its host fault moved at 1,590. What do you say?', choices: [['1,250 might be when it was last disturbed. Date something else too', true, 'Yes. One clock isn’t enough.'], ['The fault’s date is wrong', false, 'Both can be right.'], ['It formed at 1,250 for sure', false, 'Uranium minerals reset easily.'], ['Take the average', false, 'An average of two events is a time when nothing happened.']] }, practice: ['later', 'age'], tool: 'when' },
			{ id: 'cover', title: 'Cover hides, and cover keeps', about: 'Where the next ones are', parts: [
				{ text: 'The easy ones were at surface. In the 2010s, a typical new base metal find was under about <b>190 m</b> of cover, and a gold one under 56 m. The cost of each find has about tripled in ten years.' },
				{ text: 'That sounds bad. But <b>cover’s also what saved them</b>. Under Saskatchewan’s flat south, there’s old rock that nobody’s ever seen, with the Flin Flon belt running into it. McIlvenna Bay was found that way, under a thin lid of sandstone and dolomite.' },
				{ explore: 'deep', start: { what: 'potential' } },
				{ text: 'This is where systems thinking pays best. <b>If you can’t see rock, you’d better know what you’re looking for.</b>' } ],
				check: { ask: 'What’s the upside of cover?', choices: [['It’s protected what’s below, and fewer people have looked', true, 'Yes. It’s harder, so it’s less picked over.'], ['It’s cheaper to drill', false, 'You pay for every metre of it.'], ['Geochemistry works better', false, 'It’s usually harder.'], ['There’s more ore in it', false, 'It’s what’s under it that counts.']] }, practice: ['deeptool', 'kept'], tool: 'belts' },
		] },
		{ title: 'Major mineral systems', lessons: [
			{ id: 'copper', title: 'Three ways to make copper', about: 'Magma, mystery and mud', parts: [
				{ explore: 'copper', start: { what: 'porphyry' } },
				{ text: 'The same metal, and three different maps. For a porphyry you’d want arcs, for iron oxide copper-gold the edges of old cratons, and for sediment copper, big red basins with salt.' },
				{ text: 'Each has its page in the Deposit Guide: <a href="/guides/deposit/?deposit=porphyry">porphyry</a>, <a href="/guides/deposit/?deposit=iocg">iron oxide copper-gold</a> and <a href="/guides/deposit/?deposit=redbed">sediment-hosted</a>.' } ],
				check: { ask: 'Thick red sandstone, with salt, and black shale on top. No intrusions for 300 km. Which copper?', choices: [['Sediment-hosted', true, 'Yes. Source, carrier and trap, stacked in order.'], ['Porphyry', false, 'It needs magma.'], ['Iron oxide copper-gold', false, 'It nearly always has granite around.'], ['None', false, 'This is a fine place for it.']] }, practice: ['which', 'fits'], tool: 'compare' },
			{ id: 'seafloor', title: 'Zinc, on and under the sea', about: 'Hot, warm and far away', parts: [
				{ explore: 'seafloor', start: { what: 'vms' } },
				{ text: 'The volcanic kind’s on one layer of time. If you know which layer, <b>you can walk it for 50 km</b>. Flin Flon’s camps work like that: one volcano’s caldera, and several mines.' },
				{ text: 'The two in sediments don’t need volcanoes. They need salt, and time. <a href="/guides/deposit/?deposit=vms">Volcanic</a>, <a href="/guides/deposit/?deposit=sedex">shale</a> and <a href="/guides/deposit/?deposit=mvt">limestone</a> each have a page in the Deposit Guide.' } ],
				check: { ask: 'You’ve found one volcanic massive sulphide. Where’s the best place for the next?', choices: [['On the same layer, along strike', true, 'Yes. They come in clusters, on one layer of time.'], ['Straight below it', false, 'That’s its feeder pipe. There’s some copper, but the next one’s sideways.'], ['In the granite next door', false, 'That may be the heat that ran it, but it’s not the trap.'], ['In the next province', false, 'You’re in the right place already.']] }, practice: ['which', 'engine'], tool: 'compare' },
			{ id: 'mantle', title: 'Straight from the mantle', about: 'Nickel, diamonds and rare earths', parts: [
				{ explore: 'mantle', start: { what: 'magmaticnickel' } },
				{ text: 'With these, <b>the deep part of the system matters most</b>. You need lithosphere of the right thickness, and a crack through it. Diamonds want the thick middle. Nickel wants the edge.' } ],
				check: { ask: 'Why are rich diamond pipes nearly all on Archean cratons?', choices: [['Only thick, cold, old roots keep diamonds', true, 'Yes. Elsewhere it’s too hot at that depth, and they’d be graphite.'], ['Kimberlite only formed then', false, 'Most pipes are far younger.'], ['Glaciers brought them', false, 'They only spread the clues.'], ['It’s where people looked first', false, 'The rule’s held up for a century, all over the world.']] }, practice: ['which', 'edge'], tool: 'compare' },
			{ id: 'granite', title: 'Two granites', about: 'One for lithium, one for copper', parts: [
				{ explore: 'granite', start: { what: 'pegmatite' } },
				{ text: 'Same word, “granite”, and <b>they hardly ever share a district</b>. Pink, magnetic, with hornblende? Think copper. Pale, with white mica and garnet, and no magnet pull? Think tin and lithium.' },
				{ text: 'For lithium, go outward from the granite: plain pegmatite first, then beryl, then tantalum, then lithium, up to about 10 km out. The Igneous Guide has more on kinds of granite.' } ],
				check: { ask: 'A pale granite with white mica and garnet cuts metamorphosed mudstone. What do you look for?', choices: [['Lithium pegmatite, a few km out', true, 'Yes. Melted mud, and the last of the melt.'], ['Porphyry copper', false, 'That wants wet, oxidized magma with hornblende.'], ['Nickel', false, 'That’s from the mantle.'], ['Nothing. It’s only granite', false, 'It’s the source of a whole family of metals.']] }, practice: ['fertile', 'fits'], tool: 'setting' },
			{ id: 'quiet', title: 'The quiet ones', about: 'No magma, no mountains', parts: [
				{ explore: 'quiet', start: { what: 'unconformity' } },
				{ text: 'Saskatchewan’s best systems are quiet ones: uranium, potash, helium and lithium brine. <b>They need a big, old, flat, salty basin, left alone for a very long time.</b> Few places on Earth have been left alone as long as this one.' },
				{ text: 'And look how well the six questions work for a gas. For helium, the source is uranium and thorium in the basement, ticking away for 1.8 billion years. The hard part’s the seal.' } ],
				check: { ask: 'What’s usually the weakest link for helium?', choices: [['The seal: it leaks through nearly anything', true, 'Yes. Salt and tight shale are best.'], ['The source', false, 'Old granite makes it everywhere, all the time.'], ['The temperature', false, 'It isn’t fussy.'], ['There’s no way to find it', false, 'Oil drillers found it by accident, and seismic finds the domes.']] }, practice: ['which', 'missing'], tool: 'system' },
		] },
		{ title: 'Saskatchewan', lessons: [
			{ id: 'history', title: 'Two billion years, in six steps', about: 'One place, many systems', parts: [
				{ explore: 'history', start: { what: 'arcs' } },
				{ text: 'It’s <b>the same place each time</b>. The old belt’s faults were there when the sand came, and uranium used them. The salty sea sat on both.' },
				{ text: 'The Geology Guide tells the whole story. Here, notice that each age brings a different thing to look for.' } ],
				check: { ask: 'What did the Athabasca’s uranium get from the mountain belt that was there before?', choices: [['Its faults and graphite, and much of its uranium', true, 'Yes. The basin brought the salty, oxidized water.'], ['Its heat', false, 'The mountains had been cold for ages by then.'], ['Its sandstone', false, 'That came later, and lay on top.'], ['Nothing', false, 'Without the old faults, there’d be no trap.']] }, practice: ['sask', 'epoch'], tool: 'when' },
			{ id: 'north', title: 'The Shield', about: 'Volcanoes, gold and copper', parts: [
				{ explore: 'belts', start: { what: 'flinflon' } },
				{ text: 'Look at “against it” as hard as “going for it”. <b>If you can’t say what’s wrong with a belt, you haven’t looked.</b>' },
				{ text: 'The La Ronge belt’s a good puzzle. It has everything on the list for orogenic gold, and many small deposits. Is there no big one, or has nobody drilled where it’d be? Work out <b>what you’d expect to see in each case</b>, and go and check that.' } ],
				check: { ask: 'A belt has lots of small gold deposits, and no big one. Which question’s most useful?', choices: [['What would I see if a big one were here, and has anyone looked for that?', true, 'Yes. It turns an argument into a test.'], ['How do I raise money for it?', false, 'First have a reason.'], ['Is gold going up?', false, 'It doesn’t change the rock.'], ['Which small one’s richest?', false, 'Rich and small is still small. It may not point at a big one.']] }, practice: ['sask', 'belt'], tool: 'belts' },
			{ id: 'athabasca', title: 'The Athabasca, as a system', about: 'All six links', parts: [
				{ list: ['<b>Source:</b> uranium-rich granite, pegmatite and gneiss below. Maybe the sandstone too. People still argue', '<b>Carrier:</b> brine from a dried-up sea, very salty, acid and full of oxygen, at about 120 to 250 °C', '<b>Energy:</b> slow. Heat made it turn over, and faraway mountain building shook the faults', '<b>Pathway:</b> old graphite faults, that moved again', '<b>Trap:</b> no more oxygen, at the unconformity or below it', '<b>Kept:</b> flat, quiet, and still under hundreds of metres of sandstone'] },
				{ text: 'Everyone used to drill the unconformity itself. Then came big finds <b>well down in the basement</b>, in the southwest: Triple R and Arrow. The system hadn’t changed. <b>People’s idea of the trap had.</b>' },
				{ text: 'So the edges of the basin opened up, where the sandstone’s thin or gone. It’s the best lesson in this guide: <b>ask which part of your model’s a rule, and which part’s a habit</b>.' } ],
				check: { ask: 'What did Arrow and Triple R teach people?', choices: [['The trap can be deep in the basement, along the same faults', true, 'Yes. So outside the thick sandstone is worth a look.'], ['Graphite doesn’t matter', false, 'Both are in graphite-bearing shear zones.'], ['You don’t need the basin', false, 'Its water’s still thought to have brought the uranium, or moved it.'], ['Uranium’s everywhere', false, 'They’re still small targets.']] }, practice: ['atha', 'missing'], tool: 'belts' },
			{ id: 'south', title: 'Under the flat part', about: 'What you can’t see from the highway', parts: [
				{ explore: 'belts', start: { what: 'southwest' } },
				{ text: 'The south’s three systems, stacked. <b>At the bottom,</b> granite makes helium. <b>In the middle,</b> old reefs and salt hold brine and potash. <b>And hidden in the basement,</b> there may be more Flin Flons, under 1 to 3 km of younger rock. Those are too deep, for now.' },
				{ text: 'It’s busy. Saskatchewan makes more helium than any other province. It held its first public sale of helium rights in June 2026, and the first lithium brine plant’s starting up.' },
				{ text: 'You already know how to do this. It’s the same well-site work as oil: see the <a href="/guides/well-site/">Well-Site Guide</a>.' } ],
				check: { ask: 'You want helium in southern Saskatchewan. Which map do you want first?', choices: [['The top of the basement, from seismic and old wells', true, 'Yes. Gas collects over the highs.'], ['Till', false, 'It’s 2 km above, and helium leaves no mark there.'], ['Kimberlite pipes', false, 'That’s for diamonds.'], ['Surface geology', false, 'It’s all young and flat. It tells you nothing about 2 km down.']] }, practice: ['sask', 'deeptool'], tool: 'belts' },
		] },
		{ title: 'Prospectivity mapping', lessons: [
			{ id: 'table', title: 'The targeting table', about: 'Your whole plan on one page', parts: [
				{ explore: 'table', start: { what: 'orogenic', size: '1' } },
				{ text: 'Down the side: the six links. Across the top: <b>what happened, what it left, what data shows it, and what you’ve got</b>. Fill it in for each size.' },
				{ list: ['<b>Few rows beat many.</b> Pick what’s critical', '<b>Mark each clue:</b> seen, not seen, or <b>nobody’s looked</b>. The last two are very different', '<b>Write what would change your mind.</b> If nothing would, it’s not a plan'] },
				{ text: 'There’s a tool here that fills in a first draft for any of 17 systems. Change it to suit your ground.' } ],
				check: { ask: 'Your table says “no arsenic anomaly”. What do you check first?', choices: [['Whether anyone’s sampled there, and for arsenic', true, 'Yes. No data isn’t a “no”.'], ['Nothing. Cross it off', false, 'Many old surveys never tested for it.'], ['The gold price', false, 'It doesn’t change what’s in the soil.'], ['Whether arsenic’s dangerous', false, 'It is, but that’s for another day.']] }, practice: ['turn', 'size', 'nodata'], tool: 'table' },
			{ id: 'weights', title: 'What’s a clue worth?', about: 'Scoring them fairly', parts: [
				{ text: 'You have a map with some known deposits. For each clue, count: <b>how many deposits are on it, and how much ground does it cover?</b>' },
				{ explore: 'weigh', start: { clue: 'fault' } },
				{ text: 'That’s all <b>weights of evidence</b> is. If 80% of deposits are on 20% of the ground, it’s a good clue. If 20% are on 20%, it’s worthless. It’s from medicine, where a symptom’s scored the same way.' },
				{ text: 'You get two numbers. One says how much finding the clue should cheer you up. <b>The other says how much its absence should worry you.</b> Take one from the other, and you have its <b>contrast</b>. Around 0 is nothing, and over 2 or so is strong.' } ],
				check: { ask: 'A clue covers 60% of the map, and has 65% of the deposits. How good is it?', choices: [['Nearly useless', true, 'Yes. Chance alone would give 60%.'], ['Good: it has most of them', false, 'It has most of the ground, too.'], ['The best you can get', false, 'Compare 65 with 60.'], ['It proves there’s none elsewhere', false, 'A third of them are elsewhere.']] }, practice: ['lift', 'contrast'], tool: 'weights' },
			{ id: 'add', title: 'Don’t count it twice', about: 'The easiest way to fool yourself', parts: [
				{ text: 'You can add clues up, <b>but only if each tells you something new</b>.' },
				{ explore: 'twice', start: { many: 4, kind: 'same' } },
				{ text: 'Nearly everyone does this. A target sheet says: “magnetic low, resistivity low, bleaching, clay, low potassium”. It’s five ticks. <b>It’s one thing: altered rock.</b> And it says nothing about source, energy or path.' },
				{ text: 'The six links save you here. <b>Try to have a clue for each, not six for the trap.</b> If you have two for the same one, take the better.' } ],
				check: { ask: 'Which pair of clues adds the most?', choices: [['A deep fault in gravity, and gold in a stream', true, 'Yes. One’s about the pathway, and the other says that metal moved.'], ['A magnetic low, and magnetite destroyed in core', false, 'That’s the same thing twice.'], ['Clay in core, and low resistivity', false, 'The clay’s why the resistivity’s low.'], ['Two EM surveys over the same conductor', false, 'It’s the same conductor.']] }, practice: ['same', 'update'], tool: 'update' },
			{ id: 'learn', title: 'Letting a computer do it', about: 'Good at sums, bad at doubt', parts: [
				{ text: 'With enough layers, a computer can weigh them better than you can. Canada’s Geological Survey has made national maps this way, for nickel, zinc and graphite.' },
				{ explore: 'learn', start: { what: 'few' } },
				{ text: 'The big trouble is always the same: <b>a few dozen known deposits, and no real “no”s</b>. So the map may be showing you where people have looked.' },
				{ text: 'Use it as a well-read friend who’s never been outside. It’ll spot things you’d miss. <b>You ask whether they make sense.</b> The <a href="/guides/prospectivity/">Mineral Prospectivity Mapping and Machine Learning Guide</a> goes through the methods one by one.' } ],
				check: { ask: 'A computer’s map scores 97% when tested on squares picked at random. Should you trust it?', choices: [['Not yet. The test squares sit right beside the lessons', true, 'Yes. Ask how it does on a whole belt that was left out.'], ['Yes, 97% is great', false, 'If nearly every square’s barren, saying “no” every time scores 99%.'], ['No, computers can’t do geology', false, 'They can help a lot. It’s the test that’s weak.'], ['Yes, if it’s a big computer', false, 'Size doesn’t fix a bad test.']] }, practice: ['machine', 'nodata'], tool: 'test' },
			{ id: 'test', title: 'Is the map any good?', about: 'Try it on ones it hasn’t seen', parts: [
				{ explore: 'test', start: { area: 10, map: 'good' } },
				{ text: 'Hide some deposits. Make the map. Then see where they land. <b>If the best 10% of the map holds half of them, it’s worth money.</b>' },
				{ list: ['<b>Hide whole areas,</b> not scattered points', '<b>Or hide by date:</b> make it with what was known in 2000, and see if it finds what came after. It’s the fairest test there is', '<b>Shrinking the ground’s the point.</b> A map that says 60% is “favourable” hasn’t helped'] } ],
				check: { ask: 'Which map would you pay for?', choices: [['Best 5% of the ground has 40% of the hidden deposits', true, 'Yes. That’s 8 times better than chance.'], ['Best 50% has 80%', false, 'That’s only 1.6 times, and half the map’s left to explore.'], ['Best 20% has all of the ones it was made from', false, 'It’s seen those. It proves little.'], ['It has the nicest colours', false, 'They’re all pretty.']] }, practice: ['success', 'lift'], tool: 'test' },
		] },
		{ title: 'Area selection', lessons: [
			{ id: 'shared', title: 'They fail together', about: 'Belts before targets', parts: [
				{ text: 'You have ten targets in one new belt, each with a 6% chance. Is your chance of a find about 46%? <b>No. They all lean on the same belt.</b>' },
				{ explore: 'shared', start: { shared: 30, each: 20, many: 10 } },
				{ text: 'So with a new belt, <b>test the belt first</b>. Ask what would prove that it never worked, and do that before you drill ten holes. If you have two belts, one target in each can beat two in one.' },
				{ text: 'And a first success changes everything: now the belt’s proven, and every other target in it is better.' } ],
				check: { ask: 'A belt has a 25% chance of working. What’s the most that 50 good targets in it can give you?', choices: [['25%', true, 'Right. If the belt’s dead, they all are.'], ['Nearly 100%', false, 'That’s if each stood alone.'], ['50%', false, 'It can’t beat the belt itself.'], ['12.5%', false, 'There’s no need to halve it.']] }, practice: ['play', 'proven'], tool: 'play' },
			{ id: 'cheap', title: 'Cheapest question first', about: 'Kill bad ideas early', parts: [
				{ text: 'You have six questions, and they don’t cost the same.' },
				{ explore: 'cheap', start: { what: 'kept' } },
				{ text: 'Start with the ones that are <b>cheap and likely to fail</b>. A week with old maps can end it for the price of coffee. A good geologist drops most ideas before anyone puts on boots.' },
				{ text: 'And write down what you dropped, and why. <b>The reason may go away</b>: a new age, a new survey, a new kind of deposit.' } ],
				check: { ask: 'Which do you check first, for hot-spring gold in a very old belt?', choices: [['Whether rocks that shallow are still there', true, 'Yes. It’s free, and it’s the most likely thing to kill it.'], ['The trap, with drilling', false, 'That’s the most costly check, and it may be for nothing.'], ['Soil samples', false, 'It’s a fine step, for later.'], ['The gold price', false, 'If there’s none there, it doesn’t matter.']] }, practice: ['first', 'weakest'], tool: 'chain' },
			{ id: 'dam', title: 'Right place, wrong reason', about: 'How Olympic Dam was found', parts: [
				{ explore: 'dam', start: { year: '1969' } },
				{ text: 'People tell this as a story about luck. It’s better than that. They <b>started with source and pathway</b>, chose big coincident targets, drilled under 300 m of cover with nothing at surface, and kept going after eight poor holes.' },
				{ text: 'Years later, deep surveys found narrow paths of odd rock <b>running from the lower crust up to that deposit</b> and its neighbours. The whole system’s there to see, if you look deep enough.' },
				{ text: 'So hold your model loosely. When a hole surprises you, <b>that’s the most useful hole you’ve drilled</b>.' } ],
				check: { ask: 'What’s the lesson from Olympic Dam?', choices: [['Good questions about the system can work, even if the model’s off', true, 'Yes. And watch for what doesn’t fit.'], ['Models are useless', false, 'It’s what got them there.'], ['Always drill ten holes', false, 'They had a reason to keep going: the first one had copper.'], ['Gravity highs are ore', false, 'Most aren’t.']] }, practice: ['surprise', 'proven'], tool: 'chain' },
			{ id: 'yourself', title: 'Do one yourself', about: 'An evening, with free data', parts: [
				{ list: ['<b>Pick a system and a place</b> you know a bit', '<b>Fill in the table</b> with the tool here, and change it to fit', '<b>Get the free data:</b> Saskatchewan’s GeoATLAS, the Geological Survey’s magnetics and gravity, Lithoprobe, and old assessment files', '<b>Score the six links.</b> Be hard on yourself', '<b>Find the weakest one,</b> and the cheapest way to test it', '<b>Say what would make you quit</b>'] },
				{ text: 'Then do the same for a second place, and pick. <b>It’s choosing between two that teaches you the most.</b>' },
				{ text: 'From there: the <a href="/guides/drill-planning/">Drill Planning and Targeting Guide</a> for where the hole goes, the <a href="/guides/maps/">Maps and GIS Guide</a> for putting layers together, and the <a href="/guides/resource-estimation/">Resource Estimation Guide</a> for what you’ve found.' } ],
				check: { ask: 'What makes this science, and not a sales pitch?', choices: [['You said ahead of time what would prove you wrong', true, 'Yes. Then the ground can answer.'], ['It has a coloured map', false, 'So does every sales pitch.'], ['You used a computer', false, 'It doesn’t make the idea better.'], ['Everyone agreed', false, 'Sometimes everyone’s wrong. They were about basement uranium.']] }, practice: ['first', 'clue'], tool: 'table' },
		] },
	];
	const LIST = PARTS.flatMap(({ lessons }) => lessons);
	return { PARTS, LIST, find: id => LIST.find(lesson => lesson.id === id) };
})();
