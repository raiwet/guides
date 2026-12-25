// The sums: filling an order, returns, tax on a sale, bonds, what a company might be worth, margin, shorting, options, how much
// to risk, and what a list of prices shows. Where each one comes from is in about/markets.md. Nothing here touches the page.
// Rates are typed the way people say them: 5 is 5% a year.
const Exchange = (function () {
	const sum = list => list.reduce((a, b) => a + b, 0), mean = list => sum(list) / list.length;
	// Dollars, as people write them: cents when they matter
	const money = (value, cents = Math.abs(value) < 1000 && Math.abs(value - Math.round(value)) > 0.004) => { const rounded = Number(Math.abs(value).toFixed(cents ? 2 : 0)); return `${value < 0 && rounded ? '−' : ''}$${rounded.toLocaleString('en-CA', { minimumFractionDigits: cents ? 2 : 0, maximumFractionDigits: cents ? 2 : 0 })}`; };
	const price = value => value > 0 && value < 0.5 && Math.abs(value * 100 - Math.round(value * 100)) > 0.001 ? `$${value.toFixed(3)}` : `$${value.toLocaleString('en-CA', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

	// ── Orders ──
	// levels: [{ price, size }], best first. An order takes from the best price down, until it's filled or it reaches its limit
	function fill({ levels, size, limit = null, side = 'buy' }) {
		let left = size; const fills = []; for (const level of levels) { if (!left || (limit !== null && (side === 'buy' ? level.price > limit + 1e-9 : level.price < limit - 1e-9))) break; const took = Math.min(left, level.size); if (took) fills.push({ price: level.price, size: took }); left -= took; }
		const got = size - left, paid = sum(fills.map(one => one.price * one.size)); return { fills, got, left, paid, average: got ? paid / got : null, worst: fills.length ? fills.at(-1).price : null };
	}
	// How many shares make a board lot, and the smallest step in price, in Canada
	const lot = at => at >= 1 ? 100 : at >= 0.1 ? 500 : 1000, step = at => at >= 0.5 ? 0.01 : 0.005;
	// Buying and selling, with a fee each way. back is the price where you'd get your money back
	function trade({ shares, buy, sell, fee = 0 }) { const cost = shares * buy + fee, got = shares * sell - fee; return { cost, got, made: got - cost, rate: (got - cost) / cost * 100, back: (cost + fee) / shares }; }

	// ── Returns ──
	const regain = loss => 100 / (1 - loss / 100) - 100;
	const yearly = ({ start, end, years }) => ((end / start) ** (1 / years) - 1) * 100;
	// What your money really made, when it went in and out at different times. flows: [{ at, value }], in years, minus for money in
	function earned(flows) { const worth = rate => sum(flows.map(({ at, value }) => value / (1 + rate) ** at)); let low = -0.9999, high = 10; if (worth(low) * worth(high) > 0) return null; for (let i = 0; i < 200; i++) { const middle = (low + high) / 2; if (worth(low) * worth(middle) <= 0) high = middle; else low = middle; } return (low + high) / 2 * 100; }
	// What a list of prices shows. each is how many there are in a year
	function history(prices, each = 252) {
		const moves = prices.slice(1).map((one, i) => one / prices[i] - 1), logs = moves.map(move => Math.log(1 + move)), middle = mean(logs), spread = logs.length > 1 ? Math.sqrt(sum(logs.map(one => (one - middle) ** 2)) / (logs.length - 1)) * Math.sqrt(each) * 100 : null; let peak = prices[0], at = 0, worst = { drop: 0, from: 0, to: 0 };
		prices.forEach((one, i) => { if (one > peak) { peak = one; at = i; } const drop = (1 - one / peak) * 100; if (drop > worst.drop) worst = { drop, from: at, to: i }; });
		const back = worst.drop ? prices.findIndex((one, i) => i > worst.to && one >= prices[worst.from]) : -1; return { change: (prices.at(-1) / prices[0] - 1) * 100, yearly: yearly({ start: prices[0], end: prices.at(-1), years: moves.length / each }), swing: spread, worst: { ...worst, back }, best: Math.max(...moves) * 100, bad: Math.min(...moves) * 100, up: moves.filter(move => move > 0).length, moves: moves.length };
	}
	// How much a mix of so many shares swings. each is one share's, and together is how much they move together, 0 to 1
	const mixed = ({ many, each, together }) => each * Math.sqrt(1 / many + (1 - 1 / many) * together);
	// A fund that gives so many times each day's move
	const daily = (moves, times) => moves.reduce((all, move) => [...all, all.at(-1) * Math.max(0, 1 + move / 100 * times)], [100]);

	// ── Tax: adjusted cost base ──
	// trades: [{ day, what: 'buy' | 'sell' | 'back', shares, price, fee }], day as a count of days. back is return of capital, in dollars.
	// A loss is refused, in whole or part, if the same thing's bought within 30 days either side and still held at the end of them
	function base(trades) {
		const all = trades.map((one, i) => ({ fee: 0, ...one, i })).sort((a, b) => a.day - b.day || a.i - b.i), held = day => sum(all.filter(one => one.day <= day).map(one => one.what === 'buy' ? one.shares : one.what === 'sell' ? -one.shares : 0)); let shares = 0, cost = 0; const rows = [];
		for (const one of all) {
			if (one.what === 'buy') { cost += one.shares * one.price + one.fee; shares += one.shares; rows.push({ ...one, shares, cost, each: cost / shares }); }
			else if (one.what === 'back') { cost -= one.price; let gain = 0; if (cost < 0) { gain = -cost; cost = 0; } rows.push({ ...one, shares, cost, each: shares ? cost / shares : 0, gain }); }
			else {
				if (one.shares > shares + 1e-9) return { wrong: one, had: shares }; const mine = cost * one.shares / shares, gain = one.shares * one.price - one.fee - mine; cost -= mine; shares -= one.shares; let refused = 0;
				if (gain < -0.005) { const near = sum(all.filter(other => other.what === 'buy' && Math.abs(other.day - one.day) <= 30).map(other => other.shares)), end = held(one.day + 30); refused = -gain * Math.max(0, Math.min(one.shares, near, end)) / one.shares; }
				if (refused) cost += refused; if (shares < 1e-9) { shares = 0; } rows.push({ ...one, sold: one.shares, mine, shares, cost, each: shares ? cost / shares : 0, gain: gain + refused, before: gain, refused });
			}
		}
		return { rows, shares, cost, gain: sum(rows.map(({ gain = 0 }) => gain)), refused: sum(rows.map(({ refused = 0 }) => refused)) };
	}

	// ── Bonds ──
	// What a bond's worth for each $100, paid twice a year
	function bond({ coupon, years, want }) { const many = Math.max(1, Math.round(years * 2)), rate = want / 200, each = coupon / 2; let worth = 0, weighted = 0; for (let i = 1; i <= many; i++) { const now = (each + (i === many ? 100 : 0)) / (1 + rate) ** i; worth += now; weighted += now * i / 2; } return { worth, swing: weighted / worth / (1 + rate) }; }
	function yieldOf({ coupon, years, at }) { let low = -5, high = 100; for (let i = 0; i < 100; i++) { const middle = (low + high) / 2; if (bond({ coupon, years, want: middle }).worth > at) low = middle; else high = middle; } return (low + high) / 2; }

	// ── What it might be worth ──
	// Cash for each share, growing for some years and then slowly for ever, marked down to today
	function worth({ cash, grows, years, later, want }) { let now = cash, total = 0; const down = 1 + want / 100; for (let i = 1; i <= years; i++) { now *= 1 + grows / 100; total += now / down ** i; } const end = now * (1 + later / 100) / (want - later) * 100 / down ** years; return { near: total, end, worth: total + end }; }
	// How fast it would have to grow, for a price to make sense
	function hoped({ cash, at, years, later, want }) { let low = -50, high = 200; for (let i = 0; i < 100; i++) { const middle = (low + high) / 2; if (worth({ cash, grows: middle, years, later, want }).worth < at) low = middle; else high = middle; } return (low + high) / 2; }

	// ── Borrowing to trade ──
	// The least of your own money, as a share of what you hold: Canada's rules, for a listed share
	const least = (at, listed = false) => at < 1.5 ? 100 : at < 1.75 ? 80 : at < 2 ? 60 : listed ? 30 : 50;
	function margin({ shares, at, mine, need = 30, now = at }) { const value = shares * at, loan = Math.max(0, value - mine), worthNow = shares * now, left = worthNow - loan; return { loan, value: worthNow, left, share: worthNow ? left / worthNow * 100 : 0, call: loan / (shares * (1 - need / 100)), short: Math.max(0, worthNow * need / 100 - left), made: (left - mine) / mine * 100, plain: (now / at - 1) * 100 }; }
	// Selling what you've borrowed. put is your own money. need is what has to be in the account, as a share of what you'd pay to get out
	function short({ shares, at, now, put, need = 130, days = 0, rate = 0 }) { const cost = shares * at * rate / 100 * days / 365, made = shares * (at - now) - cost; return { made, rate: made / put * 100, cost, call: (shares * at + put) / (shares * need / 100), room: shares * at + put - cost - shares * now * need / 100 }; }

	// ── Options ──
	const near = x => { const t = 1 / (1 + 0.2316419 * Math.abs(x)), tail = Math.exp(-x * x / 2) / Math.sqrt(2 * Math.PI) * t * (0.319381530 + t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429)))); return x >= 0 ? 1 - tail : tail; };
	// What an option might be worth (Black and Scholes). years, and rate and swing in %
	function option({ kind, at, strike, years, swing, rate }) { const v = swing / 100, r = rate / 100, inside = Math.max(0, kind === 'call' ? at - strike : strike - at); if (years <= 0 || v <= 0) return { worth: inside, inside, time: 0, moves: inside ? (kind === 'call' ? 1 : -1) : 0 }; const root = v * Math.sqrt(years), one = (Math.log(at / strike) + (r + v * v / 2) * years) / root, two = one - root, down = Math.exp(-r * years), worth = kind === 'call' ? at * near(one) - strike * down * near(two) : strike * down * near(-two) - at * near(-one); return { worth, inside, time: worth - inside, moves: kind === 'call' ? near(one) : near(one) - 1 }; }
	// What each plan makes for a share, on the last day
	const PLANS = {
		call: { name: 'Buy a call', at: ({ end, strike, paid }) => Math.max(0, end - strike) - paid, back: ({ strike, paid }) => strike + paid, most: () => null, least: ({ paid }) => -paid },
		put: { name: 'Buy a put', at: ({ end, strike, paid }) => Math.max(0, strike - end) - paid, back: ({ strike, paid }) => strike - paid, most: ({ strike, paid }) => strike - paid, least: ({ paid }) => -paid },
		covered: { name: 'Own the shares, and sell a call', at: ({ end, start, strike, paid }) => Math.min(end, strike) - start + paid, back: ({ start, paid }) => start - paid, most: ({ start, strike, paid }) => strike - start + paid, least: ({ start, paid }) => paid - start },
		guard: { name: 'Own the shares, and buy a put', at: ({ end, start, strike, paid }) => Math.max(end, strike) - start - paid, back: ({ start, paid }) => start + paid, most: () => null, least: ({ start, strike, paid }) => strike - start - paid },
		sellput: { name: 'Sell a put, with the cash ready', at: ({ end, strike, paid }) => paid - Math.max(0, strike - end), back: ({ strike, paid }) => strike - paid, most: ({ paid }) => paid, least: ({ strike, paid }) => paid - strike },
		naked: { name: 'Sell a call, with no shares', at: ({ end, strike, paid }) => paid - Math.max(0, end - strike), back: ({ strike, paid }) => strike + paid, most: ({ paid }) => paid, least: () => null },
	};

	// ── Risk ──
	// How many shares, if being wrong is to cost no more than so much of the account
	function size({ account, risk, buy, stop }) { const each = Math.abs(buy - stop), lose = account * risk / 100, shares = Math.floor(lose / each + 1e-9); return { lose, each, shares, cost: shares * buy, share: shares * buy / account * 100 }; }
	// What each trade makes, on average
	function edge({ wins, win, lose, fee = 0 }) { const p = wins / 100, each = p * win - (1 - p) * lose - fee; return { each, need: (lose + fee) / (win + lose) * 100, ratio: win / lose }; }
	// The chance of at least so many losses in a row, somewhere in so many trades
	function streak({ wins, trades, row }) { const lose = 1 - wins / 100; let state = [1, ...Array(row - 1).fill(0)], done = 0; for (let i = 0; i < trades; i++) { const next = Array(row).fill(0); state.forEach((chance, had) => { next[0] += chance * (1 - lose); if (had + 1 === row) done += chance * lose; else next[had + 1] += chance * lose; }); state = next; } return done * 100; }

	return { money, price, fill, lot, step, trade, regain, yearly, earned, history, mixed, daily, base, bond, yieldOf, worth, hoped, least, margin, short, option, PLANS, size, edge, streak };
})();
