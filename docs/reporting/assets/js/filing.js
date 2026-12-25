// The sums: dates, drill intervals, assessment work, and reading a draft. Nothing here touches the page.
//   date, plus, write     read yyyy-mm-dd, add days, and write one with its weekday
//   year                  a public company's filing dates, from its year-end
//   report                does this need a technical report, by when, and must it be independent?
//   intervals             joins assays into intervals over a cut-off, with the rich part inside each
//   need, credit, split   assessment work in Saskatchewan: what a claim needs, what counts, and sharing it out
//   read                  goes through a draft news release for words to fix and things left out
const Filing = (function () {
	const { CLAIM, TRIGGERS, WORDS, WANTED } = Papers, DAY = 864e5, DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
	function date(text) {
		const got = String(text ?? '').trim().match(/^(\d{4})[-/. ](\d{1,2})[-/. ](\d{1,2})$/); if (!got) return null;
		const [year, month, day] = got.slice(1).map(Number), made = new Date(Date.UTC(year, month - 1, day)); return made.getUTCMonth() === month - 1 && made.getUTCDate() === day && year > 1900 && year < 2200 ? made : null;
	}
	const plus = (from, days) => new Date(from.getTime() + days * DAY), iso = at => at.toISOString().slice(0, 10), weekday = at => DAYS[at.getUTCDay()], isWeekend = at => [0, 6].includes(at.getUTCDay());
	// The end of the month, so many months after another month's end
	const monthEnd = (from, months) => new Date(Date.UTC(from.getUTCFullYear(), from.getUTCMonth() + months + 1, 0));

	// kind: 'venture', 'senior', or 'half' (a venture issuer in the half-yearly pilot)
	function year(end, kind) {
		const [annual, interim] = kind === 'senior' ? [90, 45] : [120, 60], isMonthEnd = monthEnd(end, 0).getTime() === end.getTime(), quarter = n => isMonthEnd ? monthEnd(end, n * 3) : new Date(Date.UTC(end.getUTCFullYear(), end.getUTCMonth() + n * 3, end.getUTCDate()));
		return [{ name: 'Yearly statements and MD&A', ends: end, days: annual }, ...(kind === 'senior' ? [{ name: 'Annual information form', ends: end, days: 90 }] : []), ...[1, 2, 3].filter(n => kind !== 'half' || n === 2).map(n => ({ name: `${['First', 'Second', 'Third'][n - 1]} quarter`, ends: quarter(n), days: interim }))].map(one => ({ ...one, due: plus(one.ends, one.days) }));
	}

	// material: does the property matter to the company? covered: does a filed report already cover it? doubled: twice as much, or more?
	function report({ what, material = true, covered = false, doubled = false }) {
		const one = TRIGGERS.find(({ id }) => id === what), no = why => ({ need: false, why });
		if (!one.need) return no(one.why); if (!material) return no('Only properties that matter to the company as a whole count.'); if (covered) return no('A report that’s already filed can do, if nothing important has changed since, and it meets the rule on independence.');
		return { need: true, due: one.due, why: one.why, alone: one.alone === 'yes' ? 'yes' : doubled ? 'yes' : 'no' };
	}

	// rows: [{ from, to, grade }]. waste: the longest run under the cut-off that may be left inside. least: the shortest one worth reporting. rich: the cut-off for “including”
	const average = rows => { const long = rows.reduce((sum, { from, to }) => sum + to - from, 0); return { long, grade: rows.reduce((sum, { from, to, grade }) => sum + (to - from) * grade, 0) / long }; };
	function intervals(rows, { cut, waste = 0, least = 0, rich = null }) {
		const all = [...rows].sort((a, b) => a.from - b.from), blocks = []; let run = null;
		// Runs of samples over the cut-off, with nothing missing between them
		for (const [i, row] of all.entries()) { const joins = i && Math.abs(all[i - 1].to - row.from) < 1e-6; if (row.grade >= cut) { if (run && joins) run.rows.push(row); else blocks.push(run = { rows: [row], first: i }); run.last = i; } else run = null; }
		const made = [];
		for (const block of blocks) {
			const last = made.at(-1), between = last ? all.slice(last.last + 1, block.first) : [], whole = last ? [...last.rows, ...between, ...block.rows] : [], solid = whole.every((row, i) => !i || Math.abs(whole[i - 1].to - row.from) < 1e-6);
			if (last && solid && between.reduce((sum, { from, to }) => sum + to - from, 0) <= waste + 1e-9 && average(whole).grade >= cut) { last.rows = whole; last.last = block.last; } else made.push({ rows: [...block.rows], first: block.first, last: block.last });
		}
		return made.map(({ rows }) => {
			const { long, grade } = average(rows), metal = long * grade, best = rows.reduce((a, b) => (b.to - b.from) * b.grade > (a.to - a.from) * a.grade ? b : a), rest = rows.filter(row => row !== best), inside = rich ? intervals(rows, { cut: rich }).sort((a, b) => b.metal - a.metal).filter(one => one.long < long - 1e-6)[0] ?? null : null;
			return { from: rows[0].from, to: rows.at(-1).to, long, grade, metal, count: rows.length, best, share: (best.to - best.from) * best.grade / metal, without: rest.length ? average(rest).grade : 0, waste: rows.filter(row => row.grade < cut).reduce((sum, { from, to }) => sum + to - from, 0), inside };
		}).filter(({ long }) => long >= least - 1e-9);
	}

	// What a claim needs in its nth year
	function need(hectares, nth) { const [, rate, least] = CLAIM.rates.filter(([from]) => nth >= from).at(-1); return rate ? Math.max(least, hectares * rate) : 0; }
	// What counts, of what was spent. The cap on office costs is a share of everything else that counts
	function credit({ field = 0, travel = 0, office = 0, airborne = 0 }) {
		const air = airborne * CLAIM.airborne, travelled = Math.min(travel, (field + airborne) * CLAIM.travel), before = field + air + travelled, offices = Math.min(office, before * CLAIM.admin);
		return { total: before + offices, travel: travelled, office: offices, air, lost: travel - travelled + office - offices, spent: field + travel + office + airborne };
	}
	// How many years, from this one, some credit would cover
	function lasts(credit, hectares, nth) { let left = credit, years = 0; while (years < CLAIM.carry && left >= need(hectares, nth + years) - 1e-9) { left -= need(hectares, nth + years); years++; } return { years, left }; }
	// claims: [{ name, hectares, nth, units }]. The cost of each unit is the same everywhere
	function split(total, claims) {
		const units = claims.reduce((sum, one) => sum + one.units, 0), each = total / units, made = claims.map(one => { const spent = one.units * each, needs = need(one.hectares, one.nth); return { ...one, spent, needs, over: spent - needs }; }), needs = made.reduce((sum, one) => sum + one.needs, 0), hectares = claims.reduce((sum, one) => sum + one.hectares, 0);
		return { each, claims: made, needs, over: total - needs, hectares, short: made.filter(({ over }) => over < -0.5), fits: hectares <= CLAIM.group };
	}

	function read(text) {
		const plain = String(text).replace(/\s+/g, ' ').trim(), hasGrades = /\d ?(g\/t|gpt|ppm|ppb|oz\/t|% ?(cu|zn|pb|ni|u3o8|li2o|copper|zinc|lead|nickel))/i.test(plain);
		const found = WORDS.map(({ id, kind, name, why, find, skip, unless }) => {
			if (unless?.test(plain)) return null; const spots = [...plain.matchAll(find)].filter(({ index }) => !skip?.test(plain.slice(Math.max(0, index - 12), index + 18))).map(({ 0: words, index }) => { const start = plain.lastIndexOf(' ', Math.max(0, index - 28)) + 1, end = plain.indexOf(' ', index + words.length + 22); return { words, near: `${start > 0 ? '…' : ''}${plain.slice(start, end < 0 ? undefined : end).replace(/[.,;:]+$/, '')}${end < 0 ? '' : '…'}` }; });
			return spots.length ? { id, kind, name, why, spots } : null;
		}).filter(Boolean);
		const missing = WANTED.filter(({ find, results }) => (!results || hasGrades) && !find.test(plain)).map(({ id, name, why }) => ({ id, name, why }));
		return { found, missing, hasGrades, words: plain ? plain.split(' ').length : 0 };
	}
	return { date, plus, iso, weekday, isWeekend, year, report, average, intervals, need, credit, lasts, split, read };
})();
