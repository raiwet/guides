// The sums: heat, pressure and depth, which facies a spot is in, and heat from garnet. Nothing here touches the page.
// Heat is in °C and pressure in kilobars. Where each comes from is in about/metamorphic.md
const Heating = (function () {
	const KM = 3.64;  // km of crust that weigh 1 kilobar, at 2.8 g/cm³
	const pressure = km => km / KM, depth = kbar => kbar * KM, warmth = (km, each) => 10 + each * km;

	// ── Facies: which part of the map of temperature and pressure it's in. The edges are straight here, and blurry in real rock ──
	const blue = heat => 5 + 0.014 * (heat - 150), eclogite = heat => 10.9 + 0.0125 * (heat - 573), cold = squeeze => 10 + 5 * KM * squeeze;  // colder than 5 °C for each km: no rock is known from there
	const FACIES = [
		{ id: 'burial', name: 'Only buried', from: 'Under 150 °C', looks: 'Still a sedimentary rock', basalt: 'Hardly changed', mud: 'Shale', where: 'Any deep basin' },
		{ id: 'zeolite', name: 'Zeolite', from: '150 to 220 °C', looks: 'White zeolites in holes and cracks', basalt: 'Zeolites in the bubbles', mud: 'Shale, starting to change', where: 'Deep basins, and near hot springs' },
		{ id: 'prehnite', name: 'Prehnite-pumpellyite', from: '220 to 300 °C', looks: 'Pale green prehnite, dark green pumpellyite', basalt: 'Green specks and veins', mud: 'Slate, just', where: 'Deeply buried sand and lava. The lowest-grade greenstone belts' },
		{ id: 'greenschist', name: 'Greenschist', from: '300 to 500 °C', looks: 'Green: chlorite, epidote and actinolite', basalt: 'Greenstone, or green schist', mud: 'Slate to mica schist', where: 'Most greenstone belts, and most of the Shield’s gold' },
		{ id: 'amphibolite', name: 'Amphibolite', from: '500 to 700 °C', looks: 'Black and white: hornblende and plagioclase', basalt: 'Amphibolite', mud: 'Schist and gneiss, with garnet, staurolite or sillimanite', where: 'The middle of mountain belts' },
		{ id: 'granulite', name: 'Granulite', from: 'Over 700 °C', looks: 'Dry minerals: pyroxene, garnet, feldspar. No mica', basalt: 'Pyroxene and plagioclase, with garnet', mud: 'Gneiss that’s lost its melt', where: 'The bottom of old continents' },
		{ id: 'blueschist', name: 'Blueschist', from: '150 to 570 °C, at high pressure', looks: 'Blue-grey: glaucophane and lawsonite', basalt: 'Blue schist', mud: 'Schist with silica-rich pale mica', where: 'Sunken sea floor, pushed down fast' },
		{ id: 'eclogite', name: 'Eclogite', from: 'Very high pressure', looks: 'Red garnet in bright green pyroxene', basalt: 'Eclogite', mud: 'Schist with kyanite and garnet', where: 'Sunken sea floor, and the mantle' },
		{ id: 'hornfels', name: 'Hornfels', from: 'Over 400 °C, near the surface', looks: 'Tough, fine, no layers', basalt: 'Dark hornfels', mud: 'Hornfels, often spotted', where: 'Beside magma' },
		{ id: 'cold', name: 'Too cold for its depth', from: 'Under 5 °C for each km', looks: 'No rock is known from here', basalt: 'None known', mud: 'None known', where: 'Nowhere on Earth today' },
	];
	function facies(heat, squeeze) {
		const id = heat < cold(squeeze) && squeeze > 7 ? 'cold' : heat < 150 ? 'burial' : squeeze > eclogite(heat) && heat > 560 - 14 * (squeeze - 12) ? 'eclogite' : squeeze > blue(heat) ? 'blueschist' : squeeze < 2 && heat >= 400 ? 'hornfels' : heat < 220 ? 'zeolite' : heat < 300 ? 'prehnite' : heat < 500 ? 'greenschist' : heat < 700 ? 'amphibolite' : 'granulite';
		return FACIES.find(one => one.id === id);
	}

	// ── Andalusite, kyanite or sillimanite (Holdaway, 1971): they meet at 500 °C and 3.8 kilobars ──
	const MEET = { heat: 500, squeeze: 3.8 }, ALUMINIUM = { kyaniteAndalusite: heat => 3.8 + 0.0127 * (heat - 500), kyaniteSillimanite: heat => 3.8 + 0.02 * (heat - 500), andalusiteSillimanite: heat => 3.8 - 0.01407 * (heat - 500) };
	const aluminium = (heat, squeeze) => heat <= 500 ? squeeze > ALUMINIUM.kyaniteAndalusite(heat) ? 'Kyanite' : 'Andalusite' : squeeze > ALUMINIUM.kyaniteSillimanite(heat) ? 'Kyanite' : squeeze < ALUMINIUM.andalusiteSillimanite(heat) ? 'Andalusite' : 'Sillimanite';

	// ── Where granite and mud start to melt, with water there ──
	const WET = [[1, 725], [2, 685], [4, 650], [7, 632], [10, 620], [20, 610]];
	function melts(squeeze) { if (squeeze <= 1) return 725 + (1 - squeeze) * 160; const i = Math.min(WET.length - 2, WET.findIndex(([to], at) => at && squeeze <= to) - 1), [[a, b], [c, d]] = [WET[Math.max(0, i)], WET[Math.max(0, i) + 1]]; return b + (d - b) * (squeeze - a) / (c - a); }

	// ── Temperature from garnet beside biotite: Ferry and Spear (1978). Each is magnesium ÷ iron, in atoms ──
	const garnet = (inGarnet, inBiotite, squeeze) => (12454 + 0.057 * squeeze * 1000) / (4.662 - 3 * 1.98717 * Math.log(inGarnet / inBiotite)) - 273.15;

	return { KM, pressure, depth, warmth, FACIES, facies, blue, eclogite, cold, MEET, ALUMINIUM, aluminium, melts, garnet };
})();
