// The reference numbers: atomic weights, minerals, what rock patterns are compared with, average rocks,
// where elements go, and which ones point to which deposit. Nothing here touches the page, and nothing
// here is worked out: that's chemistry.js. The README says where each part comes from.
const Elements = (function () {
	// Standard atomic weights (IUPAC, abridged)
	const WEIGHTS = { H: 1.008, Li: 6.94, Be: 9.0122, B: 10.81, C: 12.011, N: 14.007, O: 15.999, F: 18.998, Na: 22.99, Mg: 24.305, Al: 26.982, Si: 28.085, P: 30.974, S: 32.06, Cl: 35.45, K: 39.098, Ca: 40.078, Sc: 44.956, Ti: 47.867, V: 50.942, Cr: 51.996, Mn: 54.938, Fe: 55.845, Co: 58.933, Ni: 58.693, Cu: 63.546, Zn: 65.38, Ga: 69.723, As: 74.922, Se: 78.971, Br: 79.904, Rb: 85.468, Sr: 87.62, Y: 88.906, Zr: 91.224, Nb: 92.906, Mo: 95.95, Pd: 106.42, Ag: 107.87, Cd: 112.41, Sn: 118.71, Sb: 121.76, Te: 127.6, Cs: 132.91, Ba: 137.33, La: 138.91, Ce: 140.12, Nd: 144.24, Hf: 178.49, Ta: 180.95, W: 183.84, Pt: 195.08, Au: 196.97, Hg: 200.59, Tl: 204.38, Pb: 207.2, Bi: 208.98, Th: 232.04, U: 238.03 };

	// Element, and the oxides it's reported as
	const OXIDES = ['SiO2', 'TiO2', 'Al2O3', 'Fe2O3', 'FeO', 'MnO', 'MgO', 'CaO', 'Na2O', 'K2O', 'P2O5', 'Cr2O3', 'BaO', 'Li2O', 'Rb2O', 'Cs2O', 'BeO', 'Ta2O5', 'Nb2O5', 'WO3', 'SnO2', 'ZrO2', 'V2O5', 'U3O8', 'ThO2', 'Y2O3', 'La2O3', 'Ce2O3', 'Nd2O3', 'CO2'];

	// The mineral, its simplest formula, and the element people work it out from
	const MINERALS = [
		['Chalcopyrite', 'CuFeS2', 'Cu'], ['Bornite', 'Cu5FeS4', 'Cu'], ['Chalcocite', 'Cu2S', 'Cu'], ['Covellite', 'CuS', 'Cu'], ['Malachite', 'Cu2CO5H2', 'Cu'],
		['Sphalerite (no iron)', 'ZnS', 'Zn'], ['Galena', 'PbS', 'Pb'], ['Molybdenite', 'MoS2', 'Mo'], ['Pyrite', 'FeS2', 'S'], ['Pentlandite', 'Fe4.5Ni4.5S8', 'Ni'],
		['Arsenopyrite', 'FeAsS', 'As'], ['Stibnite', 'Sb2S3', 'Sb'], ['Cinnabar', 'HgS', 'Hg'], ['Scheelite', 'CaWO4', 'W'], ['Cassiterite', 'SnO2', 'Sn'], ['Uraninite', 'UO2', 'U'],
		['Spodumene', 'LiAlSi2O6', 'Li'], ['Barite', 'BaSO4', 'Ba'], ['Fluorite', 'CaF2', 'F'], ['Calcite', 'CaCO3', 'Ca'], ['Dolomite', 'CaMgC2O6', 'Mg'], ['Hematite', 'Fe2O3', 'Fe'], ['Magnetite', 'Fe3O4', 'Fe'], ['Zircon', 'ZrSiO4', 'Zr'], ['Apatite (fluorapatite)', 'Ca5P3O12F', 'P'],
	].map(([name, formula, element]) => ({ name, formula, element }));

	// ── What rock patterns are compared with, in ppm, and average rocks ──
	const ORDER = {
		ree: ['La', 'Ce', 'Pr', 'Nd', 'Sm', 'Eu', 'Gd', 'Tb', 'Dy', 'Ho', 'Er', 'Tm', 'Yb', 'Lu'],
		multi: ['Cs', 'Rb', 'Ba', 'Th', 'U', 'Nb', 'Ta', 'K', 'La', 'Ce', 'Pb', 'Pr', 'Sr', 'P', 'Nd', 'Zr', 'Hf', 'Sm', 'Eu', 'Ti', 'Gd', 'Tb', 'Dy', 'Y', 'Ho', 'Er', 'Tm', 'Yb', 'Lu'],
	};
	const listed = numbers => Object.fromEntries(ORDER.multi.map((element, i) => [element, numbers[i]]));
	const NORMS = {
		chondrite: { name: 'Chondrite', from: 'Sun and McDonough (1989)', values: listed([0.188, 2.32, 2.41, 0.029, 0.008, 0.246, 0.014, 545, 0.237, 0.612, 2.47, 0.095, 7.26, 1220, 0.467, 3.87, 0.1066, 0.153, 0.058, 445, 0.2055, 0.0374, 0.254, 1.57, 0.0566, 0.1655, 0.0255, 0.17, 0.0254]) },
		mantle: { name: 'Primitive mantle', from: 'Sun and McDonough (1989)', values: listed([0.032, 0.635, 6.989, 0.085, 0.021, 0.713, 0.041, 250, 0.687, 1.775, 0.185, 0.276, 21.1, 95, 1.354, 11.2, 0.309, 0.444, 0.168, 1300, 0.596, 0.108, 0.737, 4.55, 0.164, 0.48, 0.074, 0.493, 0.074]) },
		morb: { name: 'N-MORB', from: 'Sun and McDonough (1989)', values: listed([0.007, 0.56, 6.3, 0.12, 0.047, 2.33, 0.132, 600, 2.5, 7.5, 0.3, 1.32, 90, 510, 7.3, 74, 2.05, 2.63, 1.02, 7600, 3.68, 0.67, 4.55, 28, 1.01, 2.97, 0.456, 3.05, 0.455]) },
	};
	const ROCKS = {
		morb: { name: 'Ocean-ridge basalt', short: 'Ridge basalt', values: NORMS.morb.values },
		oib: { name: 'Ocean-island basalt', short: 'Island basalt', values: listed([0.387, 31, 350, 4, 1.02, 48, 2.7, 12000, 37, 80, 3.2, 9.7, 660, 2700, 38.5, 280, 7.8, 10, 3, 17200, 7.62, 1.05, 5.6, 29, 1.06, 2.62, 0.35, 2.16, 0.3]) },
		crust: { name: 'Upper continental crust', short: 'Upper crust', values: listed([4.9, 84, 628, 10.5, 2.7, 12, 0.9, 23244, 31, 63, 17, 7.1, 320, 655, 27, 193, 5.3, 4.7, 1, 3837, 4, 0.7, 3.9, 21, 0.83, 2.3, 0.3, 1.96, 0.31]) },
	};

	// ── Where elements go (Goldschmidt's families) ──
	const FAMILIES = {
		rock: { name: 'Rock-loving', formal: 'lithophile', elements: 'Li Be B O F Na Mg Al Si P Cl K Ca Sc Ti V Cr Mn Br Rb Sr Y Zr Nb I Cs Ba La Ce Pr Nd Sm Eu Gd Tb Dy Ho Er Tm Yb Lu Hf Ta W Th U'.split(' ') },
		sulphide: { name: 'Sulphur-loving', formal: 'chalcophile', elements: 'S Cu Zn Ga Ge As Se Ag Cd In Sn Sb Te Hg Tl Pb Bi'.split(' ') },
		iron: { name: 'Iron-loving', formal: 'siderophile', elements: 'Fe Co Ni Mo Ru Rh Pd Re Os Ir Pt Au'.split(' ') },
		gas: { name: 'Gas-loving', formal: 'atmophile', elements: 'H He C N Ne Ar Kr Xe'.split(' ') },
	};
	// The periodic table, row by row, with where each run starts
	const TABLE = [['H', 1, 1], ['He', 1, 18], ['Li Be', 2, 1], ['B C N O F Ne', 2, 13], ['Na Mg', 3, 1], ['Al Si P S Cl Ar', 3, 13], ['K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr', 4, 1], ['Rb Sr Y Zr Nb Mo', 5, 1], ['Ru Rh Pd Ag Cd In Sn Sb Te I Xe', 5, 8], ['Cs Ba', 6, 1], ['Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi', 6, 4], ['La Ce Pr Nd', 8, 3], ['Sm Eu Gd Tb Dy Ho Er Tm Yb Lu', 8, 8], ['Th', 9, 4], ['U', 9, 6]]
		.flatMap(([run, row, column]) => run.split(' ').map((element, i) => ({ element, row, column: column + i })));

	// ── What dissolves in what: 2 nearly all, 1 some, 0 hardly any ──
	const METHODS = [['aqua', 'Aqua regia'], ['four', 'Four-acid'], ['fusion', 'Fusion']];
	const DISSOLVES = [['Sulphides', 2, 2, 2], ['Carbonates', 2, 2, 2], ['Clays and micas', 1, 2, 2], ['Feldspars', 0, 2, 2], ['Zircon', 0, 1, 2], ['Chromite, cassiterite', 0, 1, 2], ['Barite', 0, 1, 2]].map(([name, aqua, four, fusion]) => ({ name, aqua, four, fusion }));

	// ── What points to what. core: in the ore. near: close by. far: farther out ──
	const DEPOSITS = [
		{ id: 'orogenic', name: 'Orogenic gold', core: ['Au', 'As', 'W'], near: ['Sb', 'Te', 'Bi', 'Ag'], far: ['As', 'K', 'CO₂'], say: 'Arsenic is the one to look for first. Copper, lead and zinc stay low.' },
		{ id: 'porphyry', name: 'Porphyry copper', core: ['Cu', 'Mo', 'Au'], near: ['W', 'Sn', 'Bi'], far: ['Zn', 'Pb', 'Mn', 'Ag', 'As', 'Sb'], say: 'Copper and molybdenum in the middle, with a ring of zinc, lead and manganese outside.' },
		{ id: 'massive', name: 'Volcanic massive sulphide', core: ['Cu', 'Zn', 'Pb', 'Ag', 'Au'], near: ['As', 'Sb', 'Hg', 'Ba', 'Tl'], far: ['Mn', 'Mg', 'low Na'], say: 'Sodium and calcium are stripped from the rock below, and magnesium or potassium go in.' },
		{ id: 'epithermal', name: 'Epithermal gold and silver', core: ['Au', 'Ag', 'Te', 'Se'], near: ['As', 'Sb', 'Hg'], far: ['Hg', 'As', 'Tl'], say: 'Mercury, arsenic and antimony sit above the gold. Lead, zinc and copper come in below it.' },
		{ id: 'carlin', name: 'Carlin-type gold', core: ['Au', 'As'], near: ['Hg', 'Sb', 'Tl'], far: ['As', 'Sb'], say: 'Gold with arsenic, mercury, antimony and thallium, and hardly any silver or base metals.' },
		{ id: 'uranium', name: 'Unconformity uranium', core: ['U', 'Ni', 'Co', 'As'], near: ['Pb', 'Cu', 'Mo', 'B'], far: ['B', 'K', 'Mg', 'U'], say: 'In the Athabasca Basin, boron and clay chemistry in the sandstone can show it from far above.' },
		{ id: 'sedex', name: 'Sediment-hosted zinc-lead', core: ['Zn', 'Pb', 'Ag'], near: ['Cu', 'Cd', 'Tl'], far: ['Mn', 'Ba'], say: 'Zinc, lead and silver, with manganese and barium reaching farthest along the beds.' },
		{ id: 'nickel', name: 'Magmatic nickel-copper', core: ['Ni', 'Cu', 'Co'], near: ['Pt', 'Pd', 'S'], far: ['Mg', 'Cr'], say: 'Nickel alone isn’t enough: fresh olivine holds it too. Copper, platinum and sulphur with it mean sulphides.' },
		{ id: 'pegmatite', name: 'Lithium pegmatite', core: ['Li', 'Cs', 'Ta'], near: ['Rb', 'Be', 'Sn'], far: ['Li', 'Cs', 'Rb', 'B'], say: 'Lithium, cesium and rubidium soak into the rock around it, well past the pegmatite itself.' },
		{ id: 'kimberlite', name: 'Kimberlite', core: ['Mg', 'Ni', 'Cr'], near: ['Nb', 'Ti', 'Ba'], far: ['Cr', 'Ni', 'Nb'], say: 'It has both kinds: chromium and nickel from the mantle, with niobium, barium and light rare earths.' },
	];

	return { WEIGHTS, OXIDES, MINERALS, ORDER, NORMS, ROCKS, FAMILIES, TABLE, METHODS, DISSOLVES, DEPOSITS };
})();
