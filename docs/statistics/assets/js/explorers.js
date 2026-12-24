// The things to play with in the lessons: some sliders and choices, and what they draw and say.
//   controls   { id, name, from, to, step, show } for a slider, or { id, name, options } to pick one
//   show       takes their values, and gives back { figures, words }
// Nothing here touches the page. The random numbers come out the same each time (Sums.draws).
const Explorers = (function () {
	const { say, whole } = Draw, percent = value => `${say(value * 100, 2)}%`, kept = {}, once = (key, make) => kept[key] ??= make();
	const WALL = once('wall', () => Sums.draws(11, 400, random => Math.exp(0.9 * Sums.bell(random)))), plain = value => String(value);
	const ANSCOMBE = (() => { const x = [10, 8, 13, 9, 11, 14, 6, 4, 12, 7, 5], y = [[8.04, 6.95, 7.58, 8.81, 8.33, 9.96, 7.24, 4.26, 10.84, 4.82, 5.68], [9.14, 8.14, 8.74, 8.77, 9.26, 8.1, 6.13, 3.1, 9.13, 7.26, 4.74], [7.46, 6.77, 12.74, 7.11, 7.81, 8.84, 6.08, 5.39, 8.15, 6.42, 5.73], [6.58, 5.76, 7.71, 8.84, 8.47, 7.04, 5.25, 12.5, 5.56, 7.91, 6.89]], last = [8, 8, 8, 8, 8, 8, 8, 19, 8, 8, 8]; return y.map((list, i) => list.map((value, j) => [i === 3 ? last[j] : x[j], value])); })();
	const SHAPES = { bell: ['Bell', random => 50 + 10 * Sums.bell(random)], tail: ['Long tail', random => 20 * Math.exp(0.8 * Sums.bell(random))], two: ['Two humps', random => (random() < 0.5 ? 35 : 65) + 6 * Sums.bell(random)], flat: ['Flat', random => 20 + 60 * random()] };

	return {
		sample: { controls: [{ id: 'how', name: 'Who gets sampled', options: [['fair', 'At random'], ['easy', 'The easy ones']] }, { id: 'n', name: 'How many', from: 5, to: 200, step: 5, show: plain }], show({ how, n }) {
			const truth = Sums.mean(WALL), pool = how === 'easy' ? WALL.filter(value => value < 2.2) : WALL, got = pool.slice(0, n), now = Sums.mean(got);
			return { figures: [{ histogram: { values: got, mark: [{ at: truth, name: 'truth' }, { at: now, name: 'yours', look: 'plain' }], name: 'grade, g/t' } }], words: how === 'easy' ? `Hard, rich spots were skipped. Your average is <b>${say(now, 2)}</b>, and the truth is ${say(truth, 2)}. <b>More samples don’t fix it.</b> They just make you surer of the wrong number.` : `Your average is <b>${say(now, 2)}</b>, and the truth is ${say(truth, 2)}. With more samples, it closes in.` };
		} },
		bars: { controls: [{ id: 'shape', name: 'Data', options: Object.entries(SHAPES).map(([id, [name]]) => [id, name]) }, { id: 'bins', name: 'Bars', from: 2, to: 30, step: 1, show: plain }], show({ shape, bins }) {
			const values = once(`bars-${shape}`, () => Sums.draws(5, 150, SHAPES[shape][1]));
			return { figures: [{ histogram: { values, bins } }], words: `${bins < 5 ? '<b>Too few bars:</b> everything looks alike.' : bins > 20 ? '<b>Too many bars:</b> now it’s showing you luck.' : '<b>About right.</b>'} ${{ bell: 'One hump, even on both sides.', tail: 'Piled up on the left, with a few far out to the right.', two: 'Two humps. With 2 or 3 bars you’d never know.', flat: 'Any value is as likely as any other. The bumps are chance.' }[shape]}` };
		} },
		four: { controls: [{ id: 'which', name: 'Set', options: [['0', 'One'], ['1', 'Two'], ['2', 'Three'], ['3', 'Four']] }], show({ which }) {
			const points = ANSCOMBE[which], fit = Sums.line(points);
			return { figures: [{ scatter: { points, fit, tall: 210 } }], words: `Mean of y ${say(Sums.mean(points.map(([, y]) => y)), 2)}, slope ${say(fit.slope, 2)}, r ${say(fit.r, 2)}. <b>The same for all four.</b> ${['This one is what you’d hope for.', 'It’s a curve. A straight line is wrong.', 'It’s a perfect line, and one bad point.', 'The whole line hangs on one point.'][which]}` };
		} },
		odd: { controls: [{ id: 'odd', name: 'The last sample', from: 4, to: 100, step: 2, show: value => `${value} g/t` }], show({ odd }) {
			const values = [2, 3, 3, 4, 4, 5, 6, 7, odd], one = Sums.about(values);
			return { figures: [{ strip: { rows: [{ name: 'Assays', values }], name: 'g/t. The big dot is the mean' } }], words: `Mean <b>${say(one.mean, 3)}</b>, median <b>${say(one.median, 3)}</b>. Standard deviation <b>${say(one.sd, 3)}</b>, middle half ${say(one.q1)} to ${say(one.q3)}. ${odd > 30 ? 'One sample is doing all the talking.' : 'The mean and the median nearly agree.'}` };
		} },
		bell: { controls: [{ id: 'z', name: 'Within', from: 0.25, to: 3.5, step: 0.25, show: value => `${say(value)} SD` }], show({ z }) {
			const share = 2 * Sums.normal(z) - 1; return { figures: [{ curve: { shade: [[-z, z]], name: 'standard deviations' } }], words: `<b>${say(share * 100, 3)}%</b> are within ${say(z)} standard deviation${z === 1 ? '' : 's'} of the average. About 1 in ${whole(1 / (1 - share))} are farther out.` };
		} },
		logs: { controls: [{ id: 'as', name: 'Show', options: [['plain', 'As measured'], ['logs', 'As logs']] }], show({ as }) {
			const values = WALL.slice(0, 200), logs = values.map(Math.log10), mean = Sums.mean(values), typical = 10 ** Sums.mean(logs);
			return { figures: [as === 'plain' ? { histogram: { values, mark: [{ at: mean, name: 'mean' }], name: 'g/t' } } : { histogram: { values: logs, mark: [{ at: Sums.mean(logs), name: 'mean of logs' }], name: 'log₁₀ of g/t' } }], words: as === 'plain' ? `A long tail to the right. The mean is <b>${say(mean, 2)}</b>, and ${whole(values.filter(value => value < mean).length / 2)}% of samples are below it.` : `The same samples. Now it’s <b>close to a bell</b>. Its middle, turned back, is ${say(typical, 2)} g/t: a typical sample, but not the mean.` };
		} },
		hits: { controls: [{ id: 'n', name: 'Holes', from: 1, to: 20, step: 1, show: plain }, { id: 'p', name: 'Chance each', from: 5, to: 60, step: 5, show: value => `${value}%` }], show({ n, p }) {
			const rows = Array.from({ length: n + 1 }, (_, k) => [k, Sums.binomial(k, n, p / 100)]), top = Math.max(...rows.map(([, chance]) => chance));
			return { figures: [{ graph: { label: 'Chance of each number of hits', x: { from: -0.6, to: n + 0.6, name: 'hits', ticks: Draw.steps(0, n, 6).filter(Number.isInteger) }, y: { from: 0, to: top * 108, name: '%' }, areas: rows.map(([k, chance]) => ({ points: [[k - 0.4, 0], [k - 0.4, chance * 100], [k + 0.4, chance * 100], [k + 0.4, 0]], look: 'fill-main' })), tall: 190 } }], words: `On average <b>${say(n * p / 100, 2)}</b> hit. But the chance of none at all is <b>${percent(rows[0][1])}</b>.` };
		} },
		wobble: { controls: [{ id: 'shape', name: 'The rock', options: [['bell', 'Bell'], ['tail', 'Long tail'], ['two', 'Two humps']] }, { id: 'n', name: 'Samples in each average', from: 1, to: 50, step: 1, show: plain }], show({ shape, n }) {
			const means = once(`wobble-${shape}-${n}`, () => { const all = Sums.draws(9, 300 * n, SHAPES[shape][1]); return Array.from({ length: 300 }, (_, i) => Sums.mean(all.slice(i * n, i * n + n))); });
			return { figures: [{ histogram: { values: means, bins: 18, name: `300 averages of ${n}` } }], words: n === 1 ? 'Single samples: this is the rock itself. Now average more of them.' : `The averages spread by <b>${say(Sums.sd(means), 2)}</b>. ${n > 24 ? 'Whatever the rock looked like, <b>its averages make a bell</b>.' : 'They’re pulling in, and evening out.'}` };
		} },
		catch: { controls: [{ id: 'n', name: 'Samples each', from: 3, to: 60, step: 3, show: plain }, { id: 'set', name: 'Another 20 tries', from: 1, to: 10, step: 1, show: value => `set ${value}` }], show({ n, set }) {
			const rows = Array.from({ length: 20 }, (_, i) => { const one = Sums.about(Sums.draws(set * 1000 + i * 37 + 3, n).map(z => 5 + 2 * z)); return { low: one.low, high: one.high }; }), missed = rows.filter(({ low, high }) => low > 5 || high < 5).length;
			return { figures: [{ intervals: { rows, truth: 5 } }], words: `20 people each took ${n} samples of the same rock. <b>${missed === 0 ? 'None' : missed} missed</b> the true value. Over many sets, it’s 1 in 20. More samples make them shorter, not righter.` };
		} },
		need: { controls: [{ id: 'within', name: 'Error you can live with', from: 1, to: 20, step: 1, show: value => `± ${value}` }], show({ within }) {
			const n = Sums.many(20, within); return { figures: [{ graph: { label: 'Samples needed against the error wanted', x: { from: 0, to: 20, name: '± error' }, y: { from: 0, to: 420, name: 'samples' }, lines: [{ points: Array.from({ length: 91 }, (_, i) => [2 + i * 0.2, (1.96 * 20 / (2 + i * 0.2)) ** 2]) }], dots: within > 1 ? [{ x: within, y: (1.96 * 20 / within) ** 2, name: whole(n) }] : [] } }], words: `The rock varies with a standard deviation of 20. For ± ${within} you need <b>${whole(n)} samples</b>. Half the error costs 4 times as many.` };
		} },
		chance: { controls: [{ id: 'gap', name: 'Real difference', from: 0, to: 3, step: 0.25, show: value => value ? `${say(value)} SD` : 'none' }, { id: 'n', name: 'Samples in each group', from: 3, to: 50, step: 1, show: plain }], show({ gap, n }) {
			const [a, b] = [Sums.draws(21, n), Sums.draws(87, n).map(z => z + gap)], test = Sums.welch(b, a), row = (name, values, look) => { const one = Sums.about(values); return { name, values, low: one.low, high: one.high, look }; };
			return { figures: [{ strip: { rows: [row('A', a, 'main'), row('B', b, 'second')] } }], words: `<b>p = ${test.p < 0.001 ? 'under 0.001' : say(test.p, 2)}.</b> If there were no real difference, chance would do this much or more ${test.p < 0.001 ? 'less than once in 1,000 tries' : `${say(test.p * 100, 2)}% of the time`}. ${gap === 0 ? (test.p < 0.05 ? 'And here there’s none. It’s a false alarm.' : 'And there is none.') : test.p < 0.05 ? 'It’s been spotted.' : 'There is one, but it’s been missed.'}` };
		} },
		expected: { controls: [{ id: 'gold', name: 'Vein samples with gold, of 50', from: 5, to: 45, step: 1, show: plain }], show({ gold }) {
			const table = [[gold, 50 - gold], [15, 35]], test = Sums.counts(table);
			return { figures: [{ grid: { heads: ['', 'Gold', 'None', 'Gold expected'], rows: [['Veins', gold, 50 - gold, say(test.expected[0][0], 3)], ['No veins', 15, 35, say(test.expected[1][0], 3)]] } }], words: `Chi-squared <b>${say(test.value, 3)}</b>, p ${test.p < 0.001 ? 'under 0.001' : `= ${say(test.p, 2)}`}. ${test.p < 0.05 ? '<b>Gold and veins go together</b>, more than chance would do.' : 'The counts are <b>close to what chance gives</b>.'}` };
		} },
		many: { controls: [{ id: 'tests', name: 'Things you try', from: 1, to: 60, step: 1, show: plain }], show({ tests }) {
			const any = 1 - 0.95 ** tests; return { figures: [{ graph: { label: 'Chance of at least one false alarm', x: { from: 0, to: 60, name: 'things tried' }, y: { from: 0, to: 100, name: '%' }, lines: [{ points: Array.from({ length: 61 }, (_, i) => [i, 100 * (1 - 0.95 ** i)]) }], dots: [{ x: tests, y: any * 100, name: percent(any) }] } }], words: `Even if none of them matters, the chance that <b>at least one looks “significant”</b> is ${percent(any)}. Fix: use 0.05 ÷ ${tests} = ${say(0.05 / tests, 2)} as your line.` };
		} },
		together: { controls: [{ id: 'r', name: 'Correlation', from: -1, to: 1, step: 0.1, show: value => say(Number(value.toFixed(1))) }], show({ r }) {
			const xs = Sums.draws(3, 60), es = Sums.draws(17, 60), points = xs.map((x, i) => [x, r * x + Math.sqrt(Math.max(0, 1 - r * r)) * es[i]]);
			return { figures: [{ scatter: { points, tall: 220 } }], words: Math.abs(r) > 0.95 ? '<b>Nearly a straight line.</b> In real data, be suspicious: is one worked out from the other?' : Math.abs(r) < 0.15 ? '<b>No line in it.</b> There could still be a curve, so look.' : `${r > 0 ? 'They rise together.' : 'As one rises, the other falls.'} The line explains <b>${percent(r * r)}</b> of the ups and downs.` };
		} },
		pull: { controls: [{ id: 'odd', name: 'Move the last point', from: 0, to: 30, step: 1, show: plain }], show({ odd }) {
			const points = [[1, 3], [2, 4.5], [3, 4], [4, 6], [5, 6.5], [6, 7], [7, 9], [12, odd]], fit = Sums.line(points);
			return { figures: [{ scatter: { points, fit, band: true, picked: 7 } }], words: `y = ${say(fit.start, 2)} ${fit.slope < 0 ? '−' : '+'} ${say(Math.abs(fit.slope), 2)}x, r² ${say(fit.r ** 2, 2)}. One point, far out to the side, <b>swings the whole line</b>. The band is where the line itself could be.` };
		} },
		hidden: { controls: [{ id: 'split', name: 'Look at', options: [['all', 'All together'], ['one', 'North'], ['two', 'South']] }], show({ split }) {
			const north = [[2, 7], [3, 6.6], [4, 6.1], [5, 5.7], [6, 5]], south = [[7, 11], [8, 10.5], [9, 10.2], [10, 9.4], [11, 9.1]], points = { all: [...north, ...south], one: north, two: south }[split], fit = Sums.line(points);
			return { figures: [{ scatter: { points, fit, x: 'depth', y: 'grade', tall: 220 } }], words: split === 'all' ? `All together, grade seems to <b>rise</b> with depth (r ${say(fit.r, 2)}). Now look at each area.` : `In this area, grade <b>falls</b> with depth (r ${say(fit.r, 2)}). The other does the same. South is just deeper, and richer.` };
		} },
		after: { controls: [{ id: 'have', name: 'How common it is', from: 1, to: 50, step: 1, show: value => `${value} in 100` }, { id: 'alarms', name: 'False alarms', from: 1, to: 20, step: 1, show: value => `${value}%` }], show({ have, alarms }) {
			const real = Math.round(have * 0.9), wrong = Math.round((100 - have) * alarms / 100), right = Sums.after(have / 100, 0.9, alarms / 100);
			return { figures: [{ crowd: { groups: [{ many: real, look: 'fill-main', name: 'real, and flagged' }, { many: have - real, look: 'fill-third', name: 'real, but missed' }, { many: wrong, look: 'fill-second', name: 'false alarms' }, { many: 100 - have - wrong, look: 'fill-faint', name: 'rightly left alone' }], label: 'Out of 100' } }], words: `The check finds 90% of the real ones. If it flags one, the chance that it’s real is <b>${percent(right)}</b>.` };
		} },
		nugget: { controls: [{ id: 'size', name: 'Sample size', from: 1, to: 60, step: 1, show: value => `${value} kg` }], show({ size }) {
			const rate = size * 0.25, none = Sums.poisson(0, rate), values = once(`nugget-${size}`, () => { const random = Sums.dice(41 + size); return Array.from({ length: 40 }, () => { let k = 0, left = random(), chance = Math.exp(-rate); while (left > chance && k < 200) { left -= chance; k++; chance *= rate / k; } return k / rate * 5; }); });
			return { figures: [{ histogram: { values, bins: 14, mark: [{ at: 5, name: 'truth' }], name: '40 assays, g/t' } }], words: `The rock holds 5 g/t, all in coarse grains, one in every 4 kg. A ${size} kg sample has a <b>${percent(none)} chance of missing them all</b>. The spread is ${say(100 / Math.sqrt(rate), 2)}% of the grade.` };
		} },
	};
})();
