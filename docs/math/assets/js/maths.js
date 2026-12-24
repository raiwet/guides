// The maths. Nothing here touches the page. Angles are in degrees.
const Maths = (function () {
	const radians = degrees => degrees * Math.PI / 180, degrees = radians => radians * 180 / Math.PI;
	const sin = angle => Math.sin(radians(angle)), cos = angle => Math.cos(radians(angle)), tan = angle => Math.tan(radians(angle));

	// ── Percents ──
	const change = (before, after) => 100 * (after - before) / before;
	const before = (after, percent) => after / (1 + percent / 100);  // what it was, before going up or down by a percent

	// ── Equations ──
	// ax² + bx + c = 0. Gives back the answers, smallest first. None if it never gets to zero
	function quadratic(a, b, c) {
		if (a === 0) return b === 0 ? [] : [-c / b];
		const inside = b * b - 4 * a * c;
		if (inside < 0) return [];
		if (inside === 0) return [-b / (2 * a)];
		return [(-b - Math.sqrt(inside)) / (2 * a), (-b + Math.sqrt(inside)) / (2 * a)].sort((one, other) => one - other);
	}
	// ax + by = e and cx + dy = f. null if the lines never cross, or are the same line
	function pair([a, b, e], [c, d, f]) {
		const under = a * d - b * c;
		return Math.abs(under) < 1e-12 ? null : [(e * d - b * f) / under, (a * f - e * c) / under];
	}

	// ── Growth ──
	const grow = (start, percent, times) => start * (1 + percent / 100) ** times;
	const doubling = percent => Math.log(2) / Math.log(1 + percent / 100);  // or halving, below zero
	const timesTo = (start, end, percent) => Math.log(end / start) / Math.log(1 + percent / 100);

	// ── Triangles ──
	// Any three of sides a, b, c and angles A, B, C (each angle is across from its side), with at least one side.
	// Gives back a list of whole triangles: none if it can't be made, and two when both would fit
	function triangle(given) {
		const { a, b, c, A, B, C } = given, sides = [a, b, c], angles = [A, B, C], has = value => value !== null && value !== undefined, known = sides.filter(has).length, turns = angles.filter(has).length;
		const good = ({ sides, angles }) => [...sides, ...angles].every(value => Number.isFinite(value) && value > 1e-9) && Math.abs(angles.reduce((sum, value) => sum + value, 0) - 180) < 1e-6;
		const across = (one, two, between) => Math.sqrt(one * one + two * two - 2 * one * two * cos(between)), corner = (far, one, two) => degrees(Math.acos((one * one + two * two - far * far) / (2 * one * two)));
		const fromSides = ([a, b, c]) => ({ sides: [a, b, c], angles: [corner(a, b, c), corner(b, a, c), corner(c, a, b)] });
		let found = [];
		if (known === 3) found = [fromSides(sides)];
		else if (turns >= 2 && known >= 1) {
			const missing = angles.findIndex(value => !has(value)), all = [...angles];
			if (missing >= 0) all[missing] = 180 - all.reduce((sum, value) => sum + (has(value) ? value : 0), 0);
			const at = sides.findIndex(has), scale = sides[at] / sin(all[at]);
			found = [{ sides: all.map(angle => scale * sin(angle)), angles: all }];
		} else if (known === 2 && turns === 1) {
			const gap = sides.findIndex(value => !has(value)), turn = angles.findIndex(has), all = [...sides];
			if (gap === turn) { const [one, two] = sides.filter(has); all[gap] = across(one, two, angles[turn]); found = [fromSides(all)]; }
			else {
				// Two sides, and an angle that isn't between them: sometimes two triangles fit
				const other = [0, 1, 2].find(i => i !== gap && i !== turn), ratio = sides[other] * sin(angles[turn]) / sides[turn];
				if (ratio <= 1 + 1e-12) for (const second of new Set([degrees(Math.asin(Math.min(1, ratio))), 180 - degrees(Math.asin(Math.min(1, ratio)))])) {
					const made = [0, 0, 0]; made[turn] = angles[turn]; made[other] = second; made[gap] = 180 - angles[turn] - second;
					const scale = sides[turn] / sin(angles[turn]); found.push({ sides: made.map(angle => scale * sin(angle)), angles: made });
				}
			}
		}
		return found.filter(good).map(one => ({ ...one, area: one.sides[0] * one.sides[1] * sin(one.angles[2]) / 2 }));
	}

	// ── A list of numbers ──
	const sum = list => list.reduce((total, value) => total + value, 0), mean = list => sum(list) / list.length;
	function part(list, share) { const sorted = [...list].sort((a, b) => a - b), at = share * (sorted.length - 1), low = Math.floor(at); return sorted[low] + (at - low) * ((sorted[low + 1] ?? sorted[low]) - sorted[low]); }  // the same as Excel's PERCENTILE.INC
	const median = list => part(list, 0.5);
	const spread = list => { const middle = mean(list); return Math.sqrt(sum(list.map(value => (value - middle) ** 2)) / (list.length - 1)); };  // for a sample: Excel's STDEV.S
	function bestLine(points) {
		const middleX = mean(points.map(([x]) => x)), middleY = mean(points.map(([, y]) => y)), across = sum(points.map(([x]) => (x - middleX) ** 2)), both = sum(points.map(([x, y]) => (x - middleX) * (y - middleY))), up = sum(points.map(([, y]) => (y - middleY) ** 2)), slope = both / across;
		return { slope, start: middleY - slope * middleX, fit: up ? both * both / (across * up) : 1 };
	}

	// ── Chance ──
	const atLeastOnce = (chance, tries) => 1 - (1 - chance) ** tries;
	const ways = (from, pick) => { let count = 1; for (let i = 1; i <= pick; i++) count = count * (from - pick + i) / i; return Math.round(count); };
	const exactly = (hits, tries, chance) => ways(tries, hits) * chance ** hits * (1 - chance) ** (tries - hits);
	const bell = (x, middle = 0, spread = 1) => Math.exp(-(((x - middle) / spread) ** 2) / 2) / (spread * Math.sqrt(2 * Math.PI));
	// The share of a bell curve below z spreads: Abramowitz and Stegun, 26.2.17. Good to 7 places
	function below(z) {
		const t = 1 / (1 + 0.2316419 * Math.abs(z)), tail = bell(z) * t * (0.31938153 + t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429))));
		return z >= 0 ? 1 - tail : tail;
	}

	// ── Slopes and areas ──
	const slopeAt = (rule, x, step = 1e-5 * Math.max(1, Math.abs(x))) => (rule(x + step) - rule(x - step)) / (2 * step);
	function area(rule, from, to, strips = 1000) {  // Simpson's rule
		const wide = (to - from) / strips;
		let total = rule(from) + rule(to);
		for (let i = 1; i < strips; i++) total += rule(from + i * wide) * (i % 2 ? 4 : 2);
		return total * wide / 3;
	}
	function crossings(rule, from, to, looks = 2000) {
		const found = [], step = (to - from) / looks, add = x => { if (!found.some(other => Math.abs(other - x) < step * 1.5)) found.push(Math.abs(x) < 1e-9 ? 0 : x); };
		for (let i = 0; i < looks; i++) {
			let low = from + i * step, high = low + step;
			const atLow = rule(low), atHigh = rule(high);
			if (Math.abs(atLow) < 1e-12) { add(low); continue; }
			if (i === looks - 1 && Math.abs(atHigh) < 1e-12) add(high);
			if (!(atLow * atHigh < 0)) continue;
			for (let j = 0; j < 60; j++) { const middle = (low + high) / 2; if (rule(low) * rule(middle) <= 0) high = middle; else low = middle; }
			if (Math.abs(rule((low + high) / 2)) < Math.max(1, Math.abs(atLow), Math.abs(atHigh))) add((low + high) / 2);  // a jump, like tan(x), isn't a crossing
		}
		return found;
	}

	// ── Reading a formula ──
	// Turns text like 2x^2 - 3x + sin(x) into { rule, form }, or { problem }. rule works it out for any x. form is the same
	// thing for symbols.js, which finds its derivative
	const NAMES = { sin: Math.sin, cos: Math.cos, tan: Math.tan, sqrt: Math.sqrt, abs: Math.abs, exp: Math.exp, ln: Math.log, log: Math.log10 }, FIXED = { pi: [Math.PI, Symbols.PI], e: [Math.E, Symbols.E] };
	const DOES = {
		plus: (a, b) => ({ rule: x => a.rule(x) + b.rule(x), form: Symbols.add(a.form, b.form) }),
		less: (a, b) => ({ rule: x => a.rule(x) - b.rule(x), form: Symbols.add(a.form, Symbols.scale(b.form, -1)) }),
		times: (a, b) => ({ rule: x => a.rule(x) * b.rule(x), form: Symbols.multiply(a.form, b.form) }),
		over: (a, b) => ({ rule: x => a.rule(x) / b.rule(x), form: Symbols.multiply(a.form, Symbols.raise(b.form, Symbols.number(-1))) }),
		raised: (a, b) => ({ rule: x => a.rule(x) ** b.rule(x), form: Symbols.raise(a.form, b.form) }),
		minus: a => ({ rule: x => -a.rule(x), form: Symbols.scale(a.form, -1) }),
	};
	function read(words) {
		const clean = String(words).toLowerCase().replace(/^\s*(y|f\(x\))\s*=/, '').replace(/\u2212/g, '-').replace(/\u00d7/g, '*').replace(/\u00f7/g, '/').replace(/\u00b2/g, '^2').replace(/\u00b3/g, '^3').replace(/\u03c0/g, 'pi').replace(/\*\*/g, '^'), bits = [];
		for (let rest = clean.trim(); rest; rest = rest.trim()) {
			const found = rest.match(/^(\d+\.?\d*|\.\d+)/) || rest.match(/^(sin|cos|tan|sqrt|abs|exp|ln|log|pi|x|e)/) || rest.match(/^[-+*/^()]/);
			if (!found) return { problem: `I can’t read “${rest.slice(0, 8)}”.` };
			bits.push(found[0]);
			rest = rest.slice(found[0].length);
		}
		if (!bits.length) return { problem: 'Type a formula with x in it.' };
		let at = 0;
		const next = () => bits[at], take = () => bits[at++], stop = words => { throw new Error(words); };
		function adding() { let left = timesing(); while (next() === '+' || next() === '-') left = take() === '+' ? DOES.plus(left, timesing()) : DOES.less(left, timesing()); return left; }
		function timesing() {
			let left = signed();
			for (;;) {
				if (next() === '*') { take(); left = DOES.times(left, signed()); }
				else if (next() === '/') { take(); left = DOES.over(left, signed()); }
				else if (next() !== undefined && /^[\d.a-z(]/.test(next())) left = DOES.times(left, raising());  // 2x means 2 times x
				else return left;
			}
		}
		function signed() { if (next() === '-') { take(); return DOES.minus(signed()); } if (next() === '+') { take(); return signed(); } return raising(); }
		function raising() { const one = piece(); if (next() !== '^') return one; take(); return DOES.raised(one, signed()); }
		function closed() { const inside = adding(); if (take() !== ')') stop('A bracket isn’t closed.'); return inside; }
		function piece() {
			const bit = take();
			if (bit === undefined) stop('It stops too soon.');
			if (/^[\d.]/.test(bit)) { const value = Number(bit); return { rule: () => value, form: Symbols.number(value) }; }
			if (bit === 'x') return { rule: x => x, form: Symbols.x };
			if (bit in FIXED) { const [value, form] = FIXED[bit]; return { rule: () => value, form }; }
			if (bit === '(') return closed();
			if (bit in NAMES) { if (next() !== '(') stop(`Put brackets after ${bit}, like ${bit}(x).`); take(); const { rule, form } = closed(); return { rule: x => NAMES[bit](rule(x)), form: Symbols.call(bit, form) }; }
			return stop(bit === ')' ? 'There’s a bracket too many.' : `Something’s missing before “${bit}”.`);
		}
		try { const made = adding(); return at < bits.length ? { problem: next() === ')' ? 'There’s a bracket too many.' : `I can’t follow it from “${next()}”.` } : made; } catch (problem) { return { problem: problem.message }; }
	}

	return { radians, degrees, sin, cos, tan, change, before, quadratic, pair, grow, doubling, timesTo, triangle, sum, mean, median, part, spread, bestLine, atLeastOnce, ways, exactly, bell, below, slopeAt, area, crossings, read };
})();
