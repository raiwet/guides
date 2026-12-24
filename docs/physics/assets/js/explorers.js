// The things to play with in the lessons: some sliders and choices, and what they draw and say.
//   controls   { id, name, from, to, step, show } for a slider, or { id, name, options } to pick one
//   show       takes their values, and gives back { figures, words }
// Nothing here touches the page.
const Explorers = (function () {
	const { say, whole } = Draw, { G } = Laws, { HEAT, BENDING, DENSITY, densityOf, DECAYS } = Substances, unit = name => value => `${say(value)} ${name}`;
	const curve = (rule, from, to, count = 160) => Array.from({ length: count + 1 }, (_, i) => { const x = from + (to - from) * i / count; return [x, rule(x)]; });

	return {
		going: { controls: [{ id: 'start', name: 'Starting speed', from: 0, to: 20, step: 1, show: unit('m/s') }, { id: 'push', name: 'Acceleration', from: -4, to: 4, step: 0.5, show: unit('m/s²') }], show({ start, push }) {
			const speed = t => start + push * t, far = t => start * t + push * t * t / 2, stops = push < 0 ? start / -push : Infinity;
			return { figures: [{ graph: { label: 'Distance against time', x: { from: 0, to: 10, name: 'seconds' }, y: { from: -100, to: 400, name: 'metres' }, lines: [{ points: curve(far, 0, 10) }] } }, { graph: { label: 'Speed against time', x: { from: 0, to: 10, name: 'seconds' }, y: { from: -40, to: 60, name: 'm/s' }, lines: [{ points: [[0, speed(0)], [10, speed(10)]], look: 'look-second' }] } }], words: `${push === 0 ? 'A steady speed: distance is a straight line.' : `Each second, the speed ${push > 0 ? 'goes up' : 'goes down'} by ${say(Math.abs(push))} m/s.`} After 10 s it’s going ${say(speed(10))} m/s, and it’s ${say(far(10))} m from the start.${stops > 0 && stops < 10 ? ` <b>It stopped at ${say(stops)} s, then came back.</b>` : ''}` };
		} },
		throwing: { controls: [{ id: 'angle', name: 'Angle', from: 5, to: 85, step: 5 }, { id: 'speed', name: 'Speed', from: 5, to: 30, step: 1, show: unit('m/s') }], show({ angle, speed }) {
			const made = Laws.thrown(speed, angle), other = Laws.thrown(speed, 90 - angle), path = ({ at, time }) => Array.from({ length: 61 }, (_, i) => at(time * i / 60)).map(([x, y]) => [x, Math.max(0, y)]), most = speed * speed / G;
			return { figures: [{ graph: { label: 'The path of a thrown ball', x: { from: 0, to: most * 1.05, name: 'metres' }, y: { from: 0, to: most * 0.55, name: 'metres up' }, lines: [{ points: path(other), look: 'look-faint' }, { points: path(made) }] } }], words: `It goes <b>${say(made.far)} m</b>, up to ${say(made.top)} m, in ${say(made.time)} s. ${angle === 45 ? '<b>45° goes the farthest.</b>' : `The grey one, at ${90 - angle}°, lands in the same place.`}` };
		} },
		pushing: { controls: [{ id: 'push', name: 'Push', from: 0, to: 400, step: 10, show: unit('N') }, { id: 'mass', name: 'Mass', from: 20, to: 100, step: 10, show: unit('kg') }], show({ push, mass }) {
			const most = 0.4 * Laws.weight(mass), drag = Math.min(push, most), left = push - drag;
			return { figures: [{ pushed: { push, drag, most: 400 } }], words: left < 0.01 ? `Friction matches your push, up to ${whole(most)} N. <b>Nothing’s left over, so it stays put.</b>` : `${say(push)} − ${say(drag)} leaves ${say(left)} N. Divide by ${mass} kg: <b>it speeds up by ${say(left / mass)} m/s each second</b>.` };
		} },
		sliding: { controls: [{ id: 'angle', name: 'Slope', from: 0, to: 60, step: 1 }, { id: 'grip', name: 'Friction', from: 0.1, to: 1, step: 0.05, show: say }], show({ angle, grip }) {
			const { down, most, slides, speeding, steepest } = Laws.slope(100, angle, grip);
			return { figures: [{ ramp: { angle, down, most, slides } }], words: slides ? `The pull down the slope is ${whole(down)} N, and friction can only hold ${whole(most)}. <b>It slides</b>, speeding up by ${say(speeding)} m/s².` : `The pull down the slope is ${whole(down)} N, and friction could hold ${whole(most)}. <b>It stays.</b> It would let go at ${whole(steepest)}°, whatever it weighs.` };
		} },
		lever: { controls: [{ id: 'left', name: 'Left weight', from: 10, to: 100, step: 10, show: unit('kg') }, { id: 'armLeft', name: 'Left distance', from: 0.5, to: 4, step: 0.5, show: unit('m') }, { id: 'right', name: 'Right weight', from: 10, to: 100, step: 10, show: unit('kg') }, { id: 'armRight', name: 'Right distance', from: 0.5, to: 4, step: 0.5, show: unit('m') }], show({ left, right, armLeft, armRight }) {
			const one = left * armLeft, two = right * armRight;
			return { figures: [{ seesaw: { left, right, armLeft, armRight } }], words: `Left: ${left} × ${say(armLeft)} = ${say(one)}. Right: ${right} × ${say(armRight)} = ${say(two)}. ${one === two ? '<b>They match, so it balances.</b>' : `<b>The ${one > two ? 'left' : 'right'} goes down.</b>`}` };
		} },
		coaster: { controls: [{ id: 'at', name: 'Along the track', from: 0, to: 2, step: 0.05, show: value => `${whole(value * 50)}%` }, { id: 'rough', name: 'Track', options: [['', 'No friction'], ['yes', 'Some friction']] }], show({ at, rough }) {
			const top = Figures.hill(0), high = Figures.hill(at), heat = rough ? 0.18 * top * at / 2 : 0, speed = Math.max(0, top - high - heat);
			return { figures: [{ track: { at, energy: { height: high, speed, heat } } }], words: `${say(high)} m up, going <b>${say(Math.sqrt(2 * G * speed))} m/s</b>. ${rough ? 'Some of it has turned to heat, but <b>the three still add up to what you started with</b>.' : 'Height turns into speed, and back. <b>The total never changes.</b>'}` };
		} },
		crash: { controls: [{ id: 'one', name: 'First cart', from: 1, to: 10, step: 1, show: unit('kg') }, { id: 'two', name: 'Second cart', from: 1, to: 10, step: 1, show: unit('kg') }, { id: 'how', name: 'When they hit, they', options: [['', 'Bounce'], ['stick', 'Stick']] }], show({ one, two, how }) {
			const after = Laws.collide(one, 4, two, 0, Boolean(how)), energy = Laws.moving(one, 4), left = Laws.moving(one, after[0]) + Laws.moving(two, after[1]);
			return { figures: [{ carts: { masses: [one, two], before: [4, 0], after, stick: Boolean(how) } }], words: `Momentum before: ${one} × 4 = ${say(one * 4)}. After: ${say(one * after[0])} + ${say(two * after[1])} = <b>${say(one * after[0] + two * after[1])}</b>. The same. ${how ? `But ${whole(100 * (1 - left / energy))}% of the energy of motion went into heat, noise and dents.` : one === two ? 'With equal carts, the first stops dead.' : after[0] < 0 ? 'The light one bounces back.' : 'The heavy one keeps going.'}` };
		} },
		deep: { controls: [{ id: 'depth', name: 'Depth', from: 0, to: 2000, step: 50, show: unit('m') }, { id: 'fluid', name: 'Filled with', options: [['water', 'Fresh water'], ['brine', 'Brine'], ['oil', 'Oil'], ['gas', 'Gas']] }], show({ depth, fluid }) {
			const density = densityOf(fluid), kpa = Laws.pressure(density, depth) / 1000;
			return { figures: [{ graph: { label: 'Pressure against depth', x: { from: 0, to: 2000, name: 'metres down' }, y: { from: 0, to: 24000, name: 'kPa' }, lines: ['water', 'brine', 'oil', 'gas'].map(id => ({ points: [[0, 0], [2000, Laws.pressure(densityOf(id), 2000) / 1000]], look: id === fluid ? 'look-main' : 'look-faint' })), dots: [{ x: depth, y: kpa }] } }], words: `<b>${whole(kpa)} kPa</b>${fluid === 'gas' ? ', and really a bit more, since gas squeezes' : ''}. It goes up ${say(Laws.gradient(density))} kPa each metre. <b>The width of the hole makes no difference.</b>` };
		} },
		float: { controls: [{ id: 'thing', name: 'Drop in', options: [['spruce', 'Wood'], ['ice', 'Ice'], ['halite', 'Salt'], ['iron', 'Iron'], ['gold', 'Gold']] }, { id: 'fluid', name: 'Into', options: [['water', 'Water'], ['oil', 'Oil'], ['brine', 'Brine'], ['mercury', 'Mercury']] }], show({ thing, fluid }) {
			const one = densityOf(thing), other = densityOf(fluid), name = { spruce: 'Wood', ice: 'Ice', halite: 'Salt', iron: 'Iron', gold: 'Gold' }[thing], sinks = one > other, share = Laws.under(one, other);
			return { figures: [{ floating: { share, name, sinks } }], words: sinks ? `${name} is ${say(one)} kg/m³ and the fluid is ${say(other)}. <b>It sinks</b>, but feels ${whole(100 * other / one)}% lighter while it’s in there.` : `${say(one)} / ${say(other)} = <b>${whole(share * 100)}% of it sits under</b>. It floats once it’s pushed aside its own weight.` };
		} },
		heating: { controls: [{ id: 'heat', name: 'Heat added', from: 0, to: 3200, step: 20, show: unit('kJ') }], show({ heat }) {
			const { at, what, part } = Laws.warmed(heat);
			return { figures: [{ graph: { label: 'Temperature of a kilogram of ice as heat goes in', x: { from: 0, to: 3200, name: 'kJ' }, y: { from: -40, to: 180, name: '°C' }, lines: [{ points: curve(x => Laws.warmed(x).at, 0, 3200, 320) }], dots: [{ x: heat, y: at }] } }], words: `<b>${whole(at)} °C.</b> ${{ ice: 'Ice, warming up.', melting: `Melting: ${whole(part * 100)}% done. The heat goes into pulling it apart, so <b>it doesn’t get any warmer</b>.`, water: 'Water, warming up. It takes twice as much heat as ice did.', boiling: `Boiling: ${whole(part * 100)}% gone. <b>That takes over five times as much heat as warming it from 0 to 100.</b>`, steam: 'All steam now, and warming up again.' }[what]}` };
		} },
		wave: { controls: [{ id: 'often', name: 'Frequency', from: 100, to: 1000, step: 50, show: unit('Hz') }, { id: 'where', name: 'Sound in', options: [['air', 'Air'], ['water', 'Water'], ['rock', 'Rock']] }], show({ often, where }) {
			const speed = Substances.SOUND[where], long = speed / often, span = { air: 4, water: 16, rock: 50 }[where];
			return { figures: [{ graph: { label: `A wave ${say(long)} metres long`, x: { from: 0, to: span, name: 'metres' }, y: { from: -1.3, to: 1.3, ticks: [] }, lines: [{ points: curve(x => Math.sin(2 * Math.PI * x / long), 0, span, 400) }], arrows: long < span ? [{ from: [long * 0.25, 1.15], to: [Math.min(span, long * 1.25), 1.15], look: 'look-second' }] : [] } }], words: `${say(speed)} m/s / ${say(often)} Hz = <b>${say(long)} m</b> from crest to crest. Higher notes are shorter. In rock, sound is faster, so the same note is much longer.` };
		} },
		adding: { controls: [{ id: 'late', name: 'Second wave is behind by', from: 0, to: 360, step: 15 }], show({ late }) {
			const one = x => Math.sin(x), two = x => Math.sin(x - late * Math.PI / 180), size = Math.abs(2 * Math.cos(late * Math.PI / 360));
			return { figures: [{ graph: { label: 'Two waves and their sum', x: { from: 0, to: 15, ticks: [] }, y: { from: -2.2, to: 2.2, ticks: [] }, lines: [{ points: curve(one, 0, 15), look: 'look-faint' }, { points: curve(two, 0, 15), look: 'look-third' }, { points: curve(x => one(x) + two(x), 0, 15) }] } }], words: size > 1.95 ? 'Crest on crest: <b>twice as big</b>.' : size < 0.05 ? 'Crest on trough: <b>they cancel completely</b>. That’s how noise-cancelling headphones work.' : `The two add up to a wave ${say(size)} times as big as one alone.` };
		} },
		bending: { controls: [{ id: 'angle', name: 'Angle coming in', from: 0, to: 85, step: 1 }, { id: 'from', name: 'From', options: ['air', 'water', 'glass', 'diamond'].map(id => [id, BENDING[id][0]]) }, { id: 'to', name: 'Into', options: ['air', 'water', 'glass', 'diamond'].map(id => [id, BENDING[id][0]]) }], show({ angle, from, to }) {
			const [nameFrom, one] = BENDING[from], [nameTo, two] = BENDING[to], out = Laws.bend(angle, one, two), most = Laws.critical(one, two);
			return { figures: [{ light: { from: one, to: two, angle, names: [nameFrom, nameTo] } }], words: out === null ? `Past ${say(most)}°, <b>none of it gets out</b>. It all bounces back inside. That’s how fibre optics carry light, and why diamonds sparkle.` : one === two ? 'The same on both sides, so nothing happens.' : `It leaves at ${say(out)}°. ${angle === 0 ? 'Straight in, it doesn’t bend.' : one < two ? 'Light slows down here, so it <b>bends toward the dashed line</b>.' : 'Light speeds up here, so it <b>bends away from the dashed line</b>.'}` };
		} },
		wiring: { controls: [{ id: 'volts', name: 'Battery', from: 1, to: 24, step: 1, show: unit('V') }, { id: 'one', name: 'First resistor', from: 2, to: 20, step: 1, show: unit('Ω') }, { id: 'two', name: 'Second resistor', from: 2, to: 20, step: 1, show: unit('Ω') }, { id: 'how', name: 'Wired', options: [['', 'In a row'], ['side', 'Side by side']] }], show({ volts, one, two, how }) {
			const total = how ? Laws.sideBySide([one, two]) : Laws.inRow([one, two]), amps = volts / total;
			return { figures: [{ circuit: { volts, one, two, together: Boolean(how), amps } }], words: `${how ? `Two ways through, so it’s easier: together they’re only ${say(total)} Ω.` : `One after the other: ${one} + ${two} = ${say(total)} Ω.`} ${volts} / ${say(total)} = <b>${say(amps)} A</b>, and ${say(volts * amps)} W of heat.` };
		} },
		spinning: { controls: [{ id: 'turns', name: 'Turns each second', from: 0, to: 6, step: 0.5, show: say }], show: ({ turns }) => ({ figures: [{ graph: { label: 'The voltage from a coil spinning near a magnet', x: { from: 0, to: 2, name: 'seconds' }, y: { from: -7, to: 7, name: 'volts' }, lines: [{ points: curve(x => turns * Math.sin(2 * Math.PI * turns * x), 0, 2, 480) }] } }], words: turns === 0 ? '<b>Not moving, so there’s no voltage</b>, however strong the magnet.' : `Spin it faster and the voltage is <b>both bigger and quicker</b>. It swings back and forth ${turns === 1 ? 'once' : `${say(turns)} times`} a second. Wall power does that 60 times.` }) },
		halving: { controls: [{ id: 'halves', name: 'Half-lives gone by', from: 0, to: 8, step: 0.5, show: say }, { id: 'what', name: 'Atom', options: ['radon', 'carbon', 'potassium', 'uranium238'].map(id => [id, DECAYS.find(one => one.id === id).name]) }], show({ halves, what }) {
			const { half } = DECAYS.find(({ id }) => id === what), left = 0.5 ** halves, time = halves * half, when = time < 1 ? `${say(time * 365.25)} days` : time >= 1e9 ? `${say(time / 1e9)} billion years` : `${say(time)} years`;
			return { figures: [{ atoms: { left } }], words: `After ${when}, <b>${say(left * 100)}%</b> are left. You can’t tell which atom goes next, but you can say very exactly how many will.` };
		} },
		colours: { controls: [{ id: 'size', name: 'Wavelength', from: -12, to: 2, step: 0.1, show: value => `${say(10 ** value)} m` }], show({ size }) {
			const long = 10 ** size, energy = Laws.photon(long);
			return { figures: [{ ladder: { label: 'Wavelengths, in metres', rows: [['Gamma ray', 1e-12], ['X-ray', 1e-10], ['Visible light', 5.5e-7], ['Body heat', 1e-5], ['Microwave oven', 0.122], ['FM radio', 3], ['This one', long]].map(([name, value], i) => ({ name, value, picked: i === 6 })) } }], words: `<b>${Substances.bandOf(long)}.</b> Each bit of it carries ${say(energy)} eV. ${energy > 10 ? 'That’s enough to knock electrons off atoms, so it can damage you.' : energy > 1.6 ? 'About enough to start a chemical reaction, which is how you can see it.' : 'Too little to break anything apart. It can only warm things.'}` };
		} },
	};
})();
