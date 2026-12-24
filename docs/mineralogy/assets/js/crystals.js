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

	// The solid inside all the faces and the ones opposite: [{ facing, corners }]
	function solid({ cell, faces }) {
		const planes = faces.flatMap(([h, k, l, far]) => { const way = facing(cell, [h, k, l]); return [{ way, far }, { way: times(way, -1), far }]; }), corners = planes.map(() => []);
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
	return { angle, facing, solid };
})();
