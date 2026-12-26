// The newer sums: how runny and how heavy magma is, gas, settling, melting and trace elements, assimilation, isotopes,
// granite chemistry, heat from radioactivity, and the CIPW norm. Nothing here touches the page.
// Where each comes from is in about/igneous.md. magma.js has the older ones
const Sums = (function () {
	const GAS = 8.314462, G = 9.81;
	const WEIGHTS = { SiO2: 60.084, TiO2: 79.866, Al2O3: 101.961, Fe2O3: 159.688, FeO: 71.844, MnO: 70.937, MgO: 40.304, CaO: 56.077, Na2O: 61.979, K2O: 94.196, P2O5: 141.943, H2O: 18.015 };
	const OXIDES = ['SiO2', 'TiO2', 'Al2O3', 'Fe2O3', 'FeO', 'MnO', 'MgO', 'CaO', 'Na2O', 'K2O', 'P2O5'];

	// Typical magmas, % by weight: middling values from textbooks, for examples and lessons
	const TYPICAL = {
		komatiite: { name: 'Komatiite', heat: 1600, SiO2: 46, TiO2: 0.3, Al2O3: 6, FeO: 11, MnO: 0.2, MgO: 29, CaO: 6, Na2O: 0.4, K2O: 0.1, P2O5: 0.02 },
		basalt: { name: 'Basalt', heat: 1200, SiO2: 50, TiO2: 1.6, Al2O3: 15, FeO: 10.5, MnO: 0.2, MgO: 8, CaO: 11, Na2O: 2.6, K2O: 0.3, P2O5: 0.2 },
		andesite: { name: 'Andesite', heat: 1050, SiO2: 59, TiO2: 0.8, Al2O3: 17, FeO: 6.5, MnO: 0.1, MgO: 3.4, CaO: 6.8, Na2O: 3.6, K2O: 1.7, P2O5: 0.2 },
		dacite: { name: 'Dacite', heat: 925, SiO2: 66, TiO2: 0.6, Al2O3: 16, FeO: 4.2, MnO: 0.1, MgO: 1.7, CaO: 4.2, Na2O: 4, K2O: 2.4, P2O5: 0.2 },
		rhyolite: { name: 'Rhyolite', heat: 800, SiO2: 74.5, TiO2: 0.2, Al2O3: 13.3, FeO: 1.9, MnO: 0.05, MgO: 0.3, CaO: 1.2, Na2O: 3.7, K2O: 4.6, P2O5: 0.05 },
	};
	const moles = parts => { const each = Object.fromEntries([...OXIDES, 'H2O'].map(name => [name, (parts[name] ?? 0) / WEIGHTS[name]])), total = Object.values(each).reduce((a, b) => a + b, 0); return Object.fromEntries(Object.entries(each).map(([name, value]) => [name, 100 * value / total])); };
	// Iron all as FeO, the rest made to add to 100 less the water
	function dry(parts, water = 0) {
		const all = { ...parts, FeO: (parts.FeO ?? 0) + 0.8998 * (parts.Fe2O3 ?? 0), Fe2O3: 0 }, total = OXIDES.reduce((sum, name) => sum + (all[name] ?? 0), 0);
		return { ...Object.fromEntries(OXIDES.map(name => [name, (all[name] ?? 0) * (100 - water) / total])), H2O: water };
	}

	// ── How runny: Giordano, Russell and Dingwell (2008), with no fluorine. Melt only: no crystals or bubbles. In Pa·s ──
	function viscosity(parts, heat, water = 0) {
		const m = moles(dry(parts, water)), V = m.H2O, TA = m.TiO2 + m.Al2O3, FM = m.FeO + m.MnO + m.MgO, NK = m.Na2O + m.K2O;
		const B = 159.6 * (m.SiO2 + m.TiO2) - 173.3 * m.Al2O3 + 72.1 * (m.FeO + m.MnO + m.P2O5) + 75.7 * m.MgO - 39 * m.CaO - 84.1 * (m.Na2O + V) + 141.5 * (V + Math.log(1 + V)) - 2.43 * (m.SiO2 + m.TiO2) * FM - 0.91 * (m.SiO2 + TA + m.P2O5) * (NK + V) + 17.6 * m.Al2O3 * NK;
		const C = 2.75 * m.SiO2 + 15.7 * TA + 8.3 * FM + 10.2 * m.CaO - 12.3 * NK - 99.5 * Math.log(1 + V) + 0.3 * (m.Al2O3 + FM + m.CaO - m.P2O5) * (NK + V);
		return 10 ** (-4.55 + B / (heat + 273.15 - C));
	}
	// Crystals make it stiffer: Einstein and Roscoe's rule, up to where they lock at 60%
	const stiffer = share => share >= 0.6 ? Infinity : (1 - share / 0.6) ** -2.5;
	// How heavy the melt is: Lange and Carmichael (1990), all iron as FeO. Volumes in cm³ a mole at 1300 °C, and how each grows with heat. Water from Ochs and Lange (1999). In kg/m³
	const ROOM = { SiO2: [26.86, 0], TiO2: [23.16, 0.00724], Al2O3: [37.42, 0.00262], FeO: [13.65, 0.00292], MnO: [13.65, 0.00292], MgO: [11.69, 0.00327], CaO: [16.53, 0.00374], Na2O: [28.88, 0.00768], K2O: [45.07, 0.01208], P2O5: [67, 0], H2O: [26.2, 0.0095] };
	function density(parts, heat, water = 0) { const m = moles(dry(parts, water)); let weight = 0, room = 0; for (const [name, [volume, grows]] of Object.entries(ROOM)) { weight += m[name] * WEIGHTS[name]; room += m[name] * (volume + grows * (heat - 1300)); } return 1000 * weight / room; }

	// ── Gas. Water dissolved at a pressure: 0.00000411 × √P for rhyolite, 0.000000068 × P^0.7 for basalt, P in pascals (Wilson and Head, 1981) ──
	const HOLDS = { rhyolite: [4.11e-6, 0.5], basalt: [6.8e-8, 0.7] };
	const holds = (kind, squeeze) => 100 * HOLDS[kind][0] * (Math.max(0, squeeze) * 1e6) ** HOLDS[kind][1];                  // %, from megapascals
	const opens = (kind, water) => (water / 100 / HOLDS[kind][0]) ** (1 / HOLDS[kind][1]) / 1e6;                              // where bubbles start, MPa
	const megapascals = (km, heavy = 2600) => km * heavy * G / 1000, deep = (squeeze, heavy = 2600) => squeeze * 1000 / (heavy * G);
	// How much of the magma's room is bubbles
	function bubbles(kind, water, squeeze, heat, heavy) {
		const out = Math.max(0, water - holds(kind, squeeze)) / 100;
		if (!out) return 0;
		const gas = squeeze * 1e6 * 0.018015 / (GAS * (heat + 273.15)); return out / gas / (out / gas + (1 - out) / heavy);
	}
	// Where it has 75% bubbles, which is about where sticky magma shatters. In MPa, or 0 if it never does
	function shatters(kind, water, heat, heavy) { let [low, high] = [0.1, opens(kind, water)]; if (bubbles(kind, water, low, heat, heavy) < 0.75) return 0; for (let i = 0; i < 60; i++) { const at = (low + high) / 2; if (bubbles(kind, water, at, heat, heavy) > 0.75) low = at; else high = at; } return low; }

	// ── Settling: Stokes. wide in mm. Metres a second, down if above 0 ──
	const settles = ({ wide, solid, melt, thick }) => 2 * G * (solid - melt) * (wide / 2000) ** 2 / (9 * thick);

	// ── Melting: trace elements. D is for the rock at the start, P for what melts, and share is how much has melted ──
	const batch = (first, D, share, P = D) => first / (D + share * (1 - P));
	const escaping = (first, D, share, P = D) => 1 - P * share / D <= 0 ? 0 : first / D * (1 - P * share / D) ** (1 / P - 1);   // melt leaves at once
	// Garnet and spinel peridotite: how much of each mineral, and how each rare earth divides between mineral and melt. Middling values
	const MANTLE = { spinel: { olivine: 0.55, orthopyroxene: 0.25, clinopyroxene: 0.18, garnet: 0 }, garnet: { olivine: 0.55, orthopyroxene: 0.2, clinopyroxene: 0.13, garnet: 0.12 } };
	const MELTS = { spinel: { olivine: 0.1, orthopyroxene: 0.27, clinopyroxene: 0.63, garnet: 0 }, garnet: { olivine: 0.05, orthopyroxene: 0.05, clinopyroxene: 0.3, garnet: 0.6 } };
	const EARTHS = [['La', 0.648, [0.0004, 0.002, 0.054, 0.01]], ['Ce', 1.675, [0.0005, 0.003, 0.098, 0.021]], ['Nd', 1.25, [0.001, 0.0068, 0.21, 0.087]], ['Sm', 0.406, [0.0013, 0.01, 0.26, 0.217]], ['Eu', 0.154, [0.0016, 0.013, 0.31, 0.32]], ['Gd', 0.544, [0.0015, 0.016, 0.3, 0.498]], ['Dy', 0.674, [0.0017, 0.022, 0.33, 1.06]], ['Er', 0.438, [0.0015, 0.03, 0.31, 2]], ['Yb', 0.441, [0.0015, 0.049, 0.28, 4.03]]].map(([name, mantle, [olivine, orthopyroxene, clinopyroxene, garnet]]) => ({ name, mantle, likes: { olivine, orthopyroxene, clinopyroxene, garnet } }));
	const CHONDRITE = { La: 0.237, Ce: 0.613, Nd: 0.457, Sm: 0.148, Eu: 0.0563, Gd: 0.199, Dy: 0.246, Er: 0.16, Yb: 0.161 };  // McDonough and Sun, 1995
	const together = (share, likes) => Object.entries(share).reduce((sum, [name, part]) => sum + part * likes[name], 0);
	const pattern = (kind, share) => EARTHS.map(({ name, mantle, likes }) => { const ppm = batch(mantle, together(MANTLE[kind], likes), share, together(MELTS[kind], likes)); return { name, ppm, times: ppm / CHONDRITE[name] }; });

	// ── Assimilation with crystallization: DePaolo (1981). r is rock taken in over crystals formed, left is the share of melt left ──
	function taking({ first, wall, D, r, left }) {
		if (Math.abs(r + D - 1) < 1e-9) return first + r / (r - 1) * wall * Math.log(left);
		const z = (r + D - 1) / (r - 1), fall = left ** -z; return first * fall + r / (r - 1) * wall / z * (1 - fall);
	}
	// The isotope ratio that goes with it. ratio is the magma's, wallRatio the rock's
	function takingRatio({ first, wall, D, r, left, ratio, wallRatio }) { const now = taking({ first, wall, D, r, left }), z = (r + D - 1) / (r - 1); return Math.abs(r + D - 1) < 1e-9 ? (ratio * first + wallRatio * (now - first)) / now : ratio + (wallRatio - ratio) * (1 - first / now * left ** -z); }

	// ── Isotopes. Ages in millions of years ──
	const DECAY = { rubidium: 1.3972e-5, samarium: 6.54e-6 }, CHUR = { nd: 0.51263, sm: 0.196 }, DEPLETED = { nd: 0.51315, sm: 0.2137 };
	const rubidiumRatio = (rb, sr, ratio = 0.71) => rb / sr * (2.6939 + 0.2832 * ratio), samariumRatio = (sm, nd) => sm / nd * 0.6046;  // 87Rb/86Sr and 147Sm/144Nd, from ppm
	const back = (now, parent, age, rate) => now - parent * (Math.exp(rate * age) - 1);
	const epsilon = (nd, parent, age) => 1e4 * (back(nd, parent, age, DECAY.samarium) / back(CHUR.nd, CHUR.sm, age, DECAY.samarium) - 1);
	const modelAge = (nd, parent) => { const inside = 1 + (nd - DEPLETED.nd) / (parent - DEPLETED.sm); return inside > 0 ? Math.log(inside) / DECAY.samarium : NaN; };

	// ── Granites: aluminium saturation, and Frost and others' (2001) three questions ──
	function granite(parts) {
		const at = name => (parts[name] ?? 0) / WEIGHTS[name], iron = (parts.FeO ?? 0) + 0.8998 * (parts.Fe2O3 ?? 0), silica = parts.SiO2;
		const lime = Math.max(1e-9, at('CaO') - 3.33 * at('P2O5')), alkalis = at('Na2O') + at('K2O'), index = parts.Na2O + parts.K2O - parts.CaO, lines = [-41.86 + 1.112 * silica - 0.00572 * silica ** 2, -44.72 + 1.094 * silica - 0.00527 * silica ** 2, -45.36 + 1.0043 * silica - 0.00427 * silica ** 2];
		return { full: at('Al2O3') / (lime + alkalis), alkaline: at('Al2O3') / alkalis, iron: iron / (iron + (parts.MgO ?? 0)), line: 0.486 + 0.0046 * silica, index, group: index > lines[0] ? 'Alkalic' : index > lines[1] ? 'Alkali-calcic' : index > lines[2] ? 'Calc-alkalic' : 'Calcic' };
	}

	// ── Heat from uranium, thorium and potassium: microwatts a cubic metre (Rybach, 1988) ──
	const heatMade = ({ u, th, k, heavy = 2.67 }) => heavy * (9.52 * u + 2.56 * th + 3.48 * k) / 100;
	// Temperature down through a slab that makes heat, over crust that sends up some: km, °C
	const heatDown = ({ km, made, thick, below, spread = 2.8, top = 5 }) => { const inside = Math.min(km, thick), flow = below + made * thick; return top + (flow * inside - made * inside ** 2 / 2) / spread + (km > thick ? below * (km - thick) / spread : 0); };

	// ── The CIPW norm: the minerals an analysis would make if it had crystallized dry and slowly, by a fixed set of rules ──
	// parts is % by weight. Gives each mineral in % by weight, made to add to 100
	const NORM = { Q: ['Quartz', 60.084], C: ['Corundum', 101.961], Or: ['Orthoclase', 556.66], Ab: ['Albite', 524.446], An: ['Anorthite', 278.21], Lc: ['Leucite', 436.494], Ne: ['Nepheline', 284.108], Ac: ['Acmite', 462.008], Ns: ['Sodium metasilicate', 122.063], Di: ['Diopside', 0], Wo: ['Wollastonite', 116.161], Hy: ['Hypersthene', 0], Ol: ['Olivine', 0], La: ['Larnite', 172.238], Mt: ['Magnetite', 231.532], Hm: ['Hematite', 159.688], Il: ['Ilmenite', 151.71], Tn: ['Titanite', 196.027], Ru: ['Rutile', 79.866], Ap: ['Apatite', 328.86] };
	function norm(parts) {
		const total = OXIDES.reduce((sum, name) => sum + (parts[name] ?? 0), 0), n = Object.fromEntries(OXIDES.map(name => [name, 100 * (parts[name] ?? 0) / total / WEIGHTS[name]])), m = {};
		n.FeO += n.MnO;
		const least = (...values) => Math.max(0, Math.min(...values));
		m.Ap = least(n.P2O5, n.CaO / 3.333); n.CaO -= 3.333 * m.Ap;
		m.Il = least(n.TiO2, n.FeO); n.FeO -= m.Il; n.TiO2 -= m.Il;
		let Or = least(n.K2O, n.Al2O3); n.Al2O3 -= Or; let Ab = least(n.Na2O, n.Al2O3); n.Al2O3 -= Ab; let soda = n.Na2O - Ab;
		m.Ac = least(soda, n.Fe2O3); soda -= m.Ac; n.Fe2O3 -= m.Ac; m.Ns = soda;
		m.An = least(n.Al2O3, n.CaO); n.Al2O3 -= m.An; n.CaO -= m.An; m.C = Math.max(0, n.Al2O3);
		m.Tn = least(n.TiO2, n.CaO); n.TiO2 -= m.Tn; n.CaO -= m.Tn; m.Ru = Math.max(0, n.TiO2);
		m.Mt = least(n.Fe2O3, n.FeO); n.Fe2O3 -= m.Mt; n.FeO -= m.Mt; m.Hm = Math.max(0, n.Fe2O3);
		const dark = n.FeO + n.MgO, share = dark ? n.MgO / dark : 0; let Di = least(n.CaO, dark), Wo = Math.max(0, n.CaO - Di), Hy = Math.max(0, dark - Di), Ol = 0, Ne = 0, Lc = 0, La = 0;
		// What silica is left once all of those have theirs. If it's short, take some back, in order
		let left = n.SiO2 - (m.Tn + 4 * m.Ac + m.Ns + 6 * Or + 6 * Ab + 2 * m.An + 2 * Di + Wo + Hy);
		if (left < 0) { const short = Math.min(-left, Hy / 2); Ol = short; Hy -= 2 * short; left += short; }
		if (left < -1e-12) { const short = least(-left, m.Tn); m.Tn -= short; m.Ru += 0; m.Pf = short; left += short; }
		if (left < -1e-12) { const change = Math.min(-left / 4, Ab); Ab -= change; Ne = change; left += 4 * change; }
		if (left < -1e-12) { const change = Math.min(-left / 2, Or); Or -= change; Lc = change; left += 2 * change; }
		if (left < -1e-12) { const change = Math.min(-left * 2, Wo); Wo -= change; La += change / 2; left += change / 2; }
		if (left < -1e-12) { const change = Math.min(-left, Di); Di -= change; La += change / 2; Ol += change / 2; left += change; }
		const mix = (magnesium, iron) => share * magnesium + (1 - share) * iron, weights = { Q: Math.max(0, left) * 60.084, C: m.C * 101.961, Or: Or * 556.66, Ab: Ab * 524.446, An: m.An * 278.21, Lc: Lc * 436.494, Ne: Ne * 284.108, Ac: m.Ac * 462.008, Ns: m.Ns * 122.063, Di: Di * (116.161 + mix(100.388, 131.928)), Wo: Wo * 116.161, Hy: Hy * mix(100.388, 131.928), Ol: Ol * mix(140.692, 203.772), La: La * 172.238, Mt: m.Mt * 231.532, Hm: m.Hm * 159.688, Il: m.Il * 151.71, Tn: m.Tn * 196.027, Pf: (m.Pf ?? 0) * 135.943, Ru: m.Ru * 79.866, Ap: m.Ap * 328.86 };
		const all = Object.values(weights).reduce((a, b) => a + b, 0);
		return { minerals: Object.entries(weights).filter(([, weight]) => weight > 0.005).map(([id, weight]) => ({ id, name: { ...NORM, Pf: ['Perovskite'] }[id][0], share: 100 * weight / all })), magnesium: 100 * share, short: left < -1e-6, all };
	}
	// All the iron as FeO, split the usual way: some of it is the rusty kind. part is Fe2O3 over FeO by weight
	const splitIron = (iron, part = 0.15) => { const feo = iron / (1 + 0.8998 * part); return { FeO: feo, Fe2O3: feo * part }; };

	return { WEIGHTS, OXIDES, TYPICAL, dry, viscosity, stiffer, density, holds, opens, megapascals, deep, bubbles, shatters, settles, batch, escaping, EARTHS, pattern, taking, takingRatio, DECAY, rubidiumRatio, samariumRatio, back, epsilon, modelAge, granite, heatMade, heatDown, norm, splitIron };
})();
