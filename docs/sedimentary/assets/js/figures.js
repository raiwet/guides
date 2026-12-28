// The drawings, as SVG. Nothing here touches the page. Colours are classes: learn-parts.css, the guides' rocks.css, and style.css.
//   graph, bars…   from the shared Draw. beds is from the guides' Rocks
//   sign        a mark in a rock face: cross-beds, ripples and so on
//   burrow      a trace fossil
//   triangle    quartz, feldspar and rock fragments, with a sand marked
//   lime        limestone up close, by how it's packed
//   coast       land to deep sea, cut open, with one place picked out
//   packing     sand grains, with how much room is left between, and what fills it
//   drying      a sea drying up, and what's on its floor
//   round       a grain losing its corners. rose: directions as petals. bundles: tides in cross-beds
//   bouma       a turbidite's five parts. walther: a coast building out. holes: kinds of pores
//   churn       how burrowed a bed is. logshape: gamma against depth
// The structures, how they form and which way was up are in structure-figures.js, and are passed on here
const Figures = (function () {
	const { clamp, path, line, text, rect, dot, svg, arrow, say, figures } = Draw, { rock, slab, edgeOf, keep, beds, column } = Rocks;
	const dice = seed => () => (seed = seed * 48271 % 2147483647) / 2147483647, xs = (from, to, step = 4) => Array.from({ length: Math.round((to - from) / step) + 1 }, (_, i) => from + i * step);
	const wave = (rule, from = 0, to = 340, step = 4) => xs(from, to, step).map(x => [x, rule(x)]), under = (points, low) => [...points, [points.at(-1)[0], low], [points[0][0], low]];

	// flip: upside down. mirror: left to right
	function sign({ kind, names = true, flip = false, mirror = false }) {
		const tall = 150, one = Sediments.SIGNS.find(({ id }) => id === kind);
		// Slanted layers, curving to flat at the bottom: way is 1 for down to the right
		const set = (top, low, way, step = 17, look = 'sand') => slab(0, top, 340, low - top, look) + xs(-80, 420, step).map(x => { const high = low - top, curve = Array.from({ length: 13 }, (_, i) => { const t = i / 12; return [x + way * high * (0.95 * t + 0.75 * t ** 3), top + high * (1 - (1 - t) ** 1.55)]; }).filter(([a]) => a >= 0 && a <= 340); return curve.length > 1 ? path(curve, 'layer') : ''; }).join('');
		const parts = {
			cross: () => slab(0, 0, 340, 24, 'mud') + set(24, 78, 1) + set(78, 126, 1) + slab(0, 126, 340, 24, 'mud') + line(0, 24, 340, 24, 'rock-edge') + line(0, 78, 340, 78, 'rock-edge') + line(0, 126, 340, 126, 'rock-edge'),
			current: () => { const top = shift => wave(x => { const t = ((x + shift) % 56 + 56) % 56 / 56; return 62 - 20 * (t < 0.75 ? t / 0.75 : (1 - t) / 0.25); }, 0, 340, 2); return slab(0, 0, 340, 150, 'mud') + path(under(top(0), 150), 'rock-sand', true) + xs(-40, 380, 11).map((x, i) => { const y = 66 + (i % 4) * 21; return line(clamp(x, 0, 340), y, clamp(x + 15, 0, 340), y + 13, 'layer'); }).join('') + path(top(0), 'rock-edge'); },
			wave: () => { const top = y => wave(x => y - 20 * (1 - Math.abs(Math.sin(x * Math.PI / 58))) ** 1.6, 0, 340, 2); return slab(0, 0, 340, 150, 'mud') + path(under(top(74), 150), 'rock-sand', true) + [90, 106, 122, 138].map(y => path(top(y), 'layer')).join('') + path(top(74), 'rock-edge'); },
			hummock: () => slab(0, 0, 340, 150, 'mud') + slab(0, 26, 340, 100, 'sand') + [[38, 9, 0], [50, 10, 0.2], [62, 10, 0.4], [76, 11, 2.2], [88, 11, 2.4], [100, 10, 2.6], [112, 7, 2.8]].map(([y, high, turn]) => path(wave(x => clamp(y + high * Math.sin(x / 42 + turn), 26, 126)), 'layer')).join('') + path(wave(x => 69 + 9 * Math.sin(x / 38 + 1.2)), 'rock-edge') + line(0, 26, 340, 26, 'rock-edge') + line(0, 126, 340, 126, 'rock-edge'),
			graded: () => { const random = dice(97); return slab(0, 0, 340, 20, 'mud') + rect(0, 20, 340, 108, 'rock-sand') + Array.from({ length: 520 }, () => { const t = random() ** 0.85, r = 0.7 + 6 * t ** 2.4, x = 6 + random() * 328; return dot(x, 22 + t * 98, 'grain', r); }).join('') + slab(0, 128, 340, 22, 'mud') + line(0, 128, 340, 128, 'rock-edge') + line(0, 20, 340, 20, 'rock-edge'); },
			cracks: () => slab(0, 0, 340, 50, 'sand') + rect(0, 50, 340, 70, 'rock-mud') + [[28, 34], [74, 46], [122, 30], [170, 52], [216, 36], [262, 44], [312, 32]].map(([x, deep]) => path([[x - 9, 49], [x + 9, 49], [x + 1, 50 + deep], [x - 1, 50 + deep]], 'rock-sand rock-edge', true)).join('') + slab(0, 120, 340, 30, 'silt') + rect(0, 47, 340, 3, 'rock-sand'),
			flutes: () => rect(0, 0, 340, 150, 'rock-sand') + [[40, 34, 1], [150, 26, 0.8], [250, 46, 1.1], [92, 78, 1.1], [200, 92, 1], [34, 116, 0.8], [276, 112, 0.9], [140, 126, 0.7]].map(([x, y, size]) => `<path d="M${x - 24 * size} ${y}q0 ${-13 * size} ${14 * size} ${-13 * size}q${26 * size} ${2 * size} ${44 * size} ${13 * size}q${-18 * size} ${11 * size} ${-44 * size} ${13 * size}q${-14 * size} 0 ${-14 * size} ${-13 * size}Z" class="scoop rock-edge"/><path d="M${x - 17 * size} ${y}q0 ${-7 * size} ${8 * size} ${-7 * size}" class="layer"/>`).join(''),
			loads: () => { const edge = x => 74 + 17 * Math.abs(Math.sin(x * Math.PI / 68)) ** 0.7 - 4; return slab(0, 0, 340, 150, 'mud') + path([[0, 14], [340, 14], ...wave(edge, 0, 340, 2).reverse()], 'rock-sand', true) + [0, 1, 2, 3, 4].map(i => { const x = i * 68; return `<path d="M${x - 9} 74q5 -8 10 -27q3 16 9 27Z" class="rock-mud rock-edge"/>`; }).join('') + [26, 40, 54].map((y, i) => path(wave(x => y + (3 + 2 * i) * Math.abs(Math.sin(x * Math.PI / 68))), 'layer')).join('') + path(wave(edge, 0, 340, 2), 'rock-edge'); },
			herring: () => slab(0, 0, 340, 14, 'mud') + set(14, 50, 1, 14) + set(50, 88, -1, 14) + set(88, 128, 1, 14) + slab(0, 128, 340, 22, 'mud') + [14, 50, 88, 128].map(y => line(0, y, 340, y, 'rock-edge')).join(''),
			flat: () => slab(0, 0, 340, 150, 'sand') + xs(10, 142, 9).map(y => line(0, y, 340, y, 'layer')).join(''),
			mats: () => rect(0, 0, 340, 150, 'rock-dolomite') + xs(0, 11, 1).map(i => path(wave(x => 138 - i * 11 - 7 * Math.max(0, i - 1) ** 0.75 * Math.abs(Math.sin(x * Math.PI / 86)) ** 0.8, 0, 340, 3).map(([x, y]) => [x, Math.max(1, y)]), 'layer')).join(''),
			burrowed: () => { const random = dice(48611); return rect(0, 0, 340, 150, 'rock-silt') + xs(12, 140, 14).map(y => [0, 1, 2, 3, 4].map(i => line(i * 72 + random() * 30, y, i * 72 + 34 + random() * 30, y + 1, 'layer')).join('')).join('') + Array.from({ length: 24 }, () => { const x = 14 + random() * 312, y = 10 + random() * 120, turn = random() * 3.1, long = 14 + random() * 20; return line(x, y, x + long * Math.cos(turn), clamp(y + long * Math.sin(turn), 6, 144), 'tube'); }).join('') + '<path d="M150 0V46q9 13 18 0V0" class="tube-line"/>'; },
		}[kind]();
		return svg(340, names ? 172 : 152, names ? `${one.name}: ${one.look}` : 'Marks in a rock face', `<svg x="0" y="1" width="340" height="${tall}" viewBox="0 0 340 ${tall}"><g${flip || mirror ? ` transform="translate(${mirror ? 340 : 0} ${flip ? tall : 0}) scale(${mirror ? -1 : 1} ${flip ? -1 : 1})"` : ''}>${parts}</g></svg>` + rect(1, 1, 338, tall, 'frame') + (names ? text(170, 167, kind === 'flutes' ? 'Flutes, from underneath. The flow went right' : one.name, 'strong') : ''));
	}

	function burrow({ kind, names = true }) {
		const one = Sediments.BURROWS.find(({ id }) => id === kind), base = rect(0, 0, 340, 150, one.zone === 'beach' ? 'rock-sand' : one.zone === 'shelf' ? 'rock-silt' : 'rock-mud') + [36, 74, 112].map(y => path(wave(x => y + 2 * Math.sin(x / 30)), 'layer')).join('');
		const parts = {
			skolithos: () => [30, 58, 84, 118, 150, 172, 206, 240, 262, 300].map((x, i) => line(x, 4, x, 86 + (i * 31) % 52, 'tube')).join(''),
			ophiomorpha: () => [[90, 6, 90, 120], [90, 78, 190, 98], [190, 98, 236, 22], [190, 98, 300, 126]].map(([a, b, c, d]) => line(a, b, c, d, 'tube-wide') + Array.from({ length: Math.round(Math.hypot(c - a, d - b) / 9) }, (_, i) => { const t = i / Math.round(Math.hypot(c - a, d - b) / 9), long = Math.hypot(c - a, d - b), [nx, ny] = [-(d - b) / long, (c - a) / long]; return [-1, 1].map(side => dot(a + (c - a) * t + side * nx * 8, b + (d - b) * t + side * ny * 8, 'pellet', 3)).join(''); }).join('')).join(''),
			diplocraterion: () => [[70, 1], [190, 1.2], [292, 0.8]].map(([x, size]) => `<path d="M${x - 24 * size} 6V${84 * size}q${24 * size} ${36 * size} ${48 * size} 0V6" class="tube-line"/>` + [0, 1, 2, 3].map(i => `<path d="M${x - 22 * size} ${(26 + i * 16) * size}q${22 * size} ${30 * size} ${44 * size} 0" class="layer"/>`).join('')).join(''),
			thalassinoides: () => [[-6, 50, 78, 66], [78, 66, 150, 30], [78, 66, 130, 118], [150, 30, 262, 46], [130, 118, 232, 104], [262, 46, 346, 20], [262, 46, 232, 104], [232, 104, 346, 128]].map(([a, b, c, d]) => line(a, b, c, d, 'tube-wide')).join(''),
			teichichnus: () => [[70, 40], [176, 26], [280, 52]].map(([x, y]) => Array.from({ length: 7 }, (_, i) => `<path d="M${x - 34} ${y + i * 10}q34 20 68 0" class="layer-dark"/>`).join('') + dot(x, y + 4, 'tube-end', 7)).join(''),
			planolites: () => [[20, 30, 96, 40], [120, 58, 200, 46], [230, 34, 316, 44], [44, 92, 128, 84], [166, 104, 258, 112], [276, 86, 330, 92], [80, 130, 150, 126]].map(([a, b, c, d]) => line(a, b, c, d, 'tube-wide')).join(''),
			zoophycos: () => Array.from({ length: 13 }, (_, i) => `<path d="M170 128Q${40 + i * 6} ${96 - i * 3} ${30 + i * 23} ${46 - 34 * Math.sin(i / 12 * Math.PI)}" class="layer-dark"/>`).join('') + `<path d="M30 46Q170 -34 306 46" class="tube-line"/>`,
			nereites: () => `<path d="M20 24H300q20 0 20 14t-20 14H50q-20 0-20 14t20 14H290q20 0 20 14t-20 14H60q-18 0-18 12t18 12H280" class="tube-line"/>`,
		}[kind]();
		return svg(340, names ? 172 : 152, names ? `${one.name}: ${one.look}` : 'Marks left by an animal', `<svg x="0" y="1" width="340" height="150" viewBox="0 0 340 150">${base}${parts}</svg>` + rect(1, 1, 338, 150, 'frame') + (names ? text(170, 167, one.name, 'strong') : ''));
	}

	function triangle({ quartz, feldspar, rock: pieces, sources = false }) {
		const all = quartz + feldspar + pieces, top = [170, 24], left = [34, 208], right = [306, 208], at = (q, f, r) => [(q * top[0] + f * left[0] + r * right[0]) / 100, (q * top[1] + f * left[1] + r * right[1]) / 100], mix = (q, share) => at(q, (100 - q) * (1 - share), (100 - q) * share), [x, y] = at(100 * quartz / all, 100 * feldspar / all, 100 * pieces / all);
		return svg(340, 232, `A triangle of quartz, feldspar and rock fragments, with a sand at ${say(quartz)}, ${say(feldspar)} and ${say(pieces)}`, path([top, left, right], 'outline fill-faint', true) + (sources ? Sediments.SOURCES.map(({ name, mix: [q, f, r] }) => { const [a, b] = at(q, f, r); return dot(a, b, 'spot fill-main', 6) + text(a + (r > 20 ? 10 : f > 20 ? -10 : 12), b + 4, name.split(',')[0], `over small ${f > 20 && r < 20 ? 'at-end' : 'at-start'}`); }).join('') : [95, 75].map(q => line(...mix(q, 0), ...mix(q, 1), 'axis')).join('') + line(...mix(75, 0.5), ...mix(95, 0.5), 'axis') + [0.25, 0.5, 0.75].map(share => line(...mix(0, share), ...mix(75, share), 'axis')).join(''))
			+ text(170, 14, 'Quartz', 'strong') + text(4, 226, 'Feldspar', 'strong at-start') + text(336, 226, 'Rock fragments', 'strong at-end') + dot(x, y, 'spot fill-second', 8));
	}

	function lime({ kind, names = true }) {
		const random = dice(515), one = Sediments.LIMES.find(({ id }) => id === kind), many = { mudstone: 5, wackestone: 24, packstone: 900, grainstone: 900 }[kind], placed = [];
		if (many) for (let tries = 0; tries < 5000 && placed.length < Math.min(many, 130); tries++) { const r = many < 100 ? 7 + random() * 8 : tries > 1500 ? 4 + random() * 5 : 9 + random() * 6, x = r + random() * (340 - 2 * r), y = r + random() * (150 - 2 * r); if (placed.every(([a, b, c]) => Math.hypot(a - x, b - y) > c + r + (many < 100 ? 6 : -0.5))) placed.push([x, y, r]); }
		const shells = placed.map(([x, y, r], i) => i % 3 === 0 ? `<path d="M${x - r} ${y + r * 0.4}A${r} ${r} 0 0 1 ${x + r} ${y + r * 0.4}Q${x} ${y - r * 0.2} ${x - r} ${y + r * 0.4}Z" class="shell rock-edge"/>` : dot(x, y, 'shell rock-edge', r) + (i % 3 === 1 ? dot(x, y, 'ring', r * 0.55) : '')).join('');
		const inside = many ? rect(0, 0, 340, 150, kind === 'grainstone' ? 'clear-cement' : 'lime-mud') + shells : kind === 'boundstone' ? rect(0, 0, 340, 150, 'lime-mud') + [40, 104, 168, 232, 296].map((x, i) => `<path d="M${x - 8} 150Q${x - 6} 90 ${x - 26} ${40 + i % 2 * 14}M${x + 4} 150Q${x + 2} 80 ${x + 4} ${20 + i % 3 * 10}M${x + 10} 150Q${x + 12} 96 ${x + 30} ${46 - i % 2 * 12}" class="coral"/>`).join('')
			: Array.from({ length: 14 * 13 }, (_, i) => { const x = i % 14 * 27 + Math.floor(i / 14) % 2 * 13.5 - 4, y = Math.floor(i / 14) * 13; return path([[x - 13.5, y], [x, y - 13], [x + 13.5, y], [x, y + 13]], `${i % 3 ? 'rock-dolomite' : 'clear-cement'} rock-edge`, true); }).join('');
		return svg(340, names ? 172 : 152, names ? `${one.name}: ${one.look}` : 'Limestone, up close', `<svg x="0" y="1" width="340" height="150" viewBox="0 0 340 150">${inside}</svg>` + rect(1, 1, 338, 150, 'frame') + (names ? text(170, 167, one.name, 'strong') : ''));
	}

	const SPOTS = { fan: [44, 40], river: [84, 62], lake: [112, 66], desert: [126, 60], delta: [160, 72], tidal: [160, 72], shore: [174, 74], shelf: [214, 92], reef: [214, 84], deep: [312, 158], pan: [146, 70], ice: [18, 18] };
	function coast({ picked = '', names = true }) {
		const land = [[0, 20], [24, 22], [52, 46], [80, 62], [120, 66], [160, 70], [180, 80], [240, 98], [266, 124], [290, 156], [340, 164]], [x, y] = SPOTS[picked] ?? [];
		return svg(340, 204, `Land to deep sea, cut open${picked ? `, with ${Sediments.PLACES.find(({ id }) => id === picked).name} marked` : ''}`, path([[162, 71], [340, 71], ...land.slice(5).reverse()], 'rock-water', true) + path([...land, [340, 200], [0, 200]], 'rock-sand', true) + path([[180, 81], [240, 99], [266, 125], [290, 157], [340, 165], [340, 178], [280, 170], [240, 118], [170, 96]], 'rock-mud', true) + path([[0, 20], [24, 22], [52, 46], [58, 200], [0, 200]], 'rock-granite', true) + path(land, 'outline') + line(162, 71, 340, 71, 'series look-water') + line(200, 71, 200, 86, 'marker') + line(238, 71, 238, 97, 'marker')
			+ (names ? text(28, 122, 'hills', 'on-pale small') + text(110, 122, 'plain', 'on-pale small') + text(200, 64, 'waves reach', 'small') + text(258, 50, 'storms reach', 'small') + line(238, 54, 238, 70, 'grid') + text(300, 100, 'deep sea', 'on-pale small') : '') + (picked ? dot(x, y, 'spot fill-second', 9) : ''));
	}

	// room: how much is pores, 0 to 0.5. fill: 'cement', 'clay' or nothing
	function packing({ room, fill = '' }) {
		const step = 34, size = 17.4 * Math.sqrt((1 - room) / 0.785 * 0.72 + 0.12), squash = clamp((0.45 - room) / 0.45, 0, 1), out = [];
		for (let row = 0; row < 5; row++) for (let i = -1; i < 11; i++) { const x = i * step + (row % 2) * step / 2 + 17, y = row * 30 + 16; out.push(`<ellipse cx="${x}" cy="${y}" rx="${(size + squash * 1.4).toFixed(1)}" ry="${(size - squash * 1.2).toFixed(1)}" class="shell-grain rock-edge"/>`); if (fill === 'clay') out.push([0, 1, 2, 3, 4, 5, 6, 7].map(k => { const turn = k * Math.PI / 4 + i; return line(x + size * Math.cos(turn), y + size * Math.sin(turn), x + (size + 4) * Math.cos(turn), y + (size + 4) * Math.sin(turn), 'hair'); }).join('')); }
		return svg(340, 152, `Sand grains, with ${say(room * 100)}% of it open space${fill ? `, and ${fill} between them` : ''}`, `<svg x="0" y="1" width="340" height="150" viewBox="0 0 340 150">${rect(0, 0, 340, 150, fill === 'cement' ? 'clear-cement' : 'pore')}${out.join('')}</svg>` + rect(1, 1, 338, 150, 'frame'));
	}

	// left: how much of the water is still there, %
	function drying({ left }) {
		const { DRYING } = Grains, floor = x => 176 - 58 * ((x - 170) / 150) ** 2, level = 58 + (100 - left) * 1.02, made = DRYING.map(({ from }) => clamp((from - left) / (from === 50 ? 35 : from === 15 ? 6 : from), 0, 1)), looks = ['rock-lime', 'rock-gypsum', 'rock-salt', 'potash'], thick = [6, 9, 26, 9]; let height = 0;
		const bowl = xs(20, 320, 4), sky = left < 100 ? arrow(110, 40, 110, 14, 'look-water') + arrow(170, 34, 170, 8, 'look-water') + arrow(230, 40, 230, 14, 'look-water') : '';
		const layers = made.map((share, i) => { const add = thick[i] * share, low = height; height += add; if (add < 0.4) return ''; const wide = 150 - i * 26, spots = xs(170 - wide, 170 + wide, 4); return path([...spots.map(x => [x, floor(x) - (low + add * (1 - ((x - 170) / wide) ** 4))]), ...[...spots].reverse().map(x => [x, floor(x) - low * (1 - ((x - 170) / (wide + 26)) ** 4)])], `${looks[i]} rock-edge`, true); }).join('');
		const surface = Math.min(level, 176 - height + 2), water = surface < 175 - height ? path([...bowl.filter(x => floor(x) >= surface).map(x => [x, floor(x)]), ...[bowl.filter(x => floor(x) >= surface).at(-1), bowl.find(x => floor(x) >= surface)].map(x => [x, surface])], 'rock-water', true) : '';
		return svg(340, 200, `A sea with ${say(left)}% of its water left. On its floor: ${DRYING.filter((_, i) => made[i] > 0.02).map(({ name }) => name).join(', ') || 'nothing yet'}`, path([[0, 118], ...bowl.map(x => [x, floor(x)]), [340, 118], [340, 200], [0, 200]], 'rock-silt', true) + water + layers + sky + text(300, 30, `${say(left)}% left`, 'strong'));
	}

	// ── More drawings ──
	// One grain, less and less angular. wear is 0 to 5
	function round({ wear }) {
		const NAMES = ['Very angular', 'Angular', 'Sub-angular', 'Sub-rounded', 'Rounded', 'Well rounded'], one = (cx, cy, wide, tall, seed) => { const random = dice(seed), many = 9, raw = Array.from({ length: many }, (_, i) => { const turn = i / many * Math.PI * 2, r = 0.72 + random() * 0.42; return [cx + wide * r * Math.cos(turn), cy + tall * r * Math.sin(turn)]; }); let points = raw;
			for (let k = 0; k < wear; k++) points = points.flatMap((a, i) => { const b = points[(i + 1) % points.length], t = 0.12 + wear * 0.028; return [[a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t], [a[0] + (b[0] - a[0]) * (1 - t), a[1] + (b[1] - a[1]) * (1 - t)]]; }); return path(points, 'shell-grain rock-edge', true); };
		return svg(340, 176, `Two grains, ${NAMES[wear].toLowerCase()}: one close to a ball, and one long`, one(96, 74, 60, 58, 733) + one(246, 74, 76, 34, 4211) + text(96, 156, 'more spherical', 'small') + text(246, 156, 'less spherical', 'small') + text(170, 173, NAMES[wear], 'strong'));
	}
	// Directions as petals: rows of counts, clockwise from north
	function rose({ petals, mean, label = 'Directions' }) {
		const most = Math.max(...petals, 1), wide = 360 / petals.length, at = (turn, r) => [170 + r * Math.sin(turn * Math.PI / 180), 112 - r * Math.cos(turn * Math.PI / 180)];
		return svg(340, 226, `${label}, as a rose diagram${mean === undefined ? '' : `, with an average of ${say(mean)} degrees`}`, [1, 0.5].map(t => `<circle cx="170" cy="112" r="${88 * t}" class="grid fill-none"/>`).join('') + [0, 90].map(turn => line(...at(turn, 88), ...at(turn + 180, 88), 'grid')).join('')
			+ petals.map((many, i) => { if (!many) return ''; const r = 88 * Math.sqrt(many / most), from = i * wide - wide / 2, arc = Array.from({ length: 9 }, (_, k) => at(from + wide * k / 8, r)); return path([[170, 112], ...arc], 'fill-main petal', true); }).join('') + (mean === undefined ? '' : arrow(170, 112, ...at(mean, 100), 'look-second')) + [['N', 0], ['E', 90], ['S', 180], ['W', 270]].map(([name, turn]) => { const [x, y] = at(turn, 102); return text(x, y + 4, name, 'strong'); }).join(''));
	}
	// Tidal bundles in one long set: thick near springs, thin near neaps
	function bundles({ kind = 'spring' }) {
		const top = 26, low = 120, out = []; let x = -60, i = 0;
		while (x < 400) { const wide = kind === 'spring' ? 13 + 8 * Math.cos(i * Math.PI * 2 / 14) : kind === 'river' ? 15 : 9 + ((i * 7) % 5) * 5; out.push(x); x += wide; i++; }
		const slant = (at, look) => { const points = Array.from({ length: 13 }, (_, k) => { const t = k / 12; return [at + 62 * t + 26 * t ** 3, top + (low - top) * (1 - (1 - t) ** 1.4)]; }).filter(([a]) => a >= 0 && a <= 340); return points.length > 1 ? path(points, look) : ''; };
		return svg(340, 160, { spring: 'Cross-beds with paired mud drapes, thick and thin in turn', river: 'Even cross-beds with no mud', storm: 'Uneven cross-beds with no pattern' }[kind], slab(0, 0, 340, top, 'mud') + slab(0, top, 340, low - top, 'sand') + out.map(at => kind === 'spring' ? slant(at, 'drape') + slant(at + 3.4, 'drape') : slant(at, 'layer')).join('') + slab(0, low, 340, 24, 'mud') + line(0, top, 340, top, 'rock-edge') + line(0, low, 340, low, 'rock-edge') + (kind === 'spring' ? text(86, 157, 'spring', 'small') + text(180, 157, 'neap', 'small') + text(276, 157, 'spring', 'small') : ''));
	}
	// The five parts of a turbidite, one picked out
	function bouma({ part = 'a' }) {
		const PARTS = [['e', 'Mud', 26, 'mud'], ['d', 'Flat silt', 20, 'silt'], ['c', 'Ripples', 30, 'sand'], ['b', 'Flat sand', 34, 'sand'], ['a', 'Graded or massive', 62, 'sand']]; let y = 4; const random = dice(77);
		return svg(340, 184, `A complete turbidite: ${[...PARTS].reverse().map(([id, name]) => `${id.toUpperCase()}, ${name.toLowerCase()}`).join('; ')}`, PARTS.map(([id, name, tall, kind]) => { const top = y; y += tall; const marks = id === 'a' ? Array.from({ length: 150 }, () => { const t = random(), r = 0.8 + 4 * t ** 2; return dot(12 + random() * 158, top + 4 + t * (tall - 9), 'grain', r); }).join('') : id === 'b' ? xs(top + 6, top + tall - 4, 6).map(at => line(8, at, 176, at, 'layer')).join('') : id === 'c' ? xs(8, 160, 24).map(at => path([[at, top + tall - 4], [at + 14, top + 7], [at + 24, top + tall - 6]], 'layer') + line(at + 6, top + 20, at + 15, top + tall - 5, 'layer')).join('') : id === 'd' ? xs(top + 5, top + tall - 3, 4).map(at => line(8, at, 176, at, 'layer')).join('') : ''; return slab(6, top, 172, tall, kind) + marks + edgeOf([[6, top], [178, top], [178, top + tall], [6, top + tall]]) + (id === part ? rect(3, top - 1, 178, tall + 2, 'picked', 3) : '') + text(192, top + tall / 2 + 4, `${id.toUpperCase()}  ${name}`, `at-start${id === part ? ' strong' : ' small'}`); }).join(''));
	}
	// Places side by side, moving out over each other. moved is how far, 0 to 8
	function walther({ moved }) {
		const LOOK = [['coal', 'swamp'], ['sand', 'beach'], ['silt', 'shallows'], ['mud', 'deep mud']], left = 10, right = 330, tall = 15, start = 60, rows = Array.from({ length: moved + 1 }, (_, i) => i), base = 186;
		const edge = (row, i) => clamp(start + row * 19 + i * 62, left, right);
		return svg(340, 206, `A coast building out over deeper water, after ${moved} steps. A hole through it meets ${LOOK.filter((_, i) => rows.some(row => { const [a, b] = [i ? edge(row, i - 1) : left, i === 3 ? right : edge(row, i)]; return a <= 214 && b > 214; })).map(([, name]) => name).reverse().join(', then ')}`, rows.map(row => { const y = base - (row + 1) * tall; return LOOK.map(([kind], i) => { const from = i ? edge(row, i - 1) : left, to = i === 3 ? right : edge(row, i); return to - from > 1 ? slab(from, y, to - from, tall, kind) : ''; }).join(''); }).join('') + edgeOf([[left, base], [right, base], [right, base - rows.length * tall], [left, base - rows.length * tall]])
			+ rect(210, base - rows.length * tall - 8, 8, rows.length * tall + 8, 'hole') + text(214, base - rows.length * tall - 14, 'hole', 'strong') + LOOK.map(([, name], i) => { const from = i ? edge(moved, i - 1) : left, to = i === 3 ? right : edge(moved, i), x = (from + to) / 2; return to - from > 30 && Math.abs(x - 214) > 34 ? text(x, base - rows.length * tall - 5, name, 'small') : ''; }).join('') + text(left, 203, 'land', 'small at-start') + text(right, 203, 'sea', 'small at-end'));
	}
	// Pores of different kinds, among grains or in lime
	function holes({ kind }) {
		const frame = inside => svg(340, 152, { between: 'Pores between sand grains', within: 'Pores where feldspar dissolved', moldic: 'Pores shaped like shells, not joined', vugs: 'Large, uneven pores', cracks: 'Cracks through tight rock', crystals: 'Pores between dolomite crystals', tiny: 'Pores in shale, too small to see here' }[kind], `<svg x="0" y="1" width="340" height="150" viewBox="0 0 340 150">${inside}</svg>` + rect(1, 1, 338, 150, 'frame')), grid = draw => Array.from({ length: 5 }, (_, row) => Array.from({ length: 12 }, (_, i) => draw(i * 32 + (row % 2) * 16 - 4, row * 32 + 12, row * 12 + i)).join('')).join(''), random = dice(191);
		return frame({
			between: () => rect(0, 0, 340, 150, 'pore') + grid((x, y) => dot(x, y, 'shell-grain rock-edge', 16.4)),
			within: () => rect(0, 0, 340, 150, 'clear-cement') + grid((x, y, i) => dot(x, y, 'shell-grain rock-edge', 16.4) + (i % 4 === 1 ? [[-6, -5, 5], [4, 3, 6], [-3, 7, 4], [7, -6, 3.4]].map(([a, b, r]) => dot(x + a, y + b, 'pore', r)).join('') : '')),
			moldic: () => rect(0, 0, 340, 150, 'lime-mud') + [[50, 40, 0.3], [130, 96, 1.2], [210, 38, 2.4], [286, 92, 0.6], [66, 116, 2.1], [218, 122, 0.1], [140, 30, 1.7], [306, 34, 1]].map(([x, y, turn]) => `<path d="M${x - 20} ${y + 6}A20 20 0 0 1 ${x + 20} ${y + 6}Q${x} ${y - 6} ${x - 20} ${y + 6}Z" class="pore rock-edge" transform="rotate(${(turn * 57).toFixed(0)} ${x} ${y})"/>`).join(''),
			vugs: () => rect(0, 0, 340, 150, 'rock-dolomite') + [[70, 60, 34], [180, 96, 42], [280, 48, 30], [120, 124, 18], [240, 128, 14]].map(([x, y, r]) => path(Array.from({ length: 11 }, (_, i) => { const turn = i / 11 * Math.PI * 2, far = r * (0.62 + random() * 0.55); return [x + far * Math.cos(turn), y + far * 0.72 * Math.sin(turn)]; }), 'pore rock-edge', true)).join(''),
			cracks: () => rect(0, 0, 340, 150, 'rock-silt') + [[[40, 0], [60, 60], [52, 100], [74, 150]], [[150, 0], [162, 40], [150, 90], [172, 150]], [[262, 0], [250, 50], [274, 110], [266, 150]], [[0, 84], [80, 78], [180, 92], [340, 80]]].map(points => path(points, 'crack')).join(''),
			crystals: () => rect(0, 0, 340, 150, 'pore') + Array.from({ length: 13 * 8 }, (_, i) => { const x = i % 13 * 27 + (Math.floor(i / 13) % 2) * 13.5, y = Math.floor(i / 13) * 21, r = 9.6 + random() * 3.4; return path([[x - r, y], [x, y - r], [x + r, y], [x, y + r]], 'rock-dolomite rock-edge', true); }).join(''),
			tiny: () => rect(0, 0, 340, 150, 'rock-mud') + Array.from({ length: 150 }, () => { const x = random() * 330, y = random() * 146; return line(x, y, x + 14 + random() * 14, y + 1, 'layer'); }).join('') + Array.from({ length: 60 }, () => dot(random() * 336, random() * 148, 'pore', 1.1)).join(''),
		}[kind]());
	}
	// How churned up a bed is, 0 to 6
	function churn({ grade }) {
		const random = dice(613), keepOf = [1, 0.96, 0.8, 0.55, 0.32, 0.1, 0][grade], many = [0, 3, 10, 22, 36, 52, 74][grade];
		return svg(340, 152, `Bedding ${grade === 0 ? 'untouched' : grade === 6 ? 'completely destroyed' : 'partly destroyed'} by burrows: grade ${grade}`, `<svg x="0" y="1" width="340" height="150" viewBox="0 0 340 150">${rect(0, 0, 340, 150, 'rock-silt')}${xs(8, 146, 8).map(y => { let out = ''; for (let x = 0; x < 340; x += 17) if (random() < keepOf) out += line(x, y, x + 17, y, 'layer-dark'); return out; }).join('')}${Array.from({ length: many }, () => { const x = 10 + random() * 320, y = 8 + random() * 134, turn = random() * 3.1, long = 8 + random() * 18; return line(x, y, clamp(x + long * Math.cos(turn), 4, 336), clamp(y + long * Math.sin(turn), 4, 146), 'tube'); }).join('')}</svg>` + rect(1, 1, 338, 150, 'frame'));
	}
	// Gamma against depth, for the usual shapes
	function logshape({ kind }) {
		const random = dice(29), rule = { funnel: t => 0.85 - 0.65 * t, bell: t => 0.18 + 0.66 * t, block: () => 0.2, saw: t => 0.2 + 0.6 * ((t * 4) % 1 < 0.5 ? 0.1 : 0.85), bow: t => 0.8 - 0.6 * Math.sin(t * Math.PI) }[kind], points = Array.from({ length: 64 }, (_, i) => { const y = 14 + i * 2.6, isIn = y > 40 && y < 152, t = (152 - y) / 112, value = isIn ? rule(t) : 0.86; return [40 + 150 * clamp(value + (random() - 0.5) * 0.09, 0.05, 0.98), y]; });
		return svg(340, 196, { funnel: 'A funnel-shaped gamma curve', bell: 'A bell-shaped gamma curve', block: 'A block-shaped gamma curve', saw: 'A jagged gamma curve', bow: 'A bow-shaped gamma curve' }[kind], rect(40, 10, 150, 172, 'fill-faint') + path([[40, 40], ...points.filter(([, y]) => y > 40 && y < 152), [40, 152]], 'fill-soft', true) + path(points, 'series look-main') + rect(40, 10, 150, 172, 'frame') + text(40, 194, 'low: clean', 'small at-start') + text(190, 194, 'high: muddy', 'small at-end') + text(206, 34, 'mud', 'at-start') + text(206, 100, 'the sand', 'strong at-start') + text(206, 172, 'mud', 'at-start') + arrow(312, 160, 312, 30, 'look-faint') + text(312, 178, 'up', 'small'));
	}

	return { ...figures, ...StructureFigures.figures, beds, column, sign, burrow, triangle, lime, coast, packing, drying, round, rose, bundles, bouma, walther, holes, churn, logshape };
})();
