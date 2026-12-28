// The made-up data that the lessons learn from. Every score and drawing is worked out from it, so change it here and then check that the words still fit.
// Nothing here touches the page.
//   PATTERNS   two kinds of sample in five arrangements, for comparing algorithms. pattern(id) gives { rows, labels }, between about −1 and 1 each way
//   WELLS      five wells with logs and the rock in each metre. DENSITY is what a missing log looks like
//   ROCKS      66 rock analyses of three kinds
//   CURVE      noisy points along a bend, for fitting lines
const Samples = (function () {
	const { dice } = Models, bell = random => Math.sqrt(-2 * Math.log(1 - random())) * Math.cos(2 * Math.PI * random());
	const PATTERNS = { line: 'Straight edge', moons: 'Curved edge', ring: 'Ring', corners: 'Opposite corners', muddle: 'Mixed up' };
	const kept = new Map();
	function pattern(id, { count = 120, seed = 3 } = {}) {
		const key = `${id} ${count} ${seed}`; if (kept.has(key)) return kept.get(key);
		const random = dice(seed), spot = () => random() * 2 - 1, wobble = size => bell(random) * size, rows = [], labels = [];
		for (let n = 0; n < count; n++) {
			const one = n % 2; let x, y;
			if (id === 'moons') { const turn = random() * Math.PI; [x, y] = one ? [0.35 + 0.62 * Math.cos(turn), 0.2 - 0.75 * Math.sin(turn)] : [-0.35 + 0.62 * Math.cos(turn), -0.2 + 0.75 * Math.sin(turn)]; x += wobble(0.1); y += wobble(0.1); }
			else if (id === 'muddle') { [x, y] = one ? [0.24 + wobble(0.36), 0.2 + wobble(0.36)] : [-0.24 + wobble(0.36), -0.2 + wobble(0.36)]; }
			else { const rule = { line: () => 0.75 * x - y + wobble(0.12) > 0.05, ring: () => Math.hypot(x, y) + wobble(0.06) < 0.62, corners: () => (x + wobble(0.06)) * (y + wobble(0.06)) > 0 }[id]; do { x = spot(); y = spot(); } while (rule() !== Boolean(one)); }
			rows.push([x, y]); labels.push(one);
		}
		const made = { rows, labels }; kept.set(key, made); return made;
	}
	const fresh = id => pattern(id, { count: 500, seed: 77 });

	// Each bed has a character of its own, so metres in the same bed are near copies, and each well's tools read a little differently. That's what makes testing by metre too kind
	const LOGS = ['Gamma ray', 'Density', 'Neutron', 'Resistivity'], UNITS = ['API', 'g/cm³', '%', 'ohm·m'], BEDS = { Sandstone: [48, 2.34, 19, 1.15], Shale: [98, 2.48, 29, 0.85], Limestone: [36, 2.56, 11, 1.75], Dolostone: [42, 2.68, 13, 1.6] }, WIDE = [15, 0.07, 4.5, 0.28];
	const WELLS = (() => {
		const random = dice(19), all = [];
		for (const well of ['A', 'B', 'C', 'D', 'E']) { const tool = WIDE.map(size => bell(random) * size * 0.55); let depth = 1200, rock = 'Shale'; while (depth < 1260) { rock = random() < 0.42 && rock !== 'Shale' ? 'Shale' : Object.keys(BEDS)[Math.floor(random() * 4)]; const bed = WIDE.map(size => bell(random) * size * 0.85), thick = 3 + Math.floor(random() * 8); for (let n = 0; n < thick && depth < 1260; n++, depth++) { const logs = BEDS[rock].map((middle, i) => middle + tool[i] + bed[i] + bell(random) * WIDE[i] * 0.4); all.push({ well, depth, rock, row: [Math.max(5, logs[0]), logs[1], Math.max(0, logs[2]), logs[3]] }); } } }
		return all;
	})();
	const ROCKS = (() => { const random = dice(31), wobble = size => (random() + random() + random() - 1.5) * size; return [[52, 9, 0.9, 40], [66, 3, 0.45, 190], [74, 1.2, 0.2, 120]].flatMap(([silica, iron, titanium, zirconium], kind) => Array.from({ length: 22 }, () => ({ kind, row: [silica + wobble(5), iron + wobble(2.4), titanium + wobble(0.28), zirconium + wobble(70)] }))); })();
	const TRUTH = x => 32 - 7.5 * x + 0.62 * x * x, CURVE = (() => { const random = dice(12), points = count => Array.from({ length: count }, (_, i) => { const x = 0.15 + (i + random() * 0.8) / count * 4.7; return [x, TRUTH(x) + bell(random) * 2.1]; }); return { learn: points(16), test: points(40) }; })();  // porosity against depth, in km
	return { PATTERNS, pattern, fresh, LOGS, UNITS, WELLS, ROCKS, CURVE, TRUTH };
})();
