// The newer sums: thermometers, pressure from garnet and feldspar, what a set of minerals says, where an
// analysis came from, how fast rock cooled, and the water it gave off. Nothing here touches the page.
// Heat is in °C and pressure in kilobars. Where each comes from is in about/metamorphic.md
const Sums = (function () {
	const KELVIN = 273.15, GAS = 8.3145;  // joules for each mole and degree

	// ── Heat from one mineral ──
	const biotite = (titanium, magnesium) => ((Math.log(titanium) + 2.3594 + 1.7283 * magnesium ** 3) / 4.6482e-9) ** (1 / 3);  // titanium for 22 oxygens, and Mg ÷ (Mg + Fe)
	const rutile = (ppm, squeeze) => { const way = (a, b, c) => (a + b * squeeze) / (c - 0.0083144 * Math.log(ppm)) - KELVIN, low = way(83.9, 0.41, 0.1428); return low < 573 + 25 * squeeze ? low : way(85.7, 0.473, 0.1453); };  // ordinary quartz, then the kind that takes over when it's hot
	const zircon = (ppm, titanium = 1) => 4800 / (5.711 + Math.log10(titanium) - Math.log10(ppm)) - KELVIN;  // titanium is its activity: 1 with rutile, about 0.6 without
	const carbon = share => 641 - 445 * share;  // the share of the Raman bands that's from flaws

	// ── Pressure: garnet and plagioclase, with quartz and kyanite or sillimanite beside them ──
	// grossular is Ca ÷ (Ca + Mg + Fe + Mn) in garnet, anorthite is Ca ÷ (Ca + Na + K) in plagioclase
	const barometer = (heat, grossular, anorthite) => { const kelvin = heat + KELVIN; return (-48357 + 150.66 * kelvin + GAS * kelvin * 3 * Math.log(grossular / anorthite)) / 6608; };
	// Garnet and biotite, with calcium and manganese allowed for (Hodges and Spear, 1982)
	const adjusted = (inGarnet, inBiotite, squeeze, others) => (12454 + 57 * squeeze + 3 * 3300 * others) / (4.662 - 3 * 1.98717 * Math.log(inGarnet / inBiotite) + 3 * 1.5 * others) - KELVIN;

	// ── What minerals found together say: the heat and pressure they share ──
	// Each: from and to in °C, then in kilobars. Rough, for ordinary mudstone or basalt
	const RANGES = {
		mud: [['Chlorite', 150, 560, 0, 18], ['Biotite', 420, 850, 0, 18], ['Chloritoid', 300, 560, 1.5, 18], ['Garnet', 480, 1000, 2, 18], ['Staurolite', 530, 660, 2, 12], ['Kyanite', 300, 850, 3.8, 18], ['Andalusite', 300, 760, 0, 4.4], ['Sillimanite', 500, 1000, 0.5, 11], ['Cordierite', 480, 900, 0, 5.5], ['Muscovite with quartz', 200, 720, 0, 18], ['K-feldspar with sillimanite', 640, 1000, 0.5, 11], ['Streaks of melt', 640, 1000, 0.5, 18], ['Orthopyroxene', 780, 1000, 0, 12]],
		basalt: [['Prehnite or pumpellyite', 200, 350, 0, 7], ['Chlorite', 150, 560, 0, 12], ['Actinolite', 280, 520, 0, 9], ['Epidote', 250, 620, 0, 15], ['Albite', 150, 520, 0, 13], ['Hornblende', 450, 850, 0, 14], ['Garnet', 500, 1000, 4, 18], ['Glaucophane', 200, 550, 6, 18], ['Lawsonite', 150, 450, 3, 18], ['Omphacite', 350, 1000, 11, 18], ['Clinopyroxene', 650, 1000, 0, 12], ['Orthopyroxene', 760, 1000, 0, 12]],
	};
	function together(kind, names) {
		const list = RANGES[kind].filter(([name]) => names.includes(name)), heat = [Math.max(...list.map(one => one[1])), Math.min(...list.map(one => one[2]))], squeeze = [Math.max(...list.map(one => one[3])), Math.min(...list.map(one => one[4]))];
		if (heat[0] >= heat[1] || squeeze[0] >= squeeze[1]) return { list, clash: true, pair: list.flatMap((one, i) => list.slice(i + 1).map(other => [one, other])).find(([one, other]) => Math.max(one[1], other[1]) >= Math.min(one[2], other[2]) || Math.max(one[3], other[3]) >= Math.min(one[4], other[4]))?.map(([name]) => name) };
		// The three aluminium minerals can't sit just anywhere in a box: keep the corner that suits
		let spots = []; for (let a = heat[0]; a <= heat[1]; a += 5) for (let b = squeeze[0]; b <= squeeze[1] + 1e-9; b += 0.1) spots.push([a, b]);
		const three = ['Kyanite', 'Andalusite', 'Sillimanite'].filter(name => names.includes(name) || (name === 'Sillimanite' && names.includes('K-feldspar with sillimanite')));
		if (kind === 'mud' && three.length === 1) spots = spots.filter(([a, b]) => Heating.aluminium(a, b) === three[0]);
		if (!spots.length) return { list, clash: true, pair: three };
		const all = i => spots.map(spot => spot[i]), ends = list => [list.reduce((a, b) => Math.min(a, b)), list.reduce((a, b) => Math.max(a, b))];
		return { list, heat: ends(all(0)), squeeze: ends(all(1)), three };
	}

	// ── What an analysis started as. Weight % of oxides ──
	const WEIGHT = { SiO2: 60.084, Al2O3: 101.961, FeO: 71.844, MgO: 40.304, CaO: 56.077, Na2O: 61.979, K2O: 94.196 };
	function source(given) {
		const total = Object.values(given).reduce((sum, value) => sum + value, 0), mole = Object.fromEntries(Object.entries(WEIGHT).map(([name, weight]) => [name, (given[name] ?? 0) / weight])), { SiO2 = 0, Al2O3 = 0, FeO = 0, MgO = 0, CaO = 0, Na2O = 0, K2O = 0 } = given;
		const feeds = mole.CaO + mole.Na2O + mole.K2O, spare = feeds > 0 ? mole.Al2O3 / feeds : Infinity;  // over 1: more aluminum than feldspar can use
		const left = mole.Al2O3 - 3 * mole.K2O, aluminous = left / (left + mole.FeO + mole.MgO), mg = 100 * mole.MgO / (mole.MgO + mole.FeO || 1);
		const id = CaO > 30 && SiO2 < 30 ? 'lime' : SiO2 > 88 ? 'sand' : FeO > 25 && SiO2 > 20 && Al2O3 < 8 ? 'iron' : MgO > 18 && SiO2 > 35 && SiO2 < 56 && Al2O3 < 12 ? 'peridotite' : CaO > 12 && Al2O3 < 12 ? 'marl' : MgO + FeO > 12 && CaO < 2.5 && Na2O < 2.5 && K2O < 2.6 ? 'altered' : spare > 1.35 && K2O > Na2O && Al2O3 > 13 ? 'mud' : SiO2 < 54 && SiO2 > 43 && CaO > 5 ? 'basalt' : SiO2 < 64 && SiO2 >= 54 && spare < 1.2 ? 'andesite' : SiO2 >= 64 && spare < 1.15 ? 'granite' : 'grey';
		return { id, total, spare, aluminous, mg };
	}

	// ── When a clock starts: the heat below which its atoms stop leaking (Dodson, 1973) ──
	// energy in kJ, speed in cm² a second, shape is 55 for a ball, 27 for a rod and 8.7 for a sheet, size is the usual radius in micrometres
	const CLOCKS = [
		{ id: 'titanite', name: 'Titanite, uranium–lead', energy: 331, speed: 1.1, shape: 55, size: 250 }, { id: 'hornblende', name: 'Hornblende, argon', energy: 268.2, speed: 0.024, shape: 55, size: 80 },
		{ id: 'muscovite', name: 'Muscovite, argon', energy: 263.6, speed: 2.3, shape: 55, size: 100 }, { id: 'biotite', name: 'Biotite, argon', energy: 196.6, speed: 0.077, shape: 27, size: 150 }, { id: 'apatite', name: 'Apatite, helium', energy: 138, speed: 50, shape: 55, size: 60 },
	];
	function closure({ energy, speed, shape }, size, rate) {  // rate in °C for each million years
		const pace = rate / (1e6 * 3.15576e7), wide = size / 1e4; let at = 800;
		for (let i = 0; i < 60; i++) at = energy * 1000 / (GAS * Math.log(shape * GAS * at * at * speed / (wide * wide * energy * 1000 * pace)));
		return at - KELVIN;
	}
	// Two clocks in one rock: how fast it cooled between them. Closing depends on the rate, so go around until it settles
	function cooling([one, sizeOne, ageOne], [two, sizeTwo, ageTwo]) {
		let rate = 10; for (let i = 0; i < 60; i++) rate = Math.max(0.001, (closure(one, sizeOne, rate) - closure(two, sizeTwo, rate)) / (ageOne - ageTwo));
		return { rate, from: closure(one, sizeOne, rate), to: closure(two, sizeTwo, rate) };
	}

	// ── Water given off. Weight % of water held by each, at each grade. Round numbers ──
	const HELD = { mud: [['Shale', 6], ['Slate', 4.5], ['Mica schist', 2.5], ['Sillimanite gneiss', 1.2], ['Granulite', 0.3]], basalt: [['Altered basalt', 5], ['Greenstone', 3.5], ['Amphibolite', 1.5], ['Granulite', 0.3]], peridotite: [['Serpentinite', 13], ['Talc–olivine rock', 4], ['Peridotite', 0.1]] };
	function water({ from, to, cube, carries = 0 }) {  // cube in km³. carries is gold, in parts per billion
		const rock = cube * 1e9 * 2.8, tonnes = rock * (from - to) / 100, gold = tonnes * carries / 1e9;  // tonnes
		return { rock, tonnes, gold, ounces: gold * 1e6 / 31.1035, slab: tonnes / 1e9 / cube * 1000 };  // slab: metres of water for each km of rock, once it's cold
	}

	// ── A path, from points in order ──
	function path(points) {
		const deepest = points.reduce((a, b) => b[1] > a[1] ? b : a), hottest = points.reduce((a, b) => b[0] > a[0] ? b : a), turn = points.reduce((sum, [a, b], i) => { const [c, d] = points[(i + 1) % points.length]; return sum + (a / 100) * d - (c / 100) * b; }, 0) / 2, order = points.indexOf(deepest) - points.indexOf(hottest);
		return { deepest, hottest, turn, deepFirst: order < 0, same: order === 0 };  // turn below zero: down the cold side and up the hot side
	}
	return { biotite, rutile, zircon, carbon, barometer, adjusted, RANGES, together, source, CLOCKS, closure, cooling, HELD, water, path };
})();
