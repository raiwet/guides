// Chemical formulas, and what a chemical analysis says a mineral is. Nothing here touches the page.
const Formulas = (function () {
	// Standard atomic weights (IUPAC, abridged)
	const WEIGHTS = { H: 1.008, Li: 6.94, Be: 9.0122, B: 10.81, C: 12.011, N: 14.007, O: 15.999, F: 18.998, Na: 22.99, Mg: 24.305, Al: 26.982, Si: 28.085, P: 30.974, S: 32.06, Cl: 35.45, K: 39.098, Ca: 40.078, Sc: 44.956, Ti: 47.867, V: 50.942, Cr: 51.996, Mn: 54.938, Fe: 55.845, Co: 58.933, Ni: 58.693, Cu: 63.546, Zn: 65.38, Ga: 69.723, Ge: 72.63, As: 74.922, Se: 78.971, Br: 79.904, Rb: 85.468, Sr: 87.62, Y: 88.906, Zr: 91.224, Nb: 92.906, Mo: 95.95, Ru: 101.07, Rh: 102.91, Pd: 106.42, Ag: 107.87, Cd: 112.41, In: 114.82, Sn: 118.71, Sb: 121.76, Te: 127.6, I: 126.9, Cs: 132.91, Ba: 137.33, La: 138.91, Ce: 140.12, Pr: 140.91, Nd: 144.24, Hf: 178.49, Ta: 180.95, W: 183.84, Re: 186.21, Os: 190.23, Ir: 192.22, Pt: 195.08, Au: 196.97, Hg: 200.59, Tl: 204.38, Pb: 207.2, Bi: 208.98, Th: 232.04, U: 238.03 };
	const OXIDES = { Si: 'SiO2', Ti: 'TiO2', Al: 'Al2O3', Fe: 'FeO', Mn: 'MnO', Mg: 'MgO', Ca: 'CaO', Na: 'Na2O', K: 'K2O', Cr: 'Cr2O3', V: 'V2O3', Ni: 'NiO', Zn: 'ZnO', Ba: 'BaO', Li: 'Li2O', P: 'P2O5', H: 'H2O', C: 'CO2', S: 'SO3', Be: 'BeO', B: 'B2O3' };

	const plain = text => String(text).trim().replace(/[\u2080-\u2089]/g, sign => sign.codePointAt(0) - 0x2080).replace(/\s+/g, '').replace(/[\u2022\u22c5*]/g, '\u00b7').replace(/\[/g, '(').replace(/\]/g, ')');
	// { K: 1, Mg: 1, Cl: 3, H: 12, O: 6 } from KMgCl3·6H2O. Null if it can't be read. Elements that share a place, like (Mg,Fe), split it evenly
	function atoms(text) {
		const formula = plain(text);
		if (!formula) return null;
		const total = {};
		for (const part of formula.split('\u00b7')) {
			const [, many, rest] = part.match(/^(\d*\.?\d*)(.*)$/), found = group(rest);
			if (!found) return null;
			for (const [element, count] of Object.entries(found)) total[element] = (total[element] || 0) + count * (many === '' ? 1 : Number(many));
		}
		return Object.values(total).every(count => count > 0 && Number.isFinite(count)) ? total : null;
	}
	function group(text) {
		const found = {}, add = (element, count) => { found[element] = (found[element] || 0) + count; };
		let at = 0;
		while (at < text.length) {
			let inside;
			if (text[at] === '(') {
				let deep = 1, end = at + 1;
				while (end < text.length && deep) { if (text[end] === '(') deep++; if (text[end] === ')') deep--; end++; }
				if (deep) return null;
				const shares = text.slice(at + 1, end - 1).split(','), each = shares.map(group);
				if (each.some(one => !one)) return null;
				inside = {};
				for (const one of each) for (const [element, count] of Object.entries(one)) inside[element] = (inside[element] || 0) + count / shares.length;
				at = end;
			} else {
				const symbol = /^[A-Z][a-z]?/.exec(text.slice(at))?.[0], real = symbol && (WEIGHTS[symbol] ? symbol : WEIGHTS[symbol[0]] && symbol.length === 1 ? symbol : null);
				if (!real) return null;
				inside = { [real]: 1 }; at += real.length;
			}
			const count = /^\d*\.?\d*/.exec(text.slice(at))[0];
			at += count.length;
			for (const [element, many] of Object.entries(inside)) add(element, many * (count === '' ? 1 : Number(count)));
		}
		return text ? found : null;
	}
	const weigh = found => Object.entries(found).reduce((sum, [element, count]) => sum + WEIGHTS[element] * count, 0);
	// Percent by weight of each element, and of the oxides a lab would report
	function contents(text) {
		const found = atoms(text);
		if (!found) return null;
		const whole = weigh(found), elements = Object.entries(found).map(([element, count]) => ({ name: element, percent: 100 * count * WEIGHTS[element] / whole })), oxides = found.O && !found.S ? Object.entries(found).filter(([element]) => element !== 'O' && OXIDES[element]).map(([element, count]) => { const oxide = atoms(OXIDES[element]); return { name: OXIDES[element], percent: 100 * count / oxide[element] * weigh(oxide) / whole }; }) : [];
		return { weight: whole, elements, oxides };
	}

	// ── A mineral's formula from an analysis ──
	const RECIPES = Object.fromEntries(Object.entries({ ...OXIDES, Fe3: 'Fe2O3' }).map(([element, oxide]) => { const found = atoms(oxide), metal = Object.keys(found).find(name => name !== 'O'); return [oxide, { element, metals: found[metal], oxygens: found.O, weight: weigh(found) }]; }));
	const FERRIC = RECIPES.Fe2O3, FERROUS = RECIPES.FeO;
	//   oxygens   the formula is worked out for this many
	//   metals    how many metals that should come with, if it's fixed. Any missing charge is then rust: iron with three plus (Droop, 1987)
	//   ferric    all its iron has three plus
	const KINDS = {
		feldspar: { name: 'Feldspar', oxygens: 8, metals: 5, isFerric: true, checks: atom => [['Si + Al', atom.Si + atom.Al, 4, 0.05], ['Na + Ca + K', atom.Na + atom.Ca + atom.K, 1, 0.05]] },
		olivine: { name: 'Olivine', oxygens: 4, metals: 3, checks: atom => [['Si', atom.Si, 1, 0.02], ['Mg + Fe + Mn + Ni + Ca', atom.Mg + atom.Fe + atom.Mn + atom.Ni + atom.Ca, 2, 0.04]] },
		pyroxene: { name: 'Pyroxene', oxygens: 6, metals: 4, hasRust: true, checks: atom => [['Si', atom.Si, 2, 0.03, 1.7], ['K', atom.K, 0, 0.03]] },
		garnet: { name: 'Garnet', oxygens: 12, metals: 8, hasRust: true, checks: atom => [['Si', atom.Si, 3, 0.06], ['Al + Cr + Fe\u00b3\u207a + Ti', atom.Al + atom.Cr + atom.Fe3 + atom.Ti, 2, 0.08], ['Fe + Mg + Mn + Ca', atom.Fe + atom.Mg + atom.Mn + atom.Ca, 3, 0.08]] },
		mica: { name: 'Mica', oxygens: 11, checks: atom => [['Si + Al', atom.Si + atom.Al, 4, 2.2, 3.7], ['K + Na + Ca', atom.K + atom.Na + atom.Ca, 1, 0.15]] },
		amphibole: { name: 'Amphibole', oxygens: 23, checks: atom => [['Si', atom.Si, 8, 0.1, 5.7], ['All the metals', atom.total, 15.5, 0.6]] },
		chlorite: { name: 'Chlorite', oxygens: 14, checks: atom => [['All the metals', atom.total, 10, 0.25], ['K + Na + Ca', atom.K + atom.Na + atom.Ca, 0, 0.08]] },
		epidote: { name: 'Epidote', oxygens: 12.5, isFerric: true, checks: atom => [['Si', atom.Si, 3, 0.08], ['Al + Fe\u00b3\u207a', atom.Al + atom.Fe3, 3, 0.1], ['Ca', atom.Ca, 2, 0.1]] },
		spinel: { name: 'Spinel, magnetite or chromite', oxygens: 4, metals: 3, hasRust: true, checks: atom => [['Si', atom.Si, 0, 0.03], ['Al + Cr + Fe\u00b3\u207a', atom.Al + atom.Cr + atom.Fe3 + 2 * atom.Ti, 2, 0.06]] },
	};
	// oxides: { SiO2: 37.3, … } in percent by weight. Gives the metals for that many oxygens
	function work(oxides, id) {
		const { oxygens, metals, isFerric, hasRust, checks } = KINDS[id], amounts = { ...oxides };
		// Labs give iron either way. It all starts as one kind, and the formula decides
		const iron = (amounts.FeO || 0) + (amounts.Fe2O3 || 0) * 2 * FERROUS.weight / FERRIC.weight;
		delete amounts.Fe2O3; amounts.FeO = isFerric ? 0 : iron;
		if (isFerric) amounts.Fe2O3 = iron * FERRIC.weight / (2 * FERROUS.weight);
		delete amounts.H2O; delete amounts.CO2;
		const oxygen = Object.entries(amounts).reduce((sum, [oxide, percent]) => sum + percent / RECIPES[oxide].weight * RECIPES[oxide].oxygens, 0);
		if (!(oxygen > 0)) return null;
		const atom = Object.fromEntries(['Si', 'Ti', 'Al', 'Cr', 'Fe3', 'Fe', 'Mn', 'Mg', 'Ni', 'Zn', 'Ca', 'Na', 'K'].map(element => [element, 0]));
		for (const [oxide, percent] of Object.entries(amounts)) { const { element, metals, weight } = RECIPES[oxide]; atom[element] = (atom[element] || 0) + percent / weight * metals * oxygens / oxygen; }
		const count = () => Object.values(atom).reduce((sum, value) => sum + value, 0);
		let total = count();
		if (hasRust && total > metals) {
			const rust = Math.min(2 * oxygens * (1 - metals / total), atom.Fe * metals / total);
			for (const element of Object.keys(atom)) atom[element] *= metals / total;
			atom.Fe3 = rust; atom.Fe -= rust;
			total = metals;
		}
		atom.total = total;
		const checked = [...checks(atom), ...(metals ? [['All the metals', total, metals, metals * 0.012]] : [])].map(([name, value, wanted, near, least]) => ({ name, value, wanted, isGood: least === undefined ? Math.abs(value - wanted) <= near : value >= least && value <= wanted + near }));
		const { total: _, ...counts } = atom;
		return { atom: counts, total, checks: checked, isGood: checked.every(({ isGood }) => isGood), sum: Object.entries(oxides).reduce((sum, [, percent]) => sum + percent, 0), ...named(counts, id) };
	}
	const percent = (part, all) => all > 0 ? 100 * part / all : 0;
	// What to call it, and the mix of pure recipes it amounts to
	function named({ Si, Al, Cr, Fe3, Fe, Mn, Mg, Ca, Na, K, Ti }, id) {
		const magnesium = percent(Mg, Mg + Fe);
		if (id === 'feldspar') { const all = Ca + Na + K, An = percent(Ca, all), Ab = percent(Na, all), Or = percent(K, all); return { name: Or > 10 && Or > An ? (Or > 37 ? 'K-feldspar' : 'Sodium-rich alkali feldspar') : Optics.plagioclase(percent(Ca, Ca + Na)), mix: [['Anorthite', An], ['Albite', Ab], ['Orthoclase', Or]] }; }
		if (id === 'olivine') return { name: Math.round(magnesium) >= 90 ? 'Forsterite' : magnesium < 10 ? 'Fayalite' : 'Olivine', mix: [['Forsterite', percent(Mg, Mg + Fe + Mn)], ['Fayalite', percent(Fe, Mg + Fe + Mn)], ['Tephroite', percent(Mn, Mg + Fe + Mn)]] };
		if (id === 'pyroxene') { const iron = Fe + Mn, all = Mg + iron + Ca, wo = percent(Ca, all); return { name: Na > 0.5 ? (Fe3 > Al ? 'Aegirine' : 'Jadeite') : Na > 0.2 && Ca > 0.2 ? (Fe3 > Al ? 'Aegirine-augite' : 'Omphacite') : wo < 5 ? 'Orthopyroxene' : wo < 20 ? 'Pigeonite' : wo < 45 ? 'Augite' : magnesium >= 50 ? 'Diopside' : 'Hedenbergite', mix: [['Enstatite', percent(Mg, all)], ['Ferrosilite', percent(iron, all)], ['Wollastonite', wo]] }; }
		if (id === 'garnet') { const all = Fe + Mg + Mn + Ca, share = Al + Cr + Fe3 || 1, lime = percent(Ca, all), mix = [['Almandine', percent(Fe, all)], ['Pyrope', percent(Mg, all)], ['Spessartine', percent(Mn, all)], ['Grossular', lime * Al / share], ['Andradite', lime * Fe3 / share], ['Uvarovite', lime * Cr / share]]; return { name: [...mix].sort((a, b) => b[1] - a[1])[0][0], mix }; }
		if (id === 'mica') return { name: Fe + Mg + Mn < 1 ? (Na > K ? 'Paragonite' : 'Muscovite') : magnesium > 67 ? 'Phlogopite' : 'Biotite', mix: Fe + Mg + Mn < 1 ? [['K', percent(K, K + Na)], ['Na', percent(Na, K + Na)]] : [['Magnesium end', magnesium], ['Iron end', 100 - magnesium]] };
		if (id === 'amphibole') return { name: Ca >= 1.3 ? (Si >= 7.5 ? (magnesium >= 90 ? 'Tremolite' : magnesium >= 50 ? 'Actinolite' : 'Ferro-actinolite') : 'Hornblende') : Na > 1.3 && Ca < 0.6 ? (Al > Fe3 && Al > 1 ? 'Glaucophane' : 'Riebeckite') : Ca < 0.6 ? 'Cummingtonite or anthophyllite' : 'Amphibole', mix: [['Magnesium end', magnesium], ['Iron end', 100 - magnesium]] };
		if (id === 'chlorite') return { name: magnesium >= 50 ? 'Clinochlore (magnesium chlorite)' : 'Chamosite (iron chlorite)', mix: [['Magnesium end', magnesium], ['Iron end', 100 - magnesium]] };
		if (id === 'epidote') { const iron = percent(Fe3, Math.max(0, Al - 2) + Fe3); return { name: iron > 15 ? 'Epidote' : 'Clinozoisite or zoisite', mix: [['Iron end', iron], ['Aluminium end', 100 - iron]] }; }
		const all = Al + Cr + Fe3 + 2 * Ti, mix = [['Aluminium', percent(Al, all)], ['Chromium', percent(Cr, all)], ['Iron, 3+', percent(Fe3, all)], ['Titanium', percent(2 * Ti, all)]], [most] = [...mix].sort((a, b) => b[1] - a[1])[0];
		return { name: most === 'Chromium' ? 'Chromite' : most === 'Aluminium' ? 'Spinel' : most === 'Titanium' ? 'Titanium-rich magnetite' : magnesium > 50 ? 'Magnesioferrite' : 'Magnetite', mix };
	}
	// Which kinds it fits, best first
	const fits = oxides => Object.keys(KINDS).filter(id => work(oxides, id)?.isGood);

	// ── Weight in air and in water ──
	const heft = (dry, wet, water = 1) => dry / (dry - wet) * water;
	// How much of a mix is the heavier one, by volume and by weight, from 0 to 1
	const mixed = (density, light, heavy) => { const volume = (density - light) / (heavy - light); return { volume, weight: volume * heavy / density }; };

	return { WEIGHTS, RECIPES, KINDS, atoms, contents, work, fits, heft, mixed };
})();
