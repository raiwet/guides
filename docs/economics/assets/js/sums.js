// The sums. Nothing here touches the page.
const Sums = (function () {
	// A market drawn with straight lines. Buyers: price = top − fall × amount. Sellers: price = low + rise × amount. tax is on each one sold
	function market({ top, fall, low, rise, tax = 0 }) {
		const amount = Math.max(0, (top - low - tax) / (fall + rise)), pay = top - fall * amount, get = pay - tax, free = Math.max(0, (top - low) / (fall + rise));
		return { amount, pay, get, buyers: (top - pay) * amount / 2, sellers: (get - low) * amount / 2, taken: tax * amount, lost: tax * (free - amount) / 2, free, price: top - fall * free };
	}
	// With the price held at one number: how many are wanted, and how many are offered
	const held = ({ top, fall, low, rise }, price) => { const wanted = Math.max(0, (top - price) / fall), offered = Math.max(0, (price - low) / rise); return { wanted, offered, sold: Math.min(wanted, offered), short: wanted - offered }; };

	// Elasticity, by the midpoint way, so it's the same going up or down
	const elastic = (price, price2, amount, amount2) => ((amount2 - amount) / ((amount + amount2) / 2)) / ((price2 - price) / ((price + price2) / 2));

	const grow = (start, rate, years, times = 1) => start * (1 + rate / 100 / times) ** (years * times);
	const rateFor = (from, to, years) => ((to / from) ** (1 / years) - 1) * 100;
	const doubling = rate => Math.log(2) / Math.log(1 + rate / 100);
	const real = (rate, inflation) => ((1 + rate / 100) / (1 + inflation / 100) - 1) * 100;
	// What a loan costs each month
	const payment = (owed, rate, years) => { const each = rate / 1200, count = years * 12; return each === 0 ? owed / count : owed * each / (1 - (1 + each) ** -count); };

	// Trade. Each can make so many of two things in a day. Whoever gives up least of one should make it
	function trade([a, b], [c, d]) {
		const cost = [[b / a, a / b], [d / c, c / d]], first = cost[0][0] < cost[1][0] ? 0 : cost[0][0] > cost[1][0] ? 1 : -1;
		return { cost, first, from: Math.min(cost[0][0], cost[1][0]), to: Math.max(cost[0][0], cost[1][0]) };
	}

	// How evenly something is shared: 0 is all the same, and 1 is all to one. Also the points of its curve
	function shared(list) {
		const all = [...list].sort((a, b) => a - b), total = all.reduce((a, b) => a + b, 0), count = all.length; let sum = 0;
		const curve = [[0, 0], ...all.map((value, i) => { sum += value; return [(i + 1) / count, sum / total]; })], gini = all.reduce((so, value, i) => so + (2 * (i + 1) - count - 1) * value, 0) / (count * total);
		return { total, curve, gini, mean: total / count, middle: count % 2 ? all[(count - 1) / 2] : (all[count / 2 - 1] + all[count / 2]) / 2 };
	}
	// A price index from a basket: [[price then, price now, how many]]
	const basket = list => list.reduce((sum, [, now, many]) => sum + now * many, 0) / list.reduce((sum, [then, , many]) => sum + then * many, 0) * 100;
	// Tax in bands: [[from, rate]], lowest first
	const bands = (income, list) => list.reduce((sum, [from, rate], i) => sum + Math.max(0, Math.min(income, list[i + 1]?.[0] ?? Infinity) - from) * rate / 100, 0);
	return { market, held, elastic, grow, rateFor, doubling, real, payment, trade, shared, basket, bands };
})();
