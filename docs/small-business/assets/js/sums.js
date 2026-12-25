// The sums. Nothing here touches the page. The rates are in rules.js, for one person in Saskatchewan with no other income.
//   personal   { self, salary, dividends }  →  tax, CPP, and what's left
//   sole       a business's profit, all taxed as yours
//   withJob    a business on the side of a job
//   company    the same profit through a corporation: all paid as salary, all as dividends, or only what you need
//   hired      the same again, if the CRA says it's a personal services business
//   day        a day rate from what you want to make
//   gst        the GST to send in, the usual way and by the quick method
//   cashflow   what's in the bank after each month
//   breakEven, late, share, dates
const Sums = (function () {
	const { TAX, COMPANY, GST } = Rules, clamp = (value, low, high) => Math.min(high, Math.max(low, value));
	const climb = (income, brackets) => brackets.reduce((sum, [from, rate], i) => sum + Math.max(0, Math.min(income, brackets[i + 1]?.[0] ?? Infinity) - from) * rate, 0);
	// Finds x where f(x) is target. f has to rise
	function solve(f, target, high) { let low = 0; if (f(high) < target) return null; for (let i = 0; i < 80; i++) { const middle = (low + high) / 2; if (f(middle) < target) low = middle; else high = middle; } return (low + high) / 2; }

	function pension(pay) { const { free, top, second, base, extra, two } = TAX.cpp, first = clamp(pay - free, 0, top - free), next = clamp(pay - top, 0, second - top); return { base: first * base, extra: first * extra + next * two }; }
	// The CPP's base part earns a credit. The rest, and the employer's half if you're self-employed, comes off income
	function personal({ self = 0, salary = 0, dividends = 0 }) {
		const { basic, local, job, dividend } = TAX, { base, extra } = pension(self + salary), isSelf = self > 0, cpp = (base + extra) * (isSelf ? 2 : 1), off = extra + (isSelf ? base + extra : 0), grossed = dividends * (1 + dividend.gross), income = Math.max(0, self + salary - off) + grossed;
		const exempt = basic.most - (basic.most - basic.least) * clamp((income - basic.from) / (basic.to - basic.from), 0, 1), federal = Math.max(0, climb(income, TAX.federal) - TAX.federal[0][1] * (exempt + base + (salary ? Math.min(job, salary) : 0)) - grossed * dividend.federal), province = Math.max(0, climb(income, TAX.province) - TAX.province[0][1] * (local + base) - grossed * dividend.province), tax = federal + province;
		return { federal, province, tax, cpp, income, left: self + salary + dividends - tax - cpp };
	}
	// The business's part, on top of a salary from a job. CPP already paid at the job uses up some of the room
	function withJob(profit, job) {
		if (!job) { const one = sole(profit); return { ...one, next: nextOf(at => { const { tax, cpp } = sole(at); return tax + cpp; }, profit) }; }
		const before = personal({ salary: job }), done = pension(job), both = at => { const all = pension(job + at), cpp = 2 * (all.base + all.extra - done.base - done.extra), off = cpp / 2 + (all.extra - done.extra), credit = all.base - done.base, { basic, local } = TAX, income = before.income + Math.max(0, at - off), exempt = basic.most - (basic.most - basic.least) * clamp((income - basic.from) / (basic.to - basic.from), 0, 1), federal = Math.max(0, climb(income, TAX.federal) - TAX.federal[0][1] * (exempt + done.base + credit + Math.min(TAX.job, job))), province = Math.max(0, climb(income, TAX.province) - TAX.province[0][1] * (local + done.base + credit)); return { tax: federal + province - before.tax, cpp }; };
		return { ...both(profit), next: nextOf(at => { const { tax, cpp } = both(at); return tax + cpp; }, profit) };
	}
	const nextOf = (f, at) => (f(at + 100) - f(at)) / 100;
	const sole = profit => personal({ self: Math.max(0, profit) });
	const companyTax = profit => { const { small, middle, general, limit, local } = COMPANY, at = Math.max(0, profit); return Math.min(at, limit) * small + clamp(at - limit, 0, local - limit) * middle + Math.max(0, at - local) * general; };
	const matching = salary => { const { base, extra } = pension(salary); return base + extra; };
	// profit is before you're paid. extra is what the corporation costs to run. need is what you want to live on, after tax
	function company({ profit, extra = 0, need = null }) {
		const at = Math.max(0, profit - extra), salary = solve(pay => pay + matching(pay), at, at + 1) ?? 0, paid = personal({ salary }), corporate = companyTax(at), dividends = at - corporate, drawn = personal({ dividends });
		const made = { salary: { ...paid, pay: salary, company: matching(salary), corporate: 0, kept: 0 }, dividends: { ...drawn, pay: dividends, company: 0, corporate, kept: 0 }, some: null };
		if (need !== null) { const take = solve(value => personal({ dividends: value }).left, need, dividends); if (take !== null) made.some = { ...personal({ dividends: take }), pay: take, company: 0, corporate, kept: dividends - take }; }
		return made;
	}
	const hired = ({ profit, extra = 0 }) => { const at = Math.max(0, profit - extra), corporate = at * COMPANY.hired, dividends = at - corporate; return { corporate, ...personal({ dividends }) }; };

	// want is income before tax. benefits is the % on top for what a job would have given you
	function day({ want, benefits = 0, costs = 0, days }) { const total = want * (1 + benefits / 100) + costs; return { total, rate: total / days, job: want / 260 }; }
	function gst({ sales, bought = 0, goods = false }) { const collected = sales * GST.rate, all = sales + collected, usual = collected - bought, quick = Math.max(0, all * (goods ? GST.goods : GST.quick) - Math.min(all, GST.first) * GST.credit); return { collected, usual, quick, better: usual - quick, fits: all <= GST.most }; }
	// Where GST starts: sales by quarter. The one that goes over, by itself or with the three before it
	function starts(quarters) { for (let i = 0; i < quarters.length; i++) { if (quarters[i] > GST.small) return { at: i, alone: true }; if (quarters.slice(Math.max(0, i - 3), i + 1).reduce((a, b) => a + b, 0) > GST.small) return { at: i, alone: false }; } return null; }
	function cashflow(start, months) { let have = start; const list = months.map(({ name, into, out }) => ({ name, into, out, have: have += into - out })); return { list, low: list.reduce((a, b) => b.have < a.have ? b : a), end: have, broke: list.find(({ have }) => have < 0) ?? null }; }
	const breakEven = ({ fixed, price, each }) => price > each ? fixed / (price - each) : null, late = ({ amount, rate, days }) => amount * rate / 100 * days / 365, share = (part, whole, cost) => cost * part / whole;

	const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
	const lastDay = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31], end = month => { const at = ((month % 12) + 12) % 12; return [at + 1, lastDay[at]]; };
	// What's due, as [month, day, what]. yearEnd is 0 to 11, and born is the month of incorporation
	function dates({ kind, gst = 'none', staff = false, instalments = false, yearEnd = 11, born = 0 }) {
		const list = [], isCompany = kind === 'company', add = (month, day, what) => list.push([month, day, what]);
		add(4, 30, 'Pay your own income tax for last year'); add(isCompany ? 4 : 6, isCompany ? 30 : 15, isCompany ? 'File your own tax return' : 'File your tax return, with the business in it. Any tax was due April 30');
		if (isCompany) { add(...end(yearEnd + 3), 'Pay the rest of the company’s tax (most small ones get three months)'); add(...end(yearEnd + 6), 'File the company’s tax return, the T2'); add(((born + 1) % 12) + 1, 0, 'File the company’s annual return with the registry, by a month after the day it was formed'); add(2, 28, 'Send out slips for last year: T4 for salary, T5 for dividends'); }
		if (gst === 'year') { if (isCompany) add(...end(yearEnd + 3), 'File and pay the year’s GST'); else { add(4, 30, 'Pay the year’s GST'); add(6, 15, 'File the year’s GST return'); } }
		if (gst === 'quarter') { if (isCompany) for (const step of [4, 7, 10, 13]) add(...end(yearEnd + step), 'File and pay the last quarter’s GST'); else for (const month of [0, 3, 6, 9]) add(...end(month), 'File and pay the last quarter’s GST'); }
		if (instalments) for (const month of [3, 6, 9, 12]) add(month, 15, 'Pay an income tax instalment of your own');
		if (staff) { add(1, 15, 'Send in payroll deductions. Then the 15th of every month'); if (!isCompany) add(2, 28, 'Send out T4 slips for last year'); add(2, 28, 'Send WCB your payroll for last year'); }
		return list.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
	}
	return { climb, solve, pension, personal, sole, withJob, companyTax, matching, company, hired, day, gst, starts, cashflow, breakEven, late, share, dates, MONTHS };
})();
