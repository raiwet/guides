// The lessons, in order. Nothing here touches the page.
//   id, title, about     about is the line under its name in the list
//   parts                what's in it, top to bottom: { text }, { heading }, { list } or
//                        { explore, start }: something to play with, from explorers.js
//   check                a question at the end: ask, and choices as [text, isRight, why]
//   practice, tool       the kinds of problem, and the tool, that go with it
const Lessons = (function () {
	const PARTS = [
		{ title: 'Magma generation', lessons: [
			{ id: 'magma', title: 'What magma is', about: 'Melt, crystals and gas', parts: [
				{ text: '<b>Igneous</b> rock is rock that was once melted. Underground it’s <b>magma</b>, and once it’s out it’s <b>lava</b>. Most of it is somewhere between 700 and 1,200 °C.' },
				{ text: 'It’s rarely pure liquid. Think of a slushy: <b>melt, with crystals in it, and gas dissolved under pressure</b>. Past about half crystals, it locks up and won’t flow.' },
				{ heading: 'Silica runs the show' },
				{ text: '<b>Silica</b> is silicon and oxygen. In a melt it links up into chains and nets. The more there is, the stickier the magma, the paler the rock, and the cooler it melts.' },
				{ list: ['<b>Ultramafic</b>, under 45%: green-black. The mantle', '<b>Mafic</b>, 45 to 52%: dark. Basalt, gabbro', '<b>Intermediate</b>, 52 to 63%: grey. Andesite, diorite', '<b>Felsic</b>, over 63%: pale. Rhyolite, granite'] },
				{ text: 'The gas is mostly <b>water and carbon dioxide</b>. Deep down it stays dissolved, like the fizz in a sealed bottle.' },
			], check: { ask: 'What makes one magma stickier than another?', choices: [['More silica, and less heat', true, 'Silica links into chains, and cooler melt moves slower.'], ['More iron', false, 'Iron-rich magma is usually low in silica, so it’s runny.'], ['More pressure', false, 'That matters far less than silica and heat.']] }, practice: ['runny'] },
			{ id: 'why', title: 'Why rock melts', about: 'Three ways, and heat is the least common', parts: [
				{ text: 'The mantle is hot enough to melt at the surface. Down where it is, it’s <b>squeezed too hard to melt</b>. So something has to change.' },
				{ explore: 'melt', start: { way: 'none' } },
				{ list: ['<b>Less pressure:</b> mantle rises, at ridges and hot spots', '<b>Water:</b> it lowers the melting point, above sinking sea floor', '<b>More heat:</b> hot magma sits under crust and melts it'] },
				{ text: 'The first is called <b>decompression melting</b>, and the second is <b>flux melting</b>.' },
			], check: { ask: 'Why does the mantle melt under a mid-ocean ridge?', choices: [['It rises, so the pressure drops', true, 'It even cools a little on the way.'], ['The core heats it up there', false, 'It’s ordinary mantle. It just comes up.'], ['Sea water gets in', false, 'It melts dry, tens of kilometres down.']] }, practice: ['why'] },
			{ id: 'part', title: 'Only part of it melts', about: 'How mantle becomes basalt', parts: [
				{ text: 'Rock is a mix of minerals, so it doesn’t all melt at once. The part that melts easiest goes first, and it has <b>more silica than what’s left behind</b>.' },
				{ list: ['Melt a bit of <b>mantle</b>, and you get <b>basalt</b>', 'Melt a bit of <b>basalt</b>, with water, and you get <b>tonalite</b> or similar', 'Melt a bit of that, or of <b>mud</b>, and you get <b>granite</b>'] },
				{ text: 'Do it over and over for 4 billion years, and you’ve made <b>continents</b>.' },
				{ explore: 'rise', start: { heat: 1350 } },
				{ text: 'A small amount of melt also carries nearly all of the things that don’t fit in crystals, like potassium, uranium and the light rare earths. So <b>tiny melts are rich in odd elements</b>, and big melts are plain. Kimberlite is a tiny melt.' },
			], check: { ask: 'Mantle under a hot spot is hotter than usual. What does that do?', choices: [['It melts deeper, and more of it does', true, 'So the crust ends up thicker, like Iceland’s.'], ['It melts to granite', false, 'It’s still mantle, so it still gives basalt.'], ['It melts all the way', false, 'Even there it’s well under half.']] }, practice: ['why'], tool: 'melting' },
		] },
		{ title: 'Crystallization', lessons: [
			{ id: 'order', title: 'What grows first', about: 'Bowen’s series', parts: [
				{ text: 'As magma cools, minerals grow in an order. Norman Bowen, from Kingston, Ontario, worked it out with furnaces about a century ago.' },
				{ explore: 'cooling', start: { heat: 1100 } },
				{ text: 'The dark ones go in <b>steps</b>: olivine reacts with the melt and turns to pyroxene, and so on. The pale one, <b>plagioclase</b>, changes bit by bit, from calcium to sodium.' },
				{ text: 'It explains which minerals you see together. <b>Olivine with quartz</b> hardly ever happens. It also tells you what rots first: what grew hottest breaks down fastest at the surface.' },
				{ text: 'Real magmas don’t all follow it. Water, pressure and what they start with can change the order.' },
			], check: { ask: 'Why is most beach sand quartz?', choices: [['It grows last and lasts longest', true, 'What grew hot, like olivine, rots away first.'], ['It’s the most common mineral in the crust', false, 'Feldspar is.'], ['It’s the lightest, so it floats in', false, 'It’s about as heavy as feldspar.']] }, practice: ['order', 'weather'] },
			{ id: 'pair', title: 'Reading a melting diagram', about: 'Two minerals, and one low point', parts: [
				{ text: 'These diagrams look scary, and they’re worth ten minutes. <b>Across</b> is what it’s made of. <b>Up</b> is heat. Shaded means all melt.' },
				{ explore: 'pair', start: { share: 70, heat: 1400 } },
				{ list: ['<b>Mixed, they melt cooler</b> than either one alone. The low point is called the <b>eutectic</b>.', 'What there’s <b>too much of</b> grows first. That pushes the melt toward the low point.', 'Everything ends at the low point, whatever it started as. So <b>first melts all look alike</b>, and so do last ones.'] },
				{ heading: 'How much is melt?' },
				{ text: 'Picture the flat line as a seesaw, sitting on your rock. The melt’s share is <b>the distance from your rock to the crystals, over the whole line</b>. If your rock is right by the melt’s end, it’s nearly all melt. That’s the <b>lever rule</b>.' },
			], check: { ask: 'Two different mixes of diopside and anorthite melt. What’s the first drop like?', choices: [['The same in both', true, 'It always starts at the low point, 42% anorthite at 1,274 °C.'], ['The same as each rock', false, 'Only once it’s all melted.'], ['Pure diopside in one, pure anorthite in the other', false, 'Those are the last crystals to go.']] }, practice: ['first', 'lever'] },
			{ id: 'loop', title: 'Plagioclase’s loop', about: 'When two minerals mix in one crystal', parts: [
				{ text: 'In plagioclase, <b>calcium and sodium swap</b> freely, so there’s no low point. Instead there are two lines: what the melt is, and what the crystals in it are.' },
				{ explore: 'loop', start: { share: 60, heat: 1400 } },
				{ text: 'Crystals always have <b>more calcium than the melt around them</b>. As it cools, both move toward sodium.' },
				{ heading: 'Rings, like a tree' },
				{ text: 'If it cools too fast for the crystal to keep up, the middle stays rich in calcium and the outside doesn’t. That’s <b>zoning</b>. If the calcium jumps back up partway out, hot new magma arrived. Those rings are how people work out what a volcano was up to before it erupted.' },
			], check: { ask: 'A plagioclase crystal has a calcium-rich middle and a sodium-rich rim. What does it mean?', choices: [['It grew as the magma cooled', true, 'And too fast for the middle to catch up.'], ['It grew as the magma heated up', false, 'Then the rim would have more calcium.'], ['It’s two minerals stuck together', false, 'It’s one crystal, that changed as it grew.']] }, practice: ['calcium'] },
			{ id: 'leaving', title: 'When crystals leave', about: 'How one magma makes many rocks', parts: [
				{ text: 'If crystals sink, float or stick to the walls, the melt is left without what they took. So <b>it changes</b>. This is <b>fractional crystallization</b>, and it’s how basalt can end up as rhyolite.' },
				{ explore: 'leave', start: { likes: '0.01', frozen: 50 } },
				{ list: ['<b>Olivine and magma</b> takes nickel and magnesium', '<b>Chromite and pyroxene</b> take chromium', '<b>Plagioclase</b> takes strontium and europium', '<b>Magnetite</b> takes iron, titanium and vanadium', '<b>Zircon</b> takes zirconium', '<b>Nothing</b> takes much lithium, caesium, tantalum or water, until the very end'] },
				{ text: 'So you can read a rock’s past from what’s missing. No nickel means olivine left. A dip in europium means plagioclase did. The <a href="/guides/geochemistry/">Geochemistry Guide</a> does this with spider plots.' },
			], check: { ask: 'Two basalts look the same. One has 300 ppm of nickel and the other 30. What happened to the second?', choices: [['Olivine left it', true, 'Even a little olivine takes most of the nickel.'], ['It’s been weathered', false, 'Nickel tends to stay put in weathered rock.'], ['It mixed with sea water', false, 'That adds sodium. It doesn’t take nickel.']] }, practice: ['leaves', 'left'], tool: 'fraction' },
			{ id: 'mixing', title: 'Mixing and melting in', about: 'Other ways magma changes', parts: [
				{ text: 'New magma often comes up into an old chamber. If they <b>mix</b>, you get something in between.' },
				{ explore: 'mix', start: { share: 40 } },
				{ heading: 'Signs of mixing' },
				{ list: ['Minerals that <b>shouldn’t be together</b>, like quartz with olivine', 'Crystals with <b>rounded, eaten edges</b>', '<b>Dark blobs</b> with crinkly edges in pale granite', '<b>A straight line</b> on every chart of two elements'] },
				{ text: 'Magma can also <b>swallow its walls</b>. It costs a lot of heat, so crystals have to grow to pay for it. If the wall has sulphur in it, the magma may drop <b>nickel and copper sulphides</b>. That’s how several big deposits formed. The <a href="/guides/deposit/">Deposit Guide</a> has them.' },
			], check: { ask: 'Why can’t magma melt as much of its walls as it likes?', choices: [['Melting rock uses up its heat', true, 'So it freezes as it eats.'], ['The walls are too hard', false, 'Hardness doesn’t matter. Heat does.'], ['It can', false, 'It would soon freeze solid.']] }, practice: ['mixing'], tool: 'mixing' },
		] },
		{ title: 'Textures and classification', lessons: [
			{ id: 'texture', title: 'What the crystals say', about: 'Textures, and what they mean', parts: [
				{ text: 'Minerals say <b>what</b> the magma was. The size and shape of the crystals, called <b>texture</b>, say <b>what happened to it</b>.' },
				{ explore: 'textures', start: { kind: 'porphyry' } },
				{ text: 'The big crystals in a porphyry are <b>phenocrysts</b>, and the fine part is the <b>groundmass</b>. The big ones grew first, so they’re the ones to name.' },
				{ text: '<b>Neat edges</b> mean a crystal grew free in the melt. <b>Ragged ones</b> that fill the gaps grew last. Quartz in granite is nearly always ragged.' },
			], check: { ask: 'White feldspar crystals sit in a fine grey rock. What happened?', choices: [['It cooled slowly, then fast', true, 'The crystals grew below, then it rose and froze.'], ['It cooled fast, then slowly', false, 'Then the fine part would have turned coarse.'], ['The crystals fell in later', false, 'Now and then. Usually they grew in the magma.']] }, practice: ['texture'], tool: 'rocks' },
			{ id: 'cooling', title: 'How long it takes', about: 'Twice as wide takes four times as long', parts: [
				{ text: 'Rock is a poor conductor, so heat leaks out slowly. Make a dyke twice as wide, and it has twice the heat to lose <b>and</b> twice as far to send it. So it takes <b>four times</b> as long.' },
				{ explore: 'sheet', start: { size: 1, rock: 100 } },
				{ list: ['A 1 m dyke: about a day', 'A 100 m sill: decades', 'A pluton kilometres wide: tens of thousands of years or more'] },
				{ text: 'The wall gets to <b>about halfway</b> between its own heat and the magma’s, never more. So the edge of a dyke freezes at once, and is finer than its middle. That’s a <b>chilled margin</b>, and in core it tells you the dyke is younger than the rock beside it.' },
				{ text: 'What the heat does to the rock beside it is in the <a href="/guides/metamorphic/">Metamorphic Guide</a>.' },
			], check: { ask: 'In core, a dark rock gets finer toward its contact with granite. Which is younger?', choices: [['The dark one', true, 'It chilled against cold granite.'], ['The granite', false, 'Then the granite would be finer at the edge.'], ['You can’t tell', false, 'The chilled side is the one that was hot.']] }, practice: ['cooling', 'edge'], tool: 'cooling' },
			{ id: 'naming', title: 'Naming them', about: 'Pale minerals for coarse rocks, chemistry for fine', parts: [
				{ text: 'For rock with crystals you can see, count three things: <b>quartz, potassium feldspar and plagioclase</b>. Leave out the dark ones, and make them add to 100.' },
				{ explore: 'name', start: { quartz: 30, share: 50 } },
				{ heading: 'Telling the feldspars apart' },
				{ list: ['<b>Plagioclase:</b> white to grey, with fine straight lines on some faces', '<b>Potassium feldspar:</b> often pink, sometimes with wavy streaks, never those fine lines', 'Colour alone will fool you. Look for the lines with a hand lens'] },
				{ text: 'Every coarse rock has a fine twin: <b>granite and rhyolite, granodiorite and dacite, diorite and andesite, gabbro and basalt</b>.' },
				{ text: 'If you can’t see crystals, you need an analysis. The <a href="/rock-classifier/">Rock Classifier</a> does both, with the full charts.' },
			], check: { ask: 'A coarse rock has lots of quartz, and nearly all its feldspar is plagioclase. What is it?', choices: [['Tonalite', true, 'Quartz over 20%, and over 90% of the feldspar is plagioclase.'], ['Granite', false, 'That needs plenty of both feldspars.'], ['Diorite', false, 'That has hardly any quartz.']] }, practice: ['name', 'pairs'], tool: 'rocks' },
			{ id: 'families', title: 'Families of magma', about: 'Tholeiitic, calc-alkaline and alkaline, and kinds of granite', parts: [
				{ text: 'Magmas come in families that change in their own way as they cool. Which family it is hints at <b>where it formed</b>.' },
				{ list: ['<b>Tholeiitic:</b> dry. Iron builds up before it falls. Ridges, and big layered intrusions', '<b>Calc-alkaline:</b> wet. Iron only falls. Above sinking sea floor', '<b>Alkaline:</b> lots of sodium and potassium for its silica. Hot spots and rifts'] },
				{ text: 'The reason is <b>magnetite</b>. Water helps it grow early, and it takes the iron out. In the old greenstone belts of the Shield, people use this to pick which volcanic rocks to drill for zinc and copper.' },
				{ heading: 'Granites, by letter' },
				{ list: ['<b>I-type:</b> from igneous rock. Hornblende and magnetite', '<b>S-type:</b> from sedimentary rock. Muscovite and garnet', '<b>A-type:</b> from hot, dry crust, often in rifts. Fluorite, and lots of zirconium and rare earths'] },
				{ text: 'Plenty of granites are a mix of these, so treat the letter as a hint. The Rock Classifier can plot a rock on the family charts.' },
			], check: { ask: 'Why doesn’t iron build up in wet magma?', choices: [['Magnetite grows early and takes it', true, 'Water helps magnetite form.'], ['Water washes it out', false, 'The water is dissolved in the melt.'], ['Wet magma starts with none', false, 'It starts with about the same.']] }, practice: ['series'], tool: 'mantle' },
		] },
		{ title: 'Intrusions and volcanoes', lessons: [
			{ id: 'shapes', title: 'Shapes underground', about: 'Dykes, sills and bigger things', parts: [
				{ text: 'Most magma never gets out. What it leaves behind is named for its shape.' },
				{ explore: 'shapes', start: { kind: 'dyke' } },
				{ text: 'A <b>pluton</b> is any single blob. The <b>Wathaman Batholith</b> in northern Saskatchewan and Manitoba is about 900 km long, and around 1.86 billion years old. It’s one of the biggest Precambrian ones known.' },
				{ heading: 'Sill or buried flow?' },
				{ list: ['A <b>sill</b> bakes the rock above and below it, and chills on both sides', 'A <b>flow</b> bakes only what’s below. Its top is bubbly or rubbly, and bits of it turn up in the bed above'] },
			], check: { ask: 'A sheet of diabase runs between two beds, and both are baked. What is it?', choices: [['A sill', true, 'The upper bed was already there.'], ['A lava flow', false, 'The upper bed would have come later, and wouldn’t be baked.'], ['A dyke', false, 'A dyke cuts across beds.']] }, practice: ['body'] },
			{ id: 'layered', title: 'Layered intrusions', about: 'Where crystals pile up', parts: [
				{ text: 'In a big chamber of basalt magma, crystals settle or grow in layers on the floor, like snow. Each layer can be <b>nearly one mineral</b>.' },
				{ list: ['<b>Bottom:</b> olivine-rich rock (dunite, peridotite)', '<b>Next:</b> pyroxenite, with thin layers of <b>chromite</b>', '<b>Middle:</b> norite and gabbro. Often a thin layer with <b>platinum and palladium</b>', '<b>Top:</b> anorthosite, and layers of <b>magnetite</b> with vanadium'] },
				{ text: 'The Bushveld in South Africa is the giant. It has most of the world’s platinum and chromium. Canada’s are smaller. The <b>Ring of Fire</b> in Ontario has chromite.' },
				{ text: 'Why some layers are so sharp and rich is still argued about. New magma coming in, mixing, and changes in pressure all play a part.' },
			], check: { ask: 'Drilling down through a layered intrusion, you go from gabbro into olivine-rich rock. Where are you?', choices: [['Near the bottom', true, 'Olivine grows first, and it’s heavy.'], ['Near the top', false, 'Up there it’s anorthosite and magnetite.'], ['Outside of it', false, 'The rock around it could be anything.']] }, practice: ['order', 'leaves'] },
			{ id: 'volcanoes', title: 'Kinds of volcano', about: 'The magma makes the shape', parts: [
				{ text: 'Runny lava spreads out. Sticky lava piles up, or blows up. So <b>silica decides the shape</b>.' },
				{ explore: 'volcanoes', start: { kind: 'layered' } },
				{ text: 'The biggest outpourings don’t have a mountain at all. <b>Flood basalts</b> came from long cracks, and buried whole regions. The one in Siberia lines up with the worst extinction ever, 252 million years ago.' },
				{ text: 'Canada has young volcanoes too, in British Columbia and Yukon. The latest eruption, near the Nass River, was in the 1700s.' },
			], check: { ask: 'Why is Mauna Loa so wide and low?', choices: [['Its lava is runny', true, 'Basalt flows for kilometres before it freezes.'], ['It’s been worn down', false, 'It’s still growing.'], ['It collapsed', false, 'Only its top has.']] }, practice: ['volcano'] },
			{ id: 'erupting', title: 'Why some explode', about: 'Gas and stickiness', parts: [
				{ text: 'As magma rises, the pressure drops and its gas comes out in <b>bubbles</b>, like opening a pop bottle. If the magma is runny, they pop. If it’s sticky, they can’t get out. Then it all goes at once, and <b>shatters into ash</b>.' },
				{ explore: 'sticky', start: { kind: 'basalt' } },
				{ list: ['<b>Lava flow:</b> slow. <b>Pahoehoe</b> is smooth and ropy, and <b>aa</b> is sharp rubble', '<b>Ash fall:</b> blankets everything, thinner farther out', '<b>Pyroclastic flow:</b> a hot, fast cloud that hugs the ground. The deadliest', '<b>Lahar:</b> ash mixed with water. Like wet concrete, down valleys'] },
				{ text: 'Under the sea, water’s weight holds the gas in, so lava comes out quietly in <b>pillows</b>.' },
			], check: { ask: 'A bottle of pop and a bottle of thick syrup both have gas dissolved in them. Which acts like rhyolite?', choices: [['The syrup', true, 'Its bubbles can’t get out, so pressure builds.'], ['The pop', false, 'Its bubbles rise and burst easily, like basalt.'], ['Neither', false, 'Gas and stickiness are the whole story.']] }, practice: ['erupt', 'runny'] },
			{ id: 'ash', title: 'Ash and broken rock', about: 'Naming what a volcano throws', parts: [
				{ text: 'What’s thrown out is named by <b>size</b>, like sand and gravel are.' },
				{ list: ['<b>Ash:</b> under 2 mm. It becomes <b>tuff</b>', '<b>Lapilli:</b> 2 to 64 mm, pea to plum. It becomes <b>lapilli tuff</b>', '<b>Bombs:</b> over 64 mm, still soft in the air. <b>Blocks:</b> the same size, but solid'] },
				{ text: 'If it was hot enough when it landed, the bits of glass flattened and stuck together. That’s <b>welded tuff</b>, or <b>ignimbrite</b>. The flattened pumice looks like little dark flames.' },
				{ heading: 'Why you’ll care' },
				{ text: 'Ash falls everywhere at once, so <b>one bed is one moment</b>. It often has zircon, so it can be dated. On the Prairies, thin pale <b>bentonite</b> beds in the Cretaceous shale are old ash turned to swelling clay. They’re markers on well logs, and they give drillers trouble.' },
			], check: { ask: 'Why are thin ash beds so useful?', choices: [['They fell everywhere at the same time', true, 'So they line up holes far apart.'], ['They’re easy to see', false, 'They’re often thin and pale, and easily missed.'], ['They hold oil', false, 'They usually turn to tight clay.']] }, practice: ['bits'] },
		] },
		{ title: 'Tectonic settings and uses', lessons: [
			{ id: 'where', title: 'Where each kind forms', about: 'Reading the setting from the rock', parts: [
				{ text: 'Put it together: why it melted, what it became, and what it looks like now.' },
				{ explore: 'places', start: { kind: 'arc' } },
				{ text: 'In old rock, the plates are long gone, so geologists work backward. <b>Pillows and sheeted dykes</b> say sea floor. <b>Andesite with hornblende</b> says sinking sea floor. <b>Basalt and rhyolite with nothing between</b> says something was pulling apart.' },
				{ text: 'The <b>Flin Flon and La Ronge belts</b> are pieces of old island arcs and sea floor. They were caught between continents about 1.8 billion years ago.' },
			], check: { ask: 'Pillow basalt sits on sheeted dykes, with gabbro below. What was it?', choices: [['Sea floor', true, 'That stack is called an ophiolite when it’s on land.'], ['A stratovolcano', false, 'That’s andesite and ash.'], ['A rift lake', false, 'You might get pillows, but not that stack.']] }, practice: ['where'] },
			{ id: 'odd', title: 'The odd ones', about: 'Kimberlite, komatiite, carbonatite and pegmatite', parts: [
				{ text: 'Rare rocks earn their keep. Several are ore, or lead to it.' },
				{ list: ['<b>Kimberlite</b> brings up diamonds from below 150 km', '<b>Komatiite</b> can have nickel sulphide at its base', '<b>Carbonatite</b> has niobium and rare earths', '<b>Pegmatite</b> has lithium, tantalum and caesium', '<b>Lamprophyre</b> dykes often follow the same deep faults as gold'] },
				{ explore: 'drawn', start: { kind: 'pipe' } },
				{ text: 'The kimberlites at <b>Fort à la Corne</b>, east of Prince Albert, erupted around 100 million years ago, on land and into the shallow sea of the time. The sediment buried them, so <b>their craters are still there</b>. In most places they’ve worn away.' },
				{ text: 'To find a buried one, people look for its <b>magnetic</b> bump, and follow its tough minerals through the till: purple garnet, green diopside and ilmenite.' },
			], check: { ask: 'Why are Fort à la Corne’s kimberlites unusual?', choices: [['Their craters weren’t worn away', true, 'Mud and sand buried them soon after they erupted.'], ['They made their own diamonds', false, 'No kimberlite does. They carry them up.'], ['They’re the oldest known', false, 'They’re young, about 100 million years.']] }, practice: ['odd'], tool: 'rocks' },
			{ id: 'dating', title: 'Dates and heats from crystals', about: 'What zircon and olivine remember', parts: [
				{ text: '<b>Zircon</b> grows in most granites. It gives the age, from its uranium. It also gives <b>how hot the magma was</b>, because hotter magma can hold more zirconium before zircon starts to grow.' },
				{ text: 'If the magma picked up old zircons from the rock it melted, dates will show it: old middles with young rims. Those old middles say <b>what’s hidden underneath</b>.' },
				{ heading: 'Did it come straight from the mantle?' },
				{ text: 'Mantle olivine is about <b>90% the magnesium kind</b>. A melt that’s in balance with it has a <b>magnesium number</b> near 70 to 73. Most basalt is lower, so it lost olivine on the way up.' },
				{ text: 'This matters for nickel. An olivine with less nickel than it should have means <b>sulphide got to it first</b>, and there may be ore nearby.' },
			], check: { ask: 'A granite is 1.85 billion years old, but some zircons have 2.5-billion-year-old middles. What does it mean?', choices: [['It melted, or passed through, much older rock', true, 'The old zircons didn’t all dissolve.'], ['The granite is really 2.5 billion', false, 'The rims grew in the granite, so they give its age.'], ['The lab made an error', false, 'This is common, and useful.']] }, practice: ['left', 'leaves'], tool: 'zircon' },
		] },
	];
	const LIST = PARTS.flatMap(({ lessons }) => lessons);
	return { PARTS, LIST, find: id => LIST.find(lesson => lesson.id === id) };
})();
