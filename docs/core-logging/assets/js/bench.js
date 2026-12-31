// The sums: recovery, RQD, rock mass, samples, weights, minerals to metal, metres a shift, and dose. Nothing here touches the page.
// Core is in metres unless it says so.
const Bench = (function () {
	const sum = list => list.reduce((a, b) => a + b, 0), clamp = (value, low, high) => Math.min(high, Math.max(low, value));

	// ── Pieces ──
	// pieces are lengths in cm, along the middle, with the driller's breaks fitted back together. Rubble counts for recovery only
	function run({ from, to, pieces, rubble = 0 }) { const long = (to - from) * 100, solid = sum(pieces), good = pieces.filter(piece => piece >= 10); return { long, got: solid + rubble, recovery: (solid + rubble) / long * 100, rqd: Math.min(100, sum(good) / long * 100), good: good.length, breaks: Math.max(0, pieces.length - 1) }; }
	const quality = rqd => rqd < 25 ? 'very poor' : rqd < 50 ? 'poor' : rqd < 75 ? 'fair' : rqd < 90 ? 'good' : 'excellent';
	// Down a hole, block to block: what came up against what should have. Over 100% is core left behind by the run before
	function hole(rows) { let ahead = 0; return rows.map(({ from, to, got }) => { const long = to - from; ahead += got - long; return { from, to, got, long, recovery: got / long * 100, off: ahead }; }); }

	// ── Rock mass ──
	// Bieniawski's rock mass rating, 1989. strength is MPa, and spacing is metres
	const step = (value, rows) => rows.find(([least]) => value >= least)[1];
	const rmr = ({ strength, rqd, spacing, surface, water }) => { const parts = [step(strength, [[250, 15], [100, 12], [50, 7], [25, 4], [5, 2], [1, 1], [-Infinity, 0]]), step(rqd, [[90, 20], [75, 17], [50, 13], [25, 8], [-Infinity, 3]]), step(spacing, [[2, 20], [0.6, 15], [0.2, 10], [0.06, 8], [-Infinity, 5]]), surface, water], total = sum(parts); return { parts, total, name: total > 80 ? 'very good' : total > 60 ? 'good' : total > 40 ? 'fair' : total > 20 ? 'poor' : 'very poor' }; };
	// Barton's Q, without its last part (water and stress), which core can't show. RQD under 10 counts as 10
	const q = ({ rqd, sets, rough, coat }) => { const value = Math.max(10, rqd) / sets * rough / coat; return { value, name: value > 40 ? 'very good, or better' : value > 10 ? 'good' : value > 4 ? 'fair' : value > 1 ? 'poor' : value > 0.1 ? 'very poor' : 'extremely poor' }; };

	// ── Samples ──
	const weight = ({ core, long, density, part = 0.5 }) => Math.PI * (core / 2000) ** 2 * long * density * 1000 * part;  // kg, from a core size in mm
	const density = (dry, wet) => dry / (dry - wet);
	// Samples that never cross a contact, none longer than most. units: [{ from, to, name }]. One check goes in after every so many
	function samples(units, { least = 0.3, most = 1.5, every = 0, start = 1 }) {
		let number = start, since = 0, turn = 0; const made = [], KINDS = ['standard', 'blank', 'duplicate'];
		for (const { from, to, name } of units) { const many = Math.max(1, Math.ceil((to - from) / most - 1e-9)), long = (to - from) / many; for (let i = 0; i < many; i++) { made.push({ number: number++, from: from + i * long, to: from + (i + 1) * long, name, short: long < least - 1e-9 }); if (every && ++since === every) { since = 0; made.push({ number: number++, check: KINDS[turn++ % 3] }); } } }
		return made;
	}
	// What you'd get from sampling a vein with some wall in the bag
	const mixed = ({ vein, grade, long, wall = 0 }) => long <= vein ? grade : (vein * grade + (long - vein) * wall) / long;

	// ── Minerals by eye, to metal ──
	// share is percent of the rock by volume, which is what your eye sees. Assays are by weight, so heavy minerals count for more
	function metal({ share, metal: rich, heavy, rock = 2.7 }) { const v = share / 100, weighs = v * heavy / (v * heavy + (1 - v) * rock); return { byWeight: weighs * 100, metal: weighs * rich, density: v * heavy + (1 - v) * rock }; }
	function shareFor({ grade, metal: rich, heavy, rock = 2.7 }) { const w = grade / rich; return w >= 1 ? null : 100 * (w / heavy) / (w / heavy + (1 - w) / rock); }

	// ── The drill, and the dose ──
	// Metres in a shift. rate is m an hour while cutting. Each run also takes some minutes of handling, and a trip for the tube
	const shift = ({ rate, depth, long = 3, hours = 10, handling = 8 }) => { const each = long / rate * 60 + handling + depth / 30; return { metres: hours * 60 / each * long, cutting: long / rate * 60 / each, each }; };
	const dose = ({ rate, hours }) => rate * hours / 1000;  // μSv an hour, to mSv

	// ── Added with the longer guide (2026-12-31) ──
	// Core sizes: hole and core, in mm
	const SIZES = [['BQ', 60, 36.4], ['NQ', 75.7, 47.6], ['NQ2', 75.7, 50.6], ['HQ', 96, 63.5], ['PQ', 122.6, 85], ['NQ3', 75.7, 45.1], ['HQ3', 96, 61.1], ['PQ3', 122.6, 83]].map(([name, hole, core]) => ({ name, hole, core }));
	const ring = ({ hole, core }) => 1 - (core / hole) ** 2;  // the share of the hole that's ground to powder
	const turns = ({ rpm, rate }) => rpm / (rate * 100 / 60);  // turns of the bit for each cm. rate is m an hour
	// Priest and Hudson, 1976: the RQD you'd expect from so many breaks in a metre, if they're spaced at random
	const rqdFrom = breaks => 100 * Math.exp(-0.1 * breaks) * (0.1 * breaks + 1);
	// Point load across the core: load in kN, width in mm. ASTM D5731. times turns it into a strength, and differs between rocks
	function pointLoad({ load, wide, times = 24 }) { const raw = load * 1000 / wide ** 2, index = raw * (wide / 50) ** 0.45; return { raw, index, ucs: index * times }; }
	const chips = ({ hole, long, density, got = null }) => { const full = Math.PI * (hole / 2000) ** 2 * long * density * 1000; return { full, recovery: got === null ? null : got / full * 100 }; };
	// Veins: how many in a metre of core, how thick across, and their angle to the core. The share by length is right at any angle. The count isn't
	function veins({ many, thick, alpha }) { const lean = Math.sin(alpha * Math.PI / 180), inCore = thick / lean; return { inCore, share: Math.min(100, many * inCore / 10), square: many / lean }; }
	// Two loggers, two choices. same is the share they agree on, and common is how often each uses the usual one
	const kappa = ({ same, common }) => { const luck = common ** 2 + (1 - common) ** 2; return luck >= 1 ? 0 : (same - luck) / (1 - luck); };
	// The same for any lists of codes
	function agree(one, two) { const many = one.length, same = one.filter((code, i) => code === two[i]).length / many, names = [...new Set([...one, ...two])], share = (list, name) => list.filter(code => code === name).length / many, luck = sum(names.map(name => share(one, name) * share(two, name))), swaps = {}; one.forEach((code, i) => { if (code !== two[i]) { const key = [code, two[i]].sort().join(' and '); swaps[key] = (swaps[key] ?? 0) + 1; } }); return { same, kappa: luck >= 1 - 1e-12 ? null : (same - luck) / (1 - luck), swaps: Object.entries(swaps).sort((a, b) => b[1] - a[1]) }; }
	// Metres in a day, from minutes a metre for each job
	const pace = ({ hours, jobs }) => { const each = sum(jobs); return each ? hours * 60 / each : null; };
	// Where a hole goes, by minimum curvature. shots: [{ depth, azimuth, dip }], with dip below zero for down. bend is degrees in 30 m
	function path(shots) {
		const rad = Math.PI / 180, out = [{ ...shots[0], east: 0, north: 0, down: 0, bend: 0 }];
		const way = ({ azimuth, dip }) => [Math.cos(dip * rad) * Math.sin(azimuth * rad), Math.cos(dip * rad) * Math.cos(azimuth * rad), -Math.sin(dip * rad)];
		for (let i = 1; i < shots.length; i++) { const last = out[i - 1], a = way(shots[i - 1]), b = way(shots[i]), long = shots[i].depth - shots[i - 1].depth, turn = Math.acos(clamp(sum(a.map((value, j) => value * b[j])), -1, 1)), f = turn < 1e-6 ? 1 : 2 / turn * Math.tan(turn / 2), step = a.map((value, j) => (value + b[j]) * long / 2 * f); out.push({ ...shots[i], east: last.east + step[0], north: last.north + step[1], down: last.down + step[2], bend: turn / rad * 30 / long }); }
		return out;
	}
	return { SIZES, ring, turns, rqdFrom, pointLoad, chips, veins, kappa, agree, pace, path, sum, clamp, run, quality, hole, rmr, q, weight, density, samples, mixed, metal, shareFor, shift, dose };
})();
