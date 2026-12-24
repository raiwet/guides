// The small drawings, made from shapes so they take on the tool's colours. Drawings.draw(name)
// gives back the picture. Stones are scattered at random, but the same way every time.
const Drawings = (function () {
	const WIDTH = 160, HEIGHT = 100;
	const scatter = start => { let seed = start; return () => { seed = seed * 48271 % 2147483647; return seed / 2147483647; }; };
	const shape = (tag, set, inside = '') => `<${tag} ${Object.entries(set).map(([name, value]) => `${name}="${typeof value === 'number' ? Number(value.toFixed(1)) : value}"`).join(' ')}>${inside}</${tag}>`;
	const line = (d, name = 'line') => shape('path', { d, class: name });
	const ground = (y = 0, height = HEIGHT, name = 'mud') => shape('rect', { x: 0, y, width: WIDTH, height, class: name });

	// ── Stones ───────────────────────────────────
	const turned = (points, x, y, angle) => points.map(([a, b]) => { const c = Math.cos(angle), s = Math.sin(angle); return `${(x + a * c - b * s).toFixed(1)} ${(y + a * s + b * c).toFixed(1)}`; }).join('L');
	const KINDS = {
		rounded: [...Array(14)].map((_, i) => [Math.cos(i * Math.PI / 7), 0.78 * Math.sin(i * Math.PI / 7)]),
		faceted: [[-1, -0.25], [-0.72, -0.62], [0.45, -0.66], [0.86, -0.4], [1, 0.2], [0.7, 0.6], [-0.6, 0.62], [-0.92, 0.32]],
		angular: [[-1, 0.1], [-0.5, -0.75], [0.2, -0.45], [0.75, -0.8], [1, 0.05], [0.35, 0.35], [0.1, 0.8], [-0.6, 0.6]],
		long: [[-1, 0], [-0.75, -0.3], [0.6, -0.33], [1, -0.05], [0.7, 0.3], [-0.7, 0.32]],
	};
	const stone = (x, y, size, kind = 'faceted', angle = 0) => shape('path', { d: `M${turned(KINDS[kind].map(([a, b]) => [a * size, b * size]), x, y, angle)}Z`, class: `stone ${kind}` });
	// Stones that don't touch, until `count` are in or they cover `cover` of the drawing
	function stones({ count = 2000, cover = 1, sizes = [4, 11], kind = 'faceted', angle, seed = 7, from = 0, to = HEIGHT, sizeAt, tries = 6000 }) {
		const random = scatter(seed), placed = [];
		let made = '', area = 0;
		for (let left = tries; left > 0 && placed.length < count && area < cover * WIDTH * (to - from); left--) {
			const y = from + random() * (to - from), size = sizeAt ? sizeAt((y - from) / (to - from), random) : sizes[0] + (sizes[1] - sizes[0]) * random() ** 2, x = size + random() * (WIDTH - 2 * size);
			if (y - size < from + 1 || y + size > to - 1 || placed.some(other => Math.hypot(other.x - x, other.y - y) < (other.size + size) * 1.08)) continue;
			placed.push({ x, y, size });
			area += areaOf(kind) * size * size;
			made += stone(x, y, size, kind, angle ? angle(random) : random() * Math.PI);
		}
		return made;
	}
	const areaOf = kind => Math.abs(KINDS[kind].reduce((sum, [a, b], i, all) => { const [c, d] = all[(i + 1) % all.length]; return sum + a * d - c * b; }, 0)) / 2;
	const waves = (y, high, long, shift = 0) => `M0 ${y}` + [...Array(17)].map((_, i) => `L${i * 10} ${(y + high * Math.sin((i * 10 + shift) / long)).toFixed(1)}`).join('');
	const oneStone = marks => ground() + stone(80, 50, 46, 'faceted', -0.12) + marks;
	const scratchMarks = count => { const random = scatter(11); return [...Array(count)].map(() => { const x = 48 + random() * 40, y = 30 + random() * 40, long = 14 + random() * 18; return line(`M${x.toFixed(1)} ${y.toFixed(1)}l${long.toFixed(1)} ${(-long * 0.22 + random() * 2).toFixed(1)}`, 'scratch'); }).join(''); };
	const shell = (x, y, size, angle = 0) => `<g transform="translate(${x} ${y}) rotate(${angle})">${line(`M${-size} 0Q0 ${-size * 1.7} ${size} 0Q0 ${size * 0.5} ${-size} 0Z`, 'shell')}${line(`M0 ${size * 0.2}L${-size * 0.5} ${-size * 0.5}M0 ${size * 0.2}L0 ${-size * 0.75}M0 ${size * 0.2}L${size * 0.5} ${-size * 0.5}`, 'scratch')}</g>`;
	const plain = inside => `<g class="plain">${inside}</g>`;  // no outlines, which would make small stones cover more than they do
	const speckle = (count, size, seed) => { const random = scatter(seed); return [...Array(count)].map(() => shape('circle', { cx: random() * WIDTH, cy: random() * HEIGHT, r: size, class: 'grain' })).join(''); };
	const bubbles = (count, seed) => { const random = scatter(seed); return [...Array(count)].map(() => { const high = random(); return shape('circle', { cx: 80 + (random() - 0.5) * 76 * (1 - high * 0.5), cy: 54 - high * 42, r: 1.8 + 3.4 * random(), class: 'bubble' }); }).join(''); };
	const beds = (from, to, gap) => { let made = ''; for (let y = from; y < to; y += gap) made += line(`M0 ${y}H${WIDTH}`); return made; };

	const DRAWINGS = {
		matrix: () => ground() + stones({ count: 9, sizes: [6, 13] }),
		clast: () => ground() + [[16, 82, 17], [48, 84, 16], [80, 83, 17], [113, 84, 16], [144, 82, 17], [31, 57, 15], [62, 56, 17], [95, 57, 16], [128, 56, 17], [14, 32, 16], [46, 29, 17], [78, 29, 15], [110, 30, 17], [143, 29, 16], [152, 57, 9], [5, 58, 8], [30, 8, 10], [62, 6, 10], [94, 7, 10], [127, 6, 10]].map(([x, y, size], i) => stone(x, y, size, 'rounded', i)).join(''),
		amount3: () => ground() + plain(stones({ cover: 0.03, sizes: [3, 7], seed: 5 })), amount10: () => ground() + plain(stones({ cover: 0.1, sizes: [3, 8], seed: 5 })), amount20: () => ground() + plain(stones({ cover: 0.2, sizes: [3, 9], seed: 5 })), amount35: () => ground() + plain(stones({ cover: 0.35, sizes: [2.5, 11], seed: 5, tries: 60000 })),
		massive: () => ground() + stones({ count: 14, sizes: [4, 10], seed: 21 }),
		stratified: () => ground() + ground(24, 7, 'sand') + ground(55, 5, 'sand') + ground(78, 8, 'sand') + stones({ count: 4, sizes: [4, 8], from: 0, to: 24, seed: 3 }) + stones({ count: 5, sizes: [4, 9], from: 31, to: 55, seed: 9 }) + stones({ count: 4, sizes: [4, 7], from: 60, to: 78, seed: 4 }),
		graded: () => ground() + stones({ count: 34, seed: 13, sizeAt: down => 1.6 + 11 * down ** 1.6 }),
		laminated: () => ground() + beds(8, 100, 8) + stones({ count: 3, sizes: [4, 7], seed: 15 }),
		shear: () => ground() + stones({ count: 5, sizes: [4, 8], kind: 'long', angle: () => -0.12, seed: 31 }) + [14, 27, 41, 54, 68, 82, 93].map((y, i) => line(waves(y, 2.5, 19, i * 23))).join(''),
		pavement: () => ground() + [[20, 17], [56, 19], [94, 18], [133, 19]].map(([x, size]) => shape('path', { d: `M${x - size} 50L${x + size} 50L${x + size * 0.8} ${50 + size}L${x - size * 0.6} ${52 + size * 1.1}Z`, class: 'stone faceted' }) + line(`M${x - size * 0.7} 54h${size * 1.2}M${x - size * 0.5} 58h${size}`, 'scratch')).join('') + stones({ count: 5, sizes: [3, 7], to: 46, seed: 8 }),
		lobes: () => ground(0, HEIGHT, 'sand') + shape('path', { d: 'M0 18H92Q124 20 124 36T92 52H0Z', class: 'mud' }) + line('M0 18H92Q124 20 124 36T92 52H0') + shape('path', { d: 'M0 58H116Q150 60 150 76T116 94H0Z', class: 'mud' }) + line('M0 58H116Q150 60 150 76T116 94H0') + [[26, 34, 6], [58, 41, 5], [88, 32, 6], [30, 76, 7], [108, 80, 7]].map(([x, y, size], i) => stone(x, y, size, 'faceted', i)).join('') + shape('rect', { x: 58, y: 66, width: 28, height: 14, rx: 4, class: 'raft' }) + line('M61 71h22M61 75h22', 'scratch'),
		ripples: () => ground() + ground(34, 34, 'sand') + [0, 32, 64, 96, 128].map(x => line(`M${x} 66q14 -26 20 -26q4 8 12 26`) + line(`M${x + 9} 64q8 -14 12 -20M${x + 15} 65q5 -8 8 -16`, 'scratch')).join('') + stones({ count: 5, sizes: [3, 7], to: 33, seed: 2 }) + stones({ count: 4, sizes: [3, 7], from: 69, seed: 6 }),
		bent: () => ground() + [70, 78, 86, 94].map((y, i) => line(`M0 ${y - 6}H44Q64 ${y - 6} 80 ${y + 7 - i * 2.4}Q96 ${y - 6} 116 ${y - 6}H160`)).join('') + [30, 22, 14, 6].map((y, i) => line(`M0 ${y + 24 - i * 3}H36Q58 ${y + 22 - i * 3} 80 ${y + 2 + i}Q102 ${y + 22 - i * 3} 124 ${y + 24 - i * 3}H160`)).join('') + stone(80, 52, 23, 'faceted', 0.2),
		faceted: () => ground() + stone(40, 36, 27, 'faceted', -0.1) + stone(116, 33, 25, 'faceted', 2.9) + stone(80, 76, 24, 'faceted', 0.3),
		angular: () => ground() + stone(40, 36, 27, 'angular', -0.1) + stone(116, 33, 25, 'angular', 2.2) + stone(80, 74, 24, 'angular', 0.9),
		rounded: () => ground() + stone(40, 36, 26, 'rounded', -0.1) + stone(116, 33, 24, 'rounded', 0.5) + stone(80, 76, 23, 'rounded', 0.1),
		scratched: () => oneStone(scratchMarks(18)), scratchedFew: () => oneStone(scratchMarks(3)), scratchedNone: () => oneStone(''),
		aligned: () => ground() + stones({ count: 16, sizes: [8, 13], kind: 'long', angle: random => -0.25 + 0.22 * random(), seed: 17 }), alignedWeak: () => ground() + stones({ count: 14, sizes: [8, 13], kind: 'long', angle: random => -0.85 + 1.5 * random(), seed: 17 }), alignedRandom: () => ground() + stones({ count: 14, sizes: [8, 13], kind: 'long', seed: 19 }),
		contactSheared: () => ground(0, 60) + ground(56, 44, 'sand') + shape('path', { d: 'M0 58Q30 50 52 58Q82 34 104 44Q118 50 98 54Q86 56 112 62Q138 54 160 60V70H0Z', class: 'sand' }) + line('M0 58Q30 50 52 58Q82 34 104 44Q118 50 98 54Q86 56 112 62Q138 54 160 60') + line('M12 46h40M96 34h46M20 38h26', 'smear') + stones({ count: 6, sizes: [4, 8], to: 34, seed: 23 }),
		contactFlat: () => ground(0, 58) + ground(58, 42, 'sand') + line('M0 58H160', 'edge') + stones({ count: 8, sizes: [4, 9], to: 57, seed: 25 }),
		contactChannel: () => ground(0, HEIGHT, 'sand') + shape('path', { d: 'M0 0H160V40Q132 42 118 62Q100 88 76 86Q50 84 38 58Q28 42 0 40Z', class: 'mud' }) + line('M160 40Q132 42 118 62Q100 88 76 86Q50 84 38 58Q28 42 0 40', 'edge') + [[30, 20, 7], [70, 30, 9], [112, 22, 7], [84, 64, 10], [62, 60, 6], [138, 24, 6]].map(([x, y, size], i) => stone(x, y, size, 'faceted', i)).join(''),
		contactGradual: () => ground() + [54, 62, 70, 78, 86, 94].map((y, i) => shape('path', { d: `M0 ${y}H160`, class: 'line', opacity: 0.25 + i * 0.15 })).join('') + stones({ count: 26, seed: 27, to: 88, sizes: [3, 8], sizeAt: (down, random) => random() > down * 1.1 ? 3 + 5 * random() : 200 }),
		dense: () => ground(46, 54) + line('M0 46H160', 'edge') + line('M58 12L84 40M84 40l-4 -12M84 40l-12 -4', 'tool-mark') + line('M92 36l12 -10M96 41l16 -4M76 32l-2 -14', 'scratch'),
		firm: () => ground(46, 54) + line('M0 46H160', 'edge') + shape('path', { d: 'M75 8h10v26h-10z', class: 'stone' }) + shape('path', { d: 'M76 34h8v24l-4 8l-4 -8z', class: 'raft' }),
		soft: () => shape('path', { d: 'M0 46H54Q60 78 80 78T106 46H160V100H0Z', class: 'mud' }) + line('M0 46H54Q60 78 80 78T106 46H160', 'edge') + shape('path', { d: 'M64 0V54Q66 72 80 72T96 54V0', class: 'raft' }) + line('M71 60q9 -9 18 0', 'scratch'),
		shells: () => ground() + beds(76, 100, 8) + shell(44, 60, 16) + shell(104, 62, 18, 4) + shell(76, 34, 12, -5), shellBits: () => ground() + stones({ count: 7, sizes: [4, 9], seed: 29 }) + [[30, 26, 7, 80], [128, 30, 6, 160], [92, 82, 7, 210], [66, 52, 5, 40]].map(([x, y, size, angle]) => `<g transform="translate(${x} ${y}) rotate(${angle})">${line(`M${-size} 0Q${-size / 2} ${-size} 2 ${-size}L0 0Z`, 'shell')}</g>`).join(''), shellsNone: () => ground() + stones({ count: 8, sizes: [4, 9], seed: 29 }),
		settingBedrock: () => ground(0, 52) + shape('path', { d: 'M0 56Q40 44 80 52T160 50V100H0Z', class: 'stone' }) + line('M12 60l34 -6M54 58l40 3M104 60l42 -4M30 70l44 -4M88 70l48 -4', 'scratch') + stones({ count: 6, sizes: [4, 8], to: 44, seed: 33 }),
		settingLake: () => ground(0, 48) + ground(48, 52, 'sand') + beds(48, 100, 7) + stones({ count: 6, sizes: [4, 8], to: 46, seed: 35 }),
		settingSlope: () => shape('path', { d: 'M0 6L58 52L92 74Q124 90 160 92V100H0Z', class: 'stone' }) + shape('path', { d: 'M52 46Q86 58 112 74T160 90V93Q124 90 92 74L52 48Z', class: 'mud' }) + line('M52 46Q86 58 112 74T160 90', 'edge') + line('M96 24l22 18M118 42l-3 -9M118 42l-9 -2', 'tool-mark'),
		settingPlain: () => shape('path', { d: 'M0 48Q26 38 52 47T104 46T160 44V82H0Z', class: 'mud' }) + line('M0 48Q26 38 52 47T104 46T160 44', 'edge') + ground(80, 20, 'sand') + stones({ count: 10, sizes: [2, 5], from: 50, to: 80, seed: 37 }),
		textureClay: () => shape('path', { d: 'M14 62Q50 42 80 54T146 44', class: 'thread' }), textureSilt: () => ground() + speckle(260, 0.8, 41), textureSand: () => ground(0, HEIGHT, 'sand') + speckle(130, 2.4, 43),
		fizzStrong: () => ground(58, 42) + line('M0 58H160', 'edge') + bubbles(34, 45), fizzWeak: () => ground(58, 42) + line('M0 58H160', 'edge') + [[64, 52, 3], [76, 46, 2.5], [88, 53, 3.5], [96, 44, 2], [72, 36, 2]].map(([cx, cy, r]) => shape('circle', { cx, cy, r, class: 'bubble' })).join(''), fizzNone: () => ground(58, 42) + line('M0 58H160', 'edge') + shape('path', { d: 'M80 18Q92 36 80 42Q68 36 80 18Z', class: 'bubble' }),
	};

	return { has: name => name in DRAWINGS, draw: name => `<svg viewBox="0 0 ${WIDTH} ${HEIGHT}" class="drawing" aria-hidden="true">${DRAWINGS[name]()}</svg>`, areaOf };
})();
