// The sums behind mining: units, what a grade is written as, what a mill and a smelter leave you, and what later money is worth.
const Money = (function () {
	const OUNCE = 31.1034768, POUND = 453.59237, CARAT = 0.2;  // grams
	// Units of weight, in tonnes
	const UNITS = { t: ['tonne', 1], kg: ['kilogram', 1e-3], g: ['gram', 1e-6], lb: ['pound', POUND / 1e6], oz: ['troy ounce', OUNCE / 1e6], st: ['short ton', 0.90718474], lt: ['long ton', 1.0160469088], mtu: ['metric tonne unit (10 kg)', 0.01], carat: ['carat', CARAT / 1e6] };
	const priceIn = (price, from, to) => price * UNITS[to][1] / UNITS[from][1];  // $ for each from, as $ for each to
	const WEIGHTS = { H: 1.008, Li: 6.94, C: 12.011, O: 15.999, F: 18.998, Na: 22.99, Mg: 24.305, Al: 26.982, Si: 28.085, P: 30.974, S: 32.06, Cl: 35.45, K: 39.098, Ca: 40.078, Ti: 47.867, V: 50.942, Cr: 51.996, Mn: 54.938, Fe: 55.845, Co: 58.933, Ni: 58.693, Cu: 63.546, Zn: 65.38, Nb: 92.906, Mo: 95.95, Sn: 118.71, Sb: 121.76, Ta: 180.948, W: 183.84, Pb: 207.2, U: 238.029, Nd: 144.242 };
	// How things are written: [formula, what's in it, the element that counts, how many of it, what people use it for]
	const COMPOUNDS = [
		['Li₂O', { Li: 2, O: 1 }, 'Li', 'Lithium in hard rock'], ['Li₂CO₃', { Li: 2, C: 1, O: 3 }, 'Li', 'Lithium, as carbonate (LCE)'], ['LiOH·H₂O', { Li: 1, O: 2, H: 3 }, 'Li', 'Lithium, as hydroxide'], ['U₃O₈', { U: 3, O: 8 }, 'U', 'Uranium'], ['K₂O', { K: 2, O: 1 }, 'K', 'Potash'], ['KCl', { K: 1, Cl: 1 }, 'K', 'Potash, as it’s sold'], ['P₂O₅', { P: 2, O: 5 }, 'P', 'Phosphate'], ['WO₃', { W: 1, O: 3 }, 'W', 'Tungsten'], ['Nb₂O₅', { Nb: 2, O: 5 }, 'Nb', 'Niobium'], ['Ta₂O₅', { Ta: 2, O: 5 }, 'Ta', 'Tantalum'], ['V₂O₅', { V: 2, O: 5 }, 'V', 'Vanadium'], ['TiO₂', { Ti: 1, O: 2 }, 'Ti', 'Titanium'], ['Cr₂O₃', { Cr: 2, O: 3 }, 'Cr', 'Chromium'], ['MoS₂', { Mo: 1, S: 2 }, 'Mo', 'Molybdenum'], ['Fe₂O₃', { Fe: 2, O: 3 }, 'Fe', 'Iron'], ['Al₂O₃', { Al: 2, O: 3 }, 'Al', 'Aluminum'], ['Nd₂O₃', { Nd: 2, O: 3 }, 'Nd', 'Neodymium'], ['CuFeS₂', { Cu: 1, Fe: 1, S: 2 }, 'Cu', 'Copper, in chalcopyrite'], ['ZnS', { Zn: 1, S: 1 }, 'Zn', 'Zinc, in sphalerite'], ['PbS', { Pb: 1, S: 1 }, 'Pb', 'Lead, in galena'],
	].map(([name, made, metal, use]) => { const whole = Object.entries(made).reduce((sum, [part, count]) => sum + WEIGHTS[part] * count, 0); return { name, metal, use, share: WEIGHTS[metal] * made[metal] / whole }; });
	const compound = name => COMPOUNDS.find(one => one.name === name);

	// A mill. grade, target: % metal in the ore and in the concentrate. recovery: % of the metal caught. For each tonne of ore
	function mill({ grade, recovery, target }) { const made = grade * recovery / 100 / target; return { made, ratio: 1 / made, left: grade * (1 - recovery / 100) / (1 - made) }; }
	// What a smelter pays for a dry tonne of concentrate. price and refining are $/lb. keep: % of the metal it pays for, and lose: at least this many points off
	function smelter({ grade, price, keep, lose, treatment, refining, freight }) {
		const paid = Math.max(0, Math.min(grade * keep / 100, grade - lose)), pounds = paid * 22.0462262, all = grade * 22.0462262 * price, full = pounds * price, charge = pounds * refining, net = full - charge - treatment - freight;
		return { paid, all, net, unpaid: all - full, charge, treatment, freight, share: net / all };
	}
	// Usual terms: [% paid, least taken off, in points]. From Queensland's royalty guide
	const TERMS = { copper: [96.5, 1], lead: [95, 3], zinc: [85, 8] };
	// Everything as if it were the first metal. metals: [{ worth: $ for each unit of grade, grade, recovery % }]
	const equal = metals => { const [first] = metals; return metals.reduce((sum, { worth, grade, recovery }) => sum + worth * grade * recovery, 0) / (first.worth * first.recovery); };
	const cutoff = ({ cost, worth, recovery, pays = 100 }) => cost / (worth * recovery / 100 * pays / 100);  // in the units worth is for
	const now = (money, rate, years) => money / (1 + rate / 100) ** years;
	// The same amount every year for so many years, after spending first
	const project = ({ first, yearly, years, rate }) => { let sum = -first, plain = -first; const steps = [[0, -first]]; for (let year = 1; year <= years; year++) { sum += now(yearly, rate, year); plain += yearly; steps.push([year, sum]); } return { worth: sum, plain, steps, back: yearly > 0 ? first / yearly : Infinity }; };
	// The rate that makes it worth nothing: its return
	function returns({ first, yearly, years }) { if (yearly * years <= first) return null; let low = 0, high = 1000; for (let i = 0; i < 100; i++) { const middle = (low + high) / 2; if (project({ first, yearly, years, rate: middle }).worth > 0) low = middle; else high = middle; } return low; }
	// A made-up market. Demand jumps, but new mines take years. Gives a price, starting at 1, for each year
	function market({ lag, jump }) { const prices = [], builds = 0.09; let supply = 1; for (let year = 0; year <= 40; year++) { const demand = (1 + 0.02) ** year * (year >= 4 ? 1 + jump / 100 : 1); const price = Math.min(6, Math.max(0.3, (demand / supply) ** 3)); prices.push([year, price]); supply *= 1 + 0.02 + builds * ((prices[Math.max(0, year - lag)][1]) - 1) * 0.55; } return prices; }

	// $4.50, $0.0099, $1,230
	const dollars = value => { const size = Math.abs(value), cents = size >= 0.1 && size < 100; return `${value < 0 ? '−' : ''}$${cents && Math.abs(size - Math.round(size)) > 0.004 ? size.toFixed(2) : Draw.say(size)}`; };

	return { dollars, OUNCE, POUND, UNITS, TERMS, WEIGHTS, COMPOUNDS, compound, priceIn, mill, smelter, equal, cutoff, now, project, returns, market };
})();
