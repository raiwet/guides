// The sums: UTM and other grids on any ellipsoid, MGRS, datums, heights, and reading whatever coordinate is typed.
// Degrees and metres. Nothing here touches the page. Needs canada.js, which has the geoid and NAD27 shifts.
const Geodesy = (function () {
	const RADIAN = Math.PI / 180, sum = list => list.reduce((a, b) => a + b, 0);

	// ── Ellipsoids: a is the radius at the equator, and f is how flat it is ──
	const ELLIPSOIDS = {
		grs80: { name: 'GRS80', year: 1980, a: 6378137, f: 1 / 298.257222101, use: 'NAD83, ETRS89 and ITRF' },
		wgs84: { name: 'WGS84', year: 1984, a: 6378137, f: 1 / 298.257223563, use: 'GPS' },
		clarke: { name: 'Clarke 1866', year: 1866, a: 6378206.4, f: 1 - 6356583.8 / 6378206.4, use: 'NAD27' },
		bessel: { name: 'Bessel', year: 1841, a: 6377397.155, f: 1 / 299.1528128, use: 'Old maps of Germany, Japan and Indonesia' },
		airy: { name: 'Airy', year: 1830, a: 6377563.396, f: 1 - 6356256.909 / 6377563.396, use: 'Britain’s national grid' },
		everest: { name: 'Everest', year: 1830, a: 6377276.345, f: 1 / 300.8017, use: 'Old maps of India' },
		international: { name: 'International (Hayford)', year: 1924, a: 6378388, f: 1 / 297, use: 'ED50, and older maps of Europe and South America' },
	};
	const shape = id => { const { a, f } = ELLIPSOIDS[id]; return { a, f, e2: f * (2 - f), b: a * (1 - f) }; };
	// The two ways the earth curves at a latitude: along a meridian, and across it
	const radii = (lat, id = 'grs80') => { const { a, e2 } = shape(id), w = 1 - e2 * Math.sin(lat * RADIAN) ** 2, along = a * (1 - e2) / w ** 1.5, across = a / Math.sqrt(w); return { along, across, mean: Math.sqrt(along * across) }; };
	const degree = (lat, id) => { const { along, across } = radii(lat, id); return { north: along * RADIAN, east: across * Math.cos(lat * RADIAN) * RADIAN }; };
	const fromCentre = (lat, id = 'grs80') => Math.atan((1 - shape(id).e2) * Math.tan(lat * RADIAN)) / RADIAN;  // geocentric latitude

	// ── Transverse Mercator, for UTM and its relatives (Krüger's series) ──
	const series = n => ({
		alpha: [n / 2 - 2 * n ** 2 / 3 + 5 * n ** 3 / 16 + 41 * n ** 4 / 180, 13 * n ** 2 / 48 - 3 * n ** 3 / 5 + 557 * n ** 4 / 1440, 61 * n ** 3 / 240 - 103 * n ** 4 / 140, 49561 * n ** 4 / 161280],
		beta: [n / 2 - 2 * n ** 2 / 3 + 37 * n ** 3 / 96 - n ** 4 / 360, n ** 2 / 48 + n ** 3 / 15 - 437 * n ** 4 / 1440, 17 * n ** 3 / 480 - 37 * n ** 4 / 840, 4397 * n ** 4 / 161280],
		delta: [2 * n - 2 * n ** 2 / 3 - 2 * n ** 3 + 116 * n ** 4 / 45, 7 * n ** 2 / 3 - 8 * n ** 3 / 5 - 227 * n ** 4 / 45, 56 * n ** 3 / 15 - 136 * n ** 4 / 35, 4279 * n ** 4 / 630],
	});
	const UTM = { scale: 0.9996, east: 500000, north: 0, ellipsoid: 'grs80' }, curve = id => { const { a, f } = shape(id), n = f / (2 - f); return { a, n, radius: a / (1 + n) * (1 + n ** 2 / 4 + n ** 4 / 64), ...series(n) }; };
	function onto(lat, lon, grid) {
		const { middle, scale: k, east: fe, north: fn, ellipsoid } = { ...UTM, ...grid }, { a, n, radius, alpha } = curve(ellipsoid), phi = lat * RADIAN, side = (((lon - middle + 540) % 360) - 180) * RADIAN, e = 2 * Math.sqrt(n) / (1 + n), t = Math.sinh(Math.atanh(Math.sin(phi)) - e * Math.atanh(e * Math.sin(phi))), xi = Math.atan2(t, Math.cos(side)), eta = Math.atanh(Math.sin(side) / Math.hypot(1, t));
		const p = 1 + sum(alpha.map((one, i) => 2 * (i + 1) * one * Math.cos(2 * (i + 1) * xi) * Math.cosh(2 * (i + 1) * eta))), q = sum(alpha.map((one, i) => 2 * (i + 1) * one * Math.sin(2 * (i + 1) * xi) * Math.sinh(2 * (i + 1) * eta)));
		return {
			east: fe + k * radius * (eta + sum(alpha.map((one, i) => one * Math.cos(2 * (i + 1) * xi) * Math.sinh(2 * (i + 1) * eta)))), north: fn + k * radius * (xi + sum(alpha.map((one, i) => one * Math.sin(2 * (i + 1) * xi) * Math.cosh(2 * (i + 1) * eta)))),
			scale: k * radius / a * Math.sqrt((1 + ((1 - n) / (1 + n) * Math.tan(phi)) ** 2) * (p * p + q * q) / (t * t + Math.cos(side) ** 2)),
			turn: Math.atan((q * Math.hypot(1, t) + p * t * Math.tan(side)) / (p * Math.hypot(1, t) - q * t * Math.tan(side))) / RADIAN,  // grid north from true north, above zero for east
		};
	}
	function off(east, north, grid) {
		const { middle, scale: k, east: fe, north: fn, ellipsoid } = { ...UTM, ...grid }, { radius, beta, delta } = curve(ellipsoid), xi = (north - fn) / (k * radius), eta = (east - fe) / (k * radius), x = xi - sum(beta.map((one, i) => one * Math.sin(2 * (i + 1) * xi) * Math.cosh(2 * (i + 1) * eta))), y = eta - sum(beta.map((one, i) => one * Math.cos(2 * (i + 1) * xi) * Math.sinh(2 * (i + 1) * eta))), chi = Math.asin(Math.sin(x) / Math.cosh(y));
		return { lat: (chi + sum(delta.map((one, i) => one * Math.sin(2 * (i + 1) * chi)))) / RADIAN, lon: ((middle + Math.atan2(Math.sinh(y), Math.cos(x)) / RADIAN + 540) % 360) - 180 };
	}

	// ── UTM: zones, bands and the two exceptions ──
	const BANDS = 'CDEFGHJKLMNPQRSTUVWX', SOUTH = 10000000, middleOf = zone => zone * 6 - 183, bandOf = lat => lat < -80 || lat > 84 ? null : BANDS[Math.min(19, Math.floor((lat + 80) / 8))], plainZone = lon => Math.floor((((lon + 180) % 360) + 360) % 360 / 6) + 1;
	function zoneOf(lat, lon) {
		if (lat >= 56 && lat < 64 && lon >= 3 && lon < 12) return 32;  // southwest Norway
		if (lat >= 72 && lat <= 84 && lon >= 0 && lon < 42) return lon < 9 ? 31 : lon < 21 ? 33 : lon < 33 ? 35 : 37;  // Svalbard
		return plainZone(lon);
	}
	const utm = (lat, lon, { zone = zoneOf(lat, lon), ellipsoid = 'grs80' } = {}) => ({ zone, band: bandOf(lat), south: lat < 0, ...onto(lat, lon, { middle: middleOf(zone), north: lat < 0 ? SOUTH : 0, ellipsoid }) });
	const unUtm = (east, north, zone, { south = false, ellipsoid = 'grs80' } = {}) => off(east, north, { middle: middleOf(zone), north: south ? SOUTH : 0, ellipsoid });

	// ── MGRS: two letters for a 100 km square, then the rest ──
	const COLUMNS = ['ABCDEFGH', 'JKLMNPQR', 'STUVWXYZ'], ROWS = 'ABCDEFGHJKLMNPQRSTUV', lettersOf = (zone, east, north) => COLUMNS[(zone - 1) % 3][Math.floor(east / 100000) - 1] + ROWS[(Math.floor(north / 100000) + (zone % 2 ? 0 : 5)) % 20];
	function mgrs(lat, lon, digits = 5, ellipsoid) { const { zone, band, ...at } = utm(lat, lon, { ellipsoid }), [east, north] = [at.east + 1e-5, at.north + 1e-5]; if (!band) return null; const cut = value => String(Math.floor(value % 100000)).padStart(5, '0').slice(0, digits); return `${zone}${band} ${lettersOf(zone, east, north)}${digits ? ` ${cut(east)} ${cut(north)}` : ''}`; }
	function unMgrs(text, ellipsoid = 'grs80') {
		const [, number, band, column, row, rest = ''] = text.toUpperCase().replace(/[\s,-]/g, '').match(/^(\d{1,2})([C-HJ-NP-X])([A-HJ-NP-Z])([A-HJ-NP-V])(\d*)$/) ?? [], zone = Number(number); if (!number || zone < 1 || zone > 60) return null;
		if (rest.length % 2 || rest.length > 10) return { wrong: 'An MGRS reference needs an even number of digits at the end: half for east, and half for north.' };
		const at = COLUMNS[(zone - 1) % 3].indexOf(column); if (at < 0) return { wrong: `Zone ${zone} has no square that starts with ${column}. Its squares start with ${COLUMNS[(zone - 1) % 3][0]} to ${COLUMNS[(zone - 1) % 3].at(-1)}.` };
		const digits = rest.length / 2, size = 10 ** (5 - digits), south = band < 'N', low = (BANDS.indexOf(band) * 8 - 80), east = (at + 1) * 100000 + Number(rest.slice(0, digits) || 0) * size + size / 2, start = (ROWS.indexOf(row) + 20 - (zone % 2 ? 0 : 5)) % 20 * 100000 + Number(rest.slice(digits) || 0) * size + size / 2;
		// Rows repeat every 2,000 km, so the band says which one
		for (let north = start; north < SOUTH; north += 2000000) { const spot = unUtm(east, north, zone, { south, ellipsoid }); if (spot.lat > low - 1 && spot.lat < low + (band === 'X' ? 12 : 8) + 1) return { zone, band, south, east, north, size, ...spot }; }
		return { wrong: `There’s no square ${column}${row} in zone ${zone}, band ${band}. Check the letters.` };
	}

	// ── Datums ──
	const cube = (lat, lon, high, id = 'grs80') => { const { e2 } = shape(id), n = radii(lat, id).across, [p, l] = [lat * RADIAN, lon * RADIAN]; return [(n + high) * Math.cos(p) * Math.cos(l), (n + high) * Math.cos(p) * Math.sin(l), (n * (1 - e2) + high) * Math.sin(p)]; };
	function uncube([x, y, z], id = 'grs80') { const { e2 } = shape(id), flat = Math.hypot(x, y); let lat = Math.atan2(z, flat * (1 - e2)), high = 0; for (let i = 0; i < 8; i++) { const n = radii(lat / RADIAN, id).across; high = flat * Math.cos(lat) + z * Math.sin(lat) - n * (1 - e2 * Math.sin(lat) ** 2); lat = Math.atan2(z, flat * (1 - e2 * n / (n + high))); } return { lat: lat / RADIAN, lon: Math.atan2(y, x) / RADIAN, high }; }
	// NAD83(CSRS) to ITRF2020 in a given year: Natural Resources Canada's numbers (EPSG 10415), which go the other way. Turns are in thousandths of a second
	const MOVE = { shift: [1.0039, -1.90961, -0.54117], turn: [-26.78138, 0.42027, -10.93206], size: -0.05109, shiftRate: [0.00079, -0.0007, -0.00124], turnRate: [-0.06667, 0.75744, 0.05133], sizeRate: -0.07201, start: 2010 };
	function toITRF(lat, lon, high, year) {
		const t = year - MOVE.start, d = MOVE.shift.map((one, i) => one + t * MOVE.shiftRate[i]), [a, b, c] = MOVE.turn.map((one, i) => (one + t * MOVE.turnRate[i]) / 1000 / 3600 * RADIAN), s = 1 + (MOVE.size + t * MOVE.sizeRate) * 1e-9, [x, y, z] = cube(lat, lon, high).map((one, i) => (one - d[i]) / s);
		return uncube([x + c * y - b * z, -c * x + y + a * z, b * x - a * y + z]);
	}
	// How far, in metres north, east and up, one place is from another close by
	const moved = (from, to) => { const { north, east } = degree(from.lat); return { north: (to.lat - from.lat) * north, east: (to.lon - from.lon) * east, up: (to.high ?? 0) - (from.high ?? 0) }; };

	// Canada's tables, filled in between
	const TABLES = Object.fromEntries(['GEOID', 'NORTH', 'EAST'].map(name => [name, Canada[name].split(';').map(row => row.split(',').map(value => value === '' ? null : Number(value)))]));
	function look(name, lat, lon) { const row = lat - Canada.south, col = lon - Canada.west, rows = TABLES[name], i = Math.floor(row), j = Math.floor(col), a = row - i, b = col - j, corners = [rows[i]?.[j], rows[i]?.[j + 1], rows[i + 1]?.[j], rows[i + 1]?.[j + 1]]; if (corners.some(one => one === null || one === undefined)) return null; const [p, q, s, t] = corners; return (p * (1 - b) + q * b) * (1 - a) + (s * (1 - b) + t * b) * a; }
	const geoid = (lat, lon) => { const value = look('GEOID', lat, lon); return value === null ? null : value / 10; };
	const fromNAD27 = ({ lat, lon }) => { const [north, east] = [look('NORTH', lat, lon), look('EAST', lat, lon)]; return north === null || east === null ? null : { lat: lat + north / 360000, lon: lon + east / 360000 }; };
	const toNAD27 = ({ lat, lon }) => { let at = { lat, lon }; for (let i = 0; i < 4; i++) { const there = fromNAD27(at); if (!there) return null; at = { lat: at.lat + lat - there.lat, lon: at.lon + lon - there.lon }; } return at; };

	// ── Other grids used in Canada ──
	function lambert(lat, lon, { first, second, from, middle }) { const { a, e2 } = shape('grs80'), e = Math.sqrt(e2), m = at => Math.cos(at * RADIAN) / Math.sqrt(1 - e2 * Math.sin(at * RADIAN) ** 2), t = at => { const s = Math.sin(at * RADIAN); return Math.tan(Math.PI / 4 - at * RADIAN / 2) / ((1 - e * s) / (1 + e * s)) ** (e / 2); }, n = Math.log(m(first) / m(second)) / Math.log(t(first) / t(second)), F = m(first) / (n * t(first) ** n), r = at => a * F * t(at) ** n, turn = n * (lon - middle) * RADIAN; return { east: r(lat) * Math.sin(turn), north: r(from) - r(lat) * Math.cos(turn), scale: r(lat) * n / (a * m(lat)), turn: -turn / RADIAN }; }
	const webMercator = (lat, lon) => ({ east: 6378137 * lon * RADIAN, north: 6378137 * Math.log(Math.tan(Math.PI / 4 + lat * RADIAN / 2)), scale: 1 / Math.cos(lat * RADIAN) });
	const CANADA = { first: 49, second: 77, from: 49, middle: -95 };
	function grids(lat, lon) {
		const made = [['UTM', utm(lat, lon), one => `Zone ${one.zone}`]];
		if (lat >= 48.9 && lat <= 60.1 && lon >= -120.1 && lon <= -109.9) { made.push(['Alberta 10TM', onto(lat, lon, { middle: -115, scale: 0.9992 }), () => 'The whole province']); const middle = -Math.round(-lon / 3) * 3; made.push(['Alberta 3TM', onto(lat, lon, { middle: Math.max(-120, Math.min(-111, middle)), scale: 0.9999, east: 0 }), () => `From ${Math.max(111, Math.min(120, -middle))}° west`]); }
		if (lat >= 41.5 && lat <= 63 && lon >= -81 && lon <= -57) { const zone = Math.max(3, Math.min(10, Math.floor((-lon - 57) / 3 + 3))), middle = zone === 10 ? -79.5 : -(58.5 + (zone - 3) * 3); made.push(['MTM', onto(lat, lon, { middle, scale: 0.9999, east: 304800 }), () => `Zone ${zone}`]); }
		if (lat >= 40 && lat <= 86 && lon >= -142 && lon <= -48) made.push(['Canada Atlas Lambert', lambert(lat, lon, CANADA), () => 'The whole country']);
		made.push(['Web Mercator', webMercator(lat, lon), () => 'The whole world']);
		return made.map(([name, one, part]) => ({ name, part: part(one), east: one.east, north: one.north, scale: one.scale }));
	}

	// ── Distances ──
	// What to multiply a distance on the ground by, to get one on the grid. high is above the ellipsoid
	const factors = (lat, lon, high, zone) => { const { scale } = utm(lat, lon, { zone }), { mean } = radii(lat), level = mean / (mean + high); return { scale, level, both: scale * level }; };
	const parts = (a, b) => { const e = b.east - a.east, n = b.north - a.north; return { far: Math.hypot(e, n), bearing: (Math.atan2(e, n) / RADIAN + 360) % 360, e, n }; };

	// ── Reading whatever's typed ──
	// Gives { kind: 'utm', 'mgrs' or 'degrees', lat, lon, … } or { wrong }. notes are things that were odd
	function read(words, ellipsoid = 'grs80') {
		const text = String(words).trim().toUpperCase().replace(/[−–—]/g, '-').replace(/(\d),(?=\d{3}(\D|$))/g, '$1').replace(/’|′/g, "'").replace(/”|″|''/g, '"'), notes = []; if (!text) return { wrong: 'Type a coordinate.' };
		const square = unMgrs(text, ellipsoid); if (square) return square.wrong ? square : { kind: 'mgrs', notes, ...square };
		// Degrees: two numbers, or sets of degrees, minutes and seconds. In “N 50 W 104”, the W goes with the second
		const angle = /([NSEW])?\s*(-?\d{1,3}(?:\.\d+)?)\s*(?:°|DEG|(?=\s+\d{1,2}(?:\.\d+)?\s*'))\s*(?:(\d{1,2}(?:\.\d+)?)\s*')?\s*(?:(\d{1,2}(?:\.\d+)?)\s*")?\s*([NSEW])?/g, plain = text.match(/^([NSEW])?\s*(-?\d{1,3}(?:\.\d+)?)\s*°?\s*([NSEW])?[\s,;]+([NSEW])?\s*(-?\d{1,3}(?:\.\d+)?)\s*°?\s*([NSEW])?$/), found = plain ? (both => [[, plain[1], plain[2], , , both ? undefined : plain[3]], [, both ? plain[3] : plain[4], plain[5], , , plain[6]]])(plain[1] && plain[3]) : [...text.matchAll(angle)];
		if (found.length === 2) {
			const [one, two] = found.map(([, before, d, m = 0, s = 0, after]) => ({ letter: before ?? after, value: Math.sign(Number(d) || 1) * (Math.abs(Number(d)) + Number(m) / 60 + Number(s) / 3600) * (/[SW]/.test(before ?? after ?? '') && Number(d) > 0 ? -1 : 1) })); let [lat, lon] = [one.value, two.value]; if (/[EW]/.test(one.letter ?? '') || /[NS]/.test(two.letter ?? '') || Math.abs(lat) > 90) [lat, lon] = [lon, lat];
			if (Math.abs(lat) > 90 || Math.abs(lon) > 180) return { wrong: 'Latitude goes up to 90, and longitude up to 180.' }; if (lat > 41 && lat < 84 && lon > 50 && lon < 142 && !one.letter && !two.letter) notes.push('The longitude has no minus sign, so this is in Asia. Anywhere in Canada is below zero.'); return { kind: 'degrees', lat, lon, notes };
		}
		// UTM: a zone, and two big numbers
		const named = text.match(/\bZ(?:ONE)?\.?\s*(\d{1,2})\s*([A-Z])?\b/) ?? text.match(/(?:^|[\s,;(])(\d{1,2})\s*([C-HJ-NP-X])(?=[\s,;)]|$)/) ?? text.match(/^(\d{1,2})()\s+(?=\d{5})/), numbers = [...text.matchAll(/([NE])?\s*:?\s*(\d{5,8}(?:\.\d+)?)\s*(?:M)?\s*([NE])?/g)].map(([, before, value, after]) => ({ value: Number(value), letter: after ?? before }));
		if (numbers.length !== 2) return { wrong: 'That can’t be read. Try 13U 527365 5586802, 13U ER 27365 86802, or 50.4326, -104.6147.' };
		let [east, north] = numbers.map(({ value }) => value); if (numbers[0].letter === 'N' && numbers[1].letter !== 'N' || numbers[1].letter === 'E' && numbers[0].letter !== 'E') [east, north] = [north, east]; else if (east > 1000000 && north < 1000000) { [east, north] = [north, east]; notes.push('The northing was first. Easting usually goes first, so these were swapped.'); }
		if (!named) return { wrong: `There’s no zone. ${Math.round(east)} E, ${Math.round(north)} N is a real place in all 60 zones. Add one, such as 13U or zone 13.` };
		const zone = Number(named[1]), letter = named[2] || ''; if (zone < 1 || zone > 60) return { wrong: 'Zones go from 1 to 60.' }; if (east < 100000 || east >= 900000) return { wrong: 'The easting should have six digits, from about 166,000 to 834,000.' }; if (north > 10000000) return { wrong: 'The northing should be 10,000,000 or less.' };
		let south = Boolean(letter) && letter < 'N'; if (letter === 'S' && !(north > 3500000 && north < 4450000)) { south = true; notes.push('The S was read as “south of the equator”. As a band letter, S is in the north, from 32° to 40°.'); }
		const spot = unUtm(east, north, zone, { south, ellipsoid }); if (!(Math.abs(spot.lat) <= 84.5)) return { wrong: 'That’s outside the area that UTM covers.' };
		if (letter && !['N', 'S'].includes(letter) && bandOf(spot.lat) !== letter) notes.push(`The band letter doesn’t fit. This northing is in band ${bandOf(spot.lat)}, not ${letter}.`);
		if (Math.abs(spot.lon - middleOf(zone)) > 3.02 && zoneOf(spot.lat, spot.lon) !== zone) notes.push(`This is past the edge of zone ${zone}, in zone ${zoneOf(spot.lat, spot.lon)}. That’s allowed near an edge, but check it.`);
		return { kind: 'utm', zone, band: bandOf(spot.lat), south, east, north, notes, ...spot };
	}

	// ── What's wrong when two coordinates for one spot don't match ──
	// a and b are UTM pairs in the same zone. Gives the likely causes, best first. lat helps with the zone test
	function mismatch(a, b, zone) {
		const e = b.east - a.east, n = b.north - a.north, far = Math.hypot(e, n), found = [], add = (name, why, miss) => found.push({ name, why, miss }), spot = unUtm(a.east, a.north, zone);
		if (Math.hypot(b.east - a.north, b.north - a.east) < 300) add('Easting and northing are swapped', 'Swap them back in one of the two.', 0);
		if (far < 0.05) add('They match', 'Any difference is smaller than most surveys can see.', 0);
		for (const sign of [1, -1]) { const old = sign > 0 ? a : b, other = sign > 0 ? b : a, from = unUtm(old.east, old.north, zone, { ellipsoid: 'clarke' }), to = fromNAD27(from); if (to) { const now = utm(to.lat, to.lon, { zone }), miss = Math.hypot(now.east - other.east, now.north - other.north); if (miss < 40) add(`The ${sign > 0 ? 'first' : 'second'} is in NAD27, and the other’s in NAD83`, `There, NAD83’s numbers are ${Math.round(Math.abs(now.north - old.north))} m ${now.north > old.north ? 'more' : 'less'} north and ${Math.round(Math.abs(now.east - old.east))} m ${now.east > old.east ? 'more' : 'less'} east.`, miss / 40); } }
		for (const [from, to, which] of [[a, b, 'second'], [b, a, 'first']]) for (const next of [zone - 1, zone + 1]) { const there = unUtm(from.east, from.north, zone), now = utm(there.lat, there.lon, { zone: (next + 59) % 60 + 1 }), miss = Math.hypot(now.east - to.east, now.north - to.north); if (miss < 300) add(`The ${which} is in zone ${(next + 59) % 60 + 1}`, 'It’s the same place, worked out from the next zone’s central meridian.', miss / 300); }
		if (spot.lat > 41 && far > 0.6 && far < 2.6) { const now = { ...toITRF(spot.lat, spot.lon, 0, 2026) }, { north, east } = moved(spot, now), miss = Math.min(Math.hypot(e - east, n - north), Math.hypot(e + east, n + north)); if (miss < 0.5) add('One’s in NAD83, and the other’s in WGS84 or ITRF', 'They differ by about this much here, in this direction.', miss); }
		for (const key of ['east', 'north']) {  // a slip in typing: only one of the two numbers is off
			const [x, y] = [a, b].map(one => String(Math.round(one[key]))), other = key === 'east' ? n : e, wrong = [...x].map((_, at) => at).filter(at => x[at] !== y[at]), [i, j] = wrong, both = [x, y].map(one => Number(one).toLocaleString('en-CA')).join(' and '), slip = `${both}. It’s probably a typing mistake.`;
			if (x.length !== y.length || Math.abs(other) > 30) continue;
			if (wrong.length === 1 && Math.abs(x - y) >= 100) add(`One digit of the ${key}ing is different`, slip, 0.2);
			if (wrong.length === 2 && j === i + 1 && x[i] === y[j] && x[j] === y[i]) add(`Two digits of the ${key}ing are switched`, slip, 0.1);
		}
		if (!found.length) { const scale = Math.hypot(b.east - 500000, b.north) / Math.hypot(a.east - 500000, a.north); if (far < 15) add('The accuracy of a phone or handheld GPS', 'A few metres apart is normal for those.', 0.5); else if (Math.abs(scale - 1) > 0.0002 && Math.abs(scale - 1) < 0.0009 && far > 500) add('One may be scaled to the ground', 'The numbers are off by a steady proportion, as when a grid’s multiplied by a scale factor.', 0.9); }
		return { e, n, far, found: found.sort((p, q) => p.miss - q.miss) };
	}
	// On a grid: the area inside some corners, in order (the shoelace formula), and a point from a bearing and distance
	const area = corners => Math.abs(sum(corners.map((one, i) => { const next = corners[(i + 1) % corners.length], first = corners[0]; return (one.east - first.east) * (next.north - first.north) - (next.east - first.east) * (one.north - first.north); }))) / 2;
	const travel = ({ east, north }, bearing, far) => ({ east: east + far * Math.sin(bearing * RADIAN), north: north + far * Math.cos(bearing * RADIAN) });

	// Places to try, and EPSG codes
	const CITIES = [['Regina', 50.4452, -104.6189], ['Saskatoon', 52.13, -106.67], ['La Ronge', 55.1, -105.28], ['Uranium City', 59.57, -108.61], ['Creighton', 54.756, -101.9], ['Estevan', 49.14, -102.99], ['Lloydminster', 53.28, -110.005], ['Vancouver', 49.28, -123.12], ['Calgary', 51.05, -114.07], ['Winnipeg', 49.9, -97.14], ['Toronto', 43.65, -79.38], ['Halifax', 44.65, -63.57], ['Whitehorse', 60.72, -135.05], ['Churchill', 58.77, -94.17]].map(([name, lat, lon]) => ({ name, lat, lon }));

	// EPSG codes for a UTM zone north of the equator. CSRS codes follow no pattern, so they're listed
	const CSRS = { 7: 3154, 8: 3155, 9: 3156, 10: 3157, 11: 2955, 12: 2956, 13: 2957, 14: 3158, 15: 3159, 16: 3160, 17: 2958, 18: 2959, 19: 2960, 20: 2961, 21: 2962, 22: 3761 };
	const CODES = zone => [['WGS84', 32600 + zone], ...(zone >= 1 && zone <= 23 ? [['NAD83 (original)', 26900 + zone]] : []), ...(CSRS[zone] ? [['NAD83(CSRS)', CSRS[zone]]] : []), ...(zone >= 1 && zone <= 22 ? [['NAD27', 26700 + zone]] : [])];

	return { RADIAN, ELLIPSOIDS, BANDS, shape, radii, degree, fromCentre, onto, off, middleOf, bandOf, zoneOf, plainZone, utm, unUtm, lettersOf, mgrs, unMgrs, cube, uncube, toITRF, moved, geoid, fromNAD27, toNAD27, lambert, webMercator, grids, factors, parts, read, mismatch, CITIES, CODES, area, travel };
})();
