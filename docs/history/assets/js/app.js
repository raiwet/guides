(function () {
	const { say, whole } = Draw, { EVENTS, SPANS, CROWDS, plain, readYear, century, line, dayNumber, fromNumber, weekday, HALF, age } = Past;

	// The lessons, the problems and the tabs are the shared part of every guide: learn.js. ToolParts is in learn-parts.js
	const learn = Learn({ key: 'history-guide' }), { el, start, number, box, pills, result, problem } = learn;
	const { typed, figure, pair, note, table, select, example, unread, UNREAD } = ToolParts(learn);
	const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'], HOW = 'Type a year like 1066 or 44 BCE.', thisYear = new Date().getFullYear();
	const months = id => select(id, 'Month', MONTHS.map((name, i) => [String(i + 1), name]), '7'), written = ({ year, month, day }) => `${MONTHS[month - 1]} ${day}, ${plain(year < 1 ? year - 1 : year)}`;
	const isLeap = (year, isJulian) => year % 4 === 0 && (isJulian || year % 100 !== 0 || year % 400 === 0), longest = (year, month, isJulian) => month === 2 ? (isLeap(year, isJulian) ? 29 : 28) : [4, 6, 9, 11].includes(month) ? 30 : 31;

	const TOOLS = {
		between: { name: 'Years', about: 'How long between two years, before or after year 1.', fields: () => [pair(box('between-one', 'From', '44 BCE', 'text'), box('between-two', 'To (or leave empty for now)', '1066', 'text')), note(HOW), example('between', { 'between-one': '753 BCE', 'between-two': '476' })],
			answer() {
				if (!String(typed('between-one')).trim()) return problem(HOW);
				const one = readYear(typed('between-one')), two = String(typed('between-two')).trim() ? readYear(typed('between-two')) : thisYear;
				if (one === null || two === null) return problem(`I can’t read the ${one === null ? 'first' : 'second'} one. ${HOW} There’s no year 0.`);
				const far = Past.between(one, two), [early, late] = one < two ? [one, two] : [two, one], within = EVENTS.filter(({ at }) => at > early && at < late), step = Math.ceil(within.length / 12);
				return [result(`${whole(far)} year${far === 1 ? '' : 's'}`, `From ${plain(early)}, in the ${century(early)}, to ${plain(late)}, in the ${century(late)}.`, early < 0 && late > 0 ? 'That allows for there being no year 0.' : ''), table(null, [['Lifetimes of 80 years', say(far / 80, 2)], ['Generations of 27 years', say(far / 27, 2)], ['Of the time since writing began', `${say(far / 5300 * 100, 2)}%`]]), ...(within.length ? [el('h3', { textContent: 'In between' }), figure({ timeline: { events: [{ at: early, name: 'from here', picked: true }, ...within.filter((_, i) => i % step === 0), { at: late, name: 'to here', picked: true }] } })] : [])];
			} },

		around: { name: 'At the same time', about: 'What was going on around any year, all over the world.', fields: () => [box('around-when', 'Year', '1324', 'text'), pills('around-wide', 'Look', [['50', '50 years either way'], ['150', '150 years'], ['500', '500 years']]), note(HOW), example('around', { 'around-when': '1500', 'around-wide': '50' })],
			answer() {
				if (!String(typed('around-when')).trim()) return problem(HOW);
				const at = readYear(typed('around-when')), wide = Number(typed('around-wide', '50'));
				if (at === null) return problem(`I can’t read that. ${HOW} There’s no year 0.`);
				if (at > thisYear) return problem('That hasn’t happened yet.');
				if (at < -12000) return problem('That’s before anything in this list. Try 9500 BCE or later.');
				const near = EVENTS.filter(one => Math.abs(line(one.at) - line(at)) <= wide).sort((a, b) => Math.abs(line(a.at) - line(at)) - Math.abs(line(b.at) - line(at))).slice(0, 14), here = SPANS.filter(({ at: from, to }) => from <= at && to >= at);
				return [result(plain(at), `The ${century(at)}${at < thisYear ? `, ${whole(Past.between(at, thisYear))} years ago` : ''}.`, here.length ? `Around then: ${here.map(({ name }) => name).join(', ')}.` : ''), ...(near.length ? [figure({ timeline: { events: [...near.map(one => ({ at: one.at, name: one.name, picked: one.at === at })), ...(near.some(one => one.at === at) ? [] : [{ at, name: 'your year', picked: true }])] } }), table(['Year', 'What', 'Where'], [...near].sort((a, b) => a.at - b.at).map(one => [plain(one.at), one.name, one.where]))] : [el('p', { textContent: 'Nothing in the list that close. Look wider.' })]), ...(here.length ? [el('h3', { textContent: 'Who was around' }), figure({ spans: { spans: here.map(one => ({ ...one })), mark: at } })] : []), note(`It’s a list of ${EVENTS.length} events and ${SPANS.length} empires, so plenty is missing. Older dates are rounded.`)];
			} },

		day: { name: 'Dates', about: 'The day of the week for any date, and old calendar to new.', fields: () => [pair(box('day-year', 'Year', '1867', 'text'), months('day-month')), box('day-day', 'Day', '1'), pills('day-style', 'Calendar', [['new', 'Today’s (Gregorian)'], ['old', 'Old (Julian)']]), example('day', { 'day-year': '1917', 'day-month': '10', 'day-day': '25', 'day-style': 'old' })],
			answer() {
				if (!String(typed('day-year')).trim() || number('day-day') === null) return problem('Type a year and a day.');
				const at = readYear(typed('day-year')), month = Number(typed('day-month', '7')), day = number('day-day'), isOld = typed('day-style') === 'old';
				if (at === null) return problem(`I can’t read the year. ${HOW}`);
				if (at < -4700 || at > 9999) return problem('Use a year from 4700 BCE to 9999.');
				const real = line(at);
				if (!(Number.isInteger(day) && day >= 1 && day <= longest(real, month, isOld))) return problem(`${MONTHS[month - 1]} didn’t have that day.`);
				const count = dayNumber(real, month, day, isOld), other = fromNumber(count, !isOld), now = new Date(), today = dayNumber(now.getFullYear(), now.getMonth() + 1, now.getDate(), false), gap = today - count, off = dayNumber(real, month, day, true) - dayNumber(real, month, day, false);
				return [result(weekday(count), written({ year: real, month, day }), gap > 0 ? `${whole(gap)} days ago.` : gap < 0 ? `In ${whole(-gap)} days.` : 'That’s today.'), table(null, [[isOld ? 'In today’s calendar' : 'In the old calendar', written(other)], ['The two are apart by', `${Math.abs(off)} day${Math.abs(off) === 1 ? '' : 's'}`]]), note(isOld ? 'Use the old one for dates before October 1582, and for British ones before September 1752 or Russian ones before February 1918.' : count < 2299161 ? 'Nobody used today’s calendar yet. A date in a book from then is almost surely in the old one.' : 'Some countries were still on the old calendar long after this. Britain changed in 1752, and Russia in 1918.')];
			} },

		carbon: { name: 'Radiocarbon', about: 'An age from the carbon-14 that’s left, or how much is left after a while.', fields: () => [pills('carbon-from', 'You know', [['share', 'How much is left'], ['lab', 'A lab’s age (BP)'], ['age', 'How old it is']], () => learn.showTool('carbon')), ...({ lab: () => [pair(box('carbon-lab', 'Age, years BP', '3340'), box('carbon-error', 'Plus or minus', '30'))], age: () => [box('carbon-age', 'Years since it died', '3300')] }[typed('carbon-from', 'share')] ?? (() => [box('carbon-share', 'Carbon-14 left, %', '67')]))(), example('carbon', { 'carbon-from': 'share', 'carbon-share': '67' })],
			answer() {
				const from = typed('carbon-from', 'share'), graph = (years, share) => figure({ graph: { label: 'Carbon-14 left over time', x: { from: 0, to: Math.max(12000, years * 1.4), name: 'years' }, y: { from: 0, to: 100, name: '% left' }, lines: [{ points: Array.from({ length: 101 }, (_, i) => { const at = Math.max(12000, years * 1.4) * i / 100; return [at, Past.left(at) * 100]; }) }], dots: [{ x: years, y: share }] } });
				if (from === 'lab') { const bp = number('carbon-lab'), error = number('carbon-error') ?? 0; if (unread(['carbon-lab', 'carbon-error'])) return problem(UNREAD); if (bp === null) return problem('Type the age the lab gave, in years BP.'); if (!(bp >= 0 && bp <= 60000 && error >= 0)) return problem('Use an age from 0 to 60,000 years.'); const at = 1950 - bp, better = bp * HALF / 5568; return [result(`Roughly ${at > 0 ? Math.round(at) : plain(Math.round(at) - 1)}, before correcting`, `BP means before 1950. ${error ? `Give or take ${whole(error)}, two times in three. Double that for 19 in 20.` : ''}`, `Labs use an old half-life of 5,568 years by agreement. With 5,730, it’s about ${whole(better)} years.`), note('This still has to be calibrated, since the air’s carbon-14 has gone up and down. That can move a date by centuries: at 10,000 BP, by about 1,500 years. Use OxCal or CALIB, with the latest IntCal curve.')]; }
				if (from === 'age') { const years = number('carbon-age'); if (unread(['carbon-age'])) return problem(UNREAD); if (years === null) return problem('Type how many years since it died.'); if (!(years >= 0 && years <= 1e6)) return problem('Use from 0 to a million years.'); const share = Past.left(years) * 100; return [result(share < 1e-6 ? 'Nothing left to measure' : `${say(share)}% left`, `That’s ${say(years / HALF, 2)} half-lives.`, years > 50000 ? 'It’s too old for radiocarbon. Labs stop at about 50,000 years.' : ''), ...(years <= 100000 ? [graph(years, share)] : [])]; }
				const share = number('carbon-share');
				if (unread(['carbon-share'])) return problem(UNREAD); if (share === null) return problem('Type what percent of the carbon-14 is left.'); if (!(share > 0 && share <= 100)) return problem('It has to be above 0%, and up to 100%.');
				const years = age(share / 100);
				return [result(`About ${whole(Math.round(years / 10) * 10)} years`, `Half is gone every 5,730 years, so that’s ${say(years / HALF, 2)} half-lives.`, years > 50000 ? 'That’s past what labs can measure, so don’t trust it.' : ''), graph(years, share), note('A real date needs correcting too, since the air hasn’t always had the same amount of carbon-14.')];
			} },

		crowds: { name: 'People', about: 'About how many people were alive in any year.', fields: () => [box('crowds-when', 'Year', '1500', 'text'), note(HOW), example('crowds', { 'crowds-when': '1066' })],
			answer() {
				if (!String(typed('crowds-when')).trim()) return problem(HOW);
				const at = readYear(typed('crowds-when'));
				if (at === null) return problem(`I can’t read that. ${HOW} There’s no year 0.`);
				if (at < -10000 || at > 2022) return problem('Use a year from 10,000 BCE to 2022.');
				const i = Math.max(1, CROWDS.findIndex(([year]) => year >= at)), [[a, low], [b, high]] = [CROWDS[i - 1], CROWDS[i]], many = low * (high / low) ** ((at - a) / (b - a)), say2 = millions => millions >= 1000 ? `${say(millions / 1000, 2)} billion` : `${say(millions, 2)} million`, from = at < 1500 ? -3000 : 1500;
				return [result(`About ${say2(many)}`, `For every 100 people alive in 2022, there ${Math.round(many / 80) === 1 ? 'was' : 'were'} ${many / 80 < 1 ? 'fewer than one' : `about ${say(many / 80, 2)}`}.`), figure({ graph: { label: 'People in the world', x: { from: Math.min(from, at), to: 2022, name: 'year', ticks: (from === 1500 ? [1500, 1700, 1900] : [-3000, -1000, 1, 1000, 2000]).map(year => [year, year < 0 ? `${-year} BCE` : String(year)]) }, y: { from: 0, to: 8.5, name: 'billions' }, lines: [{ points: CROWDS.filter(([year]) => year >= from).map(([year, millions]) => [year, millions / 1000]) }], dots: [{ x: at, y: many / 1000 }] } }), note(at < 1800 ? 'Before about 1800, this is an educated guess. Good historians differ by a third or more.' : 'From national counts and UN estimates, rounded.')];
			} },
	};

	start(TOOLS);
})();
