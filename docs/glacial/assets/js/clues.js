// What to look at in a glacial deposit, what each thing you might see tells you, and how it's
// written up. The first question, SORTING, picks between two sets: MIX for diamictons, and
// SORTED (in sorted.js) for what water has sorted. Nothing here touches the page. Where it comes from is in the README.
//
// The features, in the order they're asked:
//   id, name, ask     the question
//   why               why it's worth looking at
//   many              true if you can pick more than one
//   choices           id, name, drawing (in drawings.js), tells (what it means),
//                     words (how it's written up), and points: how far it leans towards
//                     (or away from) each origin. For sorted deposits, `ice` is how far it
//                     says a glacier was close by
//   describes         true if it says nothing about origin, only what the deposit is like
// Points: 3 strong, 2 fair, 1 weak, and the same below zero for against. They're this tool's
// own judgement, set from the sources in the README. They aren't from a published scale.
const Clues = (function () {
	const SORTING = { id: 'sorting', name: 'Sorted or a mix', ask: 'Is it sorted, or a mix of everything?', why: 'Water sorts things by size. Ice and mudflows don\u2019t. This decides which questions come next. If there\u2019s more than one layer, do one at a time.', describes: true, choices: [
		{ id: 'mix', name: 'A mix: mud, sand and stones together', drawing: 'sortingMix', tells: 'A diamicton. It could be till, a debris flow, or mud that stones dropped into.', words: '' },
		{ id: 'sorted', name: 'Sorted: mostly one size in each layer', drawing: 'sortingSorted', tells: 'Water did this: a river, a lake, or the shore between them. Layered mud with the odd stone in it counts as sorted too.', words: '' },
	] };

	const MIX_ORIGINS = [
		{ id: 'till', name: 'Till', long: 'till laid down under a glacier', about: 'Spread, smeared and ground up beneath moving ice.' },
		{ id: 'flow', name: 'Debris flow', long: 'a debris flow', about: 'A wet, muddy mass that slid or flowed downhill. It can be off a glacier (then it\u2019s often called flow till), or have nothing to do with ice.' },
		{ id: 'dropstone', name: 'Dropstone mud', long: 'dropstone mud', about: 'Mud that settled in a lake or the sea, with stones dropped in from floating ice.' },
	];

	const MIX_FEATURES = [
		{ id: 'support', name: 'What holds it up', ask: 'Do the stones touch each other?', why: 'It\u2019s the first thing in the code, and it shows how much mud was there when it formed.', choices: [
			{ id: 'matrix', name: 'No, they float in finer material', drawing: 'matrix', tells: 'Matrix-supported. Most tills look like this, but so do most muddy debris flows and dropstone muds. On its own it settles nothing.', words: 'matrix-supported', points: {} },
			{ id: 'clast', name: 'Yes, they mostly touch', drawing: 'clast', tells: 'Clast-supported. Unusual for till laid down under ice. Think of a stony debris flow, or a till whose mud has been washed out.', words: 'clast-supported', points: { flow: 1, till: -1, dropstone: -2 } },
		] },
		{ id: 'amount', name: 'How many stones', ask: 'How much of the face is stones?', why: 'Compare it with the drawings, which are drawn to those amounts. People nearly always guess too high.', describes: true, choices: [
			{ id: 'few', name: 'About 3%', drawing: 'amount3', tells: 'Clast-poor. Common where ice crossed shale or lake clay, as on much of the Prairies.', words: 'about 3% clasts' },
			{ id: 'some', name: 'About 10%', drawing: 'amount10', tells: 'A very ordinary amount for a till.', words: 'about 10% clasts' },
			{ id: 'many', name: 'About 20%', drawing: 'amount20', tells: 'Stony. Common where ice crossed hard bedrock, like the Canadian Shield.', words: 'about 20% clasts' },
			{ id: 'most', name: 'About 35%', drawing: 'amount35', tells: 'Very stony, and close to clast-supported.', words: 'about 35% clasts' },
		] },
		{ id: 'structure', name: 'Layering', ask: 'Is there any layering?', why: 'Ice mixes things up. Water sorts them into layers. Clean the face well first: a smeared face always looks massive.', choices: [
			{ id: 'massive', name: 'None: the same all through', drawing: 'massive', tells: 'Massive. Fits a till that was thoroughly mixed, but debris flows and dropstone muds can be massive too.', words: 'massive', points: { till: 1 } },
			{ id: 'stratified', name: 'Some layers, over a tenth of it', drawing: 'stratified', tells: 'Stratified. Points to flows arriving one after another, or water. Till that melted out of still ice can keep faint layers as well.', words: 'stratified', points: { flow: 2, dropstone: 1, till: -1 } },
			{ id: 'graded', name: 'Bigger stones at the bottom or top', drawing: 'graded', tells: 'Graded. The stones had time to sort themselves as it moved or settled, which happens in a flow.', words: 'graded', points: { flow: 2, till: -2 } },
			{ id: 'laminated', name: 'Fine layers all through', drawing: 'laminated', tells: 'Laminated. Quiet water. But shearing under ice can make thin layers too, so check whether they\u2019re even and flat (water) or streaky and folded (shearing).', words: 'laminated', points: { dropstone: 2, till: -1 } },
		] },
		{ id: 'details', name: 'Close-up details', ask: 'Can you find any of these?', why: 'These are the most telling clues of all. Pick every one you see, and take your time.', many: true, choices: [
			{ id: 'shear', name: 'Thin sheets or slick, sheared surfaces', drawing: 'shear', tells: 'It breaks into thin plates (fissile) or has polished shear surfaces. Moving ice does this. Debris flows can shear as well, but less evenly.', words: 'fissile, with shear surfaces', code: 's', points: { till: 2 } },
			{ id: 'pavement', name: 'A row of flat-topped, scratched boulders', drawing: 'pavement', tells: 'A boulder pavement, planed off by ice sliding over it. One of the best signs of a glacier\u2019s bed. The scratches all run the way the ice went.', words: 'with a striated boulder pavement', code: 'p', points: { till: 3, flow: -1, dropstone: -1 } },
			{ id: 'lobes', name: 'Rounded noses, or chunks of soft sediment', drawing: 'lobes', tells: 'Flow noses and rafts of soft sediment. A mass moved as a tongue and carried lumps along. Ice can carry rafts too, but they\u2019re usually smeared out.', words: 'with flow noses and soft-sediment rafts', code: 'r', points: { flow: 3 } },
			{ id: 'ripples', name: 'Ripples or cross-beds', drawing: 'ripples', tells: 'Running water was there, at least now and then. Thin sandy bits with ripples can sit inside till too, from water under the ice.', words: 'with rippled or cross-bedded sand', code: 'c', points: { dropstone: 1, flow: 1, till: -1 } },
			{ id: 'bent', name: 'Layers bent under a stone', drawing: 'bent', tells: 'A dropstone. It fell from floating ice, dented the soft layers below, and later layers draped over it. Look for both: bent below and draped above.', words: 'with dropstones bending the laminae below', points: { dropstone: 3, till: -1, flow: -1 } },
		] },
		{ id: 'shape', name: 'Stone shape', ask: 'What shape are most of the stones?', why: 'Dig out twenty or so and look at them together. It shows how they travelled, though not always how they were dropped.', choices: [
			{ id: 'faceted', name: 'Flat faces, blunted edges', drawing: 'faceted', tells: 'Ground down at the bottom of a glacier. Some are bullet-shaped, with a smooth front and a plucked back. A debris flow can pick these up from an older till, so look for other clues as well.', words: 'faceted with blunted edges', points: { till: 2 } },
			{ id: 'angular', name: 'Sharp corners', drawing: 'angular', tells: 'They haven\u2019t been ground against anything. They fell from a slope or rode on top of the ice.', words: 'angular', points: { flow: 1, till: -1 } },
			{ id: 'rounded', name: 'Smooth and round', drawing: 'rounded', tells: 'Rounded by a river before anything else happened. They say what the ice or flow crossed, not how this formed.', words: 'rounded', points: {} },
		] },
		{ id: 'scratches', name: 'Scratches', ask: 'Do the stones have scratches?', why: 'Wash them and tilt them in low light. Limestone, dolostone and shale scratch well. Granite and quartzite hardly do, so their not having any means little.', choices: [
			{ id: 'many', name: 'Lots, often in the same direction', drawing: 'scratched', tells: 'They were dragged along under ice. Few other things do this well. Remember that it\u2019s about the stones: they can be moved again later.', words: 'many striated', points: { till: 2, dropstone: 1 } },
			{ id: 'few', name: 'A few', drawing: 'scratchedFew', tells: 'There was a glacier involved somewhere. It doesn\u2019t say it was here.', words: 'a few striated', points: { till: 1 } },
			{ id: 'none', name: 'None', drawing: 'scratchedNone', tells: 'Weak evidence against till, and none at all if they\u2019re granite or quartzite.', words: 'none striated', points: { till: -1, flow: 1 } },
		] },
		{ id: 'alignment', name: 'Which way stones point', ask: 'Do the long stones line up?', why: 'To do it properly, measure the long axis of about 50 stones. It\u2019s a famous clue, but a weaker one than it seems: tills and debris flows overlap a lot.', choices: [
			{ id: 'strong', name: 'Yes, mostly one way', drawing: 'aligned', tells: 'A strong fabric. Common in till, where it follows the ice. Debris flows can line stones up too, so it only leans.', words: 'strongly aligned', points: { till: 1, dropstone: -1 } },
			{ id: 'weak', name: 'Sort of', drawing: 'alignedWeak', tells: 'A weak fabric. It fits nearly anything.', words: 'weakly aligned', points: {} },
			{ id: 'random', name: 'No, every which way', drawing: 'alignedRandom', tells: 'No fabric. Stones that dropped through water land any way up, and some debris flows look the same.', words: 'with no preferred alignment', points: { dropstone: 2, flow: 1, till: -1 } },
		] },
		{ id: 'contact', name: 'The bottom edge', ask: 'What does its lower contact look like?', why: 'If you can only dig one more hole, dig it here. It shows what happened as the deposit arrived.', choices: [
			{ id: 'sheared', name: 'Smeared or folded into what\u2019s below', drawing: 'contactSheared', tells: 'Something heavy dragged across the bed and mixed it in. Typical of moving ice.', words: 'sheared, with the bed below mixed in', points: { till: 3, dropstone: -2 } },
			{ id: 'flat', name: 'Sharp and flat', drawing: 'contactFlat', tells: 'It could be ice planing the bed off, or a flow gliding over it. Look along it for scratches or smearing.', words: 'sharp and planar', points: { till: 1, flow: 1 } },
			{ id: 'channel', name: 'Sharp, filling a dip or channel', drawing: 'contactChannel', tells: 'Flows follow low ground and fill it up.', words: 'sharp, filling a channel', points: { flow: 2 } },
			{ id: 'gradual', name: 'It fades into what\u2019s below', drawing: 'contactGradual', tells: 'No sudden arrival. Mud kept settling while more and more stones dropped in.', words: 'gradational', points: { dropstone: 3, till: -2, flow: -1 } },
		] },
		{ id: 'firmness', name: 'How hard it is', ask: 'How hard is it to dig?', why: 'The weight of ice squeezes sediment. So does drying out, or being buried, so it\u2019s a weak clue.', choices: [
			{ id: 'dense', name: 'Very hard: a pick bounces', drawing: 'dense', tells: 'Dense. Fits till that carried the weight of a glacier. Dried clay can be just as hard, and a glacier can squeeze lake mud too.', words: 'very dense', points: { till: 1 } },
			{ id: 'firm', name: 'Firm: a knife goes in', drawing: 'firm', tells: 'In between. It doesn\u2019t help much.', words: 'firm', points: {} },
			{ id: 'soft', name: 'Soft: a thumb goes in', drawing: 'soft', tells: 'It probably never had a glacier on top of it. Weathering and water can soften a till, though.', words: 'soft', points: { dropstone: 1, flow: 1, till: -1 } },
		] },
		{ id: 'fossils', name: 'Shells', ask: 'Are there any shells?', why: 'Whole shells still in their living position mean water was there. Broken ones only mean the ice or flow crossed something with shells in it.', choices: [
			{ id: 'whole', name: 'Whole, and where they lived', drawing: 'shells', tells: 'Something lived in this mud, so it was under water as it built up.', words: 'whole shells in life position', points: { dropstone: 3, till: -3, flow: -2 } },
			{ id: 'broken', name: 'Broken bits', drawing: 'shellBits', tells: 'Picked up from older sediment. Tills often have them.', words: 'broken shell fragments', points: {} },
			{ id: 'none', name: 'None', drawing: 'shellsNone', tells: 'Normal for all three. It rules nothing out.', words: 'no shells seen', points: {} },
		] },
		{ id: 'setting', name: 'What\u2019s around it', ask: 'What is it sitting on or beside?', why: 'A deposit is easier to read with its neighbours. Look above, below and up the slope.', choices: [
			{ id: 'bedrock', name: 'Scratched, polished bedrock', drawing: 'settingBedrock', tells: 'A glacier slid over this exact spot. Whatever lies right on top was likely put there by it.', words: 'on striated bedrock', points: { till: 2 } },
			{ id: 'lake', name: 'Layered silt and clay', drawing: 'settingLake', tells: 'There was a lake or sea here. Ice can ride over lake beds as well, so check the contact.', words: 'with laminated silt and clay', points: { dropstone: 2 } },
			{ id: 'slope', name: 'A steep slope or a fan', drawing: 'settingSlope', tells: 'Somewhere for it to have come down from. Slopes that never saw a glacier make diamictons too.', words: 'at the foot of a slope', points: { flow: 2 } },
			{ id: 'plain', name: 'Open, rolling ground for miles', drawing: 'settingPlain', tells: 'A sheet that covers a whole region is hard to make any other way than under an ice sheet.', words: 'part of a widespread sheet', points: { till: 2, flow: -2 } },
		] },
		{ id: 'texture', name: 'The fine part', ask: 'What does the finer material feel like?', why: 'Wet a bit and roll it. It tells you what the ice or flow crossed, and helps to match one layer to another.', describes: true, choices: [
			{ id: 'clay', name: 'Sticky: rolls into a long thread', drawing: 'textureClay', tells: 'Clayey. Typical where ice crossed shale or lake beds.', words: 'clayey matrix' },
			{ id: 'silt', name: 'Smooth, like flour', drawing: 'textureSilt', tells: 'Silty. Glaciers grind rock into silt, so it\u2019s common in till.', words: 'silty matrix' },
			{ id: 'sand', name: 'Gritty: won\u2019t roll', drawing: 'textureSand', tells: 'Sandy. Typical where ice crossed granite, gneiss or sandstone.', words: 'sandy matrix' },
		] },
		{ id: 'fizz', name: 'Acid test', ask: 'Does it fizz in dilute acid?', why: 'It shows how much ground-up limestone and dolostone is in it. That doesn\u2019t say how it formed, but it helps to tell one Prairie till from another (see Saskatchewan, at the bottom of the page). Wear eye protection.', describes: true, choices: [
			{ id: 'strong', name: 'Strongly', drawing: 'fizzStrong', tells: 'Plenty of carbonate, carried in from limestone and dolostone.', words: 'strong reaction to HCl' },
			{ id: 'weak', name: 'A little', drawing: 'fizzWeak', tells: 'Some carbonate, or mostly dolomite, which barely fizzes unless it\u2019s powdered.', words: 'weak reaction to HCl' },
			{ id: 'none', name: 'No', drawing: 'fizzNone', tells: 'None, or it\u2019s been leached. Rain dissolves carbonate from the top down, so test deeper as well.', words: 'no reaction to HCl' },
		] },
	];

	const KINDS = { mix: { origins: MIX_ORIGINS, features: MIX_FEATURES }, sorted: { origins: Sorted.ORIGINS, features: Sorted.FEATURES } };
	const NOTHING = { origins: [], features: [] };
	const kindOf = picks => KINDS[picks.sorting] || NOTHING;
	const featuresFor = picks => [SORTING, ...kindOf(picks).features];
	const featureOf = id => [...MIX_FEATURES, ...Sorted.FEATURES].find(feature => feature.id === id);
	// The choices made for a feature, as a list
	const pickedIn = (feature, picks) => feature.choices.filter(choice => [].concat(picks[feature.id] || []).includes(choice.id));
	const STRENGTH = { 1: 'weak', 2: 'fair', 3: 'strong' };

	// ── Weighing it up ───────────────────────────
	// picks: { support: 'matrix', details: ['shear'] … }
	function weigh(picks) {
		if (!KINDS[picks.sorting]) return { origins: [], verdict: 'early', seen: 0, notes: [], next: SORTING };
		const clues = kindOf(picks).features.flatMap(feature => feature.describes ? [] : pickedIn(feature, picks).map(choice => ({ feature, choice })));
		const score = origin => {
			const leaning = clues.map(clue => ({ ...clue, points: (clue.choice.points || {})[origin.id] || 0 })).filter(clue => clue.points).sort((a, b) => Math.abs(b.points) - Math.abs(a.points));
			return { ...origin, score: leaning.reduce((sum, clue) => sum + clue.points, 0), fits: leaning.filter(clue => clue.points > 0), against: leaning.filter(clue => clue.points < 0) };
		};
		const origins = kindOf(picks).origins.map(score).sort((a, b) => b.score - a.score);
		const [first, second] = origins, lead = first.score - second.score, seen = new Set(clues.map(clue => clue.feature.id)).size;
		// It never says "is"
		const verdict = seen < 3 ? 'early' : first.score >= 6 && lead >= 4 ? 'points' : first.score >= 3 && lead >= 2 ? 'leans' : 'open';
		if (picks.sorting === 'mix') return { origins, verdict, seen, notes: notesFor(picks, first, verdict), next: nextToCheck(picks, first, second) };
		// For sorted deposits, whether there was ice is a question of its own
		const ice = score({ ...Sorted.ICE });
		ice.verdict = ice.score >= 4 ? 'points' : ice.score >= 2 ? 'leans' : ice.score <= -2 ? 'against' : 'open';
		return { origins, verdict, seen, ice, notes: Sorted.notesFor(origins, verdict, ice), next: nextToCheck(picks, first, second, verdict === 'points') };
	}

	// Mixed stories, which are common
	function notesFor(picks, first, verdict) {
		const notes = [], details = picks.details || [], decided = verdict === 'points' || verdict === 'leans';
		const fromIce = picks.scratches === 'many' || picks.shape === 'faceted';
		if (decided && first.id === 'flow' && fromIce) notes.push('The stones were ground under a glacier, but a flow seems to have moved them last. That\u2019s common at the edge of melting ice, and is often called flow till.');
		if (decided && first.id === 'dropstone' && (details.includes('shear') || picks.contact === 'sheared' || picks.firmness === 'dense')) notes.push('It may have started as mud in water, with a glacier riding over it later. Both can be true.');
		if (decided && first.id === 'till' && (picks.structure === 'stratified' || details.includes('ripples'))) notes.push('Layers in a till can come from water under the ice, or from debris melting out of ice that had stopped moving (melt-out till).');
		if (details.includes('bent') && details.includes('pavement')) notes.push('A boulder pavement and dropstones together suggest two separate events. Look for a boundary between them, and describe each part on its own.');
		if (picks.fossils === 'whole' && first.id !== 'dropstone') notes.push('Whole shells in place are hard to explain without standing water. Check that they really are where they lived.');
		return notes;
	}

	// The unanswered question that could best split the two leading origins
	// (or, once that's settled for a sorted deposit, that could best say whether there was ice)
	function nextToCheck(picks, first, second, settled) {
		const open = kindOf(picks).features.filter(feature => !feature.describes && !pickedIn(feature, picks).length);
		const power = feature => Math.max(...feature.choices.map(({ points = {} }) => settled ? Math.abs(points.ice || 0) : Math.abs((points[first.id] || 0) - (points[second.id] || 0))));
		return open.sort((a, b) => power(b) - power(a))[0] || null;
	}

	// ── The facies code (Eyles and others, 1983) ──
	function codeFor(picks) {
		if (picks.sorting === 'sorted') return Sorted.codeFor(picks, pickedIn);
		if (!picks.support && !picks.structure) return null;
		const support = { matrix: 'm', clast: 'c' }[picks.support], structure = { massive: 'm', stratified: 's', graded: 'g', laminated: picks.support === 'clast' ? 's' : 'l' }[picks.structure];
		const endings = pickedIn(featureOf('details'), picks).filter(choice => choice.code);
		const parts = [['D', 'diamicton'], ...(support ? [[support, { m: 'matrix-supported', c: 'clast-supported' }[support]]] : []), ...(support && structure ? [[structure, { m: 'massive', s: 'stratified', g: 'graded', l: 'laminated' }[structure]]] : []),
			...endings.map(({ code }) => [`(${code})`, { s: 'sheared', p: 'with a clast pavement', r: 'with signs of flow (resedimented)', c: 'with signs of currents' }[code]])];
		return { code: parts.map(([letters]) => letters).join(''), parts, complete: Boolean(support && structure) };
	}

	// ── The written description ──────────────────
	const capital = text => text.charAt(0).toUpperCase() + text.slice(1);
	function describe(picks, { colour = '', rocks = '' } = {}) {
		const words = id => pickedIn(featureOf(id), picks).map(choice => choice.words), code = codeFor(picks), sentences = [];
		const tidy = text => text.trim().replace(/[.\s]+$/, '');
		if (picks.sorting === 'sorted') return Sorted.describe({ words, code, colour: tidy(colour).toLowerCase(), rocks: tidy(rocks) }).map(capital).join(' ');
		const body = [tidy(colour).toLowerCase(), ...words('texture'), ...words('support'), ...words('structure'), ...words('firmness'), ...words('fizz')].filter(Boolean);
		if (body.length || code) sentences.push(`Diamicton${code && code.complete ? ` (${code.code})` : ''}${body.length ? `: ${body.join(', ')}` : ''}.`);
		const stones = [...words('amount'), ...words('shape'), ...words('scratches'), ...words('alignment')];
		if (stones.length || tidy(rocks)) sentences.push(`${words('amount').length ? '' : 'Clasts '}${stones.join(', ')}${tidy(rocks) ? `${stones.length ? '; ' : 'include '}${stones.length ? 'rock types: ' : ''}${tidy(rocks)}` : ''}.`);
		if (words('details').length) sentences.push(`${words('details').map(text => text.replace(/^with /, '')).join('; ')}.`);
		if (words('contact').length) sentences.push(`Lower contact ${words('contact')[0]}.`);
		if (words('fossils').length) sentences.push(`${words('fossils')[0]}.`);
		if (words('setting').length) sentences.push(`Found ${words('setting')[0]}.`.replace('Found part of', 'Part of'));
		return sentences.map(capital).join(' ');
	}
	function interpret(picks) {
		const { origins: [first], verdict, ice } = weigh(picks);
		if (verdict === 'early' || verdict === 'open') return '';
		const reasons = first.fits.slice(0, 3).map(({ choice }) => choice.words.replace(/^with /, ''));
		const term = ice ? ` ${Sorted.termFor(first, ice)}` : '';
		return `Interpretation: the evidence ${verdict === 'points' ? 'points to' : 'leans towards'} ${first.long} (${reasons.join('; ')}).${term}`;
	}

	return { KINDS, STRENGTH, featuresFor, pickedIn, weigh, codeFor, describe, interpret };
})();
