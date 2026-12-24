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

	// ── For sorted deposits ──────────────────────
	const pebbles = (list, kind = 'rounded') => list.map(([x, y, size, angle = 0.1]) => stone(x, y, size, kind, angle)).join('');
	const slants = (from, to, top, bottom, lean, gap) => { let made = ''; for (let x = from; x <= to; x += gap) made += line(`M${x} ${top}L${x + lean} ${bottom}`); return made; };
	const scoop = (x, y, wide, deep) => shape('path', { d: `M${x - wide} ${y}Q${x} ${y + deep * 2} ${x + wide} ${y}Z`, class: 'sand' }) + line(`M${x - wide} ${y}Q${x} ${y + deep * 2} ${x + wide} ${y}`, 'edge') + [0.75, 0.5, 0.25].map(part => line(`M${x - wide * part} ${y}Q${x} ${y + deep * 2 * part} ${x + wide * part} ${y}`)).join('');
	const hill = (d, name = 'sand') => shape('path', { d: `${d}V100H0Z`, class: name }) + line(d, 'edge');
	const couplets = (from, to, gap) => { let made = ''; for (let y = from; y < to; y += gap) made += shape('rect', { x: 0, y, width: WIDTH, height: gap * 0.38, class: 'clay' }); return made; };
	const graveled = (from, to, seed, sizes = [4, 9]) => stones({ from, to, seed, sizes, kind: 'rounded', cover: 0.5, tries: 12000 });
	Object.assign(DRAWINGS, {
		sortingMix: () => ground() + stones({ count: 60, sizes: [1.5, 15], seed: 51 }) + speckle(60, 1, 5), sortingSorted: () => ground(0, 34) + ground(34, 30, 'sand') + speckle(0, 1, 1) + ground(64, 36, 'sand') + beds(6, 34, 6) + graveled(64, 100, 53) + line('M0 34H160M0 64H160', 'edge'),
		gravel: () => ground(0, HEIGHT, 'sand') + graveled(0, 100, 55, [5, 12]), sand: () => ground(0, HEIGHT, 'sand') + speckle(260, 1.3, 57), fines: () => ground() + speckle(90, 0.6, 59),
		bedNone: () => ground(0, HEIGHT, 'sand') + speckle(110, 1.2, 61), bedFlat: () => ground(0, HEIGHT, 'sand') + beds(16, 100, 17) + speckle(70, 1.1, 63), bedThin: () => ground() + beds(4, 100, 4.5),
		bedTrough: () => ground(0, HEIGHT, 'sand') + scoop(120, 12, 58, 20) + scoop(36, 22, 54, 22) + scoop(98, 50, 60, 20) + scoop(24, 66, 48, 16), bedSlanted: () => ground(0, HEIGHT, 'sand') + slants(-20, 150, 20, 48, 24, 11) + slants(-20, 150, 52, 80, 24, 11) + line('M0 20H160M0 50H160M0 81H160', 'edge'),
		bedForesets: () => ground(0, HEIGHT, 'sand') + slants(-70, 130, 16, 88, 84, 15) + line('M0 16H160M0 88H160', 'edge') + line('M0 8H160M0 94H160') + line('M148 76v-46M142 76h12M142 30h12', 'scratch'),
		bedRipples: () => ground(0, HEIGHT, 'sand') + [22, 48, 74].map((y, row) => [0, 1, 2, 3, 4, 5].map(i => { const x = i * 32 - row * 11; return line(`M${x} ${y + 8}Q${x + 16} ${y + 4} ${x + 22} ${y - 6}Q${x + 26} ${y + 6} ${x + 32} ${y + 8}`); }).join('')).join(''),
		// The arrow is the current. Imbricated stones slope down towards where it came from
		shingled: () => ground(0, HEIGHT, 'sand') + [0, 1, 2].map(row => [...Array(9)].map((_, i) => stone(i * 20 + (row % 2) * 10, 24 + row * 27, 15, 'long', -0.62)).join('')).join('') + line('M112 8h34M146 8l-8 -5M146 8l-8 5', 'edge'),
		climbing: () => ground(0, HEIGHT, 'sand') + [0, 1, 2, 3, 4].map(row => [-1, 0, 1, 2, 3, 4, 5].map(i => { const x = i * 34 + row * 11, y = 88 - row * 18; return line(`M${x} ${y + 6}Q${x + 14} ${y + 2} ${x + 22} ${y - 8}Q${x + 26} ${y + 4} ${x + 34} ${y + 6}`); }).join('')).join(''),
		pairs: () => ground(0, HEIGHT, 'silt') + couplets(8, 100, 13), dropped: () => ground(0, HEIGHT, 'silt') + [10, 22, 34, 78, 90].map(y => line(`M0 ${y}H160`)).join('') + line('M0 46H52Q68 46 80 33Q92 46 108 46H160M0 58H48Q66 60 80 72Q94 60 112 58H160M0 68H54Q70 70 80 79Q90 70 106 68H160') + stone(80, 53, 17, 'faceted', 0.2),
		collapsed: () => ground(0, HEIGHT, 'sand') + [0, 1, 2, 3, 4].map(i => { const y = 14 + i * 17; return line(`M0 ${y}H44M50 ${y + 12}Q80 ${y + 22} 108 ${y + 11}M116 ${y}H160`); }).join('') + line('M40 0L56 100M120 0L104 100', 'edge'), tillLumps: () => ground(0, HEIGHT, 'sand') + beds(12, 100, 14) + [[46, 40, 25], [114, 66, 22]].map(([x, y, size]) => stone(x, y, size, 'rounded', 0.2).replace('stone rounded', 'till-lump')).join('') + pebbles([[38, 36, 5], [54, 46, 6], [50, 30, 3], [108, 62, 5], [122, 72, 4], [116, 58, 3]], 'faceted'),
		roots: () => ground(24, 76, 'sand') + ground(24, 14, 'clay') + line('M40 24v30l-10 18M40 44l12 20M94 24v26l12 20M94 40l-12 22M128 24v20l-5 14', 'root') + line('M40 24V8M40 16l-8 -7M40 16l8 -7M94 24V6M94 15l-8 -7M94 15l8 -7M128 24V11', 'edge'),
		sideSteady: () => ground() + [14, 28, 42, 56, 70, 84].map(y => line(`M0 ${y}H160`, y % 28 ? 'line' : 'edge')).join(''), sidePatchy: () => ground() + scoop(40, 16, 36, 13) + scoop(116, 30, 42, 15) + scoop(48, 56, 44, 15) + scoop(130, 74, 30, 10), sideSloping: () => ground(0, HEIGHT, 'sand') + [-30, -12, 6, 24, 42, 60, 78, 96].map(y => line(`M0 ${y + 4}L160 ${y + 32}`)).join(''),
		upFiner: () => ground() + ground(34, 66, 'sand') + graveled(66, 100, 65) + speckle(0, 1, 1) + beds(8, 34, 8), upCoarser: () => ground() + ground(0, 68, 'sand') + graveled(0, 34, 67) + beds(74, 100, 8), upSame: () => ground(0, HEIGHT, 'sand') + beds(20, 100, 20) + speckle(120, 1.2, 69), upJumpy: () => ground() + ground(0, 20, 'sand') + graveled(0, 20, 71, [4, 7]) + ground(38, 24, 'sand') + ground(76, 24, 'sand') + graveled(76, 100, 73, [4, 8]) + line('M0 20H160M0 38H160M0 62H160M0 76H160', 'edge'),
		pebblesRound: () => ground(0, HEIGHT, 'sand') + pebbles([[38, 32, 24], [104, 28, 21, 0.6], [72, 74, 22, 2.8], [132, 70, 20, 1.2]]), pebblesFlat: () => ground(0, HEIGHT, 'sand') + [[42, 26, 32], [114, 34, 34], [52, 60, 34], [116, 78, 30]].map(([cx, cy, rx]) => shape('ellipse', { cx, cy, rx, ry: rx * 0.27, class: 'stone' })).join(''), pebblesBlunt: () => ground(0, HEIGHT, 'sand') + pebbles([[38, 32, 25, 0.2], [108, 30, 22, 1.8], [70, 76, 21, 2.6], [130, 74, 20, 0.6]], 'faceted'), pebblesNone: () => ground(0, HEIGHT, 'sand') + speckle(200, 0.9, 75),
		sourceFar: () => ground(0, HEIGHT, 'sand') + pebbles([[34, 30, 20], [84, 26, 17, 1], [58, 72, 19, 2]]) + pebbles([[124, 40, 24, 0.4]]).replace('stone rounded', 'stone foreign') + line('M112 34l3 3M122 28l3 3M132 38l3 3M118 46l3 3M130 50l3 3M108 42l3 3', 'scratch') + pebbles([[106, 80, 14, 1]]), sourceLocal: () => ground(0, HEIGHT, 'sand') + pebbles([[34, 30, 20], [84, 26, 17, 1], [58, 72, 19, 2], [126, 40, 21, 0.4], [106, 80, 14, 1]]),
		baseCut: () => ground() + beds(8, 100, 9) + shape('path', { d: 'M0 0H160V34Q136 38 120 60T78 82Q44 80 30 52Q20 36 0 34Z', class: 'sand' }) + line('M160 34Q136 38 120 60T78 82Q44 80 30 52Q20 36 0 34', 'edge') + pebbles([[52, 66, 8], [72, 72, 8, 1], [92, 71, 7, 2], [108, 60, 6]]), baseDrape: () => ground() + hill('M0 74Q28 44 56 72T112 74T160 66') + [11, 21, 31, 41, 51].map(up => line(`M0 ${74 - up}Q28 ${44 - up} 56 ${72 - up}T112 ${74 - up}T160 ${66 - up}`)).join(''),
		baseGradual: () => ground() + [0, 1, 2, 3, 4, 5].map(i => shape('rect', { x: 0, y: i * 13, width: WIDTH, height: 14, class: 'sand', opacity: 1 - i * 0.17 })).join('') + beds(76, 100, 8), baseEven: () => ground() + ground(0, 52, 'sand') + speckle(0, 1, 1) + line('M0 52H160', 'edge') + beds(60, 100, 8) + line('M0 18H160M0 35H160'),
		landEsker: () => shape('rect', { x: 0, y: 30, width: WIDTH, height: 70, class: 'mud' }) + line('M0 30H160', 'edge') + shape('path', { d: 'M20 96Q60 84 48 68T92 50T112 32', class: 'ridge' }), landKettles: () => ground(26, 74, 'sand') + line('M0 26H160', 'edge') + [[36, 50, 20, 7], [106, 44, 16, 5], [78, 78, 26, 9], [140, 76, 14, 5]].map(([cx, cy, rx, ry]) => shape('ellipse', { cx, cy, rx, ry, class: 'water' })).join(''), landMound: () => hill('M0 82H34Q56 78 66 42Q78 18 92 40Q104 78 128 82H160'),
		landFlat: () => ground(56, 44) + line('M0 56H160', 'edge') + beds(66, 100, 8) + line('M128 56V44M124 44h8l-4 -7z', 'scratch'), landDelta: () => shape('rect', { x: 0, y: 84, width: WIDTH, height: 16, class: 'mud' }) + shape('path', { d: 'M0 34H94L138 84H0Z', class: 'sand' }) + line('M0 34H94L138 84H160', 'edge') + slants(-30, 78, 40, 84, 38, 16), landBeach: () => hill('M0 50Q50 54 74 58Q86 44 100 60L160 76') + line('M0 36H160', 'level'), landValley: () => hill('M0 14Q30 18 44 62H116Q130 18 160 14', 'mud') + shape('path', { d: 'M44 62H116L112 76H48Z', class: 'sand' }) + shape('path', { d: 'M66 62H94Q90 70 80 70T66 62Z', class: 'water' }),
	});

	return { has: name => name in DRAWINGS, draw: name => `<svg viewBox="0 0 ${WIDTH} ${HEIGHT}" class="drawing" aria-hidden="true">${DRAWINGS[name]()}</svg>`, areaOf };
})();
