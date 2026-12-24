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
	function net({ planes = [], poles = [], lines = [], cone, equalAngle, plain, label = 'A stereonet' }) {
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
		if (cone) {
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
		made += text([middle[0], 100], 'Down the hole \u2192', 'figure-note');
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

	return { block, net, core, drilled, fold, fault, squeezed, traces, shear, nose, cleaved, younging, jog, foliationAngle, spotOn, LEAN };
})();
