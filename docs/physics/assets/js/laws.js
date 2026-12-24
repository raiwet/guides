// The physics. Nothing here touches the page. Metres, kilograms, seconds, newtons, joules, watts, pascals,
// volts, amps and ohms. Angles are in degrees.
const Laws = (function () {
	const G = 9.81, LIGHT = 299792458, PLANCK = 6.62607015e-34, CHARGE = 1.602176634e-19;  // gravity here, and the exact values from the SI
	const radians = degrees => degrees * Math.PI / 180, sin = angle => Math.sin(radians(angle)), cos = angle => Math.cos(radians(angle)), tan = angle => Math.tan(radians(angle));

	// ── Motion with a steady push: start speed u, end speed v, acceleration a, time t, distance s ──
	// Any three give the rest. Gives back a list: none if it can't happen, two if it could happen at two times
	function motion({ u = null, v = null, a = null, t = null, s = null }) {
		const has = (...all) => all.every(value => value !== null), roots = value => value < 0 ? [] : value === 0 ? [0] : [Math.sqrt(value), -Math.sqrt(value)];
		let found = [];
		if (has(u, v, a)) found = a === 0 ? [] : [{ u, v, a, t: (v - u) / a }];
		else if (has(u, v, t)) found = [{ u, v, a: (v - u) / t, t }];
		else if (has(u, v, s)) found = [{ u, v, a: (v * v - u * u) / (2 * s), t: 2 * s / (u + v) }];
		else if (has(u, a, t)) found = [{ u, v: u + a * t, a, t }];
		else if (has(u, t, s)) { const a = 2 * (s - u * t) / (t * t); found = [{ u, v: u + a * t, a, t }]; }
		else if (has(v, a, t)) found = [{ u: v - a * t, v, a, t }];
		else if (has(v, t, s)) { const u = 2 * s / t - v; found = [{ u, v, a: (v - u) / t, t }]; }
		else if (has(a, t, s)) { const u = s / t - a * t / 2; found = [{ u, v: u + a * t, a, t }]; }
		else if (has(u, a, s)) found = a === 0 ? [{ u, v: u, a, t: s / u }] : roots(u * u + 2 * a * s).map(v => ({ u, v, a, t: (v - u) / a }));
		else if (has(v, a, s)) found = a === 0 ? [{ u: v, v, a, t: s / v }] : roots(v * v - 2 * a * s).map(u => ({ u, v, a, t: (v - u) / a }));
		return found.filter(({ u, v, a, t }) => [u, v, a, t].every(Number.isFinite) && t >= -1e-12).map(one => ({ ...one, t: Math.max(0, one.t), s: (one.u + one.v) / 2 * one.t })).sort((one, other) => one.t - other.t);
	}
	// Thrown at a speed and an angle, from a height above where it lands. No air
	function thrown(speed, angle, height = 0, gravity = G) {
		const along = speed * cos(angle), up = speed * sin(angle), time = (up + Math.sqrt(up * up + 2 * gravity * height)) / gravity;
		return { along, up, time, far: along * time, top: height + (up > 0 ? up * up / (2 * gravity) : 0), landing: Math.hypot(along, up - gravity * time), at: t => [along * t, height + up * t - gravity * t * t / 2] };
	}

	// ── Forces ──
	const weight = mass => mass * G;
	// A block on a slope. grip is the friction coefficient
	function slope(mass, angle, grip) {
		const down = weight(mass) * sin(angle), into = weight(mass) * cos(angle), most = grip * into, slides = down > most + 1e-9;
		return { down, into, most, slides, speeding: slides ? (down - most) / mass : 0, steepest: Math.atan(grip) * 180 / Math.PI };
	}
	const turning = (force, arm) => force * arm;

	// ── Energy and momentum ──
	const moving = (mass, speed) => mass * speed * speed / 2, lifted = (mass, height) => weight(mass) * height;
	function collide(m1, v1, m2, v2, stick) {
		if (stick) { const v = (m1 * v1 + m2 * v2) / (m1 + m2); return [v, v]; }
		return [((m1 - m2) * v1 + 2 * m2 * v2) / (m1 + m2), ((m2 - m1) * v2 + 2 * m1 * v1) / (m1 + m2)];
	}

	// ── Fluids and heat ──
	const pressure = (density, depth) => density * G * depth;
	const under = (thing, fluid) => Math.min(1, thing / fluid);  // the share of a floating thing that's below the surface
	const gradient = density => density * G / 1000;  // kPa for each metre down
	// The temperature of 1 kg of water that started as ice at −20 °C, after this many kJ
	function warmed(heat) {
		const { HEAT, MELT, BOIL, STEAM } = Substances, ice = 20 * HEAT.ice[1], water = 100 * HEAT.water[1];
		if (heat <= ice) return { at: -20 + heat / HEAT.ice[1], what: 'ice' };
		if (heat <= ice + MELT) return { at: 0, what: 'melting', part: (heat - ice) / MELT };
		if (heat <= ice + MELT + water) return { at: (heat - ice - MELT) / HEAT.water[1], what: 'water' };
		if (heat <= ice + MELT + water + BOIL) return { at: 100, what: 'boiling', part: (heat - ice - MELT - water) / BOIL };
		return { at: 100 + (heat - ice - MELT - water - BOIL) / STEAM, what: 'steam' };
	}

	// ── Waves and light ──
	// Going from one stuff into another. null if it all bounces back instead
	function bend(angle, from, to) { const ratio = from * sin(angle) / to; return ratio > 1 ? null : Math.asin(ratio) * 180 / Math.PI; }
	const critical = (from, to) => from > to ? Math.asin(to / from) * 180 / Math.PI : null;
	const photon = length => PLANCK * LIGHT / length / CHARGE;  // in electronvolts

	// ── Electricity ──
	// Any two of volts, amps, ohms and watts give the rest
	function circuit({ V = null, I = null, R = null, P = null }) {
		if (V !== null && I !== null) return { V, I, R: V / I, P: V * I };
		if (V !== null && R !== null) return { V, I: V / R, R, P: V * V / R };
		if (I !== null && R !== null) return { V: I * R, I, R, P: I * I * R };
		if (V !== null && P !== null) return { V, I: P / V, R: V * V / P, P };
		if (I !== null && P !== null) return { V: P / I, I, R: P / (I * I), P };
		return { V: Math.sqrt(P * R), I: Math.sqrt(P / R), R, P };
	}
	const inRow = list => list.reduce((sum, value) => sum + value, 0), sideBySide = list => 1 / list.reduce((sum, value) => sum + 1 / value, 0);

	// ── Decay ──
	const left = (time, half) => 0.5 ** (time / half), age = (left, half) => -Math.log2(left) * half;

	return { G, LIGHT, PLANCK, CHARGE, sin, cos, tan, motion, thrown, weight, slope, turning, moving, lifted, collide, pressure, under, gradient, warmed, bend, critical, photon, circuit, inRow, sideBySide, left, age };
})();
