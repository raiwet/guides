// Machine learning that runs on a phone: real models, and how they're tested. Shared by the Machine Learning and the Mineral
// Prospectivity Mapping Guides, with learning.js for the drawings. Fuzzy logic and weights of evidence are here too. Nothing here touches the page.
// Tested against scikit-learn's answers (tests/make-prospectivity.py). More algorithms are in algorithms.js.
//   rows are lists of numbers, one for each layer. labels are 1 (a deposit) or 0 (not known to be one)
//   Every model takes (rows, labels, settings) and gives back a function: a row in, a score from 0 to 1 out
const Models = (function () {
	const dice = seed => () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
	const mixed = (random, list) => { const all = [...list]; for (let i = all.length - 1; i > 0; i--) { const j = Math.floor(random() * (i + 1)); [all[i], all[j]] = [all[j], all[i]]; } return all; };
	const mean = list => list.reduce((a, b) => a + b, 0) / list.length, sum = list => list.reduce((a, b) => a + b, 0), squash = value => 1 / (1 + Math.exp(-Math.max(-500, Math.min(500, value))));
	const spread = list => { const middle = mean(list); return Math.sqrt(sum(list.map(value => (value - middle) ** 2)) / list.length); };
	// Each layer to an average of 0 and a spread of 1, so none counts for more just because its numbers are bigger
	function scaler(rows) { const all = rows[0].map((_, i) => rows.map(row => row[i])), middles = all.map(mean), wides = all.map(list => spread(list) || 1); return row => row.map((value, i) => (value - middles[i]) / wides[i]); }

	// ── Knowledge-driven ─────────────────────────
	// Index overlay: each layer has a weight, and each class in it a score from 0 to 1
	const overlay = parts => sum(parts.map(({ weight, score }) => weight * score)) / sum(parts.map(({ weight }) => weight));
	// Fuzzy membership: how far a value belongs to 'favourable', from 0 to 1. from is where it starts, and to is where it's full. from can be above to
	const member = (value, from, to) => from === to ? Number(value >= to) : Math.max(0, Math.min(1, (value - from) / (to - from)));
	const fuzzy = {
		and: list => Math.min(...list), or: list => Math.max(...list), product: list => list.reduce((a, b) => a * b, 1), sum: list => 1 - list.reduce((a, b) => a * (1 - b), 1),
		gamma: (list, gamma = 0.9) => fuzzy.sum(list) ** gamma * fuzzy.product(list) ** (1 - gamma),
	};

	// ── Weights of evidence ──────────────────────
	// cells and found are the whole map's; on and hit are where the clue is. Half a deposit is added all round if a count is 0
	function weights({ cells, found, on, hit }) {
		const add = [hit, found - hit, on - hit, cells - on - found + hit].some(count => count <= 0) ? 0.5 : 0, a = hit + add, b = found - hit + add, c = on - hit + add, d = cells - on - found + hit + add, plus = Math.log(a / (a + b) / (c / (c + d))), minus = Math.log(b / (a + b) / (d / (c + d))), error = Math.sqrt(1 / a + 1 / b + 1 / c + 1 / d);
		return { plus, minus, contrast: plus - minus, error, sure: (plus - minus) / error };
	}
	// The contrast at every cut-off distance: where does the clue work best? spots: [{ far, isFound }]
	function cutoffs(spots, steps) { const found = spots.filter(({ isFound }) => isFound).length; return steps.map(step => { const near = spots.filter(({ far }) => far <= step), hit = near.filter(({ isFound }) => isFound).length; return { step, on: near.length, hit, ...weights({ cells: spots.length, found, on: near.length, hit }) }; }); }
	// Two clues against each other, at the deposits only: [both, first only, second only, neither]. With Yates's correction
	function independent([a, b, c, d]) { const all = a + b + c + d, square = (a + b) * (c + d) * (a + c) * (b + d) ? all * Math.max(0, Math.abs(a * d - b * c) - all / 2) ** 2 / ((a + b) * (c + d) * (a + c) * (b + d)) : 0; return { square, isTied: square > 3.841, least: Math.min((a + b) * (a + c), (a + b) * (b + d), (c + d) * (a + c), (c + d) * (b + d)) / all }; }

	// ── Learning from examples ───────────────────
	// Logistic regression, by Newton's method. calm pulls the weights toward zero (scikit-learn's C is 1 / calm)
	function solve(matrix, right) {
		const rows = matrix.map((row, i) => [...row, right[i]]), size = rows.length;
		for (let i = 0; i < size; i++) { let best = i; for (let j = i + 1; j < size; j++) if (Math.abs(rows[j][i]) > Math.abs(rows[best][i])) best = j; [rows[i], rows[best]] = [rows[best], rows[i]]; if (Math.abs(rows[i][i]) < 1e-12) rows[i][i] = 1e-12; for (let j = 0; j < size; j++) if (j !== i) { const times = rows[j][i] / rows[i][i]; if (times) for (let k = i; k <= size; k++) rows[j][k] -= times * rows[i][k]; } }
		return rows.map((row, i) => row[size] / row[i]);
	}
	function logistic(rows, labels, { calm = 1 } = {}) {
		const scale = scaler(rows), all = rows.map(row => [1, ...scale(row)]), size = all[0].length; let beta = Array(size).fill(0);
		for (let turn = 0; turn < 30; turn++) {
			const slope = Array(size).fill(0), bend = Array.from({ length: size }, () => Array(size).fill(0));
			all.forEach((row, n) => { const guess = squash(sum(row.map((value, i) => value * beta[i]))), pull = guess * (1 - guess); row.forEach((value, i) => { slope[i] += (labels[n] - guess) * value; row.forEach((other, j) => { bend[i][j] += pull * value * other; }); }); });
			for (let i = 1; i < size; i++) { slope[i] -= calm * beta[i]; bend[i][i] += calm; }
			const step = solve(bend, slope); beta = beta.map((value, i) => value + step[i]); if (Math.max(...step.map(Math.abs)) < 1e-9) break;
		}
		return Object.assign(row => squash(beta[0] + sum(scale(row).map((value, i) => value * beta[i + 1]))), { base: beta[0], weights: beta.slice(1) });
	}
	// The nearest few examples vote
	function neighbours(rows, labels, { count = 7 } = {}) { const scale = scaler(rows), all = rows.map(scale); return row => { const here = scale(row); return mean(all.map((one, n) => [sum(one.map((value, i) => (value - here[i]) ** 2)), labels[n]]).sort((a, b) => a[0] - b[0]).slice(0, count).map(([, label]) => label)); }; }

	// A decision tree. It asks the yes-or-no question that sorts the examples best (by Gini, or by squared error for boosting), again and again
	function grow(rows, goals, { deep = 3, least = 3, tries = null, random = null, all = rows.map((_, i) => i), leaf = list => mean(list.map(i => goals[i])) }) {
		const node = { value: leaf(all), count: all.length }, middle = mean(all.map(i => goals[i])), wide = sum(all.map(i => (goals[i] - middle) ** 2));
		if (!deep || all.length < least * 2 || wide < 1e-9) return node;
		const layers = tries ? mixed(random, rows[0].map((_, i) => i)).slice(0, tries) : rows[0].map((_, i) => i); let best = null;
		for (const layer of layers) {
			const sorted = [...all].sort((a, b) => rows[a][layer] - rows[b][layer]), total = sum(sorted.map(i => goals[i])); let left = 0;
			for (let n = 1; n < sorted.length; n++) { left += goals[sorted[n - 1]]; const low = rows[sorted[n - 1]][layer], high = rows[sorted[n]][layer]; if (low === high || n < least || sorted.length - n < least) continue; const gain = left * left / n + (total - left) ** 2 / (sorted.length - n) - total * total / sorted.length; if (!best || gain > best.gain + 1e-12) best = { gain, layer, at: (low + high) / 2 }; }
		}
		if (!best || best.gain < 1e-9) return node;
		const more = { deep: deep - 1, least, tries, random, leaf };
		return { ...node, layer: best.layer, at: best.at, gain: best.gain, low: grow(rows, goals, { ...more, all: all.filter(i => rows[i][best.layer] <= best.at) }), high: grow(rows, goals, { ...more, all: all.filter(i => rows[i][best.layer] > best.at) }) };
	}
	const follow = (node, row) => { while (node.low) node = row[node.layer] <= node.at ? node.low : node.high; return node.value; };
	const tree = (rows, labels, { deep = 3, least = 3 } = {}) => { const root = grow(rows, labels, { deep, least }); return Object.assign(row => follow(root, row), { root }); };
	// Many trees. Each sees a random draw of the examples, and a few layers at each split, and they take a vote
	function forest(rows, labels, { count = 60, deep = 6, least = 2, seed = 7, tries = Math.max(1, Math.round(Math.sqrt(rows[0].length))) } = {}) { const random = dice(seed), draws = [], trees = Array.from({ length: count }, () => { const all = rows.map(() => Math.floor(random() * rows.length)); draws.push(new Set(all)); return grow(rows, labels, { deep, least, tries, random, all }); }), spare = rows.map((row, i) => { const free = trees.filter((_, n) => !draws[n].has(i)); return free.length ? mean(free.map(root => follow(root, row))) : null; }); return Object.assign(row => mean(trees.map(root => follow(root, row))), { trees, spare }); }  // spare: each example's score from the trees that never saw it (out-of-bag)
	// Small trees, one after another. Each works on what the ones before got wrong
	function boosted(rows, labels, { count = 50, deep = 2, least = 3, rate = 0.15 } = {}) {
		const share = Math.min(0.999, Math.max(0.001, mean(labels))), base = Math.log(share / (1 - share)), trees = []; let odds = rows.map(() => base);
		for (let n = 0; n < count; n++) { const guess = odds.map(squash), miss = labels.map((label, i) => label - guess[i]), root = grow(rows, miss, { deep, least, leaf: list => sum(list.map(i => miss[i])) / Math.max(1e-6, sum(list.map(i => guess[i] * (1 - guess[i])))) }); trees.push(root); odds = odds.map((value, i) => value + rate * follow(root, rows[i])); }
		return Object.assign(row => squash(base + rate * sum(trees.map(root => follow(root, row)))), { trees });
	}
	// A support vector machine, by sequential minimal optimization: it moves the two examples that break the rules most, until none does by much (Keerthi and others, 2001).
	// cost is how much a mistake hurts. kernel is how alikeness is measured: radial (reach is its gamma), line or curve (a cubic)
	const ALIKE = { radial: reach => (a, b) => Math.exp(-reach * sum(a.map((value, i) => (value - b[i]) ** 2))), line: () => (a, b) => sum(a.map((value, i) => value * b[i])), curve: reach => (a, b) => (reach * sum(a.map((value, i) => value * b[i])) + 1) ** 3 };
	function vectors(rows, labels, { cost = 1, reach = 1 / rows[0].length, turns = 100, kernel = 'radial' } = {}) {
		const scale = scaler(rows), all = rows.map(scale), size = all.length, sign = labels.map(label => label ? 1 : -1), alike = ALIKE[kernel](reach), table = all.map(a => all.map(b => alike(a, b))), pull = Array(size).fill(0), slope = Array(size).fill(-1); let base = 0;
		for (let turn = 0; turn <= turns * size; turn++) {
			let i = -1, j = -1, top = -Infinity, low = Infinity;
			for (let n = 0; n < size; n++) { const off = -sign[n] * slope[n]; if ((sign[n] > 0 ? pull[n] < cost : pull[n] > 0) && off > top) { top = off; i = n; } if ((sign[n] > 0 ? pull[n] > 0 : pull[n] < cost) && off < low) { low = off; j = n; } }
			base = (top + low) / 2; if (i < 0 || j < 0 || top - low < 1e-4 || turn === turns * size) break;
			const move = Math.min((top - low) / Math.max(1e-9, table[i][i] + table[j][j] - 2 * table[i][j]), sign[i] > 0 ? cost - pull[i] : pull[i], sign[j] > 0 ? pull[j] : cost - pull[j]);
			pull[i] += sign[i] * move; pull[j] -= sign[j] * move; for (let n = 0; n < size; n++) slope[n] += sign[n] * move * (table[n][i] - table[n][j]);
		}
		const kept = pull.map((value, i) => i).filter(i => pull[i] > 1e-6), margin = row => { const here = scale(row); return sum(kept.map(i => pull[i] * sign[i] * alike(all[i], here))) + base; };
		return Object.assign(row => squash(2 * margin(row)), { margin, kept });
	}
	// A neural network with one hidden layer, by plain gradient descent with momentum
	function network(rows, labels, { nodes = 5, turns = 400, rate = 0.4, calm = 0.002, seed = 5 } = {}) {
		const random = dice(seed), scale = scaler(rows), all = rows.map(scale), size = all[0].length, some = () => (random() - 0.5) * 1.4, inner = Array.from({ length: nodes }, () => Array.from({ length: size + 1 }, some)), outer = Array.from({ length: nodes + 1 }, some), speedIn = inner.map(row => row.map(() => 0)), speedOut = outer.map(() => 0);
		const pass = row => { const middle = inner.map(list => Math.tanh(list[size] + sum(row.map((value, i) => value * list[i])))); return [middle, squash(outer[nodes] + sum(middle.map((value, i) => value * outer[i])))]; };
		for (let turn = 0; turn < turns; turn++) { const slopeIn = inner.map(row => row.map(() => 0)), slopeOut = outer.map(() => 0); all.forEach((row, n) => { const [middle, guess] = pass(row), off = guess - labels[n]; middle.forEach((value, i) => { slopeOut[i] += off * value; const back = off * outer[i] * (1 - value * value); row.forEach((one, j) => { slopeIn[i][j] += back * one; }); slopeIn[i][size] += back; }); slopeOut[nodes] += off; }); inner.forEach((list, i) => list.forEach((value, j) => { speedIn[i][j] = 0.8 * speedIn[i][j] - rate * (slopeIn[i][j] / all.length + calm * value); list[j] += speedIn[i][j]; })); outer.forEach((value, i) => { speedOut[i] = 0.8 * speedOut[i] - rate * (slopeOut[i] / all.length + calm * value); outer[i] += speedOut[i]; }); }
		return Object.assign(row => pass(scale(row))[1], { inner, outer });
	}
	const KINDS = { logistic, tree, forest, boosted, vectors, network, neighbours };

	// ── Is it any good? ──────────────────────────
	function confusion(scores, labels, cut = 0.5) { const count = (guess, label) => scores.filter((score, i) => (score >= cut) === guess && Boolean(labels[i]) === label).length; return verdict({ hit: count(true, true), miss: count(false, true), alarm: count(true, false), clear: count(false, false) }); }
	function verdict({ hit, miss, alarm, clear }) { const all = hit + miss + alarm + clear, recall = hit / (hit + miss), precision = hit / (hit + alarm); return { hit, miss, alarm, clear, all, recall, precision, special: clear / (clear + alarm), accuracy: (hit + clear) / all, lazy: Math.max(hit + miss, alarm + clear) / all, f1: 2 * hit / (2 * hit + alarm + miss), kappa: (() => { const agree = (hit + clear) / all, luck = ((hit + alarm) * (hit + miss) + (miss + clear) * (alarm + clear)) / all ** 2; return luck === 1 ? 0 : (agree - luck) / (1 - luck); })() }; }
	// Down the list from the best score: what share of deposits, and of the rest, has been taken in. Ties go in together
	function curve(scores, labels) {
		const order = scores.map((score, i) => [score, labels[i] ? 1 : 0]).sort((a, b) => b[0] - a[0]), found = sum(order.map(([, label]) => label)), bare = order.length - found, points = [{ alarm: 0, hit: 0, area: 0, precision: 1 }]; let hit = 0, alarm = 0;
		order.forEach(([score, label], i) => { if (label) hit++; else alarm++; if (i === order.length - 1 || order[i + 1][0] !== score) points.push({ score, alarm: alarm / bare, hit: hit / found, area: (i + 1) / order.length, precision: hit / (i + 1) }); });
		return points;
	}
	const under = (points, x, y) => sum(points.slice(1).map((point, i) => (point[x] - points[i][x]) * (point[y] + points[i][y]) / 2));
	const auc = (scores, labels) => under(curve(scores, labels), 'alarm', 'hit');
	const averagePrecision = (scores, labels) => { const points = curve(scores, labels); return sum(points.slice(1).map((point, i) => (point.hit - points[i].hit) * point.precision)); };
	// The share of deposits caught in the best so much of the ground, reading between points
	function caught(scores, labels, share) { const points = curve(scores, labels), next = points.findIndex(({ area }) => area >= share - 1e-9); if (next <= 0) return next ? 1 : 0; const [a, b] = [points[next - 1], points[next]]; return a.hit + (b.hit - a.hit) * (share - a.area) / (b.area - a.area); }
	const brier = (scores, labels) => mean(scores.map((score, i) => (score - labels[i]) ** 2));
	// Learn on all but one fold, score that one, and go around. folds says which fold each row's in
	function crossed(kind, rows, labels, folds, settings) { const scores = Array(rows.length).fill(0); for (const fold of new Set(folds)) { const learn = rows.map((_, i) => i).filter(i => folds[i] !== fold), known = learn.map(i => labels[i]); const model = known.includes(1) && known.includes(0) ? KINDS[kind](learn.map(i => rows[i]), known, settings) : () => mean(known); rows.forEach((row, i) => { if (folds[i] === fold) scores[i] = model(row); }); } return scores; }
	// How much worse it does when one layer's shuffled
	function importance(model, rows, labels, { turns = 6, seed = 11 } = {}) { const random = dice(seed), whole = auc(rows.map(model), labels); return rows[0].map((_, layer) => mean(Array.from({ length: turns }, () => { const other = mixed(random, rows.map(row => row[layer])); return whole - auc(rows.map((row, i) => model(row.map((value, j) => j === layer ? other[i] : value))), labels); }))); }
	// Shapley values: each layer's fair share of this score, over every order they could be added in. back is a sample of ordinary ground
	function shares(model, row, back) { const size = row.length, all = 2 ** size, worth = Array.from({ length: all }, (_, set) => mean(back.map(other => model(row.map((value, i) => set >> i & 1 ? value : other[i]))))), many = n => n < 2 ? 1 : n * many(n - 1); return { base: worth[0], parts: row.map((_, i) => { let part = 0; for (let set = 0; set < all; set++) if (!(set >> i & 1)) { const count = set.toString(2).split('1').length - 1; part += many(count) * many(size - count - 1) / many(size) * (worth[set | 1 << i] - worth[set]); } return part; }) }; }
	// A score from examples that were, say, half deposits, turned into a chance for ground where they're rare
	const real = (score, taught, rare) => { const odds = score / (1 - score) * (rare / (1 - rare)) / (taught / (1 - taught)); return score >= 1 ? 1 : odds / (1 + odds); };

	// ── Finding patterns with no answers given ───
	function groups(rows, { count = 3, seed = 2, turns = 50 } = {}) {
		const scale = scaler(rows), all = rows.map(scale), far = (a, b) => sum(a.map((value, i) => (value - b[i]) ** 2)), random = dice(seed); let best = null;
		for (let start = 0; start < 8; start++) {  // it can settle in a poor spot, so it starts again and keeps the tightest
			const middles = [all[Math.floor(random() * all.length)]]; while (middles.length < count) { const away = all.map(row => Math.min(...middles.map(middle => far(row, middle)))); let at = random() * sum(away), n = 0; while (n < all.length - 1 && (at -= away[n]) > 0) n++; middles.push(all[n]); }
			let own = [], centres = middles; for (let turn = 0; turn < turns; turn++) { const next = all.map(row => { const away = centres.map(middle => far(row, middle)); return away.indexOf(Math.min(...away)); }); if (next.join() === own.join()) break; own = next; centres = centres.map((middle, n) => { const mine = all.filter((_, i) => own[i] === n); return mine.length ? mine[0].map((_, i) => mean(mine.map(row => row[i]))) : middle; }); }
			const loose = sum(all.map((row, i) => far(row, centres[own[i]]))); if (!best || loose < best.loose - 1e-9) best = { own, loose, centres };
		}
		return { ...best, explained: 1 - best.loose / sum(all.map(row => sum(row.map(value => value ** 2)))) };
	}
	// Principal components of the correlations, by Jacobi's turns
	function components(rows) {
		const scale = scaler(rows), all = rows.map(scale), size = all[0].length, matrix = Array.from({ length: size }, (_, i) => Array.from({ length: size }, (_, j) => mean(all.map(row => row[i] * row[j])))), turned = matrix.map((row, i) => row.map((_, j) => Number(i === j)));
		for (let sweep = 0; sweep < 60; sweep++) for (let p = 0; p < size; p++) for (let q = p + 1; q < size; q++) { if (Math.abs(matrix[p][q]) < 1e-14) continue; const angle = 0.5 * Math.atan2(2 * matrix[p][q], matrix[q][q] - matrix[p][p]), c = Math.cos(angle), s = Math.sin(angle); for (let k = 0; k < size; k++) { const [a, b] = [matrix[k][p], matrix[k][q]]; matrix[k][p] = c * a - s * b; matrix[k][q] = s * a + c * b; } for (let k = 0; k < size; k++) { const [a, b] = [matrix[p][k], matrix[q][k]]; matrix[p][k] = c * a - s * b; matrix[q][k] = s * a + c * b; } for (let k = 0; k < size; k++) { const [a, b] = [turned[k][p], turned[k][q]]; turned[k][p] = c * a - s * b; turned[k][q] = s * a + c * b; } }
		const order = matrix.map((row, i) => [row[i], i]).sort((a, b) => b[0] - a[0]);
		return order.map(([size_, i]) => { const loads = turned.map(row => row[i]), flip = loads.reduce((a, b) => Math.abs(b) > Math.abs(a) ? b : a) < 0 ? -1 : 1; return { share: size_ / size, loads: loads.map(value => value * flip), scores: all.map(row => flip * sum(row.map((value, k) => value * loads[k]))) }; });
	}
	return { dice, mixed, mean, spread, scaler, overlay, member, fuzzy, weights, cutoffs, independent, KINDS, confusion, verdict, curve, auc, averagePrecision, caught, brier, crossed, importance, shares, real, groups, components, squash, sum, solve, grow, follow };
})();
