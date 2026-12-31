// The lessons, in order. Nothing here touches the page.
//   id, title, about     about is the line under its name in the list
//   parts                what's in it, top to bottom: { text }, { heading }, { list } or
//                        { explore, start }: something to play with, from explorers.js
//   check                a question at the end: ask, and choices as [text, isRight, why]
//   practice, tool       the kinds of problem, and the tool, that go with it
const Lessons = (function () {
	const { SILICA, CREW } = Shack;
	const PARTS = [
		{ title: 'Drilling', lessons: [
			{ id: 'rig', title: 'How a diamond drill works', about: 'It cuts a donut, and keeps the hole', parts: [
				{ text: 'A diamond drill spins a hollow pipe with a ring of diamonds on the end. The ring grinds away a donut of rock. The middle’s left standing, slides up inside, and comes out as <b>core</b>: a stick of the earth, in order, from the top down.' },
				{ explore: 'part', start: { part: 'tube' } },
				{ text: 'If you’ve worked on a rig, skip ahead. If you haven’t, go and stand by one for a whole shift. You’ll log better for the rest of your life, because you’ll know <b>what the drill does to rock</b>, and what the rock does by itself.' },
			], check: { ask: 'Why doesn’t the core spin with the rods?', choices: [['It’s held in an inner tube that stays still', true, 'It hangs on a bearing. If that seizes, your core turns to gravel.'], ['It’s too heavy', false, 'A 3 m stick of NQ is about 14 kg.'], ['It does spin', false, 'Then it would be ground to bits.']] }, practice: ['terms', 'part'], tool: 'terms' },
			{ id: 'run', title: 'The drilling cycle', about: 'Drill, break, fetch, empty, send', parts: [
				{ text: 'Core comes up about 3 m at a time. Each round is a <b>run</b>.' },
				{ explore: 'cycle', start: { step: 'cut' } },
				{ text: 'This is why depths can go wrong. If the lifter slips, a piece of core stays standing at the bottom, and comes up <b>with the next run</b>. So one run looks short, and the next too long. The rock’s all there, in the wrong place on paper.' },
				{ explore: 'shift', start: { rate: 8, depth: 200, long: '3' } },
				{ text: '30 to 60 m in a 12-hour shift is common for NQ in good rock. Broken ground, clay, or a stuck rod can make it 5.' },
			], check: { ask: 'One run gives 2.2 m of core out of 3, and the next gives 3.8 out of 3. What happened?', choices: [['0.8 m was left in the hole, and came up later', true, 'Add the two: 6 m out of 6. Nothing’s lost.'], ['0.8 m of core was lost', false, 'Then the next one couldn’t be over 3.'], ['The rock swelled', false, 'Clay does, a bit. Not by 80 cm.']] }, practice: ['cycle'], tool: 'shift' },
			{ id: 'types', title: 'Kinds of drilling', about: 'What comes up, and how far you can trust it', parts: [
				{ text: 'Not every hole gives you core. What comes up decides what you can log.' },
				{ explore: 'set_types', start: { which: 'Diamond (core)' } },
				{ text: 'The big question for chips is: <b>did they touch the walls on the way up?</b> Inside the pipe, they stay clean. Outside it, every metre above gets a chance to join in.' },
				{ text: 'Which to pick for a program, and what each costs, is in the <a href="/guides/drill-planning/">Drill Planning and Targeting Guide</a>.' },
			], check: { ask: 'A rotary air hole shows a little gold in every metre below a rich zone. What could be going on?', choices: [['Chips from the rich zone are falling in and mixing', true, 'It’s called downhole smearing. Core or RC would tell you.'], ['The gold keeps going', false, 'Maybe. But a slow fade below a rich spot is just what smearing looks like.'], ['The lab’s wrong', false, 'It measured what was in the bag.']] }, practice: ['types'] },
			{ id: 'sizes', title: 'Core barrels and sizes', about: 'BQ to PQ, and one, two or three tubes', parts: [
				{ explore: 'size', start: { which: 'NQ' } },
				{ text: 'Bigger core is heavier, stronger, and breaks less. It costs more, and a rig can’t take it as deep. So holes often start in HQ and <b>reduce</b> to NQ when the ground gets bad.' },
				{ heading: 'How many tubes?' },
				{ list: ['<b>Single:</b> one pipe. The core turns with it, and gets ground up. Only for casing and scraps', '<b>Double:</b> an inner tube that stays still. The standard', '<b>Triple:</b> a thin split liner inside that. You lift it out and open it like a book, so soft core’s never pushed or poured'] },
				{ text: 'A <b>3</b> in the name, such as HQ3, means a triple tube. Its core’s a little thinner, so it doesn’t weigh the same. Write the exact size in the log. Someone will work out densities and weights from it.' },
			], check: { ask: 'Core changes from HQ to NQ at 240 m. What happens to your sample weights?', choices: [['They drop by nearly half', true, 'It goes with the square of the width: (47.6 ÷ 63.5)² is 0.56.'], ['They drop by a quarter', false, 'That’s the change in width. Weight goes with its square.'], ['Nothing', false, 'A metre’s a metre long, but not as thick.']] }, practice: ['sizes'], tool: 'weight' },
			{ id: 'bit', title: 'Bits, matrix and water', about: 'Why hard rock needs a soft bit', parts: [
				{ text: 'The diamonds are mixed right through the metal of the bit. As the metal wears, old diamonds drop out and <b>new ones come up</b>. It sharpens itself, if the metal suits the rock.' },
				{ explore: 'bit', start: { rock: 'hard', matrix: 'soft' } },
				{ text: 'So a driller who changes bits a lot isn’t being fussy. The rock changed. <b>That’s geology:</b> write down where.' },
				{ text: 'Water keeps the bit cool, and carries the cuttings up. Drillers add polymers and clay to make it slippery, and to hold the walls of the hole. Ask what’s in it, as some additives can turn up in your assays or your clay samples.' },
			], check: { ask: 'The bit’s changed three times in 20 m, after lasting 150 m. What does it tell a geologist?', choices: [['The rock changed there', true, 'Harder, grittier or broken. Look at the core from those depths.'], ['The driller’s careless', false, 'Look at the rock before you blame anyone.'], ['Nothing', false, 'Drilling speed and bit wear are free data.']] }, practice: ['bit'], tool: 'shift' },
			{ id: 'params', title: 'Speed, weight and turns', about: 'What the driller’s adjusting', parts: [
				{ text: 'A driller has three main dials: <b>how fast it turns</b>, <b>how hard it’s pushed</b>, and <b>how much water</b>. Together they set how thin a slice each turn takes.' },
				{ explore: 'turns', start: { rpm: 900, rate: 6 } },
				{ list: ['Count turns for each centimetre, and not just turns a minute', 'When speed drops and nothing else changed, <b>the rock got harder</b>', 'When it jumps, it’s softer, broken, or a hole', 'A rattle (“chatter”) means broken rock, or a bent rod'] },
				{ text: 'Many rigs now <b>record all of this</b>, every second. Ask for the file. Plotted beside your log, it finds contacts and faults even where there’s no core. Compare only within the same bit and driller.' },
			], check: { ask: 'The rods turn at 1,000 a minute, and go down 3 m an hour. That’s 200 turns for each centimetre. What’s likely happening?', choices: [['The bit’s polishing', true, 'The diamonds are rubbing. It needs more push, fewer turns, or a softer bit.'], ['All’s well', false, 'About 80 to 100 is usual.'], ['It’s going too fast', false, 'It’s turning fast, and going nowhere.']] }, practice: ['params'] },
			{ id: 'wear', title: 'Reading a worn bit', about: 'It’s been where you can’t go', parts: [
				{ text: 'Ask to see the bit when it comes out. It has touched every centimetre, and it shows.' },
				{ explore: 'set_wear', start: { which: 'Even wear, and sharp diamonds' } },
				{ text: 'Keep a list: <b>bit, depth in, depth out, and how it looked</b>. After five holes, you’ll know which rock eats bits, and so will whoever budgets the next program.' },
			], check: { ask: 'A bit comes out blue and cracked, after losing water at 188 m. What do you note about the core just above there?', choices: [['It may be baked and glazed by the bit', true, 'Heat from a burnt bit can look like alteration.'], ['Nothing', false, 'The last few centimetres could fool the next person.'], ['It’s contact metamorphism', false, 'Of a very local sort: it was the drill.']] }, practice: ['wear'] },
			{ id: 'fluids', title: 'Drilling fluids', about: 'What’s in the water, and in your samples', parts: [
				{ explore: 'set_fluids', start: { which: 'Polymer' } },
				{ list: ['Ask for the <b>data sheet</b> of every product, and keep them with the project', 'Send a little of each to the <b>lab</b> once, so you know what it would add', '<b>Rinse core</b> with clean water before you log or sample it, unless it’s clay or salt', 'Return water carries fine rock. It has to settle in a <b>sump</b> or a tank, and never run into a lake'] },
			], check: { ask: 'Tungsten turns up in one sample every 100 m or so, always 1 m long. What do you check first?', choices: [['The bit changes', true, 'Many bits have tungsten in the matrix. A bad one leaves some on the core.'], ['The geology', false, 'Do check it. After the easy answer.'], ['The lab', false, 'It wouldn’t be that regular.']] }, practice: ['fluids'] },
			{ id: 'overburden', title: 'Overburden and casing', about: 'Getting to rock, and knowing you’re there', parts: [
				{ text: 'Most of Canada’s covered in till, sand and clay. They have to be <b>cased off</b> with pipe before coring can start, and it’s often the slowest part of the hole.' },
				{ heading: 'Is it bedrock, or a boulder?' },
				{ list: ['A boulder ends, with <b>till or sand under it</b>', 'Its rock may not match anything else in the hole', 'The top of real bedrock is often scratched, rusty or rotten', 'Rule of thumb: core <b>at least 3 to 6 m of the same rock</b> before you set casing and call it bedrock'] },
				{ text: '<b>Log the overburden too.</b> How thick, and what’s in it: clay, sand, boulders, water. The next hole’s cost depends on it, and so does anyone reading till samples or planning a pit. The <a href="/guides/glacial/">Glacial Guide</a> helps to tell till from the rest.' },
				{ text: 'If till matters, ask for a <b>sonic</b> rig for a few holes. A diamond drill washes it away, and leaves you some pebbles.' },
			], check: { ask: 'At 18 m, you get 1.2 m of fresh granite. Then the rods drop through sand. What was it?', choices: [['A boulder', true, 'Bedrock doesn’t have sand under it.'], ['Bedrock, with a cave', false, 'In granite? With sand in it?'], ['The end of the hole', false, 'Keep going.']] }, practice: ['overburden'] },
			{ id: 'trouble', title: 'Problems down the hole', about: 'What each one means for your log', parts: [
				{ explore: 'set_trouble', start: { which: 'Stuck rods' } },
				{ text: 'You aren’t there to fix it. You’re there to <b>know what rock it’s in</b>, to say how badly you need the rest of the hole, and to write down what’s lost.' },
				{ list: ['A hole that ends early needs its <b>real end depth</b>, and why', 'If they drill past lost rods, that’s a <b>wedge</b>: a new name, such as 014A, starting at that depth', 'Core from the wedge beside the first hole is a gift. It shows how much changes in half a metre', 'Gear left down there goes in the record. Someone may mine through it'] },
			], check: { ask: 'The hole starts to flow warm, salty water at 610 m. What’s the first thing to do?', choices: [['Tell the foreman and your supervisor right away', true, 'It’ll need sealing, and maybe reporting. It could carry gas.'], ['Collect a sample, then mention it at supper', false, 'Take one, but tell them now.'], ['Pump harder', false, 'Leave that to people who know how.']] }, practice: ['trouble'] },
			{ id: 'surveys', title: 'Downhole surveys', about: 'Where the hole really went', parts: [
				{ text: 'Every hole bends. A <b>survey</b> gives its direction (azimuth) and dip at a depth. Without them, all your careful depths are on a line that isn’t there.' },
				{ explore: 'offline', start: { off: 2, depth: 400 } },
				{ list: ['<b>Magnetic tools</b> are quick. They’re wrong in magnetic rock, and inside or near steel rods. They also read the field’s strength: if that’s odd, don’t trust the shot', '<b>Gyros</b> don’t care about magnets. Some find north by themselves, and others have to be pointed at it', 'Take one <b>just below the casing</b>, then every 15 to 30 m, or a continuous one at the end', 'Check the tool on a <b>test stand</b> at camp, at the start and the end of the season'] },
				{ heading: 'Look at them the same day' },
				{ text: 'Holes bend <b>smoothly</b>. A shot that jumps 5° and comes back is a bad shot. Mark it, leave it in the table, and don’t use it. Also write down <b>which north</b>: magnetic, true or grid. In Saskatchewan, they can be 10° or more apart.' },
			], check: { ask: 'Dips go −60, −59.4, −58.9, −51, −58.1. What do you do with −51?', choices: [['Flag it as bad, and leave it out of the path', true, 'Steel doesn’t bend 8° and back in 60 m.'], ['Average it in', false, 'You’d bend the whole hole with it.'], ['Delete it', false, 'Flag it. Someone may want to know it was there.']] }, practice: ['surveys'], tool: 'path' },
			{ id: 'orient', title: 'Orienting core', about: 'Finding the bottom of the hole on every piece', parts: [
				{ text: 'Core turns as it comes up, so you’ve lost which way it faced. An <b>orientation tool</b> rides with the tube, and remembers which side was down when the core broke. The helper marks the end of the core there.' },
				{ list: ['Lay the run in a <b>V-shaped rail</b>, and lock the pieces together', 'Draw a line along the bottom from that mark, with <b>arrows down the hole</b>', 'Carry it into the next run, if the ends lock', 'See if it meets <b>that run’s own mark</b>'] },
				{ explore: 'lines', start: { off: 10 } },
				{ text: 'That last step’s the one people skip. It’s the only thing that tells you if the line’s any good. <b>Write how far apart they are</b>, for every run, beside the angles you measure from it.' },
				{ text: 'It doesn’t work in vertical holes, as there’s no low side. It won’t work through rubble, either. What to do with alpha and beta, and when not to trust them, is in the <a href="/guides/structure/">Structure Guide</a>.' },
			], check: { ask: 'Runs 1, 2 and 4 line up within 5°. Run 3 is off by 60°. What do you do?', choices: [['Use the line from 2 and 4 through run 3, if the pieces lock', true, 'Three agree, and one doesn’t. Note that you did it.'], ['Use run 3’s own mark', false, 'It’s the odd one out.'], ['Throw all four away', false, 'Three of them agree. That’s good evidence.']] }, practice: ['orient'] },
			{ id: 'talk', title: 'Working with the crew', about: 'Who’s who, and what to ask them', parts: [
				{ list: CREW.map(([who, does]) => `<b>${who}:</b> ${does}`) },
				{ text: 'The driller has felt every metre through the levers before you’ve seen any of it. <b>Ask.</b> “Anything change last night?” is the best question in the business.' },
				{ explore: 'water', start: { see: 'none' } },
				{ heading: 'How to get better core' },
				{ list: ['Tell them <b>what you’re looking for</b>, and about when', 'Ask for short runs through it, and be ready to pay for them', 'Thank them for bad news', 'Say when it’s good. Take pictures of their best core back to them', 'Never change their depth or their setup without talking to the foreman'] },
			], check: { ask: 'Two days ago, the return went black at 188 m, and nobody told you. Whose problem is it?', choices: [['Yours. You never asked them to tell you', true, 'Put it on the shift report form, and say why it matters.'], ['The driller’s', false, 'They thought it was only black water.'], ['Nobody’s', false, 'You may have just gone by your target.']] }, practice: ['water', 'rigside'] },
			{ id: 'report', title: 'Reading a shift report', about: 'Free data, every twelve hours', parts: [
				{ text: 'The driller fills one in for each shift. It’s how they get paid. It’s also a <b>second log</b> of your hole, by someone who was there.' },
				{ explore: 'set_report', start: { which: 'Metres, from and to' } },
				{ text: 'If you sign them, you’re agreeing to <b>pay for what’s on them</b>. Check metres against blocks, hours against the contract, and ask about anything you don’t follow. Do it that day. Nobody remembers Tuesday by Friday.' },
			], check: { ask: 'The report says 45 m, and the blocks say 42. What do you do?', choices: [['Go through it with the driller before you sign', true, 'Usually it’s a slip. Now’s when it’s easy.'], ['Sign it. It’s only 3 m', false, 'You’d be paying for it, and your depths may be off.'], ['Change it to 42 yourself', false, 'It’s their report. Fix it together.']] }, practice: ['report'] },
			{ id: 'closing', title: 'Closing the hole', about: 'Leave it so that nobody has to think about it again', parts: [
				{ text: 'An open hole’s a pipe between waters that never met. When it’s done, it has to be <b>sealed</b>. These are from Saskatchewan’s exploration guidelines (2016). Your permit comes first.' },
				{ explore: 'set_closing', start: { which: 'On the Shield, on land' } },
				{ heading: 'Before the rig leaves' },
				{ list: ['Are <b>all surveys and probes</b> done? After the cement, it’s too late', 'Do you need casing left in, to come back? Get that approved, and cap it', '<b>Write it down:</b> plug depth, cement from and to, bags used, who did it', 'Measure the <b>collar</b> again, with a good GPS', 'Garbage, fuel, sump, trees. Photos before and after'] },
				{ text: 'In those guidelines, spills over 5 L, or any at all within 100 m of water, had to be reported within 24 hours. Find out today’s number to call, and put it on the wall.' },
			], check: { ask: 'You hit 3 m of 2% U₃O₈, from 410 to 413 m. By the guidelines, what gets cemented?', choices: [['At least 400 to 423 m, as well as the top of the hole', true, 'From 10 m above to 10 m below.'], ['410 to 413 m', false, 'It needs 10 m on each side.'], ['Only the top', false, 'Uranium that rich needs its own seal.']] }, practice: ['closing'] },
		] },
		{ title: 'Core handling and recovery', lessons: [
			{ id: 'layout', title: 'Laying out core', about: 'Boxes, blocks and metre marks', parts: [
				{ text: 'Everything you’ll ever say about this hole is hung on its <b>depths</b>. So get those right first.' },
				{ list: ['Lay the boxes in order, and check that <b>none’s missing</b>. Top left is the shallow end, and it reads like a page', '<b>Fit the pieces together.</b> Flip and turn until they lock. A piece that won’t fit might be upside down', 'Check each <b>depth block</b> against your tape', 'Mark every <b>metre</b> on the core, in a colour that shows when it’s wet', 'Draw arrows <b>down the hole</b> on each piece', 'Take out the <b>cave</b>: loose pebbles at the top of a run that belong somewhere higher up', 'Then tag the boxes: hole, box number, from and to. <b>Metal tags.</b> Ink fades'] },
				{ text: 'If the blocks and the tape don’t agree, <b>stop</b>. Look for a short run followed by a long one. Look for rounded ends, where pieces spun and wore away. If you can’t find it, ask the crew while they still remember.' },
			], check: { ask: 'Between two blocks, 3 m apart, your tape says 2.4 m. No sign of grinding. What do you do?', choices: [['Look at the next run, then decide where the gap goes', true, 'If the next one’s long, it was left behind. If not, mark 0.6 m as lost, at the worst-looking spot.'], ['Spread your metre marks out to fit', false, 'Then every depth in the run’s a little wrong, and nobody knows.'], ['Move the block', false, 'Not until you know why.']] }, practice: ['layout'], tool: 'blocks' },
			{ id: 'recovery', title: 'Core recovery', about: 'How much came up, and what the missing part might be', parts: [
				{ text: '<b>Recovery = core you got ÷ length drilled.</b> Do it for every run.' },
				{ explore: 'pieces', start: { kind: 'solid' } },
				{ text: 'In good rock it’s 95% or more. When it drops, ask <b>what’s missing</b>. It’s hardly ever the hard part. Clay, gouge, soft sulphides and rotten zones wash away, and those are often what you came for.' },
				{ list: ['<b>Under 80%</b> in ore: be careful with any assay from it', '<b>Over 100%:</b> core left by the run before', 'Rubble counts. Push it together into the shape of core, and measure that', 'Write down <b>where</b> in the run you think the gap is'] },
			], check: { ask: 'Recovery’s 60% through your ore. The assay’s 4 g/t. Is it 4 g/t?', choices: [['Nobody knows', true, 'It’s the grade of the part that survived. The rest could be richer, or nothing.'], ['Yes', false, 'Only for what you got.'], ['It’s 2.4 g/t', false, 'That guesses that the missing part had none.']] }, practice: ['recovery'], tool: 'rqd' },
			{ id: 'badground', title: 'Core that changes in the box', about: 'Clay, salt, ice and rotten sulphide', parts: [
				{ text: 'Granite will wait for you. Some core won’t. <b>Log that first</b>, whatever its depth.' },
				{ explore: 'set_badground', start: { which: 'Clay that swells' } },
				{ text: 'And tell the crew, <b>before</b> they hose it down to make it look nice.' },
			], check: { ask: 'Ten boxes arrive: two of green clay, and eight of gneiss. What do you do first?', choices: [['Photograph and log the clay', true, 'By tomorrow it’ll have dried, cracked or slumped.'], ['Start at box 1, whatever it is', false, 'The gneiss will be the same next week.'], ['Wash all ten', false, 'You’d wash the clay away.']] }, practice: ['badground'] },
			{ id: 'photo', title: 'Core photography', about: 'What everyone will use after you’re gone', parts: [
				{ explore: 'set_photo', start: { which: 'Set up once' } },
				{ list: ['Take <b>close-ups</b> of anything you’d point at: a contact, a cutting vein, gold, a fault. With a scale and an arrow down the hole', 'Photograph <b>the cut face</b> as well, wet. It’s the best look anyone gets', 'Do it before RQD’s measured only if the core’s about to fall apart'] },
				{ text: 'Software can now read breaks, veins and rock types from photos. It’s only as good as they are. <b>Same height, same light, same names.</b>' },
			], check: { ask: 'Half your photos were taken at noon by a window, and half under lamps. What’s the harm?', choices: [['Colours can’t be compared, by eye or by software', true, 'Bleaching could just be sunshine.'], ['None. They’re in focus', false, 'That’s only half of it.'], ['The files are bigger', false, 'That’s not it.']] }, practice: ['photo'] },
		] },
		{ title: 'Geotechnical logging', lessons: [
			{ id: 'rqd', title: 'RQD', about: 'Pieces over 10 cm, and which breaks count', parts: [
				{ text: 'RQD is <b>rock quality designation</b>. Add up the sound pieces that are <b>10 cm or longer</b>, and divide by the length of the run. Mines use it to guess how well a tunnel would stand.' },
				{ list: ['<b>90 to 100:</b> excellent', '<b>75 to 90:</b> good', '<b>50 to 75:</b> fair', '<b>25 to 50:</b> poor', '<b>Under 25:</b> very poor'] },
				{ text: 'Measure along the <b>middle</b> of each piece. And here’s where people go wrong: only count breaks that <b>nature</b> made.' },
				{ explore: 'breaks', start: { kind: 'fresh' } },
				{ text: 'Do it <b>early</b>, before boxes get bumped around. Core breaks more every time it’s moved, and some shales fall apart in days. RQD also depends on the size of the core and the direction of the hole, so write those down.' },
			], check: { ask: 'A run’s 3 m. The helper broke one 40 cm piece in two, to fit it in the box. How does that change RQD?', choices: [['It doesn’t. Fit it back together, and count 40 cm', true, 'The break’s fresh, and man-made.'], ['It lowers it', false, 'Only if you count breaks that people made.'], ['It raises it', false, 'Two pieces aren’t more rock.']] }, practice: ['rqd', 'breaks'], tool: 'rqd' },
			{ id: 'counted', title: 'Fracture frequency', about: 'What RQD can’t see', parts: [
				{ text: 'RQD treats a 10 cm piece and a 3 m piece the same. So also count the <b>natural breaks in each metre</b>.' },
				{ explore: 'counted', start: { breaks: 6 } },
				{ text: 'That curve is from Priest and Hudson (1976), for breaks spaced at random. It’s a handy check: if you counted 3 a metre, and wrote RQD 40, <b>one of them’s wrong</b>.' },
				{ list: ['In rubble, don’t count forever. Many people write a set number, such as 40 a metre. <b>Agree on it</b>', 'Count each set apart, if you can tell them apart', 'A crack at a low angle to the core gets counted less often than it should'] },
			], check: { ask: 'Two runs both have RQD 100. One has 1 break a metre, and the other has 6, all 15 cm apart. Are they the same rock mass?', choices: [['No. The second’s far more cracked', true, 'Its pieces are just long enough to count.'], ['Yes, RQD says so', false, 'RQD’s stuck at its top.'], ['The second’s better', false, 'More cracks, not fewer.']] }, practice: ['counted'], tool: 'spacing' },
			{ id: 'measured', title: 'Recovery, solid recovery and RQD', about: 'Three numbers that catch each other out', parts: [
				{ list: ['<b>Total recovery (TCR):</b> everything that came up', '<b>Solid recovery (SCR):</b> only the length that’s still a full round', '<b>RQD:</b> only sound pieces 10 cm or longer'] },
				{ explore: 'measured', start: { kind: 'short' } },
				{ text: 'They usually go down in that order. SCR can never beat TCR. If RQD beats SCR, <b>look again</b>: it’s a mistake, or a crack runs down the core and leaves long pieces with no full round. Companies measure SCR in slightly different ways, so read yours.' },
				{ heading: 'By run, or by zone?' },
				{ text: 'Measure by <b>run</b>, as that’s what the drill gives you. Then an engineer groups them into <b>domains</b>: stretches that would behave alike. A 1 m fault inside a 3 m run gets averaged away, so <b>split the run there</b>, and measure each part.' },
			], check: { ask: 'TCR 95, SCR 40, RQD 55. What do you do?', choices: [['Measure it again, and look for a crack running down the core', true, 'RQD above SCR is usually a mistake. A steep crack is the honest reason.'], ['Nothing. It’s ordinary', false, 'RQD’s usually the smallest of the three.'], ['Lower the TCR', false, '95 is ordinary. The odd pair is the other two.']] }, practice: ['measured'], tool: 'rqd' },
			{ id: 'joints', title: 'Describing joints', about: 'Five things to say about a crack', parts: [
				{ text: 'Engineers don’t ask how many cracks there are and then stop. They ask: <b>will it slide?</b>' },
				{ explore: 'set_joints', start: { which: 'Filling' } },
				{ text: 'You don’t need to describe every one. Do each <b>set</b> in each run, and note the <b>worst</b> one. It’s the worst that fails.' },
				{ text: 'These go straight into RMR and Q′, so use the same words that their tables do. The Rock mass rating tool lists them.' },
			], check: { ask: 'Which crack would worry you most in a tunnel roof?', choices: [['Flat, polished, with 3 mm of soft clay', true, 'Nothing’s holding it.'], ['Wavy, rough and clean', false, 'It has to climb over itself to move.'], ['Healed with quartz', false, 'It may be stronger than the rock.']] }, practice: ['joints'], tool: 'mass' },
			{ id: 'strong', title: 'Rock strength and rock mass', about: 'Hammers, cracks, RMR and Q', parts: [
				{ text: 'You need a hammer, a knife, and to be honest about how hard you hit it.' },
				{ explore: 'strong', start: { grade: 'R4' } },
				{ text: 'But strong rock can make bad ground. <b>It’s the cracks that fail.</b> So for engineers, log how many sets there are, how far apart, how rough, and what’s on them.' },
				{ explore: 'mass', start: { rqd: 70, sets: '9', coat: '1' } },
				{ text: 'Two scores add all this up. <b>RMR</b> goes to 100, by adding points. <b>Q</b> multiplies and divides, and each ten times is a step. From core, you leave out water and stress, and call it <b>Q′</b> (Q prime).' },
				{ text: 'You won’t design a mine from it. But a mine can’t be designed without it, and <b>nobody can go back and measure it</b> once the core’s cut. So do it in early holes, too. Rusty cracks and lost water matter as well: the <a href="/guides/hydrogeology/">Hydrogeology Guide</a> says why.' },
			], check: { ask: 'Granite you can’t break with a hammer, but three sets of cracks with soft clay on them. How’s the ground?', choices: [['Poor. It’ll slide on the clay', true, 'The rock’s strong, and the blocks still fall.'], ['Excellent. It’s granite', false, 'The rock is. The ground isn’t.'], ['It depends on the colour', false, 'Not this time.']] }, practice: ['strong', 'mass'], tool: 'mass' },
			{ id: 'squeeze', title: 'Point load testing', about: 'A quick number for strength', parts: [
				{ text: 'Put a piece of core between two blunt points, squeeze until it breaks, and read the load. It takes a minute, and settles arguments about hammers.' },
				{ explore: 'squeeze', start: { load: 12, which: '47.6' } },
				{ list: ['Across the core (diametral): the piece should be <b>longer than it’s wide</b> on each side of the points', 'It has to break <b>through both points</b>. If it broke along an old crack, throw the result out', 'Do <b>ten or more</b> of each rock. Drop the highest and lowest two, and average the rest', 'In foliated rock, test along it and across it. They can differ by three times', 'Note if it’s <b>wet or dry</b>. Wet’s often weaker'] },
				{ text: 'Glasses on, and fingers out. Pieces fly.' },
			], check: { ask: 'A schist gives 2 MPa along its layers, and 7 across. What do you report?', choices: [['Both, and which is which', true, 'It’s weak one way and strong the other. A tunnel will find the weak way.'], ['4.5', false, 'No direction in the rock’s that strong or that weak.'], ['7', false, 'That’s hopeful.']] }, practice: ['squeeze'], tool: 'point' },
			{ id: 'stress', title: 'Signs of stress in core', about: 'Discs, petals and pops', parts: [
				{ text: 'Rock deep down is squeezed from all sides. Cut a core out of it, and it lets go. If the squeeze was hard enough, <b>the core breaks by itself</b>.' },
				{ explore: 'set_stress', start: { which: 'Discs, thick ones' } },
				{ text: 'This matters in deep mines, where walls can burst. It’s also <b>the first warning anyone gets</b>, years before there’s a mine. Don’t count these breaks in RQD. Log them on their own.' },
			], check: { ask: 'At 1,400 m, 6 m of strong granite is in even slices 2 cm thick. What do you write?', choices: [['“Discing, 6 m, 50 a metre”, and tell the engineers', true, 'The rock’s strong. The stress is stronger.'], ['“RQD 0, very poor rock”', false, 'It’d send them after the wrong problem.'], ['“Broken by drilling”', false, 'In a way. But the reason’s what matters.']] }, practice: ['stress'] },
		] },
		{ title: 'Describing the rock', lessons: [
			{ id: 'order', title: 'Order of work', about: 'The order that saves the most time', parts: [
				{ text: 'Never start writing at box 1. <b>Walk the whole hole</b> first. By the end, you’ll know there are three rocks, not nine.' },
				{ heading: 'A good order' },
				{ list: ['<b>Quick log</b>, the day it comes in: rock, target, anything odd. One page', 'Lay out, fit, mark metres', '<b>Recovery and RQD</b>', 'Meters: magnetic, scintillometer', '<b>Rock</b>, then <b>alteration</b>, <b>structure</b>, <b>veins</b> and <b>sulphides</b>', 'Mark <b>samples</b>, and the cut line', '<b>Photos</b>, dry and wet', 'Density', '<b>Then</b> cut'] },
				{ text: 'Do one thing down the whole hole, then the next. You’ll be more even than if you do everything for box 1, then everything for box 2.' },
				{ text: '<b>Photograph before cutting.</b> Straight down, even light, a scale and colour card, and the hole and depths in the picture. In ten years, the photos will be used more than your words.' },
			], check: { ask: 'You’ve logged 200 m as “intermediate volcanic”. At box 60, you see that it’s one altered basalt. What would have helped?', choices: [['Walking it all first', true, 'The fresh part at box 60 tells you what the rest used to be.'], ['Logging faster', false, 'You’d be wrong sooner.'], ['More rock codes', false, 'You had plenty.']] }, practice: ['order'], tool: 'done' },
			{ id: 'names', title: 'Describing and naming rock', about: 'What you see, then what you think', parts: [
				{ text: 'Use the same order every time, so that nothing’s forgotten:' },
				{ list: ['<b>Name</b>, plain and safe', '<b>Colour</b>, wet', '<b>Grain size</b>, and if it’s even', '<b>Minerals</b> you can see, with a rough percent', '<b>Texture:</b> massive, banded, with big crystals, pillows, beds', '<b>Contacts:</b> sharp, faded, broken, chilled. And the angle'] },
				{ text: 'For example: <i>Basalt, dark green, fine grained, 5% white feldspar to 2 mm, massive, with rims of pillows every metre or so. Lower contact sharp, at 60° to the core.</i>' },
				{ text: '<b>Keep what you see apart from what you think.</b> “Rounded pieces of granite in black mud” will be true forever. “Impact breccia” might last until Thursday. Put ideas in their own column, with a question mark.' },
				{ heading: 'Codes' },
				{ text: 'Every project needs a <b>short list</b> of codes, and a rack with a real piece of each. Too many codes is worse than too few: with 60, no two people pick the same one. The <a href="/guides/igneous/">Igneous</a>, <a href="/guides/sedimentary/">Sedimentary</a> and <a href="/guides/metamorphic/">Metamorphic</a> Guides have the names, and the <a href="/rock-classifier/">Rock Classifier</a> helps you pick one.' },
			], check: { ask: 'Which is the better log entry?', choices: [['“Fine, black, soft, smears fingers, shiny on breaks. ?graphitic shale”', true, 'If the name’s wrong, the rest still stands.'], ['“Graphitic shale”', false, 'It might be right. Nobody can check why you said it.'], ['“Black stuff”', false, 'You can do better than that.']] }, practice: ['names'], tool: 'describe' },
			{ id: 'detail', title: 'How much detail to log', about: 'How much detail is enough', parts: [
				{ text: 'Log every centimetre, and nobody will read it. Log only the big units, and you’ll lose the thing you came for.' },
				{ explore: 'detail', start: { least: 0 } },
				{ list: ['Set a <b>usual smallest unit</b> for the project, such as 1 m', 'Go thinner for anything that <b>matters</b>: ore, faults, conductors, dykes, marker beds', 'Keep <b>separate tables</b> for rock, alteration, structure, veins and sulphides. They don’t start and stop together', '<b>No gaps and no overlaps</b> in the rock table. Each “to” is the next “from”', 'Lost core’s a unit, too'] },
			], check: { ask: 'Your rule’s 1 m. You find 15 cm of clay gouge in the middle of a granite. What do you do?', choices: [['Log it, as a structure', true, 'A fault that thin can move ore by a hundred metres.'], ['Skip it. It’s under 1 m', false, 'Rules are for dull things.'], ['Call the metre around it gouge', false, 'Then it’s seven times too thick.']] }, practice: ['detail'], tool: 'done' },
			{ id: 'textures', title: 'Colour, grain size and texture', about: 'The words, and what they should mean', parts: [
				{ text: '<b>Colour:</b> wet, in good light, on a fresh face. Pick from a chart, or at least from a short list. Say what the colour’s <i>in</i>: “grey, with green around veins”.' },
				{ text: '<b>Grain size:</b> use a card and a hand lens. For igneous rock, fine’s under 1 mm. For sediment, sand runs from 1⁄16 to 2 mm. Two scales, so say which rock you mean.' },
				{ heading: 'Texture' },
				{ explore: 'set_textures', start: { which: 'Porphyritic' } },
				{ text: 'When a word’s in doubt, <b>describe it</b>: “white crystals to 4 mm, square, 15%, in fine grey”. That’s longer, and it can’t be wrong.' },
			], check: { ask: 'Your log says “medium grained”. Why might that confuse someone?', choices: [['It’s 1 to 5 mm in granite, and ¼ to ½ mm in sandstone', true, 'The scales differ. The rock’s name helps, and so do millimetres.'], ['It can’t', false, 'Try it on a tuff.'], ['Nobody reads that column', false, 'They do when it’s all that’s left.']] }, practice: ['textures'], tool: 'describe' },
			{ id: 'tests', title: 'Field tests', about: 'Acid, knife, streak, magnet and lamp', parts: [
				{ text: 'Your eyes will fool you. A two-minute test won’t, if you do it properly.' },
				{ explore: 'set_tests', start: { which: 'Acid, 10%' } },
				{ list: ['Work on a <b>fresh</b> face, not a dusty one', 'Do it <b>beside</b> the spot you’ll sample, and not on it', 'Put the result in the log: “fizzes as powder”. It’s worth more than “dolomitic”', 'Still unsure? The <a href="/mineral-identifier/">Mineral Identifier</a> takes what you’ve found, and narrows it down'] },
			], check: { ask: 'A brassy speck. Your knife slides off it, and leaves no mark. What is it likely?', choices: [['Pyrite', true, 'It’s harder than the knife.'], ['Chalcopyrite', false, 'A knife would cut into it.'], ['Gold', false, 'You could dent that with a pin.']] }, practice: ['tests'] },
			{ id: 'volcanic', title: 'Logging volcanic rocks', about: 'Flows, sills, pillows and ash', parts: [
				{ text: 'Old volcanic rocks are green, grey and dull. <b>Shapes and edges</b> tell you more than colour will.' },
				{ explore: 'set_volcanic', start: { which: 'Flow top breccia' } },
				{ text: 'When they’re altered, names from colour are often wrong. A few whole-rock samples, with <b>elements that don’t move</b> (titanium, zirconium), show what they were. See the <a href="/guides/geochemistry/">Geochemistry Guide</a>, and the <a href="/guides/igneous/">Igneous Guide</a> for how each forms.' },
			], check: { ask: 'A fine dark rock has a chilled edge at the bottom, and a bubbly, broken top. What is it?', choices: [['A lava flow, right way up', true, 'It froze on the ground below, and frothed at the top.'], ['A sill', false, 'It’d be chilled at both, with no bubbly rubble.'], ['A lava flow, upside down', false, 'Then the bubbles would be at the bottom.']] }, practice: ['volcanic'] },
			{ id: 'intrusive', title: 'Logging intrusive rocks', about: 'Edges, pieces and percents', parts: [
				{ explore: 'set_intrusive', start: { which: 'A chilled edge' } },
				{ text: 'For dykes, always get <b>both contacts</b>, their angles, and what they cut. A set of dykes is a clock, and a marker you can follow from hole to hole.' },
				{ text: 'Name them with the <a href="/rock-classifier/">Rock Classifier</a>, from mineral percents. If you can’t see the minerals, don’t pretend.' },
			], check: { ask: 'Granite holds sharp pieces of black schist. Which is older?', choices: [['The schist', true, 'It had to be there to be picked up.'], ['The granite', false, 'How would schist get inside solid granite?'], ['Neither', false, 'One’s inside the other.']] }, practice: ['intrusive'] },
			{ id: 'sedimentary', title: 'Logging sedimentary rocks', about: 'Grain size, beds and way up', parts: [
				{ explore: 'set_sedimentary', start: { which: 'Grain size' } },
				{ text: 'Core’s narrow, so big shapes look like something else. A cross-bed a metre high is just <b>a stretch of tilted lines</b>. If the angle changes and changes back within a metre or two, think cross-bedding before you think faults.' },
				{ text: 'The <a href="/guides/sedimentary/">Sedimentary Guide</a> has 49 structures drawn, and a tool that finds folds from which way’s up.' },
			], check: { ask: 'Graded beds get finer down the hole for 60 m, then finer up the hole for the next 80. The hole goes down at −70°. What’s between them?', choices: [['A fold', true, 'Finer is up. So the first part’s upside down, and the next is right way up.'], ['A change in the river', false, 'That changes the grain, and not which way is up.'], ['Nothing', false, 'The sky changed sides.']] }, practice: ['sedimentary'] },
			{ id: 'metamorphic', title: 'Logging metamorphic rocks', about: 'What it is now, and what it was', parts: [
				{ text: 'Two names for each: <b>what you see</b> (biotite-garnet gneiss), and <b>what it was</b> (?mudstone). Maps are drawn from the second.' },
				{ explore: 'set_metamorphic', start: { which: 'Pelitic gneiss' } },
				{ text: 'Banded gneiss tempts you to log every band. Don’t. Log the <b>mix</b>: “60% quartz-feldspar, 40% biotite-garnet, bands 1 to 20 cm”. Split it when the mix changes. More in the <a href="/guides/metamorphic/">Metamorphic Guide</a>.' },
			], check: { ask: 'A gneiss has garnet, sillimanite, a lot of biotite, and some graphite. What was it?', choices: [['Black mud', true, 'Lots of aluminum, and carbon from living things.'], ['Basalt', false, 'You’d see hornblende, and no graphite.'], ['Granite', false, 'It hasn’t the aluminum to spare, or the carbon.']] }, practice: ['metamorphic'] },
			{ id: 'breccias', title: 'Breccias', about: 'Seven ways to break a rock', parts: [
				{ text: '“Breccia” only means <b>broken pieces in something finer</b>. It doesn’t say why. Write the pieces first: how many kinds, how big, how round, and do they touch? Then what’s between them.' },
				{ explore: 'set_breccias', start: { which: 'Hydrothermal breccia' } },
				{ text: 'The best clue’s at the <b>edges</b>. Does it fade into cracked rock that nearly fits together? Or does it stop, sharp?' },
			], check: { ask: 'Angular pieces of basalt float in white quartz with chalcopyrite. Near the edges, they’d fit back together. What is it?', choices: [['Hydrothermal', true, 'Fluid burst it, and minerals filled the gaps.'], ['Fault', false, 'You’d expect ground-up rock, and not clean quartz.'], ['Drillers’', false, 'Quartz doesn’t grow overnight.']] }, practice: ['breccias'] },
			{ id: 'chips', title: 'Logging chips', about: 'When there’s no core', parts: [
				{ text: 'RC gives you a bag of chips for every metre. You lose angles, contacts and textures. You keep <b>rock type, minerals, colour and assays</b>.' },
				{ list: ['<b>Sieve and wash</b> a handful from each metre, and keep some in a <b>chip tray</b>, one slot a metre', 'Log each metre by <b>percent</b>: “70% basalt, 30% quartz vein”. A contact is somewhere inside that metre', 'Look at the <b>biggest</b> chips. They’ve been ground the least', '<b>Weigh the bags.</b> It’s your recovery', 'Note if it’s <b>dry, damp or wet</b>. Once water comes in, fine gold and grades get smeared, and many people stop trusting assays'] },
				{ text: 'A metre of 140 mm hole should give about <b>40 kg</b>. A splitter takes 2 or 3 kg for the lab. If the bags jump from 38 kg to 20, half of that metre went somewhere: into a crack, up the outside, or into the next bag.' },
				{ text: 'Never stand under the cyclone or the hoses. RC runs on air at high pressure, and the <b>dust is silica</b>.' },
			], check: { ask: 'RC bags weigh 38, 40, 17 and 58 kg. What happened in the last two?', choices: [['Part of the third metre came up with the fourth', true, 'They add up to 75, near two full ones. The assays are mixed too.'], ['The rock got lighter, then heavier', false, 'By three times?'], ['Nothing', false, 'Weights should be steady.']] }, practice: ['chips'], tool: 'rcweight' },
		] },
		{ title: 'Alteration, veins and structure', lessons: [
			{ id: 'alter', title: 'Alteration', about: 'What hot water did to it', parts: [
				{ text: 'Ore’s small. The changed rock around it can be <b>a hundred times bigger</b>. So this is often how you find out that you’re close.' },
				{ explore: 'alter', start: { kind: 'sericite' } },
				{ text: 'The hardest part’s knowing what it looked like <b>before</b>. Find the freshest piece in the hole, and keep it beside you.' },
				{ list: ['<b>Weak:</b> you have to look for it', '<b>Moderate:</b> plain to see, and the old texture’s still there', '<b>Strong:</b> the old texture’s going, or gone'] },
				{ text: 'Agree on those words with everyone who logs. Then watch how it <b>changes</b> down the hole, and from hole to hole. It’s the change that points at things. When it matters, back your eye up with a few lab samples: the <a href="/guides/geochemistry/">Geochemistry Guide</a> has alteration indexes.' },
			], check: { ask: 'Two loggers call the same core “weak” and “strong” sericite. How do you fix it?', choices: [['Put three real pieces on a rack: weak, moderate and strong', true, 'Then everybody’s holding theirs up to the same thing.'], ['Average them', false, 'You’d be averaging two people, not two rocks.'], ['Use the more senior one', false, 'Years don’t calibrate eyes.']] }, practice: ['alter'], tool: 'describe' },
			{ id: 'weather', title: 'Weathering and oxidation', about: 'What air and water did from above', parts: [
				{ text: 'Weathering works <b>down from the surface</b>. Alteration came up from below, or along structures. They can both be soft, pale and full of clay, so ask what shape they make: a blanket, or a halo?' },
				{ explore: 'set_weather', start: { which: 'Oxide' } },
				{ text: 'In most of Canada, glaciers scraped the soft stuff off, so it’s thin. But not everywhere: in the Yukon’s unglaciated part, and under old cover like the Athabasca sandstone, it’s still there.' },
			], check: { ask: 'Copper’s 0.3% in rusty rock, 1.8% in a sooty black layer below, then 0.5% in fresh rock. What’s the black layer?', choices: [['Enrichment: copper washed down and dropped', true, 'Chalcocite, just below the old water table.'], ['A lab error', false, 'It’s a classic pattern.'], ['A separate deposit', false, 'It’s the same copper, moved.']] }, practice: ['weather'] },
			{ id: 'veins', title: 'Veins and their order', about: 'Width, angle, filling, rim and order', parts: [
				{ text: 'For each vein that matters, or each kind if there are hundreds:' },
				{ list: ['<b>Width</b>, straight across it', '<b>Angle</b> to the core', '<b>Filling</b>, from the edges to the middle', '<b>Rim:</b> what, and how wide', '<b>How many</b> in a metre', '<b>Which cuts which</b>'] },
				{ text: 'That last one’s gold. A vein that cuts another is <b>younger</b>. Find ten crossings, and you’ve got the history: this fluid, then that one, and gold came with the second.' },
				{ text: 'So give each kind a short name: V1, V2, V3. “Quartz vein” isn’t enough if three different things made quartz veins here, and only one of them brought metal.' },
			], check: { ask: 'V2 cuts V1, and V3 cuts V2. Gold’s only in V2. What did you learn?', choices: [['Gold came in the middle, so V1 and V3 can be barren', true, 'Now you know which veins to chase.'], ['All veins have gold', false, 'You just showed that they don’t.'], ['Gold came last', false, 'V3 came last, and it’s barren.']] }, practice: ['veins'] },
			{ id: 'counts', title: 'Vein density', about: 'Counting and measuring veins, whatever the angle', parts: [
				{ text: 'With hundreds of veins, you can’t describe each. Log them by <b>kind</b>, for every few metres: how many, how thick, and what percent of the rock.' },
				{ explore: 'counts', start: { many: 6, thick: 8, alpha: 40 } },
				{ text: 'So when veins lie at different angles, <b>compare percents, and not counts</b>. To compare counts, divide each by the sine of its angle to the core.' },
				{ list: ['Do it over an <b>even length</b>, such as 1 or 3 m, or by unit', 'Keep kinds apart: V1, V2, V3', 'Veins nearly along the core are easily missed, and can be the most important. If you see one running down it, <b>say so in capitals</b>. The hole may be pointing the wrong way'] },
			], check: { ask: 'Hole A crosses veins at 90° and counts 5 a metre. Hole B crosses the same kind at 30°, and counts 3. Where are they closer together?', choices: [['In B', true, '3 ÷ sin 30° is 6 a metre, straight across.'], ['In A', false, 'Only if you don’t correct for the angle.'], ['The same', false, 'Close. But 6 beats 5.']] }, practice: ['counts'], tool: 'veins' },
			{ id: 'angles', title: 'Core angles', about: 'The cheapest useful number in the log', parts: [
				{ text: 'Measure the angle between the <b>core and the plane</b>: beds, veins, contacts, faults, cleavage. It’s called <b>alpha</b>. 90° is straight across, and 10° runs nearly along it. It takes five seconds, and you can do it on any core.' },
				{ list: ['Do it at <b>every contact</b> that matters', 'In a long, dull unit, do bedding or cleavage <b>every 5 to 10 m</b>', 'When it <b>changes</b>, look for a fold or a fault', 'With oriented core, take <b>beta</b> as well, and you get the real strike and dip'] },
				{ text: 'The <a href="/guides/structure/">Structure Guide</a> has lessons and a tool for alpha and beta, and tells you when not to trust an orientation line.' },
				{ heading: 'Faults' },
				{ text: 'Say what it’s made of (gouge, broken rock, or stretched and healed), how wide, the angle, and any grooves. Look hardest <b>where the core’s worst</b>. That’s where they hide.' },
			], check: { ask: 'The core’s perfect for 80 m, then there’s 2 m of rubble with a bit of clay, then it’s perfect again. What’s the rubble?', choices: [['Likely a fault', true, 'And the clay you see is what’s left of more.'], ['Bad drilling', false, 'For just 2 m, in the middle of a good run?'], ['Weathering', false, 'At 80 m down, below fresh rock? It could be, along a fault.']] }, practice: ['angles'] },
			{ id: 'faultlog', title: 'Logging faults and shear zones', about: 'What it’s made of tells you how deep it was', parts: [
				{ explore: 'set_faultlog', start: { which: 'Gouge' } },
				{ heading: 'For each one' },
				{ list: ['<b>From and to</b>: the damage zone, and the core of it', '<b>Angle</b> of its edges, and of any grooves', '<b>What’s inside</b>, with thickness of the gouge', 'Rock <b>above and below</b>: the same or not?', 'Water lost there? Core lost?', 'Your confidence, and a <b>name</b>, once you’ve seen it in a second hole'] },
				{ text: 'Which way it moved is in the <a href="/guides/structure/">Structure Guide</a>, under kinematic indicators.' },
			], check: { ask: 'Two metres of rubble, no clay, and the same granite on each side. Next hole, the same depth, the same thing. What is it?', choices: [['Likely a fault, with its gouge washed out', true, 'Twice at the same place isn’t luck.'], ['Bad drilling, twice', false, 'At the same depth?'], ['Weathering', false, 'At depth, below fresh rock?']] }, practice: ['faultlog'] },
		] },
		{ title: 'Mineralization', lessons: [
			{ id: 'eye', title: 'Estimating sulphide', about: 'Train your eye. It guesses high', parts: [
				{ text: 'Everyone guesses too high, most of all when specks are fine and dark. Try it.' },
				{ explore: 'specks', start: { amount: 5, size: '6' } },
				{ text: 'Practise with the <b>Estimating percent</b> problems until you’re close. Then, on core, check a few guesses against assays, every season.' },
				{ heading: 'From percent to grade' },
				{ explore: 'metal', start: { kind: 'cpy', amount: 3 } },
				{ text: 'So 1% chalcopyrite by eye is <b>about half a percent copper</b>. Handy rule for sulphides that are lighter: sphalerite’s nearly 1 to 1 for zinc.' },
				{ list: ['Say <b>how</b> it sits: specks, stringers, patches, or solid', 'Say <b>which</b> sulphide. “5% sulphide” that’s all pyrite is worth nothing', 'Try a magnet: pyrrhotite sticks. A knife: chalcopyrite scratches, and pyrite doesn’t', 'Never say a <b>gold</b> grade by eye. Say “visible gold”, how many grains, how big, and photograph it'] },
			], check: { ask: 'You guess 8% chalcopyrite. The lab says 1.2% copper. Who’s likely right?', choices: [['The lab. You saw about 2%', true, '8% would be about 4% copper. Your eye read high, as eyes do.'], ['You', false, 'You’d need nearly 4%.'], ['Both', false, 'They’re three times apart.']] }, practice: ['eye', 'metal', 'mineral'], tool: 'metal' },
			{ id: 'sulphides', title: 'Telling sulphides apart', about: 'Eight of them, and the test for each', parts: [
				{ text: 'Colour’s the first thing you see, and <b>the least reliable</b>. Scratch it, try a magnet, look at the shape, then decide.' },
				{ explore: 'set_sulphides', start: { which: 'Pyrite' } },
				{ text: 'Estimate the <b>total</b> first, then split it: “6% sulphide: 4 pyrite, 1.5 pyrrhotite, 0.5 chalcopyrite”. The parts have to add up. The ratio of one to another often maps better than either one does.' },
			], check: { ask: 'It’s dark brown and shiny, and looks like mica. But the streak’s pale, and there’s a whiff of rotten eggs. What is it?', choices: [['Sphalerite', true, 'Zinc. It’s often missed.'], ['Biotite', false, 'No smell, and it peels into sheets.'], ['Galena', false, 'Grey, heavy, with a dark streak.']] }, practice: ['sulphides'], tool: 'metal' },
			{ id: 'gold', title: 'Visible gold', about: 'What to do in the next ten minutes', parts: [
				{ text: 'It’ll happen, and your heart will jump. Then follow the steps.' },
				{ explore: 'set_gold', start: { which: 'Is it gold?' } },
				{ text: '<b>Most gold is never seen.</b> A rock at 5 g/t has five parts in a million. So sample what gold <i>likes</i>: its veins, its sulphide, its alteration, whether it glitters or not. How to assay coarse gold is in the <a href="/guides/qaqc/">QA/QC Guide</a>.' },
			], check: { ask: 'You see gold in a vein. The rest of the vein, for 2 m, looks the same with none. What do you sample?', choices: [['All of it, with the visible gold in its own sample', true, 'You can’t see most of it. And you need to know what’s around it.'], ['Only the piece with gold', false, 'You’d report 5 cm of glory.'], ['Everything in one bag', false, 'One grain would colour 2 m.']] }, practice: ['gold'] },
			{ id: 'deposits', title: 'What to log for each deposit', about: 'Eight targets, and what matters in each', parts: [
				{ text: 'You can’t write everything. Know what you’re <b>looking for</b>, and what would tell you that you’re close.' },
				{ explore: 'set_deposits', start: { which: 'Volcanic massive sulphide' } },
				{ text: 'But keep your eyes open for what you weren’t sent for. More than one great mine was found by someone looking for something else. The <a href="/guides/deposit/">Deposit Guide</a> has each one in full.' },
			], check: { ask: 'You’re drilling for massive sulphide. You hit a dark green, chlorite-rich pipe with stringers of pyrite and chalcopyrite, and no massive ore. What do you think?', choices: [['You may be right under it', true, 'It’s the plumbing. Work out which way was up, and look there.'], ['It’s barren. Move on', false, 'It’s one of the best clues there is.'], ['It’s a porphyry', false, 'It could fool you. Look at the rocks around it.']] }, practice: ['deposits'] },
		] },
		{ title: 'Sampling and measurement', lessons: [
			{ id: 'sample', title: 'Sample intervals', about: 'At contacts. Always at contacts', parts: [
				{ explore: 'bag', start: { long: 1 } },
				{ list: ['<b>Never cross a contact</b> that matters', 'Keep lengths in a range, such as <b>0.3 to 1.5 m</b>', 'Inside even rock, use an <b>even length</b>, often 1 m', 'Go <b>several metres past</b> the ore, on both sides', '<b>Lost core</b> is never in a sample', 'Write the from and to on the <b>core</b>, on the <b>tag</b>, and in the <b>log</b>. All three have to match'] },
				{ text: 'Each bag gets a <b>number</b>, and nothing else. The lab shouldn’t know the hole, the depth, or that you’re excited.' },
				{ text: 'If you see gold, tell no one outside the job, photograph it, and <b>sample it like everything else</b>. Don’t break it off for a souvenir. It’s someone’s resource, and maybe someone’s crime.' },
			], check: { ask: 'A 30 cm vein, with 2 m of altered wall on each side. How would you sample?', choices: [['The vein by itself, and the walls in 1 m pieces', true, 'Everyone can see what holds the gold.'], ['One 4.3 m sample', false, 'You’d hide the vein.'], ['Only the vein', false, 'The walls may carry some. And you’ll need the waste grade.']] }, practice: ['bag', 'picks'], tool: 'samples' },
			{ id: 'cut', title: 'Cutting and splitting core', about: 'Two halves that say the same thing', parts: [
				{ explore: 'cut', start: { way: 'across' } },
				{ text: 'The <b>geologist draws the cut line</b>, not the person at the saw. It should split every vein evenly. If there’s an orientation line, cut beside it, and keep the half that has it.' },
				{ list: ['Always send the <b>same side</b>', '<b>Clean the saw</b> between samples, and after anything rich', 'Fresh water. Don’t pump rock flour back onto the blade', 'Soft or crumbly: split it with a trowel, down the middle', 'Bag, tag, and <b>seal</b>. Put a number tag in the box, too', 'Keep a list of who had the bags, and when'] },
				{ text: 'Half of a metre of NQ is about 2.4 kg. For coarse gold, that may be too little. Send more: HQ, whole core, or a bigger split at the lab.' },
			], check: { ask: 'Why let the same side go to the lab every time?', choices: [['So that nobody can pick the shinier half', true, 'Not even without knowing it.'], ['The left side’s heavier', false, 'If only it were that simple.'], ['The saw’s set up that way', false, 'It’s a good excuse. It isn’t the reason.']] }, practice: ['weight', 'saw'], tool: 'weight' },
			{ id: 'half', title: 'Half, quarter or whole core', about: 'How much to send, and what to keep', parts: [
				{ explore: 'half', start: { way: '0.5', size: '47.6' } },
				{ text: 'Saskatchewan’s rules for mineral claims say to <b>keep the core</b>, and let you use <b>up to half</b>, split lengthwise, for tests. To use more, you need the minister’s permission. Check the current regulation before you plan on whole core.' },
				{ list: ['A <b>field duplicate</b> can be the other half or two quarters. Quarters scatter more, just for being small. Say which', 'For a very important zone, some people <b>drill it twice</b>: a wedge gives you fresh core for the lab', 'Whole-core assays with nothing kept are part of how <b>Bre-X</b> went unnoticed for years'] },
			], check: { ask: 'Your boss wants to send all of the core from the ore zone, to save cutting time. What do you say?', choices: [['Keep half, unless there’s a real reason and written permission', true, 'It’s the only proof you’ll have. And it’s likely the law here.'], ['Fine. We have photos', false, 'You can’t assay a photo.'], ['Send three-quarters', false, 'That’s over half, too.']] }, practice: ['half'], tool: 'weight' },
			{ id: 'other', title: 'Samples for other tests', about: 'Chemistry, clays, strength, acid and age', parts: [
				{ text: 'Assays are only one use for core. The rest have to be <b>picked before the saw</b>, or before the core dries out.' },
				{ explore: 'set_other', start: { which: 'Whole-rock chemistry' } },
				{ text: 'Put them in the sample table, with their <b>own kind of number</b>. Mark the gap in the box with a block: who took it, what for, and when.' },
			], check: { ask: 'The engineers ask for 20 strength samples, and all your core’s been cut in half. What do you tell them?', choices: [['They’ll have to come from the next holes', true, 'It needs whole rounds. Ask them before the program next time.'], ['Use half core', false, 'It won’t break the way the test needs.'], ['Glue it', false, 'You’d be testing glue.']] }, practice: ['other'] },
			{ id: 'check', title: 'Quality control samples', about: 'What to slip in, and when to worry', parts: [
				{ text: 'You’re about to spend millions on numbers from a building you’ve never seen. So check them.' },
				{ explore: 'check', start: { kind: 'blank' } },
				{ list: ['About <b>one in twenty</b> of each is common. More for a small program', 'Same bags, next number in line. The lab <b>shouldn’t be able to tell</b>', 'Standards that look like your rock, at the grades you care about', 'Write down <b>what counts as a fail</b> before the results come', 'Look at them <b>the day they arrive</b>, not at the end of the season'] },
				{ text: 'The <a href="/guides/geochemistry/">Geochemistry Guide</a> has a tool that reads your standards, blanks and duplicates, and flags the bad ones. The <a href="/guides/qaqc/">QA/QC Guide</a> has all of it, from planning the checks to writing them up.' },
			], check: { ask: 'A batch has a failed standard, and the best assays of the year. What do you do?', choices: [['Run it again before anyone hears a number', true, 'If it’s real, it’ll be there next week.'], ['Announce it, with a note', false, 'You’d be announcing something you know might be wrong.'], ['Drop the standard', false, 'That’s how careers end.']] }, practice: ['check', 'batch'], tool: 'samples' },
			{ id: 'density', title: 'Measuring density', about: 'Two weights, and one trick for holes', parts: [
				{ text: 'Weigh a dry piece of core. Then hang it in water, and weigh it again. <b>Density = dry ÷ (dry − wet).</b>' },
				{ list: ['Use pieces <b>10 to 20 cm</b> long. Bigger is steadier', 'If it has <b>open holes</b>, seal it with wax or film first. If not, water gets in, and it reads too high', '<b>Dry</b> really means dry: in an oven for porous rock', 'Do <b>waste</b>, too, and every rock type', 'Every 10 to 20 m, and more in ore', 'Check the scale each day on something you know. A piece of aluminium’s 2.70'] },
				{ text: 'Then pin a tag to that piece, and put it back. Someone may want to check you. Why it matters so much is in the <a href="/guides/resource-estimation/">Resource Estimation Guide</a>.' },
			], check: { ask: 'All your densities come out at 1.0 higher than anyone else’s. What’s a likely cause?', choices: [['The hanging weight’s wrong. The basket wasn’t taken off, or the core touched the side', true, 'Check it on the aluminium.'], ['Your rock’s special', false, 'All of it?'], ['The core’s dry', false, 'It should be.']] }, practice: ['density'], tool: 'density' },
			{ id: 'meters', title: 'Handheld instruments', about: 'What each one’s good for', parts: [
				{ list: ['<b>Magnetic susceptibility:</b> a reading every metre takes 20 minutes a hole. It finds dykes, altered zones and magnetite, and ties core to your magnetic map. <b>Always worth it</b>', '<b>Handheld XRF:</b> tells you what a mineral is, and shows trends in things like nickel, arsenic or zirconium. Poor for gold. Clean, dry, flat spots, and check it on standards', '<b>Scintillometer:</b> counts gamma rays. Mark hot spots on the core, note the background, and hold it the same way each time', '<b>Infrared (spectral) scanner:</b> names clays and white micas that your eye can’t. Dry core only', '<b>UV lamp:</b> scheelite glows blue-white, and some zinc and oil glow too', '<b>Acid, magnet, knife, hand lens.</b> The four that never need charging'] },
				{ text: 'None of these gives you a <b>grade</b> to put in a news release. They point, and the lab answers. XRF guns make X-rays: keep fingers out of the front, and never point one at anyone.' },
			], check: { ask: 'What’s the best use for a handheld XRF on gold core?', choices: [['Tracking arsenic, or telling two look-alike rocks apart', true, 'Things it can see well, that go along with gold.'], ['Measuring the gold', false, 'It can’t see such small amounts, on such a small spot.'], ['Replacing the lab', false, 'It points. The lab answers.']] }, practice: ['meters'] },
			{ id: 'scanners', title: 'Core scanners and machine learning', about: 'What a machine sees, and what it can’t', parts: [
				{ text: 'A trailer can now scan boxes of core and send back minerals, elements, photos and breaks within days. Companies are using them, and Canada has begun scanning public core, too: a national <b>digital core library</b> was at work in three jurisdictions by late 2026, with Manitoba and Ontario the newest.' },
				{ explore: 'set_scanners', start: { which: 'Hyperspectral' } },
				{ heading: 'So what’s left for you?' },
				{ list: ['<b>Which cuts which</b>, and what it means', 'Deciding if a break’s real, and what’s missing', 'Noticing that something doesn’t fit', 'Choosing what to scan, and checking what it says', 'Telling the drill where to go next'] },
				{ text: 'Use it as a <b>second logger</b> who’s steady, quick, and has never been outside. Where you two disagree, go and look. How the models work is in the <a href="/guides/machine-learning/">Machine Learning Guide</a>.' },
			], check: { ask: 'A model was trained on 50 holes from the north zone. You run it on the south zone, and it’s “95% confident”. Do you trust it?', choices: [['Not until you’ve checked it on some south zone core', true, 'It’s only confident about what it’s seen. New rocks get old names.'], ['Yes, 95% is high', false, 'It doesn’t know what it doesn’t know.'], ['No, never', false, 'It may do well. Test it.']] }, practice: ['scanners'] },
			{ id: 'probes', title: 'Downhole probes', about: 'Matching the hole to the core', parts: [
				{ text: 'Core tells you what came up. A probe on a cable reads <b>the rock that’s still there</b>, lost core and all.' },
				{ explore: 'set_probes', start: { which: 'Gamma' } },
				{ heading: 'Line up the depths' },
				{ text: 'The cable and the blocks never quite agree. Rods get miscounted, and cable stretches. So match a few sharp edges that both can see.' },
				{ explore: 'shiftdown', start: { off: 0 } },
				{ text: 'Run them <b>before the hole’s closed</b>, and while it’s still open. How each one works is in the <a href="/guides/geophysics/">Geophysics Guide</a>, with a tool for turning gamma into uranium grade.' },
			], check: { ask: 'You recovered 40% of a uranium zone. What could fill in the rest?', choices: [['A calibrated gamma probe', true, 'It reads the walls. Say that it’s a probe grade, “eU₃O₈”, and not an assay.'], ['Doubling the assay', false, 'You don’t know what washed out.'], ['The next hole', false, 'That’s a different place.']] }, practice: ['probes'] },
		] },
		{ title: 'Safety', lessons: [
			{ id: 'safe', title: 'Core shack safety', about: 'Saws, dust, backs and rigs', parts: [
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
			{ id: 'field', title: 'Hazards in the field', about: 'Ice, helicopters, roads, cold and bears', parts: [
				{ explore: 'set_field', start: { which: 'Driving' } },
				{ text: 'This is only a reminder. Get the <b>training</b> your site asks for, and follow its plan over anything here.' },
				{ list: ['Someone always knows <b>where you are</b>, and when you’ll be back', 'You know how to call for help <b>from that exact spot</b>, and what the plan is if weather stops the helicopter', 'First aid kit, and someone who’s trained, in the shack as well as at the drill', 'If a job feels wrong, stop. Nobody was ever sent home for asking'] },
			], check: { ask: 'It’s 10 p.m., you’ve been up since 5, and the drill’s 90 minutes away on gravel. They want you to see the core tonight. What’s wise?', choices: [['Ask for photos, and go in the morning', true, 'The core will still be there. Tired driving kills more people than rigs do.'], ['Go, with coffee', false, 'Coffee doesn’t replace sleep.'], ['Go, and sleep there', false, 'You still have to get there.']] }, practice: ['field'] },
		] },
		{ title: 'Records and interpretation', lessons: [
			{ id: 'tables', title: 'The tables behind a log', about: 'What goes where, so that software can use it', parts: [
				{ text: 'A log isn’t a document any more. It’s <b>a set of tables</b> that share a hole name and depths.' },
				{ explore: 'set_tables', start: { which: 'Lithology' } },
				{ heading: 'Let the computer catch it' },
				{ list: ['Depths past the end of the hole', 'Gaps and overlaps', 'Codes that aren’t on the list', 'Percents over 100', 'The same sample number twice', 'RQD higher than recovery'] },
				{ text: 'Run those checks <b>each evening</b>, while the core’s still on the table. The <a href="/guides/databases/">Databases Guide</a> shows how to build them. Paper’s a fine backup when the tablet freezes. Just type it in the same day.' },
			], check: { ask: 'Where does “?impact melt, ask Sue” belong?', choices: [['In the comments', true, 'Codes are for sorting. Ideas and questions go in words.'], ['As a new rock code', false, 'Then there’s one code for every thought.'], ['Nowhere', false, 'It might be the best line in the log.']] }, practice: ['tables'] },
			{ id: 'same', title: 'Agreeing with other loggers', about: 'How to measure it, and what to do about it', parts: [
				{ text: 'Two geologists, one hole, and two different logs. It’s normal. It’s a problem only if <b>nobody checks</b>.' },
				{ text: 'Have two people log the same 50 m, without talking. Then compare, metre by metre. Some of it will match <b>by luck</b>, so a score called <b>kappa</b> takes the luck off: 0 is guessing, and 1 is perfect.' },
				{ explore: 'same', start: { same: 80, common: 70 } },
				{ list: ['Look at <b>which codes get swapped</b>. It’s usually one pair', 'Put real pieces of those two on the rack, and agree on the test that splits them', 'Can’t split them? <b>Join them</b> into one code', 'Do it again at the start of each season, and when someone new comes', 'And do it <b>with yourself</b>: log a hole you did last year'] },
			], check: { ask: 'You two agree 90% of the time. The hole’s 95% granite. How good is that?', choices: [['Not good. Luck alone gives about 90%', true, 'You’d get there by both writing “granite” most of the time.'], ['Excellent', false, 'Look at the other 5%.'], ['Perfect', false, '90 isn’t 100, either.']] }, practice: ['same'], tool: 'agree' },
			{ id: 'speed', title: 'Keeping up with the drill', about: 'Metres a day, and what to give up', parts: [
				{ text: 'The rig doesn’t wait. Two shifts can bring you 60 to 100 m a day. Work out what you can do <b>before</b> there are 400 boxes outside.' },
				{ explore: 'speed', start: { log: 5, geo: 2, rest: 2 } },
				{ heading: 'When you’re behind' },
				{ list: ['<b>Never skip:</b> depths, recovery, photos, the quick log, and the target zone', '<b>Go lighter:</b> long, dull stretches. Bigger units, fewer words', '<b>Hand over:</b> a technician can lay out, measure RQD, read meters and take photos', '<b>Say so.</b> “I’m 200 m behind, and I need a second person until Friday” is good news early, and bad news late'] },
				{ text: 'Plan the week by the <b>core that can’t wait</b>, then the hole that decides where the rig goes next.' },
			], check: { ask: 'You’re three holes behind, and the rig moves tomorrow. What do you do today?', choices: [['Quick logs of all three, target zones first', true, 'The rig’s next move depends on them. Details can wait.'], ['Finish the first one properly', false, 'You’d know all about a hole that no longer matters.'], ['Ask the rig to stop', false, 'It’d cost thousands a day. Try the quick logs.']] }, practice: ['speed'], tool: 'speed' },
			{ id: 'correlate', title: 'Correlating between holes', about: 'Joining the dots, and testing the lines', parts: [
				{ text: 'One hole’s a line. The geology’s in <b>what you draw between them</b>. Do it while you’re logging, on paper, badly.' },
				{ explore: 'set_correlate', start: { which: 'Marker beds' } },
				{ text: 'Then <b>predict</b>: “In the next hole, the chert’s at 140 m.” If it’s there, your picture’s good. If it isn’t, you’ve learned more than if it had been.' },
				{ text: 'Sections are in the <a href="/guides/structure/">Structure Guide</a>, and full 3D models in the <a href="/guides/resource-estimation/">Resource Estimation Guide</a>.' },
			], check: { ask: 'Your section joins two contacts with a line at 25° to the hole. In both holes, that contact’s at 70° to the core. What’s wrong?', choices: [['Those can’t be the same flat contact', true, 'There’s a fault, a fold, or you’ve joined the wrong two.'], ['Nothing. Angles are rough', false, 'Not by 45°.'], ['The core’s upside down', false, 'The angle to the core stays the same.']] }, practice: ['correlate'] },
			{ id: 'done', title: 'Finishing the log', about: 'Eleven checks, and one last look', parts: [
				{ list: ['Depths add up, with no gaps or overlaps', 'Recovery on every run', 'Photos, wet and dry, that you can really read', 'Every sample in the box has a tag, and is in the list', 'Checks are in', 'Boxes tagged in metal, and stacked where the list says'] },
				{ text: 'Then <b>plot it</b>. Put the log on a section, beside the last hole. Things that looked fine in a table jump out: a dyke that should be here, a contact 20 m off, or a fault you called rubble.' },
				{ text: 'Where all of it is kept, and how to check that the tables agree, is in the <a href="/guides/databases/">Databases Guide</a>.' },
				{ text: '<b>Back it up</b> the same day, in two places. A lost laptop has cost more than a lost hole.' },
				{ text: 'Assays come back in weeks. Go and <b>stand in front of the core again with the numbers</b>. What did 8 g/t look like? What did you miss? Nothing teaches you faster, and hardly anybody does it.' },
			], check: { ask: 'Assays are in. The best one’s in rock you called “barren wall”. What do you do?', choices: [['Go back and look at that half core', true, 'Whatever you see there is what to look for in the next hole.'], ['Change the log to say “ore”', false, 'The rock hasn’t changed. Say what it is.'], ['Blame the lab', false, 'Maybe. Look first.']] }, practice: ['done'], tool: 'done' },
			{ id: 'store', title: 'Storing core', about: 'So that someone can find it in 2057', parts: [
				{ text: 'It cost hundreds of dollars a metre to get. Keeping it costs almost nothing. And in Saskatchewan, on mineral claims, <b>it’s the rule</b>.' },
				{ explore: 'set_store', start: { which: 'Keep it' } },
				{ text: 'Draw a <b>map of the racks</b>, give each a number, and put the location in the database. “Behind the shop” means nothing after two owners.' },
			], check: { ask: 'The project’s been dropped. What happens to the core?', choices: [['Find out what your permit and the regulations ask, before anyone leaves', true, 'It may have to be kept, moved or handed in. The province can ask for it.'], ['Burn the boxes', false, 'It’s the only lasting thing you made.'], ['Leave it by the lake', false, 'Not within 100 m of water, for a start.']] }, practice: ['store'] },
			{ id: 'relog', title: 'Re-logging old core', about: 'The cheapest drilling there is', parts: [
				{ text: 'Someone drilled your ground in 1978, for something else. If the core still exists, you can look at it with new eyes for the price of a truck and a week.' },
				{ explore: 'set_relog', start: { which: 'Find it' } },
				{ text: 'No core? An old log’s still worth reading for what it <b>describes</b>. “Soft black slippery rock, lost core” needs no translating.' },
			], check: { ask: 'An old log says “barren graphitic fault, 3 m, not sampled”. You’re after uranium. What do you do?', choices: [['Try hard to find that core', true, 'It’s what you’d drill for. It may be sitting in a rack.'], ['Skip it. It’s barren', false, 'They didn’t sample it. How would they know?'], ['Drill beside it', false, 'Maybe. Look first: it’s free.']] }, practice: ['relog'] },
			{ id: 'tell', title: 'Summarizing the hole', about: 'The half page that people read', parts: [
				{ text: 'You’ve filled 40 pages. Most people will read half of one. Write that half page well.' },
				{ list: ['<b>What it tested</b>, and the answer', '<b>The three or four things that matter</b>, with depths', '<b>What was different</b> from what you expected', '<b>What’s next</b>, and why', 'A small section'] },
				{ text: 'For example: <i>DP-27-004 tested the conductor at 210 m. It hit 14 m of sheared graphite from 212 m, with 2 m of clay under it. No radioactivity. The clay’s stronger than in 003, so I’d step 50 m east, toward it.</i>' },
				{ text: 'It’s short, and somebody can move a rig with it. How to pick the next hole is in the <a href="/guides/drill-planning/">Drill Planning and Targeting Guide</a>.' },
				{ heading: 'And get better at it' },
				{ list: ['Log 20 m beside someone else, once a season, and compare', 'Go and see the best core in the district. Most companies will show you', 'Keep a small notebook of <b>times you were wrong</b>. It’s the best textbook you’ll own'] },
			], check: { ask: 'Which belongs in the half page?', choices: [['“Alteration gets stronger to the east”', true, 'It tells someone where to go.'], ['“Box 14 was dropped”', false, 'Important, and it goes in the log.'], ['“Core was NQ”', false, 'It’s in the table.']] }, practice: ['tell'], tool: 'describe' },
		] },
		{ title: 'Real holes', lessons: [
			{ id: 'athabasca', title: 'Logging an Athabasca hole', about: 'From sandstone to graphitic fault', parts: [
				{ text: 'The Athabasca Basin has the richest uranium in the world, and it hides. You’re often logging <b>hundreds of metres of sandstone</b> to look for changes you could easily call dull.' },
				{ explore: 'set_athabasca', start: { which: 'Sandstone' } },
				{ list: ['<b>Be even.</b> The same columns, every few metres, from top to bottom. The pattern only shows if nobody got bored', 'Note <b>friable</b> (crumbly) sand, and how much', '<b>Clay samples</b> on a fixed spacing, whatever it looks like', 'Go <b>well into the basement</b>. Some of the best finds are far below the unconformity'] },
				{ text: 'Why it’s there at all is in the <a href="/guides/mineral-systems/">Mineral Systems Guide</a>, and the names of the basement’s parts are in <a href="/geology/geologic-domains/">Geologic Domains</a>.' },
			], check: { ask: 'In hole 5, the unconformity’s at 402 m. In hole 6, 60 m away, it’s at 377. Both start at the same height, and are vertical. What’s between them?', choices: [['Likely a fault that lifted hole 6’s side', true, '25 m over 60 m is a lot for an old land surface. And that’s where uranium likes to be.'], ['Nothing. It’s hilly', false, 'It can be. But check for a fault first.'], ['A mistake', false, 'Check the blocks. Then get excited.']] }, practice: ['athabasca'] },
			{ id: 'sask', title: 'Holes that mattered in Saskatchewan', about: 'Uranium, diamonds, metal and a meteorite', parts: [
				{ explore: 'cases_sask', start: { which: 'Arrow, hole RK-14-21' } },
				{ text: 'None of these looked like much on a map. In each, <b>somebody described what came up</b>, and somebody else believed them.' },
			], check: { ask: 'What do McArthur River and Arrow have in common, for a logger?', choices: [['Clues in the rock kept people going', true, 'Alteration and structure said that it was worth another hole.'], ['They were found by luck', false, 'Some. Mostly by reading core.'], ['They were at surface', false, 'One’s over 500 m down.']] }, practice: ['cases-sask'], tool: 'cases' },
			{ id: 'canada', title: 'Discovery holes in Canada', about: 'What it looked like in the box', parts: [
				{ explore: 'cases_canada', start: { which: 'Kidd Creek, hole K-55' } },
				{ text: 'Look at how many <b>earlier holes</b> there were. Persistence is part of it. So is being able to say, from core that missed, which way to go.' },
			], check: { ask: 'Hemlo’s gold sat in dull grey rock with no big quartz veins. What’s the lesson?', choices: [['Sample what’s altered, and not only what looks like ore', true, 'Fine pyrite and bleaching were the signs.'], ['Only sample quartz', false, 'They’d have missed it.'], ['Gold’s always visible', false, 'It nearly never is.']] }, practice: ['cases-canada'], tool: 'cases' },
			{ id: 'world', title: 'Famous drill holes', about: 'The deepest, the most dishonest, and the end of the dinosaurs', parts: [
				{ explore: 'cases_world', start: { which: 'Chicxulub' } },
				{ text: 'Core outlives the people and the ideas it was drilled for. So <b>log it for someone who’ll ask a question you can’t think of</b>.' },
			], check: { ask: 'What would have stopped Bre-X early?', choices: [['Half core, kept, where anyone could test it', true, 'One outsider with a saw would have done it.'], ['Better photos', false, 'You can’t see gold that isn’t there, or that is.'], ['A bigger lab', false, 'The labs measured what was in the bags. It had been added.']] }, practice: ['cases-world'], tool: 'cases' },
		] },
	];
	const LIST = PARTS.flatMap(({ lessons }) => lessons);
	return { PARTS, LIST, find: id => LIST.find(lesson => lesson.id === id) };
})();
