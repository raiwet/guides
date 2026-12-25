// Where things are in the sky: the Sun, the Moon and the planets, for any time and place. Nothing here touches the page.
// A time is in days since noon UTC on January 1, 2000 (day()). Angles are in degrees. A place is { lat, lon }, with west below zero.
//   day(ms), ms(day)          to and from JavaScript's clock
//   sun, moon, planet(id)     { ra, dec, dist … }: where it is, seen from the middle of the Earth
//   seen(thing, at, place)    { alt, az }: how high, and which way, from a place
//   crossings                 when something rises, sets and is highest, in the 24 hours after a time
//   phases, separation, point, daylight
// The planets are from the short orbit tables that JPL publishes for 1800 to 2050 (E. M. Standish). The Moon's from Paul Schlyter's sums.
// Checked against PyEphem: within 0.2° from 1950 to 2050, and sunrise within half a minute.
const Sky = (function () {
	const RAD = Math.PI / 180, sin = a => Math.sin(a * RAD), cos = a => Math.cos(a * RAD), tan = a => Math.tan(a * RAD), asin = x => Math.asin(Math.max(-1, Math.min(1, x))) / RAD, acos = x => Math.acos(Math.max(-1, Math.min(1, x))) / RAD, atan2 = (y, x) => Math.atan2(y, x) / RAD;
	const turn = a => ((a % 360) + 360) % 360, half = a => turn(a + 180) - 180, day = ms => ms / 864e5 - 10957.5, ms = d => (d + 10957.5) * 864e5, tilt = d => 23.4393 - 3.563e-7 * d, AU = 149597870.7;

	// a, e, tilt, mean longitude, closest point, node: and how much each changes in a century
	const ORBITS = {
		mercury: [0.38709927, 0.20563593, 7.00497902, 252.2503235, 77.45779628, 48.33076593, 0.00000037, 0.00001906, -0.00594749, 149472.67411175, 0.16047689, -0.12534081],
		venus: [0.72333566, 0.00677672, 3.39467605, 181.9790995, 131.60246718, 76.67984255, 0.0000039, -0.00004107, -0.0007889, 58517.81538729, 0.00268329, -0.27769418],
		earth: [1.00000261, 0.01671123, -0.00001531, 100.46457166, 102.93768193, 0, 0.00000562, -0.00004392, -0.01294668, 35999.37244981, 0.32327364, 0],
		mars: [1.52371034, 0.0933941, 1.84969142, -4.55343205, -23.94362959, 49.55953891, 0.00001847, 0.00007882, -0.00813131, 19140.30268499, 0.44441088, -0.29257343],
		jupiter: [5.202887, 0.04838624, 1.30439695, 34.39644051, 14.72847983, 100.47390909, -0.00011607, -0.00013253, -0.00183714, 3034.74612775, 0.21252668, 0.20469106],
		saturn: [9.53667594, 0.05386179, 2.48599187, 49.95424423, 92.59887831, 113.66242448, -0.0012506, -0.00050991, 0.00193609, 1222.49362201, -0.41897216, -0.28867794],
		uranus: [19.18916464, 0.04725744, 0.77263783, 313.23810451, 170.9542763, 74.01692503, -0.00196176, -0.00004397, -0.00242939, 428.48202785, 0.40805281, 0.04240589],
		neptune: [30.06992276, 0.00859048, 1.77004347, -55.12002969, 44.96476227, 131.78422574, 0.00026291, 0.00005105, 0.00035372, 218.45945325, -0.32241464, -0.00508664],
	};
	function kepler(mean, e) { let E = mean + e / RAD * sin(mean); for (let i = 0; i < 12; i++) E -= (E - e / RAD * sin(E) - mean) / (1 - e * cos(E)); return E; }
	// Where it is around the Sun, in astronomical units, against the stars of the year 2000
	function around(id, d) {
		const T = d / 36525, [a, e, i, L, w, n] = ORBITS[id].slice(0, 6).map((value, j) => value + ORBITS[id][j + 6] * T), E = kepler(half(L - w), e), x = a * (cos(E) - e), y = a * Math.sqrt(1 - e * e) * sin(E), p = w - n;
		return [(cos(p) * cos(n) - sin(p) * sin(n) * cos(i)) * x + (-sin(p) * cos(n) - cos(p) * sin(n) * cos(i)) * y, (cos(p) * sin(n) + sin(p) * cos(n) * cos(i)) * x + (-sin(p) * sin(n) + cos(p) * cos(n) * cos(i)) * y, sin(p) * sin(i) * x + cos(p) * sin(i) * y];
	}
	// From along and above the ecliptic to right ascension and declination
	function place(lon, lat, d) { const o = tilt(d); return { ra: turn(atan2(sin(lon) * cos(o) - tan(lat) * sin(o), cos(lon))), dec: asin(sin(lat) * cos(o) + cos(lat) * sin(o) * sin(lon)) }; }
	const shift = d => 1.396971 * d / 36525;  // the sky's slow slide since 2000
	function from([x, y, z], d) { const dist = Math.hypot(x, y, z), lon = turn(atan2(y, x) + shift(d)), lat = asin(z / dist); return { ...place(lon, lat, d), lon, lat, dist }; }
	const sun = d => from(around('earth', d).map(value => -value), d);

	function planet(id, d) {
		const earth = around('earth', d); let there = around(id, d); const gap = () => there.map((value, i) => value - earth[i]);
		there = around(id, d - Math.hypot(...gap()) * 0.0057755);  // light takes a while to get here
		const one = from(gap(), d), r = Math.hypot(...there), R = Math.hypot(...earth), phase = acos((r * r + one.dist ** 2 - R * R) / (2 * r * one.dist)), elong = acos((R * R + one.dist ** 2 - r * r) / (2 * R * one.dist)), i = phase / 100, far = 5 * Math.log10(r * one.dist);
		const mag = far + { mercury: -0.42 + 3.8 * i - 2.73 * i * i + 2 * i ** 3, venus: -4.4 + 0.09 * i + 2.39 * i * i - 0.65 * i ** 3, mars: -1.52 + 1.6 * i, jupiter: -9.4 + 0.5 * i, saturn: -8.88 + 1.5 * i, uranus: -7.19, neptune: -6.87 }[id] - (id === 'saturn' ? (() => { const open = Math.abs(sin(rings(one))); return 2.6 * open - 1.25 * open * open; })() : 0);
		return { ...one, sunDist: r, phase, lit: (1 + cos(phase)) / 2, elong, isEast: half(one.lon - sun(d).lon) > 0, mag };
	}
	// How far open Saturn's rings are, seen from here
	const rings = ({ lon, lat }) => asin(sin(28.06) * cos(lat) * sin(lon - 169.51) - cos(28.06) * sin(lat));

	function moon(d) {
		const t = d + 1.5, N = 125.1228 - 0.0529538083 * t, w = 318.0634 + 0.1643573223 * t, M = 115.3654 + 13.0649929509 * t, Ms = 356.047 + 0.9856002585 * t, ws = 282.9404 + 4.70935e-5 * t, e = 0.0549, E = kepler(half(M), e), x = 60.2666 * (cos(E) - e), y = 60.2666 * Math.sqrt(1 - e * e) * sin(E), v = atan2(y, x), r = Math.hypot(x, y), L = N + w + M, D = L - Ms - ws, F = L - N;
		let lon = atan2(sin(N) * cos(v + w) + cos(N) * sin(v + w) * cos(5.1454), cos(N) * cos(v + w) - sin(N) * sin(v + w) * cos(5.1454)), lat = asin(sin(v + w) * sin(5.1454));
		lon += -1.274 * sin(M - 2 * D) + 0.658 * sin(2 * D) - 0.186 * sin(Ms) - 0.059 * sin(2 * M - 2 * D) - 0.057 * sin(M - 2 * D + Ms) + 0.053 * sin(M + 2 * D) + 0.046 * sin(2 * D - Ms) + 0.041 * sin(M - Ms) - 0.035 * sin(D) - 0.031 * sin(M + Ms) - 0.015 * sin(2 * F - 2 * D) + 0.011 * sin(M - 4 * D);
		lat += -0.173 * sin(F - 2 * D) - 0.055 * sin(M - F - 2 * D) - 0.046 * sin(M + F - 2 * D) + 0.033 * sin(F + 2 * D) + 0.017 * sin(2 * M + F);
		const dist = (r - 0.58 * cos(M - 2 * D) - 0.46 * cos(2 * D)) * 6378.14, age = turn(lon - sun(d).lon), apart = acos(cos(age) * cos(lat));
		return { ...place(lon, lat, d), lon: turn(lon), lat, dist, age, lit: (1 - cos(apart)) / 2, name: phase(age) };
	}
	// age is how far the Moon's ahead of the Sun: 0 is new, 180 is full
	const phase = age => ['New moon', 'Waxing crescent', 'First quarter', 'Waxing gibbous', 'Full moon', 'Waning gibbous', 'Last quarter', 'Waning crescent'][age < 6 || age > 354 ? 0 : age < 84 ? 1 : age < 96 ? 2 : age < 174 ? 3 : age <= 186 ? 4 : age < 264 ? 5 : age <= 276 ? 6 : 7];

	const sidereal = (d, lon) => turn(280.46061837 + 360.98564736629 * d + lon);
	function seen({ ra, dec, dist }, d, { lat, lon }) {
		const hour = sidereal(d, lon) - ra; let alt = asin(sin(lat) * sin(dec) + cos(lat) * cos(dec) * cos(hour)); const az = turn(atan2(-sin(hour) * cos(dec), sin(dec) * cos(lat) - cos(dec) * sin(lat) * cos(hour)));
		if (dist > 1000) alt -= asin(6378.14 / dist) * cos(alt);  // the Moon's close enough that it matters where you stand
		return { alt, az };
	}
	// A star's place in 2000, moved to where it is now
	function star(ra, dec, d) { const T = d / 36525, m = 1.2812 * T, n = 0.5567 * T; return { ra: turn(ra + m + n * sin(ra) * tan(Math.max(-88, Math.min(88, dec)))), dec: dec + n * cos(ra) }; }

	// get(d) gives { ra, dec }. height is the altitude that counts as up: -0.833 for the Sun's edge, with bent light; -18 for true dark
	function crossings(get, start, where, height = -0.567, hours = 24) {
		const up = d => seen(get(d), d, where).alt - height, step = 1 / 144, all = { rise: null, set: null, top: null, high: -90, isUp: up(start) > 0 }; let before = up(start);
		for (let d = start + step; d <= start + hours / 24 + 1e-9; d += step) {
			const now = up(d); if ((before > 0) !== (now > 0)) { let a = d - step, b = d; for (let i = 0; i < 16; i++) { const mid = (a + b) / 2; if ((up(mid) > 0) === (before > 0)) a = mid; else b = mid; } const which = now > 0 ? 'rise' : 'set'; all[which] ??= b; }
			if (now + height > all.high) { all.high = now + height; all.top = d; } before = now;
		}
		return all;
	}
	// The next new moon, first quarter, full moon and last quarter, in the order they come
	function phases(d) {
		return [['New moon', 0], ['First quarter', 90], ['Full moon', 180], ['Last quarter', 270]].map(([name, age]) => { let at = d + turn(age - moon(d).age) / 12.19; for (let i = 0; i < 6; i++) at += half(age - moon(at).age) / 12.19; if (at < d) at += 29.53; for (let i = 0; i < 4; i++) at += half(age - moon(at).age) / 12.19; return { name, at }; }).sort((a, b) => a.at - b.at);
	}
	const separation = (a, b) => acos(sin(a.dec) * sin(b.dec) + cos(a.dec) * cos(b.dec) * cos(a.ra - b.ra));
	const POINTS = ['north', 'northeast', 'east', 'southeast', 'south', 'southwest', 'west', 'northwest'], point = az => POINTS[Math.round(turn(az) / 45) % 8];
	// Hours from sunrise to sunset, when the Sun's so far north of the equator
	const daylight = (lat, dec) => acos((sin(-0.833) - sin(lat) * sin(dec)) / (cos(lat) * cos(dec))) / 7.5;

	return { day, ms, turn, half, ORBITS, AU, around, sun, moon, planet, rings, phase, phases, sidereal, seen, star, crossings, separation, point, daylight, PLANETS: ['mercury', 'venus', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune'] };
})();
