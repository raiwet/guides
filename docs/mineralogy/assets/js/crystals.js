// Crystals from their cells: the direction of every face, the angles between them, and the solid they close in.
// Nothing here touches the page.
const Crystals = (function () {
	const radians = degrees => degrees * Math.PI / 180, dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], times = (a, by) => a.map(value => value * by), plus = (a, b) => a.map((value, i) => value + b[i]), unit = a => times(a, 1 / Math.hypot(...a));
	// The three edges of the cell, with c straight up
	function edges([a, b, c, alpha, beta, gamma]) {
		const [ca, cb, cg] = [alpha, beta, gamma].map(angle => Math.cos(radians(angle))), sb = Math.sin(radians(beta));
		const one = [a * sb, 0, a * cb], x = b * (cg - ca * cb) / sb, z = b * ca;
		return [one, [x, Math.sqrt(Math.max(0, b * b - x * x - z * z)), z], [0, 0, c]];
	}
	// Which way the face hkl points: along h a* + k b* + l c*
	function facing(cell, [h, k, l]) {
		const [a, b, c] = edges(cell);
		return unit(plus(plus(times(cross(b, c), h), times(cross(c, a), k)), times(cross(a, b), l)));
	}
	const angle = (cell, one, other) => Math.acos(Math.min(1, Math.max(-1, dot(facing(cell, one), facing(cell, other))))) * 180 / Math.PI;  // between the lines square to them

	// The solid inside all the faces and the ones opposite: [{ facing, corners }]. isWhole means every face is already there
	function solid({ cell, faces, isWhole }) {
		const planes = faces.flatMap(([h, k, l, far]) => { const way = facing(cell, [h, k, l]); return isWhole ? [{ way, far }] : [{ way, far }, { way: times(way, -1), far }]; }), corners = planes.map(() => []);
		for (let i = 0; i < planes.length; i++) for (let j = i + 1; j < planes.length; j++) for (let k = j + 1; k < planes.length; k++) {
			const [a, b, c] = [planes[i], planes[j], planes[k]], size = dot(a.way, cross(b.way, c.way));
			if (Math.abs(size) < 1e-6) continue;
			const point = times(plus(plus(times(cross(b.way, c.way), a.far), times(cross(c.way, a.way), b.far)), times(cross(a.way, b.way), c.far)), 1 / size);
			if (planes.every(({ way, far }) => dot(way, point) <= far + 1e-6)) for (const at of [i, j, k]) if (!corners[at].some(other => Math.hypot(...plus(other, times(point, -1))) < 1e-5)) corners[at].push(point);
		}
		return planes.map(({ way }, i) => {
			const middle = times(corners[i].reduce(plus, [0, 0, 0]), 1 / (corners[i].length || 1)), across = corners[i].length ? unit(plus(corners[i][0], times(middle, -1))) : [1, 0, 0], up = cross(way, across), round = point => { const from = plus(point, times(middle, -1)); return Math.atan2(dot(from, up), dot(from, across)); };
			return { facing: way, corners: [...corners[i]].sort((a, b) => round(a) - round(b)) };
		}).filter(({ corners }) => corners.length > 2);
	}
	// ── Spacing, X-rays and size ──
	const volume = cell => { const [a, b, c] = edges(cell); return dot(a, cross(b, c)); };  // cubic angstroms
	// How far apart the planes hkl are, in the cell's own units
	function spacing(cell, [h, k, l]) { const [a, b, c] = edges(cell), size = volume(cell); return 1 / Math.hypot(...times(plus(plus(times(cross(b, c), h), times(cross(c, a), k)), times(cross(a, b), l)), 1 / size)); }
	const COPPER = 1.5406;  // the usual X-ray tube, in angstroms
	const bragg = (space, wave = COPPER) => wave / 2 / space > 1 ? null : 2 * Math.asin(wave / 2 / space) * 180 / Math.PI;  // to the angle a chart shows
	const unbragg = (twice, wave = COPPER) => wave / 2 / Math.sin(radians(twice / 2));
	const density = (cell, weight, many) => weight * many / (volume(cell) * 0.602214);  // g/cm3

	// ── Symmetry ──
	const turn = degrees => { const [c, s] = [Math.cos(radians(degrees)), Math.sin(radians(degrees))]; return [[c, -s, 0], [s, c, 0], [0, 0, 1]]; }, both = (a, b) => a.map(row => b[0].map((_, j) => row.reduce((sum, value, i) => sum + value * b[i][j], 0))), flip = matrix => matrix.map(row => row.map(value => -value)), move = (matrix, point) => matrix.map(row => dot(row, point));
	const MOVES = { 2: turn(180), 3: turn(120), 4: turn(90), 6: turn(60), '-4': flip(turn(90)), x2: [[1, 0, 0], [0, -1, 0], [0, 0, -1]], mx: [[1, 0, 0], [0, -1, 0], [0, 0, 1]], mz: [[1, 0, 0], [0, 1, 0], [0, 0, -1]], i: flip(turn(0)), d3: [[0, 0, 1], [1, 0, 0], [0, 1, 0]] };
	const same = (a, b) => a.every((row, i) => row.every((value, j) => Math.abs(value - b[i][j]) < 1e-6));
	// Every move there is in a class, from the few that make it
	function moves(made) {
		const all = [turn(0)];
		for (let i = 0; i < all.length; i++) for (const name of made) { const next = both(MOVES[name], all[i]); if (!all.some(one => same(one, next))) all.push(next); }
		return all;
	}
	const hasCentre = made => moves(made).some(one => same(one, MOVES.i));
	// Every face that comes with this one, as directions
	function form(made, way) { const all = []; for (const one of moves(made)) { const next = move(one, way); if (!all.some(other => Math.hypot(...plus(other, times(next, -1))) < 1e-5)) all.push(next); } return all; }
	// The solid made of one form, from one of its faces. A six-sided cell's upright mirrors run 30 degrees off the way its faces are counted
	function formed({ cell, made, face }) {
		const [x, y, z] = facing(cell, face), back = cell[5] === 120 ? -30 : 0, way = move(turn(back), [x, y, z]);
		return solid({ cell: [1, 1, 1, 90, 90, 90], faces: form(made, way).map(point => [...point, 1]), isWhole: true });
	}

	return { angle, facing, edges, solid, volume, spacing, COPPER, bragg, unbragg, density, moves, hasCentre, form, formed };
})();
