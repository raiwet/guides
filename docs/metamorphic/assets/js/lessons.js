// The lessons, in order. Nothing here touches the page.
//   id, title, about     about is the line under its name in the list
//   parts                what's in it, top to bottom: { text }, { heading }, { list } or
//                        { explore, start }: something to play with, from explorers.js
//   check                a question at the end: ask, and choices as [text, isRight, why]
//   practice, tool       the kinds of problem, and the tool, that go with it
const Lessons = (function () {
	const PARTS = [
		{ title: 'Metamorphic processes', lessons: [
			{ id: 'what', title: 'Changed while solid', about: 'What heat, pressure and water do', parts: [
				{ text: 'Bake cookie dough and it turns into something else, without ever melting. <b>Metamorphic</b> rock is like that. Heat, pressure and water change it <b>while it’s solid</b>.' },
				{ list: ['<b>Heat</b> does the most. It makes new minerals grow, and crystals get bigger', '<b>Pressure</b> favours minerals that pack tighter. Squeezing from one side lines up the flat ones', '<b>Water</b> carries atoms around, so everything happens faster. Without it, rock can stay hot for ages and hardly change'] },
				{ text: 'It starts at about <b>150 to 200 °C</b>. Below that, it’s only burial. It ends where rock <b>melts</b>, from about 650 °C if there’s water.' },
				{ text: 'As rock heats up, its minerals <b>give off water</b>. That water goes up cracks and carries metals with it. Much of the gold in the Shield got there this way.' },
			], check: { ask: 'Why do most rocks keep their hot minerals after they cool?', choices: [['Their water has left, so little can change', true, 'If water gets back in, they do start to change.'], ['Minerals can’t change twice', false, 'They can. It’s called retrograde.'], ['They cool in a few days', false, 'It takes millions of years.']] }, practice: ['cause'] },
			{ id: 'depth', title: 'Heat, pressure and depth', about: 'How far down is that?', parts: [
				{ text: 'Go down, and it gets hotter and more squeezed. Pressure is simple: <b>each kilobar is about 3.6 km of rock</b>. Heat isn’t. It rises about <b>25 °C for each km</b> in most places, but anywhere from under 10 to over 50.' },
				{ explore: 'down', start: { km: 20, each: 25 } },
				{ text: 'So <b>heat alone doesn’t give you a depth</b>. You need something that shows the pressure too. A lot of this guide is about how to get both.' },
				{ text: 'You’ll see other units. 1 kilobar is 100 megapascals, or 0.1 gigapascals.' },
			], check: { ask: 'Rock is at 5 kilobars. About how deep is it?', choices: [['18 km', true, '5 × 3.6.'], ['5 km', false, 'Each kilobar is about 3.6 km.'], ['50 km', false, 'That’s about 14 kilobars.']] }, practice: ['depth'], tool: 'facies' },
		] },
		{ title: 'Textures and minerals', lessons: [
			{ id: 'texture', title: 'Slate, schist and gneiss', about: 'Textures, and what they say', parts: [
				{ text: 'Squeeze a rock while it’s hot, and flat minerals like mica grow <b>lined up</b>, at right angles to the squeeze. That’s <b>foliation</b>.' },
				{ explore: 'textures', start: { kind: 'schist' } },
				{ text: 'For mud, it goes <b>slate, phyllite, schist, gneiss</b> as it gets hotter. The crystals get bigger, and in the end they sort into bands.' },
				{ list: ['<b>Foliation isn’t bedding.</b> In slate, look for colour bands crossing the splits. Those are the old beds', '<b>Marble and quartzite</b> have nothing flat, so they don’t show it, even when they were squeezed just as hard'] },
			], check: { ask: 'Slate splits one way, but faint colour bands run another way. What are the bands?', choices: [['The old beds', true, 'The splits came later, when it was squeezed.'], ['The squeeze', false, 'The splits show that.'], ['Weathering', false, 'They go right through it.']] }, practice: ['texture'] },
			{ id: 'from', title: 'What was it before?', about: 'You only get out what went in', parts: [
				{ text: 'Mostly, a rock <b>keeps what it’s made of</b>, apart from water. So a metamorphic rock can tell you what it started as: its <b>protolith</b>.' },
				{ explore: 'from', start: { rock: 'mud', heat: 500 } },
				{ heading: 'Quick guesses' },
				{ list: ['<b>Lots of mica, garnet, kyanite:</b> mud', '<b>Hornblende and plagioclase, or all green:</b> basalt', '<b>Fizzes:</b> limestone', '<b>Glassy, scratches steel:</b> quartz sandstone', '<b>Pink and grey, streaky:</b> granite, or a sandstone with feldspar', '<b>Green, soft, slippery:</b> peridotite or komatiite'] },
				{ text: 'Sometimes you can still see it. Pillows, pebbles and cross-beds can last to surprisingly high heat, if the rock wasn’t sheared.' },
			], check: { ask: 'An amphibolite layer follows the beds in a stack of schist. What could it have been?', choices: [['A basalt flow or sill', true, 'Hornblende and plagioclase come from basalt.'], ['A mud layer', false, 'Mud makes schist.'], ['A sand layer', false, 'Sand makes quartzite.']] }, practice: ['become', 'was'], tool: 'become' },
			{ id: 'zones', title: 'Minerals as thermometers', about: 'Barrow’s bands in Scotland', parts: [
				{ text: 'In the 1890s, George Barrow mapped the Scottish Highlands and saw that new minerals turned up <b>in the same order</b>, everywhere. He’d found the mountain belt’s old heat, drawn on a map.' },
				{ explore: 'zones', start: { zone: 'garnet' } },
				{ text: 'The line where one first shows up is called an <b>isograd</b>. Go by the <b>hottest</b> one you find, not the most common. Biotite and garnet stay around long after they first grow.' },
				{ text: 'This only works for <b>mud</b>. If you don’t see garnet, check that the rock could have made it. A quartzite never will.' },
			], check: { ask: 'A schist has biotite, garnet and staurolite. How hot did it get?', choices: [['About 550 to 600 °C', true, 'Staurolite is the hottest of the three.'], ['About 420 °C', false, 'That’s where biotite starts. Go by the hottest.'], ['Over 640 °C', false, 'Then you’d expect sillimanite.']] }, practice: ['zone', 'grade'], tool: 'minerals' },
			{ id: 'basalt', title: 'Greenstone and its cousins', about: 'What basalt turns into', parts: [
				{ text: 'Most of the Shield’s gold, and a lot of its copper and zinc, sit in old basalt. So it’s worth knowing it by sight.' },
				{ list: ['<b>Green</b> (chlorite, epidote, actinolite): about 300 to 500 °C. <b>Greenstone</b>', '<b>Black and white</b> (hornblende, plagioclase): about 500 to 700. <b>Amphibolite</b>', '<b>Dark, dry, with pyroxene:</b> over 700. <b>Granulite</b>', '<b>Blue-grey:</b> deep, but cool. <b>Blueschist</b>', '<b>Red garnet in bright green:</b> very deep. <b>Eclogite</b>'] },
				{ text: 'Every one of them can have <b>the same chemistry</b>. Only the heat and pressure differ.' },
				{ text: 'Gold likes the line between green and black. That’s where the rock lets go of a lot of water, and where it changes from flowing to breaking.' },
			], check: { ask: 'Two old basalts have the same analysis. One’s green and one’s black. Why?', choices: [['The black one got hotter', true, 'Chlorite and actinolite gave way to hornblende.'], ['The black one has more iron', false, 'The analysis is the same.'], ['The green one is weathered', false, 'Weathered basalt goes brown.']] }, practice: ['colour'], tool: 'become' },
		] },
		{ title: 'Pressure and temperature', lessons: [
			{ id: 'facies', title: 'The map of heat and pressure', about: 'Facies', parts: [
				{ text: 'Draw heat across and pressure down, and you can mark off areas where the same minerals grow. Each is a <b>facies</b> (FAY-sheez), named for what <b>basalt</b> becomes there.' },
				{ explore: 'facies', start: { heat: 550, squeeze: 5 } },
				{ text: 'A mud in amphibolite facies isn’t an amphibolite. It’s a schist that got to the same heat and pressure. <b>The name is about where it’s been, not what it is.</b>' },
				{ text: 'Real edges aren’t sharp. They shift with what’s in the rock, and how much water there is.' },
			], check: { ask: 'What does “greenschist facies” say about a slate?', choices: [['It got to about 300 to 500 °C, at modest pressure', true, 'The same range where basalt turns green.'], ['It’s green', false, 'It can be any colour.'], ['It was basalt', false, 'It was mud. The facies is only the heat and pressure.']] }, practice: ['facies'], tool: 'facies' },
			{ id: 'three', title: 'Three minerals, one recipe', about: 'Andalusite, kyanite and sillimanite', parts: [
				{ text: 'These three have exactly the <b>same chemistry</b>, packed three ways. Which one grows depends on heat and pressure, so they’re a gift to geologists.' },
				{ explore: 'three', start: { heat: 550, squeeze: 6 } },
				{ list: ['<b>Andalusite:</b> shallow. Square sticks, often with a cross inside', '<b>Kyanite:</b> deep. Blue blades', '<b>Sillimanite:</b> hot. White needles or felt'] },
				{ text: 'If you find one, you know which corner the rock came from. If you find two, it was near a line, or it <b>moved from one to the other</b>. They’re slow to change, so old ones can hang on.' },
			], check: { ask: 'A schist beside granite has square pink sticks with dark crosses. How deep was it?', choices: [['Shallow, under about 15 km', true, 'That’s andalusite.'], ['Over 30 km', false, 'You’d get kyanite there.'], ['You can’t tell', false, 'Andalusite only grows at low pressure.']] }, practice: ['aluminium'], tool: 'facies' },
			{ id: 'places', title: 'Where it happens', about: 'Every setting has its own path', parts: [
				{ text: 'How fast it warms going down depends on where you are. That sets <b>which facies you pass through</b>.' },
				{ explore: 'places', start: { place: 'mountains' } },
				{ text: 'So an old belt’s minerals tell you <b>what kind of place it was</b>, even with the plates long gone. Blueschist means sea floor was sinking. Hardly any is older than about 800 million years, maybe because the early Earth was too hot for it.' },
			], check: { ask: 'You find blueschist beside slices of old sea floor. What was this place?', choices: [['Where a plate was sinking', true, 'Only there does rock get deep and stay cool.'], ['Beside a granite', false, 'That’s hot and shallow.'], ['The middle of a continent', false, 'It warms too fast going down.']] }, practice: ['place'], tool: 'facies' },
			{ id: 'path', title: 'The whole trip', about: 'Down, hot, and back up', parts: [
				{ text: 'Rock doesn’t just get to one spot. It <b>goes down, heats up, and comes back</b>. Minerals from each stage can survive, if you know where to look.' },
				{ explore: 'trip', start: { step: 4 } },
				{ list: ['<b>Trapped inside</b> a garnet: what was there before it', '<b>In the main rock:</b> usually the hottest part of the trip', '<b>In cracks and rims:</b> the way back up'] },
				{ text: 'Under mountains, burial is quick and heating is slow. So the <b>deepest</b> comes first and the <b>hottest</b> comes later. Monazite and garnet can both be dated, so people can put years on it.' },
			], check: { ask: 'Kyanite is trapped inside a garnet, and sillimanite is outside it. Which came first?', choices: [['Kyanite', true, 'The garnet closed around it.'], ['Sillimanite', false, 'It’s outside, so it grew after.'], ['Both at once', false, 'They need different heat or pressure.']] }, practice: ['path'] },
			{ id: 'garnet', title: 'Garnet, the diary', about: 'Rings that record the trip', parts: [
				{ text: 'Garnet grows ring by ring, like a tree, and it doesn’t easily change afterward. So its middle remembers the start, and its rim the end.' },
				{ explore: 'rings', start: { step: 3 } },
				{ heading: 'A real thermometer' },
				{ text: 'Garnet and biotite both hold iron and magnesium, and they <b>share them differently at different heats</b>. Measure both where they touch, and you can work out the heat, to within about 50 °C. The tool does the sums.' },
				{ text: 'Past about 700 °C the rings blur, so the hottest rocks have the worst memories.' },
			], check: { ask: 'Garnet next to biotite takes more magnesium when it’s…', choices: [['Hotter', true, 'That’s what the thermometer is built on.'], ['Colder', false, 'Then it takes mostly iron.'], ['Older', false, 'Age doesn’t matter to it.']] }, practice: ['garnet'], tool: 'garnet' },
		] },
		{ title: 'Contact, shear and melting', lessons: [
			{ id: 'baked', title: 'Baked by magma', about: 'Hornfels and skarn', parts: [
				{ text: 'Magma heats the rock around it. The baked rim is called an <b>aureole</b>. It’s hot, but nothing’s squeezing it, so the rock has <b>no layers</b>.' },
				{ explore: 'bake', start: { size: 3, far: 0.25 } },
				{ text: 'The edge only gets <b>halfway</b> between the magma’s heat and the rock’s. Half a width away, it’s about a quarter. Hot water moving out through cracks can carry heat much farther.' },
				{ heading: 'Skarn' },
				{ text: 'Where that water meets <b>limestone</b>, they swap atoms, and you get <b>garnet, pyroxene and ore</b>. It has much of the world’s tungsten, and plenty of copper, gold and iron. Near the magma it’s mostly garnet. Farther out it’s pyroxene, then plain marble. So the mix tells you which way to drill.' },
			], check: { ask: 'Why does a small dyke hardly change the rock beside it?', choices: [['It cools before much can grow', true, 'Minerals need time as well as heat.'], ['It isn’t hot enough', false, 'It’s as hot as a big one.'], ['It’s too hard', false, 'It was liquid.']] }, practice: ['baked', 'rim'], tool: 'bake' },
			{ id: 'shear', title: 'Faults that flow', about: 'Mylonite and breccia', parts: [
				{ text: 'Near the surface, rock <b>breaks</b>. Past about 10 to 15 km, it’s warm enough to <b>flow</b>, very slowly. So one fault leaves broken rock up top and streaky rock below.' },
				{ list: ['<b>Breccia and gouge:</b> jagged bits, and clay. Shallow', '<b>Mylonite:</b> fine and streaky, with a few tough eyes. Deep', '<b>Pseudotachylite:</b> black glass, from rock that melted in an earthquake'] },
				{ explore: 'textures', start: { kind: 'mylonite' } },
				{ text: 'Shear zones stay weak, so they move again and again, and hot water keeps coming. In the Shield, <b>people follow them for gold</b>. In the Athabasca, old ones full of graphite broke again under the sandstone, and uranium collected there.' },
				{ text: 'How to tell which way they slid is in the <a href="/guides/structure/">Structure Guide</a>.' },
			], check: { ask: 'You see mylonite at the surface. What does that tell you?', choices: [['Kilometres of rock have worn off since', true, 'It formed over about 10 km down.'], ['The fault is moving today', false, 'It might, but this formed deep, long ago.'], ['It was made by ice', false, 'Ice scratches. It doesn’t do this.']] }, practice: ['shear'] },
			{ id: 'melt', title: 'When it starts to melt', about: 'Migmatite, and where granite comes from', parts: [
				{ text: 'With water around, mud and granite start to melt at about <b>650 °C</b>. The first melt is <b>granite</b>, whatever the rock. It gathers in pale streaks, and what’s left behind is dark.' },
				{ explore: 'textures', start: { kind: 'migmatite' } },
				{ text: 'That mixed rock is a <b>migmatite</b>. If the melt gets out, it rises to make granite, and what’s left is dry, tough <b>granulite</b>.' },
				{ text: 'Melt also carries off things that don’t fit in the solid, like <b>uranium, lithium and tin</b>. The pegmatites in the gneiss under the Athabasca Basin came from mud melting like this.' },
			], check: { ask: 'Why does the first melt from a gneiss look like granite?', choices: [['Quartz, feldspar and water melt at the lowest heat', true, 'Together they melt long before the dark minerals.'], ['Granite is lighter, so it sinks', false, 'It’s lighter, so it rises, and only after it’s melted.'], ['All melts look like granite', false, 'Mantle melts to basalt.']] }, practice: ['melt'], tool: 'facies' },
			{ id: 'home', title: 'Saskatchewan’s old mountains', about: 'What’s under the north', parts: [
				{ text: 'About <b>1.8 billion years ago</b>, continents collided across what’s now northern Saskatchewan. The mountains, called the <b>Trans-Hudson</b>, are gone. What you walk on is their roots.' },
				{ list: ['<b>Flin Flon and La Ronge:</b> old volcanoes and sea floor. Greenstone and amphibolite, with copper, zinc and gold', '<b>Wollaston Domain:</b> old mud and sand, now gneiss that got hot enough to melt in places. Its graphite layers lead to uranium', '<b>Tazin and Beaverlodge area:</b> even older gneiss, with big deep shear zones', '<b>Around Fond-du-Lac and Stony Rapids:</b> granulite, once the bottom of a continent, over 30 km down'] },
				{ text: 'Under the south, the same kinds of rock carry on beneath the sediment. Drill deep enough at Regina, and you hit them at about 2.2 km.' },
				{ heading: 'Below an old surface' },
				{ text: 'Under the Athabasca sandstone, the top of the gneiss is <b>red, then green, and soft</b>. That’s an ancient soil, over 1.6 billion years old, changed again by hot water. Don’t take it for metamorphic grade.' },
			], check: { ask: 'Why are rocks that formed 20 km down at the surface in the north?', choices: [['The mountains above them wore away', true, 'And the roots floated up as they did.'], ['They were pushed up by magma', false, 'Not across such a wide area.'], ['Ice dug down to them', false, 'Ice only took off the last few metres or tens of metres.']] }, practice: ['was', 'melt', 'place'] },
		] },
	];
	const LIST = PARTS.flatMap(({ lessons }) => lessons);
	return { PARTS, LIST, find: id => LIST.find(lesson => lesson.id === id) };
})();
