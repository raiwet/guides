// The Mineralogy Guide's tests
import { test, expect } from './.site/tests/kit/common.mjs';
import { load, guideTests, tab, tool, type, pick } from './.site/tests/kit/guide.mjs';

const DOCS = '../docs/mineralogy', TOOLS = ['slide', 'colours', 'stripes', 'analysis', 'xray', 'cell', 'classes', 'axes', 'contents', 'density', 'together', 'coordination', 'clay', 'zone', 'mode', 'assay', 'count', 'quantify', 'swir', 'thermometer', 'dose', 'indicator', 'methods', 'hazards', 'cases', 'terms'];
const made = await load(['../../../assets/js/cases', 'places', 'minerals', 'structures', 'optics', 'crystals', 'formulas', 'sums', 'facts', 'figures', 'figures-structures', 'practice', 'explorers', 'lessons'], 'Minerals, Structures, Optics, Crystals, Formulas, Sums, Facts, Figures, Practice, Explorers, Lessons', DOCS), { Minerals, Structures, Optics, Crystals, Formulas, Sums, Facts } = made;
guideTests({ name: 'Mineralogy Guide', docs: DOCS, made, tools: TOOLS, examples: TOOLS.filter(name => !['colours', 'classes', 'coordination', 'methods', 'hazards', 'cases', 'terms'].includes(name)) });
const plain = made => JSON.parse(JSON.stringify(made));

// ── Against published numbers ────────────────
// The angles textbooks give between cleavages, from the size of each mineral's cell
test('cleavages meet at the angles they should', () => {
	const { angle } = Crystals, { CRYSTALS, BREAKS } = Minerals;
	expect(angle([9.9, 18, 5.3, 90, 105, 90], [1, 1, 0], [1, -1, 0])).toBeCloseTo(2 * BREAKS.amphibole.angles[0], 0);      // 56
	expect(Math.abs(180 - angle([9.7, 8.9, 5.25, 90, 106, 90], [1, 1, 0], [1, -1, 0]) - 2 * BREAKS.pyroxene.angles[0])).toBeLessThan(1);  // 87
	expect(angle(CRYSTALS.trigonal.cell, [1, 0, 4], [0, -1, 4])).toBeCloseTo(74.94, 1);  // calcite's 105 degrees 5 minutes, from the other side
	expect(angle(CRYSTALS.triclinic.cell, [0, 0, 1], [0, 1, 0])).toBeCloseTo(86.4, 0);   // albite
	expect(angle(CRYSTALS.hexagonal.cell, [1, 0, 0], [0, 1, 0])).toBeCloseTo(60, 6);
});

test('every crystal closes, and each face has its match', () => {
	for (const [name, crystal] of Object.entries(Minerals.CRYSTALS)) {
		const faces = Crystals.solid(crystal), corners = new Set(faces.flatMap(({ corners }) => corners.map(point => point.map(value => (value + 0).toFixed(3).replace('-0.000', '0.000')).join())));
		expect(faces.length, name).toBe(crystal.faces.length * 2);
		// Euler: faces + corners - edges is 2 for any closed solid
		expect(faces.length + corners.size - faces.reduce((sum, { corners }) => sum + corners.length, 0) / 2, name).toBe(2);
	}
});

test('interference colours come in the right order', () => {
	expect(Optics.colour(0)).toEqual([0, 0, 0]); expect(Optics.colour(600, 0)).toEqual([0, 0, 0]);
	const strongest = late => { const [red, green, blue] = Optics.colour(late); return red > green && red > blue ? 'red' : green > blue ? 'green' : 'blue'; };
	expect(strongest(480)).toBe('red'); expect(strongest(630)).toBe('blue'); expect(strongest(800)).toBe('green');
	const [red, green, blue] = Optics.colour(200); expect(Math.max(red, green, blue) - Math.min(red, green, blue)).toBeLessThan(50);  // grey
	const [r, g, b] = Optics.colour(5000); expect(Math.max(r, g, b) - Math.min(r, g, b)).toBeLessThan(40);  // washed out
	// 0.009 at 30 µm is 270 nm. Quartz should be grey or white, olivine second order or more
	expect(Optics.nameOf(Optics.retardation(0.009))).toBe('white'); expect(Optics.order(Optics.retardation(0.009))).toBe(1); expect(Optics.order(Optics.retardation(0.04))).toBe(3);
});

