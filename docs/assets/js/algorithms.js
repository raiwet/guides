// More algorithms, and the sums that go with them, beside the shared models.js: load it after that. Real ones, small enough for a phone. Shared by the Machine Learning
// and the Mineral Prospectivity Mapping Guides. Nothing here touches the page. Tested against scikit-learn's and SciPy's answers (tests/make-machine-learning.py).
// rows are lists of numbers, and goals or labels are the answers.
//   For numbers     linear (and ridge), lasso, curve, gaussian, climb (boosting), errors
//   For kinds       bayes, discriminant, multinomial, adaboost, scattered (extra trees), several (any yes-or-no model, for more than two kinds), sorted (its report)
//   With no labels  density (DBSCAN), hierarchy, mixture, isolation, organize (a self-organizing map)
//   Small sums      gini, entropy, split, softmax, descend, counts (a network's weights), slides (a filter's output)
const Algorithms = (function () {
	const { mean, sum, spread, scaler, solve, dice, mixed, grow, follow, KINDS, groups } = Models;
	const flip = matrix => { const size = matrix.length, columns = Array.from({ length: size }, (_, k) => solve(matrix, matrix.map((_, i) => Number(i === k)))); return matrix.map((_, i) => columns.map(column => column[i])); };
	const times = (matrix, list) => matrix.map(row => sum(row.map((value, i) => value * list[i]))), dot = (a, b) => sum(a.map((value, i) => value * b[i])), far = (a, b) => sum(a.map((value, i) => (value - b[i]) ** 2));
	const softmax = list => { const top = Math.max(...list), all = list.map(value => Math.exp(value - top)), total = sum(all); return all.map(value => value / total); };

	// ── For numbers ──────────────────────────────
	// Least squares. calm above 0 makes it ridge regression (scikit-learn's alpha). weights are for each column's own spread
	function linear(rows, goals, { calm = 0 } = {}) {
		const scale = scaler(rows), all = rows.map(scale), base = mean(goals), size = all[0].length, matrix = Array.from({ length: size }, (_, i) => Array.from({ length: size }, (_, j) => sum(all.map(row => row[i] * row[j])) + (i === j ? calm : 0))), weights = solve(matrix, Array.from({ length: size }, (_, i) => sum(all.map((row, n) => row[i] * (goals[n] - base)))));
		return Object.assign(row => base + dot(scale(row), weights), { base, weights });
	}
	// The same, with a penalty that takes weak columns out altogether. One weight at a time, around and around
	function lasso(rows, goals, { calm = 0.1, turns = 500 } = {}) {
		const scale = scaler(rows), all = rows.map(scale), base = mean(goals), many = rows.length, weights = all[0].map(() => 0), left = goals.map(goal => goal - base);
		for (let turn = 0; turn < turns; turn++) { let moved = 0; weights.forEach((old, j) => { const pull = sum(all.map((row, n) => row[j] * left[n])) / many + old, next = Math.sign(pull) * Math.max(0, Math.abs(pull) - calm); if (next !== old) { all.forEach((row, n) => { left[n] -= (next - old) * row[j]; }); weights[j] = next; moved = Math.max(moved, Math.abs(next - old)); } }); if (moved < 1e-10) break; }
		return Object.assign(row => base + dot(scale(row), weights), { base, weights });
	}
	// A curve of so many bends through points on a line, with Chebyshev's polynomials so that it stays steady
	function curve(xs, ys, bends) {
		const low = Math.min(...xs), high = Math.max(...xs), parts = x => { const at = (x - low) / (high - low) * 2 - 1, all = [1, at]; while (all.length <= bends) all.push(2 * at * all.at(-1) - all.at(-2)); return all.slice(0, bends + 1); }, all = xs.map(parts);
		const matrix = all[0].map((_, i) => all[0].map((_, j) => sum(all.map(row => row[i] * row[j])))), weights = solve(matrix, all[0].map((_, i) => sum(all.map((row, n) => row[i] * ys[n]))));
		return x => dot(parts(x), weights);
	}
	// A Gaussian process: an answer, and how unsure it is, both from how far away the examples are. tall is how much the ground varies, and noise how much a measurement does
	function gaussian(rows, goals, { reach = 1, tall = 1, noise = 0.1 } = {}) {
		const base = mean(goals), alike = (a, b) => tall ** 2 * Math.exp(-far(a, b) / (2 * reach ** 2)), inverse = flip(rows.map((a, i) => rows.map((b, j) => alike(a, b) + (i === j ? noise ** 2 : 0)))), pull = times(inverse, goals.map(goal => goal - base));
		return row => { const near = rows.map(other => alike(row, other)); return { value: base + dot(near, pull), unsure: Math.sqrt(Math.max(0, tall ** 2 - dot(near, times(inverse, near)))) }; };
	}
	// Gradient boosting for numbers: each small tree is fitted to what's left over
	function climb(rows, goals, { count = 60, deep = 3, least = 3, rate = 0.1 } = {}) { const base = mean(goals), trees = []; let guess = goals.map(() => base); for (let n = 0; n < count; n++) { const root = grow(rows, goals.map((goal, i) => goal - guess[i]), { deep, least }); trees.push(root); guess = guess.map((value, i) => value + rate * follow(root, rows[i])); } return Object.assign(row => base + rate * sum(trees.map(root => follow(root, row))), { trees }); }
	// How far off guesses of a number are
	function errors(guesses, goals) { const off = guesses.map((guess, i) => guess - goals[i]), middle = mean(goals), all = sum(goals.map(goal => (goal - middle) ** 2)); return { mae: mean(off.map(Math.abs)), rmse: Math.sqrt(mean(off.map(value => value ** 2))), bias: mean(off), r2: all ? 1 - sum(off.map(value => value ** 2)) / all : NaN, worst: Math.max(...off.map(Math.abs)) }; }

	// ── For kinds ────────────────────────────────
	// These give each kind's share, { name: share }, from a row
	const named = (names, list) => Object.fromEntries(names.map((name, i) => [name, list[i]])), kindsOf = labels => [...new Set(labels)].sort((a, b) => a < b ? -1 : a > b ? 1 : 0);
	// Naive Bayes, with a bell curve for each column in each kind
	function bayes(rows, labels) {
		const names = kindsOf(labels), tiny = 1e-9 * Math.max(...rows[0].map((_, i) => spread(rows.map(row => row[i])) ** 2)), parts = names.map(name => { const mine = rows.filter((_, i) => labels[i] === name); return { prior: mine.length / rows.length, bells: rows[0].map((_, i) => { const list = mine.map(row => row[i]); return [mean(list), spread(list) ** 2 + tiny]; }) }; });
		return Object.assign(row => named(names, softmax(parts.map(({ prior, bells }) => Math.log(prior) - sum(bells.map(([middle, wide], i) => 0.5 * Math.log(2 * Math.PI * wide) + (row[i] - middle) ** 2 / (2 * wide)))))), { names, parts });
	}
	// Linear discriminant analysis: a bell curve for each kind, all of one shape
	function discriminant(rows, labels) {
		const names = kindsOf(labels), size = rows[0].length, parts = names.map(name => { const mine = rows.filter((_, i) => labels[i] === name); return { prior: mine.length / rows.length, middle: rows[0].map((_, i) => mean(mine.map(row => row[i]))) }; }), at = names.map((_, k) => parts[k].middle);
		const shared = Array.from({ length: size }, (_, i) => Array.from({ length: size }, (_, j) => sum(rows.map((row, n) => { const middle = at[names.indexOf(labels[n])]; return (row[i] - middle[i]) * (row[j] - middle[j]); })) / rows.length + (i === j ? 1e-12 : 0))), slopes = parts.map(({ middle }) => solve(shared, middle));
		return Object.assign(row => named(names, softmax(parts.map(({ prior, middle }, k) => dot(row, slopes[k]) - 0.5 * dot(middle, slopes[k]) + Math.log(prior)))), { names, slopes });
	}
	// Logistic regression for several kinds at once, so that one that lies between two others isn't squeezed out. Each step uses a fixed bound on how fast the hill bends
	// (Böhning, 1992), so it never overshoots. calm is the same penalty as in models.js
	function multinomial(rows, labels, { calm = 1, turns = 400 } = {}) {
		const names = kindsOf(labels), scale = scaler(rows), all = rows.map(row => [1, ...scale(row)]), size = all[0].length, weights = names.map(() => Array(size).fill(0)), inverse = flip(Array.from({ length: size }, (_, i) => Array.from({ length: size }, (_, j) => 0.5 * sum(all.map(row => row[i] * row[j])) + (i === j ? i ? calm : 1e-9 : 0))));
		for (let turn = 0; turn < turns; turn++) { const slopes = names.map((_, k) => weights[k].map((weight, i) => i ? -calm * weight : 0)); all.forEach((row, n) => softmax(weights.map(list => dot(list, row))).forEach((share, k) => { const off = Number(names[k] === labels[n]) - share; for (let i = 0; i < size; i++) slopes[k][i] += off * row[i]; })); let moved = 0; slopes.forEach((slope, k) => times(inverse, slope).forEach((step, i) => { weights[k][i] += step; moved = Math.max(moved, Math.abs(step)); })); if (moved < 1e-6) break; }
		return Object.assign(row => { const here = [1, ...scale(row)]; return named(names, softmax(weights.map(list => dot(list, here)))); }, { names, weights });
	}
	// One question, for examples that count by different amounts. The best is the one that leaves each side purest
	function stump(rows, labels, share) {
		let best = null;
		rows[0].forEach((_, layer) => { const order = rows.map((_, i) => i).sort((a, b) => rows[a][layer] - rows[b][layer]), whole = sum(share), ones = sum(share.filter((_, i) => labels[i])); let left = 0, leftOnes = 0; for (let n = 1; n < order.length; n++) { const i = order[n - 1]; left += share[i]; if (labels[i]) leftOnes += share[i]; const [low, high] = [rows[i][layer], rows[order[n]][layer]]; if (low === high) continue; const right = whole - left, rightOnes = ones - leftOnes, mess = 2 * leftOnes * (left - leftOnes) / left + 2 * rightOnes * (right - rightOnes) / right; if (!best || mess < best.mess - 1e-12) best = { mess, layer, at: (low + high) / 2, low: Number(leftOnes > left - leftOnes), high: Number(rightOnes > right - rightOnes) }; } });
		return best;
	}
	// AdaBoost: one question at a time. What it got wrong counts for more in the next round, and better questions get a bigger say
	function adaboost(rows, labels, { count = 40 } = {}) {
		let share = rows.map(() => 1 / rows.length); const says = [], ask = (one, row) => row[one.layer] <= one.at ? one.low : one.high;
		for (let n = 0; n < count; n++) { const one = stump(rows, labels, share); if (!one) break; const wrong = sum(share.filter((_, i) => ask(one, rows[i]) !== labels[i])); if (wrong >= 0.5) break; const say = Math.log((1 - Math.max(1e-10, wrong)) / Math.max(1e-10, wrong)); says.push({ ...one, wrong, say }); if (wrong < 1e-9) break; share = share.map((value, i) => ask(one, rows[i]) !== labels[i] ? value * Math.exp(say) : value); const whole = sum(share); share = share.map(value => value / whole); }
		const total = sum(says.map(({ say }) => say)) || 1; return Object.assign(row => sum(says.map(one => one.say * ask(one, row))) / total, { says, share });
	}
	// Extremely randomized trees: like a forest, but each cut-off's drawn at random too, and every tree sees every example
	function scattered(rows, labels, { count = 60, deep = 8, least = 2, seed = 7 } = {}) {
		const random = dice(seed), tries = Math.max(1, Math.round(Math.sqrt(rows[0].length)));
		const plant = (all, left) => { const node = { value: mean(all.map(i => labels[i])), count: all.length }; if (!left || all.length < least * 2 || all.every(i => labels[i] === labels[all[0]])) return node; let best = null; for (const layer of mixed(random, rows[0].map((_, i) => i)).slice(0, tries)) { const list = all.map(i => rows[i][layer]), [low, high] = [Math.min(...list), Math.max(...list)]; if (low === high) continue; const at = low + random() * (high - low), under = all.filter(i => rows[i][layer] <= at), over = all.filter(i => rows[i][layer] > at); if (!under.length || !over.length) continue; const gain = sum([under, over].map(side => sum(side.map(i => labels[i])) ** 2 / side.length)); if (!best || gain > best.gain) best = { gain, layer, at, under, over }; } return best ? { ...node, layer: best.layer, at: best.at, low: plant(best.under, left - 1), high: plant(best.over, left - 1) } : node; };
		const trees = Array.from({ length: count }, () => plant(rows.map((_, i) => i), deep)); return Object.assign(row => mean(trees.map(root => follow(root, row))), { trees });
	}
	// More than two kinds, from any yes-or-no model: teach it once for each kind against all the rest
	function several(kind, rows, labels, settings) { const names = kindsOf(labels), models = names.map(name => (kind.call ? kind : KINDS[kind])(rows, labels.map(label => Number(label === name)), settings)); return Object.assign(row => { const list = models.map(model => model(row)), total = sum(list); return named(names, total ? list.map(value => value / total) : list.map(() => 1 / list.length)); }, { names }); }
	const pick = shares => Object.entries(shares).reduce((best, one) => one[1] > best[1] ? one : best)[0];
	// How well kinds were named: a count for every pair, and a score for each kind
	function sorted(guesses, labels) {
		const names = kindsOf([...labels, ...guesses]), table = names.map(is => names.map(said => labels.filter((label, i) => label === is && guesses[i] === said).length)), all = labels.length, right = sum(names.map((_, i) => table[i][i])), rowSums = table.map(sum), columnSums = names.map((_, i) => sum(table.map(row => row[i]))), luck = sum(rowSums.map((count, i) => count * columnSums[i])) / all ** 2;
		const parts = names.map((name, i) => ({ name, many: rowSums[i], recall: rowSums[i] ? table[i][i] / rowSums[i] : 0, precision: columnSums[i] ? table[i][i] / columnSums[i] : 0, f1: rowSums[i] + columnSums[i] ? 2 * table[i][i] / (rowSums[i] + columnSums[i]) : 0 }));
		return { names, table, parts, accuracy: right / all, f1: mean(parts.map(({ f1 }) => f1)), kappa: luck === 1 ? 0 : (right / all - luck) / (1 - luck), lazy: Math.max(...rowSums) / all };
	}

	// ── With no labels ───────────────────────────
	// DBSCAN: groups are where points are crowded. −1 is a point in no group
	function density(rows, { reach = 0.3, least = 5 } = {}) {
		const near = rows.map(a => rows.map((b, j) => j).filter(j => far(a, rows[j]) <= reach ** 2 + 1e-12)), core = near.map(list => list.length >= least), own = rows.map(() => -1); let next = 0;
		rows.forEach((_, i) => { if (!core[i] || own[i] >= 0) return; const queue = [i]; own[i] = next; while (queue.length) for (const j of near[queue.pop()]) if (own[j] < 0) { own[j] = next; if (core[j]) queue.push(j); } next++; });
		return { own, core, count: next };
	}
	// Join the two closest groups, again and again. steps: [first, second, how far apart, how many], numbered as SciPy does. how: ward, single, complete or average
	function hierarchy(rows, { how = 'ward' } = {}) {
		const size = rows.length, away = new Map(), key = (a, b) => a < b ? `${a},${b}` : `${b},${a}`, live = new Map(rows.map((_, i) => [i, 1])), steps = [];
		for (let i = 0; i < size; i++) for (let j = i + 1; j < size; j++) away.set(key(i, j), Math.sqrt(far(rows[i], rows[j])));
		for (let n = size; n < size * 2 - 1; n++) {
			let best = null; const all = [...live.keys()]; for (let i = 0; i < all.length; i++) for (let j = i + 1; j < all.length; j++) { const apart = away.get(key(all[i], all[j])); if (!best || apart < best[2]) best = [all[i], all[j], apart]; }
			const [a, b, apart] = best, [p, q] = [live.get(a), live.get(b)]; live.delete(a); live.delete(b);
			for (const [c, r] of live) { const [x, y] = [away.get(key(a, c)), away.get(key(b, c))]; away.set(key(n, c), how === 'single' ? Math.min(x, y) : how === 'complete' ? Math.max(x, y) : how === 'average' ? (p * x + q * y) / (p + q) : Math.sqrt(((p + r) * x * x + (q + r) * y * y - r * apart * apart) / (p + q + r))); }
			live.set(n, p + q); steps.push([a, b, apart, p + q]);
		}
		// Which group each row's in, if you stop at so many groups
		const cut = count => { const parent = Array.from({ length: size * 2 - 1 }, (_, i) => i), top = i => parent[i] === i ? i : top(parent[i]); steps.slice(0, size - count).forEach(([a, b], n) => { parent[a] = parent[b] = size + n; }); const names = []; return rows.map((_, i) => { const at = top(i); if (!names.includes(at)) names.push(at); return names.indexOf(at); }); };
		return { steps, cut };
	}
	// A Gaussian mixture, by expectation and maximization: k-means whose groups can be stretched and can overlap
	function mixture(rows, { count = 3, turns = 200, seed = 2 } = {}) {
		const size = rows[0].length, start = groups(rows, { count, seed }).own; let shares = rows.map((_, n) => Array.from({ length: count }, (_, k) => Number(start[n] === k))), parts = [], fit = -Infinity;
		for (let turn = 0; turn < turns; turn++) {
			parts = Array.from({ length: count }, (_, k) => { const mine = shares.map(list => list[k]), many = sum(mine) + 1e-12, middle = Array.from({ length: size }, (_, i) => sum(rows.map((row, n) => mine[n] * row[i])) / many), shape = Array.from({ length: size }, (_, i) => Array.from({ length: size }, (_, j) => sum(rows.map((row, n) => mine[n] * (row[i] - middle[i]) * (row[j] - middle[j]))) / many + (i === j ? 1e-6 : 0))); return { weight: many / rows.length, middle, shape, inverse: flip(shape), size: Math.log(volume(shape)) }; });
			const logs = rows.map(row => parts.map(({ weight, middle, inverse, size: big }) => { const off = row.map((value, i) => value - middle[i]); return Math.log(weight) - 0.5 * (size * Math.log(2 * Math.PI) + big + dot(off, times(inverse, off))); })), next = mean(logs.map(list => { const top = Math.max(...list); return top + Math.log(sum(list.map(value => Math.exp(value - top)))); })); shares = logs.map(softmax); if (Math.abs(next - fit) < 1e-9) { fit = next; break; } fit = next;
		}
		const free = count - 1 + count * size + count * size * (size + 1) / 2; return { shares, own: shares.map(list => list.indexOf(Math.max(...list))), parts, fit, bic: free * Math.log(rows.length) - 2 * fit * rows.length };
	}
	function volume(matrix) { const rows = matrix.map(row => [...row]); let all = 1; for (let i = 0; i < rows.length; i++) { all *= rows[i][i]; for (let j = i + 1; j < rows.length; j++) { const by = rows[j][i] / rows[i][i]; for (let k = i; k < rows.length; k++) rows[j][k] -= by * rows[i][k]; } } return all; }  // for shapes that are positive definite
	// An isolation forest: odd points get cut off from the rest in fewer random cuts. Over about 0.6 is odd
	function isolation(rows, { count = 100, sample = 256, seed = 4 } = {}) {
		const random = dice(seed), many = Math.min(sample, rows.length), usual = n => n < 2 ? 0 : n === 2 ? 1 : 2 * (Math.log(n - 1) + 0.5772156649) - 2 * (n - 1) / n, most = Math.ceil(Math.log2(many));
		const cut = (all, level) => { if (level >= most || all.length < 2) return { count: all.length }; const layers = rows[0].map((_, i) => i).filter(i => all.some(row => row[i] !== all[0][i])); if (!layers.length) return { count: all.length }; const layer = layers[Math.floor(random() * layers.length)], list = all.map(row => row[layer]), low = Math.min(...list), at = low + random() * (Math.max(...list) - low); return { layer, at, low: cut(all.filter(row => row[layer] <= at), level + 1), high: cut(all.filter(row => row[layer] > at), level + 1) }; };
		const trees = Array.from({ length: count }, () => cut(mixed(random, rows).slice(0, many), 0)), depth = (node, row, level = 0) => node.low ? depth(row[node.layer] <= node.at ? node.low : node.high, row, level + 1) : level + usual(node.count);
		return row => 2 ** (-mean(trees.map(root => depth(root, row))) / usual(many));
	}
	// A self-organizing map: a small grid of typical samples, arranged so that similar ones are neighbours
	function organize(rows, { wide = 6, tall = 5, turns = 3000, seed = 6 } = {}) {
		const scale = scaler(rows), all = rows.map(scale), random = dice(seed), tiles = Array.from({ length: wide * tall }, () => [...all[Math.floor(random() * all.length)]]), nearest = row => tiles.reduce((best, tile, i) => { const apart = far(tile, row); return apart < best[1] ? [i, apart] : best; }, [0, Infinity])[0];
		for (let turn = 0; turn < turns; turn++) { const row = all[Math.floor(random() * all.length)], best = nearest(row), left = 1 - turn / turns, reach = 0.5 + left * wide / 2, rate = 0.02 + 0.4 * left; tiles.forEach((tile, i) => { const apart = (i % wide - best % wide) ** 2 + (Math.floor(i / wide) - Math.floor(best / wide)) ** 2, pull = rate * Math.exp(-apart / (2 * reach * reach)); if (pull > 0.001) tile.forEach((value, j) => { tile[j] += pull * (row[j] - value); }); }); }
		return { wide, tall, tiles, own: all.map(nearest) };
	}

	// ── Small sums ───────────────────────────────
	const parts = counts => { const all = sum(counts); return counts.filter(Boolean).map(count => count / all); }, gini = counts => 1 - sum(parts(counts).map(share => share ** 2)), entropy = counts => -sum(parts(counts).map(share => share * Math.log2(share))) || 0;
	// What a split's worth. left and right are counts of each kind
	function split(left, right) { const whole = left.map((count, i) => count + right[i]), [a, b] = [sum(left), sum(right)], after = rule => (a * rule(left) + b * rule(right)) / (a + b); return { gini: { before: gini(whole), left: gini(left), right: gini(right), gain: gini(whole) - after(gini) }, entropy: { before: entropy(whole), left: entropy(left), right: entropy(right), gain: entropy(whole) - after(entropy) } }; }
	// Rolling downhill: where it is after each step. slope is the hill's slope at a spot
	function descend(slope, start, { rate = 0.1, turns = 20 } = {}) { const path = [start]; for (let n = 0; n < turns; n++) { const next = path.at(-1) - rate * slope(path.at(-1)); path.push(Math.abs(next) > 1e6 ? Math.sign(next) * 1e6 : next); } return path; }
	const counts = sizes => sum(sizes.slice(1).map((size, i) => (sizes[i] + 1) * size)), slides = ({ size, filter, step = 1, edge = 0 }) => Math.floor((size - filter + 2 * edge) / step) + 1;

	// The ones that can answer yes or no join the list in models.js, so they can be tested the same way
	const yes = make => (rows, labels) => { const model = make(rows, labels); return Object.assign(row => model(row)[1] ?? 0, { inside: model }); };
	Object.assign(KINDS, { bayes: yes(bayes), discriminant: yes(discriminant), scattered, adaboost });

	return { linear, lasso, curve, gaussian, climb, errors, bayes, discriminant, multinomial, adaboost, scattered, several, pick, sorted, density, hierarchy, mixture, isolation, organize, gini, entropy, split, softmax, descend, counts, slides };
})();
