// Stress, strain and what rock does about them: the sums that aren't about directions. Nothing here touches the page.
// Stresses are in megapascals (MPa), and squeezing is above zero. mu is how rough a surface is: 0.6 to 0.85 for most rock (Byerlee, 1978)
const Forces = (function () {
	const { sin, cos, tan, dot, cross, times, plus, unit, lineVector, lineFrom, poleVector, strikeVector, dipVector } = Geometry;
	const degrees = angle => angle * 180 / Math.PI;

	// ── Mohr's circle ────────────────────────────
	// The push square to a surface (normal) and along it (shear). angle is between the surface and the hardest push
	const onPlane = (most, least, angle) => ({ normal: (most + least) / 2 - (most - least) / 2 * cos(2 * angle), shear: (most - least) / 2 * sin(2 * angle) });
	const friction = mu => degrees(Math.atan(mu));  // as an angle
	const breaksAt = mu => 45 - friction(mu) / 2;  // new faults, measured from the hardest push
	const locksAt = mu => 90 - friction(mu);  // old ones stop sliding at twice that, unless water holds them open
	// How many times harder the hardest push has to be than the weakest, to move an old fault at this angle from it. Infinity: it's locked
	const restart = (mu, angle) => { const left = 1 - mu * tan(angle); return angle <= 0 || left <= 1e-9 ? Infinity : (1 + mu / tan(angle)) / left; };
	// Unbroken rock: how far the hardest push is from breaking it. Above 1, it's broken. grip is what holds it together with no push at all
	function strength({ most, least, water = 0, mu, grip }) {
		const turn = Math.sqrt(1 + mu * mu), needed = 2 * grip * (turn + mu) + (least - water) * (turn + mu) ** 2;
		return { needed: needed + water, share: needed > 0 ? (most - water) / needed : Infinity };
	}

	// ── A fault, with a push from above and two from the sides ──
	// up is the weight of rock, big and small the two from the sides, and towards the direction of big. Gives the push on a plane, how
	// close it is to slipping (tendency), and the way the side above would go
	function onFault(plane, { up, big, small, towards, water = 0 }) {
		const axes = [[[0, 0, 1], up], [[sin(towards), cos(towards), 0], big], [[cos(towards), -sin(towards), 0], small]], out = times(poleVector(plane), -1);
		const pull = plus(...axes.map(([axis, size]) => times(axis, -size * dot(axis, out)))), normal = -dot(pull, out), along = plus(pull, times(out, normal)), shear = Math.hypot(...along);
		const way = shear < 1e-6 ? null : unit(along);  // the rock above drags the rock below along with it, so this is the way the upper side goes
		return { normal, shear, water, tendency: normal - water > 0 ? shear / (normal - water) : Infinity, way, opens: normal < water };
	}
	// What to call a movement: way is the direction the side above went
	function nameSlip(plane, way) {
		const side = dot(way, strikeVector(plane)), down = dot(way, dipVector(plane)), steep = degrees(Math.atan2(Math.abs(down), Math.abs(side))), dip = down > 0 ? 'normal' : 'reverse', sideways = side > 0 ? 'left' : 'right';
		return { rake: Geometry.rakeOf(plane, lineFrom(way)), dip, sideways, steep, name: steep > 70 ? dip : steep < 20 ? `${sideways}-lateral` : `${dip} and ${sideways}-lateral` };
	}

	// Which way the side above went, from a shear sense seen on a face or in core. Null if it can't be told
	//   seenOn    the line, the direction you were looking, and which way the upper side went: right, left, up or down
	//   seenInCore   whether the up-hole side went the way the line's gamma points (isAlong), or the other way
	function seenOn({ plane, line, looking, went }) {
		const along = lineVector(line), out = poleVector(plane), held = plus(along, times(out, -dot(along, out))), way = unit(held), right = [cos(looking), -sin(looking), 0], part = went === 'up' || went === 'down' ? way[2] * (went === 'up' ? 1 : -1) : dot(way, right) * (went === 'right' ? 1 : -1);
		return Math.abs(part) < 0.17 ? null : times(way, Math.sign(part));
	}
	function seenInCore({ hole, alpha, beta, gamma, isAlong }) {
		const plane = Geometry.planeFromCore(hole, alpha, beta), arrow = Geometry.arrowInCore(hole, alpha, beta, gamma), isAbove = dot(lineVector(hole), poleVector(plane)) >= 0;  // the hole goes down through it, so the up-hole side is the upper side
		return { plane, way: times(arrow, isAlong === isAbove ? 1 : -1) };
	}

	// ── How far a fault moved ────────────────────
	// From how far a bed looks shifted along the fault on a map, and the way it slid. Null if it slid along the bed, which shifts nothing
	function slipFrom({ fault, bed, shift, rake }) {
		const way = plus(times(strikeVector(fault), cos(rake)), times(dipVector(fault), sin(rake))), across = poleVector(bed), part = dot(across, way), seen = dot(across, strikeVector(fault));
		if (Math.abs(part) < 0.02) return null;
		const slip = Math.abs(shift * seen / part);
		return { slip, sideways: Math.abs(slip * cos(rake)), dip: Math.abs(slip * sin(rake)), up: Math.abs(slip * sin(rake) * sin(fault.dip)), heave: Math.abs(slip * sin(rake) * cos(fault.dip)) };
	}

	// ── Strain ───────────────────────────────────
	const shearFrom = angle => 2 / tan(2 * angle);  // from the angle between the foliation and the zone: 45 degrees is none
	const stretchOf = shear => ({ long: (shear + Math.sqrt(shear * shear + 4)) / 2, thin: (Math.sqrt(shear * shear + 4) - shear) / 2 });
	const waves = (thick, times) => 2 * Math.PI * thick * Math.cbrt(times / 6);  // how far apart folds start, for a stiff bed so many times stiffer than what's around it (Biot, 1961)

	// ── How strong the crust is ──────────────────
	// Down to where quartz starts to flow, faults hold it up. Below, it's how fast quartz creeps. A sketch: strike-slip faults, water in the
	// cracks, and wet quartz (Hirth and others, 2001), for a warmth in degrees for each km and a stretching rate in a second
	const cracks = deep => 1.2 * 2.7 * 9.81 * deep * (1 - 1 / 2.7);
	const flows = (deep, warm, rate = 1e-12) => { const kelvin = 283 + warm * deep, wet = 5 + 9.81 * deep; return (rate / (10 ** -11.2 * wet * Math.exp(-135000 / 8.314 / kelvin))) ** 0.25; };
	function turnsAt(warm, rate) { let deep = 1; while (deep < 60 && flows(deep, warm, rate) > cracks(deep)) deep += 0.05; return deep; }

	// ── On the ground ────────────────────────────
	// Thickness from a walk across a bed: so far, towards a direction, climbing at slope (below zero for down)
	const acrossBed = (bed, { far, towards, slope = 0 }) => Math.abs(far * dot(poleVector(bed), lineVector({ trend: towards, plunge: -slope })));
	// How far straight down to a bed, from a place so far away from where it comes up, and rise higher than it. Below zero: it's overhead
	const depthTo = (bed, { far, towards, rise = 0 }) => far * tan(bed.dip) * cos(towards - bed.strike - 90) + rise;
	const stretched = (dip, times) => degrees(Math.atan(tan(dip) * times));  // how steep it's drawn on a section that's been stretched upward

	// ── Small faults beside a big one ────────────
	// Angles from the big fault's strike, clockwise for right-lateral. Each is where it starts, before anything turns
	const BESIDE = [
		{ id: 'R', name: 'R shears', turn: 15, same: true, what: 'Short faults that go the same way as the big one. Usually the first to form' },
		{ id: 'R2', name: 'R′ shears', turn: 75, same: false, what: 'Short faults that go the other way' },
		{ id: 'P', name: 'P shears', turn: -15, same: true, what: 'Later faults that join the first ones up, and go the same way' },
		{ id: 'T', name: 'Open cracks and veins', turn: 45, what: 'They open straight apart. Dykes and normal faults line up with them' },
		{ id: 'F', name: 'Folds and thrusts', turn: -45, what: 'Square to the hardest push' },
	];
	const beside = (strike, isRight) => BESIDE.map(one => ({ ...one, strike: ((strike + (isRight ? one.turn : -one.turn)) % 180 + 180) % 180 }));

	// ── Rock faces ───────────────────────────────
	// Could blocks slide out of a face? It's only about directions: no water, blasting or strength. grip is the friction angle
	const apart = (a, b) => Math.abs(((a - b) % 360 + 540) % 360 - 180), dipWay = plane => plane.strike + 90;
	const faceAlong = (face, towards) => degrees(Math.atan(tan(face.dip) * cos(towards - dipWay(face))));  // how steep the face is in a direction
	function slides(face, plane, grip, wide = 20) { const off = apart(dipWay(plane), dipWay(face)); return { off, near: off <= wide, daylights: plane.dip < face.dip, steep: plane.dip > grip, could: off <= wide && plane.dip < face.dip && plane.dip > grip }; }
	function topples(face, plane, grip, wide = 20) { const off = apart(dipWay(plane), dipWay(face) + 180); return { off, could: off <= wide && 90 - plane.dip <= face.dip - grip }; }
	function wedge(face, one, two, grip) { const line = Geometry.intersection(one, two); if (!line) return null; const seen = faceAlong(face, line.trend); return { line, seen, daylights: seen > 0 && line.plunge < seen, steep: line.plunge > grip, could: seen > 0 && line.plunge < seen && line.plunge > grip }; }

	return { onPlane, friction, breaksAt, locksAt, restart, strength, onFault, nameSlip, seenOn, seenInCore, slipFrom, shearFrom, stretchOf, waves, cracks, flows, turnsAt, acrossBed, depthTo, stretched, BESIDE, beside, faceAlong, slides, topples, wedge };
})();
