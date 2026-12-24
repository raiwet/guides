// The sums: melting, crystals growing and leaving, mixing, and how hot. Nothing here touches the page.
// Where each comes from is in about/igneous.md
const Magma = (function () {
	const GAS = 8.314462, KM = 30.9;  // KM: how many km of mantle weigh 1 gigapascal

	// ── Melting the mantle ──
	const solidus = squeeze => 1120.7 + 132.9 * squeeze - 5.104 * squeeze ** 2;  // where dry mantle starts to melt, °C, from gigapascals
	const rising = (potential, squeeze) => potential + 18 * squeeze;             // mantle coming up without losing heat. potential is what it would be at the surface
	const EACH = 0.1;  // how much more melts for each gigapascal it rises
	// Where rising mantle starts to melt, and how thick the crust would be if all of the melt got out
	function melting(potential) {
		const a = 5.104, b = -(132.9 - 18), c = potential - 1120.7, inside = b * b - 4 * a * c;
		if (c <= 0) return { squeeze: 0, km: 0, most: 0, crust: 0 };
		const squeeze = inside < 0 ? Infinity : (-b - Math.sqrt(inside)) / (2 * a);
		return { squeeze, km: squeeze * KM, most: EACH * squeeze, crust: EACH * squeeze ** 2 / 2 / (2900 * 9.81 / 1e6) };
	}

	// ── Diopside and anorthite: a pair that don't mix as crystals. share is % anorthite by weight ──
	const PAIR = { diopside: 1392, anorthite: 1553, low: 1274, at: 42 };
	const curve = ([[a, p], [b, q], [c, r]]) => x => p * (x - b) * (x - c) / ((a - b) * (a - c)) + q * (x - a) * (x - c) / ((b - a) * (b - c)) + r * (x - a) * (x - b) / ((c - a) * (c - b));
	const left = curve([[0, 1392], [20, 1345], [42, 1274]]), right = curve([[42, 1274], [70, 1450], [100, 1553]]), pairMelts = share => share <= PAIR.at ? left(share) : right(share);
	// What's there at a heat: how much is melt, what the melt is, and which crystals
	function pair(share, heat) {
		const top = pairMelts(share);
		if (heat >= top) return { melt: 100, liquid: share, first: share === PAIR.at ? 'both' : share < PAIR.at ? 'diopside' : 'anorthite', top };
		if (heat < PAIR.low) return { melt: 0, first: share < PAIR.at ? 'diopside' : 'anorthite', top };
		let [low, high] = share < PAIR.at ? [share, PAIR.at] : [PAIR.at, share];
		for (let i = 0; i < 60; i++) { const at = (low + high) / 2; if ((pairMelts(at) > heat) === (share < PAIR.at)) low = at; else high = at; }
		const liquid = (low + high) / 2;
		return { melt: share < PAIR.at ? 100 * share / liquid : 100 * (100 - share) / (100 - liquid), liquid, first: share < PAIR.at ? 'diopside' : 'anorthite', top };
	}

	// ── Plagioclase: sodium and calcium swap freely, so there's a loop. Ideal mixing, with measured heats of melting ──
	const ENDS = { sodium: { heat: 1391, melt: 64300, weight: 262.22 }, calcium: { heat: 1826, melt: 133000, weight: 278.21 } };
	const byWeight = part => 100 * part * ENDS.calcium.weight / (part * ENDS.calcium.weight + (1 - part) * ENDS.sodium.weight);
	// At a heat: % anorthite in the melt, and in the crystals that go with it
	function loop(heat) {
		const T = heat + 273, ratio = ({ heat: at, melt }) => Math.exp(-melt / GAS * (1 / T - 1 / at));  // melt over crystal
		if (T <= ENDS.sodium.heat) return { liquid: 0, solid: 0 };
		if (T >= ENDS.calcium.heat) return { liquid: 100, solid: 100 };
		const sodium = ratio(ENDS.sodium), calcium = ratio(ENDS.calcium), solid = (1 - sodium) / (calcium - sodium);
		return { liquid: byWeight(solid * calcium), solid: byWeight(solid) };
	}
	function heatFor(share, which) { let [low, high] = [1118, 1553]; for (let i = 0; i < 60; i++) { const at = (low + high) / 2; if (loop(at)[which] < share) low = at; else high = at; } return (low + high) / 2; }
	function feldspar(share, heat) {
		const top = heatFor(share, 'liquid'), bottom = heatFor(share, 'solid');
		if (heat >= top) return { melt: 100, liquid: share, top, bottom };
		if (heat <= bottom) return { melt: 0, solid: share, top, bottom };
		const { liquid, solid } = loop(heat);
		return { melt: 100 * (solid - share) / (solid - liquid), liquid, solid, top, bottom };
	}

	// ── A trace element as crystals form. likes is D: crystals ÷ melt. left is how much is still melt, 0 to 1 ──
	const leaving = (start, likes, left) => start * left ** (likes - 1);          // crystals sink away (Rayleigh)
	const staying = (start, likes, left) => start / (left + likes * (1 - left));  // crystals stay, and keep up
	const mixed = (one, two, share) => one * share + two * (1 - share);           // share is how much is the first

	// ── From an analysis ──
	const WEIGHTS = { SiO2: [60.084, 1], Al2O3: [101.961, 2], CaO: [56.077, 1], Na2O: [61.979, 2], K2O: [94.196, 2], FeO: [71.844, 1], MgO: [40.304, 1], TiO2: [79.866, 1] };
	// When zircon starts to grow: from the oxides in %, and zirconium in ppm
	function zircon(oxides, zirconium) {
		const atoms = Object.fromEntries(Object.entries(WEIGHTS).map(([name, [weight, count]]) => [name, (oxides[name] ?? 0) / weight * count])), total = Object.values(atoms).reduce((a, b) => a + b, 0), part = name => atoms[name] / total;
		const loose = (part('Na2O') + part('K2O') + 2 * part('CaO')) / (part('Al2O3') * part('SiO2')), likes = Math.log(497644 / zirconium);
		return { loose, older: 12900 / (likes + 3.8 + 0.85 * (loose - 1)) - 273.15, newer: 10108 / (likes + 1.48 + 1.16 * (loose - 1)) - 273.15 };
	}
	// Magnesium number, and the olivine it would grow. iron is FeO, all of it, and ferrous is how much of it is the kind that goes in olivine
	function magnesium(magnesia, iron, ferrous = 0.9) {
		const mg = magnesia / 40.304, fe = iron * ferrous / 71.844, number = mg / (mg + fe);
		return { number: 100 * number, olivine: 100 / (1 + 0.3 * fe / mg) };
	}

	// ── How runny. In pascal seconds: water is 0.001, honey about 10 ──
	const RUNNY = [
		{ id: 'komatiite', name: 'Komatiite', silica: 44, heat: 1600, thick: 1, like: 'motor oil' }, { id: 'basalt', name: 'Basalt', silica: 50, heat: 1150, thick: 100, like: 'ketchup' },
		{ id: 'andesite', name: 'Andesite', silica: 60, heat: 1000, thick: 1e4, like: 'cold peanut butter' }, { id: 'dacite', name: 'Dacite', silica: 66, heat: 900, thick: 1e6, like: 'window putty' }, { id: 'rhyolite', name: 'Rhyolite', silica: 74, heat: 800, thick: 1e9, like: 'tar on a cold day' },
	];
	return { KM, EACH, solidus, rising, melting, PAIR, pairMelts, pair, loop, heatFor, feldspar, leaving, staying, mixed, zircon, magnesium, RUNNY };
})();
