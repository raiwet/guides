// The drawings, as SVG. Nothing here touches the page. Colours are classes, in style.css.
//   block    a block of ground you can turn, with planes, lines or a cut through it
//   net      a stereonet, lower hemisphere
//   core     a piece of core with a plane cutting it, and the view looking down the hole
//   drilled  a hole through a bed, from the side
//   fold     a fold, end on
//   fault    beds cut by a fault, from the side, or a marker cut by one, from above
//   squeezed two faults that cross, and which way the rock was pushed
//   traces   a tilted bed cut by an up-and-down fault, on a map
//   shear    a shear zone, with its foliation or its gashes
//   nose     a plunging fold, on a map
//   cleaved  a leaning fold with cleavage, and one spot on it
//   younging beds or pillows that show which way was up
//   jog      a fault with a bend, sliding
//   valley   a surface crossing a valley, on a map with contours
//   tracing  plotting a plane by hand: the net, and the tracing paper turned over it
//   deformed a square with a circle on it, squashed or sheared
//   pushed   beds carried over a ramp, or sagging into a curved fault
//   riedel   the small faults beside a big one, on a map
//   holed    a hole straight down through a fault
//   clast    a hard grain with tails, or shear bands     steps   the steps on a fault's surface
//   parasitic a big fold with small ones on it, and one spot on it
//   refold   what a map looks like where rock was folded twice
//   boudins  a stiff layer pulled apart                   buckled a stiff layer pushed end-on
//   crossed  two veins, one cutting the other             slanted  a bed on a section that's been stretched upward
//   face     a rock face with a surface in it             symbols  the symbols on a structure map
//   ellipse  a line on the plane that cuts core           outcrop  a bed crossing a slope, from the side
//   depths   the heights of a buried surface, on a map    abut     joints that stop at others
//   angled   an old fault, and the push on it             mohr     Mohr’s circle
// The ones that any guide can use, like graph and flow, come from learn-parts.js
const Figures = (function () {
	const { sin, cos, tan, dot, cross, times, plus, unit, lineVector, strikeVector, dipVector, poleVector } = Geometry;
	const fixed = value => (Math.abs(value) < 0.05 ? 0 : value).toFixed(1);
	const pathOf = (points, closed) => points.length ? `M${points.map(([x, y]) => `${fixed(x)} ${fixed(y)}`).join('L')}${closed ? 'Z' : ''}` : '';
	const path = (points, name, closed) => `<path d="${pathOf(points, closed)}" class="${name}"/>`;
	const text = ([x, y], words, name = '') => `<text x="${fixed(x)}" y="${fixed(y)}" class="${name}">${words}</text>`;
	const dotAt = ([x, y], name, size = 5) => `<circle cx="${fixed(x)}" cy="${fixed(y)}" r="${size}" class="${name}"/>`;
	const svg = (wide, tall, label, inside) => `<svg viewBox="0 0 ${wide} ${tall}" role="img" aria-label="${label}">${inside}</svg>`;
	// An arrow from one point to another, with a head
	function arrow([x1, y1], [x2, y2], name) {
		const length = Math.hypot(x2 - x1, y2 - y1);
		if (length < 4) return dotAt([x2, y2], `${name}-head`, 4);
		const [across, along] = [(x2 - x1) / length, (y2 - y1) / length], head = Math.min(11, length * 0.6);
		return path([[x1, y1], [x2 - across * head * 0.7, y2 - along * head * 0.7]], name) + path([[x2, y2], [x2 - across * head - along * head * 0.45, y2 - along * head + across * head * 0.45], [x2 - across * head + along * head * 0.45, y2 - along * head - across * head * 0.45]], `${name}-head`, true);
	}

	// ── The block ────────────────────────────────
	// Planes go through the middle of its top. `turn` is the compass direction you're looking
	const DEEP = 1.25, TILT = 27;
	const FACES = [
		{ out: [0, 0, 1], corners: [[-1, -1, 0], [1, -1, 0], [1, 1, 0], [-1, 1, 0]] },
		{ out: [0, -1, 0], corners: [[-1, -1, 0], [1, -1, 0], [1, -1, -DEEP], [-1, -1, -DEEP]] }, { out: [0, 1, 0], corners: [[-1, 1, 0], [1, 1, 0], [1, 1, -DEEP], [-1, 1, -DEEP]] },
		{ out: [1, 0, 0], corners: [[1, -1, 0], [1, 1, 0], [1, 1, -DEEP], [1, -1, -DEEP]] }, { out: [-1, 0, 0], corners: [[-1, -1, 0], [-1, 1, 0], [-1, 1, -DEEP], [-1, -1, -DEEP]] },
		{ out: [0, 0, -1], corners: [[-1, -1, -DEEP], [1, -1, -DEEP], [1, 1, -DEEP], [-1, 1, -DEEP]] },
	];
	// Where a plane through the middle of the top crosses a face: two points, or none
	function crossing(normal, { corners }) {
		const found = [];
		corners.forEach((corner, i) => {
			const next = corners[(i + 1) % 4], here = dot(normal, corner), there = dot(normal, next);
			if (Math.abs(here) < 1e-9) found.push(corner);
			else if (here * there < -1e-12) found.push(plus(times(corner, there / (there - here)), times(next, here / (here - there))));
		});
		const apart = found.filter((point, i) => found.findIndex(other => Math.hypot(...plus(point, times(other, -1))) < 1e-6) === i);
		return apart.length >= 2 ? apart.slice(0, 2) : [];
	}
	const leaving = direction => Math.min(...direction.map((value, i) => i === 2 ? value < -1e-9 ? DEEP / -value : Infinity : Math.abs(value) > 1e-9 ? 1 / Math.abs(value) : Infinity));  // how far to the block's edge
	function block({ planes = [], line, rake, section, turn = 335, arrows = true, label = 'A block of ground' }) {
		const size = 74, right = [cos(turn), -sin(turn), 0], ahead = [sin(turn), cos(turn), 0];
		const place = v => [160 + size * dot(v, right), 92 - size * (v[2] * cos(TILT) + dot(v, ahead) * sin(TILT))];
		const seen = FACES.filter(({ out }) => out[2] === 1 || (out[2] === 0 && dot(out, ahead) < -1e-6)), hidden = FACES.filter(face => !seen.includes(face));
		let made = hidden.map(({ corners }) => path(corners.map(place), 'block-hidden', true)).join('');
		const sheet = (normal, name) => {  // the whole of a plane inside the block
			const points = Math.abs(normal[2]) > 0.99999 ? FACES[0].corners : FACES.flatMap(face => crossing(normal, face)), middle = times(plus(...points), 1 / points.length);
			const one = unit(plus(points[0], times(middle, -1))), other = cross(normal, one);
			const angle = point => { const from = plus(point, times(middle, -1)); return Math.atan2(dot(from, other), dot(from, one)); };
			return path([...points].sort((a, b) => angle(a) - angle(b)).map(place), name, true);
		};
		const cut = section === undefined ? null : [cos(section), -sin(section), 0];  // square to the cut
		if (cut) made += sheet(cut, 'block-cut');
		planes.forEach((plane, i) => { made += sheet(poleVector(plane), `plane-sheet plane-${i + 1}`); });
		made += seen.map(({ corners }) => path(corners.map(place), 'block-face', true)).join('');
		planes.forEach((plane, i) => { for (const face of seen) made += path(crossing(poleVector(plane), face).map(place), `plane-trace plane-${i + 1}`); });
		if (cut) for (const face of seen) made += path(crossing(cut, face).map(place), 'cut-trace');
		if (cut && planes[0]) { const along = unit(cross(cut, poleVector(planes[0]))), down = along[2] > 0 ? times(along, -1) : along; made += path([[0, 0, 0], times(down, leaving(down))].map(place), 'line-arrow'); }
		if (arrows && planes.length === 1 && !line && !cut && planes[0].dip > 0) { const direction = dipVector(planes[0]); made += arrow(place([0, 0, 0]), place(times(direction, Math.min(1, leaving(direction)) * 0.92)), 'dip-arrow'); }
		if (line) {
			const direction = lineVector(line), end = times(direction, leaving(direction));
			made += path([end, [end[0], end[1], 0]].map(place), 'line-drop') + path([[0, 0, 0], [end[0], end[1], 0]].map(place), 'line-drop');
			if (rake && planes[0]) made += path(Array.from({ length: 13 }, (_, i) => place(times(lineVector(Geometry.lineFromRake(planes[0], rake * i / 12)), 0.42))), 'rake-arc');
			made += arrow(place([0, 0, 0]), place(end), 'line-arrow');
		}
		made += arrow(place([0, 1.12, 0]), place([0, 1.55, 0]), 'north-arrow') + text(plus([...place([0, 1.8, 0]), 0], [0, 5, 0]), 'N', 'north');
		return svg(320, 250, label, made);
	}

	// ── The stereonet ────────────────────────────
	// planes and lines can carry a class in `look`. `cone` is every pole that fits one alpha
	const RADIUS = 122, CENTRE = [150, 158];
	function net({ planes = [], poles = [], lines = [], cone, cones = cone ? [cone] : [], crowd, equalAngle, plain, label = 'A stereonet' }) {
		const spot = line => { const [right, up] = Geometry.onNet(line, equalAngle); return [CENTRE[0] + RADIUS * right, CENTRE[1] - RADIUS * up]; };
		const circle = (plane, name) => path(Geometry.greatCircle(plane).map(spot), name);
		let made = `<circle cx="${CENTRE[0]}" cy="${CENTRE[1]}" r="${RADIUS}" class="net-rim"/>`;
		if (!plain) for (let angle = 10; angle < 180; angle += 10) {
			const name = angle % 30 ? 'net-line' : 'net-line net-line-30';
			made += circle(angle <= 90 ? { strike: 0, dip: angle } : { strike: 180, dip: 180 - angle }, name);
			if (angle !== 90) made += path(Array.from({ length: 37 }, (_, i) => spot(i === 0 ? { trend: angle, plunge: 0 } : i === 36 ? { trend: 360 - angle, plunge: 0 } : Geometry.lineFrom([sin(angle) * cos(i * 5), cos(angle), -sin(angle) * sin(i * 5)]))), name);
		}
		if (!plain) made += circle({ strike: 90, dip: 90 }, 'net-line net-line-30');
		for (let angle = 0; angle < 360; angle += 30) {
			const at = out => [CENTRE[0] + (RADIUS + out) * sin(angle), CENTRE[1] - (RADIUS + out) * cos(angle)], [x, y] = at(16);
			made += path([at(0), at(5)], 'net-tick') + text([x, y + 4], angle ? String(angle).padStart(3, '0') : 'N', angle ? 'net-label' : 'net-label north');
		}
		// Lines around where poles crowd together: 2, 4, 8 and 16 times what an even scatter would give
		if (crowd) { const vectors = crowd.map(lineVector), high = (right, up) => { const line = Geometry.offNet(right, up, equalAngle); return line ? Geometry.crowding(vectors, lineVector(line)) : 0; }; [2, 4, 8, 16].forEach((level, i) => { made += `<path d="${edges(high, [-1, 1, -1, 1], 50, 50, level, (right, up) => [CENTRE[0] + RADIUS * right, CENTRE[1] - RADIUS * up])}" class="net-crowd net-crowd-${i + 1}"/>`; }); }
		for (const cone of cones) {
			const points = Array.from({ length: 121 }, (_, i) => { const v = plus(times(lineVector(cone.hole), sin(cone.alpha)), times(Geometry.around360(cone.hole, i * 3), cos(cone.alpha))); return { below: v[2] <= 0, at: spot(Geometry.lineFrom(v)) }; });
			let run = [];
			points.forEach((point, i) => { if (i && point.below !== points[i - 1].below) { made += path(run, 'net-cone'); run = []; } run.push(point.at); });
			made += path(run, 'net-cone');
		}
		planes.forEach((plane, i) => { made += circle(plane, `net-plane ${plane.look || `plane-${i + 1}`}`); });
		for (const pole of poles) made += dotAt(spot(pole), `net-pole ${pole.look || ''}`, 4.5);
		for (const line of lines) { const [x, y] = spot(line); made += line.look === 'axis' ? path([[x, y - 8], [x + 7, y + 5], [x - 7, y + 5]], 'net-axis', true) : `<rect x="${fixed(x - 4.5)}" y="${fixed(y - 4.5)}" width="9" height="9" class="net-point ${line.look || ''}"/>`; }
		return svg(300, 312, label, made);
	}

	// ── Core ─────────────────────────────────────
	// Down the hole is to the right. The bottom line faces you, so clockwise, looking down the hole, is downwards
	let clips = 0;
	function core({ alpha, beta, label = 'A piece of core' }) {
		const wide = 27, middle = [132, 52], from = 14, to = 250, id = `core-${++clips}`;
		const at = angle => [middle[0] + wide * cos(angle - beta) / tan(alpha), middle[1] + wide * sin(angle)];
		const run = (start, end) => Array.from({ length: 37 }, (_, i) => at(start + (end - start) * i / 36));
		const isInFront = cos(beta) >= 0, end = at(beta);
		let made = `<clipPath id="${id}"><path d="M${from} ${middle[1] - wide}H${to}V${middle[1] + wide}H${from}Z"/></clipPath><path d="M${from} ${middle[1] - wide}H${to}A10 ${wide} 0 0 1 ${to} ${middle[1] + wide}H${from}A10 ${wide} 0 0 1 ${from} ${middle[1] - wide}Z" class="core-side"/><ellipse cx="${from}" cy="${middle[1]}" rx="10" ry="${wide}" class="core-end"/>`;
		made += `<g clip-path="url(#${id})">${path(run(90, 270), 'core-back')}${path([...run(-90, 90), ...run(90, 270)], 'core-sheet', true)}${path(run(-90, 90), 'core-front')}</g>`;
		made += path([[from + 12, middle[1]], [to, middle[1]]], 'core-line') + [60, 200].map(x => path([[x - 6, middle[1] - 6], [x, middle[1]], [x - 6, middle[1] + 6]], 'core-line')).join('');
		if (end[0] < to && end[0] > from) made += dotAt(end, isInFront ? 'core-apex' : 'core-apex core-apex-behind', 5);
		made += text([middle[0], 100], 'Down the hole →', 'figure-note');
		// The end view: the bottom line at 6 o'clock, and beta going clockwise from it
		const [x, y] = [300, 52], out = size => [x - size * sin(beta), y + size * cos(beta)];
		made += `<circle cx="${x}" cy="${y}" r="30" class="core-dial"/>` + path([[x, y], [x, y + 30]], 'core-line');
		if (beta > 0.5) made += path([[x, y], ...Array.from({ length: 37 }, (_, i) => [x - 14 * sin(beta * i / 36), y + 14 * cos(beta * i / 36)])], 'core-turn', true);
		made += path([[x, y], out(30)], 'core-beta') + dotAt(out(30), 'core-apex', 5) + text([x, 100], 'Looking down it', 'figure-note');
		return svg(345, 108, label, made);
	}

	// ── A hole through a bed, from the side ──────
	// The hole goes down to the right. The bed is always as thick; only the length in the hole changes
	function drilled({ hole, dip, away, label = 'A drill hole through a bed' }) {
		const middle = [160, 122], thick = 44, reach = 420;
		const along = away ? [cos(dip), sin(dip)] : [-cos(dip), sin(dip)], down = [cos(hole), sin(hole)], out = [-along[1], along[0]];
		const facing = Math.abs(down[0] * out[0] + down[1] * out[1]), half = thick / 2 / Math.max(facing, 0.02);
		const edge = side => [[-reach, 1], [reach, 1]].map(([far]) => [middle[0] + along[0] * far + out[0] * side, middle[1] + along[1] * far + out[1] * side]);
		const from = Math.min((middle[1] - 26) / down[1], 1000), collar = [middle[0] - down[0] * from, 26], ends = [-half, half].map(far => [middle[0] + down[0] * far, middle[1] + down[1] * far]);
		const id = `drilled-${++clips}`, true1 = [middle[0] + along[0] * 62 - out[0] * thick / 2, middle[1] + along[1] * 62 - out[1] * thick / 2];
		return svg(320, 220, label, `<clipPath id="${id}"><path d="M4 26H316V216H4Z"/></clipPath><path d="M4 26H316V216H4Z" class="block-face"/><g clip-path="url(#${id})">${path([...edge(-thick / 2), ...edge(thick / 2).reverse()], 'bed', true)}${path([collar, [middle[0] + down[0] * 300, middle[1] + down[1] * 300]], 'hole')}${path(ends, 'hole-inside')}${path([true1, [true1[0] + out[0] * thick, true1[1] + out[1] * thick]], 'bed-thickness')}</g>${path([[4, 26], [316, 26]], 'ground')}${dotAt(collar, 'core-apex', 5)}`);
	}

	// ── A fold, looking along its axis ───────────
	function fold({ between, label = 'A fold, end on' }) {  // between: the angle between its limbs
		const slope = (180 - between) / 2, rows = [-22, 0, 22], wave = 78;
		const shape = lift => { const points = []; let y = 0, all = []; for (let x = -wave * 1.5; x <= wave * 1.5; x += 3) { const lean = -slope * Math.sin(x / wave * Math.PI); y += 3 * tan(Math.max(-80, Math.min(80, lean))) * -1; all.push([x, y]); } const mid = (Math.max(...all.map(([, y]) => y)) + Math.min(...all.map(([, y]) => y))) / 2, tall = Math.max(...all.map(([, y]) => y)) - mid, scale = Math.min(1, 42 / Math.max(tall, 1)); for (const [x, y] of all) points.push([160 + x, 72 - (y - mid) * scale + lift]); return points; };
		return svg(320, 145, label, rows.map((lift, i) => path(shape(lift), i === 1 ? 'fold-line fold-line-main' : 'fold-line')).join(''));
	}

	// ── Faults ───────────────────────────────────
	// A drawing in a frame, so nothing spills out of it. Down the page is down, or south on a map
	function framed(wide, tall, label, inside, outside = '') {
		const id = `framed-${++clips}`;
		return svg(wide, tall, label, `<clipPath id="${id}"><path d="M4 4H${wide - 4}V${tall - 4}H4Z"/></clipPath><g clip-path="url(#${id})"><path d="M4 4H${wide - 4}V${tall - 4}H4Z" class="block-face"/>${inside}</g>${outside}`);
	}
	const beside = ([x, y], angle, side, size = 30) => {  // an arrow beside a fault: angle is where it points, clockwise from right
		const along = [cos(angle), sin(angle)], out = [-along[1] * side, along[0] * side], at = [x + out[0] * 13, y + out[1] * 13];
		return arrow([at[0] - along[0] * size / 2, at[1] - along[1] * size / 2], [at[0] + along[0] * size / 2, at[1] + along[1] * size / 2], 'slip-arrow');
	};
	// kind: normal, reverse, left or right. The fault dips to the right, so the hanging wall is on that side
	function fault({ kind, dip = 60, plain, label = 'Rock cut by a fault' }) {
		const half = plain ? () => '' : beside;
		if (kind === 'left' || kind === 'right') {
			const slip = kind === 'right' ? 34 : -34, marker = (shift, y, tall) => `<rect x="${130 + shift}" y="${y}" width="44" height="${tall}" class="bed"/>`;
			return framed(320, 190, label, marker(slip, 0, 95) + marker(-slip, 95, 95) + path([[0, 95], [320, 95]], 'fault-line') + half([250, 95], slip > 0 ? 0 : 180, slip > 0 ? -1 : 1) + half([60, 95], slip > 0 ? 180 : 0, slip > 0 ? -1 : 1), text([300, 24], 'N', 'north') + text([40, 24], 'Map', 'figure-note'));
		}
		const down = [cos(dip), sin(dip)], middle = [160, 95], sign = kind === 'normal' ? 1 : -1, slip = down.map(value => value * 46 * sign), id = `fault-${++clips}`;
		const at = far => [middle[0] + down[0] * far, middle[1] + down[1] * far], beds = ([x, y]) => [30, 78, 126, 174].map((top, i) => `<path d="M${fixed(-300 + x)} ${fixed(top + y - 60)}H${fixed(700 + x)}v26H${fixed(-300 + x)}Z" class="${i === 1 ? 'bed' : 'bed bed-plain'}"/>`).join('');
		const side = [[at(-400), at(400), [-400, 500], [-400, -400]], [at(-400), at(400), [900, 500], [900, -400]]];
		return framed(320, 190, label, side.map((corners, i) => `<clipPath id="${id}-${i}"><path d="${pathOf(corners, true)}"/></clipPath><g clip-path="url(#${id}-${i})">${beds(i ? slip : [0, 0])}</g>`).join('') + path([at(-400), at(400)], 'fault-line') + half(at(-20), sign > 0 ? dip : dip + 180, sign > 0 ? -1 : 1) + half(at(-20), sign > 0 ? dip + 180 : dip, sign > 0 ? -1 : 1), text([50, 22], 'From the side', 'figure-note figure-note-over'));
	}
	// push: up (straight down on it) or across. The faults are 30 degrees either side of the push
	function squeezed({ push, view = 'side', vein, label = 'Two faults that cross' }) {
		const middle = [160, 105], at = push === 'up' ? 90 : 0, ends = angle => [[-88, 1], [88, 1]].map(([far]) => [middle[0] + cos(angle) * far, middle[1] + sin(angle) * far]);
		const big = (angle, isIn, name) => [angle, angle + 180].map(way => { const near = [middle[0] + cos(way) * (Math.abs(cos(way)) > 0.5 ? 112 : 66), middle[1] + sin(way) * 66], far = [near[0] + cos(way) * 30, near[1] + sin(way) * 30]; return arrow(isIn ? far : near, isIn ? near : far, name); }).join('');
		return framed(320, 210, label, (vein ? [-22, 0, 22].map(off => { const across = [-sin(at) * off, cos(at) * off]; return path([-1, 1].map(end => [middle[0] + across[0] + cos(at) * 26 * end, middle[1] + across[1] + sin(at) * 26 * end]), 'vein'); }).join('') : [at - 30, at + 30].map(angle => path(ends(angle), 'fault-line')).join('')) + big(at, true, 'push-arrow') + big(at + 90, false, 'give-arrow'), text(view === 'map' ? [28, 22] : [46, 20], view === 'map' ? 'Map' : 'From the side', 'figure-note') + (view === 'map' ? text([300, 24], 'N', 'north') : ''));
	}
	// The bed strikes north and dips east; the fault runs east. The north side went up by `up` and was worn flat again
	function traces({ dip, up, label = 'A bed cut by a fault, on a map' }) {
		const shift = Math.max(-150, Math.min(150, up / tan(dip))), bed = (x, y) => `<rect x="${fixed(x)}" y="${y}" width="30" height="95" class="bed"/>`;
		return framed(320, 190, label, bed(145 + shift, 0) + bed(145, 95) + path([[0, 95], [320, 95]], 'fault-line') + text([50, 60], up > 0 ? 'Went up' : up < 0 ? 'Went down' : '', 'figure-note'), text([300, 24], 'N', 'north') + text([28, 22], 'Map', 'figure-note'));
	}

	// ── Shear zones ──────────────────────────────
	// strain is how far the top slid over the bottom, for each unit of thickness. The foliation
	// lies along the stretch, at tan(2 × angle) = 2 / strain (Ramsay). toRight: the top went right
	const foliationAngle = strain => 0.5 * Math.atan2(2, strain) * 180 / Math.PI;
	function shear({ strain, toRight = true, show = 'foliation', plain, label = 'A shear zone' }) {
		const top = 52, bottom = 142, way = toRight ? 1 : -1, angle = foliationAngle(Math.max(strain, 0.01));
		let made = `<rect x="0" y="${top}" width="320" height="${bottom - top}" class="shear-zone"/>`;
		if (show === 'gashes') {  // they open square to the stretch, so they lean the other way
			// The middle is oldest, so the shear has turned it the most. The tips are new, at 45 degrees
			for (let x = 45; x <= 275; x += 46) made += path(Array.from({ length: 21 }, (_, i) => { const t = i / 10 - 1; return [x + way * 27 * (-t + strain * (t - t * t * t / 3)), 97 - 27 * t]; }), 'vein');
		} else if (show === 'circles') {
			const root = Math.sqrt(strain * strain + 4), long = 24 * (root + strain) / 2, thin = 24 * (root - strain) / 2;
			for (const x of [70, 160, 250]) made += `<ellipse cx="${x}" cy="97" rx="${fixed(long)}" ry="${fixed(thin)}" transform="rotate(${fixed(-angle * way)} ${x} 97)" class="shear-mark"/>` + path([[x - long * cos(angle), 97 + way * long * sin(angle)], [x + long * cos(angle), 97 - way * long * sin(angle)]], 'shear-foliation');
		} else {
			for (let row = 0; row < 3; row++) for (let x = -20 + row * 9; x < 340; x += 17) {
				const y = top + 15 + row * 30, dx = way * 12 / tan(Math.max(angle, 12)), reach = Math.min(Math.abs(dx), 34) * way;
				made += `<path d="M${fixed(x - reach)} ${y + 13}C${fixed(x - reach * 0.3)} ${y + 12} ${fixed(x + reach * 0.3)} ${y - 12} ${fixed(x + reach)} ${y - 13}" class="shear-foliation"/>`;
			}
			for (const y of [top + 30, top + 60]) made += path([[0, y], [320, y]], 'shear-plane');
		}
		made += path([[0, top], [320, top]], 'shear-edge') + path([[0, bottom], [320, bottom]], 'shear-edge');
		if (!plain) made += arrow([160 - 36 * way, 30], [160 + 36 * way, 30], 'slip-arrow') + arrow([160 + 36 * way, 164], [160 - 36 * way, 164], 'slip-arrow');
		return framed(320, 194, label, made);
	}

	// ── Folds, on a map and with cleavage ────────
	// On a map, the axis plunges north. The oldest beds are in the middle of an anticline
	function nose({ plunge, syncline, turn = 0, plain, label = 'A plunging fold on a map' }) {
		const steep = tan(Math.max(plunge, 1)), up = syncline ? -1 : 1, wave = x => 46 * Math.cos((x - 160) / 150 * Math.PI) * up;
		const edge = lift => { const points = []; for (let x = -60; x <= 380; x += 5) points.push([x, 140 - Math.max(-600, Math.min(600, (wave(x) + lift) / steep))]); return points; };
		// Lower beds are older. Each is filled up to its top edge, the youngest first
		const lifts = [70, 35, 0, -35, -70], fill = lift => { const points = edge(lift); return `<path d="${pathOf([...points, [380, 900], [-60, 900]], true)}" class="map-bed map-bed-${lifts.indexOf(lift)}"/>`; };
		return framed(320, 280, label, `<rect x="0" y="0" width="320" height="280" class="map-bed map-bed-young"/><g transform="rotate(${turn} 160 140)">${lifts.map(fill).join('')}</g>`, text([300, 24], 'N', 'north') + (plain ? '' : text([160, 268], 'Older beds are darker', 'figure-note figure-note-over')));
	}
	// A fold that leans over. `at` goes along it, 0 to 100. Its axial plane dips to the left
	const LEAN = 50, SWING = 2.6;
	function spotOn(at) {
		const phase = (at / 100 * 2 - 1) * Math.PI, steep = SWING * Math.cos(phase), along = [1 + steep * cos(LEAN), steep * sin(LEAN)];  // which way the bed runs, right and up
		const slope = Math.atan2(along[1], along[0]) * 180 / Math.PI, dip = Math.abs(slope) > 90 ? 180 - Math.abs(slope) : Math.abs(slope);
		return { phase, along, dip, isUpright: along[0] > 0, sameWay: along[0] * along[1] > 0 };
	}
	function cleaved({ at, label = 'A leaning fold with cleavage' }) {
		const size = 40, place = (phase, lift) => { const push = SWING * Math.sin(phase); return [160 + size * (phase + push * cos(LEAN)) - lift * 0, 112 - size * push * sin(LEAN) - lift]; };
		const bed = lift => Array.from({ length: 121 }, (_, i) => place((i / 60 - 1) * Math.PI * 1.5, lift)), cleavage = [];
		for (let x = -160; x < 420; x += 17) cleavage.push(path([[x, 230], [x + 230 / tan(LEAN), 0]], 'cleavage'));
		const { phase, along } = spotOn(at), long = Math.hypot(...along), [x, y] = place(phase, 0), young = [-along[1] / long, along[0] / long];
		return framed(320, 224, label, cleavage.join('') + [-26, 26].map(lift => path(bed(lift), 'fold-line')).join('') + path(bed(0), 'fold-line fold-line-main') + arrow([x, y], [x + young[0] * 40, y - young[1] * 40], 'slip-arrow') + dotAt([x, y], 'core-apex', 6));
	}

	// ── Which way was up ─────────────────────────
	function younging({ clue, flipped, label = 'Layers that show which way was up' }) {
		let seed = 9, made = '';
		const random = () => { seed = seed * 48271 % 2147483647; return seed / 2147483647; };
		for (let i = 0; i < 5; i++) random();
		if (clue === 'graded') for (const [from, to] of [[8, 92], [92, 176]]) {
			made += `<rect x="0" y="${from}" width="320" height="${to - from}" class="bed"/>`;
			for (let i = 0; i < 230; i++) { const deep = Math.sqrt(random()), size = 0.7 + 4.6 * deep * deep * (0.5 + random() * 0.5); made += `<circle cx="${fixed(random() * 320)}" cy="${fixed(from + size + deep * (to - from - 2 * size))}" r="${fixed(size)}" class="grain"/>`; }
			made += path([[0, to], [320, to]], 'shear-edge');
		}
		if (clue === 'crossbeds') for (const [from, to] of [[8, 64], [64, 120], [120, 176]]) {
			made += `<rect x="0" y="${from}" width="320" height="${to - from}" class="bed"/>`;
			for (let x = -90; x < 330; x += 19) made += `<path d="M${x} ${from}C${x + 14} ${to - 20} ${x + 40} ${to - 2} ${x + 84} ${to}" class="bed-line"/>`;
			made += path([[0, from], [320, from]], 'shear-edge') + path([[0, to], [320, to]], 'shear-edge');
		}
		if (clue === 'pillows') { made += '<rect x="0" y="0" width="320" height="190" class="pillow-between"/>'; for (const [x, y] of [[30, 50], [110, 46], [192, 50], [274, 46], [-10, 112], [70, 108], [151, 110], [233, 110], [312, 108], [30, 172], [110, 170], [192, 172], [274, 170]]) made += `<path d="M${x} ${y + 34}C${x - 7} ${y + 21} ${x - 44} ${y + 24} ${x - 40} ${y - 4}C${x - 36} ${y - 32} ${x + 36} ${y - 32} ${x + 40} ${y - 4}C${x + 44} ${y + 24} ${x + 7} ${y + 21} ${x} ${y + 34}Z" class="pillow"/>`; }
		if (clue === 'loads') made += '<rect x="0" y="0" width="320" height="190" class="mud"/><path d="M0 0H320V88C306 118 270 122 262 98Q258 74 250 98C240 128 196 126 186 98Q181 66 175 98C164 124 122 124 112 98Q107 72 101 98C92 126 50 124 40 98Q36 78 30 98C24 112 10 112 0 98Z" class="bed"/>';
		return framed(320, 184, label, flipped ? `<g transform="translate(0 184) scale(1 -1)">${made}</g>` : made);
	}

	// ── A fault with a bend ──────────────────────
	// The far side moves by `slip`, to the right if it's more than 0. `arrows` shows a way without moving it. The bend steps up to the right
	function jog({ slip, arrows = slip, flipped, view = 'Map', label = 'A fault with a bend' }) {
		const height = x => x < 125 ? 128 : x > 195 ? 72 : 128 - 56 * (x - 125) / 70, points = Array.from({ length: 81 }, (_, i) => i * 5 - 40), near = points.map(x => [x, height(x)]), far = points.map(x => [x, height(x - slip)]);
		const isOpen = slip < 0, between = isOpen ? [...far, ...[...near].reverse()] : [...near, ...[...far].reverse()], mirror = flipped ? ' transform="translate(320 0) scale(-1 1)"' : '', way = Math.sign(arrows) * (flipped ? -1 : 1);
		return framed(320, 194, label, `<g${mirror}>${slip ? path(between, isOpen ? 'vein-fill' : 'crush-fill', true) : ''}${path(near, 'fault-line')}${path(far, 'fault-line')}</g>` + (way ? arrow([160 - way * 34, 30], [160 + way * 34, 30], 'slip-arrow') + arrow([160 + way * 34, 170], [160 - way * 34, 170], 'slip-arrow') : ''), text([view.length > 4 ? 46 : 28, 20], view, 'figure-note'));
	}

	// ── On a map ─────────────────────────────────
	// The lines where a height is exactly so much, as one path: each small square of a grid is crossed or it isn't. place turns [x, y] into a spot on the page
	function edges(high, [left, right, low, top], across, up, level, place) {
		const X = i => left + (right - left) * i / across, Y = j => low + (top - low) * j / up, rows = Array.from({ length: up + 1 }, (_, j) => Array.from({ length: across + 1 }, (_, i) => high(X(i), Y(j)) - level)); let made = '';
		for (let j = 0; j < up; j++) for (let i = 0; i < across; i++) {
			const corners = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]], spots = [];
			corners.forEach(([a, b], k) => { const [c, d] = corners[(k + 1) % 4], here = rows[b][a], there = rows[d][c]; if (here > 0 !== there > 0) { const part = here / (here - there); spots.push(place(X(a) + (X(c) - X(a)) * part, Y(b) + (Y(d) - Y(b)) * part)); } });
			for (let k = 0; k + 1 < spots.length; k += 2) made += `M${fixed(spots[k][0])} ${fixed(spots[k][1])}L${fixed(spots[k + 1][0])} ${fixed(spots[k + 1][1])}`;
		}
		return made;
	}
	// A valley that runs down to the south, 1 km across, and a surface that crosses the stream in the middle of the map. Heights in metres
	const ground = (x, y) => 0.12 * y + 210 * (1 - Math.exp(-((x / 210) ** 2)));
	function valley({ strike, dip, plain, label = 'A surface crossing a valley, on a map' }) {
		const place = (x, y) => [160 + x * 0.3, 120 - y * 0.3], area = [-520, 520, -390, 390], normal = poleVector({ strike, dip }), line = level => `<path d="${edges(ground, area, 52, 40, level, place)}" class="contour${level % 100 ? '' : ' contour-main'}"/>`, end = plus(times(dipVector({ strike, dip }), 1 / Math.max(0.02, cos(dip))));
		return framed(320, 240, label, [-25, 0, 25, 50, 75, 100, 125, 150, 175, 200, 225].map(line).join('') + path([[160, 4], [160, 236]], 'stream') + `<path d="${edges((x, y) => dot(normal, [x, y, ground(x, y)]), area, 104, 78, 0, place)}" class="map-trace"/>`
			+ (plain || dip === 0 || dip === 90 ? '' : arrow([160, 120], [160 + end[0] * 34, 120 - end[1] * 34], 'dip-arrow')), text([300, 24], 'N', 'north') + text([186, 226], 'Stream ↓', 'figure-note figure-note-over'));
	}
	// Plotting by hand. step: 1 mark the strike, 2 turn it to north, 3 count in and trace, 4 turn it back
	function tracing({ plane, step, label = 'Tracing paper on a stereonet' }) {
		const turn = step === 2 || step === 3 ? -plane.strike : 0, at = (angle, out) => [CENTRE[0] + (RADIUS + out) * sin(angle), CENTRE[1] - (RADIUS + out) * cos(angle)], grid = net({}).replace(/^<svg[^>]*>|<\/svg>$/g, ''), spot = line => { const [right, up] = Geometry.onNet(line); return [CENTRE[0] + RADIUS * right, CENTRE[1] - RADIUS * up]; };
		return svg(300, 312, label, grid + (step === 3 ? path([spot({ trend: 90, plunge: 0 }), spot({ trend: 90, plunge: plane.dip })], 'tracing-count') : '') + `<g transform="rotate(${turn} ${CENTRE[0]} ${CENTRE[1]})"><circle cx="${CENTRE[0]}" cy="${CENTRE[1]}" r="${RADIUS + 3}" class="tracing-sheet"/>${path([at(0, -9), at(0, 10)], 'tracing-north')}${path([at(plane.strike, -9), at(plane.strike, 10)], 'tracing-mark')}${step > 2 ? path(Geometry.greatCircle(plane).map(spot), 'net-plane plane-1') : ''}</g>`);
	}

	// ── Strain ───────────────────────────────────
	// kind: pure (squashed) or simple (sheared). much is how far the top slid for simple, and how many times longer it got for pure
	function deformed({ kind, much, toRight = true, label = 'A square with a circle on it, after it was deformed' }) {
		const size = 52, way = toRight ? 1 : -1, move = kind === 'simple' ? ([x, y]) => [x + way * much * y, y] : ([x, y]) => [x * much, y / much], place = point => { const [x, y] = move(point); return [160 + x * size, 100 - y * size]; };
		const square = [-1, -0.5, 0, 0.5, 1].map(at => path([[at, -1], [at, 1]].map(place), 'strain-grid') + path([[-1, at], [1, at]].map(place), 'strain-grid')).join(''), circle = Array.from({ length: 72 }, (_, i) => place([0.8 * cos(i * 5), 0.8 * sin(i * 5)]));
		const angle = kind === 'simple' ? foliationAngle(Math.max(much, 0.001)) * way : 0, long = 0.8 * (kind === 'simple' ? (much + Math.sqrt(much * much + 4)) / 2 : much) * size;
		return framed(320, 200, label, square + path(circle, 'shear-mark', true) + path([[160 - long * cos(angle), 100 + long * sin(angle)], [160 + long * cos(angle), 100 - long * sin(angle)]], 'strain-long'));
	}
	function boudins({ stretch, plain, label = 'A stiff layer in soft rock' }) {  // stretch: how many times longer the layer's rock now reaches
		const pieces = 4, wide = 250 / 1.9 / pieces, gap = wide * (stretch - 1), all = pieces * wide + (pieces - 1) * gap, left = 160 - all / 2, pinch = Math.min(1, (stretch - 1) * 3), tall = 19;
		let made = ''; for (const lift of [-58, -42, 42, 58]) made += path(Array.from({ length: 65 }, (_, i) => { const x = i * 5, near = Array.from({ length: pieces - 1 }, (_, k) => left + (k + 1) * wide + k * gap + gap / 2).reduce((sum, middle) => sum + Math.exp(-(((x - middle) / 15) ** 2)), 0); return [x, 90 + lift - Math.sign(lift) * near * pinch * (Math.abs(lift) < 50 ? 13 : 7)]; }), 'shear-foliation');
		for (let k = 0; k < pieces; k++) { const x = left + k * (wide + gap), round = pinch * 7; made += `<path d="M${fixed(x + round)} ${90 - tall}H${fixed(x + wide - round)}Q${fixed(x + wide)} ${90 - tall} ${fixed(x + wide)} ${fixed(90 - tall + round)}V${fixed(90 + tall - round)}Q${fixed(x + wide)} ${90 + tall} ${fixed(x + wide - round)} ${90 + tall}H${fixed(x + round)}Q${fixed(x)} ${90 + tall} ${fixed(x)} ${fixed(90 + tall - round)}V${fixed(90 - tall + round)}Q${fixed(x)} ${90 - tall} ${fixed(x + round)} ${90 - tall}Z" class="bed"/>`; if (k < pieces - 1 && gap > 1) made += `<path d="M${fixed(x + wide + 1)} ${90 - tall + 6}H${fixed(x + wide + gap - 1)}V${90 + tall - 6}H${fixed(x + wide + 1)}Z" class="quartz"/>`; }
		return framed(320, 180, label, made + (plain || stretch <= 1 ? '' : arrow([70, 160], [26, 160], 'slip-arrow') + arrow([250, 160], [294, 160], 'slip-arrow')));
	}
	function buckled({ thick, wave, label = 'A stiff bed that buckled' }) {  // both in the drawing's own units
		const line = lift => Array.from({ length: 161 }, (_, i) => { const x = i * 2, slope = -Math.min(1, wave * 0.012) * 1.1 * Math.sin(x / wave * 2 * Math.PI), y = 80 - Math.min(38, wave * 0.17) * Math.cos(x / wave * 2 * Math.PI) * -1, long = Math.hypot(1, slope); return [x, y - lift * long]; });
		return framed(320, 160, label, path([...line(thick / 2), ...line(-thick / 2).reverse()], 'bed', true));
	}

	// ── Faults that carry beds with them ─────────
	// kind: ramp (a thrust that steps up) or curved (a normal fault that flattens). The rock above moves right, and slides up and down to stay on it
	function pushed({ kind, moved, label = 'Beds carried along a fault' }) {
		const isRamp = kind === 'ramp', fault = isRamp ? x => x < 95 ? 20 : x > 175 ? 76 : 20 + 56 * (x - 95) / 80 : x => x < 60 ? 146 : 146 - 118 * (1 - Math.exp(-(x - 60) / 48)), beds = [20, 48, 76, 104, 132], ground = isRamp ? 132 : 146, id = `pushed-${++clips}`, Y = high => 170 - high;
		const xs = Array.from({ length: 91 }, (_, i) => i * 4 - 20), lift = x => fault(x) - fault(x - moved), strip = (low, high, i) => path([...xs.map(x => [x, Y(low + lift(x))]), ...xs.map(x => [x, Y(high + lift(x))]).reverse()], `bed ${i % 2 ? '' : 'bed-plain'}`, true), below = beds.slice(0, -1).map((low, i) => `<rect x="0" y="${Y(beds[i + 1])}" width="320" height="${beds[i + 1] - low}" class="bed ${i % 2 ? '' : 'bed-plain'}"/>`).join('');
		const from = isRamp ? -20 : 60, line = xs.filter(x => x >= from).map(x => [x, Y(fault(x))]), upper = [...line, [360, -200], [isRamp ? -20 : 60, -200]], filled = isRamp ? '' : path([...xs.filter(x => x >= 60 && x <= 60 + moved).map(x => [x, Y(fault(x))]), ...xs.filter(x => x > 60 + moved).map(x => [x, Y(132 + lift(x))]), [360, Y(132)], [60, Y(132)]], 'new-bed', true);
		const whole = beds.slice(0, -1).map((low, i) => strip(low, beds[i + 1], i)).join('');
		return framed(320, 194, label, `${below}<rect x="0" y="${Y(20)}" width="320" height="60" class="block-face"/><clipPath id="${id}"><path d="${pathOf(upper, true)}"/></clipPath><g clip-path="url(#${id})"><rect x="0" y="0" width="320" height="194" class="sky"/>${filled}<clipPath id="${id}-b"><rect x="${isRamp ? -20 : 60 + moved}" y="-200" width="600" height="500"/></clipPath><g clip-path="url(#${id}-b)">${whole}</g></g>${path(line, 'fault-line')}` + (moved ? isRamp ? arrow([30, 186 - 24], [66, 186 - 24], 'slip-arrow') : arrow([262, 12], [298, 12], 'slip-arrow') : ''), text([46, 20], 'From the side', 'figure-note figure-note-over'));
	}
	// A hole straight down through a fault that dips to the right
	function holed({ kind, plain, label = 'A hole through a fault' }) {
		const dip = 50, slip = kind === 'normal' ? 80 : -80, down = [cos(dip), sin(dip)], id = `holed-${++clips}`, at = far => [160 + down[0] * far, 105 + down[1] * far], beds = by => [-100, -50, 0, 50, 100, 150, 200, 250, 300].map((top, i) => `<rect x="-200" y="${top + by}" width="800" height="50" class="layer layer-${i % 5}"/>`).join(''), names = (x, by) => [0, 50, 100, 150, 200].map((top, i) => { const y = top + by + 30; return y > 20 && y < 226 ? text([x, y], 'ABCDE'[i], 'letter') : ''; }).join('');
		return framed(320, 234, label, `${beds(0)}<clipPath id="${id}"><path d="${pathOf([at(-400), at(400), [900, 500], [900, -400]], true)}"/></clipPath><g clip-path="url(#${id})">${beds(slip)}</g>` + path([at(-400), at(400)], 'fault-line') + names(28, 0) + names(292, slip) + path([[206, 4], [206, 230]], 'hole') + (plain ? '' : dotAt([206, 105 + 46 * tan(dip)], 'core-apex', 6)));
	}
	// The small faults beside a big one that runs east, on a map. All of them, or picked by id
	function riedel({ isRight, picked, label = 'Small faults beside a big one, on a map' }) {
		const way = isRight ? 1 : -1, mark = (x, turn, long, name) => { const angle = turn * way; return path([[x - long * cos(angle), 105 - long * sin(angle)], [x + long * cos(angle), 105 + long * sin(angle)]], name); }, shown = id => !picked || picked === id ? '' : ' riedel-off', sides = isRight ? 1 : -1;
		const LOOK = { R: ['fault-line', 40], R2: ['fault-line riedel-other', 24], P: ['fault-line riedel-p', 40], T: ['vein', 26], F: ['fold-line', 30] }, list = Forces.BESIDE;
		return framed(320, 210, label, `<rect x="0" y="66" width="320" height="78" class="shear-zone"/>` + list.map(({ id, turn }, i) => mark(46 + i * 58, turn, LOOK[id][1], LOOK[id][0] + shown(id))).join('') + arrow([160 - 40 * sides, 44], [160 + 40 * sides, 44], 'slip-arrow') + arrow([160 + 40 * sides, 170], [160 - 40 * sides, 170], 'slip-arrow'), text([300, 24], 'N', 'north') + text([28, 22], 'Map', 'figure-note') + list.map(({ id }, i) => text([46 + i * 58, 198], { R: 'R', R2: 'R′', P: 'P', T: 'Veins', F: 'Folds' }[id], `figure-note-over${picked === id ? ' marker-name' : ''}`)).join(''));
	}

	// ── More clues to which way it went ──────────
	// kind: sigma, delta or bands. Drawn with the top going right, and flipped for left
	function clast({ kind, toRight = true, plain, label = 'A clue in a shear zone' }) {
		let made = '<rect x="0" y="0" width="320" height="190" class="shear-zone"/>';
		if (kind === 'bands') {
			const every = 104, step = 13, over = step / tan(25), drop = at => { const t = Math.max(0, Math.min(1, (at - every + 34) / 34)); return -at * 0.24 + every * 0.24 * t * t * (3 - 2 * t); };
			for (let row = -2; row < 19; row++) made += path(Array.from({ length: 121 }, (_, i) => { const x = i * 3 - 20, at = (((x - row * over) % every) + every) % every; return [x, row * step + drop(at)]; }), 'shear-foliation');
			for (let k = -5; k < 5; k++) made += path([[k * every - 17 + 12 / tan(25), 0], [k * every - 17 + 212 / tan(25), 200]], 'shear-plane');
		} else {
			const around = kind === 'sigma' ? 0 : 1;
			for (const lift of [-80, -62, -46, 46, 62, 80]) made += path(Array.from({ length: 65 }, (_, i) => { const x = i * 5, near = Math.exp(-(((x - 160) / 62) ** 2)), push = Math.abs(lift) < 50 ? 9 : 4; return [x, 97 + lift + Math.sign(lift) * near * push]; }), 'shear-foliation');
			made += kind === 'sigma' ? '<path d="M126 97C126 72 150 62 172 64C214 68 250 82 306 80C256 90 222 98 194 97C194 122 170 132 148 130C106 126 70 112 14 114C64 104 98 96 126 97Z" class="clast-tail"/>' : '<path d="M150 66C196 50 220 84 210 104C206 112 230 100 306 92C240 116 206 134 190 122Z" class="clast-tail"/><path d="M170 128C124 144 100 110 110 90C114 82 90 94 14 102C80 78 114 60 130 72Z" class="clast-tail"/>';
			made += `<ellipse cx="160" cy="97" rx="${around ? 34 : 35}" ry="${around ? 32 : 29}" transform="rotate(${around ? 0 : -18} 160 97)" class="clast"/>`;
		}
		return framed(320, 194, label, toRight ? made : `<g transform="translate(320 0) scale(-1 1)">${made}</g>`, plain ? '' : arrow([toRight ? 122 : 198, 14], [toRight ? 198 : 122, 14], 'slip-arrow') + arrow([toRight ? 198 : 122, 182], [toRight ? 122 : 198, 182], 'slip-arrow'));
	}
	// Mineral fibres on a fault, from the side. The missing block, above, went toRight: the steps go down that way
	function steps({ toRight = true, plain, label = 'Steps in the fibres on a fault' }) {
		let made = '<rect x="0" y="0" width="320" height="170" class="sky"/>'; const top = [[-10, 62]]; for (let k = 0; k < 5; k++) top.push([k * 68 + 48, 66 + k * 9], [k * 68 + 54, 75 + k * 9]);
		made += path([...top, [340, 118], [340, 200], [-10, 200]], 'block-face', true) + top.slice(0, -1).map(([x, y], i) => i % 2 ? '' : path([[x, y], top[i + 1], [top[i + 1][0], y + 14], [x, y + 13]], 'quartz', true) + [4, 8].map(low => path([[x + 3, y + low], [top[i + 1][0] - 4, top[i + 1][1] + low]], 'fibre')).join('')).join('');
		return framed(320, 170, label, toRight ? made : `<g transform="translate(320 0) scale(-1 1)">${made}</g>`, text([160, 26], plain ? 'The missing side was up here' : '', 'figure-note') + text([160, 156], 'Rock', 'figure-note figure-note-over') + (plain ? '' : arrow([toRight ? 110 : 210, 34], [toRight ? 210 : 110, 34], 'slip-arrow')));
	}

	// ── More folds ───────────────────────────────
	// A big arch with small folds on it. at is where to look, 0 to 100. Trough on both ends
	const BIG = 250, SMALL = 25, big = x => 50 * Math.cos((x - 160) / BIG * 2 * Math.PI), small = x => 9.5 * Math.cos((x - 160) / SMALL * 2 * Math.PI);
	const smallShape = at => { const x = 16 + at / 100 * 288, slope = -50 * 2 * Math.PI / BIG * Math.sin((x - 160) / BIG * 2 * Math.PI); return { slope, shape: Math.abs(slope) < 0.42 ? 'M' : slope > 0 ? 'Z' : 'S', isTrough: Math.abs(x - 160) > BIG / 4 }; };
	function parasitic({ at, plain, label = 'A big fold with small folds on it' }) {
		const x = 16 + at / 100 * 288, y = 108 - big(x), id = `small-${++clips}`, bed = lift => Array.from({ length: 321 }, (_, i) => [i, 108 - big(i) - small(i) + lift]);
		const lines = [-16, 0, 16].map(lift => path(bed(lift), lift ? 'fold-line fold-thin' : 'fold-line fold-line-main')).join('');
		return svg(320, 304, label, `<clipPath id="${id}-a"><path d="M4 4H316V184H4Z"/></clipPath><g clip-path="url(#${id}-a)">${plain ? [-16, 16].map(lift => path(Array.from({ length: 65 }, (_, i) => [i * 5, 108 - big(i * 5) + lift]), 'fold-line')).join('') : lines}</g><circle cx="${fixed(x)}" cy="${fixed(y)}" r="20" class="lens"/><clipPath id="${id}"><circle cx="160" cy="246" r="54"/></clipPath><circle cx="160" cy="246" r="54" class="lens-big"/><g clip-path="url(#${id})"><g transform="translate(160 246) scale(2.6) translate(${fixed(-x)} ${fixed(-y)})">${lines}</g></g><circle cx="160" cy="246" r="54" class="lens"/>`);
	}
	// kind 1, 2 or 3 (Ramsay, 1967), and how strong the second folding was, 0 to 1. Worked out, not drawn: each spot on the map is followed back through both
	const FOLDED = {
		1: much => (x, y) => 1.15 * Math.cos(x * 1.5) + 1.15 * much * Math.cos(y * 1.5),
		2: much => (x, y) => 0.9 * x + 2.1 * Math.cos(0.95 * x - 1.7 * much * Math.cos(y * 1.15)),
		3: much => (x, y) => 0.75 * x + 2.0 * Math.cos(1.25 * y + 2.0 * much * Math.cos(x * 0.95)),
	};
	function refold({ kind, much, label = 'Rock that was folded twice' }) {
		const layer = FOLDED[kind](much), place = (x, y) => [160 + x * 30, 105 - y * 30], area = [-5.4, 5.4, -3.6, 3.6]; let made = '';
		// Bands of rock, one row at a time, and then their edges
		const runs = [[], [], []]; for (let row = 0; row < 102; row++) { const y = (105 - row * 2 - 4) / 30; let from = 0, was = null; for (let i = 0; i <= 158; i++) { const band = i === 158 ? null : ((Math.floor(layer((i * 2 - 157) / 30, y) / 0.8) % 3) + 3) % 3; if (band !== was) { if (was !== null) runs[was].push(`M${from * 2 + 2} ${row * 2 + 3}h${(i - from) * 2}v2.4h-${(i - from) * 2}z`); from = i; was = band; } } }
		runs.forEach((run, i) => { made += `<path d="${run.join('')}" class="band band-${i}"/>`; });
		for (let level = -8; level <= 8; level++) made += `<path d="${edges(layer, area, 108, 72, level * 0.8, place)}" class="band-edge"/>`;
		return framed(320, 210, label, made);
	}

	// ── Maps, sections and faces ─────────────────
	function crossed({ first, plain, label = 'Two veins that cross' }) {  // first: a (the pale one, from bottom left) or b
		const shift = 44, id = `crossed-${++clips}`, bar = (angle, by, tall, name) => `<rect x="-300" y="${fixed(-tall / 2 + by)}" width="600" height="${tall}" transform="rotate(${angle})" class="${name}"/>`, [old, young] = first === 'a' ? [[-35, 'vein-a'], [20, 'vein-b']] : [[20, 'vein-b'], [-35, 'vein-a']], turn = young[0], along = [cos(turn), sin(turn)];
		const half = side => `<clipPath id="${id}-${side}"><path d="M-400 0H400V${side * 400}H-400Z" transform="rotate(${turn})"/></clipPath><g clip-path="url(#${id}-${side})"><g transform="translate(${fixed(along[0] * shift * side / 2)} ${fixed(along[1] * shift * side / 2)})">${bar(old[0], 0, 20, old[1])}</g></g>`;
		return framed(320, 190, label, `<g transform="translate(160 95)">${half(1)}${half(-1)}${bar(young[0], 0, 16, young[1])}</g>`, text([44, 152], 'A', 'figure-note-over letter') + text([44, 42], 'B', 'figure-note-over letter'));
	}
	function slanted({ dip, times: by, label = 'A bed on a section' }) {
		const drawn = Math.atan(tan(dip) * by), draw = (angle, name, wide) => path([[160 - Math.cos(angle) * 300, 86 - Math.sin(angle) * 300], [160 + Math.cos(angle) * 300, 86 + Math.sin(angle) * 300]], name);
		return framed(320, 172, label, draw(dip * Math.PI / 180, 'bed-true') + draw(drawn, 'bed-drawn'));
	}
	// A face that slopes down to the right, with a surface that dips dip degrees in the same direction (below zero: into the face)
	function face({ slope, dip, moves, label = 'A rock face, from the side' }) {
		const top = [90, 34], foot = [90 + 132 / tan(Math.max(slope, 20)), 166], seen = [], isOut = dip > 0 && dip < slope, line = by => [[-300, 1], [400, 1]].map(([far]) => [top[0] - 10 - by * sin(dip) + far * cos(dip), top[1] + by * cos(dip) + far * sin(dip)]);
		for (let by = -364; by < 420; by += 26) seen.push(path(line(by), 'face-joint'));
		const id = `face-${++clips}`, rock = [[0, top[1]], top, foot, [320, foot[1]], [320, 196], [0, 196]]; let block = '';
		if (isOut && moves) { const start = [top[0] + (foot[0] - top[0]) * 0.72, top[1] + (foot[1] - top[1]) * 0.72], back = (start[1] - top[1]) / tan(dip), corner = [start[0] - back, top[1]]; block = path([start, top, corner], 'loose', true) + arrow([(start[0] + corner[0]) / 2 + 6, (start[1] + corner[1]) / 2 - 14], [(start[0] + corner[0]) / 2 + 6 + 34 * cos(dip), (start[1] + corner[1]) / 2 - 14 + 34 * sin(dip)], 'slip-arrow'); }
		return framed(320, 190, label, `<rect x="0" y="0" width="320" height="190" class="sky"/>${path(rock, 'block-face', true)}<clipPath id="${id}"><path d="${pathOf(rock, true)}"/></clipPath><g clip-path="url(#${id})">${seen.join('')}</g>${block}${path([[0, top[1]], top, foot, [320, foot[1]]], 'ground')}`);
	}
	// One symbol, big, or a whole key
	const SYMBOL = {
		bedding: path([[-16, 0], [16, 0]], 'symbol') + path([[0, 0], [0, 9]], 'symbol'), overturned: path([[-16, 0], [16, 0]], 'symbol') + '<path d="M0 0V-6A5 5 0 0 1 9 -6V9M5 5L9 10L13 5" class="symbol"/>', vertical: path([[-16, 0], [16, 0]], 'symbol') + path([[0, -8], [0, 8]], 'symbol'), flat: '<circle r="9" class="symbol-round"/>' + path([[-15, 0], [15, 0]], 'symbol') + path([[0, -15], [0, 15]], 'symbol'),
		foliation: path([[-16, 0], [16, 0]], 'symbol') + path([[-6, 0], [6, 0], [0, 9]], 'symbol-full', true), lineation: arrow([-14, 8], [15, -9], 'symbol'), anticline: path([[0, -17], [0, 17]], 'symbol') + arrow([-4, 0], [-17, 0], 'symbol') + arrow([4, 0], [17, 0], 'symbol'), syncline: path([[0, -17], [0, 17]], 'symbol') + arrow([-17, 0], [-4, 0], 'symbol') + arrow([17, 0], [4, 0], 'symbol'),
		thrust: path([[-20, 4], [20, 4]], 'symbol') + [-12, 0, 12].map(x => path([[x - 5, 4], [x + 5, 4], [x, -5]], 'symbol-full', true)).join(''), normal: path([[-20, -3], [20, -3]], 'symbol') + [-10, 10].map(x => path([[x, -3], [x, 5]], 'symbol') + `<circle cx="${x}" cy="7" r="3" class="symbol-full"/>`).join(''), sideways: path([[-20, 0], [20, 0]], 'symbol') + '<path d="M-12 -6H12L5 -11M12 6H-12L-5 11" class="symbol"/>',
	};
	function symbols({ one, turn = 0, label = 'Symbols on a structure map' }) {
		if (one) return framed(320, 130, 'A symbol on a map', `<g transform="translate(160 65) rotate(${turn}) scale(2.2)">${SYMBOL[one]}</g>`);
		const list = Facts.SYMBOLS;
		return svg(320, Math.ceil(list.length / 2) * 44 + 8, `${label}: ${list.map(({ name }) => name).join(', ')}`, list.map(({ id, name }, i) => { const x = 28 + i % 2 * 160, y = 26 + Math.floor(i / 2) * 44; return `<g transform="translate(${x} ${y})">${SYMBOL[id]}</g>` + `<text x="${x + 26}" y="${y + 4}" class="at-start symbol-name">${name}</text>`; }).join(''));
	}

	// The plane that cuts the core, looked at square on, with down the hole to the right
	function ellipse({ alpha, gamma, label = 'A line on the plane that cuts the core' }) {
		const tall = 44, wide = Math.min(140, tall / Math.max(0.05, sin(alpha))), turn = gamma, reach = 1 / Math.sqrt((cos(turn) / wide) ** 2 + (sin(turn) / tall) ** 2);
		return framed(320, 140, label, `<ellipse cx="160" cy="70" rx="${fixed(wide)}" ry="${tall}" class="plane-sheet"/>` + path([[160 - wide, 70], [160 + wide, 70]], 'line-drop') + path(Array.from({ length: 25 }, (_, i) => [160 + 26 * cos(turn * i / 24), 70 + 26 * sin(turn * i / 24)]), 'rake-arc') + path([[160 - reach * cos(turn), 70 - reach * sin(turn)], [160 + reach * cos(turn), 70 + reach * sin(turn)]], 'line-arrow') + dotAt([160 + wide, 70], 'core-apex', 5), text([252, 128], 'Down the hole →', 'figure-note figure-note-over'));
	}
	// The bed dips down to the right, and is always as wide on the ground. slope is how steeply the ground climbs to the right
	function outcrop({ dip, slope, label = 'A bed crossing a slope, from the side' }) {
		const wide = 110, up = [cos(slope), -sin(slope)], down = [cos(dip), sin(dip)], middle = [150, 88], ends = [-1, 1].map(side => [middle[0] + up[0] * side * wide / 2, middle[1] + up[1] * side * wide / 2]), far = ([x, y], by) => [x + down[0] * by, y + down[1] * by], id = `outcrop-${++clips}`, out = [-down[1], down[0]], long = (ends[1][0] - ends[0][0]) * out[0] + (ends[1][1] - ends[0][1]) * out[1], base = far(ends[0], 52);
		const ground = [[middle[0] - up[0] * 400, middle[1] - up[1] * 400], [middle[0] + up[0] * 400, middle[1] + up[1] * 400]];
		return framed(320, 200, label, `<rect x="0" y="0" width="320" height="200" class="sky"/><clipPath id="${id}"><path d="${pathOf([...ground, [800, 600], [-500, 600]], true)}"/></clipPath><path d="${pathOf([...ground, [800, 600], [-500, 600]], true)}" class="block-face"/><g clip-path="url(#${id})">${path([ends[0], ends[1], far(ends[1], 500), far(ends[0], 500)], 'bed', true)}${path([far(ends[0], -500), far(ends[0], 500)], 'bed-line')}${path([base, [base[0] + out[0] * long, base[1] + out[1] * long]], 'bed-thickness')}</g>${path(ground, 'ground')}${path(ends, 'hole-inside')}`);
	}
	// Lines of equal height on a buried plane, every 50 m, with three holes. 500 m across
	function depths({ strike, dip, label = 'The heights of a buried surface, on a map' }) {
		const way = [sin(strike + 90), cos(strike + 90)], along = [sin(strike), cos(strike)], every = 50 / tan(Math.max(dip, 2)), place = ([east, north]) => [160 + east * 0.52, 120 - north * 0.52], holes = [[-190, -120], [60, 170], [200, -110]]; let made = '', names = '';
		for (let k = -40; k <= 40; k++) { const at = k * every; if (Math.abs(at) > 330) continue; made += path([-500, 500].map(far => place([way[0] * at + along[0] * far, way[1] * at + along[1] * far])), k ? 'contour contour-main' : 'map-trace'); if (every > 28 || k % 3 === 0) { const [x, y] = place([way[0] * at, way[1] * at]); if (x > 24 && x < 296 && y > 14 && y < 226) names += text([x, y + 4], String(200 - k * 50).replace('-', '−'), 'figure-note-over'); } }
		return framed(320, 240, label, made + names + holes.map((hole, i) => { const [x, y] = place(hole), high = Math.round(200 - (hole[0] * way[0] + hole[1] * way[1]) * tan(dip)); return dotAt([x, y], 'core-apex', 6) + text([x, y - 11], `${'ABC'[i]}: ${String(high).replace('-', '−')} m`, 'figure-note-over marker-name'); }).join(''), text([300, 24], 'N', 'north'));
	}
	function abut({ older, label = 'Two sets of joints, on a flat outcrop' }) {
		const through = [36, 92, 150].map(y => path([[0, y + 4], [320, y - 8]], 'fault-line joint')).join(''), rows = [[0, 36], [36, 92], [92, 150], [150, 190]], short = rows.map(([top, bottom], i) => [0, 1, 2, 3, 4].map(k => { const x = 24 + k * 66 + i * 23; return path([[x, top + 4 - (x / 320) * 12], [x + 5, bottom + 4 - ((x + 5) / 320) * 12]], 'fault-line joint'); }).join('')).join('');
		return framed(320, 186, label, older === 'across' ? through + short : `<g transform="translate(320 0) rotate(90 0 0) scale(0.6 1.72)">${through}${short}</g>`);
	}
	function angled({ angle, label = 'An old fault, and the push on it' }) {
		return framed(320, 180, label, path([[160 - 105 * cos(angle), 90 + 105 * sin(angle)], [160 + 105 * cos(angle), 90 - 105 * sin(angle)]], 'fault-line') + arrow([14, 90], [44, 90], 'push-arrow') + arrow([306, 90], [276, 90], 'push-arrow') + path([[60, 90], [260, 90]], 'line-drop'));
	}

	// One surface can be marked: angle is how far it is from the hardest push
	function mohr({ most, least, water = 0, mu, grip, angle, label = 'Mohr’s circle' }) {
		const circle = by => Array.from({ length: 61 }, (_, i) => { const { normal, shear } = Forces.onPlane(most, least, i * 1.5); return [normal - by, shear]; }), to = Math.max(40, Math.ceil((most + 10) / 20) * 20), from = Math.min(0, Math.floor((least - water) / 20) * 20), high = (to - from) * 0.62, one = angle === undefined ? null : Forces.onPlane(most, least, angle);
		return Draw.figures.graph({ label, x: { from, to, name: 'clamping, MPa' }, y: { from: 0, to: high, name: 'sliding, MPa' }, square: true, lines: [{ points: [[Math.max(from, -grip / mu), Math.max(0, grip + mu * from)], [to, grip + mu * to]], look: 'look-text' }, ...(water ? [{ points: circle(0), look: 'look-faint dashed' }] : []), { points: circle(water) }], dots: [{ x: least - water, y: 0, look: 'fill-main', name: 'σ3', side: 'right' }, { x: most - water, y: 0, look: 'fill-main', name: 'σ1', side: 'left' }, ...(one ? [{ x: one.normal - water, y: one.shear, name: 'this one' }] : [])] });
	}

	return { ...Draw.figures, block, net, core, drilled, fold, fault, squeezed, traces, shear, nose, cleaved, younging, jog, valley, tracing, deformed, boudins, buckled, pushed, holed, riedel, clast, steps, parasitic, refold, crossed, slanted, face, symbols, ellipse, outcrop, depths, abut, angled, mohr, foliationAngle, spotOn, smallShape, LEAN };
})();
