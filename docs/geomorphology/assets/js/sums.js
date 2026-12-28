// The newer sums: soil wash, storm runoff, bends, floods from a record, ice-dam floods, sand along a beach, glaciers, exposure dating, old fault scarps,
// comparing two surveys, and the small ones the lessons play with. Nothing here touches the page.
// Where each comes from is in about/geomorphology.md. land.js has the older ones
const Sums = (function () {
	const G = 9.81, turn = Math.PI / 180, YEAR = 365.25 * 86400;

	// ── Soil washed off a slope: the Revised Universal Soil Loss Equation (McCool and others). long in m, share is the slope in % ──
	// rain is R (MJ·mm/ha·h·y), soil is K (t·ha·h/ha·MJ·mm). Tonnes from a hectare in a year
	function wash({ rain, soil, long, share, cover, care = 1 }) {
		const angle = Math.atan(share / 100), s = Math.sin(angle), rill = s / 0.0896 / (3 * s ** 0.8 + 0.56), power = rill / (1 + rill), steep = share < 9 ? 10.8 * s + 0.03 : 16.8 * s - 0.5, length = (long / 22.13) ** power, lost = rain * soil * steep * length * cover * care;
		return { steep, length, both: steep * length, lost, deep: lost / 13 };  // deep: mm a year, for soil at 1.3 t/m³
	}
	const COVERS = [['bare', 'Bare, worked soil', 1], ['fallow', 'Summerfallow', 0.6], ['grain', 'Grain, ploughed', 0.35], ['notill', 'Grain, no-till', 0.1], ['pasture', 'Grazed pasture', 0.04], ['grass', 'Thick grass', 0.005], ['forest', 'Forest', 0.001]].map(([id, name, cover]) => ({ id, name, cover }));
	const EARTHS = [['sand', 'Sand', 0.007], ['loam', 'Loam', 0.04], ['silt', 'Silt loam', 0.05], ['clay', 'Clay', 0.029], ['clayloam', 'Clay loam', 0.039]].map(([id, name, soil]) => ({ id, name, soil }));

	// ── A storm on a small basin: the rational method. mm an hour, hectares. m³ a second ──
	const peak = ({ share, rain, area }) => share * rain * area / 360;
	const LANDS = [['roof', 'Roofs and pavement', 0.9], ['town', 'Houses and yards', 0.4], ['field', 'Bare clay field', 0.5], ['crop', 'Cropland', 0.3], ['grass', 'Grassland', 0.2], ['woods', 'Woods', 0.1], ['frozen', 'Any soil, frozen and wet', 0.85]].map(([id, name, share]) => ({ id, name, share }));
	const arrives = (long, drop) => 0.0195 * long ** 0.77 * (drop / long) ** -0.385;  // minutes for water to come from the far end (Kirpich, 1940). metres
	// The shape of a flood after a burst of rain: peaks at a time, and adds up to 1
	const swell = (time, top) => time <= 0 ? 0 : (time / top) ** 2.5 * Math.exp(2.5 * (1 - time / top));

	// ── Bends in a river: Williams (1986), in metres. And the flow that fits them: Dury (1965) ──
	const bends = wide => ({ long: 7.5 * wide ** 1.12, belt: 4.3 * wide ** 1.12, radius: 1.5 * wide ** 1.12 });
	const wideFrom = long => (long / 7.5) ** (1 / 1.12), flowFrom = long => (long / 54.3) ** 2;
	const froude = (speed, deep) => speed / Math.sqrt(G * deep);

	// ── Floods from a record: the biggest flow of each year, fitted with Gumbel's curve by its mean and spread ──
	function record(flows) {
		const n = flows.length, mean = flows.reduce((a, b) => a + b, 0) / n, spread = Math.sqrt(flows.reduce((sum, flow) => sum + (flow - mean) ** 2, 0) / (n - 1)), wide = spread * Math.sqrt(6) / Math.PI, middle = mean - 0.5772 * wide;
		const size = every => middle - wide * Math.log(-Math.log(1 - 1 / every)), every = flow => 1 / (1 - Math.exp(-Math.exp(-(flow - middle) / wide)));
		return { n, mean, spread, size, every, ranked: [...flows].sort((a, b) => b - a).map((flow, i) => ({ flow, every: (n + 1) / (i + 1) })) };
	}

	// ── A lake let go by an ice dam: Walder and Costa (1996). Millions of m³ in, m³ a second out ──
	const burst = lake => ({ tunnel: 46 * lake ** 0.66, over: 1100 * lake ** 0.44 });

	// ── A river's long profile, and a step moving up it after its mouth drops. Simple stream power, where slope counts once ──
	// at is km from the mouth. steady is the shape it had. gone: how far up the step has got, km
	const RIVER = 100, steady = at => 900 * (1 - ((RIVER - at) / RIVER) ** 0.45);
	const profile = (at, drop, gone) => Math.max(steady(at), 0) - (at < gone ? drop : 0);

	// ── Slopes ──
	const reach = (high, angle = 32) => high / Math.tan(angle * turn);                   // how far from the top, across, falling rock can roll
	const rainNeeded = hours => 14.82 * hours ** -0.39;                                  // mm an hour that can set off debris flows (Caine, 1980)
	const soilMade = deep => 0.06 * Math.exp(-deep / 0.5);                               // mm of rock turned to soil a year, under so many metres
	const buoyed = (worn, crust = 2.75, mantle = 3.3) => worn * crust / mantle;          // how much of what's worn off comes back up

	// ── Wind ──
	const march = (sand, high) => sand / high;                                           // m a year, from m³ of sand over each metre of width
	const wake = (windy, wet) => windy / wet;                                            // Lancaster's index (1988): % of time windy enough, over rain ÷ thirst
	const settled = index => index < 50 ? 'Asleep under plants' : index < 100 ? 'Only the crests move' : index < 200 ? 'Mostly awake' : 'Fully awake';

	// ── Beaches ──
	const beach = (out, mm) => 0.51 * (sinks(mm) * 100) ** 0.44 * 0.2 * out ** (2 / 3) / 1.5;  // depth, m. Dean's shape: steeper for coarser sand
	function sinks(mm) { const size = mm / 1000, light = 1.65; return light * G * size ** 2 / (18e-6 + Math.sqrt(0.75 * light * G * size ** 3)); }
	const retreat = (rise, wide, deep, berm = 2) => rise * wide / (deep + berm);         // m, after Bruun (1962)
	// Sand moved along a beach by waves: the CERC formula, for breaking height in m and angle to the shore in degrees. m³ a year
	function along({ high, angle, part = 1 }) { const push = 0.39 * 1025 * Math.sqrt(G) * high ** 2.5 * Math.sin(2 * angle * turn) / (16 * Math.sqrt(0.78) * (2650 - 1025) * 0.6); return push * YEAR * part; }

	// ── Glaciers: Glen's law, for ice at melting point. thick in m. pull in Pa, creep in m a year at the top ──
	function glacier({ thick, angle }) { const pull = 917 * G * thick * Math.sin(angle * turn), creep = 2 * 2.4e-24 / 4 * pull ** 3 * thick * YEAR; return { pull, creep }; }

	// ── Limestone dissolved: mm in a thousand years, from mm of water a year and mg of it in each litre ──
	const dissolved = (water, mg) => water * mg / 2600;

	// ── Exposure dating with beryllium-10 in quartz ──
	const HALF = 1.387e6, FADES = Math.log(2) / HALF, SEA = 4.0, HEAVY = 2.65, REACH = 160;
	// How much faster it's made higher up, for places over about 50° from the equator. A close fit, not a lab's calculation
	const higher = metres => { const press = 1013.25 * ((288.15 - 0.0065 * metres) / 288.15) ** 5.2559; return Math.exp((1013.25 - press) * 1.0197 / 138); };
	const made = (years, rate, wear = 0) => { const gone = FADES + HEAVY * wear / 10 / 1000 / REACH; return rate / gone * (1 - Math.exp(-gone * years)); };  // atoms a gram. wear: mm in a thousand years
	const age = (atoms, rate) => atoms * FADES / rate >= 1 ? Infinity : -Math.log(1 - atoms * FADES / rate) / FADES;
	const wearFrom = (atoms, rate) => (rate / atoms - FADES) * REACH / HEAVY * 10 * 1000;  // mm in a thousand years, if it's been wearing evenly

	// ── An old fault scarp in loose ground, slumping by creep (Hanks and others, 1984). mix in m² a thousand years ──
	// high: how much the ground was offset. steep: its steepest slope now, and flat: the slope around it, in degrees
	const scarpAge = ({ high, steep, flat = 0, mix = 1 }) => { const extra = Math.tan(steep * turn) - Math.tan(flat * turn); return extra <= 0 ? null : (high / 2 / extra) ** 2 / (Math.PI * mix); };  // thousands of years
	const erf = x => { const t = 1 / (1 + 0.3275911 * Math.abs(x)), y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x); return x < 0 ? -y : y; };
	const scarp = (at, high, years, mix = 1) => high / 2 * erf(at / Math.max(0.02, 2 * Math.sqrt(mix * years)));

	// ── Two surveys of the same ground. Errors and change in metres, area in m² ──
	function change({ first, second, moved, area }) { const error = Math.hypot(first, second), least = 1.96 * error; return { error, least, isReal: Math.abs(moved) > least, amount: moved * area, give: least * area }; }

	// ── Ice in the ground, and far from it ──
	const sinksBy = (deep, share) => deep * share / 100;                                 // m the ground drops when ice over what the soil can hold melts
	const lifts = (left, years, half = 1.8) => left * (1 - 0.5 ** (years / half));       // m the land has risen, thousands of years after the ice went
	const trail = (start, metres, half) => start * 0.5 ** (metres / half);               // how a sign in till fades down-ice
	const soaks = (area, angle) => Math.log(area / Math.tan(Math.max(0.05, angle) * turn));  // wetness index: ground that drains to a spot, for each metre across, and its slope

	return { wash, COVERS, EARTHS, peak, LANDS, arrives, swell, bends, wideFrom, flowFrom, froude, record, burst, steady, profile, RIVER, reach, rainNeeded, soilMade, buoyed, march, wake, settled, beach, retreat, along, glacier, dissolved, HALF, FADES, SEA, HEAVY, REACH, higher, made, age, wearFrom, scarpAge, scarp, change, sinksBy, lifts, trail, soaks };
})();
