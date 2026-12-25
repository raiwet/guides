// The Deposit Guide's arithmetic. Nothing here touches the page
const Sums = (function () {
	// Tonnes, from metres and tonnes per cubic metre. full is how much of the box is really ore, from 0 to 1
	const tonnes = ({ long, wide, thick, density, full = 1 }) => long * wide * thick * density * full;
	// Tonnes of metal. unit is '%' or 'g/t'
	const metal = (tonnes, grade, unit) => tonnes * grade * (unit === '%' ? 0.01 : 1e-6);
	const ounces = tonnes => tonnes * 1e6 / 31.1034768;
	// 1 unit of from holds the same metal as this much of to. shares are how much of each is the element
	const convert = (amount, from, to) => amount * from / to;
	// Copper that left the cap has to be somewhere. This puts all of it, or part, in the layer below
	const blanket = ({ fresh, capGrade, cap, layer, kept = 1 }) => fresh + (fresh - capGrade) * cap * kept / layer;
	// Tonnes of lithium a year, from a flow in cubic metres a day and mg in each litre. 1 mg/L is 1 g in a cubic metre
	const brine = (flow, lithium, got = 1) => flow * lithium * got * 365 / 1e6;
	const CARBONATE = 1 / 0.18785;  // tonnes of lithium carbonate that hold a tonne of lithium
	// Dollars of diamonds in a tonne. carats are in a hundred tonnes
	const diamonds = (carats, price) => carats * price / 100;
	// Cubic metres of helium that uranium and thorium (ppm) have made in a cubic kilometre of rock, over so many million years.
	// Craig and Lupton's rate, at today's speed. It was a bit faster long ago, when there was more uranium
	const helium = ({ uranium, thorium, years, density = 2.7 }) => (0.2355e-12 * uranium * (1 + 0.123 * (thorium / uranium - 4))) * density * 1e15 * years * 1e6 / 1e6;
	// How it sits beside others of its kind: below, inside or above the usual range
	const beside = (value, [least, most]) => value < least ? 'below' : value > most ? 'above' : 'inside';
	return { tonnes, metal, ounces, convert, blanket, brine, CARBONATE, diamonds, helium, beside };
})();
