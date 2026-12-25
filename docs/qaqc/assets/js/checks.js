// The sums. Nothing here touches the page.
//   read       a pasted number: <0.005 is half the limit, and marked under
//   chart      a standard's results against its certificate: which fail, which warn, and how far it leans
//   guess      which other standard a wrong one looks like
//   blanks     which blanks are too high, and how much carried over from the sample before
//   pairs      two results for each sample: HARD, CV, and whether one side runs higher
//   line       the best line through pairs from two labs (reduced major axis), and how sure it is
//   stages     how much of the error comes from the field, the crusher and the lab
//   batch      a whole batch in order: which checks fail, and what has to be run again
//   plan       how many checks a program needs, and what they add
//   gy         the smallest error that one step of splitting can have      protocol   several steps
//   screen     a screen fire assay
//   table      mistakes in a table of from, to, sample and grade
//   NOISE      made-up scatter for the drawings: always the same, so they don't jump around
const Checks = (function () {
	const sum = list => list.reduce((a, b) => a + b, 0), mean = list => sum(list) / list.length, spread = list => { const at = mean(list); return list.length > 1 ? Math.sqrt(sum(list.map(value => (value - at) ** 2)) / (list.length - 1)) : 0; };
	const NOISE = [0.3, -0.8, 1.1, -0.2, 0.6, -1.4, 0.1, 0.9, -0.5, -0.1, 1.5, -0.9, 0.4, -0.3, 0.7, -1.1, 0.2, -0.6, 1.2, -0.4, 0.0, 0.8, -1.6, 0.5, -0.7, 1.0, -0.2, 0.3, -1.2, 0.6, 1.3, -0.5, 0.1, -0.9, 0.4, -0.1, 1.7, -0.6, 0.2, -1.0];

	function read(text) { const plain = String(text ?? '').trim().replace(/,(?=\d{3}(\D|$))/g, ''), under = /^</.test(plain), value = Number(plain.replace(/^[<>]\s*/, '')); return plain === '' || !Number.isFinite(value) ? null : { value: under ? value / 2 : value, under, over: /^>/.test(plain) }; }

	// A fail is one past 3 SD, or two in a row past 2 on the same side. A warning is a single one past 2, or 8 in a row on one side
	function chart(values, value, sd) {
		const z = values.map(one => (one - value) / sd), marks = z.map((at, i) => { const next = [z[i - 1], z[i + 1]].some(other => other !== undefined && Math.abs(other) > 2 && other * at > 0); return Math.abs(at) > 3 ? 'far' : Math.abs(at) > 2 ? next ? 'two' : 'watch' : ''; });
		let run = 0, longest = 0, side = 0; for (const at of z) { const now = Math.sign(at); run = now && now === side ? run + 1 : now ? 1 : 0; side = now; longest = Math.max(longest, run); }
		// The mean is judged with swapped-looking results left out: one mix-up shouldn't look like a leaning lab
		const kept = values.filter((_, i) => Math.abs(z[i]) <= 6), average = mean(kept.length ? kept : values), own = spread(kept), lean = average / value - 1, sure = kept.length > 1 && own > 0 ? Math.abs(average - value) / (own / Math.sqrt(kept.length)) : 0;
		return { z, marks, failed: marks.flatMap((mark, i) => mark === 'far' || mark === 'two' ? [i] : []), watched: marks.flatMap((mark, i) => mark === 'watch' ? [i] : []), run: longest, average, own, lean, isLean: sure > 2.5 && kept.length >= 8, count: kept.length };
	}
	const guess = (value, list, mine) => list.filter(({ name }) => name !== mine).map(one => ({ ...one, z: Math.abs(value - one.value) / one.sd })).filter(({ z }) => z <= 2.5).sort((a, b) => a.z - b.z)[0] ?? null;
	// How many results it takes to be sure of a lean this big: sd and lean are both in %
	const toSee = (sd, lean) => Math.max(2, Math.ceil((2.8 * sd / lean) ** 2));

	// list: [{ value, before }] in g/t or whatever, and limit is the highest that passes
	const blanks = (list, limit, detection = 0) => list.map((one, i) => ({ ...one, i, bad: one.value > limit, carried: one.before > 0 && one.value > detection ? (one.value - detection / 2) / one.before * 100 : null }));

	const hard = (a, b) => a + b > 0 ? Math.abs(a - b) / (a + b) * 100 : 0, share = (list, most) => list.filter(value => value <= most).length / list.length * 100;
	const percentile = (list, part) => { const all = [...list].sort((a, b) => a - b), at = (all.length - 1) * part / 100, low = Math.floor(at); return all[low] + (all[Math.min(all.length - 1, low + 1)] - all[low]) * (at - low); };
	const cv = list => 100 * Math.sqrt(2 / list.length * sum(list.map(([a, b]) => a + b > 0 ? ((a - b) / (a + b)) ** 2 : 0)));
	// floor leaves out pairs whose mean is under it: near the detection limit, everything looks bad
	function pairs(list, floor = 0) {
		const kept = list.filter(([a, b]) => (a + b) / 2 >= floor && a + b > 0); if (!kept.length) return null;
		const hards = kept.map(([a, b]) => hard(a, b)), higher = kept.filter(([a, b]) => b > a).length, lower = kept.filter(([a, b]) => b < a).length, many = higher + lower;
		return { kept, count: kept.length, left: list.length - kept.length, hards, ninety: percentile(hards, 90), within: most => share(hards, most), cv: cv(kept), means: [mean(kept.map(([a]) => a)), mean(kept.map(([, b]) => b))], lean: mean(kept.map(([, b]) => b)) / mean(kept.map(([a]) => a)) - 1, higher, lower, isLean: many >= 10 && Math.abs(higher - lower) > 2 * Math.sqrt(many) };
	}
	// y = slope × x + start. Errors as in Davis
	function line(list) {
		const n = list.length, x = list.map(([a]) => a), y = list.map(([, b]) => b), [mx, my, sx, sy] = [mean(x), mean(y), spread(x), spread(y)]; if (n < 3 || !sx || !sy) return null;
		const r = sum(x.map((at, i) => (at - mx) * (y[i] - my))) / (n - 1) / sx / sy, slope = Math.sign(r || 1) * sy / sx, start = my - slope * mx, offSlope = Math.abs(slope) * Math.sqrt((1 - r * r) / n), offStart = sy * Math.sqrt((1 - r) / n * (2 + mx * mx * (1 + r) / sx / sx));
		return { n, r, slope, start, offSlope, offStart, isLean: Math.abs(slope - 1) > 2 * offSlope, isShift: Math.abs(start) > 2 * offStart };
	}
	// CVs in %. Each later stage is already inside the one before it, so take squares away
	function stages({ field, coarse, pulp }) { const all = field ** 2, parts = [Math.max(0, field ** 2 - coarse ** 2), Math.max(0, coarse ** 2 - pulp ** 2), pulp ** 2], whole = sum(parts) || 1; return { parts: parts.map(part => part / whole), own: parts.map(Math.sqrt), odd: coarse > field || pulp > coarse, all: Math.sqrt(all) }; }

	// list: [{ id, kind: 'S' | 'B' | 'D' | '', value }] in the order they were run. Everything between a failed check and the next good one is run again
	function batch(list, { value, sd, limit }) {
		const at = list.flatMap((one, i) => one.kind === 'S' ? [i] : []), marks = at.length ? chart(at.map(i => list[i].value), value, sd).marks : [], bad = new Set([...at.filter((_, i) => ['far', 'two'].includes(marks[i])), ...list.flatMap((one, i) => one.kind === 'B' && one.value > limit ? [i] : [])]), again = new Set(), good = i => ['S', 'B'].includes(list[i].kind) && !bad.has(i);
		for (const i of bad) { again.add(i); for (const step of [-1, 1]) for (let j = i + step; j >= 0 && j < list.length && !(list[j].kind === list[i].kind && good(j)); j += step) again.add(j); }
		return { bad: [...bad].sort((a, b) => a - b), watched: at.filter((_, i) => marks[i] === 'watch'), again: [...again].sort((a, b) => a - b), checks: list.filter(({ kind }) => kind).length };
	}

	// rates are one in so many. umpire is a % of the samples, sent to a second lab
	function plan({ samples, standard, blank, field, coarse, pulp, umpire, price, crm = 0, group = 0 }) {
		const each = Object.fromEntries(Object.entries({ standard, blank, field, coarse, pulp }).map(([name, rate]) => [name, rate ? Math.ceil(samples / rate) : 0])), second = Math.ceil(samples * umpire / 100), sent = samples + sum(Object.values(each)), checks = sum(Object.values(each)) + second;
		return { ...each, umpire: second, sent, checks, share: checks / samples * 100, cost: checks * price + each.standard * crm, all: (sent + second) * price + each.standard * crm, groups: group ? Math.ceil(sent / group) : null };
	}
	// The same, for one group: where each check goes
	function layout({ size = 40, standard = 2, blank = 2, field = 1, coarse = 1 }) { const list = Array(size).fill(''), kinds = [...Array(standard).fill('S'), ...Array(blank).fill('B'), ...Array(field + coarse).fill('D')], order = []; while (kinds.length) for (const kind of ['S', 'B', 'D']) { const i = kinds.indexOf(kind); if (i >= 0) order.push(kinds.splice(i, 1)[0]); } order.forEach((kind, i) => { list[Math.min(size - 1, Math.round((i + 0.6) * size / order.length))] = kind; }); return list; }

	// size and grain in mm, masses in g, grade in g/t. The least error (one SD, as a %) from taking some out of a pile
	const HEAVY = { gold: 16, other: 5 };
	function gy({ size, grain, from, take, grade, heavy = HEAVY.gold, shape = 0.5, mix = 0.25 }) { const d = size / 10, free = size <= grain ? 1 : (grain / size) ** 1.5, rich = heavy / (grade * 1e-6), one = shape * mix * rich * free * d ** 3; return 100 * Math.sqrt(Math.max(0, one * (1 / take - 1 / Math.max(from, take)))); }
	// steps: [{ size, from, take }]
	function protocol(steps, { grain, grade, heavy }) { const each = steps.map(step => gy({ ...step, grain, grade, heavy })); return { each, all: Math.sqrt(sum(each.map(value => value ** 2))) }; }

	// coarse is the metal found on the screen, in mg. fines are g/t. masses in g
	function screen({ coarse, over, under, fines }) { const fine = mean(fines), inFine = fine * under / 1000, all = over + under; return { grade: (coarse + inFine) * 1000 / all, fine, share: coarse + inFine > 0 ? coarse / (coarse + inFine) * 100 : 0, top: over ? coarse * 1000 / over : 0 }; }

	// rows: [{ line, hole, from, to, id, grade }], and depths is { hole: metres }
	function table(rows, depths = {}) {
		const found = [], say = (line, kind, text) => found.push({ line, kind, text }), seen = new Map(), holes = new Map();
		for (const row of rows) {
			const { line, hole, from, to, id, grade } = row; if (![from, to].every(Number.isFinite)) { say(line, 'read', 'From or to isn’t a number'); continue; }
			if (to <= from) say(line, 'back', `It goes from ${from} to ${to}`); if (depths[hole] !== undefined && to > depths[hole] + 1e-9) say(line, 'deep', `${to} m is past the end of the hole, at ${depths[hole]} m`);
			if (id) { if (seen.has(id)) say(line, 'twice', `Sample ${id} is also on line ${seen.get(id)}`); else seen.set(id, line); }
			if (grade === null) say(line, 'none', 'There’s no grade'); else if (grade < 0) say(line, 'minus', 'The grade’s below zero: a code for “not sampled”?');
			if (!holes.has(hole)) holes.set(hole, []); if (to > from) holes.get(hole).push(row);
		}
		for (const [hole, list] of holes) { list.sort((a, b) => a.from - b.from || a.to - b.to); for (let i = 1; i < list.length; i++) { const gap = Number((list[i].from - list[i - 1].to).toFixed(3)); if (gap > 0) say(list[i].line, 'gap', `${gap} m is missing above it in ${hole}`); if (gap < 0) say(list[i].line, 'over', `It overlaps the one above by ${-gap} m in ${hole}`); } }
		return { found: found.sort((a, b) => a.line - b.line), holes: holes.size, rows: rows.length };
	}
	return { sum, mean, spread, NOISE, read, chart, guess, toSee, blanks, hard, percentile, cv, pairs, line, stages, batch, plan, layout, gy, protocol, HEAVY, screen, table };
})();
