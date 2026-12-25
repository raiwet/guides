(function () {
	const { say, whole } = Draw;

	// The lessons, the problems and the tabs are the shared part of every guide: learn.js. ToolParts is in learn-parts.js
	const learn = Learn({ key: 'statistics-guide' }), { el, start, number, box, pasteBox, pills, result, problem, showTool } = learn;
	const { typed, figure, pair, trio, note, table, select, example, unread, UNREAD } = ToolParts(learn);
	const signedBox = (id, name, place) => box(id, name, place, 'text');  // an iPhone's number pad has no minus sign
	const sub = text => el('h3', { textContent: text }), percent = (value, digits = 3) => `${say(value * 100, digits)}%`, chance = p => p < 0.0001 ? 'under 0.0001' : say(p, 2), span = (low, high) => `${say(low, 4)} to ${say(high, 4)}`, unclear = bad => problem(`“${bad[0].slice(0, 20)}” can’t be read as a number.`), MOST = 5000;
	// Rows of numbers, as pasted from a spreadsheet: { rows, bad }. A first row that's all words is skipped as headings
	function readRows(text) { const lines = String(text ?? '').split(/\n/).map(line => line.trim()).filter(Boolean); if (lines.length && Sums.read(lines[0]).values.length === 0) lines.shift(); const read = lines.map(Sums.read); return { rows: read.map(({ values }) => values), bad: read.flatMap(({ bad }) => bad) }; }
	const strong = p => p < 0.001 ? 'Very strong evidence' : p < 0.01 ? 'Strong evidence' : p < 0.05 ? 'Some evidence' : p < 0.2 ? 'Weak evidence' : 'No real evidence';

	const TOOLS = {
		list: { name: 'Summary statistics', about: 'Paste some numbers. Get the middle, the spread, and how sure the average is.', fields: () => [pasteBox('list', 'Your numbers', '1.2, 0.8, 3.4, …', 5), example('list', { list: '0.4, 0.6, 0.7, 0.9, 1.1, 1.2, 1.3, 1.6, 1.9, 2.2, 2.8, 3.1, 4.5, 7.2, 12.6' })],
			answer() {
				const { values, bad } = Sums.read(typed('list'));
				if (bad.length) return unclear(bad);
				if (values.length < 2) return problem('Type or paste at least 2 numbers, with commas, spaces or new lines between them.');
				if (values.length > MOST) return problem(`That’s ${whole(values.length)} numbers. Up to ${whole(MOST)} will fit.`);
				const one = Sums.about(values), isPlus = one.min > 0, logs = isPlus ? values.map(Math.log) : [], inLogs = isPlus && values.length > 4 ? Sums.about(logs) : null, isTail = inLogs && one.skew > 1 && Math.abs(inLogs.skew) < one.skew / 2, top = Math.max(...values.map(Math.abs)) / Math.abs(Sums.total(values));
				return [result(`Average ${say(one.mean, 4)}`, one.sd ? `95% interval: ${span(one.low, one.high)}.` : 'They’re all the same, so there’s no spread.', `${whole(one.n)} numbers. The median is ${say(one.median, 4)}.`), ...(one.sd ? [figure({ histogram: { values, mark: [{ at: one.mean, name: 'mean' }, { at: one.median, name: 'median', look: 'plain' }] } })] : []),
					table(null, [['Mean', say(one.mean, 5)], ['Median', say(one.median, 5)], ['Standard deviation', say(one.sd, 4)], ['Standard error of the mean', say(one.error, 3)], ['Middle half', `${say(one.q1, 4)} to ${say(one.q3, 4)}`], ['Lowest and highest', `${say(one.min, 4)} and ${say(one.max, 4)}`], ['Sum', say(Sums.total(values), 6)], ...(isPlus && one.sd ? [['Spread ÷ mean', percent(one.sd / one.mean, 2)]] : [])]),
					...(isTail ? [sub('It has a long tail'), figure({ histogram: { values: logs.map(value => value / Math.LN10), name: 'log₁₀' } }), table(null, [['Geometric mean (a typical value)', say(Math.exp(inLogs.mean), 4)], ['Mean, if it’s lognormal', say(Math.exp(inLogs.mean + inLogs.sd ** 2 / 2), 4)]]), note('Logs even it out, so treat the plain 95% interval as rough. The lognormal mean is jumpy with few numbers. Don’t use the geometric mean for tonnes and grade.')] : []),
					...(isPlus && top > 0.3 && values.length > 4 ? [note(`One value makes up ${percent(top, 2)} of the total. Without it, the average is ${say((Sums.total(values) - one.max) / (values.length - 1), 3)}.`)] : []), ...(values.length < 6 ? [note('With so few, the interval leans on the data being roughly a bell. Take it as a rough guide.')] : [])];
			} },

		groups: { name: 'Compare two groups', about: 'Is one group’s average really different? Paste both.', fields: () => [pasteBox('groups-a', 'First group', '4.1, 3.8, 5.0, …', 3), pasteBox('groups-b', 'Second group', '5.2, 6.1, 4.9, …', 3), example('groups', { 'groups-a': '4.1, 3.8, 5.0, 4.4, 3.6, 4.9, 4.2, 4.6', 'groups-b': '5.2, 6.1, 4.9, 5.8, 5.5, 4.7, 6.3, 5.9' })],
			answer() {
				const [a, b] = ['groups-a', 'groups-b'].map(id => Sums.read(typed(id)));
				if (a.bad.length || b.bad.length) return unclear([...a.bad, ...b.bad]);
				if (a.values.length < 2 || b.values.length < 2) return problem('Each group needs at least 2 numbers.');
				if (a.values.length + b.values.length > MOST) return problem(`Up to ${whole(MOST)} numbers in all.`);
				const test = Sums.welch(a.values, b.values), { one, two } = test; if (!(test.error > 0)) return problem('Neither group varies at all, so there’s nothing to test.');
				const size = Math.abs(test.size), ends = [test.low, test.high].map(value => value * (test.gap < 0 ? -1 : 1));
				return [result(test.p < 0.05 ? 'They’re likely different' : 'No clear difference', `The gap is ${say(Math.abs(test.gap), 3)}, and it’s likely between ${say(Math.min(...ends), 3)} and ${say(Math.max(...ends), 3)}.`, `${strong(test.p)}: p = ${chance(test.p)}.`), figure({ strip: { rows: [{ name: 'First', values: a.values, low: one.low, high: one.high }, { name: 'Second', values: b.values, low: two.low, high: two.high, look: 'second' }], name: 'bars are 95% intervals for the averages' } }), table(['', 'First', 'Second'], [['How many', String(one.n), String(two.n)], ['Average', say(one.mean, 4), say(two.mean, 4)], ['Spread (SD)', say(one.sd, 3), say(two.sd, 3)], ['95% interval', span(one.low, one.high), span(two.low, two.high)]]), table(null, [['t', say(test.t, 3)], ['Degrees of freedom', say(test.free, 3)], ['p', chance(test.p)], ['Gap ÷ spread', `${say(size, 2)}: ${size < 0.35 ? 'small' : size < 0.65 ? 'medium' : 'big'}`]]), note(test.p < 0.05 ? 'Likely real isn’t the same as big enough to matter. Look at the gap.' : 'That doesn’t show they’re the same. Look at how wide the interval is. If it includes gaps you’d care about, you need more samples.'), note('This is Welch’s t-test. If these are the same samples measured twice, use Pairs.')];
			} },

		counts: { name: 'Contingency table', about: 'Do two things go together? Paste a table of counts.', fields: () => [pasteBox('counts', 'Counts, one row on each line', '30, 20\n15, 35', 4), example('counts', { counts: '30, 20\n15, 35' })],
			answer() {
				const { rows, bad } = readRows(typed('counts'));
				if (bad.length) return unclear(bad);
				if (rows.length < 2 || rows[0].length < 2) return problem('It needs at least 2 rows and 2 columns. Leave out the totals.');
				if (rows.some(row => row.length !== rows[0].length)) return problem('Every row needs the same number of counts.');
				if (rows.length > 8 || rows[0].length > 6) return problem('Up to 8 rows and 6 columns.');
				if (rows.flat().some(value => value < 0 || !Number.isInteger(value))) return problem('Use whole counts, not percents.');
				const test = Sums.counts(rows); if ([...test.rows, ...test.columns].some(total => !total)) return problem('A row or column adds up to zero. Leave it out.');
				const names = rows[0].map((_, i) => `Col ${i + 1}`), far = rows.flatMap((row, i) => row.map((count, j) => ({ i, j, count, expected: test.expected[i][j], off: (count - test.expected[i][j]) / Math.sqrt(test.expected[i][j]) }))).sort((a, b) => Math.abs(b.off) - Math.abs(a.off))[0];
				return [result(test.p < 0.05 ? 'They go together' : 'No clear link', `${strong(test.p)}: p = ${chance(test.p)}.`, `Farthest from what you’d expect: row ${far.i + 1}, column ${far.j + 1}. It has ${whole(far.count)}, and you’d expect ${say(far.expected, 3)}.`), sub('Share of each row'), table(['', ...names], rows.map((row, i) => [`Row ${i + 1}`, ...row.map(count => percent(count / test.rows[i], 2))])), sub('What you’d expect if they were unrelated'), table(['', ...names], test.expected.map((row, i) => [`Row ${i + 1}`, ...row.map(value => say(value, 3))])), table(null, [['Chi-squared', say(test.value, 4)], ['Degrees of freedom', String(test.free)], ['p', chance(test.p)], ['Strength (Cramér’s V)', `${say(test.strength, 2)}, from 0 to 1`]]), ...(test.least < 5 ? [note(`An expected count is only ${say(test.least, 2)}. Under 5, treat p as rough. Join some rows or columns, or get more.`)] : [])];
			} },

		line: { name: 'Linear regression', about: 'Paste x and y. Get the best line, and how far to trust it.', fields: () => [pasteBox('line', 'x and y, one pair on each line', '10, 1.2\n20, 1.9\n30, 2.4', 6), signedBox('line-at', 'Guess y when x is (optional)', '25'), example('line', { line: '10, 1.2\n20, 1.9\n30, 2.4\n40, 3.6\n50, 3.9\n60, 5.2\n70, 5.4\n80, 6.8', 'line-at': '45' })],
			answer() {
				const { rows, bad } = readRows(typed('line')), at = number('line-at');
				if (bad.length) return unclear(bad);
				if (rows.some(row => row.length !== 2)) return problem('Each line needs two numbers: x, then y.');
				if (rows.length < 3) return problem('It needs at least 3 pairs.');
				if (rows.length > 1000) return problem('Up to 1,000 pairs.');
				if (Number.isNaN(at)) return problem(UNREAD);
				const xs = rows.map(([x]) => x), fit = Sums.line(rows); if (new Set(xs).size < 2) return problem('Every x is the same, so there’s no line to find.'); if (new Set(rows.map(([, y]) => y)).size < 2) return problem('Every y is the same: a flat line.');
				const [low, high] = [Math.min(...xs), Math.max(...xs)], guess = at === null ? null : fit.at(at), isPast = at !== null && (at < low || at > high);
				return [result(`y = ${say(fit.start, 4)} ${fit.slope < 0 ? '−' : '+'} ${say(Math.abs(fit.slope), 4)}x`, `r = ${say(fit.r, 3)}. The line explains ${percent(fit.r ** 2, 2)} of the ups and downs in y.`, guess ? `At x = ${say(at, 4)}, y is about ${say(guess.y, 4)}. A single new one should be ${span(guess.least, guess.most)}.` : ''), ...(isPast ? [note(`${say(at, 4)} is outside your points, which run from ${span(low, high)}. The line knows nothing out there.`)] : []), figure({ scatter: { points: rows, fit, band: true } }), table(null, [['Slope', `${say(fit.slope, 4)}, likely ${span(fit.low, fit.high)}`], ['p, for no slope at all', chance(fit.p)], ['Typical miss', say(fit.spread, 3)], ['Pairs', String(fit.n)], ...(guess ? [['The line itself at that x', span(guess.low, guess.high)]] : [])]), sub('What’s left over'), figure({ scatter: { points: rows.map(([x], i) => [x, fit.left[i]]), y: 'miss', tall: 170 } }), note('The bottom one should look like nothing at all. A curve or a funnel means a straight line is the wrong shape. And a link isn’t a cause.')];
			} },

		many: { name: 'Sample size', about: 'Samples you’d need, worked out before you start.', fields: () => { const kind = typed('many-kind'); return [pills('many-kind', 'To find', [['', 'An average'], ['share', 'A share'], ['gap', 'A difference']], () => showTool('many')), ...(kind === 'share' ? [pair(box('many-guess', 'Best guess, %', '50'), box('many-points', 'To within ±, points', '3'))] : [pair(box('many-spread', 'Spread (SD)', '20'), box('many-within', kind === 'gap' ? 'Difference worth finding' : 'To within ±', kind === 'gap' ? '10' : '5'))]), example('many', kind === 'share' ? { 'many-guess': '50', 'many-points': '3' } : { 'many-spread': '20', 'many-within': kind === 'gap' ? '10' : '5' })]; },
			answer() {
				const kind = typed('many-kind'), ids = kind === 'share' ? ['many-guess', 'many-points'] : ['many-spread', 'many-within'], [one, two] = ids.map(number);
				if (unread(ids)) return problem(UNREAD);
				if (one === null || two === null) return problem(kind === 'share' ? 'Type both. If you’ve no idea of the share, use 50.' : 'Type both. For the spread, take a few samples first, or use an earlier study.');
				if (kind === 'share' ? !(one > 0 && one < 100 && two > 0 && two < 50) : !(one > 0 && two > 0)) return problem(kind === 'share' ? 'The guess goes from 0 to 100, and the margin has to be under 50.' : 'Both have to be above zero.');
				const need = kind === 'share' ? two => Sums.manyShare(one / 100, two / 100) : kind === 'gap' ? two => Sums.manyEach(one, two) : two => Sums.many(one, two), n = need(two); if (n > 1e9) return problem('That’s over a billion. Ask for less.');
				const small = Math.max(n, 2);
				return [result(`${whole(small)} ${kind === 'gap' ? 'in each group' : 'samples'}`, { share: `To know the share to within ${say(two)} points, 95% of the time.`, gap: `To have an 80% chance of spotting a difference of ${say(two)}.`, '': `To know the average to within ${say(two)}, 95% of the time.` }[kind ?? '']), table([kind === 'gap' ? 'Difference' : 'Within ±', 'Needed'], [2, 1.5, 1, 0.75, 0.5].map(times => [say(two * times, 3), whole(Math.max(2, need(two * times)))])), note(kind === 'gap' ? 'At the usual 0.05 line. For small groups, add one or two to each.' : 'Half the error takes 4 times as many. For under about 30, add two or three.'), note('This is only for a fair, random sample. No number of samples fixes a lopsided one.')];
			} },

		curves: { name: 'Distributions', about: 'Chances from the common curves, in place of the tables at the back of the book.', fields: () => { const kind = typed('curves-kind'); return [pills('curves-kind', 'Curve', [['', 'Bell'], ['binomial', 'Yes or no'], ['poisson', 'Rare events'], ['t', 't']], () => showTool('curves')), ...{ '': [pair(signedBox('curves-mean', 'Average', '100'), box('curves-sd', 'Spread (SD)', '15')), signedBox('curves-at', 'Value', '130')], binomial: [trio(box('curves-tries', 'Tries', '10'), box('curves-each', 'Chance each, %', '20'), box('curves-hits', 'Hits', '3'))], poisson: [pair(box('curves-rate', 'Average number', '4'), box('curves-count', 'How many', '7'))], t: [pair(signedBox('curves-t', 't', '2.1'), box('curves-free', 'Degrees of freedom', '12'))] }[kind], example('curves', { '': { 'curves-mean': '100', 'curves-sd': '15', 'curves-at': '130' }, binomial: { 'curves-tries': '10', 'curves-each': '20', 'curves-hits': '3' }, poisson: { 'curves-rate': '4', 'curves-count': '7' }, t: { 'curves-t': '2.1', 'curves-free': '12' } }[kind])]; },
			answer() {
				const kind = typed('curves-kind'), ids = { '': ['curves-mean', 'curves-sd', 'curves-at'], binomial: ['curves-tries', 'curves-each', 'curves-hits'], poisson: ['curves-rate', 'curves-count'], t: ['curves-t', 'curves-free'] }[kind], [a, b, c] = ids.map(number);
				if (unread(ids)) return problem(UNREAD);
				if (ids.map(number).includes(null)) return problem('Fill in every box.');
				if (kind === '') { if (!(b > 0)) return problem('The spread has to be above zero.'); const z = (c - a) / b, below = Sums.normal(z); return [result(`${percent(below)} are below ${say(c, 5)}`, `${percent(1 - below)} are above it.`, `It’s ${say(Math.abs(z), 3)} standard deviations ${z < 0 ? 'below' : 'above'} the average.`), figure({ curve: { mean: a, sd: b, shade: [[a - 4 * b, c]] } }), table(null, [['z', say(z, 4)], ['That far out, either way', percent(2 * (1 - Sums.normal(Math.abs(z))))], ['Middle 95%', span(a - 1.96 * b, a + 1.96 * b)]])]; }
				if (kind === 't') { if (!(b >= 1 && b <= 1e6)) return problem('Degrees of freedom start at 1. For one average, it’s one less than how many samples.'); const p = 2 * (1 - Sums.student(Math.abs(a), b)); return [result(`p = ${chance(p)}`, 'For a difference either way.', `The 95% line for ${say(b)} degrees of freedom is ${say(Sums.sure(b), 4)}.`), figure({ curve: { free: b, from: -5, to: 5, shade: [[-5, -Math.abs(a)], [Math.abs(a), 5]], name: 't' } })]; }
				const isYes = kind === 'binomial', many = isYes ? c : b, most = isYes ? a : Math.ceil(a + 5 * Math.sqrt(a) + 4);
				if (!Number.isInteger(many) || many < 0) return problem('Use a whole number, 0 or more.');
				if (isYes && !(Number.isInteger(a) && a >= 1 && a <= 1000)) return problem('Tries go from 1 to 1,000.'); if (isYes && !(b >= 0 && b <= 100)) return problem('A chance goes from 0 to 100%.'); if (isYes && c > a) return problem('There can’t be more hits than tries.'); if (!isYes && !(a > 0 && a <= 500)) return problem('The average goes from above 0 to 500.'); if (many > 2000) return problem('That’s too many to work out here.');
				const rule = k => isYes ? Sums.binomial(k, a, b / 100) : Sums.poisson(k, a), below = Sums.total(Array.from({ length: many + 1 }, (_, k) => rule(k))), exactly = rule(many), middle = isYes ? a * b / 100 : a, spread = Math.sqrt(isYes ? middle * (1 - b / 100) : a), from = Math.max(0, Math.floor(Math.min(many, middle - 4 * spread))), to = Math.min(Math.max(most, many), Math.ceil(Math.max(many, middle + 4 * spread) + 1)), bars = Array.from({ length: to - from + 1 }, (_, i) => [from + i, rule(from + i) * 100]);
				return [result(`Exactly ${whole(many)}: ${percent(exactly)}`, `${whole(many)} or more: ${percent(Math.max(0, 1 - below + exactly))}.`, `${whole(many)} or fewer: ${percent(Math.min(1, below))}.`), ...(bars.length <= 160 ? [figure({ graph: { label: 'The chance of each number', x: { from: from - 0.6, to: to + 0.6, name: isYes ? 'hits' : 'how many', ticks: Draw.steps(from, to, 6).filter(Number.isInteger) }, y: { from: 0, to: Math.max(...bars.map(([, value]) => value)) * 1.08 || 1, name: '%' }, areas: bars.map(([k, value]) => ({ points: [[k - 0.4, 0], [k - 0.4, value], [k + 0.4, value], [k + 0.4, 0]], look: k === many ? 'fill-second' : 'fill-main' })), tall: 200 } })] : []), table(null, [['On average', say(middle, 3)], ['Usual wobble (SD)', say(spread, 3)], ['None at all', percent(rule(0))]]), note(isYes ? 'It supposes that each try is separate, and has the same chance.' : 'It supposes that they happen at random, one at a time, at a steady rate.')];
			} },

		after: { name: 'Test accuracy', about: 'A test says yes. What’s the chance that it’s right?', fields: () => [box('after-have', 'How common it is, %', '1'), pair(box('after-catches', 'Finds a real one, %', '90'), box('after-alarms', 'False alarms, %', '10')), example('after', { 'after-have': '1', 'after-catches': '90', 'after-alarms': '10' })],
			answer() {
				const ids = ['after-have', 'after-catches', 'after-alarms'], [have, catches, alarms] = ids.map(number);
				if (unread(ids)) return problem(UNREAD);
				if ([have, catches, alarms].includes(null)) return problem('Fill in all three. False alarms are how often it says yes when the answer is no.');
				if ([have, catches, alarms].some(value => !(value >= 0 && value <= 100))) return problem('Each one goes from 0 to 100.');
				if (!(have * catches + (100 - have) * alarms > 0)) return problem('With those, it would never say yes.');
				const now = Sums.after(have / 100, catches / 100, alarms / 100), missed = have / 100 * (1 - catches / 100), left = missed + (1 - have / 100) * (1 - alarms / 100), no = left > 0 ? missed / left : 0, twice = Sums.after(now, catches / 100, alarms / 100), real = Math.round(have * catches / 100), wrong = Math.round((100 - have) * alarms / 100);
				return [result(`${percent(now)} likely to be real`, `Before the test, it was ${say(have)}%.`, `If it says no instead, there’s still a ${percent(no, 2)} chance.`), figure({ crowd: { groups: [{ many: real, look: 'fill-main', name: 'real, and flagged' }, { many: Math.round(have) - real, look: 'fill-third', name: 'real, but missed' }, { many: wrong, look: 'fill-second', name: 'false alarms' }, { many: Math.max(0, 100 - Math.round(have) - wrong), look: 'fill-faint', name: 'rightly left alone' }].filter(({ many }) => many > 0), label: 'Out of 100' } }), sub('Out of 10,000'), table(['', 'It says yes', 'It says no'], [['Real', whole(have * catches), whole(have * (100 - catches))], ['Not real', whole((100 - have) * alarms), whole((100 - have) * (100 - alarms))]]), note(`If a second, separate test also says yes, it goes to ${percent(twice)}. That only holds if the two don’t get fooled by the same things.`)];
			} },

		pairs: { name: 'Paired data', about: 'The same samples measured twice: duplicates, or two labs.', fields: () => [pasteBox('pairs', 'First and second, one pair on each line', '1.20, 1.31\n0.85, 0.80\n3.40, 2.95', 6), box('pairs-limit', 'Good enough if HARD is under, %', '10'), example('pairs', { pairs: '1.20, 1.31\n0.85, 0.80\n3.40, 2.95\n0.42, 0.44\n2.10, 2.25\n5.60, 5.10\n0.95, 1.02\n1.75, 1.70\n0.31, 0.30\n4.20, 6.10', 'pairs-limit': '10' })],
			answer() {
				const { rows, bad } = readRows(typed('pairs')), limit = number('pairs-limit') ?? 10;
				if (bad.length) return unclear(bad);
				if (rows.some(row => row.length !== 2)) return problem('Each line needs two numbers: the first and the second result.');
				if (rows.length < 3) return problem('It needs at least 3 pairs. Ten or more is better.');
				if (rows.length > 1000) return problem('Up to 1,000 pairs.');
				if (rows.flat().some(value => value < 0) || rows.some(([a, b]) => a + b === 0)) return problem('Results can’t be below zero, and a pair can’t both be zero. Use half the detection limit in place of zeros.');
				if (!(limit > 0 && limit <= 100)) return problem('The limit goes from above 0 to 100%.');
				const { each, typical, hardAt, within, bias, p } = Sums.pairs(rows), top = Math.max(...rows.flat()) * 1.06, worst = each.reduce((most, one, i) => one.half > each[most].half ? i : most, 0);
				return [result(`${percent(within(limit), 2)} of pairs are within ${say(limit)}%`, within(limit) >= 0.9 ? 'That’s good: 90% is a usual target for pulps.' : 'That’s under the usual target of 90%. Coarse gold and coarse splits often are.', p < 0.05 ? `And the ${bias.mean > 0 ? 'first' : 'second'} one reads higher, by about ${say(Math.abs(bias.mean), 2)}: likely a bias.` : 'Neither one reads clearly higher.'), figure({ graph: { label: 'Second result against the first', square: true, x: { from: 0, to: top, name: 'first' }, y: { from: 0, to: top, name: 'second' }, lines: [{ points: [[0, 0], [top, top]], look: 'look-faint' }], dots: rows.map(([a, b], i) => ({ x: a, y: b, look: i === worst ? 'fill-second' : 'fill-main' })) } }), table(null, [['Pairs', String(rows.length)], ['Middle HARD', `${say(hardAt(0.5), 3)}%`], ['90% are under', `${say(hardAt(0.9), 3)}%`], ['Typical scatter (CV)', `${say(typical, 3)}%`], ['Average gap', `${say(bias.mean, 2)}, likely ${span(bias.low, bias.high)}`], ['p, for no bias', chance(p)], ['Worst pair', `${say(rows[worst][0])} and ${say(rows[worst][1])}: ${say(each[worst].half, 3)}%`]]), note('On the line means the two agree. HARD is half the gap ÷ the average. Near the detection limit, big percents are normal, so look at those pairs apart.')];
			} },
	};

	start(TOOLS);
})();
