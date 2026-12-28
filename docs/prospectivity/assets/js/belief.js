// Two more ways to weigh clues: comparing layers two at a time, and belief from counts. Nothing here touches the page.
//   pairs   the analytic hierarchy process (Saaty, 1977). table[i][j] is how many times more i matters than j
//   bands   evidential belief functions (Dempster and Shafer's, as Carranza and Hale, 2003, used them for minerals). counts: [[squares, deposits], …], one for each band of a clue
const Belief = (function () {
	const sum = list => list.reduce((a, b) => a + b, 0), LUCK = [0, 0, 0, 0.58, 0.9, 1.12, 1.24, 1.32, 1.41, 1.45, 1.49];  // how inconsistent random answers are, by how many layers
	function pairs(table) {
		const size = table.length; let weights = Array(size).fill(1 / size), most = size;
		for (let turn = 0; turn < 200; turn++) { const next = table.map(row => sum(row.map((value, j) => value * weights[j]))); most = sum(next); weights = next.map(value => value / most); }
		return { weights, ratio: size > 2 ? Math.max(0, (most - size) / (size - 1) / LUCK[size]) : 0 };
	}
	function bands(counts) {
		const cells = sum(counts.map(([many]) => many)), found = sum(counts.map(([, hit]) => hit)), over = (a, b) => b > 0 ? a / b : 0;
		const pro = counts.map(([many, hit]) => over(hit / many, (found - hit) / (cells - many))), con = counts.map(([many, hit]) => over((found - hit) / found, (cells - found - many + hit) / (cells - found))), [all, none] = [sum(pro), sum(con)];
		return counts.map((_, i) => { const belief = pro[i] / all, disbelief = belief ? con[i] / none : 0, unsure = Math.max(0, 1 - belief - disbelief); return { belief, disbelief, unsure, plausible: belief + unsure }; });
	}
	return { pairs, bands };
})();
