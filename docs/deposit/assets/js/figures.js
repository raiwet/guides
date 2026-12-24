// The drawings, as SVG. Nothing here touches the page. Colours are classes, in style.css.
//   section    one deposit, cut open: sections.js
//   enriched   how many times richer than ordinary rock it has to be
//   settings   where on Earth each kind forms
//   depth      how deep each kind forms
//   rings      what changes going out from the middle of a porphyry
//   worth      what a deposit holds, against others
//   bars       a few named bars
const Figures = (function () {
	const fixed = value => (Math.abs(value) < 0.05 ? 0 : value).toFixed(1);
	const safe = words => String(words).replace(/[&<>"]/g, sign => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[sign]);
	const pathOf = (points, closed) => `M${points.map(([x, y]) => `${fixed(x)} ${fixed(y)}`).join('L')}${closed ? 'Z' : ''}`;
	// A smooth curve through every point
	function smooth(points, closed) {
		const at = i => closed ? points[(i + points.length) % points.length] : points[Math.min(points.length - 1, Math.max(0, i))];
		let made = `M${fixed(points[0][0])} ${fixed(points[0][1])}`;
		for (let i = 0; i < points.length - (closed ? 0 : 1); i++) { const [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)]; made += `C${fixed(b[0] + (c[0] - a[0]) / 6)} ${fixed(b[1] + (c[1] - a[1]) / 6)} ${fixed(c[0] - (d[0] - b[0]) / 6)} ${fixed(c[1] - (d[1] - b[1]) / 6)} ${fixed(c[0])} ${fixed(c[1])}`; }
		return made + (closed ? 'Z' : '');
	}
	const text = (x, y, words, name = '') => `<text x="${fixed(x)}" y="${fixed(y)}" class="${name}">${safe(words)}</text>`;
	const rect = (x, y, wide, tall, name, round = 0) => `<rect x="${fixed(x)}" y="${fixed(y)}" width="${fixed(Math.max(0, wide))}" height="${fixed(Math.max(0, tall))}" rx="${round}" class="${name}"/>`;
	const line = (x1, y1, x2, y2, name) => `<path d="${pathOf([[x1, y1], [x2, y2]])}" class="${name}"/>`;
	const dot = (x, y, name, size = 5) => `<circle cx="${fixed(x)}" cy="${fixed(y)}" r="${size}" class="${name}"/>`;
	const svg = (wide, tall, label, inside) => `<svg viewBox="0 0 ${wide} ${tall}" role="img" aria-label="${safe(label)}">${inside}</svg>`;
	const clamp = (value, low, high) => Math.min(high, Math.max(low, value));
	const say = value => { if (value === 0) return '0'; const rounded = Number(value.toPrecision(3)), size = Math.floor(Math.log10(Math.abs(rounded))); return size >= 3 ? rounded.toLocaleString('en-CA') : rounded.toFixed(Math.max(0, 2 - size)).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, ''); };
	const pointsOf = list => list.split(' ').map(pair => pair.split(',').map(Number));

	// quiet leaves out the words, for a problem
	let drawn = 0;
	function section({ id, quiet }) {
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
		return svg(340, 214, quiet ? 'A deposit, cut open and seen from the side' : `${name}, cut open and seen from the side`, `<clipPath id="${clip}"><rect width="340" height="210" rx="10"/></clipPath><g clip-path="url(#${clip})">${shapes}</g>`);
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
			+ text(60, 50, 'Ocean', 'section-word') + text(150, 50, 'Volcanoes', 'section-word') + text(256, 42, 'Mountains', 'section-word') + text(340, 56, 'Old continent', 'section-word') + text(188, 190, 'Sinking plate', 'section-word') + dot(...PLACES[at], 'spot', 9));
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
		return svg(340, 180, 'A porphyry from above, in rings', [...RINGS].reverse().map(([name, , to]) => `<ellipse cx="170" cy="90" rx="${fixed(to * 1.6)}" ry="${fixed(to * 0.86)}" class="rock ${name}"/>`).join('') + line(170, 90, 334, 90, 'grid') + dot(X(at), 90, 'spot', 9));
	}

	// lines are known deposits, spot is yours: [{ name, tonnes (Mt), grade }]
	function worth({ known, spot, unit }) {
		const wide = 340, tall = 250, left = 44, right = 20, top = 10, bottom = 38, all = [...known, spot], low = Math.floor(Math.log10(Math.min(...all.map(({ tonnes }) => tonnes)))), high = Math.ceil(Math.log10(Math.max(...all.map(({ tonnes }) => tonnes))) + 1e-9), down = Math.floor(Math.log10(Math.min(...all.map(({ grade }) => grade)))), up = Math.max(down + 1, Math.ceil(Math.log10(Math.max(...all.map(({ grade }) => grade))) + 1e-9));
		const X = value => left + (Math.log10(value) - low) / Math.max(1, high - low) * (wide - left - right), Y = value => top + (up - Math.log10(value)) / (up - down) * (tall - top - bottom), ten = (from, to) => Array.from({ length: to - from + 1 }, (_, i) => 10 ** (from + i));
		// Lines of equal metal run downhill
		const metal = spot.tonnes * spot.grade, ends = [10 ** low, 10 ** Math.max(high, low + 1)].map(tonnes => [tonnes, metal / tonnes]).map(([tonnes, grade]) => grade > 10 ** up ? [metal / 10 ** up, 10 ** up] : grade < 10 ** down ? [metal / 10 ** down, 10 ** down] : [tonnes, grade]);
		return svg(wide, tall, `Size against grade. Yours is ${say(spot.tonnes)} Mt at ${say(spot.grade)} ${unit}. ${known.map(({ name, tonnes, grade }) => `${name}: ${say(tonnes)} Mt at ${say(grade)}`).join('. ')}`, ten(low, Math.max(high, low + 1)).map(value => line(X(value), top, X(value), tall - bottom, 'grid') + text(X(value), tall - bottom + 15, say(value), 'axis-name')).join('') + ten(down, up).map(value => line(left, Y(value), wide - right, Y(value), 'grid') + text(left - 6, Y(value) + 4, say(value), 'axis-left')).join('')
			+ line(X(ends[0][0]), Y(ends[0][1]), X(ends[1][0]), Y(ends[1][1]), 'same-metal') + known.map(({ name, tonnes, grade }) => dot(X(tonnes), Y(grade), 'known', 5) + text(clamp(X(tonnes), left + 34, wide - 40), Y(grade) - 9, name, 'figure-note-over')).join('') + dot(X(spot.tonnes), Y(spot.grade), 'spot', 8) + text((wide + left) / 2, tall - 6, 'Million tonnes', 'axis-name') + `<text transform="translate(10 ${fixed((tall - bottom + top) / 2)}) rotate(-90)" class="axis-name">Grade, ${unit}</text>`);
	}

	function bars({ rows, unit = '' }) {
		const wide = 340, step = 34, left = 92, room = wide - left - 74, most = Math.max(...rows.map(({ value }) => value));
		return svg(wide, rows.length * step + 6, rows.map(({ name, value }) => `${name} ${say(value)}${unit}`).join(', '), rows.map(({ name, value }, i) => text(left - 8, i * step + 23, name, 'axis-left bar-name') + rect(left, i * step + 8, room * value / most, 20, 'bar', 4) + text(left + room * value / most + 7, i * step + 23, `${say(value)}${unit}`, 'bar-value')).join(''));
	}

	return { section, enriched, settings, depth, rings, worth, bars, say, RINGS };
})();
