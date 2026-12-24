// The drawings, as SVG. Nothing here touches the page. Colours are classes: learn-parts.css, the guides' rocks.css, and style.css.
//   graph, bars…   from the shared Draw. beds and column are from the guides' Rocks
//   thin        what a rock looks like up close: one of the textures
//   order       minerals in the order they grow, with a heat marked
//   freezing    diopside and anorthite: what's melt and what's crystal at a heat
//   loop        plagioclase, the same way
//   bodies      a cutaway with a batholith, dyke, sill and the rest, one picked out
//   volcano     the kinds of volcano, cut open
//   triangle    quartz, potassium feldspar and plagioclase, with a rock marked
//   place       where magma is made
//   pipe        a kimberlite pipe
const Figures = (function () {
	const { clamp, path, line, text, rect, dot, svg, arrow, say, figures } = Draw, { rock, slab, edgeOf, keep, beds, column } = Rocks;
	const dice = seed => () => (seed = seed * 48271 % 2147483647) / 2147483647;

	// Crystals that fill the space: each is what's closer to its own spot than to any other
	function crystals(count, seed, [x0, y0, x1, y1], looks) {
		const random = dice(seed), spots = Array.from({ length: count }, () => [x0 + random() * (x1 - x0), y0 + random() * (y1 - y0)]);
		return spots.map(([x, y], i) => { let shape = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]; for (const [a, b] of spots) if (a !== x || b !== y) shape = keep(shape, x - a, y - b, (x * x + y * y - a * a - b * b) / 2); return shape.length > 2 ? path(shape, `${looks[Math.floor(random() * looks.length)]} crystal-edge`, true) : ''; }).join('');
	}
	const lath = (x, y, long, thick, turn, look) => { const [c, s] = [Math.cos(turn), Math.sin(turn)]; return path([[-long, -thick], [long, -thick], [long, thick], [-long, thick]].map(([a, b]) => [x + (a * c - b * s) / 2, y + (a * s + b * c) / 2]), `${look} crystal-edge`, true); };
	const PALE = ['quartz', 'feldspar', 'feldspar', 'white', 'white', 'dark'], DARK = ['white', 'dark', 'dark', 'olive'];

	function thin({ kind, names = true }) {
		const box = [2, 2, 338, 158], random = dice(4242), scatter = (count, draw) => Array.from({ length: count }, (_, i) => draw(20 + random() * 300, 18 + random() * 124, random, i)).join(''), base = look => rect(2, 2, 336, 156, look);
		const inside = {
			coarse: () => crystals(70, 77, box, PALE), giant: () => crystals(8, 5151, box, PALE),
			fine: () => base('fine-base') + scatter(230, (x, y, r) => lath(2 + (x - 20) * 1.12, 2 + (y - 18) * 1.25, 7, 1.8, r() * 3.1, 'white')),
			porphyry: () => base('fine-base') + scatter(150, (x, y, r) => lath(2 + (x - 20) * 1.12, 2 + (y - 18) * 1.25, 6, 1.6, r() * 3.1, 'white')) + [[52, 44, 0.3], [132, 104, 1.1], [214, 46, 2.3], [286, 112, 0.8], [66, 126, 2.7], [220, 128, 0.1], [300, 36, 1.6], [138, 32, 0]].map(([x, y, turn], i) => lath(x, y, 42, 24, turn, i % 3 === 2 ? 'dark' : 'white')).join(''),
			glass: () => base('glass') + [[60, 30, 60], [180, 90, 80], [270, 30, 50]].map(([x, y, r]) => `<path d="M${x - r / 2} ${y}q${r / 2} ${r / 2} ${r} 0" class="shine"/><path d="M${x - r / 3} ${y + 14}q${r / 3} ${r / 3} ${r / 1.5} 0" class="shine"/>`).join(''),
			bubbles: () => base('fine-base') + (() => { const all = []; for (let i = 0; i < 900 && all.length < 75; i++) { const r = 4 + random() ** 2 * 15, x = 4 + r + random() * (330 - 2 * r), y = 4 + r + random() * (152 - 2 * r); if (all.every(([a, b, c]) => Math.hypot(a - x, b - y) > c + r + 2)) all.push([x, y, r]); } return all.map(([x, y, r]) => dot(x, y, 'bubble crystal-edge', r)).join(''); })(),
			packed: () => base('white') + (() => { let out = ''; for (let row = 0; row < 7; row++) for (let i = 0; i < 14; i++) { const x = 14 + i * 25 + (row % 2) * 12, y = 13 + row * 22.5, r = 12; if (x < 330) out += path([0, 1, 2, 3, 4, 5].map(k => [x + r * Math.cos(k * Math.PI / 3 + 0.3), y + r * 0.92 * Math.sin(k * Math.PI / 3 + 0.3)]), 'olive crystal-edge', true); } return out; })(),
			needles: () => crystals(5, 99, box, ['dark']) + scatter(55, (x, y, r) => lath(x, y, 36, 6, r() * 3.1, 'white')),
			blades: () => base('fine-base') + Array.from({ length: 9 }, (_, i) => { const x = 20 + i * 36, turn = 1.57 + (random() - 0.5) * 0.9; return [-7, 0, 7].map(shift => lath(x + shift, 82 + random() * 10, 138, 2.6, turn, 'olive')).join(''); }).join(''),
		}[kind](), one = Igneous.TEXTURES.find(({ id }) => id === kind);
		return svg(340, names ? 182 : 160, names ? `${one.word}: ${one.name}` : 'A rock, up close', `<svg x="0" y="0" width="340" height="160" viewBox="0 0 340 160">${inside}${rect(1.5, 1.5, 337, 157, 'frame')}</svg>` + (names ? text(170, 177, `${one.word}, up close`, 'strong') : ''));
	}

	function order({ heat = 0, picked = '', names = true }) {
		const top = 26, Y = at => top + (1280 - at) / 620 * 190, sides = { true: 82, false: 232 }, rows = {};
		return svg(340, 232, `What grows as basalt magma cools, hottest first: ${Igneous.ORDER.map(({ name }) => name).join(', ')}`, text(100, 13, 'Dark', 'strong') + text(250, 13, 'Pale', 'strong') + line(14, top - 4, 14, 222, 'series look-faint') + arrow(14, 200, 14, 224, 'look-faint') + text(22, top + 4, 'hot', 'small at-start') + text(22, 222, 'cool', 'small at-start')
			+ Igneous.ORDER.map(({ name, from, dark }) => { const side = String(dark), y = rows[side] = Math.max(Y(from), (rows[side] ?? -99) + 30), x = sides[side], grown = heat && from >= heat, isPicked = name === picked; return rect(x - 38, y - 12, 132, 25, isPicked ? 'fill-none outline-picked' : grown ? 'fill-main' : 'fill-soft', 12) + text(x + 28, y + 5, isPicked && !names ? '?' : name, grown && !isPicked ? 'on-colour' : 'strong'); }).join('') + (heat ? line(8, Y(heat), 334, Y(heat), 'marker') + text(334, Y(heat) - 5, `${say(heat, 4)} °C`, 'over marker-name at-end') : ''));
	}

	const many = (from, to, count = 60) => Array.from({ length: count + 1 }, (_, i) => from + (to - from) * i / count);
	function freezing({ share, heat }) {
		const at = Magma.pair(share, heat), tie = at.liquid !== undefined && at.melt < 100 ? [{ points: [[at.first === 'diopside' ? 0 : 100, heat], [at.liquid, heat]], look: 'look-second' }] : [];
		return figures.graph({ label: `Diopside and anorthite, ${say(share)}% anorthite at ${say(heat, 4)} degrees`, x: { from: 0, to: 100, name: 'anorthite, %' }, y: { from: 1220, to: 1580, name: '°C', ticks: [1250, 1300, 1350, 1400, 1450, 1500, 1550].map(tick => [tick, String(tick)]) }, tall: 250, areas: [{ points: [...many(0, 100, 100).map(x => [x, Magma.pairMelts(x)]), [100, 1580], [0, 1580]] }], lines: [{ points: many(0, 100, 100).map(x => [x, Magma.pairMelts(x)]) }, { points: [[0, 1274], [100, 1274]] }, ...tie], dots: [{ x: share, y: heat, name: 'your rock', side: share > 55 ? 'left' : 'right' }, ...(tie.length ? [{ x: at.liquid, y: heat, look: 'fill-main' }] : []), { x: 30, y: 1500, look: 'nothing', name: 'all melt', side: 'left' }] });
	}
	function loop({ share, heat }) {
		const at = Magma.feldspar(share, heat), heats = many(1118, 1553, 80), tie = at.melt > 0 && at.melt < 100 ? [{ points: [[at.liquid, heat], [at.solid, heat]], look: 'look-second' }] : [];
		return figures.graph({ label: `Plagioclase, ${say(share)}% anorthite at ${say(heat, 4)} degrees`, x: { from: 0, to: 100, name: 'anorthite (calcium), %' }, y: { from: 1080, to: 1580, name: '°C', ticks: [1100, 1200, 1300, 1400, 1500].map(tick => [tick, String(tick)]) }, tall: 250, areas: [{ points: [...heats.map(T => [Magma.loop(T).liquid, T]), [100, 1580], [0, 1580]] }], lines: [{ points: heats.map(T => [Magma.loop(T).liquid, T]) }, { points: heats.map(T => [Magma.loop(T).solid, T]) }, ...tie], dots: [{ x: share, y: heat, name: 'your rock', side: share > 50 ? 'left' : 'right' }, ...(tie.length ? [{ x: at.liquid, y: heat, look: 'fill-main' }, { x: at.solid, y: heat, look: 'fill-main' }] : []), { x: 28, y: 1510, look: 'nothing', name: 'all melt', side: 'left' }, { x: 72, y: 1160, look: 'nothing', name: 'all crystals', side: 'right' }] });
	}

	function bodies({ picked = '', names = true }) {
		const look = id => id === picked ? 'body-picked' : 'body', shape = (id, points) => path(points, look(id), true), layers = ['silt', 'lime', 'mud', 'sand', 'mud', 'lime'].map((kind, i) => slab(0, 54 + i * 24, 340, 24, kind) + line(0, 54 + i * 24, 340, 54 + i * 24, 'rock-edge')).join('');
		const parts = { batholith: shape('batholith', [[0, 206], [0, 176], [40, 158], [96, 150], [150, 162], [196, 184], [240, 206]]), dyke: shape('dyke', [[150, 164], [160, 166], [186, 54], [177, 54]]), sill: shape('sill', [[170, 126], [338, 126], [338, 136], [167, 136]]), laccolith: shape('laccolith', [[222, 102], [236, 90], [258, 82], [280, 80], [302, 84], [322, 92], [336, 102]]) + path([[276, 102], [276, 128], [283, 128], [283, 102]], 'body', true), neck: shape('neck', [[62, 160], [66, 30], [74, 20], [90, 20], [98, 30], [104, 160]]), xenolith: path([[34, 178], [48, 170], [58, 180], [50, 192], [36, 190]], picked === 'xenolith' ? 'body-picked' : 'rock-mud rock-edge', true) };
		const tags = { batholith: [140, 196], dyke: [206, 74], sill: [252, 150], laccolith: [279, 74], neck: [150, 34], xenolith: [46, 206] }, name = id => Igneous.BODIES.find(one => one.id === id).name;
		return svg(340, 214, `Shapes of igneous rock, cut open${picked && names ? `: ${name(picked)}` : ''}`, layers + path([[0, 54], [340, 54]], 'outline') + parts.batholith + parts.xenolith + parts.laccolith + parts.sill + parts.dyke + parts.neck + (names ? Object.entries(tags).filter(([id]) => id !== 'xenolith' || picked === 'xenolith').map(([id, [x, y]]) => text(x, y, name(id), id === 'neck' ? 'strong' : id === 'batholith' || id === 'xenolith' ? 'on-body' : 'on-pale-bold')).join('') : ''));
	}

	function volcano({ kind, names = true }) {
		const ground = 150, base = rock([[0, ground], [340, ground], [340, 196], [0, 196]], 'granite'), feed = (top, wide = 5) => path([[170 - wide, 196], [170 - wide / 2, top], [170 + wide / 2, top], [170 + wide, 196]], 'lava', true), one = Igneous.VOLCANOES.find(({ id }) => id === kind);
		const parts = {
			shield: () => path([[4, ground], [80, 132], [150, 118], [190, 118], [260, 132], [336, ground]], 'rock-basalt rock-edge', true) + [0.3, 0.6].map(t => path([[4 + 90 * t, ground], [150, 118 + 32 * t], [190, 118 + 32 * t], [336 - 90 * t, ground]], 'rock-edge')).join('') + feed(118),
			layered: () => path([[60, ground], [128, 74], [158, 24], [182, 24], [212, 74], [280, ground]], 'rock-tuff rock-edge', true) + [0.22, 0.45, 0.7].map((t, i) => path([[60 + 80 * t, ground], [158, 24 + 126 * t], [170, 24 + 126 * t - 4], [182, 24 + 126 * t], [280 - 80 * t, ground]], `series ${i % 2 ? 'ink' : 'flow-line'}`)).join('') + feed(24, 6),
			cinder: () => path([[112, ground], [158, 116], [170, 122], [182, 116], [228, ground]], 'rock-basalt rock-edge', true) + Array.from({ length: 40 }, (_, i) => dot(126 + (i * 37) % 88, ground - 4 - ((i * 23) % 24) * (1 - Math.abs(126 + (i * 37) % 88 - 170) / 56), 'cinder', 1.8)).join('') + feed(122),
			dome: () => path([[70, ground], [110, 116], [130, 112], [134, 120], [206, 120], [210, 112], [230, 116], [270, ground]], 'rock-tuff rock-edge', true) + path([[136, 122], [140, 92], [156, 78], [172, 82], [188, 76], [202, 92], [204, 122]], 'dome rock-edge', true) + feed(120, 6),
			caldera: () => path([[0, 128], [70, 112], [92, 112], [96, 164], [244, 164], [248, 112], [270, 112], [340, 128], [340, 196], [0, 196]], 'rock-tuff rock-edge', true) + path([[96, 144], [244, 144], [244, 164], [96, 164]], 'rock-water', true) + path([[70, 196], [90, 180], [250, 180], [270, 196]], 'lava', true) + line(94, 112, 98, 182, 'series ink') + line(246, 112, 242, 182, 'series ink'),
			maar: () => path([[84, ground], [118, 138], [126, ground + 14], [214, ground + 14], [222, 138], [256, ground]], 'rock-tuff rock-edge', true) + path([[122, 144], [126, ground + 14], [152, 196], [188, 196], [214, ground + 14], [218, 144]], 'rock-tuff rock-edge', true) + path([[124, 150], [216, 150], [214, ground + 12], [126, ground + 12]], 'rock-water', true) + feed(180, 6),
		}[kind];
		return svg(340, 200, names ? `${one.name}, cut open` : 'A volcano, cut open', (kind === 'caldera' ? '' : base) + parts() + (kind === 'caldera' ? '' : line(0, ground, 340, ground, 'rock-edge')) + (names ? text(170, 13, one.name, 'strong') : ''));
	}

	// Shares of quartz, potassium feldspar and plagioclase
	function triangle({ quartz, potassium, plagioclase, names = true }) {
		const all = quartz + potassium + plagioclase, top = [170, 24], left = [34, 208], right = [306, 208], at = (q, a, p) => [(q * top[0] + a * left[0] + p * right[0]) / 100, (q * top[1] + a * left[1] + p * right[1]) / 100], mix = (q, share) => at(q, (100 - q) * (1 - share), (100 - q) * share), [x, y] = at(100 * quartz / all, 100 * potassium / all, 100 * plagioclase / all);
		return svg(340, 232, `A triangle of quartz, potassium feldspar and plagioclase, with a rock at ${say(quartz)}, ${say(potassium)} and ${say(plagioclase)}`, path([top, left, right], 'outline fill-faint', true) + [60, 20, 5].map(q => line(...mix(q, 0), ...mix(q, 1), 'axis')).join('') + [0.1, 0.65, 0.9].map(share => line(...mix(0, share), ...mix(60, share), 'axis')).join('') + line(...mix(0, 0.35), ...mix(20, 0.35), 'axis') + text(170, 14, 'Quartz', 'strong') + text(4, 226, 'Potassium feldspar', 'strong at-start') + text(336, 226, 'Plagioclase', 'strong at-end')
			+ (names ? text(...mix(38, 0.37), 'Granite', 'over') + text(...mix(28, 0.775), 'Granodiorite', 'over small') : '') + dot(x, y, 'spot fill-second', 8));
	}

	function place({ kind }) {
		const sea = 46, water = (from, to, deep = sea + 16) => path([[from, sea], [to, sea], [to, deep], [from, deep]], 'rock-water', true), base = path([[0, 60], [340, 60], [340, 200], [0, 200]], 'rock-mantle', true), cone = (x, y, size = 1) => path([[x - 14 * size, y], [x - 3, y - 18 * size], [x + 3, y - 18 * size], [x + 14 * size, y]], 'rock-basalt rock-edge', true), blob = (x, y, r) => dot(x, y, 'lava', r), up = (x, y1, y2) => line(x, y1, x, y2, 'series lava-line');
		const parts = {
			ridge: () => water(0, 340) + rock([[0, 72], [150, 62], [165, 54], [166, 76], [0, 98]], 'basalt') + rock([[340, 72], [190, 62], [175, 54], [174, 76], [340, 98]], 'basalt') + path([[132, 150], [168, 58], [172, 58], [208, 150]], 'melting', true) + arrow(170, 190, 170, 156, 'ink') + arrow(120, 114, 60, 114, 'ink') + arrow(220, 114, 280, 114, 'ink') + text(262, 180, 'mantle rises, and melts', 'on-pale small'),
			arc: () => water(0, 140) + rock([[0, 64], [122, 64], [250, 176], [232, 192], [112, 82], [0, 82]], 'basalt') + rock([[128, 66], [150, 46], [200, 40], [340, 40], [340, 88], [160, 92]], 'granite') + cone(232, 40, 1.2) + path([[196, 128], [232, 98], [268, 128], [250, 160]], 'melting', true) + up(232, 100, 24) + blob(232, 74, 8) + [[190, 122], [204, 134], [218, 146]].map(([x, y]) => arrow(x, y, x + 5, y - 15, 'look-water')).join('') + text(300, 150, 'water rises,', 'on-pale small') + text(300, 164, 'mantle melts', 'on-pale small') + text(120, 160, 'plate sinks', 'on-pale small'),
			spot: () => water(0, 340) + rock([[0, 66], [340, 66], [340, 88], [0, 88]], 'basalt') + cone(212, 66, 2) + path([[106, 66], [120, 50], [134, 50], [148, 66]], 'rock-basalt rock-edge', true) + path([[34, 66], [44, 58], [58, 58], [68, 66]], 'rock-basalt rock-edge', true) + path([[196, 200], [202, 130], [168, 96], [256, 96], [222, 130], [228, 200]], 'melting', true) + up(212, 96, 32) + arrow(130, 112, 60, 112, 'ink') + text(94, 130, 'plate moves', 'on-pale small') + text(286, 170, 'hot mantle', 'on-pale small'),
			rift: () => rock([[0, 40], [96, 40], [128, 60], [212, 60], [244, 40], [340, 40], [340, 96], [240, 90], [200, 76], [140, 76], [100, 90], [0, 96]], 'granite') + line(96, 40, 132, 78, 'series ink') + line(244, 40, 208, 78, 'series ink') + cone(154, 60) + cone(190, 60, 0.8) + path([[110, 150], [150, 78], [190, 78], [230, 150]], 'melting', true) + up(154, 80, 46) + up(190, 80, 48) + arrow(70, 118, 20, 118, 'ink') + arrow(270, 118, 320, 118, 'ink') + text(170, 186, 'the mantle rises where it’s thin', 'on-pale small'),
			collision: () => rock([[0, 58], [100, 54], [138, 34], [170, 14], [202, 34], [240, 54], [340, 58], [340, 112], [240, 124], [200, 160], [140, 160], [100, 124], [0, 112]], 'granite') + path([[136, 116], [170, 104], [208, 118], [196, 140], [146, 140]], 'melting', true) + path([[150, 80], [170, 70], [192, 82], [184, 98], [158, 98]], 'pale-granite rock-edge', true) + up(170, 112, 96) + arrow(16, 134, 74, 134, 'ink') + arrow(324, 134, 266, 134, 'ink') + text(170, 180, 'buried mud melts', 'on-pale small'),
		}[kind];
		return svg(340, 200, `${Igneous.PLACES.find(({ id }) => id === kind).name}, cut open`, (kind === 'rift' || kind === 'collision' ? path([[0, 54], [340, 54], [340, 200], [0, 200]], 'rock-mantle', true) : base) + parts());
	}

	function pipe() {
		const layers = ['till', 'mud', 'sand', 'lime', 'granite'].map((kind, i) => slab(0, [28, 48, 74, 92, 124][i], 340, [20, 26, 18, 32, 80][i], kind)).join('');
		return svg(340, 206, 'A kimberlite pipe, cut open: a wide crater, a carrot-shaped pipe, and a root of dykes', layers + path([[84, 48], [256, 48], [214, 84], [196, 160], [182, 204], [168, 204], [152, 160], [130, 84]], 'kimberlite rock-edge', true) + path([[84, 48], [256, 48], [214, 84], [130, 84]], 'crater rock-edge', true) + [[150, 104], [186, 122], [166, 140], [190, 96], [160, 64], [204, 62], [128, 60]].map(([x, y], i) => path([[x - 5, y], [x, y - 5], [x + 6, y - 1], [x + 3, y + 5], [x - 3, y + 4]], `${i % 2 ? 'rock-granite' : 'rock-lime'} rock-edge`, true)).join('') + line(0, 28, 340, 28, 'outline') + text(170, 44, 'till left by the ice', 'on-pale small') + text(170, 78, 'crater', 'on-pale-bold') + text(170, 118, 'pipe', 'on-pale-bold') + text(214, 196, 'root', 'on-pale-bold at-start') + text(4, 18, 'Today’s ground', 'small at-start'));
	}

	return { ...figures, beds, column, thin, order, freezing, loop, bodies, volcano, triangle, place, pipe };
})();
