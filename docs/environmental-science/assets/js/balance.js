// The sums: air quality, warming, footprints, lakes, oxygen in rivers, erosion, dose, how fast things fade, acid rock and
// counting species. Where each one comes from is in about/environmental-science.md. Nothing here touches the page.
const Balance = (function () {
	// ── Air ──
	// Canada's Air Quality Health Index (Stieb and others, 2008), from three-hour averages: ozone and nitrogen dioxide in
	// ppb, fine particles in µg/m³. In heavy smoke, the last hour's particles over 10, rounded up, is used if it's higher
	function airIndex({ ozone = 0, nitrogen = 0, particles = 0, hour = null }) {
		const part = (value, rate) => 1000 / 10.4 * (Math.exp(rate * value) - 1), parts = { ozone: part(ozone, 0.000537), nitrogen: part(nitrogen, 0.000871), particles: part(particles, 0.000487) }, sum = parts.ozone + parts.nitrogen + parts.particles, usual = Math.max(1, Math.round(sum)), smoke = hour === null ? 0 : Math.ceil(hour / 10 - 1e-9), index = Math.max(usual, smoke);
		return { index, usual, smoke, parts, sum, risk: index > 10 ? 'very high' : index >= 7 ? 'high' : index >= 4 ? 'moderate' : 'low' };
	}
	// A gas, from parts per billion to micrograms in a cubic metre at 25 °C, and back
	const toMass = (ppb, weight) => ppb * weight / 24.45, toParts = (mass, weight) => mass * 24.45 / weight;

	// ── Climate ──
	const SIGMA = 5.670374e-8;
	// How warm a planet is, in °C. sun in W/m², white is the share of light sent back, and blanket how much heat its air catches, 0 to 1
	const planet = ({ sun = 1361, white = 0.3, blanket = 0 }) => (sun * (1 - white) / 4 / SIGMA) ** 0.25 * (2 / (2 - blanket)) ** 0.25 - 273.15;
	// What more carbon dioxide does: watts on each square metre, and the warming once it's settled. each is °C for a doubling
	const warming = ({ now, before = 278, each = 3 }) => ({ push: 5.35 * Math.log(now / before), warm: each * Math.log2(now / before) });
	// Something with a flow in and a share flowing out each year. Gives its level, year by year
	function tub({ start, into, share, years }) { const all = [start]; for (let i = 0; i < years; i++) all.push(all.at(-1) + into - all.at(-1) * share); return all; }

	// ── Water ──
	// The most oxygen that water can hold at sea level, mg/L (Benson and Krause, the one in Standard Methods), thinned for height
	function oxygen(warm, high = 0) { const t = warm + 273.15; return Math.exp(-139.34411 + 1.575701e5 / t - 6.642308e7 / t ** 2 + 1.2438e10 / t ** 3 - 8.621949e11 / t ** 4) * (1 - high / 44330) ** 5.25; }
	// Oxygen in a river below a sewage pipe, after Streeter and Phelps. waste is what it'll use up in mg/L, once mixed. eats and
	// mixes are per day at 20 °C. Gives oxygen on any day, and the lowest
	function sag({ warm, waste, short = 0, eats = 0.3, mixes = 0.6, high = 0 }) {
		const full = oxygen(warm, high), k = eats * 1.047 ** (warm - 20), r0 = mixes * 1.024 ** (warm - 20), r = Math.abs(r0 - k) < 1e-6 ? r0 + 1e-5 : r0, missing = day => k * waste / (r - k) * (Math.exp(-k * day) - Math.exp(-r * day)) + short * Math.exp(-r * day);
		const inside = waste > 0 ? r / k * (1 - short * (r - k) / (k * waste)) : 0, worst = inside > 1e-9 && inside !== 1 ? Math.max(0, Math.log(inside) / (r - k)) : 0;
		return { full, at: day => Math.max(0, full - missing(day)), worst, low: Math.max(0, full - missing(worst)) };
	}
	// Carlson's index for lakes. phosphorus and green (chlorophyll) in µg/L, and clear is how deep a white disc shows, m
	const LAKES = [[40, 'Clear, with little in it', 'oligotrophic'], [50, 'In between', 'mesotrophic'], [70, 'Green, with plenty of algae', 'eutrophic'], [Infinity, 'Pea soup', 'hypereutrophic']];
	const lakeKind = index => { const [, name, word] = LAKES.find(([most]) => index < most); return { name, word }; };
	function lake({ phosphorus, green, clear }) { const parts = {}; if (phosphorus > 0) parts.phosphorus = 14.42 * Math.log(phosphorus) + 4.15; if (green > 0) parts.green = 9.81 * Math.log(green) + 30.6; if (clear > 0) parts.clear = 60 - 14.41 * Math.log(clear); const all = Object.values(parts), index = all.reduce((a, b) => a + b, 0) / all.length; return { parts, index, ...lakeKind(index) }; }

	// ── Land ──
	// Soil washed off in a year, t/ha: the Universal Soil Loss Equation, in metric. slope in %, long in m
	const steep = ({ slope, long }) => { const turn = Math.atan(slope / 100), power = slope < 1 ? 0.2 : slope < 3 ? 0.3 : slope < 5 ? 0.4 : 0.5; return (long / 22.13) ** power * (65.41 * Math.sin(turn) ** 2 + 4.56 * Math.sin(turn) + 0.065); };
	const erosion = ({ rain, soil, slope, long, cover, care = 1 }) => rain * soil * steep({ slope, long }) * cover * care;

	// ── Things that don't belong ──
	// What's left after a while, if half goes in each half-life, and how long until it's down to a level
	const left = ({ start, half, time }) => start * 0.5 ** (time / half), until = ({ start, half, level }) => level >= start ? 0 : half * Math.log2(start / level);
	// Swallowed with soil: mg for each kg of the person, each day. soil in mg/kg, eaten in mg a day
	const PEOPLE = { toddler: { name: 'A toddler', weight: 16.5, eats: 80 }, adult: { name: 'An adult', weight: 70.7, eats: 20 } };
	const dose = ({ soil, eats, weight, days = 365 }) => soil * eats / 1e6 / weight * days / 365;
	// How much a level grows, up a food chain
	const climb = (start, times) => times.reduce((all, one) => [...all, all.at(-1) * one], [start]);

	// ── Rock that makes acid ──
	// sulphur is % as sulphide. Everything's in kg of calcite for each tonne. Going by the ratio in MEND's prediction manual (2009)
	function acid({ sulphur, buffer }) { const makes = sulphur * 31.25, ratio = makes > 0 ? buffer / makes : Infinity; return { makes, net: buffer - makes, ratio, kind: ratio < 1 ? 'acid' : ratio <= 2 ? 'unsure' : 'safe' }; }

	// ── Counting what lives there ──
	function variety(counts) { const all = counts.filter(count => count > 0), sum = all.reduce((a, b) => a + b, 0), shares = all.map(count => count / sum), shannon = -shares.reduce((total, p) => total + p * Math.log(p), 0); return { kinds: all.length, sum, shannon: Math.max(0, shannon), even: all.length > 1 ? shannon / Math.log(all.length) : 1, like: Math.exp(shannon), simpson: 1 - shares.reduce((total, p) => total + p * p, 0) }; }

	return { airIndex, toMass, toParts, planet, warming, tub, oxygen, sag, lake, lakeKind, LAKES, steep, erosion, left, until, PEOPLE, dose, climb, acid, variety };
})();
