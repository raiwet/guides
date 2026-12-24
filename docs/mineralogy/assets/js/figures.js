// The drawings, as SVG. Nothing here touches the page. Colours are classes, in style.css, unless they're worked out.
//   bars       a few named bars
//   frames     how silica tetrahedra join, seen from above
//   breaks     a crystal end-on, with its cleavages
//   ladder     minerals and scratching tools, up the hardness scale
//   crystal    a crystal you can turn
//   edge       a grain's outline, darker the more it stands out, with its bright line
//   chart      interference colours, against thickness
//   view       what you see down the microscope: a rock, or one grain, in plain light or crossed
//   cone       the figure with the extra lens in
//   phases     kyanite, andalusite and sillimanite, by heat and pressure
//   sea        a drying sea, and what it leaves
//   change     what a mineral turns into
const Figures = (function () {
	const { SLIDES, slideOf, ROCKS, BREAKS, CRYSTALS, TOOLS, handOf, CHANGES, SALTS } = Minerals;
	const radians = degrees => degrees * Math.PI / 180, fixed = value => (Math.abs(value) < 0.05 ? 0 : value).toFixed(1);
	const safe = words => String(words).replace(/[&<>"]/g, sign => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[sign]);
	const shape = (points, closed) => `M${points.map(([x, y]) => `${fixed(x)} ${fixed(y)}`).join('L')}${closed ? 'Z' : ''}`;
	const path = (points, name, closed, more = '') => `<path d="${shape(points, closed)}" class="${name}"${more}/>`;
	const line = (x1, y1, x2, y2, name) => path([[x1, y1], [x2, y2]], name);
	const text = (x, y, words, name = '') => `<text x="${fixed(x)}" y="${fixed(y)}" class="${name}">${safe(words)}</text>`;
	const rect = (x, y, wide, tall, name, round = 0) => `<rect x="${fixed(x)}" y="${fixed(y)}" width="${fixed(Math.max(0, wide))}" height="${fixed(Math.max(0, tall))}" rx="${round}" class="${name}"/>`;
	const dot = (x, y, name, size = 5) => `<circle cx="${fixed(x)}" cy="${fixed(y)}" r="${fixed(size)}" class="${name}"/>`;
	const svg = (wide, tall, label, inside) => `<svg viewBox="0 0 ${wide} ${tall}" role="img" aria-label="${safe(label)}">${inside}</svg>`;
	const clamp = (value, low, high) => Math.min(high, Math.max(low, value));
	const say = value => { if (value === 0) return '0'; const rounded = Number(value.toPrecision(3)), size = Math.floor(Math.log10(Math.abs(rounded))); return (size >= 3 ? rounded.toLocaleString('en-CA') : rounded.toFixed(Math.max(0, 2 - size)).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '')).replace('-', '\u2212'); };
	// The same scatter every time, from a number
	const dice = seed => () => (seed = seed * 48271 % 2147483647) / 2147483647;

	function bars({ rows, unit = '', most }) {
		const wide = 340, step = 34, left = 112, room = wide - left - 78, top = most ?? Math.max(...rows.map(({ value }) => value));
		return svg(wide, rows.length * step + 6, rows.map(({ name, value }) => `${name} ${say(value)}${unit}`).join(', '), rows.map(({ name, value, look = '' }, i) => { const size = room * clamp(value / (top || 1), 0, 1); return text(left - 8, i * step + 23, name, 'axis-left bar-name') + rect(left, i * step + 8, size, 20, `bar ${look}`, 4) + text(left + size + 7, i * step + 23, `${say(value)}${unit}`, 'bar-value'); }).join(''));
	}

	// ── Silica ───────────────────────────────────
	// Rows of triangles sharing corners. A sheet of them seen from above has six-sided holes
	function frames({ which }) {
		const side = 40, rise = side * Math.sqrt(3) / 2, wide = 340, tall = 216, parts = [], up = (x, y, name = 'silica') => parts.push(path([[x, y], [x + side, y], [x + side / 2, y - rise]], name, true) + (name === 'silica' ? dot(x + side / 2, y - rise / 3, 'silicon', 3) : '')), down = (x, y, name = 'silica') => parts.push(path([[x, y], [x + side, y], [x + side / 2, y + rise]], name, true) + (name === 'silica' ? dot(x + side / 2, y + rise / 3, 'silicon', 3) : ''));
		// One line of a sheet: triangles above and below it by turns
		const row = (y, from, count, name) => { for (let i = 0; i < count; i++) (i % 2 ? down : up)(from + i * side, y, name); };
		if (which === 'single') for (let j = 0; j < 3; j++) for (let i = 0; i < 5; i++) { const x = 18 + i * 64 + (j % 2) * 20, y = 60 + j * 66; ((i + j) % 2 ? (x, y) => down(x, y - rise) : up)(x, y); parts.push(dot(x + side + 12, y - 16, 'metal', 6)); }
		else if (which === 'chain') for (const y of [62, 158]) { row(y, 10, 8); for (let i = 0; i < 5; i++) parts.push(dot(30 + i * 70, y === 62 ? 110 : 208, 'metal', 6)); }
		else if (which === 'pair') for (let j = 0; j < 2; j++) for (let i = 0; i < 4; i++) { const x = 22 + i * 78 + j * 26, y = 58 + j * 98; down(x, y - rise); up(x, y + rise); if (x < 270) parts.push(dot(x + side + 18, y, 'metal', 6)); }
		else if (which === 'ring') for (const x of [88, 252]) { const y = 108, corner = i => [x + side * Math.cos(radians(i * 60)), y + side * Math.sin(radians(i * 60))]; for (let i = 0; i < 6; i++) { const [a, b] = [corner(i), corner(i + 1)], tip = [a[0] + b[0] - x, a[1] + b[1] - y]; parts.push(path([a, b, tip], 'silica', true) + dot((a[0] + b[0] + tip[0]) / 3, (a[1] + b[1] + tip[1]) / 3, 'silicon', 3)); } parts.push(dot(x, y, 'channel', 13)); if (x < 100) parts.push(dot(170, 40, 'metal', 6) + dot(170, 176, 'metal', 6)); }
		else if (which === 'double') { row(76, 10, 8); row(76 + 2 * rise, 10 - side, 9, 'silica'); for (let i = 0; i < 5; i++) parts.push(dot(30 + i * 70, 204, 'metal', 6)); }
		else { if (which === 'frame') for (let j = 0; j < 4; j++) row(58 + j * 2 * rise - 20, -48 - j * side + 22, 14, 'silica silica-behind'); for (let j = 0; j < 4; j++) row(42 + j * 2 * rise, -40 - j * side, 14); }
		return svg(wide, tall, `Silica joined as: ${Structures.FAMILIES[which][0]}`, `<g>${parts.join('')}</g>`);
	}

	// Lines across a convex shape: those at this angle, this far apart
	function strokes(points, degrees, apart, begin = 0) {
		const along = [Math.cos(radians(degrees)), Math.sin(radians(degrees))], square = [-along[1], along[0]], far = points.map(([x, y]) => x * square[0] + y * square[1]), found = [];
		for (let at = Math.ceil((Math.min(...far) - begin) / apart) * apart + begin; at < Math.max(...far); at += apart) {
			const hits = [];
			points.forEach(([x, y], i) => { const [nextX, nextY] = points[(i + 1) % points.length], a = far[i] - at, b = far[(i + 1) % points.length] - at; if (a * b < 0) { const part = a / (a - b); hits.push([x + (nextX - x) * part, y + (nextY - y) * part]); } });
			if (hits.length === 2) found.push(hits);
		}
		return found;
	}
	// What's left of a convex shape on one side of a line
	function cut(points, [nx, ny], far) {
		const kept = [];
		points.forEach(([x, y], i) => { const [nextX, nextY] = points[(i + 1) % points.length], a = x * nx + y * ny - far, b = nextX * nx + nextY * ny - far; if (a <= 0) kept.push([x, y]); if (a * b < 0) { const part = a / (a - b); kept.push([x + (nextX - x) * part, y + (nextY - y) * part]); } });
		return kept;
	}

	function breaks({ which }) {
		const { name, angles } = BREAKS[which], wide = 340, tall = 210, at = [170, 104], round = (sides, size, turn = 0, flat = 1) => Array.from({ length: sides }, (_, i) => [at[0] + size * Math.cos(radians(turn + i * 360 / sides)), at[1] + flat * size * Math.sin(radians(turn + i * 360 / sides))]);
		const box = (a, b, size) => { const [ax, ay] = [Math.cos(radians(a)) * size, Math.sin(radians(a)) * size], [bx, by] = [Math.cos(radians(b)) * size, Math.sin(radians(b)) * size]; return [[at[0] - ax - bx, at[1] - ay - by], [at[0] + ax - bx, at[1] + ay - by], [at[0] + ax + bx, at[1] + ay + by], [at[0] - ax + bx, at[1] - ay + by]]; };
		const outline = which === 'pyroxene' ? round(8, 92, 22.5) : which === 'amphibole' ? [[62, 104], [116, 47], [224, 47], [278, 104], [224, 161], [116, 161]] : which === 'mica' ? box(0, 90, 62).map(([x, y]) => [at[0] + (x - at[0]) * 1.8, y]) : which === 'quartz' ? round(6, 92, 0) : box(angles[0], angles[1], 70);
		const curves = which === 'quartz' ? [30, 46, 62, 78].map(size => `<path d="M${fixed(170 - size)} ${fixed(150 - size * 0.4)}Q170 ${fixed(150 - size * 1.5)} ${fixed(170 + size)} ${fixed(150 - size * 0.4)}" class="crack"/>`).join('') : '';
		return svg(wide, tall, `${name}, broken: ${angles.length} direction${angles.length === 1 ? '' : 's'} shown`, path(outline, 'crystal-end', true) + angles.map(angle => strokes(outline, angle, which === 'mica' ? 13 : 24, 4).map(([a, b]) => path([a, b], 'cleave')).join('')).join('') + curves);
	}

	// ── Hardness ─────────────────────────────────
	function ladder({ minerals, tool }) {
		const wide = 340, tall = 262, Y = value => tall - 20 - (value - 1) / 9 * (tall - 40), hard = TOOLS.find(([name]) => name === tool)?.[1];
		return svg(wide, tall, `Hardness from 1 to 10. ${tool || ''}`, (hard ? rect(120, Y(hard), 212, tall - 12 - Y(hard), 'scratched', 6) : '') + line(120, Y(1), 120, Y(10), 'ground') + [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(value => line(115, Y(value), 120, Y(value), 'ground') + text(108, Y(value) + 4, value, 'axis-left')).join('')
			+ minerals.map(([name, value]) => dot(136, Y(value), hard && value < hard ? 'spot' : 'known', 6) + text(150, Y(value) + 5, name, 'bar-name at-start')).join('') + (hard ? line(120, Y(hard), 332, Y(hard), 'marker') + text(330, Y(hard) - 6, tool, 'measure-name at-end') : ''));
	}

	// ── A crystal, seen from a little above and turned ──
	// form is one from structures.js, in place of a system
	function crystal({ which, form, turn = 25, tip = 18, size = 190 }) {
		const name = form ? Structures.FORMS[form][0] : `${CRYSTALS[which].name} crystal`, faces = form ? Crystals.formed(Structures.formOf(form)) : Crystals.solid(CRYSTALS[which]), [ct, st, cp, sp] = [Math.cos(radians(turn)), Math.sin(radians(turn)), Math.cos(radians(tip)), Math.sin(radians(tip))];
		// Turn about the upright, then tip towards you. Gives across, up, and towards you
		const see = ([x, y, z]) => { const across = y * ct + x * st, near = x * ct - y * st; return [across, z * cp - near * sp, near * cp + z * sp]; };
		const most = Math.max(...faces.flatMap(({ corners }) => corners.map(point => Math.hypot(...point)))), scale = size / 2 / most, spot = point => { const [x, y] = see(point); return [size * 0.75 + x * scale, size / 2 + 5 - y * scale]; };
		const drawn = faces.map(({ facing, corners }) => ({ near: see(facing), corners })), behind = drawn.filter(({ near }) => near[2] <= 0.001), front = drawn.filter(({ near }) => near[2] > 0.001);
		return svg(size * 1.5, size + 10, `A ${name.toLowerCase()}, turned ${turn} degrees`, front.map(({ near, corners }) => path(corners.map(spot), 'face', true, ` style="--lit:${Math.round(clamp(0.45 * near[2] + 0.45 * near[1] - 0.25 * near[0] + 0.25, 0, 1) * 100)}%"`)).join('') + behind.map(({ corners }) => path(corners.map(spot), 'face-behind', true)).join(''));
	}

	// ── Relief ───────────────────────────────────
	function edge({ n, raised = false }) {
		const wide = 340, tall = 180, stands = clamp(Math.abs(n - 1.54) / 0.35, 0, 1), blob = size => [[0, -62], [48, -44], [72, 4], [52, 52], [4, 66], [-48, 50], [-74, 2], [-46, -42]].map(([x, y]) => [170 + x * size, 90 + y * size]), isIn = n > 1.54, random = dice(7), specks = Array.from({ length: Math.round(stands * 46) }, () => { const way = random() * 6.283, out = Math.sqrt(random()) * 52; return dot(170 + Math.cos(way) * out, 90 + Math.sin(way) * out * 0.9, 'speck', 1.2); }).join('');
		return svg(wide, tall, `A grain with index ${n}`, rect(0, 0, wide, tall, 'glue', 10) + path(blob(1), 'grain-edge', true, ` style="stroke-width:${(0.5 + stands * 6).toFixed(1)}"`) + specks + (raised && Math.abs(n - 1.54) > 0.003 ? path(blob(isIn ? 0.84 : 1.13), 'becke', true) : ''));
	}

	// ── Interference colours ─────────────────────
	function chart({ split, thick }) {
		const wide = 340, left = 34, top = 8, tall = 170, most = 2400, columns = 100, X = value => left + value / most * (wide - left - 6), Y = value => top + (1 - value / 50) * tall, late = Optics.retardation(split, thick), end = Math.min(50, most / (split * 1000));
		return svg(wide, 226, `Retardation ${Math.round(late)} nanometres: ${Optics.nth(late)}-order ${Optics.nameOf(late)}`, Array.from({ length: columns }, (_, i) => `<rect x="${fixed(X(i * most / columns))}" y="${top}" width="${fixed((wide - left - 6) / columns + 0.5)}" height="${tall}" fill="${Optics.css(Optics.colour((i + 0.5) * most / columns))}"/>`).join('')
			+ [1, 2, 3, 4].map(i => line(X(i * 551), top, X(i * 551), top + tall, 'order-line') + text(X((i - 0.5) * 551), top + tall + 16, ['1st order', '2nd', '3rd', '4th'][i - 1], 'axis-name')).join('') + [10, 30, 50].map(value => text(left - 6, Y(value) + (value === 50 ? 9 : 4), value, 'axis-left')).join('')
			+ path([[X(0), Y(0)], [X(split * end * 1000), Y(end)]], 'chart-line') + line(left, Y(thick), wide - 6, Y(thick), 'chart-line') + (late <= most ? dot(X(late), Y(thick), 'spot', 7) : '') + text(left + (wide - left) / 2, 220, 'Colour across, thickness (\u00b5m) up', 'axis-name'));
	}

	// ── Down the microscope ──────────────────────
	// One grain. way is the direction of its length, share how much of its colour this cut shows
	function grain(points, one, { way, share, stage, isCrossed, isPicked }) {
		const { look, n, breaks, twins, dark } = one, stands = clamp(Math.abs((n[0] + n[1]) / 2 - 1.54) / 0.3, 0, 1), late = Optics.retardation(one.usual) * share, isIn = dark[0] === 'inclined', lean = one.id === 'plagioclase' ? 22 : ['augite', 'diopside', 'kyanite'].includes(one.id) ? 38 : isIn ? 16 : 0;
		// In plain light: darkest when the length lies along the polarizer (tourmaline is the other way)
		const lies = Math.cos(radians(way + stage)) ** 2, dose = one.id === 'tourmaline' ? 1 - lies : lies, plain = look[0].map((value, i) => value + (look[1][i] - value) * dose), isGone = one.id === 'calcite' ? clamp(stands + 0.5 * lies, 0, 1) : stands;
		const lit = lean => isCrossed ? Optics.css(Optics.crossed(late).map((value, i) => { const off = Math.sin(2 * radians(way + stage + lean)) ** 2; return Math.round(plain[i] * clamp(value * off, 0, 1) ** (1 / 2.2)); })) : Optics.css(plain.map(value => Math.round(value * 0.97)));
		const fill = (points, colour, more = '') => points.length > 2 ? `<path d="${shape(points, true)}" style="fill:${colour};stroke:none${more}"/>` : '';
		let inside = fill(points, lit(lean));
		const isStriped = isCrossed && (twins[0] === 'stripes' || twins[0] === 'tartan') && one.id !== 'calcite';
		if (isStriped) {
			const across = [-Math.sin(radians(way)), Math.cos(radians(way))], far = points.map(([x, y]) => x * across[0] + y * across[1]), low = Math.min(...far), high = Math.max(...far), step = one.id === 'microcline' ? 5 : 8;
			for (let at = low + 3, i = 0; at < high; at += step + (i % 3) * 2.5, i++) if (i % 2) inside += fill(cut(cut(points, across, at + step), across.map(value => -value), -at), lit(-lean - (one.id === 'microcline' ? 18 : 0)));
			if (one.id === 'microcline') for (const [a, b] of strokes(points, way + 88, 9, 2)) inside += path([a, b], 'tartan');
		}
		const marks = [];
		if (breaks[0] === 'one') marks.push(...strokes(points, way, one.shape === 'flake' ? 5 : 11));
		else if (breaks[0] === 'square' && one.shape === 'prism') marks.push(...strokes(points, way, 11));
		else if (breaks[0] === 'slanted' && one.shape === 'prism') marks.push(...strokes(points, way, 9));
		else if (breaks[0] === 'square' && !['quartz', 'plagioclase', 'microcline', 'kfeldspar'].includes(one.id)) marks.push(...strokes(points, way, 14), ...strokes(points, way + 90, 14));
		else if (breaks[0] === 'slanted') marks.push(...strokes(points, way, 13), ...strokes(points, way + 75, 13));
		inside += marks.map(([a, b]) => path([a, b], 'cleavage-line')).join('');
		if (breaks[0] === 'cracks') { const [cx, cy] = points.reduce(([x, y], [px, py]) => [x + px / points.length, y + py / points.length], [0, 0]); inside += [0, 2, 4].map(i => { const a = points[i % points.length], b = points[(i + Math.ceil(points.length / 2)) % points.length]; return `<path d="M${fixed(cx + (a[0] - cx) * 0.9)} ${fixed(cy + (a[1] - cy) * 0.9)}Q${fixed(cx + (i - 2) * 6 + 5)} ${fixed(cy + 8 - i * 4)} ${fixed(cx + (b[0] - cx) * 0.75)} ${fixed(cy + (b[1] - cy) * 0.75)}" class="crack"/>`; }).join(''); }
		return `<g>${inside}${path(points, `grain-line${isCrossed ? ' grain-crossed' : ''}`, true, ` style="stroke-width:${(0.5 + isGone * 3).toFixed(1)}"`)}${isPicked ? path(points.map(([x, y]) => [x + Math.sign(x) * 5, y + Math.sign(y) * 5]), 'picked-grain', true) : ''}</g>`;
	}
	const turned = (points, [cx, cy], degrees, size = 1) => { const [c, s] = [Math.cos(radians(degrees)), Math.sin(radians(degrees))]; return points.map(([x, y]) => [cx + size * (x * c - y * s), cy + size * (x * s + y * c)]); };
	const BODIES = {
		flake: [[-34, -8], [30, -10], [36, -2], [32, 9], [-30, 10], [-37, 3]], lath: [[-40, -11], [40, -11], [42, 0], [40, 11], [-40, 11], [-42, 0]], prism: [[-34, -13], [28, -13], [38, 0], [28, 13], [-34, 13], [-40, 0]],
		hexagon: [[26, 0], [13, 22], [-13, 22], [-26, 0], [-13, -22], [13, -22]], round: [[28, -6], [18, 16], [-4, 23], [-24, 14], [-27, -8], [-10, -22], [14, -21]], cube: [[-13, -13], [13, -13], [13, 13], [-13, 13]], wedge: [[-36, 0], [0, -15], [36, 0], [0, 15]], grain: [[30, -10], [24, 18], [-2, 27], [-27, 14], [-28, -14], [-4, -27], [18, -24]],
	};
	// Grains that fill the view, from scattered middles: each one's nearest ground
	function mosaic(seed, count, radius) {
		const random = dice(seed), seeds = [];
		for (let tries = 0; seeds.length < count && tries < 4000; tries++) { const point = [(random() * 2 - 1) * radius, (random() * 2 - 1) * radius]; if (Math.hypot(...point) < radius * 1.1 && seeds.every(other => Math.hypot(other[0] - point[0], other[1] - point[1]) > radius * 1.45 / Math.sqrt(count))) seeds.push(point); }
		return seeds.map(seed => seeds.filter(other => other !== seed).reduce((points, other) => { const across = [other[0] - seed[0], other[1] - seed[1]]; return cut(points, across, (other[0] ** 2 + other[1] ** 2 - seed[0] ** 2 - seed[1] ** 2) / 2); }, Array.from({ length: 28 }, (_, i) => [radius * Math.cos(i * Math.PI / 14), radius * Math.sin(i * Math.PI / 14)])));
	}
	const PLACES = [[-58, -52, 24], [52, -72, 100], [70, 34, 62], [-20, 62, 164], [-86, 32, 80], [8, -10, 40]];
	// rock, or one: a single mineral in the middle of quartz. isBoth draws plain and crossed side by side
	function view({ rock, one, stage = 0, isCrossed, isBoth, seed = 11, names }) {
		const radius = 130, random = dice(seed * 977), scene = [];
		if (one) {
			for (const points of mosaic(seed, 15, radius)) scene.push([points, slideOf(one === 'quartz' ? 'kfeldspar' : 'quartz'), { way: random() * 180, share: 0.45 + random() * 0.55 }]);
			const chosen = slideOf(one), way = 0;
			scene.push([turned(BODIES[chosen.shape], [0, 0], way, ['lath', 'flake', 'prism', 'wedge'].includes(chosen.shape) ? 2 : 2.5), chosen, { way, share: 0.95, isPicked: !names }]);
		} else {
			const { between, set } = ROCKS[rock];
			mosaic(seed, 14, radius).forEach((points, i) => scene.push([points, slideOf(between[i % between.length]), { way: random() * 180, share: 0.5 + random() * 0.5 }]));
			set.forEach((id, i) => { const [x, y, way] = PLACES[i], chosen = slideOf(id); scene.push([turned(BODIES[chosen.shape], [x, y], way, 0.95 + random() * 0.25), chosen, { way, share: 0.75 + random() * 0.25 }]); });
		}
		const circle = (isCrossed, cx) => `<g transform="translate(${cx} 134) rotate(${stage})">${dot(0, 0, 'view-back', radius)}${scene.map(([points, mineral, how]) => grain(points, mineral, { ...how, stage, isCrossed })).join('')}</g><circle cx="${cx}" cy="134" r="${radius}" class="view-ring"/><path d="M${cx - radius} 134H${cx + radius}M${cx} ${134 - radius}V${134 + radius}" class="hair${isCrossed ? ' hair-light' : ''}"/>`;
		const label = one ? 'One grain down the microscope' : `${ROCKS[rock].name} down the microscope`;
		return isBoth ? svg(560, 292, `${label}, in plain light and between crossed polars`, circle(false, 137) + circle(true, 423) + text(137, 286, 'Plain light', 'view-name') + text(423, 286, 'Crossed', 'view-name')) : svg(274, 268, `${label}, ${isCrossed ? 'between crossed polars' : 'in plain light'}, turned ${stage} degrees`, circle(isCrossed, 137));
	}

	function cone({ split, half = 0, isPlus, turned = 45, plate = 0 }) {
		const across = 46, cell = 5.6, wide = across * cell, cells = [];
		for (let j = 0; j < across; j++) for (let i = 0; i < across; i++) { const x = (i + 0.5) / across * 2 - 1, y = 1 - (j + 0.5) / across * 2; if (Math.hypot(x, y) < 0.985) cells.push(`<rect x="${fixed(i * cell)}" y="${fixed(j * cell)}" width="${cell + 0.4}" height="${cell + 0.4}" fill="${Optics.css(Optics.figure({ x, y, split, half, isPlus, turned, plate }))}"/>`); }
		return svg(wide, wide, `An interference figure${plate ? ', with the plate in' : ''}`, cells.join('') + `<circle cx="${wide / 2}" cy="${wide / 2}" r="${wide / 2 - 1.5}" class="view-ring"/>`);
	}

	// ── Heat and pressure ────────────────────────
	function phases({ degrees, kilobars, names = true }) {
		const wide = 340, tall = 260, left = 38, X = value => left + (value - 200) / 700 * (wide - left - 10), Y = value => 10 + value / 12 * (tall - 60), { cold, hot, low } = Optics.LINES, clip = points => points.map(([x, y]) => [X(clamp(x, 200, 900)), Y(y)]);
		const field = (points, name) => path(clip(points), `field field-${name}`, true);
		return svg(wide, tall, `Temperature across, pressure down. ${degrees} degrees and ${kilobars} kilobars`, field([[200, 0.125], Optics.MEET, hot[1], [200, 12]], 'kyanite') + field([[200, 0], [200, 0.125], Optics.MEET, low[1]], 'andalusite') + field([Optics.MEET, low[1], [900, 0], [900, 11.5], hot[1]], 'sillimanite') + [cold, hot, low].map(points => path(clip(points), 'ground')).join('')
			+ (names ? text(X(360), Y(7), 'Kyanite', 'field-name') + text(X(480), Y(1.6), 'Andalusite', 'field-name') + text(X(780), Y(5), 'Sillimanite', 'field-name') : '') + [300, 500, 700, 900].map(value => text(X(value) - (value === 900 ? 8 : 0), tall - 30, value, 'axis-name')).join('') + [0, 4, 8, 12].map(value => text(left - 6, Y(value) + (value ? 4 : 9), value, 'axis-left')).join('') + text(wide / 2 + 10, tall - 10, '\u00b0C across, kilobars down', 'axis-name') + dot(X(degrees), Y(kilobars), 'spot', 8));
	}

	// ── A drying sea ─────────────────────────────
	function sea({ left }) {
		const wide = 340, tall = 200, floor = 178, begun = SALTS.filter(([, at]) => left <= at), thick = begun.map(([, at], i) => clamp((at - left) / at * [6, 14, 44, 16][i], 2, 60)), total = thick.reduce((sum, value) => sum + value, 0), surface = floor - total - left / 100 * 116;
		let y = floor;
		const beds = begun.map(([name, , look], i) => { y -= thick[i]; return rect(20, y, 300, thick[i], `salt-${look}`) + (thick[i] > 11 ? text(170, y + thick[i] / 2 + 4, name, 'rock-name') : ''); }).join('');
		return svg(wide, tall, `${left}% of the sea is left. ${begun.map(([name]) => name).join(', ') || 'Nothing'} has come out`, rect(20, surface, 300, y - surface, 'water') + beds + path([[20, 40], [20, floor], [320, floor], [320, 40]], 'ground') + text(170, surface - 8, `${say(left)}% of the water left`, 'measure-name'));
	}

	function change({ which }) {
		const [fresh, after] = CHANGES[which], wide = 340, tall = 112;
		const card = (x, y, name, look) => rect(x, y, 128, 34, `card ${look}`, 10) + text(x + 64, y + 22, name, 'card-name');
		return svg(wide, tall, `${fresh} turns into ${after.join(' and ')}`, card(6, 39, fresh, 'card-fresh') + after.map((name, i) => { const y = after.length === 1 ? 39 : 12 + i * 54; return line(140, 56, 196, y + 17, 'arrow') + path([[189, y + 17 - (after.length === 1 ? 5 : i ? 9 : 1)], [197, y + 17], [189, y + 17 + (after.length === 1 ? 5 : i ? 1 : 9)]], 'arrow') + card(204, y, name, 'card-after'); }).join(''));
	}

	const parts = { fixed, safe, shape, path, line, text, rect, dot, svg, clamp, say, radians, cut };
	return { parts, bars, frames, breaks, ladder, crystal, edge, chart, view, cone, phases, sea, change, say };
})();
