// The igneous rocks, textures, shapes and volcanoes. To add or change one, start here. Nothing here touches the page.
const Igneous = (function () {
	// kind: how it cooled. made: what's in it. look: how to know it. where: where it forms. know: something worth knowing
	const ROCKS = [
		{ id: 'granite', name: 'Granite', kind: 'Slowly, deep down', made: 'Quartz, two feldspars, and a little mica or hornblende', look: 'Pale, speckled, with glassy grey quartz you can see', where: 'Thick continental crust, melted from below', know: 'Pink ones get the colour from potassium feldspar.' },
		{ id: 'granodiorite', name: 'Granodiorite', kind: 'Slowly, deep down', made: 'Quartz, more plagioclase than potassium feldspar, hornblende and biotite', look: 'Like granite, but greyer', where: 'Above sinking sea floor', know: 'Much of what people call granite, in countertops and in mountains, is this.' },
		{ id: 'tonalite', name: 'Tonalite', kind: 'Slowly, deep down', made: 'Quartz and plagioclase, with hardly any potassium feldspar', look: 'Pale grey, with dark specks and no pink', where: 'The oldest continents, and island arcs', know: 'A lot of the Shield’s old gneiss was this once.' },
		{ id: 'diorite', name: 'Diorite', kind: 'Slowly, deep down', made: 'Plagioclase and hornblende, with little or no quartz', look: 'Salt and pepper, about half dark', where: 'Above sinking sea floor', know: 'It has the same composition as andesite.' },
		{ id: 'gabbro', name: 'Gabbro', kind: 'Slowly, deep down', made: 'Plagioclase and pyroxene, sometimes olivine', look: 'Dark and heavy, with crystals you can see', where: 'The lower sea floor, and big layered intrusions', know: 'It has the same composition as basalt.' },
		{ id: 'anorthosite', name: 'Anorthosite', kind: 'Slowly, deep down', made: 'Nearly all plagioclase', look: 'Pale to grey, all one mineral. Some flash blue', where: 'Layered intrusions, and huge old bodies like Nain in Labrador', know: 'The bright parts of the Moon are made of it.' },
		{ id: 'syenite', name: 'Syenite', kind: 'Slowly, deep down', made: 'Mostly potassium feldspar, with little or no quartz', look: 'Like granite, without the glassy grey quartz', where: 'Rifts, and old gold camps', know: 'Gold sits with it around Kirkland Lake, Ontario.' },
		{ id: 'peridotite', name: 'Peridotite', kind: 'Slowly, deep down', made: 'Mostly olivine, with pyroxene', look: 'Green to black, very heavy. Often turned to serpentine', where: 'The mantle, and the bottom of big intrusions', know: 'Dunite is nearly all olivine. Most of the mantle is peridotite.' },
		{ id: 'pegmatite', name: 'Pegmatite', kind: 'In water-rich melt', made: 'Usually the same as granite, plus rare minerals', look: 'Giant crystals, centimetres to metres', where: 'The last part of a granite to freeze', know: 'Lithium, tantalum, caesium, and some of the Shield’s uranium.' },
		{ id: 'aplite', name: 'Aplite', kind: 'Fast, when its water got out', made: 'The same as granite', look: 'Pale, fine and sugary, in thin dykes', where: 'With pegmatite, often in the same dyke', know: 'Losing water freezes a melt, much as cooling does.' },
		{ id: 'diabase', name: 'Diabase (dolerite)', kind: 'Fairly fast, near the surface', made: 'Plagioclase needles with pyroxene around them', look: 'Dark, crystals just visible. Weathers brown', where: 'Dykes and sills', know: 'Great swarms of dykes cross the Shield. The Mackenzie dykes, 1,267 million years old, run from the Arctic toward Lake Superior.' },
		{ id: 'basalt', name: 'Basalt', kind: 'Fast, at the surface', made: 'Plagioclase and pyroxene, too small to see', look: 'Dark and heavy. May have bubbles, columns or pillows', where: 'Sea floor, hot spots and rifts', know: 'It’s the most common rock on the Earth’s surface, mostly under the sea.' },
		{ id: 'andesite', name: 'Andesite', kind: 'Fast, at the surface', made: 'Plagioclase, with pyroxene or hornblende', look: 'Medium grey, often with white feldspar crystals in it', where: 'Volcanoes above sinking sea floor', know: 'Named after the Andes.' },
		{ id: 'dacite', name: 'Dacite', kind: 'Fast, at the surface', made: 'Plagioclase, quartz, hornblende or biotite', look: 'Light grey, often with crystals in it', where: 'Volcanoes above sinking sea floor', know: 'Mount St. Helens erupts it.' },
		{ id: 'rhyolite', name: 'Rhyolite', kind: 'Fast, at the surface', made: 'The same as granite, too small to see', look: 'Pale, pink or grey. Often banded, from flowing', where: 'Continents, over melting crust', know: 'In the Flin Flon belt, zinc and copper ores often sit near old rhyolites.' },
		{ id: 'obsidian', name: 'Obsidian', kind: 'Too fast for crystals', made: 'Glass, usually with rhyolite’s chemistry', look: 'Black and shiny. Breaks in curves, with sharp edges', where: 'The skins of thick, viscous flows', know: 'Glass slowly turns to crystals, so very old obsidian is rare.' },
		{ id: 'pumice', name: 'Pumice', kind: 'Too fast for crystals', made: 'Glass froth', look: 'Pale, so full of bubbles it floats', where: 'Explosive eruptions', know: 'Scoria is the dark, heavier kind, from basalt.' },
		{ id: 'tuff', name: 'Tuff', kind: 'In the air, or in a hot cloud', made: 'Volcanic ash, pieces of pumice and broken crystals', look: 'Light for its size, with a mix of pieces', where: 'Around explosive volcanoes', know: 'Beds of ash can be dated, so they pin down the age of the beds around them.' },
		{ id: 'trachyte', name: 'Trachyte', kind: 'Fast, at the surface', made: 'Mostly potassium feldspar', look: 'Pale, and may feel rough', where: 'Hot spots and rifts', know: 'It has the same composition as syenite.' },
		{ id: 'phonolite', name: 'Phonolite', kind: 'Fast, at the surface', made: 'Feldspar with nepheline, and no quartz', look: 'Greenish grey, in thin slabs that ring when hit', where: 'Hot spots and rifts', know: 'Nepheline and quartz are never found together. They’d react and make feldspar.' },
		{ id: 'komatiite', name: 'Komatiite', kind: 'Fast, at the surface', made: 'Olivine and pyroxene', look: 'Green, with long thin blades like grass, called spinifex', where: 'Nearly all in rocks over 2.5 billion years old', know: 'It came out at about 1,600 °C, hotter than any lava today. Some have nickel at the bottom.' },
		{ id: 'kimberlite', name: 'Kimberlite', kind: 'Fast, in a pipe', made: 'Olivine, phlogopite and carbonate, with pieces of everything it passed', look: 'Blue-green and crumbly, with round olivines and foreign pieces', where: 'Old, thick continents, from below 150 km', know: 'It carries diamonds up. It doesn’t make them. Fort à la Corne, east of Prince Albert, is one of the largest fields known.' },
		{ id: 'lamprophyre', name: 'Lamprophyre', kind: 'Fairly fast, in dykes', made: 'Dark mica or hornblende crystals in a fine base', look: 'Dark dykes with shiny mica flakes, and no feldspar crystals', where: 'Along deep faults, often near gold', know: 'It’s easy to mistake for kimberlite in core.' },
		{ id: 'carbonatite', name: 'Carbonatite', kind: 'Either way', made: 'Over half carbonate: calcite, dolomite or ankerite', look: 'Looks like marble, but cuts other rock, and has apatite and magnetite', where: 'Rifts in old continents', know: 'The world’s main source of niobium and many of its rare earths.' },
	];

	const TEXTURES = [
		{ id: 'coarse', name: 'Crystals you can see', word: 'Phaneritic', means: 'It cooled slowly, deep down.', like: 'Granite, gabbro' },
		{ id: 'fine', name: 'Too small to see', word: 'Aphanitic', means: 'It cooled fast, at the surface or in a thin dyke.', like: 'Basalt, rhyolite' },
		{ id: 'porphyry', name: 'Big crystals in a fine base', word: 'Porphyritic', means: 'It cooled slowly, then fast. Usually it sat in a chamber, then rose.', like: 'Andesite porphyry' },
		{ id: 'glass', name: 'No crystals at all', word: 'Glassy', means: 'It froze before any could grow.', like: 'Obsidian' },
		{ id: 'bubbles', name: 'Full of bubbles', word: 'Vesicular', means: 'Gas came out as the pressure dropped, near the surface.', like: 'Scoria, pumice' },
		{ id: 'giant', name: 'Giant crystals', word: 'Pegmatitic', means: 'It grew from the last, watery part of the melt, where atoms move easily.', like: 'Pegmatite' },
		{ id: 'packed', name: 'Neat crystals, packed together', word: 'Cumulate', means: 'Crystals piled up on the floor of a chamber, with a little melt frozen between.', like: 'Dunite, chromite layers' },
		{ id: 'needles', name: 'Needles, with one mineral around them', word: 'Ophitic', means: 'Plagioclase needles grew first. Pyroxene filled in around them.', like: 'Diabase' },
		{ id: 'blades', name: 'Long thin blades', word: 'Spinifex', means: 'Very hot lava, chilled quickly from the top. The blades are olivine.', like: 'Komatiite' },
	];

	// Finer textures: what each looks like, and what happened
	const FINER = [
		{ id: 'zoned', word: 'Zoned', name: 'Rings in one crystal', means: 'The melt kept changing while the crystal grew. Rings that jump back mean new magma arrived.', like: 'Plagioclase in andesite' },
		{ id: 'graphic', word: 'Graphic', name: 'Quartz wedges in feldspar, like writing', means: 'Both grew at once, at the lowest melting point.', like: 'Pegmatite' },
		{ id: 'perthite', word: 'Perthitic', name: 'Pale stripes in potassium feldspar', means: 'One feldspar separated into two as it cooled slowly.', like: 'Granite, syenite' },
		{ id: 'trachytic', word: 'Trachytic', name: 'Laths lined up', means: 'It was still flowing as it froze, and the crystals turned to follow.', like: 'Trachyte, many lavas' },
		{ id: 'spherulites', word: 'Spherulitic', name: 'Balls of fine, radiating crystals', means: 'Glass, or a very stiff melt, crystallized outward from points.', like: 'Rhyolite, obsidian' },
		{ id: 'amygdales', word: 'Amygdaloidal', name: 'Filled bubbles', means: 'Gas made holes, and water later filled them with calcite, zeolite, quartz or chlorite.', like: 'Old basalt' },
		{ id: 'bands', word: 'Flow-banded', name: 'Folded, coloured bands', means: 'Stiff lava dragged and folded as it moved.', like: 'Rhyolite' },
		{ id: 'welded', word: 'Eutaxitic', name: 'Flattened glassy lenses', means: 'Hot ash and pumice settled, and squashed together under their own weight.', like: 'Welded tuff' },
		{ id: 'eaten', word: 'Embayed', name: 'Rounded crystals with deep bays', means: 'The crystal started to dissolve. The melt got hotter, or the pressure dropped.', like: 'Quartz in rhyolite' },
		{ id: 'corona', word: 'Corona, or reaction rim', name: 'One mineral with a rim of another', means: 'It reacted with the melt, or with its neighbour, and didn’t finish.', like: 'Olivine in gabbro' },
	];

	const BODIES = [
		{ id: 'batholith', name: 'Batholith', what: 'A huge body of slowly cooled rock, over 100 km² at the surface, built from many smaller ones.' },
		{ id: 'dyke', name: 'Dyke', what: 'A sheet that cuts across the layers. It fills a crack.' },
		{ id: 'sill', name: 'Sill', what: 'A sheet squeezed in between layers.' },
		{ id: 'laccolith', name: 'Laccolith', what: 'Viscous magma pushed in between layers, and domed up the ones above.' },
		{ id: 'neck', name: 'Volcanic neck', what: 'The hardened pipe of an old volcano, after the soft parts wore away.' },
		{ id: 'xenolith', name: 'Xenolith', what: 'A piece of other rock that fell in and froze there. It’s older than the rock around it.' },
	];

	const VOLCANOES = [
		{ id: 'shield', name: 'Shield volcano', magma: 'Basalt', steep: 'Gentle, 2 to 10°', shape: 'Very wide and low, built of thousands of thin, runny flows.', like: 'Mauna Loa, Hawaii', danger: 'Lava you can usually walk away from.' },
		{ id: 'layered', name: 'Stratovolcano', magma: 'Mostly andesite and dacite', steep: 'Steep, about 30° near the top', shape: 'A tall cone, with layers of lava, ash and rubble.', like: 'Mount Baker, Fuji', danger: 'Explosions, fast hot clouds of ash, and mud flows.' },
		{ id: 'cinder', name: 'Cinder cone', magma: 'Basalt', steep: 'Steep, about 33°', shape: 'A small pile of loose cinders, usually from one eruption.', like: 'Eve Cone, British Columbia', danger: 'Hot pieces thrown a few hundred metres.' },
		{ id: 'dome', name: 'Lava dome', magma: 'Dacite or rhyolite', steep: 'Very steep, and rough', shape: 'Lava too viscous to flow far, piled up over the vent.', like: 'Inside Mount St. Helens', danger: 'It can crumble, or blow out sideways.' },
		{ id: 'caldera', name: 'Caldera', magma: 'Often rhyolite', steep: 'A hole, kilometres across', shape: 'The ground fell in after the chamber below emptied.', like: 'Yellowstone, Crater Lake', danger: 'The biggest eruptions there are. They’re very rare.' },
		{ id: 'maar', name: 'Maar', magma: 'Any kind', steep: 'A low ring around a crater', shape: 'Magma met groundwater, and steam blew a hole below ground level.', like: 'Fort à la Corne, now buried', danger: 'Steam blasts, with little warning.' },
	];

	// Volcanic fragments, by size in mm
	const BITS = [{ name: 'Fine ash', to: 0.0625, rock: 'Fine tuff' }, { name: 'Coarse ash', to: 2, rock: 'Coarse tuff' }, { name: 'Lapilli', to: 64, rock: 'Lapilli tuff' }, { name: 'Bombs or blocks', to: Infinity, rock: 'Agglomerate, or pyroclastic breccia' }];

	// Where magma's made. why: pressure, water or heat
	const PLACES = [
		{ id: 'ridge', name: 'Mid-ocean ridge', why: 'Pressure drops', makes: 'Basalt, with gabbro below', words: 'Plates pull apart, and hot mantle rises to fill the gap. As the pressure drops, it melts.', look: 'Pillow lava, sheeted dykes, then gabbro. Low in potassium.' },
		{ id: 'arc', name: 'Above sinking sea floor', why: 'Water', makes: 'Andesite, dacite and granodiorite', words: 'Water comes out of the sinking plate. It lowers the melting point of the mantle above.', look: 'Hornblende and biotite, from the water. Explosive volcanoes.' },
		{ id: 'spot', name: 'Hot spot', why: 'Pressure drops, in hotter mantle', makes: 'Lots of basalt', words: 'Unusually hot mantle rises, so it starts to melt deeper, and more of it melts.', look: 'A line of volcanoes that get older along it. More titanium and potassium than at a ridge.' },
		{ id: 'rift', name: 'Continental rift', why: 'Pressure drops', makes: 'Basalt and rhyolite, little in between. Odd ones too', words: 'A continent stretches and thins, so mantle rises under it. Its basalt heats the crust, which melts as well.', look: 'Dark and pale rock side by side. Syenite, phonolite and carbonatite.' },
		{ id: 'collision', name: 'Under a mountain belt', why: 'Heat, in buried mud', makes: 'Granite with white mica', words: 'Thick crust slowly heats up. Buried shale has mica, which gives off water as it breaks down, so it melts.', look: 'Pale granite with muscovite and garnet. Pegmatites.' },
	];

	// What grows as a basalt magma cools, hottest first. to: about where it stops mattering
	const ORDER = [
		{ name: 'Olivine', from: 1250, dark: true, note: 'Heavy, and low in silica' }, { name: 'Pyroxene', from: 1180, dark: true, note: 'Augite, the usual one' }, { name: 'Calcium plagioclase', from: 1200, dark: false, note: 'White to dark grey' },
		{ name: 'Hornblende', from: 950, dark: true, note: 'Only if there’s water' }, { name: 'Sodium plagioclase', from: 900, dark: false, note: 'White' }, { name: 'Biotite', from: 850, dark: true, note: 'Black mica' },
		{ name: 'Potassium feldspar', from: 750, dark: false, note: 'Often pink' }, { name: 'Quartz', from: 720, dark: false, note: 'Whatever silica’s left' },
	];
	// The simple corners of the naming triangle: from quartz, potassium feldspar and plagioclase, as shares of the three
	function named(quartz, potassium, plagioclase) {
		const all = quartz + potassium + plagioclase, q = 100 * quartz / all, p = 100 * plagioclase / Math.max(1e-9, potassium + plagioclase);
		if (q > 60) return 'Quartz-rich granitoid';
		if (q >= 20) return p < 10 ? 'Alkali feldspar granite' : p < 65 ? 'Granite' : p < 90 ? 'Granodiorite' : 'Tonalite';
		const front = q >= 5 ? 'Quartz ' : '';
		const back = p < 10 ? 'alkali feldspar syenite' : p < 35 ? 'syenite' : p < 65 ? 'monzonite' : p < 90 ? 'monzodiorite or monzogabbro' : 'diorite or gabbro';
		return front ? front + back : back[0].toUpperCase() + back.slice(1);
	}
	// ── Names for dark rocks, and for lavas from their chemistry ──
	// Plagioclase, pyroxene and olivine, as shares of the three (IUGS, simplified)
	function darkName(plagioclase, pyroxene, olivine) {
		const all = Math.max(1e-9, plagioclase + pyroxene + olivine), [p, x, o] = [plagioclase, pyroxene, olivine].map(value => 100 * value / all);
		if (p > 90) return 'Anorthosite';
		if (p < 10) return o > 90 ? 'Dunite' : o >= 40 ? 'Peridotite' : o >= 5 ? 'Olivine pyroxenite' : 'Pyroxenite';
		const name = x < 5 ? 'troctolite' : o < 5 ? 'gabbro or norite' : 'olivine gabbro', front = p > 65 ? 'Leuco-' : p < 35 ? 'Mela-' : '';
		return front ? front + name : name[0].toUpperCase() + name.slice(1);
	}
	// The total alkali and silica diagram (Le Bas and others, 1986). Each field's corners are [silica, sodium plus potassium oxides]
	const FIELDS = [['Picrobasalt', [[41, 0], [41, 3], [45, 3], [45, 0]]], ['Basalt', [[45, 0], [45, 5], [52, 5], [52, 0]]], ['Basaltic andesite', [[52, 0], [52, 5], [57, 5.9], [57, 0]]], ['Andesite', [[57, 0], [57, 5.9], [63, 7], [63, 0]]], ['Dacite', [[63, 0], [63, 7], [69, 8], [77, 0]]], ['Rhyolite', [[77, 0], [69, 8], [69, 16], [82, 16], [82, 0]]],
		['Trachybasalt', [[45, 5], [49.4, 7.3], [52, 5]]], ['Basaltic trachyandesite', [[52, 5], [49.4, 7.3], [53, 9.3], [57, 5.9]]], ['Trachyandesite', [[57, 5.9], [53, 9.3], [57.6, 11.7], [63, 7]]], ['Trachyte', [[63, 7], [57.6, 11.7], [61, 16], [69, 16], [69, 8]]], ['Tephrite or basanite', [[41, 3], [41, 7], [45, 9.4], [49.4, 7.3], [45, 5], [45, 3]]], ['Phonotephrite', [[45, 9.4], [48.4, 11.5], [53, 9.3], [49.4, 7.3]]], ['Tephriphonolite', [[48.4, 11.5], [52.5, 14], [57.6, 11.7], [53, 9.3]]], ['Phonolite', [[52.5, 14], [50, 16], [61, 16], [57.6, 11.7]]]].map(([name, corners]) => ({ name, corners }));
	const within = (x, y, corners) => { let isIn = false; corners.forEach(([a, b], i) => { const [c, d] = corners[(i + 1) % corners.length]; if ((b > y) !== (d > y) && x < (c - a) * (y - b) / (d - b) + a) isIn = !isIn; }); return isIn; };
	const lavaName = (silica, alkalis) => FIELDS.find(({ corners }) => within(silica + 1e-6, alkalis + 1e-6, corners))?.name ?? (silica < 53 ? 'Foidite' : 'Outside the diagram');
	return { darkName, FIELDS, lavaName, ROCKS, TEXTURES, FINER, BODIES, VOLCANOES, BITS, PLACES, ORDER, named };
})();
