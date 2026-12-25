// The lessons, in order. Nothing here touches the page.
//   id, title, about     about is the line under its name in the list
//   parts                what's in it, top to bottom: { text }, { heading }, { list } or
//                        { explore, start }: something to play with, from explorers.js
//   check                a question at the end: ask, and choices as [text, isRight, why]
//   practice, tool       the kinds of problem, and the tool, that go with it
const Lessons = (function () {
	const PARTS = [
		{ title: 'What makes a target?', lessons: [
			{ id: 'what', title: 'A target’s a prediction', about: 'Say what, where and why, or don’t drill', parts: [
				{ text: 'Drilling is the dearest question you can ask a rock. So ask a good one.' },
				{ text: 'A <b>target</b> isn’t a place on a map. It’s a <b>prediction</b>: what’s down there, how deep, which way it leans, and why you think so. “The north block” isn’t a target. “The fault should be mineralized where it bends, 150 m down, dipping steeply east” is.' },
				{ heading: 'Write three sentences' },
				{ list: ['<b>I think</b> … is there, <b>because</b> …', '<b>If I’m right,</b> the hole will show … at about … m', '<b>If I’m wrong,</b> it’ll show …'] },
				{ text: 'If you can’t write the third one, no result could ever change your mind. Then it isn’t a test.' },
				{ text: 'Most holes find nothing. That’s normal. A <b>good</b> miss tells you why, and saves you the next one. A bad miss only costs money.' },
			], check: { ask: 'A hole’s planned, and nobody can say what result would prove the idea wrong. What’s the matter?', choices: [['It isn’t testing anything', true, 'You’d learn little, whatever came up.'], ['Nothing. Drill it', false, 'You’ll be arguing about it for a year.'], ['It’s too short', false, 'Length won’t fix a missing question.']] }, practice: ['terms', 'target'], tool: 'terms' },
			{ id: 'system', title: 'Four things have to go right', about: 'Source, pathway, trap, and still there', parts: [
				{ text: 'Every deposit needed a whole chain of things. Geologists call it a <b>mineral system</b>. Miss one link, and there’s no ore.' },
				{ explore: 'need', start: { one: 'trap' } },
				{ text: 'Use it at different sizes. <b>Source and pathway</b> pick your region. <b>Traps</b> pick your target. <b>Still there</b> can wipe out both.' },
				{ text: 'The <a href="/guides/deposit/">Deposit Guide</a> has the chain for each kind of deposit, and what to look for. The <a href="/guides/mineral-systems/">Mineral Systems Guide</a> goes much further, for choosing the region itself.' },
			], check: { ask: 'You’re on a good belt, with a big fault. Which question picks where to put the hole?', choices: [['Where’s the trap?', true, 'It’s the smallest of the four, and the one you can aim at.'], ['Where’s the source?', false, 'It picks the belt. You’re there.'], ['How old is it?', false, 'Good to know. It won’t place a hole.']] }, practice: ['need'] },
			{ id: 'evidence', title: 'What the clues really say', about: 'And how each one fools you', parts: [
				{ text: 'No survey sees gold. Each one sees something that <b>sometimes</b> goes with it.' },
				{ explore: 'evidence', start: { kind: 'em' } },
				{ heading: 'Adding them up' },
				{ list: ['Clues count most when they’re <b>different in kind</b>. Two EM surveys agreeing is one clue. EM and boron in the clay is two', 'Ask what <b>else</b> would look like this, and how common that is here', 'A clue that’s <b>missing</b> is a clue, too. If the model needs alteration and there’s none, say so', 'Plot them all at <b>one scale</b>, on one map and one section. Good targets show up as things that line up'] },
				{ text: 'How each survey works is in the <a href="/guides/geophysics/">Geophysics Guide</a>. Soils, till and pathfinders are in the <a href="/guides/geochemistry/">Geochemistry Guide</a>.' },
			], check: { ask: 'Which pair makes the best case?', choices: [['A conductor, with arsenic and nickel in the holes above it', true, 'Two different kinds of clue, saying one thing.'], ['Two conductors', false, 'That’s two of the same clue. Both could be graphite.'], ['A strong conductor and a strong wish', false, 'Watch out for that one.']] }, practice: ['evidence'] },
			{ id: 'old', title: 'Someone was here first', about: 'The cheapest metres are already drilled', parts: [
				{ text: 'Before you spend a dollar, read everything. In Saskatchewan, companies hand in reports of their work to keep their claims. Most of it’s <b>free online</b>: assessment files, drill logs, airborne surveys and maps. The province’s core library in La Ronge holds old core, and there’s one in Regina for the south.' },
				{ heading: 'For each old hole, ask' },
				{ list: ['<b>Where is it really?</b> Find the casing. Old maps can be off by 100 m', 'Was it <b>surveyed</b>, or drawn as a straight line?', 'Did it <b>reach</b> the target? Many stopped short', 'Did it go <b>across</b> the rock, or along it?', 'What was it <b>assayed for</b>? In 1970, often only copper', 'Does the <b>core</b> still exist?'] },
				{ text: 'A lot of discoveries were made beside old holes that “tested” the target and didn’t. And if you still want to drill it after all that, you’ll know why <b>they</b> stopped, and what you’d do differently.' },
			], check: { ask: 'A target has an old hole marked “no significant values”. What’s that worth?', choices: [['It depends where it went, and what they assayed for', true, 'Look it up before you believe it.'], ['The target’s dead', false, 'Maybe. That line doesn’t prove it.'], ['Nothing', false, 'It’s free rock description, at least.']] }, practice: ['old'], tool: 'ready' },
		] },
		{ title: 'Which one first?', lessons: [
			{ id: 'chance', title: 'What are the chances?', about: 'Multiply, and be honest', parts: [
				{ text: 'Put a number on each link in the chain. Then <b>multiply</b>. It’s humbling.' },
				{ explore: 'chain', start: { source: 80, path: 70, trap: 40, kept: 80 } },
				{ text: 'The numbers are guesses. They still help, because they show <b>which guess matters most</b>. If one link is much weaker than the rest, find a cheaper way than drilling to test it.' },
				{ text: 'People are bad at this, and nearly always too hopeful. So have several people guess <b>on their own</b>, then compare. Keep the numbers, and look back a year later. How often did your “50%” come true?' },
			], check: { ask: 'Four links, each 70% likely. What’s the chance of the lot?', choices: [['24%', true, '0.7 × 0.7 × 0.7 × 0.7. Four good chances make one poor one.'], ['70%', false, 'Only if there were one.'], ['280%', false, 'Multiply them. Don’t add.']] }, practice: ['chain'], tool: 'chain' },
			{ id: 'odds', title: 'One shot, or many?', about: 'Why explorers need more than one target', parts: [
				{ explore: 'odds', start: { chance: 10, many: 6 } },
				{ text: 'At one in ten each, ten targets don’t make it certain. They make it 65%. That’s why good explorers <b>test many and drop them fast</b>.' },
				{ list: ['Spend <b>less on each</b> until one earns more', 'Give each a <b>fair test</b>. Half-testing ten is worse than testing five', 'Don’t fall in love. The next target’s waiting for this one’s money'] },
				{ text: 'If all your targets rest on the <b>same idea</b>, they aren’t separate tries. If the idea’s wrong, they all fail together.' },
			], check: { ask: 'You’ve ten targets at 10% each, and all depend on the same fault having carried gold. Is it a 65% chance?', choices: [['No. If the fault’s barren, they all fail', true, 'It’s closer to one bet than to ten.'], ['Yes', false, 'Only if they’re independent.'], ['It’s 100%', false, 'It never gets there.']] }, practice: ['odds'], tool: 'chain' },
			{ id: 'worth', title: 'Is it worth the hole?', about: 'Chance, prize and cost', parts: [
				{ text: 'A long shot can be a good bet, and a sure thing can be a bad one. It depends on the prize.' },
				{ explore: 'worth', start: { chance: 10, prize: 50, cost: 1.6 } },
				{ text: 'The number to remember is the <b>break-even chance: cost ÷ prize</b>. You don’t have to know your real odds exactly. You only have to know if they’re <b>better than that</b>.' },
				{ text: 'It’s an average, though. You won’t get an average: you’ll get a hit or a miss. If one miss would end the company, the average doesn’t help you. Keep enough to try again.' },
			], check: { ask: 'A test costs $1 million, and the prize is $40 million. You think it’s 1 in 20. Do it?', choices: [['Yes, if you can afford to lose', true, 'It breaks even at 1 in 40, and you’re at twice that.'], ['No, you’ll probably lose', false, 'You will, 19 times in 20. It’s still a good bet.'], ['Only if it’s over 50%', false, 'You’d never drill anything.']] }, practice: ['worth'], tool: 'worth' },
			{ id: 'rank', title: 'Putting them in order', about: 'Scores, weights and arguments', parts: [
				{ text: 'With a page of targets, score each on a few things, such as <b>chance</b>, <b>size</b> and <b>ease</b>. Then decide what matters most.' },
				{ explore: 'rank', start: { mind: 'even' } },
				{ text: 'The same scores, and a different winner. So <b>agree on the weights first</b>, before anyone knows who it helps.' },
				{ list: ['Keep it to <b>three to five</b> things', 'Score <b>alone</b>, then talk about where you differ', 'A gap of less than about a point is a <b>tie</b>', 'If your gut hates the answer, find out <b>what the scores left out</b>'] },
				{ text: 'You can also score a map, square by square, by computer. It’s good at big areas, and it can only find more of what it’s been shown.' },
			], check: { ask: 'The scoring puts a target first that everyone thinks is poor. What do you do?', choices: [['Find out what’s missing from the scores', true, 'Either the scores or the hunch is wrong. Both are worth knowing.'], ['Drill it. The numbers decide', false, 'They’re your numbers. They can be wrong.'], ['Change its scores until it drops', false, 'Then why keep score?']] }, practice: ['rank'], tool: 'rank' },
			{ id: 'kill', title: 'Knowing when to quit', about: 'What each miss should do to your mind', parts: [
				{ explore: 'miss', start: { chance: 40, seen: 60, many: 1 } },
				{ text: 'How much a miss should move you depends on <b>how good the test was</b>. A hole that would surely have hit it says a lot. One that could easily have gone by says nearly nothing.' },
				{ heading: 'Decide before you drill' },
				{ text: 'Write it down, and have someone else hold it: “If holes 1 to 3 show no alteration, we’re done.” After the results, everybody’s a lawyer.' },
				{ text: 'The money already spent is <b>gone either way</b>. The only question is: with what I know today, would I start here?' },
			], check: { ask: 'Three well-aimed holes missed. The boss says, “One more, a bit deeper.” What’s a fair reply?', choices: [['“What did we say would make us stop?”', true, 'That’s why you wrote it down.'], ['“Sure”', false, 'There’s always one more.'], ['“Two more”', false, 'Then two more after that.']] }, practice: ['miss'], tool: 'miss' },
		] },
		{ title: 'Aiming a hole', lessons: [
			{ id: 'words', title: 'Azimuth, dip and length', about: 'Three numbers, and three ways to get them wrong', parts: [
				{ list: ['<b>Azimuth:</b> which way it points, from 0 to 360°, clockwise from north', '<b>Dip:</b> how steeply down. Straight down is 90, and many write it as −90', '<b>Length:</b> along the hole. It’s not the depth'] },
				{ text: 'So “<b>270/−55, 300 m</b>” points west, goes down at 55°, and is 300 m long. Its end is 246 m below the ground, and 172 m to the west.' },
				{ heading: 'Three classic mistakes' },
				{ list: ['<b>True or magnetic north?</b> In northern Saskatchewan the difference can be several degrees, and it changes each year. Look it up, and write which one on everything', '<b>Grid north</b> is a third one. UTM lines aren’t quite true north', '<b>Backwards.</b> 090 is not 270. It’s been done. Draw an arrow on the pad'] },
				{ text: 'Where the hole cuts the target is the <b>pierce point</b>. That’s what you’re really placing. The collar’s only how you get there.' },
			], check: { ask: 'A hole goes 60° down for 200 m. How deep is its end below ground?', choices: [['About 173 m', true, '200 × sine of 60°.'], ['200 m', false, 'That’s along the hole.'], ['100 m', false, 'That’s how far it goes sideways.']] }, practice: ['words'], tool: 'aim' },
			{ id: 'angle', title: 'Cut it square', about: 'Why a long intercept can be a bad sign', parts: [
				{ text: 'Cut a loaf straight across, and you see how thick it is. Cut it on a slant, and the slice is longer. The bread hasn’t changed.' },
				{ explore: 'angle', start: { alpha: 60 } },
				{ list: ['<b>60 to 90°:</b> what you want', '<b>30 to 60°:</b> fine, if you have to', '<b>Under 30°:</b> think again. A small error in dip makes a huge difference, and you may never get out of the zone'] },
				{ text: 'The best direction is <b>square to the zone</b>. You often can’t have it, as most rigs don’t drill much flatter than 45° from surface. So get as close as you can. The <a href="/guides/structure/">Structure Guide</a> has more on angles in core.' },
			], check: { ask: 'A hole cuts a vein at 10° to the core, over 23 m. About how thick is the vein?', choices: [['4 m', true, '23 × sine of 10°.'], ['23 m', false, 'That’s the walk along it.'], ['12 m', false, 'It’s much worse than half.']] }, practice: ['angle'], tool: 'aim' },
			{ id: 'aim', title: 'On a section', about: 'Draw it to scale, or don’t trust it', parts: [
				{ text: 'Draw a slice through the ground, <b>square to the strike</b>, with the <b>same scale up and down as across</b>. Put in the topography, the overburden, the old holes and the target. Then try holes.' },
				{ explore: 'aim', start: { vein: 70, dip: 50, out: 100 } },
				{ text: 'Move the collar back, and you hit deeper. Steepen the hole, and you hit deeper at a <b>poorer angle</b>.' },
				{ text: 'For a first hole, aim <b>below the weathered zone</b> and not much deeper: 50 to 150 m down is common. You’ll learn the same rock for less money, and be able to see it.' },
			], check: { ask: 'A stretched section, twice as tall as it is wide, shows your hole cutting the vein nicely at 80°. Do you trust it?', choices: [['No. Stretching changes every angle', true, 'Redraw it true to scale.'], ['Yes', false, 'It might really be 50°.'], ['Yes, if it’s from software', false, 'Software stretches things happily.']] }, practice: ['aim'], tool: 'aim' },
			{ id: 'side', title: 'Which side do you stand on?', about: 'The mistake that loses deposits', parts: [
				{ text: 'If a vein dips east, <b>stand to the east, and drill west</b>. You’re on the side it leans toward, so your hole goes across it.' },
				{ text: 'From the wrong side, the hole and the vein go down together, like two people on the same stairs. They might never meet. Or worse, they do, and you drill <b>down the vein</b> for 60 m and tell everyone it’s 60 m thick.' },
				{ heading: 'What if you’ve got the dip wrong?' },
				{ explore: 'wrong', start: { really: 70 } },
				{ text: 'So always ask: <b>if the dip’s 15 or 20° off, will I still hit it?</b> If it’s a real unknown, spend the money on two holes from opposite sides.' },
			], check: { ask: 'Your hole ran 70 m in ore, at 8° to the core. What do you do next?', choices: [['Drill it from the other side', true, 'To find out how thick it really is.'], ['Put out a news release', false, 'Not without saying that the true width’s about 10 m.'], ['Drill beside it, the same way', false, 'You’d get another long walk down the vein.']] }, practice: ['side'], tool: 'aim' },
			{ id: 'back', title: 'Work back to the collar', about: 'Start from the target, and go up', parts: [
				{ text: 'Don’t pick a pad and see what it hits. Pick the <b>pierce point</b>, pick the angle, and work out where the collar has to be.' },
				{ text: '<b>How far back = depth of the target ÷ tangent of the dip.</b>' },
				{ list: ['At 45°, as far back as it’s deep', 'At 60°, a bit over half as far', 'Straight down, right on top'] },
				{ text: 'Then go and <b>stand there</b>. It’s in a pond. It always is. Slide along the strike or change the dip a little, and check the section again.' },
				{ text: 'If hills matter, use the real height of the ground at the collar. A pad 20 m higher makes the hole over 20 m longer. The Aim tool does all of this in 3D, with bending, too.' },
			], check: { ask: 'The perfect pad’s in a swamp. What’s the best fix?', choices: [['Move the collar, and work out a new azimuth and dip to the same pierce point', true, 'The target stays. The pad’s only a way in.'], ['Keep the azimuth and dip, and move 40 m', false, 'Then the hole moves 40 m as well, off the target.'], ['Move the target', false, 'It won’t.']] }, practice: ['collar'], tool: 'aim' },
			{ id: 'deep', title: 'How deep, and when to stop', about: 'The last metres are the cheapest', parts: [
				{ text: 'Plan to go <b>20 to 30% past</b> where you expect the target. Three reasons:' },
				{ list: ['The dip’s never what you think', 'Holes flatten, so they arrive late', 'You need to see what’s on the <b>far side</b>'] },
				{ text: 'The rig’s here, the pad’s built, and the camp’s running. Another 30 m costs a fraction of coming back. So the worst hole of all is one that <b>stopped 10 m short</b>.' },
				{ heading: 'Write the rules first' },
				{ list: ['<b>Extend if:</b> it ends in alteration, sulphides, a fault zone, or ore', '<b>Stop if:</b> it’s 50 m into plain rock beyond the target', '<b>Never past … m</b> without a phone call', '<b>Who decides</b> at night?'] },
			], check: { ask: 'The hole’s at its planned end, and still in clay alteration. The driller’s ready to pull out. What do you say?', choices: [['“Keep going”', true, 'You haven’t seen the other side of it.'], ['“Pull it”', false, 'And come back next year, for the price of a car.'], ['“Let me email the office”', false, 'The rig’s waiting. That’s why you agree on it ahead.']] }, practice: ['deep'], tool: 'ready' },
			{ id: 'drift', title: 'Holes don’t go straight', about: 'Flattening, swinging, and using it', parts: [
				{ explore: 'drift', start: { long: 400, lift: 2, walk: 2 } },
				{ heading: 'What bends them' },
				{ list: ['<b>Layers.</b> A hole tends to turn until it cuts them more squarely. If it meets them at a very low angle, it slides along instead', '<b>Flattening:</b> common in angled holes', '<b>Swinging,</b> most often clockwise, as that’s how the rods turn', 'Hard pushing, worn gear and thin rods. HQ stays straighter than NQ, and NQ straighter than BQ', 'A bad <b>start</b>. 2° off at the collar is common, and it’s 3.5 m in every 100'] },
				{ heading: 'What to do' },
				{ list: ['Look at the <b>surveys of nearby holes</b>. If they all flatten 2° in 100 m, yours will too', 'Then <b>aim off</b>: start steeper, and a little to the left', 'Survey at 15 to 30 m to catch a bad start, then every 30 m or so', 'Plot it <b>as you go</b>, while you can still do something', 'Near magnetite, pyrrhotite or steel, magnetic tools lie. Use a <b>gyro</b>'] },
			], check: { ask: 'All five holes here flatten about 3° in every 100 m. How should you plan the sixth?', choices: [['Start it steeper than the straight line to the target', true, 'It’ll flatten into place.'], ['Start it flatter', false, 'It’ll end up even flatter, and go over the top.'], ['The same as the others, and hope', false, 'Five out of five isn’t luck.']] }, practice: ['drift'], tool: 'aim' },
		] },
		{ title: 'Laying out the holes', lessons: [
			{ id: 'first', title: 'The first few holes', about: 'One, two, scissors or a fence', parts: [
				{ explore: 'layout', start: { way: 'under' } },
				{ text: 'Which one depends on <b>what you don’t know</b>. Sure of the dip? One hole. Unsure? Scissors. Sure of nothing but the rough place? A fence.' },
				{ text: '<b>Drill in order, and look at each before the next.</b> Holes laid out in an office all at once can’t learn from each other. Permit twice the pads you need, so that you’re free to change your mind.' },
				{ text: 'Do the <b>most telling</b> hole first, not the most exciting one. If hole 1 can kill the idea, it can save the price of the other five.' },
			], check: { ask: 'You need to show that there’s nothing under a planned mill site. Which layout?', choices: [['A fence, or a few of them', true, 'It’s the only one that leaves no gaps.'], ['One deep hole', false, 'It says nothing about 50 m to the side.'], ['Scissors', false, 'They test one thing from two sides.']] }, practice: ['layout'], tool: 'ready' },
			{ id: 'grid', title: 'Will the grid catch it?', about: 'Spacing against size', parts: [
				{ text: 'If you don’t know where it is, you drill a pattern. How close is close enough?' },
				{ explore: 'grid', start: { gap: 100, long: 150, wide: 40 } },
				{ list: ['For a round target smaller than the spacing: <b>its area ÷ one square of the grid</b>', 'Long, thin ones are easier to catch than round ones of the same area, if they’re longer than the spacing', 'If you know which way it <b>runs</b>, put lines <b>across</b> it. Lines closer than its length, and holes on each line closer than its width'] },
				{ text: 'So first decide: <b>how small a thing would you be sorry to miss?</b> Then pick the spacing. And say it afterwards: “something 50 m across would have been missed two times in three.”' },
			], check: { ask: 'Ore bodies here are about 300 m long and 15 m wide, and run north to south. Which pattern?', choices: [['East–west lines, 200 m apart, with holes close together on each', true, 'Each line’s sure to cross it, if holes leave no gaps.'], ['A 200 m square grid', false, 'Most holes would fall on either side of it.'], ['One north–south line', false, 'It could run right beside it the whole way.']] }, practice: ['grid'], tool: 'grid' },
			{ id: 'step', title: 'You’ve hit something. Now what?', about: 'Step-outs and infill', parts: [
				{ text: 'There are two questions, and they need different holes.' },
				{ list: ['<b>How big is it?</b> Step <b>out</b>, past the edge', '<b>How sure are we?</b> Drill <b>in between</b>'] },
				{ text: '<b>Size first.</b> A small deposit known perfectly is still small.' },
				{ heading: 'How far to step' },
				{ text: 'Far enough that a hit means something, and near enough that a miss does, too. 25 to 50 m suits a vein. 100 m or more suits a big, even one. If it misses, go <b>halfway back</b>.' },
				{ text: 'Measure between <b>pierce points</b>. Two collars 100 m apart can cut the vein 20 m apart. Watch for that in news releases.' },
				{ text: 'Later on, the spacing you need for a resource depends on how far grades carry on. That’s in the <a href="/guides/resource-estimation/">Resource Estimation Guide</a>.' },
			], check: { ask: 'You hit 6 m of ore. The boss wants the next hole 5 m away “to confirm it”. What do you say?', choices: [['Step 40 m along the trend. If it hits, that confirms it, too', true, 'One hole, two answers.'], ['Good idea', false, 'It costs the same, and tells you nearly nothing new.'], ['Step 2 km', false, 'A miss there wouldn’t mean a thing.']] }, practice: ['step'], tool: 'grid' },
			{ id: 'long', title: 'The long section', about: 'The best tool for picking the next hole', parts: [
				{ text: 'Face the vein, as if you could peel off the rock in front of it. Put a dot where each hole cut it. Beside each, write <b>grade × true thickness</b>.' },
				{ explore: 'next', start: { pick: 'A', shoot: 'no' } },
				{ text: 'Ore in a vein usually sits in <b>shoots</b>: long, thin, and tilted. If you only drill under your best hole, you slip off the side of it.' },
				{ list: ['Draw contours by hand. You’ll see it before the software does', 'Does the tilt match something? <b>Where two structures cross</b>, or a fold’s axis', 'The next hole goes <b>down the plunge</b>', 'Then one on each side, to find how wide it is'] },
			], check: { ask: 'Good hits run down and to the north. Straight below them’s poor. Where next?', choices: [['Farther down, and farther north', true, 'Follow the plunge.'], ['Straight below the best one', false, 'You’ve seen that. It’s poor.'], ['South, for balance', false, 'Rocks don’t do balance.']] }, practice: ['long'] },
			{ id: 'wedge', title: 'Deep targets', about: 'Mother holes, wedges and steering', parts: [
				{ text: 'If the target’s 700 m down, every hole from surface pays for the same first 600 m again. So drill it <b>once</b>.' },
				{ list: ['<b>Mother hole:</b> one good, straight, well-surveyed hole', '<b>Wedge:</b> a steel ramp set in it, which kicks a <b>branch</b> off to the side. A degree or two each', '<b>Directional drilling:</b> a motor or steering tool turns the hole on purpose. It costs more a metre, and can save whole holes'] },
				{ text: 'Say the target’s at 700 m, and branches leave at 450 m. Four holes from surface are 2,800 m. A mother hole and three branches are about <b>1,450 m</b>. Even at a higher price a metre, that’s a lot of money.' },
				{ text: 'Branches spread out slowly, so plan them from the <b>bottom up</b>: where do you want each one to pierce, and how high does it have to leave? Ask the driller early. Not every crew does this.' },
			], check: { ask: 'When does branching pay off?', choices: [['When the shared top part is long, and the targets are close together', true, 'You only drill the expensive bit once.'], ['Always', false, 'For a 150 m hole, start a new one.'], ['When the targets are far apart', false, 'Branches can’t reach far.']] }, practice: ['wedge'] },
		] },
		{ title: 'Choosing the rig', lessons: [
			{ id: 'rig', title: 'Core or chips?', about: 'Four drills, and what each one brings up', parts: [
				{ explore: 'rig', start: { rig: 'core' } },
				{ text: 'You can mix them. RC to 100 m, then core below it. Air core to map under sand, then core on what it finds.' },
				{ text: 'In northern Saskatchewan, nearly all of it’s <b>diamond core</b>: hard rock, wet ground, and rigs that can be taken apart and flown.' },
			], check: { ask: 'Why not do your first hole in RC, as it’s cheaper?', choices: [['The first hole’s for understanding, and chips hide structure', true, 'Once you know the rock, chips may be fine.'], ['RC’s never any good', false, 'It’s great for the right job.'], ['It’s slower', false, 'It’s much faster.']] }, practice: ['rig'] },
			{ id: 'size', title: 'How fat should the core be?', about: 'BQ, NQ, HQ, PQ', parts: [
				{ explore: 'size', start: { size: 'NQ' } },
				{ heading: 'Ask for, before the rig leaves the shop' },
				{ list: ['<b>Oriented core.</b> A small cost a run, and you get real strikes and dips. For a new target, it’s nearly always worth it', 'A <b>survey tool</b>, and a gyro if the rock’s magnetic', '<b>Triple tube</b> for broken ground, so soft ore isn’t washed away', 'Casing <b>left in</b>, with a cap, if you’ll want to go back down: for borehole EM, or to go deeper', 'Spare rods, and enough bits for the rock you have'] },
			], check: { ask: 'Ore here’s soft clay with uranium in it, and recovery’s been poor. What helps most?', choices: [['Bigger core and a triple tube', true, 'You’re trying to get the soft part up in one piece.'], ['BQ, as it’s faster', false, 'You’d lose even more.'], ['Drilling faster', false, 'Slow down there.']] }, practice: ['size'] },
		] },
		{ title: 'Making it happen', lessons: [
			{ id: 'permits', title: 'Permits', about: 'Saskatchewan’s, and how long they take', parts: [
				{ text: 'A claim gives you the <b>minerals</b>. To touch the ground, you need permits. On Crown land in the north, most come from the <b>Ministry of Environment</b>.' },
				{ explore: 'permit', start: { one: 'work' } },
				{ heading: 'Rules worth knowing by heart' },
				{ list: ['Drill and fuel <b>100 m from water</b>, unless you’re approved for less', 'A normal pad’s no more than about <b>20 by 20 m</b>', 'Cuttings and mud stay in a sump or low spot, and out of water', 'A hole that <b>flows</b> has to be reported within 30 days, and sealed', 'One that cuts <b>strong uranium</b> gets grouted through the ore, and 10 m each side', 'When you’re done: cut the casing at or below ground, clean up, and take photos'] },
				{ text: 'These are from the province’s Mineral Exploration Guidelines. The posted copy’s from 2012, so <b>check with the ministry</b> for what’s changed. Work in the <b>south</b> is different: private land, crops, and rules for deep holes into the layers that hold oil, gas and potash.' },
			], check: { ask: 'What’s most likely to hold up a winter drill program?', choices: [['Starting on permits too late', true, 'Drillers can be found in weeks. Permits and good talks take months.'], ['Cold', false, 'That’s what you want.'], ['Core boxes', false, 'Order early, and they’re fine.']] }, practice: ['permit'], tool: 'ready' },
			{ id: 'people', title: 'Talk to people first', about: 'Engagement, and the duty to consult', parts: [
				{ text: 'Someone hunts, traps, fishes and prays on the land you’re about to drill. Go and meet them <b>while the plan can still change</b>.' },
				{ text: 'There are two separate things:' },
				{ list: ['<b>The duty to consult</b> is the <b>government’s</b>. When your permit could affect Aboriginal or Treaty rights, it has to consult First Nations and Métis communities before it decides. Under Saskatchewan’s policy, in effect since 2024, leaders get <b>up to 30 days</b> to respond to a notice', '<b>Engagement</b> is <b>yours</b>. It’s showing up, listening, and changing what you can'] },
				{ list: ['Ask who to talk to, and how they like to do it. Don’t assume', 'Bring a map, and plain words. What, where, when, how loud, how many people', 'Offer <b>work</b>: line cutting, camp, core cutting, monitoring', 'Keep a record: who, when, what they said, and <b>what you did about it</b>', 'Go back afterwards, and tell them what you found. Hardly anyone does'] },
				{ text: 'The <a href="/guides/indigenous-history/">Indigenous History Guide</a> explains the treaties and rights behind this.' },
			], check: { ask: 'The permit’s in hand. Is engagement finished?', choices: [['No. It lasts as long as you’re on the land', true, 'And it’s the reason you’ll be welcome next year.'], ['Yes', false, 'The form’s finished.'], ['Yes, unless someone complains', false, 'By then it’s late.']] }, practice: ['people'] },
			{ id: 'season', title: 'Picking the season', about: 'Ice, mud, birds and caribou', parts: [
				{ list: ['<b>Winter,</b> January to March: swamps and lakes freeze, and trucks can go nearly anywhere. Short days, frozen pumps', '<b>Breakup,</b> April and May: go home', '<b>Summer:</b> good for outcrop and helicopter work. Bugs, fire bans, and birds nesting', '<b>Fall:</b> cool, dry, and short'] },
				{ heading: 'Work backwards from a January start' },
				{ list: ['<b>Spring before:</b> targets picked, first talks with communities', '<b>Summer:</b> walk every pad. Ground surveys. Apply for permits', '<b>Early fall:</b> sign the driller', '<b>December:</b> cut trails, freeze in the road', '<b>January:</b> drill'] },
				{ heading: 'Caribou' },
				{ text: 'In the <b>Boreal Plain</b>, Saskatchewan has new guidelines for exploring in woodland caribou habitat. The sensitive time is <b>April 1 to July 31</b>. They’re being phased in, and after <b>May 31, 2027</b> programs will be expected to meet them. Check if you’re in one of the areas before you pick your dates.' },
			], check: { ask: 'It’s November, there’s money, and no permits. The target’s on a lake. What’s honest advice?', choices: [['Aim for next winter, and do the groundwork now', true, 'Or find a target on dry ground for the summer.'], ['Rush it for January', false, 'You’d be rushing the communities, too.'], ['Drill first, and permit later', false, 'That ends careers.']] }, practice: ['season'] },
			{ id: 'cost', title: 'What it’ll really cost', about: 'The driller’s price is half of it', parts: [
				{ explore: 'cost', start: { metres: 2500, drilling: 220, other: 250, fixed: 150000 } },
				{ text: 'For a feel: helicopter programs in northern Saskatchewan have been reported at about <b>$430 a metre</b> all-in (a big one, in 2022) and about <b>$700</b> (a small one planned for 2026). By road, it can be far less.' },
				{ heading: 'What gets forgotten' },
				{ list: ['Standby, when weather stops the helicopter', 'Drilling mud, lost rods, and moves between pads', 'Assays, <b>and the checks</b> on them', 'Pads, trails, and putting it all back', 'You: days before and after, not only on site'] },
				{ text: 'Keep <b>10 to 20% spare</b>. If it goes well, you’ll want it for hole 7.' },
				{ text: '<b>Money back:</b> Saskatchewan’s Targeted Mineral Exploration Incentive has paid <b>25% of drilling costs</b>, up to $150,000 a year for a company, or $50,000 for uranium. It was renewed for 2026–27. You apply first. How companies raise the rest is in the <a href="/guides/mining-finance/">Mining Finance Guide</a>.' },
			], check: { ask: 'The driller quotes $200 a metre for 1,000 m, by helicopter. Is $200,000 the budget?', choices: [['Not close. It could be double or triple', true, 'Helicopter, camp, people, assays, and getting there.'], ['Yes', false, 'That’s one line of it.'], ['Yes, plus 5%', false, 'You’d be out of money by the second hole.']] }, practice: ['cost'], tool: 'budget' },
			{ id: 'keep', title: 'Keeping the claim alive', about: 'How much work, and by when', parts: [
				{ text: 'A claim lasts a year at a time. To keep it, you do <b>assessment work</b>, and report it. In Saskatchewan, each year:' },
				{ list: ['<b>First year:</b> nothing', '<b>Years 2 to 10:</b> <b>$15 a hectare</b>, and at least $240 a claim', '<b>Year 11 on:</b> <b>$25 a hectare</b>, and at least $400'] },
				{ text: 'File it within <b>90 days</b> of the year’s end, or pay the shortfall. Miss both, and the claim <b>lapses without a letter to warn you</b>. Someone may be waiting for it.' },
				{ text: 'Extra work can be carried forward, so one good drill program can hold ground for years. For drilling, the report needs hole locations, dips and surveys, logs, assays, sections, and <b>where the core is</b>.' },
				{ text: 'It’s a reason to think hard about how much ground you hold. 20,000 hectares at $25 is <b>half a million dollars a year</b>. Drop what you don’t believe in.' },
				{ text: 'What counts, what goes in the report, and sharing the cost across claims are in the <a href="/guides/reporting/">Reporting Guide</a>.' },
			], check: { ask: 'A 1,000 hectare claim’s in its sixth year. How much work does it need this year?', choices: [['$15,000', true, '$15 × 1,000.'], ['$25,000', false, 'That starts in year 11.'], ['$90,000', false, 'It’s for one year, not six.']] }, practice: ['claim'], tool: 'claim' },
			{ id: 'sheet', title: 'One page for each hole', about: 'So nobody has to guess', parts: [
				{ text: 'Before the rig moves, each hole gets a sheet. If you were hit by a bus, someone could still drill it.' },
				{ list: ['<b>Name:</b> project, year, number. DP-27-001. Never use a number twice, even for a restart', '<b>Collar:</b> easting, northing, height, and <b>which datum</b>. NAD27 and NAD83 are over 200 m apart here', '<b>Azimuth</b> (true!), <b>dip</b>, <b>planned length</b>, core size', '<b>Why:</b> the one sentence', '<b>What to expect:</b> rocks and depths, down the hole', '<b>Extend or stop</b> rules, and who decides', '<b>Surveys:</b> how often, and with what', '<b>Hazards:</b> water pressure, gas, radioactivity, bad ground', 'A <b>section and a map</b>, on the back'] },
				{ text: 'Datums, zones and compasses are in the <a href="/guides/maps/">Maps and GIS Guide</a>.' },
				{ text: 'Give one to the driller. Tell the crew <b>what you’re looking for</b>, too. They see every metre before you do.' },
			], check: { ask: 'The old hole’s listed in NAD27, and your GPS is on NAD83. You ignore it. How far off are you?', choices: [['A couple of hundred metres', true, 'Enough to miss anything. Always write the datum.'], ['A metre or two', false, 'If only.'], ['Not at all', false, 'It’s one of the commonest big mistakes.']] }, practice: ['ready'], tool: 'ready' },
		] },
		{ title: 'At the rig, and after', lessons: [
			{ id: 'call', title: 'Decisions at the drill', about: 'Six moments when you have to choose', parts: [
				{ heading: 'Before it turns' },
				{ list: ['Check the pad with your own GPS', 'Line up with <b>two pickets</b>, or a gyro. Stay well back from the rig with a compass: it’s a big magnet', 'Check the <b>dip on the rods</b> yourself, and take a photo', 'Watch the first runs. Survey early'] },
				{ explore: 'call', start: { see: 'still' } },
				{ text: 'Keep a <b>live section</b>: draw the rock on it each day. If what you see and what you predicted drift apart, you’ll know by day two and not at the end.' },
				{ text: 'And safety comes before geology. The driller can stop the job at any time, and so can you.' },
			], check: { ask: 'At 60 m, the survey says you’re 6° off in azimuth. The target’s at 350 m. What do you do?', choices: [['Stop and restart it', true, 'You’d miss by about 35 m. 60 m is a cheap mistake. 400 m isn’t.'], ['Carry on, and hope', false, 'It won’t come back by itself.'], ['Write it down for the report', false, 'Do that as well. After you’ve fixed it.']] }, practice: ['call'], tool: 'aim' },
			{ id: 'after', title: 'The hole’s done', about: 'Hits, misses, and what each one’s for', parts: [
				{ text: 'Go back to your three sentences. What did you predict, and what came up?' },
				{ explore: 'after', start: { came: 'why' } },
				{ text: 'How to log the core is in the <a href="/guides/core-logging/">Drilling and Core Logging Guide</a>.' },
				{ heading: 'After every hole, on one page' },
				{ list: ['Where it really went', 'What was as you thought, and what wasn’t', 'What it did to your <b>odds</b>', 'What you’d drill next, and why'] },
				{ text: 'If a miss has you saying “we need to go deeper” every single time, look at that. It might be true once.' },
				{ text: 'Then <b>write it up</b>, even if you’re walking away. Label the core, stack it, and record where it is. Somebody will read your report in 30 years, hoping you were honest about it. With luck, they’ll find what you missed, 40 m away.' },
			], check: { ask: 'A hole explained the anomaly: barren pyrite. What should happen to the other nine anomalies that look like it?', choices: [['They drop down the list, together', true, 'One hole taught you about ten targets. That’s good value.'], ['Nothing. Each is separate', false, 'They share one explanation now.'], ['Drill them all, to be sure', false, 'You’d pay ten times for one lesson.']] }, practice: ['next'], tool: 'miss' },
		] },
	];
	const LIST = PARTS.flatMap(({ lessons }) => lessons);
	return { PARTS, LIST, find: id => LIST.find(lesson => lesson.id === id) };
})();
