// The reference data for how crystals are built: silicate families, sheets and clays, lattices, the 32 classes,
// crystal forms, cells for X-ray patterns, and the triangles minerals are plotted on. Nothing here touches the page.
// The README says where each part comes from.
const Structures = (function () {
	// ── The silicate families: [short name, proper name, what it's from, silicon to oxygen, minerals] ──
	const FAMILIES = {
		single: ['Islands', 'Nesosilicates', 'Greek for island', '1 : 4', ['Olivine', 'Garnet', 'Zircon', 'Kyanite', 'Andalusite', 'Sillimanite', 'Topaz', 'Staurolite', 'Titanite']],
		pair: ['Pairs', 'Sorosilicates', 'Greek for heap', '2 : 7', ['Epidote', 'Hemimorphite']],
		ring: ['Rings', 'Cyclosilicates', 'Greek for circle', '1 : 3, as Si\u2086O\u2081\u2088', ['Beryl', 'Tourmaline', 'Cordierite']],
		chain: ['Single chains', 'Inosilicates', 'Greek for thread', '1 : 3', ['Augite', 'Diopside', 'Orthopyroxene', 'Spodumene', 'Wollastonite', 'Rhodonite']],
		double: ['Double chains', 'Inosilicates', 'Greek for thread', '4 : 11', ['Hornblende', 'Actinolite', 'Tremolite', 'Glaucophane']],
		sheet: ['Sheets', 'Phyllosilicates', 'Greek for leaf', '2 : 5', ['Muscovite', 'Biotite', 'Chlorite', 'Talc', 'Kaolinite', 'Serpentine', 'Smectite', 'Illite', 'Lepidolite', 'Prehnite']],
		frame: ['Frameworks', 'Tectosilicates', 'Greek for builder', '1 : 2', ['Quartz', 'Feldspar', 'Plagioclase', 'Nepheline', 'Sodalite', 'Scapolite']],
	};

	// What each family is like
	const BUILT = {
		single: 'Each pyramid stands by itself, held by metals between them. <b>No weak direction, so no good cleavage</b>, and dense.',
		pair: 'Two share one corner, like an hourglass. A small family. Epidote has pairs and islands both.',
		ring: 'Six in a ring, stacked into columns with a <b>channel down the middle</b>. Long, six- or three-sided crystals, and poor cleavage.',
		chain: 'Each shares two corners. Chains break beside each other: <b>two cleavages, near 90\u00b0</b>.',
		double: 'Chains joined in pairs are wider, so they break at a flatter angle: <b>56 and 124\u00b0</b>.',
		sheet: 'Each shares three corners. Sheets are strong, but barely held together: <b>one perfect cleavage</b>.',
		frame: 'Every corner is shared, in every direction. <b>Hard, light, and slow to weather.</b>',
	};

	// ── Everything else, by what's in it: [family, what marks it, minerals, how to spot one] ──
	const OTHERS = {
		native: ['Native elements', 'One element by itself', 'Gold, silver, copper, graphite, diamond, sulphur', 'Metals dent and are heavy. The others are soft, except diamond.'],
		sulphide: ['Sulphides', 'Metal with sulphur, S', 'Pyrite, chalcopyrite, galena, sphalerite, pyrrhotite', 'Metallic, heavy, and a dark streak. Most ore is here.'],
		oxide: ['Oxides and hydroxides', 'Metal with oxygen, O, or OH', 'Magnetite, hematite, chromite, uraninite, goethite', 'Hard and dense, with a coloured streak.'],
		halide: ['Halides', 'Metal with Cl or F', 'Halite, sylvite, carnallite, fluorite', 'Soft and light. Most dissolve in water.'],
		carbonate: ['Carbonates', 'CO\u2083, a flat triangle', 'Calcite, dolomite, siderite, magnesite, malachite', 'Fizz in acid, some only as powder. Bright, pearly colours when crossed.'],
		sulphate: ['Sulphates', 'SO\u2084, a pyramid like silica\u2019s', 'Gypsum, anhydrite, barite, celestine, alunite', 'Pale, fairly soft, and no fizz.'],
		phosphate: ['Phosphates and their kin', 'PO\u2084, or AsO\u2084 or VO\u2084', 'Apatite, monazite, autunite, carnotite', 'Where most rare earths, and the bright uranium minerals, are found.'],
		tungstate: ['Tungstates and molybdates', 'WO\u2084 or MoO\u2084', 'Scheelite, wolframite', 'Very heavy. Scheelite glows blue-white under short-wave light.'],
	};

	// ── Sheets, from the side. T is a silica sheet, O an octahedral one, and the rest is what's between ──
	//   spacing   how thick one repeat is, in \u00c5: [as found, with glycol, heated to 550]
	const SHEETS = {
		kaolinite: { name: 'Kaolinite', type: '1:1', stack: ['T', 'O'], between: '', spacing: [7.2, 7.2, 0], words: 'One silica sheet and one aluminium sheet, held to the next by hydrogen. <b>Weak, so it\u2019s soft. No room for water, so it doesn\u2019t swell.</b> China clay.' },
		serpentine: { name: 'Serpentine', type: '1:1', stack: ['T', 'O'], between: '', spacing: [7.3, 7.3, 7.3], words: 'Like kaolinite, but with magnesium. The two sheets don\u2019t quite match in size, so they <b>curl</b>. Rolled up tight, that\u2019s chrysotile asbestos.' },
		talc: { name: 'Talc, pyrophyllite', type: '2:1', stack: ['T', 'O', 'T'], between: '', spacing: [9.3, 9.3, 9.3], words: 'A sandwich with no charge, so <b>nothing at all holds the layers together</b>. That\u2019s why it\u2019s the softest mineral there is, and feels soapy.' },
		mica: { name: 'Mica', type: '2:1', stack: ['T', 'O', 'T'], between: 'K', spacing: [10, 10, 10], words: 'Swap one silicon in four for aluminium, and the sandwich gets a charge. <b>Potassium sits between and holds it together</b>, so it\u2019s springy, not soapy.' },
		illite: { name: 'Illite', type: '2:1', stack: ['T', 'O', 'T'], between: 'some K', spacing: [10, 10, 10], words: 'Clay-sized mica that\u2019s lost some of its potassium. The commonest clay in shale. <b>Doesn\u2019t swell.</b>' },
		smectite: { name: 'Smectite', type: '2:1', stack: ['T', 'O', 'T'], between: 'water', spacing: [15, 17, 10], words: 'Only a little charge, so <b>water gets in and pushes the layers apart</b>. This is what swells in a drill hole, and what bentonite mud is made of.' },
		vermiculite: { name: 'Vermiculite', type: '2:1', stack: ['T', 'O', 'T'], between: 'Mg, water', spacing: [14.4, 14.4, 10], words: 'Weathered biotite, with water and magnesium where the potassium was. <b>Heat it fast and it puffs up</b> like an accordion.' },
		chlorite: { name: 'Chlorite', type: '2:1:1', stack: ['T', 'O', 'T'], between: 'O', spacing: [14.2, 14.2, 14], words: 'A mica sandwich with a <b>whole extra octahedral sheet</b> between, in place of potassium. It bends, but doesn\u2019t spring back.' },
	};

	// ── The 14 lattices: [name, system, cell, centring, a mineral with it] ──
	const LATTICES = {
		cP: ['Primitive', 'Cubic', [1, 1, 1, 90, 90, 90], 'P', 'Pyrite'], cI: ['Body-centred', 'Cubic', [1, 1, 1, 90, 90, 90], 'I', 'Garnet, sodalite'], cF: ['Face-centred', 'Cubic', [1, 1, 1, 90, 90, 90], 'F', 'Halite, galena, fluorite, gold'],
		tP: ['Primitive', 'Tetragonal', [0.8, 0.8, 1.15, 90, 90, 90], 'P', 'Rutile, cassiterite'], tI: ['Body-centred', 'Tetragonal', [0.8, 0.8, 1.15, 90, 90, 90], 'I', 'Zircon, chalcopyrite, scheelite'],
		oP: ['Primitive', 'Orthorhombic', [0.7, 1.1, 0.9, 90, 90, 90], 'P', 'Olivine, barite, aragonite'], oC: ['Base-centred', 'Orthorhombic', [0.7, 1.1, 0.9, 90, 90, 90], 'C', 'Anhydrite, cordierite'], oI: ['Body-centred', 'Orthorhombic', [0.7, 1.1, 0.9, 90, 90, 90], 'I', 'Hemimorphite'], oF: ['Face-centred', 'Orthorhombic', [0.7, 1.1, 0.9, 90, 90, 90], 'F', 'Sulphur, natrolite'],
		hP: ['Primitive', 'Hexagonal', [0.9, 0.9, 1, 90, 90, 120], 'P', 'Quartz, beryl, apatite, graphite'], hR: ['Rhombohedral', 'Trigonal', [1, 1, 1, 72, 72, 72], 'P', 'Calcite, dolomite, hematite, tourmaline'],
		mP: ['Primitive', 'Monoclinic', [0.75, 1.1, 0.85, 90, 112, 90], 'P', 'Epidote, staurolite (nearly), realgar'], mC: ['Base-centred', 'Monoclinic', [0.75, 1.1, 0.85, 90, 112, 90], 'C', 'Augite, hornblende, orthoclase, mica'], aP: ['Primitive', 'Triclinic', [0.75, 1.1, 0.9, 98, 110, 82], 'P', 'Kyanite, albite, axinite'],
	};

	// ── The 32 crystal classes: [symbol, system, what makes it, a mineral with it] ──
	// 2, 3, 4 and 6 turn about the upright. -4 and the like turn, then invert. x2 turns about a level line, mx is an upright mirror,
	// mz a level one, i the centre, and d3 turns about a cube's corner
	const CLASSES = [
		['1', 'Triclinic', '', 'Kaolinite'], ['-1', 'Triclinic', 'i', 'Plagioclase, microcline, kyanite'],
		['2', 'Monoclinic', '2', 'Rare'], ['m', 'Monoclinic', 'mz', 'Scolecite'], ['2/m', 'Monoclinic', '2 mz', 'Orthoclase, gypsum, augite, hornblende, mica'],
		['222', 'Orthorhombic', '2 x2', 'Epsomite'], ['mm2', 'Orthorhombic', '2 mx', 'Hemimorphite'], ['mmm', 'Orthorhombic', '2 x2 i', 'Olivine, barite, andalusite, topaz'],
		['4', 'Tetragonal', '4', 'Rare'], ['-4', 'Tetragonal', '-4', 'Rare'], ['4/m', 'Tetragonal', '4 mz', 'Scheelite'], ['422', 'Tetragonal', '4 x2', 'Cristobalite'], ['4mm', 'Tetragonal', '4 mx', 'Diaboleite'], ['-42m', 'Tetragonal', '-4 x2', 'Chalcopyrite'], ['4/mmm', 'Tetragonal', '4 mz mx', 'Zircon, rutile, cassiterite'],
		['3', 'Trigonal', '3', 'Rare'], ['-3', 'Trigonal', '3 i', 'Dolomite, ilmenite'], ['32', 'Trigonal', '3 x2', 'Quartz, cinnabar'], ['3m', 'Trigonal', '3 mx', 'Tourmaline'], ['-3m', 'Trigonal', '3 mx i', 'Calcite, corundum, hematite'],
		['6', 'Hexagonal', '6', 'Nepheline'], ['-6', 'Hexagonal', '3 mz', 'Rare'], ['6/m', 'Hexagonal', '6 mz', 'Apatite'], ['622', 'Hexagonal', '6 x2', 'Quartz above 573\u00b0C'], ['6mm', 'Hexagonal', '6 mx', 'Wurtzite, greenockite'], ['-6m2', 'Hexagonal', '3 mz mx', 'Benitoite'], ['6/mmm', 'Hexagonal', '6 mz mx', 'Beryl, molybdenite'],
		['23', 'Cubic', '2 d3', 'Ullmannite'], ['m-3', 'Cubic', '2 d3 i', 'Pyrite'], ['432', 'Cubic', '4 d3', 'Maghemite'], ['-43m', 'Cubic', '-4 d3', 'Sphalerite, tetrahedrite'], ['m-3m', 'Cubic', '4 d3 i', 'Halite, galena, garnet, fluorite, magnetite'],
	].map(([symbol, system, made, like]) => ({ symbol, system, made: made ? made.split(' ') : [], like }));
	// Books put a bar over the number. Fonts put it in the wrong place, so here it's a minus in front, as databases do it
	const written = symbol => symbol.replace(/-/g, '\u2212'), indexed = list => list.some(value => value < 0) ? list.map(value => String(value).replace('-', '\u2212')).join(' ') : list.join('');

	// ── Forms: the faces that go together: [name, class, one face, how many it should have, minerals] ──
	const FORMS = {
		cube: ['Cube', 'm-3m', [1, 0, 0], 6, 'Halite, galena, fluorite, pyrite'], octahedron: ['Octahedron', 'm-3m', [1, 1, 1], 8, 'Magnetite, diamond, spinel, fluorite, gold'], dodecahedron: ['Dodecahedron', 'm-3m', [1, 1, 0], 12, 'Garnet, sodalite'],
		trapezohedron: ['Trapezohedron', 'm-3m', [2, 1, 1], 24, 'Garnet, analcime'], pyritohedron: ['Pyritohedron', 'm-3', [2, 1, 0], 12, 'Pyrite'], tetrahedron: ['Tetrahedron', '-43m', [1, 1, 1], 4, 'Tetrahedrite, sphalerite'],
		rhombohedron: ['Rhombohedron', '-3m', [1, 0, 4], 6, 'Calcite, dolomite, siderite'], scalenohedron: ['Scalenohedron', '-3m', [2, 1, 4], 12, 'Calcite (dogtooth spar)'],
	};
	// Twins with names: [law, mineral, what it looks like]
	const TWINS = [['Albite', 'Plagioclase', 'Fine parallel stripes, over and over'], ['Carlsbad', 'Orthoclase', 'Two halves, side by side, grown through each other'], ['Tartan (albite with pericline)', 'Microcline', 'Two sets of stripes, crossing'], ['Spinel', 'Spinel, magnetite, diamond', 'A flat triangle, with notches at the corners'], ['Swallowtail', 'Gypsum', 'A fishtail or arrowhead'], ['Iron cross', 'Pyrite', 'Two pyritohedra through each other'], ['Staurolite', 'Staurolite', 'A cross, at 90 or 60\u00b0'], ['Japan', 'Quartz', 'Two flat crystals joined at 84.5\u00b0, like a heart or a V'], ['Sixling', 'Aragonite', 'Three crystals pretending to be hexagonal'], ['Elbow', 'Rutile, cassiterite', 'A bent knee']];

	// ── X-ray patterns: the cell in \u00c5, and its main lines as [h, k, l, how strong out of 100] ──
	const powder = (name, cell, lines, more = {}) => ({ name, cell, lines, ...more }), cube = a => [a, a, a, 90, 90, 90], six = (a, c) => [a, a, c, 90, 90, 120], square = (a, c) => [a, a, c, 90, 90, 90], box = (a, b, c) => [a, b, c, 90, 90, 90];
	const POWDERS = [
		powder('Quartz', six(4.9134, 5.4052), [[1, 0, 1, 100], [1, 0, 0, 20], [1, 1, 2, 13], [1, 1, 0, 8], [2, 1, 1, 9], [1, 0, 2, 8], [2, 0, 3, 7]]),
		powder('Calcite', six(4.9896, 17.061), [[1, 0, 4, 100], [1, 1, 3, 18], [2, 0, 2, 18], [0, 1, 8, 17], [1, 1, 6, 17], [1, 1, 0, 14], [0, 1, 2, 11]]),
		powder('Aragonite', box(4.9623, 7.968, 5.7439), [[1, 1, 1, 100], [2, 2, 1, 65], [0, 2, 1, 52], [0, 1, 2, 46], [1, 1, 3, 32]]),
		powder('Dolomite', six(4.8079, 16.01), [[1, 0, 4, 100], [1, 1, 3, 19], [1, 1, 6, 13], [0, 1, 8, 10], [2, 0, 2, 10], [1, 1, 0, 7]]),
		powder('Siderite', six(4.6916, 15.3796), [[1, 0, 4, 100], [1, 1, 6, 35], [0, 1, 8, 30], [0, 1, 2, 25], [1, 1, 3, 20]]),
		powder('Magnesite', six(4.6339, 15.0177), [[1, 0, 4, 100], [1, 1, 3, 45], [1, 1, 6, 35], [2, 0, 2, 12]]),
		powder('Halite', cube(5.6402), [[2, 0, 0, 100], [2, 2, 0, 55], [2, 2, 2, 15], [1, 1, 1, 10], [4, 2, 0, 11]]),
		powder('Sylvite', cube(6.2917), [[2, 0, 0, 100], [2, 2, 0, 45], [2, 2, 2, 13], [4, 2, 0, 12]]),
		powder('Fluorite', cube(5.4626), [[2, 2, 0, 100], [1, 1, 1, 92], [3, 1, 1, 33]]),
		powder('Gypsum', [5.679, 15.202, 6.522, 90, 118.43, 90], [[0, 2, 0, 100], [1, 2, -1, 85], [1, 4, -1, 55], [0, 0, 2, 25]]),
		powder('Anhydrite', box(6.993, 6.995, 6.245), [[0, 2, 0, 100], [2, 1, -1, 0], [0, 1, 2, 30], [2, 0, 2, 22], [2, 1, 2, 20]].filter(([, , , strong]) => strong)),
		powder('Barite', box(8.8842, 5.4559, 7.1569), [[2, 1, 0, 100], [2, 1, 1, 95], [1, 1, 3, 80], [1, 0, 2, 70], [1, 1, 1, 50]]),
		powder('Pyrite', cube(5.4179), [[3, 1, 1, 100], [2, 0, 0, 85], [2, 1, 0, 65], [2, 1, 1, 50], [2, 2, 0, 40], [1, 1, 1, 35]]),
		powder('Pyrrhotite', six(3.446, 5.848), [[1, 0, 2, 100], [1, 0, 1, 60], [1, 0, 0, 40], [1, 1, 0, 40]]),
		powder('Galena', cube(5.9362), [[2, 0, 0, 100], [1, 1, 1, 84], [2, 2, 0, 57], [3, 1, 1, 35]]),
		powder('Sphalerite', cube(5.406), [[1, 1, 1, 100], [2, 2, 0, 51], [3, 1, 1, 30], [2, 0, 0, 10]]),
		powder('Chalcopyrite', square(5.2893, 10.423), [[1, 1, 2, 100], [2, 0, 4, 40], [3, 1, 2, 27], [2, 2, 0, 22]]),
		powder('Magnetite', cube(8.396), [[3, 1, 1, 100], [4, 4, 0, 40], [2, 2, 0, 30], [5, 1, 1, 30], [4, 0, 0, 20]]),
		powder('Hematite', six(5.0356, 13.7489), [[1, 0, 4, 100], [1, 1, 0, 70], [1, 1, 6, 45], [0, 2, 4, 40], [0, 1, 2, 30], [1, 1, 3, 20]]),
		powder('Goethite', box(4.608, 9.956, 3.0215), [[1, 1, 0, 100], [1, 1, 1, 50], [1, 3, 0, 35]]),
		powder('Rutile', square(4.5937, 2.9587), [[1, 1, 0, 100], [2, 1, 1, 60], [1, 0, 1, 50]]),
		powder('Corundum', six(4.7588, 12.992), [[1, 1, 3, 100], [1, 0, 4, 90], [1, 1, 6, 80], [0, 1, 2, 75]]),
		powder('Zircon', square(6.604, 5.979), [[2, 0, 0, 100], [1, 1, 2, 45], [1, 0, 1, 45], [3, 1, 2, 40]]),
		powder('Garnet', cube(11.526), [[4, 2, 0, 100], [6, 4, 2, 50], [4, 0, 0, 40]], { note: 'Almandine. Other garnets shift by a few percent' }),
		powder('Olivine', box(4.7535, 10.1943, 5.9807), [[1, 1, 2, 100], [1, 3, 1, 70], [0, 2, 1, 70], [2, 2, 2, 60], [1, 3, 0, 53]], { note: 'Forsterite. Iron shifts it' }),
		powder('Diopside', [9.746, 8.899, 5.251, 90, 105.63, 90], [[2, 2, -1, 100], [3, 1, 0, 30], [1, 3, -1, 40], [2, 2, 1, 25]]),
		powder('Tremolite', [9.84, 18.05, 5.275, 90, 104.7, 90], [[1, 1, 0, 100], [3, 1, 0, 100], [1, 5, 1, 90], [2, 4, 0, 75]]),
		powder('Plagioclase', [8.144, 12.787, 7.16, 94.26, 116.6, 87.67], [[0, 0, 2, 100], [2, 0, -1, 60], [1, 3, 0, 20], [0, 0, 1, 20]], { note: 'Albite. Calcium shifts it a little' }),
		powder('Microcline', [8.5903, 12.966, 7.2226, 90.65, 115.95, 87.65], [[0, 0, 2, 100], [2, 0, -1, 45], [2, 2, 0, 0], [0, 4, 0, 60]].filter(([, , , strong]) => strong)),
		powder('Apatite', six(9.397, 6.878), [[2, 1, 1, 100], [3, 0, 0, 60], [1, 1, 2, 55], [0, 0, 2, 40]]),
		powder('Muscovite', [5.19, 9.03, 20.05, 90, 95.77, 90], [[0, 0, 6, 100], [0, 0, 2, 95], [0, 0, 4, 45], [1, 1, 0, 55]], { isClay: true }),
		powder('Kaolinite', [5.155, 8.945, 7.405, 91.7, 104.86, 89.82], [[0, 0, 1, 100], [0, 0, 2, 80], [0, 2, 0, 35]], { isClay: true }),
		powder('Chlorite', [5.35, 9.267, 14.27, 90, 96.35, 90], [[0, 0, 2, 100], [0, 0, 1, 60], [0, 0, 4, 60], [0, 0, 3, 50]], { isClay: true }),
		powder('Smectite', [5.17, 8.94, 15, 90, 90, 90], [[0, 0, 1, 100], [0, 2, 0, 60], [0, 0, 3, 20]], { isClay: true, note: 'Moves with water: 12 to 15 \u00c5, and 17 with glycol' }),
		powder('Talc', [5.287, 9.158, 18.95, 90, 99.3, 90], [[0, 0, 2, 100], [0, 0, 6, 40], [0, 2, 0, 45]], { isClay: true }),
	];

	// ── Where minerals plot. Each corner is a pure recipe: [top, left, right], and names sit at [top, left, right] ──
	const TRIANGLES = {
		feldspar: { corners: ['Orthoclase', 'Albite', 'Anorthite'], short: ['Or', 'Ab', 'An'], ticks: [[10, 'Albite'], [30, 'Oligoclase'], [50, 'Andesine'], [70, 'Labradorite'], [90, 'Bytownite']], names: [['No single feldspar', 33, 30, 37]] },
		pyroxene: { corners: ['Wollastonite', 'Enstatite', 'Ferrosilite'], short: ['Wo', 'En', 'Fs'], ticks: [], names: [['Augite', 32, 34, 34], ['Pigeonite', 12, 44, 44]] },
	};

	const formOf = id => { const [, symbol, face] = FORMS[id], { made, system } = CLASSES.find(one => one.symbol === symbol); return { made, face, cell: system === 'Trigonal' ? six(4.9896, 17.061) : cube(1) }; };

	// Names from percents. Feldspar: orthoclase, albite, anorthite. Pyroxene: wollastonite, and magnesium out of magnesium and iron
	const PLAGIOCLASE = [[10, 'Albite'], [30, 'Oligoclase'], [50, 'Andesine'], [70, 'Labradorite'], [90, 'Bytownite'], [101, 'Anorthite']];
	const feldspar = (Or, Ab, An) => Or > 10 && An > 10 ? 'No single feldspar' : Or > 37 ? 'K-feldspar' : Or > 10 ? 'Sodium-rich alkali feldspar' : PLAGIOCLASE.find(([to]) => 100 * An / (An + Ab || 1) < to)[1];
	const pyroxene = (Wo, magnesium) => Wo < 5 ? 'Orthopyroxene' : Wo < 20 ? 'Pigeonite' : Wo < 45 ? 'Augite' : magnesium >= 50 ? 'Diopside' : 'Hedenbergite';

	return { feldspar, pyroxene, formOf, indexed, FAMILIES, BUILT, OTHERS, SHEETS, LATTICES, CLASSES, written, FORMS, TWINS, POWDERS, TRIANGLES };
})();
