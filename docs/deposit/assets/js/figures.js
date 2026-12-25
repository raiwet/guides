// The drawings, as SVG. Nothing here touches the page. Colours are classes, in style.css.
//   section    one deposit, cut open: sections.js
//   enriched   how many times richer than ordinary rock it has to be
//   settings   where on Earth each kind forms
//   depth      how deep each kind forms
//   rings      what changes going out from the middle of a porphyry
//   worth      what a deposit holds, against others
//   bars       a few named bars
//   texture    ore up close
//   map        where Saskatchewan's deposits are, roughly
//   blanket    copper washed down from the top into a richer layer
//   rows       named bars from learn-parts.js. ladder, timeline, flow and cells are from there too
const Figures = (function () {
	const { fixed, safe, text, rect, line, dot, svg, clamp } = Draw;
	const pathOf = (points, closed) => `M${points.map(([x, y]) => `${fixed(x)} ${fixed(y)}`).join('L')}${closed ? 'Z' : ''}`;
	// A smooth curve through every point
	function smooth(points, closed) {
		const at = i => closed ? points[(i + points.length) % points.length] : points[Math.min(points.length - 1, Math.max(0, i))];
		let made = `M${fixed(points[0][0])} ${fixed(points[0][1])}`;
		for (let i = 0; i < points.length - (closed ? 0 : 1); i++) { const [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)]; made += `C${fixed(b[0] + (c[0] - a[0]) / 6)} ${fixed(b[1] + (c[1] - a[1]) / 6)} ${fixed(c[0] - (d[0] - b[0]) / 6)} ${fixed(c[1] - (d[1] - b[1]) / 6)} ${fixed(c[0])} ${fixed(c[1])}`; }
		return made + (closed ? 'Z' : '');
	}
	const say = value => { if (value === 0) return '0'; const rounded = Number(value.toPrecision(3)), size = Math.floor(Math.log10(Math.abs(rounded))); return size >= 3 ? rounded.toLocaleString('en-CA') : rounded.toFixed(Math.max(0, 2 - size)).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, ''); };
	const pointsOf = list => list.split(' ').map(pair => pair.split(',').map(Number));

	// quiet leaves out the words, for a problem
	let drawn = 0;
	// flip turns it upside down, and then it's always quiet
	function section({ id, quiet, flip }) {
		if (flip) quiet = true;
		const { name } = Deposits.find(id), clip = `section-${++drawn}`;
		const shapes = Sections[id].map(([kind, ...rest]) => {
			if (kind === 'word') return quiet || !rest[2] ? '' : text(rest[0], rest[1], rest[2], `section-word${rest[3] && rest[3] !== 'middle' ? ` at-${rest[3]}` : ''}`);
			if (kind === 'pointer') { const [from, to] = pointsOf(rest[0]); return quiet ? '' : line(...from, ...to, 'pointer') + dot(...to, 'pointer-end', 2.2); }
			const [name, where, to] = rest;
			if (kind === 'bed') return rect(0, where, 340, to - where, `rock ${name}`);
			if (kind === 'area') return `<path d="${pathOf(pointsOf(where), true)}" class="rock ${name}"/>`;
			if (kind === 'blob') return `<path d="${smooth(pointsOf(where), true)}" class="rock ${name}"/>`;
			const points = pointsOf(where), [a, b] = points.slice(-2);
			const head = name === 'flow' ? (() => { const long = Math.hypot(b[0] - a[0], b[1] - a[1]), [x, y] = [(b[0] - a[0]) / long, (b[1] - a[1]) / long]; return `<path d="${pathOf([[b[0] + x * 4, b[1] + y * 4], [b[0] - x * 5 - y * 4.5, b[1] - y * 5 + x * 4.5], [b[0] - x * 5 + y * 4.5, b[1] - y * 5 - x * 4.5]], true)}" class="flow-head"/>`; })() : '';
			return `<path d="${smooth(points)}" class="stroke ${name}"/>${head}`;
		}).join('');
		return svg(340, 214, quiet ? 'A deposit, cut open and seen from the side' : `${name}, cut open and seen from the side`, `<clipPath id="${clip}"><rect width="340" height="210" rx="10"/></clipPath><g clip-path="url(#${clip})"><g${flip ? ' transform="translate(0 210) scale(1 -1)"' : ''}>${shapes}</g></g>`);
	}

	// rows: [{ name, times }], on a log scale
	function enriched({ rows, picked }) {
		const wide = 340, step = 26, left = 84, X = times => left + Math.log10(Math.max(1, times)) / 5 * (wide - left - 14);
		return svg(wide, rows.length * step + 26, rows.map(({ name, times }) => `${name}: ${say(times)} times`).join(', '), [1, 10, 100, 1000, 10000, 100000].map(times => line(X(times), 0, X(times), rows.length * step + 4, 'grid') + text(X(times), rows.length * step + 20, times >= 1000 ? `${times / 1000}k` : times, 'axis-name')).join('')
			+ rows.map(({ name, times }, i) => text(left - 8, i * step + 19, name, 'axis-left bar-name') + rect(left, i * step + 5, X(times) - left, 18, `bar${picked && picked !== name ? ' bar-faint' : ''}`, 4)).join(''));
	}

	// at: which place is lit up
	const PLACES = { ridge: [44, 76], arc: [152, 78], behind: [214, 87], belt: [256, 92], craton: [354, 118], basin: [330, 78] };
	function settings({ at }) {
		return svg(400, 200, `The Earth, cut open. The spot marked is the ${at}`, rect(0, 0, 400, 200, 'rock air', 10) + rect(0, 92, 400, 108, 'rock mantle') + `<path d="${smooth(pointsOf('-20,84 30,78 44,72 60,80 110,86 136,96 136,112 90,104 44,92 -20,104'), true)}" class="rock mafic"/><path d="${smooth(pointsOf('126,92 150,120 176,176 192,214 172,214 156,176 136,136 110,106'), true)}" class="rock mafic"/><path d="${smooth(pointsOf('128,92 148,62 176,60 200,82 226,80 256,54 286,66 330,68 420,64 420,150 330,152 250,146 196,128 160,116'), true)}" class="rock gneiss"/><path d="${smooth(pointsOf('196,82 214,84 230,80 226,94 204,96'), true)}" class="rock sediment"/><path d="${smooth(pointsOf('292,67 330,70 372,66 366,88 330,92 300,84'), true)}" class="rock sandstone"/><path d="${smooth(pointsOf('142,112 150,90 160,112 154,124'), true)}" class="rock magma"/><path d="${smooth(pointsOf('32,100 44,78 56,100 44,112'), true)}" class="rock magma"/><path d="${pathOf(pointsOf('0,58 128,58 128,92 110,86 60,80 44,72 30,78 0,82'), true)}" class="rock water"/>`
			+ text(60, 50, 'Ocean', 'section-word') + text(150, 50, 'Volcanoes', 'section-word') + text(256, 42, 'Mountains', 'section-word') + text(340, 56, 'Old continent', 'section-word') + text(188, 190, 'Sinking plate', 'section-word') + dot(...PLACES[at], 'spot fill-second', 9));
	}

	// rows: [{ id, name, from, to }] in km
	function depth({ rows, at }) {
		const wide = 340, tall = 236, left = 34, top = 26, most = 12, Y = km => top + Math.sqrt(km / most) * (tall - top - 8), size = (wide - left - 6) / rows.length;
		return svg(wide, tall, rows.map(({ name, from, to }) => `${name}: ${from} to ${to} km`).join(', '), [0, 1, 3, 6, 12].map(km => line(left, Y(km), wide - 4, Y(km), km ? 'grid' : 'ground') + text(left - 6, Y(km) + 4, km, 'axis-left')).join('') + rows.map(({ name, from, to }, i) => rect(left + i * size + 5, Y(from), size - 10, Y(to) - Y(from), `bar${at >= from && at <= to ? '' : ' bar-faint'}`, 8) + name.split(' ').map((word, j) => text(left + (i + 0.5) * size, (Y(from) + Y(to)) / 2 + 4 + (j - (name.split(' ').length - 1) / 2) * 13, word, `depth-name${at >= from && at <= to ? ' depth-name-in' : ''}`)).join('')).join('') + line(left, Y(at), wide - 4, Y(at), 'marker') + text(left, 14, 'km down', 'axis-name at-start'));
	}

	// at: from 0 in the middle to 100 at the edge
	const RINGS = [['potassic', 0, 25], ['ore', 25, 45], ['phyllic', 45, 72], ['propylitic', 72, 100]];
	function rings({ at }) {
		const X = part => 170 + part * 1.6;
		return svg(340, 180, 'A porphyry from above, in rings', [...RINGS].reverse().map(([name, , to]) => `<ellipse cx="170" cy="90" rx="${fixed(to * 1.6)}" ry="${fixed(to * 0.86)}" class="rock ${name}"/>`).join('') + line(170, 90, 334, 90, 'grid') + dot(X(at), 90, 'spot fill-second', 9));
	}

	// lines are known deposits, spot is yours: [{ name, tonnes (Mt), grade }]
	function worth({ known, spot, unit }) {
		const wide = 340, tall = 250, left = 44, right = 20, top = 10, bottom = 38, all = [...known, spot], low = Math.floor(Math.log10(Math.min(...all.map(({ tonnes }) => tonnes)))), high = Math.ceil(Math.log10(Math.max(...all.map(({ tonnes }) => tonnes))) + 1e-9), down = Math.floor(Math.log10(Math.min(...all.map(({ grade }) => grade)))), up = Math.max(down + 1, Math.ceil(Math.log10(Math.max(...all.map(({ grade }) => grade))) + 1e-9));
		const X = value => left + (Math.log10(value) - low) / Math.max(1, high - low) * (wide - left - right), Y = value => top + (up - Math.log10(value)) / (up - down) * (tall - top - bottom), ten = (from, to) => Array.from({ length: to - from + 1 }, (_, i) => 10 ** (from + i));
		// Lines of equal metal run downhill
		const metal = spot.tonnes * spot.grade, ends = [10 ** low, 10 ** Math.max(high, low + 1)].map(tonnes => [tonnes, metal / tonnes]).map(([tonnes, grade]) => grade > 10 ** up ? [metal / 10 ** up, 10 ** up] : grade < 10 ** down ? [metal / 10 ** down, 10 ** down] : [tonnes, grade]);
		return svg(wide, tall, `Size against grade. Yours is ${say(spot.tonnes)} Mt at ${say(spot.grade)} ${unit}. ${known.map(({ name, tonnes, grade }) => `${name}: ${say(tonnes)} Mt at ${say(grade)}`).join('. ')}`, ten(low, Math.max(high, low + 1)).map(value => line(X(value), top, X(value), tall - bottom, 'grid') + text(X(value), tall - bottom + 15, say(value), 'axis-name')).join('') + ten(down, up).map(value => line(left, Y(value), wide - right, Y(value), 'grid') + text(left - 6, Y(value) + 4, say(value), 'axis-left')).join('')
			+ line(X(ends[0][0]), Y(ends[0][1]), X(ends[1][0]), Y(ends[1][1]), 'same-metal') + known.map(({ name, tonnes, grade }) => dot(X(tonnes), Y(grade), 'known', 5) + text(clamp(X(tonnes), left + 34, wide - 40), Y(grade) - 9, name, 'figure-note-over')).join('') + dot(X(spot.tonnes), Y(spot.grade), 'spot fill-second', 8) + text((wide + left) / 2, tall - 6, 'Million tonnes', 'axis-name') + `<text transform="translate(10 ${fixed((tall - bottom + top) / 2)}) rotate(-90)" class="axis-name">Grade, ${unit}</text>`);
	}

	// ── Ore up close ─────────────────────────────
	// The same scatter every time
	const scatter = (many, seed = 7) => { let at = seed; const next = () => (at = at * 48271 % 2147483647) / 2147483647; next(); return Array.from({ length: many }, () => [next(), next(), next()]); };
	const TEXTURES = {
		massive: () => rect(0, 0, 340, 170, 'rock ore') + scatter(46).map(([x, y, z]) => `<ellipse cx="${fixed(x * 340)}" cy="${fixed(y * 170)}" rx="${fixed(4 + z * 9)}" ry="${fixed(3 + z * 5)}" class="ore-dark"/>`).join(''),
		net: () => rect(0, 0, 340, 170, 'rock ore') + Array.from({ length: 77 }, (_, i) => { const [a, b, c] = scatter(77)[i], x = (i % 11) * 32 + (Math.floor(i / 11) % 2 ? 16 : 0) + a * 6, y = Math.floor(i / 11) * 26 + 4 + b * 5; return `<ellipse cx="${fixed(x)}" cy="${fixed(y)}" rx="${fixed(12 + c * 2.5)}" ry="${fixed(9 + a * 2.5)}" class="rock ultramafic"/>`; }).join(''),
		specks: () => rect(0, 0, 340, 170, 'rock granite') + scatter(90).map(([x, y, z]) => dot(x * 340, y * 170, 'rock ore', 1.5 + z * 3)).join(''),
		stockwork: () => rect(0, 0, 340, 170, 'rock granite') + scatter(26).map(([x, y, z]) => { const turn = z * Math.PI, long = 70 + x * 80; return line(x * 340 - Math.cos(turn) * long, y * 170 - Math.sin(turn) * long, x * 340 + Math.cos(turn) * long, y * 170 + Math.sin(turn) * long, `stroke ${z > 0.45 ? 'quartz-vein' : 'ore-thin'}`); }).join(''),
		banded: () => rect(0, 0, 340, 170, 'rock volcanic') + [[54, 'clay'], [66, 'quartz-white'], [82, 'ore'], [90, 'quartz-white'], [112, 'clay'], [122, 'quartz-white'], [146, 'ore'], [152, 'quartz-white']].map(([x, look]) => rect(x, 0, 340 - 2 * x, 170, `rock ${look}`)).join('') + rect(164, 40, 12, 90, 'rock vug', 6),
		crusts: () => rect(0, 0, 340, 170, 'rock quartz-white') + [[150, 'clay'], [118, 'quartz-white'], [96, 'ore'], [84, 'quartz-white'], [52, 'clay'], [30, 'volcanic']].map(([high, look], j) => `<path d="M0 0H340V${high - 14}${Array.from({ length: 5 }, (_, i) => `A36 ${26 - j} 0 0 1 ${340 - (i + 1) * 68} ${high - 14}`).join('')}Z" class="rock ${look}"/>`).join(''),
		bladed: () => rect(0, 0, 340, 170, 'rock vug') + scatter(38).map(([x, y, z]) => { const turn = z * Math.PI, long = 40 + y * 34; return line(x * 340 - Math.cos(turn) * long, y * 170 - Math.sin(turn) * long, x * 340 + Math.cos(turn) * long, y * 170 + Math.sin(turn) * long, 'stroke blade'); }).join('') + scatter(9, 31).map(([x, y]) => dot(x * 320 + 10, y * 150 + 10, 'rock ore', 3)).join(''),
		crackseal: () => rect(0, 0, 340, 170, 'rock propylitic') + rect(0, 24, 340, 122, 'rock quartz-white') + Array.from({ length: 9 }, (_, i) => `<path d="${smooth([[-5, 34 + i * 13], [80, 31 + i * 13 + i % 3], [170, 36 + i * 13 - i % 2 * 2], [260, 32 + i * 13], [345, 35 + i * 13]])}" class="stroke sliver"/>`).join('') + scatter(12, 5).map(([x, , z]) => dot(x * 340, 34 + Math.floor(z * 9) * 13, 'rock ore', 3)).join(''),
		breccia: () => rect(0, 0, 340, 170, 'rock ore') + scatter(28).map(([a, b, c], i) => { const x = (i % 7) * 50 + 22 + a * 12, y = Math.floor(i / 7) * 44 + 18 + b * 8; return `<path d="${pathOf([0, 1, 2, 3, 4].map(k => { const turn = (k + c) / 5 * 2 * Math.PI, far = 15 + ((k * 7 + i * 3) % 5) * 2; return [x + Math.cos(turn) * far, y + Math.sin(turn) * far * 0.85]; }), true)}" class="rock ${i % 3 ? 'gneiss' : 'granite'}"/>`; }).join(''),
		laminated: () => rect(0, 0, 340, 170, 'rock shale') + Array.from({ length: 13 }, (_, i) => rect(0, 6 + i * 13, 340, [2, 5, 3, 6][i % 4], `rock ${i % 5 === 3 ? 'zinc' : 'ore'}`)).join(''),
		spongy: () => rect(0, 0, 340, 170, 'rock quartz-white') + scatter(40).map(([x, y, z]) => `<rect x="${fixed(x * 325)}" y="${fixed(y * 158)}" width="${fixed(8 + z * 12)}" height="${fixed(6 + z * 7)}" rx="1.5" transform="rotate(${fixed(z * 70 - 35)} ${fixed(x * 325)} ${fixed(y * 158)})" class="rock vug"/>`).join('') + scatter(8, 77).map(([x, y]) => dot(x * 330, y * 160, 'rock ore', 2.6)).join(''),
	};
	function texture({ draw }) {
		const clip = `section-${++drawn}`;
		return svg(340, 172, 'Ore, seen up close', `<clipPath id="${clip}"><rect width="340" height="170" rx="10"/></clipPath><g clip-path="url(#${clip})">${TEXTURES[draw]()}</g>`);
	}

	// ── Saskatchewan, roughly ────────────────────
	// spots: [{ name, at: [north, east] }]. picked is one of their names
	const BASIN = '-110,59.1 -108,59.25 -106,59.2 -104.5,58.9 -103.6,58.3 -104.2,57.6 -105.5,57.1 -107.2,56.85 -108.8,57.15 -109.5,57.45 -110,57.4', EDGE = '-110,56.7 -107.5,55.6 -105.3,54.95 -102,54.55';
	function map({ spots, picked }) {
		// It narrows to the north, as it does on the ground
		const at = ([north, east]) => [120 + (east + 106) * 25 * Math.cos(north * Math.PI / 180) / Math.cos(54 * Math.PI / 180) * 1.02, 12 + (60 - north) * 32], there = list => pointsOf(list).map(([east, north]) => at([north, east])), one = spots.find(({ name }) => name === picked), side = [60, 57, 54, 51, 49];
		const west = side.map(north => at([north, -110])), east = side.map(north => at([north, -101.8])).reverse(), shield = [at([60, -110]), ...there(EDGE), at([54.55, -101.8]), at([57, -101.8]), at([60, -101.8])];
		return svg(340, 382, `Saskatchewan, with ${picked} marked`, `<path d="${pathOf([...west, ...east], true)}" class="rock sediment"/><path d="${pathOf(shield, true)}" class="rock gneiss"/><path d="${smooth(there(BASIN), true)}" class="rock sandstone"/>` + text(...at([58.35, -107.2]), 'Athabasca', 'section-word') + text(...at([56.35, -103.6]), 'Shield', 'section-word') + text(...at([52.9, -107.7]), 'Prairie', 'section-word') + dot(...at([50.45, -104.6]), 'town', 2.5) + text(at([50.45, -104.6])[0] + 5, at([50.45, -104.6])[1] + 13, 'Regina', 'small on-pale at-start') + dot(...at([52.13, -106.67]), 'town', 2.5) + text(at([52.13, -106.67])[0] - 5, at([52.13, -106.67])[1] - 4, 'Saskatoon', 'small on-pale at-end')
			+ spots.filter(({ name }) => name !== picked).map(spot => dot(...at(spot.at), 'known', 5)).join('') + (one ? dot(...at(one.at), 'spot fill-second', 9) + line(at(one.at)[0] + 9, at(one.at)[1], 238, at(one.at)[1], 'pointer-soft') + Draw.lines(242, at(one.at)[1] + 4, one.name, 13, 'strong at-start') : ''));
	}

	// Metres of each layer, and the copper in it
	function blanket({ cap, rich, layer, fresh, capGrade }) {
		const all = cap + layer + 60, tall = 220, Y = down => 8 + down / all * (tall - 16), most = Math.max(rich, fresh) * 1.15;
		return svg(340, tall, `A leached cap ${cap} m thick at ${say(capGrade)}% copper, then ${layer} m at ${say(rich)}%, then fresh rock at ${say(fresh)}%`, [[0, cap, capGrade, 'weathered', 'Leached cap'], [cap, cap + layer, rich, 'ore', 'Richer blanket'], [cap + layer, all, fresh, 'granite', 'As it formed']].map(([from, to, grade, look, name]) => rect(6, Y(from), 122, Y(to) - Y(from), `rock ${look}`) + text(67, (Y(from) + Y(to)) / 2 + 4, name, 'section-word') + rect(140, Y(from) + 3, grade / most * 130, Y(to) - Y(from) - 6, 'fill-main', 3) + text(148 + grade / most * 130, (Y(from) + Y(to)) / 2 + 5, `${say(grade)}%`, 'bar-value')).join(''));
	}

	function bars({ rows, unit = '' }) {
		const wide = 340, step = 34, left = 92, room = wide - left - 74, most = Math.max(...rows.map(({ value }) => value));
		return svg(wide, rows.length * step + 6, rows.map(({ name, value }) => `${name} ${say(value)}${unit}`).join(', '), rows.map(({ name, value }, i) => text(left - 8, i * step + 23, name, 'axis-left bar-name') + rect(left, i * step + 8, room * value / most, 20, 'bar', 4) + text(left + room * value / most + 7, i * step + 23, `${say(value)}${unit}`, 'bar-value')).join(''));
	}

	return { ...Draw.figures, rows: Draw.figures.bars, texture, map, blanket, section, enriched, settings, depth, rings, worth, bars, say, RINGS };
})();
