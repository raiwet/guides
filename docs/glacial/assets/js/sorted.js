// The questions for sorted deposits: river, lake bed, or the shore between them, and whether
// there was ice nearby. Set out like clues.js, which uses it. Nothing here touches the page.
const Sorted = (function () {
	const ORIGINS = [
		{ id: 'river', name: 'River', long: 'a river', term: 'fluvial', about: 'Running water, which cuts channels and drops sand and gravel as it slows. In front of a glacier it\u2019s called outwash.' },
		{ id: 'lake', name: 'Lake bed', long: 'the bed of a lake', term: 'lacustrine', about: 'Still water, where silt and clay settle out in thin, even layers.' },
		{ id: 'shore', name: 'Delta or beach', long: 'a delta or beach', term: 'lacustrine', about: 'The edge of a lake. A river drops its sand there, or waves work it over.' },
	];
	const ICE = { id: 'ice', name: 'Was there ice nearby?', about: 'Rivers and lakes leave much the same layers with or without a glacier, so this needs its own clues.' };

	const FEATURES = [
		{ id: 'grain', name: 'What it\u2019s made of', ask: 'What\u2019s most of it?', why: 'It\u2019s the first letter of the code. The faster the water, the bigger the pieces it can carry.', choices: [
			{ id: 'gravel', name: 'Gravel', drawing: 'gravel', tells: 'Fast water. Usually a river, though waves can sort gravel on a beach.', words: 'gravel', points: { river: 2, shore: 1, lake: -3 } },
			{ id: 'sand', name: 'Sand', drawing: 'sand', tells: 'Moderate currents. Rivers, deltas and beaches all make sand.', words: 'sand', points: { river: 1, shore: 1, lake: -1 } },
			{ id: 'fines', name: 'Silt and clay', drawing: 'fines', tells: 'Still water. Usually a lake, but rivers leave mud on their floodplains too.', words: 'silt and clay', points: { lake: 2, river: -1, shore: -1 } },
		] },
		{ id: 'bedding', name: 'How it\u2019s layered', ask: 'What do the layers look like?', why: 'It\u2019s the second letter of the code, and shows how the water moved. Scrape the face smooth, then let it dry a little.', choices: [
			{ id: 'none', name: 'No layers', drawing: 'bedNone', tells: 'Massive. Dropped quickly, or stirred up later by roots, frost or digging.', words: 'massive', points: {} },
			{ id: 'flat', name: 'Flat layers, a centimetre or more', drawing: 'bedFlat', tells: 'Flat-bedded. Very fast, shallow water does this, and so do waves on a beach.', words: 'flat-bedded', points: { river: 1, shore: 1 } },
			{ id: 'thin', name: 'Thin, even layers, like pages', drawing: 'bedThin', tells: 'Laminated. Mud and silt settling quietly, with nothing to disturb them.', words: 'finely laminated', points: { lake: 3, river: -2, shore: -1 } },
			{ id: 'trough', name: 'Curved scoops, one cut into the next', drawing: 'bedTrough', tells: 'Trough cross-beds. Underwater dunes moved along a channel, each scooping into the last. The layers slope down the way the water went.', words: 'trough cross-bedded', points: { river: 3, lake: -2 } },
			{ id: 'slanted', name: 'Straight slanting layers, under a metre tall', drawing: 'bedSlanted', tells: 'Planar cross-beds. A gravel or sand bar moved downstream. The layers slope down the way the water went.', words: 'planar cross-bedded', points: { river: 2, lake: -2 } },
			{ id: 'foresets', name: 'Slanting layers several metres tall', drawing: 'bedForesets', tells: 'Foresets. A delta built out into standing water, one slope at a time. The top of the slope is about where the lake level was.', words: 'with tall delta foresets', points: { shore: 3, river: -1, lake: -1 } },
			{ id: 'ripples', name: 'Small ripples', drawing: 'bedRipples', tells: 'Ripples. Gentle currents. Lopsided ones come from flowing water, and even ones from waves.', words: 'ripple cross-laminated', points: { river: 1, shore: 1 } },
		] },
		{ id: 'finds', name: 'Close-up details', ask: 'Can you find any of these?', why: 'Pick every one you see. Several of these are the best evidence for ice.', many: true, choices: [
			{ id: 'shingled', name: 'Stones leaning the same way, like shingles', drawing: 'shingled', tells: 'Imbricated. The current pushed flat stones until they overlapped. Their flat faces slope down towards upstream, so the water came from that side.', words: 'imbricated clasts', points: { river: 2, lake: -1 } },
			{ id: 'climbing', name: 'Ripples climbing over each other', drawing: 'climbing', tells: 'Climbing ripples. Sand was raining down as fast as the ripples moved. Common where a loaded river enters a lake, and on floodplains.', words: 'climbing ripples', points: { shore: 2, river: 1 } },
			{ id: 'pairs', name: 'Pairs, pale then dark, over and over', drawing: 'pairs', tells: 'They may be varves: pale silt each summer, dark clay each winter under the ice cover. One pair is one year. But sudden surges of muddy water leave pairs as well, so not every pair is a year.', words: 'repeating silt and clay couplets', points: { lake: 3, ice: 2, river: -2 } },
			{ id: 'dropped', name: 'Lone stones that dent the layers', drawing: 'dropped', tells: 'Dropstones. They fell from floating ice. Icebergs are the usual cause near a glacier, but winter ice on an ordinary lake can carry stones too.', words: 'dropstones', points: { lake: 2, ice: 3, river: -1 } },
			{ id: 'collapsed', name: 'Layers that sag or are cut by small faults', drawing: 'collapsed', tells: 'Collapse. The deposit was built on or against ice, which then melted. A slumping riverbank can look similar, so see how far it goes.', words: 'collapse faults and sagging beds', points: { ice: 3 } },
			{ id: 'tilllumps', name: 'Lumps or layers of till', drawing: 'tillLumps', tells: 'The glacier was close enough to drop or slide till into it. A river cutting into an old till bank can pick up lumps as well.', words: 'lumps or layers of till', points: { ice: 2 } },
			{ id: 'roots', name: 'Roots, soil or bits of plants', drawing: 'roots', tells: 'Dry or living ground, for a while at least. Few plants grow right beside a glacier. A glacial lake can drain and fill again, though, with a plant layer between.', words: 'roots or plant remains', points: { ice: -2, lake: -1 } },
		] },
		{ id: 'sideways', name: 'Following a layer', ask: 'If you follow one layer sideways, what happens?', why: 'Walk along it as far as you can. This is one of the quickest ways to tell a river from a lake.', choices: [
			{ id: 'steady', name: 'It goes on and on, hardly changing', drawing: 'sideSteady', tells: 'A lake bed. The same mud settled over the whole floor.', words: 'laterally continuous', points: { lake: 3, river: -2 } },
			{ id: 'patchy', name: 'It pinches out or gets cut off', drawing: 'sidePatchy', tells: 'A river. Channels keep shifting, and cut into what they left before.', words: 'lenses and channels that pinch out', points: { river: 3, lake: -2 } },
			{ id: 'sloping', name: 'It\u2019s a gently tilted sheet', drawing: 'sideSloping', tells: 'A beach face, or the outer slope of a delta.', words: 'gently dipping sheets', points: { shore: 2, lake: -1 } },
		] },
		{ id: 'upward', name: 'Bottom to top', ask: 'How does it change going up?', why: 'Start at the base and work up, noting the size of the grains.', choices: [
			{ id: 'finer', name: 'It gets finer', drawing: 'upFiner', tells: 'A channel filling in: gravel at the bottom, sand, then mud. It can also mean the ice was backing away.', words: 'fining upward', points: { river: 2 } },
			{ id: 'coarser', name: 'It gets coarser', drawing: 'upCoarser', tells: 'A delta building out over lake mud. It can also mean the ice was coming closer.', words: 'coarsening upward', points: { shore: 3, river: -1 } },
			{ id: 'same', name: 'It stays the same', drawing: 'upSame', tells: 'Steady conditions. That doesn\u2019t favour anything.', words: 'no change upward', points: {} },
			{ id: 'jumpy', name: 'It jumps about, fine and coarse', drawing: 'upJumpy', tells: 'The water rose and fell a lot. Meltwater does that every day and every summer, but floods on any river do as well.', words: 'abrupt changes in grain size', points: { river: 1, lake: -1, ice: 1 } },
		] },
		{ id: 'pebbles', name: 'The stones', ask: 'What are the stones like?', why: 'Water rounds stones quickly. How round they are shows how far they came.', choices: [
			{ id: 'round', name: 'Rounded', drawing: 'pebblesRound', tells: 'They rolled a good way in running water or waves.', words: 'rounded clasts', points: { river: 1, shore: 1 } },
			{ id: 'flattened', name: 'Smooth and flat, like skipping stones', drawing: 'pebblesFlat', tells: 'Waves slide stones back and forth on a beach. Slabby rock like shale makes flat stones anywhere, so check what they\u2019re made of.', words: 'smooth, disc-shaped clasts', points: { shore: 1 } },
			{ id: 'blunt', name: 'Only the corners are worn', drawing: 'pebblesBlunt', tells: 'They haven\u2019t gone far. Near a glacier you may still find flat faces, though scratches wear off within a short trip.', words: 'subangular clasts', points: { river: 1, ice: 1 } },
			{ id: 'none', name: 'There aren\u2019t any', drawing: 'pebblesNone', tells: 'Normal for the middle of a lake, and for plenty of river sand.', words: 'no clasts', points: { lake: 1 } },
		] },
		{ id: 'source', name: 'Where the stones came from', ask: 'Do any come from far away?', why: 'Compare them with the local bedrock. A stone that doesn\u2019t belong had to be carried in.', choices: [
			{ id: 'far', name: 'Yes, some don\u2019t match', drawing: 'sourceFar', tells: 'Granite on the Prairies came from the Canadian Shield, by glacier. It shows ice crossed the area at some point. Today\u2019s rivers rework the same stones, so it\u2019s a weak clue for this deposit.', words: 'far-travelled rock types', points: { ice: 1 } },
			{ id: 'local', name: 'No, they\u2019re all local', drawing: 'sourceLocal', tells: 'Nothing here needs a glacier. It could be older than the ice. In Saskatchewan, gravels without Shield rocks are often preglacial.', words: 'local rock types only', points: { ice: -2 } },
		] },
		{ id: 'base', name: 'The bottom edge', ask: 'What does its lower contact look like?', why: 'It shows how the water arrived.', choices: [
			{ id: 'cut', name: 'It cuts down into what\u2019s below', drawing: 'baseCut', tells: 'A channel. The river dug before it dropped anything. Look for the biggest stones along the bottom.', words: 'erosional', points: { river: 3, lake: -2 } },
			{ id: 'drape', name: 'It drapes over the bumps', drawing: 'baseDrape', tells: 'Mud settling through still water covers hills and hollows alike, like snow.', words: 'draped over the surface below', points: { lake: 3, river: -2 } },
			{ id: 'gradual', name: 'It fades into what\u2019s below', drawing: 'baseGradual', tells: 'A slow change, like a lake getting shallower as a delta moves in.', words: 'gradational', points: { shore: 2, lake: 1, river: -1 } },
			{ id: 'even', name: 'Sharp and flat', drawing: 'baseEven', tells: 'A sudden change, but not one that says much. Look along it for scours.', words: 'sharp and planar', points: {} },
		] },
		{ id: 'landform', name: 'The shape of the land', ask: 'What\u2019s it part of?', why: 'Step back. An air photo or elevation map often answers this better than the deposit itself.', choices: [
			{ id: 'esker', name: 'A long, winding ridge', drawing: 'landEsker', tells: 'An esker: the bed of a river that ran in a tunnel under the ice. Few landforms say \u201cglacier\u201d as clearly.', words: 'an esker-like ridge', points: { river: 2, ice: 3 } },
			{ id: 'kettles', name: 'A plain with round hollows', drawing: 'landKettles', tells: 'Pitted outwash. Blocks of ice were buried in the gravel, then melted and left kettles.', words: 'a plain with kettles', points: { river: 2, ice: 3 } },
			{ id: 'mound', name: 'A steep mound', drawing: 'landMound', tells: 'It could be a kame: sand and gravel that filled a hole in the ice, or piled up against it.', words: 'an isolated mound', points: { river: 1, shore: 1, ice: 2 } },
			{ id: 'claypan', name: 'A very flat plain', drawing: 'landFlat', tells: 'Lake floors are some of the flattest ground there is. The Regina Plain is one.', words: 'a flat lake plain', points: { lake: 3, river: -1 } },
			{ id: 'fronted', name: 'A flat top with a steep front', drawing: 'landDelta', tells: 'A delta, left high and dry when the lake drained. Its flat top marks the old water level.', words: 'a flat-topped, steep-fronted landform', points: { shore: 3 } },
			{ id: 'strand', name: 'A low ridge at one height', drawing: 'landBeach', tells: 'A beach ridge. It follows the old shoreline, so it stays level across the country. An esker goes up and down.', words: 'a level beach ridge', points: { shore: 3 } },
			{ id: 'valley', name: 'The bottom of a valley with a river in it', drawing: 'landValley', tells: 'It could simply be that river\u2019s own work, long after the ice left.', words: 'a modern valley floor', points: { river: 2, ice: -2 } },
		] },
	];

	const all = origin => origin.fits.length + origin.against.length;
	function notesFor(origins, verdict, ice) {
		const notes = [], [first, second] = origins, decided = verdict === 'points' || verdict === 'leans';
		const inFavour = origin => origin.fits.reduce((sum, clue) => sum + clue.points, 0);
		if (inFavour(first) >= 4 && inFavour(second) >= 4 && !decided) notes.push('Rivers run into lakes, so you may be looking at both. See if the clues come from different layers, and do each on its own.');
		if (decided && first.id === 'lake' && ice.fits.some(({ choice }) => choice.id === 'dropped')) notes.push('If stones make up much of it, not just the odd one, go back to the first question and try \u201ca mix\u201d.');
		if (decided && !all(ice)) notes.push('Nothing yet says whether a glacier was involved.');
		return notes;
	}

	// "Glaciofluvial" only when there's evidence of ice
	function termFor(origin, ice) {
		const glacial = `glacio${origin.term}`, reasons = ice.fits.slice(0, 2).map(({ choice }) => choice.words).join('; ');
		if (ice.verdict === 'points') return `Signs of ice nearby (${reasons}) make it ${glacial}.`;
		if (ice.verdict === 'leans') return `Some sign of ice nearby (${reasons}), so it may be ${glacial}.`;
		return `No clear sign of ice, so it\u2019s safest to call it ${origin.term}.`;
	}

	// ── The facies code (Miall, 1978, with later additions) ──
	const GRAIN = { gravel: ['G', 'gravel'], sand: ['S', 'sand'], fines: ['F', 'fines (silt and clay)'] };
	const LETTERS = { m: 'massive', h: 'flat-bedded', l: 'laminated', t: 'trough cross-bedded', p: 'planar cross-bedded', fo: 'delta foresets', r: 'rippled' };
	const BEDDING = {
		gravel: { none: 'm', flat: 'h', thin: 'h', trough: 't', slanted: 'p', foresets: 'fo' },
		sand: { none: 'm', flat: 'h', thin: 'l', trough: 't', slanted: 'p', foresets: 'fo', ripples: 'r' },
		fines: { none: 'm', flat: 'l', thin: 'l', ripples: 'l' },
	};
	function codeFor({ grain, bedding, finds = [] }) {
		if (!grain) return null;
		const letter = BEDDING[grain][bedding], parts = [GRAIN[grain], ...(letter ? [[letter, LETTERS[letter]]] : [])];
		if (letter && finds.includes('shingled') && grain === 'gravel' && letter === 'm') parts.push(['i', 'imbricated']);
		if (letter && finds.includes('pairs') && grain === 'fines' && letter === 'l') parts.push(['v', 'in repeating pairs (rhythmites or varves)']);
		if (letter && finds.includes('dropped') && grain !== 'gravel') parts.push(['(d)', 'with dropstones']);
		return { code: parts.map(([letters]) => letters).join(''), parts, complete: Boolean(letter), clash: Boolean(bedding && !letter) };
	}

	// The written description, as sentences
	function describe({ words, code, colour, rocks }) {
		const sentences = [], [grain] = words('grain'), body = [colour, ...words('bedding'), ...words('upward')].filter(Boolean);
		if (grain || body.length) sentences.push(`${grain || 'Sorted sediment'}${code && code.complete ? ` (${code.code})` : ''}${body.length ? `: ${body.join(', ')}` : ''}.`);
		if (words('finds').length) sentences.push(`Contains ${words('finds').join('; ')}.`);
		const stones = [...words('pebbles'), ...words('source')];
		if (stones.length) sentences.push(`${stones.join(', ')}${rocks ? `: ${rocks}` : ''}.`); else if (rocks) sentences.push(`Clasts include ${rocks}.`);
		if (words('sideways').length) sentences.push(`Beds: ${words('sideways')[0]}.`);
		if (words('base').length) sentences.push(`Lower contact ${words('base')[0]}.`);
		if (words('landform').length) sentences.push(`Part of ${words('landform')[0]}.`);
		return sentences;
	}

	return { ORIGINS, ICE, FEATURES, notesFor, termFor, codeFor, describe };
})();
