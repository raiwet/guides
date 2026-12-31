// The sums: moving plates, stretching, floating, bending, wedges and wearing down. Nothing here touches the page.
// Where each comes from, and what it was tested against, is in about/tectonics.md.
const Sums = (function () {
	const rad = Math.PI / 180, EARTH = 6371;  // km
	const ROCK = { crust: 2800, mantle: 3300, water: 1030, fill: 2500, load: 2700 };  // kg/m³

	// ── Plates turning about poles. A pole is { north, east, turn }: degrees, and degrees in a million years ──
	const vector = ({ north, east, turn = 1 }) => [Math.cos(north * rad) * Math.cos(east * rad), Math.cos(north * rad) * Math.sin(east * rad), Math.sin(north * rad)].map(value => value * turn);
	const cross = ([a, b, c], [d, e, f]) => [b * f - c * e, c * d - a * f, a * e - b * d];
	const less = (a, b) => a.map((value, i) => value - b[i]);
	// How one plate moves past another at a place: mm a year, the direction in degrees from north, and the parts of it
	function motion(one, other, north, east) {
		const turn = less(vector(one), other ? vector(other) : [0, 0, 0]).map(value => value * rad), [x, y, z] = cross(turn, vector({ north, east })).map(value => value * EARTH);  // km in a million years is mm a year
		const [sinE, cosE, sinN, cosN] = [Math.sin(east * rad), Math.cos(east * rad), Math.sin(north * rad), Math.cos(north * rad)], up = -sinN * cosE * x - sinN * sinE * y + cosN * z, over = -sinE * x + cosE * y;
		return { speed: Math.hypot(up, over), heading: (Math.atan2(over, up) / rad + 360) % 360, north: up, east: over };
	}
	const NAMES = ['north', 'northeast', 'east', 'southeast', 'south', 'southwest', 'west', 'northwest'], toward = heading => NAMES[Math.round(heading / 45) % 8];
	const fromPole = (turn, away) => turn * rad * EARTH * Math.sin(away * rad);  // mm a year, so many degrees from the pole

	// ── Oceans ──
	const wide = (speed, years) => speed * 10 * years;  // km, from cm a year and million years
	const depth = age => age < 20 ? 2.6 + 0.365 * Math.sqrt(age) : 5.651 - 2.473 * Math.exp(-0.0278 * age);  // km (Stein and Stein, 1992)
	// How much heavier a column of sea floor is than the mantle it sits on, as kg/m³ on average. Above zero, it can sink
	function sinks(age) { const thick = 2.32 * Math.sqrt(age * 31.5576), mantle = Math.max(0, thick - 7), whole = 7 + mantle; return (7 * (2900 - ROCK.mantle) + mantle * 64) / whole; }  // 31.56: km² in a million years, at 1 mm² a second

	// ── Stretching (McKenzie, 1978): plate 125 km thick, 1,333 °C at its base ──
	const PLATE = 125, HOT = 3.28e-5 * 1333, DENSE = 3330, LIGHT = 2800, TAU = PLATE ** 2 / (Math.PI ** 2 * 0.804 * 31.5576);  // million years
	function stretched(times, years, crust = 31.2) {
		const first = PLATE * ((DENSE - LIGHT) * crust / PLATE * (1 - HOT * crust / (2 * PLATE)) - HOT * DENSE / 2) * (1 - 1 / times) / (DENSE * (1 - HOT) - ROCK.water);
		const most = 4 * PLATE * DENSE * HOT / (Math.PI ** 2 * (DENSE - ROCK.water)) * times / Math.PI * Math.sin(Math.PI / times), later = most * (1 - Math.exp(-years / TAU));
		return { first, later, most, total: first + later, crust: crust / times };  // km, under water
	}
	const filled = (deep, fill = ROCK.fill) => deep * (DENSE - ROCK.water) / (DENSE - fill);  // the same, with sediment in place of water

	// ── Floating (Airy). Crust 35 km thick is taken to stand at sea level ──
	const LEVEL = 35, REBOUND = 1 - ROCK.crust / ROCK.mantle;  // the share of what's worn off that a mountain loses in height
	const height = thick => thick >= LEVEL ? (thick - LEVEL) * REBOUND : (thick - LEVEL) * (ROCK.mantle - ROCK.crust) / (ROCK.mantle - ROCK.water);
	const thickness = high => LEVEL + high / REBOUND;
	// ── Wearing down (Ahnert, 1970): 0.1535 m in a thousand years for each km of height. Years in millions, heights in km ──
	const WEAR = 0.1535, HALF = Math.LN2 / (WEAR * REBOUND);
	const worn = (high, years) => { const left = high * Math.exp(-WEAR * REBOUND * years); return { left, off: (high - left) / REBOUND, rate: WEAR * left }; };  // rate: km in a million years, the same as mm a year

	// ── Shortening ──
	const shorten = (before, after, thick = LEVEL) => ({ short: before - after, share: (before - after) / before, thick: thick * before / after });
	const exhumed = (heat, gradient, age, surface = 10) => { const deep = (heat - surface) / gradient; return { deep, rate: deep / age }; };  // km, and km in a million years

	// ── A plate bending under a mountain belt (a uniform load on an unbroken elastic plate) ──
	function bend({ stiff, high, wide }) {
		const strength = 7e10 * (stiff * 1000) ** 3 / (12 * (1 - 0.25 ** 2)), pull = (ROCK.mantle - ROCK.fill) * 9.81, reach = (4 * strength / pull) ** 0.25 / 1000, push = ROCK.load * high / (ROCK.mantle - ROCK.fill) / 2, one = far => Math.exp(-far / reach) * Math.cos(far / reach);
		const at = x => x >= 0 ? push * (one(x) - one(x + wide)) : x >= -wide ? push * (2 - one(-x) - one(x + wide)) : push * (one(-x - wide) - one(-x));  // km down, x km from the front of the mountains
		let edge = 0; while (at(edge) > 0 && edge < 3000) edge += 1;
		let bulge = edge; while (at(bulge + 1) < at(bulge) && bulge < 4000) bulge += 1;
		return { at, reach, deep: at(0), edge, bulge, rise: -at(bulge) * 1000 };  // rise in metres
	}

	// ── A wedge of rock pushed from behind (Dahlen, 1984, with no cohesion, on land). Frictions, and pore pressure from 0 to 1 ──
	function wedge({ inside, base, pressure, basePressure = pressure, dip }) {
		const strong = Math.atan(inside), weak = Math.atan((1 - basePressure) / (1 - pressure) * base), half = angle => { const ratio = Math.sin(angle) / Math.sin(strong); return ratio > 1 ? NaN : (Math.asin(ratio) - angle) / 2; }, target = half(weak);
		if (!(weak < strong)) return null;
		const taper = slope => slope + dip - target + half(Math.atan(Math.tan(slope) / (1 - pressure)));  // zero at the critical slope. Angles in radians below
		dip *= rad;
		let low = -dip, high = Math.atan((1 - pressure) * inside) * 0.9999;
		if (taper(low) > 0 || taper(high) < 0) return null;
		for (let i = 0; i < 80; i++) { const middle = (low + high) / 2; if (taper(middle) > 0) high = middle; else low = middle; }
		return { slope: low / rad, taper: (low + dip) / rad };
	}

	const tilt = latitude => Math.atan(2 * Math.tan(latitude * rad)) / rad, latitude = tilt => Math.atan(Math.tan(tilt * rad) / 2) / rad;
	return { ROCK, LEVEL, REBOUND, WEAR, HALF, TAU, motion, toward, fromPole, wide, depth, sinks, stretched, filled, height, thickness, worn, shorten, exhumed, bend, wedge, tilt, latitude };
})();
