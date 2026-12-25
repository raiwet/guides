// The lessons, in order. Nothing here touches the page.
//   id, title, about     about is the line under its name in the list
//   parts                what's in it, top to bottom: { text }, { heading }, { list } or
//                        { explore, start }: something to play with, from explorers.js
//   check                a question at the end: ask, and choices as [text, isRight, why]
//   practice, tool       the kinds of problem, and the tool, that go with it
const Lessons = (function () {
	const PARTS = [
		{ title: 'Earth structure', lessons: [
			{ id: 'inside', title: 'Inside the Earth', about: 'Crust, mantle and core', parts: [
				{ text: 'If the Earth were a peach, the <b>crust</b> we live on would be thinner than its skin. Under it is the <b>mantle</b>, which is dense, hot, solid rock. In the middle is the <b>core</b>, which is mostly iron.' },
				{ explore: 'dig', start: { km: 20 } },
				{ heading: 'How does anyone know?' },
				{ text: 'The deepest hole ever drilled is about 12 km. The rest comes from <b>earthquake waves</b>, which bend and bounce at each boundary. One kind can’t go through liquid, and it never comes out the other side of the outer core. That’s how we know it’s liquid.' },
				{ heading: 'Two ways to split it' },
				{ text: 'Crust, mantle and core go by <b>what it’s made of</b>. The other way goes by <b>how it acts</b>. The cold top 100 km or so is stiff, and it’s called the <b>lithosphere</b>. It’s the crust and the top of the mantle together, and it’s what plates are made of. Below it, the hot mantle is still solid, but soft enough to flow slowly.' },
			], check: { ask: 'What are tectonic plates made of?', choices: [['The crust and the stiff top of the mantle', true, 'Together they’re the lithosphere, about 100 km thick.'], ['Only the crust', false, 'The top of the mantle is stuck to it, and moves along.'], ['Rafts of crust floating on melted rock', false, 'The mantle under them is solid. It just flows, very slowly.']] }, practice: ['inside'] },
			{ id: 'plates', title: 'Moving plates', about: 'Why there are mountains, volcanoes and oceans', parts: [
				{ text: 'The stiff outer shell is broken into about a dozen big <b>plates</b>. They move a few centimetres a year, about as fast as fingernails grow. Nearly everything big happens at their edges.' },
				{ explore: 'edges', start: { kind: 'subduction' } },
				{ text: '<b>Sea floor is heavy, and continents are light.</b> That one fact explains most of it. Sea floor sinks and gets recycled, so none of it is much older than 200 million years. Continents don’t sink, so parts of them are 4 billion.' },
				{ text: '<b>1 cm a year is 10 km in a million years.</b> The Atlantic opens at about 2.5, so in 200 million years it’s gone 5,000 km.' },
				{ text: 'Old edges matter as much as today’s. Nearly every big ore deposit formed at one. The <a href="/guides/deposit/">Deposit Guide</a> goes through which ones and why.' },
			], check: { ask: 'Why is there no sea floor a billion years old?', choices: [['It sank back into the mantle', true, 'It gets colder and heavier with age, until it sinks.'], ['There were no oceans then', false, 'There were. A few slivers of their floor got scraped onto land.'], ['It wore away', false, 'Not much wears away down there.']] }, practice: ['edge', 'drift'], tool: 'plates' },
			{ id: 'quakes', title: 'Earthquakes', about: 'What magnitude really means', parts: [
				{ text: 'Plates get stuck along faults. The rock bends like a ruler, then slips all at once. That’s an <b>earthquake</b>. Where it starts is the focus, and the spot right above it is the <b>epicentre</b>.' },
				{ explore: 'shake', start: { small: 5, big: 7 } },
				{ text: 'Each step in <b>magnitude</b> moves the ground <b>10 times</b> as far, and gives off about <b>32 times</b> the energy. So one magnitude 8 has the energy of about a thousand magnitude 6s.' },
				{ heading: 'Finding where it was' },
				{ text: 'The fast waves (P, for primary) push and pull, and the slow ones (S) shake side to side. The gap between them grows by about a second for every 8 km. Three stations give three circles on a map, and they cross where it happened.' },
				{ text: 'Saskatchewan is a long way from any edge, so big ones are very rare. Small ones do happen near potash mines and disposal wells, when rock settles or water is pushed in.' },
			], check: { ask: 'How much more energy does a magnitude 7 give off than a 5?', choices: [['About 1,000 times', true, 'Two steps: 32 × 32.'], ['100 times', false, 'That’s how much farther the ground moves.'], ['Twice', false, 'It isn’t an even scale. Each step is about 32 times.']] }, practice: ['quake', 'distance'], tool: 'quake' },
			{ id: 'floating', title: 'Mountains have roots', about: 'The crust floats, like an iceberg', parts: [
				{ text: 'The crust <b>floats</b> on the denser mantle, the way ice floats on water. This is called <b>isostasy</b>. High mountains need a deep root to hold them up.' },
				{ explore: 'root', start: { high: 4 } },
				{ text: 'It works in reverse for weight. An ice sheet 3 km thick pushed the land down by about 800 m. When it melted, the land started coming back up, and around <b>Hudson Bay it’s still rising</b> about a centimetre a year.' },
				{ text: 'It explains the Shield too. Mountains stood there once. As they wore down, their roots rose, so today you walk on rock that used to be 20 km deep.' },
			], check: { ask: 'You wear 1 km off a mountain range. How much lower does it end up?', choices: [['About 150 m', true, 'The root lifts it back most of the way.'], ['1 km', false, 'It’s floating. Take weight off, and it rises.'], ['It ends up higher', false, 'It rises by less than you took off.']] }, practice: ['root'] },
		] },
		{ title: 'Rocks', lessons: [
			{ id: 'cycle', title: 'The rock cycle', about: 'Three kinds of rock, and how each becomes the others', parts: [
				{ list: ['<b>Igneous</b> rock was melted, then cooled. Granite and basalt.', '<b>Sedimentary</b> rock is bits, shells or salts that settled and got stuck together. Sandstone and limestone.', '<b>Metamorphic</b> rock was changed by heat and pressure, while still solid. Slate and gneiss.'] },
				{ explore: 'around', start: { way: '0' } },
				{ text: '<b>A mineral isn’t a rock.</b> A mineral is one kind of crystal, like quartz. A rock is usually a mix of them. Granite is a rock made of quartz, feldspar and mica.' },
				{ heading: 'Which is it?' },
				{ list: ['<b>Crystals locked together, pointing every way:</b> likely igneous', '<b>Grains stuck together, with beds or fossils:</b> sedimentary', '<b>Lined up, stripy or sheety, or sparkly and hard:</b> metamorphic'] },
				{ text: 'The <a href="/rock-classifier/">Rock Classifier</a> gives the full name from what’s in it, and the <a href="/guides/mineralogy/">Mineralogy Guide</a> is all about the minerals.' },
			], check: { ask: 'Shale is heated until it’s a stripy gneiss, but it never melts. What kind of rock is it now?', choices: [['Metamorphic', true, 'It changed while solid.'], ['Igneous', false, 'Only if it melted.'], ['Sedimentary', false, 'It was. The heat and pressure changed it.']] }, practice: ['cycle'] },
			{ id: 'igneous', title: 'From melted rock', about: 'Two questions: how much silica, and how fast it cooled', parts: [
				{ text: 'Melted rock is <b>magma</b> underground and <b>lava</b> on top. Two things decide what it becomes.' },
				{ list: ['<b>How much silica is in it.</b> Lots makes pale rock, with quartz (<b>felsic</b>). Little makes dark, heavy rock (<b>mafic</b>).', '<b>How fast it cooled.</b> Slowly, deep down, gives big crystals. Fast, at the surface, gives crystals too small to see, or even glass.'] },
				{ explore: 'silica', start: { silica: 72, cool: 'slow' } },
				{ text: 'So granite and rhyolite are the <b>same stuff, cooled differently</b>. So are gabbro and basalt.' },
				{ heading: 'Why rock melts' },
				{ text: 'It’s rarely just more heat. Rising mantle melts because the <b>pressure drops</b>, at ridges and hot spots. Over sinking sea floor, <b>water</b> gets in and lowers the melting point, as salt does for ice.' },
				{ heading: 'Shapes to know' },
				{ list: ['<b>Dyke:</b> a sheet that cuts across beds', '<b>Sill:</b> a sheet squeezed in between beds', '<b>Pluton:</b> a big blob, kilometres wide. <b>Batholith:</b> many of them together', '<b>Porphyry:</b> big crystals in a fine base. It cooled slowly, then fast'] },
				{ text: 'The <a href="/guides/igneous/">Igneous Guide</a> goes much further.' },
			], check: { ask: 'A dark, heavy rock with no crystals you can see. What is it likely?', choices: [['Basalt', true, 'Low in silica, and cooled fast.'], ['Gabbro', false, 'Same minerals, but you’d see the crystals.'], ['Rhyolite', false, 'It’s fine too, but pale.']] }, practice: ['igneous'] },
			{ id: 'sediment', title: 'Gravel, sand and mud', about: 'Grain size, and what it tells you', parts: [
				{ text: 'Rain, frost, roots and time break rock down. Quartz survives. Feldspar turns to clay. So the world’s sediment ends up mostly as <b>quartz sand and clay mud</b>.' },
				{ text: '<b>Grain size tells you how hard the water or wind was moving.</b> Gravel needs a torrent. Mud needs still water.' },
				{ explore: 'sorting', start: { trip: '1', size: 1 } },
				{ list: ['<b>Sorting</b> is whether the grains are all one size. Wind and waves sort well. Ice doesn’t at all.', '<b>Rounding</b> is whether the corners are worn off. It takes a long trip.', '<b>Cement</b> is what turns it to rock: usually calcite, quartz or rust.'] },
				{ text: 'To tell silt from clay in the field, people really do nibble a bit. <b>Silt is gritty on your teeth, and clay is smooth.</b>' },
				{ heading: 'The rest' },
				{ text: '<b>Limestone</b> is mostly shells and lime mud. <b>Dolomite</b> is limestone that swapped some calcium for magnesium. <b>Salt, potash and gypsum</b> are left when water dries up. <b>Coal</b> is old swamp.' },
			], check: { ask: 'A sandstone is all one size, clean and well rounded. What does that suggest?', choices: [['It moved around for a long time', true, 'Beaches and dunes do this.'], ['It fell off a nearby cliff', false, 'Then it would be jagged and mixed.'], ['A glacier left it', false, 'Ice leaves every size together.']] }, practice: ['grain'], tool: 'grain' },
			{ id: 'beds', title: 'Reading beds', about: 'What a cliff says about where it was', parts: [
				{ text: 'Sediment settles in layers called <b>beds</b>. What’s in them, and the order they’re in, tells you where they were laid down.' },
				{ explore: 'places', start: { place: 'river' } },
				{ text: 'This drawing is the kind geologists make from a cliff or core. <b>The wider the bar, the coarser the bed.</b>' },
				{ heading: 'Signs worth knowing' },
				{ list: ['<b>Cross-beds:</b> slanted layers inside a bed, from moving dunes or ripples. They slope down the way the current went.', '<b>Graded beds:</b> coarse at the bottom, fine at the top. A muddy rush that settled out.', '<b>Mud cracks:</b> it dried out.', '<b>Ripples:</b> even on both sides from waves, or steeper on one side from a current.', '<b>Burrows and roots:</b> something lived there.'] },
				{ text: 'Many of these also show <b>which way was up</b>, which matters where beds have been flipped over. The <a href="/guides/sedimentary/">Sedimentary Guide</a> has that, and much more.' },
			], check: { ask: 'A bed goes from gravel at the bottom to mud with roots at the top. Where was it?', choices: [['A river', true, 'The channel moved away, and floods covered it with mud.'], ['The deep sea', false, 'No roots down there.'], ['A desert', false, 'You’d see huge cross-beds, and no mud.']] }, practice: ['place'] },
			{ id: 'metamorphic', title: 'Cooked rock', about: 'What heat and pressure do', parts: [
				{ text: 'Bury a rock deep enough and it changes without melting. It gets <b>about 25 °C hotter for each kilometre</b> down. By 8 km or so, shale starts to become slate.' },
				{ explore: 'cook', start: { rock: 'mud', heat: 450 } },
				{ text: 'Squeezing lines up flat minerals like mica, so the rock splits or shimmers. That’s <b>foliation</b>. Marble and quartzite have nothing flat in them, so they don’t get it.' },
				{ heading: 'Three ways it happens' },
				{ list: ['<b>Under mountains,</b> over a wide area: heat and squeezing together', '<b>Beside magma,</b> in a baked rim: heat, with little squeezing. This is where skarn ore forms', '<b>From hot water</b> moving through: alteration, which leads people to ore. It’s in the <a href="/guides/geochemistry/">Geochemistry Guide</a>'] },
				{ text: 'For reading how deep and hot a rock has been, see the <a href="/guides/metamorphic/">Metamorphic Guide</a>.' },
			], check: { ask: 'What does garnet in a schist tell you?', choices: [['It was deep and hot, around 500 °C', true, 'Some minerals only grow past a certain heat.'], ['It was laid down in a river', false, 'Garnet sand exists, but in a schist it grew there.'], ['It melted', false, 'Schist never melted.']] }, practice: ['cooked'] },
		] },
		{ title: 'Time', lessons: [
			{ id: 'order', title: 'What came first', about: 'A few simple rules, and a bit of detective work', parts: [
				{ list: ['<b>Lower is older,</b> unless something flipped it.', '<b>Beds start out flat.</b> If they’re tilted, that came later.', '<b>What cuts is younger</b> than what it cuts. This works for dykes, faults and veins.', '<b>Bits inside are older</b> than the rock around them.'] },
				{ explore: 'story', start: { step: 4 } },
				{ text: 'These rules are over 200 years old, and they still settle arguments about which vein carries the gold.' },
				{ text: 'When something looks odd, ask what each thing cuts, and what cuts it. Start with the youngest and work backward.' },
			], check: { ask: 'A fault cuts through a dyke, but stops at the flat beds above. Which is youngest?', choices: [['The flat beds', true, 'The fault doesn’t cut them, so they weren’t there yet.'], ['The fault', false, 'It would cut the flat beds too.'], ['The dyke', false, 'It’s cut, so it’s older than the fault.']] }, practice: ['order'] },
			{ id: 'gaps', title: 'Missing time', about: 'Unconformities: the pages torn out', parts: [
				{ text: 'Rock only records time when something’s being laid down. When land is wearing away instead, there’s nothing, or worse than nothing: older pages get torn out. That gap is an <b>unconformity</b>.' },
				{ explore: 'missing', start: { kind: 'angular' } },
				{ text: 'They matter to more than history. Water moves along them and rock is broken under them. <b>Uranium</b> in the Athabasca sits at one. Much of the <b>oil</b> in southeast Saskatchewan sits under another.' },
				{ text: 'In most places, more time is missing than kept. Right under Regina, the oldest beds are about 500 million years old and the rock they lie on is about 1.8 billion.' },
			], check: { ask: 'Flat sandstone lies straight on granite. What happened in between?', choices: [['Kilometres of rock were worn off first', true, 'Granite forms deep down, so all of that had to go.'], ['The granite melted its way up into the sand', false, 'Then it would cut the sand, and bake it.'], ['Nothing. They formed together', false, 'One forms deep down and the other at the surface.']] }, practice: ['gap'] },
			{ id: 'dating', title: 'How old, in years', about: 'Atoms that keep time', parts: [
				{ text: 'Some atoms fall apart into others at a steady rate that nothing changes: not heat, pressure or chemistry. The time for half of them to go is the <b>half-life</b>. Count what’s left and what they became, and you have the age.' },
				{ explore: 'clocks', start: { id: 'uranium-235', share: 40 } },
				{ text: '<b>Zircon</b> is the best clock. When it grows, it lets uranium in and keeps lead out, so any lead in it was made there. And uranium comes in two kinds, so you get two dates that should agree.' },
				{ heading: 'What the date means' },
				{ text: 'It’s when the crystal <b>cooled enough to hold on to its atoms</b>. For a granite that’s when it formed. For sandstone, the zircons are older than the sand, so they give the oldest it could be. Volcanic ash between beds is the best way to date them.' },
				{ text: '<b>Carbon-14</b> is only for things that were alive, and only for the last 50,000 years or so. It’s no use on dinosaurs.' },
			], check: { ask: 'A sandstone has zircons that are 1.9 billion years old. How old is the sandstone?', choices: [['1.9 billion years or younger', true, 'The grains are older than the rock made from them.'], ['Exactly 1.9 billion years', false, 'That’s when the zircons grew, in some older rock.'], ['Older than 1.9 billion years', false, 'A rock can’t be older than what’s in it.']] }, practice: ['date', 'clock'], tool: 'date' },
			{ id: 'fossils', title: 'Dating with fossils', about: 'How beds are matched from hole to hole', parts: [
				{ text: 'Life changes and never repeats itself. So a kind of fossil stands for a slice of time, wherever you find it. The best ones, called <b>index fossils</b>, lived all over, but not for long.' },
				{ explore: 'overlap', start: { second: 430, third: 400 } },
				{ text: 'Drillers use tiny ones. <b>Conodonts, foraminifera and pollen</b> are small enough to survive in cuttings. Conodonts even change colour with heat, which shows if a rock got hot enough to make oil.' },
				{ text: 'Matching beds from place to place is called <b>correlation</b>. Fossils, ash beds and well logs all do it. The shapes of the logs are in the <a href="/guides/geophysics/">Geophysics Guide</a>.' },
				{ text: 'To tell what you’ve found, see the <a href="/guides/fossils/">Fossils Guide</a>.' },
			], check: { ask: 'What makes a good index fossil?', choices: [['It lived everywhere, for a short time', true, 'Then it pins down the time, wherever you are.'], ['It lived for a very long time', false, 'Then it could be from any of it.'], ['It’s rare', false, 'You’d never find it.']] }, practice: ['fossils'] },
			{ id: 'time', title: 'Four and a half billion years', about: 'The names, and what happened when', parts: [
				{ text: 'Time is split into <b>eons</b>, then <b>eras</b>, then <b>periods</b>. Each line is drawn where life changed, usually after something terrible.' },
				{ explore: 'history', start: { step: 11 } },
				{ list: ['<b>Precambrian:</b> the first 88% of it. The Shield, and most of its gold, nickel and iron', '<b>Paleozoic,</b> “old life”: 539 to 252 million years ago. Sea life, fish, forests. Potash', '<b>Mesozoic,</b> “middle life”: 252 to 66. Dinosaurs. The Prairie shales', '<b>Cenozoic,</b> “new life”: 66 to now. Mammals, and the ice ages'] },
				{ text: 'You don’t need all the names. For Saskatchewan, know <b>Precambrian, Cambrian, Ordovician, Silurian, Devonian, Mississippian, Jurassic, Cretaceous</b> and <b>Quaternary</b>, in that order.' },
				{ text: 'The <a href="/guides/geologic-time/">Geologic Time Guide</a> goes through it period by period, with a way to remember them.' },
			], check: { ask: 'About how much of the Earth’s history is Precambrian?', choices: [['Nearly nine-tenths', true, 'Everything with shells, bones or leaves you can easily see fits in the last eighth.'], ['About half', false, 'More. It goes from 4.6 billion to 539 million years ago.'], ['About a tenth', false, 'Other way around.']] }, practice: ['period'], tool: 'time' },
		] },
		{ title: 'Maps and holes', lessons: [
			{ id: 'map', title: 'Reading a geological map', about: 'Colours, thickness and the rule of V’s', parts: [
				{ text: 'A geological map shows <b>which rock is at the surface</b>, as if the soil weren’t there. Each colour is a formation. The list at the side has the youngest on top.' },
				{ list: ['<b>Thick line:</b> a fault', '<b>Dashed:</b> they’re fairly sure. <b>Dotted:</b> it’s buried', '<b>T shape with a number:</b> strike and dip'] },
				{ explore: 'width', start: { dip: 20 } },
				{ text: 'A wide colour doesn’t mean a thick bed. It might just be <b>lying nearly flat</b>.' },
				{ heading: 'Where beds cross valleys' },
				{ explore: 'valley', start: { dip: '0' } },
				{ text: '<b>Repeated colours</b> in mirror order mean a fold. If the oldest is in the middle, it’s an arch. If the youngest is, it’s a trough. For angles, thickness and drill holes, see the <a href="/guides/structure/">Structure Guide</a>.' },
			], check: { ask: 'A bed makes a V pointing downstream where it crosses a creek. Which way does it dip?', choices: [['Downstream', true, 'The V points the way it dips.'], ['Upstream', false, 'Then the V would point upstream.'], ['It’s upright', false, 'Then it would cross straight.']] }, practice: ['outcrop', 'vees'] },
			{ id: 'sea', title: 'When the sea comes and goes', about: 'Why the same rocks repeat', parts: [
				{ text: 'Go out from a beach and you cross <b>sand, then mud, then limestone</b> where the water’s clear. Those are all forming today, side by side. Rock of a certain kind and place is called a <b>facies</b>.' },
				{ text: 'If the sea rises, that whole pattern slides inland. So at one spot, you get sand, then mud, then limestone, <b>stacked up in the same order</b>. This is Walther’s law.' },
				{ explore: 'shore', start: { way: 'up' } },
				{ text: 'That means one sandstone isn’t the same age everywhere. It’s a beach that moved, so it gets younger inland. Follow the <b>ash beds</b> if you want one moment in time. The <a href="/guides/sequence-stratigraphy/">Sequence Stratigraphy Guide</a> is all about this.' },
			], check: { ask: 'In core, you go up from beach sand into sea mud. What did the sea do?', choices: [['It rose, or the land sank', true, 'Deeper water came in over the beach.'], ['It dropped', false, 'Then you’d go from mud up into sand.'], ['It dried up', false, 'Then you’d find salt or gypsum.']] }, practice: ['sea'] },
			{ id: 'logging', title: 'Describing core and cuttings', about: 'What to write down, and quick tests', parts: [
				{ text: 'Whether it’s core or chips, use the same order every time. Then nothing’s forgotten, and others can read it.' },
				{ list: ['<b>Rock name</b>, then <b>colour</b>, wet', '<b>Grain size</b>, sorting and rounding', '<b>Cement</b> and how hard it is', '<b>Extras:</b> fossils, pyrite, beds, veins', '<b>Porosity</b>, and any <b>oil stain</b> or glow under UV light'] },
				{ text: 'For example: <i>Sandstone, light grey, fine to medium, well sorted, rounded, calcite cement, 15% porosity, patchy brown oil stain.</i>' },
				{ heading: 'Quick tests' },
				{ list: ['<b>Dilute acid:</b> limestone fizzes hard. Dolomite barely does, until you powder it.', '<b>Scratch:</b> quartz marks steel. Calcite and dolomite don’t.', '<b>Teeth:</b> silt is gritty, shale is smooth.', '<b>Fingernail:</b> scratches gypsum, not anhydrite.', '<b>Gamma log:</b> shale and potash are high. Clean sand, limestone and plain salt are low.'] },
				{ text: 'Cuttings come up late and mixed, and salt dissolves on the way. The <a href="/guides/geophysics/">Geophysics Guide</a> has lag and well logs, and the <a href="/mineral-identifier/">Mineral Identifier</a> helps with crystals. For hard rock core, see the <a href="/guides/core-logging/">Drilling and Core Logging Guide</a>.' },
			], check: { ask: 'A pale rock doesn’t fizz until you scratch it to powder. What is it?', choices: [['Dolomite', true, 'More surface lets the acid work.'], ['Limestone', false, 'It fizzes right away.'], ['Quartzite', false, 'It never fizzes, and you couldn’t scratch it.']] }, practice: ['chips'] },
		] },
		{ title: 'Saskatchewan', lessons: [
			{ id: 'saskatchewan', title: 'Saskatchewan, from the top down', about: 'What you’d drill through in the south', parts: [
				{ text: 'The north is <b>Shield</b>: Precambrian rock, scraped bare by ice. The south is a big, shallow bowl of layers on top of it, called the <b>Williston Basin</b>. It’s thickest near the U.S. border, at over 3 km.' },
				{ explore: 'hole', start: { layer: 18 } },
				{ text: 'From the bottom up: <b>sand</b> from the first sea, then <b>limestone and dolomite</b> with the <b>potash</b> in them, then a big gap, then a thick pile of <b>shale</b>, then what the ice left.' },
				{ heading: 'A real one' },
				{ text: `In 1979, the University of Regina drilled a hot water well on its campus. It’s ${Draw.whole(Saskatchewan.REGINA.deep)} m deep. It left the Winnipeg at 2,083 m and the Deadwood at 2,209, and stopped just inside the Shield. The bottom was about ${Saskatchewan.REGINA.heat} °C.` },
				{ text: 'At Belle Plaine, west of Regina, the potash is about 1,500 m down. That’s too deep to send people, so it’s dissolved with hot water and pumped up. Farther north it’s shallower, so people go down and dig it.' },
			], check: { ask: 'You’re drilling down through Dawson Bay limestone near Saskatoon. What’s next?', choices: [['Salt, with potash near its top', true, 'The Prairie Evaporite is right below.'], ['Cretaceous shale', false, 'That’s far above. You’re through it.'], ['The Shield', false, 'Not yet. There’s salt, dolomite, limestone and sand first.']] }, practice: ['layers'], tool: 'layers' },
			{ id: 'water', title: 'Water underground', about: 'It’s in the gaps, not in rivers', parts: [
				{ text: 'Below the <b>water table</b>, every gap in the ground is full of water. How much it holds is <b>porosity</b>. How easily it moves is <b>permeability</b>. Clay has lots of the first and almost none of the second, because its gaps are so tiny.' },
				{ explore: 'seep', start: { ground: 'sand', slope: 5 } },
				{ text: 'An <b>aquifer</b> gives water, and an <b>aquitard</b> holds it back. On the Prairies, that’s usually sand and gravel between sheets of till.' },
				{ text: 'The rule is <b>Darcy’s law</b>: flow = how easily it moves × how steep the water table is. Divide by the pores to get how fast the water itself travels, which is what matters if something spills.' },
				{ text: 'If an aquifer dips under a seal, its water can be under pressure. Drill in, and it rises on its own. That’s an <b>artesian</b> well, and a rig has to be ready for it.' },
				{ text: 'There’s a whole <a href="/guides/hydrogeology/">Hydrogeology Guide</a> on wells, pumping, and what’s in the water.' },
			], check: { ask: 'Clay is half water. Why won’t a well in it work?', choices: [['The gaps are too small to let it move', true, 'High porosity, very low permeability.'], ['The water’s too salty', false, 'It might be, but that isn’t why it won’t flow.'], ['Clay has no gaps', false, 'It has plenty. They’re just tiny.']] }, practice: ['water'], tool: 'flow' },
			{ id: 'oil', title: 'Oil and gas', about: 'Four things that all have to be there', parts: [
				{ list: ['<b>Source:</b> black shale, full of dead sea life. It has to be cooked at roughly 60 to 120 °C to make oil, and hotter for gas.', '<b>Reservoir:</b> rock with connected gaps, like sand or dolomite', '<b>Seal:</b> shale, salt or anhydrite on top', '<b>Trap:</b> a shape that stops it from leaking up and away'] },
				{ explore: 'traps', start: { kind: 'gap' } },
				{ text: '<b>The timing matters too.</b> A trap that formed after the oil had passed is empty. Miss any one, and it’s a dry hole.' },
				{ text: 'Some rock is so tight that oil never left. In the <b>Bakken</b>, wells are drilled sideways along it, and the rock is cracked with water and sand to let it out.' },
				{ text: 'Helium gets caught in the same kinds of traps, down in the <b>Deadwood</b>. It comes from uranium and thorium falling apart in the old rock below.' },
				{ text: 'For the rest, from logs to steering a horizontal, see the <a href="/guides/petroleum-geology/">Petroleum Geology Guide</a>.' },
			], check: { ask: 'There’s good porous sand in a perfect arch, but no seal over it. What’s in it?', choices: [['Water', true, 'Any oil kept on rising.'], ['Oil', false, 'It floats up and out, with nothing to stop it.'], ['Gas', false, 'It leaks even more easily.']] }, practice: ['trap'] },
		] },
	];
	const LIST = PARTS.flatMap(({ lessons }) => lessons);
	return { PARTS, LIST, find: id => LIST.find(lesson => lesson.id === id) };
})();
