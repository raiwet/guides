// A made-up belt, 40 km by 30, whose deposits are all known. Every map and score in the lessons is worked out from it, so change the
// belt, not the drawings, and then check that the words still fit. Nothing here touches the page.
//   CELLS   one for each square km: { x, y, rock, fault, contact, magnetic, gravity, arsenic, road, isDeposit, isFound }
//   LAYERS  what a model can look at. FEATURES is their order in a row
// Gold's in it because of the fault, the volcanic rock and the granite's edge. Most of what's been found is near the road, as it is in real life
const Belt = (function () {
	const { dice, mean } = Models, WIDE = 40, TALL = 30, random = dice(4127);
	// Smooth bumps, for anything that changes gradually across the ground
	const bumps = (count, size) => { const all = Array.from({ length: count }, () => [random() * WIDE, random() * TALL, (random() - 0.5) * 2, size * (0.6 + random() * 0.8)]); return (x, y) => all.reduce((sum, [cx, cy, high, wide]) => sum + high * Math.exp(-((x - cx) ** 2 + (y - cy) ** 2) / (2 * wide * wide)), 0); };
	const toLine = (x, y, line) => Math.min(...line.slice(1).map(([bx, by], i) => { const [ax, ay] = line[i], dx = bx - ax, dy = by - ay, t = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy))); return Math.hypot(x - ax - t * dx, y - ay - t * dy); }));
	const FAULTS = [[[0, 23], [9, 19], [19, 17], [30, 11], [40, 8]], [[13, 30], [17, 21], [19, 17]], [[26, 13], [31, 20], [34, 30]]], ROAD = [[0, 27], [8, 23], [15, 20], [22, 22], [25, 29.9]];
	const SHALES = [[36, 24, 2.4], [15, 27.5, 2.6], [21, 24.5, 1.6]];  // beds of black shale, rich in arsenic with no gold: middle, and size
	const GRANITES = [[30, 5, 6, 4], [7, 12, 4.5, 5], [27, 25, 4, 3]];  // middle, and half its width and height
	const deform = bumps(14, 4), mag = bumps(22, 3), grav = bumps(12, 6), dirt = bumps(26, 2.2);
	const CELLS = [];
	for (let y = 0; y < TALL; y++) for (let x = 0; x < WIDE; x++) {
		const px = x + 0.5, py = y + 0.5, edge = Math.min(...GRANITES.map(([cx, cy, w, h]) => (Math.hypot((px - cx) / w, (py - cy) / h) - 1) * Math.min(w, h))) + deform(px, py) * 0.5, band = py + px * 0.42 + deform(px, py) * 2.4;
		const rock = edge < 0 ? 'granite' : band > 19 && band < 30 ? 'volcanic' : band >= 30 ? 'sediment' : 'gneiss', fault = Math.min(...FAULTS.map(line => toLine(px, py, line)));
		CELLS.push({ x, y, rock, fault, contact: Math.abs(edge), road: toLine(px, py, ROAD), black: rock === 'sediment' ? SHALES.reduce((sum, [cx, cy, wide]) => sum + Math.exp(-((px - cx) ** 2 + ((py - cy) * 1.6) ** 2) / (2 * wide * wide)), 0) : 0 });
	}
	// How well the ground suits gold: the truth, which no real map ever has
	for (const cell of CELLS) cell.truth = 1.9 * Math.exp(-cell.fault / 1.6) + (cell.rock === 'volcanic' ? 1 : cell.rock === 'sediment' ? 0.25 : 0) + 0.7 * Math.exp(-cell.contact / 2) - (cell.rock === 'granite' ? 0.9 : 0);
	const DEPOSITS = [];
	for (const cell of CELLS.map(cell => [cell.truth * 2.6 - Math.log(-Math.log(random())), cell]).sort((a, b) => b[0] - a[0]).map(([, cell]) => cell)) { if (DEPOSITS.length === 44) break; if (DEPOSITS.every(other => Math.hypot(other.x - cell.x, other.y - cell.y) > 1.5)) DEPOSITS.push(cell); }
	for (const cell of CELLS) { cell.isDeposit = DEPOSITS.includes(cell); cell.isFound = false; }
	// The ones found so far: the closer to the road, the better the odds
	for (const cell of DEPOSITS.map(cell => [Math.exp(-cell.road / 7) + random() * 0.35, cell]).sort((a, b) => b[0] - a[0]).slice(0, 26).map(([, cell]) => cell)) cell.isFound = true;
	const halo = cell => DEPOSITS.reduce((sum, one) => sum + Math.exp(-((one.x - cell.x) ** 2 + (one.y - cell.y + 0.6) ** 2) / 3), 0);  // arsenic, smeared south a little by the ice
	for (const cell of CELLS) {
		cell.arsenic = Math.round(Math.exp(1.7 + 1.15 * Math.min(1.6, halo(cell)) + 0.45 * Math.exp(-cell.fault / 2) + 1.9 * Math.min(1, cell.black) + 0.35 * dirt(cell.x, cell.y) + (random() - 0.5) * 0.9));
		cell.magnetic = Math.round(({ granite: 40, volcanic: 160, sediment: -60, gneiss: 90 })[cell.rock] + 60 * mag(cell.x, cell.y) - 130 * Math.exp(-cell.fault / 1.2) + (random() - 0.5) * 60);
		cell.gravity = Number((({ granite: -4, volcanic: 5, sediment: 0, gneiss: 1 })[cell.rock] + 2.4 * grav(cell.x, cell.y) + (random() - 0.5) * 2).toFixed(1));
	}
	// Arsenic in lake sediment: the same metal, washed in from the squares around
	const nearby = cell => CELLS.filter(other => Math.abs(other.x - cell.x) < 2 && Math.abs(other.y - cell.y) < 2); for (const cell of CELLS) cell.lake = Math.round(mean(nearby(cell).map(({ arsenic }) => arsenic)) * (0.8 + random() * 0.4));
	const LAYERS = {
		fault: { name: 'Distance to a fault', short: 'Fault', unit: 'km' }, contact: { name: 'Distance to the granite’s edge', short: 'Granite edge', unit: 'km' }, volcanic: { name: 'Volcanic rock', short: 'Volcanic', unit: '' },
		magnetic: { name: 'Magnetics', short: 'Magnetics', unit: 'nT' }, gravity: { name: 'Gravity', short: 'Gravity', unit: 'mGal' }, arsenic: { name: 'Arsenic in till', short: 'Arsenic', unit: 'ppm' }, road: { name: 'Distance to the road', short: 'Road', unit: 'km' },
		east: { name: 'How far east', short: 'East', unit: 'km' }, north: { name: 'How far north', short: 'North', unit: 'km' },
	};
	const read = (cell, layer) => layer === 'volcanic' ? Number(cell.rock === 'volcanic') : layer === 'arsenic' ? Math.log(cell.arsenic) : layer === 'east' ? cell.x : layer === 'north' ? TALL - cell.y : cell[layer];
	const FEATURES = ['fault', 'contact', 'volcanic', 'magnetic', 'gravity', 'arsenic'], row = (cell, layers = FEATURES) => layers.map(layer => read(cell, layer));
	const FOUND = CELLS.filter(({ isFound }) => isFound), HIDDEN = CELLS.filter(({ isDeposit, isFound }) => isDeposit && !isFound);
	// What a model's taught with: the deposits found so far, and some ground with none known. from is how that ground's picked
	function lessons({ many = 3, from = 'anywhere', seed = 21 } = {}) {
		const pick = dice(seed), clear = cell => FOUND.every(one => Math.hypot(one.x - cell.x, one.y - cell.y) > 2), pool = CELLS.filter(cell => !cell.isFound && (from === 'anywhere' || clear(cell)) && (from !== 'road' || cell.road < 6)), bare = Models.mixed(pick, pool).slice(0, FOUND.length * many);
		const cells = [...FOUND, ...bare]; return { cells, labels: cells.map(({ isFound }) => Number(isFound)) };
	}
	const strip = cell => Math.floor(cell.x / 8);  // five strips, west to east, for testing on ground it hasn't seen
	// A model taught on the belt, and its score for every square. Kept, because lessons ask for the same ones again
	const kept = new Map();
	function run({ kind = 'forest', layers = FEATURES, settings = {}, many = 3, from = 'anywhere', seed = 21 } = {}) {
		const key = JSON.stringify([kind, layers, settings, many, from, seed]); if (kept.has(key)) return kept.get(key);
		const { cells, labels } = lessons({ many, from, seed }), rows = cells.map(cell => row(cell, layers)), model = Models.KINDS[kind](rows, labels, settings), scores = CELLS.map(cell => model(row(cell, layers))), made = { model, cells, labels, rows, scores };
		kept.set(key, made); return made;
	}
	// How it does in a test: folds picked at random, or whole strips left out
	const tests = new Map();
	function tested({ kind = 'forest', layers = FEATURES, settings = {}, how = 'random', many = 3, from = 'anywhere', seed = 21 } = {}) {
		const key = JSON.stringify([kind, layers, settings, how, many, from, seed]); if (tests.has(key)) return tests.get(key);
		const { cells, labels } = lessons({ many, from, seed }), pick = dice(9), folds = how === 'random' ? cells.map(() => Math.floor(pick() * 5)) : cells.map(strip), scores = Models.crossed(kind, cells.map(cell => row(cell, layers)), labels, folds, settings), made = { scores, labels, cells, auc: Models.auc(scores, labels) };
		tests.set(key, made); return made;
	}
	// The only fair test, which real life never gives you: does it find the ones nobody's found?
	const fresh = scores => { const left = CELLS.map((cell, i) => [cell, scores[i]]).filter(([{ isFound }]) => !isFound); return { scores: left.map(([, score]) => score), labels: left.map(([{ isDeposit }]) => Number(isDeposit)) }; };
	return { WIDE, TALL, CELLS, LAYERS, FEATURES, FAULTS, ROAD, FOUND, HIDDEN, DEPOSITS, row, read, lessons, run, tested, strip, fresh, mean };
})();
