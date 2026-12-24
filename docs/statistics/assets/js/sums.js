// Every sum the guide does. Nothing here touches the page.
//   read(text)               numbers out of anything pasted: { values, bad }
//   mean, sd, median, quantile, about(values): { n, mean, sd, error, median, low, high, q1, q3, min, max, skew }
//   normal, inverse          the bell curve: the share below z, and z for a share
//   student, studentAt       the same for t, with its degrees of freedom
//   chance, squared          share above a chi-squared value. binomial and poisson give the chance of exactly k
//   share(k, n)              Wilson's 95% interval for a share: { share, low, high }
//   welch(a, b)              two groups: { gap, error, t, free, p, low, high, size }
//   counts(table)            a table of counts: { value, free, p, expected, least }
//   line(points)             least squares: { slope, start, r, error, low, high, p, spread, at(x) }
//   many, manyShare, manyEach    how many samples are needed
//   dice(seed), draws        random numbers that come out the same each time, for the lessons
const Sums = (function () {
	const total = values => values.reduce((a, b) => a + b, 0), mean = values => total(values) / values.length;
	const sd = values => { const middle = mean(values); return Math.sqrt(total(values.map(value => (value - middle) ** 2)) / (values.length - 1)); };
	const sort = values => [...values].sort((a, b) => a - b);
	function quantile(values, part) { const all = sort(values), at = (all.length - 1) * part, low = Math.floor(at); return all[low] + (at - low) * ((all[low + 1] ?? all[low]) - all[low]); }
	const median = values => quantile(values, 0.5);
	function read(text) {
		const parts = String(text ?? '').replace(/\u2212/g, '-').split(/[\s;]+|,(?=\s)|,(?!\d{3}(?!\d))/).map(part => part.replace(/,/g, '').trim()).filter(Boolean), values = [], bad = [];
		for (const part of parts) { const value = Number(part.replace(/[%$]/g, '')); if (part.replace(/[%$]/g, '') !== '' && Number.isFinite(value)) values.push(value); else bad.push(part); }
		return { values, bad };
	}

	// ── Curves ──
	function gammaLog(x) { const parts = [676.5203681218851, -1259.1392167224028, 771.32342877765313, -176.61502916214059, 12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7]; if (x < 0.5) return Math.log(Math.PI / Math.sin(Math.PI * x)) - gammaLog(1 - x); x -= 1; const a = parts.reduce((sum, part, i) => sum + part / (x + i + 1), 0.99999999999980993), t = x + 7.5; return 0.5 * Math.log(2 * Math.PI) + (x + 0.5) * Math.log(t) - t + Math.log(a); }
	// The share of a gamma curve below x
	function gammaBelow(a, x) {
		if (x <= 0) return 0;
		const front = Math.exp(-x + a * Math.log(x) - gammaLog(a));
		if (x < a + 1) { let term = 1 / a, sum = term; for (let n = 1; n < 500 && Math.abs(term) > Math.abs(sum) * 1e-14; n++) { term *= x / (a + n); sum += term; } return sum * front; }
		let b = x + 1 - a, c = 1e300, d = 1 / b, h = d; for (let i = 1; i < 500; i++) { const an = -i * (i - a); b += 2; d = 1 / (an * d + b || 1e-300); c = b + an / c || 1e-300; const change = d * c; h *= change; if (Math.abs(change - 1) < 1e-14) break; } return 1 - front * h;
	}
	function betaBelow(x, a, b) {
		if (x <= 0) return 0; if (x >= 1) return 1;
		if (x > (a + 1) / (a + b + 2)) return 1 - betaBelow(1 - x, b, a);
		let c = 1, d = 1 / (1 - (a + b) * x / (a + 1) || 1e-300), h = d;
		for (let m = 1; m < 500; m++) { let an = m * (b - m) * x / ((a + 2 * m - 1) * (a + 2 * m)); d = 1 / (1 + an * d || 1e-300); c = 1 + an / c || 1e-300; h *= d * c; an = -(a + m) * (a + b + m) * x / ((a + 2 * m) * (a + 2 * m + 1)); d = 1 / (1 + an * d || 1e-300); c = 1 + an / c || 1e-300; const change = d * c; h *= change; if (Math.abs(change - 1) < 1e-14) break; }
		return Math.exp(gammaLog(a + b) - gammaLog(a) - gammaLog(b) + a * Math.log(x) + b * Math.log(1 - x)) * h / a;
	}
	const squared = (value, free) => 1 - gammaBelow(free / 2, value / 2), normal = z => z >= 0 ? (1 + gammaBelow(0.5, z * z / 2)) / 2 : 1 - normal(-z);
	const student = (t, free) => { const tail = betaBelow(free / (free + t * t), free / 2, 0.5) / 2; return t >= 0 ? 1 - tail : tail; };
	const solve = (rule, share, low, high) => { for (let i = 0; i < 200; i++) { const middle = (low + high) / 2; if (rule(middle) < share) low = middle; else high = middle; } return (low + high) / 2; };
	const inverse = share => solve(normal, share, -40, 40), studentAt = (share, free) => solve(t => student(t, free), share, -1e4, 1e4), sure = free => studentAt(0.975, free);
	const chooseLog = (n, k) => gammaLog(n + 1) - gammaLog(k + 1) - gammaLog(n - k + 1);
	const binomial = (k, n, p) => k < 0 || k > n ? 0 : p === 0 ? +(k === 0) : p === 1 ? +(k === n) : Math.exp(chooseLog(n, k) + k * Math.log(p) + (n - k) * Math.log(1 - p)), poisson = (k, rate) => rate === 0 ? +(k === 0) : Math.exp(k * Math.log(rate) - rate - gammaLog(k + 1));

	// ── Lists and groups ──
	function about(values) {
		const n = values.length, middle = mean(values), spread = n > 1 ? sd(values) : NaN, error = spread / Math.sqrt(n), reach = n > 1 ? sure(n - 1) * error : NaN;
		return { n, mean: middle, sd: spread, error, median: median(values), low: middle - reach, high: middle + reach, q1: quantile(values, 0.25), q3: quantile(values, 0.75), min: Math.min(...values), max: Math.max(...values), skew: n > 2 && spread > 0 ? total(values.map(value => ((value - middle) / spread) ** 3)) * n / ((n - 1) * (n - 2)) : 0 };
	}
	function share(k, n, z = 1.959963985) { const p = k / n, under = 1 + z * z / n, middle = (p + z * z / (2 * n)) / under, reach = z * Math.sqrt(p * (1 - p) / n + z * z / (4 * n * n)) / under; return { share: p, low: Math.max(0, middle - reach), high: Math.min(1, middle + reach) }; }
	function welch(a, b) {
		const [one, two] = [about(a), about(b)], [v, w] = [one.sd ** 2 / one.n, two.sd ** 2 / two.n], error = Math.sqrt(v + w), gap = one.mean - two.mean, free = (v + w) ** 2 / (v * v / (one.n - 1) + w * w / (two.n - 1)), t = gap / error, reach = sure(free) * error;
		return { one, two, gap, error, t, free, p: 2 * (1 - student(Math.abs(t), free)), low: gap - reach, high: gap + reach, size: gap / Math.sqrt(((one.n - 1) * one.sd ** 2 + (two.n - 1) * two.sd ** 2) / (one.n + two.n - 2)) };
	}
	function counts(table) {
		const rows = table.map(total), columns = table[0].map((_, i) => total(table.map(row => row[i]))), all = total(rows), expected = rows.map(row => columns.map(column => row * column / all)), value = total(table.flatMap((row, i) => row.map((count, j) => (count - expected[i][j]) ** 2 / expected[i][j]))), free = (rows.length - 1) * (columns.length - 1);
		return { rows, columns, all, expected, value, free, p: squared(value, free), least: Math.min(...expected.flat()), strength: Math.sqrt(value / all / Math.min(rows.length - 1, columns.length - 1)) };
	}
	function line(points) {
		const n = points.length, xs = points.map(([x]) => x), ys = points.map(([, y]) => y), [mx, my] = [mean(xs), mean(ys)], xx = total(xs.map(x => (x - mx) ** 2)), yy = total(ys.map(y => (y - my) ** 2)), xy = total(points.map(([x, y]) => (x - mx) * (y - my))), slope = xy / xx, start = my - slope * mx, left = points.map(([x, y]) => y - start - slope * x), spread = Math.sqrt(total(left.map(value => value * value)) / (n - 2)), error = spread / Math.sqrt(xx), reach = n > 2 ? sure(n - 2) : NaN, t = slope / error;
		return { n, slope, start, r: xy / Math.sqrt(xx * yy), left, spread, error, low: slope - reach * error, high: slope + reach * error, p: 2 * (1 - student(Math.abs(t), n - 2)), at(x) { const y = start + slope * x, reachMean = reach * spread * Math.sqrt(1 / n + (x - mx) ** 2 / xx), reachOne = reach * spread * Math.sqrt(1 + 1 / n + (x - mx) ** 2 / xx); return { y, low: y - reachMean, high: y + reachMean, least: y - reachOne, most: y + reachOne }; } };
	}
	const Z = 1.959963985, POWER = 0.8416212336;
	const many = (spread, within) => Math.ceil((Z * spread / within) ** 2 - 1e-9), manyShare = (guess, within) => Math.ceil(Z * Z * guess * (1 - guess) / within ** 2 - 1e-9), manyEach = (spread, gap) => Math.ceil(2 * ((Z + POWER) * spread / gap) ** 2 - 1e-9);
	// After a positive test: have is how common it is, catches is how often it finds it, alarms is how often it's wrong about the rest
	const after = (have, catches, alarms) => have * catches / (have * catches + (1 - have) * alarms);
	// Pairs of measurements of the same thing
	function pairs(list) { const each = list.map(([a, b]) => ({ mean: (a + b) / 2, half: Math.abs(a - b) / (a + b) * 100, gap: a - b })), gaps = about(each.map(({ gap }) => gap)); return { each, typical: Math.sqrt(mean(each.map(({ half }) => 2 * half * half))), hardAt: part => quantile(each.map(({ half }) => half), part), within: limit => each.filter(({ half }) => half <= limit).length / each.length, bias: gaps, p: list.length > 1 && gaps.sd > 0 ? 2 * (1 - student(Math.abs(gaps.mean / gaps.error), list.length - 1)) : 1 }; }

	const dice = seed => () => (seed = seed * 48271 % 2147483647) / 2147483647;
	const bell = random => Math.sqrt(-2 * Math.log(random() || 1e-9)) * Math.cos(2 * Math.PI * random()), draws = (seed, n, rule = bell) => { const random = dice(seed); for (let i = 0; i < 5; i++) random(); return Array.from({ length: n }, () => rule(random)); };
	return { total, mean, sd, sort, quantile, median, read, normal, inverse, student, studentAt, sure, squared, binomial, poisson, about, share, welch, counts, line, many, manyShare, manyEach, after, pairs, dice, bell, draws };
})();
