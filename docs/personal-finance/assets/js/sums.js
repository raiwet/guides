// The sums. Nothing here touches the page. Rates are typed the way people say them: 5 is 5% a year.
//   take       a year's pay, and what's taken off it (a job in Saskatchewan)
//   refund     the tax an RRSP or FHSA deposit saves
//   grow       savings with something added every month: [{ year, value, put }]
//   real       what an amount will be worth in today's money
//   payment    what a loan costs each month            payoff   how long it takes at so much a month
//   card       paying a card's minimum, month by month
//   debts      several debts, paid off in some order
//   mortgage   its payment, and what's owed each year. By law, fixed mortgages count interest twice a year
//   buy        the cash and mortgage to buy a home      afford   the most a lender would likely allow
//   shelter    TFSA or RRSP, from the same money out of your pocket
//   deposit, outRate   an RRSP deposit that costs so much after its refund, and the tax on it later
//   room       TFSA room by the year you turned 18
//   fees       the same savings with two different fees
//   cpp        starting CPP early or late               evens    the age when waiting comes out ahead
//   last       how long savings last                    nest     how much it takes
//   estate     who gets what with no will, in Saskatchewan
//   rent       renting or buying, after some years
//   offer      what a job's worth, and for each hour          smooth   an even pay from uneven months, and the buffer it takes
//   effective  a rate, with its compounding counted           leasing  a lease beside a loan, for the same car
//   swap       a debt moved to a lower rate                   gift     the tax credit for a donation
//   split      a pension split with a spouse                  bond     the price of $100 of bond when rates change
//   drip       all at once, or over 12 months                 options  stock options, and the tax on them
//   penalty    leaving a mortgage early                       rental   a rental property's first year
//   sold       what's left from selling a home                cover    how much life insurance
//   eiPay, eiBack   EI a week, and what a high earner repays  severed  a lump sum's tax, held back and really owed
//   notice     the least notice, in weeks                     leave    EI for a new baby, both ways
//   earned     a rough CPP from years worked                  free     years until savings could cover you
//   run        savings through a list of returns              rrif     what has to come out, year by year
//   final      tax the year someone dies
const Sums = (function () {
	const { TAX, ROOM, HOME, WORK, PENSION, SPOUSE, PROBATE, YEAR, LEAVE, RRIF, CREDITS, NOTICE } = Rules, { personal } = Taxes, clamp = (value, low, high) => Math.min(high, Math.max(low, value));
	const monthly = rate => (1 + rate / 100) ** (1 / 12) - 1;  // a yearly return, as a month's

	function take(salary, off = 0) { const one = personal({ salary, off, ei: true }), next = personal({ salary: salary + 100, off, ei: true }); return { ...one, salary, saved: off, left: one.left - off, next: (salary + 100 - next.left - (salary - one.left)) / 100, tax100: (next.tax - one.tax) / 100 }; }
	const refund = (income, put) => personal({ salary: income, ei: true }).tax - personal({ salary: income, off: put, ei: true }).tax;
	const extra = (income, more) => personal({ salary: income, other: more, ei: true }).tax - personal({ salary: income, ei: true }).tax;

	function grow({ start = 0, each = 0, rate, years }) { const step = 1 + monthly(rate), list = [{ year: 0, value: start, put: start }]; let value = start; for (let year = 1; year <= years; year++) { for (let i = 0; i < 12; i++) value = value * step + each; list.push({ year, value, put: start + each * 12 * year }); } return list; }
	const real = (value, years, inflation) => value / (1 + inflation / 100) ** years, needed = ({ goal, start = 0, rate, years }) => { const step = monthly(rate), many = years * 12, left = goal - start * (1 + step) ** many; return step ? left * step / ((1 + step) ** many - 1) : left / many; };

	const payment = ({ owe, rate, months }) => { const step = rate / 1200; return step ? owe * step / (1 - (1 + step) ** -months) : owe / months; };
	// null if the payment never gets ahead of the interest
	function payoff({ owe, rate, each }) { const step = rate / 1200; if (each <= owe * step) return null; const months = step ? -Math.log(1 - owe * step / each) / Math.log(1 + step) : owe / each; const whole = Math.ceil(months - 1e-9); let left = owe, paid = 0; for (let i = 0; i < whole; i++) { left *= 1 + step; const now = Math.min(each, left); left -= now; paid += now; } return { months: whole, paid, interest: paid - owe }; }
	// The least a card asks for: a share of what's owed, or a floor, whichever's more
	function card({ owe, rate, share = 3, floor = 10 }) { let left = owe, paid = 0, months = 0; const list = [owe]; while (left > 0.005 && months < 1200) { left *= 1 + rate / 1200; const now = Math.min(left, Math.max(floor, left * share / 100)); left -= now; paid += now; months++; if (months % 12 === 0) list.push(left); } return { months, paid, interest: paid - owe, first: Math.min(owe, Math.max(floor, owe * (1 + rate / 1200) * share / 100)), list, ends: left <= 0.005 }; }
	// list: [{ name, owe, rate, least }]. order is 'rate' (dearest first) or 'size' (smallest first). spend is for all of them
	function debts(list, spend, order) {
		const all = list.map(one => ({ ...one, left: one.owe, done: 0 })), line = [...all].sort((a, b) => order === 'size' ? a.owe - b.owe || b.rate - a.rate : b.rate - a.rate || a.owe - b.owe), graph = [all.reduce((sum, { owe }) => sum + owe, 0)]; let months = 0, paid = 0;
		if (spend < list.reduce((sum, { least }) => sum + least, 0) - 0.005) return null;
		while (all.some(({ left }) => left > 0.005)) {
			if (++months > 1200) return null;
			let have = spend; for (const one of all) { one.left *= 1 + one.rate / 1200; const now = Math.min(one.left, one.least); one.left -= now; have -= now; paid += now; }
			for (const one of line) { const now = Math.min(one.left, Math.max(0, have)); one.left -= now; have -= now; paid += now; if (one.left <= 0.005 && !one.done) { one.left = 0; one.done = months; } }
			graph.push(all.reduce((sum, { left }) => sum + left, 0));
		}
		return { months, paid, interest: paid - graph[0], order: line.map(({ name, done }) => ({ name, done })), graph };
	}

	const twice = rate => (1 + rate / 200) ** (1 / 6) - 1;
	function mortgage({ owe, rate, years, extra: more = 0 }) { const step = twice(rate), many = years * 12, base = step ? owe * step / (1 - (1 + step) ** -many) : owe / many, each = base + more, list = [{ year: 0, left: owe }]; let left = owe, interest = 0, months = 0; while (left > 0.005 && months < many + 1) { const cost = left * step, now = Math.min(left + cost, each); left += cost - now; interest += cost; months++; if (months % 12 === 0 || left <= 0.005) list.push({ year: months / 12, left: Math.max(0, left) }); } return { base, each, interest, months, list, first: { interest: owe * step, principal: each - owe * step } }; }
	const least = price => price >= HOME.limit ? price * HOME.plain : price * HOME.low + Math.max(0, price - HOME.first) * (HOME.next - HOME.low);
	function buy({ price, down, years = 25, other = 0 }) { const need = least(price), loan = price - down, share = loan / price, rate = share <= 0.8 + 1e-9 ? 0 : HOME.premium.find(([to]) => share <= to + 1e-9)?.[1] ?? null, premium = rate === null ? null : loan * (rate + (rate && years > 25 ? HOME.longer : 0)); return { need, enough: down >= need - 0.005, loan, share, rate, premium, pst: (premium ?? 0) * HOME.pst, title: price * HOME.title, owe: loan + (premium ?? 0), cash: down + (premium ?? 0) * HOME.pst + price * HOME.title + other }; }
	// Housing may take 39% of pay before tax, and all debts 44%. bills is property tax and heat, a month
	function afford({ income, down, owing = 0, bills = 500, rate, years = 25 }) {
		const test = Math.max(rate + HOME.extra * 100, HOME.floor * 100), month = income / 12, each = Math.min(month * HOME.housing - bills, month * HOME.debts - bills - owing), step = twice(test), loan = Math.max(0, each) * (1 - (1 + step) ** (-years * 12)) / step;
		let low = 0, high = 5e6; for (let i = 0; i < 60; i++) { const price = (low + high) / 2, one = buy({ price, down: Math.min(down, price), years }); if (one.enough && one.premium !== null && one.owe <= loan) low = price; else high = price; }
		return { test, each, loan, price: low, held: down < least(low) * 1.001 && buy({ price: low, down: Math.min(down, low), years }).owe < loan * 0.995 ? 'down' : month * HOME.housing - bills <= month * HOME.debts - bills - owing ? 'housing' : 'debts' };
	}

	// now and later are tax rates in %. The RRSP side starts with more, since its refund goes in too
	function shelter({ put, now, later, rate, years }) { const times = (1 + rate / 100) ** years, tfsa = put * times, start = put / (1 - now / 100), rrsp = start * times * (1 - later / 100); return { tfsa, rrsp, start, spent: put * times * (1 - later / 100) }; }
	// The RRSP deposit that costs just put after the tax it saves, and the tax on a little more coming out on top of a later income
	function deposit(income, put) { let low = put, high = put * 2.2; for (let i = 0; i < 60; i++) { const middle = (low + high) / 2; if (middle - refund(income, middle) < put) low = middle; else high = middle; } return (low + high) / 2; }
	const outRate = income => (personal({ other: income + 1000 }).tax - personal({ other: income }).tax) / 1000;
	const room = (adult, year = YEAR) => Object.entries(ROOM.tfsa).reduce((sum, [at, limit]) => sum + (Number(at) >= adult && Number(at) <= year ? limit : 0), 0);
	const fees = ({ start = 0, each = 0, rate, years, low, high }) => { const [cheap, dear] = [low, high].map(fee => grow({ start, each, rate: rate - fee, years })); return { cheap, dear, lost: cheap.at(-1).value - dear.at(-1).value }; };

	const cpp = (full, age) => full * (1 + (age < 65 ? -PENSION.cpp.early : PENSION.cpp.late) * Math.abs(age - 65) * 12), oas = (full, age) => full * (1 + PENSION.oas.late * Math.max(0, age - 65) * 12);
	const evens = (early, first, late, second) => (second * late - first * early) / (second - first);  // the age when both have paid the same
	const total = (each, from, until) => Math.max(0, until - from) * 12 * each;
	// spend is a year, in today's money, and rate is after inflation
	function last({ have, spend, rate }) { const step = 1 + rate / 100, list = [{ year: 0, left: have }]; let left = have; for (let year = 1; year <= 60; year++) { left = (left - spend) * step; if (left <= 0) { const before = list.at(-1).left; return { years: year - 1 + clamp(before / spend, 0, 1), list: [...list, { year, left: 0 }] }; } list.push({ year, left }); } return { years: null, list }; }
	const nest = ({ spend, rate, years }) => rate ? spend * (1 - (1 + rate / 100) ** -years) / (rate / 100) * (1 + rate / 100) : spend * years;

	// kids: 'none', 'ours' (all of them are the spouse's too) or 'mine' (at least one isn't)
	function estate({ worth, spouse, kids, many = 2 }) { if (!spouse) return kids === 'none' ? [['Your parents, then brothers and sisters', worth]] : [['Your children, split evenly', worth]]; if (kids !== 'mine') return [['Your spouse', worth]]; const first = Math.min(worth, SPOUSE), rest = worth - first, share = many === 1 ? 1 / 2 : 1 / 3; return [['Your spouse', first + rest * share], [many === 1 ? 'Your child' : 'Your children, split evenly', rest * (1 - share)]]; }
	const probate = worth => Math.ceil(worth / 1000) * PROBATE;
	// What you'd have after some years: the home less what's owed and the cost to sell, or the savings from renting
	function rent({ price, down, rate, years, month, keep = 0.02, up, earn, rise = 2.5, sell = 0.05 }) { const one = buy({ price, down }), loan = mortgage({ owe: one.owe, rate, years: 25 }); let invest = one.cash, home = price, owe = one.owe, rents = month, side = 0; for (let year = 1; year <= years; year++) { const own = loan.base * 12 + home * keep, gap = own - rents * 12; for (let i = 0; i < 12; i++) { invest = invest * (1 + monthly(earn)) + Math.max(0, gap) / 12; side = side * (1 + monthly(earn)) + Math.max(0, -gap) / 12; } home *= 1 + up / 100; rents *= 1 + rise / 100; owe = loan.list[year]?.left ?? 0; } return { own: home * (1 - sell) - owe + side, rent: invest, home, owe, each: loan.base, first: loan.base + price * keep / 12 }; }

	// Two weeks are taken off for public holidays
	function offer({ pay, match = 0, benefits = 0, costs = 0, hours = 40, weeks = 3 }) { const total = pay * (1 + match / 100) + benefits - costs, worked = hours * (50 - weeks); return { left: take(pay).left, total, worked, hour: total / worked }; }
	const smooth = ({ good, slow, many }) => { const even = (good * (12 - many) + slow * many) / 12; return { even, buffer: many * (even - slow) }; };
	const effective = (rate, times) => ((1 + rate / 100 / times) ** times - 1) * 100;
	const owing = ({ owe, rate, each, months }) => { const step = rate / 1200, up = (1 + step) ** months; return step ? owe * up - each * (up - 1) / step : owe - each * months; };
	// The loan runs six years, and the car's worth the same either way
	function leasing({ price, left, rate, months }) { const step = rate / 1200, loan = payment({ owe: price, rate, months: 72 }), lease = step ? (price - left * (1 + step) ** -months) * step / (1 - (1 + step) ** -months) : (price - left) / months, after = Math.max(0, owing({ owe: price, rate, each: loan, months: Math.min(72, months) })); return { lease, loan, after, leased: lease * months, bought: loan * Math.min(72, months) + after - left }; }
	function swap({ owe, from, to, each, fee = 0 }) { const old = payoff({ owe, rate: from, each }), now = payoff({ owe: owe * (1 + fee / 100), rate: to, each }); return { old, now, saves: old && now ? old.paid - now.paid : null }; }
	const gift = amount => { const first = Math.min(CREDITS.small, amount), rest = amount - first; return first * (CREDITS.federal[0] + CREDITS.local[0]) + rest * (CREDITS.federal[1] + CREDITS.local[1]); };
	// mine is all of your income, with the pension in it. Up to half the pension can move
	function split({ mine, pension, theirs }) { const both = move => personal({ other: mine - move }).tax + personal({ other: theirs + move }).tax, before = both(0); let moved = 0, after = before; for (let i = 1; i <= 100; i++) { const move = pension / 2 * i / 100, tax = both(move); if (tax < after - 0.005) { after = tax; moved = move; } } return { before, after, moved, saves: before - after }; }
	const bond = ({ coupon, rate, years }) => { const step = rate / 100; return step ? coupon * (1 - (1 + step) ** -years) / step + 100 * (1 + step) ** -years : 100 + coupon * years; };
	// The price moves evenly over the year. change is in %
	function drip({ have, change }) { const at = month => 1 + change / 100 * month / 12; let units = 0; for (let i = 0; i < 12; i++) units += have / 12 / at(i); return { once: have * at(12), slowly: units * at(12) }; }
	function options({ pay, many, strike, price }) { const gain = Math.max(0, price - strike) * many, tax = extra(pay, gain / 2); return { gain, tax, left: gain - tax, cost: strike * many }; }
	function penalty({ owe, rate, now, months, fixed = true }) { const three = owe * rate / 400, gap = Math.max(0, owe * (rate - now) / 1200 * months); return { three, gap, pays: fixed ? Math.max(three, gap) : three }; }
	// empty is the share of the year with no tenant, in %. costs are a year: tax, insurance and repairs
	function rental({ price, down, rate, month, costs, empty = 5, years = 25 }) { const loan = mortgage({ owe: price - down, rate, years }), into = month * 12 * (1 - empty / 100), run = into - costs, paid = loan.base * 12, interest = paid - ((price - down) - (loan.list[1]?.left ?? 0)); return { into, run, paid, left: run - paid, interest, profit: run - interest, cap: run / price * 100 }; }
	const sold = ({ price, owe, share, lawyer = 1500 }) => { const fee = price * share / 100, gst = fee * 0.05; return { fee, gst, lawyer, left: price - owe - fee - gst - lawyer }; };
	const cover = ({ debts, gap, years, kids = 0, have = 0, last: funeral = 20000 }) => { const need = debts + gap * years + kids + funeral; return { need, short: Math.max(0, need - have) }; };
	const eiPay = (pay, share = WORK.share) => Math.min(pay, TAX.ei.top) / 52 * share, eiBack = (income, got) => LEAVE.share * Math.min(got, Math.max(0, income - LEAVE.back));
	const severed = ({ pay, lump }) => { const held = lump * (lump <= 5000 ? 0.1 : lump <= 15000 ? 0.2 : 0.3), tax = extra(pay, lump); return { held, tax, left: lump - tax, more: tax - held }; };
	const notice = years => NOTICE.find(([from]) => years > from || (from === 0.25 && years >= from))?.[1] ?? 0;
	// One parent who gave birth, taking all they can
	function leave(pay) { const full = eiPay(pay), low = eiPay(pay, LEAVE.extended), short = LEAVE.mother + LEAVE.one, long = LEAVE.mother + LEAVE.longOne; return { full, low, short, long, standard: full * short, extended: full * LEAVE.mother + low * LEAVE.longOne }; }
	const earned = ({ years, share }) => PENSION.cpp.most * Math.min(1, years / 39) * Math.min(1, share / 100);
	// save is the share of take-home pay that's saved, and rate is after inflation. The target's 25 times what's spent
	const free = ({ save, rate, start = 0 }) => { const put = save / 100, goal = 25 * (1 - put), step = rate / 100; if (start >= goal) return 0; return step ? Math.log((goal * step + put) / (start * step + put)) / Math.log(1 + step) : (goal - start) / put; };
	const run = ({ have, spend, list }) => { const all = [have]; let left = have; for (const rate of list) { left = Math.max(0, (left - spend) * (1 + rate / 100)); all.push(left); } return all; };
	const RETURNS = [-18, -9, 4, 14, 11, -3, 8, 12, 6, 9, 5, 7, 13, 2, 10, 6, 8, 11, 15, 18];  // made up: a bad start and a good end, or the reverse
	const rrifShare = age => age >= 95 ? RRIF[95] : age >= 71 ? RRIF[Math.floor(age)] : 100 / (90 - age);
	function rrif({ have, age, rate, until = 95 }) { const list = []; let left = have; for (let at = age; at <= until; at++) { const out = left * rrifShare(at) / 100; list.push({ age: at, have: left, share: rrifShare(at), out }); left = (left - out) * (1 + rate / 100); } return list; }
	const final = ({ income, rrsp = 0, gain = 0 }) => personal({ other: income + rrsp, gains: gain }).tax - personal({ other: income }).tax;
	return { monthly, take, refund, extra, grow, real, needed, payment, payoff, card, debts, mortgage, least, buy, afford, shelter, deposit, outRate, room, fees, cpp, oas, evens, total, last, nest, estate, probate, rent, offer, smooth, effective, owing, leasing, swap, gift, split, bond, drip, options, penalty, rental, sold, cover, eiPay, eiBack, severed, notice, leave, earned, free, run, RETURNS, rrifShare, rrif, final, TAX };
})();
