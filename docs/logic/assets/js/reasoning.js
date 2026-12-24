// Reads statements like (P and Q) -> R, and works out what follows. Nothing here touches the page.
//   read(words)            { tree } or { problem }        write(tree)   back to words, with as few brackets as it can
//   letters(...trees)      the letters used, in order      worth(tree, values)   true or false
//   rows(trees)            every row of the truth table: { values, worths }
//   kind(tree)             always, never or sometimes true
//   check(premises, end)   does the end follow? { valid, against, form, clash }
//   groups(…)              the same for "All A are B" arguments
//   update(…)              what evidence does to a chance
const Reasoning = (function () {
	const SIGNS = { not: '¬', and: '∧', or: '∨', xor: '⊕', if: '→', iff: '↔' }, WORDS = { not: 'not', and: 'and', or: 'or', xor: 'xor', if: '→', iff: '↔' };
	const TIGHT = { not: 5, and: 4, or: 3, xor: 3, if: 2, iff: 1 };
	const MARKS = [[/^(<->|<=>|↔|⇔|≡|iff\b)/i, 'iff'], [/^(->|=>|→|⇒|⊃|implies\b)/i, 'if'], [/^(∧|&&?|\^|\*|·|and\b)/i, 'and'], [/^(∨|\|\|?|\+|or\b)/i, 'or'], [/^(⊕|xor\b)/i, 'xor'], [/^(¬|~|!|-|not\b)/i, 'not'], [/^[([{]/, '('], [/^[)\]}]/, ')']];

	function read(words) {
		const marks = []; let rest = String(words).trim().replace(/[.;]+$/, '');
		if (!rest) return { problem: 'There’s nothing there yet.' };
		while ((rest = rest.trimStart())) {
			const found = MARKS.map(([sign, name]) => [rest.match(sign), name]).find(([match]) => match);
			if (found) { marks.push({ sign: found[1] }); rest = rest.slice(found[0][0].length); continue; }
			if (/^v(?![a-z])/.test(rest)) { marks.push({ sign: 'or' }); rest = rest.slice(1); continue; }  // a small v is the old way to write or
			const letter = rest.match(/^[a-z]+/i)?.[0];
			if (!letter) return { problem: `I can’t read “${rest[0]}”.` };
			if (letter.length > 1) return { problem: `Use one letter for each statement, not “${letter}”.` };
			marks.push({ letter: letter.toUpperCase() }); rest = rest.slice(1);
		}
		let at = 0; const next = () => marks[at], fail = problem => { throw new Error(problem); };
		function one() {
			const mark = next();
			if (!mark) fail('It stops too soon. Something should come after that.');
			at++;
			if (mark.letter) return { letter: mark.letter };
			if (mark.sign === 'not') return { op: 'not', a: one() };
			if (mark.sign === '(') { const inside = join(1); if (next()?.sign !== ')') fail('A bracket is never closed.'); at++; return inside; }
			fail(mark.sign === ')' ? 'There’s a closing bracket with nothing before it.' : `“${WORDS[mark.sign]}” needs something before it.`);
		}
		function join(from) {
			let left = one();
			while (next() && !next().letter && TIGHT[next().sign] >= from && next().sign !== 'not') { const op = next().sign; at++; left = { op, a: left, b: join(op === 'if' ? TIGHT.if : TIGHT[op] + 1) }; }
			return left;
		}
		try {
			const tree = join(1), extra = next();
			if (extra) return { problem: extra.sign === ')' ? 'There’s one closing bracket too many.' : 'Two statements need something between them, like “and”.' };
			return { tree };
		} catch (error) { return { problem: error.message }; }
	}

	function write(tree, outer = 0) {
		if (tree.letter) return tree.letter;
		if (tree.op === 'not') return `¬${write(tree.a, 5)}`;
		const own = TIGHT[tree.op], left = write(tree.a, tree.op === 'if' ? own + 1 : own), right = write(tree.b, tree.op === 'if' ? own : own + 1), all = `${left} ${SIGNS[tree.op]} ${right}`;
		return own < outer || (outer === 3 && own === 3 && tree.op === 'xor') ? `(${all})` : all;
	}
	const inside = tree => tree.letter ? [tree.letter] : [...inside(tree.a), ...(tree.b ? inside(tree.b) : [])];
	const letters = (...trees) => [...new Set(trees.flatMap(inside))].sort();
	const RULES = { not: a => !a, and: (a, b) => a && b, or: (a, b) => a || b, xor: (a, b) => a !== b, if: (a, b) => !a || b, iff: (a, b) => a === b };
	const worth = (tree, values) => tree.letter ? values[tree.letter] : RULES[tree.op](worth(tree.a, values), tree.b && worth(tree.b, values));
	function rows(trees) {
		const names = letters(...trees);
		return Array.from({ length: 2 ** names.length }, (_, i) => { const values = Object.fromEntries(names.map((name, j) => [name, !(i >> (names.length - 1 - j) & 1)])); return { values, worths: trees.map(tree => worth(tree, values)) }; });
	}
	const kind = tree => { const all = rows([tree]).map(({ worths }) => worths[0]); return all.every(Boolean) ? 'always' : all.some(Boolean) ? 'sometimes' : 'never'; };
	const same = (a, b) => rows([a, b]).every(({ worths: [x, y] }) => x === y);

	// Arguments with names. P, Q, R and S stand for anything at all
	const tree = words => read(words).tree;
	const FORMS = [['Modus ponens', ['P -> Q', 'P'], 'Q', true], ['Modus tollens', ['P -> Q', 'not Q'], 'not P', true], ['A chain of ifs', ['P -> Q', 'Q -> R'], 'P -> R', true], ['Ruling one out', ['P or Q', 'not P'], 'Q', true], ['Ruling one out', ['P or Q', 'not Q'], 'P', true], ['Two roads, one end', ['P or Q', 'P -> R', 'Q -> R'], 'R', true], ['Two roads, two ends', ['P or Q', 'P -> R', 'Q -> S'], 'R or S', true], ['Flipping the if', ['P -> Q'], 'not Q -> not P', true], ['Taking one from an “and”', ['P and Q'], 'P', true], ['Taking one from an “and”', ['P and Q'], 'Q', true], ['Affirming the consequent', ['P -> Q', 'Q'], 'P', false], ['Denying the antecedent', ['P -> Q', 'not P'], 'not Q', false], ['Flipping the if the wrong way', ['P -> Q'], 'Q -> P', false], ['Affirming one side of an “or”', ['P or Q', 'P'], 'not Q', false]].map(([name, premises, end, valid]) => ({ name, premises: premises.map(tree), end: tree(end), valid }));
	const alike = (a, b) => JSON.stringify(a) === JSON.stringify(b);
	function fits(shape, real, found) {
		if (shape.letter) return found[shape.letter] ? (alike(found[shape.letter], real) ? found : null) : { ...found, [shape.letter]: real };
		if (real.op !== shape.op) return null;
		const next = fits(shape.a, real.a, found);
		return next && shape.b ? fits(shape.b, real.b, next) : next;
	}
	function fitsAll(shapes, reals, found) {
		if (!shapes.length) return found;
		for (const [i, real] of reals.entries()) { const next = fits(shapes[0], real, found), done = next && fitsAll(shapes.slice(1), reals.filter((_, j) => j !== i), next); if (done) return done; }
		return null;
	}
	function check(premises, end) {
		const all = rows([...premises, end]), holds = all.filter(({ worths }) => worths.slice(0, -1).every(Boolean)), against = holds.find(({ worths }) => !worths.at(-1));
		const form = FORMS.find(({ premises: shapes, end: last, valid }) => shapes.length === premises.length && valid === !against && (() => { const found = fits(last, end, {}); return found && fitsAll(shapes, premises, found); })());
		return { valid: !against, against: against?.values ?? null, form: form?.name ?? null, clash: !holds.length };
	}

	// ── Groups: A, B and C ──
	// A world says which of the 8 regions have something in them. A region is a number: 1 for in A, 2 for in B, 4 for in C
	const SETS = { A: 1, B: 2, C: 4 }, SAYS = { all: ['All', 'are'], no: ['No', 'are'], some: ['Some', 'are'], not: ['Some', 'aren’t'] };
	const holds = ({ how, one, two }, world) => { const both = [], only = []; for (let r = 0; r < 8; r++) if (world >> r & 1 && r & SETS[one]) (r & SETS[two] ? both : only).push(r); return { all: !only.length, no: !both.length, some: both.length > 0, not: only.length > 0 }[how]; };
	const saying = ({ how, one, two }, names = {}) => `${SAYS[how][0]} ${names[one] ?? one} ${SAYS[how][1]} ${names[two] ?? two}`;
	const empty = ({ how, one, two }) => Array.from({ length: 8 }, (_, r) => r).filter(r => how === 'all' ? r & SETS[one] && !(r & SETS[two]) : how === 'no' ? r & SETS[one] && r & SETS[two] : false);
	function groups(premises, end) {
		const worlds = Array.from({ length: 255 }, (_, i) => i + 1).filter(world => premises.every(one => holds(one, world))), size = world => world.toString(2).replace(/0/g, '').length;
		const against = worlds.filter(world => !holds(end, world)).sort((a, b) => size(a) - size(b)), full = world => ['A', 'B', 'C'].every(name => holds({ how: 'some', one: name, two: name }, world));
		const real = against.filter(full);
		return { valid: !against.length, ifReal: against.length > 0 && !real.length && worlds.some(full), against: against.length ? (real[0] ?? against[0]) : null, clash: !worlds.length };
	}

	// What evidence does: before, and how often it turns up if the idea is right and if it's wrong. All from 0 to 1
	const update = (before, right, wrong) => { const yes = before * right, no = (1 - before) * wrong; return yes + no === 0 ? null : yes / (yes + no); };

	return { read, write, tree, letters, worth, rows, kind, same, check, FORMS, SETS, SAYS, holds, saying, empty, groups, update, SIGNS };
})();
