// The lessons, in order. Nothing here touches the page.
//   id, title, about     about is the line under its name in the list
//   parts                what's in it, top to bottom: { text }, { heading }, { list } or
//                        { explore, start }: something to play with, from explorers.js
//   check                a question at the end: ask, and choices as [text, isRight, why]
//   practice, tool       the kinds of problem, and the tool, that go with it
const Lessons = (function () {
	const PARTS = [
		{ title: 'Aquifers and head', lessons: [
			{ id: 'where', title: 'Where the water is', about: 'Not in rivers. In the gaps', parts: [
				{ text: 'Dig down almost anywhere, and sooner or later the hole fills with water. It isn’t from an underground river or lake. It’s in the <b>tiny gaps</b> between grains of sand, and in cracks. Nearly all the fresh water on Earth that isn’t ice is down there.' },
				{ text: 'Below a certain level, every gap’s full. That level’s the <b>water table</b>. Above it, the ground’s damp, with air in it, too.' },
				{ explore: 'table', start: { level: 0.8 } },
				{ text: 'So creeks, sloughs and springs are often just places where <b>the ground’s lower than the water table</b>. Groundwater and surface water are the same water, at different stops.' },
			], check: { ask: 'Why does a creek keep running in a dry August?', choices: [['Groundwater seeps into it', true, 'It’s called baseflow.'], ['It’s last week’s rain', false, 'That’s gone in days.'], ['Dew', false, 'It’s far too little.']] }, practice: ['terms', 'where'], tool: 'terms' },
			{ id: 'gaps', title: 'Gaps, and the doors between them', about: 'Why clay’s full of water, and won’t give you any', parts: [
				{ text: 'Two different things matter: <b>how much</b> of the ground’s gaps (its <b>porosity</b>), and <b>how easily</b> water gets from one to the next (its <b>conductivity</b>, or <b>K</b>).' },
				{ explore: 'gaps', start: { kind: 'even' } },
				{ text: 'Clay’s about half gaps, and sand’s about a third. But clay’s gaps are so small that water sticks to the walls. It’s a warehouse with <b>no doors</b>.' },
				{ explore: 'ground', start: { kind: 'sand' } },
				{ text: 'Look at how far apart those are. K runs over <b>more than ten powers of ten</b>. Hardly anything else in nature varies so much. So a guess that’s within three times of the truth is a good one.' },
				{ text: 'When sand drains, it doesn’t give up all its water. The part that comes out is its <b>specific yield</b>: about 25% for clean sand, and 2% for clay.' },
			], check: { ask: 'Clay has more water in it than sand. Why drill for the sand?', choices: [['Sand lets its water go', true, 'You can only use what comes out.'], ['Clay’s water is dirty', false, 'It may be fine. You just can’t get it.'], ['Sand’s easier to drill', false, 'It often caves in.']] }, practice: ['ground', 'gaps'], tool: 'convert' },
			{ id: 'kinds', title: 'Open and covered aquifers', about: 'Why water sometimes shoots up the pipe', parts: [
				{ text: 'Ground that gives useful water is an <b>aquifer</b>. Ground that slows it down is an <b>aquitard</b>. What’s on top of an aquifer changes everything.' },
				{ explore: 'pressure', start: { well: 'shallow' } },
				{ list: ['<b>Unconfined:</b> open at the top. It’s easy to fill, easy to dirty, and it drops in a drought', '<b>Confined:</b> under a tight layer, and under pressure. It’s safer, and slower to refill'] },
				{ text: 'When you pump an unconfined one, you <b>drain the sand</b>. When you pump a confined one, it stays full, and the pressure drops. For the same water, its level falls hundreds of times more.' },
			], check: { ask: 'A driller hits water at 60 m, and it rises to 15 m. What kind of aquifer is it?', choices: [['Confined', true, 'It’s under pressure. The water table’s somewhere else.'], ['Unconfined', false, 'Then it would stay where they hit it.'], ['Perched', false, 'That’s a small pool sitting on clay.']] }, practice: ['which'] },
			{ id: 'head', title: 'Head: what makes water move', about: 'It isn’t downhill, and it isn’t pressure', parts: [
				{ text: 'Water doesn’t always flow down. It doesn’t always go from high pressure to low, or the bottom of a lake would squirt to the top. It goes from <b>high head to low head</b>.' },
				{ text: '<b>Head’s how high water stands in a pipe,</b> measured from sea level. It adds up two things: how high the bottom of the pipe is, and how much pressure there is there.' },
				{ text: 'To get it, take the height of the <b>top of the pipe</b>, and subtract how far down the water is.' },
				{ list: ['Survey the top of the pipe, not the ground. Mark the spot you measure from', 'Measure <b>twice</b>. If they differ by more than a few mm, do it again', 'Write down the date and time. It changes', 'Write down how deep the <b>screen</b> is. Head’s different at different depths'] },
				{ text: 'If you only remember one word from this guide, make it this one.' },
			], check: { ask: 'The top of the pipe’s at 550 m, and the water’s 12 m down it. What’s the head?', choices: [['538 m', true, '550 − 12.'], ['12 m', false, 'That’s how far down it is.'], ['562 m', false, 'Take it away. Don’t add it.']] }, practice: ['head'], tool: 'three' },
			{ id: 'updown', title: 'Going up, or going down?', about: 'Two pipes in one hole', parts: [
				{ text: 'Put two pipes side by side, one shallow and one deep. If the levels differ, water’s moving up or down between them.' },
				{ explore: 'nest', start: { shallow: 14, deep: 11 } },
				{ list: ['<b>Down:</b> this place feeds the aquifer. Hills, sand, and many sloughs', '<b>Up:</b> water’s coming out. Valleys, springs, and white salty ground'] },
				{ text: 'It’s worth knowing before you put anything dirty on the ground. Where water’s coming <b>up</b>, a spill mostly stays shallow. Where it’s going <b>down</b>, it’s on its way to someone’s well.' },
			], check: { ask: 'Shallow head 581 m, deep head 584 m. What do you expect nearby?', choices: [['A spring, or salty wet ground', true, 'Water’s coming up.'], ['A good place for a landfill cover', false, 'It says nothing about that.'], ['A dry, sandy hill', false, 'There, it’d be going down.']] }, practice: ['updown'], tool: 'darcy' },
		] },
		{ title: 'Groundwater flow', lessons: [
			{ id: 'darcy', title: 'How much? Darcy’s law', about: 'The one equation', parts: [
				{ text: 'In 1856, Henry Darcy ran water through pipes full of sand for the fountains of Dijon. He found that:' },
				{ text: '<b>Flow = K × gradient × area</b>' },
				{ text: 'The <b>gradient</b>’s how much head you lose over each metre. If it drops 3 m in a kilometre, that’s 0.003.' },
				{ explore: 'flow', start: { kind: 'sand', slope: 3 } },
				{ text: 'Nearly everything else here is Darcy’s law in different clothes. A pumping test, a dewatered pit and a model with a million cells are all this.' },
				{ text: 'Often, K is multiplied by how thick the aquifer is, to make <b>T</b>, its <b>transmissivity</b>. Then flow = T × gradient × width.' },
			], check: { ask: 'The gradient doubles. What happens to the flow?', choices: [['It doubles', true, 'It’s a straight line.'], ['It goes up four times', false, 'Not in ordinary sand.'], ['Nothing', false, 'It’s one of the three things that matter.']] }, practice: ['darcy'], tool: 'darcy' },
			{ id: 'speed', title: 'How fast?', about: 'Slower than you think, except in cracks', parts: [
				{ text: 'Darcy’s law gives you how <b>much</b>. For how <b>fast</b>, remember that water only has the gaps to move through. So divide by the porosity.' },
				{ text: '<b>Speed = K × gradient ÷ porosity</b>' },
				{ explore: 'speed', start: { kind: 'sand', slope: 3 } },
				{ text: 'Forgetting to divide is <b>the most common mistake</b> in the subject. It makes your answer three or four times too slow in sand, and hundreds of times too slow in cracked rock.' },
			], check: { ask: 'Two rocks have the same K. One’s sand, and the other’s cracked granite. Which one does a spill cross faster?', choices: [['Granite', true, 'It has far fewer gaps, so the water in them has to hurry.'], ['Sand', false, 'It has lots of room, so it takes its time.'], ['The same', false, 'The same amount gets through. Not at the same speed.']] }, practice: ['speed'], tool: 'darcy' },
			{ id: 'beds', title: 'Layers', about: 'Sideways is easy. Down is hard', parts: [
				{ text: 'Real ground’s a stack. Which layer matters depends on which way the water’s going.' },
				{ explore: 'beds', start: { clay: 0.2 } },
				{ list: ['<b>Along the beds:</b> the most open one carries nearly everything', '<b>Across them:</b> the tightest one holds everything up'] },
				{ text: 'So in most places, water goes <b>sideways through aquifers</b> and <b>up or down through aquitards</b>.' },
				{ text: 'But is that clay really all in one piece? Till near the surface is brown and cracked, and has sand seams. A lab test on a neat plug of it can come out a hundred times too tight.' },
			], check: { ask: 'What’s the best way to protect an aquifer from a landfill?', choices: [['Metres of unbroken clay under it', true, 'Going down, the tightest layer decides.'], ['Lots of sand', false, 'That’s a highway.'], ['Distance alone', false, 'It helps. But sand can carry it there.']] }, practice: ['beds'] },
			{ id: 'map', title: 'Making a water map', about: 'Three wells, and which way it’s going', parts: [
				{ text: 'With one well, you know a level. With two, you know there’s a slope. It takes <b>three</b> to know which way.' },
				{ explore: 'map', start: { third: 521 } },
				{ text: 'Join places with the same head, as you would on a contour map. Water crosses those lines <b>straight on</b>.' },
				{ list: ['Use wells in the <b>same aquifer</b>. Mixing two makes nonsense that looks real', 'Measure them all on the <b>same day</b>', 'Lines close together mean a steep slope: poor ground, or a pump', 'Lines that point <b>upstream</b> at a creek mean the creek’s being fed'] },
			], check: { ask: 'Your map has a bullseye of low water around one well. What is it?', choices: [['Someone’s pumping it', true, 'Or it’s in a different aquifer, or you misread the tape. Check all three.'], ['A lake', false, 'Not under a farmyard.'], ['A hill', false, 'It’s low, not high.']] }, practice: ['compass'], tool: 'three' },
			{ id: 'recharge', title: 'Where it comes in and goes out', about: 'It’s a bank account, and other people use it', parts: [
				{ text: 'On the Prairies, plants and sun take nearly all the rain. A <b>few millimetres to a few centimetres</b> a year get down to the water table.' },
				{ explore: 'budget', start: { rain: 400, cover: 'grass' } },
				{ text: 'People often say, “We can pump whatever soaks in.” It sounds fair, and <b>it’s wrong</b>. Before you came, that water was already going somewhere: to creeks, springs, sloughs and trees. If you take it, they get less.' },
				{ text: 'When you start a pump, the water comes from <b>storage</b>, and levels drop. Over years, more and more comes from what used to flow to the creek. So the real question isn’t “How much recharge is there?” but <b>“Whose water will this end up being?”</b>' },
			], check: { ask: 'A big new well’s been running for 30 years, and levels have stopped falling. Where’s its water coming from now?', choices: [['Mostly from creeks and springs that get less', true, 'It’s caught what used to flow out.'], ['From nowhere. It’s in balance', false, 'It’s in balance because someone else gets less.'], ['From storage', false, 'Then levels would still be falling.']] }, practice: ['budget', 'recharge'] },
		] },
		{ title: 'Wells', lessons: [
			{ id: 'wells', title: 'Kinds of wells', about: 'Bored, drilled, and hammered in', parts: [
				{ explore: 'wells', start: { kind: 'bored' } },
				{ text: 'In Saskatchewan, a <b>bored</b> well is often the answer where there’s only tight till with a few sand seams. It’s a big barrel that fills up slowly while you sleep.' },
				{ text: 'A <b>drilled</b> one goes after a real aquifer. It’s nearly always the safer one to drink from, because it can be sealed.' },
				{ text: 'And <b>water witching</b>? When it’s been tested fairly, it does no better than luck. It seems to work because, in many places, you’d hit some water wherever you drilled. Look at your neighbours’ well reports instead.' },
			], check: { ask: 'There’s only tight till, with a seam that gives 1 L a minute. Which kind of well?', choices: [['Bored', true, 'It stores about 640 L in every metre.'], ['Drilled', false, 'It would run dry in minutes.'], ['Sand point', false, 'You can’t drive one through till, and there’s no sand.']] }, practice: ['wells'] },
			{ id: 'build', title: 'How a good one’s built', about: 'Mostly, it’s about keeping things out', parts: [
				{ explore: 'build', start: { kind: 'drilled', piece: 'grout' } },
				{ text: 'The part you’ll never see is the most important. <b>Grout</b> fills the gap outside the casing. Without it, that gap’s a slide from the barnyard to your kitchen.' },
				{ text: 'The <b>screen</b>’s next. Its slots have to be small enough to hold back the sand, and big enough not to choke. A good driller sieves the sand, and picks a slot to suit.' },
				{ text: 'Then the well’s <b>developed</b>: surged and pumped until it runs clear. It’s boring, and it’s where corners get cut.' },
				{ text: 'If you’re logging one, write down what you see, how deep, how the drill behaved, and where water came in. Then send in the report. Someone will bless you for it in 40 years.' },
			], check: { ask: 'Which part keeps dirty surface water out of a drilled well?', choices: [['The grout around the casing', true, 'With a good cap, and ground that slopes away.'], ['The pump', false, 'It moves whatever’s there.'], ['The screen', false, 'It keeps sand out, not germs.']] }, practice: ['pieces'], tool: 'own' },
			{ id: 'cone', title: 'What a pump does', about: 'A dip in the water, that spreads', parts: [
				{ text: 'Pump a well, and the water around it drops: a lot at the well, and less farther away. It’s called a <b>cone of depression</b>, and how far it drops is the <b>drawdown</b>.' },
				{ explore: 'cone', start: { rate: 100, trans: '50', days: '30' } },
				{ list: ['<b>T</b> sets its shape. Good ground makes it wide and shallow', '<b>S</b>, the storage, sets how fast it spreads', '<b>Twice the pumping, twice the drop</b>, everywhere'] },
				{ text: 'In 1935, C. V. Theis worked out how it grows with time, by borrowing the maths of <b>heat</b> in a metal plate. His equation’s in the <b>Drawdown</b> tool.' },
			], check: { ask: 'A confined aquifer and an open one are pumped the same. Whose cone reaches a neighbour first?', choices: [['The confined one’s', true, 'It gives up so little for each metre that it has to reach out fast.'], ['The open one’s', false, 'It has lots of water right there to drain.'], ['Both the same', false, 'S is about a thousand times different.']] }, practice: ['cone'], tool: 'drawdown' },
			{ id: 'neighbours', title: 'When cones meet', about: 'They just add up', parts: [
				{ explore: 'two', start: { apart: 200 } },
				{ text: 'If your pump drops the water 5 m, and mine drops it 2 m at your place, it’s down <b>7 m</b>. That’s all there is to it.' },
				{ text: 'It’s behind most fights over water. “My well went dry when he drilled his.” Sometimes that’s true. But check for the other usual causes, too: a drought, a plugged screen, or a pump that was hung too high.' },
				{ text: 'You’ll need <b>levels from before</b>. If you ever live near a planned mine, feedlot or town well, measure your own well now, and write it down.' },
				{ text: 'The same trick finds <b>edges</b>. An aquifer that ends acts as if there’s a second pump the same distance beyond the edge. A river acts as if there’s a pump there running backward.' },
			], check: { ask: 'Two neighbours each lower the water 1.5 m at your well. Your own pump lowers it 6. How far’s it down from rest?', choices: [['9 m', true, '6 + 1.5 + 1.5.'], ['6 m', false, 'They all count.'], ['7.5 m', false, 'There are two neighbours.']] }, practice: ['neighbours'], tool: 'drawdown' },
			{ id: 'test', title: 'The pumping test', about: 'Pump steadily, and watch the clock', parts: [
				{ text: 'You’d like to know T and S for a whole aquifer. So pump it at a <b>steady rate</b>, and time how fast the water drops, best of all in a second well nearby.' },
				{ explore: 'line', start: { trans: 200 } },
				{ text: 'With time squeezed so that each step’s ten times longer, the drop makes a straight line. Then, with Q in m³ a day:' },
				{ text: '<b>T = 0.183 × Q ÷ the drop over one ten-times step</b>' },
				{ heading: 'Doing it well' },
				{ list: ['Measure for days <b>before</b>, so you know what it does by itself', 'Keep the rate <b>steady</b>. It’s the hardest part', 'Measure every few seconds at first, then every minute, then every hour', 'Send the water <b>far away</b>, or you’ll be pumping it twice', 'When the pump stops, <b>keep measuring</b> as it comes back'] },
			], check: { ask: 'Why’s a second well, 30 m away, worth paying for?', choices: [['It’s smoother, and it gives you S as well as T', true, 'A pumped well’s jumpy, and can’t tell you S.'], ['It’s a spare', false, 'It might be, later. That isn’t why.'], ['The rules want an even number', false, 'They want two, but for the measurements.']] }, practice: ['jacob'], tool: 'test' },
			{ id: 'bends', title: 'When the line bends', about: 'It’s telling you what’s out there', parts: [
				{ explore: 'bend', start: { kind: 'none' } },
				{ text: 'This is why a one-hour test can fool you. In the first hour, the cone’s only reached a small, happy bit of sand. The edge might be 300 m off, and it’ll show up on day two.' },
				{ list: ['<b>Early:</b> water from the well’s own pipe. Ignore it', '<b>Then a straight line:</b> the aquifer. Use this', '<b>Then a bend:</b> what’s around it. This tells you about the next twenty years'] },
				{ text: 'Two other bends that aren’t the aquifer: somebody bumped the valve, or a storm changed the air pressure. So write down both.' },
			], check: { ask: 'A test’s line gets twice as steep on day two. Should you use the early T to plan for 20 years?', choices: [['No. Plan on the steeper one', true, 'The well will live with that edge from now on.'], ['Yes. It’s the true T', false, 'It’s the T of the sand. But the sand ends.'], ['Average them', false, 'It’s day two forever now.']] }, practice: ['bends'], tool: 'test' },
			{ id: 'yield', title: 'Will it be enough?', about: 'An hour’s test, and twenty years', parts: [
				{ text: 'The quick check’s <b>specific capacity</b>: litres a minute for each metre it drops. Test it when the well’s new, then every few years. If it falls and the level at rest hasn’t changed, the <b>screen’s plugging</b>.' },
				{ text: 'For the long run, Prairie hydrogeologists often use the <b>twenty-year yield</b>, or Q20. It asks how hard you could pump for 20 years and use up only 70% of the room above the aquifer.' },
				{ text: 'How much do you need? The Water Security Agency suggests a well that gives <b>350 L a day for each person</b>. A cow drinks about 60, and more in the heat.' },
				{ explore: 'use', start: { people: 4, cows: 100 } },
				{ text: 'A slow well can still be enough, if you <b>store</b> it. One litre a minute, all day and night, is 1,440 L.' },
			], check: { ask: 'A well gives 5 L a minute. Is it enough for a family of four?', choices: [['Yes, with a tank', true, 'That’s 7,200 L a day, and they need about 1,400.'], ['No', false, 'Work it out over a day.'], ['Only in winter', false, 'It gives the same all year, mostly.']] }, practice: ['specific', 'yield'], tool: 'yield' },
			{ id: 'slug', title: 'Slug tests', about: 'One well, one bump, and a stopwatch', parts: [
				{ text: 'A pumping test costs thousands, and won’t work in clay. A <b>slug test</b> costs an hour. Change the level in a pipe all at once, by dropping in a solid rod, and time how it settles.' },
				{ list: ['<b>Fast:</b> open ground. In gravel, it’s over in seconds', '<b>Slow:</b> tight ground. In clay, come back next week'] },
				{ text: 'Plot how much is left, as a share of the first bump. The time it takes to fall to <b>37%</b> gives you K. The <b>Slug test</b> tool does it.' },
				{ text: 'It only tests the metre or so around the screen. If that was smeared with drilling mud, you’ve tested the mud. So do each one three times, and do lots of wells.' },
			], check: { ask: 'Ten slug tests in one sand run from 0.5 to 20 m a day. What do you make of that?', choices: [['It’s normal. Sand varies. Use the middle, and say the range', true, 'A pumping test usually comes out near the high side.'], ['Nine of them are wrong', false, 'Each one’s right, for its own metre.'], ['Use the highest', false, 'It depends what you’re afraid of.']] }, practice: ['slug'], tool: 'slug' },
		] },
		{ title: 'Water chemistry', lessons: [
			{ id: 'picks', title: 'What water picks up', about: 'Rain goes in. Something else comes out', parts: [
				{ text: 'Rain’s nearly pure. In the soil, it picks up carbon dioxide from roots and bugs, and turns into a weak acid. Then it starts <b>dissolving things</b>.' },
				{ explore: 'water', start: { kind: 'young' } },
				{ list: ['<b>Calcite</b> gives calcium and bicarbonate', '<b>Gypsum, and rusting pyrite,</b> give sulphate. Prairie till’s full of both', '<b>Clay</b> swaps its sodium for the water’s calcium', '<b>Old sea water and salt</b> give sodium and chloride'] },
				{ text: 'So as a rule, water gets <b>saltier the longer and deeper</b> it goes. First bicarbonate, then sulphate, then chloride. The shape of a water tells you where it’s been.' },
				{ heading: 'With no air' },
				{ text: 'Deeper down, bacteria use up the oxygen. Then they use nitrate, then manganese and iron, then sulphate. That’s why deep water’s often got iron in it, smells of rotten eggs, and has <b>no nitrate</b>.' },
			], check: { ask: 'A sandstone well has hardly any calcium, and lots of sodium and bicarbonate. What happened to it?', choices: [['Clay took the calcium, and gave sodium', true, 'It’s nature’s own water softener.'], ['Salt dissolved', false, 'Then it’d be full of chloride.'], ['It’s fresh rain', false, 'Rain’s got next to nothing in it.']] }, practice: ['picks'], tool: 'water' },
			{ id: 'read', title: 'Reading a water test', about: 'Check it before you believe it', parts: [
				{ text: 'A lab sheet’s a list of ions in mg/L. Before anything else, <b>check the lab</b>. Water has no charge, so the pluses and minuses must match. If they’re more than <b>5%</b> apart, something’s wrong or missing.' },
				{ text: 'To add them up fairly, each one’s turned into <b>milliequivalents</b>: its weight, divided by how much of it carries one charge. The <b>Water quality</b> tool does it, and draws the shape.' },
				{ list: ['<b>Dissolved solids:</b> everything, added up', '<b>Hardness:</b> 2.5 × calcium + 4.1 × magnesium. Over 180’s very hard, and most of Saskatchewan’s wells are', '<b>Sodium adsorption ratio:</b> over about 6 to 9, think twice before you water clay soil with it'] },
				{ text: 'The shape’s called a <b>Stiff diagram</b>. Two wells with the same shape are likely from the same water. If one well’s shape changes, find out why.' },
			], check: { ask: 'The pluses and minuses are 22% apart. What do you do?', choices: [['Ask the lab to check, before you use any of it', true, 'One number’s wrong, or something big wasn’t measured.'], ['Average them', false, 'You’d hide the mistake.'], ['Use it. Water varies', false, 'Not its charge.']] }, practice: ['shape', 'hard'], tool: 'water' },
			{ id: 'safe', title: 'Can I drink it?', about: 'What you can’t taste', parts: [
				{ text: 'Nobody checks a private well but its owner. In tests of Saskatchewan’s private wells from 1996 to 2011, <b>87%</b> were over at least one health limit. Manganese and bacteria were the most common.' },
				{ explore: 'limit', start: { kind: 'no3' } },
				{ list: ['<b>Bacteria and nitrate:</b> twice a year, and after spring melt or a flood', '<b>Everything else:</b> when you move in, then every 5 to 10 years, and before you buy any filter'] },
				{ text: '<b>Boiling kills germs. It doesn’t take out nitrate, arsenic or salt. It makes them stronger.</b> If there’s a baby under six months, and you haven’t tested for nitrate, use bottled water for the formula.' },
				{ text: 'If a test’s over a health limit, or someone’s sick, call <b>HealthLine 811</b>. This guide can explain a number. It can’t tell you that your water’s safe.' },
			], check: { ask: 'Which of these can you fix by boiling?', choices: [['Bacteria', true, 'A full, rolling minute.'], ['Nitrate', false, 'It gets stronger.'], ['Arsenic', false, 'It stays in the pot.']] }, practice: ['limits', 'drink'], tool: 'water' },
			{ id: 'age', title: 'How old is it?', about: 'Bomb tests, and the ice age', parts: [
				{ text: 'You can often tell when water went in.' },
				{ list: ['<b>Tritium:</b> hydrogen bomb tests in the 1950s and 60s put lots of it in the rain. If there’s none, the water’s <b>older than that</b>', '<b>Oxygen and hydrogen isotopes:</b> cold rain’s “lighter”. Water from the <b>ice age</b> has its own mark', '<b>Carbon-14:</b> for thousands of years. It’s tricky, as old limestone dissolves and muddles it', '<b>CFCs:</b> spray-can gases, for the years since the 1940s'] },
				{ text: 'Under thick till on the Prairies, some water’s been there since <b>the ice melted</b>. That’s good news and bad: nothing from the surface has reached it, and once it’s pumped, it isn’t coming back in your lifetime.' },
				{ text: 'If an old water suddenly shows young signs, look for a leak. It’s usually down the outside of the well.' },
			], check: { ask: 'You want to know if the clay really protects an aquifer. What do you test the water for?', choices: [['Tritium', true, 'If there’s none, nothing’s got through since the 1950s.'], ['Hardness', false, 'Old and new can both be hard.'], ['Temperature', false, 'It tells you about depth.']] }, practice: ['age'] },
		] },
		{ title: 'Contamination', lessons: [
			{ id: 'harms', title: 'How it gets dirty', about: 'Septic fields, tanks, and old wells', parts: [
				{ explore: 'harm', start: { kind: 'septic' } },
				{ text: 'What it does down there depends on whether it <b>floats, sinks or dissolves</b>.' },
				{ explore: 'spill', start: { kind: 'floats' } },
				{ text: 'Not all of it’s from people. Arsenic, uranium, manganese and salt are often there by themselves. So <b>sample before</b> anything’s built, or nobody will ever agree on whose it was.' },
			], check: { ask: 'You’re looking for a dry-cleaning solvent. Where do you put the screen?', choices: [['At the bottom of the sand, on top of the clay', true, 'It sinks. But don’t go through the clay.'], ['At the water table', false, 'That’s for gasoline.'], ['Through the clay, to be sure', false, 'You’d give it a way down.']] }, practice: ['harms', 'spill'] },
			{ id: 'plume', title: 'How a plume moves', about: 'It rides, spreads, sticks and gets eaten', parts: [
				{ list: ['<b>It rides</b> with the water, at the water’s speed', '<b>It spreads</b>, as some water takes faster paths. So the edge gets there early, and weak', '<b>It sticks</b> to clay and old plants, and lags behind', '<b>It breaks down</b>, if bacteria like it. They like gasoline. They can’t touch salt'] },
				{ explore: 'stick', start: { sticks: '0.2', years: 20 } },
				{ text: 'Plumes are <b>long and thin</b>, like smoke on a day with a steady breeze. It’s easy to drill ten wells and have it slip between two of them.' },
				{ text: 'Sticking cuts both ways. It keeps lead away from the neighbours, and it’s why you can pump for 20 years and still find some.' },
			], check: { ask: 'Water’s moved 400 m from a leak. Something that’s held back four times got how far?', choices: [['About 100 m', true, '400 ÷ 4.'], ['1,600 m', false, 'It’s slower, not faster.'], ['400 m', false, 'Only if it doesn’t stick.']] }, practice: ['plume'], tool: 'darcy' },
			{ id: 'capture', title: 'Where a well’s water comes from', about: 'It isn’t a circle', parts: [
				{ explore: 'capture', start: { rate: 500, slope: 3 } },
				{ text: 'Everything inside that line ends up in the well. It’s called the <b>capture zone</b>. Uphill, it goes on until you get to where the rain went in.' },
				{ text: 'So to protect a town’s well, ask what’s <b>uphill</b>, and how many years away. Two years is about long enough for most germs to die off. A solvent can take 30, and still be there.' },
				{ text: 'And turn it around: to <b>catch a plume</b>, pump just hard enough for the capture zone to be wider than it is.' },
				{ text: 'In cracked rock and buried valleys, these neat shapes don’t work. Water follows the crack or the channel.' },
			], check: { ask: 'The aquifer’s twice as good, with the same pumping and slope. What happens to the capture zone?', choices: [['It’s half as wide', true, 'More water’s going by, so it needs less width.'], ['It’s twice as wide', false, 'It’s the other way around.'], ['Nothing', false, 'T’s on the bottom of the sum.']] }, practice: ['capture'], tool: 'capture' },
			{ id: 'clean', title: 'Cleaning it up', about: 'Slow, costly, and better not needed', parts: [
				{ explore: 'fix', start: { kind: 'pump' } },
				{ text: 'Most real clean-ups use two or three: dig out the worst, pump to hold the edge, and let bacteria finish.' },
				{ text: 'Why’s it so slow? In thirty years, dirt soaks into the clay beside the sand. You flush the sand in five, and the clay <b>leaks it back out</b> for a hundred.' },
				{ text: 'So the cheapest clean-up’s still a <b>good tank, a sealed well, and a sharp eye</b>. Keeping a kilo out of the ground costs almost nothing. Getting it back can cost thousands.' },
				{ text: 'In Saskatchewan, a spill over the reportable amount has to be reported, whoever’s fault it was. The Spill Control Centre’s number is <b>1-800-667-7525</b>.' },
			], check: { ask: 'After five years of pumping, the water’s clean, so you stop. Two years later, it’s dirty again. Why?', choices: [['It’s been leaking back out of the clay', true, 'It’s called rebound. Expect it.'], ['Someone spilled more', false, 'Check. But this happens nearly everywhere.'], ['The pump was dirty', false, 'It’s been off for two years.']] }, practice: ['clean'] },
		] },
		{ title: 'Applied hydrogeology', lessons: [
			{ id: 'cracks', title: 'Water in hard rock', about: 'It’s all about the cracks', parts: [
				{ text: 'In granite, basalt or gneiss, the rock’s dry. <b>The cracks are the aquifer.</b> One hole gives 100 L a minute, and another, 20 m away, gives none.' },
				{ list: ['Cracks get <b>fewer and tighter</b> with depth, most of the time', 'Straight valleys and lines of lakes often follow big ones', 'What matters is whether they <b>join up</b>. A hundred that don’t are no use', 'If one crack’s twice as open, it carries <b>eight times</b> as much'] },
				{ text: 'If you log core, you’re the one who can see it. Write down <b>rust, open cracks, clay on them, and where the drill lost water</b>. The engineers will want every one of those. The <a href="/guides/core-logging/">Drilling and Core Logging Guide</a> has more.' },
				{ text: 'To find out which cracks carry water, seal off a few metres of the hole with <b>packers</b>, and push water in. Then do the next few metres.' },
			], check: { ask: 'A crack’s twice as wide as another. How much more water does it carry?', choices: [['8 times', true, 'It goes by the cube of its width.'], ['Twice', false, 'It’s a lot more than that.'], ['The same', false, 'Width’s what matters most.']] }, practice: ['cracks'] },
			{ id: 'pit', title: 'Keeping a hole dry', about: 'Pits, basements, and floors that lift', parts: [
				{ text: 'Dig below the water table, and it comes in. How much depends mostly on <b>K</b>, and on how deep you go.' },
				{ explore: 'pit', start: { k: '5', deep: 3 } },
				{ text: 'You can pump from inside. But a ring of wells <b>outside</b> also dries out the walls, and dry walls stand up.' },
				{ heading: 'The one that kills' },
				{ explore: 'lift', start: { cover: 3, push: 8 } },
				{ text: 'If there’s sand with pressure in it <b>below your clay floor</b>, the floor can burst upward with little warning. Always ask what’s <b>under</b> the bottom of the dig, and put a pipe in it to find out.' },
			], check: { ask: 'There’s 4 m of clay under your dig, and water in the sand below it would rise 10 m. What do you do?', choices: [['Stop, and take the pressure off first', true, '4 m of clay only holds down about 8 m of water.'], ['Keep going. Clay’s tight', false, 'That’s why it lifts.'], ['Dig faster', false, 'It gets worse with every scoop.']] }, practice: ['pit'], tool: 'pit' },
			{ id: 'mine', title: 'Water and mines', about: 'Too much, too salty, or for ever', parts: [
				{ text: 'Water can close a mine. Saskatchewan’s seen both ways.' },
				{ list: ['<b>Uranium:</b> the richest ore’s at the bottom of the Athabasca sandstone, which is hundreds of metres thick and full of water. Mines <b>freeze the ground</b> to get at it. Cigar Lake flooded in 2006, and it took years to come back', '<b>Potash:</b> the mines are dry, and in salt. If water from above gets in, it <b>dissolves the mine</b>. Patience Lake flooded in 1987, and has been mined with water ever since', '<b>Open pits:</b> pump while you dig, then watch a lake form for decades after'] },
				{ text: 'And what comes out has to go somewhere clean. <b>Acid drainage</b> starts when pyrite meets air and water, and it can go on for centuries. So test the waste rock before you pile it up.' },
				{ text: 'How to test for that, and how old mines get closed, is in the <a href="/guides/environmental-science/">Environmental Science Guide</a>.' },
				{ text: 'In exploration, the best thing you can do is <b>seal your holes</b>, and write down every place you lost water. The mine that comes later will be built around those notes.' },
			], check: { ask: 'Why do potash companies care so much about old, unsealed drill holes?', choices: [['They can let water down to the salt', true, 'And one leak can end a mine.'], ['They’re worth money', false, 'They’re worth worry.'], ['They let gas in', false, 'It’s the water that does it.']] }, practice: ['mine'] },
			{ id: 'sask', title: 'Under Saskatchewan', about: 'From sand hills to the Shield', parts: [
				{ explore: 'aquifer', start: { kind: 'between' } },
				{ text: 'In the south, below all that, there’s often <b>hundreds of metres of shale</b>. It’s the floor of the fresh water. Below it, the water’s old, and mostly salty.' },
				{ text: 'Those buried valleys are the big surprise. Before the ice, rivers as big as today’s ran right across the province. The ice filled them, and hid them so well that you can stand on one and never know. The <a href="/guides/glacial/">Glacial Guide</a> has more on how.' },
				{ text: 'To see what’s under a place, start with the <b>Water Security Agency’s maps and well database</b>, and the driller’s reports for a few kilometres around. Then draw a section.' },
			], check: { ask: 'You need lots of water in the south, and salt’s no problem, as it’ll be treated. What do you look for?', choices: [['A buried valley', true, 'Thick, long, and full of sand and gravel.'], ['Shale', false, 'It’s the floor.'], ['Any till', false, 'It might give enough for a house.']] }, practice: ['sask'] },
			{ id: 'rules', title: 'Rules for using it', about: 'Who needs a licence, and how to get one', parts: [
				{ text: 'In Saskatchewan, the province manages the water, through the <b>Water Security Agency</b>. Owning the land doesn’t mean you own what’s under it.' },
				{ list: ['<b>No licence:</b> up to <b>5,000 m³ a year</b>, for your own house, garden, animals and crop spraying, from under your own land. No selling', '<b>Everything else:</b> a <b>Permit to Conduct Groundwater Investigation</b>, before you drill. Then a <b>Water Rights Licence</b>, and approval to build and run it'] },
				{ heading: 'What an investigation needs' },
				{ list: ['A pumping test at a steady rate for at least <b>24 hours</b>, and recovery for as long', 'At least <b>two observation wells</b> to keep', 'A check of every well within <b>3.2 km</b>', 'At least two sections, and a water analysis', 'What it’ll do to the neighbours, and what you’ll do about it', 'A report within <b>60 days</b> of finishing, even if you found nothing'] },
				{ text: 'Rules change. Check with the agency before you spend anything. These are as of December 2026.' },
			], check: { ask: 'You’re a contractor, and want to test-drill for a town’s new well next week. What do you need first?', choices: [['A permit to investigate', true, 'Before any drilling.'], ['A licence', false, 'It comes later, if there’s enough water.'], ['Nothing', false, 'That’s only for homes and farms on their own land.']] }, practice: ['rules'] },
			{ id: 'own', title: 'Looking after your own well', about: 'A few minutes, a few times a year', parts: [
				{ list: ['<b>Every season:</b> look at it. Is the cap tight? Any puddles, cracks or mouse holes?', '<b>Twice a year:</b> measure the level. Test for bacteria and nitrate', '<b>When a test’s bad, or after any work on it:</b> shock it with chlorine', '<b>Every 5 to 10 years:</b> a full test'] },
				{ heading: 'How far away things should be' },
				{ list: ['<b>Septic tank:</b> 9 m', '<b>Septic field or mound:</b> 90 to 200 m, depending on the slope', '<b>Fuel tank:</b> 100 m, at the very least', '<b>Sewage lagoon:</b> 500 m'] },
				{ text: 'The Water Security Agency’s free guide has the steps for <b>shock chlorination</b>. Follow those exactly. Open the windows, wear gloves and goggles, and <b>never mix bleach with anything else</b>.' },
				{ text: '<b>Never climb into a well or a well pit.</b> The air in them can be missing its oxygen, and you won’t feel it coming. Call a contractor.' },
			], check: { ask: 'There’s a flood in the yard, and the well was under water for a day. What now?', choices: [['Don’t drink it. Shock it, then test it twice', true, 'Use another source until it’s come back clean.'], ['Run the tap for ten minutes', false, 'The germs are in the aquifer and the pipes.'], ['Nothing, if it looks clear', false, 'E. coli’s clear.']] }, practice: ['own'], tool: 'own' },
			{ id: 'sites', title: 'Working around it', about: 'Vapour, pressure, and buried lines', parts: [
				{ list: ['<b>Get lines marked</b> before anyone digs or drills', '<b>Open a well from upwind,</b> and let it breathe. Gasoline vapour, methane and hydrogen sulphide can all be in there', '<b>Flowing wells:</b> if the map says one could flow, have a plan, heavy mud and cement on site <b>before</b> you start. Once it’s coming up outside the casing, it’s an emergency', '<b>Trenches</b> cave in without warning, and wet ones sooner. Don’t go in one that isn’t shored', '<b>Sample clean wells first,</b> and change gloves at each one'] },
				{ heading: 'A sample you can trust' },
				{ list: ['Measure the level first', 'Pump until the temperature, pH and conductivity <b>settle</b>, or take out three times what’s in the pipe', 'Filter and add acid for metals, right there', 'Keep it cold, and get it there in time. Bacteria tests only have about a day', 'Blanks and duplicates, just as with rock'] },
			], check: { ask: 'Why not just dip a bottle in a well that’s been sitting for a year?', choices: [['That water’s been changed by the air and the pipe', true, 'You want what’s in the ground.'], ['It’s too cold', false, 'It’s the same as the ground.'], ['It’s against the law', false, 'It’s only useless.']] }, practice: ['sites'], tool: 'convert' },
			{ id: 'report', title: 'Draw it on one page', about: 'The picture in your head, made honest', parts: [
				{ text: 'Before any software, draw a <b>conceptual model</b>: a section that shows what you believe.' },
				{ list: ['The <b>layers</b>, and where they end', 'The <b>heads</b>, and arrows', 'Where water <b>gets in</b>, and how much', 'Where it <b>gets out</b>: creeks, wells, springs', 'What’s <b>dirty</b>, and who’s drinking', '<b>What you don’t know</b>, with question marks'] },
				{ text: 'If what comes in doesn’t match what goes out, you’re missing something. Find it before you buy a bigger computer.' },
				{ text: 'A computer model’s good for <b>“What if we pumped twice as much?”</b> It isn’t a photograph. Lots of different models can match the same wells. So say how sure you are, and use round numbers.' },
				{ text: 'And the best check in the whole subject costs almost nothing: <b>go back in five years, and measure the levels</b>.' },
			], check: { ask: 'Which line would you trust more in a report?', choices: [['“T is likely 200 to 600 m² a day”', true, 'It’s honest, and you can plan with it.'], ['“T is 387.42 m² a day”', false, 'Nobody knows it that well.'], ['“T is good”', false, 'Good for what?']] }, practice: ['report'], tool: 'test' },
		] },
	];
	const LIST = PARTS.flatMap(({ lessons }) => lessons);
	return { PARTS, LIST, find: id => LIST.find(lesson => lesson.id === id) };
})();
