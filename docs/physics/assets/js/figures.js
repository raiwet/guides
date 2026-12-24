// The drawings, as SVG. Nothing here touches the page. Colours are classes, in learn-parts.css.
//   graph, bars, ladder   from the shared Draw
//   pushed     a box with a push one way and friction the other
//   ramp       a block on a slope, and what pulls on it
//   seesaw     two weights on a plank
//   track      a ball on a hilly track, with its energy as bars
//   carts      two carts, before and after they hit
//   floating   a block in a fluid
//   light      a ray going from one thing into another
//   circuit    a battery with two resistors, in a row or side by side
//   atoms      a grid of atoms, some decayed
const Figures = (function () {
	const { clamp, path, line, text, rect, dot, svg, arrow, say, figures } = Draw;
	const size = (value, most, long) => value / most * long;

	function pushed({ push, drag, most }) {
		const long = 100, middle = 170;
		return svg(340, 130, `A box pushed with ${say(push)} newtons, and held back by ${say(drag)}`, line(10, 104, 330, 104, 'series look-faint') + rect(middle - 32, 48, 64, 56, 'fill-main', 6) + arrow(middle + 34, 76, middle + 34 + size(push, most, long), 76, 'look-second') + arrow(middle - 34, 92, middle - 34 - size(drag, most, long), 92, 'look-third')
			+ text(middle + 40, 62, `push ${say(push)} N`, 'strong at-start') + text(middle - 40, 78, `friction ${say(drag)} N`, 'strong at-end'));
	}

	function ramp({ angle, down, most, slides, names = true }) {
		const long = 270, low = [320, 190], high = [320 - long * Laws.cos(angle), 190 - long * Laws.sin(angle)], scale = Math.min(1, 168 / Math.max(1, 190 - high[1])), top = [low[0] + (high[0] - low[0]) * scale, low[1] + (high[1] - low[1]) * scale], along = [Laws.cos(angle), Laws.sin(angle)], up = [Laws.sin(angle), -Laws.cos(angle)], at = [(low[0] + top[0]) / 2, (low[1] + top[1]) / 2], point = (a, b) => [at[0] + along[0] * a + up[0] * b, at[1] + along[1] * a + up[1] * b], pull = Math.max(down, most, 1), hold = slides ? most : down;
		return svg(340, 206, `A block on a ${say(angle)} degree slope. It ${slides ? 'slides' : 'stays'}`, path([low, top, [top[0], 190]], 'fill-faint', true) + line(...low, ...top, 'series look-faint') + path([point(-22, 1), point(22, 1), point(22, 33), point(-22, 33)], slides ? 'fill-second' : 'fill-main', true) + arrow(...point(24, 17), ...point(24 + size(down, pull, 62), 17), 'look-second') + arrow(...point(-24, 8), ...point(-24 - size(hold, pull, 62), 8), 'look-third') + text(low[0] - 64 * Math.max(0.6, along[0]), 184, `${say(angle)}°`, 'small')
			+ (names ? text(...point(24 + size(down, pull, 62) / 2, 32), 'pull', 'over strong') + text(...point(-24 - size(hold, pull, 62) / 2, 26), 'friction', 'over strong') : ''));
	}

	function seesaw({ left, right, armLeft, armRight }) {
		const most = 4, X = metres => 170 + metres * 36, turn = left * armLeft - right * armRight, tilt = clamp(turn / 150, -1, 1) * 9, y = x => 104 - (x - 170) * Laws.tan(tilt), block = (x, mass) => { const wide = 18 + Math.sqrt(mass) * 3.2; return rect(x - wide / 2, y(x) - 4 - wide, wide, wide, 'fill-main', 4) + text(x, y(x) - wide - 10, `${say(mass)} kg`, 'strong'); };
		return svg(340, 160, `${say(left)} kg at ${say(armLeft)} metres on the left, and ${say(right)} kg at ${say(armRight)} metres on the right`, path([[170, 106], [152, 144], [188, 144]], 'fill-soft', true) + line(X(-most), y(X(-most)), X(most), y(X(most)), 'series look-text') + block(X(-armLeft), left) + block(X(armRight), right) + text(X(-armLeft / 2), 156, `${say(armLeft)} m`, 'small') + text(X(armRight / 2), 156, `${say(armRight)} m`, 'small'));
	}

	const hill = x => 20 * (0.5 + 0.5 * Math.cos(x * Math.PI)) * (1 - x / 4) + 3 * (x / 2);  // metres up, for x from 0 to 2: 20 at the start, down to a dip, and up again
	function track({ at, energy }) {
		const X = x => 14 + x / 2 * 312, Y = high => 132 - high * 5.2, points = Array.from({ length: 81 }, (_, i) => [X(i / 40), Y(hill(i / 40))]), total = energy.height + energy.speed + energy.heat, rows = [['Height', energy.height, 'fill-main'], ['Speed', energy.speed, 'fill-second'], ['Heat', energy.heat, 'fill-third']];
		return svg(340, 214, `A ball on a track, ${say(hill(at))} metres up`, path([...points, [X(2), 140], [X(0), 140]], 'fill-faint', true) + path(points, 'series look-faint') + dot(X(at), Y(hill(at)) - 9, 'spot fill-main', 9) + rows.map(([name, value, look], i) => text(56, 163 + i * 20, name, 'bar-name at-end') + rect(64, 153 + i * 20, 220, 12, 'fill-faint', 6) + (value / total > 0.01 ? rect(64, 153 + i * 20, value / total * 220, 12, look, 6) : '') + text(292, 163 + i * 20, `${Math.round(value / total * 100)}%`, 'bar-value')).join(''));
	}

	function carts({ masses, before, after, stick }) {
		const wide = mass => 30 + mass * 5, most = Math.max(...before, ...after.map(Math.abs), 1), row = (y, speeds, title, gap) => { const [one, two] = masses.map(wide), x1 = 170 - gap - one, x2 = 170 + gap; return text(6, y - 40, title, 'at-start') + line(6, y + 7, 334, y + 7, 'series look-faint') + [[x1, one, masses[0], speeds[0], 'fill-main'], [x2, two, masses[1], speeds[1], 'fill-second']].map(([x, long, mass, speed, look]) => rect(x, y - 27, long, 26, look, 4) + dot(x + 9, y + 1, 'spot fill-third', 5) + dot(x + long - 9, y + 1, 'spot fill-third', 5) + text(x + long / 2, y - 10, `${say(mass)} kg`, 'on-colour') + (Math.abs(speed) < 0.005 ? text(x + long / 2, y - 34, 'still', 'small') : arrow(x + long / 2 - speed / most * 21, y - 46, x + long / 2 + speed / most * 21, y - 46, 'look-text') + text(x + long / 2, y - 32, `${say(Math.abs(speed))} m/s`, 'small'))).join(''); };
		return svg(340, 180, `Before, ${say(before[0])} and ${say(before[1])} metres a second. After, ${say(after[0])} and ${say(after[1])}`, row(66, before, 'Before', 40) + row(156, after, 'After', stick ? 0 : 40));
	}

	function floating({ share, name, sinks }) {
		const surface = 62, tall = 74, y = sinks ? 190 - tall - 8 : surface - tall * (1 - share);
		return svg(340, 192, sinks ? `${name} sinks` : `${name} floats, with ${Math.round(share * 100)} percent of it under`, rect(40, 34, 260, 156, 'fill-faint', 8) + rect(125, y, 90, tall, 'fill-main', 5) + `<rect x="40" y="${surface}" width="260" height="128" rx="8" class="fill-soft see-through"/>` + line(40, surface, 300, surface, 'series look-second') + text(170, y + tall / 2 + 5, name, 'on-colour'));
	}

	function light({ from, to, angle, names }) {
		const out = Laws.bend(angle, from, to), middle = [170, 110], long = 92, ray = (turn, down) => [170 + long * Laws.sin(turn), 110 + (down ? 1 : -1) * long * Laws.cos(turn)], start = ray(-angle, false), shade = Math.max(from, to), look = value => value === Math.min(from, to) && from !== to ? 'fill-faint' : 'fill-soft';
		return svg(340, 220, out === null ? 'All of the light bounces back' : `Light comes in at ${say(angle)} degrees and leaves at ${say(out)}`, rect(0, 0, 340, 110, look(from), 8) + rect(0, 110, 340, 110, shade === to || from === to ? look(to) : 'fill-faint', 8) + line(170, 8, 170, 212, 'marker') + arrow(...start, (start[0] + 170) / 2, (start[1] + 110) / 2, 'look-main') + line(...start, ...middle, 'series look-main') + (out === null ? '' : arrow(...middle, ...ray(out, true), 'look-main')) + (angle && (from !== to) ? arrow(...middle, ...ray(angle, false), out === null ? 'look-main' : 'look-faint') : '') + text(10, 20, names[0], 'strong at-start') + text(10, 210, names[1], 'strong at-start') + text(150, 58, `${say(angle)}°`, 'over strong at-end') + (out === null ? '' : text(158, 176, `${say(out)}°`, 'over strong at-end')));
	}

	function circuit({ volts, one, two, together, amps }) {
		const resistor = (x, y, name, upright) => (upright ? rect(x - 11, y - 24, 22, 48, 'fill-main', 5) + text(x + 17, y + 4, name, 'over strong at-start') : rect(x - 30, y - 11, 60, 22, 'fill-main', 5) + text(x, y + 4, name, 'on-colour')), wire = points => path(points, 'series look-faint');
		return svg(340, 190, `A ${say(volts)} volt battery with resistors of ${say(one)} and ${say(two)} ohms, ${together ? 'side by side' : 'in a row'}`, wire([[50, 86], [50, 24], [250, 24], [250, 160], [50, 160], [50, 100]]) + (together ? wire([[170, 24], [170, 160]]) + resistor(170, 92, `${say(one)} Ω`, true) + resistor(250, 92, `${say(two)} Ω`, true) : resistor(150, 24, `${say(one)} Ω`) + resistor(250, 92, `${say(two)} Ω`, true)) + line(32, 86, 68, 86, 'series look-text') + line(40, 100, 60, 100, 'series look-text') + text(76, 97, `${say(volts)} V`, 'over strong at-start') + arrow(90, 160, 60, 160, 'look-second') + text(104, 180, `${say(amps)} A`, 'strong'));
	}

	function atoms({ left }) {
		const across = 20, many = 200, gone = many - Math.round(left * many);
		return svg(340, 176, `${many - gone} of ${many} atoms are left`, Array.from({ length: many }, (_, i) => { const at = (i * 83) % many; return dot(14 + at % across * 16.4, 12 + Math.floor(at / across) * 16.4, i < gone ? 'fill-faint' : 'fill-main', 6); }).join(''));
	}

	return { ...figures, pushed, ramp, seesaw, track, carts, floating, light, circuit, atoms, hill };
})();
