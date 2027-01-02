(function () {
	const { say, whole } = Draw, G = Geodesy;

	// This was the UTM and Geodesy Guide until January 2027. What was done in that comes along
	Split('utm-geodesy-guide', 'utm-guide');

	// The lessons, the problems and the tabs are the shared part of every guide: learn.js. ToolParts is in learn-parts.js
	const learn = Learn({ key: 'utm-guide' }), { el, start, number, box, result, problem } = learn;
	const { typed, figure, pair, note, table, select, example, unread, UNREAD } = ToolParts(learn), { read, zone, neighbour, distance, factor, norths, mismatch, grids, systems } = CoordinateTools(learn);
	const dotted = text => /[.?!]$/.test(text) ? text : `${text}.`, card = (title, under, ...lines) => el('div', { className: 'found-item' }, el('h3', { textContent: title }), el('p', { className: 'muted', textContent: under }), ...lines.filter(Boolean).map(textContent => el('p', { textContent })));
	const along = metres => metres < 1000 ? `${say(metres, 4)} m` : `${say(metres / 1000, 4)} km`, CORNERS = '527000 5586000\n527800 5586000\n527800 5586500\n527000 5586500';
	const list = (id, name, hint) => learn.pasteBox(id, name, hint, 5);

	const TOOLS = {
		read, zone, neighbour, distance,

		project: { name: 'Bearing and distance', about: 'Start somewhere, go a distance at a bearing, and see the coordinate you end up at.', fields: () => [pair(box('project-east', 'Easting', '527000'), box('project-north', 'Northing', '5586000')), pair(box('project-way', 'Bearing, °', '120'), box('project-far', 'Distance, m', '1000')), pair(select('project-kind', 'Bearing from', [['grid', 'Grid north'], ['true', 'True north']]), box('project-zone', 'Zone (for true north)', '13')), example('project', { 'project-east': '527000', 'project-north': '5586000', 'project-way': '120', 'project-far': '1000', 'project-kind': 'grid', 'project-zone': '13' })],
			answer() {
				if (unread(['project-east', 'project-north', 'project-way', 'project-far', 'project-zone'])) return problem(UNREAD); const [east, north, way, far, zone] = ['east', 'north', 'way', 'far', 'zone'].map(id => number(`project-${id}`)), fromTrue = typed('project-kind', 'grid') === 'true';
				if (east === null || north === null) return problem('Type where you start.'); if (!(east >= 100000 && east < 900000) || !(north >= 0 && north <= 10000000)) return problem('An easting has six digits. A northing goes up to 10,000,000.'); if (way === null || far === null) return problem('Type a bearing and a distance.'); if (way < 0 || way > 360) return problem('A bearing goes from 0 to 360.'); if (far < 0 || far > 100000) return problem('Keep the distance under 100 km. Past that, a straight line on the grid isn’t the shortest way.'); if (fromTrue && !(zone >= 1 && zone <= 60 && Number.isInteger(zone))) return problem('To use true north, type the zone, from 1 to 60.');
				const spot = fromTrue ? G.unUtm(east, north, zone) : null, lean = spot ? G.utm(spot.lat, spot.lon, { zone }).turn : 0, grid = ((way - lean) % 360 + 360) % 360, to = G.travel({ east, north }, grid, far), signed = value => `${whole(Math.abs(value))} m ${value < 0 ? '−' : '+'}`;
				return [result(`${whole(to.east)} E, ${whole(to.north)} N`, `${along(far)} away${zone ? `, in zone ${zone}` : ', in the same zone'}.`), figure({ ray: { bearing: Math.round(grid * 10) / 10, far } }), table(null, [['East or west', `${whole(Math.abs(to.east - east))} m ${to.east < east ? 'west' : 'east'}`], ['North or south', `${whole(Math.abs(to.north - north))} m ${to.north < north ? 'south' : 'north'}`], ...(fromTrue ? [['Grid bearing used', `${grid.toFixed(1)}°`], ['Grid north from true', `${Math.abs(lean).toFixed(2)}° ${lean < 0 ? 'west' : 'east'}`]] : [])]), ...(to.east < 166000 || to.east > 834000 ? [note('That’s outside any zone’s usual range. It may belong in the next one.')] : []), ...(fromTrue ? [note('This assumes you’re north of the equator.')] : []), note('The distance is taken as a grid distance. A distance measured on the ground is about 0.05% longer here: 50 cm in a kilometre. A compass bearing needs declination taken care of first.')];
			} },

		area: { name: 'Area from corners', about: 'Type each corner on its own line, in order, and get the area and the distance around.', fields: () => [list('area-corners', 'Corners: easting and northing', CORNERS), box('area-high', 'Height above sea level, m (if you have it)', '577'), example('area', { 'area-corners': CORNERS, 'area-high': '577' })],
			answer() {
				const lines = String(typed('area-corners')).split(/\n|;/).map(one => one.trim()).filter(Boolean); if (!lines.length) return problem('Type at least three corners, one on each line, such as 527000 5586000.'); if (unread(['area-high'])) return problem(UNREAD);
				const corners = lines.map(one => (one.replace(/(\d),(?=\d{3}(\D|$))/g, '$1').match(/\d+(\.\d+)?/g) ?? []).map(Number)), bad = corners.findIndex(one => one.length !== 2); if (bad >= 0) return problem(`Line ${bad + 1} should have two numbers: an easting, then a northing. Leave out the zone.`); const all = corners.map(([east, north]) => ({ east, north })); if (all.length > 1 && all[0].east === all.at(-1).east && all[0].north === all.at(-1).north) all.pop(); if (all.length < 3) return problem('An area needs at least three corners.');
				const swapped = all.findIndex(({ east, north }) => east >= 1000000 || east < 100000 || north > 10000000); if (swapped >= 0) return problem(`Check line ${swapped + 1}. An easting has six digits, and goes first.`);
				const cross = (a, b, c) => Math.sign((b.east - a.east) * (c.north - a.north) - (b.north - a.north) * (c.east - a.east)), n = all.length, tangled = all.some((a, i) => all.some((c, j) => { if (Math.abs(i - j) < 2 || Math.abs(i - j) === n - 1) return false; const b = all[(i + 1) % n], d = all[(j + 1) % n]; return cross(a, b, c) * cross(a, b, d) < 0 && cross(c, d, a) * cross(c, d, b) < 0; })); if (tangled) return [problem('Two sides cross, so the corners are out of order. Go around the outside, one corner at a time.')].flat().concat(figure({ patch: { corners: all } }));
				const grid = G.area(all), round = G.parts, around = all.map((one, i) => round(one, all[(i + 1) % n]).far).reduce((a, b) => a + b, 0), middle = { east: all.reduce((a, one) => a + one.east, 0) / n, north: all.reduce((a, one) => a + one.north, 0) / n }, high = number('area-high') ?? 0; if (high < -500 || high > 9000) return problem('That height isn’t on the earth’s surface.'); if (grid < 1e-6) return problem('The corners are all in a line.');
				const R = 6381000, far = middle.east - 500000, both = 0.9996 * (1 + far * far / (2 * R * R)) * (R / (R + high)), ground = grid / both ** 2, size = value => value >= 1e6 ? `${say(value / 1e4, 6)} ha (${say(value / 1e6, 4)} km²)` : `${say(value / 1e4, 5)} ha`;
				return [result(`${say(ground / 10000, 5)} hectares`, `On the ground${high ? '' : ', at sea level'}.`), figure({ patch: { corners: all } }), table(null, [['On the grid', size(grid)], ['On the ground', size(ground)], ['In acres', say(ground / 4046.8564, 5)], ['Around it, on the grid', along(around)]]), note('It assumes that every corner’s in the same zone, and that the sides are straight on the grid. It’s no good for a legal area.')];
			} },

		factor, norths, mismatch, grids, systems,

		cases: Places.tool({ el, box, result, problem, typed, select }),

		terms: { name: 'Glossary', about: 'Words and abbreviations used with coordinates, with a note on each.', fields: () => [box('terms-find', 'Look for', 'geoid, epoch, false easting…', 'search'), select('terms-group', 'Or pick a subject', [...Facts.GROUPS.map(name => [name, name]), ['all', 'All of them']])],
			answer() {
				const find = String(typed('terms-find')).trim().toLowerCase(), group = typed('terms-group') || Facts.GROUPS[0], has = one => one.name.toLowerCase().includes(find), all = Facts.TERMS.filter(one => find ? `${one.name} ${one.means} ${one.note}`.toLowerCase().includes(find) : group === 'all' || one.group === group).sort((a, b) => (find ? has(b) - has(a) : 0) || a.name.localeCompare(b.name));
				if (!all.length) return problem('No term here matches that. Try part of it, or pick a subject.');
				return [el('div', { className: 'candidates' }, ...all.map(({ name, means, note: more }) => card(name, dotted(means), dotted(more))))];
			} },
	};

	start(TOOLS);
})();
