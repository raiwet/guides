// The lessons, in order. Nothing here touches the page.
//   id, title, about     about is the line under its name in the list
//   parts                what's in it, top to bottom: { text }, { heading }, { list } or
//                        { explore, start }: something to play with, from explorers.js
//   check                a question at the end: ask, and choices as [text, isRight, why]
//   practice, tool       the kinds of problem, and the tool, that go with it
const Lessons = (function () {
	const PARTS = [
		{ title: 'Planes and lines', lessons: [
			{ id: 'strike', title: 'Strike and dip', about: 'How to say which way a surface lies', parts: [
				{ text: 'Beds, veins, faults and joints are all treated as flat surfaces, or planes. Two numbers pin one down.' },
				{ text: 'Picture a tilted board half under water. The waterline is level, and its compass direction is the <b>strike</b>. A ball let go on the board rolls straight down, square to the waterline. That\u2019s the dip direction, and how steeply it goes down from flat is the <b>dip</b>.' },
				{ explore: 'plane', start: { strike: 45, dip: 60 } },
				{ text: 'Try it: set the dip to 0, then to 90. Then keep the dip still and swing the strike around. Turn the block until you\u2019re looking along the strike line. From there, you see the true dip.' },
				{ heading: 'The right-hand rule' },
				{ text: 'A level line points two ways, so 045 and 225 are the same line. The right-hand rule picks one: <b>face along the strike so that the surface goes down to your right</b>. Then 045/60 can only mean one thing: strike 045, dipping 60\u00b0 towards 135.' },
				{ text: 'So the dip direction is always the strike plus 90. Some people write dip and dip direction instead: 60/135 is the same plane. Always write down which way you\u2019re doing it.' },
				{ text: 'Strike always gets three digits and dip two, so nobody mixes them up.' },
			], check: { ask: 'A vein strikes 200 by the right-hand rule. Which way does it dip?', choices: [['Towards 290 (west-northwest)', true, 'Strike plus 90.'], ['Towards 110 (east-southeast)', false, 'That\u2019s to your left. Add 90, don\u2019t take it away.'], ['Towards 200', false, 'That\u2019s the strike, which is level.'], ['You can\u2019t tell', false, 'Without the right-hand rule, you couldn\u2019t. With it, you can.']] }, practice: ['block', 'direction'] },
			{ id: 'lines', title: 'Trend and plunge', about: 'Lines: drill holes, fold axes, ore shoots', parts: [
				{ text: 'Some things in rock are lines, not surfaces: a drill hole, the axis of a fold, the scratches on a fault, the long direction of an ore shoot.' },
				{ text: 'A line also takes two numbers. The <b>trend</b> is the compass direction it heads as it goes down. The <b>plunge</b> is how steeply it goes down, from 0 (level) to 90 (straight down).' },
				{ explore: 'line', start: { trend: 120, plunge: 35 } },
				{ text: 'The dashed lines show how to find it. Look at the shadow the line would cast on the surface: that\u2019s the trend. The angle between the shadow and the line is the plunge.' },
				{ text: 'Here a line is written plunge first: 35 \u2192 120. A drill hole is the same thing by other names: its azimuth is a trend, and its dip is a plunge. Drill logs usually write holes going down with a minus, like \u221260.' },
				{ text: 'The mix-up to avoid: <b>planes dip, and lines plunge.</b> Someone who says a shoot \u201cdips\u201d 40\u00b0 north could mean either.' },
			], check: { ask: 'Which of these is a line?', choices: [['The hinge of a fold', true, 'It has a direction and a plunge.'], ['A fault', false, 'That\u2019s a surface. The scratches on it are lines.'], ['Bedding', false, 'That\u2019s a surface, with a strike and dip.'], ['Cleavage', false, 'That\u2019s a set of parallel surfaces.']] }, practice: ['point'] },
			{ id: 'rake', title: 'Rake', about: 'A line lying in a plane, like scratches on a fault', parts: [
				{ text: 'When a line lies in a surface, there\u2019s a quicker way to measure it. Lay a protractor flat on the surface. The <b>rake</b> (or pitch) is the angle from the strike line down to the line.' },
				{ explore: 'rake', start: { strike: 45, dip: 60, rake: 40 } },
				{ list: ['<b>Rake 0 or 180:</b> the line is level, along the strike. Scratches like that mean the fault moved sideways.', '<b>Rake 90:</b> the line goes straight down the dip. The fault moved up and down.', '<b>In between:</b> it did some of each.'] },
				{ text: 'You can measure from either end of the strike line, so <b>say which end</b>. Here, it\u2019s from the end you face by the right-hand rule. \u201cRake 40 from the 045 end\u201d can\u2019t be misread.' },
				{ text: 'Watch the plunge as you move the rake. It\u2019s always gentler than the rake, except when the plane is vertical.' },
			], check: { ask: 'A fault\u2019s scratches rake 85\u00b0. How did it mostly move, last time?', choices: [['Up and down, along the dip', true, 'Nearly straight down the dip. Which side went up needs other evidence.'], ['Sideways, along the strike', false, 'That would be a rake near 0 or 180.'], ['Straight apart', false, 'Scratches show sliding.']] }, practice: ['rake'], tool: 'rake' },
			{ id: 'apparent', title: 'Apparent dip', about: 'Why sections and road cuts mislead', parts: [
				{ text: 'You only see a bed\u2019s true dip on a face cut straight along the dip direction. On any other vertical face, it looks gentler. That\u2019s the <b>apparent dip</b>.' },
				{ explore: 'apparent', start: { strike: 45, dip: 50, section: 100 } },
				{ text: 'Swing the section. When it runs along the dip direction, the slope matches the dip. When it runs along the strike, the bed looks flat, whatever its real dip.' },
				{ text: 'This matters any time you draw a cross-section that isn\u2019t square to the strike: you have to draw the apparent dip, not the one you measured. The exact version is tan(apparent) = tan(dip) \u00d7 cos(angle between the section and the dip direction).' },
				{ text: 'On a vertical face, a bed can never look <b>steeper</b> than its true dip. If yours does, something else is going on, like a face that slopes.' },
			], check: { ask: 'Beds look flat in a road cut. What can you say?', choices: [['They\u2019re flat, or the cut runs along their strike', true, 'Find a face at another angle before you decide.'], ['They\u2019re flat', false, 'Maybe. But a cut along the strike makes any bed look flat.'], ['They dip steeply', false, 'They might, but nothing here shows it.']] }, practice: ['apparent'], tool: 'apparent' },
		] },
		{ title: 'Stereonets', lessons: [
			{ id: 'net', title: 'What a stereonet is', about: 'A bowl, seen from above', parts: [
				{ text: 'A stereonet looks like a chart from another planet, but the idea is simple. Take a round bowl, set in the ground. Put your plane or line through the middle of its rim. Wherever it touches the inside of the bowl, mark it. Then look straight down.' },
				{ list: ['<b>A line</b> touches the bowl at one spot, so it\u2019s a point.', '<b>A plane</b> cuts the bowl along a curve, so it\u2019s a curve, called a great circle.', '<b>The rim</b> is level, and <b>the middle</b> is straight down.', '<b>North</b> is at the top, like a map.'] },
				{ explore: 'both', start: { strike: 45, dip: 60 } },
				{ text: 'Change the dip and watch the curve. At 90\u00b0 it\u2019s a straight line through the middle. As the dip gets gentler, it slides out towards the rim. At 0\u00b0 it is the rim. <b>It always bulges the way the plane dips.</b>' },
				{ text: 'To read a plane: the curve\u2019s ends give the strike, the bulge gives the dip direction, and how far it is from the rim gives the dip.' },
				{ text: 'It doesn\u2019t show <b>where</b> anything is, only which way it lies. Two parallel veins a kilometre apart plot as the same curve.' },
			], check: { ask: 'A curve hugs the rim on the east side of the net. What is it?', choices: [['A plane dipping gently east', true, 'Near the rim is gentle, and it bulges the way it dips.'], ['A plane dipping steeply east', false, 'Steep planes run close to the middle.'], ['A plane dipping gently west', false, 'It bulges the way it dips.']] }, practice: ['circle', 'point'], tool: 'stereonet' },
			{ id: 'poles', title: 'Poles', about: 'Turning a plane into a dot', parts: [
				{ text: 'Plot fifty planes as curves and you get a ball of string. So we use a trick: for each plane, plot the one line that sticks straight out of it, like a nail through a board. That\u2019s its <b>pole</b>, and it\u2019s just a dot.' },
				{ explore: 'pole', start: { strike: 45, dip: 60 } },
				{ text: 'The pole is always on the <b>opposite side</b> from the dip, and 90\u00b0 from the curve.' },
				{ list: ['A flat plane\u2019s pole is in the middle.', 'A vertical plane\u2019s pole is on the rim.', 'The pole\u2019s plunge is 90 minus the dip.'] },
				{ text: 'So dots near the middle are gentle planes, and dots near the rim are steep ones. That\u2019s the reverse of how you\u2019d read a line, so always check whether a net shows poles or lines.' },
			], check: { ask: 'A tight clump of poles sits near the rim, in the west. What are those planes doing?', choices: [['Dipping steeply east', true, 'Poles sit opposite the dip, and near the rim means steep.'], ['Dipping steeply west', false, 'Poles sit on the opposite side from the dip.'], ['Dipping gently east', false, 'Gentle planes have poles near the middle.']] }, practice: ['pole'], tool: 'stereonet' },
			{ id: 'meet', title: 'Where planes meet', about: 'Finding the direction of an ore shoot', parts: [
				{ text: 'Two planes that aren\u2019t parallel meet along a line. It\u2019s one of the most useful lines in ore geology, because fluid often gets through best where two structures cross. Ore shoots often follow it.' },
				{ text: 'On a stereonet, you don\u2019t work it out. You look: it\u2019s where the two curves cross.' },
				{ explore: 'meet', start: { strike: 20, dip: 65, strike2: 300, dip2: 50 } },
				{ text: 'Read the crossing like any other line. Draw from the middle, through it, to the rim for the trend, and count in from the rim for the plunge.' },
				{ text: 'The same trick gives the hinge of a fold from its two limbs, and which way a wedge of rock could slide out of a pit wall.' },
				{ text: 'Be careful with planes that are nearly parallel. A few degrees of error in either one swings the crossing a long way.' },
			], check: { ask: 'Where would you aim a hole to test a shoot at the crossing of a vein and a fault?', choices: [['Along the line where they meet, farther down', true, 'Work out its trend and plunge, and step down it.'], ['Straight down the vein\u2019s dip', false, 'That leaves the crossing, unless the two happen to match.'], ['Along the fault\u2019s strike', false, 'That\u2019s level, and the shoot plunges.']] }, practice: ['meet'], tool: 'planes' },
			{ id: 'groups', title: 'Clusters and girdles', about: 'What many measurements say together', parts: [
				{ text: 'One measurement is a guess. Fifty make a pattern, and the pattern is what stereonets are for. Plot poles, then look at the shape.' },
				{ list: ['<b>A cluster:</b> the planes are all about the same. Use the middle of it.', '<b>Two or three clusters:</b> sets, such as joints or vein directions.', '<b>A band along a curve (a girdle):</b> the planes are bent around something. That\u2019s a fold.', '<b>Scattered everywhere:</b> messy rock, or messy measuring.'] },
				{ explore: 'fold', start: { trend: 60, plunge: 25, between: 80 } },
				{ text: 'Every bed in a simple fold contains the direction of the fold\u2019s axis. So every pole is 90\u00b0 from it, and the poles all fall along one curve. The line square to that curve is the <b>fold axis</b> (the triangle), even if you never see the hinge.' },
				{ text: 'Open the fold up and the band shrinks to a cluster. Tighten it and the poles gather at the two ends, one end for each limb.' },
			], check: { ask: 'Poles to bedding fall along a curve from one side of the net to the other. What does that suggest?', choices: [['The beds are folded, about an axis square to the curve', true, 'It works even when the hinge isn\u2019t exposed.'], ['The beds are all parallel', false, 'That would be one cluster.'], ['There are two sets of joints', false, 'That would be two clusters.']] }, practice: ['fold'], tool: 'stereonet' },
		] },
		{ title: 'Drill core', lessons: [
			{ id: 'alpha', title: 'Alpha', about: 'What you can tell from any core, oriented or not', parts: [
				{ text: 'When core cuts a plane, the plane makes an ellipse on it. The angle between the core\u2019s axis and the plane is <b>alpha</b>. You can measure it on any core.' },
				{ explore: 'alpha', start: { alpha: 40 } },
				{ list: ['<b>Alpha 90:</b> a circle. The hole went straight through.', '<b>Low alpha:</b> a long, thin ellipse. The hole ran along the plane.'] },
				{ text: 'Watch for the trap: some people log the angle to a line square across the core instead, which is 90 minus alpha. Find out which one a log uses before you trust it.' },
				{ heading: 'What it doesn\u2019t tell you' },
				{ text: 'Spin a piece of core in your hand, and alpha doesn\u2019t change. So alpha can\u2019t tell you which way a plane dips. On a stereonet, every pole that fits makes a ring around the hole.' },
				{ explore: 'ring', start: { trend: 60, plunge: 60, alpha: 45 } },
				{ text: 'In a vertical hole, every plane on the ring has the same dip: 90 minus alpha. In an angled hole, they don\u2019t. Two holes in different directions narrow it down, because the answer has to be on both rings. Two rings cross in as many as four places, so it often takes a third hole to be sure.' },
			], check: { ask: 'An angled hole, core not oriented, cuts a vein at alpha 30. What\u2019s the vein\u2019s dip?', choices: [['It could be a range of dips', true, 'The ring covers many. Only a vertical hole gives one dip.'], ['60\u00b0', false, 'That only works in a vertical hole.'], ['30\u00b0', false, 'Alpha is measured from the core, not from flat.']] }, practice: ['vertical'], tool: 'core' },
			{ id: 'beta', title: 'Beta', about: 'Oriented core, and what to measure', parts: [
				{ text: 'Oriented core has a line drawn along what was the bottom of the hole. That one line stops the core from spinning, so now you can get the real strike and dip.' },
				{ text: 'You need one more angle. <b>Beta</b> is how far around the core the ellipse\u2019s far end is from that line. Look down the hole, start at the bottom line, and turn clockwise until you reach the <b>down-hole</b> tip of the ellipse.' },
				{ explore: 'beta', start: { trend: 0, plunge: 60, alpha: 40, beta: 60 } },
				{ text: 'The little circle is the end of the core, looking down the hole, with the bottom line at 6 o\u2019clock. The tip is a hollow dot when it\u2019s round the back.' },
				{ heading: 'Two you can do in your head' },
				{ list: ['<b>Beta 180:</b> the plane dips the same way as the hole, at the hole\u2019s dip minus alpha.', '<b>Beta 0:</b> the hole\u2019s dip plus alpha. If that\u2019s over 90, take it from 180, and it dips back the other way.'] },
				{ text: 'Drilling at \u221260 to the north, with alpha 80 and beta 0: 60 + 80 = 140, and 180 \u2212 140 = 40. The vein dips 40\u00b0 south. Use these to check whatever the software says.' },
				{ heading: 'Conventions' },
				{ text: 'Some sites draw the line on the top of the core, or measure to the up-hole tip. Either one is fine, as long as everyone does the same and it\u2019s written down. Each one moves beta by 180\u00b0. Turning anticlockwise flips it.' },
			], check: { ask: 'A hole dips 60\u00b0 towards 000. A vein has alpha 40, beta 180. What is it?', choices: [['Dipping 20\u00b0 north', true, '60 \u2212 40 = 20, the same way as the hole.'], ['Dipping 80\u00b0 south', false, 'That\u2019s beta 0: 60 + 40 = 100, which is 80 the other way.'], ['Dipping 40\u00b0 north', false, 'That\u2019s alpha. The hole\u2019s dip comes into it.']] }, practice: ['oriented'], tool: 'core' },
			{ id: 'thickness', title: 'True thickness', about: 'And why the direction of the hole matters', parts: [
				{ text: 'A hole that cuts a bed at a slant spends longer in it. So the length in the core is nearly always more than the real thickness.' },
				{ explore: 'thickness', start: { hole: 60, dip: 50 } },
				{ text: '<b>True thickness = length in the core \u00d7 sin(alpha).</b> At alpha 90, they\u2019re the same. At alpha 30, the real thickness is half. At alpha 10, it\u2019s about a sixth.' },
				{ text: 'Now set the bed to dip the same way as the hole, and match the two angles. The hole runs down the inside of the bed. Drill down a one-metre vein like that, and you can report a hundred metres of ore.' },
				{ text: 'So aim holes <b>against the dip</b>, as square to the target as you can. When you read a news release, look for \u201ctrue width\u201d. If it isn\u2019t there, ask what angle the hole cut the vein at.' },
			], check: { ask: 'You drill 20 m of ore at an alpha of 30. How thick is it?', choices: [['About 10 m', true, '20 \u00d7 sin(30) = 10.'], ['About 17 m', false, 'That\u2019s using cosine.'], ['20 m', false, 'Only if alpha were 90.'], ['About 40 m', false, 'It can\u2019t be thicker than what you drilled.']] }, practice: ['thickness', 'aim'], tool: 'core' },
			{ id: 'trust', title: 'When not to trust it', about: 'How oriented core goes wrong', parts: [
				{ text: 'The maths is exact. The core isn\u2019t. One well-known manual puts the usual error at about 12\u00b0 in HQ core and 16\u00b0 in NQ, with everyone doing their best.' },
				{ heading: 'Where the errors come from' },
				{ list: ['<b>At the drill:</b> the orientation tool slipped, or its mark was made carelessly.', '<b>At the core shed:</b> pieces put together wrongly, core upside down in the box, arrows pointing the wrong way, or the line drawn crooked.', '<b>While measuring:</b> the wrong tip of the ellipse, turning the wrong way, or rounding to the nearest 10.'] },
				{ heading: 'How to catch them' },
				{ list: ['<b>Join the runs.</b> Fit one run to the next and see if the lines meet. If two or three agree, trust them. A line from one run by itself is only a hint.', '<b>Measure something steady,</b> like a constant cleavage, in every run. If it suddenly changes, blame the line first.', '<b>Plot the poles.</b> If they smear into a ring around the hole, that\u2019s the core spinning, not a fold. Compare it with the ring in the Alpha lesson.'] },
				{ explore: 'spin', start: { error: 40 } },
				{ list: ['<b>High alpha makes beta poor.</b> Near 90, the ellipse is almost a circle, and its tip is hard to find. The good news is that by then, the plane is square to the hole, and beta hardly matters.', '<b>Low alpha gets missed.</b> A hole rarely crosses planes that run beside it, so your data will be short of them. Drill in more than one direction.'] },
				{ text: 'Write down how sure you are of each line. A few good measurements beat a hundred doubtful ones.' },
			], check: { ask: 'Poles to a cleavage you know is constant make a ring around the hole\u2019s direction. What happened?', choices: [['The core lines are unreliable', true, 'Right alpha with the wrong beta makes exactly this ring.'], ['The cleavage is folded', false, 'A fold makes a band along a great circle. A ring centred on the hole points at the core.'], ['The hole wandered', false, 'That would shift things a little, not spin them right round.']] }, practice: ['oriented'], tool: 'core' },
		] },
	];
	const NEXT = ['Faults, and which way they moved', 'Shear zones and shear sense', 'Folds, cleavage, and which way is up', 'How veins open, and where ore shoots form'];
	const LIST = PARTS.flatMap(({ lessons }) => lessons);
	return { PARTS, NEXT, LIST, find: id => LIST.find(lesson => lesson.id === id) };
})();
