// The sums: how water moves through the ground, what a well does to it, and what's dissolved in it.
// Metres, days, and mg/L, unless it says otherwise. Nothing here touches the page.
const Water = (function () {
	const DAY = 86400, sum = list => list.reduce((a, b) => a + b, 0), log = Math.log10;
	// Pumping rates, in m³ a day
	const RATES = { day: 1, second: 86.4, minute: 1.44, imperial: 6.546, american: 5.451 };

	// ── Moving through the ground ──
	const darcy = ({ k, gradient, area }) => k * gradient * area, speed = ({ k, gradient, porosity }) => k * gradient / porosity;
	// layers: [{ k, thick }]. Along them, the fastest wins. Across them, the slowest does
	const along = layers => sum(layers.map(({ k, thick }) => k * thick)) / sum(layers.map(({ thick }) => thick)), across = layers => sum(layers.map(({ thick }) => thick)) / sum(layers.map(({ k, thick }) => thick / k));
	// Hazen's rule for clean sand: the size that a tenth of the grains are finer than, in mm, to m a day
	const hazen = size => 0.01 * size * size * DAY;
	// The slope of the water between three wells: [{ x, y, head }], x east and y north. to is which way it flows, in degrees from north
	function three([a, b, c]) {
		const [x1, y1, h1] = [b.x - a.x, b.y - a.y, b.head - a.head], [x2, y2, h2] = [c.x - a.x, c.y - a.y, c.head - a.head], area = x1 * y2 - x2 * y1;
		if (Math.abs(area) < 1e-6 * Math.max(Math.hypot(x1, y1), Math.hypot(x2, y2)) ** 2) return null;
		const east = (h1 * y2 - h2 * y1) / area, north = (x1 * h2 - x2 * h1) / area; return { east, north, gradient: Math.hypot(east, north), to: (Math.atan2(-east, -north) * 180 / Math.PI + 360) % 360 };
	}
	const POINTS = ['north', 'northeast', 'east', 'southeast', 'south', 'southwest', 'west', 'northwest'], compass = to => POINTS[Math.round(to / 45) % 8];
	// Between a shallow and a deep pipe. Above zero is down
	const upright = ({ shallow, deep, apart }) => (shallow - deep) / apart;

	// ── Wells ──
	// The well function, W(u): a series for small u, and a continued fraction for big
	function wellOf(u) {
		if (u > 1) { let bottom = u + 1, d = 1 / bottom, c = 1e300, out = d; for (let i = 1; i < 200; i++) { const a = -i * i; bottom += 2; d = 1 / (a * d + bottom); c = bottom + a / c; out *= c * d; } return out * Math.exp(-u); }
		let term = 1, total = -0.5772156649015329 - Math.log(u); for (let n = 1; n < 60; n++) { term *= -u / n; total -= term / n; } return total;
	}
	const theis = ({ rate, trans, store, far, days }) => rate / (4 * Math.PI * trans) * wellOf(far * far * store / (4 * trans * days));
	const steady = ({ rate, trans, near, edge }) => rate / (2 * Math.PI * trans) * Math.log(edge / near);
	function fit(points) { const n = points.length, x = sum(points.map(([a]) => a)) / n, y = sum(points.map(([, b]) => b)) / n, slope = sum(points.map(([a, b]) => (a - x) * (b - y))) / sum(points.map(([a]) => (a - x) ** 2)); return { slope, start: y - slope * x }; }
	// A straight line through late drawdown (Cooper and Jacob). rows: [[minutes, metres]]. far is left out for the pumped well.
	// from and to are the minutes to use, if someone's picked them. bend is how much steeper the second half is than the first
	function straight({ rows, rate, far, from: start, to: end }) {
		const good = rows.filter(([t, s]) => t > 0 && s > 0 && t >= (start ?? 0) && t <= (end ?? Infinity)); if (good.length < 4) return null;
		// Early points curve by themselves, so a line that seems to get steeper only counts once they're past
		const bendOf = used => { if (used.length < 6) return 1; const half = Math.ceil(used.length / 2), [one, two] = [used.slice(0, half), used.slice(-half)].map(list => fit(list.map(([t, s]) => [log(t), s]))), u = far ? 0.5625 * 10 ** (-one.start / one.slope) / used[0][0] : 0; return !(one.slope > 0) || (two.slope > one.slope && u > 0.1) ? 1 : two.slope / one.slope; };
		if (start !== undefined || end !== undefined) { const { slope, start: at } = fit(good.map(([t, s]) => [log(t), s])); if (!(slope > 0)) return null; const trans = Math.LN10 * rate / (4 * Math.PI * slope), zero = 10 ** (-at / slope); return { slope, start: at, trans, zero, store: far ? 2.25 * trans * (zero / 1440) / far ** 2 : null, used: good.length, bend: bendOf(good) }; }
		let used = good.slice(Math.floor(good.length / 3)), made;
		for (let i = 0; i < 12; i++) {
			const { slope, start } = fit(used.map(([t, s]) => [log(t), s])); if (!(slope > 0)) return null;
			const trans = Math.LN10 * rate / (4 * Math.PI * slope), zero = 10 ** (-start / slope), store = far ? 2.25 * trans * (zero / 1440) / far ** 2 : null; made = { slope, start, trans, store, zero, used: used.length };
			if (!far) break; const from = far * far * store / (4 * trans * 0.05) * 1440, next = good.filter(([t]) => t >= from); if (next.length < 4) { made.early = true; break; } if (next.length === used.length) break; used = next;
		}
		return { ...made, bend: bendOf(good.slice(Math.floor(good.length / 3))) };
	}
	// Water rising after the pump stops. rows: [[minutes since it stopped, metres still down]], after pumping for so many minutes
	function rising({ rows, rate, pumped }) { const good = rows.filter(([t]) => t > 0); if (good.length < 3) return null; const { slope, start } = fit(good.map(([t, s]) => [log((pumped + t) / t), s])); return slope > 0 ? { slope, start, trans: Math.LN10 * rate / (4 * Math.PI * slope) } : null; }
	// A slug test, Hvorslev's way. rows: [[seconds, metres from rest]], pipe and hole are radii, long is the screen. K in m a day
	function slug({ rows, pipe, hole, long }) { const first = rows[0]?.[1], good = rows.filter(([, h]) => h / first > 0.02); if (good.length < 3) return null; const { slope } = fit(good.map(([t, h]) => [t, Math.log(h / first)])); if (!(slope < 0)) return null; const lag = -1 / slope; return { lag, k: pipe * pipe * Math.log(long / hole) / (2 * long * lag) * DAY }; }
	// How long a well could keep going for twenty years, using 70% of its room (Farvolden's Q20, used on the Prairies)
	const twenty = ({ trans, room }) => 0.68 * trans * room * 0.7;
	// Litres in each metre of pipe
	const holds = across => Math.PI / 4 * across * across * 1000;

	// ── Where a well's water comes from ──
	const capture = ({ rate, trans, gradient }) => ({ wide: rate / (trans * gradient), beside: rate / (2 * trans * gradient), below: rate / (2 * Math.PI * trans * gradient) });
	const circle = ({ rate, days, porosity, thick }) => Math.sqrt(rate * days / (Math.PI * porosity * thick));
	const held = ({ sticks, bulk = 1.8, porosity }) => 1 + bulk * sticks / porosity;
	// Water running into a pit in sand. wet is the metres of water before, and left is what's left at the pit. K in m a day
	function pit({ k, wet, left, area }) { const near = Math.sqrt(area / Math.PI), reach = near + 3000 * (wet - left) * Math.sqrt(k / DAY); return { near, reach, rate: Math.PI * k * (wet * wet - left * left) / Math.log(reach / near) }; }
	// Will the bottom of a dig lift? cover is the clay left, and push is how high the water below it would stand above the clay's base
	const lift = ({ cover, push, heavy = 2 }) => cover * heavy / push;

	// ── What's in it ── ions in mg/L, by symbol
	const WEIGHS = { ca: 20.04, mg: 12.15, na: 22.99, k: 39.1, hco3: 61.02, co3: 30, so4: 48.03, cl: 35.45, no3: 62 }, PLUS = ['ca', 'mg', 'na', 'k'], MINUS = ['hco3', 'co3', 'so4', 'cl', 'no3'];
	const charges = ions => Object.fromEntries(Object.entries(WEIGHS).map(([name, weight]) => [name, (ions[name] ?? 0) / weight]));
	function water(ions) {
		const c = charges(ions), plus = sum(PLUS.map(name => c[name])), minus = sum(MINUS.map(name => c[name])), sodium = c.na + c.k, sour = c.hco3 + c.co3;
		const first = [['calcium', c.ca], ['magnesium', c.mg], ['sodium', sodium]], second = [['bicarbonate', sour], ['sulphate', c.so4], ['chloride', c.cl]], named = (list, all) => { const over = list.filter(([, value]) => value > all * 0.5), some = list.filter(([, value]) => value > all * 0.2).sort((a, b) => b[1] - a[1]); return (over.length ? over : some).map(([name]) => name).join('-'); };
		return { charges: c, plus, minus, off: (plus - minus) / (plus + minus) * 100, solids: sum(Object.keys(WEIGHS).map(name => ions[name] ?? 0)), hard: 2.497 * (ions.ca ?? 0) + 4.118 * (ions.mg ?? 0), sar: c.na / Math.sqrt((c.ca + c.mg) / 2), type: `${named(first, plus)} ${named(second, minus)}` };
	}
	const hardness = value => value < 60 ? 'soft' : value < 120 ? 'moderately hard' : value < 180 ? 'hard' : 'very hard';
	return { DAY, RATES, WEIGHS, sum, darcy, speed, along, across, hazen, three, compass, upright, wellOf, theis, steady, fit, straight, rising, slug, twenty, holds, capture, circle, held, pit, lift, water, hardness };
})();
