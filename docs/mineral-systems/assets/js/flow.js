// The sums: how much rock and water an ore needs, how long, whether it's still there, and what evidence is worth.
// Nothing here touches the page. Metal is in tonnes, rock and water in cubic km, and grades in parts per million.
const Flow = (function () {
	const ROCK = 2.7e9, YEAR = 31557600;  // tonnes in a cubic km of rock, and seconds in a year
	const richer = (grade, crust) => grade / crust;
	// How much rock had to give up its metal. ppm is what the rock had, out is the share it lost, and caught is the share of that in the ore
	function source({ metal, ppm, out = 50, caught = 10 }) { const each = ROCK * ppm / 1e6 * out / 100, rock = metal / (each * caught / 100); return { each, rock, side: Math.cbrt(rock) }; }
	// How much water had to come through. ppm is what the water carried, and dropped is the share it left behind
	function water({ metal, ppm, dropped = 50 }) { const tonnes = metal / (ppm / 1e6 * dropped / 100); return { tonnes, volume: tonnes / 1e9 }; }
	const years = (tonnes, rate) => tonnes * 1000 / rate / YEAR;  // rate in kg a second
	const share = ({ ore, volume }) => ore / volume;
	// Rock coming up as the top's worn off. A mm a year is a km in a million years
	function worn({ deep, rate, age }) { const gone = rate * age; return { gone, left: deep - gone, when: rate > 0 ? deep / rate : Infinity }; }
	// Weights of evidence (Bonham-Carter and others). cells and found are the whole map's; on and hit are where the clue is
	function weights({ cells, found, on, hit }) {
		const miss = found - hit, off = cells - on, bare = on - hit, blank = off - miss, plus = Math.log((hit / found) / (bare / (cells - found))), minus = Math.log((miss / found) / (blank / (cells - found))), error = Math.sqrt(1 / hit + 1 / miss + 1 / bare + 1 / blank), prior = found / cells, odds = prior / (1 - prior), back = value => value / (1 + value);
		return { plus, minus, contrast: plus - minus, error, sure: (plus - minus) / error, prior, on: back(odds * Math.exp(plus)), off: back(odds * Math.exp(minus)), lift: (hit / found) / (on / cells) };
	}
	// What to think after some clues. Each is how many times more often it's seen where there's ore than where there isn't
	const after = (chance, times) => { const odds = times.reduce((all, one) => all * one, chance / (1 - chance)); return odds / (1 + odds); };
	const chain = parts => parts.reduce((all, one) => all * one, 1);
	// The belt has to work, and then each prospect. The first is shared: if it fails, they all do
	const play = ({ shared, each, many }) => ({ one: shared * each, any: shared * (1 - (1 - each) ** many), wrong: 1 - (1 - shared * each) ** many });
	// A rough sketch of how much copper hot salty water holds as it cools. Its shape's from fluid inclusions at Bingham (Landtwing and others, 2005)
	const holds = temp => 100 / (1 + Math.exp((385 - temp) / 16));
	return { ROCK, YEAR, richer, source, water, years, share, worn, weights, after, chain, play, holds };
})();
