// How land wears, slides and gets carried off: the numbers and the rules. No page here.
const Land = (function () {
	const G = 9.81, WATER = 1000, GRAIN = 2650, turn = Math.PI / 180;
	const sin = angle => Math.sin(angle * turn), cos = angle => Math.cos(angle * turn), tan = angle => Math.tan(angle * turn);
	const percent = angle => tan(angle) * 100, degrees = share => Math.atan(share / 100) / turn;

	// ── Slopes ──
	// Stuff that could slide. holds is the friction angle in degrees, sticks is cohesion in kPa, heavy is kN/m³ when wet.
	// Rough middles of the usual ranges. Real ground varies a lot
	const SOILS = [['sand', 'Loose sand', 32, 0, 19], ['gravel', 'Gravel', 37, 0, 21], ['till', 'Clay-rich till', 28, 8, 21], ['clay', 'Lake clay', 22, 5, 18], ['shale', 'Weathered Bearpaw shale', 9, 0, 19]].map(([id, name, holds, sticks, heavy]) => ({ id, name, holds, sticks, heavy }));
	// How safe a long, even slope is: what holds it ÷ what pulls it. wet is how much of the depth is under water, 0 to 1
	const safety = ({ angle, deep, holds, sticks, heavy, wet }) => angle === 0 ? Infinity : (sticks + (heavy - wet * 9.81) * deep * cos(angle) ** 2 * tan(holds)) / (heavy * deep * sin(angle) * cos(angle));

	// ── Rivers ──
	// How rough the bed is (Manning's n)
	const BEDS = [['concrete', 'Smooth concrete', 0.013], ['earth', 'Straight dug ditch', 0.022], ['clean', 'Clean, winding stream', 0.04], ['stones', 'Stony mountain stream', 0.05], ['weeds', 'Weedy, with pools', 0.07], ['brush', 'Flooded brush or trees', 0.1]].map(([id, name, rough]) => ({ id, name, rough }));
	// A river with a flat bed and upright banks. slope is metres down ÷ metres along
	function river({ wide, deep, slope, rough }) {
		const area = wide * deep, radius = area / (wide + 2 * deep), speed = radius ** (2 / 3) * Math.sqrt(slope) / rough, amount = area * speed;
		return { area, radius, speed, amount, drag: WATER * G * radius * slope, power: WATER * G * amount * slope };
	}
	// The drag it takes to start a grain moving, in pascals: [mm, Pa], at 20 °C (USGS, from Julien)
	const MOVES = [[0.0078, 0.0378], [0.0156, 0.063], [0.031, 0.0826], [0.0625, 0.11], [0.125, 0.145], [0.25, 0.194], [0.5, 0.27], [1, 0.47], [2, 1.3], [4, 2.7], [8, 5.7], [16, 12.2], [32, 25.9], [64, 53.8], [128, 112], [256, 223]];
	const along = (rows, x) => { const i = Math.min(rows.length - 1, Math.max(1, rows.findIndex(([at]) => at >= x) === -1 ? rows.length - 1 : rows.findIndex(([at]) => at >= x))), [a, b] = [rows[i - 1], rows[i]]; return Math.exp(Math.log(a[1]) + (Math.log(b[1]) - Math.log(a[1])) * (Math.log(x) - Math.log(a[0])) / (Math.log(b[0]) - Math.log(a[0]))); };
	const needs = mm => along(MOVES, mm), carries = drag => along(MOVES.map(([mm, pa]) => [pa, mm]), drag);  // past the ends, the last stretch carries on
	// How fast a grain sinks, in m/s (Ferguson and Church, 2004)
	const sinks = mm => { const size = mm / 1000, light = GRAIN / WATER - 1; return light * G * size ** 2 / (18 * 1e-6 + Math.sqrt(0.75 * light * G * size ** 3)); };
	// The usual textbook curves, after Hjulström: the speed that picks a grain up, and the one that drops it. [mm, m/s]
	const LIFTS = [[0.001, 5], [0.004, 2.2], [0.01, 1.1], [0.03, 0.5], [0.06, 0.33], [0.1, 0.25], [0.25, 0.19], [0.5, 0.2], [1, 0.27], [2, 0.42], [5, 0.75], [10, 1.05], [30, 1.9], [100, 3.6]], DROPS = [[0.02, 0.0012], [0.05, 0.004], [0.1, 0.009], [0.25, 0.022], [0.5, 0.045], [1, 0.09], [2, 0.17], [5, 0.38], [10, 0.62], [30, 1.3], [100, 2.8]];
	const lifts = mm => along(LIFTS, mm), drops = mm => mm < 0.02 ? 0.0001 : along(DROPS, mm);
	const fate = (mm, speed) => speed >= lifts(mm) ? 'lifts' : speed >= drops(mm) ? 'carries' : 'drops';
	// The chance of at least one flood that's a 1-in-so-many-years one
	const flood = (every, years) => 1 - (1 - 1 / every) ** years;

	// ── Waves, in deep water ──
	const wave = seconds => ({ long: G * seconds ** 2 / (2 * Math.PI), speed: G * seconds / (2 * Math.PI), touches: G * seconds ** 2 / (4 * Math.PI) });
	const breaks = high => high / 0.78;

	// ── Rise and wear ──
	// Mountains that rise so many mm a year, and wear faster the higher they are. wear is mm a year for each km of height
	const height = ({ rise, wear, years, start = 0 }) => { const steady = rise / wear; return steady + (start - steady) * Math.exp(-wear * years); };  // years in millions, km
	// How fast things happen, in mm a year. Middling values
	const RATES = [['Old, flat Shield', 0.003], ['Rain on limestone', 0.03], ['Average for all land', 0.06], ['Soil forming', 0.05], ['Ploughed prairie field', 0.5], ['Himalayas rising', 5], ['Hudson Bay rising', 11], ['A dune moving', 5000], ['A glacier', 100000]].map(([name, value]) => ({ name, value }));

	return { SOILS, BEDS, RATES, LIFTS, DROPS, percent, degrees, sin, cos, tan, safety, river, needs, carries, sinks, lifts, drops, fate, flood, wave, breaks, height };
})();
