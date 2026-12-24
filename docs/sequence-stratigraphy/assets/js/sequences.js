// The words of sequence stratigraphy: tracts, surfaces, patterns, and North America's big sequences. To add or change one, start here.
// Nothing here touches the page.
const Sequences = (function () {
	// In the order they happen
	const TRACTS = [
		{ id: 'fall', name: 'Falling stage', letters: 'FSST', sea: 'Falling', coast: 'Moves out, and down', pattern: 'Steps down and out', look: 'Sharp-based beach sands, each lower than the last. Rivers cut valleys behind them.', good: 'Thin, clean sands, cut off in mud. They’re easy to miss.' },
		{ id: 'low', name: 'Lowstand', letters: 'LST', sea: 'Starting to rise, slowly', coast: 'Still moves out, and up', pattern: 'Builds out, then up', look: 'Thick beach and delta sand far out. Valleys start to fill with river sand.', good: 'Often the best sand there is, in valleys and at the old shelf’s edge.' },
		{ id: 'rise', name: 'Transgressive', letters: 'TST', sea: 'Rising fast', coast: 'Backs up onto the land', pattern: 'Steps back', look: 'Gets deeper going up. Thin beds, old shells, burrows, then mud. Estuaries in the valleys.', good: 'Seals and source rock. Coal behind the coast.' },
		{ id: 'high', name: 'Highstand', letters: 'HST', sea: 'Rising, but slowing', coast: 'Moves out again', pattern: 'Builds up, then out', look: 'Gets shallower going up. Wide beaches and deltas, with coastal plain on top.', good: 'Widespread sand, but the next fall may wear off the top.' },
	];
	const SURFACES = [
		{ id: 'boundary', name: 'Sequence boundary', also: 'Subaerial unconformity', when: 'While the sea falls', what: 'Land was bare, and rivers cut into it.', look: 'A sharp, worn surface. River sand or old soil sits on beach or sea beds. Roots, red and grey blotches, missing beds.', log: 'A sudden jump to clean sand', trace: 'It rises and falls along valleys, and it can be far from the last coast.' },
		{ id: 'conformity', name: 'Correlative conformity', also: '', when: 'At the end of the fall', what: 'The same moment, out in the water, where nothing was worn away.', look: 'Hard to see. Mud on mud, or the base of the thickest deep-sea sand.', log: 'Often nothing clear', trace: 'It joins the sequence boundary on land.' },
		{ id: 'regressive', name: 'Regressive surface of marine erosion', also: 'Sharp-based shoreface', when: 'While the sea falls', what: 'Waves reached deeper as the water got shallower, and scraped the sea floor.', look: 'Beach sand sits right on sea mud, with a sharp base, and no gradual change between.', log: 'A sharp base, where you’d expect a funnel', trace: 'Only under falling-stage sand.' },
		{ id: 'turn', name: 'Maximum regressive surface', also: 'Transgressive surface', when: 'When the coast stops going out', what: 'The coast was as far out as it got. From here it backs up.', look: 'Shallowest going up, then deeper. Often merged with the next one.', log: 'The top of the last funnel', trace: 'It’s good to follow: a clear change from out to back.' },
		{ id: 'ravine', name: 'Wave ravinement', also: 'Transgressive surface of erosion', when: 'While the coast backs up', what: 'Waves planed off the old beach as they came in.', look: 'A thin layer of pebbles, shells or shark teeth, with sea mud on top. Sharp burrows, filled with sand.', log: 'A thin spike, then mud', trace: 'It gets younger toward the land.' },
		{ id: 'flood', name: 'Maximum flooding surface', also: '', when: 'When the coast is as far in as it gets', what: 'The deepest water. Hardly any mud reached this far, so it built up very slowly.', look: 'The darkest, finest shale. Lots of tiny fossils, phosphate, sometimes ash.', log: 'The highest gamma ray', trace: 'The best one to match from hole to hole. It goes on for hundreds of kilometres.' },
		{ id: 'small', name: 'Flooding surface', also: 'Top of a parasequence', when: 'Any time the water suddenly deepens', what: 'A small jump to deeper water.', look: 'Sea mud sits sharply on beach sand or coal.', log: 'A sudden jump from clean to muddy', trace: 'One field, or a few. Not across a whole basin.' },
	];
	const STACKS = [
		{ id: 'out', name: 'Progradational', plain: 'Builds out', means: 'More sediment came than there was room for.', look: 'Each one is sandier than the one below.' }, { id: 'up', name: 'Aggradational', plain: 'Builds up', means: 'Sediment just kept up with the room.', look: 'They’re all about the same.' }, { id: 'back', name: 'Retrogradational', plain: 'Steps back', means: 'Room was made faster than sediment could fill it.', look: 'Each one is muddier than the one below.' }, { id: 'down', name: 'Degradational', plain: 'Steps down', means: 'The sea fell, so there was less than no room.', look: 'Each beach is lower than the last, and thinner.' },
	];
	// The shapes a gamma log makes. Left is clean, right is muddy
	const SHAPES = [
		{ id: 'funnel', name: 'Funnel', look: 'Gets cleaner going up', means: 'The water got shallower. A beach or delta built out.' }, { id: 'bell', name: 'Bell', look: 'Clean at the bottom, muddier going up', means: 'A river or tidal channel filled up, or the water got deeper.' }, { id: 'box', name: 'Box', look: 'Clean all through, with sharp ends', means: 'A thick channel, stacked beaches, or dunes.' }, { id: 'saw', name: 'Saw-tooth', look: 'Back and forth in thin beds', means: 'Storm beds, tides, a flood plain, or deep-sea beds.' }, { id: 'flat', name: 'Steady mud', look: 'High, with a spike', means: 'Quiet water. The spike may be the deepest moment.' },
	];
	const ENDS = [
		{ id: 'onlap', name: 'Onlap', look: 'Flat beds end against a slope', means: 'Water or sediment was filling up a low spot.', on: 'Above a sequence boundary, or the sea floor of a slope' }, { id: 'downlap', name: 'Downlap', look: 'Sloping beds end down onto a flatter surface', means: 'A coast or shelf built out over deep water.', on: 'On the maximum flooding surface' }, { id: 'toplap', name: 'Toplap', look: 'Sloping beds end upward at a flat top', means: 'It built out with no room to build up.', on: 'At the top of a coast that built straight out' }, { id: 'truncation', name: 'Truncation', look: 'Beds are cut off at their top', means: 'They were worn away.', on: 'Below a sequence boundary' }, { id: 'offlap', name: 'Offlap', look: 'Each bed ends lower and farther out', means: 'The sea was falling.', on: 'In the falling stage' },
	];
	// Sloss's sequences. Ages are rough: the gaps between are wider in the middle of the continent
	const SLOSS = [
		{ name: 'Sauk', from: 520, to: 470, here: 'Deadwood', rock: 'Sand, then mud and limestone', story: 'The sea crept over a worn-down Shield, and made beach sand as it came.' },
		{ name: 'Tippecanoe', from: 465, to: 410, here: 'Winnipeg, Red River, Stony Mountain, Interlake', rock: 'Sand, then a lot of dolomite', story: 'A warm, shallow sea covered most of the continent.' },
		{ name: 'Kaskaskia', from: 400, to: 325, here: 'Winnipegosis, Prairie Evaporite, Duperow, Birdbear, Bakken, Mission Canyon, Charles', rock: 'Limestone, dolomite, salt and potash', story: 'Reefs, a drying sea, then crinoid shallows. It has the province’s potash, and a lot of its light oil.' },
		{ name: 'Absaroka', from: 320, to: 185, here: 'Nearly all missing. Maybe part of the red Watrous beds', rock: 'Red beds', story: 'Mostly land here, wearing away. That surface traps the oil at Weyburn.' },
		{ name: 'Zuni', from: 175, to: 60, here: 'Shaunavon, Mannville, Viking, the grey shales, Ravenscrag', rock: 'Sand, a great deal of shale, and coal', story: 'The Rockies went up, and pushed the land down in front of them. The last great sea came in.' },
		{ name: 'Tejas', from: 58, to: 0, here: 'Cypress Hills gravel, buried valleys, and what the ice left', rock: 'Gravel and till', story: 'Mostly land. Rivers, then ice.' },
	];
	const ORDERS = [{ name: 'First', from: 50, what: 'Continents splitting and joining' }, { name: 'Second', from: 3, what: 'Ridges speeding up, basins sinking. Sloss’s sequences' }, { name: 'Third', from: 0.5, what: 'Both, and some ice' }, { name: 'Fourth', from: 0.1, what: 'Ice sheets, paced by the Earth’s orbit' }, { name: 'Fifth', from: 0, what: 'Wobbles in the orbit, or a delta switching sides' }];
	const order = million => ORDERS.find(({ from }) => million >= from);
	const COLOURS = { fall: 'tract-fall', low: 'tract-low', rise: 'tract-rise', high: 'tract-high' };
	return { TRACTS, SURFACES, STACKS, SHAPES, ENDS, SLOSS, ORDERS, order, COLOURS };
})();
