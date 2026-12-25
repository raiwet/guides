// Personal income tax, CPP and EI for one person in Saskatchewan, for the money guides: Personal Finance and Small Business.
// Load it before the guide's own scripts. Nothing here touches the page. Every January, change YEAR, CHECKED and the numbers in
// TAX, and the tests in small-business.spec.mjs and personal-finance.spec.mjs with them.
//   TAX        brackets are [starts at, rate]. basic shrinks from most to least as income goes from one to the other
//   climb      income through a set of brackets
//   pension    an employee's CPP on some pay
//   personal   { self, salary, dividends, other, gains, off, ei }  →  tax, cpp, ei, and what's left
//              self is a business's profit, other is anything taxed in full with no CPP (a pension, interest), gains is the whole
//              gain, off is what comes off income (an RRSP), and ei is true to take off EI
const Taxes = (function () {
	const YEAR = 2027, CHECKED = 'December 2026';
	const TAX = {
		federal: [[0, 0.14], [60044, 0.205], [120088, 0.26], [186157, 0.29], [265203, 0.33]], province: [[0, 0.105], [55950, 0.125], [159856, 0.145]],
		basic: { most: 16879, least: 15214, from: 186157, to: 265203 }, local: 21411, job: 1540,
		cpp: { free: 3500, top: 76700, second: 87400, base: 0.0475, extra: 0.01, two: 0.04 }, ei: { rate: 0.0164, top: 70800 },
		dividend: { gross: 0.15, federal: 0.090301, province: 0.02519 }, gains: 0.5,
	};
	const clamp = (value, low, high) => Math.min(high, Math.max(low, value));
	const climb = (income, brackets) => brackets.reduce((sum, [from, rate], i) => sum + Math.max(0, Math.min(income, brackets[i + 1]?.[0] ?? Infinity) - from) * rate, 0);
	function pension(pay) { const { free, top, second, base, extra, two } = TAX.cpp, first = clamp(pay - free, 0, top - free), next = clamp(pay - top, 0, second - top); return { base: first * base, extra: first * extra + next * two }; }
	const basicOf = income => { const { most, least, from, to } = TAX.basic; return most - (most - least) * clamp((income - from) / (to - from), 0, 1); };
	// The CPP's base part earns a credit. The rest, and the employer's half if you're self-employed, comes off income
	function personal({ self = 0, salary = 0, dividends = 0, other = 0, gains = 0, off = 0, ei = false }) {
		const { local, job, dividend } = TAX, { base, extra } = pension(self + salary), isSelf = self > 0, cpp = (base + extra) * (isSelf ? 2 : 1), less = extra + (isSelf ? base + extra : 0) + off, grossed = dividends * (1 + dividend.gross), income = Math.max(0, self + salary + other + gains * TAX.gains - less) + grossed, paid = ei ? Math.min(salary, TAX.ei.top) * TAX.ei.rate : 0;
		const federal = Math.max(0, climb(income, TAX.federal) - TAX.federal[0][1] * (basicOf(income) + base + paid + (salary ? Math.min(job, salary) : 0)) - grossed * dividend.federal), province = Math.max(0, climb(income, TAX.province) - TAX.province[0][1] * (local + base + paid) - grossed * dividend.province), tax = federal + province;
		return { federal, province, tax, cpp, ei: paid, income, left: self + salary + dividends + other + gains - tax - cpp - paid };
	}
	return { YEAR, CHECKED, TAX, climb, pension, basicOf, personal };
})();
