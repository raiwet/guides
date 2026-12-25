// More of what the Deposit Guide looks up: the kinds within a kind, alteration, textures, what's found near what,
// typical sizes as numbers, Saskatchewan, and the words. Nothing here touches the page. Where it comes from is in about/deposit.md
const Facts = (function () {
	// The kinds within a kind. clue is how you'd know it
	const KINDS = [
		{ id: 'porphyry', name: 'Porphyries', deposit: 'porphyry', ask: 'What’s the magma, and what comes with the copper?', kinds: [
			{ name: 'Copper-molybdenum', what: 'granodiorite to granite, on thick crust', clue: 'Molybdenite in the veins, and a wide sericite and pyrite ring', where: 'Highland Valley and Gibraltar (British Columbia)' },
			{ name: 'Copper-gold', what: 'diorite, on thin crust', clue: 'A lot of magnetite, and gold with bornite', where: 'Grasberg (Indonesia)' },
			{ name: 'Alkalic copper-gold', what: 'syenite and monzonite, short of quartz', clue: 'Hardly any quartz veins, sericite or pyrite ring. Small, but often rich', where: 'Mount Polley, Galore Creek and Mount Milligan (British Columbia)' },
			{ name: 'Molybdenum, high fluorine', what: 'very evolved granite, where a continent was stretching', clue: 'Topaz and fluorite, with no copper', where: 'Climax and Henderson (Colorado)' },
			{ name: 'Molybdenum, low fluorine', what: 'ordinary granite above a sinking plate', clue: 'Low grade: about 0.07% molybdenum at Endako. No topaz', where: 'Endako and Kitsault (British Columbia)' } ] },
		{ id: 'vms', name: 'Volcanic massive sulphides', deposit: 'vms', ask: 'What rock is around it: basalt, rhyolite or mud?', kinds: [
			{ name: 'Mafic', what: 'nearly all pillow basalt, from old ocean floor', clue: 'Copper, little lead, and no rhyolite in sight', where: 'Cyprus, and Tilt Cove (Newfoundland)' },
			{ name: 'Bimodal-mafic', what: 'mostly basalt, with some rhyolite', clue: 'Copper and zinc, with the ore beside the rhyolite', where: 'Flin Flon (Manitoba), Noranda and Kidd Creek (Ontario and Quebec)' },
			{ name: 'Mafic with mud', what: 'basalt sills in mudstone and sandstone', clue: 'Wide, thin sheets with copper and cobalt', where: 'Windy Craggy (British Columbia), Besshi (Japan)' },
			{ name: 'Bimodal-felsic', what: 'mostly rhyolite, with some basalt', clue: 'Zinc and lead, silver, gold and barite', where: 'Myra Falls (British Columbia), Kuroko (Japan)' },
			{ name: 'Felsic with mud', what: 'rhyolite in thick piles of mudstone', clue: 'Huge, with zinc and lead, and iron formation along the layer', where: 'Bathurst (New Brunswick)' } ] },
		{ id: 'epithermal', name: 'Shallow gold and silver', deposit: 'epithermal', ask: 'Was the water gentle, or acid?', kinds: [
			{ name: 'Low sulphidation', what: 'gentle water, a long way from the magma', clue: 'Banded quartz, adularia and bladed calcite. Mostly gold, and little sulphide', where: 'Hishikari (Japan), Midas (Nevada)' },
			{ name: 'Intermediate sulphidation', what: 'saltier water, with more magma in it', clue: 'Silver with zinc, lead and tetrahedrite, and pink manganese minerals', where: 'Fresnillo (Mexico), Premier (British Columbia)' },
			{ name: 'High sulphidation', what: 'acid straight off a magma', clue: 'Spongy quartz, alunite and enargite, often with copper', where: 'Yanacocha (Peru), Goldfield (Nevada)' } ] },
		{ id: 'orogenic', name: 'Deep gold', deposit: 'orogenic', ask: 'What did the rock do: slide, snap or react?', kinds: [
			{ name: 'Shear veins', what: 'steep veins inside a zone that slid', clue: 'Laminated quartz with slivers of wall rock, along the foliation', where: 'Santoy (Saskatchewan), Sigma (Quebec)' },
			{ name: 'Flat veins', what: 'stiff rock that snapped open beside the slide', clue: 'Nearly flat quartz-tourmaline veins that pinch out, in a small intrusion', where: 'Val-d’Or (Quebec)' },
			{ name: 'In iron formation', what: 'iron that grabbed the sulphur from the fluid', clue: 'Pyrrhotite or pyrite eating into magnetite bands, thickest in fold hinges', where: 'Musselwhite (Ontario), Meliadine (Nunavut), Homestake (South Dakota)' },
			{ name: 'In sediments', what: 'veins in folded shale and sandstone', clue: 'Saddle-shaped veins over fold crests, and very coarse gold', where: 'Nova Scotia, and Bendigo (Australia)' } ] },
		{ id: 'uranium', name: 'Athabasca uranium', deposit: 'unconformity', ask: 'Which side of the unconformity, and is there nickel?', kinds: [
			{ name: 'Sandstone, many metals', what: 'at the unconformity and up into the sandstone', clue: 'Nickel, cobalt and arsenic with it, and a big clay halo above', where: 'Cigar Lake, Midwest and Key Lake' },
			{ name: 'Basement, uranium alone', what: 'down in the gneiss, along a reverse fault', clue: 'Hardly any nickel, and little or no sign in the sandstone', where: 'Eagle Point, Millennium, Arrow and Triple R' },
			{ name: 'Straddling', what: 'on a fault that shoved basement up over sandstone', clue: 'Very rich, with little nickel, and quartz-hardened sandstone over it', where: 'McArthur River' } ] },
		{ id: 'nickel', name: 'Nickel sulphides', deposit: 'magmaticnickel', ask: 'Did it come out, pass through, or fall from the sky?', kinds: [
			{ name: 'Lava', what: 'very hot komatiite that melted a channel as it ran', clue: 'Solid sulphide in a trough at the bottom of the flow. Small and rich', where: 'Raglan (Quebec), Kambalda (Australia)' },
			{ name: 'Pipe or feeder', what: 'a passage that a lot of magma went through', clue: 'Ore where the passage widens, bends or meets a chamber', where: 'Voisey’s Bay (Labrador), Noril’sk (Russia)' },
			{ name: 'Impact', what: 'crust melted all at once by a meteorite', clue: 'Shatter cones, and ore along the bottom and in cracks running outward', where: 'Sudbury (Ontario), and nowhere else like it' },
			{ name: 'Big and poor', what: 'fine specks all through a thick body of dunite', clue: 'About 0.3% nickel, in awaruite or fine sulphide, over hundreds of metres', where: 'Dumont (Quebec)' } ] },
		{ id: 'skarn', name: 'Skarns', deposit: 'skarn', ask: 'What metal, and what magma?', kinds: [
			{ name: 'Iron', what: 'diorite', clue: 'Solid magnetite', where: 'Texada Island (British Columbia)' },
			{ name: 'Copper', what: 'the same magmas as porphyry copper', clue: 'Brown garnet, and chalcopyrite near the marble', where: 'Craigmont (British Columbia), Gaspé (Quebec)' },
			{ name: 'Tungsten', what: 'deeper, larger granite', clue: 'Dark pyroxene, with scheelite that glows', where: 'Cantung (Northwest Territories), Mactung (Yukon)' },
			{ name: 'Gold', what: 'grey, magnetite-poor diorite', clue: 'Arsenopyrite and bismuth, with more pyroxene than garnet', where: 'Hedley (British Columbia)' },
			{ name: 'Zinc-lead', what: 'often no intrusion in sight', clue: 'Manganese-rich pyroxene, out along beds and faults', where: 'Northern Mexico' } ] },
		{ id: 'pegmatite', name: 'Pegmatites', deposit: 'pegmatite', ask: 'How evolved is it, and which family?', kinds: [
			{ name: 'Barren', what: 'the nearest to the granite', clue: 'Quartz, feldspar and mica. Black tourmaline', where: 'All over the Shield' },
			{ name: 'Beryl', what: 'a bit farther out', clue: 'Green beryl, columbite and garnet, but no lithium', where: 'Many swarms, partway out' },
			{ name: 'Spodumene', what: 'far out, in big, even dykes', clue: 'Spodumene right through, with little zoning', where: 'James Bay (Quebec)' },
			{ name: 'Complex', what: 'the last of all, in neat zones', clue: 'Cesium and tantalum too: pollucite, lepidolite and coloured tourmaline', where: 'Tanco (Manitoba)' },
			{ name: 'The other family', what: 'off a dry, sodium-rich granite', clue: 'Fluorite, niobium and rare earths, and no lithium', where: 'Strange Lake (Quebec)' } ] },
		{ id: 'rareearths', name: 'Rare earths', deposit: 'carbonatite', ask: 'Light ones or heavy ones, and will they come out?', kinds: [
			{ name: 'Carbonatite', what: 'carbonate magma', clue: 'Light rare earths, and lots of them: a few percent', where: 'Mountain Pass (California), Bayan Obo (China)' },
			{ name: 'Syenite', what: 'sodium-rich magma', clue: 'More of the heavy ones, with zirconium and niobium', where: 'Nechalacho (Northwest Territories), Strange Lake (Quebec)' },
			{ name: 'Clay', what: 'granite, rotted in warm rain', clue: 'Very low grade, but salt water rinses them off', where: 'Southern China' },
			{ name: 'Vein', what: 'apatite and allanite in faults', clue: 'Dark, heavy veins in gneiss', where: 'Hoidas Lake (Saskatchewan)' },
			{ name: 'Beach and river sand', what: 'monazite and xenotime sorted by water', clue: 'Black sand that ticks', where: 'India, Australia and Florida' } ] },
		{ id: 'lithium', name: 'Lithium', deposit: 'pegmatite', ask: 'Rock, water or mud?', kinds: [
			{ name: 'Pegmatite', what: 'hard rock with spodumene', clue: 'About 0.5% lithium', where: 'Greenbushes (Australia), James Bay (Quebec)' },
			{ name: 'Salt flat', what: 'brine under a desert', clue: 'Several hundred mg/L, dried in ponds', where: 'Atacama (Chile)' },
			{ name: 'Oilfield brine', what: 'old seawater in deep dolomite', clue: 'About 50 to 260 mg/L, taken out with filters and beads', where: 'The Duperow (Saskatchewan), the Leduc (Alberta)' },
			{ name: 'Clay', what: 'lake mud in an old volcano', clue: 'About 0.2 to 0.4%, dissolved with acid', where: 'Thacker Pass (Nevada)' } ] },
		{ id: 'iron', name: 'Iron formation', deposit: 'ironformation', ask: 'Was it a wide shelf, or beside a volcano?', kinds: [
			{ name: 'Superior', what: 'a wide, quiet sea shelf', clue: 'Hundreds of kilometres long, with quartzite and dolomite', where: 'Labrador Trough, and Hamersley (Australia)' },
			{ name: 'Algoma', what: 'beside undersea volcanoes', clue: 'Small lenses in greenstone, often near massive sulphide or gold', where: 'Michipicoten (Ontario)' },
			{ name: 'Snowball', what: 'under ice that covered the world', clue: 'Hematite with dropped stones in it, about 700 million years old', where: 'Rapitan (Yukon and Northwest Territories)' } ] },
	];

	// What fluid does to rock. minerals are words people log
	const ALTERATION = [
		{ name: 'Potassic', minerals: ['Dark mica', 'Pink feldspar', 'Magnetite'], says: 'hot, over about 400 °C, and full of potassium', where: 'The middle of a porphyry' },
		{ name: 'Sericitic', minerals: ['Sericite', 'Quartz', 'Pyrite'], says: 'mildly acid, at about 200 to 400 °C', where: 'Around a porphyry, beside gold veins, and around massive sulphides' },
		{ name: 'Clay', minerals: ['Kaolinite', 'Smectite', 'Illite'], says: 'cooler, and a bit acid', where: 'High up in porphyries and shallow veins, and around Athabasca uranium' },
		{ name: 'Very acid clay', minerals: ['Alunite', 'Pyrophyllite', 'Spongy quartz'], says: 'very acid, from volcanic gas', where: 'The cap over a porphyry, and the harsh kind of shallow gold' },
		{ name: 'Green (propylitic)', minerals: ['Chlorite', 'Epidote', 'Calcite'], says: 'mild, and mostly water that was there already', where: 'The wide outer ring of a porphyry' },
		{ name: 'Sodic', minerals: ['Albite', 'Actinolite', 'Scapolite'], says: 'very salty, and full of sodium', where: 'Deep and wide around iron oxide copper-gold' },
		{ name: 'Carbonate', minerals: ['Ankerite', 'Dolomite', 'Fuchsite'], says: 'full of carbon dioxide', where: 'Around deep gold veins' },
		{ name: 'Black chlorite', minerals: ['Black chlorite', 'Chalcopyrite stringers', 'Talc'], says: 'hot seawater that lost its magnesium to the rock', where: 'The pipe right under a massive sulphide' },
		{ name: 'Skarn', minerals: ['Garnet', 'Pyroxene', 'Wollastonite'], says: 'magma water meeting limestone', where: 'Beside an intrusion, in limestone' },
		{ name: 'Greisen', minerals: ['White mica', 'Topaz', 'Fluorite'], says: 'full of fluorine, at the end of a granite', where: 'The roof of a tin granite' },
		{ name: 'Fenite', minerals: ['Blue sodium amphibole', 'Aegirine', 'Orthoclase'], says: 'sodium and potassium soaking out of a carbonatite', where: 'The rim of a carbonatite or syenite' },
		{ name: 'Rusty acid leaching', minerals: ['Goethite', 'Jarosite', 'Boxwork'], says: 'rain and air, much later', where: 'The top of anything with pyrite' },
	];

	// draw is a drawing in figures.js
	const TEXTURES = [
		{ name: 'Massive', draw: 'massive', what: 'solid sulphide, with hardly any rock left in it', means: 'It built up on the sea floor, or sank as a liquid' },
		{ name: 'Net', draw: 'net', what: 'sulphide filling the gaps between rounded olivine crystals', means: 'Liquid sulphide soaked down through crystals. Solid ore may be just below' },
		{ name: 'Specks', draw: 'specks', what: 'small grains scattered through rock', means: 'Fluid or melt went everywhere, not down one crack. It’s bulk ore, if there’s enough' },
		{ name: 'Stockwork', draw: 'stockwork', what: 'thin veins crossing in every direction', means: 'The rock shattered under pressure. Think porphyry, or the feeder under a massive sulphide' },
		{ name: 'Banded', draw: 'banded', what: 'thin, even layers of mineral that follow the wall', means: 'It grew into an open crack, a coat at a time. Shallow' },
		{ name: 'Rounded crusts', draw: 'crusts', what: 'bands that bulge like bunches of grapes', means: 'It came out fast, from water that had just boiled or cooled' },
		{ name: 'Bladed', draw: 'bladed', what: 'thin plates crossing each other, now quartz', means: 'Calcite grew when water boiled, and quartz took its place. Gold may be near' },
		{ name: 'Crack-seal', draw: 'crackseal', what: 'quartz with dark, parallel slivers of wall rock', means: 'The vein broke and healed many times. Deep, and on a fault' },
		{ name: 'Breccia', draw: 'breccia', what: 'broken pieces of rock, stuck together by something else', means: 'It burst, collapsed or was ground up. Ore is often in the glue' },
		{ name: 'Laminated', draw: 'laminated', what: 'fine layers of sulphide that follow the bedding', means: 'It settled in quiet mud, or replaced it very early' },
		{ name: 'Spongy quartz', draw: 'spongy', what: 'quartz full of holes in the shape of crystals', means: 'Acid ate everything but the silica. The harsh kind of shallow gold' },
	];

	// What tends to be found near what, and how they're tied
	const NEAR = [
		['porphyry', 'epithermal', 'above it, where the same water boiled'], ['porphyry', 'skarn', 'beside it, where the same magma met limestone'], ['porphyry', 'silverlead', 'a few kilometres out, where the water cooled'], ['greisen', 'pegmatite', 'off the same kind of granite'], ['greisen', 'skarn', 'where the same granite met limestone'],
		['orogenic', 'placer', 'downstream, once rain and ice have worn it down'], ['orogenic', 'ironformation', 'inside it, because iron pulls gold out of water'], ['vms', 'orogenic', 'in the same greenstone belt, but much younger'], ['vms', 'ironformation', 'along the same layer of old sea floor'], ['sedex', 'phosphorite', 'in the same black shale, on the same old shelf'],
		['unconformity', 'graphite', 'just below, and it’s what surveys see first'], ['unconformity', 'veinuranium', 'in the same basement, and usually older'], ['potash', 'brine', 'under the same prairie, a bit deeper'], ['potash', 'helium', 'under the same prairie, deeper still'], ['carbonatite', 'peralkaline', 'in the same belts, though rarely in the same hole'],
		['carbonatite', 'kimberlite', 'along the same deep cracks in old continent'], ['magmaticnickel', 'laterite', 'on top, if the rock rotted in the tropics'], ['magmaticnickel', 'layered', 'in the same giant intrusions'], ['ionclay', 'greisen', 'over granite, if it rotted in the tropics'], ['lithiumclay', 'epithermal', 'around the same old volcano'],
		['intrusiongold', 'skarn', 'where the same small granite met limestone'], ['silvercobalt', 'veinuranium', 'in the same veins at Great Bear Lake'], ['redbed', 'potash', 'because salt makes water that carries copper'], ['mvt', 'potash', 'because salt makes water that carries zinc'],
	];
	const near = id => NEAR.filter(([one, other]) => one === id || other === id).map(([one, other, how]) => ({ id: one === id ? other : one, how: one === id ? how : '', back: one === id ? '' : how }));

	// The words in deposits.js, as numbers: [least, most] Mt and grade. middle is a middle or average one, where it's known
	const TYPICAL = [
		{ id: 'orogenic', unit: 'g/t gold', size: [1, 40], grade: [1, 10] }, { id: 'epithermal', unit: 'g/t gold', size: [1, 17], grade: [1, 9] }, { id: 'carlin', unit: 'g/t gold', size: [1, 25], grade: [1, 10] }, { id: 'intrusiongold', unit: 'g/t gold', size: [10, 300], grade: [0.5, 1.5] },
		{ id: 'porphyry', unit: '% copper', size: [50, 1000], grade: [0.2, 1], middle: [240, 0.44] }, { id: 'skarn', unit: '% copper', size: [1, 20], grade: [1, 2] }, { id: 'redbed', unit: '% copper', size: [5, 500], grade: [1, 5] },
		{ id: 'vms', unit: '% copper and zinc', size: [1, 100], grade: [2, 12], middle: [9.2, 4.9] }, { id: 'sedex', unit: '% zinc and lead', size: [5, 200], grade: [5, 18], middle: [60, 11] }, { id: 'mvt', unit: '% zinc and lead', size: [1, 10], grade: [5, 10] },
		{ id: 'magmaticnickel', unit: '% nickel', size: [1, 100], grade: [0.6, 5] }, { id: 'greisen', unit: '% tin', size: [1, 80], grade: [0.2, 1.4] }, { id: 'unconformity', unit: '% uranium', size: [0.1, 5], grade: [0.3, 3] },
		{ id: 'pegmatite', unit: '% Li₂O', size: [3, 200], grade: [0.8, 2], middle: [21.2, 1.12] }, { id: 'titanium', unit: '% TiO₂', size: [1, 300], grade: [10, 45] }, { id: 'graphite', unit: '% carbon', size: [3.1, 170], grade: [2, 15] },
	];

	// How a grade is written, and how much of it is the element. By atomic weights
	const WRITTEN = [
		{ id: 'uranium', name: 'Uranium', forms: [['U', 1], ['U₃O₈', 0.84800]] }, { id: 'lithium', name: 'Lithium', forms: [['Li', 1], ['Li₂O', 0.46454], ['Li₂CO₃ (LCE)', 0.18785], ['LiOH·H₂O', 0.16538], ['Spodumene', 0.03730]] },
		{ id: 'potash', name: 'Potassium', forms: [['K', 1], ['K₂O', 0.83015], ['KCl (sylvite)', 0.52445]] }, { id: 'phosphate', name: 'Phosphorus', forms: [['P', 1], ['P₂O₅', 0.43642], ['BPL', 0.19972]] }, { id: 'tungsten', name: 'Tungsten', forms: [['W', 1], ['WO₃', 0.79298]] },
		{ id: 'niobium', name: 'Niobium', forms: [['Nb', 1], ['Nb₂O₅', 0.69904]] }, { id: 'tantalum', name: 'Tantalum', forms: [['Ta', 1], ['Ta₂O₅', 0.81897]] }, { id: 'titanium', name: 'Titanium', forms: [['Ti', 1], ['TiO₂', 0.59934], ['Ilmenite', 0.31553]] },
		{ id: 'chromium', name: 'Chromium', forms: [['Cr', 1], ['Cr₂O₃', 0.68420]] }, { id: 'aluminum', name: 'Aluminum', forms: [['Al', 1], ['Al₂O₃', 0.52925]] }, { id: 'iron', name: 'Iron', forms: [['Fe', 1], ['Fe₂O₃ (hematite)', 0.69943], ['Fe₃O₄ (magnetite)', 0.72360], ['FeO', 0.77731]] }, { id: 'vanadium', name: 'Vanadium', forms: [['V', 1], ['V₂O₅', 0.56017]] },
	];

	// When each kind mostly formed, in millions of years ago. Rounded
	const AGES = [
		{ name: 'Gold and uranium gravels', deposit: 'placer', from: 3000, to: 2200, why: 'there was no oxygen in the air, so pyrite and uraninite could roll down a river without rusting' },
		{ name: 'Greenstone sulphides', deposit: 'vms', from: 2740, to: 2690, why: 'sea floor was being made and trapped quickly' }, { name: 'Shield gold', deposit: 'orogenic', from: 2700, to: 2600, why: 'the pieces of the old continents were being squeezed together' },
		{ name: 'Great iron formations', deposit: 'ironformation', from: 2600, to: 1850, why: 'oxygen was slowly rusting the iron out of the sea' }, { name: 'Flin Flon sulphides', deposit: 'vms', from: 1900, to: 1870, why: 'an ocean lay between two old continents, and it was about to close' },
		{ name: 'Sudbury nickel', deposit: 'magmaticnickel', from: 1850, to: 1850, why: 'a meteorite hit' }, { name: 'Athabasca uranium', deposit: 'unconformity', from: 1600, to: 1300, why: 'the air had oxygen, and a thick pile of sandstone sat on old gneiss' },
		{ name: 'Olympic Dam', deposit: 'iocg', from: 1590, to: 1590, why: 'hot granite and salty water met near the surface' }, { name: 'Voisey’s Bay nickel', deposit: 'magmaticnickel', from: 1330, to: 1330, why: 'a continent was starting to pull apart' },
		{ name: 'Saskatchewan potash', deposit: 'potash', from: 385, to: 385, why: 'a shallow sea was cut off, and dried up' }, { name: 'Pine Point zinc', deposit: 'mvt', from: 375, to: 300, why: 'mountains to the west pushed brine through old reefs. People still argue about the date' },
		{ name: 'British Columbia porphyries', deposit: 'porphyry', from: 210, to: 50, why: 'plates were sinking under the west coast. Older ones have mostly been worn away' }, { name: 'Fort à la Corne kimberlite', deposit: 'kimberlite', from: 105, to: 95, why: 'odd melts came up through the old continent, under a shallow sea' }, { name: 'Carlin gold', deposit: 'carlin', from: 42, to: 34, why: 'Nevada began to stretch, and heat came up under it' },
	];

	// About how far out from the ore you can still see each sign, in metres. Rough: they vary a lot
	const HALOS = [
		{ name: 'Sericite beside a gold vein', far: 10, deposit: 'orogenic' }, { name: 'Iron carbonate around it', far: 200, deposit: 'orogenic' }, { name: 'Garnet in a skarn', far: 300, deposit: 'skarn' }, { name: 'Clay over Athabasca uranium', far: 400, deposit: 'unconformity' },
		{ name: 'Chlorite pipe under a sulphide', far: 500, deposit: 'vms' }, { name: 'Pyrite ring of a porphyry', far: 2000, deposit: 'porphyry' }, { name: 'Green ring of a porphyry', far: 5000, deposit: 'porphyry' }, { name: 'Kimberlite minerals in till', far: 20000, deposit: 'kimberlite' },
	];

	// You've hit something. What it likely means, and where the next hole goes
	const NEXT = [
		{ deposit: 'porphyry', hit: 'Sericite with 5% pyrite, and a trace of copper', means: 'You’re in the ring just outside the copper', next: 'Drill toward the middle, or deeper', not: 'Step farther out' },
		{ deposit: 'porphyry', hit: 'Green chlorite and epidote, with a few pyrite specks', means: 'You’re in the wide outer ring', next: 'Follow the epidote and the pyrite as they get stronger', not: 'Drill the greenest rock' },
		{ deposit: 'vms', hit: 'Black chlorite with chalcopyrite stringers', means: 'You’re in the feeder pipe, under the lens', next: 'Go up through the layers, to where they change', not: 'Keep going down the pipe' },
		{ deposit: 'vms', hit: '2 m of solid pyrite, with a little zinc', means: 'You’re on the right layer, maybe at the edge of a lens', next: 'Survey the hole with electromagnetics, then step along the layer', not: 'Leave: it’s only pyrite' },
		{ deposit: 'unconformity', hit: 'Bleached, clay-rich sandstone, with a fault in the graphite below', means: 'You’re in the halo', next: 'Drill the fault where it meets the unconformity, then below it', not: 'Move to the next conductor' },
		{ deposit: 'unconformity', hit: 'Fresh sandstone, then fresh gneiss with graphite', means: 'The conductor is real, but no fluid came through here', next: 'Move along the conductor to a bend, a step or a break in it', not: 'Deepen this hole' },
		{ deposit: 'orogenic', hit: '0.4 m at 22 g/t gold, in laminated quartz', means: 'It’s the right vein, and gold comes in shoots', next: 'Step out along the vein, and measure the lines and bends to guess which way the shoot plunges', not: 'Drill a hole right beside it, over and over' },
		{ deposit: 'orogenic', hit: '15 m of ankerite and sericite, with no quartz', means: 'A lot of the right fluid went by', next: 'Look for the stiffest rock, or a bend, along the same zone', not: 'Give up on the zone' },
		{ deposit: 'epithermal', hit: 'Bladed quartz with a trace of gold', means: 'The water was boiling about here', next: 'Try just below, along the same vein', not: 'Move up the hill' },
		{ deposit: 'epithermal', hit: 'White silica, clay and high mercury', means: 'You’re above the ore, near the old surface', next: 'Go deeper on the feeder, likely by 100 to 300 m', not: 'Stay shallow' },
		{ deposit: 'magmaticnickel', hit: '8 m of net-textured sulphide', means: 'Sulphide was soaking downward', next: 'Look just below, at the bottom of the body, and down its slope', not: 'Move up into the olivine rock' },
		{ deposit: 'kimberlite', hit: 'A sharp cut-off: lots of purple garnet in till, then none up-ice', means: 'The source is near where it stops', next: 'Survey right there with magnetics, and drill the round target', not: 'Go farther down-ice, where there’s more till' },
		{ deposit: 'pegmatite', hit: 'A barren pegmatite, with black tourmaline', means: 'It’s from close to the granite', next: 'Walk away from the granite, checking the feldspar and mica as you go', not: 'Call the whole swarm barren' },
		{ deposit: 'skarn', hit: 'Solid brown garnet, with no copper', means: 'You’re close to the intrusion', next: 'Go out toward the marble', not: 'Go into the granite' },
	];

	// Pairs that get mixed up in the box, and what settles it
	const MIXED = [
		['Gold', 'Pyrite', 'Poke it. Gold dents, and pyrite is harder than steel'], ['Gold', 'Chalcopyrite', 'Scratch it. Gold leaves a yellow streak, and chalcopyrite a greenish black one'], ['Pyrrhotite', 'Pyrite', 'A magnet. Pyrrhotite usually pulls, and it’s bronze'], ['Sphalerite', 'Dark brown garnet', 'Scratch it. Sphalerite is soft, and smells of rotten eggs in acid'],
		['Scheelite', 'Quartz', 'A short-wave ultraviolet lamp. Scheelite glows blue-white, and it’s heavy'], ['Spodumene', 'Feldspar', 'Look at how it breaks. Spodumene splits into long splinters'], ['Galena', 'Specular hematite', 'Scratch it. Hematite’s streak is red'], ['Molybdenite', 'Graphite', 'Rub it on paper. Molybdenite is bluer, and much heavier'],
		['Carbonatite', 'Marble', 'Look for apatite, magnetite and pyrochlore, and test for strontium'], ['Uraninite', 'Magnetite', 'A scintillometer, and a magnet'], ['Barite', 'Calcite', 'Lift it. Barite is surprisingly heavy, and doesn’t fizz'], ['Pentlandite', 'Pyrrhotite', 'Pentlandite isn’t magnetic, and splits into flat steps'],
	];

	// Checked December 2026. about/deposit.md says what to look up again
	const HOME = [
		{ name: 'McArthur River', at: [57.76, -105.05], deposit: 'unconformity', where: 'Eastern Athabasca', what: 'the world’s richest big uranium deposit, about 550 m down, mined by freezing the ground first', now: 'Operating, with its mill at Key Lake' },
		{ name: 'Cigar Lake', at: [58.07, -104.54], deposit: 'unconformity', where: 'Eastern Athabasca', what: 'about 16% U₃O₈, cut out with a jet of water', now: 'Operating. Milled at McClean Lake' },
		{ name: 'McClean Lake', at: [58.3, -103.85], deposit: 'unconformity', where: 'Eastern Athabasca', what: 'small pods, cut out with a water jet sent down a drill hole from the surface', now: 'Mining again, and its mill takes Cigar Lake’s ore' },
		{ name: 'Eagle Point', at: [58.2, -103.65], deposit: 'unconformity', where: 'Rabbit Lake, eastern Athabasca', what: 'uranium veins down in the gneiss, not at the unconformity', now: 'Resting since 2016' },
		{ name: 'Arrow', at: [57.66, -109.35], deposit: 'unconformity', where: 'Southwest Athabasca', what: 'steep uranium lenses entirely in the basement, found in 2014', now: 'Approved in March 2026, and being built as the Rook I mine' },
		{ name: 'Phoenix', at: [57.5, -105.4], deposit: 'unconformity', where: 'Wheeler River, eastern Athabasca', what: 'uranium that will be dissolved in place and pumped up, behind a wall of frozen ground', now: 'Approved in February 2026, and being built' },
		{ name: 'Beaverlodge', at: [59.57, -108.5], deposit: 'veinuranium', where: 'Uranium City', what: 'pitchblende in red, shattered rock along big faults', now: 'Closed in 1982' },
		{ name: 'Santoy', at: [55.68, -103.6], deposit: 'orogenic', where: 'Seabee, in the Glennie Domain', what: 'gold in steep quartz veins along a shear zone', now: 'The province’s longest-running gold camp' },
		{ name: 'McIlvenna Bay', at: [54.63, -102.8], deposit: 'vms', where: 'Hanson Lake, west of Flin Flon', what: 'copper and zinc sulphide hidden under flat limestone', now: 'First copper concentrate in June 2026' },
		{ name: 'Flin Flon', at: [54.77, -102.05], deposit: 'vms', where: 'On the Manitoba border', what: 'the first of dozens of copper-zinc lenses in one old piece of sea floor', now: 'The last mine there closed in 2022' },
		{ name: 'Janice Lake', at: [56.9, -105.0], deposit: 'redbed', where: 'Wollaston Domain', what: 'chalcocite in metamorphosed sandstone, at the surface', now: 'Explored, not mined' },
		{ name: 'Rottenstone', at: [56.3, -104.9], deposit: 'magmaticnickel', where: 'North of La Ronge', what: 'a tiny, very rich pod of nickel, copper and platinum in ultramafic rock', now: 'Mined out in the 1960s' },
		{ name: 'Hoidas Lake', at: [59.9, -107.8], deposit: 'carbonatite', where: 'North of Lake Athabasca', what: 'rare earths in veins of apatite and allanite', now: 'Explored, not mined' },
		{ name: 'Star and Orion South', at: [53.25, -104.8], deposit: 'kimberlite', where: 'Fort à la Corne, east of Prince Albert', what: 'some of the widest kimberlites on Earth, under 100 m of till', now: 'Studied for decades, not mined' },
		{ name: 'Esterhazy', at: [50.65, -102.1], deposit: 'potash', where: 'East of Regina', what: 'one of the biggest potash mines anywhere, about 1 km down', now: 'Operating' },
		{ name: 'Belle Plaine', at: [50.4, -105.15], deposit: 'potash', where: 'West of Regina', what: 'potash too deep to walk into, dissolved with hot water', now: 'Operating since 1964' },
		{ name: 'Jansen', at: [51.9, -104.7], deposit: 'potash', where: 'East of Saskatoon', what: 'a new potash mine with two shafts about 1 km deep', now: 'Being built, with first potash expected by mid-2027' },
		{ name: 'The Duperow', at: [49.15, -103.0], deposit: 'brine', where: 'Southeast, near Estevan', what: 'lithium in brine from old oil country', now: 'First plants being built' },
		{ name: 'Swift Current helium', at: [50.4, -107.8], deposit: 'helium', where: 'Southwest', what: 'gas that’s 97% nitrogen and 2% helium, over a buried granite hill', now: 'Produced from 1963 to the 1970s, and again now nearby' },
		{ name: 'Choiceland', at: [53.5, -104.5], deposit: 'ironformation', where: 'East of Prince Albert', what: 'magnetite iron formation, under 600 m of younger rock', now: 'Never mined' },
	];

	// ── The words ────────────────────────────────
	const GROUPS = ['Ore and what’s around it', 'Shapes', 'Textures', 'Fluids and how it formed', 'Weather', 'Kinds and models', 'Is it any good?'];
	const words = (group, list) => list.map(([name, means, note]) => ({ name, group: GROUPS[group], means, note }));
	const TERMS = [
		...words(0, [
			['Ore', 'Rock that pays to mine', 'It’s about money as much as rock. A price drop can turn ore back into waste.'],
			['Deposit', 'A place where something useful piled up', 'It may or may not be worth mining.'],
			['Showing', 'A spot where ore minerals can be seen', 'Also called an occurrence. Most never become more.'],
			['Gangue', 'The minerals in ore that nobody wants', 'Say “gang”. Quartz and calcite, usually.'],
			['Host rock', 'The rock the ore is in', 'Some kinds of ore are picky about it, and some aren’t.'],
			['Country rock', 'Whatever was there before the vein or intrusion came', 'Nothing to do with music.'],
			['Halo', 'The wider, fainter ring of change around ore', 'It’s what you hit first.'],
			['Footwall', 'The rock under an ore body or fault', 'In a massive sulphide that’s right way up, it’s the altered side.'],
			['Hanging wall', 'The rock over an ore body or fault', 'Miners hang their lamps on it.'],
			['Gossan', 'A rusty cap where sulphides weathered', 'It might be over ore, or over plain pyrite.'],
		]),
		...words(1, [
			['Vein', 'A crack filled with mineral', 'Most are barren.'],
			['Lode', 'A set of veins close enough to mine together', 'An old word that’s still used.'],
			['Shoot', 'The rich part of a vein', 'It usually plunges, and it’s what you’re really after.'],
			['Lens', 'A body that’s thick in the middle and thins to nothing', 'The usual shape of a massive sulphide.'],
			['Manto', 'A flat body that follows a bed', 'Spanish for blanket.'],
			['Pipe', 'A steep, round body', 'Kimberlite, and some breccias.'],
			['Stratabound', 'Kept to one layer or group of layers', 'It may cut across them on a small scale.'],
			['Stratiform', 'Lying in sheets parallel to the layers', 'Stricter than stratabound.'],
			['Cupola', 'A bump on the roof of an intrusion', 'Fluid collects there, so tin and gold do too.'],
			['Stock', 'A small intrusion, under 100 km²', 'Porphyries are usually in one.'],
		]),
		...words(2, [
			['Disseminated', 'Scattered through the rock as specks', 'Low grade, but it can be huge.'],
			['Stockwork', 'A mesh of thin veins going every way', 'From rock that burst.'],
			['Stringer', 'A thin, ragged vein of sulphide', 'A stringer zone is the feeder under a massive sulphide.'],
			['Net texture', 'Sulphide filling the spaces between olivine crystals', 'Look just below it for solid sulphide.'],
			['Colloform', 'Banded in rounded, grape-like curves', 'It came out of water fast.'],
			['Crustiform', 'Banded in coats that follow the walls of a crack', 'Shallow veins.'],
			['Vug', 'A hole in rock, often lined with crystals', 'A vuggy vein grew in open space.'],
			['Breccia', 'Broken, angular pieces in a finer glue', 'Ask what broke it, and what’s in the glue.'],
			['Paragenesis', 'The order the minerals came in', 'What cuts or coats something is younger than it.'],
			['Massive sulphide', 'Rock that’s more than about 60% sulphide', 'Heavy, and often just pyrite.'],
		]),
		...words(3, [
			['Hydrothermal', 'Made by hot water', 'Most ore is.'],
			['Magmatic', 'Made straight from melted rock', 'Nickel, chromium and platinum.'],
			['Epigenetic', 'Came after the rock it’s in', 'Veins, and most of the rest.'],
			['Syngenetic', 'Came at the same time as the rock it’s in', 'Iron formation, placers.'],
			['Exhalative', 'Breathed out onto the sea floor', 'Massive sulphides and shale zinc.'],
			['Alteration', 'Minerals in rock changed by fluid going through', 'It’s bigger than the ore, so learn to log it.'],
			['Sericite', 'Very fine white mica', 'It makes rock look silky and pale.'],
			['Metasomatism', 'Changing a rock by swapping elements, while it stays solid', 'Skarn is the classic one.'],
			['Immiscible', 'Said of two liquids that won’t mix', 'Sulphide drops out of magma like oil out of water.'],
			['Reduced', 'Short of oxygen', 'Grey, green or black. It’s what stops uranium and copper.'],
			['Sulphidation', 'How much sulphur the fluid had to give', 'High, intermediate and low are the three kinds of shallow gold.'],
		]),
		...words(4, [
			['Supergene', 'Made later by rain working down from the surface', 'It can double a copper grade.'],
			['Hypogene', 'Made from below, as it first formed', 'The fresh ore.'],
			['Leached cap', 'Rusty rock at the top that rain has emptied', 'Don’t judge a porphyry by it.'],
			['Laterite', 'Deep, red soil where rock rotted in the tropics', 'Nickel or aluminum ore, over the right rock.'],
			['Saprolite', 'Rock rotted to clay that still looks like the rock', 'The nickel in laterite is often in it.'],
			['Placer', 'Heavy grains sorted by moving water', 'Say “PLASS-er”.'],
			['Paystreak', 'The rich line in a placer', 'Usually on bedrock.'],
			['Indicator mineral', 'A tough, easy to spot mineral that leads back to a source', 'Purple garnet for kimberlite.'],
		]),
		...words(5, [
			['Deposit model', 'A description of what a kind of deposit usually looks like', 'Use it to ask questions, not to stop asking.'],
			['Greenstone belt', 'A strip of old lava and sediment, squeezed and greened', 'Gold, copper, zinc and nickel.'],
			['Craton', 'Old, thick, cold continent that’s been left alone', 'Where diamonds are.'],
			['Unconformity', 'An old land surface, buried', 'In the Athabasca, it’s where to drill.'],
			['Red beds', 'Sandstone stained with rust', 'Where copper and uranium in water can come from.'],
			['LCT', 'Lithium, cesium and tantalum: the pegmatites that come from melted mud', 'The kind people want for batteries.'],
			['VMS', 'Volcanogenic massive sulphide', 'Also VHMS, with an H for hosted.'],
			['SEDEX', 'Sedimentary exhalative: zinc and lead in shale', 'Some people now say clastic-dominated.'],
			['MVT', 'Mississippi Valley type: zinc and lead in dolomite', 'Pine Point is the famous Canadian one.'],
			['IOCG', 'Iron oxide copper-gold', 'A loose group, and people argue about what belongs.'],
			['ISR', 'In-situ recovery: dissolving ore where it is and pumping it up', 'For sandstone uranium, and soon for Phoenix.'],
		]),
		...words(6, [
			['Grade', 'How much metal is in the rock', 'Percent, grams per tonne, or carats per hundred tonnes.'],
			['Tonnage', 'How much rock there is', 'Usually in millions of tonnes, Mt.'],
			['Resource', 'Rock that’s likely to be there, and could pay one day', 'Measured, indicated or inferred, from surest to shakiest.'],
			['Reserve', 'The part of a resource shown to be worth mining', 'It takes a real study to say so.'],
			['By-product', 'Something that comes out along with the main metal', 'It can be what makes a mine pay.'],
			['Penalty element', 'Something a smelter charges you to take', 'Arsenic, mercury, bismuth and fluorine.'],
			['Refractory', 'Said of gold that cyanide can’t reach', 'It’s sealed in pyrite or arsenopyrite.'],
			['CPHT', 'Carats per hundred tonnes: how diamond grades are written', 'Useless without the price per carat.'],
			['Deleterious', 'Harmful: said of what spoils a product', 'A long word for “bad to have”.'],
			['Greenfield', 'Where nobody has found much before', 'Brownfield is beside a mine. Most finds are there.'],
		]),
	];
	return { AGES, HALOS, NEXT, MIXED, KINDS, ALTERATION, TEXTURES, NEAR, near, TYPICAL, WRITTEN, HOME, GROUPS, TERMS };
})();
