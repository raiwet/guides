// The sums behind the dating tools and lessons. Ages are in millions of years, unless it says otherwise. Every ± is two
// standard deviations wide. Nothing here touches the page. Where the numbers come from is in about/geologic-time.md
const Sums = (function () {
	const rate = id => Math.LN2 / Time.clock(id).half, SLOW = rate('uranium'), FAST = rate('uranium-235'), HEAVY = 137.818;  // uranium-238 ÷ uranium-235, today
	const mean = list => list.reduce((sum, value) => sum + value, 0) / list.length;

	// ── Two uranium clocks in one crystal ──
	// The ratios a crystal would have if nothing got in or out
	const concordia = at => ({ slow: Math.exp(SLOW * at) - 1, fast: Math.exp(FAST * at) - 1 });
	// lead ÷ lead: only the ratio of the two leads, so losing lead lately doesn't change it
	const leadRatio = at => at < 1e-6 ? FAST / SLOW / HEAVY : concordia(at).fast / concordia(at).slow / HEAVY;
	function solve(from, to, isOver) { for (let i = 0; i < 80; i++) { const middle = (from + to) / 2; if (isOver(middle)) to = middle; else from = middle; } return (from + to) / 2; }
	function crystal({ fast, slow }) {
		const lead = fast / slow / HEAVY, one = Math.log(1 + slow) / SLOW, two = Math.log(1 + fast) / FAST, three = lead <= leadRatio(0) ? 0 : solve(0, 4600, at => leadRatio(at) > lead);
		// Under about 1,000 million years the lead ÷ lead age is too rough to compare with, so the other two are used
		const off = three > 1000 ? (1 - one / three) * 100 : (1 - one / two) * 100;
		return { one, two, three, off };
	}
	// A crystal that formed at `made`, then lost a share of its lead at `lost`
	function leaked({ made, lost, share }) { const a = concordia(made), b = concordia(lost), keep = 1 - share; return { slow: b.slow + (a.slow - b.slow) * keep, fast: b.fast + (a.fast - b.fast) * keep }; }
	// The best straight line through points: ordinary least squares, so every point counts the same
	function fit(points) {
		const [mx, my] = [0, 1].map(i => mean(points.map(point => point[i]))), wide = points.reduce((sum, [x]) => sum + (x - mx) ** 2, 0), slope = points.reduce((sum, [x, y]) => sum + (x - mx) * (y - my), 0) / wide, start = my - slope * mx;
		const left = points.reduce((sum, [x, y]) => sum + (y - start - slope * x) ** 2, 0), high = points.reduce((sum, [, y]) => sum + (y - my) ** 2, 0), error = points.length > 2 ? Math.sqrt(left / (points.length - 2) / wide) : 0;
		return { slope, start, error, good: high ? 1 - left / high : 1, wide };
	}
	// Where a line crosses the curve, oldest last. points are [207/235, 206/238]
	function crossings({ slope, start }) {
		const over = at => { const { slow, fast } = concordia(at); return slow - (start + slope * fast); }, found = [];
		for (let at = 0; at < 4600; at += 2) if (over(at) === 0) found.push(at); else if (over(at) * over(at + 2) < 0) { const wasOver = over(at) > 0; found.push(solve(at, at + 2, middle => over(middle) > 0 !== wasOver)); }
		return found;
	}

	// ── A line whose slope is an age ──
	const ISOCHRONS = [{ id: 'rubidium', name: 'Rubidium–strontium', across: '⁸⁷Rb/⁸⁶Sr', up: '⁸⁷Sr/⁸⁶Sr' }, { id: 'samarium', name: 'Samarium–neodymium', across: '¹⁴⁷Sm/¹⁴⁴Nd', up: '¹⁴³Nd/¹⁴⁴Nd' }, { id: 'rhenium', name: 'Rhenium–osmium', across: '¹⁸⁷Re/¹⁸⁸Os', up: '¹⁸⁷Os/¹⁸⁸Os' }];
	const fromSlope = (id, slope) => Math.log(1 + slope) / rate(id), slopeAt = (id, at) => Math.exp(rate(id) * at) - 1;

	// ── Many dates into one ──
	// Each counts by how sure it is. spread is the MSWD: near 1 if chance alone explains the scatter
	function average(dates) {
		const parts = dates.map(({ at, plus }) => ({ at, weight: 1 / (plus / 2) ** 2 })), sum = parts.reduce((all, { weight }) => all + weight, 0), at = parts.reduce((all, one) => all + one.at * one.weight, 0) / sum;
		const spread = dates.length > 1 ? parts.reduce((all, one) => all + one.weight * (one.at - at) ** 2, 0) / (dates.length - 1) : null, wide = dates.length > 1 ? 2 * Math.sqrt(2 / (dates.length - 1)) : 0;
		return { at, plus: 2 / Math.sqrt(sum), spread, most: 1 + wide, isScattered: spread !== null && spread > 1 + wide };
	}
	// Sand grains: the youngest one, and the youngest three or more that overlap (Dickinson and Gehrels, 2009)
	function grains(dates) {
		const list = [...dates].sort((a, b) => a.at + a.plus - (b.at + b.plus)); let group = null;
		for (let i = 0; i < list.length && !group; i++) { const kept = list.filter(({ at, plus }, j) => j >= i && at - plus <= list[i].at + list[i].plus); if (kept.length >= 3) group = kept; }
		return { youngest: [...dates].sort((a, b) => a.at - b.at)[0], group, cluster: group ? average(group) : null };
	}
	// All the grains as one smooth curve. wide is how far each is smeared
	const curve = (dates, from, to, wide, count = 160) => Array.from({ length: count + 1 }, (_, i) => { const x = from + (to - from) * i / count; return [x, dates.reduce((sum, { at }) => sum + Math.exp(-(((x - at) / wide) ** 2) / 2), 0) / dates.length]; });

	// ── Carbon-14, in years before 1950 ──
	const LIBBY = 8033;  // the half-life everyone agreed to keep using, 5,568 years, ÷ ln 2
	const carbonAge = share => -LIBBY * Math.log(share), carbonLeft = years => Math.exp(-years / LIBBY);
	const mixedCarbon = (years, fresh) => carbonAge(carbonLeft(years) * (1 - fresh) + fresh);

	// ── A date between two dates ──
	// levels: [{ height, at, plus }]. If the mud piled up steadily, how old is this height?
	function between(levels, height) {
		const list = [...levels].sort((a, b) => a.height - b.height), i = list.findIndex((one, j) => j && height <= one.height && height >= list[j - 1].height), isInside = i > 0, [low, high] = isInside ? [list[i - 1], list[i]] : height < list[0].height ? [list[0], list[1]] : [list.at(-2), list.at(-1)];
		const part = (height - low.height) / (high.height - low.height);
		return { at: low.at + (high.at - low.at) * part, plus: Math.hypot(low.plus * (1 - part), high.plus * part), low, high, isInside, rate: (high.height - low.height) / (low.at - high.at), isFlipped: list.some((one, j) => j && one.at > list[j - 1].at) };
	}

	// ── Magnetism ──
	// The big pieces, and the short ones inside them. Ages: The Geologic Time Scale 2012
	const CHRONS = [['Brunhes', 0.773, 0, true], ['Matuyama', 2.595, 0.773, false], ['Gauss', 3.596, 2.595, true], ['Gilbert', 5.235, 3.596, false]].map(([name, from, to, isNormal]) => ({ name, from, to, isNormal }));
	const SHORT = [['Jaramillo', 1.071, 0.99, true], ['Olduvai', 1.934, 1.775, true], ['Kaena', 3.116, 3.032, false], ['Mammoth', 3.33, 3.207, false], ['Cochiti', 4.3, 4.187, true], ['Nunivak', 4.631, 4.493, true], ['Sidufjall', 4.896, 4.799, true], ['Thvera', 5.235, 4.997, true]].map(([name, from, to, isNormal]) => ({ name, from, to, isNormal }));
	const STILL = [['Cretaceous Normal Superchron', 121, 83.6, true], ['Kiaman Reversed Superchron', 318, 267, false]].map(([name, from, to, isNormal]) => ({ name, from, to, isNormal }));
	const inside = (list, at) => list.find(({ from, to }) => at <= from && at >= to) ?? null, chron = at => ({ big: inside(CHRONS, at), short: inside(SHORT, at), still: inside(STILL, at) });

	// ── Climate beats, in thousands of years ──
	const BEATS = [['wobble', 'Wobble (precession)', 21], ['tilt', 'Tilt (obliquity)', 41], ['short', 'Path, short (eccentricity)', 100], ['long', 'Path, long (eccentricity)', 405]].map(([id, name, long]) => ({ id, name, long }));
	// How warm a rock has to be before a clock leaks, in °C. Rough: it depends on grain size and how fast it cools
	const CLOSES = [['Zircon, uranium–lead', 900], ['Garnet, samarium–neodymium', 700], ['Hornblende, argon', 530], ['Muscovite, argon', 410], ['Biotite, argon', 320], ['Apatite, fission tracks', 110], ['Apatite, helium', 65]].map(([name, heat]) => ({ name, heat }));
	return { HEAVY, concordia, leadRatio, crystal, leaked, fit, crossings, ISOCHRONS, fromSlope, slopeAt, average, grains, curve, carbonAge, carbonLeft, mixedCarbon, between, CHRONS, SHORT, STILL, chron, BEATS, CLOSES };
})();