test('interference figures: crosses, curves and signs', () => {
	const at = (x, y, how) => Optics.figure({ x, y, split: 0.027, ...how }), sum = colour => colour.reduce((all, value) => all + value, 0);
	for (const isPlus of [true, false]) { expect(sum(at(0.6, 0, { isPlus }))).toBeLessThan(30); expect(sum(at(0, 0.6, { isPlus }))).toBeLessThan(30); expect(sum(at(0.5, 0.5, { isPlus }))).toBeGreaterThan(300); }
	// With the plate in, the upper right goes blue for positive and yellow for negative
	const [red, , blue] = at(0.3, 0.3, { isPlus: true, plate: 551 }), [otherRed, , otherBlue] = at(0.3, 0.3, { isPlus: false, plate: 551 });
	expect(blue).toBeGreaterThan(red); expect(otherRed).toBeGreaterThan(otherBlue);
	// Biaxial: dark at each optic axis, and lit between them, at 45 degrees
	const spot = Math.sin(18 * Math.PI / 180) / Math.sin(38 * Math.PI / 180) / Math.SQRT2, mica = { split: 0.038, half: 18, isPlus: false };
	expect(sum(at(spot, spot, mica))).toBeLessThan(20); expect(sum(at(0, 0, mica))).toBeGreaterThan(150);
	const [between, , betweenBlue] = at(0, 0, { ...mica, plate: 551 }); expect(betweenBlue).toBeGreaterThan(between);
	const [plus, , plusBlue] = at(0, 0, { split: 0.042, half: 21.5, isPlus: true, plate: 551 }); expect(plus).toBeGreaterThan(plusBlue);
});

test('plagioclase, and heat and pressure, match the published values', () => {
	for (const [share, angle, name] of [[5, -16, 'Albite'], [30, 12, 'Andesine'], [50, 28, 'Labradorite'], [90, 52, 'Anorthite'], [20, 0, 'Oligoclase']]) { expect(Optics.stripes(share)).toBeCloseTo(angle, 6); expect(Optics.plagioclase(share)).toBe(name); }
	expect(plain(Optics.fromStripes(28))).toEqual([50]); expect(plain(Optics.fromStripes(12))).toEqual([10, 30]); expect(plain(Optics.fromStripes(60))).toEqual([]);
	expect(Optics.polymorph(500, 8)).toBe('Kyanite'); expect(Optics.polymorph(500, 2)).toBe('Andalusite'); expect(Optics.polymorph(700, 5)).toBe('Sillimanite');
	// Bohlen and others (1991): kyanite to sillimanite between 6.0 and 6.5 kbar at 600 degrees, and 9.5 to 10 at 800
	expect(Optics.polymorph(600, 6.6)).toBe('Kyanite'); expect(Optics.polymorph(800, 10.1)).toBe('Kyanite'); expect(Optics.polymorph(800, 9)).toBe('Sillimanite');
});

// ── Formulas ─────────────────────────────────
test('formulas are read, and weighed', () => {
	const share = (text, name) => { const { elements, oxides } = Formulas.contents(text); return [...elements, ...oxides].find(one => one.name === name).percent; };
	for (const [text, name, wanted] of [['CuFeS2', 'Cu', 34.63], ['PbS', 'Pb', 86.60], ['LiAlSi2O6', 'Li2O', 8.03], ['KAlSi3O8', 'K2O', 16.92], ['KMgCl3·6H2O', 'K', 14.07], ['CaSO₄·2H₂O', 'H', 2.34], ['CaMg(CO3)2', 'MgO', 21.86], ['Mg2SiO4', 'MgO', 57.29]]) expect(share(text, name), text).toBeCloseTo(wanted, 1);
	expect(share('KCl', 'K') * 1.20459).toBeCloseTo(63.17, 1);  // what pure sylvite grades, as K2O
	expect(plain(Formulas.atoms('(Mg,Fe)2SiO4'))).toEqual({ Mg: 1, Fe: 1, Si: 1, O: 4 }); expect(plain(Formulas.atoms('Ca2(Al,Fe)3(SiO4)3(OH)'))).toEqual({ Ca: 2, Al: 1.5, Fe: 1.5, Si: 3, O: 13, H: 1 });
	for (const bad of ['', 'Xx2', 'cu', 'Cu(', '(Cu', 'Cu)', 'Cu-S', '2']) expect(Formulas.atoms(bad), bad).toBe(null);
});

