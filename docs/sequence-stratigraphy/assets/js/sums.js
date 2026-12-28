// The newer sums: relative sea level, shoreline paths, picking cycles on a log, hanging wells on a marker, matching two sections,
// rates between dated beds, beats in a log, clinoforms, channels, ice and salt. Nothing here touches the page.
// Where each comes from is in about/sequence-stratigraphy.md. margin.js has the older ones
const Sums = (function () {
	const turn = 180 / Math.PI, middle = list => { const all = [...list].sort((a, b) => a - b), half = all.length >> 1; return all.length % 2 ? all[half] : (all[half - 1] + all[half]) / 2; };
	// A straight line through points: y = start + slope × x
	function fit(points) { const n = points.length, mx = points.reduce((sum, [x]) => sum + x, 0) / n, my = points.reduce((sum, [, y]) => sum + y, 0) / n, over = points.reduce((sum, [x]) => sum + (x - mx) ** 2, 0), slope = over ? points.reduce((sum, [x, y]) => sum + (x - mx) * (y - my), 0) / over : 0; return { slope, start: my - slope * mx }; }

	// ── Relative sea level: the sea swings up and down evenly while the floor sinks ──
	// up: metres each way from the middle. years: millions, for one swing. sink: metres in a million years
	function relative({ up, years, sink }) {
		const fastest = 2 * Math.PI * up / years, share = fastest ? sink / fastest : Infinity, level = time => up * Math.sin(2 * Math.PI * time / years) + sink * time;
		if (share >= 1) return { fastest, falls: false, part: 0, lasts: 0, drop: 0, level };
		const angle = Math.acos(share), lasts = years * angle / Math.PI, start = years * (Math.PI - angle) / (2 * Math.PI);
		return { fastest, falls: true, part: angle / Math.PI, lasts, start, drop: 2 * up * Math.sin(angle) - sink * lasts, level };
	}
	// Where a coast went, from how far out (km, less than zero is in) and how far up (metres)
	function trajectory(out, up) {
		const angle = Math.atan2(up, Math.abs(out) * 1000) * turn, kind = Math.abs(out) < 0.05 ? 'up' : out < 0 ? 'back' : up < -0.5 ? 'down' : 'out';
		return { angle, kind, isFlat: kind === 'out' && up <= 0.5, name: { up: 'Straight up', back: 'Transgressive', down: 'Descending regressive', out: up <= 0.5 ? 'Flat regressive' : 'Ascending regressive' }[kind] };
	}

	// ── Cycles on a gamma log. points: [depth, gamma]. least: the thinnest cycle to look for, in metres ──
	function cycles(points, least) {
		const all = [...points].sort((a, b) => a[0] - b[0]), half = least / 6, smooth = all.map(([depth]) => { const near = all.filter(([other]) => Math.abs(other - depth) <= half + 1e-9); return [depth, near.reduce((sum, [, value]) => sum + value, 0) / near.length]; });
		const values = smooth.map(([, value]) => value), low = Math.min(...values), high = Math.max(...values), need = (high - low) * 0.2, floods = [];
		if (!(high > low)) return { cycles: [], floods, low, high };
		// The muddiest points, strongest first, with room between, and cleaner rock between each pair
		const tops = smooth.filter(([depth, value], i) => { const near = smooth.filter(([other]) => Math.abs(other - depth) < least / 2); return value >= Math.max(...near.map(([, other]) => other)) - 1e-9 && value > low + need && (i === 0 || smooth[i - 1][1] < value || i === smooth.length - 1); }).sort((a, b) => b[1] - a[1]);
		for (const top of tops) if (floods.every(other => Math.abs(other[0] - top[0]) >= least * 0.6 && Math.min(...smooth.filter(([depth]) => depth > Math.min(other[0], top[0]) && depth < Math.max(other[0], top[0])).map(([, value]) => value), Infinity) < Math.min(other[1], top[1]) - need)) floods.push(top);
		floods.sort((a, b) => b[0] - a[0]);  // deepest first, so it's in the order it was laid down
		const deepestFlood = floods.reduce((best, one) => !best || one[1] > best[1] ? one : best, null);
		if (floods.length && floods.at(-1)[0] - smooth[0][0] >= least * 0.6) floods.push([smooth[0][0], smooth[0][1], true]);  // the top of the log ends the last one
		const cut = (low + high) / 2, made = floods.slice(1).map((above, i) => {
			const below = floods[i], inside = smooth.filter(([depth]) => depth <= below[0] && depth >= above[0]), clean = inside.reduce((best, one) => one[1] < best[1] ? one : best), at = (below[0] - clean[0]) / (below[0] - above[0]);
			return { base: below[0], top: above[0], thick: below[0] - above[0], cleanest: clean[1], at, shape: at > 0.6 ? 'funnel' : at < 0.4 ? 'bell' : 'even', sand: inside.filter(([, value]) => value < cut).length / inside.length };
		});
		// Do the cleanest parts get cleaner going up, or muddier?
		const slope = made.length > 1 ? fit(made.map(({ cleanest }, i) => [i / (made.length - 1), cleanest])).slope / (high - low) : 0;
		return { cycles: made, floods: floods.filter(([, , isEnd]) => !isEnd), low, high, slope, stack: made.length < 3 ? '' : slope < -0.12 ? 'out' : slope > 0.12 ? 'back' : 'up', deepest: deepestFlood };
	}

	// ── Wells hung on a marker. wells: [name, marker, top, base], in measured depths ──
	function hang(wells) {
		const rows = wells.map(([name, marker, top, base]) => ({ name, top: marker - top, base: marker - base, thick: base - top })), line = fit(rows.map(({ top }, i) => [i, top])), change = line.slope * (rows.length - 1), usual = middle(rows.map(({ thick }) => thick));
		return { rows, change, usual, climbs: Math.abs(change) > Math.max(2, usual * 0.25) ? (change > 0 ? 'up' : 'down') : 'level', steps: rows.slice(1).map(({ top }, i) => top - rows[i].top) };
	}

	// ── Two sections, matched by what they share (Shaw's way, 1964). points: [name, metres in A, metres in B], both going up ──
	function shared(points) {
		const all = [...points].sort((a, b) => a[1] - b[1] || a[2] - b[2]), parts = all.slice(1).map((point, i) => ({ from: all[i][0], to: point[0], a: point[1] - all[i][1], b: point[2] - all[i][2] })), crossed = parts.filter(({ a, b }) => b < 0 || (a === 0 && b === 0)), good = parts.filter(({ a, b }) => a > 0 && b >= 0), usual = good.length ? (all.at(-1)[2] - all[0][2]) / (all.at(-1)[1] - all[0][1]) : 0, slope = good.length ? middle(good.map(({ a, b }) => b / a)) : 0;
		return { all, parts: parts.map(part => ({ ...part, slope: part.a > 0 ? part.b / part.a : Infinity, thin: part.b < 0 ? 'crossed' : part.b < part.a * slope / 3 ? 'b' : part.a * slope * 3 < part.b ? 'a' : '' })), crossed, usual, slope };
	}

	// ── How fast it built up between dated beds. dated: [depth in metres, millions of years] ──
	function rates(dated) {
		const all = [...dated].sort((a, b) => a[0] - b[0]), parts = all.slice(1).map(([depth, age], i) => ({ from: all[i][0], to: depth, thick: depth - all[i][0], years: age - all[i][1] })), whole = (all.at(-1)[0] - all[0][0]) / (all.at(-1)[1] - all[0][1]);
		return { all, whole, wrong: parts.some(({ years }) => years < 0), parts: parts.map(part => { const rate = part.years ? part.thick / part.years : Infinity; return { ...part, rate, kind: rate < whole / 3 ? 'slow' : rate > whole * 3 ? 'fast' : '' }; }) };
	}

	// ── Beats in a log: how much of its wiggle a wave of each length explains, by least squares (Lomb and Scargle's way) ──
	function spectrum(points, count = 360) {
		const all = [...points].sort((a, b) => a[0] - b[0]), long = all.at(-1)[0] - all[0][0], gap = middle(all.slice(1).map(([x], i) => x - all[i][0])), line = fit(all), flat = all.map(([x, y]) => [x, y - line.start - line.slope * x]), power = flat.reduce((sum, [, y]) => sum + y * y, 0);
		if (!(long > 0) || !(power > 1e-12)) return { long, gap, list: [], peaks: [] };
		const from = 1 / long, to = 1 / (2.5 * gap), list = Array.from({ length: count + 1 }, (_, i) => {
			const beat = from + (to - from) * i / count, w = 2 * Math.PI * beat, shift = Math.atan2(flat.reduce((sum, [x]) => sum + Math.sin(2 * w * x), 0), flat.reduce((sum, [x]) => sum + Math.cos(2 * w * x), 0)) / (2 * w); let a = 0, b = 0, aa = 0, bb = 0;
			for (const [x, y] of flat) { const c = Math.cos(w * (x - shift)), s = Math.sin(w * (x - shift)); a += y * c; b += y * s; aa += c * c; bb += s * s; }
			return { beat, metres: 1 / beat, share: ((aa > 1e-9 ? a * a / aa : 0) + (bb > 1e-9 ? b * b / bb : 0)) / power };
		});
		const peaks = list.filter(({ share }, i) => i && i < count && share > list[i - 1].share && share >= list[i + 1].share).sort((a, b) => b.share - a.share), kept = [];
		for (const peak of peaks) if (kept.length < 5 && peak.share > 0.06 && kept.every(({ beat }) => Math.abs(beat - peak.beat) > 1.4 / long)) kept.push(peak);
		return { long, gap, list, peaks: kept.sort((a, b) => b.metres - a.metres) };
	}
	// The speed of building up that puts the beats closest to the orbit's. Metres in; needs three
	const ORBIT = [405, 125, 95, 41, 23, 19];
	function tune(metres, low = 1, high = 1000) {
		let best = null;
		for (let i = 0; i <= 1200; i++) { const rate = low * (high / low) ** (i / 1200), found = metres.map(one => { const years = one / rate * 1000, near = ORBIT.reduce((a, b) => Math.abs(Math.log(b / years)) < Math.abs(Math.log(a / years)) ? b : a); return { metres: one, years, near, off: Math.abs(Math.log(near / years)) }; }), used = new Set(found.map(({ near }) => near)).size, off = Math.sqrt(found.reduce((sum, { off: one }) => sum + one * one, 0) / found.length) + (found.length - used) * 0.2; if (!best || off < best.off) best = { rate, found, off }; }
		return best;
	}

	// ── Clinoforms on seismic: two-way time in thousandths of a second, metres a second, km across, beats a second ──
	const clinoform = ({ time, speed, across, beat }) => { const tall = speed * time / 2000; return { tall, slope: Math.atan(tall / (across * 1000)) * turn, thin: speed / (4 * beat) }; };

	// ── River channels in a flood plain that's building up. pace: how much it builds up while the river moves once, against a channel's depth ──
	function channels(pace, tall = 150, wide = 340, deep = 24, across = 78) {
		let seed = 7; const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647, list = [];
		for (let up = -deep / 2; up < tall; up += Math.max(1.5, pace * deep)) list.push({ x: random() * (wide + across) - across, up });
		let sand = 0, joined = 0; const isIn = (x, up) => list.filter(one => { const at = (x - one.x) / across; return at > 0 && at < 1 && up < one.up + deep && up > one.up + deep * (1 - Math.sin(Math.PI * at) ** 0.5); }).length;
		for (let i = 0; i < 68; i++) for (let j = 0; j < 30; j++) { const many = isIn((i + 0.5) * wide / 68, (j + 0.5) * tall / 30); if (many) sand++; if (many > 1) joined++; }
		return { list, deep, across, sand: sand / 2040, joined: joined / Math.max(1, sand) };
	}

	// ── Small ones ──
	const hits = (wide, apart) => Math.min(1, wide / apart);                       // chance that a row of wells across a valley finds it
	const melted = cube => cube * 0.917 / 361.8 * 1000;                             // metres of sea level, from millions of cubic km of ice on land
	const dried = salt => salt / 0.0129;                                            // metres of seawater that hold so many metres of rock salt
	const rebound = (left, years, half = 1.8) => left * 0.5 ** (years / half);      // metres still to rise, thousands of years after the ice left
	const carbon = (speed, rain = 0.5) => 100 * rain / (rain + 2.3 * speed);        // % organic carbon, when mud builds up at metres in a million years
	const spent = (metres, speed) => metres / speed * 1e6;                          // years, at metres in a million years
	const cutsIn = (shelf, river) => shelf > river;                                 // does a river cut down when the shelf in front is laid bare? slopes in m a km

	return { fit, middle, relative, trajectory, cycles, hang, shared, rates, spectrum, tune, ORBIT, clinoform, channels, hits, melted, dried, rebound, carbon, spent, cutsIn };
})();
