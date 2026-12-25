(function () {
	const { say, whole } = Draw;

	// The lessons, the problems and the tabs are the shared part of every guide: learn.js. ToolParts is in learn-parts.js
	const learn = Learn({ key: 'igneous-guide' }), { el, start, number, box, pills, result, problem, showTool } = learn;
	const { typed, figure, pair, trio, note, table, select, example, unread, UNREAD } = ToolParts(learn);
	const small = name => name[0].toLowerCase() + name.slice(1), TWIN = { granite: 'rhyolite', granodiorite: 'dacite', tonalite: 'dacite', diorite: 'andesite', gabbro: 'basalt', syenite: 'trachyte' };
	const curve = (rule, from, to, count = 80) => Array.from({ length: count + 1 }, (_, i) => { const x = from + (to - from) * i / count; return [x, rule(x)]; });

	const TOOLS = {
		rocks: { name: 'Rocks', about: 'What each rock is, how to know it, and where it forms.', fields: () => [select('rock', 'Rock', [...Igneous.ROCKS].sort((a, b) => a.name.localeCompare(b.name, 'en')).map(({ id, name }) => [id, name]), 'granite')],
			answer() {
				const one = Igneous.ROCKS.find(({ id }) => id === typed('rock', 'granite')), twin = TWIN[one.id] ?? Object.keys(TWIN).find(id => TWIN[id] === one.id), other = Igneous.ROCKS.find(({ id }) => id === twin);
				const LOOKS = { pegmatite: 'giant', basalt: 'fine', rhyolite: 'fine', andesite: 'porphyry', dacite: 'porphyry', obsidian: 'glass', pumice: 'bubbles', diabase: 'needles', komatiite: 'blades', peridotite: 'packed', granite: 'coarse', granodiorite: 'coarse' };
				return [result(one.name, `${one.look}.`, one.know), table(null, [['Made of', one.made], ['Cooled', one.kind], ['Where', one.where], ...(other ? [[TWIN[one.id] ? 'Cooled fast, it’s' : 'Cooled slowly, it’s', other.name]] : [])]), ...(one.id === 'kimberlite' ? [figure({ pipe: {} })] : LOOKS[one.id] ? [figure({ thin: { kind: LOOKS[one.id] } })] : [])];
			} },

		melting: { name: 'Melting', about: 'Where rising mantle starts to melt, and how much crust it could make.', fields: () => [box('melting-heat', 'How hot the mantle is, °C, if brought to the surface', '1350'), example('melting', { 'melting-heat': '1350' })],
			answer() {
				const heat = number('melting-heat');
				if (unread(['melting-heat'])) return problem(UNREAD);
				if (heat === null) return problem('Type how hot it is. Ordinary mantle is about 1,350 °C, and hot spots are 100 to 250 more.');
				if (heat < 1100 || heat > 1650) return problem('This works from 1,100 to 1,650 °C.');
				const { km, most, crust, squeeze } = Magma.melting(heat);
				if (km <= 0) return [result('It never melts', 'It’s too cool to melt dry, even at the surface.')];
				return [result(`Melts from ${whole(km)} km down`, `By the top, about ${whole(most * 100)}% of it has melted.`, `If all of that got out, the crust would be about ${whole(crust)} km thick.`), figure({ graph: { label: 'Rising mantle and its melting point', x: { from: 0, to: 220, name: 'km down' }, y: { from: 1000, to: 2000, name: '°C', ticks: [1200, 1400, 1600, 1800].map(tick => [tick, String(tick)]) }, lines: [{ points: curve(at => Magma.solidus(at / Magma.KM), 0, 220) }, { points: curve(at => Magma.rising(heat, at / Magma.KM), 0, 220), look: 'look-second' }], dots: [{ x: km, y: Magma.rising(heat, squeeze), name: 'starts here', side: 'right' }] } }), table(null, [['Pressure there', `${say(squeeze)} GPa`], ['Real sea floor', 'About 7 km thick'], ['Iceland', 'About 25 to 40 km']]), note('For dry mantle that rises all the way. Under a thick plate it stops sooner, so less melts. A little water starts it deeper.')];
			} },

		cooling: { name: 'Cooling', about: 'How long a dyke, sill or flow takes to freeze.', fields: () => [box('cooling-wide', 'How wide, m', '10'), trio(box('cooling-magma', 'Magma, °C', '1150'), box('cooling-rock', 'Rock, °C', '100'), box('cooling-to', 'Frozen at, °C', '950')), example('cooling', { 'cooling-wide': '10', 'cooling-magma': '1150', 'cooling-rock': '100', 'cooling-to': '950' })],
			answer() {
				const ids = ['cooling-wide', 'cooling-magma', 'cooling-rock', 'cooling-to'], [wide, magma, rock, to] = ids.map(number);
				if (unread(ids)) return problem(UNREAD);
				if (ids.some(id => number(id) === null)) return problem('Type all four. Basalt is about 1,150 °C and solid by 950. Granite is about 800 and solid by 680.');
				if (!(wide > 0 && magma > to && to > rock && rock >= -50 && magma <= 1800)) return problem('The magma has to be hotter than where it freezes, and that has to be hotter than the rock.');
				const years = Heat.middle({ wide, magma, rock, to });
				return [result(Heat.write(years), 'Until the middle is solid.', `Its edges never get past ${whole((magma + rock) / 2)} °C.`), figure({ graph: { label: 'The middle, cooling', x: { from: 0, to: years * 4, name: years >= 2 ? 'years' : 'days', ticks: Draw.steps(0, years * 4 * (years >= 2 ? 1 : 365.25), 4).map(tick => [tick / (years >= 2 ? 1 : 365.25), say(tick)]) }, y: { from: 0, to: magma * 1.05, name: '°C' }, lines: [{ points: curve(at => Heat.sheet({ wide, magma, rock, away: -wide / 2, years: at }), 0, years * 4) }], dots: [{ x: years, y: to, name: 'solid', side: 'right' }] } }), table(null, [['Twice as wide', Heat.write(years * 4)], ['Half as wide', Heat.write(years / 4)]]), note('This is heat moving through still rock. Growing crystals give off heat, so a real one takes up to about twice as long. Water moving through cools it faster.')];
			} },

		fraction: { name: 'Fractional crystallization', about: 'What’s left in the melt as crystals grow.', fields: () => [box('fraction-start', 'In the magma at first, ppm', '100'), pair(box('fraction-likes', 'Crystals ÷ melt (D)', '0.05'), box('fraction-frozen', 'Turned to crystals, %', '60')), example('fraction', { 'fraction-start': '250', 'fraction-likes': '8', 'fraction-frozen': '15' })],
			answer() {
				const ids = ['fraction-start', 'fraction-likes', 'fraction-frozen'], [first, likes, frozen] = ids.map(number);
				if (unread(ids)) return problem(UNREAD);
				if ([first, likes, frozen].includes(null)) return problem('Type all three.');
				if (!(first >= 0 && likes >= 0 && frozen >= 0 && frozen < 100)) return problem('Nothing can be below zero, and some melt has to be left.');
				const left = 1 - frozen / 100, gone = Magma.leaving(first, likes, left), kept = Magma.staying(first, likes, left);
				return [result(`${say(gone)} ppm`, 'In the melt that’s left, if the crystals sink away.', `${say(kept)} ppm, if they stay and keep swapping with it.`), figure({ graph: { label: 'What’s in the melt as it freezes', x: { from: 0, to: 95, name: 'turned to crystals, %' }, y: { from: 0, to: Math.max(first * 1.2, Math.min(first * 12, Magma.leaving(first, likes, 0.05)), 1e-6), name: 'ppm' }, lines: [{ points: curve(x => Magma.leaving(first, likes, 1 - x / 100), 0, 95) }, { points: curve(x => Magma.staying(first, likes, 1 - x / 100), 0, 95), look: 'look-faint' }], dots: frozen <= 95 ? [{ x: frozen, y: gone }] : [] } }), table(['Roughly, in basalt', 'D'], [['Nickel, in olivine', '5 to 15'], ['Chromium, in pyroxene', '5 to 30'], ['Strontium, in plagioclase', '1.5 to 3'], ['Zirconium, before zircon grows', 'under 0.1'], ['Rubidium, before mica grows', 'under 0.1']]), note('D is for all the crystals together. If half of them are olivine at 10 and half are plagioclase at 0.1, D is about 5.')];
			} },

		mixing: { name: 'Mixing', about: 'What two magmas make, or how much of each is in a mixture.', fields: () => { const kind = typed('mixing-kind'); return [pills('mixing-kind', 'Find', [['', 'The mixture'], ['share', 'How much of each']], () => showTool('mixing')), pair(box('mixing-one', 'In the first, % or ppm', '73'), box('mixing-two', 'In the second', '50')), kind === 'share' ? box('mixing-made', 'In the mixture', '60') : box('mixing-share', 'How much is the first, %', '40'), example('mixing', kind === 'share' ? { 'mixing-one': '73', 'mixing-two': '50', 'mixing-made': '60' } : { 'mixing-one': '73', 'mixing-two': '50', 'mixing-share': '40' })]; },
			answer() {
				const isShare = typed('mixing-kind') === 'share', ids = ['mixing-one', 'mixing-two', isShare ? 'mixing-made' : 'mixing-share'], [one, two, last] = ids.map(number);
				if (unread(ids)) return problem(UNREAD);
				if ([one, two, last].includes(null)) return problem('Type all three.');
				if (one < 0 || two < 0) return problem('Those can’t be below zero.');
				if (!isShare) return last < 0 || last > 100 ? problem('How much is the first goes from 0 to 100%.') : [result(say(Magma.mixed(one, two, last / 100), 4), `With ${say(last)}% of the first and ${say(100 - last)}% of the second.`), note('This works for any one element or oxide. It doesn’t work for ratios, like strontium isotopes. Those need how much of the element is in each.')];
				if (one === two) return problem('They’re the same, so this can’t tell them apart. Pick an element that differs.');
				const share = 100 * (last - two) / (one - two);
				return share < 0 || share > 100 ? [result('Not a mix of these two', 'It has more, or less, than either of them.', 'Something else happened, or a third thing got in.')] : [result(`${say(share)}% of the first`, `And ${say(100 - share)}% of the second.`), note('Try it with a few elements. If it’s really a mix, they should all give about the same answer.')];
			} },

		zircon: { name: 'Zircon thermometry', about: 'How hot a granite magma was, from an analysis of it.', fields: () => [trio(box('zircon-SiO2', 'SiO₂, %', '72'), box('zircon-Al2O3', 'Al₂O₃, %', '14'), box('zircon-CaO', 'CaO, %', '1.5')), trio(box('zircon-Na2O', 'Na₂O, %', '3.5'), box('zircon-K2O', 'K₂O, %', '4.5'), box('zircon-FeO', 'FeO, %', '1.8')), pair(box('zircon-MgO', 'MgO, %', '0.4'), box('zircon-ppm', 'Zirconium, ppm', '150')), example('zircon', { 'zircon-SiO2': '72', 'zircon-Al2O3': '14', 'zircon-CaO': '1.5', 'zircon-Na2O': '3.5', 'zircon-K2O': '4.5', 'zircon-FeO': '1.8', 'zircon-MgO': '0.4', 'zircon-ppm': '150' })],
			answer() {
				const names = ['SiO2', 'Al2O3', 'CaO', 'Na2O', 'K2O', 'FeO', 'MgO'], ids = [...names.map(name => `zircon-${name}`), 'zircon-ppm'], values = Object.fromEntries(names.map(name => [name, number(`zircon-${name}`) ?? 0])), ppm = number('zircon-ppm');
				if (unread(ids)) return problem(UNREAD);
				if (ppm === null || !values.SiO2 || !values.Al2O3) return problem('Type at least silica, aluminium and zirconium. Leave out what you don’t have.');
				if (!(ppm > 0) || Object.values(values).some(value => value < 0)) return problem('Nothing can be below zero, and there has to be some zirconium.');
				const total = Object.values(values).reduce((a, b) => a + b, 0);
				if (total > 105) return problem(`Those add to ${say(total)}%. An analysis should be near 100.`);
				const { loose, older, newer } = Magma.zircon(values, ppm);
				return [result(`About ${whole(newer / 10) * 10} to ${whole(older / 10) * 10} °C`, 'If it was all melt, and had no old zircons in it.', values.SiO2 < 63 ? 'This is made for granite and rhyolite. For a rock this low in silica, zircon likely came late, so don’t rely on it.' : loose < 0.9 || loose > 1.9 ? 'This rock is outside what the method was tested on, so be careful with it.' : ''), table(null, [['Boehnke and others, 2013', `${whole(newer)} °C`], ['Watson and Harrison, 1983', `${whole(older)} °C`], ['M, how loose the melt is', say(loose)]]), note('Old zircons make it read too hot, so check them for old middles. If crystals sank or piled up, it can go either way.')];
			} },

		mantle: { name: 'Olivine and magma', about: 'Whether a basalt came straight from the mantle, from its iron and magnesium.', fields: () => [pair(box('mantle-MgO', 'MgO, %', '10'), box('mantle-FeO', 'All iron as FeO, %', '10')), box('mantle-ferrous', 'Of the iron, the Fe²⁺ kind, %', '90'), example('mantle', { 'mantle-MgO': '10', 'mantle-FeO': '10', 'mantle-ferrous': '90' })],
			answer() {
				const ids = ['mantle-MgO', 'mantle-FeO', 'mantle-ferrous'], [magnesia, iron, given] = ids.map(number), ferrous = given ?? 90;
				if (unread(ids)) return problem(UNREAD);
				if (magnesia === null || iron === null) return problem('Type the magnesium and the iron.');
				if (!(magnesia > 0 && iron > 0 && ferrous > 0 && ferrous <= 100)) return problem('They have to be above zero, and Fe²⁺ can’t be over 100%.');
				const { number: value, olivine } = Magma.magnesium(magnesia, iron, ferrous / 100);
				return [result(`Magnesium number ${say(value)}`, `It would grow olivine that’s ${say(olivine)}% the magnesium kind (Fo${whole(olivine)}).`, olivine >= 89.5 ? 'That matches mantle olivine, so it could be straight from the mantle. Extra olivine crystals in the rock can fool this.' : olivine > 80 ? 'Mantle olivine is about Fo90, so it’s lost some olivine since.' : 'It’s lost a lot of its olivine and pyroxene since the mantle.'), table(null, [['Straight from the mantle', 'About 70 to 73'], ['Ordinary sea floor basalt', 'About 55 to 65'], ['Andesite', 'About 40 to 55']]), note('If your lab gives iron as Fe₂O₃, multiply it by 0.8998 to get FeO.')];
			} },
	};

	start(TOOLS);
})();
