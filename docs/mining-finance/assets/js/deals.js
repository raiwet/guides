// The sums. Nothing here touches the page. Money is in dollars, and shares are counted one by one.
//   raise      one financing: { shares, price, amount, warrant, strike, fee }  →  what's made, and who's diluted
//   rounds     several, one after another: { name, price, amount } or { name, shares }  →  who owns what after each
//   holder     what one unit is worth at a later price
//   flow       flow-through, after tax, by PDAC's method
//   runway     how long the cash lasts
//   value      market cap, enterprise value, and dollars for each ounce
//   joint      a partner that doesn't pay its share
const Deals = (function () {
	const { say } = Draw;
	const trim = (value, digits) => Number(value.toPrecision(digits)).toLocaleString('en-CA', { maximumFractionDigits: 10 });
	// $1.25 million, $340,000, −$2 million
	function cash(value, digits = 3) { const size = Math.abs(value), sign = value < 0 ? '−' : ''; return sign + (size >= 999.5e6 ? `$${trim(size / 1e9, digits)} billion` : size >= 999500 ? `$${trim(size / 1e6, digits)} million` : `$${Math.round(size).toLocaleString('en-CA')}`); }
	const price = value => `$${value < 0.1 && Math.abs(value * 100 - Math.round(value * 100)) > 0.001 ? trim(value, 3) : value.toFixed(2)}`, count = (value, digits = 3) => value >= 999500 ? `${trim(value / 1e6, digits)} million` : Math.round(value).toLocaleString('en-CA'), percent = (value, digits = 3) => `${say(value * 100, digits)}%`;
	function raise({ shares, price, amount, warrant = 0, strike = 0, fee = 0, held = 0, others = 0 }) {
		const made = amount / price, after = shares + made, warrants = made * warrant, full = after + warrants + others;
		return { made, after, warrants, full, net: amount * (1 - fee / 100), pre: shares * price, post: after * price, dilution: made / after, fully: (made + warrants) / full, later: warrants * strike, was: held / shares, now: held / after, then: held / full, keep: held / shares * amount };
	}
	// Each round has a price and an amount, or a number of shares given for nothing much
	function rounds(list) { const owners = [], steps = []; for (const { name, price = 0, amount = 0, shares } of list) { const made = shares ?? amount / price; owners.push({ name, shares: made, paid: price }); const all = owners.reduce((sum, one) => sum + one.shares, 0); steps.push({ name, price, amount, made, all, cap: all * price, slices: owners.map(one => ({ name: one.name, share: one.shares / all })) }); } return { owners, steps }; }
	// A buyer of one unit: paid, with this much of a warrant at strike, and the share now at later
	function holder({ paid, warrant = 0, strike = 0, later }) { const spare = Math.max(0, later - strike) * warrant, plain = later - paid; return { plain, spare, all: plain + spare, share: plain / paid, unit: (plain + spare) / paid }; }
	// amount invested. top: tax rate %, credit: federal credit %, local: provincial credit %. gain: share of a capital gain that's taxed
	function flow({ amount, top, credit, local, gain = 0.5 }) {
		const deducted = amount * top / 100, province = amount * local / 100, federal = (amount - province) * credit / 100, back = (province + federal) * top / 100, cost = amount - deducted - province - federal + back;
		return { deducted, province, federal, back, cost, share: cost / amount, even: cost / (1 - gain * top / 100) / amount };
	}
	const runway = ({ cash, burn, program = 0 }) => ({ months: Math.max(0, cash - program) / burn, short: Math.max(0, program - cash) });
	function value({ shares, price, cash = 0, debt = 0, ounces = 0, full = 0 }) { const cap = shares * price, whole = cap + debt - cash; return { cap, whole, each: ounces ? whole / ounces : null, full: full * price }; }
	// They own share % of something treated as worth spent so far. The other side pays for a whole program by itself
	const joint = ({ share, spent, program }) => share * spent / (spent + program);
	return { cash, price, count, percent, raise, rounds, holder, flow, runway, value, joint };
})();
