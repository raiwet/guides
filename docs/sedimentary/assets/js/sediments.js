// The things you see in sedimentary rock, and what they mean. To add or change one, start here. Nothing here touches the page.
const Sediments = (function () {
	// Marks and shapes. look: what it is. means: what made it. up: how it shows which way was up, if it does
	const SIGNS = [
		{ id: 'cross', name: 'Cross-beds', look: 'Slanted layers inside a flat bed', means: 'Dunes moved along. The slant goes down the way the current or wind went.', up: 'They curve to meet the bottom gently, and are cut off sharply at the top.', where: 'Rivers, tidal channels and deserts. Desert ones can be metres high.' },
		{ id: 'current', name: 'Current ripples', look: 'Small ridges, steeper on one side', means: 'Slow water or wind, going one way. The steep side faces downstream.', up: 'The crests point up.', where: 'Rivers, tidal flats and sandy sea floors.' },
		{ id: 'wave', name: 'Wave ripples', look: 'Small ridges, the same on both sides, with sharp crests', means: 'Water rocked back and forth, so it was shallow enough for waves to reach the bottom.', up: 'The sharp crests point up, and the troughs are round.', where: 'Lakes, beaches and shallow sea.' },
		{ id: 'hummock', name: 'Hummocky beds', look: 'Gentle humps and hollows, tens of centimetres to metres across', means: 'Big storm waves stirred fine sand on the sea floor.', up: 'Humps bulge up, and layers are cut off beneath them.', where: 'Below where ordinary waves reach, and above where storms do.' },
		{ id: 'graded', name: 'Graded bed', look: 'Coarse at the bottom, fine at the top', means: 'A turbidity current slowed down. The biggest grains settled first.', up: 'Finer is up, nearly always.', where: 'Deep water, below slopes. Floods and storms make them too.' },
		{ id: 'cracks', name: 'Mud cracks', look: 'Many-sided cracks, filled with sand from above', means: 'Mud dried out in the air.', up: 'They narrow downward.', where: 'Tidal flats, lake shores and flood plains.' },
		{ id: 'flutes', name: 'Flutes', look: 'Scoops on the bottom of a sand bed, deep at one end', means: 'A fast, swirling flow dug into mud, then sand filled the holes.', up: 'They’re on the underside. The deep, blunt end is upstream.', where: 'Under beds laid down by turbidity currents.' },
		{ id: 'loads', name: 'Load marks and flames', look: 'Sand sags into mud, and mud squeezes up in points', means: 'Heavy wet sand landed fast on soft mud.', up: 'Flames point up, and sand bulges down.', where: 'Anywhere sand is dumped quickly, like deltas and deep water.' },
		{ id: 'herring', name: 'Herringbone', look: 'Cross-beds slanting one way, then the other', means: 'The current turned around: tides.', up: 'Each set is cut off at the top.', where: 'Tidal channels.' },
		{ id: 'flat', name: 'Flat, thin layers', look: 'Sand in thin, even sheets', means: 'Either very fast, shallow water, or the swash on a beach. In mud, it means still water.', up: 'No.', where: 'Beaches, and rivers in flood.' },
		{ id: 'mats', name: 'Stromatolites', look: 'Wavy or domed fine layers, in limestone or dolomite', means: 'Microbes grew in mats and trapped mud.', up: 'The domes bulge up.', where: 'Shallow, clear water, often too salty for snails.' },
		{ id: 'burrowed', name: 'Burrows', look: 'Tubes and blotches that cross the layers', means: 'Animals lived in the mud or sand. If it’s all churned up, it built up slowly.', up: 'U-shaped ones open upward.', where: 'Anywhere with enough oxygen.' },
	];

	// Trace fossils. zone: the group it’s part of, which says where
	const ZONES = {
		beach: { name: 'Skolithos', what: 'Upright tubes in clean, shifting sand', where: 'Beach and shoreface' }, shelf: { name: 'Cruziana', what: 'Many kinds, mostly level, crawling and feeding', where: 'Between ordinary and storm waves' },
		slope: { name: 'Zoophycos', what: 'Spreading feeding sheets, few kinds', where: 'Quiet, deeper, or low in oxygen' }, deep: { name: 'Nereites', what: 'Neat winding patterns on the mud', where: 'Deep sea floor, between turbidity currents' },
		firm: { name: 'Glossifungites', what: 'Sharp burrows cut into stiff mud, filled with sand from above', where: 'Mud that was buried, then dug up by waves or a river' },
	};
	const BURROWS = [
		{ id: 'skolithos', name: 'Skolithos', zone: 'beach', look: 'Straight upright tubes, like pipes', made: 'Worms that reached up into moving water to eat' },
		{ id: 'ophiomorpha', name: 'Ophiomorpha', zone: 'beach', look: 'Tubes with a knobbly lining, like a corn cob', made: 'Shrimp, who lined their burrows with pellets so the sand wouldn’t fall in' },
		{ id: 'diplocraterion', name: 'Diplocraterion', zone: 'beach', look: 'A U-shape, with curved lines between the arms', made: 'Something that moved up or down as sand came and went' },
		{ id: 'thalassinoides', name: 'Thalassinoides', zone: 'shelf', look: 'Smooth branching tunnels, with Y-shaped joints', made: 'Shrimp and crabs, in firmer mud' },
		{ id: 'teichichnus', name: 'Teichichnus', zone: 'shelf', look: 'A stack of curved lines, like nested spoons', made: 'A worm that shifted its burrow upward as mud built up' },
		{ id: 'planolites', name: 'Planolites', zone: 'shelf', look: 'Plain level tubes, filled with something different', made: 'Worms, eating their way along. Found nearly everywhere' },
		{ id: 'zoophycos', name: 'Zoophycos', zone: 'slope', look: 'Broad swirls, like a rooster’s tail. In core, thin dark lines', made: 'Something sweeping the mud for food' },
		{ id: 'nereites', name: 'Nereites', zone: 'deep', look: 'A tight, neat winding trail', made: 'A grazer that didn’t want to eat the same mud twice' },
	];

	// Places. beds are drawn from the bottom up: [rock, thickness, coarseness 0 to 5, sign], as in the guides' Rocks
	// fits: what the finder looks for. Each is worth its number of points
	const PLACES = [
		{ id: 'fan', name: 'Alluvial fan', beds: [['gravel', 3, 5, 'jagged stones'], ['gravel', 2, 4.4], ['sand', 1, 3, 'flat layers'], ['gravel', 3, 5, 'mud between']], clue: 'Rough gravel with every size mixed in, and sand from floods. Usually red.', why: 'Floods and mud flows spread out at the foot of steep hills.', shape: 'Fans along a fault or a mountain front', fits: { grain: { gravel: 3, sand: 1 }, sign: { none: 2, cross: 1, flat: 1 }, life: { none: 3, plants: 1 }, colour: { red: 2, grey: 1 } } },
		{ id: 'river', name: 'Winding river', beds: [['gravel', 0.8, 4.6, 'worn bottom'], ['sand', 3, 3.4, 'cross-beds'], ['sand', 1.6, 2.4, 'ripples'], ['mud', 2.6, 0.4, 'roots, old soil']], clue: 'Coarse at the bottom, finer going up, with roots at the top.', why: 'The channel moved sideways, then floods laid mud over its old bed.', shape: 'Winding ribbons of sand in mud', fits: { grain: { sand: 3, gravel: 1, mud: 1 }, sign: { cross: 3, current: 2, cracks: 1 }, life: { plants: 3, none: 1 }, colour: { red: 2, grey: 1 } } },
		{ id: 'lake', name: 'Lake', beds: [['mud', 3, 0.2, 'very thin layers'], ['silt', 1, 1, 'ripples'], ['mud', 3, 0.2, 'fish, leaves'], ['lime', 1, 0.8]], clue: 'Fine, even layers with freshwater life, and no sea fossils.', why: 'Still water lets mud settle. Each pair of layers can be one year.', shape: 'A round patch, coarser at its edges', fits: { grain: { mud: 3, lime: 1 }, sign: { flat: 3, wave: 1, graded: 1, cracks: 1 }, life: { plants: 2, none: 1 }, colour: { black: 1, grey: 2 } } },
		{ id: 'desert', name: 'Desert dunes', beds: [['sand', 3, 2.6, 'huge cross-beds'], ['sand', 3, 2.6, 'huge cross-beds'], ['mud', 0.6, 0.4, 'mud cracks'], ['sand', 2, 2.6]], clue: 'Very even, rounded sand, in cross-beds metres high. No mud in it.', why: 'Wind sorts better than anything, and it blows the dust away.', shape: 'Wide sheets', fits: { grain: { sand: 3 }, sign: { cross: 3, cracks: 1 }, life: { none: 3 }, colour: { red: 3, pale: 1 } } },
		{ id: 'delta', name: 'Delta', beds: [['mud', 3, 0.2, 'few burrows'], ['silt', 1.6, 1, 'load marks'], ['sand', 2.4, 2.6, 'ripples, plants'], ['sand', 1.6, 3, 'cross-beds'], ['coal', 0.7, 0.3, 'roots, coal']], clue: 'Gets coarser going up, from sea mud to sand, with plants and coal on top.', why: 'The river keeps building out over its own mud.', shape: 'Lobes, sticking out into the sea', fits: { grain: { sand: 2, mud: 2 }, sign: { current: 2, loads: 3, cross: 1, graded: 1 }, life: { plants: 3, sea: 1 }, colour: { grey: 2, black: 1 } } },
		{ id: 'tidal', name: 'Tidal flat or channel', beds: [['sand', 2, 2.8, 'herringbone'], ['silt', 2, 1.4, 'thin sand and mud'], ['mud', 2, 0.4, 'mud cracks'], ['mud', 1, 0.3, 'roots']], clue: 'Thin sand and mud, over and over. Cross-beds that slant both ways.', why: 'The tide runs in, stops, and runs out again. Mud settles each time it stops.', shape: 'Sheets, cut by winding channels', fits: { grain: { mud: 2, sand: 2 }, sign: { herring: 4, cracks: 2, current: 1, flat: 1 }, life: { sea: 1, burrows: 2, plants: 1 }, colour: { grey: 2 } } },
		{ id: 'shore', name: 'Beach and shoreface', beds: [['mud', 1.6, 0.4, 'burrows'], ['silt', 1.6, 1.4, 'hummocks'], ['sand', 2, 2.2, 'burrows'], ['sand', 2, 3, 'cross-beds'], ['sand', 1.6, 2.8, 'flat layers']], clue: 'Gets coarser and cleaner going up, ending in thin flat layers.', why: 'Waves wash the mud away. The beach builds out over deeper water.', shape: 'Long and straight, along the old coast', fits: { grain: { sand: 3 }, sign: { flat: 2, wave: 2, hummock: 2, cross: 1 }, life: { sea: 2, burrows: 3 }, colour: { pale: 2, grey: 1 } } },
		{ id: 'shelf', name: 'Muddy sea floor', beds: [['mud', 3, 0.2, 'sea shells'], ['silt', 0.7, 1.2, 'hummocks'], ['mud', 3, 0.2, 'burrows'], ['silt', 0.6, 1.2, 'storm bed'], ['mud', 2, 0.2]], clue: 'Dark mud with sea life, and thin sands from storms.', why: 'It’s below ordinary waves. Only big storms move sand this far.', shape: 'Sheets that go on for hundreds of kilometres', fits: { grain: { mud: 3 }, sign: { hummock: 3, graded: 1 }, life: { sea: 3, burrows: 2 }, colour: { grey: 2, black: 1 } } },
		{ id: 'deep', name: 'Deep sea fan', beds: [['sand', 1.6, 2.6, 'graded, flutes'], ['mud', 1.2, 0.2], ['sand', 1.4, 2.4, 'graded'], ['mud', 1.2, 0.2], ['sand', 1.6, 2.6, 'graded'], ['mud', 1.4, 0.2]], clue: 'Sand and mud, bed after bed, each one graded. No wave ripples.', why: 'Turbidity currents run down the slope. Mud settles in between.', shape: 'Fans, at the foot of the slope', fits: { grain: { sand: 2, mud: 2 }, sign: { graded: 4, flutes: 4, loads: 1 }, life: { sea: 1, burrows: 1, none: 1 }, colour: { grey: 2, black: 1 } } },
		{ id: 'reef', name: 'Reef and warm shallows', beds: [['lime', 3, 1.4, 'shells'], ['lime', 3, 3, 'corals'], ['lime', 2, 2, 'round grains'], ['dolomite', 1.4, 1, 'mats, mud cracks']], clue: 'Limestone full of shells and corals, and hardly any sand or mud.', why: 'Living things make it, in warm clear water.', shape: 'Mounds, or a rim along a shelf', fits: { grain: { lime: 4 }, sign: { mats: 3, burrowed: 1, cross: 1, cracks: 1 }, life: { sea: 4 }, colour: { pale: 2, grey: 1 } } },
		{ id: 'pan', name: 'Drying sea or salt flat', beds: [['dolomite', 1.6, 0.8, 'mats'], ['gypsum', 2, 0.8, 'chicken wire'], ['salt', 4, 1, 'cloudy crystals'], ['mud', 0.7, 0.3, 'red mud'], ['salt', 3, 1]], clue: 'Dolomite, then anhydrite, then salt.', why: 'More water dried up than came in. Each mineral drops out in turn.', shape: 'A bowl, with salt in the middle', fits: { grain: { salt: 5 }, sign: { mats: 2, cracks: 2, none: 1 }, life: { none: 3 }, colour: { red: 1, pale: 2 } } },
		{ id: 'ice', name: 'Glacier', beds: [['till', 4, 2.4, 'all sizes'], ['gravel', 1.6, 4.4, 'meltwater'], ['mud', 2, 0.3, 'thin layers, odd stones'], ['till', 3, 2.4]], clue: 'Every size at once, with scratched stones, and thin lake layers with odd stones dropped in.', why: 'Ice carries everything, and doesn’t sort it.', shape: 'Blankets, over scratched rock', fits: { grain: { mixed: 5, gravel: 1 }, sign: { none: 3 }, life: { none: 3 }, colour: { grey: 2 } } },
	];
	const ASK = {
		grain: ['Mostly', [['', 'Not sure'], ['mud', 'Mud or shale'], ['sand', 'Sand'], ['gravel', 'Gravel'], ['mixed', 'Every size, mixed up'], ['lime', 'Limestone or dolomite'], ['salt', 'Salt or anhydrite']]],
		sign: ['Clearest mark', [['', 'Not sure'], ['none', 'None'], ...SIGNS.filter(({ id }) => id !== 'burrowed').map(({ id, name }) => [id, name])]],
		life: ['Signs of life', [['', 'Not sure'], ['none', 'None'], ['plants', 'Roots, leaves or coal'], ['sea', 'Sea shells or corals'], ['burrows', 'Lots of burrows']]],
		colour: ['Colour', [['', 'Not sure'], ['red', 'Red or brown'], ['grey', 'Grey or green'], ['black', 'Black'], ['pale', 'White or pale']]],
	};
	// How well each place fits what's been picked: 0 to 100
	function finder(picked) {
		const given = Object.entries(picked).filter(([kind, value]) => value && ASK[kind]);
		return PLACES.map(place => { const parts = given.map(([kind, value]) => [kind, value, place.fits[kind][value] ?? 0, Math.max(...Object.values(place.fits[kind]))]), most = parts.reduce((sum, [kind]) => sum + ({ grain: 5, sign: 4, life: 3, colour: 1.5 })[kind], 0); return { place, share: most ? 100 * parts.reduce((sum, [kind, , got, top]) => sum + ({ grain: 5, sign: 4, life: 3, colour: 1.5 })[kind] * got / top, 0) / most : 0, off: parts.filter(([, , got]) => !got).map(([kind, value]) => ASK[kind][1].find(([id]) => id === value)[1]) }; }).sort((a, b) => b.share - a.share);
	}

	// Sandstone from its grains, Folk's way: quartz, feldspar and rock fragments, as shares of the three
	function sand(quartz, feldspar, rock) {
		const all = quartz + feldspar + rock, q = 100 * quartz / all, f = feldspar / Math.max(1e-9, feldspar + rock);
		if (q >= 95) return 'Quartz arenite';
		if (q >= 75) return f >= 0.5 ? 'Subarkose' : 'Sublitharenite';
		return f >= 0.75 ? 'Arkose' : f >= 0.5 ? 'Lithic arkose' : f >= 0.25 ? 'Feldspathic litharenite' : 'Litharenite';
	}
	const SANDS = { 'Quartz arenite': 'Nearly all quartz. It’s been around for a long time, or was worn from older sandstone.', Subarkose: 'Mostly quartz, with some feldspar.', Sublitharenite: 'Mostly quartz, with some rock fragments.', Arkose: 'Lots of feldspar. Granite close by, and quick burial.', 'Lithic arkose': 'Feldspar, with a fair share of rock fragments.', 'Feldspathic litharenite': 'Rock fragments, with a fair share of feldspar.', Litharenite: 'Lots of rock fragments. Young mountains or volcanoes close by.' };
	// Where the sand came from (Dickinson's idea)
	const SOURCES = [
		{ id: 'old', name: 'Old, flat continent', mix: [92, 6, 2], clue: 'Nearly all quartz, clean and round', why: 'It was worn down slowly, and everything soft is gone.' }, { id: 'granite', name: 'Granite hills, freshly lifted', mix: [52, 42, 6], clue: 'Lots of pink and white feldspar, and jagged quartz', why: 'It was buried before the feldspar could break down.' },
		{ id: 'arc', name: 'Volcanoes', mix: [14, 38, 48], clue: 'Pieces of lava and plagioclase, and little quartz', why: 'There’s hardly any quartz in andesite.' }, { id: 'belt', name: 'Folded mountains', mix: [62, 8, 30], clue: 'Quartz, chert, and pieces of slate and old sandstone', why: 'Old sedimentary rock was pushed up and worn down again.' },
	];

	// Limestone by how it's packed (Dunham, 1962). grains: 0 to 1, for how much of it's grains
	const LIMES = [
		{ id: 'mudstone', name: 'Mudstone', look: 'Lime mud, with under 10% grains', means: 'Still water' }, { id: 'wackestone', name: 'Wackestone', look: 'Grains floating in mud, not touching', means: 'Mostly still water' }, { id: 'packstone', name: 'Packstone', look: 'Grains touching, with mud between', means: 'Some waves' },
		{ id: 'grainstone', name: 'Grainstone', look: 'Grains touching, and no mud', means: 'Waves or currents washed the mud out' }, { id: 'boundstone', name: 'Boundstone', look: 'Grew stuck together, like a reef', means: 'Corals, sponges or mats, in place' }, { id: 'crystalline', name: 'Crystalline', look: 'All crystals. You can’t tell what it was', means: 'It was changed later' },
	];

	// What happens after burial
	const CHANGES = [
		{ id: 'pack', name: 'Compaction', what: 'The weight above packs grains closer and pushes water out. Mud loses far more than sand.', pores: 'Shrinks them' }, { id: 'quartz', name: 'Quartz cement', what: 'New quartz grows on the grains, mostly above 80 °C.', pores: 'Fills them' }, { id: 'calcite', name: 'Calcite cement', what: 'Calcite fills the gaps, often early on. It can wash back out later.', pores: 'Fills them' },
		{ id: 'clay', name: 'Clay cement', what: 'Kaolinite, illite or chlorite grow in the gaps. Hairy illite hardly fills them, but it stops oil from moving.', pores: 'Clogs them' }, { id: 'melt', name: 'Dissolution', what: 'Acid water dissolves feldspar, shells or cement, and leaves holes.', pores: 'Opens them' }, { id: 'dolomite', name: 'Dolomitization', what: 'Magnesium swaps in for calcium. The new crystals can leave more room between them.', pores: 'Often opens them' },
	];
	return { SIGNS, ZONES, BURROWS, PLACES, ASK, finder, sand, SANDS, SOURCES, LIMES, CHANGES };
})();
