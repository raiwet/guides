(function () {
	const { say, whole } = Draw;

	// The lessons, the problems and the tabs are the shared part of every guide: learn.js. ToolParts is in learn-parts.js
	const learn = Learn({ key: 'math-guide' }), { el, data, start, number, box, pasteBox, pills, result, problem, showTool } = learn;
	const { typed, figure, pair, trio, note, table, example, unread, UNREAD } = ToolParts(learn);

	const { derive, write, amount, at: workOut } = Symbols;
	const curve = (rule, from, to) => Array.from({ length: 301 }, (_, i) => { const x = from + (to - from) * i / 300; return [x, rule(x)]; });
	const plus = value => `${value < 0 ? '−' : '+'} ${say(Math.abs(value), 5)}`;
	const signedBox = (id, name, place) => box(id, name, place, 'text');  // an iPhone's number pad has no minus sign

	const TOOLS = {
		percents: { name: 'Percents', about: 'A percent of something, a change, or what it was before the change.', fields: () => { const kind = typed('percent-kind'); return [pills('percent-kind', 'Find', [['', 'The change'], ['of', 'A percent of it'], ['part', 'What percent it is'], ['back', 'What it was before']], () => showTool('percents')), pair(...{ '': [signedBox('percent-from', 'From', '80'), signedBox('percent-to', 'To', '92')], of: [signedBox('percent-rate', 'Percent', '15'), box('percent-all', 'Of', '80')], part: [box('percent-part', 'This much', '12'), box('percent-all', 'Out of', '80')], back: [box('percent-after', 'It’s now', '92'), signedBox('percent-rate', 'After changing by, %', '15')] }[kind]), example('percents', { '': { 'percent-from': '80', 'percent-to': '92' }, of: { 'percent-rate': '15', 'percent-all': '80' }, part: { 'percent-part': '12', 'percent-all': '80' }, back: { 'percent-after': '92', 'percent-rate': '15' } }[kind])]; },
			answer() {
				const kind = typed('percent-kind'), used = { '': ['percent-from', 'percent-to'], of: ['percent-rate', 'percent-all'], part: ['percent-part', 'percent-all'], back: ['percent-after', 'percent-rate'] }[kind], [one, two] = used.map(number);
				if (one === null || two === null) return problem('Type both numbers.');
				if (unread(used)) return problem(UNREAD);
				if (kind === 'of') return [result(say(one * two / 100, 6), `${say(one / 100, 6)} × ${say(two, 6)}`), table(['', ''], [[`${say(two, 6)} plus ${say(one)}%`, say(two * (1 + one / 100), 6)], [`${say(two, 6)} less ${say(one)}%`, say(two * (1 - one / 100), 6)]])];
				if (kind === 'part') return two === 0 ? problem('It can’t be a percent of zero.') : [result(`${say(100 * one / two, 4)}%`, `${say(one, 6)} / ${say(two, 6)} = ${say(one / two, 4)}`)];
				if (kind === 'back') return two <= -100 ? problem('It can’t have dropped by 100% or more and still be something.') : [result(say(Maths.before(one, two), 6), `${say(one, 6)} / ${say(1 + two / 100, 6)}. Taking ${say(Math.abs(two))}% off the new number would give the wrong answer.`)];
				if (one === 0) return problem('A change from zero has no percent.');
				const change = Maths.change(one, two);
				return [result(change === 0 ? 'No change' : `${change > 0 ? 'Up' : 'Down'} ${say(Math.abs(change), 4)}%`, `The difference, ${say(two - one, 6)}, over where it started, ${say(one, 6)}.`, change && two && change > -100 ? `To get back, it would have to go ${change > 0 ? 'down' : 'up'} ${say(Math.abs(Maths.change(two, one)), 4)}%.` : '')];
			} },

		equation: { name: 'Equations', about: 'Solves for x, or for x and y, and draws it.', fields: () => { const isPair = Boolean(typed('equation-kind')); return [pills('equation-kind', 'Kind', [['', 'ax² + bx + c = 0'], ['pair', 'Two lines']], () => showTool('equation')), ...(isPair ? [note('Each one is ax + by = c.'), trio(signedBox('first-a', 'First: a', '2'), signedBox('first-b', 'b', '1'), signedBox('first-c', 'c', '7')), trio(signedBox('second-a', 'Second: a', '1'), signedBox('second-b', 'b', '-1'), signedBox('second-c', 'c', '2'))] : [note('For a straight line, leave a blank.'), trio(signedBox('square-a', 'a', '1'), signedBox('square-b', 'b', '-1'), signedBox('square-c', 'c', '-6'))]), example('equation', isPair ? { 'first-a': '2', 'first-b': '1', 'first-c': '7', 'second-a': '1', 'second-b': '-1', 'second-c': '2' } : { 'square-a': '1', 'square-b': '-1', 'square-c': '-6' })]; },
			answer() {
				if (typed('equation-kind')) {
					const ids = ['first-a', 'first-b', 'first-c', 'second-a', 'second-b', 'second-c'];
					if (unread(ids)) return problem(UNREAD);
					if (ids.every(id => number(id) === null)) return problem('Type the numbers from both equations.');
					const values = ids.map(id => number(id) ?? 0), first = values.slice(0, 3), second = values.slice(3), found = Maths.pair(first, second);
					if ([first, second].some(([a, b]) => a === 0 && b === 0)) return problem('Each equation needs an x or a y.');
					if (!found) return [result('They never cross, or they’re the same line', 'They have the same slope. If one is just the other multiplied by something, every point on it is an answer. If not, there’s none.')];
					const [x, y] = found, wide = Math.max(4, Math.abs(x) * 0.6), tall = Math.max(4, Math.abs(y) * 0.6);
					const line = ([a, b, c]) => b === 0 ? [[c / a, y - tall], [c / a, y + tall]] : curve(at => (c - a * at) / b, x - wide, x + wide);
					return [result(`x = ${say(x, 5)}, y = ${say(y, 5)}`, `Check the first: ${say(first[0], 5)} × ${say(x, 5)} ${plus(first[1])} × ${say(y, 5)} = ${say(first[2], 5)}.`), figure({ graph: { label: 'Two lines crossing', x: { from: x - wide, to: x + wide, name: 'x' }, y: { from: y - tall, to: y + tall, name: 'y' }, lines: [{ points: line(first) }, { points: line(second), look: 'look-second' }], dots: [{ x, y, look: 'fill-third' }] } })];
				}
				const ids = ['square-a', 'square-b', 'square-c'];
				if (unread(ids)) return problem(UNREAD);
				const [a, b, c] = ids.map(id => number(id) ?? 0);
				if (a === 0 && b === 0) return problem('Type a or b. There has to be an x in it.');
				const found = Maths.quadratic(a, b, c), inside = b * b - 4 * a * c, middle = a ? -b / (2 * a) : found[0], rule = x => a * x * x + b * x + c, wide = Math.max(2, ...found.map(x => Math.abs(x - middle) * 1.6), a ? 0 : Math.abs(middle)), points = curve(rule, middle - wide, middle + wide), heights = [0, ...points.map(([, y]) => y)], low = Math.min(...heights), high = Math.max(...heights), room = (high - low || 1) * 0.08;
				return [result(found.length === 2 ? `x = ${say(found[0], 5)} or ${say(found[1], 5)}` : found.length ? `x = ${say(found[0], 5)}` : 'No answer', a ? `b² − 4ac = ${say(inside, 5)}. ${inside > 0 ? 'Above zero, so there are two.' : inside === 0 ? 'Exactly zero, so there’s one.' : 'Below zero, so it never crosses zero.'}` : `x = −(${say(c, 5)}) / ${say(b, 5)}`, a ? `It turns at x = ${say(middle, 5)}, where y = ${say(rule(middle), 5)}. That’s the ${a > 0 ? 'lowest' : 'highest'} it gets.` : ''), figure({ graph: { label: 'The curve', x: { from: middle - wide, to: middle + wide, name: 'x' }, y: { from: low - room, to: high + room, name: 'y' }, lines: [{ points }], dots: found.map((x, i) => ({ x, y: 0, name: say(x), side: i ? 'right' : 'left' })) } })];
			} },

		triangle: { name: 'Triangles', about: 'Type any three things about a triangle, with at least one side. It works out the rest.', fields: () => [note('Side a is across from angle A, and so on. For a square corner, make one angle 90.'), trio(box('side-a', 'Side a', '3'), box('side-b', 'Side b', '4'), box('side-c', 'Side c', '')), trio(box('angle-a', 'Angle A, °', ''), box('angle-b', 'Angle B, °', ''), box('angle-c', 'Angle C, °', '90')), example('triangle', { 'side-a': '3', 'side-b': '4', 'side-c': '', 'angle-a': '', 'angle-b': '', 'angle-c': '90' })],
			answer() {
				const ids = ['side-a', 'side-b', 'side-c', 'angle-a', 'angle-b', 'angle-c'], [a, b, c, A, B, C] = ids.map(number), count = [a, b, c, A, B, C].filter(value => value !== null).length;
				if (unread(ids)) return problem(UNREAD);
				if (count < 3) return problem(`Type ${3 - count} more.`);
				if (count > 3) return problem('That’s more than three. Clear the ones you’re least sure of, so they can’t disagree.');
				if ([a, b, c].every(value => value === null)) return problem('Three angles give the shape, but not the size. Type a side.');
				if ([a, b, c, A, B, C].some(value => value !== null && !(value > 0)) || [A, B, C].some(value => value >= 180)) return problem('Sides have to be above zero, and angles between 0 and 180.');
				const found = Maths.triangle({ a, b, c, A, B, C });
				if (!found.length) return problem([a, b, c].every(value => value !== null) ? 'Those sides can’t meet. The two short ones have to add up to more than the long one.' : 'No triangle fits those.');
				return [...(found.length > 1 ? [result('Two triangles fit', 'You gave two sides and an angle that isn’t between them. That can go either way.')] : []), ...found.flatMap(({ sides, angles, area }) => [result(`Sides ${sides.map(side => say(side, 4)).join(', ')}`, `Angles ${angles.map(angle => `${say(angle, 4)}°`).join(', ')}`, `Area ${say(area, 4)}. Distance around ${say(Maths.sum(sides), 4)}.`), figure({ triangle: { sides, angles, names: ['a', 'b', 'c'], corners: ['A', 'B', 'C'], square: false } })])];
			} },

		growth: { name: 'Growth', about: 'Money, bacteria, or anything that changes by the same percent each time.', fields: () => [pair(box('grow-start', 'Start', '1000'), signedBox('grow-rate', 'Change each time, %', '5')), pair(box('grow-times', 'How many times (years, hours)', '10'), box('grow-end', 'Or: how long to reach', '')), example('growth', { 'grow-start': '1000', 'grow-rate': '5', 'grow-times': '10', 'grow-end': '' })],
			answer() {
				const ids = ['grow-start', 'grow-rate', 'grow-times', 'grow-end'], [from, rate, times, end] = ids.map(number);
				if (unread(ids)) return problem(UNREAD);
				if (from === null || rate === null) return problem('Type where it starts, and how much it changes.');
				if (!(from > 0)) return problem('It has to start above zero.');
				if (rate <= -100) return problem('It can’t lose 100% or more each time.');
				if (rate === 0) return problem('At 0%, nothing changes.');
				if (times === null && end === null) return problem('Type how many times, or what it should reach.');
				if (times !== null && times < 0) return problem('How many times can’t be below zero.');
				const out = [], half = Math.abs(rate > 0 ? Maths.doubling(rate) : Math.log(0.5) / Math.log(1 + rate / 100));
				let last = times;
				if (end !== null) {
					if (!(end > 0)) return problem('Growing or shrinking by a percent never reaches zero. Type something above it.');
					const takes = Maths.timesTo(from, end, rate);
					if (takes < 0) return problem(`It’s ${rate > 0 ? 'growing' : 'shrinking'}, so it won’t get to ${say(end, 6)}. It was there ${say(-takes)} steps ago.`);
					out.push(result(`${say(takes, 4)} steps to reach ${say(end, 6)}`, `log(${say(end, 6)} / ${say(from, 6)}) / log(${say(1 + rate / 100, 6)})`));
					last = Math.max(last ?? 0, takes);
				}
				if (times !== null) out.unshift(result(say(Maths.grow(from, rate, times), 6), `${say(from, 6)} × ${say(1 + rate / 100, 6)} to the power ${say(times)}. In all, it changes by ${say(Maths.change(from, Maths.grow(from, rate, times)), 4)}%.`));
				if (!Number.isFinite(Maths.grow(from, rate, last))) return problem('That’s too big a number to work out.');
				const long = last || 1, points = curve(x => Maths.grow(from, rate, x), 0, long);
				return [...out, figure({ graph: { label: 'How it changes', x: { from: 0, to: long }, y: { from: 0, to: Math.max(from, points.at(-1)[1]) * 1.05 }, lines: [{ points: curve(x => from * (1 + rate / 100 * x), 0, long), look: 'look-faint' }, { points }] } }), note(`It ${rate > 0 ? 'doubles' : 'halves'} every ${say(half)} steps. The grey line is what adding the same amount each time would do.`)];
			} },

		numbers: { name: 'A list of numbers', about: 'Paste numbers to get their average, spread and shape. Two columns also get a best-fit line.', fields: () => [pasteBox('number-list', 'Numbers, from a spreadsheet or typed', '1.2\n0.8\n3.1', 8), example('numbers', { 'number-list': '0.4\n0.7\n0.9\n1.1\n1.4\n1.8\n2.2\n12.5' })],
			answer() {
				const lines = String(typed('number-list')).replace(/\u2212/g, '-').split(/\n/).map(line => line.replace(/(\d),(?=\d{3}(\D|$))/g, '$1').trim().split(/[\s,;]+/).filter(Boolean)).filter(line => line.length);
				if (!lines.length) return problem('Paste or type some numbers. One on each line, or with spaces between.');
				const isRow = cells => cells.every(cell => Number.isFinite(Number(cell))), rows = lines.filter(isRow).map(cells => cells.map(Number)), skipped = lines.length - rows.length, isPairs = rows.length > 2 && rows.every(({ length }) => length === 2), list = isPairs ? rows.map(([, y]) => y) : rows.flat();
				if (list.length < 2) return problem(skipped ? 'I couldn’t find two numbers in that.' : 'It takes at least two numbers.');
				const mean = Maths.mean(list), spread = Maths.spread(list), median = Maths.median(list), low = Math.min(...list), high = Math.max(...list), out = [];
				if (isPairs) {
					const across = rows.map(([x]) => x), from = Math.min(...across), to = Math.max(...across);
					if (from === to) return problem('Every number in the first column is the same, so there’s no line to fit.');
					const { slope, start: begins, fit } = Maths.bestLine(rows), ends = [from, to].map(x => slope * x + begins), room = (Math.max(high, ...ends) - Math.min(low, ...ends) || 1) * 0.06;
					out.push(result(`y = ${say(slope, 4)}x ${plus(begins)}`, `R² = ${say(fit)}. The line accounts for ${whole(fit * 100)}% of the ups and downs in y.`, 'Rising together doesn’t mean one causes the other.'), figure({ graph: { label: 'The points and the best line', x: { from, to, name: 'first column' }, y: { from: Math.min(low, ...ends) - room, to: Math.max(high, ...ends) + room, name: 'second column' }, lines: [{ points: [[from, ends[0]], [to, ends[1]]] }], dots: rows.slice(0, 400).map(([x, y]) => ({ x, y })) } }), el('h3', { textContent: 'The second column' }));
				} else out.push(result(`Average ${say(mean, 4)}`, `Give or take ${say(spread)}. The middle one is ${say(median, 4)}.`, low >= 0 && mean > median * 1.3 ? 'The average is well above the middle, so a few big ones are pulling it up.' : ''));
				if (high > low) {
					const count = Math.min(12, Math.max(4, Math.ceil(Math.sqrt(list.length)) + 1)), wide = (high - low) / count, bins = Array(count).fill(0);
					for (const value of list) bins[Math.min(count - 1, Math.floor((value - low) / wide))]++;
					const most = Math.max(...bins);
					out.push(figure({ graph: { label: 'How many are in each range', x: { from: low, to: high }, y: { from: 0, to: most, name: 'how many', ticks: most < 5 ? Array.from({ length: most + 1 }, (_, i) => i) : undefined }, areas: bins.map((many, i) => ({ points: [[low + i * wide, 0], [low + i * wide, many], [low + (i + 1) * wide, many], [low + (i + 1) * wide, 0]], look: i % 2 ? 'fill-soft' : 'fill-main' })), ...(isPairs ? {} : { marks: [{ x: mean, name: 'average' }] }) } }));
				}
				out.push(table(['', ''], [['How many', whole(list.length)], ['Total', say(Maths.sum(list), 6)], ['Mean', say(mean, 5)], ['Median', say(median, 5)], ['Standard deviation', say(spread, 4)], ['Lowest', say(low, 5)], ['A quarter are below', say(Maths.part(list, 0.25), 5)], ['A quarter are above', say(Maths.part(list, 0.75), 5)], ['Highest', say(high, 5)], ['Error of the mean', say(spread / Math.sqrt(list.length))]]));
				if (skipped) out.push(note(`Left out ${skipped} line${skipped === 1 ? '' : 's'} with words in ${skipped === 1 ? 'it' : 'them'}.`));
				return out;
			} },

		graph: { name: 'Graph', about: 'Draws a formula, and finds where it’s zero, its slope at a point, and the area under it.', fields: () => [box('formula', 'y =', 'x^2 - 4', 'text'), note('Use ^ for powers. It knows sqrt, sin, cos, tan, ln, log, exp, abs, pi and e, and angles are in radians. 1/2x means half of x.'), pair(signedBox('graph-from', 'From x', '-5'), signedBox('graph-to', 'To x', '5')), signedBox('graph-at', 'Slope at x', '1'), example('graph', { formula: 'x^2 - 4', 'graph-from': '-5', 'graph-to': '5', 'graph-at': '1' })],
			answer() {
				if (!String(typed('formula')).trim()) return problem('Type a formula with x in it, like x^2 - 4.');
				const { rule, problem: wrong } = Maths.read(typed('formula')), ids = ['graph-from', 'graph-to', 'graph-at'];
				if (wrong) return problem(wrong);
				if (unread(ids)) return problem(UNREAD);
				const from = number('graph-from') ?? -5, to = number('graph-to') ?? 5, at = number('graph-at');
				if (!(to > from)) return problem('“To” has to be more than “from”.');
				const points = curve(rule, from, to), heights = points.map(([, y]) => y).filter(Number.isFinite).sort((a, b) => a - b);
				if (!heights.length) return problem('It has no value anywhere between those. A root or a log of a number below zero, maybe.');
				// If it shoots off somewhere, like 1/x does, show the part most of it is in
				let low = heights[0], high = heights.at(-1);
				const inner = [heights[Math.floor(heights.length * 0.06)], heights[Math.floor(heights.length * 0.94)]], isWild = high - low > 12 * (inner[1] - inner[0]) && inner[1] > inner[0];
				if (isWild) [low, high] = [inner[0] - (inner[1] - inner[0]) * 0.5, inner[1] + (inner[1] - inner[0]) * 0.5];
				if (high === low) { low -= 1; high += 1; }
				const room = (high - low) * 0.06, zeros = Maths.crossings(rule, from, to), isWhole = heights.length === points.length && !isWild, slope = at === null ? null : Maths.slopeAt(rule, at), isSlope = slope !== null && Number.isFinite(slope), inView = at !== null && at >= from && at <= to, near = (to - from) * 0.12;
				const flat = heights[0] === heights.at(-1), rows = [['Zero at', flat && heights[0] === 0 ? 'Everywhere' : zeros.length ? zeros.length > 8 ? `${zeros.length} places` : zeros.map(x => say(x, 5)).join(', ') : 'Nowhere in this range'], ...(isWhole ? [['Highest', say(heights.at(-1), 5)], ['Lowest', say(heights[0], 5)], ['Area, from end to end', say(Maths.area(rule, from, to), 5)]] : [])];
				return [...(at === null ? [] : [isSlope ? result(`At ${say(at)}, the slope is ${say(Math.abs(slope) < 1e-7 ? 0 : slope, 4)}`, `y is ${say(rule(at), 5)} there.`) : result('', `It has no slope at ${say(at)}.`)]), figure({ graph: { label: `y = ${typed('formula')}`, x: { from, to, name: 'x' }, y: { from: low - room, to: high + room, name: 'y' }, lines: [{ points }, ...(isSlope && inView ? [{ points: curve(x => rule(at) + slope * (x - at), Math.max(from, at - near), Math.min(to, at + near)), look: 'look-second' }] : [])], dots: isSlope && inView && rule(at) >= low && rule(at) <= high ? [{ x: at, y: rule(at) }] : [] } }), table(['', ''], rows), note(isWhole ? 'Area below the zero line counts as minus.' : 'It shoots off or stops somewhere in here, so there’s no area to give.')];
			} },

		derivative: { name: 'Derivative', about: 'Finds the formula for a slope, where it’s flat, and a simple curve that hugs it.', fields: () => [box('slope-formula', 'y =', 'x^3 - 3x', 'text'), note('Use ^ for powers. It knows sqrt, sin, cos, tan, ln, log, exp, abs, pi and e, and angles are in radians.'), signedBox('slope-at', 'At x', '2'), pair(signedBox('slope-from', 'Graph from x', '-3'), signedBox('slope-to', 'To x', '3')), example('derivative', { 'slope-formula': 'x^3 - 3x', 'slope-at': '2', 'slope-from': '-3', 'slope-to': '3' })],
			answer() {
				if (!String(typed('slope-formula')).trim()) return problem('Type a formula with x in it, like x^3 - 3x.');
				const { rule, form, problem: wrong } = Maths.read(typed('slope-formula')), ids = ['slope-at', 'slope-from', 'slope-to'];
				if (wrong) return problem(wrong);
				if (unread(ids)) return problem(UNREAD);
				const at = number('slope-at'), from = number('slope-from') ?? -3, to = number('slope-to') ?? 3;
				if (!(to > from)) return problem('“To” has to be more than “from”.');
				const first = derive(form), second = derive(first), third = derive(second), slope = x => Number.isFinite(rule(x)) ? workOut(first, x) : NaN, clean = value => Math.abs(value) < 1e-9 ? 0 : value;
				const lines = [curve(rule, from, to), curve(slope, from, to)], heights = lines.flat().map(([, y]) => y).filter(Number.isFinite).sort((a, b) => a - b), rows = [['Slope', `y′ = ${write(first)}`], ['Slope of the slope', `y″ = ${write(second)}`]];
				if (!heights.length) return problem('It has no value anywhere between those. A root or a log of a number below zero, maybe.');
				if (at !== null) {
					const values = [rule(at), ...[first, second, third].map(one => workOut(one, at))].map(clean);
					if (values.slice(0, 2).every(Number.isFinite)) {
						rows.push([`At ${say(at)}`, `y is ${say(values[0], 5)}, slope ${say(values[1], 5)}${Number.isFinite(values[2]) ? `, bend ${say(values[2], 5)}` : ''}`], ['Line that touches there', `y = ${write([{ times: values[1], parts: Symbols.x[0].parts }, { times: clean(values[0] - values[1] * at), parts: [] }].filter(({ times }) => times))}`]);
						if (values.every(Number.isFinite)) { const step = at === 0 ? 'x' : `(x ${plus(-at)})`, parts = [[values[0], ''], [values[1], step], [values[2] / 2, `${step}²`], [values[3] / 6, `${step}³`]].filter(([value]) => value); rows.push(['Curve that hugs it there', `y ≈ ${parts.map(([value, name], i) => `${i ? value < 0 ? ' − ' : ' + ' : value < 0 ? '−' : ''}${Math.abs(value) === 1 && name ? '' : say(Math.abs(value), 4)}${name}`).join('') || '0'}`]); }
					} else rows.push([`At ${say(at)}`, 'It has no slope there']);
				}
				// Where it's flat: tops, bottoms and pauses
				const isLevel = !first.length, near = (to - from) * 1e-4, flat = isLevel ? [] : Maths.crossings(slope, from, to), kindOf = x => { const [before, after] = [slope(x - near), slope(x + near)]; return before > 0 && after < 0 ? 'top' : before < 0 && after > 0 ? 'bottom' : 'pause'; };
				rows.push(['Flat at', isLevel ? 'Everywhere' : flat.length ? flat.length > 8 ? `${flat.length} places in this range` : flat.map(x => `${say(x, 5)} (a ${kindOf(x)})`).join(', ') : 'Nowhere in this range']);
				let low = heights[0], high = heights.at(-1);
				const inner = [heights[Math.floor(heights.length * 0.06)], heights[Math.floor(heights.length * 0.94)]];
				if (high - low > 12 * (inner[1] - inner[0]) && inner[1] > inner[0]) [low, high] = [inner[0] - (inner[1] - inner[0]) * 0.5, inner[1] + (inner[1] - inner[0]) * 0.5];
				if (high === low) { low -= 1; high += 1; }
				const room = (high - low) * 0.06, isIn = y => y >= low - room && y <= high + room;
				return [result(`y′ = ${write(first)}`, `From y = ${write(form)}.`), figure({ graph: { label: 'The curve and its slope', x: { from, to, name: 'x' }, y: { from: low - room, to: high + room, name: 'y' }, lines: [{ points: lines[0] }, { points: lines[1], look: 'look-second' }], dots: flat.length <= 8 ? flat.filter(x => isIn(rule(x))).map(x => ({ x, y: rule(x), look: 'fill-main' })) : [] } }), note('Your curve is the main colour, and its slope is the other one. Dots mark where it’s flat.'), table(['', ''], rows.slice(1)), note('It tidies up a little, but not as far as you might by hand. Two answers that look different can still be equal.')];
			} },

		matrix: { name: 'Matrices', about: 'Solves equations, multiplies, and works out determinants, inverses and eigenvalues. Up to 8 by 8.', fields: () => { const kind = typed('matrix-kind'); return [pills('matrix-kind', 'Do', [['', 'Describe it'], ['solve', 'Solve Ax = b'], ['times', 'Multiply A × B'], ['vectors', 'Two vectors']], () => showTool('matrix')), ...(kind === 'vectors' ? [box('vector-one', 'First', '1 2 3', 'text'), box('vector-two', 'Second', '4 0 2', 'text')] : [pasteBox('matrix-a', 'A', '2 1\n1 2', 5), ...(kind === 'solve' ? [pasteBox('matrix-b', 'b, one number for each row of A', '5\n4', 5)] : kind === 'times' ? [pasteBox('matrix-times', 'B', '1 4\n2 5', 5)] : []), note('A row on each line, with spaces between the numbers. You can paste from a spreadsheet, and fractions like 1/3 work.')]), example('matrix', { '': { 'matrix-a': '2 1\n1 2' }, solve: { 'matrix-a': '1 1 1\n0 2 5\n2 5 -1', 'matrix-b': '6\n-4\n27' }, times: { 'matrix-a': '2 1\n0 3', 'matrix-times': '1 4\n2 5' }, vectors: { 'vector-one': '1 2 3', 'vector-two': '4 0 2' } }[kind])]; },
			answer() {
				const kind = typed('matrix-kind'), list = (values, digits = 4) => `(${values.map(value => say(Math.abs(value) < 1e-10 ? 0 : value, digits)).join(', ')})`, title = textContent => el('h3', { textContent }), tidy = rows => rows.map(row => row.map(value => Math.abs(value) < 1e-10 ? 0 : value));
				// Small whole numbers fit the drawing. Anything longer goes in a table
				const show = rows => { const written = tidy(rows).map(row => row.map(amount)); return rows[0].length <= 5 && written.flat().every(({ length }) => length <= 5) ? figure({ grids: { parts: [{ rows: written }] } }) : table(null, written); };
				if (kind === 'vectors') {
					const [one, two] = [['vector-one', 'The first'], ['vector-two', 'The second']].map(([id, name]) => Matrices.read(typed(id), name)), wrong = one.problem ?? two.problem;
					if (wrong) return problem(wrong.replace('Type a row on each line, with', 'Type its numbers, with'));
					const [a, b] = [one, two].map(({ rows }) => rows.flat());
					if (a.length !== b.length) return problem(`They have to be the same length. The first has ${a.length} and the second has ${b.length}.`);
					const dot = Matrices.dot(a, b), [longA, longB] = [a, b].map(Matrices.long), both = longA && longB, turn = both ? Matrices.angle(a, b) : null, cross = a.length === 3 ? Matrices.cross(a, b) : null;
					return [result(both ? `${say(turn, 4)}° apart` : `Dot product ${say(dot, 6)}`, both ? Math.abs(dot) < 1e-10 * longA * longB ? 'They’re at right angles.' : Math.abs(Math.sin(turn * Math.PI / 180)) < 1e-7 ? dot > 0 ? 'They point the same way.' : 'They point in opposite ways.' : '' : 'One of them has no length, so there’s no angle.'), table(['', ''], [['Dot product', say(dot, 6)], ['Length of the first', say(longA, 5)], ['Length of the second', say(longB, 5)], ...(longB ? [['Shadow of the first on the second', say(dot / longB, 5)]] : []), ...(cross ? [['Cross product', list(cross, 5)], ['Area of the slanted box they make', say(Matrices.long(cross), 5)]] : [])])];
				}
				const { rows, problem: wrong } = Matrices.read(typed('matrix-a'), 'A');
				if (wrong) return problem(wrong);
				const [down, across] = Matrices.size(rows);
				if (kind === 'times') {
					const other = Matrices.read(typed('matrix-times'), 'B');
					if (other.problem) return problem(other.problem);
					const [downB, acrossB] = Matrices.size(other.rows);
					if (across !== downB) return problem(`A is ${down} by ${across} and B is ${downB} by ${acrossB}. The middle sizes, ${across} and ${downB}, have to match.${acrossB === down ? ' B × A would work.' : ''}`);
					const made = Matrices.multiply(rows, other.rows), back = acrossB === down ? Matrices.multiply(other.rows, rows) : null, same = back && back.length === made.length && made.every((row, i) => row.every((value, j) => Math.abs(value - back[i][j]) < 1e-9 * Math.max(1, Math.abs(value))));
					return [result(`A × B is ${down} by ${acrossB}`), show(made), ...(back ? same ? [note('B × A gives the same, which is unusual.')] : [title('B × A, for comparison'), show(back)] : [note(`B × A can’t be done: the middle sizes would be ${acrossB} and ${down}.`)])];
				}
				if (kind === 'solve') {
					const other = Matrices.read(typed('matrix-b'), 'b');
					if (other.problem) return problem(other.problem);
					const b = other.rows.flat();
					if (b.length !== down || (other.rows.length > 1 && other.rows[0].length > 1)) return problem(`b needs one number for each row of A. That’s ${down}, and it has ${b.length}.`);
					const made = Matrices.solve(rows, b), letters = across <= 3 ? ['x', 'y', 'z'] : Array.from({ length: across }, (_, i) => `x${Draw.lowered(i + 1)}`), says = values => values.map((value, i) => `${letters[i]} = ${say(Math.abs(value) < 1e-10 ? 0 : value, 5)}`).join(', ');
					if (made.kind === 'none') { const near = Matrices.closest(rows, b); return [result('No exact answer', 'The equations contradict each other.'), ...(near ? [result(says(near.x), 'That’s the closest there is: the squared misses are as small as they can be.', `It misses by ${say(near.off)} in all.`)] : [])]; }
					if (made.kind === 'many') return [result('No end of answers', `There are ${across} unknowns, but only ${across - made.free.length} equation${across - made.free.length === 1 ? '' : 's'} that say${across - made.free.length === 1 ? 's' : ''} something new.`), el('p', { textContent: `One of them is ${says(made.x)}. You can add any amount of ${made.free.map(way => list(way)).join(', or of ')}.` })];
					const cond = across === down ? Matrices.inverse(rows) : null, size = list => Math.max(...list.map(row => row.reduce((sum, value) => sum + Math.abs(value), 0))), shaky = cond && size(cond) * size(rows) > 1e4;
					return [result(says(made.x), `Check the first row: ${rows[0].map((value, i) => `${i ? value < 0 ? '− ' : '+ ' : value < 0 ? '−' : ''}${say(Math.abs(value))} × ${say(made.x[i], 4)}`).join(' ')} = ${say(Matrices.dot(rows[0], made.x), 5)}.`), ...(shaky ? [note('Be careful with this one. The equations nearly repeat each other, so a small error in b makes a big one here.')] : [])];
				}
				const { rank, rows: cleared } = Matrices.reduce(rows), isSquare = down === across, facts = [['Size', `${down} by ${across}`], ['Rank', `${rank}${rank === Math.min(down, across) ? ', as high as it can be' : ''}`]], out = [];
				if (!isSquare) return [result(`Rank ${rank}`, `${rank === 1 ? 'One row says' : `${rank} rows say`} something new, out of ${down}.`), table(['', ''], facts), title('Cleared'), show(cleared), note('Only a square matrix has a determinant, an inverse or eigenvalues.')];
				const volume = Matrices.determinant(rows), back = Matrices.inverse(rows), found = Matrices.eigen(rows);
				out.push(result(`Determinant ${say(volume, 6)}`, back ? `It makes ${across === 2 ? 'areas' : across === 3 ? 'volumes' : 'everything'} ${say(Math.abs(volume))} times as big${volume < 0 ? ', and flips them over' : ''}.` : 'Zero, so it squashes things flat, and can’t be undone.'));
				if (down === 2 && rows.flat().every(value => Math.abs(value) <= 4)) out.push(figure({ moved: { rows } }), note('The dashed flag is where it started, and the solid one is where it goes.'));
				out.push(table(['', ''], [...facts, ['Sum of the diagonal (trace)', say(rows.reduce((sum, row, i) => sum + row[i], 0), 5)]]));
				if (back) out.push(title('Inverse'), show(back));
				out.push(title('Eigenvalues'), found === null ? note('It works these out for a 2 by 2, or for a bigger one that’s the same across its diagonal, like stress, strain or a table of correlations.') : found.turns ? note('None. It turns everything, so no direction stays put.') : table(['Eigenvalue', 'Direction'], found.map(({ value, way }) => [say(value, 5), list(way)])));
				return out;
			} },
	};

	start(TOOLS);
})();
