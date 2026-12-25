(function () {
	const { say, whole } = Draw;

	// The lessons, the problems and the tabs are the shared part of every guide: learn.js. ToolParts is in learn-parts.js
	const learn = Learn({ key: 'economics-guide' }), { el, start, number, isIn, box, pasteBox, pills, result, problem } = learn;
	const { typed, figure, pair, trio, note, table, example, unread, UNREAD } = ToolParts(learn);
	const empty = (...ids) => ids.some(id => number(id) === null), money = value => `${value < 0 ? '−' : ''}$${Math.abs(value) >= 1000 ? whole(Math.abs(value)) : Math.abs(value).toFixed(2)}`, plain = value => say(value, 4);

	const TOOLS = {
		market: { name: 'Market', about: 'Where a price settles, from two points on each side, and what a tax or a limit would do.', fields: () => [el('h3', { textContent: 'Buyers would take' }), pair(box('market-want1', 'At the low price', '80'), box('market-want2', 'At the high price', '40')), el('h3', { textContent: 'Sellers would offer' }), pair(box('market-offer1', 'At the low price', '30'), box('market-offer2', 'At the high price', '90')), el('h3', { textContent: 'Those prices, and a tax' }), trio(box('market-low', 'Low price, $', '5'), box('market-high', 'High price, $', '10'), box('market-tax', 'Tax on each, $', '0')), example('market', { 'market-want1': '80', 'market-want2': '40', 'market-offer1': '30', 'market-offer2': '90', 'market-low': '5', 'market-high': '10', 'market-tax': '1.5' })],
			answer() {
				const ids = ['market-want1', 'market-want2', 'market-offer1', 'market-offer2', 'market-low', 'market-high'];
				if (empty(...ids)) return problem('Say how many people would buy, and how many sellers would offer, at two prices.');
				if (unread([...ids, 'market-tax'])) return problem(UNREAD);
				const [want1, want2, offer1, offer2, low, high] = ids.map(number), tax = number('market-tax') ?? 0;
				if (!(high > low && low >= 0)) return problem('The high price has to be more than the low one.');
				if (!(want1 > want2)) return problem('Buyers should take more at the low price than at the high one.');
				if (!(offer2 > offer1)) return problem('Sellers should offer more at the high price than at the low one.');
				if (tax < 0) return problem('The tax can’t be below zero.');
				const fall = (high - low) / (want1 - want2), rise = (high - low) / (offer2 - offer1), set = { top: low + fall * want1, fall, low: low - rise * offer1, rise }, free = Sums.market(set), at = Sums.market({ ...set, tax });
				if (free.amount <= 0 || free.price < 0) return problem('These two never meet at a price above zero. Check the numbers.');
				if (tax && at.amount <= 0) return problem('That tax is so big that nothing would be sold.');
				const elastic = side => (side === 'buy' ? 1 / fall : 1 / rise) * free.price / free.amount, share = tax ? (at.pay - free.price) / tax * 100 : 0;
				return [result(`${money(tax ? at.pay : free.price)}, with ${whole(at.amount)} sold`, tax ? `Without the tax, it’s ${money(free.price)}, with ${whole(free.amount)} sold.` : 'That’s where buyers and sellers agree.', tax ? `Buyers carry ${whole(share)}% of the tax, and sellers ${whole(100 - share)}%. It raises ${money(at.taken)}, and costs ${money(at.lost)} in deals that don’t happen.` : ''), figure({ market: { ...set, tax, most: Math.max(want1, offer2, free.amount) * 1.1, high: Math.max(high, free.price) * 1.35 } }), table(['If the price were held at', 'Wanted', 'Offered', ''], [free.price * 0.8, free.price, free.price * 1.2].map(price => { const { wanted, offered, short } = Sums.held(set, price); return [money(price), whole(wanted), whole(offered), Math.abs(short) < 0.5 ? 'just right' : short > 0 ? `${whole(short)} too few` : `${whole(-short)} too many`]; })), note(`Where it settles, buyers’ elasticity is ${say(elastic('buy'), 2)}, and sellers’ is ${say(elastic('sell'), 2)}. It takes straight lines between your points, so far from them it’s a guess.`)];
			} },

		elastic: { name: 'Elasticity', about: 'How strongly buyers react to a price, and whether you’d take in more or less.', fields: () => [pair(box('elastic-p1', 'Old price, $', '4'), box('elastic-p2', 'New price, $', '5')), pair(box('elastic-q1', 'Sold before', '200'), box('elastic-q2', 'Sold after', '170')), example('elastic', { 'elastic-p1': '4', 'elastic-p2': '5', 'elastic-q1': '200', 'elastic-q2': '170' })],
			answer() {
				const ids = ['elastic-p1', 'elastic-p2', 'elastic-q1', 'elastic-q2'];
				if (empty(...ids)) return problem('Fill in both prices, and how many sold at each.');
				if (unread(ids)) return problem(UNREAD);
				const [p1, p2, q1, q2] = ids.map(number);
				if (!(p1 > 0 && p2 > 0 && q1 > 0 && q2 >= 0)) return problem('Prices and amounts have to be more than zero.');
				if (p1 === p2) return problem('The price didn’t change, so there’s nothing to measure.');
				const size = Sums.elastic(p1, p2, q1, q2), took = p1 * q1, takes = p2 * q2;
				return [result(`${say(Math.abs(size))}: ${Math.abs(size) > 1.05 ? 'elastic' : Math.abs(size) < 0.95 ? 'inelastic' : 'right in the middle'}`, size > 0 ? 'Price and sales moved the same way, so something else must have changed too. This isn’t a clean measure.' : Math.abs(size) > 1.05 ? 'Buyers react a lot.' : Math.abs(size) < 0.95 ? 'Buyers don’t react much.' : 'The two changes about cancel out.', `You took in ${money(took)} before, and ${money(takes)} after.`), figure({ bars: { label: 'Taken in', rows: [{ name: 'Before', value: took, note: money(took) }, { name: 'After', value: takes, look: 'fill-second', note: money(takes) }] } }), note('It’s measured from the midpoint, so going up and coming back down give the same answer. Only trust it if nothing else changed.')];
			} },

		prices: { name: 'Prices', about: 'What inflation does to a price over the years, and what a raise is really worth.', fields: () => [trio(box('prices-start', 'Amount, $', '100'), box('prices-rate', 'Inflation, % a year', '2.4'), box('prices-years', 'Years', '20')), pair(box('prices-pay', 'Your raise, % (if any)', '3'), el('div')), example('prices', { 'prices-start': '100', 'prices-rate': '2.4', 'prices-years': '20', 'prices-pay': '3' })],
			answer() {
				const ids = ['prices-start', 'prices-rate', 'prices-years'];
				if (empty(...ids)) return problem('Type an amount, a rate and some years.');
				if (unread([...ids, 'prices-pay'])) return problem(UNREAD);
				const [first, rate, years] = ids.map(number), pay = number('prices-pay');
				if (!(first > 0) || !isIn(rate, -20, 1000) || !isIn(years, 0, 200)) return problem('Use an amount over zero, a rate from −20 to 1,000%, and up to 200 years.');
				const later = Sums.grow(first, rate, years), worth = first / (later / first), real = pay === null ? null : Sums.real(pay, rate), most = Math.max(1, years);
				return [result(money(later), `What costs ${money(first)} now would cost that in ${plain(years)} years.`, `${money(first)} kept in a drawer would buy what ${money(worth)} does now.`), ...(real === null ? [] : [result(`${real > 0.005 ? '+' : ''}${say(Number(real.toFixed(2)))}% real`, `A ${plain(pay)}% raise with prices up ${plain(rate)}% ${real > 0.005 ? 'lets you buy more.' : real < -0.005 ? 'is a pay cut in what it buys.' : 'leaves you even.'}`)]), figure({ graph: { label: 'Price over time', x: { from: 0, to: most, name: 'years' }, y: { from: 0, to: Math.max(first, Sums.grow(first, rate, most)) * 1.05, name: '$' }, lines: [{ points: Array.from({ length: 61 }, (_, i) => [i / 60 * most, Sums.grow(first, rate, i / 60 * most)]) }] } }), ...(rate > 0 ? [note(`At ${plain(rate)}%, prices double in about ${say(Sums.doubling(rate), 2)} years.`)] : [])];
			} },

		trade: { name: 'Trade', about: 'Who should make what, when two people or countries can each make two things.', fields: () => [pair(box('trade-x', 'First thing', 'Wheat', 'text'), box('trade-y', 'Second thing', 'Cars', 'text')), pair(box('trade-one', 'First maker', 'Canada', 'text'), box('trade-two', 'Second maker', 'Japan', 'text')), el('h3', { textContent: 'In the same time, the first can make' }), pair(box('trade-a', 'Of the first thing', '10'), box('trade-b', 'Or of the second', '5')), el('h3', { textContent: 'And the second can make' }), pair(box('trade-c', 'Of the first thing', '4'), box('trade-d', 'Or of the second', '4')), example('trade', { 'trade-x': 'Wheat', 'trade-y': 'Cars', 'trade-one': 'Canada', 'trade-two': 'Japan', 'trade-a': '10', 'trade-b': '5', 'trade-c': '4', 'trade-d': '4' })],
			answer() {
				const ids = ['trade-a', 'trade-b', 'trade-c', 'trade-d'], name = (id, other) => String(typed(id)).trim().slice(0, 24) || other;
				if (empty(...ids)) return problem('Say how many of each thing each one could make in the same time.');
				if (unread(ids)) return problem(UNREAD);
				const [a, b, c, d] = ids.map(number);
				if (!ids.every(id => number(id) > 0)) return problem('Each number has to be more than zero.');
				const { cost, first, from, to } = Sums.trade([a, b], [c, d]), makers = [name('trade-one', 'The first'), name('trade-two', 'The second')], x = name('trade-x', 'the first thing'), y = name('trade-y', 'the second thing');
				if (first < 0) return [result('No gain either way', 'They give up the same amount, so trading wouldn’t help.')];
				const both = (a >= c && b >= d) || (c >= a && d >= b);
				return [result(`${makers[first]} should make ${x.toLowerCase()}`, `${makers[1 - first]} should make ${y.toLowerCase()}.`, both ? `That holds even though ${a >= c && b >= d ? makers[0] : makers[1]} is as good or better at both.` : ''), table(['', `${x}, in ${y.toLowerCase()}`, `${y}, in ${x.toLowerCase()}`], makers.map((maker, i) => [maker, say(cost[i][0]), say(cost[i][1])])), el('p', { textContent: `The table is what one costs each of them, in the other thing they give up. Both gain if ${x.toLowerCase()} trades for between ${say(from)} and ${say(to)} of ${y.toLowerCase()}.` }), note('It’s the simplest version: no shipping, and nobody has to switch jobs. Real trade has both.')];
			} },

		loan: { name: 'Loans and saving', about: 'What a loan costs each month, or what savings grow to.', fields: () => [pills('loan-what', 'Work out', [['owe', 'A loan'], ['save', 'Savings']], () => learn.showTool('loan')), trio(box('loan-sum', typed('loan-what', 'owe') === 'owe' ? 'Borrowed, $' : 'Put away, $', '20000'), box('loan-rate', 'Interest, % a year', '6'), box('loan-years', 'Years', '5')), box('loan-prices', 'Inflation, % a year', '2'), example('loan', { 'loan-what': 'owe', 'loan-sum': '20000', 'loan-rate': '6', 'loan-years': '5', 'loan-prices': '2' })],
			answer() {
				const ids = ['loan-sum', 'loan-rate', 'loan-years'], owes = typed('loan-what', 'owe') === 'owe';
				if (empty(...ids)) return problem('Type an amount, a rate and some years.');
				if (unread([...ids, 'loan-prices'])) return problem(UNREAD);
				const [sum, rate, years] = ids.map(number), prices = number('loan-prices') ?? 0;
				if (!(sum > 0) || !isIn(rate, 0, 100) || !isIn(years, 0.1, 100) || !isIn(prices, -10, 100)) return problem('Use an amount over zero, a rate from 0 to 100%, and up to 100 years.');
				const real = `After ${plain(prices)}% inflation, the real rate is ${say(Number(Sums.real(rate, prices).toFixed(2)))}%.`;
				if (!owes) { const later = Sums.grow(sum, rate, years); return [result(money(later), `It grows by ${money(later - sum)}.`, `In what it buys, that’s like ${money(later / (1 + prices / 100) ** years)} today.`), figure({ graph: { label: 'Savings over time', x: { from: 0, to: years, name: 'years' }, y: { from: 0, to: later * 1.05, name: '$' }, lines: [{ points: Array.from({ length: 61 }, (_, i) => [i / 60 * years, Sums.grow(sum, rate, i / 60 * years)]) }, { points: Array.from({ length: 61 }, (_, i) => [i / 60 * years, Sums.grow(sum, rate, i / 60 * years) / (1 + prices / 100) ** (i / 60 * years)]), look: 'look-second' }] } }), note(`The upper line is dollars. The lower one is what they buy. ${real} Interest is added once a year, and tax isn’t taken off.`)]; }
				const each = Sums.payment(sum, rate, years), all = each * years * 12;
				return [result(`${money(each)} a month`, `You’d pay ${money(all)} in all, ${money(all - sum)} of it interest.`), figure({ bars: { label: 'What you pay', rows: [{ name: 'What you borrowed', value: sum, note: money(sum) }, { name: 'Interest', value: all - sum, look: 'fill-second', note: money(all - sum) }] } }), table(['Pay it off in', 'A month', 'Interest'], [years / 2, years, years * 1.5].map(long => { const month = Sums.payment(sum, rate, long); return [`${say(long, 2)} years`, money(month), money(month * long * 12 - sum)]; })), note(`${real} Interest is worked out monthly. Canadian mortgages use twice a year, so theirs come out slightly lower. This explains how loans work, and isn’t advice about yours.`)];
			} },

		share: { name: 'Income inequality', about: 'How evenly a list of incomes, or anything else, is shared.', fields: () => [pasteBox('share-list', 'Numbers, separated by spaces or new lines', '32000\n41000\n48000\n55000\n210000'), example('share', { 'share-list': '18000 27000 32000 41000 48000 55000 63000 78000 95000 210000' })],
			answer() {
				const words = String(typed('share-list')).replace(/\$/g, '').replace(/(\d),(?=\d{3}\b)/g, '$1').split(/[\s;,]+/).filter(Boolean), list = words.map(Number);
				if (!list.length) return problem('Paste or type a list.');
				const bad = words.find((_, i) => !Number.isFinite(list[i]) || list[i] < 0);
				if (bad !== undefined) return problem(`I can’t use “${bad.slice(0, 20)}”. Use plain numbers, zero or more.`);
				if (list.length < 2 || list.length > 5000 || !list.some(value => value > 0)) return problem('It takes from 2 to 5,000 numbers, and at least one above zero.');
				const { gini, curve, mean, middle, total } = Sums.shared(list), sorted = [...list].sort((a, b) => a - b), count = Math.max(1, Math.round(list.length / 10));
				return [result(`Gini ${gini.toFixed(2)}`, gini < 0.25 ? 'Very even.' : gini < 0.35 ? 'About like Canada after taxes and benefits.' : gini < 0.5 ? 'Fairly uneven.' : 'Very uneven.'), figure({ shared: { curve } }), table(null, [['How many', whole(list.length)], ['Average', whole(mean)], ['The one in the middle (median)', whole(middle)], [`The top ${count === 1 ? 'one has' : `${count} have`}`, `${whole(sorted.slice(-count).reduce((a, b) => a + b, 0) / total * 100)}%`]]), note(`${mean > middle * 1.1 ? 'The average is well over the median, so a few big numbers are pulling it up. ' : ''}If all were the same, the curve would be the straight line.`)];
			} },
	};
	start(TOOLS);
})();
