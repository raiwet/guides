// The sums: odds, time, money, tailings, covers and lakes. Money is in millions unless it says otherwise. Nothing here touches the page.
const Project = (function () {
	const sum = list => list.reduce((a, b) => a + b, 0);

	// ── Odds ── chances is a list of fractions, one for each stage
	const reach = chances => chances.reduce((all, one) => [...all, all.at(-1) * one], [1]);  // how many of one are left after each stage
	const needed = (chance, sure) => chance <= 0 ? Infinity : chance >= 1 ? 1 : Math.ceil(Math.log(1 - sure) / Math.log(1 - chance) - 1e-9);  // tries for at least one success

	// ── Time ── stages: [{ name, years, overlap }]. overlap is how many years before the last one ends that it starts
	function schedule(start, stages) { let end = start; return stages.map(({ name, years, overlap = 0 }) => { const from = Math.max(start, end - overlap), to = from + years; end = Math.max(end, to); return { name, from, to }; }); }

	// ── Estimates ── How far off each kind of study usually is, and its usual contingency, as fractions. Ranges differ between companies
	const STUDIES = { scoping: { name: 'Scoping study or PEA', low: -0.35, high: 0.5, contingency: [0.25, 0.4], design: 'Under 5% of the engineering' }, pre: { name: 'Pre-feasibility study', low: -0.2, high: 0.25, contingency: [0.15, 0.25], design: 'About 5 to 20%' }, full: { name: 'Feasibility study', low: -0.1, high: 0.15, contingency: [0.1, 0.15], design: 'About 20 to 40%' } };

	// ── Money ──
	// A mine's cash, year by year, from the decision to build. Spending is even over the build. Closing is paid in the year after the last ore.
	// ramp is the share of full production in each of the first years
	function cash({ build, years, yearly, life, close = 0, sustain = 0, over = 0, delay = 0, ramp = [1] }) { const long = years + delay, all = Array.from({ length: Math.ceil(long - 1e-9) }, (_, i) => -build * (1 + over) * Math.min(1, long - i) / long); for (let i = 0; i < life; i++) all.push(yearly * (ramp[i] ?? 1) - sustain); all.push(-close); return all; }
	const npv = (rate, flows) => sum(flows.map((one, i) => one / (1 + rate) ** (i + 1)));  // money at the end of each year
	// Closing costs at the end can give a second, meaningless answer below zero. So this only looks above it, and null means it never pays back
	function irr(flows) { if (npv(0, flows) <= 0) return null; let low = 0, high = 10; if (npv(high, flows) > 0) return null; for (let i = 0; i < 100; i++) { const middle = (low + high) / 2; if (npv(middle, flows) > 0) low = middle; else high = middle; } return (low + high) / 2; }
	function payback(flows) { const start = flows.findIndex((one, i) => i && flows[i - 1] < 0 && one > 0); let left = sum(flows.slice(0, Math.max(0, start))); if (start < 0) return null; for (let i = start; i < flows.length; i++) { if (left + flows[i] >= 0) return i - start + -left / flows[i]; left += flows[i]; } return null; }  // years of production until the money's back

	// What to set aside now to pay for care each year, for so many years, or forever. rate is after inflation
	const care = (yearly, rate, years = Infinity) => rate === 0 ? yearly * years : Number.isFinite(years) ? yearly * (1 - (1 + rate) ** -years) / rate : yearly / rate;

	// ── Getting underground ── Metres. slope is a grade, such as 0.15
	const ramp = (depth, slope) => ({ length: depth / Math.sin(Math.atan(slope)), angle: Math.atan(slope) * 180 / Math.PI });

	// ── Waste ── Tonnes and m³. back is the share put underground or in a pit
	const tailings = ({ tonnes, recovered = 0, back = 0, density, deep }) => { const mass = tonnes * (1 - recovered), stored = mass * (1 - back), volume = stored / density; return { mass, stored, volume, hectares: deep ? volume / deep / 10000 : null }; };
	const cover = (hectares, layers) => layers.map(({ thick, each }) => { const volume = hectares * 10000 * thick; return { volume, cost: volume * each }; });
	// A pit filling with water. In millions of m³, mm and hectares. Evaporation uses the lake's full size all the way, so it's a little slow
	function lake({ volume, hectares, rain, evaporation, runoff = 0, ground = 0 }) { const surface = (rain - evaporation) * hectares * 1e-5, gain = surface + runoff + ground; return { gain, years: gain > 0 ? volume / gain : null }; }

	// ── Start-up ── How much of full production comes in each year, if it takes so many years to get there in a straight line from a first rate
	function startup(begin, years, most = 12) { return Array.from({ length: most }, (_, i) => { const at = x => x >= years ? 1 : begin + (1 - begin) * x / years; let all = 0; for (let j = 0; j < 100; j++) all += at(i + (j + 0.5) / 100); return all / 100; }); }

	return { sum, reach, needed, schedule, STUDIES, cash, npv, irr, payback, care, ramp, tailings, cover, lake, startup };
})();
