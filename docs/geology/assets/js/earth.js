// The Earth's numbers and rules: its layers, plates, earthquakes, grains, places, rocks and water.
const Earth = (function () {
	// Depths in km, °C, billions of pascals and g/cm³. The depths, pressures and densities are the standard model
	// from earthquake waves (PREM). The heat is far less certain: the core's could be off by 500 °C or more
	const INSIDE = [[0, 10, 0, 2.7], [35, 600, 1, 2.9], [35.01, 600, 1, 3.38], [100, 1300, 3.1, 3.37], [410, 1450, 14, 3.54], [660, 1600, 23.8, 3.99], [660.01, 1600, 23.8, 4.38], [2700, 2500, 125, 5.5], [2891, 3700, 136, 5.57], [2891.01, 3700, 136, 9.9], [5150, 5000, 329, 12.17], [5150.01, 5000, 329, 12.76], [6371, 5300, 364, 13.09]];
	const SHELLS = [
		{ name: 'Crust', to: 35, what: 'Light, solid rock. Some 35 km thick under continents, up to 70 under big mountains, and only 7 under oceans.' },
		{ name: 'Upper mantle', to: 660, what: 'Dense, green rock, mostly olivine at the top. It’s solid, but it flows, about as fast as fingernails grow.' },
		{ name: 'Lower mantle', to: 2891, what: 'The same stuff, squeezed into tighter crystals. This is more than half of the Earth.' },
		{ name: 'Outer core', to: 5150, what: 'Liquid iron, with some nickel. Its churning makes the magnetic field.' },
		{ name: 'Inner core', to: 6371, what: 'Iron again. It’s hotter than what’s around it, but the squeeze keeps it solid.' },
	];
	const between = (rows, x, column) => { const i = Math.max(1, rows.findIndex(row => row[0] >= x)), [a, b] = [rows[i - 1], rows[i]]; return a[column] + (b[column] - a[column]) * (x - a[0]) / (b[0] - a[0]); };
	const inside = km => ({ heat: between(INSIDE, km, 1), squeeze: between(INSIDE, km, 2), density: between(INSIDE, km, 3), shell: SHELLS.find(({ to }) => km <= to) });

	const EDGES = [
		{ id: 'spreading', name: 'Spreading ridge', moves: 'pull apart', makes: 'New sea floor, of basalt. Hot mantle rises to fill the gap and partly melts.', where: 'Down the middle of the Atlantic', signs: 'Small, shallow earthquakes. Black smokers.' },
		{ id: 'subduction', name: 'Sea floor under a continent', moves: 'come together', makes: 'The sea floor is heavier, so it sinks. Water squeezed out of it melts the mantle above, and volcanoes line the coast.', where: 'The Andes, and the coast of British Columbia', signs: 'The biggest earthquakes, getting deeper inland. Porphyry copper.' },
		{ id: 'islands', name: 'Sea floor under sea floor', moves: 'come together', makes: 'The older, colder one sinks. The volcanoes come up as a curved row of islands.', where: 'The Mariana Islands, and the Aleutians', signs: 'A deep trench beside a row of volcanoes.' },
		{ id: 'collision', name: 'Continent against continent', moves: 'come together', makes: 'Neither sinks, since both are light. The crust piles up into high mountains, with hardly any volcanoes.', where: 'The Himalayas. Northern Saskatchewan, 1.8 billion years ago', signs: 'Folds, thrust faults and gneiss.' },
		{ id: 'sideways', name: 'Sliding past', moves: 'slide past each other', makes: 'Nothing is made and nothing is lost. The crust just breaks.', where: 'The San Andreas fault, and Haida Gwaii', signs: 'Shallow earthquakes, some big. No volcanoes.' },
		{ id: 'hotspot', name: 'Hot spot (not an edge)', moves: 'drift over it', makes: 'Hot rock rises from deep down, in the middle of a plate. As the plate drifts over, it leaves a row of volcanoes that get older.', where: 'Hawaii and Yellowstone', signs: 'A line of dead volcanoes, oldest at the far end.' },
	];
	const drift = (years, speed) => years * speed / 1e5;  // km, from cm a year
	const shaking = steps => 10 ** steps, energy = steps => 10 ** (1.5 * steps);
	const WAVES = { first: 6, second: 3.5 };  // km/s in the crust
	const wait = km => km / WAVES.second - km / WAVES.first, away = seconds => seconds / (1 / WAVES.second - 1 / WAVES.first);
	const CRUST = 2.8, MANTLE = 3.3, ICE = 0.917;
	const root = high => high * CRUST / (MANTLE - CRUST), pressed = ice => ice * ICE / MANTLE;

	// Sizes in mm: the biggest each name goes to
	const GRAINS = [['Clay', 1 / 256, 'Mud. You can’t see it or feel it: it’s smooth on your teeth'], ['Silt', 1 / 16, 'You can’t see it, but it’s gritty on your teeth'], ['Very fine sand', 1 / 8, 'You can just see the grains'], ['Fine sand', 1 / 4, 'Like very fine salt'], ['Medium sand', 1 / 2, 'Table salt'], ['Coarse sand', 1, 'Coarse salt'], ['Very coarse sand', 2, 'Like raw sugar'], ['Granules', 4, 'Like grains of rice'], ['Pebbles', 64, 'A pea up to a fist'], ['Cobbles', 256, 'A fist up to a head'], ['Boulders', Infinity, 'Bigger than your head']].map(([name, to, feel], i, all) => ({ name, to, from: i ? all[i - 1][1] : 0, feel }));
	const grain = size => GRAINS.find(({ from, to }) => size >= from && size < to), phi = size => -Math.log2(size), fromPhi = value => 2 ** -value;

	// Rocks as geologists draw them: name, and how its symbol looks (figures.js)
	const ROCKS = { mud: 'shale', silt: 'siltstone', sand: 'sandstone', gravel: 'conglomerate', lime: 'limestone', dolomite: 'dolomite', salt: 'salt', gypsum: 'anhydrite', coal: 'coal', till: 'till', granite: 'granite', basalt: 'basalt', gneiss: 'gneiss' };

	// Where beds are laid down. beds go from the bottom up: [rock, how thick, how coarse from 0 (clay) to 5 (gravel), sign]
	const PLACES = [
		{ id: 'river', name: 'River', beds: [['gravel', 1, 5, 'gravel in a scoop'], ['sand', 3, 4, 'cross-beds'], ['sand', 2, 2.5, 'ripples'], ['mud', 3, 0.6, 'roots, mud cracks']], clue: 'It gets finer going up, from a scoured bottom to mud with roots.', why: 'The channel swings away. First gravel on its bed, then sand on the inside of the bend, then mud from floods.' },
		{ id: 'delta', name: 'Delta', beds: [['mud', 3, 0.6, 'sea shells'], ['silt', 2, 1.4, 'thin flat beds'], ['sand', 3, 3, 'ripples, cross-beds'], ['coal', 1, 0.6, 'coal, roots']], clue: 'It gets coarser going up, from sea mud to sand, with coal on top.', why: 'The river mouth builds out over its own mud, until swamps grow on it.' },
		{ id: 'beach', name: 'Beach', beds: [['mud', 2, 0.6, 'burrows'], ['sand', 2, 2, 'humps from storms'], ['sand', 2, 3, 'ripples both ways'], ['sand', 3, 3.4, 'flat, thin beds']], clue: 'Clean, well-sorted sand. Ripples are even on both sides, and the top is flat, thin beds.', why: 'Waves wash back and forth, so ripples have no steep side. The swash zone lays sand down flat.' },
		{ id: 'dunes', name: 'Desert dunes', beds: [['sand', 5, 3, 'huge cross-beds'], ['sand', 1, 2, 'flat'], ['sand', 4, 3, 'huge cross-beds']], clue: 'Cross-beds metres high, in clean, rounded, frosted sand. No mud and no sea shells.', why: 'Sand slides down the sheltered side of each dune as it moves.' },
		{ id: 'deep', name: 'Deep sea fan', beds: [['sand', 1.5, 3.4, 'coarse at the base'], ['silt', 0.8, 1.6, ''], ['mud', 1.2, 0.5, ''], ['sand', 1.5, 3.4, 'graded again'], ['silt', 0.8, 1.6, ''], ['mud', 1.2, 0.5, ''], ['sand', 1.2, 3.2, 'and again'], ['mud', 1.6, 0.5, 'quiet mud']], clue: 'The same thing over and over: sand that fades up into mud.', why: 'Each one is a muddy landslide under the sea. The heavy grains settle first.' },
		{ id: 'reef', name: 'Warm, shallow sea', beds: [['lime', 3, 1.5, 'shells'], ['lime', 3, 3, 'corals, reef'], ['lime', 2, 2, 'tiny round grains'], ['dolomite', 1.5, 1.2, 'mud cracks']], clue: 'Limestone, full of shells and corals. Hardly any sand or mud.', why: 'The rock is made by living things, where warm, clear water keeps mud away.' },
		{ id: 'dry', name: 'Drying sea', beds: [['lime', 2, 1.5, 'few shells'], ['dolomite', 1.5, 1.2, 'mud cracks'], ['gypsum', 2, 1, 'anhydrite'], ['salt', 3.5, 1.6, 'salt, then potash']], clue: 'Limestone, then anhydrite, then salt, and potash last of all.', why: 'As the water dries up, what dissolves least comes out first. Potash needs almost all of it gone.' },
		{ id: 'ice', name: 'Ice sheet', beds: [['till', 3.5, 2.6, 'every size, no beds'], ['gravel', 2, 5, 'outwash'], ['silt', 1.2, 1.4, ''], ['mud', 2.5, 0.6, 'thin pairs, dropstones']], clue: 'Every size mixed together, then gravel, then finely striped clay with odd stones in it.', why: 'The ice leaves till. Its meltwater leaves gravel, and then a lake. Floating ice drops the odd stones.' },
	];

	// Minerals in rock from melts, in percent, against how much silica it has. A simple version of the usual chart
	const MINERALS = [['Quartz', 'salt'], ['Potassium feldspar', 'granite'], ['Plagioclase', 'silt'], ['Biotite', 'till'], ['Amphibole', 'gypsum'], ['Pyroxene', 'mud'], ['Olivine', 'basalt']];
	const MIX = [[40, 0, 0, 0, 0, 0, 25, 75], [45, 0, 0, 15, 0, 0, 45, 40], [50, 0, 0, 50, 0, 3, 38, 9], [57, 2, 0, 58, 6, 22, 12, 0], [66, 20, 14, 46, 10, 10, 0, 0], [72, 30, 34, 27, 8, 1, 0, 0], [76, 34, 38, 24, 4, 0, 0, 0]];
	const mix = silica => MINERALS.map(([name, look], i) => ({ name, look, share: between(MIX, silica, i + 1) }));
	const MELTS = [
		{ to: 45, kind: 'Ultramafic', slow: 'peridotite', fast: 'komatiite', heat: 'About 1,600 °C', runs: 'Runny as water', where: 'The mantle, and very old lava' },
		{ to: 52, kind: 'Mafic', slow: 'gabbro', fast: 'basalt', heat: 'About 1,200 °C', runs: 'Runs like honey or motor oil', where: 'The sea floor, Hawaii and Iceland' },
		{ to: 63, kind: 'Intermediate', slow: 'diorite', fast: 'andesite', heat: 'About 1,000 °C', runs: 'Slow and sticky', where: 'Volcanoes over sinking sea floor, like the Andes' },
		{ to: 100, kind: 'Felsic', slow: 'granite', fast: 'rhyolite', heat: 'About 800 °C', runs: 'Hardly runs at all, so gas gets trapped and it blows up', where: 'Thick continents' },
	];
	const melt = silica => MELTS.find(({ to }) => silica < to);

	// What a rock turns into as it's heated under pressure: [up to °C, name]
	const COOKED = {
		mud: ['Shale', [[200, 'Shale', 'Not cooked yet.'], [330, 'Slate', 'Dull, and splits into flat sheets.'], [420, 'Phyllite', 'Silky shine, and wavy sheets.'], [620, 'Schist', 'Mica you can see, often with garnet.'], [700, 'Gneiss', 'Light and dark stripes.'], [900, 'Migmatite', 'It’s starting to melt, so it’s part gneiss and part granite.']]],
		basalt: ['Basalt', [[200, 'Basalt', 'Not cooked yet.'], [280, 'Basalt with new minerals in its holes', 'Zeolites and chlorite fill the gaps.'], [500, 'Greenschist', 'Green, from chlorite, epidote and actinolite. This is what greenstone belts are made of.'], [750, 'Amphibolite', 'Black hornblende and pale plagioclase.'], [900, 'Granulite', 'Pyroxene again, with the water driven off.']]],
		sand: ['Sandstone', [[200, 'Sandstone', 'Not cooked yet.'], [900, 'Quartzite', 'The grains have grown into each other. It breaks through them, not around them.']]],
		lime: ['Limestone', [[200, 'Limestone', 'Not cooked yet.'], [900, 'Marble', 'The calcite has regrown as sparkly crystals. It still fizzes in acid.']]],
	};
	const cooked = (rock, heat) => { const [, name, what] = COOKED[rock][1].find(([to]) => heat < to); return { name, what }; };
	const depthOf = (heat, gradient = 25) => Math.max(0, (heat - 10) / gradient);

	// How easily water gets through, in m/s. A middling number from each published range (README)
	const GROUND = [['gravel', 'Gravel', 3e-3, 0.3], ['sand', 'Clean sand', 1e-4, 0.33], ['fine', 'Fine or silty sand', 5e-6, 0.35], ['sandstone', 'Sandstone', 5e-8, 0.15], ['limestone', 'Limestone', 8e-8, 0.1], ['till', 'Clay-rich till', 1e-9, 0.25], ['clay', 'Clay', 2e-10, 0.45], ['shale', 'Shale', 1e-11, 0.1]].map(([id, name, ease, pores]) => ({ id, name, ease, pores }));
	const YEAR = 365.25 * 86400;
	const flow = (ease, slope, pores) => ({ through: ease * slope, speed: ease * slope / pores });  // m³ a second through each m², and m/s along
	const thickness = (wide, dip) => wide * Math.sin(dip * Math.PI / 180), outcrop = (thick, dip) => thick / Math.sin(dip * Math.PI / 180);

	return { SHELLS, inside, EDGES, drift, shaking, energy, wait, away, root, pressed, GRAINS, grain, phi, fromPhi, ROCKS, PLACES, MINERALS, mix, melt, MELTS, COOKED, cooked, depthOf, GROUND, YEAR, flow, thickness, outcrop };
})();
