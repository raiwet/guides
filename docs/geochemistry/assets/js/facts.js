// What the Geochemistry Guide looks up: ordinary rock and shale, ways to assay gold, what machines mix up, old fluids,
// what to collect, Saskatchewan, and the words. Nothing here touches the page. Where they come from is in about/geochemistry.md
const Facts = (function () {
	// What's ordinary, in ppm. Al first, because it says how much clay there is
	const ORDINARY = {
		crust: { name: 'Average upper crust', values: { Al: 81500, Li: 24, Be: 2.1, B: 17, S: 62, V: 97, Cr: 92, Co: 17.3, Ni: 47, Cu: 28, Zn: 67, Ga: 17.5, As: 4.8, Se: 0.09, Rb: 84, Sr: 320, Y: 21, Zr: 193, Nb: 12, Mo: 1.1, Ag: 0.053, Cd: 0.09, Sn: 2.1, Sb: 0.4, Cs: 4.9, Ba: 628, La: 31, Ce: 63, Hf: 5.3, Ta: 0.9, W: 1.9, Au: 0.0015, Hg: 0.05, Tl: 0.9, Pb: 17, Bi: 0.16, Th: 10.5, U: 2.7 } },
		shale: { name: 'Average shale', values: { Al: 100000, Li: 75, B: 100, V: 140, Cr: 100, Co: 20, Ni: 60, Cu: 50, Zn: 85, Ga: 20, Rb: 160, Sr: 200, Y: 27, Zr: 210, Nb: 18, Mo: 1, Sn: 4, Cs: 6, Ba: 650, La: 38.2, Ce: 80, Hf: 5, Ta: 1.28, W: 2.7, Pb: 20, Bi: 0.25, Th: 14.6, U: 3.1 } },
	};

	const GOLD = [
		{ name: 'Fire assay, 30 or 50 g', use: 'everyday drill core', what: 'melts the powder with lead, which collects the gold', catch: 'It’s still only 50 g, so coarse gold gets missed' },
		{ name: 'Fire assay, weighed at the end', use: 'anything over about 10 g/t', what: 'weighs the bead of gold instead of dissolving it', catch: 'It’s poor at low grades: the bead is too small to weigh' },
		{ name: 'Screen fire assay', use: 'rock with gold you can see', what: 'sieves out the coarse bits from about a kilogram, and assays all of them', catch: 'It costs several times more, and takes longer' },
		{ name: 'Cyanide bottle roll', use: 'finding out how much a mill could dissolve', what: 'tumbles a kilogram or more in weak cyanide', catch: 'It misses gold locked inside sulphides' },
		{ name: 'High-energy X-rays', use: 'big, fast jobs that need the sample back', what: 'counts gold in a jar of up to about 500 g, and destroys nothing', catch: 'It can’t see down to the few ppb that soils need' },
		{ name: 'Aqua regia and ICP-MS', use: 'gold in soil, at a few ppb', what: 'dissolves up to 25 or 50 g in acid, and reads very low numbers', catch: 'Gold locked in quartz stays behind' },
	];

	// Two things a machine can't tell apart, or a lab adds by accident
	const MIXUPS = [
		{ name: 'Barium', fakes: 'europium', how: 'In an ICP-MS, a barium atom stuck to an oxygen weighs the same as europium' },
		{ name: 'Lead', fakes: 'arsenic', how: 'In X-ray machines, their brightest lines sit on top of each other' },
		{ name: 'A tungsten carbide mill', fakes: 'tungsten and cobalt', how: 'The mill itself wears into the powder' },
		{ name: 'A steel mill', fakes: 'chromium and iron', how: 'Steel wears off into the powder, most of all from hard quartz' },
		{ name: 'Chloride', fakes: 'arsenic by ICP-MS', how: 'Argon from the machine joins a chlorine, and together they weigh what arsenic does' },
		{ name: 'Drill-rod grease', fakes: 'lead, zinc or molybdenum', how: 'Some greases are made with them, and it gets smeared on core' },
	];

	// Old fluids. salt and hot are the usual range: percent, and °C
	const FLUIDS = [
		{ name: 'Orogenic gold', salt: [2, 10], hot: [250, 400], clue: 'Not very salty, with a bubble of carbon dioxide inside the bubble' },
		{ name: 'Porphyry copper', salt: [30, 60], hot: [350, 700], clue: 'So salty that a cube of salt grew inside, often beside bubbles that are mostly gas' },
		{ name: 'Volcanic massive sulphide', salt: [2, 8], hot: [200, 400], clue: 'Close to seawater, which is about 3.5% salt' },
		{ name: 'Limestone-hosted zinc-lead', salt: [15, 30], hot: [70, 170], clue: 'Very salty, and barely warm: water from deep in a basin' },
		{ name: 'Unconformity uranium', salt: [25, 35], hot: [130, 220], clue: 'Very salty, with calcium as well as sodium: evaporated seawater' },
		{ name: 'Epithermal gold and silver', salt: [0, 5], hot: [150, 300], clue: 'Nearly fresh, and it boiled: some bubbles are liquid, and some are all gas' },
	];

	// What to collect, and when it works
	const COLLECT = [
		{ name: 'Stream sediment', best: 'hilly country with lots of small creeks', takes: 'fine sand and silt from the active channel', watch: 'Big valleys drown the signal in plain rock' },
		{ name: 'Lake sediment', best: 'the Shield, where there are more lakes than creeks', takes: 'brown, jelly-like mud from the middle of a small lake', watch: 'Mud rich in iron, manganese or plant bits soaks up metal by itself' },
		{ name: 'B-horizon soil', best: 'thin soil sitting on rock or till', takes: 'the rusty layer, from the same depth each time', watch: 'The grey layer above it has been washed out, and reads low' },
		{ name: 'Till', best: 'ground that ice covered', takes: 'fresh till from below the weathered part: about 10 kg if you want gold grains', watch: 'Lake clay and outwash look like dirt too, and they came from somewhere else' },
		{ name: 'Plants', best: 'thick sand, muskeg or snow, where you can’t dig', takes: 'one part of one species, all in the same few weeks', watch: 'Each species and each part soaks up metal differently' },
		{ name: 'Rock chips', best: 'outcrop', takes: 'fresh rock, chipped across what you’re testing', watch: 'People pick the shiniest bit. Say if it’s a grab sample' },
		{ name: 'Gentle leach of soil', best: 'thick sand or till over a deep target', takes: 'soil from a fixed depth, kept cold and clean', watch: 'The signal is faint and easy to wreck, so test it over something known first' },
	];

	const HOME = [
		{ name: 'McArthur River', what: 'low potassium and magnesium against aluminum in the sandstone, reaching 4 to 8 km along the fault', where: 'Eastern Athabasca, uranium', lesson: 'The ore’s 500 m down. Its footprint in the sandstone is kilometres long' },
		{ name: 'Phoenix', what: 'a chimney of boron and yttrium rising through the sandstone', where: 'Wheeler River, uranium', lesson: 'Humus and B-horizon soil above it show uranium and its friends too, through about 400 m of sandstone' },
		{ name: 'The Wollaston spruce anomaly', what: 'uranium in the twigs of black spruce, over a huge area', where: 'Around Wollaston Lake, mapped from 1979 to 1982', lesson: 'Trees reach what a shovel can’t. But an anomaly that big is a region, not a drill target' },
		{ name: 'The federal lake surveys', what: 'mud and water from more than a thousand lakes at a time, about one every 13 km²', where: 'Across the northern Shield, free to download', lesson: 'Old pulps have been run again with newer machines, so check for the new numbers first' },
		{ name: 'The Flin Flon till study', what: 'gold grains that are mostly bent in regional till, and mostly sharp near a known zone', where: 'The Flin Flon belt', lesson: 'About a quarter were sharp across the region. By the ore it was nearly two thirds' },
		{ name: 'The Prairie Evaporite', what: 'bromine in the salt, which drops by about half where the potash is', where: 'Under the south, the potash mines', lesson: 'It should have gone up. Fresher water dissolved and re-grew the salt' },
		{ name: 'The Duperow brines', what: 'lithium in old, salty water, up to 259 mg/L', where: 'Southeast, deep under the farmland', lesson: 'It changes a lot over short distances, so one well doesn’t speak for its neighbours' },
	];

	// ── The words ────────────────────────────────
	const GROUPS = ['The numbers', 'In the lab', 'How elements behave', 'Rocks', 'Changed rocks', 'Isotopes and fluids', 'Out sampling', 'Data and drill holes'];
	const words = (group, list) => list.map(([name, means, note]) => ({ name, group: GROUPS[group], means, note }));
	const TERMS = [
		...words(0, [
			['Assay', 'A measurement of how much metal is in a sample', 'Strictly, one made for ore grades. People use it for any lab result.'],
			['ppm', 'Parts per million by weight, the same as grams per tonne', '10,000 ppm is 1%.'],
			['ppb', 'Parts per billion: a thousandth of a ppm', 'Used for gold in soil, where a few is normal.'],
			['Detection limit', 'The least a method can tell from nothing', 'Numbers just above it are rough. Ten times it is where they get good.'],
			['Overlimit', 'A result too high for the method to read', 'It’s written >10,000. Ask for an ore-grade assay.'],
			['Oxide', 'An element written as if it came with its oxygen, like K₂O', 'A way of counting, not a mineral that’s there.'],
			['Major element', 'One of the ten or so that make up nearly all of a rock', 'They’re given in percent, as oxides.'],
			['Trace element', 'One that’s under about 0.1% of the rock', 'Too little to make its own mineral, usually. It hides in others.'],
			['LOI', 'Loss on ignition: what a sample loses when it’s heated to about 1,000 °C', 'Water, carbon dioxide and sulphur, all in one number.'],
			['Mole', 'A fixed count of atoms, so that different elements can be compared by number', 'Divide a weight by the atomic weight to get it.'],
			['Clarke value', 'The average amount of an element in the Earth’s crust', 'An old name. Ore needs to be many times this.'],
		]),
		...words(1, [
			['Pulp', 'Rock ground to powder, ready to assay', 'Keep them. They can be run again for new elements years later.'],
			['Reject', 'The crushed rock left over after a split was taken', 'It’s the place to go when a pulp has nuggets.'],
			['Aqua regia', 'A mix of hydrochloric and nitric acids that dissolves sulphides and gold', 'A partial method: most of the rock stays behind.'],
			['Four-acid', 'A digestion strong enough for feldspar, mica and most of a rock', 'People call it near-total. Zircon, chromite and barite can hold out.'],
			['Fusion', 'Melting a sample in a flux, so that everything dissolves', 'The one for rock names: zirconium, rare earths, silica.'],
			['Fire assay', 'Melting a sample with lead, which gathers the gold and platinum', 'Thousands of years old, and still the standard.'],
			['ICP-MS', 'A machine that turns a solution into hot gas and weighs its atoms', 'Very low limits. Good for trace elements.'],
			['ICP-OES', 'A machine that turns a solution into hot gas and reads its colours', 'Good for the bigger numbers. Also called ICP-AES or ICP-ES.'],
			['XRF', 'Reading the X-rays a sample gives off when it’s hit with X-rays', 'In the lab it’s superb for major elements. In the hand it’s a guide.'],
			['Interference', 'One element being read as another', 'Look for two columns that rise and fall together for no reason in the rock.'],
			['Split', 'A smaller part of a sample that’s meant to be the same as the whole', 'Done with a riffle or a turning splitter. Never with a scoop off the top.'],
			['Standard', 'A powder with a known answer, hidden among your samples', 'It checks if the lab reads true. Also called a CRM.'],
			['Blank', 'Rock with nothing in it, hidden among your samples', 'It catches one sample getting into the next.'],
			['Duplicate', 'The same thing sent twice', 'It shows how much a result bounces.'],
		]),
		...words(2, [
			['Lithophile', 'An element that prefers oxygen, so it lives in ordinary rock', 'Sodium, aluminum, zirconium, uranium.'],
			['Chalcophile', 'An element that prefers sulphur', 'Copper, zinc, lead, silver, arsenic.'],
			['Siderophile', 'An element that prefers iron metal, so most of it’s in the core', 'Nickel, cobalt, gold, platinum.'],
			['Compatible', 'Said of an element that fits into crystals, so it leaves a melt early', 'Nickel in olivine, chromium in spinel.'],
			['Incompatible', 'Said of an element that doesn’t fit in crystals, so it stays in the melt', 'It builds up till the last few percent.'],
			['High field strength', 'Small atoms with a big charge: zirconium, niobium, titanium, hafnium, tantalum', 'They hardly move in water. They tell you what an altered rock was.'],
			['Large ion lithophile', 'Big atoms with a small charge: potassium, rubidium, barium, strontium, cesium', 'They move easily. Don’t name an altered rock with them.'],
			['Rare earths', 'The fourteen metals from lanthanum to lutetium, often with yttrium', 'Not that rare. Cerium is more common than lead.'],
			['Mobile', 'Said of an element that water can carry off', 'It depends on the water as much as on the element.'],
			['Ligand', 'Something dissolved that grabs a metal and carries it: chloride, bisulphide, carbonate', 'Take it away, and the metal drops out.'],
			['Eh', 'How rusty or how starved of oxygen water is, in volts', 'High is rusty. Low is swampy.'],
			['Adsorption', 'Sticking to the outside of a grain', 'Rust, manganese oxide, clay and rotted plants all do it.'],
		]),
		...words(3, [
			['Spider plot', 'A chart of many elements in a rock, each divided by an ordinary amount', 'The shape matters more than the height.'],
			['Europium anomaly', 'A dip or a peak at europium in the rare earth pattern', 'Plagioclase takes europium. A dip means it left with some.'],
			['Magnesium number', 'Magnesium as a share of magnesium plus iron, counting atoms', 'About 70 for a melt fresh from the mantle. It falls as crystals leave.'],
			['A/CNK', 'Aluminum over calcium, sodium and potassium, counting atoms', 'Over 1, there’s spare aluminum. Over 1.1 hints at melted mudstone.'],
			['Peraluminous', 'Said of a granite with spare aluminum, so mica or garnet grows', 'The kind that lithium and tin like.'],
			['Peralkaline', 'Said of a rock with more sodium and potassium than aluminum can match', 'The kind that rare earths and zirconium like.'],
			['Tholeiitic', 'The lava family that gets rich in iron before it gets rich in silica', 'Ridges and big plateaus. Low Zr/Y.'],
			['Calc-alkaline', 'The lava family that never gets rich in iron', 'Volcanoes above sinking plates. High Zr/Y.'],
			['Komatiite', 'Very old lava with more than 18% MgO, that came out extremely hot', 'Nickel country. Look for lost nickel in it.'],
			['Average shale', 'A mix of many shales, used as a yardstick for mud', 'The usual one is from Australia, and is called PAAS.'],
			['Weathering index', 'The share of a rock’s aluminum that’s in clay, roughly', 'About 50 fresh, 70 to 75 for ordinary shale, 100 all clay. Also called CIA.'],
			['Chemostratigraphy', 'Matching layers from hole to hole by their chemistry', 'Works when they all look alike.'],
		]),
		...words(4, [
			['Alteration index', 'Potassium and magnesium, as a share of those plus sodium and calcium', 'Ishikawa’s. High means feldspar is gone.'],
			['Isocon', 'The line, on a fresh against altered plot, that runs through what didn’t move', 'Above it was gained. Below it was lost.'],
			['Sericite', 'Very fine white mica, usually from altered feldspar', 'Its potassium to aluminum is 1 to 3, counting atoms.'],
			['Leached cap', 'Rusty rock at the top of a copper deposit that rain has emptied', 'The copper didn’t vanish. It went down.'],
			['Supergene enrichment', 'Metal washed down from above and dropped at the water table', 'It can double the grade, in a blanket of chalcocite.'],
			['Gossan', 'Rusty rock left where sulphides weathered', 'Test it for arsenic, antimony, lead, bismuth and gold, which tend to stay.'],
			['Calcrete', 'A crust of lime in dry soil', 'It can hold gold in Australia. We don’t get it much here.'],
			['Halo', 'The bigger, fainter ring of changed rock around ore', 'You hit it long before you hit the ore.'],
			['Vector', 'A change in the rock that points towards ore', 'Made from two or three elements, usually as a ratio.'],
		]),
		...words(5, [
			['Isotope', 'An atom of an element with a different number of neutrons, so a different weight', 'Same chemistry, nearly.'],
			['Delta', 'How different a sample’s heavy-to-light ratio is from a standard, in parts per thousand', 'Written δ. Above zero is heavier.'],
			['Per mil', 'Parts per thousand, written ‰', 'A per mil is a tenth of a percent.'],
			['Fractionation', 'Heavy and light isotopes being sorted between two things', 'It gets smaller as it gets hotter.'],
			['Isotope thermometer', 'Two minerals that grew together, whose gap in delta gives the temperature', 'Only if they really did grow together.'],
			['Stable isotope', 'One that doesn’t decay: oxygen, hydrogen, sulphur, carbon', 'They tell you about sources and temperatures.'],
			['Radiogenic isotope', 'One made by something else decaying: strontium, neodymium, lead, osmium', 'They tell you about time and origins.'],
			['Meteoric water', 'Water that fell as rain or snow', 'Nothing to do with meteorites.'],
			['Fluid inclusion', 'A tiny bubble of the original fluid, trapped in a crystal', 'Usually smaller than a hair is wide.'],
			['Common lead', 'Ordinary lead, that didn’t come from nearby uranium', 'Lead near uranium looks different: it’s loaded with 206.'],
		]),
		...words(6, [
			['Orientation survey', 'A test run over something you already know is there', 'It shows what to collect, how close, and which elements. Do it first.'],
			['Pathfinder', 'An element that’s easier to find than the one you want', 'Arsenic for gold.'],
			['B horizon', 'The rusty layer of soil, where what washed down piles up', 'The usual one to sample.'],
			['Ah horizon', 'The black layer at the top of the mineral soil, full of rotted plants', 'Also called humus. It holds what trees pulled up.'],
			['Selective leach', 'A gentle acid that takes only the metal stuck on the outside of grains', 'For faint signals through thick cover.'],
			['Dispersal train', 'The trail of metal that ice left, down-ice of ore', 'The head is sharp and the tail is long. The ore is up-ice of the head.'],
			['Pristine grain', 'A gold grain that still has its original sharp shape', 'It hasn’t gone far: about 100 m or less.'],
			['Heavy mineral concentrate', 'What’s left when light sand is washed away', 'Gold, scheelite, garnets, chromite.'],
			['Gyttja', 'Brown, jelly-like lake mud, mostly rotted plants and algae', 'Say “YIT-ya”. The usual lake sample.'],
			['Grab sample', 'Rock picked by hand, often the best-looking piece', 'It proves metal is there. It says nothing about grade.'],
		]),
		...words(7, [
			['Background', 'What’s normal for this rock or soil, here', 'It changes from rock to rock.'],
			['Anomaly', 'A result that isn’t normal here', 'It isn’t ore. It’s a reason to look.'],
			['Percentile', 'The value that a given share of samples falls under', 'The 95th has 5 in 100 above it.'],
			['Levelling', 'Shifting sets of data so that they can be put on one map', 'Never average an old set with a new one without it.'],
			['Closure', 'Percentages having to add up to 100, so one going up pushes the rest down', 'It makes elements look linked when they aren’t.'],
			['Log-ratio', 'The log of one element over another, or over the middle of them all', 'It gets around closure. Also called CLR when it’s the middle of them all.'],
			['Principal component', 'A mix of elements that changes together across a set of samples', 'The first few often turn out to be rock type, clay and ore.'],
			['Intercept', 'A length of drill hole and its average grade', 'Always along the hole, unless it says true width.'],
			['Cut-off', 'The lowest grade that counts', 'Change it, and the headline changes.'],
			['Capping', 'Cutting very high assays down to a limit before averaging', 'So one freak doesn’t carry the whole thing.'],
			['Metal equivalent', 'Several metals turned into one number, using prices and recoveries', 'Ask for both, and ask what each metal ran by itself.'],
			['Tenor', 'How rich the sulphide is, if there were no rock mixed in', 'It tells you about the magma. Grade tells you about the hole.'],
			['Recovery', 'The share of the metal that a mill gets out', 'Never 100%.'],
			['Penalty element', 'Something a smelter charges you to take: arsenic, mercury, bismuth, fluorine', 'It can sink a deposit that has a fine grade.'],
		]),
	];
	return { ORDINARY, GOLD, MIXUPS, FLUIDS, COLLECT, HOME, GROUPS, TERMS };
})();
