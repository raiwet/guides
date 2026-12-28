// Kinematic indicators: the shapes that show which way a shear zone or a fault moved. The sums, then the drawings. Nothing here touches the page.
// Every scene is drawn with the top going right, then flipped for left, so the two senses are always mirror images.
//   indicator  one scene: { id, kind, much, toRight, view, plain }. much is how far it's moved, 0 to 1
//              view: '' for one, 'both' for the two senses side by side, 'core' for the same thing in cut core, with alpha
//   seenFrom   a block of sheared rock, and what each of its three faces shows
//   overprint  a zone that flowed one way, then broke the same way or the other
//   general    a square with a circle on it, squashed and sheared in any mix
//   offset     two dykes that dip opposite ways, cut by one fault, on a map
// Where it can be, a shape is worked out from how rock flows, not sketched: SCENES says which
const Indicators = (function () {
	const { sin, cos, tan } = Geometry, { fixed, path, rect, svg, text, clamp } = Draw, WIDE = 320, TALL = 180;
	const smooth = t => { const at = clamp(t, 0, 1); return at * at * (3 - 2 * at); }, range = (many, make) => Array.from({ length: many }, (_, i) => make(i));
	const at = ([x, y]) => [160 + x, 90 - y], draw = (points, name, closed) => path(points.map(at), name, closed);  // from the middle, with y going up

	// ── The sums ─────────────────────────────────
	// How fast rock moves round a stiff, round grain that's free to roll, as the top goes right: slow flow in two dimensions. The grain is
	// one unit in radius, and rolls at half the shear rate. Far away, it's plain shear: [y, 0]
	function flowPast([x, y]) {
		const square = x * x + y * y;
		if (square <= 1) return [y / 2, -x / 2];
		const near = 1 - 1 / (square * square), pull = 2 * x * y / (square * square) * (1 - 1 / square);
		return [y / 2 + y / 2 * near - x * pull, -x / 2 + x / 2 * near - y * pull];
	}
	// Where a point ends up after so much shear
	function carried(point, shear, step = 0.1) {
		let [x, y] = point; const many = Math.max(1, Math.ceil(shear / step)), by = shear / many;
		for (let i = 0; i < many; i++) { const a = flowPast([x, y]), b = flowPast([x + a[0] * by / 2, y + a[1] * by / 2]), c = flowPast([x + b[0] * by / 2, y + b[1] * by / 2]), d = flowPast([x + c[0] * by, y + c[1] * by]); x += (a[0] + 2 * b[0] + 2 * c[0] + d[0]) * by / 6; y += (a[1] + 2 * b[1] + 2 * c[1] + d[1]) * by / 6; }
		return [x, y];
	}
	// The kinematic vorticity number, W: 0 is all squashing, and 1 is all shearing. A stiff grain longer than this many times its width stops
	// rolling (Passchier, 1987)
	const longest = vorticity => vorticity >= 1 ? Infinity : Math.sqrt((1 + vorticity) / (1 - vorticity));
	// Where a point goes when rock is squashed and sheared together. much is the total
	function moved(vorticity, much) {
		const slide = much * vorticity, squash = much * Math.sqrt(Math.max(0, 1 - vorticity * vorticity)) / 2, by = Math.exp(squash), across = squash < 1e-6 ? slide : slide * (by - 1 / by) / (2 * squash);
		return ([x, y]) => [by * x + across * y, y / by];
	}
	// If rock had no sense at all, how often a count would come out this lopsided or more, by luck: a coin toss, both ways
	function luck(right, left) {
		const all = right + left, most = Math.max(right, left); let chance = 0, one = 0.5 ** all;
		for (let i = 0; i <= all; i++) { if (i >= most) chance += one; one *= (all - i) / (i + 1); }
		return all === 0 ? 1 : Math.min(1, 2 * chance);
	}
	// How far a dipping dyke looks shifted on a map: east is above zero. north side went up, and sideways to the right
	const shiftOf = ({ up, sideways, dip, isEast }) => sideways + (isEast ? 1 : -1) * up / tan(dip);
	// A row of stiff pieces that turn and slide past each other. from is how the breaks lean at first, turn how far they've gone round
	// (clockwise is above zero). They still touch, so the row gets longer or shorter by this
	const rowOf = (from, turn) => sin(from) / sin(from - turn);

	// ── What the scenes are made of ──────────────
	const rock = `<rect x="-200" y="-200" width="720" height="580" class="shear-zone"/>`;
	const levels = (list, name = 'shear-foliation', bend = () => 0) => list.map(y => draw(range(97, i => { const x = -240 + i * 5; return [x, y + bend(x, y)]; }), name)).join('');
	const round = (size, push) => (x, y) => Math.sign(y) * push * Math.exp(-((x / size) ** 2)) * Math.exp(-Math.max(0, Math.abs(y) - 30) / 40);  // foliation bending round something in the middle
	// The lines where value(x, y) passes each level, joined into short pieces
	function contours(value, { left, right, low, high, step }, wanted, name, inside = () => true) {
		let made = ''; const across = Math.round((right - left) / step), up = Math.round((high - low) / step), grid = range(up + 1, j => range(across + 1, i => value(left + i * step, low + j * step)));
		for (const level of wanted) for (let j = 0; j < up; j++) for (let i = 0; i < across; i++) {
			const x = left + i * step, y = low + j * step; if (!inside(x + step / 2, y + step / 2)) continue;
			const corners = [[x, y, grid[j][i]], [x + step, y, grid[j][i + 1]], [x + step, y + step, grid[j + 1][i + 1]], [x, y + step, grid[j + 1][i]]], hits = corners.flatMap(([x1, y1, one], k) => { const [x2, y2, two] = corners[(k + 1) % 4]; if ((one < level) === (two < level)) return []; const part = (level - one) / (two - one); return [at([x1 + (x2 - x1) * part, y1 + (y2 - y1) * part])]; });
			for (let k = 0; k + 1 < hits.length; k += 2) made += `M${fixed(hits[k][0])} ${fixed(hits[k][1])}L${fixed(hits[k + 1][0])} ${fixed(hits[k + 1][1])}`;
		}
		return `<path d="${made || 'M0 0'}" class="${name}"/>`;
	}
	// Stiff pieces in a row: from is the first lean of the breaks, turn how far round they are, wide and high the size of one
	function pieces({ from, turn, wide, high, many, name }) {
		const apart = wide * rowOf(from, turn), lean = high / tan(from), corners = [[-wide / 2 - lean, -high], [wide / 2 - lean, -high], [wide / 2 + lean, high], [-wide / 2 + lean, high]];
		return range(many, i => { const middle = (i - (many - 1) / 2) * apart; return draw(corners.map(([x, y]) => [middle + x * cos(turn) + y * sin(turn), -x * sin(turn) + y * cos(turn)]), name, true); }).join('');
	}
	const inside = (id, shape, made) => `<clipPath id="${id}">${shape}</clipPath><g clip-path="url(#${id})">${made}</g>`;
	let clips = 0;
	const clip = () => `kin-${++clips}`;
	const steadily = seed => () => (seed = seed * 48271 % 2147483647) / 2147483647;

	// The small picture of S-C fabric, and of a gouge band: used by overprint as well
	function fabric(much, rows = [-90, -60, -30, 0, 30, 60]) {
		const lean = 0.5 * Math.atan2(2, 0.5 + much * 2.4) * 180 / Math.PI, reach = Math.min(34, 13 / tan(lean));
		return rows.map((y, row) => range(27, i => { const x = -220 + row * 7 + i * 17, point = ([a, b]) => at([x + a, y + 15 + b]).map(fixed).join(' '); return `<path d="M${point([-reach, -14])}C${point([-reach * 0.3, -13])} ${point([reach * 0.3, 13])} ${point([reach, 14])}" class="shear-foliation"/>`; }).join('')).join('') + (much > 0.15 ? [...rows, rows.at(-1) + 30].map(y => draw([[-240, y], [240, y]], 'shear-plane')).join('') : '');
	}
	function crushed(much, half = 28) {  // P foliation leans the way the top went, R shears cut down that way, and Y runs along the band
		const lean = 48 - 20 * much, band = `<rect x="-200" y="${90 - half}" width="720" height="${half * 2}" class="gouge"/>`, pieces = [[-112, 9, 8], [-60, -10, 6], [4, 6, 10], [58, -9, 7], [118, 8, 8]];
		return band + range(29, i => { const x = -224 + i * 16; return draw([[x - half * 0.9 / tan(lean), -half * 0.9], [x + half * 0.9 / tan(lean), half * 0.9]], 'shear-foliation'); }).join('')
			+ pieces.map(([x, y, size]) => draw(range(7, i => [x + size * 1.2 * cos(i * 51 + size * 9), y + size * 0.8 * sin(i * 51 + size * 9)]), 'clast', true)).join('')
			+ (much > 0.35 ? [-150, -50, 50, 150].map(x => draw([[x - half / tan(16), half], [x + half / tan(16), -half]], 'shear-plane riedel-other')).join('') : '') + (much > 0.75 ? draw([[-240, -half + 5], [240, -half + 5]], 'fault-line') : '') + draw([[-240, half], [240, half]], 'shear-edge') + draw([[-240, -half], [240, -half]], 'shear-edge');
	}

	// ── The scenes. much is how far it's moved ───
	const SCENES = {
		// Lines carried sideways by a zone that moves fastest in its middle. kind is how they leaned before, from flat, anticlockwise
		bend(much, kind) {
			const lean = Number(kind) || 70, half = 34, most = 3.2 * much, slide = y => most * half * 0.886 * erf(y / half), rows = range(41, i => -100 + i * 5);
			return `<rect x="-200" y="${90 - half * 1.4}" width="720" height="${half * 2.8}" class="shear-zone"/>` + range(35, i => { const x = -510 + i * 30; return draw(rows.map(y => [x + y / tan(lean) + slide(y), y]), i % 5 === 2 ? 'fold-line fold-line-main' : 'shear-foliation'); }).join('');
		},
		// sc: foliation between shear planes. bands: C′, which cut down through it
		fabric(much, kind) {
			if (kind !== 'bands') return rock + fabric(much);
			// The rock slides along each band, a little at a time across its width, so no two sheets can cross
			const lean = 25, apart = 104 * sin(lean), slip = 26 * much, wide = 13, tilt = slip * sin(lean) / (104 + slip * cos(lean)), slid = far => { const k = Math.floor(far / apart); return slip * (k + smooth((far - k * apart - (apart - wide)) / wide)); };
			return rock + range(39, row => draw(range(97, i => { const x = -240 + i * 5, y = (row - 19) * 11 + x * tilt, by = slid(x * sin(lean) + y * cos(lean)); return [x + by * cos(lean), y - by * sin(lean)]; }), 'shear-foliation')).join('') + (much > 0.15 ? range(9, k => { const far = (k - 4) * apart - wide / 2; return draw([[-300, (far + 300 * sin(lean)) / cos(lean)], [300, (far - 300 * sin(lean)) / cos(lean)]], 'shear-plane'); }).join('') : '');
		},
		// sigma: the soft rim of a grain drawn out as it goes on re-growing. delta: a rim of fixed size, carried by flowPast, so the grain winds it up
		clast(much, kind) {
			const size = 29, wrap = levels([-84, -68, -52, 52, 68, 84], 'shear-foliation', round(62, kind === 'delta' ? 8 : 9));
			if (kind === 'delta') {
				const rim = range(420, i => [1.42 * cos(i * 360 / 420), 1.42 * sin(i * 360 / 420)]).map(point => carried(point, much * 9)).map(([x, y]) => [clamp(x * size, -260, 260), y * size]), turn = much * 9 / 2 * 180 / Math.PI;
				return rock + wrap + draw(rim, 'clast-tail', true) + draw(range(48, i => [size * cos(i * 7.5), size * sin(i * 7.5)]), 'clast', true) + draw([[-size * 0.7 * cos(turn), size * 0.7 * sin(turn)], [size * 0.7 * cos(turn), -size * 0.7 * sin(turn)]], 'grain-mark');
			}
			const long = 40 + 116 * much, rim = 38 - 8 * much, curve = (a, b, c, d) => range(21, i => { const t = i / 20, u = 1 - t; return [0, 1].map(k => u ** 3 * a[k] + 3 * u * u * t * b[k] + 3 * u * t * t * c[k] + t ** 3 * d[k]); }), circle = (wide, high) => range(48, i => { const x = wide * cos(i * 7.5), y = high * sin(i * 7.5), turn = 16 * much; return [x * cos(turn) - y * sin(turn), x * sin(turn) + y * cos(turn)]; });
			const tail = [...curve([-4, rim], [long * 0.32, rim + 2], [long * 0.5, 17], [long, 15]), ...curve([long, 15], [long * 0.6, 11], [long * 0.42, 0], [rim * 0.9, -9]), [0, 0]];
			return rock + wrap + (much > 0.02 ? draw(tail, 'clast-tail', true) + draw(tail.map(([x, y]) => [-x, -y]), 'clast-tail', true) : '') + (much < 0.6 ? draw(circle(rim, rim), 'clast-tail', true) : '') + draw(circle(size * 1.12, size * 0.94), 'clast', true);
		},
		// Fibres of quartz that grew where rock pulled away from a hard crystal. The newest are at 45 degrees, and the oldest have been turned flat
		shadow(much) {
			const size = 21, long = 8 + 96 * much, spine = part => { let x = 0, y = 0; const many = 24; for (let i = 0; i < many * part; i++) { const lean = 45 - 40 * smooth(i / many * 0.9 + much * 0.1); x += long / many * cos(lean); y += long / many * sin(lean); } return [x, y]; };
			const fibre = from => range(17, i => { const part = i / 16, [x, y] = spine(part), narrow = 1 - 0.88 * part ** 1.2, root = [size * cos(from), size * sin(from)], middle = [size * cos(32), size * sin(32)]; return [middle[0] + (root[0] - middle[0]) * narrow + x, middle[1] + (root[1] - middle[1]) * narrow + y]; }), one = [...fibre(-22), ...fibre(86).reverse()], other = points => points.map(([x, y]) => [-x, -y]);
			return rock + levels([-84, -68, -54, 54, 68, 84], 'shear-foliation', round(70, 9)) + [one, other(one)].map(shape => draw(shape, 'quartz', true)).join('') + [-4, 14, 32, 50, 68].map(from => draw(fibre(from), 'fibre') + draw(other(fibre(from)), 'fibre')).join('') + draw([[-size, -size * 0.86], [size * 0.86, -size], [size, size * 0.86], [-size * 0.86, size]].map(([x, y]) => { const turn = -25 * much; return [x * cos(turn) - y * sin(turn), x * sin(turn) + y * cos(turn)]; }), 'crystal', true);
		},
		// Single flakes of mica, leaning like the foliation, with their ends dragged out along the shear planes
		fish(much) {
			const lean = 34 - 20 * much, one = (x0, y0, half) => {
				const spine = t => { const end = Math.sign(t) * Math.max(0, Math.abs(t) - 0.72) * much; return [x0 + half * (t * cos(lean) + end * 0.5), y0 + half * (t - end * 0.9) * sin(lean)]; }, thick = half * 0.3, edge = (t, side) => { const [x, y] = spine(t), fat = thick * (1 - t * t) ** 0.8 * side; return [x - fat * sin(lean), y + fat * cos(lean)]; };
				const steps = range(29, i => i / 14 - 1), tip = spine(1), trail = half * 1.1 * much;
				return draw([tip, [tip[0] + trail, tip[1] + 1]], 'fish-trail') + draw([[2 * x0 - tip[0], 2 * y0 - tip[1]], [2 * x0 - tip[0] - trail, 2 * y0 - tip[1] - 1]], 'fish-trail') + draw([...steps.map(t => edge(t, 1)), ...[...steps].reverse().map(t => edge(t, -1))], 'fish', true) + [-0.45, 0, 0.45].map(side => draw(steps.slice(4, 25).map(t => edge(t, side)), 'fish-line')).join('');
			};
			return rock + levels([-78, -26, 26, 78], 'shear-foliation') + one(-12, 0, 56) + one(-116, 52, 30) + one(104, 54, 34) + one(-94, -52, 34) + one(100, -52, 30);
		},
		// high: steep breaks, sliding against the shear. low: gentle ones, sliding with it. Either way, the pieces still touch (rowOf)
		books(much, kind) {
			const isLow = kind === 'low';
			return rock + levels([-80, -62, -44, 44, 62, 80], 'shear-foliation', round(95, 4)) + pieces({ from: isLow ? 148 : 98, turn: isLow ? -13 * much : 46 * much, wide: isLow ? 34 : 25, high: 21, many: 5, name: 'clast' });
		},
		// Quartz grains in a ribbon, all sheared by the same small amount: they keep re-growing, so they never show it all
		grains(much) {
			const go = moved(1, 0.15 + 1.25 * much), size = 11, id = clip();
			return rock + levels([-82, -70, -58, 58, 70, 82], 'shear-plane') + inside(id, '<rect x="-200" y="42" width="720" height="96"/>', range(13, row => range(63, i => { const across = (i - 31) * size * 1.732 + (row % 2) * size * 0.866, up = (row - 6) * size * 1.5; return draw(range(6, k => { const [x, y] = go([across + size * sin(k * 60), up + size * cos(k * 60)]); return [x, y]; }), `quartz quartz-${(i * 7 + row * 5) % 3}`, true); }).join('')).join(''));
		},
		// Where quartz's c-axes point, seen along the foliation, with the lineation at its two ends. much runs from all squashing to all shearing
		axes(much, kind = 'medium') {
			const size = 76, random = steadily(77), lean = 22, spots = [];
			const where = { cool: () => 0.8 + 0.18 * random(), medium: () => 0.08 + 0.86 * random(), hot: () => 0.26 * random(), hottest: () => 0.84 + 0.14 * random() }[kind], wide = { cool: 13, medium: 9, hot: 60, hottest: 11 }[kind];
			for (let i = 0; i < 170; i++) { const isMain = random() < 0.5 + 0.5 * much, far = where() * size, flat = kind === 'hottest' ? 90 : 0, turn = (isMain ? lean : -lean) * (kind === 'hot' ? 0.6 : 1) + flat + (random() + random() - 1) * wide * 1.6 + (random() < 0.5 ? 180 : 0); spots.push([far * sin(turn), far * cos(turn)]); }  // turn is clockwise from straight up
			return `<circle cx="160" cy="90" r="${size}" class="net-rim"/>` + draw([[-size - 16, 0], [size + 16, 0]], 'shear-foliation') + spots.map(point => { const [x, y] = at(point); return `<circle cx="${fixed(x)}" cy="${fixed(y)}" r="2" class="axis-spot"/>`; }).join('');
		},
		// Layers that began with small ripples, carried by plain shear
		folds(much) {
			const shear = 2.7 * much, high = 5 + 8 * much, wave = 96, row = (y0, name) => draw(range(161, i => { const x = -400 - shear * y0 + i * 5, y = high * Math.sin(x / wave * 2 * Math.PI); return [x + shear * (y + y0), y0 + y]; }), name);
			return rock + [-96, -80, -64, -48, -32, 32, 48, 64, 80, 96].map(y => row(y, 'shear-foliation')).join('') + [-14, 14].map(y => row(y, 'fold-line')).join('') + row(0, 'fold-line fold-line-main');
		},
		// One bump in flat layers, carried by plain shear. along: cut along the lineation. across: cut square to it, where it makes an eye
		sheath(much, kind) {
			const high = 33, long = 40, shear = 4.6 * much, bump = (x, y) => high * Math.exp(-(x * x + y * y) / (2 * long * long)), fade = z => Math.exp(-((z / 34) ** 2)), wanted = range(19, i => -72 + i * 8);
			if (kind !== 'across') return rock + wanted.map(z => draw(range(141, i => { const x = -350 - shear * (z - 14) + i * 5, y = z + bump(x, 0) * fade(z); return [x + shear * (y - 14), y]; }), z === 0 ? 'fold-line fold-line-main' : 'shear-foliation')).join('');
			const cut = shear * 26, first = (y, now) => { let low = now - high - 1, top = now + 1; for (let i = 0; i < 22; i++) { const z = (low + top) / 2; if (z + bump(cut - shear * now, y) * fade(z) > now) top = z; else low = z; } return (low + top) / 2; }, box = { left: -165, right: 165, low: -90, high: 90, step: 3 };
			return rock + contours(first, box, wanted.map(z => z + 0.01), 'shear-foliation') + contours(first, box, [0.01], 'fold-line fold-line-main');
		},
		// domino: short, blunt and steep-sided. shearband: long, with thin, curved-looking ends
		boudins(much, kind) {
			const isLong = kind === 'shearband';
			return rock + levels([-82, -66, -50, 50, 66, 82], 'shear-foliation', round(130, 2)) + pieces({ from: isLong ? 155 : 95, turn: isLong ? -9 * much : 38 * much, wide: isLong ? 84 : 46, high: isLong ? 15 : 20, many: isLong ? 3 : 5, name: 'bed' });
		},
		// A garnet that grew while it turned. What it swallowed at each stage has been turned by everything since
		garnet(much) {
			const size = 15 + 37 * much, turn = 2.6 * much, height = (x, y) => { const far = Math.hypot(x, y), back = turn * (1 - Math.min(1, far / size)); return far * Math.sin(Math.atan2(y, x) + back); };
			return rock + levels([-86, -74, -62, 62, 74, 86], 'shear-foliation', round(75, 4)) + levels([-46, -30, -14, 0, 14, 30, 46], 'shear-foliation', (x, y) => Math.abs(y) < 1 ? 0 : Math.sign(y) * size * 0.42 * Math.exp(-((x / (size * 1.25)) ** 2)) * (1 - Math.abs(y) / 90)) + draw(range(12, i => [size * cos(i * 30 + 15), size * sin(i * 30 + 15)]), 'garnet', true)
				+ contours(height, { left: -54, right: 54, low: -54, high: 54, step: 2 }, range(13, i => -48 + i * 8 + 0.01), 'garnet-trail', (x, y) => Math.hypot(x, y) < size * 0.95);
		},
		// A stepped fault, sliding. Gaps open behind each step, and fibres grow across them. kind 'off' takes the upper block away
		fibres(much, kind) {
			const slide = 40 * much, level = i => 26 - i * 13, start = i => -230 + i * 92, count = 6, under = range(count, i => i).flatMap(i => [[start(i), level(i)], [start(i + 1), level(i)]]), over = under.map(([x, y]) => [x + slide, y]);
			return `<rect x="-200" y="-200" width="720" height="580" class="sky"/>` + draw([...under, [330, -140], [-240, -140]], 'block-face', true) + (kind === 'off' ? '' : draw([[-300, level(0)], ...over, [360, level(count - 1)], [360, 140], [-300, 140]], 'upper-block', true))
				+ (slide < 1 ? '' : range(count - 1, i => i + 1).map(i => draw([[start(i), level(i - 1)], [start(i) + slide, level(i - 1)], [start(i) + slide, level(i)], [start(i), level(i)]], 'quartz', true) + [3, 6.5, 10].map(up => draw([[start(i) + 1, level(i) + up], [start(i) + slide - 1, level(i) + up]], 'fibre')).join('')).join('')) + draw(under, 'fault-line');
		},
		// Breaks beside a fault, in the order they usually form: R, then R′, then P, then one break right through
		riedel(much) {
			const mark = (x, lean, half, name) => draw([[x - half * cos(lean), -half * sin(lean)], [x + half * cos(lean), half * sin(lean)]], name), half = 34;
			return `<rect x="-200" y="${90 - half}" width="720" height="${half * 2}" class="shear-zone"/>` + (much > 0.05 ? [-184, -92, 0, 92, 184].map(x => mark(x, -15, 22 + 30 * Math.min(1, much * 2), 'fault-line')).join('') : '') + (much > 0.3 ? [-138, -46, 46, 138].map(x => mark(x, -75, 24, 'fault-line riedel-other')).join('') : '') + (much > 0.55 ? [-138, -46, 46, 138].map(x => mark(x, 15, 36, 'fault-line riedel-p')).join('') : '') + (much > 0.85 ? draw([[-240, 0], [240, 0]], 'fault-line fault-through') : '');
		},
		// Veins open at 45 degrees, square to the stretch. The middles have been turned the most, since the zone shears most there
		gashes(much, kind) {
			const strain = 1.75 * much, half = 40, one = (x, by, long, fat) => { const line = range(25, i => { const t = i / 12 - 1; return [x + long * (-t + by * (t - t ** 3 / 3)), long * t]; }), side = way => line.map(([a, b], i) => { const [x1, y1] = line[Math.max(0, i - 1)], [x2, y2] = line[Math.min(24, i + 1)], far = Math.hypot(x2 - x1, y2 - y1), t = i / 12 - 1, out = fat * (1 - t * t) * way; return [a - (y2 - y1) / far * out, b + (x2 - x1) / far * out]; }); return draw([...side(1), ...side(-1).reverse()], 'vein-fill', true); };
			return `<rect x="-200" y="${90 - half}" width="720" height="${half * 2}" class="shear-zone"/>` + range(9, i => one(-208 + i * 52, strain, 29, 2.5 + 3.5 * much)).join('') + (kind === 'two' && much > 0.4 ? range(8, i => one(-182 + i * 52, 0, 25, 2.6).replace('vein-fill', 'vein-b')).join('') : '');
		},
		// Markers beside a fault. normal: the rock beside it lagged behind. reverse: it moved most right at the fault, and less farther away
		drag(much, kind) {
			const slip = 74 * much, slide = y => Math.sign(y) * slip / 2 * (kind === 'reverse' ? Math.exp(-Math.abs(y) / 38) : 1 - 0.72 * Math.exp(-Math.abs(y) / 20)), side = (x, way) => range(26, i => { const y = way * (i * 4 + 0.4); return [x + slide(y), y]; });
			return rock + range(17, i => -320 + i * 40).map(x => { const name = x === 0 ? 'fold-line fold-line-main' : 'shear-foliation'; return draw(side(x, 1), name) + draw(side(x, -1), name); }).join('') + draw([[-240, 0], [240, 0]], 'fault-line');
		},
		gouge: much => `<rect x="-200" y="-200" width="720" height="580" class="host"/>` + range(18, i => draw([[-300 + i * 36, 100], [-330 + i * 36, 28]], 'face-joint') + draw([[-300 + i * 36, -28], [-270 + i * 36, -100]], 'face-joint')).join('') + crushed(much),
	};
	// The area under a bell curve, for `bend` (Abramowitz and Stegun, 7.1.26)
	function erf(x) { const t = 1 / (1 + 0.3275911 * Math.abs(x)), value = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x); return x < 0 ? -value : value; }

	// ── The drawings ─────────────────────────────
	const flip = (made, toRight) => toRight ? made : `<g transform="translate(${WIDE} 0) scale(-1 1)">${made}</g>`;
	const arrow = ([x1, y1], [x2, y2]) => { const way = Math.sign(x2 - x1); return `<path d="M${fixed(x1)} ${fixed(y1)}L${fixed(x2 - way * 7)} ${fixed(y2)}" class="slip-arrow"/><path d="M${fixed(x2)} ${fixed(y2)}L${fixed(x2 - way * 11)} ${fixed(y2 - 5)}L${fixed(x2 - way * 11)} ${fixed(y2 + 5)}Z" class="slip-arrow-head"/>`; };
	const arrows = (middle, top, bottom, toRight, half = 34) => { const way = toRight ? half : -half; return arrow([middle - way, top], [middle + way, top]) + arrow([middle + way, bottom], [middle - way, bottom]); };
	const frame = (x, y, wide, tall) => `M${x} ${y}H${x + wide}V${y + tall}H${x}Z`;
	const WIDTHS = { garnet: 190, clast: 250, shadow: 250, axes: 200, fish: 320 };  // how much of a scene to keep when it has to be small

	function indicator({ id, kind, much = 1, toRight = true, view = '', alpha = 50, plain, label = 'A kinematic indicator' }) {
		const scene = SCENES[id](much, kind);
		if (view === 'both') {  // each half is a window on the middle of the scene
			const wide = WIDTHS[id] ?? 300, scale = 154 / wide, tall = Math.min(TALL * scale, 128), isEnd = id === 'sheath' && kind === 'across', one = (left, isRight) => { const name = clip(); return inside(name, `<path d="${frame(left, 40, 154, tall)}"/>`, `<g transform="translate(${left + 77 - 160 * scale} ${40 + tall / 2 - 90 * scale}) scale(${scale.toFixed(3)})">${flip(scene, isRight)}</g>`) + `<path d="${frame(left, 40, 154, tall)}" class="scene-edge"/>` + (isEnd ? '' : arrows(left + 77, 28, 40 + tall + 13, isRight, 24)) + text(left + 77, 13, isRight ? 'Top to the right' : 'Top to the left', 'strong small'); };
			return svg(WIDE, tall + 62, `${label}: both senses`, one(2, false) + one(164, true));
		}
		if (view === 'core') {  // a slab of core, cut along the lineation. Down the hole is to the right. The zone crosses it at alpha
			const name = clip(), slab = `<path d="M14 30H306V118H14Z"/>`, scale = 0.78, way = [cos(alpha), -sin(alpha)], out = [-way[1], way[0]], beside = far => [160 + out[0] * far, 74 + out[1] * far];
			const from = beside(-76), to = beside(76), long = 17, tick = ([x, y], sign) => { const [a, b] = [[x - way[0] * long * sign, y - way[1] * long * sign], [x + way[0] * long * sign, y + way[1] * long * sign]], [dx, dy] = way.map(value => value * sign); return `<path d="M${fixed(a[0])} ${fixed(a[1])}L${fixed(b[0] - dx * 6)} ${fixed(b[1] - dy * 6)}" class="slip-arrow"/><path d="M${fixed(b[0])} ${fixed(b[1])}L${fixed(b[0] - dx * 10 - dy * 5)} ${fixed(b[1] - dy * 10 + dx * 5)}L${fixed(b[0] - dx * 10 + dy * 5)} ${fixed(b[1] - dy * 10 - dx * 5)}Z" class="slip-arrow-head"/>`; };
			return svg(WIDE, 164, `${label}, in core cut along the lineation`, inside(name, slab, `<g transform="translate(160 74) rotate(${fixed(-alpha)}) scale(${scale}) translate(-160 -90)">${flip(scene, toRight)}</g>`) + '<path d="M14 30H306V118H14Z" class="core-cut"/>' + (plain ? '' : tick(from, toRight ? 1 : -1) + tick(to, toRight ? -1 : 1)) + text(16, 157, 'Cut along the lineation', 'at-start small') + text(306, 157, 'Down the hole \u2192', 'at-end small'));
		}
		const name = clip();
		return svg(WIDE, 212, label, inside(name, `<path d="${frame(4, 26, 312, 160)}"/>`, `<g transform="translate(0 16)">${flip(scene, toRight)}</g>`) + `<path d="${frame(4, 26, 312, 160)}" class="scene-edge"/>` + (plain ? '' : id === 'sheath' && kind === 'across' ? text(160, 17, 'The movement is towards you or away', 'small') : arrows(160, 13, 200, toRight)));
	}

	// The three faces of a sheared block: along the line and square to the sheets, across the line, and flat on the sheets
	function seenFrom({ face = 'along', toRight = true, plain, label = 'A block of sheared rock, and one of its faces' }) {
		const wide = 96, tall = 54, [dx, dy] = [40, -26], [x, y] = [14, 66], shapes = { along: [[x, y], [x + wide, y], [x + wide, y + tall], [x, y + tall]], across: [[x + wide, y], [x + wide + dx, y + dy], [x + wide + dx, y + dy + tall], [x + wide, y + tall]], flat: [[x, y], [x + wide, y], [x + wide + dx, y + dy], [x + dx, y + dy]] };
		const sheet = [1, 2, 3, 4].map(i => path([[x, y + i * tall / 5], [x + wide, y + i * tall / 5], [x + wide + dx, y + dy + i * tall / 5]], 'shear-foliation')).join(''), streaks = range(6, i => { const part = (i + 0.5) / 6, left = [x + dx * part, y + dy * part]; return path([[left[0] + 8 + (i % 2) * 16, left[1]], [left[0] + wide - 20 + (i % 3) * 6, left[1]]], 'streak'); }).join('');
		const eyes = [[-46, 26, 13], [34, 34, 9], [8, -8, 18], [-58, -34, 10], [60, -26, 12]], seen = { along: flip(SCENES.clast(0.8, 'sigma'), toRight), across: rock + levels([-80, -64, -50, -34, 46, 58, 70, 84], 'shear-foliation') + eyes.map(([a, b, size]) => draw(range(36, i => [a + size * 1.35 * cos(i * 10), b + size * sin(i * 10)]), 'clast-tail', true) + draw(range(36, i => [a + size * 0.8 * cos(i * 10), b + size * 0.8 * sin(i * 10)]), 'clast', true)).join(''), flat: rock + range(22, i => { const random = steadily(i * 91 + 7); random(); return draw([[-120 + random() * 90, -84 + i * 8], [20 + random() * 100, -84 + i * 8]], 'streak'); }).join('') + [[-20, 20], [40, -34]].map(([a, b]) => draw(range(36, i => [a + 34 * cos(i * 10), b + 8 * sin(i * 10)]), 'clast', true)).join('') }[face], name = clip();
		return svg(WIDE, 176, label, Object.entries(shapes).map(([id, points]) => path(points, `cube-face${id === face ? ' cube-picked' : ''}`, true)).join('') + sheet + streaks + path(shapes[face], 'cube-edge', true) + text(78, 146, 'The streaks are the lineation', 'small') + inside(name, `<path d="${frame(176, 34, 138, 104)}"/>`, `<g transform="translate(${245 - 160 * 0.62} ${86 - 90 * 0.62}) scale(0.62)">${seen}</g>`) + `<path d="${frame(176, 34, 138, 104)}" class="scene-edge"/>` + text(245, 170, 'What that face shows', 'small') + (face === 'along' && !plain ? arrows(245, 22, 150, toRight, 24) : ''));
	}

	// first and second: right, left, or '' for none. The first flowed, and the second broke
	function overprint({ first, second = '', plain, label = 'A shear zone that may have moved twice' }) {
		const one = clip(), two = clip(), window = `<path d="${frame(4, 26, 312, 160)}"/>`, half = 24;
		return svg(WIDE, 212, label, inside(one, window, `<g transform="translate(0 16)">${flip(rock + fabric(0.6), first === 'right')}</g>` + (second ? inside(two, `<path d="${frame(4, 106 - half, 312, half * 2)}"/>`, `<g transform="translate(0 16)">${flip(crushed(0.7, half), second === 'right')}</g>`) + path([[4, 106 - half], [316, 106 - half]], 'fault-line') + path([[4, 106 + half], [316, 106 + half]], 'fault-line') : '')) + `<path d="${frame(4, 26, 312, 160)}" class="scene-edge"/>` + (plain ? '' : arrows(76, 13, 200, first === 'right', 28) + text(120, 17, 'flowed', 'small at-start') + (second ? arrows(226, 13, 200, second === 'right', 28) + text(268, 17, 'broke', 'small at-start') : '')));
	}

	function general({ vorticity, much = 1.5, toRight = true, label = 'A square with a circle on it, squashed and sheared' }) {
		const go = moved(vorticity, much), size = 44, way = toRight ? 1 : -1, put = point => { const [x, y] = go(point); return [160 + way * x * size, 88 - y * size]; }, grid = [-1, -0.5, 0, 0.5, 1].map(line => path([[line, -1], [line, 1]].map(put), 'strain-grid') + path([[-1, line], [1, line]].map(put), 'strain-grid')).join('');
		return svg(WIDE, 176, label, `<path d="${frame(4, 4, 312, 168)}" class="block-face"/>` + grid + path(range(72, i => put([0.8 * cos(i * 5), 0.8 * sin(i * 5)])), 'shear-mark', true) + (vorticity > 0.05 ? arrows(160, 16, 160, toRight, 12 + 26 * vorticity) : '') + (vorticity < 0.95 ? [-1, 1].map(side => { const y = 88 + side * 62, to = 88 + side * (62 - 22 * Math.sqrt(1 - vorticity * vorticity)); return `<path d="M290 ${fixed(y)}L290 ${fixed(to + side * 7)}" class="give-arrow"/><path d="M290 ${fixed(to)}L285 ${fixed(to + side * 9)}L295 ${fixed(to + side * 9)}Z" class="give-arrow-head"/>`; }).join('') : ''));
	}

	// A fault running east, and two dykes that strike north: one dips east, the other west. The north side has moved, and the ground is worn flat again
	function offset({ up, sideways, dip = 45, label = 'Two dykes cut by a fault, on a map' }) {
		const scale = 0.8, one = (x, isEast) => { const by = shiftOf({ up, sideways, dip, isEast }) * scale; return path([[x, 206], [x, 105]], 'dyke') + path([[x + by, 105], [x + by, 4]], 'dyke') + path([[x, 180], [x + (isEast ? 16 : -16), 180]], 'symbol') + text(x + (isEast ? 22 : -22), 184, `${dip}°`, `figure-note-over ${isEast ? 'at-start' : 'at-end'}`); }, name = clip();
		return svg(WIDE, 210, label, inside(name, `<path d="${frame(4, 4, 312, 202)}"/>`, `<path d="${frame(4, 4, 312, 202)}" class="map-bed map-bed-young"/>` + one(98, true) + one(222, false) + path([[4, 105], [316, 105]], 'fault-line')) + text(300, 24, 'N', 'north') + text(28, 22, 'Map', 'figure-note'));
	}

	return { scene: (id, much, kind) => SCENES[id](much, kind), flowPast, carried, longest, moved, luck, shiftOf, rowOf, IDS: Object.keys(SCENES), figures: { indicator, seenFrom, overprint, general, offset } };
})();
