// How a sheet of hot rock, like a dyke or a sill, cools and heats what's beside it. Shared by the Igneous and
// Metamorphic Guides. Nothing here touches the page.
//
// Plain conduction, with no water moving and nothing allowed for the heat given off as crystals grow (which makes real
// ones slower and hotter, by up to about half). After Jaeger, and Carslaw and Jaeger (1959).
//   wide and away are in metres, time in years, and heat in °C. away is from the edge of the sheet, or below 0 inside it
const Heat = (function () {
	const YEAR = 365.25 * 86400, SPREAD = 1e-6;  // how fast heat spreads through rock, m²/s
	// The error function: Abramowitz and Stegun 7.1.26, good to about 0.0000002
	function erf(x) { const t = 1 / (1 + 0.3275911 * Math.abs(x)), y = 1 - ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x); return x < 0 ? -y : y; }
	// How hot it is at a spot, at a time
	function sheet({ wide, magma, rock, away, years }) {
		const half = wide / 2, x = half + away, long = 2 * Math.sqrt(SPREAD * years * YEAR);
		if (!(years > 0)) return away < 0 ? magma : away === 0 ? (magma + rock) / 2 : rock;
		return rock + (magma - rock) / 2 * (erf((half - x) / long) + erf((half + x) / long));
	}
	// The hottest a spot ever gets, and when. Heat rises, then falls, so it's found by closing in on it
	function peak({ wide, magma, rock, away }) {
		if (away <= 0) return { heat: away === 0 ? (magma + rock) / 2 : magma, years: 0 };
		const natural = (wide / 2) ** 2 / SPREAD / YEAR, at = power => sheet({ wide, magma, rock, away, years: natural * 10 ** power });
		let [low, high] = [-6, 8];
		for (let i = 0; i < 120; i++) { const one = low + (high - low) / 3, two = high - (high - low) / 3; if (at(one) < at(two)) low = one; else high = two; }
		return { heat: at((low + high) / 2), years: natural * 10 ** ((low + high) / 2) };
	}
	// Years until the middle is down to some heat
	function middle({ wide, magma, rock, to }) {
		const natural = (wide / 2) ** 2 / SPREAD / YEAR; let [low, high] = [-4, 10];
		if (!(to > rock) || to >= magma) return to >= magma ? 0 : Infinity;
		for (let i = 0; i < 80; i++) { const at = (low + high) / 2; if (sheet({ wide, magma, rock, away: -wide / 2, years: natural * 10 ** at }) > to) low = at; else high = at; }
		return natural * 10 ** ((low + high) / 2);
	}
	// A length of time in words
	const write = years => { const { say, whole } = Draw, days = years * 365.25; return years >= 1e6 ? `${say(years / 1e6, 2)} million years` : years >= 2 ? `${whole(Number(years.toPrecision(2)))} years` : days >= 60 ? `${whole(days / 30.44)} months` : days >= 2 ? `${whole(days)} days` : days * 24 >= 2 ? `${whole(days * 24)} hours` : `${whole(Math.max(1, days * 1440))} minutes`; };
	return { sheet, peak, middle, write, YEAR };
})();
