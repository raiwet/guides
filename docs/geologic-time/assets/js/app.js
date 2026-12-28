(function () {
	const { say, whole } = Draw, near = (value, digits = 3) => whole(Number(value.toPrecision(digits))), { EONS, ERAS, PERIODS, EPOCHS, STAGES, EVENTS, CLOCKS } = Time, { STORIES, SPIKES, HERE } = Ages;

	// The lessons, the problems and the tabs are the shared part of every guide: learn.js. ToolParts is in learn-parts.js
	const learn = Learn({ key: 'geologic-time-guide' }), { el, start, number, box, pasteBox, pills, result, problem } = learn;
	const { typed, figure, pair, note, table, select, example, unread, UNREAD } = ToolParts(learn);
	const RANGE = 'Use 0 to 4,567 million years.', down = list => [...list].reverse(), sub = text => el('h3', { textContent: text }), stretch = ({ from, to }) => `${say(from, 6)} to ${to ? `${say(to, 6)} Ma` : 'now'}`;
	const MAIN = PERIODS.slice(-13), bad = at => !(at >= 0 && at <= 4567);
	const nameOf = at => { const { eon, era, period, epoch, stage } = Time.where(at); return { big: [stage, epoch, period, era, eon].find(Boolean), rows: [['Eon', eon], ['Era', era], ['Period', period], ['Epoch', epoch ?? half(at)], ['Age', stage]].filter(([, name]) => name) }; };
	// Early, Middle and Late, for the periods whose epochs are named that way
	const HALVES = { Cretaceous: [['Late', 100.5], ['Early', 143.1]], Jurassic: [['Late', 161.5], ['Middle', 174.7], ['Early', 201.4]], Triassic: [['Late', 237], ['Middle', 247], ['Early', 251.902]], Devonian: [['Late', 382.31], ['Middle', 393.47], ['Early', 419.62]], Ordovician: [['Late', 458.2], ['Middle', 471.3], ['Early', 486.85]], Permian: [['Lopingian (Late)', 259.857], ['Guadalupian (Middle)', 274.4], ['Cisuralian (Early)', 298.9]] };
	function half(at) { const { period } = Time.where(at), found = HALVES[period]?.find(([, from]) => at <= from); return found && (found[0].includes('(') ? found[0] : `${found[0]} ${period}`); }

	// The problems are listed in the same order as the lessons
	const place = ({ lesson }) => Lessons.LIST.findIndex(({ id }) => id === lesson);
	Practice.KINDS.sort((a, b) => place(a) - place(b));

	// Pasted lines of numbers, with a name first or not. Gives back { rows: [{ name, values }] } or { wrong }: what to say about the first bad line
	function lines(id, count, looks) {
		const all = String(typed(id) ?? '').split('\n').map(line => line.trim()).filter(Boolean), rows = [];
		for (const [i, line] of all.entries()) {
			const parts = line.split(/\s*[,;\t]\s*|\s*±\s*|\s{2,}/).filter(Boolean), values = parts.map(part => Number(part.replace(/%$/, ''))), hasName = Number.isNaN(values[0]), numbers = hasName ? values.slice(1) : values;
			if (i === 0 && all.length > 1 && values.every(Number.isNaN)) continue;  // a row of headings
			if (numbers.length < count || !numbers.slice(0, count).every(Number.isFinite)) return { wrong: `Line ${i + 1} can’t be read: “${line.slice(0, 40)}”. It should look like ${looks}.` };
			rows.push({ name: hasName ? parts[0] : String(rows.length + 1), values: numbers.slice(0, count) });
		}
		return { rows };
	}
	// An age with as many decimals as its ± can back up
	const fits = (at, plus) => say(Number(at.toFixed(Math.min(6, Math.max(0, 1 - Math.floor(Math.log10(plus || 0.1)))))), 9);
	const million = at => `${near(at, at >= 1000 ? 4 : 3)} Ma`, DATED = 'Z1, 75.31, 0.12\nZ2, 75.24, 0.10\nZ3, 75.28, 0.15\nZ4, 75.19, 0.11\nZ5, 75.62, 0.12\nZ6, 75.26, 0.09', SANDS = '1801, 22\n1806, 25\n1811, 20\n1822, 18\n1842, 24\n1851, 21\n1855, 19\n1863, 26\n1870, 22\n1902, 30\n2310, 28\n2555, 24\n2581, 30\n2702, 27', CRYSTALS = 'G1, 5.030, 0.3228\nG2, 4.678, 0.3008\nG3, 4.064, 0.2627\nG4, 3.153, 0.2058', ROCKS = 'feldspar, 0.42, 0.7159\nwhole rock, 1.61, 0.7473\nmuscovite, 3.10, 0.7859\nbiotite, 4.62, 0.8261', LEVELS = 'Upper ash, 148, 75.9, 0.1\nMiddle ash, 86, 76.7, 0.15\nLower ash, 12, 78.2, 0.12';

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

		compare: { name: 'Compare two ages', about: 'How far apart, what came between, and whether they could be the same.', fields: () => [pair(box('compare-one', 'First, million years', '66.05'), box('compare-plus', '± (if you have it)', '0.1')), pair(box('compare-two', 'Second, million years', '65.6'), box('compare-more', '± (if you have it)', '0.1')), example('compare', { 'compare-one': '66.05', 'compare-plus': '0.1', 'compare-two': '65.9', 'compare-more': '0.2' })],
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

		chart: { name: 'Time scale', about: 'Every period and stage, with its ages and its story.', fields: () => [select('chart', 'Show', [['eons', 'The eons'], ['eras', 'The eras'], ['all', 'The periods'], ...down(PERIODS).map(({ name }) => [name, name])], 'all'), pills('chart-as', 'Draw them', [['', 'All the same height'], ['scale', 'To scale']])],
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

		unit: { name: 'Look up a name', about: 'Any eon, era, period, epoch or stage, old name or local name, and its ages.', fields: () => [box('unit', 'Name', 'Albian, Eocene, Helikian…', 'search'), example('unit', { unit: 'Albian' })],
			answer() {
				const look = String(typed('unit') ?? '').trim().toLowerCase().replace(/^(early|middle|late|lower|upper)\s+/, '');
				if (look.length < 2) return problem('Type a name, or the start of one. “Early” and “Upper” can be left off.');
				const LEVELS = [['Eon', EONS], ['Era', ERAS], ['Period', PERIODS], ['Epoch', EPOCHS], ['Stage', STAGES]], found = LEVELS.flatMap(([kind, list]) => list.filter(({ name }) => name.toLowerCase().startsWith(look)).map(one => ({ ...one, kind }))), old = Ages.LOCAL.filter(({ name }) => name.toLowerCase().startsWith(look)), first = found[0];
				if (!first && !old.length) return problem('No name here starts like that. Check the spelling, or try just the first few letters.');
				const inside = one => { const { eon, era, period, epoch } = Time.where((one.from + one.to) / 2); return [epoch, period, era, eon].filter(name => name && name !== one.name && !(one.kind === 'Period' && name === epoch) && !(one.kind === 'Era' && [epoch, period].includes(name)) && !(one.kind === 'Eon')).join(', '); };
				return [...(first ? [result(first.name, `${first.kind}${inside(first) ? ` in the ${inside(first)}` : ''}.`, `${stretch(first)}. It lasted ${say(first.from - first.to, 3)} million years.`)] : [result(old[0].name, `${old[0].means}.`)]), ...(first && first.kind !== 'Eon' && first.kind !== 'Era' ? [figure({ zoom: { at: Math.min(4560, (first.from + first.to) / 2) } })] : []), ...(found.length > 1 ? [table(['Name', 'Kind', 'Ages'], found.slice(0, 14).map(one => [one.name, one.kind, stretch(one)]))] : []), ...(first ? (rocks => rocks.length ? [sub('In Saskatchewan'), table(null, rocks.map(({ name, rock }) => [name, rock]))] : [])(HERE.filter(({ from, to }) => from > first.to && to < first.from).slice(0, 12)) : []), ...(old.length ? [sub('Old and local names'), table(null, old.map(({ name, means, where }) => [name, `${means}. ${where}.`]))] : []), note('Ages: International Commission on Stratigraphy, 2026/06.')];
			} },

		concordia: { name: 'Uranium–lead', about: 'Ages from two ratios, how well they agree, and a line through several grains.', fields: () => [pasteBox('concordia', 'Grain, ²⁰⁷Pb/²³⁵U, ²⁰⁶Pb/²³⁸U, one a line', CRYSTALS, 5), example('concordia', { concordia: CRYSTALS })],
			answer() {
				if (!String(typed('concordia') ?? '').trim()) return problem('Type or paste the two ratios for each grain. A name in front is fine.');
				const { rows, wrong } = lines('concordia', 2, 'G1, 5.030, 0.3228');
				if (wrong) return problem(wrong);
				if (rows.some(({ values: [fast, slow] }) => !(fast > 0 && slow > 0))) return problem('Both ratios have to be above zero.');
				if (rows.some(({ values: [fast, slow] }) => slow > 1.04 || fast > 90)) return problem('That’s older than the Earth. ²⁰⁷Pb/²³⁵U comes first, then ²⁰⁶Pb/²³⁸U, and the second is nearly always under 0.7.');
				const grains = rows.map(({ name, values: [fast, slow] }) => ({ name, fast, slow, ...Sums.crystal({ fast, slow }) })), best = grains[0], isOld = best.three > 1000, points = grains.map(({ fast, slow }) => [fast, slow]), spread = Math.max(...points.map(([x]) => x)) / Math.min(...points.map(([x]) => x)), hasLine = grains.length > 2 && spread > 1.05, line = hasLine ? Sums.fit(points) : null, cross = line ? Sums.crossings(line) : [];
				const agree = off => Math.abs(off) <= 5 ? 'agree' : Math.abs(off) <= 10 ? 'nearly agree' : 'don’t agree', top = cross.at(-1), low = cross.length > 1 ? cross[0] : null;
				return [hasLine && cross.length ? result(`Formed about ${million(top)}`, low !== null ? `The line meets the curve again at about ${million(low)}, when lead was likely lost.` : 'The line meets the curve only once.', `It fits with an R² of ${say(line.good, 4)}.`) : result(`${million(isOld ? best.three : best.one)}`, `${grains.length > 1 ? `Grain ${best.name}. ` : ''}Its two clocks ${agree(best.off)}: ${say(Math.abs(best.off), 2)}% ${best.off < 0 ? 'the wrong way (reverse discordant)' : 'discordant'}.`, isOld ? 'Over 1,000 million years, ²⁰⁷Pb/²⁰⁶Pb is usually the age to use.' : 'Under 1,000 million years, ²⁰⁶Pb/²³⁸U is usually the age to use.'),
					figure({ concordia: { points: grains, line: cross.length > 1 ? [top, low] : null } }), table(['Grain', '206/238', '207/235', '207/206', 'Off'], grains.slice(0, 40).map(({ name, one, two, three, off }) => [name, near(one, 4), near(two, 4), three ? near(three, 4) : '–', `${say(off, 2)}%`])), note('Ages in millions of years. The ratios should already be corrected for ordinary lead. The line counts every grain alike, and gives no ±, so use a proper program (IsoplotR is free) for anything you publish.')];
			} },

		isochron: { name: 'Isochron', about: 'An age from the slope of a line through several samples.', fields: () => [select('isochron-kind', 'Method', Sums.ISOCHRONS.map(({ id, name }) => [id, name]), 'rubidium'), pasteBox('isochron', 'Sample, old kind, new kind, one a line', ROCKS, 5), example('isochron', { 'isochron-kind': 'rubidium', isochron: ROCKS })],
			answer() {
				const kind = Sums.ISOCHRONS.find(({ id }) => id === typed('isochron-kind', 'rubidium'));
				if (!String(typed('isochron') ?? '').trim()) return problem(`Type or paste ${kind.across} and then ${kind.up} for each sample.`);
				const { rows, wrong } = lines('isochron', 2, 'biotite, 4.62, 0.8279');
				if (wrong) return problem(wrong);
				if (rows.length < 3) return problem('Three samples or more, please. Two points always make a perfect line.');
				const points = rows.map(({ values }) => values), line = Sums.fit(points);
				if (!(line.wide > 0)) return problem('They all have the same amount of the old kind, so there’s no slope to read.');
				if (!(line.slope > 0)) return problem('The line goes down, so it can’t be an age. Check which column is which.');
				const at = Sums.fromSlope(kind.id, line.slope), plus = (Sums.fromSlope(kind.id, line.slope + 2 * line.error) - Sums.fromSlope(kind.id, Math.max(1e-9, line.slope - 2 * line.error))) / 2;
				if (at > 4600) return problem('That comes out older than the Earth. Check the columns, and that the method is right.');
				const wide = Math.max(...points.map(([x]) => x)) * 1.08, ys = points.map(([, y]) => y), room = (Math.max(...ys) - Math.min(...ys, line.start)) * 0.1, far = [Math.min(...ys, line.start) - room, Math.max(...ys, line.start + line.slope * wide) + room];
				return [result(`${near(at)} ± ${near(plus, 2)} Ma`, `The slope is ${say(line.slope, 4)}. It started at ${say(line.start, 5)}.`, line.good > 0.995 ? 'The points fit a line well.' : line.good > 0.95 ? 'The points only roughly fit a line.' : 'The points don’t fit a line. This likely isn’t an age.'), figure({ graph: { label: 'Isochron', x: { from: 0, to: wide, name: kind.across }, y: { from: far[0], to: far[1], name: kind.up }, lines: [{ points: [[0, line.start], [wide, line.start + line.slope * wide]] }], dots: points.map(([x, y]) => ({ x, y })) } }), note('Every point counts alike, and the ± comes only from how well they fit, at two standard errors. A line can also come from mixing two rocks, so be sure that the samples formed together.')];
			} },

		average: { name: 'Weighted mean', about: 'Several dates into one, and whether they belong together.', fields: () => [pasteBox('average', 'Name, age, ± (2σ), one a line', DATED, 6), example('average', { average: DATED })],
			answer() {
				if (!String(typed('average') ?? '').trim()) return problem('Type or paste each age and its ±. The ± should be two standard deviations.');
				const { rows, wrong } = lines('average', 2, '75.31, 0.12');
				if (wrong) return problem(wrong);
				if (rows.length < 2) return problem('Two dates or more, please.');
				if (rows.some(({ values: [at, plus] }) => !(at > 0 && plus > 0))) return problem('Ages and their ± have to be above zero.');
				const dates = rows.map(({ name, values: [at, plus] }) => ({ name, at, plus })), made = Sums.average(dates), worst = [...dates].sort((a, b) => Math.abs(b.at - made.at) / b.plus - Math.abs(a.at - made.at) / a.plus)[0], rest = dates.filter(one => one !== worst), again = rest.length > 1 ? Sums.average(rest) : null, list = dates.slice(0, 14), room = Math.max(...list.map(({ plus }) => plus)) * 0.3;
				return [result(`${fits(made.at, made.plus)} ± ${say(made.plus, 2)} Ma`, `From ${dates.length} dates. MSWD ${say(made.spread, 2)}.`, made.isScattered ? `They scatter more than they should: up to about ${say(made.most, 2)} would be fine. Don’t use this average as it is.` : made.spread < 0.3 ? 'They agree better than chance allows. The ± may be too generous.' : 'They could well all be one age.'), figure({ dates: { rows: list.map(one => ({ ...one, look: one === worst && made.isScattered ? 'fill-second' : 'fill-main' })), from: Math.max(...list.map(({ at, plus }) => at + plus)) + room, to: Math.max(0, Math.min(...list.map(({ at, plus }) => at - plus)) - room) } }), ...(made.isScattered && again ? [note(`${worst.name} is farthest off. Without it: ${fits(again.at, again.plus)} ± ${say(again.plus, 2)}, MSWD ${say(again.spread, 2)}. Leave a date out only for a reason, such as an old core or lost lead, not just to get a nicer number.`)] : []), note('Dates with a smaller ± count for more. This covers chance only. It leaves out what’s shared by all of them, such as the lab’s standards or the half-life.')];
			} },

		grains: { name: 'Detrital zircon', about: 'The oldest a sandstone can be, from the ages of its grains.', fields: () => [pasteBox('grains', 'Age, ± (2σ), one grain a line', SANDS, 7), example('grains', { grains: SANDS })],
			answer() {
				if (!String(typed('grains') ?? '').trim()) return problem('Type or paste each grain’s age and its ±, in millions of years.');
				const { rows, wrong } = lines('grains', 2, '1796, 22');
				if (wrong) return problem(wrong);
				if (rows.length < 3) return problem('Three grains or more, please. A hundred or so is usual.');
				if (rows.some(({ values: [at, plus] }) => !(at > 0 && at <= 4567 && plus > 0))) return problem('Ages have to be above 0 and up to 4,567, and each ± above zero.');
				const dates = rows.map(({ values: [at, plus] }) => ({ at, plus })), { youngest, group, cluster } = Sums.grains(dates), top = Math.max(...dates.map(({ at }) => at)), low = youngest.at, room = Math.max((top - low) * 0.12, top * 0.03), wide = Math.max((top - low) / 45, top * 0.006), from = Math.max(0, low - room), to = top + room, points = Sums.curve(dates, from, to, wide), high = Math.max(...points.map(([, y]) => y)) * 1.1;
				return [cluster ? result(`No older than about ${near(cluster.at, 4)} Ma`, `The youngest ${group.length} grains that overlap average ${near(cluster.at, 4)} ± ${say(cluster.plus, 2)}.`, `That’s ${nameOf(cluster.at).big}. The bed is that age or younger.`) : result(`No older than about ${near(youngest.at, 4)} Ma`, 'Only one or two grains say so, and no three overlap. Date more.'), figure({ graph: { label: `Ages of ${dates.length} grains`, x: { from, to, name: 'million years' }, y: { from: 0, to: high, name: 'how many', ticks: [] }, areas: [{ points: [[from, 0], ...points, [to, 0]], look: 'fill-soft' }], lines: [{ points }], marks: cluster ? [{ x: cluster.at }] : [] } }), table(null, [['Youngest single grain', `${near(youngest.at, 4)} ± ${say(youngest.plus, 2)} Ma`], ...(cluster ? [['Youngest group', `${group.length} grains, MSWD ${say(cluster.spread, 2)}`]] : []), ['Grains', String(dates.length)], ['Oldest', `${near(top, 4)} Ma`]]), note('A bed can be far younger than its youngest grain, unless a volcano was near. Leave out grains more than about 10% discordant first. The group rule is Dickinson and Gehrels’ (2009): three or more that overlap at two standard deviations.')];
			} },

		carbon: { name: 'Carbon-14', about: 'An age from what’s left, and what fresh carbon would do to it.', fields: () => [pair(box('carbon-left', 'Carbon-14 left, % of modern', '12.5'), box('carbon-age', 'Or an age, years', '')), box('carbon-fresh', 'Fresh carbon in the sample, % (if you suspect some)', '1'), example('carbon', { 'carbon-left': '1.5', 'carbon-age': '', 'carbon-fresh': '0.5' })],
			answer() {
				const ids = ['carbon-left', 'carbon-age', 'carbon-fresh'], [left, age, fresh] = ids.map(number);
				if (unread(ids)) return problem(UNREAD);
				if ((left === null) === (age === null)) return problem('Type what’s left, or an age. Just one of them.');
				if ((left !== null && !(left > 0 && left <= 100)) || (age !== null && !(age >= 0 && age <= 80000)) || (fresh !== null && !(fresh >= 0 && fresh < 100))) return problem('Use 0 to 100% for what’s left, up to 80,000 years, and fresh carbon from 0 to under 100%.');
				const share = left !== null ? left / 100 : Sums.carbonLeft(age), years = Sums.carbonAge(share), real = fresh ? (share - fresh / 100) / (1 - fresh / 100) : null, isOver = years > 50000;
				return [result(left !== null ? isOver ? 'Over 50,000 years' : `${near(years)} years BP` : `${say(share * 100, 3)}% left`, isOver ? 'Too old for this method. Treat it as a minimum.' : 'A raw carbon-14 age, before correcting it.', real !== null && fresh > 0 ? real > 0 ? `If ${say(fresh)}% of its carbon is fresh, it’s really about ${near(Sums.carbonAge(real))} years.` : `If ${say(fresh)}% of its carbon is fresh, that explains all of what’s left. It could be any age.` : ''), figure({ graph: { label: 'Carbon-14 left, by age', x: { from: 0, to: 60, name: 'thousands of years' }, y: { from: 0, to: 100, name: '% left' }, lines: [{ points: Array.from({ length: 121 }, (_, i) => [i / 2, Sums.carbonLeft(i * 500) * 100]) }], dots: years <= 60000 ? [{ x: years / 1000, y: share * 100 }] : [] } }), table(null, [['1% fresh carbon would make this look', `${near(years - Sums.mixedCarbon(years, 0.01), 2)} years too young`], ['Half-life used', '5,568 years, as labs agreed to']]), note('Raw ages use an old half-life on purpose, so that all of them match. Calibration fixes it: use CALIB or OxCal, both free, and give the result as cal BP. It can shift an age by thousands of years. Shells and bone need more care than wood.')];
			} },

		depth: { name: 'Age model', about: 'How old a level is, between beds that have dates.', fields: () => [pills('depth-as', 'Measured', [['', 'Up from a base'], ['down', 'Down a well']]), pasteBox('depth', 'Name, metres, age, ±, one a line', LEVELS, 4), box('depth-at', 'Level you want, metres', '100'), example('depth', { 'depth-as': '', depth: LEVELS, 'depth-at': '100' })],
			answer() {
				if (!String(typed('depth') ?? '').trim()) return problem('Type or paste two dated levels or more: metres, age and ±.');
				const { rows, wrong } = lines('depth', 3, 'Lower ash, 12, 78.2, 0.12'), at = number('depth-at');
				if (wrong) return problem(wrong);
				if (unread(['depth-at'])) return problem(UNREAD);
				if (rows.length < 2) return problem('Two dated levels or more, please.');
				if (at === null) return problem('Type the level you want an age for.');
				const way = typed('depth-as') === 'down' ? -1 : 1, want = at * way, levels = rows.map(({ name, values: [height, at, plus] }) => ({ name, height: height * way, at, plus }));
				if (levels.some(one => !(one.at >= 0 && one.plus >= 0))) return problem('Ages and their ± can’t be below zero.');
				if (new Set(levels.map(({ height }) => height)).size < levels.length) return problem('Two levels are at the same place. Average them first.');
				const made = Sums.between(levels, want), ages = [...levels.map(one => one.at), made.at], heights = [...levels.map(one => one.height), want], sorted = [...levels].sort((a, b) => a.height - b.height), pad = list => { const room = (Math.max(...list) - Math.min(...list)) * 0.08 || 1; return [Math.min(...list) - room, Math.max(...list) + room]; }, [ax, bx] = pad(ages), [ay, by] = pad(heights);
				if (made.at < 0) return problem('That’s far above your top date, and the line runs past today. Add a date nearer to it.');
				return [result(`${fits(made.at, made.plus)} ± ${say(made.plus, 2)} Ma`, `${made.isInside ? `Between ${made.low.name} and ${made.high.name}` : 'Outside your dates, so it’s a stretch'}. ${nameOf(made.at).big}.`, made.rate > 0 ? `About ${near(made.rate)} m built up each million years there.` : ''), ...(made.isFlipped ? problem('Some higher levels are older than lower ones. Check for a fault, a flipped bed, a slump or a bad date before you trust this.') : []), figure({ graph: { label: 'Height against age', x: { from: bx, to: ax, name: 'Ma, younger →' }, y: { from: ay, to: by, name: way < 0 ? 'metres (below 0 is down)' : 'metres' }, lines: [{ points: sorted.map(one => [one.at, one.height]) }], dots: [...sorted.map(one => ({ x: one.at, y: one.height, look: 'fill-main' })), { x: made.at, y: want }] } }), table(['Between', 'm each million years'], sorted.slice(1).map((one, i) => [`${sorted[i].name} and ${one.name}`, sorted[i].at > one.at ? near((one.height - sorted[i].height) / (sorted[i].at - one.at)) : '–'])), note('The ± comes only from the dates. It leaves out the bigger doubt: that mud didn’t build up steadily, or that a gap is hiding in between.')];
			} },

		polarity: { name: 'Magnetic polarity', about: 'Which way a compass pointed at any age, and that stretch’s name.', fields: () => [box('polarity', 'Million years ago', '1.02'), example('polarity', { polarity: '1.02' })],
			answer() {
				const at = number('polarity');
				if (at === null) return problem('Type an age in millions of years.');
				if (Number.isNaN(at)) return problem(UNREAD);
				if (bad(at)) return problem(RANGE);
				const { big, short, still } = Sums.chron(at), one = short ?? big ?? still;
				if (!one) return [result('Not listed here', at < 6 ? 'It’s just past the end of the Gilbert, which began 5.235 million years ago.' : 'The field was flipping back and forth. It takes the full scale, and a good date, to say which way it pointed.'), table(['Long stretches with no flips', 'Ages', 'Pointed'], Sums.STILL.map(({ name, from, to, isNormal }) => [name, `${say(from)} to ${say(to)} Ma`, isNormal ? 'North' : 'South'])), note('The names here cover the last 5.2 million years. For older rock, use the scale in The Geologic Time Scale 2020.')];
				return [result(one.isNormal ? 'Normal, as it is now' : 'Flipped', `${short ? `The ${short.name}, a short stretch inside the ${big.name}` : still ? `The ${still.name}` : `The ${big.name}`}.`, `${say(one.from, 4)} to ${one.to ? `${say(one.to, 4)} Ma` : 'now'}, or ${say(one.from - one.to, 2)} million years.`), ...(at <= 6 ? [figure({ magnet: { at } })] : []), ...(big ? [table(['Name', 'Ages, Ma', 'Pointed'], [...Sums.CHRONS.map(one => ({ ...one, isBig: true })), ...Sums.SHORT].sort((a, b) => a.to - b.to || (a.isBig ? -1 : 1)).map(({ name, from, to, isNormal, isBig }) => [isBig ? name : `– ${name}`, `${say(from, 4)} to ${to ? say(to, 4) : 'now'}`, isNormal ? 'North' : 'South']))] : []), note('Ages: The Geologic Time Scale 2012. Within about 0.01 million years of an edge, don’t be sure. Short stretches of a few thousand years are left out.')];
			} },

		cases: Places.tool({ el, box, result, problem, typed, select }),

		terms: { name: 'Glossary', about: 'Terms used for time, dating and the chart, with a note on each.', fields: () => [box('terms-find', 'Look for', 'isochron, chron, varve…', 'search'), select('terms-group', 'Or pick a subject', [...Facts.GROUPS.map(name => [name, name]), ['all', 'All of them']])],
			answer() {
				const look = String(typed('terms-find') ?? '').trim().toLowerCase(), group = typed('terms-group') || Facts.GROUPS[0], has = one => one.name.toLowerCase().includes(look), all = Facts.TERMS.filter(one => look ? `${one.name} ${one.means} ${one.note}`.toLowerCase().includes(look) : group === 'all' || one.group === group).sort((a, b) => (look ? has(b) - has(a) : 0) || a.name.localeCompare(b.name)), end = words => /[.?!]$/.test(words) ? words : `${words}.`;
				if (!all.length) return problem('No term here matches that. Try part of it, or pick a subject.');
				return [el('div', { className: 'candidates' }, ...all.map(({ name, means, note: more }) => el('div', { className: 'found-item' }, el('h3', { textContent: name }), el('p', { textContent: end(means) }), el('p', { className: 'muted', textContent: more }))))];
			} },
	};

	start(TOOLS);
})();
