// The newer sums: grinding, mill balances, freight, cost curves, hedges, storing metal, inflation, how bunched-up a supply is,
// mine life, a project's weak spots, rare earth baskets and reactor fuel. Nothing here touches the page.
// Where each comes from is in about/commodity.md. money.js has the older ones
const Sums = (function () {
	const PERCENT_LB = 22.0462262;  // pounds in 1% of a tonne

	// ── In the mill ──
	// Bond's third theory (1952): kWh to grind a tonne from one size to another. Sizes are what 80% passes, in microns
	const bond = ({ work, from, to }) => 10 * work * (1 / Math.sqrt(to) - 1 / Math.sqrt(from));
	const WORKS = [['soft', 'Soft: limestone, talc, coal', 10], ['middling', 'Middling: most copper ore', 14], ['hard', 'Hard: granite, most gold ore', 17], ['harder', 'Very hard: taconite, basalt', 21]].map(([id, name, work]) => ({ id, name, work }));
	// What a mill caught, from three assays: ore in, concentrate out, tailings out
	const balance = ({ feed, made, left }) => ({ recovery: made * (feed - left) / (feed * (made - left)) * 100, pull: (feed - left) / (made - left) * 100, ratio: (made - left) / (feed - left) });

	// ── Shipping ── wet is % water, lost is % that blows or spills away. each: $ for each wet tonne
	function ship({ wet, lost = 0, each, grade }) { const dry = 1 - wet / 100, arrives = dry * (1 - lost / 100); return { dry, arrives, perDry: each / arrives, perPound: grade ? each / arrives / (grade * PERCENT_LB) : null }; }

	// ── Cost curve ── mines: [name, how much a year, cost for each unit]. need: how much the world buys
	function curve(mines, need, price) {
		const sorted = [...mines].sort((a, b) => a[2] - b[2]); let sum = 0;
		const rows = sorted.map(([name, amount, cost]) => { const from = sum; sum += amount; return { name, amount, cost, from, to: sum }; }), last = need <= sum ? rows.find(({ to }) => to >= need - 1e-9) : null, losing = price === undefined || price === null ? 0 : rows.filter(({ cost }) => cost > price).reduce((all, { amount }) => all + amount, 0);
		return { rows: rows.map(row => ({ ...row, quarter: Math.min(4, Math.floor((row.from + row.amount / 2) / sum * 4) + 1) })), sum, sets: last, losing: losing / sum };
	}

	// ── Storing and hedging ── rate in % a year, store in $ a month for each unit
	const carry = ({ price, rate, store = 0, months }) => price * (1 + rate / 100 * months / 12) + store * months;
	// What a mine gets for each unit when it has sold part ahead, or bought a floor (put) for a fee
	const hedge = ({ price, share, locked }) => price * (1 - share / 100) + locked * share / 100, floor = ({ price, low, fee }) => Math.max(price, low) - fee;

	// ── Inflation ── U.S. consumer prices, yearly average, 1982 to 1984 = 100 (Bureau of Labor Statistics)
	const CPI = { 1960: 29.6, 1961: 29.9, 1962: 30.2, 1963: 30.6, 1964: 31, 1965: 31.5, 1966: 32.4, 1967: 33.4, 1968: 34.8, 1969: 36.7, 1970: 38.8, 1971: 40.5, 1972: 41.8, 1973: 44.4, 1974: 49.3, 1975: 53.8, 1976: 56.9, 1977: 60.6, 1978: 65.2, 1979: 72.6, 1980: 82.4, 1981: 90.9, 1982: 96.5, 1983: 99.6, 1984: 103.9, 1985: 107.6, 1986: 109.6, 1987: 113.6, 1988: 118.3, 1989: 124, 1990: 130.7, 1991: 136.2, 1992: 140.3, 1993: 144.5, 1994: 148.2, 1995: 152.4, 1996: 156.9, 1997: 160.5, 1998: 163, 1999: 166.6, 2000: 172.2, 2001: 177.1, 2002: 179.9, 2003: 184, 2004: 188.9, 2005: 195.3, 2006: 201.6, 2007: 207.3, 2008: 215.3, 2009: 214.5, 2010: 218.1, 2011: 224.9, 2012: 229.6, 2013: 233, 2014: 236.7, 2015: 237, 2016: 240, 2017: 245.1, 2018: 251.1, 2019: 255.7, 2020: 258.8, 2021: 271, 2022: 292.7, 2023: 304.7, 2024: 313.7, 2025: 322 };
	const YEARS = Object.keys(CPI).map(Number), real = (price, from, to) => price * CPI[to] / CPI[from];

	// ── How bunched-up a supply is ── the Herfindahl–Hirschman index. shares in %. What's missing from 100 is taken as many small ones
	function bunched(shares) { const sum = shares.reduce((a, b) => a + b, 0), index = shares.reduce((all, share) => all + share ** 2, 0), sorted = [...shares].sort((a, b) => b - a); return { index, sum, three: sorted.slice(0, 3).reduce((a, b) => a + b, 0), top: sorted[0], as: 10000 / index }; }
	const bunchedName = index => index > 5000 ? 'Extremely concentrated' : index > 2500 ? 'Highly concentrated' : index > 1500 ? 'Moderately concentrated' : 'Spread out';

	// ── Mine life ── Taylor's rule (1977): years, from millions of tonnes. Good to about a fifth either way
	const life = tonnes => 6.5 * tonnes ** 0.25, daily = (tonnes, days = 350) => tonnes * 1e6 / life(tonnes) / days;
	// What a bigger plant costs, from a smaller one: the six-tenths rule
	const scaled = (cost, times, power = 0.6) => cost * times ** power;

	// ── A project, and what hurts it most ── amount: units sold a year. In the same money, all in millions
	function worth({ first, amount, price, cost, years, rate, build = 0 }) { const yearly = amount * (price - cost); let sum = build ? 0 : -first; for (let year = 1; year <= build; year++) sum -= first / build / (1 + rate / 100) ** (year - 0.5); for (let year = 1; year <= years; year++) sum += yearly / (1 + rate / 100) ** (build + year); return sum; }
	const swings = (given, by = 20) => [['Price', 'price'], ['Running cost', 'cost'], ['Cost to build', 'first'], ['Amount sold', 'amount']].map(([name, key]) => { const low = worth({ ...given, [key]: given[key] * (1 - by / 100) }), high = worth({ ...given, [key]: given[key] * (1 + by / 100) }); return { name, low, high, size: Math.abs(high - low) }; }).sort((a, b) => b.size - a.size);
	// The price at which it's worth nothing
	function even(given) { let low = 0, high = Math.max(given.price, given.cost) * 100; for (let i = 0; i < 100; i++) { const middle = (low + high) / 2; if (worth({ ...given, price: middle }) > 0) high = middle; else low = middle; } return low; }

	// ── Rare earths ── rows: [name, % of the rare earths, $ a kg of oxide]
	const MAGNETS = /^(nd|pr|dy|tb|neod|prase|dyspro|terb)/i;
	function basket(rows) { const sum = rows.reduce((all, [, share]) => all + share, 0), parts = rows.map(([name, share, price]) => ({ name, share: share / sum * 100, value: share / sum * price, isMagnet: MAGNETS.test(name) })), value = parts.reduce((all, one) => all + one.value, 0); return { sum, parts, value, magnets: parts.filter(({ isMagnet }) => isMagnet).reduce((all, { share }) => all + share, 0), fromMagnets: parts.filter(({ isMagnet }) => isMagnet).reduce((all, one) => all + one.value, 0) / value }; }

	// ── Reactor fuel ── rich and left are % uranium-235 in the fuel and in the leftovers. For 1 kg of uranium in fuel
	const NATURAL = 0.711, OXIDE = 2.59979;  // lb of U3O8 for each kg of uranium
	function fuel({ rich, left }) { if (rich <= NATURAL) return { feed: 1, work: 0, pounds: OXIDE }; const feed = (rich - left) / (NATURAL - left), size = percent => { const x = percent / 100; return (2 * x - 1) * Math.log(x / (1 - x)); }; return { feed, work: size(rich) + (feed - 1) * size(left) - feed * size(NATURAL), pounds: feed * OXIDE }; }
	const power = burn => burn * 24 * 0.33;  // MWh of electricity from 1 kg of fuel, at so many MW-days a kg of heat

	// ── The rest ──
	const answer = (price, less, stretch) => price * (1 - less / 100) ** (1 / -stretch);  // the price after supply drops so many %, where buyers cut 'stretch' % for each 1% rise
	const abroad = (price, rate, cost) => price * rate - cost;  // C$ margin: a U.S. price, how many C$ a U.S. dollar buys, and a C$ cost
	const doubled = (growth, years) => (1 + growth / 100) ** years;
	const mixed = (fresh, old, share) => fresh * (1 - share / 100) + old * share / 100;

	return { bond, WORKS, balance, ship, curve, carry, hedge, floor, CPI, YEARS, real, bunched, bunchedName, life, daily, scaled, worth, swings, even, basket, NATURAL, OXIDE, fuel, power, answer, abroad, doubled, mixed };
})();
