// The lessons, in order. Nothing here touches the page.
//   id, title, about     about is the line under its name in the list
//   parts                what's in it, top to bottom: { text }, { heading }, { list } or
//                        { explore, start }: something to play with, from explorers.js
//   check                a question at the end: ask, and choices as [text, isRight, why]
//   practice, tool       the kinds of problem, and the tool, that go with it
const Lessons = (function () {
	const PARTS = [
		{ title: 'What minerals are', lessons: [
			{ id: 'recipe', title: 'A recipe and a pattern', about: 'Why diamond isn\u2019t graphite', parts: [
				{ text: 'A mineral is two things: a <b>recipe</b> (which elements, and how many of each) and a <b>pattern</b> (how the atoms are stacked, over and over). You need both. The same recipe stacked another way is another mineral.' },
				{ explore: 'twins', start: { which: 'carbon' } },
				{ text: 'Everything you\u2019ll use to name a mineral comes from those two. How it breaks, its shape and its hardness come mostly from the pattern. Its weight and streak come mostly from the recipe.' },
				{ text: '<b>Colour is the worst clue.</b> A trace of something can change it completely: quartz can be clear, white, pink, purple, yellow or black.' },
			], check: { ask: 'Kyanite and andalusite are both Al\u2082SiO\u2085. Why are they different minerals?', choices: [['Their atoms are stacked differently', true, 'Same recipe, different pattern.'], ['They\u2019re different colours', false, 'Colour alone never makes a new mineral.'], ['One has impurities', false, 'Both can be pure.']] }, practice: ['heft'], tool: 'contents' },
			{ id: 'silicates', title: 'Silica: the building block', about: 'How most rock is put together', parts: [
				{ text: 'Nine tenths of the crust is <b>silicates</b>. They\u2019re all built from one part: a silicon atom with four oxygens around it, like a small pyramid. From above, it\u2019s a triangle.' },
				{ text: 'What changes is how the pyramids join. Each corner they share is an oxygen used twice, so the more they share, the less oxygen there is for each silicon.' },
				{ explore: 'frames', start: { which: 'sheet' } },
				{ text: 'Now you can read a formula. Mica\u2019s ends in <b>AlSi\u2083O\u2081\u2080</b>. Aluminium often sits in silicon\u2019s place, so count it too: 4 to 10, or 2 : 5. That\u2019s a sheet.' },
				{ list: ['<b>More joined up</b> means lighter, more silica, and it melts at a lower temperature.', '<b>Less joined up</b> means denser, more iron and magnesium, and it rots sooner at the surface. Olivine goes first, and quartz last.'] },
			], check: { ask: 'Diopside is CaMgSi\u2082O\u2086. How are its pyramids joined?', choices: [['In single chains', true, '2 to 6 is 1 : 3.'], ['In sheets', false, 'That\u2019s 2 : 5.'], ['Not at all', false, 'That\u2019s 1 : 4.'], ['In a framework', false, 'That\u2019s 1 : 2.']] }, practice: ['frames'], tool: 'contents' },
			{ id: 'swaps', title: 'Swapping atoms', about: 'What Fo90 and An50 mean', parts: [
				{ text: 'Most minerals don\u2019t have one fixed recipe. If two atoms are about the same size and charge, either can fill the spot. That\u2019s called <b>solid solution</b>, and it\u2019s why formulas have commas in them: (Mg,Fe)\u2082SiO\u2084.' },
				{ explore: 'series', start: { which: 'olivine', part: 10 } },
				{ text: 'The short names give the share of one end. <b>Fo90</b> is olivine with 90 magnesium for every 10 iron. <b>An50</b> is plagioclase, half calcium and half sodium. They count atoms, not weight.' },
				{ list: ['<b>Hotter magma</b> makes more magnesium in olivine, and more calcium in plagioclase. That\u2019s why the middle of a zoned crystal is usually richer in them than the edge.', '<b>Similar size is what counts.</b> Potassium is much bigger than sodium, so they only mix when hot. As feldspar cools, they separate into stripes: that\u2019s <b>perthite</b>.', '<b>Metals hide this way.</b> Nickel sits in olivine, gold in pyrite, and iron in sphalerite.'] },
			], check: { ask: 'An olivine has 1.6 magnesium and 0.4 iron in its formula. What is it?', choices: [['Fo80', true, '1.6 out of 2 is 80%.'], ['Fo160', false, 'It\u2019s a percent: divide by 2.'], ['Fo40', false, 'That\u2019s not the share of magnesium.'], ['Fo20', false, 'That\u2019s the iron. Fo is for magnesium.']] }, practice: ['ends'], tool: 'analysis' },
			{ id: 'analysis', title: 'From a lab sheet to a formula', about: 'Turning percent into atoms', parts: [
				{ text: 'A microprobe tells you the percent by weight of each oxide in one tiny spot. To see what mineral it is, you need to count atoms instead.' },
				{ list: ['<b>Divide</b> each percent by that oxide\u2019s weight. Now you\u2019re counting.', '<b>Count the oxygens</b>, and add them up.', '<b>Scale everything</b> so the oxygens come to what that mineral has: 4 for olivine, 6 for pyroxene, 8 for feldspar, 12 for garnet.', '<b>Look at the metals.</b> They should fill the formula neatly.'] },
				{ text: 'Say olivine reads SiO\u2082 40.8, MgO 49.4 and FeO 9.8. Divided by their weights (60.08, 40.30, 71.84), that\u2019s 0.679, 1.226 and 0.136. Magnesium\u2019s share is 1.226 out of 1.362: <b>Fo90</b>.' },
				{ heading: 'Is it any good?' },
				{ list: ['<b>The total</b> should be 98.5 to 101% for a dry mineral. Mica comes to about 95 and chlorite about 88, because a microprobe can\u2019t see water.', '<b>The metals</b> should come out within about 1% of what they should.', '<b>A microprobe can\u2019t tell the two kinds of iron apart.</b> If there are too many metals, some of the iron has three plus. The tool works that out.'] },
			], check: { ask: 'A garnet analysis adds up to 103.8%, with 2.8 silicon instead of 3. What do you do?', choices: [['Don\u2019t trust it', true, 'Both checks fail. That\u2019s a real one, from the USGS, and the tool flags it.'], ['Use it, since it\u2019s near 100', false, 'More than about 101 means something\u2019s wrong.'], ['Call it a new mineral', false, 'Bad data is far likelier.']] }, practice: ['ends'], tool: 'analysis' },
		] },
		{ title: 'In the hand', lessons: [
			{ id: 'hardness', title: 'Hardness and streak', about: 'Two tests that take ten seconds', parts: [
				{ text: '<b>Hardness is what scratches what.</b> It runs from 1 (talc) to 10 (diamond). You only need to know which side of your knife a mineral is on.' },
				{ explore: 'scratch', start: { tool: 'Knife or nail' } },
				{ list: ['<b>Rub the mark.</b> If it wipes off, it was the knife that left it, not a scratch.', '<b>Test one crystal, on a fresh face.</b> Rotten or grainy rock crumbles, and seems softer than it is.', '<b>Go both ways:</b> try to scratch the mineral, then try to scratch glass with it.'] },
				{ heading: 'Streak' },
				{ text: 'Rub it on unglazed tile. The powder shows its true colour, with the shine taken away. <b>Hematite is always red-brown,</b> even when it looks like silver. Pyrite looks gold and leaves black.' },
				{ text: 'Pale minerals all leave white, so streak only helps with metallic and dark ones.' },
			], check: { ask: 'A shiny brass-yellow mineral won\u2019t scratch with a knife. What is it?', choices: [['Pyrite', true, 'At 6 to 6.5, it\u2019s harder than steel.'], ['Chalcopyrite', false, 'It\u2019s 3.5 to 4, so a knife scratches it.'], ['Gold', false, 'It\u2019s 2.5 to 3, and it dents.']] }, practice: ['scratch', 'lookalike'], tool: 'density' },
			{ id: 'cleavage', title: 'How it breaks', about: 'Flat breaks, and the angle between them', parts: [
				{ text: 'If the pattern is weak in one direction, the mineral splits there, flat and shiny, over and over. That\u2019s <b>cleavage</b>. If it\u2019s equally strong every way, it <b>fractures</b>: curved, rough or splintery.' },
				{ explore: 'breaks', start: { which: 'amphibole' } },
				{ text: 'Turn the piece under a light. Cleavage flashes all at once, like a mirror, and the steps next to it flash at the same moment.' },
				{ list: ['<b>Count the directions,</b> not the surfaces. A sheet of mica has a top and a bottom, but one direction.', '<b>Look at the angle.</b> This is how you split pyroxene from amphibole.', '<b>Don\u2019t mix it up with a crystal face.</b> A face is only on the outside. Break it, and cleavage comes back.'] },
			], check: { ask: 'A black mineral in gabbro has two cleavages that meet at about 90\u00b0. What is it?', choices: [['Pyroxene', true, '87 and 93\u00b0 looks square.'], ['Amphibole', false, 'That\u2019s 56 and 124\u00b0.'], ['Biotite', false, 'That has only one.'], ['Magnetite', false, 'It has no real cleavage, and it\u2019s magnetic.']] }, practice: ['angle', 'lookalike'], tool: 'density' },
			{ id: 'systems', title: 'Crystal shapes', about: 'Seven ways to be regular', parts: [
				{ text: 'With room to grow, a mineral shows its pattern on the outside. Every crystal there is falls into one of <b>seven systems</b>, by how long its three axes are and how they lean.' },
				{ explore: 'crystal', start: { which: 'orthorhombic', turn: 25 } },
				{ text: 'The sizes of the faces change from crystal to crystal. <b>The angles between them never do.</b> A squashed quartz crystal still has 120\u00b0 corners.' },
				{ heading: 'In the field' },
				{ list: ['<b>Look at the end first:</b> square, six-sided, three-sided, or a slanted diamond.', '<b>Then spin it.</b> How many times does it look the same in one full turn?', '<b>Lines on the faces help.</b> Pyrite cubes have lines that change direction from face to face. Tourmaline has them along its length, and quartz across.'] },
				{ text: 'Most minerals in rock never had the room. That\u2019s fine: the pattern is still in there, and the microscope can see it.' },
			], check: { ask: 'A crystal has a square end, and it\u2019s taller than it is wide. All its corners are 90\u00b0. Which system?', choices: [['Tetragonal', true, 'Two equal axes, and one that isn\u2019t.'], ['Cubic', false, 'Then all three would be equal.'], ['Hexagonal', false, 'That has a six-sided end.'], ['Orthorhombic', false, 'Then the end wouldn\u2019t be square.']] }, practice: ['system'], tool: 'contents' },
			{ id: 'heft', title: 'Weight', about: 'The clue you can measure', parts: [
				{ text: 'Most rock is about <b>2.7</b> times as heavy as water. Your hand can tell when something isn\u2019t. Barite, at 4.5, feels wrong for a white mineral. Galena, at 7.5, feels like a mistake.' },
				{ explore: 'heft', start: { part: 10 } },
				{ text: 'To measure it, weigh the piece dry, then hanging in water. <b>Density = dry / (dry \u2212 wet).</b> A kitchen scale, thread and a bucket will do. Get the bubbles off, and don\u2019t use it on salt or porous rock.' },
				{ text: 'With only two minerals in the piece, that number also tells you how much of each there is. It\u2019s a quick check on a visual estimate, and on the lab.' },
			], check: { ask: 'A piece weighs 450 g dry and 350 g in water. What\u2019s its density?', choices: [['4.5', true, '450 / (450 \u2212 350).'], ['1.29', false, 'That\u2019s dry over wet. Divide by the difference.'], ['3.5', false, 'That\u2019s wet over the difference. Use dry.']] }, practice: ['heft'], tool: 'density' },
			{ id: 'lookalikes', title: 'The ones that fool people', about: 'One test for each pair', parts: [
				{ text: 'Work in the same order every time, and you won\u2019t skip the obvious: <b>shine, hardness, cleavage, streak, weight, then the special tests</b> (magnet, acid, taste).' },
				{ explore: 'lookalikes', start: { which: '0' } },
				{ text: 'Then ask what it\u2019s with. Is this mineral <b>likely in this rock</b>? A green mineral in basalt with quartz veins is probably epidote or chlorite, not emerald.' },
				{ text: 'The <a href="/mineral-identifier/">Mineral Identifier</a> does this with you: put in what you see, and it narrows the list. Try to name it first, then check yourself. That\u2019s how it sticks.' },
				{ text: 'Only taste what you\u2019re sure is a salt, and spit it out. Some minerals hold arsenic, lead or uranium.' },
			], check: { ask: 'White, soft enough for a knife, breaks into leaning boxes. Cold acid does almost nothing, but its powder fizzes. What is it?', choices: [['Dolomite', true, 'Calcite would fizz hard without scratching it.'], ['Calcite', false, 'It would fizz right away.'], ['Quartz', false, 'A knife won\u2019t scratch it, and it has no cleavage.'], ['Halite', false, 'It breaks into square boxes, and doesn\u2019t fizz.']] }, practice: ['lookalike', 'scratch'], tool: 'density' },
		] },
		{ title: 'Under the microscope', lessons: [
			{ id: 'plain', title: 'Plain light', about: 'Colour, outline, and what changes as you turn', parts: [
				{ text: 'A thin section is a slice of rock <b>0.03 mm</b> thick, glued to glass. At that thickness, nearly everything is see-through. Below it is a <b>polarizer</b>, which lets through only light that shakes side to side.' },
				{ text: 'First, just look. <b>Colour:</b> most are clear, so a coloured one is a real clue. <b>Relief:</b> how strongly its outline stands out. That depends on how much more it bends light than the glue does.' },
				{ explore: 'relief', start: { n: 1.65, raised: '' } },
				{ text: 'That bright line is the <b>Becke line</b>. Lower the stage, and it moves into whichever side bends light more.' },
				{ heading: 'Turn the stage' },
				{ explore: 'rock', start: { rock: 'amphibolite', light: '', stage: 0 } },
				{ text: 'If a mineral changes colour as it turns, it\u2019s <b>pleochroic</b>. Biotite, hornblende and tourmaline all do it, and few others do it strongly.' },
			], check: { ask: 'You lower the stage, and the bright line moves out of the grain, into the glue. What does it tell you?', choices: [['The grain bends light less than the glue', true, 'The line goes to the higher side. Fluorite and sylvite do this.'], ['The grain bends light more', false, 'Then it would move in.'], ['The grain is opaque', false, 'Then there\u2019d be no light in it at all.']] }, practice: ['relief', 'grain'], tool: 'slide' },
			{ id: 'colours', title: 'Crossed polars', about: 'What the bright colours mean', parts: [
				{ text: 'Slide in a second polarizer, turned a quarter of the way from the first. With nothing between them, it\u2019s black: no light gets past both.' },
				{ text: 'Most minerals change that. They <b>split light in two</b>, and one part travels slower. When they meet again out of step, some colours cancel and others don\u2019t. What you see is what\u2019s left.' },
				{ explore: 'colours', start: { split: 0.009, thick: 30 } },
				{ list: ['<b>Birefringence</b> is how different the two speeds are. Each mineral has its own.', '<b>The colours go round and round,</b> getting paler each time. Each round is an <b>order</b>. First order starts grey and has no blue or green.', '<b>Take the brightest grain you can find.</b> Most are cut at an angle that shows less than the full colour.', '<b>Garnet, fluorite, halite and glass stay black.</b> They don\u2019t split light, whichever way you turn them.'] },
				{ text: 'To tell a first-order yellow from a third-order one, look at the thin edge of the grain. The colours count down there, and you can count the rounds.' },
			], check: { ask: 'The quartz in your thin section is bright yellow. What\u2019s wrong?', choices: [['The slice is too thick', true, 'At 30 \u00b5m, quartz is grey to white. Yellow means about 40 to 50.'], ['It isn\u2019t quartz', false, 'Maybe, but check the rest. If the feldspar is yellow too, it\u2019s the slice.'], ['Nothing', false, 'It should be grey to white.']] }, practice: ['colour', 'grain'], tool: 'colours' },
			{ id: 'extinction', title: 'Going dark', about: 'Extinction angles and twins', parts: [
				{ text: 'Between crossed polars, turn the stage and each grain goes black four times in a full turn. That\u2019s <b>extinction</b>. What helps is <b>where</b>: line its length or cleavage up with the crosshair, and see how far you turn before it goes dark.' },
				{ explore: 'dark', start: { one: 'augite', stage: 0 } },
				{ list: ['<b>Parallel</b> (0\u00b0): mica, orthopyroxene, sillimanite, apatite.', '<b>Inclined, small</b> (10 to 30\u00b0): amphiboles.', '<b>Inclined, large</b> (35 to 48\u00b0): augite and diopside.', '<b>Wavy:</b> quartz that\u2019s been squeezed. The dark sweeps across it like a shadow.'] },
				{ heading: 'Twins' },
				{ text: 'Twins are two crystals grown as mirror images. Each goes dark at its own angle. <b>Fine straight stripes mean plagioclase.</b> A <b>tartan</b> means microcline. One line down the middle often means orthoclase.' },
				{ text: 'For plagioclase, line the stripes up with the crosshair, and measure to dark both ways. The two should match. Try several grains and keep the <b>biggest</b> angle: it gives you the calcium.' },
			], check: { ask: 'A pale prism goes dark when its length is exactly along the crosshair, and its colour is first-order yellow. Which pyroxene?', choices: [['Orthopyroxene', true, 'Parallel, with low colours.'], ['Augite', false, 'It goes dark far from its length, with brighter colours.'], ['Diopside', false, 'That\u2019s like augite.']] }, practice: ['stripes', 'grain'], tool: 'stripes' },
			{ id: 'figures', title: 'Interference figures', about: 'The cross in the lens', parts: [
				{ text: 'This is the one people skip. It\u2019s worth it when two minerals look the same otherwise. Pick a grain that stays <b>nearly black</b> as you turn it: you\u2019re looking down its optic axis. Go to the strongest lens, open the light right up, and slide in the <b>Bertrand lens</b>.' },
				{ explore: 'cone', start: { one: 'muscovite', turned: 0, plate: '' } },
				{ text: 'Now the picture isn\u2019t the grain. It\u2019s <b>every direction through it at once</b>: the middle is straight up, and the edge is about 40\u00b0 off.' },
				{ list: ['<b>A cross that stays put:</b> uniaxial. Quartz, calcite, apatite, zircon, tourmaline.', '<b>A cross that opens into curves:</b> biaxial. Feldspar, mica, pyroxene, amphibole, olivine.', '<b>The sign:</b> slide in the plate, whose slow direction runs to the upper right. For a cross, blue in the upper right is positive, and yellow is negative.', '<b>2V</b> is the angle between the two axes. The farther apart the curves get, the bigger it is.'] },
				{ text: 'It settles quartz (uniaxial, positive) from untwinned feldspar or cordierite (biaxial), and muscovite (2V 30 to 45\u00b0) from talc (under 30\u00b0).' },
			], check: { ask: 'A clear grey mineral with no cleavage shows a cross that doesn\u2019t move. With the plate in, the upper right is blue. What is it?', choices: [['Quartz', true, 'Uniaxial and positive.'], ['Orthoclase', false, 'It\u2019s biaxial, so the cross would open.'], ['Nepheline', false, 'Uniaxial, but negative: yellow in the upper right.'], ['Cordierite', false, 'It\u2019s biaxial.']] }, practice: ['cone'], tool: 'slide' },
			{ id: 'common', title: 'The ones you\u2019ll see', about: 'Sixteen that cover most rocks', parts: [
				{ text: 'Learn these by looking, not by reading. Turn each one, in plain light on the left and crossed on the right. The grains around it are quartz, to compare with.' },
				{ explore: 'one', start: { one: 'biotite', stage: 30 } },
				{ heading: 'An order that works' },
				{ list: ['<b>Opaque?</b> Leave it for reflected light.', '<b>Coloured?</b> Brown and flaky is biotite. Green is hornblende or chlorite.', '<b>Black when crossed, however you turn it?</b> Garnet if it stands out. Fluorite or a salt if it doesn\u2019t.', '<b>Bright colours, high relief?</b> Olivine, pyroxene or epidote. Check for cleavage.', '<b>Grey, low relief?</b> Quartz or feldspar. Look for twins and cloudiness.', '<b>Pearly white?</b> A carbonate.'] },
				{ text: 'These drawings are tidy versions. Real grains are dirtier, and cut at every angle. The <a href="https://www.alexstrekeisen.it/english/index.php" rel="noopener">Alex Strekeisen</a> site has real photos of most of them, free to look at.' },
			], check: { ask: 'Clear, with high relief, curved cracks, no cleavage, and bright blue and pink when crossed. What is it?', choices: [['Olivine', true, 'The cracks and no cleavage split it from pyroxene.'], ['Augite', false, 'It has cleavage, and usually lower colours.'], ['Quartz', false, 'It has low relief, and is grey.'], ['Garnet', false, 'It would be black.']] }, practice: ['grain'], tool: 'slide' },
			{ id: 'opaque', title: 'Opaque minerals', about: 'Ore needs light from above', parts: [
				{ text: 'Sulphides and iron oxides stay black in a thin section. Polish the slice, and shine light down on it instead. Now they\u2019re told apart by <b>how bright they are</b> and their colour.' },
				{ explore: 'shine', start: { which: 'Pyrite' } },
				{ text: 'Your eye can\u2019t judge percent, but it\u2019s good at comparing. Find something you\u2019re sure of, like pyrite, and ask if the next one is brighter, duller, yellower or pinker.' },
				{ list: ['<b>Polishing hardness:</b> hard ones stand up, like pyrite. Soft ones sink and scratch, like galena.', '<b>Crossed polars:</b> cubic ones stay dark. Pyrrhotite and arsenopyrite change as you turn them.', '<b>Red or yellow glints inside:</b> hematite and sphalerite let a little light in.', '<b>Who cuts whom:</b> what fills a crack came later. That\u2019s how the order of an ore is worked out.'] },
				{ text: 'This matters for money. Gold locked inside pyrite needs different treatment than gold sitting free beside it, and a polished section is how you find out.' },
			], check: { ask: 'Two pale yellow minerals in polished ore. One is brighter and stands up. The other is yellower, softer and scratched. Which is the hard one?', choices: [['Pyrite', true, 'Brighter and harder. The other is chalcopyrite.'], ['Chalcopyrite', false, 'That\u2019s the soft, yellower one.'], ['Galena', false, 'It\u2019s white, and very soft.']] }, practice: ['lookalike'], tool: 'density' },
		] },
		{ title: 'Minerals together', lessons: [
			{ id: 'together', title: 'What goes with what', about: 'Some minerals can\u2019t share a rock', parts: [
				{ text: 'A rock isn\u2019t a random mix. Given heat and time, minerals react until the ones left can live together. So <b>each one you\u2019re sure of rules others out.</b>' },
				{ explore: 'clash', start: { which: '0' } },
				{ text: 'If you do find a pair like this, it\u2019s a story, not a mistake. Something came later, or it changed too fast to finish. Look at which one is eating the other.' },
				{ list: ['<b>Spare silica?</b> If there\u2019s quartz, you won\u2019t find nepheline, corundum or magnesium olivine.', '<b>The rock\u2019s recipe sets the menu.</b> Mudstone gives mica, garnet and staurolite. Basalt gives chlorite, then hornblende. Limestone gives diopside and garnet.', '<b>Fewer minerals than you\u2019d think.</b> Three to six main ones is normal. If you count ten, some are alteration.'] },
			], check: { ask: 'You\u2019re sure there\u2019s quartz in the rock. Which of these is the least likely?', choices: [['Nepheline', true, 'With quartz, it would have become albite.'], ['Biotite', false, 'They go together all the time.'], ['Garnet', false, 'Common with quartz in schist.'], ['Hornblende', false, 'Fine with quartz, in granite and amphibolite.']] }, practice: ['clash'], tool: 'together' },
			{ id: 'pressure', title: 'Minerals as gauges', about: 'Reading heat and depth', parts: [
				{ text: 'Three minerals share the recipe Al\u2082SiO\u2085. Which one grows depends only on heat and pressure. So finding one tells you where the rock has been.' },
				{ explore: 'phases', start: { heat: 600, press: 6 } },
				{ list: ['<b>Kyanite:</b> deep. Mountain roots.', '<b>Andalusite:</b> shallow and warm. Often beside an intrusion.', '<b>Sillimanite:</b> hot.'] },
				{ text: 'In mudstone, new minerals show up in order as it heats: <b>chlorite, biotite, garnet, staurolite, kyanite, sillimanite</b>. Walk across country and mark where each first appears, and you\u2019ve mapped how hot it got.' },
				{ text: 'Where exactly the three meet has been argued about for fifty years. This drawing uses 550\u00b0C and 4.5 kilobars. Others put it near 500\u00b0C and 3.8. Treat the lines as wide.' },
			], check: { ask: 'A schist has kyanite with sillimanite needles growing on it. What happened?', choices: [['It got hotter, or came up while still hot', true, 'Either way, it crossed from the kyanite field into sillimanite.'], ['It was buried deeper', false, 'More pressure favours kyanite.'], ['It cooled', false, 'Sillimanite is the hot one.']] }, practice: ['pressure', 'clash'], tool: 'together' },
			{ id: 'changes', title: 'What minerals turn into', about: 'Alteration, rust and clay', parts: [
				{ text: 'A mineral made deep and hot isn\u2019t comfortable at the surface. Add water and time, and it turns into something that is. <b>If you know what came from what, you can see the fresh rock through the altered one.</b>' },
				{ explore: 'change', start: { which: 'olivine' } },
				{ text: 'Look for the old shape. A square brown hole was pyrite. A green mat in the shape of a stubby prism was pyroxene. That\u2019s called a <b>pseudomorph</b>.' },
				{ list: ['<b>From below:</b> hot fluid. Follows veins and faults, gets stronger toward them, and may lead to ore.', '<b>From above:</b> weathering. Follows the surface and fades with depth, whatever the rock.', '<b>In drill core, that\u2019s the first question.</b> Does it fade downward, or come and go with the veins?'] },
			], check: { ask: 'The biotite in a granite has turned green, but only within a metre of a quartz vein. What does it mean?', choices: [['Hot fluid came through with the vein', true, 'It\u2019s chlorite now. Weathering wouldn\u2019t follow the vein.'], ['It\u2019s weathered', false, 'That would follow the surface.'], ['It\u2019s a different granite', false, 'The vein is the pattern, so the fluid is the cause.']] }, practice: ['change'], tool: 'together' },
			{ id: 'salts', title: 'Salts and potash', about: 'What a drying sea leaves, in order', parts: [
				{ text: 'Shut off a sea and let it dry. The least soluble salts drop out first, and potash is nearly last.' },
				{ explore: 'sea', start: { gone: 85 } },
				{ text: 'So the order going up tells you how far it got. In Saskatchewan, the Prairie Evaporite is mostly <b>halite</b>, with the <b>potash beds near the top</b>.' },
				{ heading: 'At the well' },
				{ list: ['<b>Halite:</b> clear or grey cubes. Plain salty.', '<b>Sylvite:</b> cubes, often cloudy, or red from specks of hematite. Bitter. Softer: it bends a little before it breaks, and a knife smears it.', '<b>Carnallite:</b> no cleavage, greasy, and it gets wet in damp air. Bitter. It\u2019s poorer ore, and it creeps and dissolves, so mines want to know about it.', '<b>Anhydrite:</b> pale, dense, and harder than a fingernail. Doesn\u2019t dissolve.', '<b>Clay seams:</b> dark, and they fall apart in water.'] },
				{ text: 'Cuttings only survive in mud that\u2019s <b>already full of salt</b>. In fresh mud, there\u2019ll be nothing on the shaker, and a big hole down below. Pure sylvite is 63% K\u2082O, so a bed at 25% K\u2082O is about 40% sylvite.' },
			], check: { ask: 'A cutting from the potash zone has no cleavage, tastes bitter, and goes wet in your hand. What is it?', choices: [['Carnallite', true, 'It pulls water out of the air.'], ['Sylvite', false, 'It\u2019s bitter too, but breaks into cubes and stays dry.'], ['Halite', false, 'It\u2019s plain salty, and breaks into cubes.'], ['Anhydrite', false, 'It has no taste.']] }, practice: ['salts', 'lookalike'], tool: 'contents' },
		] },
	];
	const LIST = PARTS.flatMap(({ lessons }) => lessons);
	return { PARTS, LIST, find: id => LIST.find(lesson => lesson.id === id) };
})();