test('a pure mineral’s oxides give back its formula and its name', () => {
	const oxides = text => Object.fromEntries(Formulas.contents(text).oxides.map(({ name, percent }) => [name, percent]));
	for (const [text, id, name] of [['NaAlSi3O8', 'feldspar', 'Albite'], ['KAlSi3O8', 'feldspar', 'K-feldspar'], ['CaAl2Si2O8', 'feldspar', 'Anorthite'], ['Mg2SiO4', 'olivine', 'Forsterite'], ['CaMgSi2O6', 'pyroxene', 'Diopside'], ['MgSiO3', 'pyroxene', 'Orthopyroxene'], ['NaAlSi2O6', 'pyroxene', 'Jadeite'], ['NaFeSi2O6', 'pyroxene', 'Aegirine'], ['Fe3Al2Si3O12', 'garnet', 'Almandine'], ['Ca3Fe2Si3O12', 'garnet', 'Andradite'], ['KAl3Si3O12H2', 'mica', 'Muscovite'], ['KMg3AlSi3O12H2', 'mica', 'Phlogopite'], ['Ca2Mg5Si8O24H2', 'amphibole', 'Tremolite'], ['NaCa2Mg4Al3Si6O24H2', 'amphibole', 'Hornblende'], ['Na2Mg3Al2Si8O24H2', 'amphibole', 'Glaucophane'], ['Ca2Al2FeSi3O13H', 'epidote', 'Epidote'], ['FeCr2O4', 'spinel', 'Chromite'], ['Fe3O4', 'spinel', 'Magnetite']]) { const made = Formulas.work(oxides(text), id); expect(made.name, text).toBe(name); expect(made.isGood, `${text} ${JSON.stringify(made.checks)}`).toBe(true); }
	// Magnetite and andradite: iron given as FeO, and split by the charges
	const magnetite = Formulas.work({ FeO: 93.09 }, 'spinel').atom; expect(magnetite.Fe3).toBeCloseTo(2, 3); expect(magnetite.Fe).toBeCloseTo(1, 3);
	expect(Formulas.work(oxides('Ca3Fe2Si3O12'), 'garnet').atom.Fe3).toBeCloseTo(2, 3);
	// By hand, from the lesson: 40.8, 49.4 and 9.8 is Fo90
	expect(Formulas.work({ SiO2: 40.8, MgO: 49.4, FeO: 9.8 }, 'olivine').mix[0][1]).toBeCloseTo(90, 0);
	// A real garnet that shouldn't be trusted: USGS Open-File Report 03-395, WS479, which adds up to 103.8
	const bad = Formulas.work({ SiO2: 37.34, TiO2: 0.08, Al2O3: 21.93, Cr2O3: 0.02, V2O3: 0.02, FeO: 32.23, NiO: 0.01, MnO: 1.7, MgO: 8.83, CaO: 1.62 }, 'garnet');
	expect(bad.isGood).toBe(false); expect(bad.name).toBe('Almandine'); expect(bad.atom.Si).toBeCloseTo(2.8, 1); expect(bad.sum).toBeCloseTo(103.78, 2);
});

test('by hand: weighing in water, and a mix', () => {
	expect(Formulas.heft(450, 350)).toBe(4.5);
	const { volume, weight } = Formulas.mixed(3.135, 2.65, 7.5); expect(volume).toBeCloseTo(0.1, 6); expect(weight).toBeCloseTo(0.2392, 3);
});

// ── How crystals are built ───────────────────
test('X-ray lines fall where the published patterns put them', () => {
	const at = (name, ...index) => Crystals.spacing(Structures.POWDERS.find(one => one.name === name).cell, index);
	for (const [name, index, wanted] of [['Quartz', [1, 0, 1], 3.342], ['Quartz', [1, 0, 0], 4.257], ['Calcite', [1, 0, 4], 3.035], ['Dolomite', [1, 0, 4], 2.886], ['Halite', [2, 0, 0], 2.821], ['Sylvite', [2, 0, 0], 3.146], ['Pyrite', [3, 1, 1], 1.633], ['Hematite', [1, 0, 4], 2.70], ['Magnetite', [3, 1, 1], 2.532], ['Barite', [2, 1, 0], 3.445], ['Plagioclase', [0, 0, 2], 3.192], ['Olivine', [1, 1, 2], 2.458], ['Kaolinite', [0, 0, 1], 7.15], ['Galena', [2, 0, 0], 2.969], ['Fluorite', [2, 2, 0], 1.931]]) expect(Math.abs(at(name, ...index) - wanted), `${name} ${index}`).toBeLessThan(0.006);
	// By hand: halite's planes are half its edge apart, and Bragg's law turns 2.82 into 31.7 degrees
	expect(at('Halite', 2, 0, 0)).toBeCloseTo(2.8201, 4); expect(Crystals.bragg(2.8201)).toBeCloseTo(31.70, 2); expect(Crystals.unbragg(31.70)).toBeCloseTo(2.820, 3); expect(Crystals.bragg(0.5)).toBe(null);
	for (const { name, lines } of Structures.POWDERS) expect(Math.max(...lines.map(([, , , strong]) => strong)), name).toBe(100);
});

test('density from a cell matches the scale', () => {
	for (const [name, formula, many, wanted] of [['Halite', 'NaCl', 4, 2.163], ['Quartz', 'SiO2', 3, 2.65], ['Calcite', 'CaCO3', 6, 2.71], ['Olivine', 'Mg2SiO4', 4, 3.22], ['Zircon', 'ZrSiO4', 4, 4.67], ['Plagioclase', 'NaAlSi3O8', 4, 2.62], ['Galena', 'PbS', 4, 7.6]]) expect(Crystals.density(Structures.POWDERS.find(one => one.name === name).cell, Formulas.contents(formula).weight, many), name).toBeCloseTo(wanted, 1);
});

