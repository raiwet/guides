// The maths. Nothing here touches the page.
const Chemistry = (function () {
	const { WEIGHTS, OXIDES, ORDER } = Elements;
	const sum = list => list.reduce((total, value) => total + value, 0), mean = list => sum(list) / list.length;

	// ── Formulas ─────────────────────────────────
	// { Cu: 1, Fe: 1, S: 2 } from CuFeS2. Null if it isn't a formula of elements we know
	function atoms(formula) {
		const found = {};
		if (!/^([A-Z][a-z]?\d*(\.\d+)?)+$/.test(formula)) return null;
		for (const [, element, count] of formula.matchAll(/([A-Z][a-z]?)(\d*(?:\.\d+)?)/g)) { if (!WEIGHTS[element]) return null; found[element] = (found[element] || 0) + (count === '' ? 1 : Number(count)); }
		return found;
	}
	const weight = formula => sum(Object.entries(atoms(formula)).map(([element, count]) => WEIGHTS[element] * count));
	const share = (element, formula) => (atoms(formula)[element] || 0) * WEIGHTS[element] / weight(formula);  // of its weight, from 0 to 1
	const elementOf = oxide => Object.keys(atoms(oxide)).find(element => element !== 'O');
	const TOTAL_IRON = 2 * weight('FeO') / weight('Fe2O3');  // Fe2O3 to FeO

	// How much is in one ppm, for each unit. Troy ounces per short ton
	const UNITS = { '%': 1e4, ppm: 1, 'g/t': 1, ppb: 1e-3, 'oz/ton': 31.1034768 / 0.90718474 };

	// ── Patterns ─────────────────────────────────
	// Eu/Eu* is how far europium is from where samarium and gadolinium say it should be
	function patternNumbers(values, chondrite, mantle) {
		const by = (norm, element) => values[element] > 0 ? values[element] / norm[element] : NaN, ratio = (one, two) => by(chondrite, one) / by(chondrite, two);
		const found = { 'La/Yb': ratio('La', 'Yb'), 'La/Sm': ratio('La', 'Sm'), 'Gd/Yb': ratio('Gd', 'Yb'), 'Eu/Eu*': by(chondrite, 'Eu') / Math.sqrt(by(chondrite, 'Sm') * by(chondrite, 'Gd')), 'Ce/Ce*': by(chondrite, 'Ce') / Math.sqrt(by(chondrite, 'La') * by(chondrite, 'Pr')), 'Nb/Nb*': by(mantle, 'Nb') / Math.sqrt(by(mantle, 'Th') * by(mantle, 'La')) };
		return Object.fromEntries(Object.entries(found).filter(([, value]) => Number.isFinite(value)));
	}
	// What's left in the melt as crystals are taken away: Rayleigh's law. left is from 0 to 1
	const inMelt = (preference, left) => left ** (preference - 1);

	// ── Alteration ───────────────────────────────
	const ironOf = ({ FeO = 0, Fe2O3 = 0 }) => FeO + Fe2O3 * TOTAL_IRON;
	const ishikawa = ({ K2O, MgO, Na2O, CaO }) => 100 * (K2O + MgO) / (K2O + MgO + Na2O + CaO);
	const chloriteIndex = rock => { const iron = ironOf(rock); return 100 * (rock.MgO + iron) / (rock.MgO + iron + rock.Na2O + rock.K2O); };
	const weathering = rock => { const [Al2O3, CaO, Na2O, K2O] = ['Al2O3', 'CaO', 'Na2O', 'K2O'].map(oxide => rock[oxide] / weight(oxide)); return 100 * Al2O3 / (Al2O3 + CaO + Na2O + K2O); };

	// ── Gains and losses (Gresens, in Grant's form) ──
	// What didn't move says how much rock is left: fresh over altered. Every 100 g of fresh rock became scale × 100 g
	function gains(fresh, altered, still) {
		const ratios = still.map(name => fresh[name] / altered[name]), scale = Math.exp(mean(ratios.map(Math.log)));
		const changes = Object.fromEntries(Object.keys(fresh).filter(name => name in altered).map(name => [name, { change: scale * altered[name] - fresh[name], percent: fresh[name] > 0 ? 100 * (scale * altered[name] / fresh[name] - 1) : NaN }]));
		return { scale, massChange: 100 * (scale - 1), spread: 100 * (Math.max(...ratios) - Math.min(...ratios)), changes };
	}

	// ── Sampling ─────────────────────────────────
	const grainWeight = across => Math.PI / 6 * (across / 10) ** 3 * 19.3;  // grams, for a ball of gold this many mm across
	const grainsIn = (grade, grams, across) => grade * grams / 1e6 / grainWeight(across);
	const chanceOf = (count, expected) => { let chance = Math.exp(-expected); for (let i = 1; i <= count; i++) chance *= expected / i; return chance; };  // Poisson
	const bell = value => { const t = 1 / (1 + 0.2316419 * Math.abs(value)), tail = Math.exp(-value * value / 2) / Math.sqrt(2 * Math.PI) * t * (0.31938153 + t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429)))); return value > 0 ? 1 - tail : tail; };  // share of a normal curve below this many standard deviations

	// ── Standards and duplicates ─────────────────
	// Out past 3 standard deviations, or two in a row past 2 on the same side
	function checkStandard(values, expected, deviation) {
		const off = values.map(value => (value - expected) / deviation);
		const failed = off.map((z, i) => Math.abs(z) > 3 ? 'far' : [i - 1, i + 1].some(j => j in off && Math.abs(z) > 2 && Math.abs(off[j]) > 2 && z * off[j] > 0) ? 'pair' : '');
		return { off, failed, bias: 100 * (mean(values) - expected) / expected };
	}
	// Average coefficient of variation, from pairs (Stanley and Lawie)
	const pairSpread = pairs => 100 * Math.sqrt(2 * mean(pairs.map(([a, b]) => ((a - b) / (a + b)) ** 2)));

	// ── Background ───────────────────────────────
	const quantile = (sorted, at) => { const place = (sorted.length - 1) * at, low = Math.floor(place); return sorted[low] + (place - low) * ((sorted[low + 1] ?? sorted[low]) - sorted[low]); };
	const median = list => quantile([...list].sort((a, b) => a - b), 0.5);
	const robustSpread = (list, middle = median(list)) => 1.4826 * median(list.map(value => Math.abs(value - middle)));
	// Median plus two robust standard deviations, on the logs if they're all above zero
	function threshold(values, useLogs) {
		const used = useLogs ? values.map(Math.log10) : values, middle = median(used), spread = robustSpread(used), back = value => useLogs ? 10 ** value : value;
		return { median: median(values), threshold: back(middle + 2 * spread), flat: spread === 0 };
	}
	// Hawkes: what a stream sample shows, from the ground above it. Areas in the same unit
	const downstream = (source, background, sourceArea, catchment) => (source * sourceArea + background * (catchment - sourceArea)) / catchment;

	// ── Drill intercepts ─────────────────────────
	// rows are { from, to, grade }. Joins runs above the cut-off when what's between them is short enough,
	// and only if what's joined still averages above it. Ground with no assay counts as zero
	function intercepts(rows, { cutoff, waste = 0, least = 0, cap = Infinity }) {
		const all = [], sorted = [...rows].sort((a, b) => a.from - b.from);
		let at = sorted.length ? sorted[0].from : 0;
		for (const { from, to, grade } of sorted) { if (from - at > 1e-6) all.push({ from: at, to: from, grade: 0, missing: true }); all.push({ from, to, grade: Math.min(grade, cap), uncut: grade }); at = to; }
		const long = ({ from, to }) => to - from, metal = list => sum(list.map(row => long(row) * row.grade)), length = list => sum(list.map(long));
		const runs = [];
		all.forEach((row, i) => { if (row.grade < cutoff || row.missing) return; const last = runs.at(-1); if (last && last.end === i - 1) last.end = i; else runs.push({ start: i, end: i }); });
		const joined = [];
		for (const run of runs) {
			const last = joined.at(-1);
			if (last) { const between = all.slice(last.end + 1, run.start), whole = all.slice(last.start, run.end + 1); if (length(between) <= waste + 1e-6 && metal(whole) / length(whole) >= cutoff) { last.end = run.end; continue; } }
			joined.push({ ...run });
		}
		return joined.map(({ start, end }) => {
			const inside = all.slice(start, end + 1), best = inside.reduce((a, b) => long(b) * b.grade > long(a) * a.grade ? b : a), total = metal(inside), size = length(inside);
			return { from: all[start].from, to: all[end].to, length: size, grade: total / size, best, bestShare: long(best) * best.grade / total, rest: size - long(best) > 1e-6 ? (total - long(best) * best.grade) / (size - long(best)) : null, missing: inside.some(row => row.missing) };
		}).filter(({ length }) => length >= least - 1e-6);
	}

	// ── Reading what's pasted ────────────────────
	// A result under the detection limit (<5) counts as half of it. Over the limit (>100) counts as the limit
	function reading(text) {
		const match = String(text).trim().replace(/\u2212/g, '-').match(/^([<>]?)\s*(-?\d*\.?\d+(?:e-?\d+)?)$/i);
		return match ? { value: match[1] === '<' ? Number(match[2]) / 2 : Number(match[2]), under: match[1] === '<', over: match[1] === '>' } : null;
	}
	const cells = line => (line.includes('\t') ? line.split('\t') : line.trim().replace(/([<>])\s+/g, '$1').split(/[\s,;]+/)).map(cell => cell.trim()).filter((cell, i, all) => cell !== '' || all.length > 1 && line.includes('\t'));
	const UNIT_WORD = /^\(?\[?(ppm|ppb|pct|wt\.?%?|wt%|%|g\/t)\]?\)?$/i;
	// La, La_ppm, "La (ppm)" or K2O_%: the element or oxide it is, and what one of it is in ppm of the element
	function column(text) {
		const [, name, unit = ''] = text.trim().match(/^([A-Z][A-Za-z0-9]*)[\s_\-(\[]*(ppm|ppb|pct|%|wt.*)?[\])]*$/) || [], isOxide = OXIDES.includes(name);
		if (/^LOI\b/.test(text.trim())) return { name: 'LOI', element: 'LOI', toElement: 1e4 };  // what burned off isn't one element, but it counts in the total
		if (!name || !(isOxide || WEIGHTS[name] || ORDER.multi.includes(name))) return null;
		const times = /ppb/i.test(unit) ? 1e-3 : /pct|%|wt/i.test(unit) || (isOxide && !/ppm/i.test(unit)) ? 1e4 : 1;
		return { name, element: isOxide ? elementOf(name) : name, toElement: times * (isOxide ? share(elementOf(name), name) : 1) };
	}
	// Rows with names across the top, or one name and number on each line. Gives [{ name, values: { La: 12 } }]
	// A unit beside the name, on the row under it, or beside the number is used, so values are always in ppm, or percent for oxides
	const inOwn = name => name && { ...name, times: name.toElement / column(name.name).toElement }, withUnit = (name, unit) => name && (column(`${name.name}_${unit.replace(/[()[\]]/g, '').replace(/^g\/t$/i, 'ppm')}`) ?? name);
	function samples(text) {
		const rows = text.split('\n').map(cells).filter(line => line.some(cell => cell !== '')), isUnits = line => line.some(cell => UNIT_WORD.test(cell)) && line.every(cell => cell === '' || UNIT_WORD.test(cell) || !/\d/.test(cell) && !column(cell));
		const heads = rows.findIndex(line => line.filter(column).length > 2), out = [];
		if (heads >= 0) {
			let names = rows[heads].map(column), body = rows.slice(heads + 1);
			const first = names.findIndex(Boolean);
			if (body.length && isUnits(body[0])) { const units = body[0], shift = units.length - names.length; names = names.map((name, i) => name && UNIT_WORD.test(units[i + shift] ?? '') ? withUnit(name, units[i + shift]) : name); body = body.slice(1); }
			names = names.map(inOwn);
			body.filter(line => !isUnits(line)).forEach((line, i) => {
				const shift = line.length - names.length, values = {};  // more than none when there's a name on each row, but nothing above it
				names.forEach((name, j) => { const read = name && reading(line[j + shift] ?? ''); if (read) values[name.name] = read.value * name.times; });
				if (Object.keys(values).length) out.push({ name: line.slice(0, first + shift).join(' ') || `Sample ${i + 1}`, values });
			});
			return out;
		}
		const values = {};
		for (const line of rows) { const unit = line.slice(1).find(cell => UNIT_WORD.test(cell)), found = column(line[0]), name = inOwn(unit ? withUnit(found, unit) : found), read = name && line.slice(1).map(reading).find(Boolean); if (read) values[name.name] = read.value * name.times; }
		return Object.keys(values).length ? [{ name: 'Your rock', values }] : [];
	}
	// Iron given both ways, as FeO and Fe2O3, is added up. Anything else given twice is the same thing twice
	const inPpm = values => { const out = {}; for (const [name, value] of Object.entries(values)) { const { element, toElement } = column(name), isBoth = /^Fe\d?O/.test(name) && 'FeO' in values && 'Fe2O3' in values; out[element] = value * toElement + (isBoth ? out[element] ?? 0 : 0); } return out; };

	return { sum, mean, atoms, weight, share, elementOf, UNITS, patternNumbers, inMelt, ironOf, ishikawa, chloriteIndex, weathering, gains, grainWeight, grainsIn, chanceOf, bell, checkStandard, pairSpread, quantile, median, robustSpread, threshold, downstream, intercepts, reading, cells, column, samples, inPpm };
})();
