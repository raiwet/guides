// The drawings. Each takes what's drawn and gives back SVG. graph, bars, flow and so on are in learn-parts.js.
// Nothing here touches the page. The maps are the made-up belt (belt.js)
//   map      { of, scores, dots, top, strips, taught, only }   of: a layer, 'rock' or 'score'. dots: 'found', 'all', 'hidden' or ''. top: ring the best share of the ground
//   coarse   { size }                       the belt cut into bigger squares, with how many deposits are in each
//   plane    { cells, labels, model }       two layers against each other, shaded by what a model says. It's taught on [arsenic, fault]
//   branches, matrix, nodes, filter, pushes and cloud are in learning.js, shared with the Machine Learning Guide
const Figures = (function () {
	const { svg, rect, text, line, clamp, say, path } = Draw, SIZE = 8.3, LEFT = 4;
	const X = x => LEFT + x * SIZE, Y = y => 4 + y * SIZE, WIDE = Belt.WIDE * SIZE + LEFT * 2, HIGH = Belt.TALL * SIZE + 8;
	const ROCKS = { granite: ['rock-a', 'Granite'], volcanic: ['rock-b', 'Volcanic rock'], sediment: ['rock-c', 'Sediment'], gneiss: ['rock-d', 'Gneiss'] };
	const ends = {}, spanOf = layer => ends[layer] ??= (() => { const all = Belt.CELLS.map(cell => Belt.read(cell, layer)).sort((a, b) => a - b); return [all[Math.floor(all.length * 0.02)], all[Math.floor(all.length * 0.98)]]; })();
	// Squares of one shade side by side are drawn as one, so a map stays small
	const squares = shades => { const by = {}; for (let y = 0; y < Belt.TALL; y++) for (let x = 0; x < Belt.WIDE;) { const shade = shades[y * Belt.WIDE + x]; let to = x + 1; while (to < Belt.WIDE && shades[y * Belt.WIDE + to] === shade) to++; (by[shade] ??= []).push(`M${X(x).toFixed(1)} ${Y(y).toFixed(1)}h${((to - x) * SIZE + 0.15).toFixed(1)}v${SIZE + 0.15}h-${((to - x) * SIZE + 0.15).toFixed(1)}z`); x = to; } return Object.entries(by).map(([shade, pieces]) => `<path d="${pieces.join('')}" class="${shade}"/>`).join(''); };
	const key = items => { let x = 4; return items.map(([look, name, isDot]) => { const at = x; x += name.length * 6.2 + 26; return (isDot ? `<circle cx="${at + 6}" cy="${HIGH + 13}" r="4.4" class="${look}"/>` : rect(at, HIGH + 7, 12, 12, look, 2)) + text(at + 17, HIGH + 17, name, 'small at-start'); }).join(''); };
	const lineOf = (points, look) => path(points.map(([x, y]) => [X(x), Y(y)]), look);
	function map({ of, scores, dots = 'found', top = 0, strips = null, taught = null, label }) {
		const isRock = of === 'rock', [low, high] = of === 'score' ? [0, Math.max(...scores)] : isRock ? [0, 1] : spanOf(of), isClose = ['fault', 'contact', 'road'].includes(of);
		const shades = Belt.CELLS.map((cell, i) => { if (isRock) return ROCKS[cell.rock][0]; let share = clamp(((of === 'score' ? scores[i] : Belt.read(cell, of)) - low) / (high - low || 1), 0, 1); if (isClose) share = 1 - Math.sqrt(share); return `shade-${Math.min(7, Math.floor(share * 8))}`; });
		const cut = top ? [...scores].sort((a, b) => b - a)[Math.max(0, Math.round(scores.length * top) - 1)] : 0, ring = top ? squares(scores.map(score => score >= cut ? 'best' : 'none')).replace(/<path d="[^"]*" class="none"\/>/, '') : '';
		const spots = (dots === 'all' ? Belt.DEPOSITS : dots === 'hidden' ? Belt.HIDDEN : dots === 'found' ? Belt.FOUND : []).map(cell => `<circle cx="${(X(cell.x) + SIZE / 2).toFixed(1)}" cy="${(Y(cell.y) + SIZE / 2).toFixed(1)}" r="4.2" class="${cell.isFound ? 'deposit' : 'deposit-hidden'}"/>`).join('');
		const bare = taught ? taught.filter(cell => !cell.isFound).map(cell => rect(X(cell.x) + 1.4, Y(cell.y) + 1.4, 5.5, 5.5, 'taught')).join('') : '';
		const items = isRock ? Object.values(ROCKS) : [['shade-0', isClose ? 'Far' : 'Low'], ['shade-7', isClose ? 'Close' : 'High'], ...(top ? [['best', `Best ${say(top * 100, 2)}%`]] : []), ...(taught ? [['taught', 'Used as a “no”']] : []), ...(dots ? [['deposit', 'Found', true]] : []), ...(dots === 'all' ? [['deposit-hidden', 'Not found yet', true]] : [])];
		return svg(WIDE, HIGH + 24, label ?? `The made-up belt: ${isRock ? 'rock types' : of === 'score' ? 'a model’s score' : Belt.LAYERS[of].name.toLowerCase()}${dots ? `, with ${dots === 'all' ? 44 : dots === 'found' ? 26 : 18} deposits` : ''}`, squares(shades) + ring + (isRock || of === 'fault' ? Belt.FAULTS.map(points => lineOf(points, 'fault-line')).join('') : '') + (of === 'road' ? lineOf(Belt.ROAD, 'road-line') : '') + (strips ? [1, 2, 3, 4].map(n => line(X(n * 8), 4, X(n * 8), HIGH - 4, 'strip-line')).join('') : '') + (strips === 'one' ? rect(X(16), 4, SIZE * 8, HIGH - 8, 'left-out') : '') + bare + spots + `<g class="map-key">${key(items)}</g>`);
	}
	function coarse({ size }) {
		const wide = Math.ceil(Belt.WIDE / size), tall = Math.ceil(Belt.TALL / size), counts = Array(wide * tall).fill(0); for (const cell of Belt.FOUND) counts[Math.floor(cell.y / size) * wide + Math.floor(cell.x / size)]++;
		return svg(WIDE, HIGH, `The belt in squares ${size} km across. ${counts.filter(Boolean).length} of ${counts.length} have a deposit`, counts.map((count, i) => { const x = i % wide, y = Math.floor(i / wide), right = Math.min(Belt.WIDE, (x + 1) * size), bottom = Math.min(Belt.TALL, (y + 1) * size); return rect(X(x * size) + 0.3, Y(y * size) + 0.3, (right - x * size) * SIZE - 0.6, (bottom - y * size) * SIZE - 0.6, count ? 'shade-5' : 'shade-0') + (count && size > 2 ? text(X((x * size + right) / 2), Y((y * size + bottom) / 2) + 4, String(count), 'on-shade') : ''); }).join(''));
	}
	const PLANE = { x: [Math.log(2), Math.log(80)], y: [0, 12] };
	function plane({ cells, labels, model, label = 'Arsenic against distance to a fault' }) {
		const left = 38, top = 12, wide = 288, tall = 206, across = 26, down = 18, at = ([a, b]) => [left + clamp((a - PLANE.x[0]) / (PLANE.x[1] - PLANE.x[0]), 0, 1) * wide, top + clamp(b / PLANE.y[1], 0, 1) * tall];
		const back = model ? Array.from({ length: across * down }, (_, i) => { const a = i % across, b = Math.floor(i / across), score = model([PLANE.x[0] + (a + 0.5) / across * (PLANE.x[1] - PLANE.x[0]), (b + 0.5) / down * PLANE.y[1]]); return rect(left + a * wide / across, top + b * tall / down, wide / across + 0.3, tall / down + 0.3, `shade-${Math.min(7, Math.floor(clamp(score, 0, 1) * 8))}`); }).join('') : rect(left, top, wide, tall, 'shade-0');
		return svg(340, 258, label, back + cells.map((cell, i) => { const [x, y] = at([Math.log(cell.arsenic), cell.fault]); return labels[i] ? `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="5" class="deposit"/>` : rect(x - 3, y - 3, 6, 6, 'taught'); }).join('') + [3, 10, 30].map(value => text(at([Math.log(value), 0])[0], top + tall + 15, String(value), 'small')).join('') + [0, 4, 8, 12].map(value => text(left - 5, at([0, value])[1] + 4, String(value), 'small at-end')).join('') + text(left + wide, top + tall + 32, 'Arsenic in till, ppm', 'at-end') + text(4, top + tall + 32, 'Up is closer to a fault, km', 'at-start'));
	}






	return { ...Draw.figures, ...Learning, map, coarse, plane, ROCKS };
})();
