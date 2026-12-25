// The lessons, in order. Nothing here touches the page.
//   id, title, about     about is the line under its name in the list
//   parts                what's in it, top to bottom: { text }, { heading }, { list } or
//                        { explore, start }: something to play with, from explorers.js
//   check                a question at the end: ask, and choices as [text, isRight, why]
//   practice, tool       the kinds of problem, and the tool, that go with it
const Lessons = (function () {
	const { SILICA, CREW } = Shack;
	const PARTS = [
		{ title: 'At the drill', lessons: [
			{ id: 'rig', title: 'What a diamond drill does', about: 'It cuts a donut, and keeps the hole', parts: [
				{ text: 'A diamond drill spins a hollow pipe with a ring of diamonds on the end. The ring grinds away a donut of rock. The middle’s left standing, slides up inside, and comes out as <b>core</b>: a stick of the earth, in order, from the top down.' },
				{ explore: 'part', start: { part: 'tube' } },
				{ text: 'If you’ve worked on a rig, skip ahead. If you haven’t, go and stand by one for a whole shift. You’ll log better for the rest of your life, because you’ll know <b>what the drill does to rock</b>, and what the rock does by itself.' },
			], check: { ask: 'Why doesn’t the core spin with the rods?', choices: [['It’s held in an inner tube that stays still', true, 'It hangs on a bearing. If that seizes, your core turns to gravel.'], ['It’s too heavy', false, 'A 3 m stick of NQ is about 14 kg.'], ['It does spin', false, 'Then it would be ground to bits.']] }, practice: ['terms', 'part'], tool: 'terms' },
			{ id: 'run', title: 'One run, start to finish', about: 'Drill, break, fetch, empty, send', parts: [
				{ text: 'Core comes up about 3 m at a time. Each round is a <b>run</b>.' },
				{ explore: 'cycle', start: { step: 'cut' } },
				{ text: 'This is why depths can go wrong. If the lifter slips, a piece of core stays standing at the bottom, and comes up <b>with the next run</b>. So one run looks short, and the next too long. The rock’s all there, in the wrong place on paper.' },
				{ explore: 'shift', start: { rate: 8, depth: 200, long: '3' } },
				{ text: '30 to 60 m in a 12-hour shift is common for NQ in good rock. Broken ground, clay, or a stuck rod can make it 5.' },
			], check: { ask: 'One run gives 2.2 m of core out of 3, and the next gives 3.8 out of 3. What happened?', choices: [['0.8 m was left in the hole, and came up later', true, 'Add the two: 6 m out of 6. Nothing’s lost.'], ['0.8 m of core was lost', false, 'Then the next one couldn’t be over 3.'], ['The rock swelled', false, 'Clay does, a bit. Not by 80 cm.']] }, practice: ['cycle'], tool: 'shift' },
			{ id: 'bit', title: 'Bits, metal and water', about: 'Why hard rock needs a soft bit', parts: [
				{ text: 'The diamonds are mixed right through the metal of the bit. As the metal wears, old diamonds drop out and <b>new ones come up</b>. It sharpens itself, if the metal suits the rock.' },
				{ explore: 'bit', start: { rock: 'hard', matrix: 'soft' } },
				{ text: 'So a driller who changes bits a lot isn’t being fussy. The rock changed. <b>That’s geology:</b> write down where.' },
				{ text: 'Water keeps the bit cool, and carries the cuttings up. Drillers add polymers and clay to make it slippery, and to hold the walls of the hole. Ask what’s in it, as some additives can turn up in your assays or your clay samples.' },
			], check: { ask: 'The bit’s changed three times in 20 m, after lasting 150 m. What does it tell a geologist?', choices: [['The rock changed there', true, 'Harder, grittier or broken. Look at the core from those depths.'], ['The driller’s careless', false, 'Look at the rock before you blame anyone.'], ['Nothing', false, 'Drilling speed and bit wear are free data.']] }, practice: ['bit'], tool: 'shift' },
			{ id: 'talk', title: 'Work with the crew', about: 'Who’s who, and what to ask them', parts: [
				{ list: CREW.map(([who, does]) => `<b>${who}:</b> ${does}`) },
				{ text: 'The driller has felt every metre through the levers before you’ve seen any of it. <b>Ask.</b> “Anything change last night?” is the best question in the business.' },
				{ explore: 'water', start: { see: 'none' } },
				{ heading: 'How to get better core' },
				{ list: ['Tell them <b>what you’re looking for</b>, and about when', 'Ask for short runs through it, and be ready to pay for them', 'Thank them for bad news', 'Say when it’s good. Take pictures of their best core back to them', 'Never change their depth or their setup without talking to the foreman'] },
			], check: { ask: 'Two days ago, the return went black at 188 m, and nobody told you. Whose problem is it?', choices: [['Yours. You never asked them to tell you', true, 'Put it on the shift report form, and say why it matters.'], ['The driller’s', false, 'They thought it was only black water.'], ['Nobody’s', false, 'You may have just gone by your target.']] }, practice: ['water', 'rigside'] },
		] },
		{ title: 'Recovery and rock quality', lessons: [
			{ id: 'layout', title: 'Laying it out', about: 'Boxes, blocks and metre marks', parts: [
				{ text: 'Everything you’ll ever say about this hole is hung on its <b>depths</b>. So get those right first.' },
				{ list: ['Lay the boxes in order, and check that <b>none’s missing</b>. Top left is the shallow end, and it reads like a page', '<b>Fit the pieces together.</b> Flip and turn until they lock. A piece that won’t fit might be upside down', 'Check each <b>depth block</b> against your tape', 'Mark every <b>metre</b> on the core, in a colour that shows when it’s wet', 'Draw arrows <b>down the hole</b> on each piece', 'Take out the <b>cave</b>: loose pebbles at the top of a run that belong somewhere higher up', 'Then tag the boxes: hole, box number, from and to. <b>Metal tags.</b> Ink fades'] },
				{ text: 'If the blocks and the tape don’t agree, <b>stop</b>. Look for a short run followed by a long one. Look for rounded ends, where pieces spun and wore away. If you can’t find it, ask the crew while they still remember.' },
			], check: { ask: 'Between two blocks, 3 m apart, your tape says 2.4 m. No sign of grinding. What do you do?', choices: [['Look at the next run, then decide where the gap goes', true, 'If the next one’s long, it was left behind. If not, mark 0.6 m as lost, at the worst-looking spot.'], ['Spread your metre marks out to fit', false, 'Then every depth in the run’s a little wrong, and nobody knows.'], ['Move the block', false, 'Not until you know why.']] }, practice: ['layout'], tool: 'blocks' },
			{ id: 'recovery', title: 'How much came up?', about: 'And what the missing part might be', parts: [
				{ text: '<b>Recovery = core you got ÷ length drilled.</b> Do it for every run.' },
				{ explore: 'pieces', start: { kind: 'solid' } },
				{ text: 'In good rock it’s 95% or more. When it drops, ask <b>what’s missing</b>. It’s hardly ever the hard part. Clay, gouge, soft sulphides and rotten zones wash away, and those are often what you came for.' },
				{ list: ['<b>Under 80%</b> in ore: be careful with any assay from it', '<b>Over 100%:</b> core left by the run before', 'Rubble counts. Push it together into the shape of core, and measure that', 'Write down <b>where</b> in the run you think the gap is'] },
			], check: { ask: 'Recovery’s 60% through your ore. The assay’s 4 g/t. Is it 4 g/t?', choices: [['Nobody knows', true, 'It’s the grade of the part that survived. The rest could be richer, or nothing.'], ['Yes', false, 'Only for what you got.'], ['It’s 2.4 g/t', false, 'That guesses that the missing part had none.']] }, practice: ['recovery'], tool: 'rqd' },
			{ id: 'rqd', title: 'RQD: how broken is it?', about: 'Pieces over 10 cm, and which breaks count', parts: [
				{ text: 'RQD is <b>rock quality designation</b>. Add up the sound pieces that are <b>10 cm or longer</b>, and divide by the length of the run. Mines use it to guess how well a tunnel would stand.' },
				{ list: ['<b>90 to 100:</b> excellent', '<b>75 to 90:</b> good', '<b>50 to 75:</b> fair', '<b>25 to 50:</b> poor', '<b>Under 25:</b> very poor'] },
				{ text: 'Measure along the <b>middle</b> of each piece. And here’s where people go wrong: only count breaks that <b>nature</b> made.' },
				{ explore: 'breaks', start: { kind: 'fresh' } },
				{ text: 'Do it <b>early</b>, before boxes get bumped around. Core breaks more every time it’s moved, and some shales fall apart in days. RQD also depends on the size of the core and the direction of the hole, so write those down.' },
			], check: { ask: 'A run’s 3 m. The helper broke one 40 cm piece in two, to fit it in the box. How does that change RQD?', choices: [['It doesn’t. Fit it back together, and count 40 cm', true, 'The break’s fresh, and man-made.'], ['It lowers it', false, 'Only if you count breaks that people made.'], ['It raises it', false, 'Two pieces aren’t more rock.']] }, practice: ['rqd', 'breaks'], tool: 'rqd' },
			{ id: 'strong', title: 'How strong is the ground?', about: 'Hammers, cracks, RMR and Q', parts: [
				{ text: 'You need a hammer, a knife, and to be honest about how hard you hit it.' },
				{ explore: 'strong', start: { grade: 'R4' } },
				{ text: 'But strong rock can make bad ground. <b>It’s the cracks that fail.</b> So for engineers, log how many sets there are, how far apart, how rough, and what’s on them.' },
				{ explore: 'mass', start: { rqd: 70, sets: '9', coat: '1' } },
				{ text: 'Two scores add all this up. <b>RMR</b> goes to 100, by adding points. <b>Q</b> multiplies and divides, and each ten times is a step. From core, you leave out water and stress, and call it <b>Q′</b> (Q prime).' },
				{ text: 'You won’t design a mine from it. But a mine can’t be designed without it, and <b>nobody can go back and measure it</b> once the core’s cut. So do it in early holes, too. Rusty cracks and lost water matter as well: the <a href="/guides/hydrogeology/">Hydrogeology Guide</a> says why.' },
			], check: { ask: 'Granite you can’t break with a hammer, but three sets of cracks with soft clay on them. How’s the ground?', choices: [['Poor. It’ll slide on the clay', true, 'The rock’s strong, and the blocks still fall.'], ['Excellent. It’s granite', false, 'The rock is. The ground isn’t.'], ['It depends on the colour', false, 'Not this time.']] }, practice: ['strong', 'mass'], tool: 'mass' },
		] },
		{ title: 'Describing the rock', lessons: [
			{ id: 'order', title: 'Look first, write second', about: 'The order that saves the most time', parts: [
				{ text: 'Never start writing at box 1. <b>Walk the whole hole</b> first. By the end, you’ll know there are three rocks, not nine.' },
				{ heading: 'A good order' },
				{ list: ['<b>Quick log</b>, the day it comes in: rock, target, anything odd. One page', 'Lay out, fit, mark metres', '<b>Recovery and RQD</b>', 'Meters: magnetic, scintillometer', '<b>Rock</b>, then <b>alteration</b>, <b>structure</b>, <b>veins</b> and <b>sulphides</b>', 'Mark <b>samples</b>, and the cut line', '<b>Photos</b>, dry and wet', 'Density', '<b>Then</b> cut'] },
				{ text: 'Do one thing down the whole hole, then the next. You’ll be more even than if you do everything for box 1, then everything for box 2.' },
				{ text: '<b>Photograph before cutting.</b> Straight down, even light, a scale and colour card, and the hole and depths in the picture. In ten years, the photos will be used more than your words.' },
			], check: { ask: 'You’ve logged 200 m as “intermediate volcanic”. At box 60, you see that it’s one altered basalt. What would have helped?', choices: [['Walking it all first', true, 'The fresh part at box 60 tells you what the rest used to be.'], ['Logging faster', false, 'You’d be wrong sooner.'], ['More rock codes', false, 'You had plenty.']] }, practice: ['order'], tool: 'done' },
			{ id: 'names', title: 'Naming the rock', about: 'What you see, then what you think', parts: [
				{ text: 'Use the same order every time, so that nothing’s forgotten:' },
				{ list: ['<b>Name</b>, plain and safe', '<b>Colour</b>, wet', '<b>Grain size</b>, and if it’s even', '<b>Minerals</b> you can see, with a rough percent', '<b>Texture:</b> massive, banded, with big crystals, pillows, beds', '<b>Contacts:</b> sharp, faded, broken, chilled. And the angle'] },
				{ text: 'For example: <i>Basalt, dark green, fine grained, 5% white feldspar to 2 mm, massive, with rims of pillows every metre or so. Lower contact sharp, at 60° to the core.</i>' },
				{ text: '<b>Keep what you see apart from what you think.</b> “Rounded pieces of granite in black mud” will be true forever. “Impact breccia” might last until Thursday. Put ideas in their own column, with a question mark.' },
				{ heading: 'Codes' },
				{ text: 'Every project needs a <b>short list</b> of codes, and a rack with a real piece of each. Too many codes is worse than too few: with 60, no two people pick the same one. The <a href="/guides/igneous/">Igneous</a>, <a href="/guides/sedimentary/">Sedimentary</a> and <a href="/guides/metamorphic/">Metamorphic</a> Guides have the names, and the <a href="/rock-classifier/">Rock Classifier</a> helps you pick one.' },
			], check: { ask: 'Which is the better log entry?', choices: [['“Fine, black, soft, smears fingers, shiny on breaks. ?graphitic shale”', true, 'If the name’s wrong, the rest still stands.'], ['“Graphitic shale”', false, 'It might be right. Nobody can check why you said it.'], ['“Black stuff”', false, 'You can do better than that.']] }, practice: ['names'], tool: 'describe' },
			{ id: 'detail', title: 'Lump or split?', about: 'How much detail is enough', parts: [
				{ text: 'Log every centimetre, and nobody will read it. Log only the big units, and you’ll lose the thing you came for.' },
				{ explore: 'detail', start: { least: 0 } },
				{ list: ['Set a <b>usual smallest unit</b> for the project, such as 1 m', 'Go thinner for anything that <b>matters</b>: ore, faults, conductors, dykes, marker beds', 'Keep <b>separate tables</b> for rock, alteration, structure, veins and sulphides. They don’t start and stop together', '<b>No gaps and no overlaps</b> in the rock table. Each “to” is the next “from”', 'Lost core’s a unit, too'] },
			], check: { ask: 'Your rule’s 1 m. You find 15 cm of clay gouge in the middle of a granite. What do you do?', choices: [['Log it, as a structure', true, 'A fault that thin can move ore by a hundred metres.'], ['Skip it. It’s under 1 m', false, 'Rules are for dull things.'], ['Call the metre around it gouge', false, 'Then it’s seven times too thick.']] }, practice: ['detail'], tool: 'done' },
			{ id: 'alter', title: 'Alteration', about: 'What hot water did to it', parts: [
				{ text: 'Ore’s small. The changed rock around it can be <b>a hundred times bigger</b>. So this is often how you find out that you’re close.' },
				{ explore: 'alter', start: { kind: 'sericite' } },
				{ text: 'The hardest part’s knowing what it looked like <b>before</b>. Find the freshest piece in the hole, and keep it beside you.' },
				{ list: ['<b>Weak:</b> you have to look for it', '<b>Moderate:</b> plain to see, and the old texture’s still there', '<b>Strong:</b> the old texture’s going, or gone'] },
				{ text: 'Agree on those words with everyone who logs. Then watch how it <b>changes</b> down the hole, and from hole to hole. It’s the change that points at things. When it matters, back your eye up with a few lab samples: the <a href="/guides/geochemistry/">Geochemistry Guide</a> has alteration indexes.' },
			], check: { ask: 'Two loggers call the same core “weak” and “strong” sericite. How do you fix it?', choices: [['Put three real pieces on a rack: weak, moderate and strong', true, 'Then everybody’s holding theirs up to the same thing.'], ['Average them', false, 'You’d be averaging two people, not two rocks.'], ['Use the more senior one', false, 'Years don’t calibrate eyes.']] }, practice: ['alter'], tool: 'describe' },
			{ id: 'veins', title: 'Veins, and who came first', about: 'Width, angle, filling, rim and order', parts: [
				{ text: 'For each vein that matters, or each kind if there are hundreds:' },
				{ list: ['<b>Width</b>, straight across it', '<b>Angle</b> to the core', '<b>Filling</b>, from the edges to the middle', '<b>Rim:</b> what, and how wide', '<b>How many</b> in a metre', '<b>Which cuts which</b>'] },
				{ text: 'That last one’s gold. A vein that cuts another is <b>younger</b>. Find ten crossings, and you’ve got the history: this fluid, then that one, and gold came with the second.' },
				{ text: 'So give each kind a short name: V1, V2, V3. “Quartz vein” isn’t enough if three different things made quartz veins here, and only one of them brought metal.' },
			], check: { ask: 'V2 cuts V1, and V3 cuts V2. Gold’s only in V2. What did you learn?', choices: [['Gold came in the middle, so V1 and V3 can be barren', true, 'Now you know which veins to chase.'], ['All veins have gold', false, 'You just showed that they don’t.'], ['Gold came last', false, 'V3 came last, and it’s barren.']] }, practice: ['veins'] },
			{ id: 'eye', title: 'How much sulphide?', about: 'Train your eye. It lies upward', parts: [
				{ text: 'Everyone guesses too high, most of all when specks are fine and dark. Try it.' },
				{ explore: 'specks', start: { amount: 5, size: '6' } },
				{ text: 'Practise with the <b>How much is there?</b> problems until you’re close. Then, on core, check a few guesses against assays, every season.' },
				{ heading: 'From percent to grade' },
				{ explore: 'metal', start: { kind: 'cpy', amount: 3 } },
				{ text: 'So 1% chalcopyrite by eye is <b>about half a percent copper</b>. Handy rule for sulphides that are lighter: sphalerite’s nearly 1 to 1 for zinc.' },
				{ list: ['Say <b>how</b> it sits: specks, stringers, patches, or solid', 'Say <b>which</b> sulphide. “5% sulphide” that’s all pyrite is worth nothing', 'Try a magnet: pyrrhotite sticks. A knife: chalcopyrite scratches, and pyrite doesn’t', 'Never say a <b>gold</b> grade by eye. Say “visible gold”, how many grains, how big, and photograph it'] },
			], check: { ask: 'You guess 8% chalcopyrite. The lab says 1.2% copper. Who’s likely right?', choices: [['The lab. You saw about 2%', true, '8% would be about 4% copper. Your eye read high, as eyes do.'], ['You', false, 'You’d need nearly 4%.'], ['Both', false, 'They’re three times apart.']] }, practice: ['eye', 'metal', 'mineral'], tool: 'metal' },
			{ id: 'angles', title: 'Angles, on every piece', about: 'The cheapest useful number in the log', parts: [
				{ text: 'Measure the angle between the <b>core and the plane</b>: beds, veins, contacts, faults, cleavage. It’s called <b>alpha</b>. 90° is straight across, and 10° runs nearly along it. It takes five seconds, and you can do it on any core.' },
				{ list: ['Do it at <b>every contact</b> that matters', 'In a long, dull unit, do bedding or cleavage <b>every 5 to 10 m</b>', 'When it <b>changes</b>, look for a fold or a fault', 'With oriented core, take <b>beta</b> as well, and you get the real strike and dip'] },
				{ text: 'The <a href="/guides/structure/">Structure Guide</a> has lessons and a tool for alpha and beta, and tells you when not to trust an orientation line.' },
				{ heading: 'Faults' },
				{ text: 'Say what it’s made of (gouge, broken rock, or stretched and healed), how wide, the angle, and any grooves. Look hardest <b>where the core’s worst</b>. That’s where they hide.' },
			], check: { ask: 'The core’s perfect for 80 m, then there’s 2 m of rubble with a bit of clay, then it’s perfect again. What’s the rubble?', choices: [['Likely a fault', true, 'And the clay you see is what’s left of more.'], ['Bad drilling', false, 'For just 2 m, in the middle of a good run?'], ['Weathering', false, 'At 80 m down, below fresh rock? It could be, along a fault.']] }, practice: ['angles'] },
		] },
		{ title: 'Sampling', lessons: [
			{ id: 'sample', title: 'Where samples start and stop', about: 'At contacts. Always at contacts', parts: [
				{ explore: 'bag', start: { long: 1 } },
				{ list: ['<b>Never cross a contact</b> that matters', 'Keep lengths in a range, such as <b>0.3 to 1.5 m</b>', 'Inside even rock, use an <b>even length</b>, often 1 m', 'Go <b>several metres past</b> the ore, on both sides', '<b>Lost core</b> is never in a sample', 'Write the from and to on the <b>core</b>, on the <b>tag</b>, and in the <b>log</b>. All three have to match'] },
				{ text: 'Each bag gets a <b>number</b>, and nothing else. The lab shouldn’t know the hole, the depth, or that you’re excited.' },
				{ text: 'If you see gold, tell no one outside the job, photograph it, and <b>sample it like everything else</b>. Don’t break it off for a souvenir. It’s someone’s resource, and maybe someone’s crime.' },
			], check: { ask: 'A 30 cm vein, with 2 m of altered wall on each side. How would you sample?', choices: [['The vein by itself, and the walls in 1 m pieces', true, 'Everyone can see what holds the gold.'], ['One 4.3 m sample', false, 'You’d hide the vein.'], ['Only the vein', false, 'The walls may carry some. And you’ll need the waste grade.']] }, practice: ['bag', 'picks'], tool: 'samples' },
			{ id: 'cut', title: 'Cutting it fairly', about: 'Two halves that say the same thing', parts: [
				{ explore: 'cut', start: { way: 'across' } },
				{ text: 'The <b>geologist draws the cut line</b>, not the person at the saw. It should split every vein evenly. If there’s an orientation line, cut beside it, and keep the half that has it.' },
				{ list: ['Always send the <b>same side</b>', '<b>Clean the saw</b> between samples, and after anything rich', 'Fresh water. Don’t pump rock flour back onto the blade', 'Soft or crumbly: split it with a trowel, down the middle', 'Bag, tag, and <b>seal</b>. Put a number tag in the box, too', 'Keep a list of who had the bags, and when'] },
				{ text: 'Half of a metre of NQ is about 2.4 kg. For coarse gold, that may be too little. Send more: HQ, whole core, or a bigger split at the lab.' },
			], check: { ask: 'Why let the same side go to the lab every time?', choices: [['So that nobody can pick the shinier half', true, 'Not even without knowing it.'], ['The left side’s heavier', false, 'If only it were that simple.'], ['The saw’s set up that way', false, 'It’s a good excuse. It isn’t the reason.']] }, practice: ['weight', 'saw'], tool: 'weight' },
			{ id: 'check', title: 'Checking the lab', about: 'What to slip in, and when to worry', parts: [
				{ text: 'You’re about to spend millions on numbers from a building you’ve never seen. So check them.' },
				{ explore: 'check', start: { kind: 'blank' } },
				{ list: ['About <b>one in twenty</b> of each is common. More for a small program', 'Same bags, next number in line. The lab <b>shouldn’t be able to tell</b>', 'Standards that look like your rock, at the grades you care about', 'Write down <b>what counts as a fail</b> before the results come', 'Look at them <b>the day they arrive</b>, not at the end of the season'] },
				{ text: 'The <a href="/guides/geochemistry/">Geochemistry Guide</a> has a tool that reads your standards, blanks and duplicates, and flags the bad ones. The <a href="/guides/qaqc/">QA/QC Guide</a> has all of it, from planning the checks to writing them up.' },
			], check: { ask: 'A batch has a failed standard, and the best assays of the year. What do you do?', choices: [['Run it again before anyone hears a number', true, 'If it’s real, it’ll be there next week.'], ['Announce it, with a note', false, 'You’d be announcing something you know might be wrong.'], ['Drop the standard', false, 'That’s how careers end.']] }, practice: ['check', 'batch'], tool: 'samples' },
			{ id: 'density', title: 'Weighing it', about: 'Two weights, and one trick for holes', parts: [
				{ text: 'Weigh a dry piece of core. Then hang it in water, and weigh it again. <b>Density = dry ÷ (dry − wet).</b>' },
				{ list: ['Use pieces <b>10 to 20 cm</b> long. Bigger is steadier', 'If it has <b>open holes</b>, seal it with wax or film first. If not, water gets in, and it reads too high', '<b>Dry</b> really means dry: in an oven for porous rock', 'Do <b>waste</b>, too, and every rock type', 'Every 10 to 20 m, and more in ore', 'Check the scale each day on something you know. A piece of aluminium’s 2.70'] },
				{ text: 'Then pin a tag to that piece, and put it back. Someone may want to check you. Why it matters so much is in the <a href="/guides/resource-estimation/">Resource Estimation Guide</a>.' },
			], check: { ask: 'All your densities come out at 1.0 higher than anyone else’s. What’s a likely cause?', choices: [['The hanging weight’s wrong. The basket wasn’t taken off, or the core touched the side', true, 'Check it on the aluminium.'], ['Your rock’s special', false, 'All of it?'], ['The core’s dry', false, 'It should be.']] }, practice: ['density'], tool: 'density' },
			{ id: 'meters', title: 'Meters and guns', about: 'What each one’s good for', parts: [
				{ list: ['<b>Magnetic susceptibility:</b> a reading every metre takes 20 minutes a hole. It finds dykes, altered zones and magnetite, and ties core to your magnetic map. <b>Always worth it</b>', '<b>Handheld XRF:</b> tells you what a mineral is, and shows trends in things like nickel, arsenic or zirconium. Poor for gold. Clean, dry, flat spots, and check it on standards', '<b>Scintillometer:</b> counts gamma rays. Mark hot spots on the core, note the background, and hold it the same way each time', '<b>Infrared (spectral) scanner:</b> names clays and white micas that your eye can’t. Dry core only', '<b>UV lamp:</b> scheelite glows blue-white, and some zinc and oil glow too', '<b>Acid, magnet, knife, hand lens.</b> The four that never need charging'] },
				{ text: 'None of these gives you a <b>grade</b> to put in a news release. They point, and the lab answers. XRF guns make X-rays: keep fingers out of the front, and never point one at anyone.' },
			], check: { ask: 'What’s the best use for a handheld XRF on gold core?', choices: [['Tracking arsenic, or telling two look-alike rocks apart', true, 'Things it can see well, that go along with gold.'], ['Measuring the gold', false, 'It can’t see such small amounts, on such a small spot.'], ['Replacing the lab', false, 'It points. The lab answers.']] }, practice: ['meters'] },
		] },
		{ title: 'Safety', lessons: [
			{ id: 'safe', title: 'The core shack can hurt you', about: 'Saws, dust, backs and rigs', parts: [
				{ explore: 'hazard', start: { kind: 'dust' } },
				{ text: `<b>Dust is the one people shrug at.</b> Saskatchewan’s limit for silica is ${SILICA} mg in a cubic metre of air, averaged over 8 hours. Alberta’s and BC’s are half of that. You can’t see dust that fine. If your shack looks dusty, it’s far over.` },
				{ list: ['Cut <b>wet</b>, and keep the saw in its own room, with a fan pulling air out', 'Hose and mop. <b>Never sweep dry</b>, or use an air hose', 'Wash before eating, and don’t wear your work clothes home', 'Good light, warm floor, tables at waist height. You’ll be here 12 hours'] },
				{ text: 'You have a right to know the hazards, to help fix them, and to <b>refuse</b> work that you believe is unusually dangerous.' },
			], check: { ask: 'The floor’s covered in dry rock flour. How do you clean it?', choices: [['Hose it, or use a proper vacuum', true, 'Keep it out of the air.'], ['Sweep it', false, 'It’d be in everyone’s lungs in a minute.'], ['Blow it out the door with the air hose', false, 'Worse still.']] }, practice: ['hazard'] },
			{ id: 'hot', title: 'Radioactive core', about: 'Time, distance and clean hands', parts: [
				{ text: 'Uranium core gives off gamma rays, and dust and radon that you can breathe in. For most exploring, doses are small. Here’s how to keep them that way.' },
				{ explore: 'dose', start: { rate: 2, hours: 300 } },
				{ list: ['<b>Time:</b> log hot core first, then move it away. Don’t eat lunch beside it', '<b>Distance:</b> it helps more than anything. Keep the boxes you aren’t using at the far end', '<b>Air:</b> a fan, always, and more than you think. Radon builds up overnight, so <b>air the shack out</b> before you start', '<b>Hands:</b> gloves, no smoking, no food, and wash', 'Cut it wet, and catch the sludge. It’s hot, too'] },
				{ heading: 'Saskatchewan’s numbers' },
				{ list: ['The public’s limit is <b>1 mSv a year</b>. If you could go over it, you have to be named a radiation worker, told in writing, and monitored', 'Stored core should average under <b>1 μSv an hour</b>, a metre above it', 'Core over about <b>80 ppm uranium</b> (1 Bq a gram) counts as dangerous goods on the road', 'Tell your supervisor early if you’re <b>pregnant</b>. The limits are lower'] },
				{ text: 'If you’re on a uranium project, there has to be a radiation plan, and someone whose job it is. Read it on your first day, and ask that person about your badge.' },
			], check: { ask: 'You have ten boxes of hot core and 90 plain ones. How do you run your day?', choices: [['Air it out, log the hot ones quickly, move them away, then do the rest', true, 'Less time, and more distance.'], ['Mix them, to average it out', false, 'You’d be beside hot core all day.'], ['Leave them on the next table until last', false, 'You’d be beside them the whole time.']] }, practice: ['dose'], tool: 'dose' },
		] },
		{ title: 'Records and interpretation', lessons: [
			{ id: 'done', title: 'Before you put it away', about: 'Eleven checks, and one last look', parts: [
				{ list: ['Depths add up, with no gaps or overlaps', 'Recovery on every run', 'Photos, wet and dry, that you can really read', 'Every sample in the box has a tag, and is in the list', 'Checks are in', 'Boxes tagged in metal, and stacked where the list says'] },
				{ text: 'Then <b>plot it</b>. Put the log on a section, beside the last hole. Things that looked fine in a table jump out: a dyke that should be here, a contact 20 m off, or a fault you called rubble.' },
				{ text: 'Where all of it is kept, and how to check that the tables agree, is in the <a href="/guides/databases/">Databases Guide</a>.' },
				{ text: '<b>Back it up</b> the same day, in two places. A lost laptop has cost more than a lost hole.' },
				{ text: 'Assays come back in weeks. Go and <b>stand in front of the core again with the numbers</b>. What did 8 g/t look like? What did you miss? Nothing teaches you faster, and hardly anybody does it.' },
			], check: { ask: 'Assays are in. The best one’s in rock you called “barren wall”. What do you do?', choices: [['Go back and look at that half core', true, 'Whatever you see there is what to look for in the next hole.'], ['Change the log to say “ore”', false, 'The rock hasn’t changed. Say what it is.'], ['Blame the lab', false, 'Maybe. Look first.']] }, practice: ['done'], tool: 'done' },
			{ id: 'tell', title: 'So, what’s in the hole?', about: 'The half page that people read', parts: [
				{ text: 'You’ve filled 40 pages. Most people will read half of one. Write that half page well.' },
				{ list: ['<b>What it tested</b>, and the answer', '<b>The three or four things that matter</b>, with depths', '<b>What was different</b> from what you expected', '<b>What’s next</b>, and why', 'A small section'] },
				{ text: 'For example: <i>DP-27-004 tested the conductor at 210 m. It hit 14 m of sheared graphite from 212 m, with 2 m of clay under it. No radioactivity. The clay’s stronger than in 003, so I’d step 50 m east, toward it.</i>' },
				{ text: 'That’s 45 words, and somebody can move a rig with it. How to pick the next hole is in the <a href="/guides/drill-planning/">Drill Planning and Targeting Guide</a>.' },
				{ heading: 'And get better at it' },
				{ list: ['Log 20 m beside someone else, once a season, and compare', 'Go and see the best core in the district. Most companies will show you', 'Keep a small notebook of <b>times you were wrong</b>. It’s the best textbook you’ll own'] },
			], check: { ask: 'Which belongs in the half page?', choices: [['“Alteration gets stronger to the east”', true, 'It tells someone where to go.'], ['“Box 14 was dropped”', false, 'Important, and it goes in the log.'], ['“Core was NQ”', false, 'It’s in the table.']] }, practice: ['tell'], tool: 'describe' },
		] },
	];
	const LIST = PARTS.flatMap(({ lessons }) => lessons);
	return { PARTS, LIST, find: id => LIST.find(lesson => lesson.id === id) };
})();
