// The sums: variograms, kriging, simulation and checks, and the made-up ground that the lessons sample. Nothing here touches the page.
//   A sample is { x, y, v }, in metres and any unit.
//   A model is { nugget, parts: [{ sill, range, shape, across, turn }], mean }. sill is each part's own share. range is where it's
//   levelled off (95% of the way, for exponential and gaussian). across is the range at right angles to turn, a bearing in degrees
//   shapes: spherical, exponential, gaussian, wave (rises and falls), linear (never levels off: sill is its rise over range)
// Kriging is checked against PyKrige, and random fields against the covariance they're made from (tests/make-geostatistics.py)
const Field = (function () {
	const sum = list => { let all = 0; for (const one of list) all += one; return all; }, RADIAN = Math.PI / 180;
	const made = new Map(), keep = (id, make) => { if (!made.has(id)) made.set(id, make()); return made.get(id); };
	function chance(seed) { let now = seed * 7919 % 2147483647 || 1; for (let i = 0; i < 5; i++) now = now * 48271 % 2147483647; return () => (now = now * 48271 % 2147483647) / 2147483647; }
	const bell = random => Math.sqrt(-2 * Math.log(random())) * Math.cos(2 * Math.PI * random());

	// ── One list of numbers ──
	const quantile = (sorted, share) => { const at = Math.min(1, Math.max(0, share)) * (sorted.length - 1), low = Math.floor(at); return sorted[low] + (at - low) * ((sorted[low + 1] ?? sorted[low]) - sorted[low]); };
	function stats(values, weights) {
		const all = weights ? sum(weights) : values.length, mean = sum(values.map((value, i) => value * (weights ? weights[i] : 1))) / all, sorted = [...values].sort((a, b) => a - b), variance = sum(values.map((value, i) => (weights ? weights[i] : 1) * (value - mean) ** 2)) / all, sd = Math.sqrt(variance);
		return { many: values.length, mean, variance, sd, cv: sd / Math.abs(mean), skew: sd > 1e-12 ? sum(values.map((value, i) => (weights ? weights[i] : 1) * ((value - mean) / sd) ** 3)) / all : 0, low: sorted[0], q1: quantile(sorted, 0.25), middle: quantile(sorted, 0.5), q3: quantile(sorted, 0.75), high: sorted.at(-1), sorted };
	}
	function correlation(a, b) { const one = stats(a), two = stats(b); return one.sd && two.sd ? sum(a.map((value, i) => (value - one.mean) * (b[i] - two.mean))) / a.length / one.sd / two.sd : 0; }
	const erf = x => { const t = 1 / (1 + 0.5 * Math.abs(x)), y = 1 - t * Math.exp(-x * x - 1.26551223 + t * (1.00002368 + t * (0.37409196 + t * (0.09678418 + t * (-0.18628806 + t * (0.27886807 + t * (-1.13520398 + t * (1.48851587 + t * (-0.82215223 + t * 0.17087277))))))))); return x < 0 ? -y : y; };
	const normal = z => 0.5 * (1 + erf(z / Math.SQRT2));  // the share of a bell curve below z
	// The other way: where on a bell curve a share falls (Acklam's approximation)
	function score(share) {
		const a = [-39.69683028665376, 220.9460984245205, -275.9285104469687, 138.357751867269, -30.66479806614716, 2.506628277459239], b = [-54.47609879822406, 161.5858368580409, -155.6989798598866, 66.80131188771972, -13.28068155288572], c = [-0.007784894002430293, -0.3223964580411365, -2.400758277161838, -2.549732539343734, 4.374664141464968, 2.938163982698783], d = [0.007784695709041462, 0.3224671290700398, 2.445134137142996, 3.754408661907416], poly = (list, x) => list.reduce((all, one) => all * x + one, 0);
		if (share < 0.02425) { const q = Math.sqrt(-2 * Math.log(share)); return poly(c, q) / poly([...d, 1], q); } if (share > 1 - 0.02425) return -score(1 - share); const q = share - 0.5, r = q * q; return poly(a, r) * q / poly([...b, 1], r);
	}
	// Normal scores: each value's place in the list, as a place on a bell curve. back() goes the other way, and never past the lowest or highest
	function scores(values, weights) {
		const order = values.map((_, i) => i).sort((a, b) => values[a] - values[b]), all = weights ? sum(weights) : values.length, list = Array(values.length); let run = 0;
		for (const i of order) { const w = weights ? weights[i] : 1; list[i] = score((run + w / 2) / all); run += w; }
		const ladder = order.map(i => [list[i], values[i]]); function back(z) { if (z <= ladder[0][0]) return ladder[0][1]; if (z >= ladder.at(-1)[0]) return ladder.at(-1)[1]; let low = 0, high = ladder.length - 1; while (high - low > 1) { const mid = (low + high) >> 1; if (ladder[mid][0] <= z) low = mid; else high = mid; } const [a, one] = ladder[low], [b, two] = ladder[high]; return b > a ? one + (two - one) * (z - a) / (b - a) : two; }
		return { list, back, ladder };
	}
	// Weights that count crowded samples for less: 1 ÷ how many share a cell, averaged over a few starting corners
	function decluster(samples, size, starts = 6) {
		const weights = Array(samples.length).fill(0), left = Math.min(...samples.map(({ x }) => x)), low = Math.min(...samples.map(({ y }) => y));
		for (let s = 0; s < starts; s++) { const shift = s / starts * size, cell = ({ x, y }) => `${Math.floor((x - left + shift) / size)},${Math.floor((y - low + shift) / size)}`, many = {}; for (const one of samples) many[cell(one)] = (many[cell(one)] ?? 0) + 1; const cells = Object.keys(many).length; samples.forEach((one, i) => { weights[i] += samples.length / many[cell(one)] / cells / starts; }); }
		return weights;
	}

	// ── Variograms ──
	const SHAPES = {
		spherical: h => h >= 1 ? 1 : 1.5 * h - 0.5 * h ** 3, exponential: h => 1 - Math.exp(-3 * h), gaussian: h => 1 - Math.exp(-3 * h * h),
		wave: h => h < 1e-9 ? 0 : 1 - Math.sin(Math.PI * 1.43 * h) / (Math.PI * 1.43 * h), linear: h => h,
	};
	// How far apart two spots are for one part of a model, in ranges
	function reach(dx, dy, { range, across = range, turn = 0 }) { if (across === range) return Math.hypot(dx, dy) / range; const a = turn * RADIAN; return Math.hypot((dx * Math.sin(a) + dy * Math.cos(a)) / range, (dx * Math.cos(a) - dy * Math.sin(a)) / across); }
	const gammaAt = (dx, dy, model) => Math.hypot(dx, dy) < 1e-9 ? 0 : (model.nugget ?? 0) + sum(model.parts.map(part => part.sill * SHAPES[part.shape ?? 'spherical'](reach(dx, dy, part))));
	const gamma = (far, model, turn = 0) => gammaAt(far * Math.sin(turn * RADIAN), far * Math.cos(turn * RADIAN), model), sillOf = model => (model.nugget ?? 0) + sum(model.parts.map(({ sill }) => sill));
	const simple = ({ nugget = 0, sill = 1, range, shape = 'spherical', across, turn }) => ({ nugget, parts: [{ sill: sill - nugget, range, shape, across, turn }] });  // from the whole sill

	const bearing = (a, b) => ((Math.atan2(b.x - a.x, b.y - a.y) / RADIAN) % 180 + 180) % 180;
	// Every pair: how far apart, which way, and half their squared difference
	function cloud(samples) { const all = []; for (let i = 0; i < samples.length; i++) for (let j = i + 1; j < samples.length; j++) { const a = samples[i], b = samples[j]; all.push({ a, b, far: Math.hypot(a.x - b.x, a.y - b.y), turn: bearing(a, b), half: (a.v - b.v) ** 2 / 2 }); } return all; }
	// The pairs in groups by distance: lag apart, and give either side (half a lag if it's left out). turn and open keep one direction
	function bins(samples, { lag, many = 10, give = lag / 2, turn = null, open = 22.5, way = 'usual' }) {
		const list = Array.from({ length: many }, () => ({ far: 0, total: 0, count: 0, a: 0, b: 0 }));
		for (let i = 0; i < samples.length; i++) for (let j = i + 1; j < samples.length; j++) {
			const a = samples[i], b = samples[j], far = Math.hypot(a.x - b.x, a.y - b.y); if (far < 1e-9) continue;
			if (turn !== null) { const off = Math.abs(bearing(a, b) - turn) % 180; if (Math.min(off, 180 - off) > open + 1e-9) continue; }
			const at = Math.round(far / lag) - 1, tries = give > lag / 2 ? [at - 1, at, at + 1] : [at]; for (const k of tries) { if (k < 0 || k >= many || Math.abs(far - (k + 1) * lag) > give + 1e-9) continue; const bin = list[k], off = Math.abs(a.v - b.v); bin.far += far; bin.total += way === 'robust' ? Math.sqrt(off) : way === 'plain' ? off : off * off; bin.count++; }
		}
		return list.filter(({ count }) => count).map(({ far, total, count }) => ({ far: far / count, count, gamma: way === 'robust' ? 0.5 * (total / count) ** 4 / (0.457 + 0.494 / count) : total / count / 2 }));  // robust is Cressie and Hawkins (1980)
	}
	// The closest model to those points, with one part. Near groups, and ones with more pairs, count for more
	function fit(points, { shape = 'spherical', spread = Math.max(...points.map(({ gamma }) => gamma)), nugget = null } = {}) {
		const most = Math.max(...points.map(({ far }) => far)), shaped = SHAPES[shape]; let best = null;
		for (let r = 2; r <= 60; r++) {  // for each range, the nugget and sill come from least squares
			const range = most * r / 40, rows = points.map(({ far, gamma: value, count }) => ({ w: count / far / far, s: shaped(far / range), value })), W = sum(rows.map(({ w }) => w)), S = sum(rows.map(({ w, s }) => w * s)), V = sum(rows.map(({ w, value }) => w * value)), SS = sum(rows.map(({ w, s }) => w * s * s)), SV = sum(rows.map(({ w, s, value }) => w * s * value)), det = W * SS - S * S;
			let c0 = nugget ?? (Math.abs(det) > 1e-12 ? (V * SS - S * SV) / det : 0), c = nugget === null && Math.abs(det) > 1e-12 ? (W * SV - S * V) / det : SS ? (SV - c0 * S) / SS : 0;
			if (nugget === null && c0 < 0) { c0 = 0; c = SS ? SV / SS : 0; } if (c < 0) { c = 0; c0 = nugget ?? V / W; } const off = sum(rows.map(({ w, s, value }) => w * (value - c0 - c * s) ** 2)) * (1 + Math.max(0, c0 + c - 1.6 * spread) / spread);
			if (!best || off < best.off - 1e-12) best = { off, nugget: c0, range, c };
		}
		return { nugget: best.nugget, parts: [{ sill: Math.max(best.c, 1e-9 * (spread || 1)), range: best.range, shape }], off: best.off };
	}

	// ── Kriging ──
	// LU once, then any number of right-hand sides
	function solver(matrix) {
		const n = matrix.length, rows = matrix.map(row => Float64Array.from(row)), order = Array.from({ length: n }, (_, i) => i); let scale = 0; for (const row of rows) for (const value of row) scale = Math.max(scale, Math.abs(value));
		for (let i = 0; i < n; i++) { let best = i; for (let j = i + 1; j < n; j++) if (Math.abs(rows[j][i]) > Math.abs(rows[best][i])) best = j; if (Math.abs(rows[best][i]) < 1e-12 * (scale || 1)) return null; [rows[i], rows[best]] = [rows[best], rows[i]]; [order[i], order[best]] = [order[best], order[i]]; for (let j = i + 1; j < n; j++) { const times = rows[j][i] /= rows[i][i]; if (times) for (let k = i + 1; k < n; k++) rows[j][k] -= times * rows[i][k]; } }
		return right => { const out = new Float64Array(n); for (let i = 0; i < n; i++) { let value = right[order[i]]; for (let k = 0; k < i; k++) value -= rows[i][k] * out[k]; out[i] = value; } for (let i = n - 1; i >= 0; i--) { let value = out[i]; for (let k = i + 1; k < n; k++) value -= rows[i][k] * out[k]; out[i] = value / rows[i][i]; } return out; };
	}
	const spotsIn = ({ x, y }, { wide = 0, tall = wide, cells = 4 } = {}) => wide ? Array.from({ length: cells * cells }, (_, i) => ({ x: x + ((i % cells + 0.5) / cells - 0.5) * wide, y: y + ((Math.floor(i / cells) + 0.5) / cells - 0.5) * tall })) : [{ x, y }];
	// Sets up kriging from samples, and gives back a function that does one target at a time: { value, variance, weights, hold }
	//   way    { mean } simple, with a mean that's known     { drift: [spot => number] } with a trend: a constant's always in it
	//          { error } each sample's own error variance, or one for all     { block: { wide, tall } } the average over a block
	// Null if it can't be solved, as when two samples are in one place
	function kriger(samples, model, { mean = null, drift = [], error = 0, block } = {}) {
		const n = samples.length, high = model.parts.some(({ shape }) => shape === 'linear') ? 0 : sillOf(model), like = (a, b) => high - gammaAt(a.x - b.x, a.y - b.y, model), shape = mean === null ? [() => 1, ...drift] : [], m = shape.length, scales = shape.map(one => Math.max(1e-9, ...samples.map(sample => Math.abs(one(sample))))), errorOf = i => Array.isArray(error) ? error[i] : error, big = Math.max(1e-9, high, ...samples.map(a => Math.abs(like(samples[0], a))));
		const matrix = Array.from({ length: n + m }, () => new Float64Array(n + m)); for (let i = 0; i < n; i++) { for (let j = 0; j < n; j++) matrix[i][j] = like(samples[i], samples[j]); matrix[i][i] += errorOf(i); for (let k = 0; k < m; k++) matrix[i][n + k] = matrix[n + k][i] = shape[k](samples[i]) / scales[k] * big; }
		const solve = solver(matrix); if (!solve) return null;
		return target => {
			const spots = spotsIn(target, block), right = new Float64Array(n + m); for (let i = 0; i < n; i++) right[i] = spots.length > 1 ? sum(spots.map(spot => like(samples[i], spot))) / spots.length : like(samples[i], target); for (let k = 0; k < m; k++) right[n + k] = sum(spots.map(spot => shape[k]({ ...target, ...spot }))) / spots.length / scales[k] * big;
			const out = solve(right), weights = Array.from(out.subarray(0, n)), total = sum(weights), inside = spots.length > 1 ? sum(spots.flatMap(a => spots.map(b => a === b ? high - (model.nugget ?? 0) : like(a, b)))) / spots.length ** 2 : high; let variance = inside; for (let i = 0; i < n + m; i++) variance -= out[i] * right[i];
			return { value: sum(weights.map((weight, i) => weight * samples[i].v)) + (mean === null ? 0 : mean * (1 - total)), variance: Math.max(0, variance), weights, hold: mean === null ? 0 : 1 - total };
		};
	}
	const krige = (samples, target, model, way) => kriger(samples, model, way)?.(target) ?? null;
	// The nearest few. each is the most from any quarter around the target
	function near(samples, target, most = 16, each = Infinity) { const many = {}, picked = []; for (const one of samples.map(sample => ({ sample, far: (sample.x - target.x) ** 2 + (sample.y - target.y) ** 2 })).sort((a, b) => a.far - b.far)) { const quarter = (one.sample.x >= target.x) * 2 + (one.sample.y >= target.y); if ((many[quarter] ?? 0) >= each) continue; many[quarter] = (many[quarter] ?? 0) + 1; picked.push(one.sample); if (picked.length >= most) break; } return picked; }
	function inverse(samples, target, power = 2) { const far = samples.map(one => Math.hypot(one.x - target.x, one.y - target.y)), on = far.findIndex(value => value < 1e-9), raw = on >= 0 ? samples.map((_, i) => Number(i === on)) : far.map(value => value ** -power), all = sum(raw), weights = raw.map(value => value / all); return { value: sum(weights.map((weight, i) => weight * samples[i].v)), weights }; }
	// Simple cokriging where a second, related thing’s known at the samples and at the target (collocated, with its own variogram taken as the same shape)
	function helped(samples, target, model, { rho, mean = 0, other = 0, sd = Math.sqrt(sillOf(model)), otherSd = 1 }) {
		const n = samples.length, high = sillOf(model), like = (a, b) => high - gammaAt(a.x - b.x, a.y - b.y, model), cross = rho * otherSd / sd, matrix = samples.map(a => [...samples.map(b => like(a, b)), cross * like(a, target)]); matrix.push([...samples.map(a => cross * like(a, target)), otherSd ** 2]); const solve = solver(matrix); if (!solve) return null;
		const right = [...samples.map(a => like(a, target)), rho * sd * otherSd], out = solve(right); return { value: mean + sum(samples.map(({ v }, i) => out[i] * (v - mean))) + out[n] * (target.other - other), variance: Math.max(0, high - sum(right.map((value, i) => value * out[i]))), weights: Array.from(out) };
	}

	// ── Made-up ground ──
	// A bell-curve random field with an exponential or gaussian variogram: a sum of waves, whose lengths are drawn from the right spread.
	// Average 0, variance 1. Gives back a function of x and y
	function waves(seed, { range, across = range, turn = 0, shape = 'exponential' }, many = 260) {
		const random = chance(seed), list = [], a = turn * RADIAN;
		for (let i = 0; i < many; i++) { const way = 2 * Math.PI * (i + random()) / many * 7 % (2 * Math.PI), u = random(), k = shape === 'gaussian' ? Math.sqrt(-Math.log(1 - u) * 12) : 3 * Math.sqrt((1 - u) ** -2 - 1), along = k * Math.cos(way) / range, side = k * Math.sin(way) / across; list.push([along * Math.sin(a) + side * Math.cos(a), along * Math.cos(a) - side * Math.sin(a), 2 * Math.PI * random()]); }
		const size = Math.sqrt(2 / many); return (x, y) => { let all = 0; for (const [p, q, shift] of list) all += Math.cos(p * x + q * y + shift); return all * size; };
	}
	// The ground the lessons use: copper in till, in parts per million, over 2 km by 2 km. It's longer toward the south-southwest, the way ice dragged it
	const SEED = 272, SIZE = 2000, CELL = 50, N = SIZE / CELL, FLOW = 25, TRUE = { nugget: 0, parts: [{ sill: 0.7, range: 1000, across: 550, turn: FLOW, shape: 'gaussian' }, { sill: 0.3, range: 450, across: 300, turn: FLOW, shape: 'exponential' }] }, MEAN = 40, LOGS = 0.55;
	const centre = (i, j, cell = CELL) => ({ x: (i + 0.5) * cell, y: (j + 0.5) * cell }), grid = (value, n = N, size = SIZE) => { const cell = size / n, list = new Float64Array(n * n); for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) list[j * n + i] = value((i + 0.5) * cell, (j + 0.5) * cell); return list; };
	const rough = (seed, { parts }, many) => { const all = parts.map((part, i) => [Math.sqrt(part.sill), waves(seed + i * 5003, part, many)]); return (x, y) => { let value = 0; for (const [size, wave] of all) value += size * wave(x, y); return value; }; };  // every part of a model at once
	const hidden = () => keep('hidden', () => rough(SEED, TRUE)), ground = (x, y) => MEAN * Math.exp(LOGS * hidden()(x, y) - LOGS ** 2 / 2), truth = () => keep('truth', () => grid(ground));
	// Places to sample it: a grid, at random, or crowded where it's high. seed changes which
	function places(way, many, seed = 3) {
		return keep(`places${way}${many}${seed}`, () => { const random = chance(seed), list = [];
			if (way === 'grid') { const n = Math.round(Math.sqrt(many)), step = SIZE / n; for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) list.push({ x: (i + 0.5) * step, y: (j + 0.5) * step }); }
			else if (way === 'crowded') { const base = Math.round(many * 0.4); while (list.length < base) list.push({ x: random() * SIZE, y: random() * SIZE }); let tries = 0; while (list.length < many && tries++ < 20000) { const x = random() * SIZE, y = random() * SIZE; if (ground(x, y) > MEAN * 1.5) list.push({ x, y }); } }
			else while (list.length < many) { const spot = { x: random() * SIZE, y: random() * SIZE }; if (list.every(other => Math.hypot(other.x - spot.x, other.y - spot.y) > SIZE / Math.sqrt(many) * 0.35)) list.push(spot); }
			return list.map(({ x, y }) => ({ x: Math.round(x), y: Math.round(y) })); });
	}
	const sampled = (way, many, seed) => keep(`sampled${way}${many}${seed}`, () => places(way, many, seed).map(({ x, y }) => ({ x, y, v: Number(ground(x, y).toFixed(1)) })));
	// Every cell of a map, estimated. Gives { values, sds }
	function mapped(samples, model, { n = N, size = SIZE, most = 16, way = 'krige', options, from = { x: 0, y: 0 } } = {}) {
		const values = new Float64Array(n * n), sds = new Float64Array(n * n), cell = size / n, all = way === 'krige' && samples.length <= Math.max(most, 60) ? kriger(samples, model, options) : null; if (way === 'krige' && samples.length <= Math.max(most, 60) && !all) return null;
		for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const spot = { x: from.x + (i + 0.5) * cell, y: from.y + (j + 0.5) * cell }, k = j * n + i; if (way === 'nearest') values[k] = near(samples, spot, 1)[0].v; else if (way === 'inverse') values[k] = inverse(near(samples, spot, most), spot).value; else { const one = all ? all(spot) : krige(near(samples, spot, most), spot, model, options); if (!one) return null; values[k] = one.value; sds[k] = Math.sqrt(one.variance); } }
		return { values, sds };
	}

	// ── Simulation ──
	// Maps that all pass through the samples, and are all as rough as the variogram says. Each is made-up ground with the right variogram, moved to fit the samples by kriging.
	// Works on values that follow a bell curve with the model's sill. Every part is exponential or gaussian, and there may be a nugget
	function versions(samples, model, { n = 30, size = SIZE, many = 1, seed = 1, mean = 0, from = { x: 0, y: 0 } } = {}) {
		const loose = Math.sqrt(model.nugget ?? 0), cell = size / n, at = kriger(samples, model, { mean: 0 }); if (!at) return null;
		const spots = Array.from({ length: n * n }, (_, k) => ({ x: from.x + (k % n + 0.5) * cell, y: from.y + (Math.floor(k / n) + 0.5) * cell })), weights = spots.map(spot => at(spot).weights);
		return Array.from({ length: many }, (_, v) => { const wave = rough(seed + v * 17 + 101, model, 200), random = chance(seed + v * 31 + 7), noise = samples.map(() => loose ? loose * bell(random) : 0), off = samples.map(({ x, y, v: value }, i) => value - mean - wave(x, y) - noise[i]); return Float64Array.from(spots, ({ x, y }, k) => { let value = mean + wave(x, y) + (loose ? loose * bell(random) : 0); const w = weights[k]; for (let i = 0; i < off.length; i++) value += w[i] * off[i]; return value; }); });
	}
	// Sequential simulation along a line, one spot at a time, in a random order. Gives every step: { at, from, mean, sd, value }
	function stepped(samples, model, { long, step, seed = 4, mean = 0 }) {
		const random = chance(seed), spots = Array.from({ length: Math.floor(long / step) + 1 }, (_, i) => i * step).filter(x => samples.every(one => Math.abs(one.x - x) > 1e-6)), order = []; while (spots.length) order.push(spots.splice(Math.floor(random() * spots.length), 1)[0]);
		const known = samples.map(({ x, v }) => ({ x, y: 0, v })); return order.map(x => { const one = krige(near(known, { x, y: 0 }, 12), { x, y: 0 }, model, { mean }), value = one.value + Math.sqrt(one.variance) * bell(random); known.push({ x, y: 0, v: value }); return { at: x, mean: one.value, sd: Math.sqrt(one.variance), value }; });
	}

	// ── Checks ──
	// Hide each sample, and guess it from the nearest others: { x, y, real, guess, sd }
	function leave(samples, model, { most = 16, way = 'krige', power = 2, options } = {}) {
		return samples.map(one => { const others = near(samples.filter(other => other !== one && Math.hypot(other.x - one.x, other.y - one.y) > 1e-9), one, most); if (!others.length) return null; if (way === 'nearest') return { ...one, real: one.v, guess: others[0].v, sd: 0 }; if (way === 'average') return { ...one, real: one.v, guess: sum(others.map(({ v }) => v)) / others.length, sd: 0 }; if (way === 'inverse') return { ...one, real: one.v, guess: inverse(others, one, power).value, sd: 0 }; const made = krige(others, one, model, options); return made && { ...one, real: one.v, guess: made.value, sd: Math.sqrt(made.variance) }; }).filter(Boolean);
	}
	function judged(list) { const off = list.map(({ real, guess }) => guess - real), ratio = list.filter(({ sd }) => sd > 0).map(({ real, guess, sd }) => ((guess - real) / sd) ** 2); return { bias: sum(off) / off.length, typical: Math.sqrt(sum(off.map(value => value * value)) / off.length), plain: sum(off.map(Math.abs)) / off.length, match: correlation(list.map(({ real }) => real), list.map(({ guess }) => guess)), ratio: ratio.length ? sum(ratio) / ratio.length : null }; }
	// How often the truth fell inside each interval, against how often it should have
	const cover = (list, shares = [0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9]) => shares.map(share => { const wide = score(0.5 + share / 2); return { share, got: list.filter(({ real, guess, sd }) => Math.abs(real - guess) <= wide * sd).length / list.length }; });
	// Moran's I for a grid of numbers, side by side. Near 1 is clumped, near 0 is random, and below 0 alternates
	function moran(values, wide) { const mean = sum(values) / values.length, tall = values.length / wide; let top = 0, pairs = 0; for (let j = 0; j < tall; j++) for (let i = 0; i < wide; i++) { const a = values[j * wide + i] - mean; if (i + 1 < wide) { top += a * (values[j * wide + i + 1] - mean); pairs++; } if (j + 1 < tall) { top += a * (values[(j + 1) * wide + i] - mean); pairs++; } } const all = sum(values.map(value => (value - mean) ** 2)); return all ? top / pairs / (all / values.length) : 0; }
	// The same for samples anywhere, where neighbours are within far of each other
	function moranNear(samples, far) { const mean = sum(samples.map(({ v }) => v)) / samples.length, all = sum(samples.map(({ v }) => (v - mean) ** 2)) / samples.length; let top = 0, pairs = 0; for (const { a, b, far: gap } of cloud(samples)) if (gap <= far) { top += (a.v - mean) * (b.v - mean); pairs++; } return { value: pairs && all ? top / pairs / all : null, pairs, expected: -1 / (samples.length - 1) }; }

	// ── Using it ──
	// How much of a variogram's spread is inside a block, as a share of the sill. Averages over the block lose that much
	function inside({ wide, tall = wide }, model) { const spots = spotsIn({ x: 0, y: 0 }, { wide, tall, cells: 8 }); return sum(spots.flatMap(a => spots.map(b => a === b ? (model.nugget ?? 0) : gammaAt(a.x - b.x, a.y - b.y, model)))) / spots.length ** 2 / sillOf(model); }
	// The kriging standard deviation in the middle of a square grid, where it's worst
	function spacing(gap, model, block) { const samples = []; for (let i = -2.5; i <= 2.5; i++) for (let j = -2.5; j <= 2.5; j++) samples.push({ x: i * gap, y: j * gap, v: 0 }); return Math.sqrt(krige(samples, { x: 0, y: 0 }, model, { block }).variance); }
	// The chance it's over a limit, and the average from a log estimate. mean and sd are in logs for the second kind
	const over = (limit, mean, sd) => sd > 0 ? 1 - normal((limit - mean) / sd) : Number(mean > limit), fromLogs = (mean, variance) => ({ middle: Math.exp(mean), mean: Math.exp(mean + variance / 2), low: Math.exp(mean - 1.645 * Math.sqrt(variance)), high: Math.exp(mean + 1.645 * Math.sqrt(variance)) });
	// Groups of touching cells over a limit, largest first
	function clumps(values, n, limit) { const seen = new Uint8Array(values.length), sizes = []; let across = false; for (let s = 0; s < values.length; s++) { if (seen[s] || values[s] <= limit) continue; const stack = [s]; seen[s] = 1; let many = 0, left = false, right = false; while (stack.length) { const k = stack.pop(), i = k % n; many++; if (!i) left = true; if (i === n - 1) right = true; for (const next of [i ? k - 1 : -1, i < n - 1 ? k + 1 : -1, k - n, k + n]) if (next >= 0 && next < values.length && !seen[next] && values[next] > limit) { seen[next] = 1; stack.push(next); } } if (left && right) across = true; sizes.push(many); } return { sizes: sizes.sort((a, b) => b - a), across }; }

	return { sum, chance, bell, keep, quantile, stats, correlation, normal, score, scores, decluster, SHAPES, gamma, gammaAt, sillOf, simple, bearing, cloud, bins, fit, kriger, krige, near, inverse, helped, waves, rough, SIZE, CELL, N, FLOW, TRUE, MEAN, LOGS, grid, centre, ground, hidden, truth, places, sampled, mapped, versions, stepped, leave, judged, cover, moran, moranNear, inside, spacing, over, fromLogs, clumps };
})();
