// The survey's sums: reading a land location, and working out where it is, how it's numbered, and how far the grid jogs.
// Nothing here touches the page. The shared sums (UTM, map sheets, the back-and-forth numbering) are in the Maps Guide's place.js.
const Survey = (function () {
	const CHAIN = 20.1168, RADIAN = Math.PI / 180, { snake, unsnake } = Place;
	// The meridians that ranges count from: where each was meant to be, and where the surveyors' line is, as metres west and south of
	// that in today's coordinates (NAD83), on average. The Coordinate Converter's math.js has the same numbers
	const MERIDIANS = [
		{ id: 1, name: 'Principal Meridian', short: 'W1', west: 97 + 27 / 60 + 28.41 / 3600, off: [320, -290], where: 'Just west of Winnipeg. It’s also called the First, Prime or Winnipeg Meridian', runs: 'Set in 1869. It isn’t at a round number, because it was put where it would miss the settlements along the Red River' },
		{ id: 2, name: 'Second Meridian', short: 'W2', west: 102, off: [440, 157], where: 'About 25 km west of Moosomin. In the north, it’s the border with Manitoba', runs: 'Ranges west of it cover Estevan, Weyburn, Yorkton, Regina, Moose Jaw and Prince Albert' },
		{ id: 3, name: 'Third Meridian', short: 'W3', west: 106, off: [259, 170], where: 'Down the middle of Saskatchewan, about 35 km west of Moose Jaw', runs: 'Ranges west of it cover Saskatoon, Swift Current, the Battlefords and Meadow Lake' },
		{ id: 4, name: 'Fourth Meridian', short: 'W4', west: 110, off: [351, 95], where: 'The Saskatchewan–Alberta border. It runs through Lloydminster', runs: 'Ranges west of it cover Medicine Hat, Lethbridge, Edmonton and Fort McMurray' },
		{ id: 5, name: 'Fifth Meridian', short: 'W5', west: 114, off: [121, 46], where: 'Through Calgary, where Barlow Trail follows much of it', runs: 'Ranges west of it cover Banff, Rocky Mountain House and Whitecourt' },
		{ id: 6, name: 'Sixth Meridian', short: 'W6', west: 118, off: [47, 55], where: 'Near Grande Prairie, and Revelstoke in British Columbia', runs: 'Ranges west of it cover Grande Prairie, and BC’s Peace River country' },
	];
	const QUARTERS = { SE: [1, 2, 7, 8], SW: [3, 4, 5, 6], NW: [11, 12, 13, 14], NE: [9, 10, 15, 16] }, quarterOf = lsd => Object.keys(QUARTERS).find(name => QUARTERS[name].includes(lsd));
	// Townships laid out before 1880, with wider roads around every section. From the Coordinate Converter
	const isFirst = ({ meridian: m, range: r, township: t }) => m === 1 ? t <= 26 || (t <= 30 && r >= 29) : m === 2 && ((t >= 19 && t <= 26 && r <= 12) || (t >= 27 && t <= 30 && r <= 16) || (t === 44 && r === 21) || (t === 45 && (r === 21 || r === 22 || (r >= 26 && r <= 28))) || (t === 46 && r >= 25 && r <= 28) || (t === 47 && r >= 24 && r <= 28) || (t === 48 && r >= 24 && r <= 26));

	// ── The earth (GRS80). Metres for each radian, north and east ──
	const A = 6378137, F = 1 / 298.257222101, E2 = F * (2 - F), northward = at => A * (1 - E2) / (1 - E2 * Math.sin(at) ** 2) ** 1.5, eastward = at => A * Math.cos(at) / Math.sqrt(1 - E2 * Math.sin(at) ** 2), START = 49 * RADIAN;
	const northOf49 = metres => { let at = START + metres / 6370000; for (let i = 0; i < 5; i++) at = START + metres / ((northward(START) + 4 * northward((START + at) / 2) + northward(at)) / 6); return at; };
	const baseBelow = township => Math.floor((township - 1) / 4) * 4, nearestBase = township => Math.floor((township + 1) / 4) * 4;  // a base line is drawn on top of this township. 0 is the 49th parallel
	const latitudeOf = township => northOf49((township - 1) * 483 * CHAIN) / RADIAN;   // a township's south side

	// ── Reading ──
	// A land location, however it's written: 04-12-017-20W2, LSD 4-12-17-20 W2M, NW 12-17-20-W2, 12-17-20W2, 17-20W2,
	// or a well's 16 characters. Gives back its parts, or { wrong }
	function read(words) {
		const line = String(words).toUpperCase().replace(/[–—]/g, '-').trim(); if (!line) return { wrong: '' };
		const well = readWell(line); if (well) return well;
		const tidy = line.replace(/\b(LSD|SEC(TION)?|TWP|TOWNSHIP|RGE|RANGE|MER(IDIAN)?|OF|THE|1\/4|¼|QUARTER)\b\.?|[¼,]/g, ' ').replace(/\bNORTH ?EAST\b/, 'NE').replace(/\bNORTH ?WEST\b/, 'NW').replace(/\bSOUTH ?EAST\b/, 'SE').replace(/\bSOUTH ?WEST\b/, 'SW').replace(/1\/4/g, ' ').trim();
		const found = tidy.match(/^(?:(?:(\d{1,2})|(NE|NW|SE|SW))[\s-]*)??(?:(\d{1,2})[\s-]+)?(\d{1,3})[\s-]+(\d{1,2})[\s-]*W[\s-]*(\d)(?:ST|ND|RD|TH)?[\s-]*M?$/);
		if (!found) return { wrong: /W/.test(tidy) ? 'That can’t be read. Try 04-12-017-20W2: LSD, section, township, range and meridian.' : 'There’s no meridian. Add W2, W3 or another at the end: without it, the same numbers fit several places.' };
		const [, lsd, quarter, section, township, range, meridian] = found, all = [lsd, section].filter(Boolean).map(Number);
		// With one number in front and no quarter, it's the section
		return check({ lsd: quarter || all.length < 2 ? null : all[0], quarter: quarter ?? null, section: all.at(-1) ?? null, township: Number(township), range: Number(range), meridian: Number(meridian) });
	}
	// 100/04-12-017-20W2/00, or the same with no slashes: 100041201720W200. The first box is the survey system: 1 is this one
	function readWell(line) {
		const found = line.replace(/\s+/g, '').match(/^([1-4])([0-9A-Z]\d|[0-9A-Z][0-9A-Z])[\/.-]?(\d{2})-?(\d{2})-?(\d{3})-?(\d{2})-?W-?(\d)M?[\/.-]?(\d{1,2})$/); if (!found) return null;
		const [, system, exception, lsd, section, township, range, meridian, event] = found; if (system !== '1') return { wrong: 'Only wells that start with 1 use this survey. 2 is BC’s map-sheet grid, 3 is a federal grid, and 4 is latitude and longitude.' };
		const land = check({ lsd: Number(lsd), quarter: null, section: Number(section), township: Number(township), range: Number(range), meridian: Number(meridian) });
		return land.wrong ? land : { ...land, well: { exception, event: event.padStart(2, '0') } };
	}
	function check(land) {
		const { lsd, section, township, range, meridian } = land;
		if (lsd !== null && !(lsd >= 1 && lsd <= 16)) return { wrong: 'LSDs go from 1 to 16.' };
		if (section !== null && !(section >= 1 && section <= 36)) return { wrong: 'Sections go from 1 to 36.' };
		if (!(township >= 1 && township <= 126)) return { wrong: 'Townships go from 1 to 126, at the 60th parallel.' };
		if (!(meridian >= 1 && meridian <= 6)) return { wrong: 'Meridians go from W1 to W6.' };
		const most = rangesAt(meridian, township); if (!(range >= 1 && range <= most)) return { wrong: `There are only about ${most} ranges west of the ${MERIDIANS[meridian - 1].name} at township ${township}.` };
		return land;
	}
	const pad = (number, digits) => String(number).padStart(digits, '0');
	const write = ({ lsd, quarter, section, township, range, meridian }) => [lsd ? pad(lsd, 2) : quarter, section ? pad(section, 2) : null, pad(township, 3), `${pad(range, 2)}W${meridian}`].filter(Boolean).join('-');
	const wellOf = (land, exception = '00', event = '00') => `1${exception}/${write(land)}/${event}`;

	// ── Where it is, by the survey's own rules. In Saskatchewan, usually within about 200 m of the real one ──
	function where(land) {
		const { section, lsd, quarter, township: t, range: r, meridian } = land, first = isFirst(land), high = first ? 489 : 483, wide = first ? 489 : 486, step = first ? 81.5 : 81;
		const cells = (lsd ? [lsd] : quarter ? QUARTERS[quarter] : []).map(one => unsnake(one, 4)), middle = key => cells.length ? cells.reduce((sum, one) => sum + one[key] + 0.5, 0) / cells.length * 20 : 40;
		const place = section ? unsnake(section, 6) : null, north = (t - 1) * high + (place ? (first ? place.row * 81.5 : place.row * 80 + Math.floor(place.row / 2) + 1) + middle('row') : high / 2), west = (r - 1) * wide + (place ? place.col * step + middle('col') : wide / 2);
		const base = northOf49(nearestBase(t) * high * CHAIN), at = northOf49(north * CHAIN), { west: line, off: [dx, dy] } = MERIDIANS[meridian - 1];
		return { lat: (at - dy / northward(at)) / RADIAN, lon: -line - (west * CHAIN / eastward(base) + dx / eastward(at)) / RADIAN };
	}
	// How wide 4° of longitude is at a latitude, in metres, and how many ranges fit in it
	const between = lat => 4 * RADIAN * eastward(lat * RADIAN);
	const fits = (meridian, township) => (meridian === 1 ? (102 - MERIDIANS[0].west) / 4 : 1) * between(northOf49(nearestBase(township) * 483 * CHAIN) / RADIAN) / (486 * CHAIN), rangesAt = (meridian, township) => Math.ceil(fits(meridian, township) - 0.02);
	// The jog at the correction line nearest a township, on the east side of a range, in chains. Below the line, townships were measured
	// on the base line to the south, and above it, on the one to the north. Each is two townships away, and lines of longitude lean in
	function jog(township, range) {
		const line = Math.max(2, Math.round((township - 2) / 4) * 4 + 2), at = lat => eastward(northOf49(lat * 483 * CHAIN)), west = (range - 1) * 486, middle = at(line);
		return { line, chains: west * (middle / at(line + 2) - middle / at(line - 2)), short: west * middle / at(line - 2), long: west * middle / at(line + 2) };
	}

	// ── Who a section was meant for, south of the North Saskatchewan and out to the mountains, before anyone applied for it ──
	function ownerOf(section, township) {
		if (section === 11 || section === 29) return 'school';
		if (section === 8) return 'bay'; if (section === 26) return township % 5 === 0 ? 'bay' : 'part';
		return section % 2 ? 'railway' : 'homestead';
	}
	const OWNERS = { school: ['School land', 'Sold later, to pay for schools'], bay: ['Hudson’s Bay Company', 'Part of the one-twentieth it kept when it gave up Rupert’s Land'], part: ['Hudson’s Bay Company, but not the northeast quarter', 'The company got the whole section only in every fifth township'], railway: ['Railway land', 'Odd-numbered sections could be picked by a railway, to sell. Many weren’t, and later became homesteads'], homestead: ['Homestead land', 'Even-numbered sections were open to settlers, a quarter at a time'] };

	// ── Rural roads. A mile digit goes on the end: how many miles west in the range, or north in the township ──
	const roadsBy = ({ section, township, range, meridian }, alberta = meridian >= 4) => { const { row, col } = unsnake(section, 6), front = alberta ? String(range) : `${meridian}${pad(range, 2)}`, name = (r, mile) => `${alberta ? r : `${meridian}${pad(r, 2)}`}${mile}`; return { east: `${front}${col}`, west: col === 5 ? name(range + 1, 0) : `${front}${col + 1}`, south: row % 2 ? null : `${township}${row}`, north: row % 2 ? row === 5 ? `${township + 1}0` : `${township}${row + 1}` : null }; };

	// ── How far apart two are, along the ground ──
	const apart = (one, two) => { const { far, bearing } = Place.apart(where(one), where(two)); return { far, bearing }; };
	// The one beside it, in the same township, or null past its edge
	const beside = (number, wide, north, west) => { const { row, col } = unsnake(number, wide), r = row + north, c = col + west; return r < 0 || c < 0 || r >= wide || c >= wide ? null : snake(r, c, wide); };

	const UNITS = [['link', 'Links', CHAIN / 100], ['foot', 'Feet', 0.3048], ['rod', 'Rods', CHAIN / 4], ['metre', 'Metres', 1], ['chain', 'Chains', CHAIN], ['mile', 'Miles', CHAIN * 80], ['kilometre', 'Kilometres', 1000]], AREAS = [['acre', 'Acres', CHAIN * CHAIN * 10], ['hectare', 'Hectares', 10000], ['lsd', 'LSDs', CHAIN * CHAIN * 400], ['quarter', 'Quarters', CHAIN * CHAIN * 1600], ['section', 'Sections', CHAIN * CHAIN * 6400], ['square', 'Square kilometres', 1e6]];
	return { CHAIN, MERIDIANS, QUARTERS, OWNERS, UNITS, AREAS, quarterOf, isFirst, latitudeOf, baseBelow, nearestBase, read, write, wellOf, where, between, fits, rangesAt, jog, ownerOf, roadsBy, apart, beside };
})();
