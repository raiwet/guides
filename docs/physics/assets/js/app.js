(function () {
	const { say, whole } = Draw, { DENSITY, densityOf, BENDING, DECAYS, bandOf } = Substances;

	// The lessons, the problems and the tabs are the shared part of every guide: learn.js. ToolParts is in learn-parts.js
	const learn = Learn({ key: 'physics-guide' }), { el, data, start, number, box, pills, result, problem, showTool } = learn;
	const { typed, figure, pair, trio, note, table, select, example, unread, UNREAD } = ToolParts(learn);
	const signedBox = (id, name, place) => box(id, name, place, 'text');  // an iPhone's number pad has no minus sign
	const kmh = speed => `${say(speed * 3.6)} km/h`;
	const prefixed = (value, unit) => { const [size, name] = [[1e9, 'G'], [1e6, 'M'], [1e3, 'k'], [1, ''], [1e-3, 'm'], [1e-6, 'µ'], [1e-9, 'n'], [1e-12, 'p']].find(([size]) => Math.abs(value) >= size * 0.9999) ?? [1, '']; return `${say(value / size)} ${name}${unit}`; };

	const TOOLS = {
		motion: { name: 'Motion', about: 'Type any three things about something speeding up or slowing down steadily, and get the other two.', fields: () => [pair(signedBox('motion-u', 'Speed at the start, m/s', '0'), signedBox('motion-v', 'Speed at the end, m/s', '')), pair(signedBox('motion-a', 'Acceleration, m/s²', '3'), box('motion-t', 'Time, s', '6')), signedBox('motion-s', 'Distance, m', ''), box('motion-mass', 'Mass, kg (if you want forces and energy)', ''), note('For falling, acceleration is 9.81. For braking, use a minus.'), example('motion', { 'motion-u': '0', 'motion-v': '27.8', 'motion-a': '', 'motion-t': '8', 'motion-s': '', 'motion-mass': '1500' })],
			answer() {
				const ids = ['motion-u', 'motion-v', 'motion-a', 'motion-t', 'motion-s'], [u, v, a, t, s] = ids.map(number), mass = number('motion-mass'), count = [u, v, a, t, s].filter(value => value !== null).length;
				if (unread([...ids, 'motion-mass'])) return problem(UNREAD);
				if (count < 3) return problem(`Type ${3 - count} more of the first five.`);
				if (count > 3) return problem('That’s more than three. Clear the ones you’re least sure of, so they can’t disagree.');
				if (t !== null && !(t > 0)) return problem('Time has to be above zero.');
				if (mass !== null && !(mass > 0)) return problem('Mass has to be above zero.');
				const found = Laws.motion({ u, v, a, t, s });
				if (!found.length) return problem(u !== null && v !== null && (a === 0 || u === v) ? 'If its speed never changes, that isn’t enough to go on. Type a time.' : 'It can’t do that. Check the signs: slowing down needs a minus.');
				return [...(found.length > 1 ? [note('It passes that spot twice: once going, and once coming back.')] : []), ...found.map(one => result(`${t === null ? `${say(one.t)} s` : s === null ? `${say(one.s)} m` : a === null ? `${say(one.a)} m/s²` : `${say(one.v)} m/s at the end`}`, `From ${say(one.u)} to ${say(one.v)} m/s (${kmh(one.u)} to ${kmh(one.v)}), at ${say(one.a)} m/s².`, `It takes ${say(one.t)} s, and covers ${say(one.s)} m.`, one.a ? `That’s ${say(Math.abs(one.a) / Laws.G)} g.` : '')),
					...(mass ? [table(['', ''], [['Force, on average', prefixed(mass * found[0].a, 'N')], ['Energy of motion at the end', prefixed(Laws.moving(mass, found[0].v), 'J')], ['Work done', prefixed(Laws.moving(mass, found[0].v) - Laws.moving(mass, found[0].u), 'J')], ['Average power', found[0].t ? prefixed((Laws.moving(mass, found[0].v) - Laws.moving(mass, found[0].u)) / found[0].t, 'W') : '–'], ['Momentum at the end', `${say(mass * found[0].v)} kg·m/s`]])] : []),
					figure({ graph: { label: 'Speed against time', x: { from: 0, to: found.at(-1).t || 1, name: 'seconds' }, y: { from: Math.min(0, ...found.flatMap(({ u, v }) => [u, v])) * 1.1, to: Math.max(1, ...found.flatMap(({ u, v }) => [u, v])) * 1.1, name: 'm/s' }, lines: [{ points: [[0, found.at(-1).u], [found.at(-1).t || 1, found.at(-1).v]] }] } })];
			} },

		throw: { name: 'Throwing', about: 'Where something lands, how high it goes, and how long it’s in the air.', fields: () => [pair(box('throw-speed', 'Speed, m/s', '20'), signedBox('throw-angle', 'Angle up from level, °', '45')), box('throw-height', 'Height it’s thrown from, m', '0'), note('To just drop something, use a speed of 0 and type the height.'), example('throw', { 'throw-speed': '20', 'throw-angle': '45', 'throw-height': '10' })],
			answer() {
				const ids = ['throw-speed', 'throw-angle', 'throw-height'];
				if (unread(ids)) return problem(UNREAD);
				const speed = number('throw-speed') ?? 0, angle = number('throw-angle') ?? 0, height = number('throw-height') ?? 0;
				if (speed < 0 || height < 0) return problem('Speed and height can’t be below zero.');
				if (Math.abs(angle) > 90) return problem('The angle goes from −90 (straight down) to 90 (straight up).');
				if (!speed && !height) return problem('Type a speed, or a height to drop it from.');
				const made = Laws.thrown(speed, angle, height);
				if (!(made.time > 0)) return problem('It’s already on the ground.');
				const far = made.far < 1e-9 * Math.max(1, made.top) ? 0 : made.far, points = Array.from({ length: 81 }, (_, i) => made.at(made.time * i / 80)).map(([x, y]) => [x, Math.max(0, y)]);
				return [result(far ? `Lands ${say(far)} m away` : `${say(made.time)} s to land`, `It’s in the air for ${say(made.time)} s, and gets ${say(made.top)} m above where it lands.`, `It hits at ${say(made.landing)} m/s (${kmh(made.landing)}).`), ...(far ? [figure({ graph: { label: 'Its path', x: { from: 0, to: far * 1.05, name: 'metres' }, y: { from: 0, to: made.top * 1.1, name: 'metres up' }, lines: [{ points }] } })] : []), note('This leaves out the air. Anything light or fast will fall short.')];
			} },

		slope: { name: 'Slopes', about: 'Whether something slides, and what holds it.', fields: () => [pair(box('slope-angle', 'Slope, °', '30'), box('slope-grip', 'Friction coefficient', '0.6')), box('slope-mass', 'Mass, kg', '100'), note('Rough guide: steel on ice 0.03, wood on wood 0.4, rock on rock 0.6 to 0.8, rubber on dry road 0.8.'), example('slope', { 'slope-angle': '35', 'slope-grip': '0.6', 'slope-mass': '100' })],
			answer() {
				const ids = ['slope-angle', 'slope-grip', 'slope-mass'], [angle, grip, mass] = ids.map(number);
				if (unread(ids)) return problem(UNREAD);
				if (angle === null || grip === null) return problem('Type the slope and the friction coefficient.');
				if (angle < 0 || angle > 90) return problem('The slope goes from 0 (flat) to 90 (a wall).');
				if (grip < 0) return problem('Friction can’t be below zero.');
				if (mass !== null && !(mass > 0)) return problem('Mass has to be above zero.');
				const made = Laws.slope(mass ?? 1, angle, grip), { down, into, most, slides, speeding, steepest } = made;
				return [result(slides ? 'It slides' : 'It stays', slides ? `Speeding up at ${say(speeding)} m/s². After 5 s it’s going ${kmh(speeding * 5)}.` : `Friction can hold ${down < 1e-9 ? 'it easily' : `${say(most / down)} times the pull`}.`, `It lets go at ${say(steepest)}°.`), figure({ ramp: { angle, down, most, slides } }), ...(mass ? [table(['', ''], [['Weight', prefixed(Laws.weight(mass), 'N')], ['Pull down the slope', prefixed(down, 'N')], ['Pressing into it', prefixed(into, 'N')], ['Most friction can hold', prefixed(most, 'N')]])] : []), note('For a dry block on a plain, flat surface. Real slopes have water, clay and cracks, so don’t use this to judge if one is safe.')];
			} },

		fluid: { name: 'Pressure and floating', about: 'The pressure at a depth, and whether something floats.', fields: () => [select('fluid-pick', 'Fluid', [...['water', 'sea', 'brine', 'oil', 'gasoline', 'mercury'].map(id => [id, `${DENSITY.find(one => one.id === id).name} (${say(densityOf(id), 4)})`]), ['own', 'Type its density']], 'water', () => showTool('fluid')), ...(typed('fluid-pick') === 'own' ? [box('fluid-density', 'Its density, kg/m³', '1300')] : []), box('fluid-depth', 'Depth, m', '100'), box('fluid-thing', 'Something in it: density, kg/m³', '917'), example('fluid', { 'fluid-pick': 'water', 'fluid-depth': '100', 'fluid-thing': '917' })],
			answer() {
				const density = typed('fluid-pick') === 'own' ? number('fluid-density') : densityOf(typed('fluid-pick', 'water')), depth = number('fluid-depth'), thing = number('fluid-thing');
				if (unread(['fluid-depth', 'fluid-thing', ...(typed('fluid-pick') === 'own' ? ['fluid-density'] : [])])) return problem(UNREAD);
				if (density === null) return problem('Type the density of the fluid.');
				if (!(density > 0) || (depth !== null && depth < 0) || (thing !== null && !(thing > 0))) return problem('Densities have to be above zero, and a depth can’t be below it.');
				if (density < 30 || (thing !== null && thing < 30)) return problem('Densities are in kg/m³ here. From g/cm³, multiply by 1,000.');
				if (depth === null && thing === null) return problem('Type a depth, or the density of something in it.');
				const out = [];
				if (depth !== null) { const value = Laws.pressure(density, depth); out.push(result(prefixed(value, 'Pa'), `From the fluid alone. With the air on top, it’s ${say((value + 101325) / 1000, 4)} kPa.`, `It goes up ${say(Laws.gradient(density))} kPa each metre. In other units: ${say(value / 6894.757)} psi, or ${say(value / 1e5)} bar.`)); }
				if (thing !== null) { const share = Laws.under(thing, density), sinks = thing > density; out.push(result(sinks ? 'It sinks' : thing === density ? 'It hangs where you leave it' : `It floats, ${whole(share * 100)}% under`, sinks ? `In there, it weighs ${whole(100 * density / thing)}% less than in air.` : ''), figure({ floating: { share, name: 'It', sinks } })); }
				return out;
			} },

		waves: { name: 'Waves and light', about: 'Wavelength and frequency, the energy in light, and how it bends.', fields: () => { const kind = typed('wave-kind'); return [pills('wave-kind', 'What', [['', 'Any wave'], ['light', 'Light'], ['bend', 'Bending']], () => showTool('waves')), ...{ '': [box('wave-speed', 'Speed, m/s', '343'), pair(box('wave-often', 'Frequency, Hz', '440'), box('wave-long', 'Or wavelength, m', ''))], light: [pair(box('light-long', 'Wavelength, nm', '550'), box('light-energy', 'Or energy, eV', ''))], bend: [box('bend-angle', 'Angle coming in, °', '40'), note('Measured from straight in, not from the surface.'), pair(select('bend-from', 'From', Object.entries(BENDING).map(([id, [name, value]]) => [id, `${name} (${value})`]), 'air'), select('bend-to', 'Into', Object.entries(BENDING).map(([id, [name, value]]) => [id, `${name} (${value})`]), 'water'))] }[kind], example('waves', { '': { 'wave-speed': '343', 'wave-often': '440', 'wave-long': '' }, light: { 'light-long': '550', 'light-energy': '' }, bend: { 'bend-angle': '40', 'bend-from': 'air', 'bend-to': 'water' } }[kind])]; },
			answer() {
				const kind = typed('wave-kind');
				if (kind === 'bend') {
					const angle = number('bend-angle'), [nameFrom, from] = BENDING[typed('bend-from', 'air')], [nameTo, to] = BENDING[typed('bend-to', 'water')];
					if (unread(['bend-angle'])) return problem(UNREAD);
					if (angle === null || angle < 0 || angle > 90) return problem('Type an angle from 0 to 90.');
					const out = Laws.bend(angle, from, to), most = Laws.critical(from, to);
					return [result(out === null ? 'It all bounces back' : `It leaves at ${say(out)}°`, out === null ? '' : from === to ? 'Nothing changes, so it goes straight on.' : `sin(out) = ${from} × sin ${say(angle)}° / ${to}`, most ? `Past ${say(most)}°, none gets out.` : ''), figure({ light: { from, to, angle, names: [nameFrom, nameTo] } })];
				}
				if (kind === 'light') {
					const long = number('light-long'), energy = number('light-energy');
					if (unread(['light-long', 'light-energy'])) return problem(UNREAD);
					if ((long === null) === (energy === null)) return problem('Type one of them, and leave the other empty.');
					if (!((long ?? energy) > 0)) return problem('It has to be above zero.');
					const metres = long !== null ? long * 1e-9 : Laws.photon(1) / energy;
					return [result(bandOf(metres), `${prefixed(metres, 'm')} long, at ${prefixed(Laws.LIGHT / metres, 'Hz')}. Each photon has ${prefixed(Laws.photon(metres), 'eV')}.`), note('The borders between kinds of light are only custom. Different books put them in slightly different places.')];
				}
				const [speed, often, long] = ['wave-speed', 'wave-often', 'wave-long'].map(number), given = [speed, often, long].filter(value => value !== null);
				if (unread(['wave-speed', 'wave-often', 'wave-long'])) return problem(UNREAD);
				if (given.length !== 2) return problem('Type two of the three, and leave the other empty.');
				if (!given.every(value => value > 0)) return problem('They all have to be above zero.');
				const all = { speed: speed ?? often * long, often: often ?? speed / long, long: long ?? speed / often };
				return [result(speed === null ? `${say(all.speed)} m/s` : often === null ? prefixed(all.often, 'Hz') : prefixed(all.long, 'm'), 'Speed = frequency × wavelength.', `One wave takes ${prefixed(1 / all.often, 's')}. A quarter of a wavelength is ${prefixed(all.long / 4, 'm')}.`), note('Sound: 343 m/s in air at 20 °C, about 1,480 in water, and 2,000 to 6,000 in rock.')];
			} },

		circuit: { name: 'Circuits', about: 'Any two of volts, amps, ohms and watts give the other two. Or add up some resistors.', fields: () => [pair(box('circuit-v', 'Volts', '120'), box('circuit-i', 'Amps', '')), pair(box('circuit-r', 'Ohms', ''), box('circuit-p', 'Watts', '1500')), el('h3', { textContent: 'Resistors' }), box('circuit-list', 'Ohms, with spaces between', '10 20 30', 'text'), example('circuit', { 'circuit-v': '120', 'circuit-i': '', 'circuit-r': '', 'circuit-p': '1500', 'circuit-list': '10 20 30' })],
			answer() {
				const ids = ['circuit-v', 'circuit-i', 'circuit-r', 'circuit-p'], [V, I, R, P] = ids.map(number), given = [V, I, R, P].filter(value => value !== null), words = String(typed('circuit-list')).trim(), list = words ? words.split(/[\s,;+]+/).filter(Boolean).map(Number) : [], out = [];
				if (unread(ids)) return problem(UNREAD);
				if (!given.length && !list.length) return problem('Type any two of the first four, or a list of resistors.');
				if (given.some(value => !(value > 0))) return problem('Use numbers above zero.');
				if (given.length === 2) { const all = Laws.circuit({ V, I, R, P }); out.push(result([['V', V], ['A', I], ['Ω', R], ['W', P]].filter(([, value]) => value === null).map(([unit]) => prefixed(all[{ V: 'V', A: 'I', Ω: 'R', W: 'P' }[unit]], unit)).join(' and ')), table(['', ''], [['Volts', prefixed(all.V, 'V')], ['Amps', prefixed(all.I, 'A')], ['Ohms', prefixed(all.R, 'Ω')], ['Watts', prefixed(all.P, 'W')], ['In a day', `${say(all.P * 24 / 1000)} kWh`]])); }
				else if (given.length) out.push(...problem(given.length === 1 ? 'Type one more of the four.' : 'That’s more than two. Clear the ones you’re least sure of.'));
				if (list.length) out.push(...(list.every(value => value > 0 && Number.isFinite(value)) ? [result(`${prefixed(Laws.inRow(list), 'Ω')} in a row`, `${prefixed(Laws.sideBySide(list), 'Ω')} side by side.`)] : problem('The resistors should be numbers above zero, with spaces between.')));
				return [...out, note('For learning, not for wiring. Real wiring has to follow the electrical code, with the right wire and breaker.')];
			} },

		decay: { name: 'Half-lives', about: 'How much is left after a time, or how old something is.', fields: () => [select('decay-pick', 'Atom', [...DECAYS.map(({ id, name }) => [id, name]), ['own', 'Type its half-life']], 'carbon', () => showTool('decay')), ...(typed('decay-pick') === 'own' ? [box('decay-half', 'Half-life, years', '10')] : []), pair(box('decay-time', 'Time gone by, years', '10000'), box('decay-left', 'Or how much is left, %', '')), example('decay', { 'decay-pick': 'carbon', 'decay-time': '10000', 'decay-left': '' })],
			answer() {
				const own = typed('decay-pick') === 'own', half = own ? number('decay-half') : DECAYS.find(({ id }) => id === typed('decay-pick', 'carbon')).half, time = number('decay-time'), percent = number('decay-left');
				if (unread(['decay-time', 'decay-left', ...(own ? ['decay-half'] : [])])) return problem(UNREAD);
				if (half === null) return problem('Type the half-life.');
				if (!(half > 0)) return problem('The half-life has to be above zero.');
				if ((time === null) === (percent === null)) return problem('Type a time, or how much is left. Not both.');
				if (time !== null && time < 0) return problem('The time can’t be below zero.');
				if (percent !== null && !(percent > 0 && percent <= 100)) return problem('How much is left goes from just above 0 to 100%.');
				const write = years => years !== 0 && years < 1 ? `${say(years * 365.25)} days` : years >= 1e6 ? `${say(years / 1e6)} million years` : `${say(years)} years`, gone = time ?? Laws.age(percent / 100, half), left = Laws.left(gone, half), halves = gone / half, across = Math.max(4, halves * 1.2);
				return [result(time !== null ? `${say(left * 100)}% left` : write(gone), `The half-life is ${write(half)}, so that’s ${say(halves)} half-lives.`, halves > 10 ? 'After ten half-lives there’s under a thousandth left. That’s usually too little to measure well.' : ''), figure({ graph: { label: 'How much is left', x: { from: 0, to: across, name: 'half-lives' }, y: { from: 0, to: 100, name: '% left' }, lines: [{ points: Array.from({ length: 121 }, (_, i) => [across * i / 120, 100 * 0.5 ** (across * i / 120)]) }], dots: [{ x: halves, y: left * 100 }] } }), note(typed('decay-pick', 'carbon') === 'carbon' ? 'This is plain carbon-14 arithmetic. A real date is also corrected for how much carbon-14 was in the air back then.' : 'Dating a rock measures what the atoms turned into as well, not only what’s left.')];
			} },
	};

	start(TOOLS);
})();
