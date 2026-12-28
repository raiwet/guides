// The newer sums, by themselves. Nothing here touches the page. Metres, millimetres, kg/m³, kPa and minutes, unless it says.
// The first ones (lag, surveys, landing, steering, gas ratios) are in drilling.js. Where each comes from is in about/well-site.md.
//   openHole     how wide the hole really is, from a measured lag
//   window       mud against the pressures in the rock: margins, and what circulating adds
//   exponent     the drilling exponent, and the same corrected for mud weight. eaton: pressure in the rock from it
//   normal       gas as it would read at a standard rate, hole and pump
//   horner       a shut-in pressure curve → the pressure it's heading for
//   shutIn       a made-up one, for the drawings
//   apparent, thickness, trueDip     beds that slope, met by a well that slopes
//   stretch      how much pipe gets longer in the hole
//   tally        joints of pipe → depth
//   rise         gas getting bigger on its way up
//   smear        what a tray holds, when cuttings mix on the way up. The made-up well is Drilling.WELL
//   carbonate    gas from a crushed sample in acid, minute by minute
//   waiting      is stopping to look worth it?
const Sums = (function () {
	const RAD = Math.PI / 180, G = 0.00981;

	// measured: minutes to come up the outside. cased: { hole, long }, if there's casing. deep is the bit
	function openHole({ measured, pump, pipe, deep, cased }) {
		const volume = measured * pump, up = cased ? Drilling.ring(cased.hole, pipe, cased.long) : 0, long = deep - (cased?.long ?? 0), left = volume - up;
		return { volume, left, wide: left > 0 ? Math.sqrt(pipe * pipe + left / long * 4 / Math.PI * 1e6) : null };
	}

	// rock and crack are gradients, in kPa for each metre. rub is what it takes to push mud up the hole, in kPa
	function window({ down, mud, rock, crack, rub = 0 }) {
		const still = mud * G * down, moving = still + rub, pore = rock * down, breaks = crack * down;
		return { still, moving, pore, breaks, under: still - pore, over: breaks - moving, ecd: moving / down / G, least: rock / G, most: (breaks - rub) / down / G };
	}

	// rate in m/h, turns a minute, weight in kdaN (1,000 daN, close to a tonne), bit in mm. Jorden and Shirley (1966) used feet, pounds and inches
	function exponent({ rate, turns, weight, bit, mud, usual = 1030 }) {
		const d = Math.log10(rate * 3.28084 / (60 * turns)) / Math.log10(12 * weight * 2248.09 / (1e6 * bit / 25.4));
		return { d, corrected: mud ? d * usual / mud : d };
	}
	// Gradients in kPa/m. The 1.2 is Eaton's (1975)
	const eaton = ({ load = 22.6, usual = 10.1, seen, expected }) => load - (load - usual) * (seen / expected) ** 1.2;

	const normal = ({ gas, rate, bit, pump, usual }) => gas * (usual.rate / rate) * (usual.bit / bit) ** 2 * (pump / usual.pump);

	// rows: [minutes since shut in, kPa]. flowed: minutes it flowed first. The straight part is at the end, so only the last ones are used
	function horner(flowed, rows, use = Math.max(3, Math.ceil(rows.length / 2))) {
		const points = rows.map(([t, p]) => [Math.log10((flowed + t) / t), p]), late = points.slice(-use), n = late.length, mx = late.reduce((sum, [x]) => sum + x, 0) / n, my = late.reduce((sum, [, y]) => sum + y, 0) / n, sxx = late.reduce((sum, [x]) => sum + (x - mx) ** 2, 0), syy = late.reduce((sum, [, y]) => sum + (y - my) ** 2, 0), sxy = late.reduce((sum, [x, y]) => sum + (x - mx) * (y - my), 0), slope = sxy / sxx;
		return { points, slope: -slope, reaches: my - slope * mx, fit: syy ? sxy * sxy / (sxx * syy) : 1, used: n };
	}
	const shutIn = ({ reaches, slope, flowed, t }) => reaches - slope * Math.log10((flowed + t) / t);

	const apparent = (dip, between) => Math.atan(Math.tan(dip * RAD) * Math.cos(between * RAD)) / RAD;
	// Two apparent dips, along two directions → the true dip and which way it goes
	function trueDip([dipA, wayA], [dipB, wayB]) {
		const a = Math.tan(dipA * RAD), b = Math.tan(dipB * RAD), turn = Math.sin((wayB - wayA) * RAD); if (Math.abs(turn) < 1e-6) return null;
		const north = (a * Math.sin(wayB * RAD) - b * Math.sin(wayA * RAD)) / turn, east = (b * Math.cos(wayA * RAD) - a * Math.cos(wayB * RAD)) / turn;
		return { dip: Math.atan(Math.hypot(north, east)) / RAD, way: (Math.atan2(east, north) / RAD + 360) % 360 };
	}
	// long metres of hole at tilt, heading way, through beds that go down at dip towards dipWay. true is square to the beds; upright is straight up and down
	function thickness({ long, tilt, way, dip, dipWay }) {
		const square = long * (Math.cos(tilt * RAD) * Math.cos(dip * RAD) - Math.sin(tilt * RAD) * Math.sin(dip * RAD) * Math.cos((way - dipWay) * RAD));
		return { true: Math.abs(square), upright: Math.abs(square) / Math.cos(dip * RAD), down: long * Math.cos(tilt * RAD), goesUp: square < 0 };
	}

	// Its own weight, less what the mud holds up, and heat. Steel: 7,850 kg/m³, 206 GPa, 12 millionths for each degree
	function stretch({ long, mud, warmer = 0 }) { const pull = 9.81 * long * long * (7850 - 2 * mud * (1 - 0.3)) / (2 * 2.06e11), heat = 12e-6 * long * warmer; return { pull, heat, all: pull + heat }; }
	const tally = ({ joints, tools = 0, above = 0 }) => { const pipe = joints.reduce((sum, one) => sum + one, 0); return { pipe, count: joints.length, usual: joints.length ? pipe / joints.length : 0, deep: pipe + tools - above }; };

	// One m³ of gas at the bottom of an open well: how big it is on the way up. Its temperature's left out
	const rise = ({ volume = 1, from, to, mud }) => volume * (101 + mud * G * from) / (101 + mud * G * to);

	// Shares of each rock in a sample caught from `from` to `to`. mix is how far cuttings are spread, in metres
	function smear({ from, to, mix, cave = 0 }) {
		const { WELL, at } = Drilling, all = {}; let sum = 0;
		for (let deep = from + 0.25; deep < to; deep += 0.5) for (let back = 0; back <= mix * 4 + 0.01; back += 0.5) { const from0 = Math.max(WELL[0].top, deep - back), much = mix ? Math.exp(-back / mix) : back ? 0 : 1, { rock } = at(from0); all[rock] = (all[rock] ?? 0) + much; sum += much; }
		for (const rock of Object.keys(all)) all[rock] = all[rock] / sum * (1 - cave);
		if (cave) all.mud = (all.mud ?? 0) + cave;
		return all;
	}

	// Calcite's done in under a minute. Dolomite takes about a quarter of an hour. A sketch, not a calibration
	const carbonate = ({ calcite, dolomite, t }) => calcite * (1 - Math.exp(-t / 0.25)) + dolomite * (1 - Math.exp(-t / 5));

	// Stopping costs hours of rig time. Drilling on costs `mistake`, but only if you're wrong
	const waiting = ({ day, hours, mistake, chance }) => { const stop = day / 24 * hours, risk = mistake * chance / 100; return { stop, risk, even: stop / mistake * 100, isWorth: risk > stop }; };

	return { openHole, window, exponent, eaton, normal, horner, shutIn, apparent, trueDip, thickness, stretch, tally, rise, smear, carbonate, waiting };
})();