test('all 32 classes have the right number of faces, and the right ones have a centre', () => {
	const ORDER = { 1: 1, '-1': 2, 2: 2, m: 2, '2/m': 4, 222: 4, mm2: 4, mmm: 8, 4: 4, '-4': 4, '4/m': 8, 422: 8, '4mm': 8, '-42m': 8, '4/mmm': 16, 3: 3, '-3': 6, 32: 6, '3m': 6, '-3m': 12, 6: 6, '-6': 6, '6/m': 12, 622: 12, '6mm': 12, '-6m2': 12, '6/mmm': 24, 23: 12, 'm-3': 24, 432: 24, '-43m': 24, 'm-3m': 48 };
	expect(Structures.CLASSES.length).toBe(32); expect(Structures.CLASSES.filter(({ made }) => Crystals.hasCentre(made)).map(({ symbol }) => symbol).sort()).toEqual(['-1', '2/m', 'mmm', '4/m', '4/mmm', '-3', '-3m', '6/m', '6/mmm', 'm-3', 'm-3m'].sort());
	for (const { symbol, made } of Structures.CLASSES) expect(Crystals.moves(made).length, symbol).toBe(ORDER[symbol]);
	for (const [id, [name, , , count]] of Object.entries(Structures.FORMS)) { const faces = Crystals.formed(Structures.formOf(id)), corners = new Set(faces.flatMap(({ corners }) => corners.map(point => point.map(value => (Math.round(value * 1000) / 1000 + 0).toFixed(3)).join()))); expect(faces.length, name).toBe(count); expect(faces.length + corners.size - faces.reduce((sum, { corners }) => sum + corners.length, 0) / 2, name).toBe(2); }
	expect(Crystals.formed(Structures.formOf('dodecahedron')).every(({ corners }) => corners.length === 4)).toBe(true); expect(Crystals.formed(Structures.formOf('pyritohedron')).every(({ corners }) => corners.length === 5)).toBe(true);
	expect(Object.keys(Structures.LATTICES).length).toBe(14);
});

test('2V from the indices', () => {
	expect(plain(Optics.axes(1.5, 1.5, 1.5))).toEqual({ kind: 'iso' }); expect(plain(Optics.axes(1.544, 1.544, 1.553))).toEqual({ kind: 'u+' }); expect(plain(Optics.axes(1.486, 1.658, 1.658))).toEqual({ kind: 'u-' });
	// Published: muscovite 28 to 47, topaz 48 to 68, barite 36 to 40, anhydrite 42 to 44, albite 77 to 84
	for (const [name, indices, kind, from, to] of [['muscovite', [1.565, 1.596, 1.6], 'b-', 28, 47], ['barite', [1.636, 1.6373, 1.648], 'b+', 34, 42], ['anhydrite', [1.57, 1.5757, 1.614], 'b+', 40, 46], ['albite', [1.527, 1.531, 1.538], 'b+', 72, 86]]) { const made = Optics.axes(...indices); expect(made.kind, name).toBe(kind); expect(made.angle, name).toBeGreaterThan(from); expect(made.angle, name).toBeLessThan(to); }
	expect(Optics.section(1.658, 1.486, 0)).toBeCloseTo(1.658, 9); expect(Optics.section(1.658, 1.486, 90)).toBeCloseTo(1.486, 9);
});

test('the reference data holds together', () => {
	for (const [, , , , like] of Object.values(Structures.FAMILIES)) for (const name of like) expect(Minerals.HAND.some(one => one.name === name), name).toBe(true);
	const names = new Set(Minerals.HAND.map(({ name }) => name)), { SLIDES, LOOKALIKES, CLASHES, GROUPS, SEEN, CHANGES } = Minerals;
	for (const { id, link, n, split, look, usual } of SLIDES) { expect(names.has(link), id).toBe(true); expect(n[0] <= n[1] && split[0] <= split[1] && usual <= split[1] && usual >= split[0], id).toBe(true); expect(look.length, id).toBe(2); }
	for (const [one, other] of LOOKALIKES) for (const name of [one, other]) expect(names.has(name), name).toBe(true);
	for (const name of [...CLASHES.flatMap(([one, other]) => [one, other]), ...GROUPS.flatMap(([all, any]) => [...all, ...any])]) expect(SEEN, name).toContain(name);
	for (const [fresh, after] of Object.values(CHANGES)) for (const name of [fresh, ...after]) expect(names.has(name), name).toBe(true);
	// No group of minerals that goes together holds a pair that doesn't
	for (const [all, , name] of GROUPS) for (const [one, other] of CLASHES) expect(all.includes(one) && all.includes(other), `${name}: ${one} and ${other}`).toBe(false);
});

