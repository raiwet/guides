// What's looked up and flipped through. Nothing here touches the page.
//   SPOTS     parts of the basin that show on the map: id, name, kind, points ([longitude, latitude]), words
//   SETS      id: { label, items: [[name, words, [three steps]]] }, which become set_<id> in explorers.js
//   TALES     id: { label, when, items: [[name, from, to, words]] }. They become tale_<id>. Ages in Ma have when: 'ma'
//   RESOURCES what comes out of the basin, for the tool: name, layers (from basin.js), where, how it got there, what matters
//   TERMS     the glossary, in GROUPS
const Facts = (function () {
	const SPOTS = [
		['alberta', 'Alberta Basin', 'basin', [[-114, 49], [-114.9, 51], [-117.9, 53.5], [-120.3, 54.9], [-117, 56], [-112, 55.5], [-110.5, 52], [-111.5, 49]], 'The deep trough beside the Rockies. It’s over 5 km deep along the foothills.'],
		['williston', 'Williston Basin', 'basin', [[-108.5, 48.6], [-108, 50.5], [-105.5, 52], [-102.5, 52], [-100, 50.5], [-99.5, 48.6]], 'A broad bowl, centred in North Dakota, where it’s about 4.9 km deep. Saskatchewan has its north side.'],
		['liard', 'Liard Basin', 'basin', [[-125, 59], [-124, 60.5], [-123.2, 60.5], [-123.4, 59]], 'A deep, narrow trough on the border of BC, Yukon and the Northwest Territories. It has over 6 km of rock.'],
		['elk', 'Elk Point Basin', 'basin', [[-118, 59.5], [-112.5, 59.5], [-110.6, 56.8], [-107, 55.2], [-102.5, 53.5], [-101, 50], [-104, 48.8], [-109, 51], [-112, 54], [-117, 56.5]], 'The long, shallow arm of the sea where the Devonian salt formed. It isn’t a basin you’d see today.'],
		['peace', 'Peace River Arch', 'high', [[-120, 55.8], [-119.8, 56.6], [-116.5, 56.5], [-114.5, 56.2], [-114.5, 55.7], [-117, 55.6]], 'An island of basement in Cambrian to Devonian seas. Later, it sank and became a low spot.'],
		['sweetgrass', 'Sweetgrass and Bow Island arches', 'high', [[-112.3, 48.6], [-111.8, 50], [-110, 51.3], [-109, 51.2], [-110.3, 49.8], [-111, 48.6]], 'The gentle rise between the Alberta and Williston basins.'],
		['ridge', 'West Alberta Ridge', 'high', [[-114.6, 50.3], [-115.7, 52.1], [-117.6, 53.6], [-117, 53.7], [-115, 52.2], [-114, 50.3]], 'Land in the Devonian, now under the foothills. Some early Devonian layers are missing over it.'],
		['meadow', 'Meadow Lake Escarpment', 'high', [[-110, 54.4], [-107, 54.2], [-104, 53.6], [-104, 53.3], [-107, 53.9], [-110, 54.1]], 'A buried cliff about 320 m high. Ordovician and Silurian rock ends there, and Devonian rock laps over it.'],
		['punnichy', 'Punnichy Arch', 'high', [[-106, 51.9], [-104, 51.8], [-102.6, 51.2], [-102.7, 50.9], [-104.2, 51.4], [-106, 51.5]], 'A buried hill country under central Saskatchewan, where the Mannville lies on rock that was worn into hills.'],
		['deepbasin', 'Deep Basin', 'area', [[-115, 52], [-117.5, 53.6], [-120.2, 55], [-119, 55.3], [-116.2, 54], [-114.2, 52.2]], 'The part where tight sand is full of gas, with no water to speak of. It isn’t a separate basin.'],
		['sands', 'Oil sands', 'area', [[-113.5, 57.8], [-111, 58], [-110.2, 56.5], [-110.1, 54.3], [-111.5, 54.2], [-112.5, 55.5], [-113.8, 56.3]], 'Athabasca and Cold Lake. Peace River is a third, smaller area. They’re where the basin thins and its oil came up.'],
		['potash', 'Potash belt', 'area', [[-109, 52.5], [-106, 52.6], [-103, 51.2], [-101.4, 50.6], [-101.5, 50], [-104, 50], [-107, 51]], 'Where potash salts are still there, and shallow enough to mine.'],
	].map(([id, name, kind, points, what]) => ({ id, name, kind, points, what }));

	const SETS = {
		bounds: { label: 'Edge', items: [
			['West', 'The edge of the folded and thrust rock', ['The foothills, and the front of the Rockies', 'The same layers go on into the mountains', 'So the line is for convenience']],
			['Northeast', 'The Canadian Shield', ['The rock thins to nothing', 'It once reached farther, and wore back', 'Nobody knows how far it went']],
			['South', 'There isn’t one', ['The border isn’t a geologic edge', 'The Williston Basin is mostly in the US', 'Montana and North Dakota have the same layers, with other names']],
			['North', 'The Tathlina High, and the Mackenzie country', ['It narrows near 60 degrees north', 'Beyond is the Northwest Territories’ own basin', 'The boundary is drawn in different places']],
		] },
		floors: { label: 'Look at', items: [
			['Hearne and Rae', 'Old cratons, under most of Alberta and western Saskatchewan', ['Pieces 2.5 billion years old and more', 'Joined by about 1.8 billion years ago', 'Known from drill holes and magnetic maps']],
			['Trans-Hudson', 'The worn roots of a mountain belt, under the middle of Saskatchewan', ['Same rock as around La Ronge and Flin Flon', 'It runs south into the Dakotas', 'The Williston Basin sits on top of it']],
			['Superior', 'A very old craton, under Manitoba', ['Much of it’s over 2.6 billion years old', 'Mostly quiet since', 'Its edge runs under western Manitoba']],
			['Great Slave Lake shear zone', 'A large old fault across northern Alberta', ['Its younger part is called the Hay River Fault', 'It slid by 300 to 700 km', 'Reefs and ore fluids followed it much later']],
		] },
		seals: { label: 'Layer', items: [
			['Prairie Evaporite', 'Salt: nearly nothing gets through', ['Up to about 200 m thick', 'It heals when it cracks', 'But fresh water dissolves it']],
			['Ireton and Duvernay', 'Shale around and over the Leduc reefs', ['It buried the reefs', 'It’s thin over some of them, and oil leaked through', 'That’s how the Nisku above got some']],
			['Watrous', 'Red mud and anhydrite on the old land surface', ['It covers worn-off Mississippian limestone', 'It traps the oil at Weyburn', 'It fades out to the north']],
			['Joli Fou and Colorado', 'Grey sea mud', ['Hundreds of metres in all', 'It separates fresh water from deep brine', 'The main lid on the whole basin']],
		] },
		sources: { label: 'Source rock', items: [
			['Winnipegosis and Keg River', 'Lime mud between Middle Devonian reefs', ['Mud from the quiet, salty deep', 'Charged the reefs beside it', 'Oil at Rainbow Lake']],
			['Duvernay', 'Black mud between Upper Devonian reefs', ['Sealed in with the reefs', 'Cooked enough in the west', 'Oil and gas at Leduc, and now straight from the shale']],
			['Exshaw and Bakken', 'Black shale that covered the whole basin', ['Thin, but very rich', 'Cooked in the west, and deep in North Dakota', 'A main source of the oil sands’ oil']],
			['Nordegg (Gordondale)', 'Early Jurassic lime mud in western Alberta', ['Rich in plankton, and sulphur', 'Cooked when the foreland buried it', 'Part of the heavy oil and oil sands']],
			['Mannville coal', 'Swamps of the Early Cretaceous', ['Coal makes mostly gas', 'Deep in the west', 'Gas in the Deep Basin']],
			['Second White Specks', 'Sea mud with plankton', ['Shallower, and just warm enough in the west', 'Much of it was never cooked', 'Oil in the Cardium and Viking']],
		] },
		minerals: { label: 'What', items: [
			['Potash', 'Sylvite and carnallite, near the top of the Prairie Evaporite', ['The last brine to dry', 'About 1 km down at Esterhazy and Saskatoon', 'Solution mined farther south, where it’s deeper']],
			['Salt', 'Halite, from several Devonian layers', ['Table salt and road salt', 'Washed-out caverns hold gas and liquids', 'Near Saskatoon, Regina and Edmonton']],
			['Lead and zinc', 'Galena and sphalerite in a reef barrier', ['Warm brine carried the metals', 'They met sulphur and dropped out', 'Pine Point, 1964 to 1988']],
			['Coal', 'Swamps, in the foreland’s river beds', ['Steelmaking coal in the mountains', 'Softer coal on the plains', 'Lignite at Estevan and Coronach']],
			['Clay', 'The Whitemud and others', ['Feldspar rotted to white clay', 'Brick at Claybank, and pottery at Medicine Hat', 'Small now']],
			['Silica sand', 'The Winnipeg and other clean sands', ['Washed and blown until only quartz was left', 'For glass, and for fracturing wells', 'In Manitoba and eastern Saskatchewan']],
		] },
		data: { label: 'Source', items: [
			['The Atlas', 'The Geological Atlas of the Western Canada Sedimentary Basin, 1994', ['Every layer, mapped basin-wide', 'Free, on the Alberta Geological Survey’s site', 'Thirty years old. Newer work has moved some edges']],
			['Well files', 'Logs, tops, core and tests from every well', ['Saskatchewan’s are in IRIS, and its map viewer', 'Tops are picked by many people, so check them', 'Most become public after a year or less']],
			['Core labs', 'Real rock, which you can ask to see', ['The Subsurface Geological Laboratory in Regina', 'The Core Research Centre in Calgary', 'Most of the core ever cut is kept']],
			['Survey reports', 'The Saskatchewan, Alberta, BC and Manitoba surveys, and the GSC', ['Maps, 3D models and open files', 'Summary of Investigations, each year, in Saskatchewan', 'The Williston Basin is often studied with North Dakota']],
			['LITHOPROBE', 'Seismic and other surveys of the deep crust', ['Lines across the whole basin', 'They showed the basement’s old faults', 'Mostly 1984 to 2003']],
		] },
		debates: { label: 'Question', items: [
			['Why does the Williston Basin sink?', 'A bowl in the middle of a plate', ['Cooling, after old heating?', 'Dense rock in the crust below?', 'A pull from deep in the mantle? None is proven']],
			['Where did the oil sands’ oil come from?', 'Everyone agrees it moved. The source is argued', ['Exshaw: chemistry fits most of it', 'Gordondale: fits some', 'The share of each, and the distance, are still debated']],
			['What moves the deep water?', 'It’s slow, and hard to measure', ['Topography, in some layers', 'Rebound of shale, and heavy brine', 'It may not have settled since the Rockies rose']],
			['How much rock is gone?', 'Every method leans on a guess', ['Coal rank, shale squeezing and fission tracks', 'They agree on 1 to 3 km in the west', 'They’re often off by hundreds of metres']],
			['What set off each pulse of sand?', 'Mountains rising, or the sea falling?', ['Thrusting makes a deep trough that traps sand', 'Quiet times let it spread east', 'Sea level and climate do it too']],
		] },
		alike: { label: 'Basin', items: [
			['The Persian Gulf', 'A long-lived shelf, now a foreland', ['Limestone and salt first', 'Then bent by the Zagros', 'Like Western Canada about 100 million years ago']],
			['Michigan', 'A round bowl inside a continent', ['Reefs, salt and potash', 'No mountains beside it', 'Like the Williston Basin']],
			['The US Gulf Coast', 'A rifted edge that’s still sinking', ['No collision yet', 'Over 10 km of sediment', 'Like our first chapter, but with much more mud']],
			['The Ganges plain', 'A foreland that’s working now', ['The Himalayas press it down', 'Rivers fill it as fast as it sinks', 'Like the Paskapoo’s time']],
		] },
	};

	const TALES = {
		life: { label: 'The basin’s life', when: 'ma', items: [
			['A rift opens', 720, 540, 'The west edge of the continent stretches and splits. Thick sand and mud fill the gap. You can see it in the Rockies and Purcells, but not under the plains.'],
			['Seas on the platform', 510, 359, 'The edge cools and sinks. Seas cross the plains at least six times.'],
			['A restless edge', 359, 160, 'Small collisions to the west, and mountains far to the south. The basin gets limestone, then long dry gaps.'],
			['The foreland', 160, 56, 'The west coast collides with island chains. The plate bends, and sand comes from the west for the first time.'],
			['Erosion', 56, 2.6, 'The squeezing stops. The basin loses more than it gains.'],
			['Ice', 2.6, null, 'Ice covers nearly all of it, many times.'],
		] },
		pulses: { label: 'Sand from the mountains', when: 'ma', items: [
			['Kootenay', 149, 133, 'The first sand from the west. It’s coal-bearing, and only kept in the mountains and foothills.'],
			['The great gap', 133, 121, 'The basin tilts and wears down. Rivers cut valleys across it.'],
			['Mannville', 121, 105, 'Rivers fill the valleys, then a sea comes from the north.'],
			['Colorado sea', 105, 84, 'Mostly mud, with thin sands such as the Viking, Dunvegan and Cardium.'],
			['Belly River', 82, 75, 'A large pulse of sand pushes the shore into Saskatchewan.'],
			['Bearpaw sea', 75, 71, 'The last big flood.'],
			['Edmonton and Paskapoo', 71, 57, 'Rivers bury the sea. In the west, over a kilometre of sand and mud piles up.'],
		] },
		wells: { label: 'People and the basin', items: [
			['Mackenzie sees the bitumen', 1788, null, 'Cree and Dene people had long used it to seal canoes. Alexander Mackenzie wrote about it after they showed traders.'],
			['Gas at Langevin', 1883, null, 'Railway crews drilled for water west of Medicine Hat, and hit gas.'],
			['Turner Valley', 1914, null, 'Gas and light oil in the foothills. A much larger oil column was found below in 1936.'],
			['Potash', 1943, null, 'A hole drilled for oil near Radville found potash. Mining took until about 1960 to get going.'],
			['Leduc', 1947, null, 'On February 13, Leduc No. 1 came in. It changed Alberta, and where everyone drilled.'],
			['Southeast Saskatchewan', 1953, 1956, 'Midale, Weyburn and Steelman were found within a few years.'],
			['Oil sands', 1967, null, 'The first large mine and upgrader opened north of Fort McMurray.'],
			['The Atlas', 1994, null, 'Hundreds of geologists mapped the whole basin, layer by layer.'],
			['Long horizontal wells', 2005, 2010, 'With fracturing, they opened the Bakken, Viking and Montney.'],
			['Gas by sea', 2025, null, 'LNG Canada shipped its first cargo from Kitimat in mid-2025.'],
		] },
		journey: { label: 'The oil sands’ oil', when: 'ma', items: [
			['Black mud', 361, 356, 'The Exshaw is laid down, full of plankton.'],
			['Waiting', 356, 110, 'It’s too shallow to cook. For 250 million years, very little happens.'],
			['A pipe is laid', 121, 108, 'Mannville river sand covers the worn edges of every older layer, and links them.'],
			['Cooked', 110, 60, 'The foreland buries the west by kilometres. Oil comes out.'],
			['Up the slope', 90, 50, 'Oil moves up and east, along the unconformity and the sand.'],
			['Eaten', 80, null, 'Near the surface, bacteria eat the light part. What’s left is bitumen. The timing’s still argued over.'],
		] },
	};

	const RESOURCES = [
		['oil', 'Light and medium oil', ['viking', 'cardium', 'madison', 'bakken', 'nisku', 'leduc', 'swan', 'keg', 'shaunavon', 'birdbear'], 'Across the basin, wherever a source, a path and a seal met', 'It moved from cooked source rock into reefs, limestone edges and thin sands', 'The large fields are old. New oil mostly comes from tight rock'],
		['heavy', 'Heavy oil and bitumen', ['mannville'], 'Lloydminster, Kindersley, Cold Lake, Athabasca and Peace River', 'Oil rose to the shallow edge, and bacteria ate the light part', 'About 58% of Canada’s oil comes from the oil sands (industry figure, 2025)'],
		['gas', 'Natural gas', ['montney', 'duvernay', 'mannville', 'viking', 'milk', 'leduc', 'debolt', 'wabamun', 'belly'], 'Northeast BC and western Alberta, with shallow gas in the southeast', 'Deep burial cracked oil to gas. In the shallow sands, microbes made it', 'The Montney made about 45% of Canada’s gas in 2024'],
		['potash', 'Potash', ['prairie'], 'A belt from west of Saskatoon to the Manitoba border', 'The last, bitter brine of a drying sea', 'Saskatchewan makes about a third of the world’s. Water in the layers above is the main danger'],
		['salt', 'Salt, and storage caverns', ['prairie', 'lotsberg'], 'Saskatoon, Regina, Unity, Belle Plaine and near Edmonton', 'Dried seawater', 'Caverns are made by washing out salt'],
		['coal', 'Coal', ['ravenscrag', 'horseshoe', 'kootenay', 'mannville'], 'Estevan and Coronach, central Alberta, the foothills and the Elk Valley', 'Swamps on the foreland’s plains', 'Deeper burial makes better coal, so it improves westward'],
		['helium', 'Helium', ['deadwood', 'winnipeg'], 'Southwest Saskatchewan and southeast Alberta', 'Uranium and thorium decay in the basement, over a billion years or more', 'It comes with nitrogen. The province says it supplies about 3% of the world’s (2026)'],
		['lithium', 'Lithium', ['duperow', 'leduc'], 'Southeast Saskatchewan and central Alberta', 'It’s dissolved in old brine. Where it came from is debated', 'Saskatchewan’s first project brought up brine in November 2026. Selling it comes next'],
		['carbon', 'Stored carbon dioxide', ['basal', 'deadwood', 'madison'], 'North of Edmonton, and near Estevan and Weyburn', 'Pumped in on purpose, over 1 km down', 'Quest has stored over 10 million tonnes since 2015'],
		['heat', 'Geothermal heat', ['deadwood', 'winnipeg', 'basal'], 'Best near Estevan, Hinton, Grande Prairie and Fort Nelson', 'Depth, and a blanket of shale', 'Most of the basin’s warm enough to heat buildings. Little is hot enough for power'],
		['water', 'Fresh groundwater', ['drift', 'paskapoo', 'ravenscrag', 'belly', 'milk', 'mannville'], 'The top few hundred metres', 'Rain and melted ice', 'Below the Colorado shale, it’s nearly all salty, except near the northeast edge'],
		['disposal', 'Disposal of waste brine', ['mannville', 'deadwood', 'winnipeg', 'belloy', 'wabamun', 'interlake', 'basal'], 'Near potash mines and oil fields', 'Pumped back into deep, salty layers', 'Close to the basement, it can set off earthquakes'],
		['metals', 'Lead and zinc', ['keg'], 'Pine Point, south of Great Slave Lake', 'Warm brine followed a reef barrier', 'The mine closed in 1988. Companies have studied reopening it'],
	].map(([id, name, layers, where, how, matters]) => ({ id, name, layers, where, how, matters }));

	const GROUPS = ['Parts of the basin', 'How basins work', 'Layers and gaps', 'Salt, heat and water', 'Oil, gas and more', 'Working with it'];
	const TERMS = [
		['Parts of the basin', 'Alberta Basin', 'The deep western trough, along the Rockies', 'Also called the Alberta Syncline or foredeep'],
		['Parts of the basin', 'Williston Basin', 'The round bowl under southern Saskatchewan, Manitoba and North Dakota', 'Older and slower than the foreland'],
		['Parts of the basin', 'Arch', 'A long, gentle rise in the floor', 'Layers thin or go missing over it'],
		['Parts of the basin', 'Embayment', 'A low part that opens to the sea', 'The Peace River Arch became one'],
		['Parts of the basin', 'Foothills', 'The outer edge of the mountains, where basin layers are folded and stacked', 'Also called the disturbed belt'],
		['Parts of the basin', 'Zero edge', 'The line on a map where a layer thins to nothing', 'By erosion, or because it never formed past there'],
		['How basins work', 'Craton', 'The old, stable middle of a continent', 'Ours is the Canadian Shield, and its buried part'],
		['How basins work', 'Passive margin', 'The edge of a continent with no plate boundary nearby', 'It cools and sinks, like the Atlantic coast now'],
		['How basins work', 'Foreland basin', 'A trough beside a mountain belt, made by its weight', 'Deepest beside the mountains'],
		['How basins work', 'Foredeep', 'The deepest part of a foreland, next to the mountains', 'It moves ahead as they advance'],
		['How basins work', 'Forebulge', 'A low rise on the far side of a foreland', 'The plate flexes up there, by tens to hundreds of metres'],
		['How basins work', 'Intracratonic basin', 'A bowl in the middle of a continent', 'Williston, Michigan and Hudson Bay'],
		['How basins work', 'Terrane', 'A block of crust that came from elsewhere', 'Much of BC is made of them'],
		['How basins work', 'Subsidence', 'The sinking of the ground', 'It makes the room that sediment fills'],
		['Layers and gaps', 'Platform succession', 'The older part: limestone, salt and shale, from quiet seas', 'Cambrian to Middle Jurassic'],
		['Layers and gaps', 'Foreland succession', 'The younger part: mud and sand from the mountains', 'Late Jurassic to Paleocene'],
		['Layers and gaps', 'Sub-Mannville unconformity', 'The great gap under the Cretaceous sand', 'Also called the sub-Cretaceous unconformity'],
		['Layers and gaps', 'Subcrop', 'Where a layer meets an unconformity underground', 'Like an outcrop, but buried'],
		['Layers and gaps', 'Clastic wedge', 'A body of sand and mud, thick near the mountains and thin away from them', 'The foreland has several'],
		['Layers and gaps', 'Isopach', 'A map or line of equal thickness', 'A structure map shows depth instead'],
		['Layers and gaps', 'Marker', 'A thin level that’s easy to find in most wells', 'Fish Scales and the specks are classics'],
		['Salt, heat and water', 'Evaporite', 'Rock left by drying water', 'Anhydrite first, then salt, then potash'],
		['Salt, heat and water', 'Dissolution edge', 'Where salt has been dissolved away', 'The layers above have sagged or broken'],
		['Salt, heat and water', 'Geothermal gradient', 'How much warmer it gets with depth', 'About 25 to 40 °C for each kilometre here'],
		['Salt, heat and water', 'Hydraulic head', 'The height water from a layer would rise to', 'Water moves from high head to low'],
		['Salt, heat and water', 'Underpressure', 'Less pressure than a column of water to the surface would give', 'Common in southern Alberta and the Deep Basin'],
		['Salt, heat and water', 'Connate water', 'Water trapped with the sediment', 'Much of it has since mixed or moved'],
		['Salt, heat and water', 'Brine', 'Water much saltier than the sea', 'Over about 100,000 mg/L, by one common limit'],
		['Oil, gas and more', 'Bitumen', 'Oil too thick to flow on its own', 'What bacteria left behind'],
		['Oil, gas and more', 'Basin-centred gas', 'Gas that fills tight rock in the deep part, with water above it', 'The Deep Basin'],
		['Oil, gas and more', 'Play', 'A set of prospects that work the same way', 'Leduc reefs, or Mississippian subcrops'],
		['Oil, gas and more', 'Direct lithium extraction', 'Taking lithium from brine without drying it in ponds', 'Called DLE. It’s new at a large scale'],
		['Oil, gas and more', 'Supercritical', 'Dense like a liquid, but filling space like a gas', 'Carbon dioxide is, below about 800 m'],
		['Oil, gas and more', 'Induced earthquake', 'One set off by people', 'By disposal or fracturing, near an old fault'],
		['Working with it', 'Correlation', 'Matching layers from well to well', 'Logs, core, fossils and ash beds'],
		['Working with it', 'Structure map', 'A map of how high a layer’s top is', 'Measured from sea level'],
		['Working with it', 'Subsea depth', 'Depth measured from sea level', 'So that hills don’t change the answer'],
		['Working with it', 'Nomenclature', 'The official names of layers', 'It changes at borders, even when the rock doesn’t'],
		['Working with it', 'Regional dip', 'The gentle tilt of the whole basin', 'A few metres in each kilometre, to the southwest'],
	].map(([group, name, means, note]) => ({ group, name, means, note }));
	return { SPOTS, SETS, TALES, RESOURCES, GROUPS, TERMS };
})();
