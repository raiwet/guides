// Draws the pictures in the lessons, problems and tools, as SVG. Colours come from the page. graph, bars, flow and the rest are
// shared, from learn-parts.js. The ones that are only for engineering:
//   beam      { long, loads, spread, held, forces, sag }: a beam and what's on it. forces writes what the supports push with
//   bending   { long, loads, spread, held }: how much it's bent, all along
//   section   { kind, wide, tall, wall }: the end of a beam, cut through
//   truss     { load }: a small bridge, with what each bar feels
//   gears     { first, second }: two gears, with their teeth
const Figures = (function () {
	const { path, line, text, rect, dot, svg, arrow, clamp, say } = Draw;
	const wall = (x, y) => line(x, y - 34, x, y + 34, 'series look-text') + Array.from({ length: 7 }, (_, i) => line(x, y - 30 + i * 10, x - 8, y - 22 + i * 10, 'outline')).join('');

	function beam({ long, loads = [], spread = 0, held = 'two', forces = false, sag }) {
		const left = 36, right = 304, y = 74, X = at => left + at / long * (right - left), made = Strength.beam({ long, loads, spread, held }), most = sag ? Math.max(...sag.map(([, down]) => Math.abs(down)), 1e-9) : 1, Y = down => y + 4 + down / most * 16;
		return svg(340, 142, `A beam ${say(long)} m long, ${held === 'two' ? 'held at both ends' : 'stuck in a wall at the left'}, with ${[...loads.map(({ at, push }) => `${say(push)} kN at ${say(at)} m`), ...(spread ? [`${say(spread)} kN on each metre`] : [])].join(' and ') || 'nothing on it'}${forces ? `. The left pushes up with ${say(made.left)} kN${held === 'two' ? `, and the right with ${say(made.right)}` : ''}` : ''}`,
			(sag ? path(sag.map(([at, down]) => [X(at), Y(down)]), 'series look-main') : rect(left, y, right - left, 9, 'steel', 2))
			+ (spread ? Array.from({ length: 12 }, (_, i) => arrow(left + 6 + i * (right - left - 12) / 11, 48, left + 6 + i * (right - left - 12) / 11, y - 3, 'look-third')).join('') + line(left + 6, 48, right - 6, 48, 'series look-third') + text(right, 40, `${say(spread)} kN/m`, 'at-end') : '')
			+ loads.map(({ at, push }) => arrow(X(at), 24, X(at), y - 3, 'look-second') + text(clamp(X(at), 30, 310), 16, `${say(push)} kN`, 'strong over')).join('')
			+ (held === 'two' ? [left, right].map(x => path([[x, y + 10], [x - 11, y + 28], [x + 11, y + 28]], 'outline fill-faint', true)).join('') + (forces ? text(left, y + 46, `${say(made.left)} kN up`, 'strong') + text(right, y + 46, `${say(made.right)} kN up`, 'strong') : '') : wall(left, y + 4) + (forces ? text(left + 20, y + 56, `${say(made.left)} kN up, and ${say(made.wall)} kN·m of twist`, 'strong at-start') : ''))
			+ text(170, 138, `${say(long)} m`, 'small'));
	}
	function bending({ long, ...load }) {
		const made = Strength.beam({ long, ...load }), points = Array.from({ length: 101 }, (_, i) => [i / 100 * long, Math.abs(made.bend(i / 100 * long))]);
		return Draw.figures.graph({ label: `Bending along the beam, most at ${say(made.worst)} m`, tall: 180, x: { from: 0, to: long, name: 'm along' }, y: { from: 0, to: Math.max(made.most * 1.15, 1e-6), name: 'bending, kN·m' }, areas: [{ points: [[0, 0], ...points, [long, 0]] }], lines: [{ points }], dots: [{ x: made.worst, y: made.most }] });
	}
	function section({ kind, wide, tall = wide, wall: thick = 0 }) {
		const scale = 104 / Math.max(wide, tall), w = wide * scale, h = tall * scale, t = Math.max(2, thick * scale), x = 170 - w / 2, y = 62 - h / 2;
		const drawn = { plank: () => rect(x, y, w, h, 'steel', 1), rod: () => dot(170, 62, 'steel', w / 2), tube: () => dot(170, 62, 'steel', w / 2) + `<circle cx="170" cy="62" r="${Math.max(0, w / 2 - t).toFixed(1)}" style="fill: var(--bg)" class="outline"/>`, ibeam: () => path([[x, y], [x + w, y], [x + w, y + t], [170 + t / 2, y + t], [170 + t / 2, y + h - t], [x + w, y + h - t], [x + w, y + h], [x, y + h], [x, y + h - t], [170 - t / 2, y + h - t], [170 - t / 2, y + t], [x, y + t]], 'steel', true) }[kind]();
		return svg(340, 142, `The end of the beam: ${{ plank: 'a solid rectangle', rod: 'a solid round bar', tube: 'a round tube', ibeam: 'an I shape' }[kind]}, ${say(wide)} mm wide${kind === 'plank' || kind === 'ibeam' ? ` and ${say(tall)} mm tall` : ''}`, drawn + text(170, 134, kind === 'plank' || kind === 'ibeam' ? `${say(wide)} wide × ${say(tall)} tall, mm` : `${say(wide)} mm across`, 'small'));
	}
	// A bridge of three triangles, 60° each, with a load in the middle of the bottom
	function truss({ load }) {
		const long = 82, high = long * Math.sin(Math.PI / 3), y = 112, A = [47, y], B = [47 + long, y], C = [47 + 2 * long, y], D = [47 + 3 * long, y], E = [47 + long / 2, y - high], F = [47 + 1.5 * long, y - high], G = [47 + 2.5 * long, y - high];
		// load shared by the two bottom joints, so each end holds half
		const end = load / 2, slope = end / Math.sin(Math.PI / 3), low = end / Math.tan(Math.PI / 3), bars = [[A, E, -slope], [E, B, slope], [B, F, 0], [F, C, 0], [C, G, slope], [G, D, -slope], [A, B, low], [B, C, 2 * low], [C, D, low], [E, F, -2 * low], [F, G, -2 * low]];
		const draw = ([from, to, force]) => line(...from, ...to, `series ${force > 0.01 ? 'look-second' : force < -0.01 ? 'look-main' : 'look-faint dashed'}`) + (Math.abs(force) > 0.01 ? text((from[0] + to[0]) / 2, (from[1] + to[1]) / 2 + (from[1] === to[1] ? (from[1] < y ? -7 : 16) : 4), say(Math.abs(force), 2), 'over strong small') : '');
		return svg(340, 160, `A bridge made of triangles, with ${say(load / 2)} kN at each of two joints. The top bars are squeezed, the bottom ones are pulled`, bars.map(draw).join('') + [A, B, C, D, E, F, G].map(([x, top]) => dot(x, top, 'spot fill-main', 5)).join('') + [B, C].map(([x]) => arrow(x, y + 22, x, y + 42, 'look-third') + text(x + 8, y + 40, `${say(load / 2)} kN`, 'at-start small')).join(''));
	}
	function gears({ first, second }) {
		const scale = Math.min(118 / (first + second), 68 / Math.max(first, second)), a = Math.max(8, first * scale), b = Math.max(8, second * scale), y = 80, ring = (x, r, teeth, look, from) => { const count = Math.round(teeth), points = Array.from({ length: count * 4 }, (_, i) => { const turn = (i + from) / (count * 4) * Math.PI * 2, far = r + (i % 4 < 2 ? 3.2 : -3.2); return [x + far * Math.cos(turn), y + far * Math.sin(turn)]; }); return path(points, look, true) + dot(x, y, 'spot fill-main', 4); }, x1 = 170 - (a + b) + a, x2 = x1 + a + b;
		return svg(340, 180, `A gear with ${first} teeth turning one with ${second}`, ring(x1, a, first, 'steel', 0) + ring(x2, b, second, 'steel', 2) + text(x1, 176, `${first} teeth`, 'strong') + text(x2, 176, `${second} teeth`, 'strong'));
	}
	return { ...Draw.figures, beam, bending, section, truss, gears };
})();
