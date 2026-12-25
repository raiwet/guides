// More of the Geophysics Guide's maths, beside physics.js. Nothing here touches the page. The tests hold what each is checked against
const Sums = (function () {
	const radians = degrees => degrees * Math.PI / 180, MU = 4e-7 * Math.PI;

	// ── Gravity, in milligals and metres ──
	// Gravity on the reference ellipsoid (GRS80), by Somigliana's formula
	const normal = latitude => { const square = Math.sin(radians(latitude)) ** 2; return 978032.67715 * (1 + 0.001931851353 * square) / Math.sqrt(1 - 0.0066943800229 * square); };
	const freeAir = height => 0.3086 * height, slab = (height, density) => 0.04193 * density * height;
	const reduce = ({ reading, latitude, height, density = 2.67, terrain = 0 }) => { const free = reading - normal(latitude) + freeAir(height); return { normal: normal(latitude), free, bouguer: free - slab(height, density) + terrain }; };

	// ── A small magnet's effect on the total field, x metres to the north of it. Angles are degrees down from level. The size is relative ──
	function magnetized(x, depth, field, magnetization) {
		const far = Math.hypot(x, depth), along = angle => (Math.cos(radians(angle)) * x - Math.sin(radians(angle)) * depth) / far;
		return (3 * along(field) * along(magnetization) - Math.cos(radians(field - magnetization))) * (100 / far) ** 3;
	}

	// ── A profile: a straight background taken off, and the shape of what's left ──
	// points: [[x, value]]. ends is how many points at each end are background
	function residual(points, ends = 3) {
		const sorted = [...points].sort((a, b) => a[0] - b[0]), edge = [...sorted.slice(0, ends), ...sorted.slice(-ends)], n = edge.length, mx = edge.reduce((sum, [x]) => sum + x, 0) / n, my = edge.reduce((sum, [, y]) => sum + y, 0) / n;
		const slope = edge.reduce((sum, [x, y]) => sum + (x - mx) * (y - my), 0) / edge.reduce((sum, [x]) => sum + (x - mx) ** 2, 0), back = x => my + slope * (x - mx), left = sorted.map(([x, y]) => [x, y - back(x)]);
		const top = left.reduce((a, b) => Math.abs(b[1]) > Math.abs(a[1]) ? b : a), at = left.indexOf(top), sign = Math.sign(top[1]) || 1, half = Math.abs(top[1]) / 2;
		const cross = step => { for (let i = at; left[i + step]; i += step) { const [x1, y1] = left[i], [x2, y2] = left[i + step]; if (y2 * sign <= half) return Math.abs(x1 + (x2 - x1) * (y1 * sign - half) / ((y1 - y2) * sign) - top[0]); } return null; };
		const sides = [cross(-1), cross(1)].filter(value => value !== null);
		return { back, left, peak: top[1], at: top[0], half: sides.length ? sides.reduce((a, b) => a + b, 0) / sides.length : null };
	}

	// ── Lines and how far apart ──
	// The share of a magnetic map's power that's too fine for the lines to follow. From the decay of the spectrum with height
	const aliased = (height, spacing) => Math.exp(-2 * Math.PI * height / spacing);
	const lineLength = ({ area, spacing, tie }) => area * 1000 / spacing + (tie ? area * 1000 / tie : 0);  // km², m → km

	// ── Electrodes ──
	// Distances from each current electrode to each potential one, with its sign, for a unit spacing. n is the separation
	const ARRAYS = { wenner: () => [[1, 1], [2, -1], [2, -1], [1, 1]], schlumberger: n => [[n, 1], [n + 1, -1], [n + 1, -1], [n, 1]], dipole: n => [[n + 1, -1], [n, 1], [n + 2, 1], [n + 1, -1]], poledipole: n => [[n, 1], [n + 1, -1]], polepole: () => [[1, 1]] };
	const signal = (kind, n) => ARRAYS[kind](n).reduce((sum, [far, sign]) => sum + sign / far, 0);
	const factor = (kind, spacing, n = 1) => 2 * Math.PI * spacing / Math.abs(signal(kind, n));
	// The depth with half the signal from above it, in uniform ground
	function median(kind, spacing, n = 1) {
		const below = depth => ARRAYS[kind](n).reduce((sum, [far, sign]) => sum + sign / Math.sqrt(far * far + 4 * depth * depth), 0) / signal(kind, n);
		let low = 0, high = 20 * (n + 2); for (let i = 0; i < 60; i++) { const middle = (low + high) / 2; if (below(middle) > 0.5) low = middle; else high = middle; }
		return low * spacing;
	}

	// ── Electromagnetics. Times in ms ──
	const timeConstant = (conductance, size) => MU * conductance * size / 10 * 1000, conductanceOf = (time, size) => 10 * time / 1000 / (MU * size);
	const diffusion = (resistivity, time) => Math.sqrt(2 * resistivity * time / 1000 / MU);
	// ── Radar. Times in ns ──
	const radarSpeed = permittivity => 0.2998 / Math.sqrt(permittivity), radarDepth = (time, permittivity) => radarSpeed(permittivity) * time / 2, radarWave = (megahertz, permittivity) => radarSpeed(permittivity) * 1000 / megahertz;

	// ── Radiometrics ──
	const heat = ({ K, U, Th, density = 2.7 }) => density * 1000 * (9.52 * U + 2.56 * Th + 3.48 * K) * 1e-5;  // µW/m³, by Rybach
	const api = ({ K, U, Th }) => 16 * K + 8 * U + 4 * Th;
	const trueCount = (counts, dead) => counts / (1 - counts * dead * 1e-6);  // dead time in µs

	// ── Seismic. km/s, m and ms ──
	const refractor = ({ intercept, slow, fast }) => intercept * slow * fast / (2 * Math.sqrt(fast * fast - slow * slow)), crossover = (depth, slow, fast) => 2 * depth * Math.sqrt((fast + slow) / (fast - slow)), interceptOf = (depth, slow, fast) => 2 * depth * Math.sqrt(fast * fast - slow * slow) / (slow * fast);
	const moveout = (time, offset, velocity) => Math.hypot(time, offset / velocity);
	const interval = (t1, v1, t2, v2) => Math.sqrt((v2 * v2 * t2 - v1 * v1 * t1) / (t2 - t1));  // Dix
	const fresnel = (velocity, time, hertz) => velocity * 1000 / 2 * Math.sqrt(time / 1000 / hertz);
	// Shuey's two terms. Each side: { p, s, density }
	function shuey(above, below) {
		const mean = name => (above[name] + below[name]) / 2, change = name => (below[name] - above[name]) / mean(name), square = (mean('s') / mean('p')) ** 2, intercept = 0.5 * (change('p') + change('density')), gradient = 0.5 * change('p') - 4 * square * change('s') - 2 * square * change('density');
		return { intercept, gradient, at: angle => intercept + gradient * Math.sin(radians(angle)) ** 2, kind: intercept > 0.02 ? (gradient < 0 ? '1' : '') : intercept > -0.02 ? (gradient < 0 ? '2' : '') : gradient < 0 ? '3' : '4' };
	}
	const stiffness = ({ p, s, density }) => { const ratio = (p / s) ** 2, shear = density * s * s, poisson = (ratio - 2) / (2 * (ratio - 1)); return { shear, poisson, young: 2 * shear * (1 + poisson), bulk: density * (p * p - 4 / 3 * s * s) }; };  // GPa
	const gardner = velocity => 0.31 * (velocity * 1000) ** 0.25;

	// ── Logs ──
	const shaleOld = index => 0.33 * (2 ** (2 * index) - 1), shaleYoung = index => 0.083 * (2 ** (3.7 * index) - 1);  // Larionov
	const warmer = (resistivity, from, to) => resistivity * (from + 21.5) / (to + 21.5);  // Arps, °C
	return { normal, freeAir, slab, reduce, magnetized, residual, aliased, lineLength, signal, factor, median, timeConstant, conductanceOf, diffusion, radarSpeed, radarDepth, radarWave, heat, api, trueCount, refractor, crossover, interceptOf, moveout, interval, fresnel, shuey, stiffness, gardner, shaleOld, shaleYoung, warmer };
})();
