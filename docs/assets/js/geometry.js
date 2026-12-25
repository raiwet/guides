// The maths of planes and lines, for the Structure Guide and the Drill Planning and Targeting Guide. Nothing here touches the page.
// Directions are [east, north, up], one unit long. Angles are in degrees.
//   plane   { strike, dip }: right-hand rule, so facing along the strike, it dips to your right
//   line    { trend, plunge }: the way it points, and how steeply down
// Core angles follow Holcombe and Marjoribanks:
//   alpha   between the core's axis and the plane, 0 to 90
//   beta    clockwise, looking down the hole, from the bottom of the core to the down-hole
//           end of the ellipse the plane makes on it
const Geometry = (function () {
	const RADIAN = Math.PI / 180;
	const sin = angle => Math.sin(angle * RADIAN), cos = angle => Math.cos(angle * RADIAN), tan = angle => Math.tan(angle * RADIAN);
	const clamp = value => Math.min(1, Math.max(-1, value));
	const asin = value => Math.asin(clamp(value)) / RADIAN, acos = value => Math.acos(clamp(value)) / RADIAN, atan2 = (y, x) => Math.atan2(y, x) / RADIAN;
	const around = angle => { const turned = ((angle % 360) + 360) % 360; return turned > 359.9999999 ? 0 : turned; };  // 0 up to 360

	const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
	const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
	const times = (a, size) => a.map(value => value * size);
	const plus = (...all) => all.reduce((sum, a) => sum.map((value, i) => value + a[i]), [0, 0, 0]);
	const long = a => Math.sqrt(dot(a, a));
	const unit = a => times(a, 1 / long(a));
	const down = a => a[2] > 1e-9 ? times(a, -1) : a;  // whichever end points below the horizon

	// ── Lines and planes, as directions and back ──
	const lineVector = ({ trend, plunge }) => [sin(trend) * cos(plunge), cos(trend) * cos(plunge), -sin(plunge)];
	function lineFrom(vector) {
		const [east, north, up] = down(unit(vector)), plunge = Math.max(0, asin(-up));
		return { trend: plunge > 89.99999 ? 0 : around(atan2(east, north)), plunge };
	}
	const dipDirection = ({ strike }) => around(strike + 90);
	const strikeVector = ({ strike }) => [sin(strike), cos(strike), 0];
	const dipVector = plane => lineVector({ trend: dipDirection(plane), plunge: plane.dip });
	const poleVector = plane => lineVector({ trend: around(plane.strike - 90), plunge: 90 - plane.dip });  // straight into the ground from the plane's upper side
	const pole = plane => ({ trend: around(plane.strike - 90), plunge: 90 - plane.dip });
	function planeFromPole(vector) {
		const { trend, plunge } = lineFrom(vector);
		return { strike: plunge > 89.99999 ? 0 : around(trend + 90), dip: 90 - plunge };
	}

	// ── Planes and lines together ────────────────
	// Where two planes meet, or null if they're parallel
	function intersection(one, other) {
		const meet = cross(poleVector(one), poleVector(other));
		return long(meet) < 1e-6 ? null : lineFrom(meet);
	}
	const angleBetween = (a, b) => acos(Math.abs(dot(unit(a), unit(b))));  // the smaller one, 0 to 90
	const angleOfPlanes = (one, other) => angleBetween(poleVector(one), poleVector(other));
	// The plane that holds two lines, or null if they're the same line
	function planeThrough(one, other) {
		const across = cross(lineVector(one), lineVector(other));
		return long(across) < 1e-6 ? null : planeFromPole(across);
	}
	// How steeply a plane seems to dip on a vertical face that runs towards `direction`,
	// and which way along it
	function apparentDip(plane, direction) {
		if (plane.dip > 89.99999) return Math.abs(cos(direction - dipDirection(plane))) < 1e-9 ? null : { trend: around(direction), plunge: 90 };
		const slope = atan2(tan(plane.dip) * cos(direction - dipDirection(plane)), 1);
		return { trend: around(slope < -1e-9 ? direction + 180 : direction), plunge: Math.abs(slope) };
	}
	// Rake: the angle down from the strike line, measured in the plane, 0 to 180. Under 90, it
	// comes down from the end you face with the right-hand rule. Over 90, from the other end
	const lineFromRake = (plane, rake) => lineFrom(plus(times(strikeVector(plane), cos(rake)), times(dipVector(plane), sin(rake))));
	const rakeOf = (plane, line) => acos(dot(lineVector(line), strikeVector(plane)));

	// ── Core ─────────────────────────────────────
	// The way out from the core's middle to the bottom side of the hole. A vertical hole has no
	// bottom side, so there it's the side facing away from the azimuth
	function bottomOf(hole) {
		return lineVector({ trend: hole.trend, plunge: hole.plunge - 90 }).map((value, i) => i === 2 ? -Math.abs(value) : -value);
	}
	function around360(hole, beta) {  // out from the middle, beta degrees clockwise from the bottom, looking down the hole
		const axis = lineVector(hole), bottom = bottomOf(hole);
		return plus(times(bottom, cos(beta)), times(cross(axis, bottom), sin(beta)));
	}
	const planeFromCore = (hole, alpha, beta) => planeFromPole(plus(times(lineVector(hole), sin(alpha)), times(around360(hole, beta), -cos(alpha))));
	// The angles a plane should show in a hole. There's no beta if it's cut square on
	function coreFromPlane(hole, plane) {
		const axis = lineVector(hole);
		let normal = poleVector(plane);
		if (dot(normal, axis) < 0) normal = times(normal, -1);
		const alpha = asin(dot(normal, axis));
		if (alpha > 89.9999) return { alpha: 90, beta: null };
		const out = times(plus(normal, times(axis, -dot(normal, axis))), -1);
		return { alpha, beta: around(atan2(dot(out, around360(hole, 90)), dot(out, around360(hole, 0)))) };
	}
	const trueThickness = (length, alpha) => length * sin(alpha);

	// ── Three points on a surface ────────────────
	// Each { east, north, up }, in the same unit. Null if they're in a straight line
	function threePoints(a, b, c) {
		const from = (one, other) => [other.east - one.east, other.north - one.north, other.up - one.up];
		const across = cross(from(a, b), from(a, c));
		return long(across) < 1e-9 * Math.max(1, long(from(a, b)) * long(from(a, c))) ? null : planeFromPole(across);
	}

	// ── Many of them ─────────────────────────────
	// The directions that a set of lines gathers around: the eigenvectors of their orientation
	// matrix, largest first (Jacobi's method). `share` is from 0 to 1, and the three add up to 1
	function axesOf(vectors) {
		const m = [0, 1, 2].map(i => [0, 1, 2].map(j => vectors.reduce((sum, v) => sum + v[i] * v[j], 0) / vectors.length)), v = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
		for (let turn = 0; turn < 60; turn++) {
			const [p, q] = [[0, 1], [0, 2], [1, 2]].sort((a, b) => Math.abs(m[b[0]][b[1]]) - Math.abs(m[a[0]][a[1]]))[0];
			if (Math.abs(m[p][q]) < 1e-14) break;
			const angle = 0.5 * Math.atan2(2 * m[p][q], m[q][q] - m[p][p]), c = Math.cos(angle), s = Math.sin(angle);
			for (let k = 0; k < 3; k++) { const a = m[k][p], b = m[k][q]; m[k][p] = c * a - s * b; m[k][q] = s * a + c * b; }
			for (let k = 0; k < 3; k++) { const a = m[p][k], b = m[q][k]; m[p][k] = c * a - s * b; m[q][k] = s * a + c * b; }
			for (let k = 0; k < 3; k++) { const a = v[k][p], b = v[k][q]; v[k][p] = c * a - s * b; v[k][q] = s * a + c * b; }
		}
		return [0, 1, 2].map(i => ({ share: m[i][i], line: lineFrom([v[0][i], v[1][i], v[2][i]]) })).sort((a, b) => b.share - a.share);
	}
	// What a set of planes adds up to: their average, the fold axis they'd share if they were
	// folded (square to the girdle of poles), and whether they look more like one or the other
	function summary(planes) {
		const axes = axesOf(planes.map(poleVector)), [first, second, third] = axes.map(({ share }) => Math.max(share, 1e-9));
		return { mean: planeFromPole(lineVector(axes[0].line)), axis: axes[2].line, shape: first > 0.85 ? 'cluster' : second > 0.12 && third < 0.12 && third < second / 2 ? 'girdle' : 'neither' };
	}

	// ── On the net ───────────────────────────────
	// Lower hemisphere: where a downward line comes out, as [right, up] in a circle of radius 1.
	// Equal area (Schmidt) keeps clusters fair, and equal angle (Wulff) keeps angles true
	function onNet({ trend, plunge }, equalAngle) {
		const out = equalAngle ? tan((90 - plunge) / 2) : Math.SQRT2 * sin((90 - plunge) / 2);
		return [out * sin(trend), out * cos(trend)];
	}
	const greatCircle = (plane, step = 3) => Array.from({ length: Math.round(180 / step) + 1 }, (_, i) => {
		const rake = i * step;  // the two ends are kept on the rim, not flipped to the other side
		return rake === 0 ? { trend: plane.strike, plunge: 0 } : rake === 180 ? { trend: around(plane.strike + 180), plunge: 0 } : lineFromRake(plane, rake);
	});

	return { sin, cos, tan, around, dot, cross, times, plus, unit, lineVector, lineFrom, dipDirection, strikeVector, dipVector, pole, poleVector, planeFromPole, intersection, angleBetween, angleOfPlanes, planeThrough, apparentDip, lineFromRake, rakeOf, around360, planeFromCore, coreFromPlane, trueThickness, threePoints, axesOf, summary, onNet, greatCircle };
})();
