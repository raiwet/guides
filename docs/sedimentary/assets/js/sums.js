// The newer sums: settling, getting grains to move, average directions, dunes from cross-beds, weathering, point counts,
// zircon ages, permeability, heat and burial. Nothing here touches the page.
// Where each comes from is in about/sedimentary.md. grains.js has the older ones
const Sums = (function () {
	const G = 9.81, WATER = 1000, QUARTZ = 2650;
	// How easily water moves past itself, m²/s, at a temperature in °C
	const thin = heat => 2.414e-5 * 10 ** (247.8 / (heat + 133.15)) / WATER;

	// ── Settling: Ferguson and Church (2004), for natural grains. mm in, metres a second out. air is for wind ──
	function settle(size, { heavy = QUARTZ, heat = 20, air = false } = {}) {
		const d = size / 1000, fluid = air ? 1.22 : WATER, slow = air ? 1.5e-5 : thin(heat), pull = (heavy - fluid) / fluid * G;
		return pull * d * d / (18 * slow + Math.sqrt(0.75 * pull * d ** 3));
	}
	// The quartz grain that falls as fast as some other grain
	function equal(size, heavy) { const speed = settle(size, { heavy }); let [low, high] = [size / 100, size * 100]; for (let i = 0; i < 80; i++) { const at = Math.sqrt(low * high); if (settle(at) < speed) low = at; else high = at; } return Math.sqrt(low * high); }

	// ── Getting a grain to move: Soulsby and Whitehouse's fit to Shields' curve (1997). Loose grains only: mud that has settled sticks ──
	function moving(size, { heavy = QUARTZ, heat = 20 } = {}) {
		const d = size / 1000, ratio = heavy / WATER, grain = d * ((ratio - 1) * G / thin(heat) ** 2) ** (1 / 3), shields = 0.3 / (1 + 1.2 * grain) + 0.055 * (1 - Math.exp(-0.02 * grain));
		return { shields, stress: shields * (heavy - WATER) * G * d };
	}
	// The average speed that gives a push, in water so deep, over a flat bed of that grain
	const speedFor = (stress, deep, size) => { const drag = Math.sqrt(stress / WATER), rough = 2.5 * size / 1000 / 30; return drag / 0.4 * (Math.log(deep / rough) - 1); };
	const stressFor = (speed, deep, size) => { const rough = 2.5 * size / 1000 / 30; return WATER * (0.4 * speed / (Math.log(deep / rough) - 1)) ** 2; };
	// The Rouse number: how it travels. Over 2.5 it rolls, under 0.8 it washes straight through
	const rouse = (size, stress) => settle(size) / (0.4 * Math.sqrt(stress / WATER));

	// ── Directions, averaged as arrows. Degrees from north ──
	function directions(list) {
		const turn = Math.PI / 180, east = list.reduce((sum, at) => sum + Math.sin(at * turn), 0), north = list.reduce((sum, at) => sum + Math.cos(at * turn), 0), long = Math.hypot(east, north) / list.length;
		return { mean: ((Math.atan2(east, north) / turn) % 360 + 360) % 360, long, chance: Math.exp(-(long ** 2) * list.length), many: list.length };  // chance: Rayleigh's test, that it's all random
	}
	const petals = (list, wide = 30) => { const out = Array(360 / wide).fill(0); for (const at of list) out[Math.floor((((at + wide / 2) % 360) + 360) % 360 / wide)]++; return out; };

	// ── Dunes from cross-sets: Leclair and Bridge (2001), and depth as 6 to 10 times the dune ──
	const dunes = thick => { const tall = 2.9 * thick; return { tall, short: 2.2 * thick, taller: 3.6 * thick, shallow: 6 * tall, deep: 10 * tall }; };

	// ── The chemical index of alteration: Nesbitt and Young (1982), with McLennan's (1993) way to leave out the lime. % by weight ──
	const WEIGHTS = { Al2O3: 101.961, CaO: 56.077, Na2O: 61.979, K2O: 94.196, P2O5: 141.943 };
	function weathering({ Al2O3, CaO = 0, Na2O = 0, K2O = 0, P2O5 = 0 }) {
		const [al, ca, na, k, p] = [Al2O3 / WEIGHTS.Al2O3, CaO / WEIGHTS.CaO, Na2O / WEIGHTS.Na2O, K2O / WEIGHTS.K2O, P2O5 / WEIGHTS.P2O5], left = Math.max(0, ca - 10 / 3 * p), lime = Math.min(left, na);
		return { index: 100 * al / (al + lime + na + k), noPotassium: 100 * al / (al + lime + na), wasLimed: left > na, lime };
	}

	// ── A point count of sandstone. Shares of grains, and how much room there once was ──
	function counted({ quartz, feldspar, rock, matrix = 0, cement = 0, pores = 0 }) {
		const grains = quartz + feldspar + rock, all = grains + matrix + cement + pores, share = value => 100 * value / all;
		return { all, quartz: 100 * quartz / grains, feldspar: 100 * feldspar / grains, rock: 100 * rock / grains, matrix: share(matrix), cement: share(cement), pores: share(pores), between: share(matrix + cement + pores), isWacke: matrix / Math.max(1e-9, grains + matrix) > 0.15 };
	}

	// ── Zircon ages. list: [age, error at 1 sigma], in millions of years ──
	function density(list, from, to, count = 160) { const wide = (to - from) / 90; return Array.from({ length: count + 1 }, (_, i) => { const at = from + (to - from) * i / count; return [at, list.reduce((sum, [age, error]) => { const s = Math.max(error, wide); return sum + Math.exp(-(((at - age) / s) ** 2) / 2) / s; }, 0) / list.length]; }); }
	const average = list => { const weights = list.map(([, error]) => 1 / error ** 2), all = weights.reduce((a, b) => a + b, 0), age = list.reduce((sum, [one], i) => sum + one * weights[i], 0) / all; return { age, error: 1 / Math.sqrt(all), scatter: list.length > 1 ? list.reduce((sum, [one, error]) => sum + ((one - age) / error) ** 2, 0) / (list.length - 1) : 0, many: list.length }; };
	// The youngest three or more that overlap within two sigma: the safer limit on when the sand was laid down
	function youngest(list, need = 3) {
		const sorted = [...list].sort((a, b) => a[0] + 2 * a[1] - b[0] - 2 * b[1]);
		for (let i = 0; i + need <= sorted.length; i++) { const top = sorted[i][0] + 2 * sorted[i][1], group = sorted.filter(([age, error], j) => j >= i && age - 2 * error <= top); if (group.length >= need) return { ...average(group), single: sorted[0] }; }
		return { single: sorted[0] };
	}

	// ── Permeability, in millidarcies. size in mm, room from 0 to 1, spread in phi ──
	const DARCY = 9.869e-16;
	const kozeny = (size, room) => (size / 1000) ** 2 * room ** 3 / (180 * (1 - room) ** 2) / DARCY;         // Kozeny and Carman, for loose, even grains
	const krumbein = (size, spread) => 760 * size ** 2 * Math.exp(-1.31 * spread) * 1000;                        // Krumbein and Monk (1943), for fresh sand at 40% pores

	// ── Heat: reflectance from the hottest it's been, in °C (Barker and Pawlewicz, 1994) ──
	const shine = heat => Math.exp(0.0124 * heat - 1.68), heatFrom = value => (Math.log(value) + 1.68) / 0.0124;
	const RANKS = [[0.25, 'Peat'], [0.4, 'Lignite'], [0.6, 'Sub-bituminous coal'], [2, 'Bituminous coal'], [2.5, 'Semi-anthracite'], [Infinity, 'Anthracite']], STAGES = [[0.6, 'Too cool for oil'], [1, 'Making oil, at its best'], [1.3, 'Making the last of its oil'], [2, 'Making wet gas'], [3.5, 'Making dry gas'], [Infinity, 'Finished']];
	const rank = value => RANKS.find(([to]) => value < to)[1], stage = value => STAGES.find(([to]) => value < to)[1];

	// ── Backstripping one layer: how far the plate would have sunk with only water on it (Steckler and Watts, 1978). km ──
	const MANTLE = 3300, SEA = 1030, SOLID = { sand: 2650, shaly: 2680, mud: 2720, chalk: 2710 };
	function backstrip({ kind, fresh, water = 0 }) {
		const one = Grains.BURIED.find(({ id }) => id === kind), solid = Grains.solid(one, 0, fresh), room = 1 - solid / fresh, heavy = room * SEA + (1 - room) * SOLID[kind];
		return { room, heavy, sank: fresh * (MANTLE - heavy) / (MANTLE - SEA) + water, by: fresh + water };
	}

	// How fast water has to be for antidunes so many metres apart: the speed of a surface wave that long. m/s
	const antidune = long => Math.sqrt(9.81 * long / (2 * Math.PI));

	return { antidune, settle, equal, moving, speedFor, stressFor, rouse, directions, petals, dunes, weathering, counted, density, average, youngest, kozeny, krumbein, shine, heatFrom, rank, stage, backstrip, thin };
})();
