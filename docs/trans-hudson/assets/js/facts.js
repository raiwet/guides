// What's looked up: sets of facts to flip through in the lessons, histories in order, and the glossary.
// Nothing here touches the page. Where it comes from is in about/trans-hudson.md. Real places are in places.js.
const Facts = (function () {
	// Each set: what its choice is called, then [name, words, steps]. The last step is the one to remember
	const SETS = {
		divisions: { label: 'Part', items: [
			['Hearne side', 'The northwest', ['Old continent, with sediment on its edge', 'Folded and heated as the ocean closed', 'Mudjatik, Wollaston and Peter Lake']],
			['Reindeer Zone', 'The middle', ['Mostly new crust, made in the ocean', 'Arcs, sea floor, and mud between them', 'Rottenstone, La Ronge, Kisseynew, Glennie and Flin Flon']],
			['Sask Craton', 'Underneath the middle', ['A small old continent', 'The arcs were pushed over it', 'Seen only in windows and drill holes']],
			['Superior side', 'The southeast', ['The other old continent, with sediment on its edge', 'Folded, and full of nickel', 'The Thompson belt, in Manitoba']],
		] },
		oldnames: { label: 'Old name', items: [
			['Hudsonian orogeny', 'From the 1960s, for heating and folding about 1,800 million years ago', ['Clifford Stockwell sorted the Shield by the age of its last heating', 'All of the Churchill Province got one name', 'It’s now split into several events, of which the Trans-Hudson is the largest']],
			['Cree Lake Zone', 'The Hearne side in Saskatchewan', ['Used from the 1980s', 'It took in the Virgin River, Mudjatik and Wollaston', 'You’ll see it in older reports']],
			['Churchill Province', 'Still in use, for a larger area', ['It’s everything between the Superior and the Slave', 'It holds the Rae, Hearne and Trans-Hudson', 'Many people now use those names instead']],
			['Amisk Group', 'All of the volcanic rock around Flin Flon', ['It was mapped as one pile of lava', 'Dating and chemistry showed several arcs and pieces of sea floor', 'Now the Amisk Collage']],
			['Lloyd, Virgin River, Ena', 'Domains that are no longer on the map', ['The province redrew its map in 2012 and later', 'Lloyd went into the Taltson, and Virgin River into the Mudjatik', 'Look them up in Geologic Domains']],
		] },
		detective: { label: 'Clue', items: [
			['A conductor under the plains', 'Late 1960s and 1970s', ['Compass-like instruments across the prairies picked up buried electric currents', 'The line ran from the Black Hills to Saskatchewan', 'The first sign that the belt carries on under the south']],
			['A missing ocean', '1984', ['Mel Stauffer, in Saskatoon, compared the rocks with modern arcs', 'He named the ocean Manikewan', 'The belt was then read as plates colliding']],
			['Rock that was too old', '1980s and 1990s', ['Gneiss at Pelican Narrows was dated', 'It was over 2,400 million years old, under rock of 1,900', 'A hidden continent: the Sask Craton']],
			['Echoes from 40 km down', '1991 to 1994', ['Lithoprobe’s trucks shook the ground across the whole belt', 'Reflections showed the base of the crust, and the sheets above it', 'The Sask Craton turned out to be over 100,000 km²']],
			['Chemistry of the lavas', '1990s', ['Rare elements were measured in hundreds of samples', 'Some are like island arcs, and some like sea floor', 'Flin Flon is a collage, not one volcano']],
		] },
		cratons: { label: 'Continent', items: [
			['Hearne', 'About 2,700 to 2,570 million years', ['Granite and some greenstone', 'Joined to the Rae by about 1,900', 'The plate that stayed on top, in Saskatchewan']],
			['Superior', 'Mostly 2,720 to 2,680 million years', ['The largest Archean craton', 'Its edge had sediment, lava and nickel', 'In Quebec, its edge was dragged about 90 km down']],
			['Sask', '3,120 to 2,960, and 2,530 to 2,430 million years', ['Its ages match neither of the others', 'So it was probably a small continent by itself', 'It kept the other two from closing all the way']],
			['Rae', 'Mostly 2,900 to 2,600 million years', ['Beyond the Hearne, to the northwest', 'It had its own orogenies first', 'By the time of the Trans-Hudson, it was part of the same plate as the Hearne']],
			['Wyoming', 'Up to 3,500 million years', ['South of the Hearne', 'It may have been far away until late', 'Joined about 1,780 to 1,720, after the north was finished']],
		] },
		margin: { label: 'Group', items: [
			['Courtenay Lake', 'The bottom', ['Lava and coarse sand, about 2,080 million years old', 'Laid down as the continent split', 'A rift']],
			['Souter Lake', 'Next', ['Clean quartz sand', 'Little else is left after long washing', 'A beach on a quiet shore']],
			['Daly Lake', 'The thickest', ['Mud, some of it black with carbon, then arkose', 'The black mud is now graphitic gneiss', 'Deeper water, then sand from rising mountains']],
			['Geikie River', 'The top', ['Limy beds, sand and conglomerate', 'Grains as young as 1,880 million years', 'By then, sand was coming from the arcs. The ocean was closing']],
		] },
		flinflon: { label: 'Piece', items: [
			['Island arcs', 'Several, about 1,900 to 1,880 million years', ['Basalt to rhyolite, with much debris', 'Water-rich magma, with little titanium', 'Nearly all of the copper and zinc']],
			['Ocean floor', 'About 1,900 million years', ['Pillow basalt and gabbro', 'Chemistry like today’s back-arc basins', 'It has hardly any ore']],
			['Ocean plateau or island', 'A small part', ['Thicker basalt, richer in some elements', 'Like a seamount’s', 'It was scraped off, not swallowed']],
			['Old crust', 'A few slivers', ['Granite about 2,500 million years old', 'Caught in faults between the rest', 'Some arcs were built near an old continent']],
		] },
		vms: { label: 'Step', items: [
			['1. An arc stretches', 'Faults open the sea floor', ['Magma is close below', 'Cold seawater goes down the cracks', 'It’s heated to about 350 °C']],
			['2. Water takes up metal', 'From the lava it passes through', ['Copper, zinc, iron and sulphur dissolve', 'The rock turns to chlorite and white mica', 'A pipe of altered rock is left']],
			['3. It vents', 'Black smokers on the sea floor', ['Hot water meets cold', 'Metal sulphides drop out at once', 'A mound grows, copper-rich below and zinc-rich above']],
			['4. It’s buried', 'By more lava', ['Rhyolite and basalt cover the mound', 'That keeps it from rusting away', 'Then it’s folded, and heated']],
			['5. It’s found', '1.9 billion years later', ['It’s stretched into a rod along the folds', 'It conducts, and it’s heavy', 'Follow the plunge, and the altered rock']],
		] },
		joins: { label: 'Join', items: [
			['Flin Flon’s own pieces', 'About 1,880 to 1,870', ['Arcs and sea floor meet, far from land', 'Granite cuts across them by 1,870', 'The Amisk Collage']],
			['Flin Flon and Glennie', 'About the same time', ['The Glennie’s arcs join on the west', 'The two share later granite and sediment', 'The Flin Flon–Glennie Complex']],
			['La Ronge and the Hearne', 'About 1,870 to 1,865', ['The arc runs into the edge of the continent', 'The Rottenstone’s mud is squeezed between', 'Called the Reindeer orogeny by some']],
			['La Ronge and Glennie', 'About 1,850 to 1,840', ['The basin between them closes', 'Slices of sea floor are caught in the Kisseynew’s narrow arm', 'Perhaps the main seam in Saskatchewan']],
		] },
		phases: { label: 'Event', items: [
			['D1', 'About 1,880 to 1,865', ['Arcs collide in the ocean', 'Flat-lying folds, and thrusts to the southwest', 'Mostly hidden by what came later']],
			['D2', 'About 1,840 to 1,800', ['Hearne, Sask and Superior converge', 'The main foliation, tight folds and large shear zones', 'Peak heat comes with it']],
			['D3', 'About 1,800 to 1,735', ['The belt is squeezed from the sides', 'Upright folds that run north to northeast', 'The Tabbernor and other faults slip']],
			['D4', 'After that', ['Small folds and brittle faults', 'Cool, shallow rock', 'Some have slipped again since']],
		] },
		zones: { label: 'Structure', items: [
			['Pelican Thrust', 'Under the Glennie and Flin Flon', ['Mylonite, up to a few kilometres thick', 'The upper sheet went southwest', 'About 1,840 to 1,830 million years ago']],
			['Needle Falls Shear Zone', 'Between the Wollaston and the Wathaman', ['Steep mylonite, for hundreds of kilometres', 'Mostly sideways, with the southeast side going southwest', 'After about 1,855, since it cuts the Wathaman']],
			['Parker Lake Shear Zone', 'Between the Peter Lake and the Wathaman', ['A branch in the northeast', 'The Peter Lake is a wedge between the two', 'It also cuts the Wathaman']],
			['McLennan Lake Tectonic Zone', 'Between the La Ronge and the Kisseynew', ['Volcanic rock on one side, sandstone on the other', 'Sheared and folded', 'Gold prospects along it']],
			['Tabbernor Fault', 'Along the Glennie’s east side', ['It runs north to south, over 1,000 km in all', 'It has moved both ways, first deep and then shallow', 'Branches of it may have guided Seabee’s gold']],
		] },
		heat: { label: 'Domain', items: [
			['Flin Flon', 'Coolest', ['Lava with chlorite and actinolite', 'Around 300 to 450 °C near the town', 'Original textures can be seen']],
			['Glennie', 'Middle', ['About 500 to 650 °C, at 10 to 25 km', 'Amphibolite, and mica schist with garnet', 'Hotter toward the windows']],
			['Kisseynew', 'Hot, not deep', ['About 750 °C, at around 20 km', 'Garnet, cordierite, sillimanite and melt', 'More heat than burial alone can give']],
			['Wollaston', 'Hot, not deep', ['Up to about 770 °C at 5 kilobars', 'Hotter to the northwest', 'Melted in places']],
			['Quebec’s edge', 'Deep, not hot', ['About 735 °C at 25 kilobars: some 90 km down', 'Eclogite', 'Only possible if a cold plate sank fast']],
		] },
		root: { label: 'Finding', items: [
			['The base of the crust', '40 to 45 km down', ['It shows clearly under nearly the whole belt', 'Normal crust is 35 to 40 km', 'A little of the mountains’ root is still there']],
			['The root', 'Under the Sask Craton', ['It’s a bulge about 200 km long', 'It was never flattened out', 'The belt cooled before it could spread']],
			['Which way things lean', 'East, near the Superior', ['People expected the layers to dip west', 'They dip east, under the craton’s edge', 'So models of the boundary had to be redone']],
			['A resistive block', 'From electrical surveys', ['The Sask Craton’s dry gneiss resists current', 'The arcs above and beside it conduct better', 'A second way to see its shape']],
		] },
		after: { label: 'What came later', items: [
			['Potash and salt', 'About 390 million years ago', ['Water leaving the basement’s faults dissolves some of the salt', 'The beds above sag', 'Mines map basement faults to avoid trouble']],
			['Oil and gas', 'Migrated about 80 to 50 million years ago', ['Basement blocks shifted a little, again and again', 'That bent and cracked the beds above', 'Some fields line up with basement features']],
			['Heat', 'Now', ['Granite with uranium and thorium makes its own heat', 'Near Estevan, it’s over 120 °C at 3.5 km', 'Geothermal projects use it']],
			['Helium and hydrogen', 'Over a billion years', ['Uranium and thorium give off helium as they decay', 'It leaks up from old basement', 'Saskatchewan drills for helium in the southwest']],
			['Diamonds', 'About 100 million years ago', ['Kimberlite came up through the Sask Craton', 'Old, thick, cold mantle keeps diamonds', 'Fort à la Corne']],
		] },
		himalaya: { label: 'Compare', items: [
			['The plate that sank', 'India, and the Superior', ['India’s edge was dragged under Asia', 'In Quebec, the Superior’s edge was dragged under the Churchill', 'Both have eclogite from the start of the collision']],
			['The plate on top', 'Tibet, and the Churchill', ['Both were put together from pieces beforehand', 'Both had a line of Andes-like granite on the edge', 'Wathaman here, Gangdese there']],
			['Width', 'Alike, in the north', ['Thickened crust in Tibet is over 1,000 km wide', 'Heat and granite reached about that far behind the Trans-Hudson', 'Baffin Island’s crust looks like worn Tibet']],
			['Time', 'The Trans-Hudson was slower', ['The Himalayas are about 59 million years old', 'The Trans-Hudson took over 100 to cool and wear down', 'The hotter Earth may be why']],
			['What’s left between', 'A great deal here, little there', ['Himalayan arcs are a narrow strip', 'The Reindeer Zone is up to 500 km wide', 'The Sask Craton kept the jaws from closing']],
		] },
		reach: { label: 'Stretch', items: [
			['Dakotas', 'Buried, except the Black Hills', ['Known from drill holes and magnetic maps', 'Narrower, and probably finished later', 'Wyoming on the west']],
			['Saskatchewan and Manitoba', 'The widest and best exposed', ['About 500 km across', 'It has the arcs and the Sask Craton', 'The original meaning of “Reindeer Zone”']],
			['Hudson Bay', 'Under water and flat limestone', ['Followed with gravity and magnetics', 'It bends around the Superior', 'The bay may sit where two bends in the edges met']],
			['Quebec and Baffin Island', 'Worn deep', ['Ophiolite, nickel and eclogite', 'The Superior went down under it', 'It’s the most like the Himalayas']],
			['Greenland and beyond', 'Cousins', ['Belts of the same age in Greenland, Scandinavia and elsewhere', 'All part of joining Nuna', 'They aren’t called Trans-Hudson']],
		] },
		debates: { label: 'Question', items: [
			['Which way did the sea floor sink?', 'For some arcs, nobody knows', ['Under the Hearne, to the northwest, by 1,865: widely agreed', 'Under Flin Flon and Glennie before that: argued', 'It decides who was on the upper plate']],
			['Where’s the main suture?', 'At least three candidates', ['The Kisseynew’s narrow arm, in Saskatchewan', 'The Granville Lake zone, in Manitoba', 'The Superior’s edge. There may be no single answer']],
			['What was the Kisseynew?', 'A back-arc, a forearc, or a trapped sea', ['It opened or was filling about 1,855', 'It closed by about 1,835', 'Its short life and great heat suggest it was opening not long before']],
			['How wide was the ocean?', 'Up to about 5,000 km', ['It’s from old magnetism, which is uncertain', 'It’s north to south distance only', 'It could have been far less']],
			['Whose was the Sask Craton?', 'Hearne, Superior, or neither', ['Its ages match neither', 'It may have come from another continent altogether', 'Few samples exist, as it’s nearly all buried']],
			['Was it as high as the Himalayas?', 'Perhaps, in the north', ['Baffin’s crust and minerals suggest so', 'In Saskatchewan, the crust was hot and may have been thinner', '“Hot and thin” is how Herman Zwanzig described it']],
		] },
		core: { label: 'What you see', items: [
			['Coarse granite, with pink feldspar over 2 cm', 'Under sandstone or limestone, or in outcrop', ['It’s barely layered', 'The big crystals line up a little', 'Wathaman, most likely']],
			['Graphitic gneiss with garnet and sillimanite', 'Beside pale, quartz-rich gneiss', ['It was mud, on the edge of the Hearne or in a basin', 'The scale jumps on an EM survey', 'Wollaston, or Kisseynew. Location decides']],
			['Green rock with flattened pillows', 'With pale rhyolite nearby', ['It was sea-floor lava', 'Chlorite and actinolite, or hornblende if it was hotter', 'Flin Flon, Glennie or La Ronge']],
			['Grey-pink gneiss with stretched pebbles', 'And streaks of magnetite', ['It was river gravel and sand', 'It’s more magnetic than the grey gneiss beside it', 'Missi or McLennan Group']],
			['Fine, streaky rock with feldspar eyes', 'Over metres to kilometres', ['A large shear zone', 'Find which way it slid', 'Pelican, Needle Falls or Tabbernor']],
		] },
	};

	// ── Histories: [name, from, to, words] in Ma. to is null for a moment ──
	const TALES = {
		wollaston: { label: 'The Hearne’s edge', items: [
			['Old granite', 2700, 2570, 'The Hearne’s own crust forms.'], ['It splits', 2100, 2050, 'Lava and coarse sand fill a rift.'], ['A quiet shore', 2050, 1920, 'Quartz sand, then black mud with carbon in it.'], ['Sand from the other side', 1900, 1860, 'As arcs near, grains only 1,880 million years old wash in.'], ['Granite beside it', 1865, 1855, 'The Wathaman fills the edge of the continent.'], ['Folded and heated', 1840, 1800, 'Up to about 770 °C. Mud becomes graphitic gneiss.'], ['Covered', 1750, 1500, 'The Athabasca’s sand buries the north end.'],
		] },
		flinflon: { label: 'Flin Flon', items: [
			['Arcs and sea floor', 1920, 1880, 'Several separate pieces form. Copper and zinc gather at vents.'], ['They join', 1880, 1870, 'Far from land: the Amisk Collage.'], ['Granite stitches them', 1876, 1838, 'A new arc grows through the joined pieces.'], ['Rivers', 1850, 1840, 'The collage is land now. The Missi’s gravel lies on it.'], ['Over the craton', 1840, 1830, 'The whole sheet slides southwest over the Sask Craton.'], ['Heated and folded', 1830, 1790, 'Hotter to the north. The ore is stretched and folded.'],
		] },
		kisseynew: { label: 'The Kisseynew', items: [
			['A basin opens', 1860, 1850, 'Between the La Ronge–Lynn Lake arc and the Flin Flon–Glennie.'], ['Mud and sand pour in', 1855, 1840, 'The Burntwood Group: beds dropped by currents of muddy water.'], ['Rivers reach its edges', 1845, 1830, 'The Missi and McLennan groups, while the middle is still sea.'], ['It’s squeezed shut', 1840, 1820, 'Its sides are pushed out over the arcs around it.'], ['It cooks', 1820, 1800, 'About 750 °C. A fifth or more of it melts in places.'],
		] },
		glennie: { label: 'Glennie and its gold', items: [
			['Islands', 1890, 1870, 'Volcanoes, with gabbro at Laonil Lake about 1,880.'], ['Joined to Flin Flon', 1880, 1865, 'The first folds and thrusts.'], ['Granite and gravel', 1860, 1838, 'Granite cuts the Porky Lake Group about 1,842. Rhyolite pebbles about 1,838 lie in younger beds.'], ['Over the craton', 1840, 1825, 'On the Pelican Thrust.'], ['Peak heat', 1820, 1800, 'About 500 to 650 °C.'], ['Gold', 1780, 1745, 'Quartz veins at Seabee, Santoy and Fisher, once it had cooled to about 300 to 400 °C.'],
		] },
		thompson: { label: 'The Superior’s edge', items: [
			['Old gneiss', 2720, 2640, 'Heated deep down, then brought up and worn flat.'], ['A quiet shore', 2100, 1890, 'The Ospwagan Group: sand, limestone, mud with sulphur, and iron formation.'], ['Nickel', 1885, 1875, 'Very hot magma cuts in, takes sulphur from the mud, and drops nickel.'], ['Collision', 1840, 1780, 'Flat-lying folds, and heat up to about 800 °C.'], ['Squeezed again', 1770, 1720, 'Steep folds, and shear zones with the southeast side up.'],
		] },
		hinterland: { label: 'Far behind the front', items: [
			['Hudson granites', 1850, 1810, 'Old crust melts, over a huge area of the Hearne and Rae.'], ['Baker Lake volcanoes', 1840, 1810, 'Potassium-rich lava and red gravel fill basins opened by sideways faults, in what’s now Nunavut.'], ['Quiet', 1810, 1770, 'The high ground wears down.'], ['Nueltin granites', 1770, 1730, 'Hot, dry granite and rhyolite, with basalt below.'], ['Sand spreads', 1750, 1500, 'The Thelon and Athabasca basins sink slowly, and fill.'],
		] },
		rising: { label: 'From peak heat to flat land', items: [
			['Peak', 1815, 1800, 'Rock now at the surface is 15 to 25 km down.'], ['Cooling through 500 °C', 1800, 1770, 'Dated with hornblende and titanite.'], ['Gold', 1780, 1745, 'About 10 km down at Porky Lake, and 315 °C.'], ['Cooling through 300 °C', 1780, 1720, 'Dated with mica.'], ['Flat', 1750, 1700, 'Weathered gneiss at the surface, and the first Athabasca sand.'],
		] },
	};

	const TERMS = Object.entries({
		'The orogeny': [
			['Trans-Hudson orogeny', 'The mountain building as the Manikewan Ocean closed', 'The main collision was about 1,840 to 1,800 million years ago.'],
			['Trans-Hudson Orogen', 'The belt of rock it left', 'From South Dakota to Baffin Island, and perhaps on to Greenland.'],
			['Manikewan Ocean', 'The ocean between the Hearne and the Superior', 'Open from about 2,075 to 1,830 million years ago. Named in 1984.'],
			['Reindeer Zone', 'The inside of the orogen, mostly arcs and sediment', 'Named for Reindeer Lake.'],
			['Snowbird tectonic zone', 'The line between the Rae and the Hearne', 'About 1,900 million years ago. Whether an ocean was there is argued.'],
			['Reindeer orogeny', 'A name some use for the La Ronge arc joining the Hearne', 'About 1,870 to 1,865 million years ago.'],
			['Foxe orogeny', 'A small continent joining the Rae, on Baffin Island', 'About 1,880 to 1,865 million years ago.'],
			['Nuna', 'The supercontinent this was part of joining', 'Also called Columbia.'],
			['Laurentia', 'The core of North America, with Greenland', 'It was mostly together once the Trans-Hudson was done.'],
		],
		'Rocks and units': [
			['Amisk Collage', 'The arcs and sea floor of Flin Flon, once joined', 'By about 1,870 million years ago.'],
			['Flin Flon–Glennie Complex', 'The two domains, as one block', 'It acted as a small continent of its own, and is sometimes called a protocontinent.'],
			['Burntwood Group', 'Deep-sea mud and sand of the Kisseynew', 'Now grey gneiss with garnet and graphite.'],
			['Missi Group', 'River gravel and sand on the joined arcs', 'Its magnetite makes it show on magnetic maps.'],
			['McLennan Group', 'Much the same, on the La Ronge side', 'It’s called the Sickle Group in Manitoba.'],
			['Wollaston Supergroup', 'The sediment on the Hearne’s edge', 'Four groups, from rift to closing ocean.'],
			['Ospwagan Group', 'The sediment on the Superior’s edge at Thompson', 'It has the sulphur that made the nickel ore.'],
			['Wathaman Batholith', 'The great granite along the Hearne’s edge', 'Its Manitoba name is Chipewyan.'],
			['Hudson granites', 'Granite melted from old crust behind the collision', 'About 1,850 to 1,810 million years old.'],
			['Successor arc', 'An arc that grows through arcs already joined', 'Its granites are called stitching plutons.'],
			['Molson dykes', 'Basalt dykes in the Superior’s edge', 'Many are about 1,880 million years old, like the nickel.'],
			['Porky Lake Group', 'Sandstone and other sediment in the Glennie', 'Older than about 1,842 million years, from the granite that cuts it.'],
		],
		Structures: [
			['Pelican Thrust', 'The main surface the arcs slid on over the Sask Craton', 'Also called the Pelican Décollement Zone.'],
			['Window', 'A hole worn through a thrust sheet', 'Pelican, Nistowiak, Iskwatikan and Hunter Bay.'],
			['Allochthon', 'A sheet of rock moved far from where it formed', 'The whole Glennie is one.'],
			['Mylonite', 'Rock stretched fine and streaky in a deep fault', 'Common around the windows.'],
			['Needle Falls Shear Zone', 'The steep line between the Wollaston and the Wathaman', 'Mostly sideways slip.'],
			['Tabbernor Fault', 'A north–south fault system along the Glennie', 'It can be followed for over 1,000 km.'],
			['Culmination', 'The high part of a large fold', 'The Sask Craton is close to the surface in one under the Glennie.'],
			['NACP conductor', 'A long zone of rock that conducts electricity', 'North American Central Plains anomaly. About 1,500 km long.'],
			['Moho', 'The base of the crust', '40 to 45 km down here.'],
		],
		'Working with it': [
			['Domain', 'A block of the Shield with its own rock and structure', 'It’s a mapping unit, and lines get redrawn.'],
			['Juvenile crust', 'New crust, straight from the mantle', 'Isotopes tell it from old crust that melted again. Most of the Reindeer Zone is juvenile.'],
			['Protocontinent', 'Joined arcs, thick enough to act as a continent', 'Flin Flon and Glennie by 1,870 million years ago.'],
			['Metamorphic rim', 'A layer grown on an older zircon as the rock was heated', 'Dating it gives the heating, not the rock.'],
			['Inherited grain', 'An old zircon picked up by magma', 'It’s older than the granite it’s in.'],
			['Reactivation', 'An old fault slipping again', 'Behind many uranium deposits here.'],
			['Lithoprobe', 'A Canadian project that imaged the deep crust, from 1984 to 2005', 'Its Trans-Hudson line crossed Saskatchewan and Manitoba.'],
			['Ga', 'Billions of years ago', '1.83 Ga is 1,830 million.'],
		],
	}).flatMap(([group, list]) => list.map(([name, means, note]) => ({ group, name, means, note })));
	const GROUPS = [...new Set(TERMS.map(({ group }) => group))];
	return { SETS, TALES, TERMS, GROUPS };
})();
