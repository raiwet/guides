// The deposits, the commodities they're mined for, and the clues that point to each. Nothing here
// touches the page. The README says where the sizes and grades come from.
//   DEPOSITS   main, also     commodities it's mined for, and what comes along (ids in COMMODITIES)
//              family         how it formed (FAMILIES)
//              what, how      what it is, and how it got there
//              size, grade    typical ones, in words
//              rocks, shape, alteration, minerals, look (what to look for), trap (what fools people)
//              survey         what geophysics and geochemistry see
//              places         known ones, Canadian first
//              alike          what it's mistaken for
//              clues          ids in CLUES: strong ones first. rest are ones it can have
// To add one, copy a block, then draw it in sections.js. The tests check every id.
const Deposits = (function () {
	const words = text => text ? text.split(' ') : [];
	const FAMILIES = {
		melt: { name: 'Out of melted rock', short: 'Melt', text: 'The metal separated out as magma cooled, or came up in it.' },
		magmatic: { name: 'Hot water from magma', short: 'Magma water', text: 'Cooling magma let go of salty water, and the water carried metal into the rock around it.' },
		crust: { name: 'Hot water in the deep crust', short: 'Deep water', text: 'Water squeezed out of heated, buried rock moved up faults and dropped its metal in cracks.' },
		seafloor: { name: 'Hot springs on the sea floor', short: 'Sea floor', text: 'Seawater sank, heated up, dissolved metal, and dropped it where it came back out.' },
		basin: { name: 'Salty water in basins', short: 'Basin water', text: 'Warm brine moved through sedimentary rock until something made it drop its metal.' },
		surface: { name: 'At the surface', short: 'Surface', text: 'Weather, running water or evaporation did the sorting.' },
	};
	const deposit = (id, name, family, main, also, rest) => ({ id, name, family, main: words(main), also: words(also), ...rest, minerals: rest.minerals.split(', '), alike: words(rest.alike), clues: words(rest.clues), rest: words(rest.rest) });

	const DEPOSITS = [
		deposit('orogenic', 'Orogenic gold', 'crust', 'gold', 'silver tungsten', {
			what: 'Quartz veins in and beside big faults, in rock that was squeezed and heated. Most of the gold ever mined in the Canadian Shield came from these.',
			how: 'As mountains were built, buried rock heated up and gave off water and carbon dioxide. That fluid rose along faults in bursts. Where the pressure dropped or it met iron-rich rock, gold came out.',
			size: 'Many run 1 to 6 Mt. A few pass 40 Mt.', grade: 'Around 7 g/t gold underground. Open pits can work on 1 g/t or less.',
			rocks: 'Greenstone belts: basalt, komatiite, greywacke and small intrusions. Iron formation is a favourite host.', shape: 'Steep veins and shear zones, often much deeper than they are long. Shoots plunge.', alteration: 'Carbonate farthest out, then sericite, with pyrite or arsenopyrite against the vein. Bright green fuchsite where the rock was ultramafic.',
			minerals: 'Gold, Quartz, Ankerite, Pyrite, Arsenopyrite, Muscovite, Tourmaline, Scheelite',
			look: ['Laminated quartz veins, with slivers of wall rock in them', 'Sulphides in the wall rock, not just in the vein', 'A big fault nearby, and a bend, a fold or a change of rock beside it'],
			trap: 'Most quartz veins are barren. Gold is coarse and patchy, so one assay proves little either way.',
			survey: 'Arsenic is the best pathfinder. Magnetics show the faults, because the fluid destroyed magnetite. IP can see the sulphides.',
			places: 'Timmins, Red Lake and Kirkland Lake (Ontario), Val-d\u2019Or (Quebec), and Seabee and Santoy (Saskatchewan)', alike: 'epithermal placer', clues: 'veins shear greenstone carbonate gold arsenic', rest: 'sericite ironformation tourmaline' }),
		deposit('epithermal', 'Epithermal gold and silver', 'magmatic', 'gold silver', 'copper lead zinc', {
			what: 'Veins and altered rock from old hot springs and volcanoes, formed within about a kilometre and a half of the surface.',
			how: 'Water heated by magma rose until it boiled. Boiling makes gold and silver drop out all at once. In the gentler kind, near-neutral water left quartz veins. In the harsher kind, acid volcanic gas ate the rock into a sponge first, and metal came later.',
			size: 'Veins often run from under 1 to about 17 Mt. Bulk ones are far bigger.', grade: 'Veins often hold 1 to 9 g/t gold, with 25 to 1,300 g/t silver.',
			rocks: 'Young volcanic rock: andesite, dacite, rhyolite and tuff.', shape: 'Steep veins that widen upward, breccias, and spread-out ore in leaky layers.', alteration: 'Clay and sericite around quartz with adularia, or spongy silica with alunite around the acid kind.',
			minerals: 'Gold, Acanthite, Quartz, Chalcedony, Feldspar, Calcite, Pyrite, Alunite, Kaolinite',
			look: ['Banded, comb-like or lacy quartz, often with chalcedony', 'Quartz that replaced blades of calcite, which means it boiled', 'Spongy silica that\u2019s full of holes'],
			trap: 'The top of the system can hold no gold at all, only mercury, arsenic and clay. The gold may be 200 m down.',
			survey: 'Arsenic, antimony and mercury sit above the gold. Resistivity finds silica, and magnetics show where magnetite was destroyed.',
			places: 'Toodoggone and Premier (British Columbia), Fresnillo (Mexico), Yanacocha (Peru)', alike: 'orogenic porphyry carlin', clues: 'veins arcvolcanic clay silica gold silver', rest: 'breccia mercury banded' }),
		deposit('carlin', 'Carlin-type gold', 'crust', 'gold', '', {
			what: 'Gold too fine to see, spread through dirty limestone. The rock often looks like nothing much.',
			how: 'Warm, slightly acid water dissolved the lime out of silty limestone. Its gold and arsenic then went into tiny rims on pyrite, where the rock had iron.',
			size: 'About 5 Mt is typical. The giants are far larger.', grade: '1 to 10 g/t gold.',
			rocks: 'Silty, carbon-rich limestone and limy shale.', shape: 'Layers and lenses that follow beds out from steep faults, often under a tight cap.', alteration: 'Lime leached out, so the rock goes soft or sandy. Some of it turns to hard jasperoid (silica), and some to clay.',
			minerals: 'Pyrite, Arsenopyrite, Realgar, Orpiment, Stibnite, Quartz, Calcite, Barite',
			look: ['Limestone that doesn\u2019t fizz as it should', 'Sooty black pyrite, with orange realgar in cracks', 'Jasperoid along faults'],
			trap: 'You can\u2019t pan it, and you can\u2019t see it. Only an assay shows it.',
			survey: 'Arsenic, antimony, mercury and thallium, with hardly any silver or base metals. Gravity can find the leached rock.',
			places: 'Carlin and Cortez (Nevada). None has been mined in Canada, though similar gold is known in Yukon', alike: 'epithermal mvt', clues: 'limestone decalcified arsenic mercury gold', rest: 'blackshale disseminated clay silica' }),
		deposit('porphyry', 'Porphyry copper', 'magmatic', 'copper molybdenum', 'gold silver', {
			what: 'A huge body of low-grade ore: countless thin veinlets and specks in and around a small intrusion. Most of the world\u2019s copper comes from these.',
			how: 'A stock of magma rose high and froze its outside first. Water built up under the shell until it burst, shattering the rock. Copper came out in the cracks, over and over.',
			size: '50 to 1,000 Mt or more. Half of them pass about 240 Mt.', grade: '0.2 to 1% copper, with a middle value near 0.44%. Often 0.01 to 0.05% molybdenum.',
			rocks: 'Porphyry: big crystals in a fine-grained matrix. Diorite to granite, and whatever it pushed into.', shape: 'An upright cylinder or cap, hundreds of metres to a few kilometres across.', alteration: 'Potassic in the middle (dark mica, pink feldspar, magnetite), sericite and pyrite around and over it, clay at the top, and green chlorite and epidote farthest out.',
			minerals: 'Chalcopyrite, Bornite, Molybdenite, Pyrite, Magnetite, Biotite, Feldspar, Muscovite, Anhydrite',
			look: ['Stockwork: quartz veinlets crossing every which way', 'Fine-grained dark mica that replaced something else', 'Rust-stained hillsides from a wide halo of pyrite'],
			trap: 'The brightest rusty zone is the pyrite halo, which has little copper. The ore is inside it, or below.',
			survey: 'A ring of IP chargeability from the pyrite. Often a magnetic high in the middle. Copper and molybdenum, with zinc, lead and manganese outside.',
			places: 'Highland Valley, Gibraltar and Red Chris (British Columbia), Bingham Canyon (Utah), Chuquicamata (Chile)', alike: 'skarn epithermal iocg', clues: 'stockwork granite potassic copper molybdenum disseminated', rest: 'sericite arcvolcanic magnetite clay breccia' }),
		deposit('skarn', 'Skarn', 'magmatic', 'copper tungsten zinc', 'gold iron lead silver molybdenum', {
			what: 'Limestone cooked and replaced beside an intrusion, leaving a heavy rock full of garnet and pyroxene, with metal in it.',
			how: 'Magma heated limestone, and its water carried in silica, iron and metal. The lime reacted and turned to garnet first. As it cooled, wetter minerals and the ore came in.',
			size: 'Copper ones are often 1 to 20 Mt.', grade: 'Copper ones often hold 1 to 2% copper. Tungsten ones run 0.4 to 2% WO\u2083.',
			rocks: 'Limestone, dolomite or limy shale, touching granite to diorite.', shape: 'Ragged lenses along the contact, and along beds leading away from it.', alteration: 'Garnet closest to the intrusion, then pyroxene, then marble. Later epidote, amphibole and chlorite.',
			minerals: 'Garnet, Diopside, Wollastonite, Epidote, Magnetite, Chalcopyrite, Scheelite, Sphalerite, Calcite',
			look: ['Brown or green garnet rock beside marble', 'Ore where the garnet ends and the marble begins', 'Scheelite glows blue-white under a short-wave UV lamp'],
			trap: 'It stops as suddenly as it starts. Two holes 30 m apart can be all or nothing.',
			survey: 'Many are magnetic. Copper and gold are close in, with zinc, lead and silver farther out.',
			places: 'Cantung (Northwest Territories), Mactung (Yukon), Craigmont and Phoenix (British Columbia), Gasp\u00e9 (Quebec)', alike: 'porphyry mvt iocg', clues: 'limestone skarn granite copper tungsten magnetite', rest: 'zinc lead gold molybdenum' }),
		deposit('greisen', 'Tin and tungsten granite', 'magmatic', 'tin tungsten', 'molybdenum lithium tantalum', {
			what: 'Veins and altered rock at the top of a granite that came from melted sediments.',
			how: 'The last of the magma was rich in water, fluorine, tin and tungsten. The water collected under the roof, then ate into the granite and cracked its way out.',
			size: 'Vein ones: 1 to 5 Mt. Spread-out ones: 15 to 80 Mt or more.', grade: '0.85 to 1.4% tin in veins, and 0.2 to 0.3% where it\u2019s spread out.',
			rocks: 'Pale, evolved granite with white mica, and the shale or slate above it.', shape: 'Sheets of parallel veins, and altered caps on bumps in the granite\u2019s roof.', alteration: 'Greisen: feldspar turned into quartz, white mica, topaz and fluorite.',
			minerals: 'Cassiterite, Wolframite, Quartz, Muscovite, Topaz, Fluorite, Tourmaline, Molybdenite',
			look: ['Grey, sparkly rock of only quartz and mica, with no feldspar', 'Fluorite, topaz or tourmaline', 'High points on the granite\u2019s roof'],
			trap: 'Cassiterite looks like nothing special, and acids don\u2019t dissolve it. Ask for a fusion, or the assay will miss the tin.',
			survey: 'Tin, fluorine, lithium and rubidium are high in the granite itself. Gravity finds hidden granite, because it\u2019s light.',
			places: 'East Kemptville (Nova Scotia), Mount Pleasant (New Brunswick), Cornwall (England)', alike: 'pegmatite porphyry', clues: 'granite greisen tin tungsten fluorite', rest: 'veins molybdenum lithium tourmaline' }),
		deposit('iocg', 'Iron oxide copper-gold', 'magmatic', 'copper gold', 'iron uranium rareearths silver', {
			what: 'Copper and gold with a great deal of magnetite or hematite, and not much pyrite. Often in shattered rock.',
			how: 'Very salty, hot water moved along deep faults. Some came from magma and some from the basin above. It soaked the rock in iron, then left copper and gold where it mixed or cooled.',
			size: 'The big ones are hundreds of Mt. Olympic Dam is billions.', grade: 'Often 0.5 to 1.5% copper with under 1 g/t gold.',
			rocks: 'Almost anything old and faulted: granite, volcanics or sediments.', shape: 'Breccia pipes, and ragged bodies along faults.', alteration: 'Sodium (albite) deep and wide, then magnetite with dark mica or potassium feldspar, then hematite and sericite nearer the surface.',
			minerals: 'Magnetite, Hematite, Chalcopyrite, Bornite, Feldspar, Apatite, Actinolite, Fluorite',
			look: ['Breccia with an iron oxide cement', 'Red rock: feldspar stained with hematite', 'Copper sulphides with little or no pyrite'],
			trap: 'Most big iron-rich systems have no copper. The iron is only the footprint.',
			survey: 'Gravity and magnetic highs that don\u2019t quite line up. Uranium and light rare earths come along.',
			places: 'NICO and Sue-Dianne (Northwest Territories), Olympic Dam (Australia), Candelaria (Chile)', alike: 'porphyry skarn ironformation', clues: 'breccia magnetite hematite copper gold albite', rest: 'uranium rareearth potassic shear' }),
		deposit('vms', 'Volcanic massive sulphide', 'seafloor', 'copper zinc', 'lead silver gold', {
			what: 'A lens of solid sulphide that built up on the sea floor beside an underwater volcano, with a pipe of altered rock under it. Black smokers are making them today.',
			how: 'Seawater sank through hot volcanic rock and dissolved metals. It came back up a fault at about 350\u00b0, hit cold seawater, and dropped everything at once.',
			size: 'A typical one is a few Mt. The giants pass 100 Mt.', grade: 'The Abitibi average is about 1.5% copper and 3.4% zinc.',
			rocks: 'Underwater volcanics: pillow basalt and rhyolite, often with a thin layer of chert or mudstone on top.', shape: 'A lens lying along the layers, with a stringer zone below. Folding can stretch it into a long rod.', alteration: 'Chlorite in the pipe right underneath, with sericite around it. Sodium is stripped out of a much bigger area.',
			minerals: 'Pyrite, Pyrrhotite, Chalcopyrite, Sphalerite, Galena, Chlorite, Muscovite, Barite, Talc',
			look: ['Massive sulphide with sharp edges, along the layers', 'Black chlorite with stringers of chalcopyrite', 'Copper at the bottom and middle, and zinc at the top and edges'],
			trap: 'Plenty of massive sulphide is only pyrite. And they come in clusters, so finding one means looking for the next.',
			survey: 'A strong electromagnetic conductor, unless it\u2019s all zinc. Dense, so gravity sees it. Low sodium is the widest sign.',
			places: 'Flin Flon (Manitoba and Saskatchewan), McIlvenna Bay (Saskatchewan), Kidd Creek (Ontario), Bathurst (New Brunswick)', alike: 'sedex magmaticnickel', clues: 'massive seavolcanic chlorite copper zinc sericite', rest: 'lead silver barite stockwork greenstone' }),
		deposit('sedex', 'Sediment-hosted zinc-lead', 'seafloor', 'zinc lead', 'silver', {
			what: 'Thin, even layers of zinc and lead sulphide in black shale, often over a wide area. Geologists call it SEDEX, for sedimentary exhalative.',
			how: 'Salty brine warmed deep in a sinking basin, then rose up a fault to the sea floor. It settled in a low spot with no oxygen, and metal sulphides formed in the mud, layer by layer.',
			size: 'They average about 60 Mt.', grade: 'About 7% zinc, 4% lead and 48 g/t silver, on average.',
			rocks: 'Black shale, siltstone and chert.', shape: 'Wide, flat sheets parallel to bedding, thickest beside an old fault.', alteration: 'Often faint: silica, iron carbonate, or tourmaline under the ore.',
			minerals: 'Sphalerite, Galena, Pyrite, Pyrrhotite, Barite, Siderite, Quartz',
			look: ['Laminated sulphides that follow the bedding', 'Barite beds in shale', 'Slumps and broken beds beside an old fault'],
			trap: 'Honey-coloured or grey sphalerite in shale is easy to miss. Heft it: it\u2019s heavy.',
			survey: 'Zinc, lead and silver, with manganese and barium farther out. Gravity helps. Electromagnetics often sees only the graphite.',
			places: 'Sullivan (British Columbia), Faro and Howards Pass (Yukon), Red Dog (Alaska)', alike: 'vms mvt', clues: 'layers blackshale zinc lead barite', rest: 'silver massive tourmaline' }),
		deposit('mvt', 'Mississippi Valley zinc-lead', 'basin', 'zinc lead', 'silver', {
			what: 'Zinc and lead filling holes in dolomite, far from any volcano or intrusion.',
			how: 'Warm brine was pushed out of a deep basin, often by mountains rising at its edge. It flowed through old reefs and caves in limestone, met sulphur, and dropped its metal.',
			size: '1 to 10 Mt each, but often dozens together.', grade: '5 to 10% zinc and lead together.',
			rocks: 'Dolomite and limestone at the edge of a basin.', shape: 'Ragged pods in caves, collapse breccias and reefs.', alteration: 'Limestone turned to coarse, pearly dolomite. Little else.',
			minerals: 'Sphalerite, Galena, Marcasite, Pyrite, Dolomite, Calcite, Fluorite, Barite',
			look: ['Banded or crystal-lined holes in dolomite breccia', 'Pale yellow to brown sphalerite, low in iron', 'White, curved crystals of dolomite'],
			trap: 'There\u2019s hardly any halo, so a hole that misses by 20 m tells you nothing. Follow the breccia instead.',
			survey: 'Hard to see. Gravity and IP help when it\u2019s shallow. Zinc in soil, but very little silver or copper.',
			places: 'Pine Point (Northwest Territories), Polaris (Nunavut), Daniel\u2019s Harbour (Newfoundland)', alike: 'sedex skarn carlin', clues: 'limestone breccia zinc lead dolomite', rest: 'fluorite barite' }),
		deposit('redbed', 'Sediment-hosted copper', 'basin', 'copper', 'silver cobalt', {
			what: 'Copper specks spread through thin beds of shale or sandstone, right where red rock meets grey.',
			how: 'Salty water picked up copper from red, rusty sandstone. When it reached grey rock with carbon or pyrite in it, the copper came out as sulphide.',
			size: '5 to 500 Mt.', grade: '1 to 5% copper.',
			rocks: 'Grey shale, siltstone or sandstone over red beds, often with salt nearby.', shape: 'Thin and very wide, along bedding.', alteration: 'Hard to spot. The colour change from red to grey is the main sign.',
			minerals: 'Chalcocite, Bornite, Chalcopyrite, Pyrite, Copper, Malachite, Dolomite',
			look: ['The line where red beds turn grey', 'Zones in order: chalcocite, bornite, chalcopyrite, then pyrite', 'Green malachite stain along one bed'],
			trap: 'Fine chalcocite in grey rock looks like dirt. Scratch it: it\u2019s soft, grey and shiny.',
			survey: 'Copper and silver, sometimes with cobalt. IP can follow it.',
			places: 'Janice Lake (Saskatchewan), Redstone (Northwest Territories), the Central African Copperbelt, Kupferschiefer (Poland)', alike: 'rollfront sedex', clues: 'redbeds layers copper silver sandstone', rest: 'blackshale cobalt disseminated' }),
		deposit('unconformity', 'Unconformity uranium', 'basin', 'uranium', 'nickel cobalt', {
			what: 'The world\u2019s richest uranium, where old faults meet the base of the Athabasca sandstone, in Saskatchewan.',
			how: 'Water rich in oxygen carried uranium through the sandstone. It met water, gas or rock with none, along faults full of graphite. Uranium drops out the moment it loses its oxygen.',
			size: 'Small but dense: up to about 5 Mt of ore.', grade: 'Often 0.3 to 3% uranium. McArthur River and Cigar Lake are many times richer.',
			rocks: 'Flat sandstone on much older gneiss, with graphite-rich layers in it.', shape: 'A flattened cigar along the unconformity, or steep lenses in the basement below it.', alteration: 'Sandstone bleached and turned to clay (illite, chlorite, kaolinite), with boron as tourmaline. Quartz dissolved away in places, and hardened in others.',
			minerals: 'Uraninite, Coffinite, Graphite, Illite, Kaolinite, Chlorite, Nickeline, Hematite, Tourmaline',
			look: ['Bleached, clay-rich or crumbling sandstone', 'A fault with graphite that offsets the unconformity', 'Bright red, yellow and green clay around the ore'],
			trap: 'The richest ore can be only metres across, 500 m down. A near miss shows up in the clay and boron, not in the uranium.',
			survey: 'Electromagnetics follows the graphite. Resistivity finds the clay. In sandstone: boron, uranium, nickel, cobalt, arsenic and lead.',
			places: 'McArthur River, Cigar Lake, Key Lake and Rabbit Lake (Saskatchewan), Ranger (Australia)', alike: 'veinuranium rollfront', clues: 'unconformity uranium graphite clay sandstone', rest: 'nickel arsenic hematite chlorite gneiss tourmaline' }),
		deposit('veinuranium', 'Vein uranium', 'crust', 'uranium', '', {
			what: 'Pitchblende in cracks and shattered rock along major faults. These were the mines that built Uranium City.',
			how: 'Hot water moved uranium out of granite and gneiss and into breaks along big faults, and left it with hematite, chlorite and carbonate.',
			size: 'The biggest at Beaverlodge reached about 13 Mt.', grade: '0.08 to 0.5% uranium.',
			rocks: 'Sheared and shattered gneiss, granite, quartzite and argillite.', shape: 'Veins, and lenses of shattered rock along faults.', alteration: 'Red: hematite stains the feldspar. Also chlorite, carbonate and albite.',
			minerals: 'Uraninite, Hematite, Chlorite, Calcite, Quartz, Plagioclase',
			look: ['Brick-red rock beside a big fault', 'Black, heavy, grape-like pitchblende', 'A Geiger counter that jumps'],
			trap: 'Potassium feldspar and thorium also set off a Geiger counter. Use a spectrometer that tells them apart.',
			survey: 'Radiometrics if it\u2019s at the surface, because even a metre of cover hides it. Radon in soil can help.',
			places: 'Beaverlodge and Gunnar (Saskatchewan), Port Radium (Northwest Territories)', alike: 'unconformity silvercobalt', clues: 'uranium veins hematite shear gneiss', rest: 'carbonate chlorite albite breccia granite' }),
		deposit('rollfront', 'Sandstone uranium', 'basin', 'uranium', '', {
			what: 'A curved front of uranium in sandstone, marking how far rusty groundwater got.',
			how: 'Rainwater with oxygen in it leached uranium out of ash or granite and carried it down through sandstone. Where plant bits or pyrite used up the oxygen, the uranium stuck.',
			size: 'Usually 1,000 to 30,000 tonnes of uranium.', grade: '0.1 to 0.2% uranium.',
			rocks: 'River sandstone between layers of mudstone, with plant scraps in it.', shape: 'A C-shaped roll, seen end-on. From above, a long, winding ribbon.', alteration: 'Yellow and red (rusted) behind the front, and grey ahead of it.',
			minerals: 'Uraninite, Coffinite, Pyrite, Carnotite, Autunite',
			look: ['The change from rusty to grey sandstone', 'Carbon and pyrite in the grey rock', 'Mudstone above and below, to hold the water in'],
			trap: 'The gamma log can mislead you: its glow comes from radium, which can move away from the uranium.',
			survey: 'Gamma logs in drill holes. The rusty-to-grey line is the map.',
			places: 'Blizzard (British Columbia), Wyoming, and South Kazakhstan. Often mined by pumping water through it', alike: 'unconformity redbed', clues: 'sandstone uranium redbeds rollshape', rest: 'disseminated layers' }),
		deposit('magmaticnickel', 'Magmatic nickel-copper', 'melt', 'nickel copper', 'cobalt platinum', {
			what: 'Heavy sulphide that sank to the bottom of a magma very rich in magnesium and iron.',
			how: 'Hot magma ate into rock with sulphur in it. Like oil in water, droplets of liquid sulphide formed. They soaked up the nickel, copper and platinum, and sank into low spots.',
			size: 'Lava-type ones are often 1 to 5 Mt each. Sudbury holds about 700 Mt.', grade: '1 to 5% nickel in komatiite lava, and 0.6 to 1.6% in gabbro.',
			rocks: 'Komatiite, peridotite, gabbro and norite.', shape: 'Pools in hollows at the base, with speckled ore above. Later squeezing can smear it along faults.', alteration: 'The ultramafic rock turns to serpentine or talc. That\u2019s not from the ore.',
			minerals: 'Pyrrhotite, Pentlandite, Chalcopyrite, Magnetite, Olivine, Orthopyroxene, Serpentine',
			look: ['Bronze pyrrhotite with chalcopyrite, at the bottom contact', 'Net texture: sulphide filling between olivine crystals', 'Hollows in the footwall, and sulphur-rich rock nearby'],
			trap: 'Fresh olivine holds up to 0.3% nickel that nobody can recover. Check that the nickel is in sulphide.',
			survey: 'Strong electromagnetic conductor, often magnetic. Nickel, copper and platinum metals together.',
			places: 'Sudbury (Ontario), Thompson (Manitoba), Voisey\u2019s Bay (Labrador), Raglan (Quebec), Rottenstone (Saskatchewan)', alike: 'vms layered', clues: 'ultramafic massive nickel copper gabbro', rest: 'platinum cobalt magnetite disseminated greenstone' }),
		deposit('layered', 'Layered platinum and chromium', 'melt', 'platinum chromium', 'nickel copper', {
			what: 'Thin layers of chromite or platinum-bearing rock in a huge, layered intrusion. They can run for tens of kilometres.',
			how: 'A big pool of magma froze slowly, and crystals settled in layers. When new magma came in and mixed, chromite or a mist of sulphide rained down, and swept up the platinum.',
			size: 'Enormous sideways, but the layers are often only about a metre thick.', grade: 'A few g/t of platinum metals, and up to about 20 in the best. Chromite layers can pass 40% Cr\u2082O\u2083.',
			rocks: 'Layers of peridotite, pyroxenite, norite and anorthosite.', shape: 'Thin sheets, parallel to the layering.', alteration: 'Little that matters.',
			minerals: 'Chromite, Orthopyroxene, Olivine, Plagioclase, Pyrrhotite, Pentlandite, Chalcopyrite',
			look: ['Black, heavy chromite seams', 'A change in the layering, where new magma came in', 'A light dusting of sulphide in a coarse layer'],
			trap: 'Platinum ore can look like ordinary gabbro. You have to assay the right metre.',
			survey: 'Platinum and palladium, with chromium. The sulphide is too sparse for electromagnetics.',
			places: 'Lac des Iles and the Ring of Fire (Ontario), Bird River (Manitoba), Stillwater (Montana), Bushveld (South Africa)', alike: 'magmaticnickel titanium', clues: 'layers ultramafic gabbro platinum chromite', rest: 'nickel copper disseminated' }),
		deposit('titanium', 'Titanium and iron in anorthosite', 'melt', 'titanium', 'iron vanadium', {
			what: 'Heavy, black ilmenite in pale anorthosite or gabbro.',
			how: 'As a feldspar-rich magma froze, the melt left over got richer in iron and titanium, until it sank, pooled or squeezed into cracks.',
			size: '1 to 300 Mt.', grade: '10 to 45% TiO\u2082, with 32 to 45% iron.',
			rocks: 'Anorthosite: rock that\u2019s nearly all plagioclase. Also gabbro.', shape: 'Lenses, dykes and sheets with sharp edges.', alteration: 'None that matters.',
			minerals: 'Ilmenite, Hematite, Magnetite, Plagioclase, Rutile, Apatite',
			look: ['Black, heavy rock against pale grey anorthosite', 'Ilmenite: black, with a black to brown powder', 'Little or no pull on a magnet, unless it holds magnetite'],
			trap: 'Magnetite with titanium locked inside it is much harder to use than plain ilmenite.',
			survey: 'Very dense, so gravity finds it. Ilmenite can make a magnetic low.',
			places: 'Lac Allard and Saint-Urbain (Quebec), Tahawus (New York)', alike: 'layered ironformation', clues: 'anorthosite titanium massive gabbro', rest: 'magnetite layers' }),
		deposit('pegmatite', 'Lithium pegmatite', 'melt', 'lithium tantalum', 'tin rareearths', {
			what: 'A dyke of giant crystals, the very last of a granite to freeze. Some hold lithium, cesium and tantalum.',
			how: 'As granite froze, whatever didn\u2019t fit in its crystals built up in the last few percent of melt. That runny, watery liquid escaped into cracks and grew huge crystals.',
			size: 'Half pass about 21 Mt.', grade: 'About 1.1% Li\u2082O is the middle of the pack.',
			rocks: 'Dykes in schist, basalt or gabbro, up to about 10 km from the granite they came from.', shape: 'Sheets and lenses, in swarms. Many are zoned from the edge in.', alteration: 'A thin rim of dark mica or tourmaline in the rock beside it.',
			minerals: 'Spodumene, Lepidolite, Feldspar, Plagioclase, Quartz, Muscovite, Beryl, Tourmaline, Columbite',
			look: ['Long, pale green or white blades of spodumene', 'Pink, blue or green tourmaline, or purple mica', 'The dykes farthest from the granite: those are the ones with lithium'],
			trap: 'Spodumene looks like feldspar. It\u2019s heavier, splits into splinters, and has grooves along its length. Most pegmatites have none.',
			survey: 'Geophysics hardly sees it. Lithium, cesium and rubidium soak into the rock around it.',
			places: 'Tanco (Manitoba), James Bay (Quebec), Greenbushes (Australia)', alike: 'greisen', clues: 'pegmatite lithium granite tantalum', rest: 'tin tourmaline greenstone' }),
		deposit('carbonatite', 'Carbonatite rare earths and niobium', 'melt', 'niobium rareearths', 'phosphate iron copper', {
			what: 'An intrusion made of carbonate instead of silicate. It looks like marble, but it came up as magma.',
			how: 'A little melting, deep in the mantle, gave a melt full of carbon dioxide and rare elements. It rose fast along deep cracks in old continents.',
			size: 'Quebec\u2019s two niobium mines had about 26 and 39 Mt when they were measured in the 1980s.', grade: '0.4 to 0.7% Nb\u2082O\u2085 in those. Rare earth ones run from 1 to about 8%.',
			rocks: 'Calcite or dolomite carbonatite, with syenite and other rock low in silica.', shape: 'Round or oval in map view, with rings and curved lenses.', alteration: 'Fenite: the rock around it soaked in sodium and potassium, and lost its quartz.',
			minerals: 'Calcite, Dolomite, Apatite, Magnetite, Phlogopite, Monazite, Barite, Fluorite, Columbite',
			look: ['\u201cMarble\u201d with apatite, magnetite and dark mica in it', 'A round magnetic target', 'Deep weathering on top, which can make the ore richer'],
			trap: 'It fizzes and looks like marble. High niobium, strontium and light rare earths prove that it isn\u2019t.',
			survey: 'A round magnetic and radiometric high. Niobium, light rare earths, thorium, phosphorus, barium and strontium.',
			places: 'Niobec at Saint-Honor\u00e9 and Oka (Quebec), Mountain Pass (California), Bayan Obo (China)', alike: 'kimberlite iocg', clues: 'carbonatite rareearth pipe magnetite', rest: 'fluorite barite phosphate' }),
		deposit('kimberlite', 'Kimberlite diamonds', 'melt', 'diamonds', '', {
			what: 'A carrot-shaped pipe of rock blasted up from 150 km down or more. A few of them picked up diamonds on the way.',
			how: 'Diamonds grew long before, under thick, old, cold continent. A gassy melt tore through that layer and reached the surface in hours to days, too fast for them to turn to graphite.',
			size: 'Most pipes are a few hectares. Some in Saskatchewan are far wider, like shallow bowls.', grade: 'Counted in carats per hundred tonnes. From under 10 to over 100, and the price per carat matters as much.',
			rocks: 'Kimberlite: crumbly, blue-green, full of olivine and bits of other rock.', shape: 'Steep pipes, dykes and sills. At Fort \u00e0 la Corne, broad craters.', alteration: 'Olivine turns to serpentine. Clay on top.',
			minerals: 'Diamond, Olivine, Phlogopite, Garnet, Ilmenite, Chromite, Diopside, Serpentine',
			look: ['Purple garnet, bright green diopside and black ilmenite in till: they lead back to it', 'Rounded olivine in a fine, dark matrix', 'Clusters: where there\u2019s one, there are usually more'],
			trap: 'Most kimberlites have no diamonds worth mining. The chemistry of the garnets hints at which ones do.',
			survey: 'Round magnetic highs or lows, and conductive clay. Indicator minerals in till, followed up-ice.',
			places: 'Fort \u00e0 la Corne (Saskatchewan), Ekati and Diavik (Northwest Territories), Victor (Ontario)', alike: 'carbonatite', clues: 'pipe diamond ultramafic indicator', rest: 'chromite rareearth magnetite breccia' }),
		deposit('ironformation', 'Iron formation', 'surface', 'iron', '', {
			what: 'Old sea-floor beds of iron oxide and chert, striped red, grey and black.',
			how: 'Early oceans had no oxygen, so they were full of dissolved iron. When oxygen showed up, the iron rusted and settled out. Later weathering washed out the silica in places and left rich ore.',
			size: 'Up to billions of tonnes.', grade: 'About 30% iron as it formed, and 50 to 60% or more where it was enriched.',
			rocks: 'Banded chert with magnetite or hematite, older than about 1.8 billion years.', shape: 'Beds 30 to 150 m thick, and thicker where they\u2019re folded over.', alteration: 'Enriched parts are soft or hard hematite, with the silica gone.',
			minerals: 'Magnetite, Hematite, Quartz, Goethite, Siderite',
			look: ['Stripes of chert and iron oxide', 'Places where it\u2019s folded and doubled up', 'Coarse grains, which are easier to separate'],
			trap: 'Grade isn\u2019t everything. Fine grains, or iron locked in silicates, can sink it.',
			survey: 'The strongest magnetic highs there are. It can also host gold, so assay it.',
			places: 'Labrador City and Mont-Wright (Labrador and Quebec), Hamersley (Australia), Choiceland (Saskatchewan, buried and never mined)', alike: 'iocg titanium', clues: 'ironformation magnetite hematite layers', rest: 'greenstone quartz' }),
		deposit('silverlead', 'Silver-lead-zinc veins', 'magmatic', 'silver lead zinc', 'gold copper', {
			what: 'Narrow veins of galena and sphalerite with a lot of silver, usually within a few kilometres of a granite.',
			how: 'Warm, salty water moved out through faults in sediments. Silver, lead and zinc came out in the cooler rock, with iron carbonate.',
			size: 'Small: about 0.1 Mt a vein, up to 2 Mt.', grade: 'Typically 300 to 900 g/t silver, 4 to 8% lead and 2 to 4% zinc.',
			rocks: 'Quartzite, siltstone, shale or limestone, near felsic intrusions.', shape: 'Steep, narrow veins in sets. One direction usually has the ore.', alteration: 'Narrow: sericite, iron carbonate and some silica.',
			minerals: 'Galena, Sphalerite, Tennantite, Acanthite, Silver, Siderite, Quartz, Pyrite',
			look: ['Galena with grey tetrahedrite: that\u2019s where the silver is', 'Brown-weathering siderite in the vein', 'Stiff rock like quartzite, which breaks open cleanly'],
			trap: 'Galena alone doesn\u2019t mean silver. Assay it.',
			survey: 'Silver, lead, zinc, antimony and manganese in soil. Good conductors only where galena is solid.',
			places: 'Keno Hill (Yukon), Slocan (British Columbia), Coeur d\u2019Alene (Idaho)', alike: 'epithermal mvt silvercobalt', clues: 'veins silver lead zinc siderite', rest: 'sericite granite blackshale' }),
		deposit('silvercobalt', 'Silver-cobalt veins', 'crust', 'silver cobalt', 'nickel uranium', {
			what: 'Small, wildly rich veins of native silver with cobalt and nickel arsenides. They gave the town of Cobalt, Ontario, its name.',
			how: 'Salty water moved through cracks near thick sheets of diabase. Arsenides came out first, then silver, when the water met rock that changed its chemistry.',
			size: 'Tiny: often under half a million tonnes.', grade: 'About 1,000 to 2,000 g/t silver mined at Great Bear Lake, and over 10,000 in the richest veins at Cobalt.',
			rocks: 'Old sediments and volcanics, close to a diabase sheet and an unconformity.', shape: 'Steep carbonate veins, centimetres to decimetres wide.', alteration: 'Narrow rims of chlorite, albite and carbonate.',
			minerals: 'Silver, Cobaltite, Nickeline, Acanthite, Erythrite, Annabergite, Calcite, Dolomite, Uraninite',
			look: ['Pink cobalt bloom (erythrite) on weathered rock', 'Carbonate veins within about 200 m of the diabase', 'Silver wires and plates, tarnished black'],
			trap: 'The rich part of a vein can stop within a metre. Arsenic makes the dust and the waste dangerous.',
			survey: 'Cobalt, nickel, arsenic, silver and bismuth. The veins are too thin for most geophysics.',
			places: 'Cobalt and Gowganda (Ontario), Echo Bay and Terra on Great Bear Lake (Northwest Territories)', alike: 'silverlead veinuranium', clues: 'veins silver cobalt nickel arsenic diabase', rest: 'carbonate uranium albite unconformity' }),
		deposit('laterite', 'Laterite: nickel and bauxite', 'surface', 'nickel aluminum', 'cobalt iron', {
			what: 'What\u2019s left after rock rots for millions of years in a hot, wet place. Over ultramafic rock it\u2019s nickel ore, and over granite or clay it\u2019s bauxite, the ore of aluminum.',
			how: 'Warm rain washed out silica, magnesium and lime. Iron and aluminum stayed on top. Nickel moved down a little and stopped near the bottom of the rotted rock.',
			size: 'Tens to hundreds of Mt.', grade: 'Nickel: about 1 to 2%. Bauxite: about 35 to 55% Al\u2082O\u2083.',
			rocks: 'Rotted peridotite for nickel. For bauxite, almost anything with aluminum in it.', shape: 'A blanket that follows the land, a few metres to tens of metres thick.', alteration: 'The whole thing is weathering: an iron cap, then clay, then rotten rock.',
			minerals: 'Goethite, Gibbsite, Hematite, Kaolinite, Serpentine, Smectite',
			look: ['Red soil with pea-like lumps', 'Apple-green nickel stain near the bottom', 'Flat, old land that ice never scraped'],
			trap: 'Ice sheets scraped Canada clean, so there\u2019s little here. Water in the ore can be a third of its weight.',
			survey: 'Ground-penetrating radar and shallow drilling. Nickel, cobalt and chromium, or aluminum.',
			places: 'New Caledonia, Indonesia, Weipa (Australia), Jamaica. None of size in Canada', alike: 'magmaticnickel', clues: 'weathered nickel aluminum ultramafic', rest: 'hematite cobalt clay' }),
		deposit('placer', 'Placers, old and new', 'surface', 'gold', 'uranium diamonds tin titanium platinum', {
			what: 'Heavy minerals sorted by running water. Young ones are gravel, and the oldest are now hard conglomerate.',
			how: 'Weathering set the grains free. Water carried off the light ones and left the heavy ones in riffles, behind boulders and on bedrock.',
			size: 'Creeks are small. Old ones like Elliot Lake and the Witwatersrand are huge.', grade: 'Gravel can pay at well under 1 g/t. Elliot Lake averaged about 0.09% uranium.',
			rocks: 'Gravel and sand. For the old ones, quartz-pebble conglomerate with pyrite, from before the air had oxygen.', shape: 'Ribbons along channels and beaches, richest at the bottom.', alteration: 'None in young ones.',
			minerals: 'Gold, Magnetite, Ilmenite, Garnet, Zircon, Cassiterite, Monazite, Uraninite',
			look: ['Black sand in the pan', 'Cracks in the bedrock under the gravel', 'Rough gold means the source is close. Smooth gold has travelled'],
			trap: 'Good colour in a pan is a few milligrams. Measure the volume, or you\u2019ll fool yourself.',
			survey: 'Magnetics finds black sand. Seismic and radar find old channels.',
			places: 'Klondike (Yukon), Cariboo and Atlin (British Columbia), Elliot Lake (Ontario), Witwatersrand (South Africa)', alike: 'orogenic rollfront', clues: 'gravel gold heavysand', rest: 'uranium tin titanium diamond platinum' }),
		deposit('potash', 'Potash and salt', 'surface', 'potash', 'salt', {
			what: 'Thick beds of potassium salt left when a sea dried up. Saskatchewan\u2019s lie about 1 km down, and deeper to the south.',
			how: 'About 390 million years ago, a shallow sea was cut off and evaporated. Gypsum came out first, then halite, then the potassium salts, once nearly all the water was gone.',
			size: 'Billions of tonnes.', grade: '15 to 30% K\u2082O, which is about 25 to 45% sylvite.',
			rocks: 'Halite, with clay seams, under limestone and shale.', shape: 'Flat beds a few metres thick, over thousands of square kilometres.', alteration: 'Where water got in, the potash dissolves and leaves plain salt, or a hole.',
			minerals: 'Sylvite, Halite, Carnallite, Gypsum, Anhydrite, Dolomite, Hematite',
			look: ['Red-rimmed, cloudy sylvite with clear or grey halite', 'A bitter, sharp taste. Halite is only salty', 'Carnallite, which goes wet in damp air'],
			trap: 'Water is the enemy. A collapse, a reef below or a missed old well can flood a mine.',
			survey: 'Seismic finds collapses. In wells, the gamma log shows it, because potassium is slightly radioactive.',
			places: 'Esterhazy, Rocanville, Lanigan, Vanscoy and Belle Plaine (Saskatchewan), Perm (Russia)', alike: 'brine', clues: 'salt potash layers', rest: 'redbeds clay' }),
		deposit('brine', 'Lithium brine', 'basin', 'lithium', 'potash', {
			what: 'Salty water with lithium dissolved in it, pumped from under a desert salt flat or from old oilfield rock.',
			how: 'Water leached lithium from volcanic rock or ash. It then got stronger as it evaporated, or sat deep in porous rock for a very long time.',
			size: 'Measured by volume, and by how fast a well can flow.', grade: 'In milligrams per litre. Salt flats often hold several hundred or more, and oilfield brines nearer 100.',
			rocks: 'Salt-flat sediments, or porous dolomite like the Duperow under southern Saskatchewan.', shape: 'It fills the pores of a layer, like oil or groundwater does.', alteration: 'None that matters.',
			minerals: 'Halite, Gypsum, Dolomite, Sylvite',
			look: ['Old water analyses from oil wells', 'Thick, porous rock that flows well', 'Low magnesium, which makes it easier to process'],
			trap: 'Grade is half the story. If the rock won\u2019t flow, or there\u2019s nowhere to put the water back, it\u2019s nothing.',
			survey: 'Well logs, pump tests and water samples. Resistivity finds the brine.',
			places: 'The Duperow around Estevan (Saskatchewan), the Leduc (Alberta), Atacama (Chile)', alike: 'potash pegmatite', clues: 'brine lithium salt', rest: 'potash dolomite' }),
	];

	// ── What they're mined for ──
	// crust: how much is in ordinary upper crust, in ppm. sold: [unit, how many in a tonne]
	const LB = ['lb', 2204.6226], OZ = ['oz', 32150.7466], T = ['t', 1];
	const commodity = (id, name, symbol, crust, sold, minerals, uses, note) => ({ id, name, symbol, crust, sold, minerals: minerals.split(', '), uses, note });
	const COMMODITIES = [
		commodity('gold', 'Gold', 'Au', 0.0015, OZ, 'Gold', 'Jewellery, savings and electronics.', 'Priced by the troy ounce, which is 31.1 g. One gram in a tonne is worth mining, because so little is needed.'),
		commodity('silver', 'Silver', 'Ag', 0.053, OZ, 'Acanthite, Tennantite, Galena, Silver', 'Solar panels, electronics, silverware and coins.', 'Most of it comes from mines that are really after lead, zinc, copper or gold.'),
		commodity('copper', 'Copper', 'Cu', 28, LB, 'Chalcopyrite, Bornite, Chalcocite, Malachite', 'Wiring, motors and pipes.', 'Near the surface it rusts into green minerals, and can be carried down and re-laid as a rich blanket.'),
		commodity('zinc', 'Zinc', 'Zn', 67, LB, 'Sphalerite, Smithsonite, Hemimorphite', 'Keeping steel from rusting, and brass.', 'Sphalerite can be black, brown, yellow or clear. The powder smells of rotten eggs in acid.'),
		commodity('lead', 'Lead', 'Pb', 17, LB, 'Galena, Cerussite, Anglesite', 'Car batteries.', 'It nearly always comes with zinc, and often with silver.'),
		commodity('nickel', 'Nickel', 'Ni', 47, LB, 'Pentlandite, Nickeline, Goethite', 'Stainless steel and batteries.', 'Half the battle is how it\u2019s held. Nickel in sulphide floats easily, and nickel in olivine is lost.'),
		commodity('cobalt', 'Cobalt', 'Co', 17.3, LB, 'Cobaltite, Erythrite, Pentlandite', 'Batteries, and alloys for jet engines.', 'Hardly ever mined for itself. It comes along with nickel or copper.'),
		commodity('platinum', 'Platinum metals', 'Pt, Pd', 0.001, OZ, 'Pentlandite, Chromite, Pyrrhotite', 'Catalytic converters, and chemistry.', 'Platinum and palladium are usually added together. Their own minerals are too small to see.'),
		commodity('uranium', 'Uranium', 'U', 2.7, LB, 'Uraninite, Coffinite, Autunite, Carnotite', 'Nuclear power.', 'Sold by the pound of U\u2083O\u2088, which is 85% uranium. Check which one a grade is in.'),
		commodity('lithium', 'Lithium', 'Li', 24, T, 'Spodumene, Lepidolite', 'Batteries.', 'Reported three ways: Li, Li\u2082O (\u00d7 2.15) or lithium carbonate (\u00d7 5.32).'),
		commodity('rareearths', 'Rare earths', 'REE', 170, T, 'Monazite, Apatite, Zircon', 'Strong magnets for motors, and phosphors.', 'Not that rare, only spread thin. What counts is how much neodymium, praseodymium, dysprosium and terbium there is.'),
		commodity('niobium', 'Niobium', 'Nb', 12, T, 'Columbite', 'A pinch makes steel stronger.', 'The main ore mineral, pyrochlore, comes from carbonatite.'),
		commodity('tantalum', 'Tantalum', 'Ta', 0.9, LB, 'Columbite', 'Tiny capacitors in phones.', 'It swaps places with niobium in columbite-tantalite, also called coltan.'),
		commodity('tin', 'Tin', 'Sn', 2.1, LB, 'Cassiterite', 'Solder and plating.', 'Cassiterite is tough and heavy, so it collects in placers too.'),
		commodity('tungsten', 'Tungsten', 'W', 1.9, T, 'Scheelite, Wolframite', 'Drill bits and cutting tools.', 'Scheelite glows blue-white under short-wave UV. Take a lamp to the core shack.'),
		commodity('molybdenum', 'Molybdenum', 'Mo', 1.1, LB, 'Molybdenite', 'Hard steel, and grease.', 'Often the extra that makes a porphyry copper mine pay.'),
		commodity('iron', 'Iron', 'Fe', 39200, T, 'Magnetite, Hematite, Goethite, Siderite', 'Steel.', 'Cheap by the tonne, so it needs a railway and a port more than a high grade.'),
		commodity('aluminum', 'Aluminum', 'Al', 81500, T, 'Gibbsite', 'Cars, planes, cans and power lines.', 'It\u2019s in nearly every rock. Only bauxite gives it up cheaply. Canada smelts a lot of it, but mines none.'),
		commodity('chromium', 'Chromium', 'Cr', 92, T, 'Chromite', 'What makes stainless steel stainless.', 'The ratio of chromium to iron matters as much as the grade.'),
		commodity('titanium', 'Titanium', 'Ti', 3840, T, 'Ilmenite, Rutile', 'White paint, mostly. Also planes and joints.', 'Comes from hard rock in Quebec, and from beach sand elsewhere.'),
		commodity('potash', 'Potash', 'K', 23200, T, 'Sylvite, Carnallite', 'Fertilizer.', 'Written as K\u2082O, though there isn\u2019t any in it. Pure sylvite is 63% K\u2082O.'),
		commodity('diamonds', 'Diamonds', 'C', null, null, 'Diamond', 'Jewellery, and cutting tools.', 'Sold by the carat: a fifth of a gram. A few big stones can carry a mine.'),
	];
	// Named, but with no page of their own
	const OTHERS = { vanadium: 'Vanadium', phosphate: 'Phosphate', salt: 'Salt' };

	// ── Clues: what you can see, and the words for it ──
	const CLUES = [
		{ title: 'The rock', clues: [['greenstone', 'Old greenstone'], ['seavolcanic', 'Underwater volcanics'], ['arcvolcanic', 'Andesite or rhyolite on land'], ['granite', 'Granite or porphyry'], ['pegmatite', 'Giant crystals'], ['gabbro', 'Gabbro or norite'], ['ultramafic', 'Ultramafic rock'], ['anorthosite', 'Anorthosite'], ['diabase', 'Diabase sheets'], ['carbonatite', 'Carbonate that came up as magma'], ['gneiss', 'Gneiss or schist'], ['limestone', 'Limestone or dolomite'], ['blackshale', 'Black shale'], ['sandstone', 'Sandstone'], ['redbeds', 'Red beds turning grey'], ['ironformation', 'Striped iron formation'], ['salt', 'Salt'], ['gravel', 'Gravel or conglomerate'], ['weathered', 'Deeply rotted rock']] },
		{ title: 'The shape', clues: [['veins', 'Veins'], ['stockwork', 'Veinlets in every direction'], ['disseminated', 'Specks all through it'], ['massive', 'Solid sulphide or oxide'], ['layers', 'Along the layers'], ['breccia', 'Broken rock, cemented'], ['pipe', 'A round pipe'], ['shear', 'Along a big fault'], ['unconformity', 'At an unconformity'], ['rollshape', 'A curved front'], ['banded', 'Banded or lacy quartz'], ['brine', 'Salty water, not rock']] },
		{ title: 'What changed', clues: [['sericite', 'Sericite'], ['chlorite', 'Chlorite'], ['carbonate', 'Iron carbonate'], ['potassic', 'Dark mica or pink feldspar'], ['clay', 'Clay'], ['silica', 'Silica, solid or spongy'], ['skarn', 'Garnet and pyroxene'], ['greisen', 'Quartz and mica, no feldspar'], ['albite', 'Albite'], ['dolomite', 'Coarse dolomite'], ['decalcified', 'Lime leached out']] },
		{ title: 'What\u2019s in it', clues: [['gold', 'Gold'], ['silver', 'Silver'], ['copper', 'Copper'], ['zinc', 'Zinc'], ['lead', 'Lead'], ['nickel', 'Nickel'], ['cobalt', 'Cobalt'], ['molybdenum', 'Molybdenum'], ['arsenic', 'Arsenic'], ['mercury', 'Mercury or antimony'], ['uranium', 'Uranium'], ['tin', 'Tin'], ['tungsten', 'Tungsten'], ['lithium', 'Lithium'], ['tantalum', 'Tantalum'], ['rareearth', 'Rare earths or niobium'], ['platinum', 'Platinum metals'], ['chromite', 'Chromite'], ['titanium', 'Titanium'], ['aluminum', 'Aluminum hydroxides'], ['magnetite', 'Magnetite'], ['hematite', 'Hematite'], ['graphite', 'Graphite'], ['barite', 'Barite'], ['fluorite', 'Fluorite or topaz'], ['tourmaline', 'Tourmaline'], ['siderite', 'Siderite'], ['quartz', 'Chert'], ['phosphate', 'Apatite'], ['potash', 'Potassium salt'], ['diamond', 'Diamonds'], ['indicator', 'Purple garnet, green diopside'], ['heavysand', 'Black sand']] },
	];
	const nameOfClue = Object.fromEntries(CLUES.flatMap(({ clues }) => clues));

	const find = id => DEPOSITS.find(one => one.id === id), commodityOf = id => COMMODITIES.find(one => one.id === id);
	const nameOf = id => commodityOf(id)?.name ?? OTHERS[id];
	const sourcesOf = id => ({ main: DEPOSITS.filter(({ main }) => main.includes(id)), also: DEPOSITS.filter(({ also }) => also.includes(id)) });
	// Best first. A strong clue counts 2 and a possible one 1. A clue that doesn't fit takes 1.5 off
	function match(picked) {
		return DEPOSITS.map(deposit => {
			const fits = picked.filter(clue => deposit.clues.includes(clue)), can = picked.filter(clue => deposit.rest.includes(clue)), not = picked.filter(clue => !deposit.clues.includes(clue) && !deposit.rest.includes(clue));
			return { deposit, fits, can, not, score: fits.length * 2 + can.length - not.length * 1.5 };
		}).filter(({ fits, can }) => fits.length + can.length).sort((a, b) => b.score - a.score || (a.deposit.name < b.deposit.name ? -1 : 1));
	}
	// Strong clues one has that the other can't show
	const apart = (one, other) => one.clues.filter(clue => !other.clues.includes(clue) && !other.rest.includes(clue));

	return { FAMILIES, DEPOSITS, COMMODITIES, CLUES, nameOfClue, find, commodityOf, nameOf, sourcesOf, match, apart };
})();