test('thermometers, barometers and radiation damage give the published answers', () => {
	// Ferry and Watson: 10 ppm is about 746 degrees with quartz and rutile. There and back again
	expect(Sums.zircon(10)).toBeCloseTo(745.7, 0); for (const heat of [650, 800, 950]) expect(Sums.zircon(Sums.zirconTitanium(heat, 1, 0.6), 1, 0.6)).toBeCloseTo(heat, 6);
	expect(Sums.zircon(10, 1, 0.5)).toBeGreaterThan(Sums.zircon(10));
	// Henry and others, by hand: ((ln 0.3 + 2.3594 + 1.7283 × 0.125) / 4.6482e-9)^(1/3)
	expect(Sums.biotite(0.3, 0.5)).toBeCloseTo(665.7, 0); expect(Sums.biotite(0.01, 0)).toBe(null);
	// Ferry and Spear's own line at 2.07 kbar: ln KD = -2109/T + 0.782
	for (const heat of [600, 700, 800]) { const spread = Math.exp(-2109 / (heat + 273.15) + 0.782); expect(Math.abs(Sums.garnetBiotite(spread, 1, 2.07) - heat), heat).toBeLessThan(6); }
	expect(Sums.hornblende(1.5)).toBeCloseTo(3.235, 3); expect(Sums.hornblendeOld(1.5)).toBeCloseTo(4.13, 6);
	// By hand: 1,000 ppm uranium for a billion years is about 3.8e18, a little of it from 235
	const dose = Sums.dose(1000, 0, 1000); expect(dose).toBeGreaterThan(3.4e18); expect(dose).toBeLessThan(3.8e18);
	expect([1e18, 5e18, 9e18].map(Sums.damage)).toEqual([1, 2, 3]);
});

test('mantle garnets are sorted as Grütter and others say', () => {
	const kind = (Cr2O3, CaO, MgO, FeO, TiO2 = 0.05) => Sums.garnet({ Cr2O3, CaO, MgO, FeO, TiO2 }).kind;
	expect(kind(8, 4, 22, 7)).toBe('G10'); expect(kind(4, 5, 20, 8)).toBe('G9'); expect(kind(4, 7.5, 19, 8)).toBe('G12'); expect(kind(1.5, 4.8, 20, 9.5, 0.9)).toBe('G1'); expect(kind(6, 5.5, 20, 8, 0.8)).toBe('G11');
	expect(kind(0.1, 9, 12, 15)).toBe('G3'); expect(kind(0.3, 4, 15, 15)).toBe('G4'); expect(kind(0, 1, 4, 33)).toBe('G0');
	// The two ways of finding the intercept meet at the line
	expect(Sums.garnet({ Cr2O3: 6, CaO: 4.875, MgO: 20, FeO: 8 }).intercept).toBeCloseTo(3.375, 9); expect(Sums.garnet({ Cr2O3: 10, CaO: 4, MgO: 22, FeO: 7, MnO: 0.3 }).isDiamond).toBe(true);
});

test('by hand: ions, zones and amounts', () => {
	expect([0.2, 0.3, 0.53, 0.9, 1.2].map(ratio => Sums.neighbours(ratio).count)).toEqual([3, 4, 6, 8, 12]); expect(Sums.bond(4, 4)).toBe(1);
	expect(plain(Sums.zone([1, 0, 0], [0, 1, 0]))).toEqual([0, 0, 1]); expect(plain(Sums.zone([1, 1, 0], [1, 1, 1]))).toEqual([1, -1, 0]); expect(Sums.zone([1, 0, 0], [2, 0, 0])).toBe(null); expect(Sums.isInZone([1, 1, 0], [0, 0, 1])).toBe(true);
	// A tenth galena in quartz, by volume, is 24% by weight
	const { density, weights, grade } = Sums.rock([{ volume: 10, density: 7.5, share: 0.866 }, { volume: 90, density: 2.65 }]); expect(density).toBeCloseTo(3.135, 6); expect(weights[0]).toBeCloseTo(23.92, 1); expect(grade).toBeCloseTo(20.7, 1);
	expect(Sums.countError(20, 400)).toBeCloseTo(4, 9); expect(Sums.pointsFor(20, 2)).toBe(1600); expect(plain(Sums.byPeaks([{ height: 340, ratio: 3.4 }, { height: 200, ratio: 2 }]))).toEqual([50, 50]); expect(Sums.freed(100, 50)).toBeCloseTo(0.125, 9);
	const { found, left } = Sums.sulphides({ Cu: 3.463, S: 3.494 + 5.345 }, [{ metal: 'Cu', mineral: 'Chalcopyrite', share: 0.3463, sulphur: 0.3494 }], { mineral: 'Pyrite', sulphur: 0.5345 }); expect(found[0].percent).toBeCloseTo(10, 6); expect(found[1].percent).toBeCloseTo(10, 6); expect(left).toBeCloseTo(5.345, 6);
	for (const [id, { spacing }] of Object.entries(Structures.SHEETS)) expect(Sums.clay(spacing, Structures.SHEETS)[0].off, id).toBe(0);
});

