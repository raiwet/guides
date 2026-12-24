// Algorithms, done one step at a time, so they can be watched and counted. Nothing here touches the page.
//   SORTS             by name: { name, about, growth, run(list) }. run gives { frames: [{ list, at, done }], looks, moves }
//   halving(n, at)    the places a binary search looks          GROWTH   how the work grows, by name
//   route(…)          the shortest way through a map            shifted  the old letter-shifting cipher
//   hash(words)       a small fingerprint (FNV-1a, 32 bits)     fit      finding a line by small steps
const Steps = (function () {
	function watched(list, work) {
		const all = [...list], frames = [{ list: [...all], at: [], done: [] }], count = { looks: 0, moves: 0 };
		const tools = {
			all, less: (i, j) => { count.looks++; tools.show([i, j]); return all[i] < all[j]; },
			swap: (i, j) => { if (i === j) return; [all[i], all[j]] = [all[j], all[i]]; count.moves++; tools.show([i, j]); },
			show: (at, done = tools.done) => frames.push({ list: [...all], at, done: [...done] }), done: [], count,
		};
		work(tools);
		frames.push({ list: [...all], at: [], done: all.map((_, i) => i) });
		return { frames, ...count };
	}
	const SORTS = {
		bubble: { name: 'Bubble', growth: 'n²', about: 'Goes along swapping neighbours that are the wrong way around, until none are.', run: list => watched(list, tools => { const { all, less, swap, done } = tools; for (let end = all.length - 1; end > 0; end--) { let swapped = false; for (let i = 0; i < end; i++) if (less(i + 1, i)) { swap(i, i + 1); swapped = true; } done.push(end); if (!swapped) break; } }) },
		selection: { name: 'Selection', growth: 'n²', about: 'Finds the smallest one left, and puts it next. Over and over.', run: list => watched(list, ({ all, less, swap, done }) => { for (let i = 0; i < all.length - 1; i++) { let best = i; for (let j = i + 1; j < all.length; j++) if (less(j, best)) best = j; swap(i, best); done.push(i); } }) },
		insertion: { name: 'Insertion', growth: 'n²', about: 'Takes each one in turn and slides it back to where it belongs, like cards in your hand.', run: list => watched(list, ({ all, less, swap }) => { for (let i = 1; i < all.length; i++) for (let j = i; j > 0 && less(j, j - 1); j--) swap(j, j - 1); }) },
		merge: { name: 'Merge', growth: 'n log n', about: 'Sorts each half, then zips the two together.', run: list => watched(list, ({ all, count, show }) => { (function sort(from, to) {
			if (to - from < 2) return;
			const middle = from + to >> 1; sort(from, middle); sort(middle, to);
			const left = all.slice(from, middle), right = all.slice(middle, to); let i = 0, j = 0;
			for (let at = from; at < to; at++) { if (i < left.length && j < right.length) count.looks++; all[at] = j >= right.length || (i < left.length && left[i] <= right[j]) ? left[i++] : right[j++]; count.moves++; const rest = [...left.slice(i), ...right.slice(j)]; rest.forEach((value, k) => { all[at + 1 + k] = value; }); show([at]); }
		})(0, all.length); }) },
		quick: { name: 'Quick', growth: 'n log n', about: 'Picks one, puts smaller ones before it and bigger ones after, and does the same to each side.', run: list => watched(list, ({ all, less, swap, done }) => { (function sort(from, to) {
			if (from >= to) { if (from === to) done.push(from); return; }
			swap(from + to >> 1, to); let put = from;
			for (let i = from; i < to; i++) if (less(i, to)) { swap(i, put); put++; }
			swap(put, to); done.push(put); sort(from, put - 1); sort(put + 1, to);
		})(0, all.length - 1); }) },
	};

	function halving(count, wanted) { const looks = []; let from = 0, to = count - 1; while (from <= to) { const at = Math.floor((from + to) / 2); looks.push({ from, to, at }); if (at === wanted) break; if (at < wanted) from = at + 1; else to = at - 1; } return looks; }
	const most = count => Math.floor(Math.log2(count)) + 1;  // the most looks a binary search takes

	const GROWTH = { one: ['O(1)', 'Always the same', () => 1], log: ['O(log n)', 'Halving', n => Math.max(1, Math.log2(n))], n: ['O(n)', 'Once through', n => n], nlog: ['O(n log n)', 'A good sort', n => n * Math.max(1, Math.log2(n))], square: ['O(n²)', 'Every pair', n => n * n], cube: ['O(n³)', 'Every three', n => n ** 3], double: ['O(2ⁿ)', 'Every set', n => 2 ** n] };

	// Dijkstra's way: always settle the nearest place that isn't settled yet. roads: [[from, to, long]]
	function route(roads, start, end) {
		const far = { [start]: 0 }, back = {}, settled = new Set();
		for (;;) {
			const here = Object.keys(far).filter(name => !settled.has(name)).sort((a, b) => far[a] - far[b])[0];
			if (here === undefined) return null;
			settled.add(here);
			if (here === end) { const path = [end]; while (back[path[0]]) path.unshift(back[path[0]]); return { path, far: far[end], settled: [...settled] }; }
			for (const [a, b, long] of roads) for (const [one, other] of [[a, b], [b, a]]) if (one === here && !settled.has(other) && far[here] + long < (far[other] ?? Infinity)) { far[other] = far[here] + long; back[other] = here; }
		}
	}
	const TOWNS = { 'Prince Albert': [212, 28], Saskatoon: [142, 84], 'Swift Current': [62, 196], 'Moose Jaw': [150, 214], Regina: [216, 200], Yorkton: [296, 134] };
	const ROADS = [['Regina', 'Saskatoon', 260], ['Regina', 'Moose Jaw', 75], ['Moose Jaw', 'Swift Current', 175], ['Swift Current', 'Saskatoon', 270], ['Regina', 'Yorkton', 190], ['Yorkton', 'Saskatoon', 330], ['Saskatoon', 'Prince Albert', 140]];  // km, rounded

	const shifted = (words, by) => words.replace(/[a-z]/gi, letter => { const first = letter <= 'Z' ? 65 : 97; return String.fromCharCode(first + (letter.charCodeAt(0) - first + by % 26 + 26) % 26); });
	const hash = words => { let made = 0x811c9dc5; for (const { bytes } of Bits.letters(words)) for (const byte of bytes) made = Math.imul(made ^ byte, 0x01000193) >>> 0; return made; };

	// A line through dots, found by nudging it downhill
	const DOTS = [[1, 2.1], [2, 2.6], [3, 4.2], [4, 4.4], [5, 6.1], [6, 6.3], [7, 8.2], [8, 8.4]];
	function fit(rounds, rate = 0.012) { let slope = -0.4, start = 6; for (let i = 0; i < rounds; i++) { let a = 0, b = 0; for (const [x, y] of DOTS) { const off = slope * x + start - y; a += off * x; b += off; } slope -= rate * a * 2 / DOTS.length; start -= rate * b * 2 / DOTS.length; } return { slope, start, off: DOTS.reduce((sum, [x, y]) => sum + (slope * x + start - y) ** 2, 0) / DOTS.length }; }

	return { SORTS, halving, most, GROWTH, route, TOWNS, ROADS, shifted, hash, DOTS, fit };
})();
