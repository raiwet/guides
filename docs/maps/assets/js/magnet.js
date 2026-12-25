// Which way a compass points, anywhere, from the World Magnetic Model: a set of numbers that NOAA and the British Geological
// Survey work out every five years. This is WMM2025, good from 2025 to 2030. Nothing here touches the page.
// To update it: put the new model's numbers in ROWS (g, h, and how each changes in a year, in the file's own order), and START
const Magnet = (function () {
	const START = 2025, END = 2030, ROWS = [
		[-29351.8, 0, 12, 0], [-1410.8, 4545.4, 9.7, -21.5], [-2556.6, 0, -11.6, 0], [2951.1, -3133.6, -5.2, -27.7],
		[1649.3, -815.1, -8, -12.1], [1361, 0, -1.3, 0], [-2404.1, -56.6, -4.2, 4], [1243.8, 237.5, 0.4, -0.3],
		[453.6, -549.5, -15.6, -4.1], [895, 0, -1.6, 0], [799.5, 278.6, -2.4, -1.1], [55.7, -133.9, -6, 4.1],
		[-281.1, 212, 5.6, 1.6], [12.1, -375.6, -7, -4.4], [-233.2, 0, 0.6, 0], [368.9, 45.4, 1.4, -0.5],
		[187.2, 220.2, 0, 2.2], [-138.7, -122.9, 0.6, 0.4], [-142, 43, 2.2, 1.7], [20.9, 106.1, 0.9, 1.9],
		[64.4, 0, -0.2, 0], [63.8, -18.4, -0.4, 0.3], [76.9, 16.8, 0.9, -1.6], [-115.7, 48.8, 1.2, -0.4],
		[-40.9, -59.8, -0.9, 0.9], [14.9, 10.9, 0.3, 0.7], [-60.7, 72.7, 0.9, 0.9], [79.5, 0, -0, 0],
		[-77, -48.9, -0.1, 0.6], [-8.8, -14.4, -0.1, 0.5], [59.3, -1, 0.5, -0.8], [15.8, 23.4, -0.1, 0],
		[2.5, -7.4, -0.8, -1], [-11.1, -25.1, -0.8, 0.6], [14.2, -2.3, 0.8, -0.2], [23.2, 0, -0.1, 0],
		[10.8, 7.1, 0.2, -0.2], [-17.5, -12.6, 0, 0.5], [2, 11.4, 0.5, -0.4], [-21.7, -9.7, -0.1, 0.4],
		[16.9, 12.7, 0.3, -0.5], [15, 0.7, 0.2, -0.6], [-16.8, -5.2, -0, 0.3], [0.9, 3.9, 0.2, 0.2],
		[4.6, 0, -0, 0], [7.8, -24.8, -0.1, -0.3], [3, 12.2, 0.1, 0.3], [-0.2, 8.3, 0.3, -0.3],
		[-2.5, -3.3, -0.3, 0.3], [-13.1, -5.2, 0, 0.2], [2.4, 7.2, 0.3, -0.1], [8.6, -0.6, -0.1, -0.2],
		[-8.7, 0.8, 0.1, 0.4], [-12.9, 10, -0.1, 0.1], [-1.3, 0, 0.1, 0], [-6.4, 3.3, 0, 0],
		[0.2, 0, 0.1, -0], [2, 2.4, 0.1, -0.2], [-1, 5.3, -0, 0.1], [-0.6, -9.1, -0.3, -0.1],
		[-0.9, 0.4, 0, 0.1], [1.5, -4.2, -0.1, 0], [0.9, -3.8, -0.1, -0.1], [-2.7, 0.9, -0, 0.2],
		[-3.9, -9.1, -0, -0], [2.9, 0, 0, 0], [-1.5, 0, -0, -0], [-2.5, 2.9, 0, 0.1],
		[2.4, -0.6, 0, -0], [-0.6, 0.2, 0, 0.1], [-0.1, 0.5, -0.1, -0], [-0.6, -0.3, 0, -0],
		[-0.1, -1.2, -0, 0.1], [1.1, -1.7, -0.1, -0], [-1, -2.9, -0.1, 0], [-0.2, -1.8, -0.1, 0],
		[2.6, -2.3, -0.1, 0], [-2, 0, 0, 0], [-0.2, -1.3, 0, -0], [0.3, 0.7, -0, 0],
		[1.2, 1, -0, -0.1], [-1.3, -1.4, -0, 0.1], [0.6, -0, -0, -0], [0.6, 0.6, 0.1, -0],
		[0.5, -0.1, -0, -0], [-0.1, 0.8, 0, 0], [-0.4, 0.1, 0, -0], [-0.2, -1, -0.1, -0],
		[-1.3, 0.1, -0, 0], [-0.7, 0.2, -0.1, -0.1],
	];
	// lat and lon in degrees, high in km, when in years, such as 2026.5. declination is above zero for east. dip is down
	function at({ lat, lon, high = 0, when }) {
		const RADIAN = Math.PI / 180, a = 6378.137, f = 1 / 298.257223563, e2 = f * (2 - f), phi = lat * RADIAN, side = lon * RADIAN, years = when - START;
		const n = a / Math.sqrt(1 - e2 * Math.sin(phi) ** 2), p = (n + high) * Math.cos(phi), z = (n * (1 - e2) + high) * Math.sin(phi), r = Math.hypot(p, z), low = Math.asin(z / r), ct = Math.sin(low), st = Math.max(1e-10, Math.cos(low)), EARTH = 6371.2;
		// Schmidt's half-normalized functions, and how they change with angle from the pole
		const P = { '0,0': 1 }, D = { '0,0': 0 }; let x = 0, y = 0, down = 0, i = 0;
		for (let j = 1; j <= 12; j++) for (let m = 0; m <= j; m++) {
			const key = `${j},${m}`;
			if (j === m) { const k = j === 1 ? 1 : Math.sqrt((2 * j - 1) / (2 * j)), last = `${j - 1},${m - 1}`; P[key] = k * st * P[last]; D[key] = k * (st * D[last] + ct * P[last]); }
			else { const k = Math.sqrt(j * j - m * m), last = `${j - 1},${m}`, before = `${j - 2},${m}`, b = Math.sqrt((j - 1) ** 2 - m * m); P[key] = ((2 * j - 1) * ct * P[last] - b * (P[before] ?? 0)) / k; D[key] = ((2 * j - 1) * (ct * D[last] - st * P[last]) - b * (D[before] ?? 0)) / k; }
			const [g, h, dg, dh] = ROWS[i++], G = g + years * dg, H = h + years * dh, c = Math.cos(m * side), s = Math.sin(m * side), far = (EARTH / r) ** (j + 2);
			x += far * (G * c + H * s) * D[key]; y += far * m * (G * s - H * c) * P[key] / st; down -= far * (j + 1) * (G * c + H * s) * P[key];
		}
		const turn = phi - low, north = x * Math.cos(turn) + down * Math.sin(turn), deep = down * Math.cos(turn) - x * Math.sin(turn), flat = Math.hypot(north, y); return { declination: Math.atan2(y, north) / RADIAN, dip: Math.atan2(deep, flat) / RADIAN, flat };
	}
	return { START, END, at };
})();