test('the facts agree with the formulas, and are filled in once each', () => {
	const share = (formula, name) => Formulas.contents(formula).elements.find(one => one.name === name).percent / 100;
	for (const [name, formula] of [['Chalcopyrite', 'CuFeS2'], ['Bornite', 'Cu5FeS4'], ['Chalcocite', 'Cu2S'], ['Sphalerite', 'ZnS'], ['Galena', 'PbS'], ['Molybdenite', 'MoS2'], ['Pyrite', 'FeS2'], ['Uraninite', 'UO2'], ['Scheelite', 'CaWO4'], ['Spodumene', 'LiAlSi2O6'], ['Magnetite', 'Fe3O4']]) { const one = Facts.ore(name); expect(one.share, name).toBeCloseTo(share(formula, one.metal), 2); if (one.sulphur) expect(one.sulphur, name).toBeCloseTo(share(formula, 'S'), 2); }
	expect(Facts.ore('Pentlandite').share).toBeCloseTo(share('Fe4.5Ni4.5S8', 'Ni'), 2);
	for (const { name, group, means, note } of Facts.TERMS) { expect(Facts.GROUPS, name).toContain(group); expect(means, name).not.toMatch(/\.$/); expect(note, name).toMatch(/[.?)”]$/); }
	expect(new Set(Facts.TERMS.map(({ name }) => name)).size).toBe(Facts.TERMS.length);
	for (const name of Object.keys(Facts.RATIOS)) expect(Structures.POWDERS.some(one => one.name === name), name).toBe(true);
});

// ── The page ─────────────────────────────────
test('a lesson: play, check yourself, and it’s remembered', async ({ page }) => {
	await page.goto('./');
	await page.locator('.lesson-row', { hasText: 'Silicate structures' }).click();
	await page.locator('.explorer label', { hasText: 'Single chains' }).click();
	await expect(page.locator('.explorer-words')).toContainText('1 : 3');
	await page.locator('#lesson .answer-choice', { hasText: 'In single chains' }).click();
	await expect(page.locator('#lesson .answer')).toContainText('Yes.');
	await page.reload();
	await expect(page.locator('.lesson-title')).toHaveText('Silicate structures');
	await page.click('text=All lessons');
	await expect(page.locator('.lesson-done')).toHaveCount(1);
});

test('practice keeps score, and explains', async ({ page }) => {
	await page.goto('./');
	await tab(page, 'practice');
	await page.selectOption('#practice-kind', 'heft');
	await page.locator('#problem .answer-choice').first().click();
	await expect(page.locator('#problem .answer')).toContainText('=');
	await expect(page.locator('#practice-kind option:checked')).toHaveText(/\([01] of 1\)/);
	await page.click('text=Read the lesson');
	await expect(page.locator('.lesson-title')).toHaveText('Density');
});

test('naming a grain finds each common mineral from what it shows', async ({ page }) => {
	await page.goto('./');
	await tool(page, 'slide');
	const pickAll = async values => { for (const id of ['colour', 'relief', 'crossed', 'breaks', 'dark', 'twins', 'figure']) await page.selectOption(`#box-slide-${id}`, values[id] ?? ''); };
	for (const [name, values] of Object.entries({
		Quartz: { colour: 'none', relief: 'low', crossed: 'grey', breaks: 'none', dark: 'wavy', twins: 'none' }, Microcline: { colour: 'none', relief: 'low', crossed: 'grey', twins: 'tartan' }, Plagioclase: { colour: 'none', relief: 'low', crossed: 'grey', twins: 'stripes' },
		Biotite: { colour: 'brown', crossed: 'third', breaks: 'one', dark: 'parallel' }, Muscovite: { colour: 'none', relief: 'fair', crossed: 'third', breaks: 'one', dark: 'parallel', figure: 'b-' }, Hornblende: { colour: 'green', relief: 'high', crossed: 'second', breaks: 'slanted', dark: 'inclined' },
		Augite: { colour: 'none', relief: 'high', crossed: 'second', breaks: 'square', dark: 'inclined', twins: 'simple' }, Olivine: { colour: 'none', relief: 'high', crossed: 'second', breaks: 'cracks' }, Garnet: { colour: 'pink', relief: 'very', crossed: 'black' }, Calcite: { colour: 'none', crossed: 'pearl', breaks: 'slanted', twins: 'stripes' },
		Fluorite: { colour: 'none', relief: 'sunk', crossed: 'black', breaks: 'slanted' }, Staurolite: { colour: 'yellow', relief: 'very', crossed: 'yellow', dark: 'parallel' }, Glaucophane: { colour: 'blue', crossed: 'second', breaks: 'slanted' }, Halite: { colour: 'none', relief: 'low', crossed: 'black', breaks: 'square' }, 'Magnetite, or another opaque': { colour: 'black' },
	})) { await pickAll(values); await expect(page.locator('.candidate h3 a').first(), name).toHaveText(name === 'Augite' ? /Augite|Diopside/ : name); }
	await pickAll({ colour: 'black', crossed: 'pearl', twins: 'tartan' });
	await expect(page.locator('#tool-answer')).toContainText('Nothing in the list fits');
	await page.locator('#tool-fields button', { hasText: 'Clear' }).click();
	await expect(page.locator('#tool-answer')).toContainText('Start with the colour');
});

