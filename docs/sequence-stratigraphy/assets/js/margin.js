// A small model of a coast that builds out and backs up as the sea rises and falls, and a few sums. Nothing here touches the page.
//
// It's a slice from land to deep water. At each step the floor sinks, the sea moves, and a set amount of sediment arrives. The
// sediment fills from the coast outward to one shape: nearly flat on land, then curving down to deep water. The coast goes
// where that shape uses up exactly what arrived. Land left high above it gets worn down, and that's added to what arrives.
//   run({ sea, sink, supply, cycles, years, steps })   gives back { xs, layers, shore, steps, first }
//     sea       how far the sea moves up and down, metres from the middle
//     sink      how fast the floor sinks at the coast, metres in a million years. It's faster seaward
//     supply    how much sediment, square kilometres of slice in a million years
//     rise      an even rise added to the sea, metres in a million years
//     stop      stops after so many steps, to see it partway
// A little mud also settles everywhere under water: 7 metres in a million years.
//   layers[i] is the ground's height at each x after step i, as it is at the end. steps[i] has { time, sea, shore, tract }
const Margin = (function () {
	const WIDE = 120, COUNT = 150, xs = Array.from({ length: COUNT + 1 }, (_, i) => WIDE * i / COUNT), DEEP = 62, REACH = 12, PLAIN = 0.1, RAIN = 7;
	const start = x => x < 40 ? 0.1 * (40 - x) : -0.55 * (x - 40) - 34 / (1 + Math.exp((66 - x) / 5)) + 34 / (1 + Math.exp(26 / 5));  // land, then a shelf, then a slope down
	const shape = (sea, shore, x) => x <= shore ? sea + PLAIN * (shore - x) : sea - DEEP * (1 - Math.exp(-(((x - shore) / REACH) ** 1.25))) - 0.9 * (x - shore);

	const kept = new Map();  // the last few, since the same one is often asked for again
	function run(settings = {}) {
		const name = JSON.stringify(settings);
		if (!kept.has(name)) { if (kept.size > 12) kept.delete(kept.keys().next().value); kept.set(name, build(settings)); }
		return kept.get(name);
	}
	function build({ sea = 12, sink = 28, supply = 1.9, rise = 0, cycles = 2, years = 3, steps = 60, stop = steps }) {
		const dt = years / steps, wide = WIDE / COUNT, level = time => rise * time + sea * (Math.sin(2 * Math.PI * time / years * cycles + 1) - Math.sin(1)), sinking = xs.map(x => sink * (0.7 + 0.6 * x / WIDE));
		const layers = [xs.map(start)], out = [];
		let shore = 40;
		for (let i = 1; i <= stop; i++) {
			const time = i * dt, now = level(time);
			for (const layer of layers) for (let j = 0; j <= COUNT; j++) layer[j] -= sinking[j] * dt;
			const old = layers.at(-1), ground = old.map(y => y + (now - y > 4 ? RAIN * dt : 0));
			// Land above the flat shape is worn down, up to 60 m in each million years
			const worn = (spot, j, flat) => { const over = old[j] - flat - 1; return xs[j] < spot && over > 0 ? Math.min(over * 0.35, 60 * dt) : 0; };
			// How much more room than sediment there'd be, with the coast at a spot
			const spare = spot => { let sum = 0; for (let j = 0; j <= COUNT; j++) { const flat = shape(now, spot, xs[j]); if (flat > ground[j]) sum += flat - ground[j]; else sum -= worn(spot, j, flat); } return sum * wide / 1000 - supply * dt; };
			let low = 0, high = WIDE;
			for (let k = 0; k < 24; k++) { const spot = (low + high) / 2; if (spare(spot) < 0) low = spot; else high = spot; }
			const spot = (low + high) / 2, next = ground.map((y, j) => { const flat = shape(now, spot, xs[j]); return Math.max(y - worn(spot, j, flat), flat); });
			for (const layer of layers) for (let j = 0; j <= COUNT; j++) if (layer[j] > next[j]) layer[j] = next[j];
			const before = old.slice(); layers.push(next);
			const at = Math.max(0, xs.findIndex(x => x >= spot)), relative = now - level(time - dt) + sinking[at] * dt;
			out.push({ time, sea: now, shore: spot, moved: spot - shore, relative, depth: next.map(y => now - y), grew: next.map((y, j) => y - before[j]) }); shore = spot;
		}
		// Which tract each step belongs to: by which way the coast moved, and whether the sea there rose or fell
		let last = 'high';
		for (const step of out) { step.tract = step.relative < 0 ? 'fall' : step.moved < -0.02 ? 'rise' : last === 'fall' || last === 'low' ? 'low' : 'high'; last = step.tract; }
		return { xs, wide, layers, steps: out };
	}
	// What was laid down at one spot, from the bottom up: { from, to, depth, tract } in metres above the oldest
	function well({ xs: all, layers, steps }, x) {
		const j = all.reduce((best, at, i) => Math.abs(at - x) < Math.abs(all[best] - x) ? i : best, 0), floor = layers[0][j];
		return steps.map(({ depth, tract, time }, i) => ({ from: layers[i][j] - floor, to: layers[i + 1][j] - floor, depth: depth[j], tract, time })).filter(({ from, to }) => to - from > 0.05);
	}
	const rockAt = depth => depth < -0.5 ? 'plain' : depth < 14 ? 'shore' : depth < 45 ? 'shelf' : 'deep';

	// ── Room for sediment ──
	// What the coast does, from how fast the sea rises, the floor sinks and sediment piles up: all in metres in a million years
	function balance(rise, sink, pile) {
		const room = rise + sink;
		return { room, spare: room - pile, tract: room < 0 ? 'fall' : room > pile * 1.05 ? 'rise' : 'out', even: room >= 0 && Math.abs(room - pile) <= pile * 0.05 };
	}
	// How thick a pile one rise in sea level could fill, since its weight presses the floor down. In g/cm³: mantle 3.3, water 1.03
	const filled = (metres, density = 2.2) => metres * (3.3 - 1.03) / (3.3 - density);
	// Fischer plot: the floor sinks by the average, then each cycle fills some of that. It ends back at 0
	function fischer(list) { const mean = list.reduce((a, b) => a + b, 0) / list.length; let sum = 0; return { mean, points: list.map((thick, i) => ({ cycle: i + 1, before: sum - mean, top: (sum = sum - mean + thick) })) }; }
	const BEATS = [{ name: 'Wobble of the axis, short', years: 19 }, { name: 'Wobble of the axis', years: 23 }, { name: 'Tilt of the axis', years: 41 }, { name: 'Shape of the orbit, short', years: 100 }, { name: 'Shape of the orbit, long', years: 405 }];  // thousands of years
	const lasts = (metres, rate) => metres / rate * 1000;  // thousands of years, from metres and metres in a million years
	return { WIDE, run, well, rockAt, balance, filled, fischer, BEATS, lasts };
})();
