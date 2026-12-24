// The things to play with in the lessons: some sliders and choices, and what they draw and say.
//   controls   { id, name, from, to, step, show } for a slider, or { id, name, options } to pick one
//   show       takes their values, and gives back { figures, words }
// Nothing here touches the page.
const Explorers = (function () {
	const { say, whole } = Draw, { EONS, ERAS, PERIODS, EPOCHS, STAGES, EVENTS, CLOCKS } = Time, { STORIES, SPIKES, HERE, LOCAL } = Ages, pick = (id, name, list) => ({ id, name, options: list.map(one => [one.id ?? one.name, one.name]) });
	const down = list => [...list].reverse(), within = (list, one) => list.filter(({ from, to }) => from <= one.from && to >= one.to), stretch = ({ from, to }) => `${say(from, 5)} to ${to ? say(to, 5) : 'now'}`;
	const LENGTHS = [['arms', 'Your arms, out wide', 1.7, 'm', 'metres'], ['field', 'A 100 m field', 100, 'm'], ['day', 'One day', 24, 'h'], ['drive', 'Regina to Saskatoon', 260, 'km']], EON_TALES = { Hadean: 'The Earth is new, hot and pounded from space. Almost no rock is left from it.', Archean: 'The first continents, and the first life. The oldest parts of the Shield are this old. There’s no oxygen in the air.', Proterozoic: 'Oxygen builds up, and continents get big. Most of Saskatchewan’s Shield and its uranium are from this eon. Near the end, ice covers nearly everything.', Phanerozoic: 'The one we’re in: shells, bones, plants and animals. It means “visible life”.' };
	const at = value => 10 ** value, PAIRS = { close: [66.05, 0.1, 66.0, 0.1], far: [66.05, 0.1, 65.6, 0.1], loose: [66.8, 1, 65.6, 1.2] };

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
	};
	function tale(name, epochs) {
		const one = Ages.story(name), era = ERAS.find(({ from, to }) => one.from <= from && one.to >= to);
		return { figures: [{ column: { rows: down(epochs ? within(EPOCHS, one).length ? within(EPOCHS, one) : [one] : within(PERIODS, era)), picked: epochs ? '' : name, label: name } }], words: `<b>${stretch(one)}${one.to ? ' Ma' : ''}.</b> ${one.life}. ${one.world}. <b>How it ends:</b> ${one.end}. <b>Its name:</b> ${one.origin}.` };
	}
})();
