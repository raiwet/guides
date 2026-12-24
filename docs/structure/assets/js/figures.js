// The drawings, as SVG. Nothing here touches the page. Colours are classes, in style.css.
//   block    a block of ground you can turn, with planes, lines or a cut through it
//   net      a stereonet, lower hemisphere
//   core     a piece of core with a plane cutting it, and the view looking down the hole
//   drilled  a hole through a bed, from the side
//   fold     a fold, end on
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

	return { block, net, core, drilled, fold };
})();
