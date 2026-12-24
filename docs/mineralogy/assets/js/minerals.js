// The reference data: how minerals look under the microscope, how hard and heavy they are, their
// crystals, and which ones go together. Nothing here touches the page, and nothing here is worked
// out: that's optics.js, crystals.js and formulas.js. The README says where each part comes from.
const Minerals = (function () {
	// ── Under the microscope ──
	//   n         lowest and highest refractive index
	//   split     lowest and highest birefringence (the most it can show, over its range of recipes)
	//   figure    iso, u+, u-, b+ or b-: isotropic, or uniaxial or biaxial with its sign. Some can be either
	//   angle     2V, for biaxial ones
	//   colour    in plain light: none, green, brown, blue, yellow, pink, black
	//   breaks    cleavage as it shows: none, one, square (about 90), slanted (about 56 or 75), and cracks
	//   dark      extinction: parallel, inclined, wavy, always
	//   twins     none, stripes, tartan, simple
	//   shape     how it's drawn, and look its colours when drawn: palest and darkest
	//   link      its name in the Mineral Identifier
	//   usual     the birefringence it's drawn with, when most of it is well under the most it can be
	const list = text => text.split(' ');
	const slide = (id, name, formula, n, split, figure, angle, colour, breaks, dark, twins, tell, { link = name, shape = 'grain', look = [[255, 255, 255], [255, 255, 255]], usual = split[1] } = {}) => ({ id, name, formula, n, split, figure: list(figure), angle, colour: list(colour), breaks: list(breaks), dark: list(dark), twins: list(twins), tell, link, shape, look, usual });
	const brown = [[232, 205, 150], [122, 72, 30]], green = [[214, 224, 160], [92, 128, 70]], blue = [[214, 220, 236], [84, 104, 176]];
	const SLIDES = [
		slide('quartz', 'Quartz', 'SiO\u2082', [1.544, 1.553], [0.009, 0.009], 'u+', null, 'none', 'none', 'wavy', 'none', 'Clear, clean, no cleavage, no twins, grey to white. Often goes dark in waves.'),
		slide('kfeldspar', 'Orthoclase', 'KAlSi\u2083O\u2088', [1.518, 1.533], [0.005, 0.008], 'b-', [40, 70], 'none', 'square one', 'inclined parallel', 'simple none', 'Usually cloudy, with grey colours and lower relief than quartz. One simple twin, or none.', { link: 'Feldspar', usual: 0.0065 }),
		slide('microcline', 'Microcline', 'KAlSi\u2083O\u2088', [1.514, 1.529], [0.005, 0.008], 'b-', [65, 88], 'none', 'square one', 'inclined', 'tartan', 'Grey, with a tartan pattern of two sets of twins crossing.', { link: 'Feldspar', usual: 0.007 }),
		slide('plagioclase', 'Plagioclase', 'NaAlSi\u2083O\u2088 to CaAl\u2082Si\u2082O\u2088', [1.527, 1.59], [0.007, 0.013], 'b+ b-', [75, 102], 'none', 'square one', 'inclined', 'stripes', 'Grey to white, with straight black and white stripes that swap as you turn the stage.', { shape: 'lath', usual: 0.0095 }),
		slide('nepheline', 'Nepheline', '(Na,K)AlSiO\u2084', [1.526, 1.551], [0.003, 0.006], 'u-', null, 'none', 'none', 'parallel', 'none', 'Very dark grey, often cloudy. Never with quartz.', { usual: 0.004 }),
		slide('cordierite', 'Cordierite', '(Mg,Fe)\u2082Al\u2084Si\u2085O\u2081\u2088', [1.527, 1.578], [0.008, 0.018], 'b- b+', [35, 90], 'none', 'none', 'parallel', 'none simple', 'Looks like quartz, but is full of specks, turns to greenish mica at the edges, and has yellow halos around zircon.', { usual: 0.009 }),
		slide('muscovite', 'Muscovite', 'KAl\u2082(AlSi\u2083O\u2081\u2080)(OH)\u2082', [1.552, 1.618], [0.035, 0.049], 'b-', [28, 47], 'none', 'one', 'parallel', 'none', 'Colourless flakes with one perfect cleavage and bright second- and third-order colours.', { shape: 'flake' }),
		slide('biotite', 'Biotite', 'K(Mg,Fe)\u2083(AlSi\u2083O\u2081\u2080)(OH)\u2082', [1.53, 1.696], [0.028, 0.07], 'b-', [0, 25], 'brown green', 'one', 'parallel', 'none', 'Brown flakes that go from pale to dark as you turn the stage. Speckled just before it goes dark.', { shape: 'flake', look: brown }),
		slide('chlorite', 'Chlorite', '(Mg,Fe,Al)\u2086(Si,Al)\u2084O\u2081\u2080(OH)\u2088', [1.57, 1.69], [0, 0.02], 'b+ b-', [0, 60], 'green', 'one', 'parallel', 'none', 'Pale green flakes, with very low colours: often an odd ink blue or brown.', { shape: 'flake', look: [[232, 240, 214], [170, 200, 150]], usual: 0.006 }),
		slide('talc', 'Talc', 'Mg\u2083Si\u2084O\u2081\u2080(OH)\u2082', [1.539, 1.6], [0.045, 0.05], 'b-', [0, 30], 'none', 'one', 'parallel', 'none', 'Like muscovite, but with a smaller 2V, and in magnesium-rich rock.', { shape: 'flake' }),
		slide('serpentine', 'Serpentine', 'Mg\u2083Si\u2082O\u2085(OH)\u2084', [1.529, 1.604], [0.001, 0.01], 'b-', [20, 50], 'none green', 'none one', 'parallel wavy', 'none', 'A pale mesh with grey colours, often around bits of olivine.', { usual: 0.006 }),
		slide('hornblende', 'Hornblende', 'Ca\u2082(Mg,Fe,Al)\u2085(Al,Si)\u2088O\u2082\u2082(OH)\u2082', [1.6, 1.73], [0.014, 0.034], 'b- b+', [35, 130], 'green brown', 'slanted one', 'inclined', 'none simple', 'Green or brown, changing as you turn it. End-on, it shows two cleavages at 56 and 124\u00b0.', { shape: 'prism', look: green }),
		slide('actinolite', 'Actinolite', 'Ca\u2082(Mg,Fe)\u2085Si\u2088O\u2082\u2082(OH)\u2082', [1.62, 1.688], [0.017, 0.022], 'b-', [74, 84], 'green none', 'slanted one', 'inclined', 'none simple', 'Pale green needles and blades, going dark 10 to 17\u00b0 from their length.', { shape: 'prism', look: [[238, 245, 226], [190, 216, 172]] }),
		slide('tremolite', 'Tremolite', 'Ca\u2082Mg\u2085Si\u2088O\u2082\u2082(OH)\u2082', [1.6, 1.645], [0.022, 0.027], 'b-', [84, 88], 'none', 'slanted one', 'inclined', 'none simple', 'Colourless blades with amphibole cleavage, in marble and altered peridotite.', { shape: 'prism' }),
		slide('glaucophane', 'Glaucophane', 'Na\u2082(Mg\u2083Al\u2082)Si\u2088O\u2082\u2082(OH)\u2082', [1.594, 1.663], [0.008, 0.029], 'b-', [10, 50], 'blue', 'slanted one', 'inclined parallel', 'none', 'Lilac to blue as you turn it. The mark of high pressure and low temperature.', { shape: 'prism', look: blue }),
		slide('augite', 'Augite', '(Ca,Na)(Mg,Fe,Al)(Si,Al)\u2082O\u2086', [1.671, 1.761], [0.018, 0.034], 'b+', [25, 70], 'none green brown', 'square one', 'inclined', 'none simple', 'Pale, high relief, two cleavages near 90\u00b0 end-on, and goes dark 35 to 48\u00b0 from its length.', { shape: 'prism', look: [[240, 236, 220], [222, 218, 196]] }),
		slide('diopside', 'Diopside', 'CaMgSi\u2082O\u2086', [1.664, 1.702], [0.028, 0.031], 'b+', [57, 58], 'none green', 'square one', 'inclined', 'none simple', 'Like augite, but clear. In marble, skarn and mantle rock.', { shape: 'prism' }),
		slide('orthopyroxene', 'Orthopyroxene', '(Mg,Fe)SiO\u2083', [1.649, 1.788], [0.007, 0.02], 'b+ b-', [50, 132], 'none pink green', 'square one', 'parallel', 'none', 'Low colours, up to yellow or red of the first order, and it goes dark parallel to its length.', { shape: 'prism', look: [[246, 236, 226], [228, 226, 206]], usual: 0.014 }),
		slide('olivine', 'Olivine', '(Mg,Fe)\u2082SiO\u2084', [1.635, 1.879], [0.035, 0.052], 'b+ b-', [46, 98], 'none', 'cracks none', 'parallel', 'none', 'No cleavage, just curved cracks. High relief and bright second- and third-order colours.', { shape: 'round' }),
		slide('garnet', 'Garnet', 'X\u2083Y\u2082(SiO\u2084)\u2083', [1.675, 1.89], [0, 0], 'iso', null, 'none pink brown', 'cracks none', 'always', 'none', 'Stands out sharply, often pink, and stays black between crossed polars.', { shape: 'hexagon', look: [[246, 214, 206], [246, 214, 206]] }),
		slide('epidote', 'Epidote', 'Ca\u2082(Al,Fe)\u2083(SiO\u2084)\u2083(OH)', [1.715, 1.797], [0.015, 0.051], 'b-', [64, 95], 'yellow none green', 'one', 'parallel inclined', 'none', 'Lemon tint, high relief, and patchy bright colours, like a stained-glass window.', { look: [[250, 250, 214], [232, 236, 150]] }),
		slide('titanite', 'Titanite', 'CaTiSiO\u2085', [1.843, 2.11], [0.1, 0.192], 'b+', [17, 40], 'brown none', 'none cracks', 'inclined', 'none simple', 'Brown wedges with very dark outlines. Its colours are too high to look like anything but pale brown.', { shape: 'wedge', look: [[214, 180, 140], [190, 150, 110]] }),
		slide('zircon', 'Zircon', 'ZrSiO\u2084', [1.92, 2.01], [0.042, 0.065], 'u+', null, 'none', 'none', 'parallel', 'none', 'Tiny, with the darkest outlines and bright colours. Leaves dark halos in biotite.'),
		slide('apatite', 'Apatite', 'Ca\u2085(PO\u2084)\u2083(F,Cl,OH)', [1.624, 1.667], [0.001, 0.007], 'u-', null, 'none', 'none', 'parallel', 'none', 'Small clear needles and six-sided ends, with fair relief but only dark grey colours.', { shape: 'hexagon', usual: 0.0035 }),
		slide('tourmaline', 'Tourmaline', 'Na(Mg,Fe,Li,Al)\u2083Al\u2086(Si\u2086O\u2081\u2088)(BO\u2083)\u2083(OH)\u2084', [1.61, 1.7], [0.017, 0.035], 'u-', null, 'brown green blue', 'none cracks', 'parallel', 'none', 'Darkest when its length runs across the polarizer, the opposite of biotite. Rounded triangle ends.', { shape: 'prism', look: [[236, 220, 180], [110, 96, 60]] }),
		slide('staurolite', 'Staurolite', 'Fe\u2082Al\u2089Si\u2084O\u2082\u2083(OH)', [1.736, 1.761], [0.011, 0.014], 'b+', [80, 90], 'yellow', 'none one', 'parallel', 'none simple', 'Honey yellow, high relief, full of quartz specks, with low colours.', { shape: 'prism', look: [[252, 246, 214], [240, 208, 96]] }),
		slide('andalusite', 'Andalusite', 'Al\u2082SiO\u2085', [1.629, 1.65], [0.009, 0.013], 'b-', [71, 88], 'none pink', 'square one', 'parallel', 'none', 'Square ends, sometimes with a dark cross, and low grey to yellow colours.', { shape: 'prism' }),
		slide('kyanite', 'Kyanite', 'Al\u2082SiO\u2085', [1.71, 1.734], [0.012, 0.016], 'b-', [78, 84], 'none blue', 'square one', 'inclined', 'none simple', 'Blades with high relief, good cleavage and low colours. Goes dark up to 30\u00b0 from its length.', { shape: 'prism' }),
		slide('sillimanite', 'Sillimanite', 'Al\u2082SiO\u2085', [1.653, 1.683], [0.018, 0.022], 'b+', [21, 30], 'none', 'one', 'parallel', 'none', 'Needles and felted hair, with colours up to second-order blue.', { shape: 'prism' }),
		slide('calcite', 'Calcite', 'CaCO\u2083', [1.486, 1.658], [0.172, 0.172], 'u-', null, 'none', 'slanted', 'inclined', 'stripes none', 'Twinkles as you turn it in plain light. Two slanted cleavages, and pearly washed-out colours.', { shape: 'grain' }),
		slide('dolomite', 'Dolomite', 'CaMg(CO\u2083)\u2082', [1.5, 1.703], [0.179, 0.185], 'u-', null, 'none', 'slanted', 'inclined', 'none stripes', 'Like calcite, but often in neat rhombs. Stain it to be sure.'),
		slide('anhydrite', 'Anhydrite', 'CaSO\u2084', [1.569, 1.618], [0.04, 0.044], 'b+', [42, 44], 'none', 'square', 'parallel', 'none stripes', 'Two cleavages at a right angle, and bright third-order colours. In evaporites.', { shape: 'prism' }),
		slide('gypsum', 'Gypsum', 'CaSO\u2084\u00b72H\u2082O', [1.519, 1.531], [0.009, 0.01], 'b+', [58, 58], 'none', 'one', 'inclined', 'none', 'Lower relief than quartz, with grey colours and one good cleavage.'),
		slide('barite', 'Barite', 'BaSO\u2084', [1.634, 1.649], [0.011, 0.012], 'b+', [36, 40], 'none', 'square one', 'parallel', 'none', 'Clear plates with fair relief and low colours, in veins.', { shape: 'prism' }),
		slide('fluorite', 'Fluorite', 'CaF\u2082', [1.433, 1.435], [0, 0], 'iso', null, 'none blue', 'slanted', 'always', 'none', 'Strong relief the wrong way: it sinks below the glue. Always black between crossed polars.', { shape: 'hexagon' }),
		slide('halite', 'Halite', 'NaCl', [1.544, 1.544], [0, 0], 'iso', null, 'none', 'square', 'always', 'none', 'No relief, square cleavage, and always black. Water dissolves it, so the slide has to be made in oil.'),
		slide('sylvite', 'Sylvite', 'KCl', [1.49, 1.49], [0, 0], 'iso', null, 'none', 'square', 'always', 'none', 'Like halite, but it sinks below the glue. Always black.'),
		slide('spinel', 'Spinel', 'MgAl\u2082O\u2084', [1.719, 1.92], [0, 0], 'iso', null, 'none green brown', 'none', 'always', 'none', 'Small, high relief, any colour, and always black between crossed polars.', { shape: 'hexagon' }),
		slide('rutile', 'Rutile', 'TiO\u2082', [2.605, 2.901], [0.286, 0.296], 'u+', null, 'brown', 'none', 'parallel', 'none simple', 'Deep red-brown needles and grains with black outlines.', { shape: 'prism', look: [[170, 90, 40], [140, 60, 24]] }),
		slide('opaque', 'Magnetite, or another opaque', 'Fe\u2083O\u2084 and others', [2.42, 2.42], [0, 0], 'iso', null, 'black', 'none', 'always', 'none', 'Black in plain light too. Shine a light from above to see which one it is.', { link: 'Magnetite', shape: 'cube', look: [[14, 14, 16], [14, 14, 16]] }),
	];
	const slideOf = id => SLIDES.find(one => one.id === id);

	// Rocks to look at: what's between, and what's set in it
	const ROCKS = {
		granite: { name: 'Granite', between: ['quartz', 'quartz', 'microcline', 'kfeldspar', 'quartz', 'plagioclase', 'microcline'], set: ['biotite', 'biotite', 'plagioclase', 'muscovite', 'plagioclase'] },
		gabbro: { name: 'Gabbro', between: ['augite', 'plagioclase', 'augite', 'plagioclase'], set: ['plagioclase', 'plagioclase', 'olivine', 'plagioclase', 'opaque', 'olivine'] },
		amphibolite: { name: 'Garnet amphibolite', between: ['plagioclase', 'quartz', 'plagioclase', 'quartz'], set: ['hornblende', 'hornblende', 'garnet', 'hornblende', 'garnet', 'opaque'] },
		marble: { name: 'Marble', between: ['calcite', 'calcite', 'calcite', 'calcite', 'quartz'], set: ['olivine', 'tremolite', 'muscovite'] },
	};

	// ── In the hand: hardness from and to, density from and to, and how common (3 is everywhere) ──
	const HAND = [
		['Gold', 2.5, 3, 15, 19.3, 1], ['Silver', 2.5, 3, 9.6, 12, 1], ['Copper', 2.5, 3, 8.5, 9, 1], ['Graphite', 1, 2, 2, 2.3, 2], ['Sulphur', 1.5, 2.5, 2, 2.1, 1], ['Diamond', 10, 10, 3.5, 3.53, 1],
		['Pyrite', 6, 6.5, 4.9, 5.2, 3], ['Marcasite', 6, 6.5, 4.8, 4.9, 1], ['Chalcopyrite', 3.5, 4, 4.1, 4.3, 3], ['Bornite', 3, 3.3, 4.9, 5.3, 2], ['Chalcocite', 2.5, 3, 5.5, 5.8, 2], ['Covellite', 1.5, 2, 4.6, 4.8, 1],
		['Pyrrhotite', 3.5, 4.5, 4.5, 4.7, 2], ['Pentlandite', 3.5, 4, 4.6, 5, 1], ['Galena', 2.5, 2.8, 7.2, 7.6, 3], ['Sphalerite', 3.5, 4, 3.9, 4.1, 3], ['Arsenopyrite', 5.5, 6, 5.9, 6.2, 2], ['Cobaltite', 5.5, 5.5, 6, 6.4, 1],
		['Nickeline', 5, 5.5, 7.5, 7.8, 1], ['Molybdenite', 1, 1.5, 4.6, 5.1, 2], ['Stibnite', 2, 2, 4.5, 4.7, 1], ['Tennantite', 3, 4.5, 4.4, 5.1, 1], ['Acanthite', 2, 2.5, 7.2, 7.4, 1], ['Cinnabar', 2, 2.5, 8, 8.2, 1],
		['Realgar', 1.5, 2, 3.5, 3.6, 1], ['Orpiment', 1.5, 2, 3.4, 3.6, 1], ['Magnetite', 5.5, 6.5, 5, 5.2, 3], ['Hematite', 5, 6.5, 4.9, 5.3, 3], ['Goethite', 5, 5.5, 3.3, 4.3, 3], ['Ilmenite', 5, 6, 4.5, 5, 2],
		['Chromite', 5.5, 5.5, 4.3, 5.1, 1], ['Uraninite', 5, 6, 6.5, 11, 1], ['Cassiterite', 6, 7, 6.8, 7.1, 1], ['Rutile', 6, 6.5, 4.2, 4.3, 2], ['Pyrolusite', 2, 6.5, 4.4, 5.1, 2], ['Corundum', 9, 9, 3.95, 4.1, 1],
		['Spinel', 7.5, 8, 3.5, 4.1, 1], ['Columbite', 6, 6.5, 5.2, 8, 1], ['Gibbsite', 2.5, 3.5, 2.3, 2.45, 1], ['Halite', 2, 2.5, 2.1, 2.2, 3], ['Sylvite', 2, 2, 1.98, 2, 2], ['Carnallite', 2.5, 2.5, 1.6, 1.6, 1],
		['Fluorite', 4, 4, 3, 3.3, 2], ['Calcite', 3, 3, 2.69, 2.75, 3], ['Aragonite', 3.5, 4, 2.9, 3, 1], ['Dolomite', 3.5, 4, 2.8, 2.9, 3], ['Ankerite', 3.5, 4, 2.9, 3.1, 2], ['Siderite', 3.5, 4.3, 3.8, 4, 2],
		['Magnesite', 3.5, 4.5, 2.9, 3.2, 1], ['Rhodochrosite', 3.5, 4, 3.4, 3.7, 1], ['Malachite', 3.5, 4, 3.6, 4.1, 2], ['Azurite', 3.5, 4, 3.7, 3.9, 2], ['Smithsonite', 4, 4.5, 4.3, 4.5, 1], ['Cerussite', 3, 3.5, 6.5, 6.6, 1],
		['Strontianite', 3.5, 3.5, 3.7, 3.8, 1], ['Gypsum', 1.5, 2, 2.3, 2.33, 3], ['Anhydrite', 3, 3.5, 2.9, 3, 2], ['Barite', 3, 3.5, 4.3, 4.6, 2], ['Celestine', 3, 3.5, 3.9, 4, 1], ['Anglesite', 2.5, 3, 6.3, 6.4, 1],
		['Jarosite', 2.5, 3.5, 2.9, 3.3, 1], ['Alunite', 3.5, 4, 2.6, 2.9, 1], ['Apatite', 5, 5, 3.1, 3.25, 2], ['Monazite', 5, 5.5, 4.6, 5.5, 1], ['Carnotite', 2, 2, 4, 5, 1], ['Autunite', 2, 2.5, 3, 3.2, 1],
		['Scheelite', 4.5, 5, 5.9, 6.1, 1], ['Wolframite', 4, 4.5, 7, 7.5, 1], ['Quartz', 7, 7, 2.6, 2.7, 3], ['Chalcedony', 6.5, 7, 2.5, 2.7, 3], ['Opal', 5.5, 6.5, 1.9, 2.3, 1], ['Feldspar', 6, 6.5, 2.5, 2.65, 3],
		['Plagioclase', 6, 6.5, 2.6, 2.76, 3], ['Nepheline', 5.5, 6, 2.55, 2.67, 1], ['Sodalite', 5.5, 6, 2.1, 2.35, 1], ['Lazurite', 5, 5.5, 2.38, 2.45, 1], ['Scapolite', 5.5, 6, 2.5, 2.78, 1], ['Muscovite', 2, 2.5, 2.76, 3, 3],
		['Biotite', 2.5, 3, 2.7, 3.4, 3], ['Phlogopite', 2, 3, 2.7, 2.9, 1], ['Lepidolite', 2.5, 4, 2.8, 2.9, 1], ['Chlorite', 2, 2.5, 2.6, 3.4, 3], ['Talc', 1, 1, 2.6, 2.8, 2], ['Pyrophyllite', 1, 2, 2.65, 2.9, 1],
		['Kaolinite', 1, 2.5, 2.58, 2.65, 3], ['Illite', 1, 2, 2.6, 2.9, 2], ['Smectite', 1, 2, 2, 2.7, 2], ['Glauconite', 2, 2, 2.4, 2.95, 2], ['Serpentine', 2.5, 5.5, 2.4, 2.65, 2], ['Prehnite', 6, 6.5, 2.8, 2.95, 1],
		['Chrysocolla', 2, 4, 1.9, 2.4, 1], ['Augite', 5.5, 6, 3.2, 3.6, 3], ['Diopside', 5.5, 6.5, 3.2, 3.4, 2], ['Orthopyroxene', 5, 6, 3.2, 3.9, 2], ['Spodumene', 6.5, 7, 3, 3.2, 1], ['Wollastonite', 4.5, 5, 2.86, 3.1, 1],
		['Rhodonite', 5.5, 6.5, 3.4, 3.76, 1], ['Hornblende', 5, 6, 2.9, 3.5, 3], ['Actinolite', 5, 6, 3, 3.3, 2], ['Tremolite', 5, 6, 2.9, 3.1, 1], ['Glaucophane', 6, 6.5, 3, 3.3, 1], ['Olivine', 6.5, 7, 3.2, 4.4, 3],
		['Garnet', 6.5, 7.5, 3.5, 4.3, 3], ['Epidote', 6, 7, 3.3, 3.5, 3], ['Tourmaline', 7, 7.5, 2.9, 3.3, 2], ['Beryl', 7.5, 8, 2.6, 2.9, 1], ['Topaz', 8, 8, 3.4, 3.6, 1], ['Zircon', 7.5, 7.5, 4.6, 4.7, 2],
		['Titanite', 5, 5.5, 3.4, 3.6, 2], ['Staurolite', 7, 7.5, 3.65, 3.8, 1], ['Andalusite', 6.5, 7.5, 3.1, 3.2, 1], ['Kyanite', 4.5, 7, 3.5, 3.7, 2], ['Sillimanite', 6.5, 7.5, 3.2, 3.3, 2], ['Cordierite', 7, 7.5, 2.5, 2.8, 1],
		['Hemimorphite', 4.5, 5, 3.4, 3.5, 1],
	].map(([name, soft, hard, light, heavy, common]) => ({ name, hardness: [soft, hard], density: [light, heavy], common }));
	const handOf = name => HAND.find(one => one.name === name);
	const TOOLS = [['Fingernail', 2.5], ['Copper coin', 3.3], ['Knife or nail', 5.5], ['Glass', 5.6], ['Streak plate', 6.8], ['Quartz', 7]];

	// The same recipe built two ways: [recipe, one, other, what it means]
	const TWINS = {
		carbon: ['C', 'Diamond', 'Graphite', 'Both are pure carbon. In diamond, every atom is tied to four others. In graphite, they\u2019re in flat sheets that slide.'],
		calcium: ['CaCO\u2083', 'Aragonite', 'Calcite', 'Shells start as aragonite, which packs tighter. Given time, it turns to calcite.'],
		alumina: ['Al\u2082SiO\u2085', 'Kyanite', 'Andalusite', 'High pressure squeezes the atoms into kyanite, the denser one. That\u2019s why these minerals work as a pressure gauge.'],
		iron: ['FeS\u2082', 'Pyrite', 'Marcasite', 'Nearly the same, but marcasite is less stable, and rots in the collection.'],
	};

	// How silica is built: [name, silicon to oxygen, what it does, examples]
	const FRAMES = {
		single: ['Alone', '1 : 4', 'Each stands by itself, held by metals between them. <b>No weak direction, so no good cleavage</b>, and dense.', 'Olivine, garnet, zircon', 0],
		chain: ['Single chain', '1 : 3', 'Each shares two corners. Chains break beside each other: <b>two cleavages, near 90\u00b0</b>.', 'Augite, orthopyroxene', 2],
		double: ['Double chain', '4 : 11', 'Chains joined in pairs are wider, so they break at a flatter angle: <b>56 and 124\u00b0</b>.', 'Hornblende, tremolite', 2.5],
		sheet: ['Sheet', '2 : 5', 'Each shares three corners. Sheets are strong, but barely held together: <b>one perfect cleavage</b>.', 'Mica, chlorite, talc, clay', 3],
		frame: ['Framework', '1 : 2', 'Every corner is shared, in every direction. <b>Hard, light, and slow to weather.</b>', 'Quartz, feldspar', 4],
	};

	// How things break: angles between cleavages, drawn end-on
	const BREAKS = {
		pyroxene: { name: 'Pyroxene', angles: [43.5, -43.5], words: '<b>87 and 93\u00b0:</b> close to square. Steps look like tiny stairs. Short, stubby crystals.' },
		amphibole: { name: 'Amphibole', angles: [28, -28], words: '<b>56 and 124\u00b0:</b> clearly slanted, like a flattened diamond. Long, splintery crystals.' },
		feldspar: { name: 'Feldspar', angles: [0, 90], words: '<b>90\u00b0, or close:</b> two flat, shiny breaks that meet at a corner. Quartz never does this.' },
		mica: { name: 'Mica', angles: [0], words: '<b>One direction only.</b> It peels into thin sheets that bend and spring back.' },
		calcite: { name: 'Calcite', angles: [0, 75], words: '<b>Three directions, at 75 and 105\u00b0.</b> Broken pieces are leaning boxes, however small.' },
		halite: { name: 'Halite, galena', angles: [0, 90], words: '<b>Three directions, all at 90\u00b0.</b> It breaks into cubes and steps.' },
		quartz: { name: 'Quartz', angles: [], words: '<b>None.</b> It breaks in smooth curves, like thick glass. That\u2019s fracture, not cleavage.' },
	};

	// ── Crystals: the cell (a, b, c, and its angles) and the faces drawn, each [h, k, l, how far out] ──
	const every = (list, far) => list.map(face => [...face, far]);
	const CRYSTALS = {
		cubic: { name: 'Cubic', cell: [1, 1, 1, 90, 90, 90], faces: [...every([[1, 0, 0], [0, 1, 0], [0, 0, 1]], 1), ...every([[1, 1, 1], [1, 1, -1], [1, -1, 1], [-1, 1, 1]], 1.32)], rule: 'All three axes are equal, and all at 90\u00b0', looks: 'The same from the front, the side and the top. <b>Cubes, eight-sided diamonds, and twelve-sided balls.</b>', like: 'Garnet, pyrite, galena, fluorite, halite' },
		tetragonal: { name: 'Tetragonal', cell: [6.607, 6.607, 5.982, 90, 90, 90], faces: [...every([[1, 0, 0], [0, 1, 0]], 1), ...every([[1, 0, 1], [0, 1, 1], [-1, 0, 1], [0, -1, 1]], 1.5)], rule: 'Two axes equal, one longer or shorter, all at 90\u00b0', looks: 'A cube that\u2019s been stretched. <b>Square ends.</b>', like: 'Zircon, rutile, cassiterite, scheelite, chalcopyrite' },
		hexagonal: { name: 'Hexagonal', cell: [9.21, 9.21, 9.19, 90, 90, 120], faces: [...every([[1, 0, 0], [0, 1, 0], [1, -1, 0]], 1), ...every([[0, 0, 1]], 1.7)], rule: 'Two equal axes at 120\u00b0, and one straight up', looks: 'Turn it a sixth of the way and it looks the same. <b>Six-sided ends.</b>', like: 'Beryl, apatite, pyrrhotite' },
		trigonal: { name: 'Trigonal', cell: [4.99, 4.99, 17.06, 90, 90, 120], faces: every([[1, 0, 4], [0, -1, 4], [-1, 1, 4]], 1), rule: 'Two equal axes at 120\u00b0, and one straight up, but only three sides repeat', looks: 'Turn it a third of the way and it looks the same. <b>Three-sided ends and leaning boxes.</b> Many books put it under hexagonal.', like: 'Calcite, quartz, tourmaline, corundum, hematite' },
		orthorhombic: { name: 'Orthorhombic', cell: [4.75, 10.2, 5.98, 90, 90, 90], faces: [...every([[0, 1, 0]], 0.8), ...every([[1, 1, 0], [1, -1, 0]], 0.95), ...every([[0, 2, 1], [0, -2, 1]], 1.25), ...every([[1, 0, 1], [-1, 0, 1]], 1.3)], rule: 'Three different axes, all at 90\u00b0', looks: 'Like a matchbox: <b>three different sides, all square to each other.</b>', like: 'Olivine, orthopyroxene, andalusite, barite, topaz' },
		monoclinic: { name: 'Monoclinic', cell: [8.56, 12.96, 7.21, 90, 116, 90], faces: [...every([[0, 1, 0]], 0.75), ...every([[1, 1, 0], [1, -1, 0]], 1), ...every([[0, 0, 1]], 1.15), ...every([[-2, 0, 1]], 1.4)], rule: 'Three different axes, with one leaning', looks: 'A matchbox pushed over <b>in one direction.</b> The biggest group: a third of all minerals.', like: 'Orthoclase, augite, hornblende, mica, gypsum' },
		triclinic: { name: 'Triclinic', cell: [8.14, 12.79, 7.16, 94.3, 116.6, 87.7], faces: [...every([[0, 1, 0]], 0.7), ...every([[1, 1, 0], [1, -1, 0]], 1), ...every([[0, 0, 1]], 1.1), ...every([[-1, 0, 1]], 1.35)], rule: 'Three different axes, all leaning', looks: '<b>Nothing is square to anything.</b> The only match for each face is the one straight across.', like: 'Plagioclase, microcline, kyanite, axinite' },
	};

	// ── Pairs people mix up: [one, other, the test, and what each does] ──
	const LOOKALIKES = [
		['Pyrite', 'Chalcopyrite', 'Scratch it with a knife', 'pyrite is too hard to scratch', 'chalcopyrite scratches, and leaves green-black powder'],
		['Pyrite', 'Gold', 'Press it with a needle', 'pyrite cracks or skids', 'gold dents'],
		['Quartz', 'Calcite', 'Put a drop of acid on it', 'quartz does nothing', 'calcite fizzes'],
		['Calcite', 'Dolomite', 'Put a drop of cold acid on it, before and after scratching', 'calcite fizzes right away', 'dolomite only fizzes as powder'],
		['Quartz', 'Feldspar', 'Turn it in the light and look for flat, shiny breaks', 'quartz breaks in curves', 'feldspar flashes from flat cleavages'],
		['Augite', 'Hornblende', 'Look at the angle between the cleavages', 'augite breaks near 90\u00b0', 'hornblende breaks at 56 and 124\u00b0'],
		['Magnetite', 'Hematite', 'Rub it on a streak plate', 'magnetite leaves black', 'hematite leaves red-brown'],
		['Galena', 'Stibnite', 'Look at how it breaks, and feel its weight', 'galena breaks into cubes and is very heavy', 'stibnite is in long blades, and lighter'],
		['Halite', 'Sylvite', 'Taste it', 'halite is plain salty', 'sylvite is bitter'],
		['Graphite', 'Molybdenite', 'Feel its weight, and look at the smear', 'graphite is light, with a black smear', 'molybdenite is twice as heavy, with a greenish smear'],
		['Gypsum', 'Anhydrite', 'Scratch it with a fingernail', 'gypsum scratches', 'anhydrite doesn\u2019t'],
		['Barite', 'Feldspar', 'Feel its weight', 'barite is surprisingly heavy', 'feldspar is ordinary'],
		['Sphalerite', 'Magnetite', 'Rub it on a streak plate, and hold a magnet to it', 'sphalerite leaves pale yellow, smells of rotten eggs, and ignores the magnet', 'magnetite leaves black and pulls hard'],
		['Pyrrhotite', 'Bornite', 'Hold a magnet to a fresh piece', 'pyrrhotite usually pulls on it', 'bornite doesn\u2019t'],
	];

	// ── What turns into what: [fresh, turns into, how] ──
	const CHANGES = {
		olivine: ['Olivine', ['Serpentine', 'Magnetite'], 'Water gets into the cracks first. The spare iron becomes magnetite, so the rock turns <b>magnetic</b>, and lighter.'],
		pyroxene: ['Augite', ['Actinolite', 'Chlorite'], 'Warm water turns it green and fibrous. It may keep the shape of the old crystal.'],
		biotite: ['Biotite', ['Chlorite'], 'It goes from brown to green, as potassium and iron leave. A good sign of fluid.'],
		plagioclase: ['Plagioclase', ['Muscovite', 'Epidote'], 'The calcium goes into epidote, and the rest into fine white mica (<b>sericite</b>). It looks cloudy or pale green.'],
		feldspar: ['Feldspar', ['Kaolinite'], 'Rain and weak acid wash out the potassium and leave <b>clay</b>. Chalky, and sticks to your tongue.'],
		pyrite: ['Pyrite', ['Goethite', 'Jarosite'], 'Air and water rust it, and make acid. Look for <b>square holes</b> stained brown.'],
		chalcopyrite: ['Chalcopyrite', ['Malachite', 'Chalcocite'], 'At the surface, the copper goes green. Below the water table, it settles out as <b>rich</b> chalcocite.'],
		galena: ['Galena', ['Anglesite', 'Cerussite'], 'It grows a dull, heavy, pale crust. Weigh it in your hand before you throw it out.'],
		anhydrite: ['Anhydrite', ['Gypsum'], 'It takes in water and <b>swells by over half</b>. That can heave tunnels and floors.'],
	};

	// ── What goes together ──
	// Pairs that shouldn't both be there and at peace: [one, other, why]
	const SEEN = ['Quartz', 'Feldspar', 'Plagioclase', 'Nepheline', 'Muscovite', 'Biotite', 'Chlorite', 'Olivine', 'Orthopyroxene', 'Augite', 'Diopside', 'Hornblende', 'Actinolite', 'Glaucophane', 'Epidote', 'Garnet', 'Staurolite', 'Andalusite', 'Kyanite', 'Sillimanite', 'Cordierite', 'Calcite', 'Dolomite', 'Wollastonite', 'Talc', 'Serpentine', 'Corundum', 'Kaolinite', 'Pyrophyllite', 'Alunite', 'Tourmaline', 'Spodumene', 'Magnetite', 'Hematite', 'Pyrite', 'Pyrrhotite', 'Pentlandite', 'Chalcopyrite', 'Bornite', 'Chalcocite', 'Sphalerite', 'Galena', 'Arsenopyrite', 'Graphite', 'Halite', 'Sylvite', 'Carnallite', 'Anhydrite', 'Gypsum'];
	const CLASHES = [
		['Quartz', 'Olivine', 'Spare silica turns magnesium olivine into orthopyroxene. Only very iron-rich olivine gets along with quartz.'],
		['Quartz', 'Nepheline', 'Nepheline and quartz make albite. A rock with nepheline had no silica to spare.'],
		['Quartz', 'Corundum', 'Together they make kyanite, andalusite or sillimanite.'],
		['Kyanite', 'Andalusite', 'They need different pressures. One is usually left over from before.'],
		['Kyanite', 'Sillimanite', 'They only sit together along one line of pressure and temperature. Usually one is replacing the other, which tells you which way it was going.'],
		['Andalusite', 'Sillimanite', 'They only sit together along one line of pressure and temperature. Usually sillimanite came later, as it got hotter.'],
		['Glaucophane', 'Andalusite', 'One needs high pressure and the other low.'],
		['Glaucophane', 'Sillimanite', 'One needs cold rock and the other hot.'],
		['Pyrrhotite', 'Hematite', 'One needs hardly any oxygen, and the other plenty. The hematite is later, or it\u2019s weathering.'],
		['Pyrrhotite', 'Chalcocite', 'They need very different amounts of sulphur. The chalcocite is probably later.'],
		['Graphite', 'Hematite', 'Graphite uses up the oxygen that hematite needs.'],
		['Olivine', 'Muscovite', 'One belongs in rock poor in silica and potassium, the other in rock with plenty.'],
		['Kaolinite', 'Biotite', 'Clay breaks down long before biotite grows. The clay is weathering, or later fluid.'],
		['Serpentine', 'Quartz', 'They react to make talc. The quartz is probably a later vein.'],
		['Gypsum', 'Garnet', 'Gypsum can\u2019t survive that much heat. It\u2019s later.'],
	];
	// Groups that point somewhere: [all of these, at least one of these, name, what it means]
	const GROUPS = [
		[['Quartz', 'Feldspar'], ['Biotite', 'Muscovite', 'Hornblende', 'Plagioclase'], 'Granite, or a gneiss made from one', 'The everyday mix for light-coloured rock.'],
		[['Plagioclase'], ['Augite', 'Olivine', 'Orthopyroxene'], 'Gabbro or basalt', 'Dark rock from the mantle\u2019s melt.'],
		[['Olivine', 'Orthopyroxene'], ['Diopside', 'Augite', 'Serpentine'], 'Peridotite', 'Mantle rock, or the bottom of a layered intrusion. Check for chromite and nickel.'],
		[['Nepheline'], ['Feldspar', 'Plagioclase', 'Augite'], 'Rock short of silica', 'Nepheline syenite and its kin. Look for zircon, apatite and rare earths.'],
		[['Chlorite', 'Epidote'], ['Actinolite', 'Plagioclase', 'Calcite'], 'Greenschist, or fluid alteration', 'About 300 to 450\u00b0C. Around an intrusion, it\u2019s the outer green halo.'],
		[['Hornblende', 'Plagioclase'], ['Garnet', 'Quartz', 'Epidote'], 'Amphibolite', 'Basalt, cooked at about 500 to 700\u00b0C.'],
		[['Glaucophane'], ['Epidote', 'Garnet', 'Chlorite', 'Quartz'], 'Blueschist', 'High pressure while still cold: an old subduction zone.'],
		[['Staurolite'], ['Garnet', 'Biotite', 'Muscovite', 'Quartz'], 'Mudstone, cooked to about 520 to 680\u00b0C', 'Staurolite only grows in that window, and only in rock rich in aluminium and iron.'],
		[['Sillimanite', 'Feldspar'], ['Quartz', 'Biotite', 'Garnet', 'Cordierite'], 'Very hot mudstone', 'Muscovite has broken down, above roughly 650 to 700\u00b0C. Expect melted streaks.'],
		[['Cordierite'], ['Andalusite', 'Biotite', 'Quartz'], 'Low-pressure heating', 'Often baked rock beside an intrusion.'],
		[['Garnet', 'Diopside'], ['Wollastonite', 'Calcite', 'Epidote', 'Magnetite'], 'Skarn', 'Limestone changed by fluid from an intrusion. Check for copper, tungsten, gold and zinc.'],
		[['Quartz', 'Muscovite', 'Pyrite'], [], 'Sericite alteration', 'Potassium-bearing, slightly acid fluid. Common beside gold veins and in porphyries.'],
		[['Feldspar', 'Biotite'], ['Magnetite', 'Chalcopyrite', 'Bornite'], 'Maybe potassic alteration', 'The hot heart of a porphyry, if the biotite is fine, shreddy and in veins.'],
		[['Alunite'], ['Kaolinite', 'Pyrophyllite', 'Quartz'], 'Very acid alteration', 'Hot, acid steam near the surface. Look for gold and copper below.'],
		[['Pyrrhotite', 'Chalcopyrite'], ['Pentlandite', 'Olivine', 'Orthopyroxene'], 'Magmatic nickel-copper sulphide', 'Check it for nickel, platinum and palladium.'],
		[['Sphalerite', 'Galena'], ['Pyrite', 'Dolomite', 'Chalcopyrite', 'Calcite'], 'Zinc-lead ore', 'With dolomite, think of ore in limestone. With pyrite and chalcopyrite, a massive sulphide.'],
		[['Arsenopyrite', 'Quartz'], ['Pyrite', 'Chlorite', 'Calcite', 'Muscovite'], 'A vein worth assaying for gold', 'Arsenic and gold travel together.'],
		[['Halite', 'Sylvite'], ['Carnallite', 'Anhydrite'], 'Potash', 'The last salts to come out of a drying sea.'],
		[['Halite', 'Anhydrite'], ['Gypsum', 'Dolomite'], 'Evaporite', 'A drying sea that never got as far as potash, at least here.'],
		[['Spodumene'], ['Quartz', 'Feldspar', 'Muscovite', 'Tourmaline'], 'Lithium pegmatite', 'Check for tantalum, tin and caesium too.'],
		[['Talc'], ['Serpentine', 'Dolomite', 'Chlorite'], 'Altered magnesium-rich rock', 'Peridotite or dolomite, changed by fluid.'],
	];

	// How bright opaque minerals look from above: percent of light sent back, and what you see
	const SHINE = [['Pyrite', 52, 'Pale yellow-white, hard, stands up from the rest'], ['Galena', 43, 'White, with triangular pits'], ['Chalcopyrite', 42, 'Yellow, soft'], ['Pyrrhotite', 38, 'Pinkish cream, and changes as it turns'], ['Hematite', 28, 'Bluish white, with red glints inside'], ['Magnetite', 20, 'Plain grey, stays black when crossed'], ['Sphalerite', 17, 'Dark grey, with yellow or red glints inside'], ['Quartz', 5, 'Nearly black']];

	// ── A drying sea: how much water is left when each starts, in percent ──
	const SALTS = [['Calcite', 50, 'calcite'], ['Gypsum', 20, 'gypsum'], ['Halite', 10, 'halite'], ['Potash and magnesium salts', 5, 'potash']];

	return { SLIDES, slideOf, ROCKS, HAND, handOf, TOOLS, TWINS, FRAMES, BREAKS, CRYSTALS, LOOKALIKES, CHANGES, SEEN, CLASHES, GROUPS, SHINE, SALTS };
})();