test('colours and plagioclase', async ({ page }) => {
	await page.goto('./');
	const result = page.locator('#tool-answer .result').first(), answer = page.locator('#tool-answer');
	await tool(page, 'colours');
	await page.fill('#box-colours-split', '0.009');
	await expect(result).toHaveText('First-order white'); await expect(answer).toContainText('270 nm'); await expect(answer).toContainText('Quartz');
	await pick(page, 'colours-from', 'colour');
	await page.selectOption('#box-colours-order', '2'); await page.selectOption('#box-colours-colour', 'blue');
	await expect(result).toHaveText('About 0.022'); await expect(answer).toContainText('Sillimanite');
	await page.selectOption('#box-colours-order', '1');
	await expect(answer).toContainText('no first-order blue');
	await tool(page, 'stripes');
	await page.fill('#box-stripes-rows', '27 29\n20 22\n10 30');
	await expect(result).toHaveText('About An50: labradorite'); await expect(answer).toContainText('Left out 1');
	await page.fill('#box-stripes-rows', '12 12');
	await expect(result).toContainText('or An30');
	await pick(page, 'stripes-relief', 'lower');
	await expect(result).toHaveText('About An10: oligoclase');
	await page.fill('#box-stripes-rows', '12 x');
	await expect(answer).toContainText('Row 1');
});

test('analysis, formulas, density and what goes together', async ({ page }) => {
	await page.goto('./');
	const result = page.locator('#tool-answer .result').first(), answer = page.locator('#tool-answer');
	await tool(page, 'analysis');
	await page.fill('#box-analysis-rows', 'SiO2 40.8\nFeOT: 9,8\nMgO\t49.4 %\nTotal 100\n<img src=x>');
	await expect(result).toHaveText('Forsterite'); await expect(answer).toContainText('Couldn’t read: <img src=x>'); await expect(answer.locator('img')).toHaveCount(0);
	await page.selectOption('#box-analysis-kind', 'garnet');
	await expect(result).toHaveText('It doesn’t fit'); await expect(answer).toContainText('It fits olivine');
	for (const [id, name] of [['garnet', 'Almandine'], ['feldspar', 'Labradorite']]) { await page.selectOption('#box-analysis-kind', id); await page.click('#tool-fields .example'); await expect(result).toHaveText(name); }
	await tool(page, 'contents');
	await page.fill('#box-contents-formula', 'KCl');
	await expect(answer).toContainText('63.2%');
	await page.fill('#box-contents-formula', 'hello');
	await expect(answer).toContainText('can’t be read');
	await tool(page, 'density');
	await type(page, { 'heft-dry': 450, 'heft-wet': 350 });
	await expect(result).toHaveText('4.50 g/cm³'); await expect(answer.locator('a').first()).toHaveText('Barite');
	await page.fill('#box-heft-wet', '500');
	await expect(answer).toContainText('less in water');
	await tool(page, 'together');
	const tap = name => page.locator('#tool-fields label', { has: page.locator(`[value="${name}"]`) }).click();
	await tap('Quartz'); await tap('Nepheline');
	await expect(result).toHaveText('Two of those don’t belong together');
	await tap('Nepheline'); await tap('Garnet'); await tap('Staurolite');
	await expect(result).toContainText('Mudstone');
	await page.reload();
	await expect(result).toContainText('Mudstone');
});

