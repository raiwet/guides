// What the guide knows about: the stages of the Wilson cycle, kinds of orogeny, orogenies, oceans, supercontinents and plates.
// The lessons, problems, drawings and tools all read these. Nothing here touches the page. Sources are in about/tectonics.md.
// Ages are in millions of years ago (Ma), oldest first. to: 0 means it's still going.
const Tectonics = (function () {
	// ── The Wilson cycle. Each has a drawing in figures.js (stage) with the same id ──
	const STAGES = [
		{ id: 'rift', name: 'Embryonic', short: 'a continental rift', what: 'A continent stretches, thins and cracks.', motion: 'Pulling apart', now: 'East African Rift', old: 'Midcontinent Rift, Lake Superior', rocks: 'River gravel and lake beds, with basalt and alkaline lava', look: 'Steep-sided basins bounded by normal faults, filled with coarse sediment that thickens toward the faults', ore: 'Copper in the sediment and basalt, nickel and platinum in intrusions, rare earths in carbonatite' },
		{ id: 'young', name: 'Young', short: 'a narrow new ocean', what: 'The continent breaks, and the first sea floor forms.', motion: 'Pulling apart', now: 'Red Sea', old: 'The Atlantic, about 180 million years ago', rocks: 'Thick salt, then the first basalt sea floor', look: 'Salt on top of rift beds, with the first marine shale over it', ore: 'Metal-rich brine and mud in deeps on the sea floor' },
		{ id: 'mature', name: 'Mature', short: 'a wide ocean with quiet edges', what: 'The ocean keeps widening, and its edges cool and sink.', motion: 'Pulling apart', now: 'Atlantic', old: 'Western Canada, from the Cambrian to the Jurassic', rocks: 'Clean quartz sandstone, limestone and shale, kilometres thick', look: 'A wedge of shallow-water beds that thickens toward the ocean and has almost no volcanic rock', ore: 'Phosphate, iron formation in the Precambrian, and oil and gas' },
		{ id: 'declining', name: 'Declining', short: 'an ocean with trenches', what: 'Sea floor sinks at trenches faster than ridges make it.', motion: 'Coming together', now: 'Pacific', old: 'The Manikewan Ocean, about 1,900 million years ago', rocks: 'Andesite and granodiorite, ash, and crushed sediment in accretionary prisms', look: 'Volcanic arcs, back-arc basins and blueschist', ore: 'Porphyry copper, epithermal gold and massive sulphide' },
		{ id: 'terminal', name: 'Terminal', short: 'the last of an ocean', what: 'The ocean is nearly gone, and the edges begin to meet.', motion: 'Coming together', now: 'Eastern Mediterranean', old: 'Iapetus, about 430 million years ago', rocks: 'Deep-sea sand and mud, then salt and river gravel as it fills', look: 'Sediment from both sides in one basin, with thrusts moving toward it', ore: 'Salt, and lead and zinc in limestone nearby' },
		{ id: 'suture', name: 'Relic scar', short: 'a suture inside a continent', what: 'The continents have joined. The line between them is a suture.', motion: 'Coming together, then still', now: 'Himalayas', old: 'Trans-Hudson, Grenville and Appalachian orogens', rocks: 'Gneiss, schist and granite, with slices of old sea floor', look: 'Serpentinite and ophiolite along a line, with different rocks and fossils on each side', ore: 'Orogenic gold, tin and tungsten, with uranium later on' },
	];

	// ── Kinds of orogeny. Drawings: figures.js (belt) ──
	const KINDS = [
		{ id: 'andean', name: 'Andean', what: 'Sea floor sinks under a continent, and nothing collides.', builds: 'The continent’s edge is squeezed, and magma is added from below', look: 'A long line of volcanoes over granodiorite batholiths, with a thrust belt on the land side', now: 'Andes', old: 'British Columbia’s Coast Mountains' },
		{ id: 'terrane', name: 'Terrane accretion', what: 'Arcs, plateaus and slivers of continent arrive one after another, and stay.', builds: 'Each arrival jams the trench. A new one starts on its far side', look: 'Strips of unrelated rock between major faults, with scraps of ocean floor in the faults', now: 'Yakutat block, Alaska and Yukon', old: 'Most of British Columbia' },
		{ id: 'arc', name: 'Arc–continent collision', what: 'A continent’s edge is dragged into a trench below a volcanic arc.', builds: 'The continent is too buoyant to sink, so the arc is pushed up over it', look: 'Sea floor and arc rock lying on top of limestone from the continent’s shelf', now: 'Taiwan, Timor', old: 'Western Newfoundland, about 470 million years ago' },
		{ id: 'continental', name: 'Continental collision', what: 'Two continents meet, and neither sinks far.', builds: 'The crust doubles in thickness, and heats up for tens of millions of years', look: 'A wide belt of gneiss, migmatite and pale granite, with a suture in it', now: 'Himalayas and Tibet', old: 'Grenville and Trans-Hudson orogens' },
		{ id: 'inversion', name: 'Intraplate', what: 'A push from a far-off plate edge squeezes a weak zone inside a continent.', builds: 'Old rift faults slip backward, or blocks of basement are pushed up', look: 'Basement uplifts with sedimentary basins between them, and no ophiolite or arc', now: 'Tien Shan, Central Asia', old: 'Wyoming’s Rockies' },
		{ id: 'oblique', name: 'Transpression', what: 'Two plates slide past each other and press together at once.', builds: 'Rock is squeezed upward along the bend or the fault', look: 'A narrow, steep belt beside a large strike-slip fault', now: 'Southern Alps, New Zealand', old: 'Parts of the Appalachians in Atlantic Canada' },
	];

	// ── Orogenies: name, from, to, region, where, what met, the ocean that closed, what it left ──
	const OROGENIES = [
		['Kenoran', 2720, 2680, 'Canada', 'Superior craton: Manitoba to Quebec', 'Strips of volcanic and sedimentary crust, joined from north to south', '', 'Abitibi’s gold camps'],
		['Arrowsmith', 2400, 2300, 'Canada', 'northwest Saskatchewan to Nunavut', 'The west side of the Rae craton, and something now lost', '', 'Granite and gneiss north of Lake Athabasca'],
		['Taltson–Thelon', 2000, 1910, 'Canada', 'northern Alberta to Nunavut', 'The Rae craton, with the Slave craton and smaller blocks to its west', '', 'A belt of granite and gneiss that passes just west of Lake Athabasca'],
		['Wopmay', 1900, 1840, 'Canada', 'Northwest Territories, east of Great Bear Lake', 'The Slave craton and an arc to its west', '', 'One of the oldest well-preserved thrust belts'],
		['Trans-Hudson', 1880, 1800, 'Canada', 'the Dakotas, Saskatchewan and Manitoba, Hudson Bay, Baffin Island and Quebec', 'The Hearne, Sask and Superior cratons, with volcanic arcs between', 'Manikewan', 'The Reindeer Zone, Flin Flon’s copper and zinc, and Seabee’s gold'],
		['Penokean', 1875, 1835, 'World', 'Wisconsin and Michigan, into Ontario', 'The southern Superior craton and volcanic arcs', '', 'Folded iron ranges south of Lake Superior'],
		['Svecofennian', 1920, 1790, 'World', 'Finland and Sweden', 'Arcs and small continents, with the Karelian craton', '', 'Skellefte’s massive sulphides'],
		['Yavapai and Mazatzal', 1710, 1600, 'World', 'Arizona to the U.S. Midwest', 'Arcs, added to the south of North America', '', 'The basement in the Grand Canyon'],
		['Shawinigan', 1190, 1140, 'Canada', 'southern Quebec, eastern Ontario and New York', 'North America’s edge and an arc or back-arc basin', '', 'Marble and zinc in eastern Ontario and New York'],
		['Grenvillian', 1090, 980, 'Canada', 'Lake Huron to Labrador, and south to Texas and Mexico', 'North America and another continent, probably Amazonia', '', 'The Laurentian Mountains, worn to their roots'],
		['Pan-African', 650, 500, 'World', 'Africa, Brazil, India and Antarctica', 'The pieces of Gondwana', 'Mozambique', 'Gemstones from Tanzania to Madagascar'],
		['Taconic', 500, 450, 'Canada', 'Newfoundland, Quebec and New England', 'North America’s edge and volcanic arcs', 'Iapetus', 'Bay of Islands and Thetford Mines ophiolites'],
		['Salinic', 445, 422, 'Canada', 'Newfoundland and New Brunswick', 'North America and Ganderia, a small continent', 'Iapetus', 'Folded Silurian beds in central Newfoundland'],
		['Caledonian', 490, 390, 'World', 'Scotland, Norway and east Greenland', 'Laurentia, Avalonia and Baltica', 'Iapetus', 'The Scottish Highlands and Norway’s mountains'],
		['Acadian', 421, 380, 'Canada', 'Maritimes, Gaspé, Newfoundland and New England', 'North America and Avalonia', 'the Acadian seaway', 'Granite across New Brunswick and Newfoundland'],
		['Neoacadian', 395, 360, 'Canada', 'Nova Scotia', 'North America and Meguma', '', 'The South Mountain Batholith, and gold in folded slate'],
		['Ellesmerian', 370, 345, 'Canada', 'Arctic Islands and north Greenland', 'The Arctic edge of North America and blocks to the north', '', 'Long folds on Melville and Bathurst Islands'],
		['Variscan', 380, 280, 'World', 'Iberia to Bohemia', 'Europe and Gondwana', 'Rheic', 'Tin in Cornwall, and coal in front of the belt'],
		['Alleghanian', 325, 260, 'World', 'Alabama to Pennsylvania, with effects in Atlantic Canada', 'North America and Africa', 'Rheic', 'The Valley and Ridge folds, and Pennsylvania’s coal'],
		['Uralian', 330, 250, 'World', 'western Russia', 'Europe, arcs and Kazakhstan', 'Uralian', 'Some of the world’s largest copper–zinc sulphide deposits'],
		['Cordilleran', 180, 50, 'Canada', 'British Columbia, Yukon and western Alberta', 'North America, and the terranes to its west', 'Cache Creek, and part of the Pacific', 'The Rockies, the Omineca’s gneiss and the Coast Mountains'],
		['Laramide', 80, 40, 'World', 'Montana to New Mexico', 'No collision. Probably a flat slab under North America', '', 'Basement uplifts, with Powder River and other basins between'],
		['Eurekan', 56, 34, 'Canada', 'Ellesmere and Axel Heiberg Islands', 'Greenland, pushed north against Ellesmere', '', 'Canada’s high Arctic mountains'],
		['Pyrenean', 84, 20, 'World', 'France and Spain', 'Iberia and Europe', 'a narrow rift', 'A former rift, squeezed into mountains'],
		['Andean', 100, 0, 'World', 'western South America', 'Nazca sea floor sinks under South America', '', 'The world’s largest copper deposits'],
		['Alpine', 65, 0, 'World', 'France to Austria', 'Europe and Adria, a piece of Africa’s edge', 'Alpine Tethys', 'The Matterhorn: African rock on ocean floor on European rock'],
		['Himalayan', 59, 0, 'World', 'Pakistan to Myanmar, and Tibet', 'India and Asia', 'Neotethys', 'The highest mountains and the thickest crust'],
		['Zagros', 35, 0, 'World', 'Iran and Iraq', 'Arabia and Asia', 'Neotethys', 'Folds that hold some of the largest oil fields'],
		['St. Elias', 30, 0, 'Canada', 'Yukon, Alaska and British Columbia', 'North America and the Yakutat block', '', 'Mount Logan, 5,959 m'],
		['Taiwan', 6, 0, 'World', 'Taiwan', 'China’s edge and the Luzon arc', '', 'One of the fastest-rising ranges on Earth'],
		['Southern Alps', 8, 0, 'World', 'New Zealand', 'The Pacific and Australian plates, sliding and pressing', '', 'Schist brought up from about 20 km'],
	].map(([name, from, to, region, where, met, ocean, left]) => ({ name, from, to, region, where, met, ocean, left }));

	// ── Oceans, gone and present: name, opened, closed (0: still open), between, where its remains are, note ──
	const OCEANS = [
		['Manikewan', 2075, 1800, 'the Hearne and Superior cratons', 'The Reindeer Zone of Saskatchewan and Manitoba', 'Named by Mel Stauffer in 1984. Perhaps up to 5,000 km wide'],
		['Mozambique', 850, 550, 'India, Madagascar and East Africa', 'East Africa, Madagascar and Arabia', 'It closed as Gondwana formed'],
		['Iapetus', 600, 420, 'Laurentia, Baltica and Gondwana', 'Central Newfoundland, Scotland and Norway', 'Named for the father of Atlas, since it came before the Atlantic'],
		['Rheic', 485, 300, 'Avalonia and Gondwana', 'Cornwall, Brittany, Iberia and under the southern Appalachians', 'It opened behind Avalonia as that moved north. When it closed, Pangaea was made'],
		['Paleotethys', 420, 200, 'Gondwana and the blocks that became Asia', 'Turkey, Iran, Tibet and Thailand', 'It closed as a strip of land crossed it from the south'],
		['Uralian', 480, 310, 'Baltica and Kazakhstan', 'The Ural Mountains', 'Its arcs are unusually well preserved'],
		['Slide Mountain', 360, 260, 'North America and the Yukon-Tanana terrane', 'Central British Columbia and Yukon', 'A back-arc basin, opened behind a sliver of the continent'],
		['Cache Creek', 340, 172, 'the Stikine and Quesnel arcs', 'Central British Columbia, near Fort St. James and Atlin', 'It has fossils like those of Asia'],
		['Neotethys', 270, 30, 'Africa, Arabia and India, and Asia', 'Tibet, Iran, Turkey, Oman and Cyprus', 'The eastern Mediterranean may be its last piece'],
		['Alpine Tethys', 170, 35, 'Europe and Adria', 'Zermatt and the western Alps', 'Never more than about 1,000 km wide'],
		['Atlantic', 180, 0, 'the Americas, with Europe and Africa', 'Still open', 'It opened near the old line of Iapetus and the Rheic, though not exactly along it'],
		['Labrador Sea', 62, 0, 'Canada and Greenland', 'Still open', 'It stopped spreading about 35 million years ago, at about 900 km wide'],
		['Pacific', 750, 0, 'the lands around it', 'Still open', 'The basin is old, but its oldest sea floor is only about 180 million years old'],
		['Red Sea', 13, 0, 'Arabia and Africa', 'Still open', 'Rifting began about 30 million years ago. The age of its first sea floor is argued over: 13 to 5 million years'],
	].map(([name, opened, closed, between, remains, note]) => ({ name, opened, closed, between, remains, note }));

	// ── Supercontinents. whole: when most of the land was together ──
	const SUPERS = [
		{ id: 'kenorland', name: 'Kenorland', whole: [2700, 2500], sure: 'Uncertain', pieces: 'The Superior craton and others. There may have been several separate groups instead', canada: 'The Superior craton was assembled, with its gold', broke: 'Huronian rift beds near Elliot Lake, with uranium, and the Matachewan dykes' },
		{ id: 'nuna', name: 'Nuna, or Columbia', whole: [1600, 1400], sure: 'Widely accepted', pieces: 'North America, Baltica, Siberia, Amazonia and Australia', canada: 'The Shield’s cratons were joined, partly by the Trans-Hudson orogeny. It’s named with an Inuktitut word for the land', broke: 'The Mackenzie dykes, about 1,270 million years old' },
		{ id: 'rodinia', name: 'Rodinia', whole: [950, 800], sure: 'Accepted, though its map is argued over', pieces: 'North America near the middle, with Amazonia, Baltica, Australia and Antarctica around it', canada: 'The Grenville mountains ran along the southeast', broke: 'The Franklin lavas of the Arctic, about 719 million years old, and rift beds in the Rockies' },
		{ id: 'pannotia', name: 'Pannotia', whole: [620, 580], sure: 'Debated', pieces: 'Gondwana, with North America and Baltica perhaps still attached', canada: 'North America was leaving, and Iapetus was opening', broke: 'Lavas and dykes in Labrador and Quebec, about 615 to 550 million years old' },
		{ id: 'pangaea', name: 'Pangaea', whole: [325, 200], sure: 'Certain', pieces: 'Nearly all of the land', canada: 'Nova Scotia was beside Morocco. Saskatchewan was near the west coast', broke: 'Rift basins around the Bay of Fundy, with basalt about 201 million years old' },
	];

	// ── How plates move (NNR-MORVEL56: Argus, Gordon and DeMets, 2011): north, east, and degrees in a million years ──
	const PLATES = [
		['na', 'North America', -4.85, -80.64, 0.209], ['pa', 'Pacific', -63.58, 114.70, 0.651], ['jf', 'Juan de Fuca', -38.31, 60.04, 0.951], ['eu', 'Eurasia', 48.85, -106.50, 0.223], ['nb', 'Africa (Nubia)', 47.68, -68.44, 0.292], ['sm', 'East Africa (Somalia)', 49.95, -84.52, 0.339], ['ar', 'Arabia', 48.88, -8.49, 0.559], ['in', 'India', 50.37, -3.29, 0.544], ['au', 'Australia', 33.86, 37.94, 0.632], ['an', 'Antarctica', 65.42, -118.11, 0.250], ['sa', 'South America', -22.62, -112.83, 0.109], ['nz', 'Nazca', 46.23, -101.06, 0.696], ['co', 'Cocos', 26.93, -124.31, 1.198], ['ca', 'Caribbean', 35.20, -92.62, 0.286], ['ps', 'Philippine Sea', -46.02, -31.36, 0.910], ['su', 'Sunda (southeast Asia)', 50.06, -95.02, 0.337], ['sc', 'Scotia', 22.52, -106.15, 0.146],
	].map(([id, name, north, east, turn]) => ({ id, name, north, east, turn }));
	// Places where two plates meet: name, north, east, the plate that moves, the one it's measured against, what's there
	const EDGES = [
		['Off Vancouver Island', 48.5, -126.5, 'jf', 'na', 'The Cascadia trench. Sea floor sinks under the island.'], ['Haida Gwaii', 53, -133, 'pa', 'na', 'The Queen Charlotte Fault. The plates slide past each other, with a little squeezing.'], ['San Andreas Fault', 36, -120.6, 'pa', 'na', 'The two plates slide past each other.'], ['Iceland', 65, -18, 'eu', 'na', 'A ridge above the sea. The plates part.'], ['Middle of the Atlantic', 0, -25, 'nb', 'sa', 'A slow ridge. The ocean widens.'], ['Nepal', 28, 84, 'in', 'eu', 'India pushes under Tibet. About half of this is taken up in the Himalayas, and the rest farther north.'], ['Northern Chile', -22, -70.5, 'nz', 'sa', 'Nazca sea floor sinks under the Andes.'], ['East Pacific Rise', -20, -113.5, 'nz', 'pa', 'One of the fastest ridges there is.'], ['Red Sea', 20, 38.5, 'ar', 'nb', 'A young ocean, opening.'], ['East African Rift', -3, 36, 'sm', 'nb', 'A continent, just starting to split.'], ['Japan Trench', 38, 144, 'pa', 'eu', 'Old, cold Pacific floor sinks under Japan.'], ['South Island, New Zealand', -43.5, 170, 'pa', 'au', 'The Alpine Fault. Mostly sliding, with some squeezing, and that builds the Southern Alps.'],
	].map(([name, north, east, moves, against, what]) => ({ name, north, east, moves, against, what }));

	// ── Clues in an old belt, and the stage each one records ──
	const CLUES = [
		['Coarse red gravel in fault-bounded basins', 'rift'], ['Alkaline lava, or a swarm of basalt dykes', 'rift'], ['Thick salt over rift beds', 'young'], ['Clean quartz sandstone and shelf limestone, thickening one way', 'mature'], ['Ophiolite: peridotite, gabbro, sheeted dykes and pillow lava', 'declining'], ['Andesite and arc granodiorite', 'declining'], ['Mélange or blueschist', 'declining'], ['Deep-sea sand (turbidites) with grains from both sides', 'terminal'], ['Thick river gravel and sand in front of a thrust belt', 'terminal'], ['Kyanite or sillimanite gneiss over a wide area', 'suture'], ['Pale granite with muscovite and garnet', 'suture'], ['Different fossils or zircon ages across one fault zone', 'suture'],
	].map(([name, stage], i) => ({ id: `c${i}`, name, stage }));

	const find = (list, id) => list.find(one => one.id === id);
	// What was going on at an age
	function at(age) {
		const active = OROGENIES.filter(({ from, to }) => age <= from && age >= to), open = OCEANS.filter(({ opened, closed }) => age <= opened && age >= closed), whole = SUPERS.find(({ whole: [from, to] }) => age <= from && age >= to);
		const older = [...SUPERS].reverse().find(({ whole: [, to] }) => to > age), newer = SUPERS.find(({ whole: [from] }) => from < age);
		return { active, open, whole, older, newer };
	}
	// Which stages some clues record, in order, and which are missing before the last of them
	function read(ids) {
		const got = STAGES.filter(({ id }) => CLUES.some(clue => clue.stage === id && ids.includes(clue.id))), last = STAGES.indexOf(got.at(-1));
		return { got, last: got.at(-1), missing: STAGES.slice(0, last + 1).filter(stage => !got.includes(stage)) };
	}
	return { STAGES, KINDS, OROGENIES, OCEANS, SUPERS, PLATES, EDGES, CLUES, find, at, read };
})();
