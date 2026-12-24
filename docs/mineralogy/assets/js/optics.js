// The maths of light through a slice of mineral, and of pressure and temperature. Nothing here touches the page.
// Retardation is in nanometres, thickness in thousandths of a millimetre, angles in degrees.
const Optics = (function () {
	const radians = degrees => degrees * Math.PI / 180, clamp = (value, low, high) => Math.min(high, Math.max(low, value));
	const THIN = 30;  // a standard slice

	// ── Colour, from the light that gets through ──
	// How the eye sees each wavelength: the CIE 1931 curves, as fitted by Wyman, Sloan and Shirley (2013)
	const bump = (at, middle, before, after) => Math.exp(-0.5 * ((at - middle) / (at < middle ? before : after)) ** 2);
	const WAVES = Array.from({ length: 24 }, (_, i) => 395 + i * 13);
	const EYE = WAVES.map(at => [1.056 * bump(at, 599.8, 37.9, 31) + 0.362 * bump(at, 442, 16, 26.7) - 0.065 * bump(at, 501.1, 20.4, 26.2), 0.821 * bump(at, 568.8, 46.9, 40.5) + 0.286 * bump(at, 530.9, 16.3, 31.1), 1.217 * bump(at, 437, 11.8, 36) + 0.681 * bump(at, 459, 26, 13.8)]);
	const WHITE = [0.9505, 1, 1.089], TOTAL = [0, 1, 2].map(i => EYE.reduce((sum, eye) => sum + eye[i], 0));
	// through(wavelength) is the share that gets through. Gives red, green and blue, in even steps of light
	function light(through) {
		const seen = [0, 0, 0];
		WAVES.forEach((at, i) => { const share = through(at); for (let j = 0; j < 3; j++) seen[j] += share * EYE[i][j]; });
		const [x, y, z] = seen.map((value, j) => value / TOTAL[j] * WHITE[j]);
		return [3.2406 * x - 1.5372 * y - 0.4986 * z, -0.9689 * x + 1.8758 * y + 0.0415 * z, 0.0557 * x - 0.204 * y + 1.057 * z];
	}
	const screen = values => values.map(value => { const part = clamp(value, 0, 1); return Math.round(255 * (part <= 0.0031308 ? 12.92 * part : 1.055 * part ** (1 / 2.4) - 0.055)); });
	const css = values => `rgb(${values.join(',')})`;
	const TABLE = Array.from({ length: 701 }, (_, i) => light(at => Math.sin(Math.PI * i * 10 / at) ** 2));
	const crossed = retardation => TABLE[Math.round(clamp(retardation, 0, 7000) / 10)];
	// The colour between crossed polars. off is how far it's turned from going dark
	const colour = (retardation, off = 45) => screen(crossed(retardation).map(value => value * Math.sin(2 * radians(off)) ** 2));

	const retardation = (split, thick = THIN) => split * thick * 1000;
	const ORDER = 551;  // one full order, in nanometres
	const order = value => Math.floor(value / ORDER) + 1;
	const NAMES = [[40, 'black'], [180, 'grey'], [270, 'white'], [440, 'yellow'], [505, 'orange'], [551, 'red'], [590, 'violet'], [700, 'blue'], [840, 'green'], [940, 'yellow'], [990, 'orange'], [1060, 'red'], [1150, 'violet'], [1290, 'blue-green'], [1430, 'green'], [1520, 'yellow'], [1653, 'pink'], [2300, 'pale pink and green'], [Infinity, 'pearly, washed-out white']];
	const nameOf = value => NAMES.find(([to]) => value <= to)[1];
	const NTH = ['', 'first', 'second', 'third', 'fourth'], nth = value => NTH[order(value)] ?? 'high';

	// ── The figure you see with the extra lens in: light at every angle at once ──
	// x and y are from -1 to 1 across the view, and wide is the steepest angle inside the mineral. half is V, turned is the
	// direction the axes lie in, and isPlus its sign. plate is what's slid in: 0, or 551
	function figure({ x, y, split, half = 0, isPlus, turned = 45, plate = 0, thick = THIN, wide = 38 }) {
		const out = Math.hypot(x, y), tilt = Math.asin(Math.min(1, out * Math.sin(radians(wide)))), way = Math.atan2(y, x), ray = [Math.sin(tilt) * Math.cos(way), Math.sin(tilt) * Math.sin(way), Math.cos(tilt)];
		const axes = [1, -1].map(side => [side * Math.sin(radians(half)) * Math.cos(radians(turned)), side * Math.sin(radians(half)) * Math.sin(radians(turned)), Math.cos(radians(half))]);
		const apart = axes.map(axis => Math.acos(clamp(axis.reduce((sum, value, i) => sum + value * ray[i], 0), -1, 1))), late = split * Math.sin(apart[0]) * Math.sin(apart[1]) * thick * 1000 / Math.cos(tilt);
		// Fresnel's rule: it vibrates along the line halfway between the directions to the two axes
		const [one, other] = axes.map(axis => Math.atan2(ray[1] - axis[1], ray[0] - axis[0])), slow = (one + other) / 2 + (isPlus ? 0 : Math.PI / 2);
		const cos = Math.cos(slow), sin = Math.sin(slow), up = Math.SQRT1_2;
		return screen(light(at => {
			// The polarizer runs across. Split into slow and fast, delay the slow, then the same again at the plate (slow to the upper right)
			const wait = 2 * Math.PI * late / at, again = 2 * Math.PI * plate / at, real = [cos * Math.cos(wait), -cos * Math.sin(wait)], slowPlate = up * (cos + sin), fastPlate = up * (sin - cos), slowOther = up * (cos - sin), fastOther = up * (cos + sin);
			const p = [real[0] * slowPlate - sin * slowOther, real[1] * slowPlate], q = [real[0] * fastPlate - sin * fastOther, real[1] * fastPlate];
			const turnedP = [p[0] * Math.cos(again) + p[1] * Math.sin(again), p[1] * Math.cos(again) - p[0] * Math.sin(again)];
			return ((turnedP[0] + q[0]) ** 2 + (turnedP[1] + q[1]) ** 2) / 2;
		}));
	}

	// ── Three indices, two axes ──
	// 2V about the slow direction (Z), exactly (Wright, 1951). Over 90 means negative, and the small angle is what's left of 180
	function axes(alpha, beta, gamma) {
		if (gamma - alpha < 1e-6) return { kind: 'iso' };
		const part = value => 1 / value ** 2, slow = 2 * Math.atan(Math.sqrt((part(alpha) - part(beta)) / (part(beta) - part(gamma)))) * 180 / Math.PI;
		return beta - alpha < 1e-6 ? { kind: 'u+' } : gamma - beta < 1e-6 ? { kind: 'u-' } : { kind: slow <= 90 ? 'b+' : 'b-', angle: Math.min(slow, 180 - slow) };
	}
	// The second index a slice shows, for a uniaxial mineral cut so you look this far off its axis
	const section = (omega, epsilon, off) => 1 / Math.sqrt(Math.cos(radians(off)) ** 2 / omega ** 2 + Math.sin(radians(off)) ** 2 / epsilon ** 2);

	// ── Relief: how much it stands out from the glue ──
	const GLUE = 1.54;
	const relief = n => n < 1.5 ? 'sunk' : n < 1.58 ? 'low' : n < 1.65 ? 'fair' : n < 1.74 ? 'high' : 'very';
	const RELIEF = { sunk: 'Stands out, but lower than the glue', low: 'Low: hard to see', fair: 'Fair', high: 'High', very: 'Very high' };

	// ── Plagioclase from its stripes: the biggest angle to dark, at each share of anorthite ──
	const STRIPES = [[0, -20], [10, -12], [20, 0], [30, 12], [50, 28], [70, 39.5], [90, 52]];
	const between = (points, at) => { const i = clamp(points.findIndex(([x]) => x >= at), 1, points.length - 1), [[x, y], [nextX, nextY]] = [points[i - 1], points[i]]; return y + (nextY - y) * (at - x) / (nextX - x); };
	const stripes = share => between(STRIPES, share);
	// Every share that would give this angle: two of them below 20
	const fromStripes = angle => [-angle, angle].map(value => value < -20 || value > 52 ? null : between(STRIPES.map(([x, y]) => [y, x]), value)).filter(value => value !== null).filter((value, i, all) => all.indexOf(value) === i);
	const PLAGIOCLASE = [[10, 'Albite'], [30, 'Oligoclase'], [50, 'Andesine'], [70, 'Labradorite'], [90, 'Bytownite'], [101, 'Anorthite']], plagioclase = share => PLAGIOCLASE.find(([to]) => share < to)[1];

	// ── Kyanite, andalusite or sillimanite, from kilobars and degrees ──
	const MEET = [550, 4.5];  // Pattison (1992)
	const KYANITE_SILLIMANITE = 0.02, KYANITE_ANDALUSITE = 0.0125, ANDALUSITE_SILLIMANITE = -0.018;  // kilobars a degree
	function polymorph(degrees, kilobars) {
		const [at, up] = MEET, warmer = degrees - at;
		if (warmer <= 0) return kilobars > up + KYANITE_ANDALUSITE * warmer ? 'Kyanite' : 'Andalusite';
		return kilobars > up + KYANITE_SILLIMANITE * warmer ? 'Kyanite' : kilobars < up + ANDALUSITE_SILLIMANITE * warmer ? 'Andalusite' : 'Sillimanite';
	}
	const LINES = { cold: [[MEET[0] - MEET[1] / KYANITE_ANDALUSITE, 0], MEET], hot: [MEET, [MEET[0] + (12 - MEET[1]) / KYANITE_SILLIMANITE, 12]], low: [MEET, [MEET[0] - MEET[1] / ANDALUSITE_SILLIMANITE, 0]] };
	const depthOf = kilobars => kilobars / 0.27;  // km, under rock of about 2.75

	return { THIN, ORDER, GLUE, light, screen, css, colour, crossed, retardation, order, nameOf, nth, figure, axes, section, relief, RELIEF, STRIPES, stripes, fromStripes, plagioclase, polymorph, LINES, MEET, depthOf };
})();
