(function () {
	const { say, whole } = Draw, { EONS, ERAS, PERIODS, EPOCHS, STAGES, EVENTS, CLOCKS } = Time, { STORIES, SPIKES, HERE } = Ages;

	// The lessons, the problems and the tabs are the shared part of every guide: learn.js. ToolParts is in learn-parts.js
	const learn = Learn({ key: 'geologic-time-guide' }), { el, start, number, box, pills, result, problem } = learn;
	const { typed, figure, pair, note, table, select, example, unread, UNREAD } = ToolParts(learn);
	const RANGE = 'Use 0 to 4,567 million years.', down = list => [...list].reverse(), sub = text => el('h3', { textContent: text }), stretch = ({ from, to }) => `${say(from, 6)} to ${to ? `${say(to, 6)} Ma` : 'now'}`;
	const MAIN = PERIODS.slice(-13), bad = at => !(at >= 0 && at <= 4567);
	const nameOf = at => { const { eon, era, period, epoch, stage } = Time.where(at); return { big: [stage, epoch, period, era, eon].find(Boolean), rows: [['Eon', eon], ['Era', era], ['Period', period], ['Epoch', epoch ?? half(at)], ['Age', stage]].filter(([, name]) => name) }; };
	// Early, Middle and Late, for the periods whose epochs are named that way
	const HALVES = { Cretaceous: [['Late', 100.5], ['Early', 143.1]], Jurassic: [['Late', 161.5], ['Middle', 174.7], ['Early', 201.4]], Triassic: [['Late', 237], ['Middle', 247], ['Early', 251.902]], Devonian: [['Late', 382.31], ['Middle', 393.47], ['Early', 419.62]], Ordovician: [['Late', 458.2], ['Middle', 471.3], ['Early', 486.85]], Permian: [['Lopingian (Late)', 259.857], ['Guadalupian (Middle)', 274.4], ['Cisuralian (Early)', 298.9]] };
	function half(at) { const { period } = Time.where(at), found = HALVES[period]?.find(([, from]) => at <= from); return found && (found[0].includes('(') ? found[0] : `${found[0]} ${period}`); }

	const TOOLS = {
		name: { name: 'Look up an age', about: 'Type an age. Get its name, and what was going on.', fields: () => [box('name-at', 'Millions of years ago', '66'), example('name', { 'name-at': '386' })],
			answer() {
				const at = number('name-at');
				if (at === null) return problem('Type how many million years ago. For thousands of years, use a decimal: 0.012 is 12,000.');
				if (Number.isNaN(at)) return problem(UNREAD);
				if (bad(at)) return problem(RANGE);
				const { big, rows } = nameOf(at), { period } = Time.where(at), story = Ages.story(period), here = Ages.here(at), before = EVENTS.filter(one => one.at >= at).at(-1), next = EVENTS.find(one => one.at < at);
				return [result(big, rows.slice(0, 4).map(([, name]) => name).join(', '), `${Time.write(at)}${at ? ' ago' : ''}. If all of time were one year, that’s ${Time.day(at)}.`), figure({ zoom: { at } }), table(null, [...rows, ...(story ? [['Life', story.life], ['The world', story.world]] : []), ['Here', here.length ? here.map(({ name, rock }) => `${name}: ${rock[0].toLowerCase()}${rock.slice(1)}`).join('. ') : 'No rock from then, as far as we know'], ['Before it', `${before.name}, ${Time.write(before.at)} ago`], ...(next ? [['After it', `${next.name}, ${Time.write(next.at)} ago`]] : [])])];
			} },

		compare: { name: 'Compare ages', about: 'How far apart, what came between, and whether they could be the same.', fields: () => [pair(box('compare-one', 'First, million years', '66.05'), box('compare-plus', '± (if you have it)', '0.1')), pair(box('compare-two', 'Second, million years', '65.6'), box('compare-more', '± (if you have it)', '0.1')), example('compare', { 'compare-one': '66.05', 'compare-plus': '0.1', 'compare-two': '65.9', 'compare-more': '0.2' })],
			answer() {
				const ids = ['compare-one', 'compare-two', 'compare-plus', 'compare-more'], [one, two, plus, more] = ids.map(number);
				if (unread(ids)) return problem(UNREAD);
				if (one === null || two === null) return problem('Type both ages.');
				if (bad(one) || bad(two)) return problem(RANGE);
				if (plus < 0 || more < 0) return problem('A ± can’t be below zero.');
				const [old, young] = one >= two ? [one, two] : [two, one], gap = old - young, between = EVENTS.filter(({ at }) => at < old && at > young), edges = MAIN.filter(({ from }) => from < old && from > young), hasBoth = plus > 0 && more > 0, far = hasBoth ? Ages.apart(one, plus, two, more) : null, room = hasBoth ? Math.max(plus, more) + gap * 0.2 : 0;
				return [result(gap ? `${Time.write(Number(gap.toPrecision(4)))} apart` : 'The same age', `${nameOf(old).big}${nameOf(old).big === nameOf(young).big ? ', both of them' : `, then ${nameOf(young).big}`}.`, gap ? gap > young ? 'The younger one is closer in time to us than to the older one.' : 'They’re closer in time to each other than to us.' : ''),
					...(hasBoth ? [sub(far < 2 ? 'They could be the same age' : 'They’re different ages'), figure({ dates: { rows: [{ name: 'First', at: one, plus }, { name: 'Second', at: two, plus: more, look: 'fill-second' }], from: old + room + Math.max(plus, more), to: Math.max(0, young - room - Math.max(plus, more)) } }), note(`The gap is ${say(gap, 3)}. The two ± together come to ${say(Math.hypot(plus, more), 3)}. ${far < 2 ? 'The gap is smaller, so chance could explain it.' : 'The gap is bigger, so chance alone is unlikely.'} That’s if each ± is two standard deviations, which is usual. Check that yours are.`)] : []),
					...(edges.length ? [sub('Periods that began in between'), table(null, edges.map(({ name, from }) => [name, `${say(from, 5)} Ma`]))] : []), ...(between.length ? [sub('What happened in between'), table(null, between.slice(0, 14).map(({ name, at }) => [name, `${Time.write(at)} ago`]))] : [])];
			} },

		chart: { name: 'The chart', about: 'Every period and stage, with its ages and its story.', fields: () => [select('chart', 'Show', [['eons', 'The eons'], ['eras', 'The eras'], ['all', 'The periods'], ...down(PERIODS).map(({ name }) => [name, name])], 'all'), pills('chart-as', 'Draw them', [['', 'All the same height'], ['scale', 'To scale']])],
			answer() {
				const picked = typed('chart', 'all'), even = typed('chart-as') !== 'scale', whole = { eons: ['The eons', EONS], eras: ['The eras', ERAS], all: ['The periods', PERIODS] }[picked];
				if (whole) return [result(whole[0], 'Youngest at the top, the way rock piles up.'), figure({ column: { rows: down(whole[1]), even, label: whole[0] } }), table(['Name', 'Million years ago', 'Lasted'], down(whole[1]).map(one => [one.name, `${say(one.from, 6)} to ${say(one.to, 6)}`, say(one.from - one.to, 3)])), note('Ages: International Commission on Stratigraphy, 2026/06.')];
				const one = PERIODS.find(({ name }) => name === picked), story = Ages.story(picked), spike = Ages.spike(picked), stages = STAGES.filter(({ period }) => period === picked), here = HERE.filter(({ from, to }) => from > one.to && to < one.from), i = PERIODS.indexOf(one);
				return [result(picked, `${stretch(one)}. It lasted ${say(one.from - one.to, 3)} million years.`, `${Time.where(one.to + 0.001).era}, ${Time.where(one.to + 0.001).eon}.`), figure({ column: { rows: down(PERIODS.slice(Math.max(0, i - 2), i + 3)), picked, even, label: `Around the ${picked}` } }), table(null, [...(story ? [['Life', story.life], ['The world', story.world], ['How it ends', story.end], ['Its name', story.origin]] : []), ...(spike ? [['Golden spike', spike.place ? `${spike.place}. ${spike.mark}` : spike.mark]] : [['Where it starts', 'A round number of years. There’s no golden spike']]), ['Here', here.length ? here.map(({ name }) => name).join(', ') : 'No rock from then, as far as we know']]), ...(stages.length ? [sub('Its stages'), table(['Name', 'Million years ago', 'Lasted'], down(stages).map(stage => [stage.name, `${say(stage.from, 6)} to ${say(stage.to, 6)}`, say(stage.from - stage.to, 2)]))] : [])];
			} },

		shrink: { name: 'Scale model', about: 'All of time on a wall, a walk or a day. Handy for teaching.', fields: () => [pair(box('shrink-long', 'How long?', '100'), select('shrink-unit', 'In', [['m', 'metres'], ['cm', 'centimetres'], ['km', 'kilometres'], ['hours', 'hours'], ['sheets', 'sheets of toilet paper']])), pills('shrink-from', 'Start at', [['', 'The Earth’s beginning'], ['animals', 'The first animals'], ['dinosaurs', 'The first dinosaurs']]), example('shrink', { 'shrink-long': '200', 'shrink-unit': 'sheets' })],
			answer() {
				const long = number('shrink-long'), unit = typed('shrink-unit', 'm'), first = { animals: 538.8, dinosaurs: 235 }[typed('shrink-from')] ?? 4567;
				if (long === null) return problem('Type how long it is.');
				if (Number.isNaN(long)) return problem(UNREAD);
				if (!(long > 0 && long <= 1e6)) return problem('Use a length above 0, up to a million.');
				const list = EVENTS.filter(({ at }) => at <= first), back = at => at / first * long, SMALLER = { m: ['cm', 100], cm: ['mm', 10], km: ['m', 1000], hours: ['minutes', 60] }, write = value => { const less = SMALLER[unit]; return less && value < 1 ? value * less[1] < 1 && unit !== 'cm' && unit !== 'hours' ? `${say(value * less[1] * (unit === 'm' ? 10 : 100), 2)} ${unit === 'm' ? 'mm' : 'cm'}` : unit === 'hours' && value * 60 < 1 ? `${say(value * 3600, 2)} seconds` : `${say(value * less[1], 2)} ${less[0]}` : `${say(value, 3)} ${unit}`; };
				return [result(`1 ${{ hours: 'hour', sheets: 'sheet' }[unit] ?? unit} is ${Time.write(first / long)}`, `Written history, the last 5,000 years, is the last ${write(back(0.005))}.`), sub('Measured back from the end, which is today'), table(['What', 'From the end', 'When'], list.map(({ name, at }) => [name, write(back(at)), at >= 1 ? `${say(at, 4)} Ma` : `${say(at * 1000)} ka`]))];
			} },

		spikes: { name: 'Golden spikes', about: 'Where each period officially starts, and how you’d know it.', fields: () => [select('spikes', 'The start of the', down(SPIKES).map(({ name }) => [name, name]), 'Cambrian')],
			answer() {
				const one = Ages.spike(typed('spikes', 'Cambrian')), i = PERIODS.findIndex(({ name }) => name === one.name);
				return [result(one.place || 'Not agreed yet', `The start of the ${one.name}, ${say(PERIODS[i].from, 6)} million years ago.`), figure({ column: { rows: down(PERIODS.slice(Math.max(0, i - 1), i + 1)), picked: one.name, label: `The base of the ${one.name}` } }), table(null, [['The mark', one.mark], ...(one.year ? [['Agreed', String(one.year)]] : []), ['Below it', PERIODS[i - 1].name]]), note('The spot stays put. The number can change, as dates get better.')];
			} },

		clocks: { name: 'Dating methods', about: 'Which ways of dating would work, for an age you expect.', fields: () => [box('clocks-at', 'About how old, million years', '0.03'), example('clocks', { 'clocks-at': '75' })],
			answer() {
				const at = number('clocks-at');
				if (at === null) return problem('Type about how old you think it is, in millions of years. 30,000 years is 0.03.');
				if (Number.isNaN(at)) return problem(UNREAD);
				if (bad(at) || !at) return problem('Use an age above 0, up to 4,567 million years.');
				const good = CLOCKS.filter(({ from, to }) => at >= from && at <= to), left = ({ half }) => { const share = 2 ** (-at / half) * 100; return share < 1e-6 ? 'None' : share > 99.99 ? 'Nearly all' : `${say(share, 3)}%`; };
				return [result(good.length ? good.map(({ name }) => name.split(' to ')[0].replace(/-\d+$/, '')).filter((name, i, all) => all.indexOf(name) === i).map((name, i) => i ? name.toLowerCase() : name).join(', ') : 'None of these', good.length ? 'These would work, on the right material.' : 'Try tree rings, yearly layers, or how long sand has been in the dark.'), table(['Clock', 'Works?', 'Old atoms left', 'Dates'], CLOCKS.map(one => [one.name, good.includes(one) ? 'Yes' : at < one.from ? 'Too young' : 'Too old', left(one), one.dates])), note('If you have a measured amount, the Geology Guide’s Dating tool turns it into an age. Mud and most sand can’t be dated straight on. Look for ash.')];
			} },

		here: { name: 'Saskatchewan', about: 'What was going on here at any age, or what a layer’s age is.', fields: () => [select('here', 'Rock', [['', 'Pick by age instead'], ...down(HERE).map(({ name }) => [name, name])], 'Prairie Evaporite', learn.showAnswer), box('here-at', 'Or type an age, million years', '100'), example('here', { here: '', 'here-at': '100' })],
			answer() {
				const picked = typed('here', 'Prairie Evaporite'), at = number('here-at');
				if (!picked) {
					if (at === null) return problem('Type an age, or pick a rock.');
					if (Number.isNaN(at)) return problem(UNREAD);
					if (bad(at)) return problem(RANGE);
				}
				const found = picked ? HERE.filter(({ name }) => name === picked) : Ages.here(at), when = picked ? found[0].from : at;
				if (!found.length) { const below = HERE.filter(({ to }) => to > at).at(-1), above = HERE.find(({ from }) => from < at); return [result('A gap', `There’s no rock here from ${Time.write(at)} ago, as far as we know.`, 'It was probably land, wearing away.'), table(null, [...(above ? [['The next rock up', `${above.name}, from about ${say(above.from)} Ma`]] : []), ...(below ? [['The next rock down', `${below.name}, to about ${say(below.to)} Ma`]] : []), ...(above && below ? [['Time missing', `About ${say(below.to - above.from, 2)} million years`]] : [])])]; }
				const i = HERE.indexOf(found[0]), near = HERE.slice(Math.max(when > 1000 ? 0 : 2, i - 2), when > 1000 ? 2 : i + 3), from = Math.max(...near.map(one => one.from)), to = Math.min(...near.map(one => one.to)), room = (from - to) * 0.05;
				return [result(found.map(({ name }) => name).join(', '), `About ${say(found[0].from)} to ${say(found[0].to)} million years ago. ${found[0].scene}`), figure({ spans: { rows: near.map(row => ({ ...row, look: found.includes(row) ? 'fill-second' : 'fill-main' })), from: from + room, to: Math.max(0, to - room) } }), ...found.map(one => table(null, [['Rock', one.rock], ['What it’s used for', one.use], ['On the chart', nameOf((one.from + one.to) / 2).rows.slice(1).map(([, name]) => name).join(', ')], ...(HERE[HERE.indexOf(one) - 1] && HERE[HERE.indexOf(one) - 1].to - one.from > 5 ? [['Missing under it', `About ${say(HERE[HERE.indexOf(one) - 1].to - one.from, 2)} million years`]] : [])])), note('Ages are rough. Few of these rocks can be dated directly, and not every one is everywhere.')];
			} },
	};

	start(TOOLS);
})();
