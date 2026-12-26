// The words for dividing up rock: what each means, how big it is next to the others, and a real one. To fix or add one, start here.
// The lessons, problems and tools all read this. Nothing here touches the page.
const Units = (function () {
	// The four systems, and the words that aren't in any of them
	const SYSTEMS = {
		layered: { name: 'Lithostratigraphic units', short: 'layered rock', ask: 'What is this rock, and where does it sit in the pile?', by: 'Rock type and position', rules: 'The North American Stratigraphic Code' },
		unlayered: { name: 'Lithodemic units', short: 'rock with no original layering', ask: 'What is this body of rock?', by: 'Rock type only', rules: 'The North American Stratigraphic Code' },
		crust: { name: 'Tectonic divisions', short: 'pieces of crust', ask: 'Which piece of crust is this, and what happened to it?', by: 'Shared history, structure and age', rules: 'None. It’s common use' },
		time: { name: 'Time units', short: 'time', ask: 'When?', by: 'Age', rules: 'The International Commission on Stratigraphy, and the Code' },
		informal: { name: 'Descriptive terms', short: 'descriptions', ask: 'What shape or kind of thing is it?', by: 'Shape or make-up', rules: 'None. They describe, and don’t rank' },
	};
	// rank: bigger is higher, within a system. ends: words that end a name of this kind
	const TERMS = [
		// ── Layered ──
		['supergroup', 'Supergroup', 'layered', 5, 'Several related groups, or groups and formations, put together.', 'Athabasca Supergroup: all the sandstone and mudstone that fills the Athabasca Basin', 'Only used when it’s needed. Most groups aren’t in one.'],
		['group', 'Group', 'layered', 4, 'Two or more formations that belong together.', 'Mannville Group, or the Missi Group', 'Not every formation is in a group. And a group can hold different formations in different places.'],
		['formation', 'Formation', 'layered', 3, 'The basic unit: a body of layered rock that you can recognize by what it’s made of and where it sits, and that’s big enough to map or to trace between holes.', 'Bakken Formation', 'It isn’t an age. The same formation can be older in one place than another.'],
		['member', 'Member', 'layered', 2, 'A named part of one formation.', 'The middle member of the Bakken, the sandy one between two black shales', 'A formation doesn’t need members, or to be all divided up into them.'],
		['bed', 'Bed', 'layered', 1, 'The smallest named layer. For lava, it’s a flow.', 'A marker bed, like a thin volcanic ash', 'Only beds that are useful get names. In the Madison of Saskatchewan, “beds” is used for bigger units, the way member is elsewhere.'],
		// ── Not layered ──
		['supersuite', 'Supersuite', 'unlayered', 5, 'Suites and complexes put together. It’s the match for a supergroup.', 'Trans-Hudson Igneous Supersuite', 'Rare. You’ll seldom need it.'],
		['suite', 'Suite', 'unlayered', 4, 'Two or more lithodemes of the same class: all igneous, or all metamorphic. It’s the match for a group.', 'Wathaman Intrusive Suite', 'A suite is for one class. A mix of classes is a complex.'],
		['complex', 'Complex', 'unlayered', 4, 'A body of mixed or tangled rock that can’t usefully be pulled apart. It has no fixed rank.', 'Peter Lake Complex, or the Sudbury Igneous Complex', 'It doesn’t mean “complicated”. It means the mixture itself is the unit.'],
		['lithodeme', 'Lithodeme', 'unlayered', 3, 'The basic unit for rock with no original layering to go by: an intrusion, or rock too deformed or cooked to read as layers. It’s the match for a formation.', 'Sahli Granite. A lithodeme is usually named with its rock type, so you rarely see the word itself', 'You can’t say it’s younger because it’s on top. Look at what cuts what, or date it.'],
		// ── Crust ──
		['craton', 'Craton', 'crust', 5, 'An old, thick, stable piece of continent that hasn’t been broken up or squeezed much for a very long time.', 'Superior Craton, or the Sask Craton', 'It’s about being stable, not about being exposed. The Sask Craton is nearly all hidden.'],
		['orogen', 'Orogen', 'crust', 5, 'A belt of crust deformed and heated when plates collided. It was mountains once, whether or not it is now.', 'Trans-Hudson Orogen', 'An orogeny is the event. An orogen is the belt of rock it left.'],
		['province', 'Province', 'crust', 4, 'A large region with its own overall age and style of structure, different from the regions around it. Most are parts of a shield, but national maps count platforms, mountain belts and continental shelves too.', 'Superior Province, or the Hearne Province', 'Nothing to do with Saskatchewan or Manitoba. A geological province crosses those borders.'],
		['domain', 'Domain', 'crust', 3, 'A part of a province or orogen whose rocks, structure, metamorphism or history set it apart from the parts beside it.', 'Glennie Domain', 'It says that a piece is different. It doesn’t say that it came from somewhere else.'],
		['terrane', 'Terrane', 'crust', 3, 'A piece of crust with faults all around it, and a history that doesn’t match its neighbours’. It formed apart from them, and was brought in.', 'Stikine terrane, in British Columbia', 'With two r’s and an e. Terrain is the shape of the land.'],
		// ── Time ──
		['eon', 'Eon', 'time', 5, 'The longest named stretch of time.', 'Proterozoic', 'The rock made in it is an eonothem.'],
		['era', 'Era', 'time', 4, 'A part of an eon.', 'Paleoproterozoic, or Mesozoic', 'The rock made in it is an erathem.'],
		['period', 'Period', 'time', 3, 'A part of an era.', 'Cretaceous', 'The rock made in it is a system. “Cretaceous rock” can be any rock of that age.'],
		// ── Descriptions ──
		['belt', 'Belt', 'informal', 0, 'Any long, narrow strip of rock that has something in common.', 'Pine Lake greenstone belt', 'A greenstone belt is volcanic rock and sediment between granites. One domain can have several.'],
		['batholith', 'Batholith', 'informal', 0, 'A very big body of intrusive rock, usually many plutons. By custom, over 100 km² at the surface.', 'Wathaman Batholith', 'It’s a size and shape. The rock in it can be a lithodeme or a suite.'],
		['pluton', 'Pluton', 'informal', 0, 'One body of igneous rock that cooled underground.', 'Star Lake Pluton', 'A shape again. Named, it’s usually a lithodeme.'],
		['assemblage', 'Assemblage', 'informal', 0, 'Rocks found together that seem to have formed together, such as one volcanic island chain.', 'Flin Flon Arc Assemblage', 'Common in the Shield, where the order has been lost and formations don’t work. The Code doesn’t rank it.'],
		['basin', 'Basin', 'informal', 0, 'A low place in the crust that filled with sediment.', 'Athabasca Basin, or the Williston Basin', 'The basin is the container. The Athabasca Supergroup is what’s in it.'],
		['shield', 'Shield', 'informal', 0, 'Where a continent’s old crystalline rock is at the surface.', 'Canadian Shield', 'It’s made of several cratons, and the orogens between them.'],
		['platform', 'Platform', 'informal', 0, 'Where the same old crust is covered by flat, younger layers.', 'Interior Platform, under the prairies', 'The Shield doesn’t stop at its edge. It goes under.'],
		['zone', 'Zone', 'informal', 0, 'Almost anything with an edge: a shear zone, an ore zone, a zone of fossils, the Reindeer Zone.', 'Needle Falls Shear Zone', 'It tells you very little. Look at the words before it.'],
	].map(([id, name, system, rank, what, real, trap]) => ({ id, name, system, rank, what, real, trap }));
	const find = id => TERMS.find(term => term.id === id);
	const PAIRS = [['bed', 'bed'], ['member', 'below lithodeme, use informal names'], ['formation', 'lithodeme'], ['group', 'suite'], ['supergroup', 'supersuite']];

	// Rock types that end a lithodeme's name, and ones that can end a formation's
	const DEEP = /\b(granites?|granodiorites?|tonalites?|gabbros?|diorites?|monzonites?|syenites?|anorthosites?|gneiss(es)?|migmatites?|schists?|amphibolites?|granulites?|mylonites?|dykes?|dikes?|granitoids?)$/i, SHALLOW = /\b(shales?|sandstones?|limestones?|dolostones?|dolomites?|sand|quartzites?|conglomerates?|chalk|evaporites?|formations?)$/i;
	const ENDS = [
		[/\bsupergroup$/i, 'supergroup'], [/\bgroup$/i, 'group'], [/\b(formation|fm\.?)$/i, 'formation'], [/\b(member|mbr\.?)$/i, 'member'], [/\b(beds?|marker)$/i, 'bed'],
		[/\bsupersuite$/i, 'supersuite'], [/\bsuite$/i, 'suite'], [/\bcomplex$/i, 'complex'], [/\blithodeme$/i, 'lithodeme'],
		[/\bcraton$/i, 'craton'], [/\b(orogen|orogenic belt)$/i, 'orogen'], [/\bprovince$/i, 'province'], [/\b(sub)?domain$/i, 'domain'], [/\bterrane$/i, 'terrane'],
		[/\beon$/i, 'eon'], [/\bera$/i, 'era'], [/\bperiod$/i, 'period'], [/^(hadean|archean|proterozoic|phanerozoic)$/i, 'eon'], [/^((paleo|meso|neo|eo)(archean|proterozoic)|paleozoic|mesozoic|cenozoic)$/i, 'era'], [/^(cambrian|ordovician|silurian|devonian|carboniferous|permian|triassic|jurassic|cretaceous|paleogene|neogene|quaternary)$/i, 'period'],
		[/\bbelt$/i, 'belt'], [/\bbatholith$/i, 'batholith'], [/\b(pluton|stock)$/i, 'pluton'], [/\b(assemblage|collage)$/i, 'assemblage'], [/\bbasin$/i, 'basin'], [/\bshield$/i, 'shield'], [/\bplatform$/i, 'platform'], [/\bzone$/i, 'zone'],
	];
	// What kind of thing a name is, by its last word
	function readName(words) {
		const name = String(words).trim().replace(/\s+/g, ' ').replace(/[.,;]$/, '');
		if (!name) return null;
		if (/^(saskatchewan|manitoba|alberta|ontario|quebec|british columbia)\b.*\bprovince$|^province of/i.test(name)) return { name, political: true };
		for (const [end, id] of ENDS) if (end.test(name)) return { name, term: find(id) };
		if (DEEP.test(name)) return { name, term: find('lithodeme'), byRock: true };
		if (SHALLOW.test(name)) return { name, term: find('formation'), byRock: true };
		return { name, term: null };
	}

	// Which kind of unit to use. origin: sediment, intrusion or unknown. order: yes or no. size: part, one, several, mixed or region
	function choose({ origin, order, size }) {
		if (size === 'region') return { id: 'domain', why: 'It’s a region with many rock units in it, so it’s a tectonic division. Call it a terrane only if there are faults all around it, and evidence that it formed somewhere else.' };
		const isLayered = origin === 'sediment' && order === 'yes';
		if (isLayered) return { part: { id: 'member', why: 'It’s layered, its order can still be read, and it’s part of a formation. A single thin layer would be a bed.' }, one: { id: 'formation', why: 'It’s layered, its order can still be read, and it can be mapped.' }, several: { id: 'group', why: 'It’s several formations that belong together.' }, mixed: { id: 'group', why: 'A group can hold both sedimentary and volcanic formations, as long as they’re still in layers you can follow.' } }[size];
		const because = origin === 'intrusion' ? 'An intrusion was never laid down in order' : origin === 'sediment' ? 'It was layered once, but the order can’t be read now' : 'You can’t tell what it was, so there’s no order to go by';
		return { part: { id: null, name: 'An informal name, in lower case', why: `${because}, so it’s lithodemic. Below a lithodeme, the Code has no formal rank.` }, one: { id: 'lithodeme', why: `${because}, so it’s named for its rock type alone.` }, several: { id: 'suite', why: `${because}. Several lithodemes of one class make a suite.` }, mixed: { id: 'complex', why: `${because}. A mix of classes, or a tangle, is a complex.` } }[size];
	}

	// Real places, and every name that's true of them at once. From Geologic Domains and Saskatchewan Stratigraphy, or general knowledge outside the province
	const SPOTS = {
		santoy: { name: 'Seabee gold mine, Saskatchewan', rows: [['unlayered', 'Laonil Lake Complex', 'the gabbro that holds the veins'], ['informal', 'Pine Lake greenstone belt', 'the strip of volcanic rock it’s in'], ['crust', 'Glennie Domain', 'the piece of crust, mostly granite, that the belt is in'], ['crust', 'Reindeer Zone, in the Trans-Hudson Orogen', 'the collision belt the domain is part of'], ['time', 'Paleoproterozoic', 'when the rock formed']] , words: 'The gabbro has no layers to read, so it’s in a <b>complex</b>, not a formation. The <b>belt</b> is small, and the <b>domain</b> around it is over 18,000 km².' },
		mcarthur: { name: 'McArthur River uranium mine, Saskatchewan', rows: [['layered', 'Athabasca Supergroup', 'the flat sandstone on top'], ['informal', 'Athabasca Basin', 'the low place that the sandstone filled'], ['layered', 'Wollaston Supergroup', 'the folded pelite under the sandstone'], ['crust', 'Wollaston Domain', 'the piece of crust that the pelite is part of'], ['crust', 'Hearne Province', 'the bigger piece that the domain is part of']], words: 'Two names here share a word. The <b>Wollaston Supergroup</b> is a pile of sediment. The <b>Wollaston Domain</b> is a piece of crust, with that sediment <b>and</b> the older granite under it.' },
		weyburn: { name: 'An oil well at Weyburn, Saskatchewan', rows: [['layered', 'Midale Beds', 'the layer that makes the oil'], ['layered', 'Madison Group', 'the thick limestone it’s part of'], ['time', 'Mississippian', 'when the limestone formed'], ['informal', 'Williston Basin', 'the low place all of it filled'], ['crust', 'Weyburn Domain, in the Sask Craton', 'the old crust, some 2 to 3 km down']], words: 'The well has every kind but one. The crust under it has domains too, <b>even though nobody’s seen them</b>. They’re drawn from magnetic maps.' },
		wathaman: { name: 'Granite on Reindeer Lake, Saskatchewan', rows: [['unlayered', 'Wathaman Intrusive Suite', 'the related granites, as rock units'], ['informal', 'Wathaman Batholith', 'the same granite, as a huge body'], ['crust', 'Wathaman Domain', 'the same granite, as a piece of crust'], ['crust', 'Trans-Hudson Orogen', 'the collision belt'], ['time', 'Paleoproterozoic', 'when it cooled']], words: 'One rock, three names. <b>Suite</b> says what it’s made of. <b>Batholith</b> says how big and what shape. <b>Domain</b> says it’s a piece of crust, unlike what’s beside it.' },
		sudbury: { name: 'Sudbury, Ontario', rows: [['unlayered', 'Sudbury Igneous Complex', 'the melted rock from the impact, with the nickel'], ['layered', 'Whitewater Group', 'the layers that fill the middle'], ['layered', 'Huronian Supergroup', 'the older sediments to the south'], ['crust', 'Superior and Southern provinces', 'the crust to the north, and to the south'], ['time', 'Paleoproterozoic', 'when the impact happened']], words: 'The impact hit <b>across a boundary</b>, so one complex sits on two provinces.' },
		stikine: { name: 'The Golden Triangle, British Columbia', rows: [['layered', 'Hazelton Group', 'lava and sediment from volcanic islands'], ['crust', 'Stikine terrane', 'the islands, brought in from the Pacific'], ['informal', 'Intermontane Belt', 'the strip of country it’s in'], ['crust', 'Cordilleran Orogen', 'the whole mountain belt'], ['time', 'Jurassic', 'when the volcanoes were alive']], words: 'Here the piece of crust is a <b>terrane</b>, because it has faults around it and formed far from the rest.' },
	};

	// Sentences written properly, and the usual slips
	const GROUPS = Object.entries(SYSTEMS).map(([id, { name }]) => [id, name]);
	return { SYSTEMS, TERMS, PAIRS, SPOTS, GROUPS, find, readName, choose };
})();
