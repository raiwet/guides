// More sums about the earth, for this guide only. The ones for coordinates, datums and heights are in the shared geodesy.js.
// Nothing here touches the page.
const Earth = (function () {
	const { RADIAN, cube, degree } = Geodesy, LIGHT = 299792458, MEAN = 6371000;
	// Gravity on the GRS80 ellipsoid (Somigliana's formula), and above it, in m/s². Heights in m. 1 mGal is 0.00001 m/s²
	const normal = lat => { const s = Math.sin(lat * RADIAN) ** 2; return 9.7803267715 * (1 + 0.001931851353 * s) / Math.sqrt(1 - 0.0066943800229 * s); };
	const gravity = (lat, high = 0) => { const s = Math.sin(lat * RADIAN) ** 2, a = 6378137; return normal(lat) * (1 - 2 / a * (1 + 0.00335281068118 + 0.00344978600308 - 2 * 0.00335281068118 * s) * high + 3 * high * high / (a * a)); };
	// What a measured gravity leaves over, in mGal, with air or with rock (density in kg/m³) between you and sea level
	const anomaly = ({ lat, high, measured, density = 2670 }) => { const air = measured - gravity(lat, high) * 1e5; return { air, rock: air - 2 * Math.PI * 6.6743e-11 * density * high * 1e5 }; };
	// How far you can see from a height, in m, and how much of something is hidden. Air bends light down a little, as if the earth were larger
	const BENT = MEAN / (1 - 0.13), horizon = high => Math.sqrt(2 * BENT * high + high * high), hidden = (high, far) => { const left = far - horizon(high); return left <= 0 ? 0 : Math.hypot(BENT, left) - BENT; };
	const drop = far => far * far / (2 * MEAN);  // how far a level line falls below a straight one
	// A plate's movement at a place, in mm a year. turn is its rotation (facts.js)
	function plate(lat, lon, turn) {
		const [x, y, z] = cube(lat, lon, 0), [a, b, c] = turn.map(one => one / 1000 / 3600 * RADIAN), [vx, vy, vz] = [b * z - c * y, c * x - a * z, a * y - b * x], [p, l] = [lat * RADIAN, lon * RADIAN];
		const east = (-Math.sin(l) * vx + Math.cos(l) * vy) * 1000, north = (-Math.sin(p) * Math.cos(l) * vx - Math.sin(p) * Math.sin(l) * vy + Math.cos(p) * vz) * 1000; return { east, north, speed: Math.hypot(east, north), toward: (Math.atan2(east, north) / RADIAN + 360) % 360 };
	}
	// A GPS satellite's clock against one on the ground, in millionths of a second a day: gravity speeds it up, and motion slows it down
	const GM = 3.986004418e14, ORBIT = 26561750, clock = { gravity: GM / LIGHT ** 2 * (1 / 6378137 - 1 / ORBIT) * 86400 * 1e6, motion: -(GM / ORBIT) / (2 * LIGHT ** 2) * 86400 * 1e6 };
	const fromMiddle = ({ lat, lon, high }) => Math.hypot(...cube(lat, lon, high));  // m from the earth's centre
	const overChord = (a, b) => { const [p, q] = [a, b].map(one => cube(one.lat, one.lon, one.high ?? 0)); return Math.hypot(...p.map((one, i) => one - q[i])); };
	// Points along a great circle, for drawing. Between places that aren't opposite each other
	function along(a, b, steps = 40) { const v = ({ lat, lon }) => [Math.cos(lat * RADIAN) * Math.cos(lon * RADIAN), Math.cos(lat * RADIAN) * Math.sin(lon * RADIAN), Math.sin(lat * RADIAN)], [p, q] = [v(a), v(b)], angle = Math.acos(Math.min(1, Math.max(-1, p.reduce((sum, one, i) => sum + one * q[i], 0)))); if (angle < 1e-9) return [a, b]; return Array.from({ length: steps + 1 }, (_, i) => { const [m, n] = [Math.sin((1 - i / steps) * angle), Math.sin(i / steps * angle)], [x, y, z] = p.map((one, j) => (one * m + q[j] * n) / Math.sin(angle)); return { lat: Math.atan2(z, Math.hypot(x, y)) / RADIAN, lon: Math.atan2(y, x) / RADIAN }; }); }
	// Where the pole is, in m, t years along: a yearly loop and a 433-day loop that add up and cancel. A sketch, with typical sizes
	const pole = t => { const a = 2 * Math.PI * t, b = 2 * Math.PI * t * 365.25 / 433; return { x: 2.8 * Math.cos(a) + 4.6 * Math.cos(b), y: 2.8 * Math.sin(a) + 4.6 * Math.sin(b) }; };
	return { LIGHT, normal, gravity, anomaly, horizon, hidden, drop, plate, clock, fromMiddle, overChord, along, pole };
})();
