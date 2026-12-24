// The drawings, as SVG. Nothing here touches the page. Colours are classes, in learn-parts.css and style.css.
//   graph, bars, ladder   from the shared Draw
//   cell       an animal, plant or bacterial cell, with one part picked out
//   soaked     a cell in salty or fresh water
//   strand     DNA, its message, and the protein it makes, three letters at a time
//   square     a Punnett square
//   dividing   chromosomes through mitosis or meiosis
//   tree       who's related to whom
//   clock      the Earth's history as one day
//   pyramid    the energy at each step of a food chain
const Figures = (function () {
	const { clamp, path, line, text, rect, dot, svg, arrow, say, figures } = Draw;
	const oval = (x, y, wide, tall, name, turn = 0) => `<ellipse cx="${x}" cy="${y}" rx="${wide}" ry="${tall}" class="${name}"${turn ? ` transform="rotate(${turn} ${x} ${y})"` : ''}/>`;

	function cell({ kind, part }) {
		const look = (id, plain) => `part ${id === part ? 'fill-second' : plain}`, edge = id => id === part ? 'edge-picked' : 'edge', dots = spots => spots.map(([x, y]) => dot(x, y, look('ribosome', 'fill-text'), part === 'ribosome' ? 4 : 2.6)).join(''), mito = (x, y, turn) => oval(x, y, 19, 9, look('mitochondrion', 'fill-third'), turn) + `<path d="M${x - 11} ${y}q3 -7 6 0t6 0t6 0" class="fold" transform="rotate(${turn} ${x} ${y})"/>`, packer = (x, y) => [0, 1, 2].map(i => rect(x + i * 3, y + i * 7, 38 - i * 6, 4.5, look('packer', 'fill-main'), 2.2)).join(''), nucleus = (x, y) => dot(x, y, look('nucleus', 'fill-main'), 31) + dot(x + 7, y - 5, 'fill-faint', 9);
		const draw = {
			animal: () => oval(170, 100, 150, 90, `fill-faint ${edge('membrane')}`) + nucleus(150, 95) + mito(238, 70, 20) + mito(80, 128, -25) + mito(222, 142, -10) + packer(196, 90) + dots([[96, 72], [112, 60], [128, 158], [170, 160], [262, 104], [270, 116], [92, 92], [186, 48], [252, 128], [150, 150]]),
			plant: () => rect(20, 10, 300, 180, `fill-soft ${edge('wall')}`, 14) + rect(29, 19, 282, 162, `fill-faint ${edge('membrane')}`, 10) + rect(116, 46, 128, 104, look('vacuole', 'fill-water'), 26) + nucleus(74, 66) + [[58, 142, 20], [108, 166, 0], [276, 60, 70], [276, 128, -60], [212, 166, 0], [170, 32, 0]].map(([x, y, turn]) => oval(x, y, 21, 10, look('chloroplast', 'fill-leaf'), turn)).join('') + mito(276, 158, 10) + mito(228, 32, 0) + packer(132, 154).replace(/y="(\d+)/g, (_, y) => `y="${Number(y) + 4}`) + dots([[118, 32], [48, 108], [92, 116], [98, 134], [256, 92], [294, 96], [252, 166]]),
			bacterium: () => `<path d="M286 100q14 -16 24 0t24 0" class="tail"/>` + rect(40, 46, 246, 108, `fill-soft ${edge('wall')}`, 54) + rect(48, 54, 230, 92, `fill-faint ${edge('membrane')}`, 46) + `<path d="M110 96c10 -30 40 10 60 -10s50 0 44 22s-40 -6 -56 12s-56 4 -48 -24z" class="${part === 'dna' ? 'thread thread-picked' : 'thread'}"/>` + dots([[84, 80], [92, 120], [120, 70], [150, 134], [190, 68], [206, 134], [236, 84], [246, 112], [74, 102], [176, 72]]),
		}[kind]();
		return svg(340, 200, `A ${kind === 'bacterium' ? 'bacterium' : `${kind} cell`}, with the ${Living.PARTS[part][0].toLowerCase()} picked out`, draw);
	}

	function soaked({ kind, outside }) {
		const pull = outside - 0.9, size = clamp(1 - pull * 0.35, 0.55, 1.35), isPlant = kind === 'plant', burst = !isPlant && outside < 0.3, from = pull > 0 ? 50 : 104, to = pull > 0 ? 104 : 50, sides = [[-1, 0], [1, 0], [0, -1], [0, 1]];
		return svg(340, 220, `A${isPlant ? ' plant' : 'n animal'} cell in water with ${say(outside)} percent salt`, rect(0, 0, 340, 220, 'fill-water', 10) + Array.from({ length: Math.round(outside * 26) }, (_, i) => { const x = 14 + (i * 89) % 312, y = 14 + (i * i * 37 + i * 53) % 192; return Math.hypot(x - 170, y - 110) > 88 ? dot(x, y, 'fill-second', 3) : ''; }).join('')
			+ (isPlant ? rect(96, 36, 148, 148, 'fill-none edge-thick', 12) + rect(170 - 70 * Math.min(1, size), 110 - 70 * Math.min(1, size), 140 * Math.min(1, size), 140 * Math.min(1, size), 'fill-leaf edge', 14) : `<circle cx="170" cy="110" r="${52 * size}" class="fill-main edge${burst ? ' broken' : ''}"/>`) + (Math.abs(pull) < 0.05 ? '' : sides.map(([x, y]) => arrow(170 + x * from, 110 + y * from * 0.86, 170 + x * to, 110 + y * to * 0.86, 'look-text')).join('')));
	}

	// letters: the DNA. changed: which letters to pick out
	function strand({ letters, changed = [], hide = false }) {
		const each = 24, all = [...letters], left = 170 - all.length * each / 2, codons = Genes.threes(letters);
		let stopped = false;
		return svg(340, 168, `DNA reading ${letters}${hide ? '' : `, which makes ${codons.map(three => Living.ACIDS[Genes.acid(three)]).join(', ')}`}`, text(170, 12, 'DNA', 'small') + all.map((letter, i) => rect(left + i * each + 1.5, 18, each - 3, 26, changed.includes(i) ? 'fill-second' : `base-${letter}`, 5) + text(left + i * each + each / 2, 36, letter, changed.includes(i) ? 'on-colour' : 'on-pale')).join('') + text(170, 62, 'message (RNA)', 'small') + [...Genes.message(letters)].map((letter, i) => text(left + i * each + each / 2, 80, hide ? '?' : letter, 'strong')).join('')
			+ codons.map((three, i) => { const x = left + i * 3 * each, name = Living.ACIDS[Genes.acid(three)], wasStopped = stopped; stopped ||= name === 'Stop'; return path([[x + 4, 88], [x + 4, 94], [x + 3 * each - 4, 94], [x + 3 * each - 4, 88]], 'outline') + (hide ? text(x + 1.5 * each, 124, '?', 'strong') : wasStopped ? text(x + 1.5 * each, 124, 'not made', 'small') : name === 'Stop' ? rect(x + 8, 106, 3 * each - 16, 28, 'fill-second', 6) + text(x + 1.5 * each, 124, 'Stop', 'on-colour') : (i ? line(x - 8, 120, x + 8, 120, 'series look-main') : '') + rect(x + 8, 106, 3 * each - 16, 28, 'fill-main', 14) + text(x + 1.5 * each, 124, name, 'on-colour')); }).join('') + text(170, 156, 'protein', 'small'));
	}

	function square({ across, down, square: made }) {
		const count = across.length, cell = Math.min(62, 280 / count), left = 170 - count * cell / 2 + 12, top = 26, small = count > 4;
		return svg(340, top + count * cell + 6, `A Punnett square, ${count} by ${count}`, across.map((name, i) => text(left + (i + 0.5) * cell, 18, name, small ? 'small strong' : 'strong')).join('') + down.map((name, i) => text(left - 8, top + (i + 0.5) * cell + 4, name, `${small ? 'small ' : ''}strong at-end`)).join('') + made.map((row, i) => row.map((kind, j) => { const shows = (kind.match(/../g) ?? []).filter(([a]) => a === a.toUpperCase()).length / (kind.length / 2); return rect(left + j * cell + 1.5, top + i * cell + 1.5, cell - 3, cell - 3, shows === 1 ? 'fill-main' : shows === 0 ? 'fill-faint' : 'fill-soft', 5) + text(left + (j + 0.5) * cell, top + (i + 0.5) * cell + 4, kind, `${shows === 1 ? 'on-colour' : 'strong'}${small ? ' tiny' : ''}`); }).join('')).join(''));
	}

	// Two pairs of chromosomes: a long pair and a short pair, one of each from each parent
	function dividing({ kind }) {
		const one = (x, y, long, look, double) => { const size = long ? 17 : 10; return double ? line(x - 4, y - size, x + 4, y + size, `chromosome ${look}`) + line(x + 4, y - size, x - 4, y + size, `chromosome ${look}`) : line(x, y - size, x, y + size, `chromosome ${look}`); }, ring = (x, y, size) => dot(x, y, 'fill-faint edge', size), mum = 'look-main', dad = 'look-second';
		const start = ring(170, 36, 32) + one(156, 36, true, mum) + one(166, 36, true, dad) + one(177, 36, false, mum) + one(187, 36, false, dad), copied = ring(170, 116, 34) + one(151, 116, true, mum, true) + one(165, 116, true, dad, true) + one(178, 116, false, mum, true) + one(191, 116, false, dad, true), first = arrow(170, 70, 170, 80, 'look-text');
		if (kind === 'mitosis') return svg(340, 236, 'One cell copies its chromosomes and splits into two the same', start + first + copied + arrow(150, 150, 112, 172, 'look-text') + arrow(190, 150, 228, 172, 'look-text') + [92, 248].map(x => ring(x, 202, 32) + one(x - 14, 202, true, mum) + one(x - 4, 202, true, dad) + one(x + 7, 202, false, mum) + one(x + 17, 202, false, dad)).join(''));
		return svg(340, 316, 'One cell copies its chromosomes and splits twice, into four with half each', start + first + copied + arrow(146, 148, 112, 166, 'look-text') + arrow(194, 148, 228, 166, 'look-text') + ring(92, 196, 30) + one(82, 196, true, mum, true) + one(102, 196, false, dad, true) + ring(248, 196, 30) + one(238, 196, true, dad, true) + one(258, 196, false, mum, true) + [[92, mum, dad], [248, dad, mum]].flatMap(([x, a, b]) => [-38, 38].map(off => arrow(x + off * 0.35, 228, x + off * 0.7, 246, 'look-text') + ring(x + off, 280, 28) + one(x + off - 8, 280, true, a) + one(x + off + 9, 280, false, b))).join(''));
	}

	// split: [left, right], nested, with names at the ends. Each split sits further left the older it is
	function tree({ split, picked = [] }) {
		const names = [], high = 30, depth = node => Array.isArray(node) ? 1 + Math.max(...node.map(depth)) : 0, deep = depth(split), step = 200 / deep;
		function draw(node) {
			if (!Array.isArray(node)) { names.push(node); const y = names.length * high - 8; return { x: 222, y, made: text(230, y + 5, node, `at-start bar-name${picked.includes(node) ? ' strong' : ''}`) + dot(222, y, picked.includes(node) ? 'fill-second' : 'fill-main', 4) }; }
			const [one, two] = node.map(draw), x = 222 - depth(node) * step, y = (one.y + two.y) / 2;
			return { x, y, made: one.made + two.made + path([[one.x, one.y], [x, one.y], [x, two.y], [two.x, two.y]], 'series look-main') };
		}
		const { x, y, made } = draw(split);
		return svg(340, names.length * high + 26, `A family tree of ${names.join(', ')}`, line(x - 12, y, x, y, 'series look-main') + made + text(8, names.length * high + 20, 'long ago', 'at-start small') + text(222, names.length * high + 20, 'now', 'small'));
	}

	function clock({ ago }) {
		const middle = [170, 106], far = 82, at = (share, size) => [middle[0] + size * Math.sin(share * 2 * Math.PI), middle[1] - size * Math.cos(share * 2 * Math.PI)], share = 1 - ago / 4540, arc = Array.from({ length: 73 }, (_, i) => at(share * i / 72, far));
		return svg(340, 212, `The Earth’s history as one day, at ${time(ago)}`, dot(...middle, 'fill-faint', far) + (share > 0.002 ? path([middle, ...arc], 'fill-soft', true) : '') + Living.EVENTS.map(event => dot(...at(1 - event.ago / 4540, far), 'spot fill-main', 5)).join('') + line(...middle, ...at(share, far - 4), 'series look-second') + dot(...at(share, far), 'spot fill-second', 8) + [[0, 'midnight'], [0.25, '6 am'], [0.5, 'noon'], [0.75, '6 pm']].map(([share, name]) => { const [x, y] = at(share, far + 14); return text(x + (share === 0.25 ? 12 : share === 0.75 ? -12 : 0), y + 4, name, 'small'); }).join(''));
	}
	function time(ago) { const seconds = Math.min(86399, Math.round((1 - ago / 4540) * 86400)), hour = Math.floor(seconds / 3600), minute = Math.floor(seconds % 3600 / 60), second = seconds % 60; return `${hour % 12 || 12}:${String(minute).padStart(2, '0')}${hour === 23 && minute > 57 ? `:${String(second).padStart(2, '0')}` : ''} ${hour < 12 ? 'am' : 'pm'}`; }

	function pyramid({ rows }) {
		const high = 40, most = rows[0].value;
		return svg(340, rows.length * high + 4, `Energy at each step: ${rows.map(({ name, value }) => `${name} ${say(value)}`).join(', ')}`, rows.map(({ name, value }, i) => { const y = (rows.length - 1 - i) * high + 2, wide = Math.max(3, Math.sqrt(value / most) * 176); return rect(222 - wide / 2, y, wide, high - 5, i ? 'fill-main' : 'fill-leaf', 5) + text(4, y + 15, name, 'bar-name at-start') + text(4, y + 30, say(value), 'at-start strong'); }).join(''));
	}

	return { ...figures, cell, soaked, strand, square, dividing, tree, clock, time, pyramid };
})();
