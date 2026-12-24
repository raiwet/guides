// The things to play with in the lessons: some sliders and choices, and what they draw and say.
//   controls   { id, name, from, to, step, show } for a slider, or { id, name, options } to pick one
//   show       takes their values, and gives back { figures, words }
// Nothing here touches the page.
const Explorers = (function () {
	const { say, whole, power, scientific } = Draw, plain = value => say(value), percent = value => `${say(value)}%`;
	// Writes a formula from its numbers: [[2, 'x²'], [−1, 'x'], [3, '']] is 2x² − x + 3
	const formula = parts => parts.filter(([value]) => value).map(([value, name], i) => `${i ? (value < 0 ? ' − ' : ' + ') : value < 0 ? '−' : ''}${Math.abs(value) === 1 && name ? '' : say(Math.abs(value))}${name}`).join('') || '0';
	const curve = (rule, from, to, count = 160) => Array.from({ length: count + 1 }, (_, i) => { const x = from + (to - from) * i / count; return [x, rule(x)]; });
	const under = (points, from, to) => [[from, 0], ...points, [to, 0]];
	const SIZES = [['atom', 'An atom', 1e-10], ['clay', 'A grain of clay', 1e-6], ['sand', 'A grain of sand', 5e-4], ['person', 'A person', 1.7], ['shaft', 'A potash shaft', 1e3], ['earth', 'The Earth', 1.27e7], ['sun', 'Way to the Sun', 1.5e11]];

	return {
		share: { controls: [{ id: 'share', name: 'Filled in', from: 0, to: 100, step: 5, show: value => `${value} of 100` }], show({ share }) {
			let one = share, other = 100;
			while (other) [one, other] = [other, one % other];
			return { figures: [{ hundred: { share } }], words: `<b>${share}%</b> is ${share}/100${one > 1 && share ? `, or <b>${share / one}/${100 / one}</b>` : ''}, or <b>${share / 100}</b>. Three ways to write the same thing.` };
		} },
		updown: { controls: [{ id: 'percent', name: 'Falls by', from: 5, to: 80, step: 5, show: percent }], show({ percent }) {
			const after = 100 - percent, back = 100 * percent / after;
			return { figures: [{ bars: { most: 100, unit: '', rows: [{ name: 'Before', value: 100 }, { name: 'After the fall', value: after, look: 'fill-second' }, { name: `Then up ${percent}%`, value: after * (1 + percent / 100), look: 'fill-soft' }] } }], words: `Down ${percent}%, then up ${percent}%, leaves you at ${say(after * (1 + percent / 100))}, not 100. To get back you need <b>up ${say(back)}%</b>, because it’s a percent of a smaller number.` };
		} },
		sizes: { controls: [{ id: 'what', name: 'Look at', options: SIZES.map(([id, name]) => [id, name]) }], show({ what }) {
			const [, name, value] = SIZES.find(([id]) => id === what), back = Math.floor(Math.log10(value) + 1e-9);
			return { figures: [{ ladder: { unit: ' m', label: 'Sizes in metres', rows: SIZES.map(([id, name, value]) => ({ name, value, picked: id === what })) } }], words: `${name}: about <b>${scientific(value)} m</b>. ${back === 0 ? 'The power is 0, so the point stays where it is.' : `Move the point ${Math.abs(back)} place${Math.abs(back) === 1 ? '' : 's'} to the ${back > 0 ? 'right' : 'left'} to write it out${Math.abs(back) < 8 && back ? `: ${value.toLocaleString('en-CA', { maximumFractionDigits: 12 })}` : ''}.`}` };
		} },
		balance: { controls: [{ id: 'step', name: 'Step', from: 0, to: 2, step: 1, show: value => ['Start', 'Take 3 off both', 'Split both in two'][value] }], show: ({ step }) => ({ figures: [{ scales: [{ left: { boxes: 2, ones: 3 }, right: { boxes: 0, ones: 11 } }, { left: { boxes: 2, ones: 0 }, right: { boxes: 0, ones: 8 } }, { left: { boxes: 1, ones: 0 }, right: { boxes: 0, ones: 4 } }][step] }], words: ['<b>2x + 3 = 11.</b> Each box holds the same number. How many is it?', '<b>2x = 8.</b> Three came off each side, so it still balances.', '<b>x = 4.</b> Half of each side. Check it: 2 × 4 + 3 = 11.'][step] }) },
		straight: { controls: [{ id: 'slope', name: 'Slope (m)', from: -3, to: 3, step: 0.5, show: plain }, { id: 'start', name: 'Start (b)', from: -4, to: 4, step: 1, show: plain }], show({ slope, start }) {
			const rule = x => slope * x + start, dots = [{ x: 0, y: start, name: `b = ${say(start)}`, side: 'left' }], arrows = Math.abs(rule(1)) <= 6 && slope ? [{ from: [1, start], to: [1, rule(1)], look: 'look-second' }, { from: [0, start], to: [1, start], look: 'look-second' }] : [];
			return { figures: [{ graph: { label: `The line y = ${formula([[slope, 'x'], [start, '']])}`, x: { from: -5, to: 5, name: 'x' }, y: { from: -6, to: 6, name: 'y' }, square: true, lines: [{ points: curve(rule, -5, 5) }], dots, arrows } }], words: `<b>y = ${formula([[slope, 'x'], [start, '']])}.</b> ${slope === 0 ? 'No slope: y never changes.' : `Go 1 to the right, and it goes ${slope > 0 ? 'up' : 'down'} ${say(Math.abs(slope))}.`}` };
		} },
		bowl: { controls: [{ id: 'a', name: 'a', from: -2, to: 2, step: 0.5, show: plain }, { id: 'b', name: 'b', from: -4, to: 4, step: 1, show: plain }, { id: 'c', name: 'c', from: -4, to: 4, step: 1, show: plain }], show({ a, b, c }) {
			const rule = x => a * x * x + b * x + c, roots = Maths.quadratic(a, b, c), shown = roots.filter(x => Math.abs(x) <= 6);
			return { figures: [{ graph: { label: `The curve ${formula([[a, 'x²'], [b, 'x'], [c, '']])}`, x: { from: -6, to: 6, name: 'x' }, y: { from: -8, to: 8, name: 'y' }, lines: [{ points: curve(rule, -6, 6) }], dots: shown.map(x => ({ x, y: 0, name: say(x), side: x === shown[1] ? 'right' : 'left' })) } }], words: `<b>y = ${formula([[a, 'x²'], [b, 'x'], [c, '']])}.</b> ${a === 0 ? 'With no x², it’s only a line.' : roots.length === 2 ? `It crosses zero twice, at ${say(roots[0])} and ${say(roots[1])}.` : roots.length ? `It just touches zero, at ${say(roots[0])}.` : 'It never reaches zero, so there’s no answer.'}` };
		} },
		growth: { controls: [{ id: 'rate', name: 'Change each year', from: -20, to: 20, step: 1, show: percent }, { id: 'years', name: 'Years', from: 0, to: 30, step: 1, show: plain }], show({ rate, years }) {
			const most = Math.max(200, Maths.grow(100, rate, 30)), now = Maths.grow(100, rate, years);
			return { figures: [{ graph: { label: `100 changing by ${rate}% a year`, x: { from: 0, to: 30, name: 'years' }, y: { from: 0, to: most * 1.05 }, lines: [{ points: curve(x => 100 * (1 + rate / 100 * x), 0, 30), look: 'look-faint' }, { points: curve(x => Maths.grow(100, rate, x), 0, 30) }], dots: [{ x: years, y: now, name: say(now) }] } }], words: rate === 0 ? 'Nothing changes. Give it a rate.' : `100 becomes <b>${say(now)}</b>. It ${rate > 0 ? 'doubles' : 'halves'} about every <b>${say(Math.abs(rate > 0 ? Maths.doubling(rate) : Math.log(0.5) / Math.log(1 + rate / 100)))} years</b>. The grey line is what you’d get by adding ${rate > 0 ? 'the same amount' : 'the same loss'} each year.` };
		} },
		logs: { controls: [{ id: 'log', name: 'Logarithm', from: -3, to: 6, step: 0.5, show: plain }], show: ({ log }) => ({ figures: [{ graph: { label: 'A logarithm against its number', x: { from: -3, to: 6, name: 'the logarithm', ticks: [-3, -2, -1, 0, 1, 2, 3, 4, 5, 6] }, y: { from: -3, to: 6, name: 'the number', ticks: [-3, -2, -1, 0, 1, 2, 3, 4, 5, 6].map(tick => [tick, power(tick)]) }, lines: [{ points: [[-3, -3], [6, 6]] }], dots: [{ x: log, y: log, name: say(10 ** log) }] } }], words: `The log of <b>${say(10 ** log)}</b> is <b>${say(log)}</b>, because ${Number.isInteger(log) ? power(log) : `10 to the ${say(log)}`} is ${say(10 ** log)}. Each step of 1 is ten times more.` }) },
		right: { controls: [{ id: 'angle', name: 'Angle', from: 5, to: 85, step: 5 }, { id: 'long', name: 'Longest side', from: 1, to: 20, step: 1, show: plain }], show({ angle, long }) {
			const flat = long * Maths.cos(angle), up = long * Maths.sin(angle);
			return { figures: [{ triangle: { sides: [up, long, flat], angles: [angle, 90, 90 - angle], names: [say(up), say(long), say(flat)], corners: [`${angle}°`], square: true } }], words: `Up: ${say(long)} × sin ${angle}° = <b>${say(up)}</b>. Along: ${say(long)} × cos ${angle}° = <b>${say(flat)}</b>. Up over along is tan ${angle}° = ${say(up / flat)}.` };
		} },
		bigger: { controls: [{ id: 'times', name: 'How many times as wide', from: 1, to: 5, step: 0.5, show: plain }], show: ({ times }) => ({ figures: [{ growing: { times } }], words: `${say(times)} times as wide is <b>${say(times ** 2)} times the surface</b>, and <b>${say(times ** 3)} times the volume and weight</b>.` }) },
		arrows: { controls: [{ id: 'east', name: 'Then walk east', from: -4, to: 6, step: 1, show: value => `${say(value)} km` }, { id: 'north', name: 'and north', from: -4, to: 6, step: 1, show: value => `${say(value)} km` }], show({ east, north }) {
			const end = [3 + east, 1 + north], far = Math.hypot(...end);
			return { figures: [{ graph: { label: `Two walks, ending ${say(far)} km from the start`, square: true, x: { from: -2, to: 10, name: 'east' }, y: { from: -4, to: 8, name: 'north' }, arrows: [{ from: [0, 0], to: [3, 1], look: 'look-faint' }, { from: [3, 1], to: end, look: 'look-main' }, { from: [0, 0], to: end, look: 'look-second' }] } }], words: `First 3 east and 1 north, then ${say(east)} east and ${say(north)} north. Add each direction by itself: <b>${say(end[0])} east, ${say(end[1])} north</b>. That’s ${say(far)} km from the start.` };
		} },
		tangent: { controls: [{ id: 'at', name: 'Time', from: 0, to: 6, step: 0.5, show: value => `${value} s` }], show({ at }) {
			const rule = x => 30 * x - 5 * x * x, slope = 30 - 10 * at;
			return { figures: [{ graph: { label: 'The height of a ball thrown up, with its slope', x: { from: 0, to: 6, name: 'seconds' }, y: { from: 0, to: 50, name: 'metres up' }, lines: [{ points: curve(rule, 0, 6) }, { points: curve(x => rule(at) + slope * (x - at), Math.max(0, at - 1.2), Math.min(6, at + 1.2), 20), look: 'look-second' }], dots: [{ x: at, y: rule(at) }] } }], words: `The slope here is <b>${say(slope)} m/s</b>: that’s how fast it’s going. ${slope > 0 ? 'Still on its way up.' : slope === 0 ? '<b>Flat, so it’s at the very top.</b>' : 'Below zero, so it’s coming down.'}` };
		} },
		strips: { controls: [{ id: 'count', name: 'Strips', from: 2, to: 40, step: 2, show: plain }], show({ count }) {
			const rule = x => 1 + 0.5 * x + Math.sin(x), wide = 6 / count, real = Maths.area(rule, 0, 6), sum = Array.from({ length: count }, (_, i) => rule(i * wide) * wide).reduce((a, b) => a + b, 0);
			return { figures: [{ graph: { label: `${count} strips under a curve`, x: { from: 0, to: 6, name: 'hours' }, y: { from: 0, to: 5, name: 'm³ an hour' }, areas: Array.from({ length: count }, (_, i) => ({ points: [[i * wide, 0], [i * wide, rule(i * wide)], [(i + 1) * wide, rule(i * wide)], [(i + 1) * wide, 0]], look: i % 2 ? 'fill-soft' : 'fill-faint' })), lines: [{ points: curve(rule, 0, 6) }] } }], words: `The strips add up to <b>${say(sum)} m³</b>. The real answer is ${say(real)}. ${count < 10 ? 'Thinner strips fit better.' : count < 30 ? 'Closer already.' : 'With endless thin strips, it’s exact. That’s an integral.'}` };
		} },
		tries: { controls: [{ id: 'chance', name: 'Chance each time', from: 1, to: 50, step: 1, show: percent }, { id: 'count', name: 'Tries', from: 1, to: 50, step: 1, show: plain }], show({ chance, count }) {
			const once = Maths.atLeastOnce(chance / 100, count);
			return { figures: [{ graph: { label: 'The chance of at least one', x: { from: 0, to: 50, name: 'tries' }, y: { from: 0, to: 100, name: '% chance of at least one' }, lines: [{ points: curve(x => 100 * Maths.atLeastOnce(chance / 100, x), 0, 50) }], dots: [{ x: count, y: 100 * once, name: `${whole(100 * once)}%`, side: count > 25 ? 'left' : 'right' }] } }], words: `Missing every time: ${say(1 - chance / 100)} to the power ${count}, or ${say(100 * (1 - once))}%. So the chance of <b>at least one is ${say(100 * once)}%</b>.` };
		} },
		average: { controls: [{ id: 'odd', name: 'The biggest assay', from: 2, to: 100, step: 1, show: value => `${value} g/t` }], show({ odd }) {
			const list = [0.4, 0.7, 0.9, 1.1, 1.4, 1.8, odd], middle = Maths.mean(list);
			return { figures: [{ bars: { unit: ' g/t', rows: [{ name: 'Average (mean)', value: middle, look: 'fill-second' }, { name: 'Middle one (median)', value: Maths.median(list) }], most: 16 } }], words: `0.4, 0.7, 0.9, 1.1, 1.4, 1.8 and ${odd}. The middle one doesn’t care about the big one. <b>The average is ${say(middle)}</b>${middle > 1.8 ? ', which is higher than six of the seven' : ''}.` };
		} },
		bell: { controls: [{ id: 'spread', name: 'Standard deviation', from: 2, to: 10, step: 1, show: plain }, { id: 'away', name: 'How many of them, each way', from: 0.5, to: 3, step: 0.5, show: plain }], show({ spread, away }) {
			const share = Maths.below(away) - Maths.below(-away), from = 50 - away * spread, to = 50 + away * spread, rule = x => Maths.bell(x, 50, spread), points = curve(rule, Math.max(20, from), Math.min(80, to), 80);
			return { figures: [{ graph: { label: `A bell curve, with ${whole(share * 100)}% shaded`, x: { from: 20, to: 80 }, y: { from: 0, to: Math.max(0.1, rule(50) * 1.08), ticks: [] }, areas: [{ points: under(points, Math.max(20, from), Math.min(80, to)) }], lines: [{ points: curve(rule, 20, 80) }] } }], words: `Between ${say(from)} and ${say(to)}: <b>about ${away === 3 ? '99.7' : whole(share * 100)}%</b> of them. ${away === 2 ? 'Two each way holds nearly all. Labs use this for their warning lines.' : away === 3 ? 'Past three, something’s probably wrong.' : away === 1 ? 'Two out of three are within one.' : ''}` };
		} },
	};
})();
