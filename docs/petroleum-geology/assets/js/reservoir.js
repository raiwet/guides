// The sums. Metric throughout. Nothing here touches the page.
const Reservoir = (function () {
	const GRAVITY = 9.80665, BARRELS = 6.28981, WATER = 999.016, turn = Math.PI / 180;  // m/s², barrels in a m³, water at 60 °F in kg/m³

	// Oil and gas in place, in m³ at the surface. area km², thick m, holes and water as fractions
	const oil = ({ area, thick, holes, water, shrink }) => area * 1e6 * thick * holes * (1 - water) / shrink;
	// How many times gas grows on its way up. pressure kPa, heat °C, z how far it is from an ideal gas
	const grows = ({ pressure, heat, z = 0.9 }) => pressure / 101.325 * 288.15 / ((heat + 273.15) * z);
	const gas = ({ area, thick, holes, water, ...rest }) => area * 1e6 * thick * holes * (1 - water) * grows(rest);

	// API gravity and density, kg/m³
	const api = density => 141.5 / (density / WATER) - 131.5, density = degrees => 141.5 / (degrees + 131.5) * WATER;
	const kind = degrees => degrees < 10 ? 'extra heavy' : degrees < 22.3 ? 'heavy' : degrees <= 31.1 ? 'medium' : 'light';

	// Pressure of still fluid: kPa, from kg/m³ and metres straight down
	const pressure = (weight, depth) => weight * GRAVITY * depth / 1000, weightFor = (kpa, depth) => kpa * 1000 / (GRAVITY * depth);

	// Steering. lean is the hole's angle from straight down (90 is flat), dip is how far the beds tilt down ahead of the bit
	const parallel = dip => 90 - dip, drop = (long, lean) => long * Math.cos(lean * turn), across = (long, lean) => long * Math.sin(lean * turn);
	// How far down through the beds the hole moves, over so many metres drilled. Below zero means up toward the top
	const through = (long, lean, dip) => drop(long, lean) - across(long, lean) * Math.tan(dip * turn);
	const dipBetween = (one, two, far) => Math.atan2(two - one, far) / turn;  // depths of one marker at two places

	// Heat with depth, and what a source rock makes at it
	const heat = (depth, gradient, surface = 5) => surface + gradient * depth / 1000;
	const makes = degrees => degrees < 60 ? 'nothing yet' : degrees < 120 ? 'oil' : degrees < 150 ? 'wet gas' : degrees < 220 ? 'dry gas' : 'nothing left';

	// How tall a column a seal can hold back, in metres. throat is the seal's widest way through, in micrometres
	const column = ({ throat, tension = 25, lighter }) => 2 * tension / 1000 / (throat * 1e-6) / (lighter * GRAVITY);

	// Flow into a straight well, m³ a day. k millidarcies, thick m, drawdown kPa, sticky mPa·s
	const flow = ({ k, thick, pull, sticky, out = 200, well = 0.1 }) => 2 * Math.PI * k * 9.869e-16 * thick * pull * 1000 / (sticky / 1000 * Math.log(out / well)) * 86400;

	// Decline (Arps). start and rate in the same units, fade a year as a fraction (nominal), bend 0 to 1
	const rate = ({ start, fade, bend, years }) => bend < 1e-6 ? start * Math.exp(-fade * years) : start / (1 + bend * fade * years) ** (1 / bend);
	function made({ start, fade, bend, years }) {  // start is a day, so 365.25 of them a year
		const end = rate({ start, fade, bend, years });
		return 365.25 * (bend < 1e-6 ? (start - end) / fade : Math.abs(bend - 1) < 1e-6 ? start / fade * Math.log(start / end) : start ** bend / ((1 - bend) * fade) * (start ** (1 - bend) - end ** (1 - bend)));
	}
	// What people quote is how much is lost in the first year. This turns it into the number above
	const nominal = (lost, bend) => bend < 1e-6 ? -Math.log(1 - lost) : ((1 - lost) ** -bend - 1) / bend;

	return { GRAVITY, BARRELS, oil, gas, grows, api, density, kind, pressure, weightFor, parallel, drop, across, through, dipBetween, heat, makes, column, flow, rate, made, nominal };
})();
