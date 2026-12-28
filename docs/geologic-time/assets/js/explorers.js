// The things to play with in the lessons: some sliders and choices, and what they draw and say.
//   controls   { id, name, from, to, step, show } for a slider, or { id, name, options } to pick one
//   show       takes their values, and gives back { figures, words }
// Nothing here touches the page.
const Explorers = (function () {
	const { say, whole } = Draw, { EONS, ERAS, PERIODS, EPOCHS, STAGES, EVENTS, CLOCKS } = Time, { STORIES, SPIKES, HERE, LOCAL } = Ages, pick = (id, name, list) => ({ id, name, options: list.map(one => [one.id ?? one.name, one.name]) });
	const down = list => [...list].reverse(), within = (list, one) => list.filter(({ from, to }) => from <= one.from && to >= one.to), stretch = ({ from, to }) => `${say(from, 5)} to ${to ? say(to, 5) : 'now'}`;
	const LENGTHS = [['arms', 'Your arms, out wide', 1.7, 'm', 'metres'], ['field', 'A 100 m field', 100, 'm'], ['day', 'One day', 24, 'h'], ['drive', 'Regina to Saskatoon', 260, 'km']], EON_TALES = { Hadean: 'The Earth is new, hot and pounded from space. Almost no rock is left from it.', Archean: 'The first continents, and the first life. The oldest parts of the Shield are this old. There’s no oxygen in the air.', Proterozoic: 'Oxygen builds up, and continents get big. Most of Saskatchewan’s Shield and its uranium are from this eon. Near the end, ice covers nearly everything.', Phanerozoic: 'The one we’re in: shells, bones, plants and animals. It means “visible life”.' };
	const at = value => 10 ** value, PAIRS = { close: [66.05, 0.1, 66.0, 0.1], far: [66.05, 0.1, 65.6, 0.1], loose: [66.8, 1, 65.6, 1.2] };
	const stop = text => /[.?!]$/.test(text) ? text : `${text}.`;
	const STEPS = ['<b>Three beds are laid down flat.</b> The lowest came first.', '<b>They’re tilted.</b> That’s after all three, since all three are tilted.', '<b>A dyke cuts them.</b> It goes straight through the tilted beds, so it came after the tilting.', '<b>Land wears flat.</b> The surface cuts off the beds and the dyke, so it’s younger than both.', '<b>A new bed covers it.</b> Now the old surface is an unconformity. The dyke doesn’t reach the new bed.', '<b>A fault breaks everything.</b> It cuts the new bed too, so it’s the last thing to happen.'];
	// Zircon ages in some sands: [age, how wide, how many]. Sketches of what's usual, not real data
	const BEDS = { athabasca: { name: 'Athabasca', peaks: [[1840, 45, 1], [2300, 60, 0.12], [2560, 70, 0.45], [2720, 60, 0.3]], words: 'Mostly <b>about 1,850</b>, with some near 2,550 to 2,700. The sand came off the Trans-Hudson mountains and the old blocks beside them. The youngest say the bed is under about 1,800.' }, mannville: { name: 'Mannville', peaks: [[115, 25, 0.5], [170, 30, 0.35], [450, 50, 0.2], [1080, 90, 0.85], [1800, 90, 0.45], [2700, 80, 0.35]], words: 'A <b>mix from right across the continent</b>. The bump near 1,100 is the Grenville, far to the east. The small young one is from volcanoes in the west, and gets close to the age of the bed itself.' }, ravenscrag: { name: 'Ravenscrag', peaks: [[70, 22, 0.8], [110, 30, 0.7], [170, 30, 0.4], [1100, 90, 0.25], [1750, 80, 0.5]], words: 'Lots of <b>young grains from the west</b>, as the Rockies rose and volcanoes erupted. The youngest are nearly as old as the bed.' } };
	const KILLS = [['End of the Ordovician', 85], ['Late Devonian', 75], ['End of the Permian', 90], ['End of the Triassic', 80], ['End of the Cretaceous', 75]];
	// Strontium in sea water, read roughly off the published curve
	const SEA = [[0, 0.70918], [5, 0.70903], [16, 0.7087], [25, 0.7082], [34, 0.7078], [50, 0.70775], [66, 0.70785], [85, 0.70735], [100, 0.7074], [115, 0.7072], [130, 0.7074], [145, 0.7071], [160, 0.70685], [175, 0.7072], [185, 0.7071], [201, 0.7077], [215, 0.7077], [235, 0.7078], [247, 0.7082], [252, 0.7071], [265, 0.7069], [285, 0.7078], [300, 0.7083], [325, 0.7079], [340, 0.7077], [360, 0.7083], [380, 0.7079], [395, 0.7079], [420, 0.7087], [443, 0.7079], [460, 0.7083], [485, 0.709], [500, 0.7092]];

	return {
		zoom: { controls: [{ id: 'step', name: 'Go back', from: -2, to: 3.65, step: 0.05, show: value => Time.write(Number(at(value).toPrecision(3))) }], show({ step }) {
			const age = Math.min(4560, Number(at(step).toPrecision(3))), { eon, era, period, epoch } = Time.where(age), last = EVENTS.filter(one => one.at >= age).at(-1);
			return { figures: [{ zoom: { at: age } }], words: `<b>${[period ?? era ?? eon, epoch].filter(Boolean).join(', ')}.</b> The last big thing on the list: ${last.name}, ${Time.write(last.at)} ago.` };
		} },
		eons: { controls: [pick('eon', 'Eon', EONS)], show({ eon }) {
			const one = EONS.find(({ name }) => name === eon);
			return { figures: [{ column: { rows: down(EONS), even: false, picked: eon, label: 'The four eons, to scale' } }], words: `<b>${stretch(one)} million years.</b> ${EON_TALES[eon]} It’s ${whole((one.from - one.to) / 4567 * 100)}% of all time.` };
		} },
		periods: { controls: [pick('era', 'Era', ERAS.slice(-3)), { id: 'even', name: 'Draw them', options: [['even', 'All the same'], ['scale', 'To scale']] }], show({ era, even }) {
			const one = ERAS.find(({ name }) => name === era), rows = within(PERIODS, one), long = [...rows].sort((a, b) => (b.from - b.to) - (a.from - a.to))[0];
			return { figures: [{ column: { rows: down(rows), even: even === 'even', label: `The ${era}` } }], words: `<b>The ${era}, ${stretch(one)} million years.</b> The longest period in it is the ${long.name}, at ${whole(long.from - long.to)} million years.` };
		} },
		old: { controls: [pick('name', 'Period', STORIES.slice(0, 6))], show: ({ name }) => tale(name) },
		middle: { controls: [pick('name', 'Period', STORIES.slice(6, 9))], show: ({ name }) => tale(name) },
		recent: { controls: [pick('name', 'Period', STORIES.slice(9))], show: ({ name }) => tale(name, true) },
		scale: { controls: [{ id: 'as', name: 'Shrink all of time to', options: LENGTHS.map(([id, name]) => [id, name]) }], show({ as }) {
			const [, , long, unit] = LENGTHS.find(([id]) => id === as), back = age => { const far = age / 4567 * long; return unit === 'm' ? far >= 1 ? `${say(far, 2)} m` : far >= 0.01 ? `${say(far * 100, 2)} cm` : far >= 0.00001 ? `${say(far * 1000, 2)} mm` : '0.002 mm, thinner than a hair' : unit === 'h' ? far >= 1 ? `${say(far, 2)} hours` : far * 60 >= 1 ? `${say(far * 60, 2)} minutes` : `${say(far * 3600, 2)} seconds` : far >= 1 ? `${say(far, 2)} km` : `${say(far * 1000, 2)} m`; };
			return { figures: [{ cells: { heads: ['Before the end', 'What happened'], rows: ['Life', 'Animals everywhere', 'Dinosaurs', 'The asteroid', 'The ice ages', 'Us'].map(name => [back(EVENTS.find(one => one.name === name).at), name]), label: 'How far from the end each one is' } }], words: `Written history, the last 5,000 years, would be the last <b>${back(0.005)}</b>.` };
		} },
		spike: { controls: [pick('name', 'The start of the', SPIKES)], show({ name }) {
			const one = Ages.spike(name), i = PERIODS.findIndex(period => period.name === name), near = PERIODS.slice(Math.max(0, i - 1), i + 2);
			return { figures: [{ column: { rows: down(near), picked: name } }], words: `<b>${one.place || 'No golden spike yet'}.</b> ${one.mark}.${one.year ? ` Agreed in ${one.year}.` : ''} It’s about ${say(PERIODS[i].from, 5)} million years old.` };
		} },
		decay: { controls: [{ id: 'clock', name: 'Clock', options: CLOCKS.filter(({ id }) => ['uranium', 'uranium-235', 'potassium', 'carbon'].includes(id)).map(({ id, name }) => [id, name.split(' to ')[0]]) }, { id: 'halves', name: 'Time gone by', from: 0, to: 6, step: 0.25, show: value => `${say(value)} half-li${value === 1 ? 'fe' : 'ves'}` }], show({ clock, halves }) {
			const one = Time.clock(clock), left = 2 ** -halves * 100;
			return { figures: [{ graph: { label: 'What’s left of the old atoms', x: { from: 0, to: 6, name: 'half-lives' }, y: { from: 0, to: 100, name: '% left' }, lines: [{ points: Array.from({ length: 61 }, (_, i) => [i / 10, 2 ** (-i / 10) * 100]) }], dots: [{ x: halves, y: left, name: `${say(left)}%` }] } }], words: `<b>${Time.write(halves * one.half)}</b> on this clock. Its half-life is ${Time.write(one.half)}. Good for: ${one.dates}.` };
		} },
		magnet: { controls: [{ id: 'age', name: 'Age', from: 0, to: 6, step: 0.05, show: value => value ? `${say(value)} million years` : 'now' }], show({ age }) {
			return { figures: [{ magnet: { at: age } }], words: Ages.isNormal(age) ? '<b>As it is now.</b> A compass would have pointed north.' : '<b>Flipped.</b> A compass would have pointed south.' };
		} },
		error: { controls: [{ id: 'pair', name: 'Two dates', options: [['close', 'Close'], ['far', 'Apart'], ['loose', 'Loose']] }], show({ pair }) {
			const [one, plus, two, more] = PAIRS[pair], ends = [Math.max(one + plus, two + more), Math.min(one - plus, two - more)], room = (ends[0] - ends[1]) * 0.12;
			return { figures: [{ dates: { rows: [{ name: 'Ash one', at: one, plus }, { name: 'Ash two', at: two, plus: more, look: 'fill-second' }], from: ends[0] + room, to: ends[1] - room } }], words: { close: `${one} ± ${plus} and ${two} ± ${more}. <b>They could be the same age.</b> The ± covers the gap.`, far: `${one} ± ${plus} and ${two} ± ${more}. <b>These are different ages.</b> The gap is several times the ±.`, loose: `${one} ± ${plus} and ${two} ± ${more}. The gap is the biggest of the three, and you <b>still can’t tell</b> them apart, because neither is sure.` }[pair] };
		} },
		stages: { controls: [pick('period', 'Period', PERIODS.slice(-12))], show({ period }) {
			const rows = STAGES.filter(one => one.period === period), long = Math.max(...rows.map(({ from, to }) => from - to));
			return { figures: [{ cells: { heads: ['Stage', 'Starts, Ma', 'Lasts, Myr'], rows: down(rows).map(one => [one.name, say(one.from, 6), say(one.from - one.to, 2)]), label: `Stages of the ${period}, youngest first` } }], words: `<b>${rows.length} stages.</b> The longest lasted ${say(long, 2)} million years.` };
		} },
		local: { controls: [{ id: 'name', name: 'Name', options: LOCAL.map(({ name }) => [name, name]) }], show({ name }) {
			const one = LOCAL.find(other => other.name === name);
			return { figures: [{ flow: { steps: [{ name: one.name, picked: true }, { name: one.means }] } }], words: `<b>Where you’ll see it:</b> ${one.where}.` };
		} },
		here: { controls: [{ id: 'i', name: 'Rock', from: 0, to: HERE.length - 1, step: 1, show: i => HERE[i].name }], show({ i }) {
			const one = HERE[i], middle = Math.min(Math.max(i, 2), HERE.length - 3), rows = one.from > 1000 ? HERE.slice(0, 2) : HERE.slice(Math.max(2, middle - 2), middle + 3), from = Math.max(...rows.map(({ from }) => from)), to = Math.min(...rows.map(({ to }) => to)), room = (from - to) * 0.05;
			return { figures: [{ spans: { rows: rows.map(row => ({ ...row, look: row === one ? 'fill-second' : 'fill-main' })), from: from + room, to: Math.max(0, to - room) } }], words: `<b>About ${say(one.from)} to ${say(one.to)} million years ago.</b> ${one.scene} ${one.rock}. ${one.use}.` };
		} },
		// ── The newer ones ──
		section: { controls: [{ id: 'step', name: 'Step', from: 1, to: 6, step: 1, show: step => `${step} of 6` }], show: ({ step }) => ({ figures: [{ section: { step } }], words: STEPS[step - 1] }) },
		overlap: { controls: [{ id: 'have', name: 'The bed has', options: [['a', 'Fossil A'], ['b', 'Fossil B'], ['both', 'A and B'], ['three', 'A, B and C']] }], show({ have }) {
			const RANGES = [['A', 100, 92], ['B', 95, 85], ['C', 93, 80]], found = { a: ['A'], b: ['B'], both: ['A', 'B'], three: ['A', 'B', 'C'] }[have], list = RANGES.filter(([name]) => found.includes(name)), from = Math.min(...list.map(([, from]) => from)), to = Math.max(...list.map(([, , to]) => to));
			return { figures: [{ spans: { rows: RANGES.map(([name, from, to]) => ({ name: `Fossil ${name}`, from, to, look: found.includes(name) ? 'fill-second' : 'fill-main' })), from: 102, to: 78, shade: [from, to] } }], words: `The bed is <b>${from} to ${to} Ma</b>, a window of ${from - to} million year${from - to === 1 ? '' : 's'}. ${found.length > 1 ? 'It’s where they all overlap.' : 'One fossil gives its whole range.'}` };
		} },
		concord: { controls: [{ id: 'made', name: 'Formed', from: 1000, to: 3000, step: 50, show: at => `${whole(at)} Ma` }, { id: 'lost', name: 'Lead lost lately', from: 0, to: 0.6, step: 0.05, show: share => `${whole(share * 100)}%` }], show({ made, lost }) {
			const at = Sums.leaked({ made, lost: 0, share: lost }), { one, two, three, off } = Sums.crystal(at);
			return { figures: [{ concordia: { points: [at], line: lost ? [made, 0] : null } }], words: lost ? `The three ages are <b>${whole(one)}, ${whole(two)} and ${whole(three)}</b>. They don’t agree: it’s ${whole(off)}% discordant. The ²⁰⁷Pb/²⁰⁶Pb age is still right, because both leads leaked alike.` : `On the curve. All three ages are <b>${whole(three)} million years</b>.` };
		} },
		isochron: { controls: [{ id: 'at', name: 'Age', from: 0, to: 3000, step: 100, show: at => at ? `${whole(at)} million years` : 'new' }], show({ at }) {
			const slope = Sums.slopeAt('rubidium', at), rows = [['feldspar', 0.4], ['whole rock', 1.6], ['muscovite', 3.1], ['biotite', 4.6]];
			return { figures: [{ graph: { label: 'Four samples of one granite', x: { from: 0, to: 5, name: '⁸⁷Rb/⁸⁶Sr' }, y: { from: 0.68, to: 0.94, name: '⁸⁷Sr/⁸⁶Sr' }, lines: [{ points: [[0, 0.705], [5, 0.705 + slope * 5]] }], dots: rows.map(([, x]) => ({ x, y: 0.705 + slope * x })) } }], words: at ? `Slope ${say(slope, 3)}, so <b>${whole(at)} million years</b>. Left to right: feldspar, whole rock, muscovite, biotite. The line still meets the side at 0.705, where it all started.` : 'At the start the line is <b>flat</b>. Each mineral has the same strontium, but a different amount of rubidium.' };
		} },
		cooling: { controls: [{ id: 'rate', name: 'It cools', from: 2, to: 40, step: 1, show: rate => `${rate} °C each million years` }], show({ rate }) {
			const when = heat => (900 - heat) / rate, rows = Sums.CLOSES.filter(({ name }) => !/samarium/.test(name));
			return { figures: [{ bars: { label: 'How long after the zircon each clock starts, million years', most: when(65), rows: rows.map(({ name, heat }) => ({ name: `${name}: ${heat} °C`, value: when(heat), look: 'fill-main', note: say(when(heat), 2) })) } }], words: `Cooling from 900 °C, the last clock starts <b>${say(when(65), 2)} million years</b> after the first. ${rate >= 25 ? 'Fast, as for a small body near the surface. All the ages come out close together.' : rate <= 5 ? 'Slow, as for the roots of an old mountain range. Each mineral gives a very different age.' : 'Typical of a mountain belt being worn down.'}` };
		} },
		fresh: { controls: [{ id: 'years', name: 'Real age', from: 5, to: 60, step: 5, show: years => `${years},000 years` }, { id: 'share', name: 'Fresh carbon in it', from: 0, to: 5, step: 0.5, show: share => `${share}%` }], show({ years, share }) {
			const real = years * 1000, seen = Sums.mixedCarbon(real, share / 100);
			return { figures: [{ bars: { label: 'Thousands of years', most: 60, rows: [{ name: 'Real', value: years, look: 'fill-soft', note: `${whole(real)}` }, { name: 'What the lab gets', value: seen / 1000, look: 'fill-second', note: `${whole(Number(seen.toPrecision(3)))}` }] } }], words: share ? `Just ${share}% of today’s carbon makes it look <b>${whole(Number((real - seen).toPrecision(2)))} years too young</b>. The older it is, the worse it gets.` : `Only ${say(Sums.carbonLeft(real) * 100, 2)}% of its carbon-14 is left. Add a little fresh carbon, from roots or handling, and see what happens.` };
		} },
		grains: { controls: [{ id: 'bed', name: 'Sandstone', options: Object.entries(BEDS).map(([id, { name }]) => [id, name]) }], show({ bed }) {
			const { peaks, words } = BEDS[bed], points = Array.from({ length: 180 }, (_, i) => { const x = 20 + i * 20; return [x, peaks.reduce((sum, [at, wide, high]) => sum + high * Math.exp(-(((x - at) / wide) ** 2) / 2), 0)]; });
			return { figures: [{ graph: { label: 'Ages of its zircon grains (a sketch)', x: { from: 0, to: 3600, name: 'million years', ticks: [0, 1000, 2000, 3000].map(at => [at, whole(at)]) }, y: { from: 0, to: 1.1, name: 'how many', ticks: [] }, areas: [{ points: [[20, 0], ...points, [3600, 0]], look: 'fill-soft' }], lines: [{ points }] } }], words };
		} },
		average: { controls: [{ id: 'count', name: 'Dates averaged', from: 1, to: 40, step: 1, show: count => String(count) }], show({ count }) {
			return { figures: [{ graph: { label: 'The ± of the average, if each date is good to ± 1', x: { from: 0, to: 40, name: 'dates averaged' }, y: { from: 0, to: 1.1, name: '± million years' }, lines: [{ points: Array.from({ length: 79 }, (_, i) => [1 + i / 2, 1 / Math.sqrt(1 + i / 2)]) }], dots: [{ x: count, y: 1 / Math.sqrt(count) }] } }], words: `Each date is good to ± 1 million years. The average of ${count} is good to <b>± ${say(1 / Math.sqrt(count), 2)}</b>. ${count > 20 ? 'The gains are getting small. By now, the lab’s standards matter more.' : count > 3 ? 'The first few help the most.' : 'Add a few more.'}` };
		} },
		orbits: { controls: [{ id: 'which', name: 'Cycle', options: [['wobble', 'Wobble'], ['tilt', 'Tilt'], ['short', 'Path'], ['all', 'All together']] }], show({ which }) {
			const wave = (long, t) => Math.sin(2 * Math.PI * t / long), path = t => (wave(100, t) + wave(405, t)) / 2, make = { wobble: t => wave(21, t) * (0.6 + 0.4 * path(t)), tilt: t => wave(41, t), short: path, all: t => wave(21, t) * (0.6 + 0.4 * path(t)) * 0.6 + wave(41, t) * 0.4 }[which];
			return { figures: [{ graph: { label: 'Sunlight in the north, in a simple model', x: { from: 0, to: 600, name: 'thousands of years' }, y: { from: -1.1, to: 1.1, name: 'more ↑  less ↓', ticks: [] }, lines: [{ points: Array.from({ length: 601 }, (_, t) => [t, make(t)]) }] } }], words: { wobble: '<b>About 21,000 years.</b> The axis swings like a slowing top, so the seasons drift around the path. It’s strongest in the tropics.', tilt: '<b>41,000 years.</b> The tilt goes from about 22 to 24.5°. More tilt means stronger seasons, mostly near the poles.', short: '<b>About 100,000 and 405,000 years.</b> The path goes from nearly round to slightly stretched. By itself it does little, but it makes the wobble stronger or weaker.', all: '<b>All of them at once.</b> Beds record a mix like this. Pulling it apart again is how time gets counted.' }[which] };
		} },
		seawater: { controls: [{ id: 'at', name: 'Age', from: 0, to: 500, step: 5, show: at => at ? `${at} Ma` : 'now' }], show({ at }) {
			const value = seaAt(at), same = Array.from({ length: 101 }, (_, i) => i * 5).filter(other => Math.abs(other - at) > 15 && (seaAt(other) - value) * (seaAt(other + 5) - value) <= 0), kept = same.filter((one, i) => !i || one - same[i - 1] > 15);
			return { figures: [{ graph: { label: 'Strontium in sea water, roughly', x: { from: 0, to: 500, name: 'million years ago' }, y: { from: 0.7065, to: 0.7095, name: '⁸⁷Sr/⁸⁶Sr', ticks: [0.707, 0.708, 0.709].map(tick => [tick, tick.toFixed(3)]) }, lines: [{ points: SEA }], dots: [{ x: at, y: value }], marks: [{ y: value }] } }], words: `About <b>${value.toFixed(4)}</b>. ${kept.length ? `The dashed line crosses the curve in ${kept.length === 1 ? 'one other place' : `${kept.length} other places`}, near ${kept.slice(0, 4).map(one => whole(one)).join(', ')} Ma. So strontium alone can’t settle it.` : 'No other age has this value, so one good shell could date the bed.'}` };
		} },
		height: { controls: [{ id: 'at', name: 'Height of the bone', from: 0, to: 100, step: 5, show: at => `${at} m` }], show({ at }) {
			const made = Sums.between([{ height: 0, at: 80, plus: 0.2 }, { height: 100, at: 78, plus: 0.2 }], at);
			return { figures: [{ graph: { label: 'Two ash beds, and a line between', x: { from: 77.5, to: 80.5, name: 'million years ago', ticks: [78, 79, 80].map(tick => [tick, String(tick)]) }, y: { from: 0, to: 105, name: 'metres up' }, lines: [{ points: [[80, 0], [78, 100]] }], dots: [{ x: 80, y: 0, look: 'fill-main', name: 'ash', side: 'left' }, { x: 78, y: 100, look: 'fill-main', name: 'ash' }, { x: made.at, y: at }] } }], words: `About <b>${say(made.at, 4)} Ma</b>, if mud built up steadily, at 50 m each million years. The ± from the ash dates is about ${say(made.plus, 2)}. The ± from not knowing how steady it was is bigger, and nobody can give you a number for it.` };
		} },
		kills: { controls: [], show: () => ({ figures: [{ bars: { label: 'Share of species lost, roughly', unit: '%', most: 100, rows: KILLS.map(([name, share]) => ({ name, value: share, look: share === 90 ? 'fill-second' : 'fill-main' })) } }], words: 'Going mostly by <b>sea animals with shells</b>. The numbers are estimates from what got fossilized, and different studies give different ones.' }) },
		houses: { controls: [], show: () => ({ figures: [{ spans: { rows: [{ name: 'Snowball Earth', from: 717, to: 635, look: 'fill-second' }, { name: 'End Ordovician', from: 447, to: 443, look: 'fill-second' }, { name: 'Late Paleozoic', from: 340, to: 260, look: 'fill-second' }, { name: 'Now', from: 34, to: 0, look: 'fill-second' }], from: 750, to: 0 } }], words: 'The bars are <b>icehouse</b> times. Everywhere else is greenhouse, or close to it.' }) },
		...Places.explorers,
		// Each set in facts.js, to flip through
		...Object.fromEntries(Object.entries(Facts.SETS).map(([id, { label, items }]) => [`set_${id}`, { controls: [{ id: 'which', name: label, options: items.map(([name]) => [name, name]) }], show({ which }) { const [name, words, steps] = items.find(([one]) => one === which); return { figures: [{ flow: { steps: steps.map((step, i) => ({ name: step, picked: i === steps.length - 1 })), label: name } }], words: stop(`<b>${name}${name.endsWith('?') ? '' : '.'}</b> ${words}`) }; } }])),
	};
	function seaAt(at) { const i = SEA.findIndex(([x]) => x >= at); if (i <= 0) return SEA[i < 0 ? SEA.length - 1 : 0][1]; const [a, b] = [SEA[i - 1], SEA[i]]; return a[1] + (b[1] - a[1]) * (at - a[0]) / (b[0] - a[0]); }
	function tale(name, epochs) {
		const one = Ages.story(name), era = ERAS.find(({ from, to }) => one.from <= from && one.to >= to);
		return { figures: [{ column: { rows: down(epochs ? within(EPOCHS, one).length ? within(EPOCHS, one) : [one] : within(PERIODS, era)), picked: epochs ? '' : name, label: name } }], words: `<b>${stretch(one)}${one.to ? ' Ma' : ''}.</b> ${one.life}. ${one.world}. <b>How it ends:</b> ${one.end}. <b>Its name:</b> ${one.origin}.` };
	}
})();
