// The biology that can be worked out. Nothing here touches the page.
const Genes = (function () {
	const { LETTERS, CODE, ACIDS, SPREADING } = Living;

	// ── DNA ──
	const PAIR = { A: 'T', T: 'A', C: 'G', G: 'C', N: 'N' };
	// Tidies what's pasted: spaces, numbers and a FASTA heading go. U is read as T. Gives { letters } or { problem }
	function read(words) {
		const letters = String(words).replace(/^>.*$/gm, '').replace(/[\s\d\-–']/g, '').toUpperCase().replace(/U/g, 'T'), wrong = letters.match(/[^ACGTN]/);
		return !letters ? { problem: 'Type or paste some DNA: the letters A, C, G and T.' } : wrong ? { problem: `“${wrong[0]}” isn’t one of the letters of DNA. Use A, C, G and T, or N if you’re not sure.` } : { letters };
	}
	const other = letters => [...letters].map(letter => PAIR[letter]).join(''), reversed = letters => [...other(letters)].reverse().join(''), message = letters => letters.replace(/T/g, 'U');
	function acid(three) { const at = [...three].map(letter => LETTERS.indexOf(letter)); return at.length < 3 ? '' : at.includes(-1) ? '?' : CODE[at[0] * 16 + at[1] * 4 + at[2]]; }
	const threes = letters => letters.match(/.{3}/g) ?? [], protein = letters => threes(letters).map(acid).join('');
	// Every stretch from a start (ATG) to a stop, in all six ways of reading it. Longest first
	function reading(letters) {
		const found = [];
		for (const [strand, all] of [['as typed', letters], ['the other strand', reversed(letters)]]) for (let shift = 0; shift < 3; shift++) {
			const made = protein(all.slice(shift));
			for (let at = made.indexOf('M'); at >= 0;) { const stop = made.indexOf('*', at); if (stop < 0) break; found.push({ strand, start: shift + at * 3 + 1, end: shift + stop * 3 + 3, protein: made.slice(at, stop) }); at = made.indexOf('M', stop); }
		}
		return found.sort((a, b) => b.protein.length - a.protein.length);
	}
	const strong = letters => { const known = letters.replace(/N/g, ''); return known ? known.replace(/[AT]/g, '').length / known.length : 0; };  // the share that's G or C

	// ── Inheritance ──
	// Reads AaBb into [['A', 'a'], ['B', 'b']]. Gives { pairs } or { problem }
	function parent(words) {
		const letters = String(words).replace(/[^A-Za-z]/g, ''), pairs = letters.match(/../g) ?? [];
		if (!letters) return { problem: 'Type both parents, like Aa and Aa.' };
		if (letters.length % 2 || pairs.some(([a, b]) => a.toUpperCase() !== b.toUpperCase())) return { problem: `Each gene needs two of the same letter, big or small, like Aa. “${letters}” doesn’t have that.` };
		if (pairs.length > 3) return { problem: 'Up to three genes at a time. Past that, the square gets too big to read.' };
		if (new Set(pairs.map(([a]) => a.toUpperCase())).size < pairs.length) return { problem: 'Use a different letter for each gene.' };
		return { pairs: pairs.map(([a, b]) => a < b ? [a, b] : [b, a]).sort(([a], [b]) => a.toUpperCase() < b.toUpperCase() ? -1 : 1) };
	}
	const gametes = pairs => pairs.reduce((all, [a, b]) => all.flatMap(one => [one + a, one + b]), ['']);
	const join = (one, two) => [...one].map((letter, i) => [letter, two[i]].sort().join('')).join('');  // capitals sort first
	const looks = kind => (kind.match(/../g) ?? []).map(([a]) => a).join('');  // one big letter is enough to show
	const count = list => { const all = {}; for (const one of list) all[one] = (all[one] ?? 0) + 1; return Object.entries(all).map(([name, many]) => ({ name, many, share: many / list.length })).sort((a, b) => b.many - a.many || (a.name < b.name ? -1 : 1)); };
	function cross(one, two) {
		const [across, down] = [gametes(one), gametes(two)], square = down.map(low => across.map(top => join(top, low)));
		return { across, down, square, kinds: count(square.flat()), looks: count(square.flat().map(looks)) };
	}

	// ── Genes in a population ──
	const mixed = p => ({ two: p * p, one: 2 * p * (1 - p), none: (1 - p) ** 2 });  // Hardy and Weinberg: the share with two, one and none
	// A gene that helps by so much. If it hides, only those with two of them get the help
	function select(p, help, hides) { const [two, one, none] = [1 + help, hides ? 1 : 1 + help, 1], average = p * p * two + 2 * p * (1 - p) * one + (1 - p) ** 2 * none; return p * (p * two + (1 - p) * one) / average; }
	const dice = seed => () => (seed = seed * 48271 % 2147483647) / 2147483647;  // the same "luck" every time, so a drawing doesn't jump about
	function drift(size, times, help, seed, start = 0.5) {
		const random = dice(seed * 7919 + 13), all = [start];
		for (let i = 0; i < 8; i++) random();
		for (let p = start, i = 0; i < times; i++) { p = select(p, help, false); let hits = 0; for (let j = 0; j < 2 * size; j++) if (random() < p) hits++; p = hits / (2 * size); all.push(p); }
		return all;
	}

	// ── Growing, spreading, eating ──
	const crowded = (start, rate, limit, time) => limit / (1 + (limit - start) / start * Math.exp(-rate * time));  // rate for each step of time, before it's crowded
	const wait = far => far * far / (2 * SPREADING);  // seconds for oxygen to spread this many metres through water, about
	const passed = (start, share, steps) => Array.from({ length: steps }, (_, i) => start * share ** i);
	const speed = warm => warm <= 37 ? 2 ** ((warm - 37) / 10) : warm >= 50 ? 0 : 2 ** ((warm - 37) / 10) * (1 - ((warm - 37) / 13) ** 1.6);  // an enzyme, against 37 °C: made up, but the usual shape

	// ── How many kinds, and how evenly ──
	function variety(counts) {
		const all = counts.reduce((sum, value) => sum + value, 0), shares = counts.filter(Boolean).map(value => value / all), shannon = -shares.reduce((sum, share) => sum + share * Math.log(share), 0);
		return { all, kinds: shares.length, shannon, evenly: shares.length > 1 ? shannon / Math.log(shares.length) : 1, simpson: 1 - shares.reduce((sum, share) => sum + share * share, 0), like: Math.exp(shannon) };
	}

	return { ACIDS, read, other, reversed, message, acid, threes, protein, reading, strong, parent, gametes, cross, mixed, select, drift, crowded, wait, passed, speed, variety };
})();
