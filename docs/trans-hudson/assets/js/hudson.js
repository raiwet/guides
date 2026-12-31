// What the guide knows: the steps of the orogeny, the domains, what each age could mean, the ore, and pressures and temperatures.
// The lessons, problems, drawings and tools all read these. Nothing here touches the page. Sources are in about/trans-hudson.md.
// Ages are in millions of years ago (Ma). Domain names and dates match Geologic Domains (raiwet.ca/geology/domains): change both together.
const Hudson = (function () {
	// ── Eight steps, each with a drawing in figures.js (step) ──
	const STEPS = [
		{ id: 'split', name: 'A continent splits', from: 2100, to: 2050, what: 'The Hearne’s southeast edge stretches and breaks.', left: 'Rift lava and gravel at the bottom of the Wollaston Supergroup' },
		{ id: 'ocean', name: 'The ocean widens', from: 2050, to: 1920, what: 'The Manikewan Ocean opens. Its edges go quiet, and sand and mud settle on them.', left: 'Quartzite and black mud in the Wollaston, and the Ospwagan Group at Thompson' },
		{ id: 'arcs', name: 'Island arcs form', from: 1920, to: 1880, what: 'Sea floor starts to sink, far from land. Volcanic islands grow above it.', left: 'Most of the volcanic rock of the Flin Flon, Glennie and La Ronge, and the copper and zinc' },
		{ id: 'collage', name: 'The arcs join', from: 1880, to: 1865, what: 'The Flin Flon’s arcs run into each other and into the Glennie’s. The La Ronge arc runs into the Hearne.', left: 'The Amisk Collage, and the first folds and thrusts' },
		{ id: 'andes', name: 'Volcanoes on the coast', from: 1865, to: 1845, what: 'Sea floor sinks under the enlarged Hearne, as it does under the Andes.', left: 'The Wathaman Batholith, about 900 km long' },
		{ id: 'sask', name: 'The Sask Craton arrives', from: 1845, to: 1830, what: 'The arcs are pushed up over a small old continent, as the last basin closes.', left: 'The Pelican Thrust, with the Burntwood and Missi groups folded beside it' },
		{ id: 'superior', name: 'The Superior arrives', from: 1830, to: 1800, what: 'The last of the ocean is gone. Everything between is stacked, folded and heated.', left: 'Gneiss, migmatite and pale granite, all across the belt' },
		{ id: 'worn', name: 'The mountains wear down', from: 1800, to: 1700, what: 'Blocks slide sideways, gold veins form, and the mountains wear away.', left: 'The Tabbernor Fault, Seabee’s gold, and flat Athabasca sandstone over the roots' },
	];

	// ── Domains, as in Geologic Domains. piece colours the map. was: what it began as ──
	const DOMAINS = [
		['mudjatik', 'Mudjatik', 'hearne', 'Old continent, with thin bands of sediment', 'Domes of granite gneiss', '2,650 to 2,600, reworked 1,820 to 1,800', 'Upper amphibolite to granulite facies', 'Uranium, near its edge with the Wollaston', 'Virgin River, Cree Lake Zone'],
		['wollaston', 'Wollaston', 'hearne', 'The quiet edge of the Hearne', 'Folded quartzite, pelite and graphitic gneiss on old granite', 'Laid down 2,100 to 1,860', 'About 770 °C and 5 kilobars at its hottest', 'Uranium under the Athabasca Basin, and copper in sandstone', 'Wollaston fold belt'],
		['peter-lake', 'Peter Lake', 'hearne', 'A wedge of the Hearne’s edge', 'Granite gneiss, with gabbro and ultramafic rock', '2,640 to 2,560, with new magma about 1,910', 'Upper amphibolite facies long ago, then lower', 'Nickel and platinum have been looked for', 'Swan River, Campbell River'],
		['wathaman', 'Wathaman', 'stitch', 'The root of a chain of volcanoes on a coast', 'Granite with large pink feldspars', '1,865 to 1,855', 'Low to moderate', 'None known', 'Chipewyan (Manitoba)'],
		['rottenstone', 'Rottenstone', 'basin', 'Sediment piled in front of an arc', 'Migmatite, with tonalite and granite', '1,900 to 1,850, melted 1,835 to 1,815', 'Amphibolite facies, with melting', 'Nickel at the old Rottenstone mine', 'Southern Indian (Manitoba), Crew Lake Belt'],
		['la-ronge', 'La Ronge', 'arc', 'Volcanic islands, with a slice of ocean floor', 'A narrow belt of lava and granite', '1,900 to 1,860', 'Upper greenschist to middle amphibolite facies', 'Gold in shear zones', 'Lynn Lake (Manitoba), Central Metavolcanic Belt'],
		['kisseynew', 'Kisseynew', 'basin', 'A deep basin between arcs, then rivers', 'Garnet and graphite gneiss, from mud and sand', '1,870 to 1,830', 'Upper amphibolite facies: hot, but not deep', 'Gold along its edges', 'MacLean Lake, McLennan'],
		['glennie', 'Glennie', 'arc', 'Volcanic islands, then many granites', 'Granite, with small belts of volcanic rock', '1,890 to 1,830', 'Greenschist to upper amphibolite facies', 'Gold, at Seabee and Santoy', 'La Ronge Horseshoe, Hunter Bay'],
		['flin-flon', 'Flin Flon', 'arc', 'Several arcs and pieces of ocean floor', 'Pillow lava, rhyolite, gabbro and granite', '1,920 to 1,845', 'Greenschist facies, rising to the north', 'Copper and zinc, with gold', 'Hanson Lake, Attitti, Amisk'],
		['pelican', 'Pelican window', 'sask', 'The Sask Craton, seen through a hole', 'Old gneiss, wrapped in mylonite', '3,120 to 2,960, and 2,490 to 2,430', 'Upper amphibolite to granulite facies', 'None known here', 'Jan Lake, Sahli'],
	].map(([id, name, piece, was, rock, ages, grade, ore, also]) => ({ id, name, piece, was, rock, ages, grade, ore, also }));
	// Every outline's piece, for the map's colours
	const PIECE = { ...Object.fromEntries(DOMAINS.map(({ id, piece }) => [id, piece])), taltson: 'rae', clearwater: 'rae', beaverlodge: 'rae', zemlak: 'rae', nolan: 'rae', train: 'rae', dodge: 'rae', tantato: 'rae', ennadai: 'hearne', battlefords: 'hearne', makwa: 'hearne', 'black-bear-island': 'basin', 'clam-lake': 'basin', diefenbaker: 'basin', 'wapawekka-estevan': 'arc', nistowiak: 'sask', iskwatikan: 'sask', 'hunter-bay': 'sask', tobin: 'sask', smeaton: 'sask', humboldt: 'sask', weyburn: 'sask', cypress: 'other', vulcan: 'other', 'carrot-river': 'other', thompson: 'superior' };

	// ── What an age could mean. kinds: what was dated (igneous, heat, gold or sand). domains it applies to, or [] for any ──
	const MEANINGS = [
		['Sask Craton’s oldest gneiss', 3120, 2960, ['igneous', 'sand'], ['pelican'], 'Known from windows and drill holes. Parts of the Superior and Rae are this old too.'],
		['Superior Craton', 2760, 2650, ['igneous', 'heat', 'sand'], [], 'The Superior’s busiest time. Some of the Hearne overlaps with it.'],
		['Hearne Craton', 2700, 2570, ['igneous', 'sand'], ['mudjatik', 'wollaston', 'peter-lake'], 'Granite under the Mudjatik and Wollaston.'],
		['Peter Lake’s first heating', 2540, 2520, ['heat'], ['peter-lake'], 'Long before the Trans-Hudson.'],
		['Sask Craton’s younger granite', 2530, 2430, ['igneous', 'sand'], ['pelican', 'glennie'], 'The Hearne and Superior have little of this age, so in sand it’s a good sign of the Sask Craton.'],
		['The Hearne splitting', 2100, 2040, ['igneous', 'sand'], ['wollaston', 'mudjatik'], 'Rift lava, and dykes on the Superior side too.'],
		['Island arcs and ocean floor', 1920, 1875, ['igneous', 'sand'], ['la-ronge', 'glennie', 'flin-flon', 'kisseynew', 'rottenstone'], 'Volcanoes, and the granites under them. This is the age of the copper and zinc.'],
		['Magma at the Hearne’s edge', 1920, 1900, ['igneous', 'sand'], ['peter-lake'], 'The Porter Bay Intrusive Suite.'],
		['Nickel magma at Thompson', 1885, 1875, ['igneous'], [], 'Ultramafic sills in the Ospwagan Group, and the Molson dykes.'],
		['Arcs joining', 1880, 1865, ['heat'], ['la-ronge', 'glennie', 'flin-flon', 'rottenstone'], 'Early folding and heating. Later heat has erased most of it.'],
		['Successor arc granites', 1876, 1830, ['igneous', 'sand'], ['la-ronge', 'glennie', 'flin-flon', 'kisseynew', 'rottenstone'], 'They cut the joined arcs, so the arcs were together by then.'],
		['Wathaman Batholith', 1865, 1845, ['igneous', 'sand'], ['wathaman', 'peter-lake', 'rottenstone'], 'It cuts both the Hearne and the Rottenstone.'],
		['Pushed over the Sask Craton', 1840, 1825, ['heat'], ['pelican', 'glennie', 'flin-flon'], 'Mylonite of the Pelican Thrust.'],
		['Hudson granites', 1850, 1810, ['igneous', 'sand'], ['mudjatik', 'wollaston'], 'Granite melted from old crust, far behind the front.'],
		['Peak Trans-Hudson heat', 1840, 1790, ['heat', 'sand'], ['mudjatik', 'wollaston', 'rottenstone', 'la-ronge', 'kisseynew', 'glennie', 'flin-flon', 'pelican'], 'The main collision. Most dates cluster near 1,820 to 1,800.'],
		['Melted sediment', 1835, 1800, ['igneous'], ['rottenstone', 'kisseynew', 'glennie', 'wollaston', 'mudjatik', 'pelican'], 'White granite and pegmatite, from mudstone that melted.'],
		['Late heat and cooling', 1790, 1740, ['heat'], [], 'Cooling, or local heating along shear zones. Common near Thompson, where squeezing went on longer.'],
		['Seabee’s gold', 1780, 1745, ['gold', 'heat'], ['glennie'], 'Seabee, Santoy and Fisher, by three methods. It’s 30 to 60 million years after the peak of heat.'],
		['Nueltin granites', 1770, 1730, ['igneous', 'sand'], [], 'Long after the collision, in Nunavut and near Saskatchewan’s northeast corner.'],
		['Wyoming joins', 1780, 1710, ['heat', 'igneous', 'gold'], [], 'Only in the Dakotas and Montana. The Black Hills’ gold is about this age.'],
	].map(([name, from, to, kinds, domains, words]) => ({ name, from, to, kinds, domains, words }));
	// What a date could be: those that overlap it, best fit first
	function meanings(age, off, kind, domain) {
		return MEANINGS.filter(one => one.kinds.includes(kind) && age + off >= one.to && age - off <= one.from && (!domain || !one.domains.length || one.domains.includes(domain)))
			.map(one => ({ ...one, inside: age <= one.from && age >= one.to, here: Boolean(domain && one.domains.includes(domain)) })).sort((a, b) => b.here - a.here || b.inside - a.inside || Math.abs((a.from + a.to) / 2 - age) - Math.abs((b.from + b.to) / 2 - age));
	}

	// ── Sand: where grains of each age could come from. Edges don't overlap, so each grain is counted once ──
	const SOURCES = [
		{ name: 'Younger than the collision', from: 1800, to: 0, words: 'Later granite, or lead lost from the grain' }, { name: 'Collision and latest arcs', from: 1845, to: 1800, words: 'The last arc granites, or grains that grew in the heat' }, { name: 'Wathaman and successor arcs', from: 1875, to: 1845, words: 'The Wathaman, and granites that cut the joined arcs' }, { name: 'Island arcs', from: 1930, to: 1875, words: 'The Flin Flon, Glennie, La Ronge and Lynn Lake' },
		{ name: 'Rifts and Taltson', from: 2150, to: 1930, words: 'Rift lava, or Taltson granite from the far west' }, { name: 'Arrowsmith and older rifts', from: 2430, to: 2150, words: 'The Rae’s west side, mostly' }, { name: 'Sask Craton’s younger granite', from: 2530, to: 2430, words: 'The Sask Craton. Little else has it' }, { name: 'Hearne', from: 2650, to: 2530, words: 'The Hearne, the Peter Lake and parts of the Rae' }, { name: 'Superior and Hearne', from: 2780, to: 2650, words: 'Either one, though the Superior has far more' }, { name: 'Oldest cratons', from: 4100, to: 2780, words: 'The Sask, Superior or Rae' },
	];
	const sourceOf = age => SOURCES.find(({ from, to }) => age < from && age >= to) ?? SOURCES.at(-1);
	// The youngest age that at least so many grains share within 1%, as an average
	function youngest(ages, need = 3) { const sorted = [...ages].sort((a, b) => a - b); for (let i = 0; i + need <= sorted.length; i++) { const group = sorted.filter(age => age >= sorted[i] && age <= sorted[i] * 1.01); if (group.length >= need) return { age: group.reduce((a, b) => a + b, 0) / group.length, count: group.length }; } return null; }

	// ── Depth and warming ──
	const depth = squeeze => squeeze * 1e8 / (2800 * 9.81) / 1000;  // km, from kilobars
	const each = (heat, squeeze) => (heat - 10) / depth(squeeze);    // °C for each km
	// Rock from across the orogen: name, °C, kilobars, age, where from
	const ROCKS = [
		['Kovik eclogite, Quebec', 735, 25, 1831, 'The Superior’s edge, dragged down as the collision began'], ['Wollaston gneiss', 770, 5, 1815, 'Hot, at under 20 km'], ['Kisseynew gneiss', 750, 5.5, 1810, 'As hot, and no deeper'], ['Glennie, in D2', 575, 5, 1810, 'The middle of a range from 500 to 650 °C, and 2.5 to 7 kilobars'], ['Thompson, middle zone', 675, 4.5, 1800, 'Upper amphibolite facies'], ['Thompson, granulite', 800, 6, 1800, 'On its flanks'], ['Kyanite zone east of Thompson', 670, 7.2, 1790, 'The deepest near there'], ['Porky Lake’s gold veins', 315, 3.1, 1765, 'About 10 km down, once the belt had cooled'], ['Santoy’s gold veins', 360, 2.5, 1755, 'Shallower again'],
	].map(([name, heat, squeeze, age, words]) => ({ name, heat, squeeze, age, words }));

	// ── Ore: name, metal, step it formed in, where, how, state ──
	const ORES = [
		['Flin Flon and the 777 mine', 'Copper and zinc', 'arcs', 'Flin Flon, Manitoba and Saskatchewan', 'Hot springs on the sea floor, in an arc that was pulling apart', 'Mined from 1930 to 2022'],
		['McIlvenna Bay', 'Copper and zinc', 'arcs', 'Hanson Lake, Saskatchewan', 'The same, in lavas about 1,875 million years old, now under flat limestone', 'First concentrate in June 2026'],
		['Lalor', 'Zinc, copper and gold', 'arcs', 'Snow Lake, Manitoba', 'The same, with gold moved around later by heat', 'Working, as Manitoba’s largest base metal mine'],
		['Lynn Lake', 'Nickel, then gold', 'arcs', 'Lynn Lake, Manitoba', 'Nickel in gabbro under the arc, and gold in later shear zones', 'Nickel was mined from 1953 to 1976'],
		['Thompson', 'Nickel', 'ocean', 'Thompson, Manitoba', 'Hot magma took in sulphur from mud on the Superior’s edge, about 1,880 million years ago', 'Mined since 1961'],
		['Raglan', 'Nickel, copper and platinum', 'ocean', 'Cape Smith Belt, Quebec', 'Lava channels on the Superior’s north edge, about 1,880 million years ago', 'Mined since 1997'],
		['Rottenstone', 'Nickel, copper and platinum', 'collage', 'Rottenstone Lake, Saskatchewan', 'A small body of ultramafic rock', 'Mined out in the 1960s'],
		['Seabee and Santoy', 'Gold', 'worn', 'Laonil Lake, Saskatchewan', 'Quartz veins in shear zones, long after the peak of heat', 'Mined since 1991. Over 2 million ounces so far'],
		['Star Lake, Jolu and Komis', 'Gold', 'superior', 'La Ronge belt, Saskatchewan', 'Quartz veins in and beside granite plutons', 'Small mines, in the 1980s and 1990s'],
		['Homestake', 'Gold', 'worn', 'Lead, South Dakota', 'Gold in folded iron formation, as Wyoming joined', 'About 40 million ounces, from 1876 to 2002'],
		['Janice Lake', 'Copper', 'ocean', 'Wollaston Domain, Saskatchewan', 'Copper in river and shore sandstone from the Hearne’s edge', 'Drilled, not mined'],
		['McArthur River and Cigar Lake', 'Uranium', 'worn', 'Eastern Athabasca, Saskatchewan', 'Long after: water moved along old graphitic faults under the sandstone', 'The richest large uranium mines in the world'],
		['Fort à la Corne', 'Diamonds', 'worn', 'East of Prince Albert, Saskatchewan', 'Kimberlite came up through the Sask Craton about 100 million years ago', 'Studied, not mined'],
	].map(([name, metal, step, where, how, state]) => ({ name, metal, step, where, how, state }));

	const find = (list, id) => list.find(one => one.id === id), at = age => STEPS.find(({ from, to }) => age <= from && age > to);
	return { STEPS, DOMAINS, PIECE, MEANINGS, SOURCES, ROCKS, ORES, find, at, meanings, sourceOf, youngest, depth, each };
})();
