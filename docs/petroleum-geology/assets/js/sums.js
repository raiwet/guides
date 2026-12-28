// The newer sums: source rocks, seals, faults, saturation, fluids, inflow, gas in place, risk and money. The older ones are in
// reservoir.js. Metric throughout, though the published formulas inside are in oilfield units. Nothing here touches the page.
const Sums = (function () {
	const PSI = 6.894757, SCF = 5.614583, clamp = (value, low, high) => Math.min(high, Math.max(low, value)), sum = list => list.reduce((a, b) => a + b, 0);  // kPa in a psi, cubic feet in a barrel

	// ── Source rocks ──
	// Rock-Eval. s1, s2 and s3 in mg for each gram of rock, toc in %, peak is Tmax in °C
	const rockEval = ({ toc, s1, s2, s3, peak }) => ({ hydrogen: s2 / toc * 100, oxygen: s3 / toc * 100, made: s1 / (s1 + s2), shine: reflectance(peak) });
	const reflectance = peak => 0.018 * peak - 7.16;  // Jarvie and others (2001). For Type II, about 420 to 500 °C
	const kerogen = hydrogen => hydrogen >= 600 ? 'I' : hydrogen >= 300 ? 'II' : hydrogen >= 200 ? 'II/III' : hydrogen >= 50 ? 'III' : 'IV';
	const richness = toc => toc < 0.5 ? 'poor' : toc < 1 ? 'fair' : toc < 2 ? 'good' : toc < 4 ? 'very good' : 'excellent';
	const stage = shine => shine < 0.6 ? 'immature' : shine < 1.3 ? 'in the oil window' : shine < 2 ? 'in the wet gas window' : shine < 3.5 ? 'in the dry gas window' : 'overmature';
	// Oil and gas a source has made, in kg (Schmoker, 1994). area km², thick m, toc %, from and to are the hydrogen index before and after
	const charge = ({ area, thick, toc, from, to, density = 2400 }) => area * 1e6 * thick * density * toc / 100 * (from - to) / 1000;
	// Lopatin's time-temperature index: the rate doubles every 10 °C. steps is [[Ma, °C]], oldest first
	function timeHeat(steps) {
		let total = 0; const rate = heat => 2 ** ((heat - 105) / 10), all = [[steps[0][0], 0]];
		for (let i = 1; i < steps.length; i++) { const [[from, cool], [to, warm]] = [steps[i - 1], steps[i]], count = 60; for (let j = 0; j < count; j++) total += rate(cool + (warm - cool) * (j + 0.5) / count) * (from - to) / count; all.push([to, total]); }
		return { total, all };
	}
	const ripe = index => index < 15 ? 'too early for oil' : index < 160 ? 'in the oil window' : index < 1500 ? 'past oil, making wet gas' : 'making dry gas';

	// ── Seals, faults and moving water ──
	// Shale gouge ratio, %. beds is [[thickness, shale %]] from the top. point is how far down the pile, slip is the fault's throw
	function gouge({ beds, point, slip }) { let top = 0, shale = 0; for (const [thick, share] of beds) { const base = top + thick; shale += Math.max(0, Math.min(base, point) - Math.max(top, point - slip)) * share; top = base; } return shale / slip; }
	const tilt = ({ fall, water, fluid }) => fall * water / (water - fluid);  // Hubbert (1953). fall is how much the water's head drops, m a km. Gives m a km

	// ── Rock ──
	const compact = { sand: depth => 0.49 * Math.exp(-0.27 * depth / 1000), shale: depth => 0.63 * Math.exp(-0.51 * depth / 1000) };  // Sclater and Christie (1980)
	const cracks = ({ wide, apart }) => (wide * 1e-6) ** 3 / (12 * apart) / 9.869233e-16;  // the cubic law. wide µm, apart m. Gives mD
	const averages = beds => {  // [[thickness, mD]]
		const total = sum(beds.map(([thick]) => thick)), along = sum(beds.map(([thick, k]) => thick * k)) / total, across = total / sum(beds.map(([thick, k]) => thick / k)), logs = beds.map(([thick, k]) => [thick, Math.log(k)]), mean = sum(logs.map(([thick, k]) => thick * k)) / total;
		return { total, along, across, middle: Math.exp(mean), uneven: 1 - Math.exp(-Math.sqrt(sum(logs.map(([thick, k]) => thick * (k - mean) ** 2)) / total)) };  // uneven is Dykstra and Parsons' (1950) coefficient, for a log-normal spread
	};
	// Water saturation by height above free water, from a typical Leverett J curve. k mD, holes a fraction, lighter kg/m³
	const pull = 26, jay = ({ high, k, holes, lighter }) => 0.21645 * (lighter * 9.80665 * high / 1000 / PSI) / pull * Math.sqrt(k / holes);
	const saturation = given => { const j = jay(given); return j < 0.1225 ? 1 : 0.35 / Math.sqrt(j); };
	const entry = ({ k, holes, lighter }) => 0.1225 / jay({ high: 1, k, holes, lighter });  // how far above free water the first oil is
	// Relative permeability (Corey) and how much of what flows is water
	const LEAST = 0.2, STUCK = 0.25, share = water => clamp((water - LEAST) / (1 - LEAST - STUCK), 0, 1);
	const relative = water => ({ oil: 0.9 * (1 - share(water)) ** 2, water: 0.3 * share(water) ** 3 });
	const cut = (water, sticky = 5) => { const { oil, water: wet } = relative(water); return wet === 0 ? 0 : 1 / (1 + oil * 1 / (wet * sticky)); };  // sticky: how many times stickier the oil is than the water
	const mobility = sticky => 0.3 * sticky / 0.9;
	const swept = ratio => 0.54602036 + 0.03170817 / ratio + 0.30222997 / Math.exp(ratio) - 0.00509693 * ratio;  // a five-spot when water first comes through, for ratios of about 0.2 to 10

	// Net pay. rows is [[top, base, holes %, shale %, water %]]
	function pay(rows, { holes, shale, water }) {
		const isPay = ([, , phi, clay, wet]) => phi >= holes && clay <= shale && wet <= water, good = rows.filter(isPay), high = ([top, base]) => base - top, gross = sum(rows.map(high)), net = sum(good.map(high)), room = sum(good.map(row => high(row) * row[2] / 100)), oil = sum(good.map(row => high(row) * row[2] / 100 * (1 - row[4] / 100)));
		return { gross, net, good: rows.map(isPay), holes: net ? room / net : 0, water: room ? 1 - oil / room : 0, oil };
	}
	// Where two pressure lines cross. Each is a depth, a pressure in kPa and kPa a metre
	const cross = (one, two) => (two.kpa - one.kpa + one.grows * one.depth - two.grows * two.depth) / (one.grows - two.grows);

	// ── Fluids ──
	// Standing's correlations (1947). ratio is m³ of gas in each m³ of oil, light is the gas's weight against air, heat °C. kPa
	const bubble = ({ ratio, light, api, heat }) => Math.max(101.325, 18.2 * ((ratio * SCF / light) ** 0.83 * 10 ** (0.00091 * (heat * 1.8 + 32) - 0.0125 * api) - 1.4) * PSI);
	const dissolved = ({ kpa, light, api, heat }) => light * ((kpa / PSI / 18.2 + 1.4) * 10 ** (0.0125 * api - 0.00091 * (heat * 1.8 + 32))) ** 1.2048 / SCF;
	const shrink = ({ ratio, light, api, heat }) => 0.9759 + 0.00012 * (ratio * SCF * Math.sqrt(light / (141.5 / (api + 131.5))) + 1.25 * (heat * 1.8 + 32)) ** 1.2;
	// How far a gas is from ideal: Dranchuk and Abou-Kassem (1975), with Standing's pseudocritical values for light, clean gas
	function z({ kpa, heat, light = 0.65 }) {
		const Tr = (heat + 273.15) * 1.8 / (168 + 325 * light - 12.5 * light ** 2), Pr = kpa / PSI / (677 + 15 * light - 37.5 * light ** 2);
		const c1 = 0.3265 - 1.07 / Tr - 0.5339 / Tr ** 3 + 0.01569 / Tr ** 4 - 0.05165 / Tr ** 5, c2 = 0.5475 - 0.7361 / Tr + 0.1844 / Tr ** 2, c3 = 0.1056 * (-0.7361 / Tr + 0.1844 / Tr ** 2), at = r => 1 + c1 * r + c2 * r ** 2 - c3 * r ** 5 + 0.6134 * (1 + 0.721 * r ** 2) * r ** 2 / Tr ** 3 * Math.exp(-0.721 * r ** 2);
		let low = 0, high = 3.2; for (let i = 0; i < 60; i++) { const r = (low + high) / 2; if (r * Tr * at(r) / 0.27 < Pr) low = r; else high = r; }
		return 0.27 * Pr / (((low + high) / 2) * Tr);
	}
	const swells = given => given.kpa / 101.325 * 288.15 / ((given.heat + 273.15) * z(given));

	// ── Wells and pools ──
	// Vogel (1968), and a straight line above the bubble point. All in kPa. Gives the most it could make, and the rate at any pressure
	function inflow({ still, rate, flowing, bubble: first }) {
		const bub = Math.min(first, still), curve = kpa => 1 - 0.2 * kpa / bub - 0.8 * (kpa / bub) ** 2, index = rate / (flowing >= bub ? still - flowing : still - bub + bub / 1.8 * curve(flowing)), at = kpa => index * (kpa >= bub ? still - kpa : still - bub + bub / 1.8 * curve(kpa));
		return { index, most: at(0), at };
	}
	// Gas in place from a straight line through P/Z. rows is [[made so far, kPa]]
	function straight(rows, { heat, light }) {
		const all = rows.map(([made, kpa]) => ({ made, kpa, over: kpa / z({ kpa, heat, light }) })), mx = sum(all.map(({ made }) => made)) / all.length, my = sum(all.map(({ over }) => over)) / all.length, slope = sum(all.map(({ made, over }) => (made - mx) * (over - my))) / sum(all.map(({ made }) => (made - mx) ** 2)), start = my - slope * mx;
		return { all, slope, start, there: -start / slope };
	}

	// ── Chances and money ──
	const chance = list => list.reduce((all, one) => all * one / 100, 1);
	// low is what you're 90% sure of beating, high is 10%. Taken as log-normal, with Swanson's rule for the average
	const spread = ({ low, high }) => { const middle = Math.sqrt(low * high); return { low, middle, high, mean: 0.3 * low + 0.4 * middle + 0.3 * high }; };
	const expected = ({ good, worth, cost }) => good * worth - (1 - good) * cost;
	const netback = ({ price, off = 0, royalty, run, move = 0 }) => { const got = price - off; return got - got * royalty / 100 - run - move; };

	return { rockEval, reflectance, kerogen, richness, stage, charge, timeHeat, ripe, gouge, tilt, compact, cracks, averages, jay, saturation, entry, relative, cut, mobility, swept, pay, cross, bubble, dissolved, shrink, z, swells, inflow, straight, chance, spread, expected, netback };
})();
