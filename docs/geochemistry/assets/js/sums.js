// More of the maths: rocks by counting atoms, isotopes, salt, clays above uranium, what a mix of metals is worth,
// levelling, and what goes with what. Nothing here touches the page. "ppm" is always { Al: 81000, K: 23000 }: elements, in ppm
const Sums = (function () {
	const { WEIGHTS } = Elements, { sum, mean, median, robustSpread, quantile } = Chemistry;

	// ── Counting atoms ───────────────────────────
	const moles = (ppm, element) => (ppm[element] ?? NaN) / 1e4 / WEIGHTS[element];  // in 100 g of rock
	const perAl = (ppm, element) => moles(ppm, element) / moles(ppm, 'Al');
	const magnesiumNumber = ppm => 100 * moles(ppm, 'Mg') / (moles(ppm, 'Mg') + moles(ppm, 'Fe'));  // all the iron, taken as FeO
	const aluminous = ppm => moles(ppm, 'Al') / (2 * moles(ppm, 'Ca') + moles(ppm, 'Na') + moles(ppm, 'K'));  // A/CNK
	const alkaline = ppm => moles(ppm, 'Al') / (moles(ppm, 'Na') + moles(ppm, 'K'));  // A/NK
	const weathered = ppm => 100 * moles(ppm, 'Al') / (moles(ppm, 'Al') + 2 * moles(ppm, 'Ca') + moles(ppm, 'Na') + moles(ppm, 'K'));  // CIA
	const carbonate = ppm => moles(ppm, 'C') / moles(ppm, 'Ca');  // 1 when all the calcium is in calcite

	// How many times richer than something ordinary, after allowing for how much clay there is
	const enriched = (ppm, ordinary, element) => ppm[element] / ordinary[element] / (ppm.Al > 0 ? ppm.Al / ordinary.Al : 1);

	// ── The clays in Athabasca sandstone ─────────
	// Boron goes to dravite, potassium to illite, magnesium to sudoite, and the aluminum left over to kaolin. In percent of the rock
	const CLAYS = { dravite: { by: 'B', count: 3, al: 6, mg: 3, weight: 958.7 }, illite: { by: 'K', count: 0.8, al: 2.8, mg: 0, weight: 390.7 }, sudoite: { by: 'Mg', count: 2, al: 4, mg: 0, weight: 536.8 }, kaolin: { by: 'Al', count: 2, al: 2, mg: 0, weight: 258.2 } };
	function clays(ppm) {
		const left = Object.fromEntries(['B', 'K', 'Mg', 'Al'].map(element => [element, Math.max(0, moles(ppm, element) || 0)])), found = {};
		for (const [name, { by, count, al, mg, weight }] of Object.entries(CLAYS)) {
			const units = Math.min(left[by] / count, left.Al / al, mg ? left.Mg / mg : Infinity);
			if (by !== 'Al') left[by] -= units * count;
			left.Al -= units * al; left.Mg -= units * mg;
			found[name] = units * weight;
		}
		return { found, total: sum(Object.values(found)), spare: left.K > 0.02 * (moles(ppm, 'K') || 0) + 1e-9 };
	}

	// ── Isotopes ─────────────────────────────────
	// Sulphides that grew together (Ohmoto and Rye, 1979). The gap is in per mil, and hotter means closer
	const HEAVY = { pyrite: 0.4, sphalerite: 0.1, pyrrhotite: 0.1, chalcopyrite: -0.05, galena: -0.63 };
	const sulphurGap = (one, two, celsius) => (HEAVY[one] - HEAVY[two]) * 1e6 / (celsius + 273.15) ** 2;
	const sulphurHeat = (one, two, gap) => Math.sqrt((HEAVY[one] - HEAVY[two]) * 1e6 / gap) - 273.15;
	const delta = (ratio, standard) => 1000 * (ratio / standard - 1);
	// How much of a parent has turned to its daughter after so many million years, from its half-life in million years
	const decayed = (age, half) => 1 - 0.5 ** (age / half);
	const HALF = { u238: 4468.3, u235: 703.8 };
	// The lead that uranium makes: 207Pb over 206Pb, for uranium of this age
	const uraniumLead = age => (2 ** (age / HALF.u235) - 1) / (2 ** (age / HALF.u238) - 1) / 137.82;

	// ── Old fluid in bubbles ─────────────────────
	// Percent salt, from how far below zero the last ice melts (Bodnar, 1993)
	const saltiness = below => 1.78 * below - 0.0442 * below ** 2 + 0.000557 * below ** 3;

	// ── What a mix of metals comes to ────────────
	// metals: [{ grade, unit: '%' or 'g/t', price, recovery }]. price is for a pound if it's in %, and an ounce if it's in g/t
	const perUnit = ({ unit, price, recovery }) => (unit === '%' ? 22.0462262 : 1 / 31.1034768) * price * recovery / 100;  // dollars from one unit of grade in a tonne
	const equivalent = (metals, main) => sum(metals.map(metal => metal.grade * perUnit(metal))) / perUnit(main);
	const rockValue = metals => sum(metals.map(metal => metal.grade * perUnit({ ...metal, recovery: 100 })));
	// How rich the sulphide would be with no rock in it (Kerr: a typical nickel ore's sulphide is 35.7% sulphur)
	const tenor = (metal, sulphur, inRock = 0) => Math.max(0, metal - inRock) * 35.7 / sulphur;
	const potash = k2o => k2o / Chemistry.share('K', 'KCl') * Chemistry.share('K', 'K2O');  // K2O to KCl
	const LCE = (6.94 * 2 + 12.011 + 3 * 15.999) / (6.94 * 2);  // lithium to lithium carbonate

	// ── A pile of data ───────────────────────────
	// The middle half, the ends of the whiskers, and what's outside them
	function boxOf(values) {
		const all = [...values].sort((a, b) => a - b), [low, middle, high] = [0.25, 0.5, 0.75].map(at => quantile(all, at)), reach = 1.5 * (high - low), inside = all.filter(value => value >= low - reach && value <= high + reach);
		return { low, middle, high, from: inside[0], to: inside.at(-1), out: all.filter(value => value < low - reach || value > high + reach) };
	}
	// rows: [{ group, value }]. How many of its own group's spreads each is from its own group's middle, on logs, and what it would be in one big group
	function level(rows) {
		const logs = rows.map(({ group, value }) => ({ group, log: Math.log10(value) })), names = [...new Set(rows.map(({ group }) => group))];
		const groups = Object.fromEntries(names.map(name => { const own = logs.filter(({ group }) => group === name).map(({ log }) => log); return [name, { count: own.length, middle: median(own), spread: robustSpread(own) }]; }));
		const whole = { middle: median(names.map(name => groups[name].middle)), spread: median(names.map(name => groups[name].spread)) };
		return { groups, rows: rows.map((row, i) => { const { middle, spread } = groups[row.group], z = (logs[i].log - middle) / spread; return { ...row, z, level: 10 ** (whole.middle + z * whole.spread) }; }) };
	}
	// Each value over the middle of its own row, as logs: takes away the trick that adding to 100 plays
	const balanced = row => { const logs = row.map(Math.log), middle = mean(logs); return logs.map(value => value - middle); };
	const pearson = (a, b) => { const [x, y] = [mean(a), mean(b)], over = sum(a.map((value, i) => (value - x) * (b[i] - y))), under = Math.sqrt(sum(a.map(value => (value - x) ** 2)) * sum(b.map(value => (value - y) ** 2))); return under ? over / under : 0; };
	const ranks = list => { const order = list.map((value, i) => [value, i]).sort((a, b) => a[0] - b[0]), out = []; for (let i = 0; i < order.length;) { let j = i; while (j < order.length && order[j][0] === order[i][0]) j++; for (let k = i; k < j; k++) out[order[k][1]] = (i + j - 1) / 2; i = j; } return out; };
	const spearman = (a, b) => pearson(ranks(a), ranks(b));
	// The main directions in a table of columns: each one's share of the spread, and how much each column has to do with it
	function directions(columns) {
		const size = columns.length, at = columns.map(one => columns.map(two => pearson(one, two))), turn = at.map((_, i) => at.map((_, j) => i === j ? 1 : 0));
		for (let round = 0; round < 60; round++) for (let p = 0; p < size; p++) for (let q = p + 1; q < size; q++) {  // Jacobi's way: turn pairs until nothing's left off the diagonal
			if (Math.abs(at[p][q]) < 1e-12) continue;
			const angle = (at[q][q] - at[p][p]) / (2 * at[p][q]), t = (angle >= 0 ? 1 : -1) / (Math.abs(angle) + Math.sqrt(angle * angle + 1)), c = 1 / Math.sqrt(t * t + 1), s = t * c;
			for (let k = 0; k < size; k++) [at[k][p], at[k][q]] = [c * at[k][p] - s * at[k][q], s * at[k][p] + c * at[k][q]];
			for (let k = 0; k < size; k++) [at[p][k], at[q][k]] = [c * at[p][k] - s * at[q][k], s * at[p][k] + c * at[q][k]];
			for (let k = 0; k < size; k++) [turn[k][p], turn[k][q]] = [c * turn[k][p] - s * turn[k][q], s * turn[k][p] + c * turn[k][q]];
		}
		return at.map((row, i) => { const value = Math.max(0, row[i]), pull = turn.map(line => line[i] * Math.sqrt(value)), way = pull.reduce((a, b) => Math.abs(b) > Math.abs(a) ? b : a) < 0 ? -1 : 1; return { share: value / size, pull: pull.map(one => one * way) }; }).sort((a, b) => b.share - a.share);
	}
	// Metal a stream sample stands for: what's over background, times the ground above it
	const supply = (value, background, area) => Math.max(0, value - background) * area;

	return { moles, perAl, magnesiumNumber, aluminous, alkaline, weathered, carbonate, enriched, CLAYS, clays, HEAVY, sulphurGap, sulphurHeat, delta, decayed, HALF, uraniumLead, saltiness, equivalent, rockValue, tenor, potash, LCE, boxOf, level, balanced, pearson, spearman, directions, supply };
})();
