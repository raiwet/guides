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
	// A line lying in a plane, in core. gamma is measured in the plane, clockwise looking down the hole, from the down-hole end of the ellipse
	function arrowInCore(hole, alpha, beta, gamma) {  // as a direction, which can point up: gamma 0 is towards the down-hole end, and 180 the up-hole end
		const axis = lineVector(hole), out = around360(hole, beta), long = plus(times(axis, cos(alpha)), times(out, sin(alpha)));
		return turned(long, plus(times(axis, sin(alpha)), times(out, -cos(alpha))), gamma);
	}
	const lineInCore = (...core) => lineFrom(arrowInCore(...core));
	// Every plane that fits the alphas from two or more holes with no orientation: [{ hole, alpha }]. Two give up to four, best first.
	// off is the most any alpha is wrong by, in degrees. With more than two, the answer is nudged until it fits them all as well as it can
	function planesFromAlphas(readings) {
		const axes = readings.map(({ hole }) => lineVector(hole)), wanted = readings.map(({ alpha }) => alpha), misses = normal => axes.map((axis, i) => asin(Math.abs(dot(axis, normal))) - wanted[i]), miss = normal => misses(normal).reduce((sum, by) => sum + by * by, 0), found = [];
		for (let i = 0; i < axes.length; i++) for (let j = i + 1; j < axes.length; j++) for (const side of [1, -1]) {
			const [a, b] = [axes[i], axes[j]], c = dot(a, b), square = 1 - c * c;
			if (square < 0.0003) continue;  // under a degree apart: the same hole twice
			const [one, two] = [sin(wanted[i]), side * sin(wanted[j])], p = (one - c * two) / square, q = (two - c * one) / square, left = (1 - (p * p + q * q + 2 * p * q * c)) / square;
			if (left < -0.02) continue;  // the two rings miss each other
			for (const way of [1, -1]) found.push(unit(plus(times(a, p), times(b, q), times(cross(a, b), way * Math.sqrt(Math.max(0, left))))));
		}
		if (readings.length > 2) for (let i = 0; i < found.length; i++) for (let step = 4; step > 0.01; step /= 1.6) for (let go = 0; go < 6; go++) {
			const side = unit(cross(found[i], Math.abs(found[i][2]) < 0.9 ? [0, 0, 1] : [1, 0, 0])), tries = [side, cross(found[i], side)].flatMap(about => [step, -step].map(angle => turned(found[i], about, angle))), best = tries.reduce((a, b) => miss(b) < miss(a) ? b : a);
			if (miss(best) >= miss(found[i])) break;
			found[i] = best;
		}
		return found.sort((a, b) => miss(a) - miss(b)).filter((normal, i, all) => all.findIndex(other => angleBetween(other, normal) < 1.5) === i).map(normal => ({ ...planeFromPole(normal), off: Math.max(...misses(normal).map(Math.abs)) }));
	}

	// ── Turning things ───────────────────────────
	// One direction about another, clockwise as you look along it
	function turned(vector, about, angle) {
		const axis = unit(about);
		return plus(times(vector, cos(angle)), times(cross(axis, vector), sin(angle)), times(axis, dot(axis, vector) * (1 - cos(angle))));
	}
	// Laying a tilted bed flat, and what that does to a direction in it. An upside-down bed has to go back past vertical
	const layFlat = (bed, vector, isOverturned) => turned(vector, strikeVector(bed), isOverturned ? 180 - bed.dip : -bed.dip);

	// ── A fold, from its two sides ───────────────
	// between is the angle between the limbs, and axial the surface halfway. over: which limb is upside down, 1 or 2, if either is
	function foldFrom(one, two, over) {
		const young = [one, two].map((plane, i) => times(poleVector(plane), over === i + 1 ? 1 : -1)), across = plus(young[0], times(young[1], -1));
		return { axis: intersection(one, two), between: 180 - acos(dot(...young)), axial: long(across) < 1e-6 ? null : planeFromPole(across) };
	}

	// ── Three points on a surface ────────────────
	// Each { east, north, up }, in the same unit. Null if they're in a straight line
	function threePoints(a, b, c) {
		const from = (one, other) => [other.east - one.east, other.north - one.north, other.up - one.up];
		const across = cross(from(a, b), from(a, c));
		return long(across) < 1e-9 * Math.max(1, long(from(a, b)) * long(from(a, c))) ? null : planeFromPole(across);
	}

	// ── Reading and writing planes ───────────────
	// However someone wrote it: 045/60, 045/60 SE, N45E 60SE, or 60/135 if isDirection. Letters at the end settle which side it dips to. Null if it can't be read
	const LETTERS = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
	function planeFromText(text, isDirection) {
		const plain = String(text).toUpperCase().replace(/\u2212/g, '-').replace(/[°′']/g, ' '), quarter = plain.match(/([NS])\s*(\d+(?:\.\d+)?)\s*([EW])[\s,;/]+(\d+(?:\.\d+)?)\s*([NSEW]{1,3})?\s*$/), numbers = quarter ? null : plain.match(/(\d+(?:\.\d+)?)[\s,;/]+-?(\d+(?:\.\d+)?)\s*([NSEW]{1,3})?\s*$/);
		if (!quarter && !numbers) return null;
		let strike, dip, letters;
		if (quarter) { const turn = Number(quarter[2]); if (turn > 90) return null; strike = around((quarter[1] === 'N' ? 0 : 180) + (quarter[1] === 'N' ? 1 : -1) * (quarter[3] === 'E' ? 1 : -1) * turn); dip = Number(quarter[4]); letters = quarter[5]; }
		else { const [first, second] = [Number(numbers[1]), Number(numbers[2])], towards = isDirection && !numbers[3]; if ((towards ? second : first) > 360) return null; strike = around(towards ? second - 90 : first); dip = towards ? first : second; letters = numbers[3]; }
		if (dip > 90 || (quarter && !letters)) return null;
		if (letters) { const way = LETTERS.indexOf(letters) * 22.5; if (way < 0) return null; const off = cos(strike + 90 - way); if (Math.abs(off) < 0.2) return null; if (off < 0) strike = around(strike + 180); }  // letters along the strike can't be right
		return { strike, dip };
	}
	function inQuarters({ strike, dip }) {
		const line = Math.round(strike) % 180, two = value => String(Math.round(value)).padStart(2, '0');
		return `${line === 0 ? 'N\u2013S' : line === 90 ? 'E\u2013W' : line < 90 ? `N${line}E` : `N${180 - line}W`} ${two(dip)}${dip > 0.5 && dip < 89.5 ? LETTERS[Math.round(around(strike + 90) / 45) % 8 * 2] : ''}`;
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

	// How tightly directions gather (Fisher's statistics): kappa is bigger the tighter they are, and sure is how far off the average could
	// be, 19 times out of 20. Which end of each line is which doesn't matter
	function spread(vectors) {
		const middle = lineVector(axesOf(vectors)[0].line), sum = long(plus(...vectors.map(v => dot(v, middle) < 0 ? times(v, -1) : v))), many = vectors.length;
		if (many < 2 || many - sum < 1e-9) return { mean: lineFrom(middle), kappa: Infinity, sure: 0 };
		return { mean: lineFrom(middle), kappa: (many - 1) / (many - sum), sure: acos(1 - (many - sum) / sum * (20 ** (1 / (many - 1)) - 1)) };
	}
	// How crowded a direction is, as so many times what an even scatter would give
	const crowding = (vectors, at, tight = 30) => vectors.reduce((all, v) => all + tight * Math.exp(tight * (Math.abs(dot(v, at)) - 1)), 0) / vectors.length;

	// ── On the net ───────────────────────────────
	// Lower hemisphere: where a downward line comes out, as [right, up] in a circle of radius 1.
	// Equal area (Schmidt) keeps clusters fair, and equal angle (Wulff) keeps angles true
	function onNet({ trend, plunge }, equalAngle) {
		const out = equalAngle ? tan((90 - plunge) / 2) : Math.SQRT2 * sin((90 - plunge) / 2);
		return [out * sin(trend), out * cos(trend)];
	}
	// And back again: the line at a place on the net, or null outside it
	function offNet(right, up, equalAngle) {
		const out = Math.hypot(right, up);
		return out > 1 ? null : { trend: around(atan2(right, up)), plunge: 90 - 2 * (equalAngle ? atan2(out, 1) : asin(out / Math.SQRT2)) };
	}
	const greatCircle = (plane, step = 3) => Array.from({ length: Math.round(180 / step) + 1 }, (_, i) => {
		const rake = i * step;  // the two ends are kept on the rim, not flipped to the other side
		return rake === 0 ? { trend: plane.strike, plunge: 0 } : rake === 180 ? { trend: around(plane.strike + 180), plunge: 0 } : lineFromRake(plane, rake);
	});

	return { sin, cos, tan, around, dot, cross, times, plus, unit, lineVector, lineFrom, dipDirection, strikeVector, dipVector, pole, poleVector, planeFromPole, intersection, angleBetween, angleOfPlanes, planeThrough, apparentDip, lineFromRake, rakeOf, around360, planeFromCore, coreFromPlane, trueThickness, arrowInCore, lineInCore, planesFromAlphas, turned, layFlat, foldFrom, planeFromText, inQuarters, threePoints, axesOf, summary, spread, crowding, onNet, offNet, greatCircle };
})();
