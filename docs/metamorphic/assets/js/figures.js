// The drawings, as SVG. Nothing here touches the page. Colours are classes: learn-parts.css, the guides' rocks.css, and style.css.
//   graph, bars…   from the shared Draw
//   facies      the map of temperature and pressure, with a spot, a path, or how fast it warms going down
//   aluminium   where andalusite, kyanite and sillimanite belong
//   close       what a rock looks like up close
//   zones       bands of minerals around the hottest part, on a map
//   rim         baked rock around a pluton, cut open
//   garnet      a garnet cut through, with its rings
//   belt        a sinking plate and an arc, cut open, with one place picked out
//   flakes      mica, turned by a push. timing: a crystal against the foliation. mosaic: grains growing
//   slope       a road cut, with foliation dipping toward it
const Figures = (function () {
	const { clamp, path, line, text, rect, dot, svg, arrow, say, whole, figures } = Draw, { rock, slab, edgeOf, keep } = Rocks;
	const dice = seed => () => (seed = seed * 48271 % 2147483647) / 2147483647, curve = (rule, from, to, count = 60) => Array.from({ length: count + 1 }, (_, i) => { const x = from + (to - from) * i / count; return [x, rule(x)]; });

	// ── Heat across, pressure down ──
	const LEFT = 34, RIGHT = 334, TOP = 26, LOW = 250, MOST = { heat: 1000, squeeze: 18 }, X = heat => LEFT + (heat - 100) / (MOST.heat - 100) * (RIGHT - LEFT), Y = squeeze => TOP + squeeze / MOST.squeeze * (LOW - TOP);
	// Each facies as straight edges: keep where a × heat + b × pressure ≥ c
	const AT = { burial: [[-1, 0, -150]], zeolite: [[1, 0, 150], [-1, 0, -220]], prehnite: [[1, 0, 220], [-1, 0, -300]], greenschist: [[1, 0, 300], [-1, 0, -500]], amphibolite: [[1, 0, 500], [-1, 0, -700]], granulite: [[1, 0, 700]] }, SHALLOW = [[0.014, -1, 0.014 * 150 - 5], [0.0125, -1, 0.0125 * 573 - 10.9]];
	const area = edges => edges.reduce((shape, [a, b, c]) => shape.length ? keep(shape, a, b, c) : shape, [[100, 0], [1000, 0], [1000, 18], [100, 18]]);
	const SHAPES = { ...Object.fromEntries(Object.entries(AT).map(([id, edges]) => [id, area(id === 'burial' ? [...edges, [1, -5 * Heating.KM, 10]] : [...edges, ...SHALLOW])])), blueschist: area([[-0.014, 1, 5 - 0.014 * 150], [-1, -14, -560 - 14 * 12], [1, -5 * Heating.KM, 10], [1, 0, 150]]), eclogite: area([[-0.0125, 1, 10.9 - 0.0125 * 573], [1, 14, 560 + 14 * 12], [1, -5 * Heating.KM, 10]]), hornfels: [[400, 0], [1000, 0], [1000, 2], [400, 2]] };
	const NAMES = { zeolite: [185, 1.4, 'Zeol.'], prehnite: [260, 3.6, 'P-P'], greenschist: [402, 4.6, 'Greenschist'], amphibolite: [600, 6.6, 'Amphibolite'], granulite: [835, 8, 'Granulite'], blueschist: [368, 10.9, 'Blueschist'], eclogite: [690, 14.8, 'Eclogite'], hornfels: [700, 1.2, 'Hornfels'] };
	function facies({ heat, squeeze, route = [], each = 0, names = true, melt = false, mark = '', zone }) {
		const has = heat !== undefined, ticks = [200, 400, 600, 800, 1000], down = [0, 5, 10, 15];
		const inView = points => points.filter(([a, b]) => a >= 100 && a <= 1000 && b >= 0 && b <= 18).map(([a, b]) => [X(a), Y(b)]), warm = each ? inView(curve(km => Heating.warmth(km, each), 0, 66, 130).map(([km, at]) => [at, Heating.pressure(km)])) : [];
		return svg(340, 268, `A map of temperature and pressure${has ? `, with a spot at ${whole(heat)} degrees and ${say(squeeze)} kilobars` : ''}`, rect(X(100), Y(0), X(1000) - X(100), Y(18) - Y(0), 'facies-none') + Object.entries(SHAPES).filter(([, shape]) => shape.length > 2).map(([id, shape]) => path(shape.map(([a, b]) => [X(a), Y(b)]), `facies-${id} facies-edge`, true)).join('')
			+ ticks.map(tick => text(Math.min(X(tick), 322), 14, String(tick), 'small')).join('') + down.map(tick => text(28, Y(tick) + 4, String(tick), 'small at-end')).join('') + text(X(100), 14, '°C', 'small at-start') + text(2, 264, 'kilobars down', 'small at-start') + text(334, 264, 'about 3.6 km each', 'small at-end')
			+ (melt ? path(inView(curve(at => at, 0.6, 18, 60).map(([at]) => [Heating.melts(at), at])), 'series melt-line') : '') + (zone ? zoneBox(zone) : '')
			+ (warm.length > 1 ? path(warm, 'series ink dashed') : '')
			+ (route.length > 1 ? route.slice(1).map(([a, b], i) => arrow(X(route[i][0]), Y(route[i][1]), X(a), Y(b), 'ink')).join('') : '') + (names ? Object.values(NAMES).map(([a, b, name]) => text(X(a), Y(b) + 4, name, 'on-pale over-pale small')).join('') + text(X(170), Y(15), 'none', 'on-pale over-pale small') : '') + (has ? dot(X(heat), Y(squeeze), 'spot fill-second', 8) + (mark ? text(X(heat) + (heat > 650 ? -13 : 13), Y(squeeze) - 9, mark, `on-pale over-pale ${heat > 650 ? 'at-end' : 'at-start'}`) : '') : ''));
	}

	function aluminium({ heat, squeeze, names = true }) {
		const x = at => 40 + (at - 300) / 550 * 290, y = at => 22 + at / 10 * 184, { ALUMINIUM } = Heating, one = curve(ALUMINIUM.kyaniteAndalusite, 300, 500), two = curve(ALUMINIUM.kyaniteSillimanite, 500, 810), three = curve(ALUMINIUM.andalusiteSillimanite, 500, 770), at = points => points.map(([a, b]) => [x(a), y(clamp(b, 0, 10))]);
		return svg(340, 226, `Andalusite, kyanite and sillimanite by temperature and pressure${heat === undefined ? '' : `, with a spot at ${whole(heat)} degrees and ${say(squeeze)} kilobars`}`, path([...at(one), ...at(three), [x(300), y(0)]], 'mineral-andalusite', true) + path([...at(three), [x(850), y(0)], [x(850), y(10)], ...at(two).reverse()], 'mineral-sillimanite', true) + path([[x(300), y(10)], ...at(one), ...at(two)], 'mineral-kyanite', true) + [one, two, three].map(points => path(at(points), 'series ink')).join('')
			+ [300, 400, 500, 600, 700, 800].map(tick => text(x(tick), 14, String(tick), 'small')).join('') + [0, 2, 4, 6, 8, 10].map(tick => text(34, y(tick) + 4, String(tick), 'small at-end')).join('') + text(334, 221, '°C across, kilobars down', 'small at-end') + (names ? text(x(385), y(1.4), 'Andalusite', 'on-pale') + text(x(420), y(6.6), 'Kyanite', 'on-pale') + text(x(730), y(4), 'Sillimanite', 'on-pale') : '') + (heat === undefined ? '' : dot(x(heat), y(squeeze), 'spot fill-second', 8)));
	}

	// ── Rock up close ──
	function close({ kind, names = true }) {
		const random = dice(7411), box = 150, base = look => rect(0, 0, 340, box, look), streak = (x, y, long, thick, look, sway = 0) => `<path d="M${x.toFixed(1)} ${y.toFixed(1)}q${(long / 2).toFixed(1)} ${(-thick + sway).toFixed(1)} ${long.toFixed(1)} ${sway.toFixed(1)}q${(-long / 2).toFixed(1)} ${(thick + sway / 2).toFixed(1)} ${(-long).toFixed(1)} ${(-sway).toFixed(1)}Z" class="${look}"/>`, bend = (y, eyes) => x => y + eyes.reduce((sum, [a, b, r]) => sum + (y < b ? -1 : 1) * r * 1.05 * Math.exp(-(((x - a) / (r * 1.7)) ** 2)) * Math.exp(-Math.abs(y - b) / (r * 1.6)), 0);
		const across = (rule, look) => path(curve(rule, 0, 340, 85), look), crystals = (count, seed, looks) => { const roll = dice(seed), spots = Array.from({ length: count }, () => [roll() * 340, roll() * box]); return spots.map(([x, y]) => { let shape = [[0, 0], [340, 0], [340, box], [0, box]]; for (const [a, b] of spots) if (a !== x || b !== y) shape = keep(shape, x - a, y - b, (x * x + y * y - a * a - b * b) / 2); return shape.length > 2 ? path(shape, `${looks[Math.floor(roll() * looks.length)]} grain-edge`, true) : ''; }).join(''); };
		const six = (x, y, r) => path([0, 1, 2, 3, 4, 5].map(i => [x + r * Math.cos(i * Math.PI / 3 + 0.2), y + r * Math.sin(i * Math.PI / 3 + 0.2)]), 'garnet grain-edge', true), EYES = [[84, 52, 17], [214, 92, 22], [290, 36, 13]];
		const parts = {
			slate: () => base('slate') + Array.from({ length: 24 }, (_, i) => line(0, 5 + i * 6.2, 340, 5 + i * 6.2, 'fine-line')).join('') + path([[0, 30], [120, 30], [128, 36], [240, 36], [246, 43], [340, 43]], 'series ink') + path([[0, 98], [90, 98], [97, 104], [340, 104]], 'series ink'),
			schist: () => base('schist-pale') + Array.from({ length: 230 }, (_, i) => { const x = random() * 330 - 10, y = random() * box; return streak(x, y + 4 * Math.sin(x / 40), 16 + random() * 22, 3 + random() * 2, i % 3 ? 'mica' : 'mica-pale', 0); }).join(''),
			gneiss: () => base('gneiss-pale') + [10, 34, 52, 80, 101, 126, 143].map((y, i) => { const thick = [9, 5, 13, 7, 11, 6, 7][i], sway = x => y + 6 * Math.sin(x / 47 + 0.4) + 2 * Math.sin(x / 17 + i); return path([...curve(sway, 0, 340, 70), ...curve(x => sway(x) + thick * (0.7 + 0.3 * Math.sin(x / 23 + i * 2)), 0, 340, 70).reverse()], 'gneiss-dark', true); }).join('') + Array.from({ length: 150 }, () => dot(random() * 340, random() * box, 'speck', 1.1)).join(''),
			migmatite: () => base('gneiss-dark') + [[24, 15], [66, 20], [112, 16]].map(([y, thick], i) => { const sway = x => y + 15 * Math.sin(x / 30 + i * 1.4) + 7 * Math.sin(x / 13 + i); return path([...curve(sway, 0, 340, 90), ...curve(x => sway(x) + thick * (0.55 + 0.45 * Math.sin(x / 21 + i)), 0, 340, 90).reverse()], 'melt-pale grain-edge', true); }).join('') + [0, 1, 2, 3].map(i => across(x => 14 + i * 42 + 13 * Math.sin(x / 30 + i), 'fine-line')).join(''),
			even: () => crystals(64, 9241, ['marble-one', 'marble-two', 'marble-three']),
			hornfels: () => base('hornfels') + Array.from({ length: 260 }, () => { const x = random() * 340, y = random() * box, turn = random() * 3.1; return line(x, y, x + 5 * Math.cos(turn), y + 5 * Math.sin(turn), 'fine-line'); }).join('') + [[40, 30], [96, 84], [150, 38], [196, 110], [246, 56], [300, 96], [60, 122], [286, 24], [150, 132]].map(([x, y], i) => `<ellipse cx="${x}" cy="${y}" rx="${8 + i % 3 * 2}" ry="${6 + i % 2 * 2}" transform="rotate(${i * 47} ${x} ${y})" class="hornfels-spot"/>`).join(''),
			garnets: () => base('schist-pale') + Array.from({ length: 24 }, (_, i) => across(bend(4 + i * 6.3, EYES), i % 2 ? 'mica-line' : 'mica-line-pale')).join('') + EYES.map(([x, y, r]) => six(x, y, r)).join(''),
			mylonite: () => base('mylonite') + Array.from({ length: 34 }, (_, i) => across(bend(2 + i * 4.5, [[92, 48, 9], [220, 96, 11], [300, 40, 6]]), i % 3 ? 'fine-line' : 'pale-line')).join('') + [[92, 48, 9], [220, 96, 11], [300, 40, 6]].map(([x, y, r]) => `<path d="M${x - r * 3.4} ${y + 2}Q${x - r} ${y - r * 0.2} ${x - r} ${y}A${r} ${r * 0.85} 0 0 1 ${x + r} ${y}Q${x + r} ${y + r * 0.2} ${x + r * 3.4} ${y - 2}Q${x + r} ${y + r * 1.3} ${x} ${y + r * 0.85}Q${x - r} ${y + r * 0.8} ${x - r * 3.4} ${y + 2}Z" class="melt-pale grain-edge"/>`).join(''),
			breccia: () => base('powder') + Array.from({ length: 34 }, (_, i) => { const x = (i * 71) % 340, y = (i * 43) % box, r = 6 + (i * 29) % 17; return path(Array.from({ length: 5 }, (_, j) => [x + r * (0.7 + 0.5 * random()) * Math.cos(j * 1.26 + i), y + r * (0.7 + 0.5 * random()) * Math.sin(j * 1.26 + i)]), `${['gneiss-pale', 'gneiss-dark', 'melt-pale'][i % 3]} grain-edge`, true); }).join(''),
		}[kind](), one = Metamorphic.TEXTURES.find(({ id }) => id === kind);
		return svg(340, names ? 172 : 152, names ? `${one.name}: ${one.look}` : 'A rock, up close', `<svg x="0" y="1" width="340" height="150" viewBox="0 0 340 150">${parts}</svg>` + rect(1, 1, 338, 150, 'frame') + (names ? text(170, 167, one.name, 'strong') : ''));
	}

	// A map: bands of rock, hottest in the middle
	function zones({ picked = '', names = true }) {
		const { ZONES } = Metamorphic, all = ZONES.map(({ id, name }, i) => { const wide = 166 - i * 25, tall = 98 - i * 14.5; return `<path d="M${170 - wide} 104Q${170 - wide * 0.8} ${104 - tall * 1.15} ${170 + 10} ${104 - tall}Q${170 + wide * 1.02} ${104 - tall * 0.75} ${170 + wide} 104Q${170 + wide * 0.7} ${104 + tall * 1.1} ${170 - 14} ${104 + tall}Q${170 - wide * 0.95} ${104 + tall * 0.8} ${170 - wide} 104Z" class="zone-${i} grain-edge${id === picked ? ' zone-picked' : ''}"/>` + (names ? text(172, 104 - tall + 13, name, 'on-pale small') : ''); }).join('');
		return svg(340, 208, `A map of mineral bands, coolest outside: ${ZONES.map(({ name }) => name).join(', ')}`, rect(0, 0, 340, 208, 'fill-faint', 8) + all + (names ? text(6, 202, 'cooler', 'small at-start') + text(170, 118, 'hottest', 'on-pale small') : ''));
	}

	// Baked rock around a pluton. wide: how far the baking goes, 0 to 1
	function rim({ wide = 0.5, spot }) {
		const shape = far => [[92 - far, 200], [96 - far, 130], [118 - far * 0.8, 82 - far * 0.55], [160, 58 - far * 0.8], [206, 62 - far * 0.8], [240 + far * 0.8, 92 - far * 0.55], [256 + far, 140], [260 + far, 200]], most = 24 + wide * 58, layers = [['mud', 24], ['lime', 66], ['mud', 98], ['sand', 146], ['mud', 172]].map(([kind, y], i, all) => slab(0, y, 340, (all[i + 1]?.[1] ?? 200) - y, kind)).join('');
		return svg(340, 204, 'A pluton, cut open, with baked rock around it', layers + path(keep(shape(most), 0, 1, 24), 'baked-low', true) + path(keep(shape(most * 0.45), 0, 1, 24), 'baked-high', true) + rock(shape(0), 'granite') + edgeOf(shape(0), 'grain-edge') + line(0, 24, 340, 24, 'outline') + text(176, 150, 'magma', 'on-pale') + text(170, 14, 'the ground', 'small') + (spot !== undefined ? dot(258 + spot * 78, 162, 'spot fill-second', 7) : ''));
	}

	// Rings in a garnet, from the middle out. each is a name for a ring
	function garnet({ rings }) {
		return svg(340, 190, `A garnet cut through. From the middle out: ${rings.join(', then ')}`, rings.map((_, i) => rings.length - 1 - i).map(i => { const r = 26 + i * (64 / Math.max(1, rings.length - 1)); return path([0, 1, 2, 3, 4, 5].map(k => [100 + r * Math.cos(k * Math.PI / 3 + 0.26), 95 + r * Math.sin(k * Math.PI / 3 + 0.26)]), `ring-${i} grain-edge`, true); }).join('') + rings.map((name, i) => { const y = 95 - (26 + i * (64 / Math.max(1, rings.length - 1))) * 0.86 + 8, at = 150 - i * (110 / Math.max(1, rings.length - 1)); return line(100 + 8, y + 4, 206, at, 'series ink-thin') + text(210, at + 4, name, 'bar-name at-start'); }).join(''));
	}

	const SPOTS = { sinking: [150, 118], mountains: [292, 132], arc: [222, 88], baked: [231, 58] };
	function belt({ picked = '' }) {
		const [x, y] = SPOTS[picked] ?? [];
		return svg(340, 200, `A sinking plate, a volcano and a mountain belt, cut open${picked ? `, with this marked: ${Metamorphic.PLACES.find(({ id }) => id === picked).name}` : ''}`, path([[0, 58], [340, 58], [340, 200], [0, 200]], 'rock-mantle', true) + path([[0, 46], [106, 46], [106, 62], [0, 62]], 'rock-water', true) + rock([[0, 62], [92, 62], [216, 184], [196, 198], [82, 80], [0, 80]], 'basalt') + rock([[98, 64], [120, 50], [190, 46], [250, 44], [276, 24], [296, 14], [316, 26], [340, 34], [340, 164], [300, 170], [256, 120], [140, 96]], 'granite') + path([[210, 46], [222, 26], [228, 26], [240, 46]], 'rock-basalt grain-edge', true) + path([[214, 78], [226, 60], [240, 66], [246, 84], [228, 92]], 'magma', true) + line(226, 62, 225, 28, 'series magma-line') + (picked ? dot(x, y, 'spot fill-second', 9) : ''));
	}

	// ── More drawings ──
	// A box, on the map of temperature and pressure: where a set of minerals could be
	const zoneBox = ({ heat: [a, b], squeeze: [c, d] }) => rect(X(clamp(a, 100, 1000)), Y(clamp(c, 0, 18)), Math.max(4, X(clamp(b, 100, 1000)) - X(clamp(a, 100, 1000))), Math.max(4, Y(clamp(d, 0, 18)) - Y(clamp(c, 0, 18))), 'zone-box', 3);
	// Flakes, turned by a push from top and bottom. side is 0 to 100
	function flakes({ side }) {
		const random = dice(4177), far = side / 100;
		return svg(340, 176, side < 15 ? 'Mica flakes pointing every way' : side < 60 ? 'Mica flakes starting to line up' : 'Mica flakes lined up, across the push', `<svg x="30" y="${(13 + far * 22).toFixed(1)}" width="280" height="${(150 - far * 44).toFixed(1)}" viewBox="0 0 280 ${(150 - far * 44).toFixed(1)}">${rect(0, 0, 280, 150, 'schist-pale')}${Array.from({ length: 130 }, () => { const x = random() * 280, y = random() * (150 - far * 44), turn = (random() - 0.5) * Math.PI * (1 - far * 0.93), long = 8 + random() * 9 + far * 5; return line(x - long * Math.cos(turn), y - long * Math.sin(turn), x + long * Math.cos(turn), y + long * Math.sin(turn), 'flake'); }).join('')}</svg>` + rect(30, 13 + far * 22, 280, 150 - far * 44, 'frame')
			+ (side ? [80, 170, 260].map(x => arrow(x, 2, x, 9 + far * 20, 'look-second') + arrow(x, 175, x, 167 - far * 20, 'look-second')).join('') : ''));
	}
	// A big crystal against the foliation
	function timing({ when }) {
		const box = 150, cx = 170, cy = 75, r = 40, around = y => x => y + (y < cy ? -1 : 1) * r * 1.02 * Math.exp(-(((x - cx) / (r * 1.5)) ** 2)) * Math.exp(-Math.abs(y - cy) / (r * 1.5)), flat = y => () => y, ys = Array.from({ length: 19 }, (_, i) => 4 + i * 8), big = path([0, 1, 2, 3, 4, 5].map(i => [cx + r * Math.cos(i * Math.PI / 3 + 0.26), cy + r * Math.sin(i * Math.PI / 3 + 0.26)]), 'garnet grain-edge', true);
		const inside = when === 'during' ? [-24, -14, -5, 5, 14, 24].map(d => { const points = Array.from({ length: 25 }, (_, i) => { const t = -1 + i / 12, room = Math.sqrt(Math.max(0, 1 - (d / r) ** 2)) * r * 0.86; return [cx + t * room, cy + d + 17 * Math.sin(t * Math.PI) * (1 - Math.abs(d) / 60)]; }).filter(([x, y]) => (x - cx) ** 2 + (y - cy) ** 2 < (r * 0.84) ** 2); return path(points, 'inside-line'); }).join('') : when === 'after' ? ys.filter(y => Math.abs(y - cy) < r * 0.82).map(y => { const room = Math.sqrt((r * 0.86) ** 2 - (y - cy) ** 2); return line(cx - room, y, cx + room, y, 'inside-line'); }).join('') : '';
		return svg(340, 152, { before: 'Foliation wrapping around a crystal', during: 'A crystal with S-shaped lines inside, joining the foliation', after: 'Straight foliation running through a crystal' }[when], `<svg x="0" y="1" width="340" height="150" viewBox="0 0 340 150">${rect(0, 0, 340, box, 'schist-pale')}${ys.map((y, i) => path(curve(when === 'after' ? flat(y) : when === 'during' ? x => around(y)(x) * 0.62 + y * 0.38 : around(y), 0, 340, 85), i % 2 ? 'mica-line' : 'mica-line-pale')).join('')}${big}${inside}</svg>` + rect(1, 1, 338, 150, 'frame'));
	}
	// Even grains, growing. hot is 1 to 5
	function mosaic({ hot }) {
		const roll = dice(9241), count = [330, 170, 84, 40, 20][hot - 1], spots = Array.from({ length: count }, () => [roll() * 340, roll() * 150]), looks = ['marble-one', 'marble-two', 'marble-three'];
		return svg(340, 152, `Grains of marble, ${['very fine', 'fine', 'medium', 'coarse', 'very coarse'][hot - 1]}`, `<svg x="0" y="1" width="340" height="150" viewBox="0 0 340 150">${spots.map(([x, y]) => { let shape = [[0, 0], [340, 0], [340, 150], [0, 150]]; for (const [a, b] of spots) if ((a !== x || b !== y) && Math.abs(a - x) < 130 && Math.abs(b - y) < 130) { shape = keep(shape, x - a, y - b, (x * x + y * y - a * a - b * b) / 2); if (shape.length < 3) break; } return shape.length > 2 ? path(shape, `${looks[Math.floor(roll() * 3)]} grain-edge`, true) : ''; }).join('')}</svg>` + rect(1, 1, 338, 150, 'frame'));
	}
	// A slope with foliation dipping out of it
	function slope({ dip, cut = 60 }) {
		const toe = [120, 150], top = [120 + 120 / Math.tan(cut * Math.PI / 180), 30], ground = [[0, 150], toe, top, [340, 30], [340, 190], [0, 190]], turn = Math.tan(dip * Math.PI / 180), lines = Array.from({ length: 36 }, (_, i) => -160 + i * 17).map(at => { const points = curve(x => at + 150 - turn * (x - 120), 0, 340, 170); const runs = [[]]; for (const [x, y] of points) if (y < 188 && y > (x < toe[0] ? 150 : x < top[0] ? 150 - (x - 120) * Math.tan(cut * Math.PI / 180) : 30)) runs.at(-1).push([x, y]); else if (runs.at(-1).length) runs.push([]); return runs.filter(run => run.length > 1).map(run => path(run, 'mica-line')).join(''); }).join('');  // in the rock, never across the air
		return svg(340, 192, `A ${cut} degree cut, with foliation dipping ${dip} degrees toward it`, path(ground, 'schist-pale', true) + (dip < cut && dip > 5 ? path(120 / turn + 120 > 340 ? [toe, top, [340, 30], [340, 150 - turn * 220]] : [toe, top, [120 + 120 / turn, 30]], 'loose', true) : '') + lines + path([[0, 150], toe, top, [340, 30]], 'series ink') + text(50, 142, 'road', 'small'));
	}

	return { ...figures, facies, aluminium, close, zones, rim, garnet, belt, flakes, timing, mosaic, slope };
})();
