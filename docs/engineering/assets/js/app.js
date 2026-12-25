(function () {
	const { say, whole } = Draw, { MATERIALS, material } = Things, S = Strength;

	// The lessons, the problems and the tabs are the shared part of every guide: learn.js. ToolParts is in learn-parts.js
	const learn = Learn({ key: 'engineering-guide' }), { el, start, number, isIn, box, pills, result, problem, showTool } = learn;
	const { typed, figure, pair, trio, note, table, select, example, unread, UNREAD } = ToolParts(learn);
	const empty = (...ids) => ids.some(id => number(id) === null), KNOTS = 'Wood’s number is for a clear, perfect piece. A real board has knots, and may break at a third of that. ', ROUGH = 'For learning and rough checks only. Anything that could hurt someone needs a professional engineer.';
	const metals = (id, first) => select(id, 'Made of', MATERIALS.map(({ id, name }) => [id, name]), first);

	// The end of a beam or column: which boxes it needs, and what it comes to
	const KINDS = [['plank', 'Solid'], ['ibeam', 'I-beam'], ['tube', 'Tube'], ['rod', 'Round bar']];
	const shapeBoxes = tool => { const kind = typed(`${tool}-shape`, 'plank'), wide = box(`${tool}-wide`, kind === 'tube' || kind === 'rod' ? 'Across, mm' : 'Width, mm', '38'), tall = box(`${tool}-tall`, 'Height, mm', '184'), wall = box(`${tool}-wall`, 'Thickness, mm', '6'); return [pills(`${tool}-shape`, 'Shape', KINDS, () => showTool(tool)), { plank: () => pair(wide, tall), ibeam: () => trio(wide, tall, wall), tube: () => pair(wide, wall), rod: () => wide }[kind]()]; };
	function readShape(tool) {
		const kind = typed(`${tool}-shape`, 'plank'), ids = { plank: ['wide', 'tall'], ibeam: ['wide', 'tall', 'wall'], tube: ['wide', 'wall'], rod: ['wide'] }[kind], size = Object.fromEntries(ids.map(id => [id, number(`${tool}-${id}`)]));
		if (ids.some(id => size[id] === null)) return { wrong: 'Fill in the size.' };
		if (unread(ids.map(id => `${tool}-${id}`))) return { wrong: UNREAD };
		if (!ids.every(id => size[id] > 0 && size[id] <= 5000)) return { wrong: 'Each size has to be over zero, and in millimetres.' };
		if (kind === 'tube' && size.wall * 2 > size.wide) return { wrong: 'The wall is too thick for that tube.' };
		if (kind === 'ibeam' && (size.wall * 2 >= size.tall || size.wall > size.wide)) return { wrong: 'The steel is too thick for that I-beam.' };
		return { kind, size, made: S.SHAPES[kind](size) };
	}
	const spare = (factor, wood) => wood && factor < 5 && factor >= 1 ? 'That isn’t enough for a real board, with its knots.' : factor < 1 ? 'It would fail.' : factor < 1.5 ? 'That’s too close.' : factor < 2.5 ? 'That’s about what buildings are designed to, before a proper check.' : 'There’s room to spare.';

	const TOOLS = {
		beam: { name: 'Beams', about: 'What a beam’s ends carry, how much it bends and sags, and how close it is to failing.', fields: () => [pills('beam-held', 'Held', [['two', 'At both ends'], ['wall', 'In a wall, at one end']]), trio(box('beam-long', 'Length, m', '3.6'), box('beam-push', 'One load, kN', '2'), box('beam-at', 'How far along, m', '1.8')), box('beam-spread', 'And spread all along, kN/m', '1'), ...shapeBoxes('beam'), metals('beam-of', 'wood'), note('100 kg is about 1 kN. The beam’s own weight is added for you.'), example('beam', { 'beam-held': 'two', 'beam-long': '3.6', 'beam-push': '1', 'beam-at': '1.8', 'beam-spread': '0.8', 'beam-shape': 'plank', 'beam-wide': '38', 'beam-tall': '184', 'beam-of': 'wood' })],
			answer() {
				if (empty('beam-long')) return problem('Type a length, and what’s on it.');
				if (unread(['beam-long', 'beam-push', 'beam-at', 'beam-spread'])) return problem(UNREAD);
				const long = number('beam-long'), push = number('beam-push') ?? 0, held = typed('beam-held', 'two'), at = number('beam-at') ?? (held === 'two' ? long / 2 : long), spread = number('beam-spread') ?? 0, read = readShape('beam'), of = material(typed('beam-of', 'wood')) ?? MATERIALS[0];
				if (!(long > 0 && long <= 200)) return problem('The length should be over zero, and up to 200 m.');
				if (push < 0 || spread < 0) return problem('Loads push down here, so they can’t be below zero.');
				if (at < 0 || at > long) return problem(`The load has to be on the beam: from 0 to ${say(long)} m.`);
				if (read.wrong) return problem(read.wrong);
				const own = read.made.area / 1e6 * of.weight * S.G / 1000, set = { long, held, loads: push ? [{ at, push }] : [], spread: spread + own }, made = S.beam(set), sag = S.sag(set, of.stiff, read.made.shape), stress = S.bending(made.most, read.made), factor = of.strong / stress, limit = long * 1000 / (held === 'two' ? 360 : 180);
				return [result(`${say(factor)} times as strong as it needs to be`, spare(factor, of.id === 'wood'), `The most bending is ${say(made.most)} kN·m, ${say(made.worst)} m along. That puts ${say(stress)} MPa in ${of.name.split(',')[0].toLowerCase()} that takes about ${whole(of.strong)}.`), result(`It sags ${say(sag.most)} mm`, sag.most > limit ? `That’s more than the usual limit for a floor, about ${say(limit, 2)} mm. It would feel bouncy.` : `The usual limit for a floor is about ${say(limit, 2)} mm, so that’s fine.`), figure({ beam: { long, held, loads: set.loads, spread, forces: true, sag: sag.line } }), figure({ bending: set }), figure({ section: { kind: read.kind, ...read.size } }), note(`${of.id === 'wood' ? KNOTS : ''}Its own weight adds ${say(own, 2)} kN/m. The sag is drawn much bigger than it is. It checks bending and sag only, not the joints, sideways tipping, or crushing at the ends. ${ROUGH}`)];
			} },

		stress: { name: 'Tension', about: 'The stress in a bar or bolt, how much it stretches, and how close it is to giving.', fields: () => [pair(box('stress-push', 'Pull, kN', '20'), box('stress-long', 'Length, m', '2')), ...shapeBoxes('stress'), metals('stress-of', 'steel'), box('stress-warm', 'Warms up by, °C (if it does)', '0'), example('stress', { 'stress-push': '20', 'stress-long': '2', 'stress-shape': 'rod', 'stress-wide': '16', 'stress-of': 'steel', 'stress-warm': '30' })],
			answer() {
				if (empty('stress-push')) return problem('Type the pull, and the bar’s size.');
				if (unread(['stress-push', 'stress-long', 'stress-warm'])) return problem(UNREAD);
				const push = number('stress-push'), long = number('stress-long') ?? 1, warm = number('stress-warm') ?? 0, read = readShape('stress'), of = material(typed('stress-of', 'steel')) ?? MATERIALS[0];
				if (!(push > 0) || !(long > 0)) return problem('The pull and the length have to be over zero.');
				if (!isIn(warm, -300, 1000)) return problem('Use a change from −300 to 1,000 °C.');
				if (read.wrong) return problem(read.wrong);
				const stress = push * 1000 / read.made.area, factor = of.strong / stress, stretch = stress / (of.stiff * 1000) * long * 1000, grows = of.swell * 1e-6 * warm * long * 1000;
				return [result(`${say(stress)} MPa`, `${of.name} takes about ${whole(of.strong)}, so it’s ${say(factor)} times as strong as it needs to be. ${spare(factor, of.id === 'wood')}`), table(null, [['Area', `${say(read.made.area)} mm²`], ['It stretches', factor < 1 ? 'past where it gives' : `${say(stretch, 2)} mm`], ...(warm ? [[`It ${warm > 0 ? 'grows' : 'shrinks'} with the heat`, `${say(Math.abs(grows), 2)} mm`], ['If it couldn’t move, that would add', `${say(of.stiff * 1000 * of.swell * 1e-6 * Math.abs(warm))} MPa`]] : []), ['The most it could take', `${say(of.strong * read.made.area / 1000)} kN`]]), figure({ section: { kind: read.kind, ...read.size } }), note(`${of.id === 'wood' ? KNOTS : ''}${of.id === 'concrete' ? 'Concrete’s number is for squeezing. Pulled, it’s only about a tenth of that. ' : ''}A bolt’s threads make it thinner than it looks: use about 80% of its area. ${ROUGH}`)];
			} },

		column: { name: 'Columns', about: 'How much a post can hold before it bows or crushes.', fields: () => [pair(box('column-long', 'Length, m', '2.4'), box('column-push', 'Load, kN', '20')), select('column-ends', 'Its ends', [['1', 'Can turn, but not move'], ['0.5', 'Both held firm'], ['0.7', 'One firm, and one can turn'], ['2', 'One firm, and the other free (a flagpole)']]), ...shapeBoxes('column'), metals('column-of', 'wood'), example('column', { 'column-long': '2.4', 'column-push': '20', 'column-ends': '1', 'column-shape': 'plank', 'column-wide': '89', 'column-tall': '89', 'column-of': 'wood' })],
			answer() {
				if (empty('column-long')) return problem('Type a length and a size.');
				if (unread(['column-long', 'column-push'])) return problem(UNREAD);
				const long = number('column-long'), push = number('column-push'), read = readShape('column'), of = material(typed('column-of', 'wood')) ?? MATERIALS[0];
				if (!(long > 0 && long <= 200)) return problem('The length should be over zero, and up to 200 m.');
				if (push !== null && !(push > 0)) return problem('The load has to be over zero.');
				if (read.wrong) return problem(read.wrong);
				const ends = Number(typed('column-ends', '1')), bow = S.bows({ stiff: of.stiff, weak: read.made.weak, long, ends }), crush = S.crushes(of.strong, read.made.area), most = Math.min(bow, crush);
				return [result(`It holds about ${say(most)} kN`, `That’s ${whole(most * 1000 / S.G)} kg. ${bow < crush ? 'Past that, it bows out sideways.' : 'It’s stubby, so it would be crushed before it bowed.'}`, push === null ? '' : `With ${say(push)} kN on it, it’s ${say(most / push)} times as strong as it needs to be. ${spare(most / push, of.id === 'wood')}`), figure({ bars: { label: 'Two ways to fail', rows: [{ name: 'Bows at', value: bow, look: bow < crush ? 'fill-second' : 'fill-main', note: `${say(bow)} kN` }, { name: 'Crushes at', value: crush, look: bow < crush ? 'fill-main' : 'fill-second', note: `${say(crush)} kN` }] } }), table(['With a brace', 'It would bow at'], [['None', `${say(bow)} kN`], ['At the middle', `${say(bow * 4)} kN`], ['At each third', `${say(bow * 9)} kN`]]), note(`${of.id === 'wood' ? KNOTS : ''}Euler’s sum, for a perfectly straight post pushed dead centre. Real ones hold less, mostly when bowing and crushing are close together. ${ROUGH}`)];
			} },

		gears: { name: 'Gears and power', about: 'What comes out of a pair of gears, or a belt and two pulleys.', fields: () => [pair(box('gears-first', 'Turning gear, teeth', '15'), box('gears-second', 'Turned gear, teeth', '45')), trio(box('gears-speed', 'Speed in, turns a min', '1750'), box('gears-twist', 'Twist in, N·m', '8'), box('gears-loss', 'Lost, %', '5')), note('For a belt, use the two pulleys’ widths in place of teeth.'), example('gears', { 'gears-first': '15', 'gears-second': '45', 'gears-speed': '1750', 'gears-twist': '8', 'gears-loss': '5' })],
			answer() {
				const ids = ['gears-first', 'gears-second', 'gears-speed', 'gears-twist'];
				if (empty('gears-first', 'gears-second')) return problem('Type the teeth on both gears.');
				if (unread([...ids, 'gears-loss'])) return problem(UNREAD);
				const first = number('gears-first'), second = number('gears-second'), speed = number('gears-speed') ?? 100, twist = number('gears-twist') ?? 10, loss = number('gears-loss') ?? 0;
				if (!(first > 0 && second > 0 && speed > 0 && twist > 0) || !isIn(loss, 0, 99)) return problem('Everything has to be over zero, and the loss under 100%.');
				const made = S.gears({ first, second, speed, twist, loss: loss / 100 }), power = S.power(twist, speed);
				return [result(`${say(made.speed, 4)} turns a minute, with ${say(made.twist)} N·m`, made.ratio > 1 ? `${say(made.ratio)} times slower, and stronger.` : made.ratio < 1 ? `${say(1 / made.ratio)} times faster, and weaker.` : 'Same speed, other way around.'), table(['', 'In', 'Out'], [['Speed', `${say(speed, 4)} a min`, `${say(made.speed, 4)} a min`], ['Twist', `${say(twist)} N·m`, `${say(made.twist)} N·m`], ['Power', `${say(power)} kW`, `${say(power * (1 - loss / 100))} kW`]]), ...(first >= 6 && second >= 6 && first <= 200 && second <= 200 && Math.max(first, second) / Math.min(first, second) <= 8 && Number.isInteger(first) && Number.isInteger(second) ? [figure({ gears: { first, second } })] : []), note('Two gears turn opposite ways. Pulleys with a belt turn the same way.')];
			} },

		pipe: { name: 'Pipe flow', about: 'How fast water runs in a full pipe, the pressure it loses, and the pump it takes.', fields: () => [trio(box('pipe-rate', 'Flow, litres a second', '2'), box('pipe-wide', 'Inside width, mm', '40'), box('pipe-long', 'Length, m', '100')), pair(box('pipe-up', 'Uphill by, m', '0'), select('pipe-of', 'Pipe', [['0.0015', 'Plastic or copper'], ['0.045', 'New steel'], ['0.5', 'Old, rusty steel'], ['1', 'Concrete']])), select('pipe-what', 'What’s in it', [['water', 'Water, 20 °C'], ['cold', 'Water, near freezing'], ['light', 'Light oil'], ['heavy', 'Heavy oil, warmed']]), note('One litre a second is about 16 US gallons a minute.'), example('pipe', { 'pipe-rate': '2', 'pipe-wide': '40', 'pipe-long': '150', 'pipe-up': '10', 'pipe-of': '0.0015', 'pipe-what': 'water' })],
			answer() {
				const ids = ['pipe-rate', 'pipe-wide', 'pipe-long'];
				if (empty(...ids)) return problem('Type the flow, the width and the length.');
				if (unread([...ids, 'pipe-up'])) return problem(UNREAD);
				const [rate, wide, long] = ids.map(number), up = number('pipe-up') ?? 0, rough = Number(typed('pipe-of', '0.0015')), [weight, thick, name] = { water: [998, 0.001, 'Water'], cold: [1000, 0.0017, 'Water'], light: [850, 0.006, 'Oil'], heavy: [960, 0.5, 'Oil'] }[typed('pipe-what', 'water')] ?? [998, 0.001, 'Water'];
				if (!(rate > 0 && wide > 0 && long > 0)) return problem('Each one has to be over zero.');
				if (rough / wide > 0.05) return problem('That pipe is too narrow to be made of that.');
				const made = S.pipe({ rate, wide, long, rough, weight, thick }), lift = weight * S.G * up / 1000, all = made.lost + lift, next = [0.75, 1, 1.25, 1.5].map(times => [times, S.pipe({ rate, wide: wide * times, long, rough, weight, thick })]);
				return [result(`${say(made.lost)} kPa lost to friction`, `${name} runs at ${say(made.speed)} m/s, and the flow is ${made.reynolds < 2300 ? 'smooth (laminar)' : made.reynolds < 4000 ? 'on the edge between smooth and rough, so take the loss as a rough guess' : 'rough (turbulent)'}.`, up ? `${up > 0 ? 'Going uphill takes' : 'Going downhill gives back'} ${say(Math.abs(lift))} kPa, so it’s ${say(all)} kPa in all.` : ''), result(all > 0 ? `${say(S.pumping(rate, all, 0.65))} kW of pump` : 'No pump needed', all > 0 ? 'With a pump that turns 65% of its power into push, which is typical.' : 'It would run by itself, downhill.'), table(['Width', 'Speed', 'Lost'], next.map(([times, one]) => [`${say(wide * times)} mm`, `${say(one.speed)} m/s`, `${say(one.lost)} kPa`])), note(`Bends and valves add more. ${made.speed > 3 ? 'That’s fast: expect noise and wear. ' : ''}${made.speed < 0.6 ? 'That’s slow enough for grit to settle out. ' : ''}`)];
			} },

		wire: { name: 'Wire sizing', about: 'How many volts a wire loses, and how much it warms up.', fields: () => [trio(box('wire-watts', 'Power, W', '1500'), box('wire-volts', 'Volts', '120'), box('wire-long', 'Length one way, m', '30')), pair(select('wire-size', 'Size', [14, 12, 10, 8, 6, 4, 2].map(size => [String(size), `${size} gauge`]), '14'), select('wire-of', 'Metal', [['copper', 'Copper'], ['aluminum', 'Aluminum']])), example('wire', { 'wire-watts': '1500', 'wire-volts': '120', 'wire-long': '30', 'wire-size': '14', 'wire-of': 'copper' })],
			answer() {
				const ids = ['wire-watts', 'wire-volts', 'wire-long'];
				if (empty(...ids)) return problem('Type the power, the volts and the length.');
				if (unread(ids)) return problem(UNREAD);
				const [watts, volts, long] = ids.map(number), metal = typed('wire-of', 'copper'), sizes = [14, 12, 10, 8, 6, 4, 2];
				if (!(watts > 0 && volts > 0 && long > 0)) return problem('Each one has to be over zero.');
				const amps = watts / volts, size = Number(typed('wire-size', '14')), of = gauge => S.wire({ area: S.gauge(gauge), long, amps, metal }), made = of(size), share = made.drop / volts * 100;
				if (share > 60) return [result(`${say(amps)} A`, 'That wire is far too thin, or too long. It would lose most of the push on the way.')];
				return [result(`${say(share)}% lost on the way`, `It pulls ${say(amps)} A, and loses ${say(made.drop)} V. ${share > 5 ? 'That’s a lot: things run poorly.' : share > 3 ? 'That’s more than the 3% most people aim for.' : 'That’s fine.'}`, `The wire gives off ${say(made.heat)} W of heat along its length.`), table(['Gauge', 'Area', 'Lost'], sizes.map(gauge => [String(gauge), `${say(S.gauge(gauge))} mm²`, `${say(of(gauge).drop / volts * 100)}%`])), note('A smaller gauge number is a thicker wire. This only works out the loss. How many amps a wire may carry safely is set by the Canadian Electrical Code, and the breaker has to match it. Leave house wiring to an electrician.')];
			} },

		heat: { name: 'Heat loss', about: 'How much heat a building loses, and what each part adds.', fields: () => [pair(box('heat-in', 'Inside, °C', '20'), box('heat-out', 'Outside, °C', '-30', 'text')), pair(box('heat-wall', 'Walls, m²', '120'), box('heat-wall-r', 'Their R-value', '20')), pair(box('heat-roof', 'Ceiling, m²', '100'), box('heat-roof-r', 'Its R-value', '50')), pair(box('heat-glass', 'Windows, m²', '15'), box('heat-glass-r', 'Their R-value', '3')), box('heat-air', 'Volume of air inside, m³', '250'), note('RSI in metric is R divided by 5.68. Leave out parts you don’t have.'), example('heat', { 'heat-in': '20', 'heat-out': '-30', 'heat-wall': '120', 'heat-wall-r': '20', 'heat-roof': '100', 'heat-roof-r': '50', 'heat-glass': '15', 'heat-glass-r': '3', 'heat-air': '250' })],
			answer() {
				const parts = [['Walls', 'heat-wall'], ['Ceiling', 'heat-roof'], ['Windows', 'heat-glass']];
				if (empty('heat-in', 'heat-out')) return problem('Type the temperature inside and out.');
				if (unread(['heat-in', 'heat-out', 'heat-air', ...parts.flatMap(([, id]) => [id, `${id}-r`])])) return problem(UNREAD);
				const warm = number('heat-in'), cold = number('heat-out'), air = number('heat-air') ?? 0, half = parts.find(([, id]) => (number(id) === null) !== (number(`${id}-r`) === null));
				if (!(warm > cold)) return problem('It has to be warmer inside than out.');
				if (half) return problem(`${half[0]} need${half[0] === 'Ceiling' ? 's' : ''} both an area and an R-value.`);
				const there = parts.filter(([, id]) => number(id) !== null);
				if (there.some(([, id]) => !(number(id) > 0 && number(`${id}-r`) > 0)) || air < 0) return problem('Areas and R-values have to be over zero.');
				const rows = there.map(([name, id]) => ({ name, value: S.leak(number(id), warm, cold, number(`${id}-r`) / S.R) })); if (air) rows.push({ name: 'Drafts, a third of the air each hour', value: 0.33 * 0.335 * air * (warm - cold) });
				if (!rows.length) return problem('Add at least one part: walls, a ceiling, windows or air.');
				const all = rows.reduce((sum, { value }) => sum + value, 0), worst = rows.reduce((a, b) => b.value > a.value ? b : a);
				return [result(`${whole(all)} W`, `That’s ${say(all / 1500, 2)} space heaters, or ${whole(all * 24 / 1000)} kWh a day.`, `The most goes through the ${worst.name.toLowerCase().split(',')[0]}.`), figure({ bars: { label: 'Where it goes', rows: rows.map(one => ({ ...one, look: one === worst ? 'fill-second' : 'fill-main', note: `${whole(one.value / all * 100)}%` })) } }), table(['', 'Heat lost'], rows.map(({ name, value }) => [name, `${whole(value)} W`])), note('People, lights and sun give some back. Studs, basements and doors lose more. A real furnace is sized with a fuller calculation.')];
			} },
	};
	start(TOOLS);
})();
