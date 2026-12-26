// More maths: how ions fit, zones, thermometers, radiation damage, mantle garnets, and amounts of minerals.
// Nothing here touches the page. Where each formula comes from is in about/mineralogy.md.
const Sums = (function () {
	const log = Math.log, toKelvin = degrees => degrees + 273.15, toDegrees = kelvin => kelvin - 273.15;

	// ── How ions fit ──
	const OXYGEN = 1.36;  // Å, with four neighbours (Shannon, 1976)
	// How many neighbours a sphere this size, against its neighbours', has room for (Pauling's first rule)
	const FITS = [[0.155, 2, 'a line'], [0.225, 3, 'a triangle'], [0.414, 4, 'a tetrahedron'], [0.732, 6, 'an octahedron'], [0.9999, 8, 'a cube'], [Infinity, 12, 'close packing']];
	const neighbours = ratio => { const [, count, shape] = FITS.find(([to]) => ratio < to); return { count, shape }; };
	const bond = (charge, count) => charge / count;  // the strength of each bond (his second)
	const mismatch = (one, other) => 100 * Math.abs(one - other) / Math.min(one, other);  // percent of the smaller

	// ── Zones ──
	// The direction two faces share: their edges run along it
	function zone([h, k, l], [a, b, c]) {
		const found = [k * c - l * b, l * a - h * c, h * b - k * a], common = found.map(Math.abs).reduce((one, other) => { while (other) [one, other] = [other, one % other]; return one; }, 0);
		const sign = found.find(Boolean) < 0 ? -1 : 1;  // the same line either way, so written with its first number above zero
		return common ? found.map(value => sign * value / common + 0) : null;
	}
	const isInZone = ([h, k, l], [u, v, w]) => h * u + k * v + l * w === 0;

	// ── Thermometers and barometers: degrees Celsius and kilobars ──
	// Titanium in zircon, in ppm (Ferry and Watson, 2007). silica and titania are activities, 1 with quartz and rutile
	const zircon = (ppm, silica = 1, titania = 1) => toDegrees(4800 / (5.711 - Math.log10(ppm) - Math.log10(silica) + Math.log10(titania)));
	const zirconTitanium = (degrees, silica = 1, titania = 1) => 10 ** (5.711 - 4800 / toKelvin(degrees) - Math.log10(silica) + Math.log10(titania));
	// Titanium in biotite, for 22 oxygens (Henry and others, 2005)
	const biotite = (titanium, magnesium) => { const inside = (log(titanium) + 2.3594 + 1.7283 * magnesium ** 3) / 4.6482e-9; return inside > 0 ? Math.cbrt(inside) : null; };
	// Iron and magnesium between garnet and biotite, each as Mg/Fe by atoms (Ferry and Spear, 1978, in joules and bars)
	const garnetBiotite = (garnet, biotite, kilobars) => toDegrees((52112 + 0.238 * kilobars * 1000) / (19.51 - 3 * 8.3145 * log(garnet / biotite)));
	// Aluminium in hornblende, for 23 oxygens (Mutch and others, 2016), and the older straight line (Schmidt, 1992)
	const hornblende = aluminium => 0.5 + 0.331 * aluminium + 0.995 * aluminium ** 2, hornblendeOld = aluminium => 4.76 * aluminium - 3.01;

	// ── Radiation damage: alpha decays in each gram ──
	const AVOGADRO = 6.02214e23, DECAY = { U238: 1.55125e-10, U235: 9.8485e-10, Th232: 4.9475e-11 };  // a year
	function dose(uranium, thorium, million) {
		const years = million * 1e6, of = (ppm, share, weight, alphas, rate) => alphas * ppm * 1e-6 * share * AVOGADRO / weight * (Math.exp(rate * years) - 1);
		return of(uranium, 0.99275, 238.05, 8, DECAY.U238) + of(uranium, 0.0072, 235.04, 7, DECAY.U235) + of(thorium, 1, 232.04, 6, DECAY.Th232);
	}
	// Murakami and others (1991): stages of damage in zircon
	const damage = alphas => alphas < 3e18 ? 1 : alphas < 8e18 ? 2 : 3;

	// ── Garnet from the mantle (Grütter and others, 2004). Oxides in percent ──
	function garnet({ Cr2O3 = 0, CaO = 0, MgO = 0, FeO = 0, TiO2 = 0, MnO = 0, Na2O = 0 }) {
		const magnesium = MgO / 40.3 / (MgO / 40.3 + FeO / 71.85), intercept = CaO <= 3.375 + 0.25 * Cr2O3 ? 13.5 * CaO / (Cr2O3 + 13.5) : CaO - 0.25 * Cr2O3, curve = 2.13 - 2.1 * magnesium, isIn = (value, from, to) => value >= from && value < to;
		const kind = Cr2O3 < 4 && isIn(intercept, 3.375, 6) && isIn(magnesium, 0.65, 0.85) && TiO2 >= curve && TiO2 < 4 ? 'G1'
			: isIn(Cr2O3, 1, 20) && intercept >= 3 && CaO < 28 && isIn(magnesium, 0.65, 0.9) && TiO2 >= curve && TiO2 < 4 ? 'G11'
			: isIn(Cr2O3, 1, 22) && isIn(intercept, 0, 3.375) && isIn(magnesium, 0.75, 0.95) ? 'G10'
			: isIn(Cr2O3, 1, 20) && isIn(intercept, 3.375, 5.4) && isIn(magnesium, 0.7, 0.9) ? 'G9'
			: isIn(Cr2O3, 1, 20) && intercept >= 5.4 && CaO < 28 && MgO > 5 ? 'G12'
			: isIn(Cr2O3, 1, 4) && isIn(intercept, 3.375, 5.4) && isIn(magnesium, 0.3, 0.7) && TiO2 < curve ? 'G5'
			: Cr2O3 < 1 && isIn(CaO, 2, 6) && isIn(magnesium, 0.3, 0.9) && TiO2 < curve ? 'G4'
			: Cr2O3 < 1 && isIn(CaO, 6, 32) && isIn(magnesium, 0.17, 0.86) && TiO2 < curve && TiO2 < 2 ? 'G3' : 'G0';
		const isDiamond = kind === 'G10' ? Cr2O3 >= 5 + 0.94 * CaO || MnO > 0 && MnO < 0.36 : ['G3', 'G4', 'G5'].includes(kind) && Na2O > 0.07;
		return { kind, isDiamond, magnesium: 100 * magnesium, intercept };
	}

	// ── Amounts ──
	// parts: [{ volume, density, share }]. share is how much of the mineral is the element you want, from 0 to 1.
	// Gives the rock's density, the element's percent by weight, and each mineral's
	function rock(parts) {
		const all = parts.reduce((sum, { volume }) => sum + volume, 0), heavy = parts.reduce((sum, { volume, density }) => sum + volume * density, 0);
		return { density: heavy / all, weights: parts.map(({ volume, density }) => 100 * volume * density / heavy), grade: 100 * parts.reduce((sum, { volume, density, share = 0 }) => sum + volume * density * share, 0) / heavy };
	}
	// Assays to minerals, in percent by weight: copper, nickel, zinc and lead each to one mineral, then the sulphur left to pyrite or pyrrhotite.
	// each: [{ metal, mineral, share, sulphur }]
	function sulphides(assays, each, rest) {
		let left = assays.S ?? null;
		const found = each.filter(({ metal }) => assays[metal] > 0).map(({ metal, mineral, share, sulphur }) => { const percent = assays[metal] / share; if (left !== null) left -= percent * sulphur; return { mineral, percent }; });
		if (left !== null && left > 0.005) found.push({ mineral: rest.mineral, percent: left / rest.sulphur });
		return { found, left };
	}
	// How far off a point count can be: two standard errors, in percent
	const countError = (percent, points) => 2 * Math.sqrt(percent * (100 - percent) / points);
	const pointsFor = (percent, within) => Math.ceil(4 * percent * (100 - percent) / within ** 2);
	// Percent by weight from peak heights, if everything there is counted (Chung, 1974)
	const byPeaks = peaks => { const parts = peaks.map(({ height, ratio }) => height / ratio), all = parts.reduce((a, b) => a + b, 0); return parts.map(part => 100 * part / all); };
	// How deep a microprobe's beam goes, in µm (Kanaya and Okayama, 1972)
	const beam = ({ kilovolts, weight = 21, number = 10.7, density = 2.7 }) => 0.0276 * weight * kilovolts ** 1.67 / (number ** 0.889 * density);
	// The share of a mineral set free by grinding, if grains and pieces are both cubes (Gaudin, 1939)
	const freed = (grain, piece) => piece >= grain ? 0 : ((grain - piece) / grain) ** 3;

	// ── Three clay runs: the first peak in air, with glycol, and after 550 degrees. 0 is no peak ──
	function clay([air, glycol, baked], sheets) {
		return Object.entries(sheets).map(([id, { spacing }]) => {
			const off = [air, glycol, baked].map((seen, i) => { const wanted = spacing[i]; return seen === null ? 0 : !seen && !wanted ? 0 : !seen || !wanted ? 5 : Math.abs(seen - wanted) / (id === 'smectite' && i === 0 ? 3 : 1); });
			return { id, off: off.reduce((a, b) => a + b, 0) };
		}).sort((a, b) => a.off - b.off);
	}

	return { OXYGEN, neighbours, bond, mismatch, zone, isInZone, zircon, zirconTitanium, biotite, garnetBiotite, hornblende, hornblendeOld, dose, damage, garnet, rock, sulphides, countError, pointsFor, byPeaks, beam, freed, clay };
})();