test('X-ray lines, cells, classes and 2V', async ({ page }) => {
	await page.goto('./');
	const result = page.locator('#tool-answer .result').first(), answer = page.locator('#tool-answer');
	await tool(page, 'xray');
	await page.fill('#box-xray-rows', '26.64\n20.86\n50.14');
	await expect(result).toHaveText('Quartz');
	await page.fill('#box-xray-rows', '26.64\n20.86\n50.14\n31.70\n45.45\n28.35\n40.51');
	for (const name of ['Sylvite', 'Halite', 'Quartz']) await expect(answer.locator('tbody').last()).toContainText(name);
	await pick(page, 'xray-as', 'space');
	await page.fill('#box-xray-rows', '3.035\n2.285\n2.095\n1.913');
	await expect(result).toHaveText('Calcite');
	await page.fill('#box-xray-rows', '<img src=x>');
	await expect(answer).toContainText('Row 1 can’t be right'); await expect(answer.locator('img')).toHaveCount(0);
	await tool(page, 'cell');
	await page.selectOption('#box-cell-mineral', 'Calcite');
	await type(page, { 'cell-one': '1 0 -1 4', 'cell-other': '0 -1 1 4', 'cell-formula': 'CaCO3', 'cell-many': 6 });
	await expect(result).toHaveText('3.036 Å apart'); await expect(answer).toContainText('105.1° corner'); await expect(answer).toContainText('2.71 g/cm³');
	await page.fill('#box-cell-one', '104');
	await expect(result).toHaveText('3.036 Å apart');
	await page.fill('#box-cell-one', 'x');
	await expect(answer).toContainText('three whole numbers');
	await tool(page, 'classes');
	await page.selectOption('#box-class-symbol', '32');
	await expect(answer).toContainText('Quartz, cinnabar'); await expect(answer).toContainText('Yes (piezoelectric)');
	await tool(page, 'axes');
	await type(page, { 'axes-alpha': 1.6, 'axes-beta': 1.565, 'axes-gamma': 1.596 });
	await expect(result).toContainText('Biaxial negative'); await expect(answer).toContainText('Muscovite');
	await type(page, { 'axes-alpha': 1.544, 'axes-beta': 1.544, 'axes-gamma': 1.553 });
	await expect(result).toHaveText('Uniaxial positive');
});

test('the newer tools answer', async ({ page }) => {
	await page.goto('./');
	const result = page.locator('#tool-answer .result').first(), answer = page.locator('#tool-answer');
	await tool(page, 'coordination'); await expect(result).toContainText('6 oxygens'); await expect(answer).toContainText('swap freely');
	await tool(page, 'clay'); await type(page, { 'clay-air': 15, 'clay-glycol': 17, 'clay-baked': 10 }); await expect(result).toHaveText('Smectite');
	await type(page, { 'clay-air': 7.2, 'clay-glycol': '', 'clay-baked': '' }); await expect(result).toContainText('Kaolinite or Serpentine');
	await tool(page, 'zone'); await type(page, { 'zone-one': '1 1 0', 'zone-other': '1 -1 0', 'zone-third': '001' }); await expect(result).toHaveText('[001]'); await expect(answer).toContainText('isn’t in this zone');
	await tool(page, 'mode'); await page.fill('#box-mode-rows', 'Galena 10\nQuartz 90'); await expect(result).toHaveText('20.7% lead'); await page.fill('#box-mode-rows', '<img src=x> 5'); await expect(answer).toContainText('Couldn’t use'); await expect(answer.locator('img')).toHaveCount(0);
	await tool(page, 'assay'); await type(page, { 'assay-cu': 3.463, 'assay-s': 8.839 }); await expect(result).toHaveText('20% sulphide, by weight'); await page.fill('#box-assay-s', '1'); await expect(answer).toContainText('isn’t enough sulphur');
	await tool(page, 'quantify'); await page.fill('#box-quantify-rows', 'Quartz 340\nCalcite 200'); await expect(result).toContainText('About 50%'); await page.fill('#box-quantify-rows', 'Albite 200'); await expect(answer).toContainText('no ratio here');
	await tool(page, 'swir'); for (const [rows, name] of [['2207 2165 1413 1398', 'Kaolinite'], ['1383 1415 2178 2206', 'Dickite'], ['2170 1480 1760', 'Alunite'], ['2340 2250', 'Chlorite']]) { await page.fill('#box-swir-rows', rows); await expect(result, name).toContainText(name); }
	await tool(page, 'thermometer'); await page.fill('#box-thermo-ppm', '10'); await expect(result).toHaveText('About 745°C'); await page.selectOption('#box-thermo-which', 'hornblende'); await page.fill('#box-thermo-al', '1.5'); await expect(result).toHaveText('About 3.2 kilobars');
	await tool(page, 'dose'); await type(page, { 'dose-u': '3,000', 'dose-th': 0, 'dose-age': '1,830' }); await expect(result).toHaveText('Metamict');
	await tool(page, 'terms'); await page.fill('#box-terms-find', 'perthite'); await expect(answer.locator('h3').first()).toHaveText('Perthite');
});

test('notable places can be looked up', async ({ page }) => {
	await page.goto('./'); await tool(page, 'cases');
	const answer = page.locator('#tool-answer'); await expect(answer.locator('.case')).toHaveCount(31);
	await page.selectOption('#box-cases-region', 'Canada'); await expect(answer.locator('.case')).toHaveCount(16);
	await page.selectOption('#box-cases-region', ''); await page.fill('#box-cases-find', 'Bancroft'); await expect(answer.locator('h3').first()).toHaveText('Bancroft');
	await page.fill('#box-cases-find', 'zzz'); await expect(answer).toContainText('No place here matches');
});
