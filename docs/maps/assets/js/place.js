// The sums: where things are, how far apart, and what a map does to them. Degrees and metres. Nothing here touches the page.
const Place = (function () {
	const RADIAN = Math.PI / 180, A = 6378137, F = 1 / 298.257222101, E2 = F * (2 - F), K0 = 0.9996, FALSE = 500000, SOUTH = 10000000;  // GRS80, which NAD83 uses. WGS84's is the same to a tenth of a millimetre
	const N3 = F / (2 - F), RADIUS = A / (1 + N3) * (1 + N3 ** 2 / 4 + N3 ** 4 / 64), sum = list => list.reduce((a, b) => a + b, 0), around = angle => ((angle % 360) + 360) % 360;
	const ALPHA = [N3 / 2 - 2 * N3 ** 2 / 3 + 5 * N3 ** 3 / 16 + 41 * N3 ** 4 / 180, 13 * N3 ** 2 / 48 - 3 * N3 ** 3 / 5 + 557 * N3 ** 4 / 1440, 61 * N3 ** 3 / 240 - 103 * N3 ** 4 / 140, 49561 * N3 ** 4 / 161280], BETA = [N3 / 2 - 2 * N3 ** 2 / 3 + 37 * N3 ** 3 / 96 - N3 ** 4 / 360, N3 ** 2 / 48 + N3 ** 3 / 15 - 437 * N3 ** 4 / 1440, 17 * N3 ** 3 / 480 - 37 * N3 ** 4 / 840, 4397 * N3 ** 4 / 161280], DELTA = [2 * N3 - 2 * N3 ** 2 / 3 - 2 * N3 ** 3 + 116 * N3 ** 4 / 45, 7 * N3 ** 2 / 3 - 8 * N3 ** 3 / 5 - 227 * N3 ** 4 / 45, 56 * N3 ** 3 / 15 - 136 * N3 ** 4 / 35, 4279 * N3 ** 4 / 630];

	// ── Latitude, longitude and UTM (Krüger's series, good to under a millimetre in a zone) ──
	const zoneOf = lon => Math.min(60, Math.floor((lon + 180) / 6) + 1), middle = zone => zone * 6 - 183;
	function utm(lat, lon, zone = zoneOf(lon)) {
		const phi = lat * RADIAN, side = (lon - middle(zone)) * RADIAN, e = 2 * Math.sqrt(N3) / (1 + N3), t = Math.sinh(Math.atanh(Math.sin(phi)) - e * Math.atanh(e * Math.sin(phi))), xi = Math.atan2(t, Math.cos(side)), eta = Math.atanh(Math.sin(side) / Math.hypot(1, t));
		const p = 1 + sum(ALPHA.map((a, i) => 2 * (i + 1) * a * Math.cos(2 * (i + 1) * xi) * Math.cosh(2 * (i + 1) * eta))), q = sum(ALPHA.map((a, i) => 2 * (i + 1) * a * Math.sin(2 * (i + 1) * xi) * Math.sinh(2 * (i + 1) * eta)));
		const east = FALSE + K0 * RADIUS * (eta + sum(ALPHA.map((a, i) => a * Math.cos(2 * (i + 1) * xi) * Math.sinh(2 * (i + 1) * eta)))), north = (lat < 0 ? SOUTH : 0) + K0 * RADIUS * (xi + sum(ALPHA.map((a, i) => a * Math.sin(2 * (i + 1) * xi) * Math.cosh(2 * (i + 1) * eta))));
		const scale = K0 * RADIUS / A * Math.sqrt((1 + ((1 - N3) / (1 + N3) * Math.tan(phi)) ** 2) * (p * p + q * q) / (t * t + Math.cos(side) ** 2)), turn = Math.atan((q * Math.hypot(1, t) + p * t * Math.tan(side)) / (p * Math.hypot(1, t) - q * t * Math.tan(side))) / RADIAN;
		return { zone, east, north, scale, turn };   // turn is from true north to grid north, above zero for east
	}
	function back(east, north, zone, south = false) {
		const xi = (north - (south ? SOUTH : 0)) / (K0 * RADIUS), eta = (east - FALSE) / (K0 * RADIUS), x = xi - sum(BETA.map((b, i) => b * Math.sin(2 * (i + 1) * xi) * Math.cosh(2 * (i + 1) * eta))), y = eta - sum(BETA.map((b, i) => b * Math.cos(2 * (i + 1) * xi) * Math.sinh(2 * (i + 1) * eta))), chi = Math.asin(Math.sin(x) / Math.cosh(y));
		return { lat: (chi + sum(DELTA.map((d, i) => d * Math.sin(2 * (i + 1) * chi)))) / RADIAN, lon: middle(zone) + Math.atan2(Math.sinh(y), Math.cos(x)) / RADIAN };
	}
	// Along the ground, over the bulge of the earth (Vincenty). bearing is the way you set out, from true north
	function apart(a, b) {
		const B = A * (1 - F), L = (b.lon - a.lon) * RADIAN, u1 = Math.atan((1 - F) * Math.tan(a.lat * RADIAN)), u2 = Math.atan((1 - F) * Math.tan(b.lat * RADIAN)), [s1, c1, s2, c2] = [Math.sin(u1), Math.cos(u1), Math.sin(u2), Math.cos(u2)];
		if (Math.abs(a.lat - b.lat) < 1e-12 && Math.abs(L) < 1e-14) return { far: 0, bearing: 0 };
		let l = L, sinS, cosS, S, sinA, c2A, cM; for (let i = 0; i < 200; i++) { const sl = Math.sin(l), cl = Math.cos(l); sinS = Math.hypot(c2 * sl, c1 * s2 - s1 * c2 * cl); cosS = s1 * s2 + c1 * c2 * cl; S = Math.atan2(sinS, cosS); sinA = c1 * c2 * sl / sinS; c2A = 1 - sinA * sinA; cM = c2A < 1e-12 ? 0 : cosS - 2 * s1 * s2 / c2A; const C = F / 16 * c2A * (4 + F * (4 - 3 * c2A)), last = l; l = L + (1 - C) * F * sinA * (S + C * sinS * (cM + C * cosS * (2 * cM * cM - 1))); if (Math.abs(l - last) < 1e-12) break; }
		const uu = c2A * (A * A - B * B) / (B * B), P = 1 + uu / 16384 * (4096 + uu * (-768 + uu * (320 - 175 * uu))), Q = uu / 1024 * (256 + uu * (-128 + uu * (74 - 47 * uu))), d = Q * sinS * (cM + Q / 4 * (cosS * (2 * cM * cM - 1) - Q / 6 * cM * (4 * sinS * sinS - 3) * (4 * cM * cM - 3)));
		return { far: B * P * (S - d), bearing: around(Math.atan2(c2 * Math.sin(l), c1 * s2 - s1 * c2 * Math.cos(l)) / RADIAN) };
	}
	// How long a degree is, in metres, at a latitude
	const degree = lat => { const w = Math.sqrt(1 - E2 * Math.sin(lat * RADIAN) ** 2); return { east: A * Math.cos(lat * RADIAN) / w * RADIAN, north: A * (1 - E2) / w ** 3 * RADIAN }; };
	const split = value => { const all = Math.round(Math.abs(value) * 36000), degrees = Math.floor(all / 36000), minutes = Math.floor(all % 36000 / 600), seconds = all % 600 / 10; return { degrees, minutes, seconds }; }, join = ({ degrees, minutes = 0, seconds = 0 }) => degrees + minutes / 60 + seconds / 3600;

	// ── Grids over the land ──
	// The number of a square in rows that go back and forth, starting at the southeast. row counts north, and col counts west
	const snake = (row, col, wide) => row * wide + (row % 2 ? wide - 1 - col : col) + 1, unsnake = (number, wide) => { const row = Math.floor((number - 1) / wide), left = (number - 1) % wide; return { row, col: row % 2 ? wide - 1 - left : left }; };
	// The National Topographic System's map sheet, south of 68° north
	function sheet(lat, lon) { const west = -lon; if (!(lat >= 40 && lat < 68 && west > 48 && west < 144)) return null; const up = lat - 40, over = west - 48, letter = 'ABCDEFGHIJKLMNOP'[snake(Math.floor(up % 4), Math.floor(over % 8 / 2), 4) - 1]; return { big: `${Math.floor(over / 8)}${Math.floor(up / 4)}`, letter, small: snake(Math.floor(up % 1 * 4), Math.floor(over % 2 * 2), 4) }; }
	// A legal subdivision in a township. east and north are from the township's southeast corner, west and north, with the road allowances of the third system of survey
	const MILE = 1609.344, ROAD = 20.1168;
	function legal(section, lsd) { const big = unsnake(section, 6), little = unsnake(lsd, 4), west = big.col * (MILE + ROAD) + (little.col + 0.5) * MILE / 4, north = big.row * MILE + Math.floor(big.row / 2) * ROAD + (little.row + 0.5) * MILE / 4; return { ...big, little, west, north, quarter: `${little.row < 2 ? 'S' : 'N'}${little.col < 2 ? 'E' : 'W'}` }; }

	// ── Measuring ──
	const area = points => Math.abs(sum(points.map(([x, y], i) => { const [a, b] = points[(i + 1) % points.length]; return x * b - a * y; }))) / 2, edge = points => sum(points.map(([x, y], i) => { const [a, b] = points[(i + 1) % points.length]; return Math.hypot(a - x, b - y); }));
	// Does the outline cross itself?
	const crossed = points => { const side = ([a, b], [c, d], [e, f]) => Math.sign((c - a) * (f - b) - (d - b) * (e - a)), n = points.length; for (let i = 0; i < n; i++) for (let j = i + 2; j < n; j++) { if (i === 0 && j === n - 1) continue; const [p, q, r, s] = [points[i], points[i + 1], points[j], points[(j + 1) % n]]; if (side(p, q, r) !== side(p, q, s) && side(r, s, p) !== side(r, s, q)) return true; } return false; };
	const within = ([x, y], points) => { let inside = false; for (let i = 0, j = points.length - 1; i < points.length; j = i++) { const [a, b] = points[i], [c, d] = points[j]; if ((b > y) !== (d > y) && x < (c - a) * (y - b) / (d - b) + a) inside = !inside; } return inside; };
	const toLine = ([x, y], [a, b], [c, d]) => { const long = (c - a) ** 2 + (d - b) ** 2, part = long ? Math.min(1, Math.max(0, ((x - a) * (c - a) + (y - b) * (d - b)) / long)) : 0; return Math.hypot(x - a - part * (c - a), y - b - part * (d - b)); };
	// Lining up a scanned map: least squares, for east = a·x + b·y + c, and the same for north. points: [[x, y, east, north]]
	function lineUp(points) {
		const n = points.length, mean = i => sum(points.map(point => point[i])) / n, [mx, my, me, mn] = [0, 1, 2, 3].map(mean), S = (i, j, a, b) => sum(points.map(point => (point[i] - a) * (point[j] - b))), xx = S(0, 0, mx, mx), xy = S(0, 1, mx, my), yy = S(1, 1, my, my), det = xx * yy - xy * xy; if (n < 3 || Math.abs(det) < 1e-9 * (xx + yy) ** 2) return null;
		const solve = (i, m) => { const x = S(0, i, mx, m), y = S(1, i, my, m), a = (x * yy - y * xy) / det, b = (y * xx - x * xy) / det; return [a, b, m - a * mx - b * my]; }, east = solve(2, me), north = solve(3, mn), at = (x, y) => [east[0] * x + east[1] * y + east[2], north[0] * x + north[1] * y + north[2]], off = points.map(([x, y, e, f]) => { const [a, b] = at(x, y); return Math.hypot(a - e, b - f); });
		return { east, north, at, off, whole: Math.sqrt(sum(off.map(value => value * value)) / n), wide: Math.hypot(east[0], north[0]), tall: Math.hypot(east[1], north[1]) };
	}

	// Which point's most likely wrong: the one that the rest agree best without. A bad corner pushes its error onto the others, so the
	// biggest miss isn't always the culprit. Needs five or more. sure is false if leaving out another one does as well
	const culprit = points => { if (points.length < 5) return null; const all = points.map((_, i) => ({ at: i, whole: lineUp(points.filter((_, j) => j !== i))?.whole ?? Infinity })).sort((a, b) => a.whole - b.whole); return { ...all[0], sure: all[1].whole > all[0].whole * 2 + 1e-6 }; };

	// ── Pictures made of squares ──
	// Heights in a grid, row 0 at the north. size is how wide a cell is. Horn's way, from the eight around it
	function lean(grid, row, col, size) { const h = (a, b) => grid[Math.min(grid.length - 1, Math.max(0, row + a))][Math.min(grid[0].length - 1, Math.max(0, col + b))], x = (h(-1, 1) + 2 * h(0, 1) + h(1, 1) - h(-1, -1) - 2 * h(0, -1) - h(1, -1)) / (8 * size), y = (h(-1, -1) + 2 * h(-1, 0) + h(-1, 1) - h(1, -1) - 2 * h(1, 0) - h(1, 1)) / (8 * size); return { x, y, slope: Math.atan(Math.hypot(x, y)) / RADIAN, faces: around(Math.atan2(-x, -y) / RADIAN) }; }
	const shade = ({ x, y }, sun, high = 45) => { const s = sun * RADIAN, h = high * RADIAN, light = (-x * Math.sin(s) * Math.cos(h) - y * Math.cos(s) * Math.cos(h) + Math.sin(h)) / Math.hypot(x, y, 1); return Math.max(0, light); };
	// Filling in between: each known spot counts for less the farther it is. spots: [[x, y, value]]
	const between = (spots, x, y, power = 2) => { let top = 0, bottom = 0; for (const [a, b, value] of spots) { const far = Math.hypot(a - x, b - y); if (far < 1e-9) return value; const weight = far ** -power; top += weight * value; bottom += weight; } return top / bottom; }, nearest = (spots, x, y) => spots.reduce((best, spot) => Math.hypot(spot[0] - x, spot[1] - y) < Math.hypot(best[0] - x, best[1] - y) ? spot : best)[2];

	// ── Splitting numbers into classes ── Each gives the top of every class
	const even = (values, many) => { const low = Math.min(...values), high = Math.max(...values); return Array.from({ length: many }, (_, i) => low + (high - low) * (i + 1) / many); }, equal = (values, many) => { const all = [...values].sort((a, b) => a - b); return Array.from({ length: many }, (_, i) => all[Math.max(0, Math.ceil(all.length * (i + 1) / many) - 1)]); };
	// Jenks: the split where values are closest to the middle of their own class
	function natural(values, many) {
		const all = [...values].sort((a, b) => a - b), n = all.length, plus = [0], square = [0]; all.forEach((value, i) => { plus.push(plus[i] + value); square.push(square[i] + value * value); }); const cost = (i, j) => square[j] - square[i] - (plus[j] - plus[i]) ** 2 / (j - i);
		let best = Array.from({ length: n + 1 }, (_, j) => j ? cost(0, j) : 0); const cuts = []; for (let k = 1; k < many; k++) { const next = Array(n + 1).fill(Infinity), from = Array(n + 1).fill(0); for (let j = k + 1; j <= n; j++) for (let i = k; i < j; i++) { const now = best[i] + cost(i, j); if (now < next[j] - 1e-12) { next[j] = now; from[j] = i; } } cuts.push(from); best = next; }
		const ends = [n]; for (let k = cuts.length - 1; k >= 0; k--) ends.unshift(cuts[k][ends[0]]); return ends.map(end => all[end - 1]);
	}
	const classOf = (value, tops) => { const i = tops.findIndex(top => value <= top + 1e-9); return i < 0 ? tops.length - 1 : i; };
	return { sum, around, zoneOf, middle, utm, back, apart, degree, split, join, snake, unsnake, sheet, legal, MILE, ROAD, area, edge, crossed, within, toLine, lineUp, culprit, lean, shade, between, nearest, even, equal, natural, classOf };
})();
