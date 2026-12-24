// The sums: how grains settle, how even a sand is, what the bed does as water speeds up, burial, and drying seas.
// Nothing here touches the page. Where each comes from is in about/sedimentary.md
const Grains = (function () {
	const NAMES = [{ name: 'Clay', to: 0.0039 }, { name: 'Silt', to: 0.0625 }, { name: 'Very fine sand', to: 0.125 }, { name: 'Fine sand', to: 0.25 }, { name: 'Medium sand', to: 0.5 }, { name: 'Coarse sand', to: 1 }, { name: 'Very coarse sand', to: 2 }, { name: 'Granules', to: 4 }, { name: 'Pebbles', to: 64 }, { name: 'Cobbles', to: 256 }, { name: 'Boulders', to: Infinity }];
	const named = size => NAMES.find(({ to }) => size < to), phi = size => -Math.log2(size), size = value => 2 ** -value;

	// ── A sieved sample. rows: [size of the sieve in mm, weight caught on it]. The pan is size 0 ──
	// Folk and Ward (1957), from the phi sizes that 5, 16, 25, 50, 75, 84 and 95% of it is coarser than
	function sieved(rows) {
		const sorted = rows.filter(([, weight]) => weight >= 0).sort((a, b) => b[0] - a[0]), total = sorted.reduce((sum, [, weight]) => sum + weight, 0); let sum = 0;
		const points = sorted.filter(([mesh]) => mesh > 0).map(([mesh, weight]) => { sum += weight; return [phi(mesh), 100 * sum / total]; }), pan = sorted.filter(([mesh]) => mesh === 0).reduce((a, [, weight]) => a + weight, 0);
		if (pan > 0) points.push([Math.max(points.at(-1)[0] + 1, 8), 100]);  // what went through is taken as silt, down to phi 8
		const at = share => { if (points[0][1] >= share) return points[0][0] - (points[0][1] - share) / Math.max(points[0][1], 1e-9); for (let i = 1; i < points.length; i++) if (points[i][1] >= share) { const [[a, b], [c, d]] = [points[i - 1], points[i]]; return d === b ? c : a + (c - a) * (share - b) / (d - b); } return points.at(-1)[0]; };
		return { total, pan: 100 * pan / total, points, ...moments(Object.fromEntries([5, 16, 25, 50, 75, 84, 95].map(share => [share, at(share)]))) };
	}
	function moments(at) {
		const mean = (at[16] + at[50] + at[84]) / 3, spread = (at[84] - at[16]) / 4 + (at[95] - at[5]) / 6.6, lean = (at[16] + at[84] - 2 * at[50]) / (2 * (at[84] - at[16])) + (at[5] + at[95] - 2 * at[50]) / (2 * (at[95] - at[5]));
		return { at, mean, spread, lean, sorted: sorting(spread), leans: leaning(lean) };
	}
	const SORTING = [[0.35, 'Very well sorted'], [0.5, 'Well sorted'], [0.71, 'Moderately well sorted'], [1, 'Moderately sorted'], [2, 'Poorly sorted'], [4, 'Very poorly sorted'], [Infinity, 'Extremely poorly sorted']];
	const sorting = spread => SORTING.find(([to]) => spread < to)[1];
	const leaning = lean => lean > 0.3 ? 'a long tail of much finer grains' : lean > 0.1 ? 'a tail of finer grains' : lean >= -0.1 ? 'even on both sides' : lean >= -0.3 ? 'a tail of coarser grains' : 'a long tail of much coarser grains';

	// ── What the bed does. speed in m/s, for water about a third of a metre deep at 10 °C, grain size in mm ──
	// A simple reading of the usual chart (after Southard and Boguchwal, 1990). It has soft edges
	function bed(grain, speed) {
		const moves = grain < 0.1 ? 0.2 : 0.2 + 0.13 * Math.log2(Math.max(grain, 0.2) / 0.2) * 0.9, flat = 0.75 + 0.42 * Math.max(0, Math.log2(grain / 0.15)) * 0.55, waves = Math.max(flat + 0.25, 1.35);
		if (speed < moves) return 'still';
		if (speed >= waves) return 'antidunes';
		if (speed >= flat) return 'flat';
		if (grain < 0.12) return 'ripples';
		if (grain > 0.7) return speed < moves + 0.12 ? 'lower' : 'dunes';
		return speed < (grain < 0.17 ? 0.6 : 0.5) + 0.04 * Math.max(0, Math.log2(grain / 0.2)) ? 'ripples' : 'dunes';
	}

	// ── Burial. Pores shrink with depth: Sclater and Christie (1980). first is at the surface, and fade is per km ──
	const BURIED = [{ id: 'sand', name: 'Sand', first: 0.49, fade: 0.27 }, { id: 'shaly', name: 'Shaly sand', first: 0.56, fade: 0.39 }, { id: 'mud', name: 'Mud', first: 0.63, fade: 0.51 }, { id: 'chalk', name: 'Chalk', first: 0.7, fade: 0.71 }];
	const pores = ({ first, fade }, km) => first * Math.exp(-fade * km);
	// How thick only the grains are, between two depths, and how thick the bed was at the surface
	const solid = (one, top, bottom) => (bottom - top) - one.first / one.fade * (Math.exp(-one.fade * top) - Math.exp(-one.fade * bottom));
	function fresh(one, top, bottom) { const grains = solid(one, top, bottom); let [low, high] = [grains, grains * 6 + 0.001]; for (let i = 0; i < 70; i++) { const at = (low + high) / 2; if (solid(one, 0, at) < grains) low = at; else high = at; } return (low + high) / 2; }

	// ── A drying sea. from: how much of the water is left when it starts. metres: from 1,000 m of sea water ──
	const DRYING = [{ id: 'lime', name: 'Calcite', from: 50, metres: 0.1 }, { id: 'gypsum', name: 'Gypsum', from: 15, metres: 0.61 }, { id: 'salt', name: 'Halite (salt)', from: 10, metres: 13.3 }, { id: 'potash', name: 'Potash and magnesium salts', from: 5, metres: 2.99 }];
	const refills = (metres, id = 'salt', deep = 1000) => metres / (DRYING.find(one => one.id === id).metres * deep / 1000);
	return { NAMES, named, phi, size, sieved, moments, SORTING, sorting, leaning, bed, BURIED, pores, solid, fresh, DRYING, refills };
})();
