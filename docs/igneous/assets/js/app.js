(function () {
	const { say, whole } = Draw;

	// The lessons, the problems and the tabs are the shared part of every guide: learn.js. ToolParts is in learn-parts.js
	const learn = Learn({ key: 'igneous-guide' }), { el, start, number, box, pills, result, problem, showTool, data, keep } = learn;
	const { typed, figure, pair, trio, note, table, select, example, unread, UNREAD } = ToolParts(learn);
	const small = name => name[0].toLowerCase() + name.slice(1), TWIN = { granite: 'rhyolite', granodiorite: 'dacite', tonalite: 'dacite', diorite: 'andesite', gabbro: 'basalt', syenite: 'trachyte' };
	const curve = (rule, from, to, count = 80) => Array.from({ length: count + 1 }, (_, i) => { const x = from + (to - from) * i / count; return [x, rule(x)]; });

	// An analysis, typed once and shared by several tools
	const OXIDES = [['SiO2', 'SiO₂'], ['TiO2', 'TiO₂'], ['Al2O3', 'Al₂O₃'], ['Fe2O3', 'Fe₂O₃'], ['FeO', 'FeO'], ['MnO', 'MnO'], ['MgO', 'MgO'], ['CaO', 'CaO'], ['Na2O', 'Na₂O'], ['K2O', 'K₂O'], ['P2O5', 'P₂O₅']], HINTS = Sums.TYPICAL.andesite;
	const analysis = () => { const boxes = OXIDES.map(([id, name]) => box(`rock-${id}`, `${name}, %`, HINTS[id] ? String(HINTS[id]) : '0')); return [0, 3, 6, 9].map(i => (i === 9 ? pair : trio)(...boxes.slice(i, i + 3))); };
	const filled = kind => Object.fromEntries(OXIDES.map(([id]) => [`rock-${id}`, String(Sums.TYPICAL[kind][id] ?? '')]));
	const typical = tool => { const one = select(`${tool}-typical`, 'Fill in a typical rock, or type your own below', [['', 'My own'], ...Object.entries(Sums.TYPICAL).map(([id, { name }]) => [id, name])], '', () => { const kind = typed(`${tool}-typical`); if (kind) { Object.assign(data.typed, filled(kind), tool === 'melts' ? { 'melts-heat': String(Sums.TYPICAL[kind].heat) } : {}); keep(); } showTool(tool); }); return one; };
	const read = () => Object.fromEntries(OXIDES.map(([id]) => [id, number(`rock-${id}`) ?? 0]));
	// What's wrong with it, if anything
	function check(parts, more) {
		const ids = [...OXIDES.map(([id]) => `rock-${id}`), ...more], total = Object.values(parts).reduce((a, b) => a + b, 0);
		return unread(ids) ? UNREAD : !parts.SiO2 || !parts.Al2O3 ? 'Type at least silica and aluminum, or pick a typical rock.' : Object.values(parts).some(value => value < 0) ? 'Nothing can be below zero.' : total < 80 || total > 105 ? `Those add to ${say(total)}%. An analysis should be near 100, or a little under if there’s water.` : '';
	}

	const TOOLS = {
		rocks: { name: 'Rocks', about: 'What each rock is, how to know it, and where it forms.', fields: () => [select('rock', 'Rock', [...Igneous.ROCKS].sort((a, b) => a.name.localeCompare(b.name, 'en')).map(({ id, name }) => [id, name]), 'granite')],
			answer() {
				const one = Igneous.ROCKS.find(({ id }) => id === typed('rock', 'granite')), twin = TWIN[one.id] ?? Object.keys(TWIN).find(id => TWIN[id] === one.id), other = Igneous.ROCKS.find(({ id }) => id === twin);
				const LOOKS = { pegmatite: 'giant', basalt: 'fine', rhyolite: 'fine', andesite: 'porphyry', dacite: 'porphyry', obsidian: 'glass', pumice: 'bubbles', diabase: 'needles', komatiite: 'blades', peridotite: 'packed', granite: 'coarse', granodiorite: 'coarse' };
				return [result(one.name, `${one.look}.`, one.know), table(null, [['Made of', one.made], ['Cooled', one.kind], ['Where', one.where], ...(other ? [[TWIN[one.id] ? 'Cooled fast, it’s' : 'Cooled slowly, it’s', other.name]] : [])]), ...(one.id === 'kimberlite' ? [figure({ pipe: {} })] : LOOKS[one.id] ? [figure({ thin: { kind: LOOKS[one.id] } })] : [])];
			} },

		melting: { name: 'Mantle melting', about: 'Where rising mantle starts to melt, and how much crust it could make.', fields: () => [box('melting-heat', 'How hot the mantle is, °C, if brought to the surface', '1350'), example('melting', { 'melting-heat': '1350' })],
			answer() {
				const heat = number('melting-heat');
				if (unread(['melting-heat'])) return problem(UNREAD);
				if (heat === null) return problem('Type how hot it is. Ordinary mantle is about 1,350 °C, and hot spots are 100 to 250 more.');
				if (heat < 1100 || heat > 1650) return problem('This works from 1,100 to 1,650 °C.');
				const { km, most, crust, squeeze } = Magma.melting(heat);
				if (km <= 0) return [result('It never melts', 'It’s too cool to melt dry, even at the surface.')];
				return [result(`Melts from ${whole(km)} km down`, `By the top, about ${whole(most * 100)}% of it has melted.`, `If all of that got out, the crust would be about ${whole(crust)} km thick.`), figure({ graph: { label: 'Rising mantle and its melting point', x: { from: 0, to: 220, name: 'km down' }, y: { from: 1000, to: 2000, name: '°C', ticks: [1200, 1400, 1600, 1800].map(tick => [tick, String(tick)]) }, lines: [{ points: curve(at => Magma.solidus(at / Magma.KM), 0, 220) }, { points: curve(at => Magma.rising(heat, at / Magma.KM), 0, 220), look: 'look-second' }], dots: [{ x: km, y: Magma.rising(heat, squeeze), name: 'starts here', side: 'right' }] } }), table(null, [['Pressure there', `${say(squeeze)} GPa`], ['Real sea floor', 'About 7 km thick'], ['Iceland', 'About 25 to 40 km']]), note('For dry mantle that rises all the way. Under a thick plate it stops sooner, so less melts. A little water starts it deeper.')];
			} },

		cooling: { name: 'Cooling time', about: 'How long a dyke, sill or flow takes to freeze.', fields: () => [box('cooling-wide', 'How wide, m', '10'), trio(box('cooling-magma', 'Magma, °C', '1150'), box('cooling-rock', 'Rock, °C', '100'), box('cooling-to', 'Frozen at, °C', '950')), example('cooling', { 'cooling-wide': '10', 'cooling-magma': '1150', 'cooling-rock': '100', 'cooling-to': '950' })],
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

		mixing: { name: 'Magma mixing', about: 'What two magmas make, or how much of each is in a mixture.', fields: () => { const kind = typed('mixing-kind'); return [pills('mixing-kind', 'Find', [['', 'The mixture'], ['share', 'How much of each']], () => showTool('mixing')), pair(box('mixing-one', 'In the first, % or ppm', '73'), box('mixing-two', 'In the second', '50')), kind === 'share' ? box('mixing-made', 'In the mixture', '60') : box('mixing-share', 'How much is the first, %', '40'), example('mixing', kind === 'share' ? { 'mixing-one': '73', 'mixing-two': '50', 'mixing-made': '60' } : { 'mixing-one': '73', 'mixing-two': '50', 'mixing-share': '40' })]; },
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

		// ── From an analysis. These four share their boxes, so it's typed once ──
		melts: { name: 'Viscosity and density', about: 'How stiff and how heavy a melt is, from its chemistry, temperature and water.', fields: () => [typical('melts'), trio(box('melts-heat', 'Temperature, °C', '1000'), box('melts-water', 'Water in it, %', '4'), box('melts-crystals', 'Crystals, %', '0')), ...analysis(), example('melts', { ...filled('dacite'), 'melts-heat': '900', 'melts-water': '4', 'melts-crystals': '20' })],
			answer() {
				const parts = read(), ids = ['melts-heat', 'melts-water', 'melts-crystals'], heat = number('melts-heat'), water = number('melts-water') ?? 0, crystals = number('melts-crystals') ?? 0, wrong = check(parts, ids);
				if (wrong) return problem(wrong);
				if (heat === null) return problem('Type a temperature. Rhyolite is about 700 to 900 °C, andesite about 1,000, and basalt about 1,200.');
				if (!(heat >= 600 && heat <= 1700)) return problem('This works from 600 to 1,700 °C.');
				if (!(water >= 0 && water <= 10) || !(crystals >= 0 && crystals < 100)) return problem('Water goes from 0 to 10%, and crystals from 0 to under 100%.');
				const thick = Sums.viscosity(parts, heat, water), heavy = Sums.density(parts, heat, water), whole60 = crystals >= 60, all = thick * Sums.stiffer(crystals / 100), write = value => `${say(Number(value.toPrecision(2)))} Pa·s`, compare = whole60 ? thick : all;
				return [result(whole60 ? 'Locked up' : write(all), whole60 ? 'At 60% crystals or so, they touch, and it no longer flows as a liquid.' : compare < 100 ? 'Runs like honey, or easier.' : compare < 1e5 ? 'Between honey and peanut butter.' : compare < 1e8 ? 'Like putty, or stiffer.' : 'Hardly flows.', `The melt weighs about ${whole(heavy)} kg/m³.`),
					table(null, [['Melt alone', write(thick)], ['The same, dry', write(Sums.viscosity(parts, heat, 0))], ['50 °C hotter', write(Sums.viscosity(parts, heat + 50, water))], ['Upper crust weighs', 'About 2,700 kg/m³'], ['So the melt', heavy < 2650 ? 'Would rise through it' : heavy > 2750 ? 'Would stall below it' : 'Is about as heavy as it']]), note('Good to about two or three times either way, and to about 2% for the weight. Bubbles aren’t counted: they make it lighter, and sometimes stiffer.')];
			} },

		norm: { name: 'CIPW norm', about: 'The minerals an analysis would make, dry and slowly cooled.', fields: () => [typical('norm'), ...analysis(true), select('norm-iron', 'If all the iron is in FeO, split it', [['0.15', 'As basalt: Fe₂O₃ is 0.15 of FeO'], ['0.3', 'As andesite: 0.3'], ['0.5', 'As rhyolite: 0.5'], ['0', 'Don’t split it']]), example('norm', { ...filled('basalt'), 'norm-iron': '0.15' })],
			answer() {
				const parts = read(), wrong = check(parts, []);
				if (wrong) return problem(wrong);
				const given = parts.Fe2O3 > 0 ? parts : { ...parts, ...Sums.splitIron(parts.FeO, Number(typed('norm-iron', '0.15'))) }, { minerals, magnesium, short } = Sums.norm(given), of = id => minerals.find(one => one.id === id)?.share ?? 0;
				if (short) return problem('There’s too little silica in that for the norm to work. It’s made for silicate rocks.');
				const [name, means] = of('Q') ? ['Silica-oversaturated', `It has ${say(of('Q'), 2)}% quartz in its norm.`] : of('Ne') || of('Lc') ? ['Silica-undersaturated', 'It’s short of silica, so nepheline or leucite appears. It’s alkaline.'] : of('Ol') ? ['A little short of silica', 'Hypersthene and olivine: ordinary tholeiitic basalt, usually.'] : ['Just saturated', 'Neither quartz nor olivine.'], colour = ['Q', 'Or', 'Ab', 'An', 'Ne', 'Lc'].reduce((sum, id) => sum + of(id), 0);
				return [result(name, means, of('C') > 1 ? `${say(of('C'), 2)}% corundum: aluminum to spare. Peraluminous, or altered.` : of('Ac') ? 'Acmite: more sodium than aluminum. Peralkaline.' : ''), table(['Mineral', '% by weight'], [...minerals].sort((a, b) => b.share - a.share).map(({ name, share }) => [name, say(share)])), table(null, [['Dark minerals', `${whole(100 - colour - of('C'))}%`], ['Magnesium in them', `${whole(magnesium)}% of magnesium plus iron`], ['Plagioclase', of('An') + of('Ab') ? `An${whole(100 * of('An') / 278.2 / (of('An') / 278.2 + of('Ab') / 262.2))}` : 'None']]), note('It’s first made to add to 100% without water. The real rock may have mica or hornblende, which the norm never shows.')];
			} },

		granites: { name: 'Granite chemistry', about: 'Three questions for a granite: iron, alkalis and aluminum.', fields: () => [typical('granites'), ...analysis(), example('granites', { ...filled('rhyolite'), 'rock-SiO2': '72', 'rock-Al2O3': '14.6', 'rock-K2O': '4.8' })],
			answer() {
				const parts = read(), wrong = check(parts, []);
				if (wrong) return problem(wrong);
				if (parts.SiO2 < 52 || parts.SiO2 > 80) return problem('This is for rocks with about 52 to 80% silica.');
				if (!(parts.Na2O + parts.K2O > 0 && parts.CaO >= 0 && parts.Al2O3 > 0)) return problem('It needs sodium, potassium, calcium and aluminum.');
				const { full, alkaline, iron, line, index, group } = Sums.granite(parts), kind = alkaline < 1 ? 'Peralkaline' : full > 1 ? 'Peraluminous' : 'Metaluminous', isIron = iron > line;
				return [result(`${kind}, ${isIron ? 'ferroan' : 'magnesian'}, ${group.toLowerCase()}`, { Peralkaline: 'Short of aluminum. Look for blue or black sodium amphibole, and rare earths.', Peraluminous: full > 1.1 ? 'Plenty of aluminum. Look for muscovite, garnet or cordierite, and tin, tungsten or lithium.' : 'A little aluminum to spare. Many sources can give this.', Metaluminous: 'Look for hornblende and titanite. Usually an igneous source.' }[kind], isIron ? 'Rich in iron for its magnesium: dry, and often from a rift or hot, thin crust.' : 'Iron didn’t build up: wetter and more oxidized, as in arcs.'),
					table(null, [['Aluminum ÷ (calcium + sodium + potassium)', say(full)], ['Aluminum ÷ (sodium + potassium)', say(alkaline)], ['Iron ÷ (iron + magnesium)', `${say(iron)}. The line is at ${say(line)}`], ['Sodium + potassium − calcium', `${say(index)}%`]]), note('Counted in atoms for aluminum, and percent by weight for the others. Altered granite can plot anywhere, because sodium, potassium and calcium move.')];
			} },

		// ── How magma behaves ──
		gas: { name: 'Gas and depth', about: 'Where bubbles start, and where the magma breaks into ash.', fields: () => [pills('gas-kind', 'Magma', [['', 'Rhyolite'], ['basalt', 'Basalt']]), pair(box('gas-water', 'Water in it, %', '4'), box('gas-km', 'Look at a depth, km', '3')), example('gas', { 'gas-kind': '', 'gas-water': '5', 'gas-km': '3' })],
			answer() {
				const kind = typed('gas-kind') || 'rhyolite', water = number('gas-water'), km = number('gas-km'), [heat, heavy] = kind === 'rhyolite' ? [800, 2300] : [1200, 2650];
				if (unread(['gas-water', 'gas-km'])) return problem(UNREAD);
				if (water === null) return problem('Type how much water. Arc magmas start with about 4%, and ridge basalt with 0.2%.');
				if (!(water > 0 && water <= 10) || (km !== null && !(km >= 0 && km <= 60))) return problem('Water goes from above 0 to 10%, and depth from 0 to 60 km.');
				const start = Sums.deep(Sums.opens(kind, water)), breaks = Sums.deep(Sums.shatters(kind, water, heat, heavy)), long = value => value >= 1 ? `${say(value, 2)} km` : `${whole(value * 1000)} m`, there = km === null ? null : Sums.megapascals(km);
				return [result(`Bubbles start at ${long(start)}`, breaks ? `They’d fill three-quarters of it at about ${long(breaks)}.` : 'They never fill three-quarters of it.', kind === 'rhyolite' ? 'It’s too stiff for them to escape fast, so that’s about where it shatters.' : 'In basalt, most escape on the way, so it fountains or flows.'), ...(km === null ? [] : [table([`At ${say(km)} km`, ''], [['Pressure', `${whole(there)} MPa`], ['Water it can hold', `${say(Sums.holds(kind, there), 2)}%`], ['Bubbles', `${whole(100 * Sums.bubbles(kind, water, Math.max(0.1, there), heat, heavy))}% of its volume`]])]), note('For water alone, with none lost on the way up. Carbon dioxide starts bubbles deeper. This is for understanding, and isn’t a forecast.')];
			} },

		settling: { name: 'Settling and rising', about: 'How fast crystals sink, bubbles rise, or xenoliths fall in magma.', fields: () => [select('settling-what', 'What', [['3300', 'Olivine crystal'], ['2700', 'Plagioclase crystal'], ['4200', 'Drop of sulphide liquid'], ['4600', 'Chromite crystal'], ['3350', 'Piece of mantle'], ['50', 'Gas bubble']]), box('settling-wide', 'How wide, mm', '2'), pair(box('settling-thick', 'Magma’s viscosity, Pa·s', '50'), box('settling-melt', 'Its density, kg/m³', '2700')), example('settling', { 'settling-what': '3300', 'settling-wide': '2', 'settling-thick': '50', 'settling-melt': '2680' })],
			answer() {
				const ids = ['settling-wide', 'settling-thick', 'settling-melt'], [wide, thick, melt] = ids.map(number), solid = Number(typed('settling-what', '3300'));
				if (unread(ids)) return problem(UNREAD);
				if ([wide, thick, melt].includes(null)) return problem('Type all three. Basalt is about 50 Pa·s and 2,700 kg/m³. Rhyolite is about 1,000,000 and 2,300.');
				if (!(wide > 0 && wide <= 2000 && thick > 0 && melt >= 1500 && melt <= 4000)) return problem('The width and viscosity have to be above zero, and density from 1,500 to 4,000.');
				const speed = Sums.settles({ wide, solid, melt, thick }), day = Math.abs(speed) * 86400, stirred = Math.abs(speed) * melt * wide / 1000 / thick, write = metres => metres >= 1000 ? `${say(metres / 1000, 2)} km` : metres >= 1 ? `${say(metres, 2)} m` : metres >= 0.01 ? `${say(metres * 100, 2)} cm` : `${say(metres * 1000, 2)} mm`;
				if (Math.abs(solid - melt) < 1) return [result('It hangs there', 'It’s as heavy as the melt.')];
				return [result(`${write(day)} a day`, speed > 0 ? 'Downward.' : 'Upward.', `Across a 100 m chamber: ${Heat.write(100 / day / 365.25)}.`), table(null, [['A year', write(day * 365.25)], ['Twice as wide', `${write(day * 4)} a day`], ['To hold it up, magma must rise at', `${write(Math.abs(speed))} a second or more`]]), ...(stirred > 1 ? [note('That’s fast enough for the melt to swirl around it, so it really goes slower than this.')] : []), note('This is Stokes’ law, for one round thing in still melt. Real magma moves, and crowds of crystals get in each other’s way. Many float along instead.')];
			} },

		source: { name: 'Melting and trace elements', about: 'How rich a melt is, from how much of the rock melted.', fields: () => [box('source-first', 'In the rock, ppm', '0.65'), pair(box('source-likes', 'Crystals ÷ melt (D)', '0.01'), box('source-share', 'Melted, %', '5')), example('source', { 'source-first': '0.65', 'source-likes': '0.01', 'source-share': '5' })],
			answer() {
				const ids = ['source-first', 'source-likes', 'source-share'], [first, likes, share] = ids.map(number);
				if (unread(ids)) return problem(UNREAD);
				if ([first, likes, share].includes(null)) return problem('Type all three.');
				if (!(first >= 0 && likes > 0 && share > 0 && share <= 100)) return problem('D has to be above zero, and melting from above 0 to 100%.');
				const melt = Sums.batch(first, likes, share / 100), last = Sums.escaping(first, likes, share / 100), most = Math.max(first * 1.2, Sums.batch(first, likes, 0.01) * 1.05, 1e-6);
				return [result(`${say(melt)} ppm`, `In the melt, if it stays with the rock until the end. That’s ${say(melt / Math.max(first, 1e-12), 2)} times the rock.`, `What’s left behind has ${say(melt * likes)} ppm.`), figure({ graph: { label: 'In the melt, as more of the rock melts', x: { from: 0, to: 50, name: 'melted, %' }, y: { from: 0, to: most, name: 'ppm' }, lines: [{ points: curve(x => Sums.batch(first, likes, x / 100), 0, 50) }, { points: curve(x => Sums.escaping(first, likes, x / 100), 0, 50), look: 'look-faint' }], dots: share <= 50 ? [{ x: share, y: melt }] : [] } }), table(null, [['Last drop, if each drop leaves at once', `${say(last)} ppm`], ['At half the melting', `${say(Sums.batch(first, likes, share / 200))} ppm`]]), note('D is for the whole rock: add up each mineral’s share times its own D. It’s taken to stay the same as the rock melts. The fainter line is melt that leaves at once.')];
			} },

		taking: { name: 'Assimilation (AFC)', about: 'What magma becomes as it takes in rock and grows crystals.', fields: () => [pair(box('taking-first', 'In the magma, ppm', '400'), box('taking-wall', 'In the rock, ppm', '250')), pair(box('taking-ratio', 'Its isotope ratio', '0.7035'), box('taking-other', 'The rock’s', '0.7250')), trio(box('taking-likes', 'Crystals ÷ melt', '1.3'), box('taking-r', 'Taken in ÷ crystals', '0.3'), box('taking-left', 'Melt left, %', '60')), example('taking', { 'taking-first': '400', 'taking-wall': '250', 'taking-ratio': '0.7035', 'taking-other': '0.7250', 'taking-likes': '1.3', 'taking-r': '0.3', 'taking-left': '60' })],
			answer() {
				const ids = ['taking-first', 'taking-wall', 'taking-likes', 'taking-r', 'taking-left'], [first, wall, D, r, left] = ids.map(number), ratio = number('taking-ratio'), wallRatio = number('taking-other');
				if (unread([...ids, 'taking-ratio', 'taking-other'])) return problem(UNREAD);
				if ([first, wall, D, r, left].includes(null)) return problem('Type at least the amounts, crystals ÷ melt, taken in ÷ crystals, and melt left.');
				if (!(first > 0 && wall >= 0 && D >= 0 && r >= 0 && r < 1 && left > 0 && left <= 100)) return problem('Taken in ÷ crystals goes from 0 to under 1, and melt left from above 0 to 100%.');
				const share = left / 100, now = Sums.taking({ first, wall, D, r, left: share }), alone = Magma.leaving(first, D, share), hasRatio = ratio !== null && wallRatio !== null, made = hasRatio ? Sums.takingRatio({ first, wall, D, r, left: share, ratio, wallRatio }) : null;
				return [result(`${say(now)} ppm`, hasRatio ? `Its isotope ratio is now ${made.toFixed(5)}.` : 'Add both isotope ratios to follow those too.', `With crystals alone, it would have ${say(alone)} ppm${hasRatio ? `, and still be ${ratio.toFixed(5)}` : ''}.`), table(null, [['Rock taken in', `${say(100 * r * (1 - share) / (1 - r))}% of the magma’s first weight`], ['Crystals formed', `${say(100 * (1 - share) / (1 - r))}%`]]), note('DePaolo’s equations (1981). r is usually 0.2 to 0.4, and higher in hot, deep crust.')];
			} },

		isotopes: { name: 'Initial isotope ratios', about: 'Strontium or neodymium when the rock formed, epsilon, and model age.', fields: () => { const kind = typed('isotopes-kind'); return [pills('isotopes-kind', 'Which', [['', 'Neodymium'], ['sr', 'Strontium']], () => showTool('isotopes')), pair(box('isotopes-now', kind === 'sr' ? '⁸⁷Sr/⁸⁶Sr today' : '¹⁴³Nd/¹⁴⁴Nd today', kind === 'sr' ? '0.7400' : '0.5115'), box('isotopes-age', 'Age, million years', '1855')), pair(box('isotopes-parent', kind === 'sr' ? 'Rubidium, ppm' : 'Samarium, ppm', kind === 'sr' ? '120' : '5'), box('isotopes-child', kind === 'sr' ? 'Strontium, ppm' : 'Neodymium, ppm', kind === 'sr' ? '300' : '27')), example('isotopes', kind === 'sr' ? { 'isotopes-now': '0.7350', 'isotopes-age': '1855', 'isotopes-parent': '120', 'isotopes-child': '300' } : { 'isotopes-now': '0.5115', 'isotopes-age': '1855', 'isotopes-parent': '5', 'isotopes-child': '27' })]; },
			answer() {
				const isStrontium = typed('isotopes-kind') === 'sr', ids = ['isotopes-now', 'isotopes-age', 'isotopes-parent', 'isotopes-child'], [now, age, parent, child] = ids.map(number);
				if (unread(ids)) return problem(UNREAD);
				if ([now, age, parent, child].includes(null)) return problem('Type all four.');
				if (!(age >= 0 && age <= 4600 && parent >= 0 && child > 0)) return problem('The age goes from 0 to 4,600, and the second element has to be above zero.');
				if (isStrontium ? !(now > 0.69 && now < 5) : !(now > 0.5 && now < 0.52)) return problem(isStrontium ? 'Strontium ratios are 0.699 or more.' : 'Neodymium ratios are about 0.510 to 0.514.');
				if (isStrontium) {
					const ratio = Sums.rubidiumRatio(parent, child, now), first = Sums.back(now, ratio, age, Sums.DECAY.rubidium);
					if (first < 0.6985) return [result('Impossible', 'That’s lower than when the Earth formed (0.699).', 'Rubidium may have been added since, or the age is wrong.')];
					return [result(first.toFixed(5), `Its strontium ratio ${whole(age)} million years ago.`, first < 0.704 ? 'Like the mantle: new material.' : first < 0.708 ? 'In between: some older crust, or a mixed source.' : 'High: old crust in it.'), table(null, [['⁸⁷Rb/⁸⁶Sr', say(ratio)], ['Grown since', (now - first).toFixed(5)]]), note('Rubidium and strontium both move in altered rock. If rubidium is much higher than strontium, small errors in the age matter a lot.')];
				}
				const ratio = Sums.samariumRatio(parent, child), first = Sums.back(now, ratio, age, Sums.DECAY.samarium), epsilon = Sums.epsilon(now, ratio, age), model = ratio < 0.165 ? Sums.modelAge(now, ratio) : NaN;
				return [result(`Epsilon ${epsilon > 0 ? '+' : ''}${say(epsilon, 2)}`, `${whole(age)} million years ago.`, epsilon > 2 ? 'From depleted mantle, or crust that was new then.' : epsilon > -4 ? 'Mixed: new material with some older crust.' : 'Much older crust in it.'), table(null, [['¹⁴⁷Sm/¹⁴⁴Nd', say(ratio)], ['Initial ratio', first.toFixed(5)], ['Epsilon today', say(Sums.epsilon(now, ratio, 0))], ['Model age', Number.isFinite(model) && model > 0 ? `${say(model / 1000)} billion years` : 'Not reliable for this ratio']]), note('The model age is when its material left the mantle, taking depleted mantle as 0.51315 and 0.2137 today. A mixture gives an age in between that may mean nothing.')];
			} },

		warmth: { name: 'Heat from granite', about: 'How much heat a rock makes, and how warm it is below.', fields: () => [trio(box('warmth-u', 'Uranium, ppm', '4'), box('warmth-th', 'Thorium, ppm', '18'), box('warmth-k', 'Potassium, % K', '3.5')), pair(box('warmth-thick', 'How thick, km', '8'), box('warmth-km', 'Temperature at, km', '3')), example('warmth', { 'warmth-u': '12', 'warmth-th': '40', 'warmth-k': '4.2', 'warmth-thick': '8', 'warmth-km': '4' })],
			answer() {
				const ids = ['warmth-u', 'warmth-th', 'warmth-k'], [u, th, k] = ids.map(number), thick = number('warmth-thick') ?? 8, km = number('warmth-km') ?? 3;
				if (unread([...ids, 'warmth-thick', 'warmth-km'])) return problem(UNREAD);
				if ([u, th, k].includes(null)) return problem('Type all three. If you have K₂O, multiply it by 0.83 to get potassium.');
				if (!(u >= 0 && th >= 0 && k >= 0 && k <= 15 && thick > 0 && thick <= 30 && km > 0 && km <= 15)) return problem('Nothing can be below zero. The rock goes up to 30 km thick, and the depth up to 15.');
				const made = Sums.heatMade({ u, th, k }), hot = Sums.heatDown({ km, made, thick, below: 30, spread: 2.9 });
				return [result(`${say(made)} µW/m³`, made < 1.5 ? 'Low, like basalt or very old gneiss.' : made < 4 ? 'Ordinary granite is about 2.5.' : made < 6 ? 'High.' : 'Very high. Worth a look for geothermal heat, and for uranium.', `At ${say(km)} km, about ${whole(hot)} °C.`), table(['From', 'µW/m³'], [['Uranium', say(2.67 * 9.52 * u / 100)], ['Thorium', say(2.67 * 2.56 * th / 100)], ['Potassium', say(2.67 * 3.48 * k / 100)]]), note('For granite at 2,670 kg/m³, with 30 mW/m² coming from below and 5 °C at the surface. A cover of shale would make it hotter, and moving water changes everything.')];
			} },

		// ── Igneous environments ──
		environments: { name: 'Environments', about: 'What each igneous environment is, what it makes, and how to recognize it.', fields: () => [select('environments-one', 'Environment', Environments.ALL.map(({ id, name }) => [id, name]), 'islandarc')],
			answer() { const one = Environments.find(typed('environments-one', 'islandarc')); return [result(one.name, one.what), figure({ environment: { kind: one.id } }), table(null, [['Why it melts', one.melts], ['Rocks', one.rocks], ['Chemistry', one.chemistry], ['Look for', one.look], ['Now', one.now], ['Preserved', one.old]]), note('The drawing isn’t to scale.')]; } },

		setting: { name: 'Setting charts', about: 'Which tectonic setting a basalt or granite plots in.', fields: () => typed('setting-kind', 'basalt') === 'granite'
			? [pills('setting-kind', 'Rock', [['basalt', 'Basalt'], ['granite', 'Granite']], () => showTool('setting')), trio(box('setting-y', 'Yttrium, ppm', '20'), box('setting-nb', 'Niobium, ppm', '10'), box('setting-rb', 'Rubidium, ppm', 'optional')), example('setting', { 'setting-y': '70', 'setting-nb': '55', 'setting-rb': '210' })]
			: [pills('setting-kind', 'Rock', [['basalt', 'Basalt'], ['granite', 'Granite']], () => showTool('setting')), pair(box('setting-ti', 'TiO₂, %', '0.9'), box('setting-v', 'Vanadium, ppm', '320')), example('setting', { 'setting-ti': '0.9', 'setting-v': '320' })],
			answer() {
				const CARE = note('A chart is a hint, and not proof. Plot a group of fresh samples, and check it against the field evidence.');
				if (typed('setting-kind', 'basalt') === 'granite') {
					const ids = ['setting-y', 'setting-nb', 'setting-rb'], [y, nb, rb] = ids.map(number);
					if (unread(ids)) return problem(UNREAD);
					if (y === null || nb === null) return problem('Type yttrium and niobium. Rubidium adds a second chart.');
					if (!(y >= 1 && y <= 1000 && nb >= 1 && nb <= 1000) || (rb !== null && !(rb >= 1 && rb <= 2000))) return problem('The charts run from 1 to 1,000 ppm, and to 2,000 for rubidium.');
					const { first, second, close } = Environments.granite({ y, nb, rb }), name = Environments.GRANITES;
					return [result(name[second ?? first], `By ${second ? 'rubidium against yttrium plus niobium' : 'niobium against yttrium'}.`, close ? 'It’s close to a line, so don’t lean on it.' : ''), figure({ granitechart: { points: [{ y, nb }] } }), table(['Chart', 'Field'], [['Niobium and yttrium', name[first]], ...(second ? [['Rubidium, and yttrium plus niobium', name[second]]] : [])]), note('Granite from after a collision can land in any field. Rubidium moves when rock is altered.'), CARE];
				}
				const ids = ['setting-ti', 'setting-v'], [oxide, v] = ids.map(number);
				if (unread(ids)) return problem(UNREAD);
				if (oxide === null || v === null) return problem('Type both. Most labs give TiO₂ in % and vanadium in ppm.');
				if (!(oxide > 0 && oxide <= 10 && v > 0 && v <= 2000)) return problem('TiO₂ goes up to 10%, and vanadium to 2,000 ppm.');
				const ti = Environments.titanium(oxide), ratio = ti / v, one = Environments.basalt(ratio);
				return [result(one.name, `Titanium over vanadium is ${say(ratio)}.`), figure({ tiv: { ti, v } }), table(['Ratio', 'Usually'], [['Under 10', 'Boninite, or low-titanium arc'], ['10 to 20', 'Island arc'], ['20 to 50', 'Mid-ocean ridge or back-arc'], ['50 to 100', 'Ocean island, alkaline']]), note(`${say(oxide)}% TiO₂ is ${whole(ti)} ppm titanium. It’s for basalt, with under about 53% silica. Magnetite takes both elements out of more evolved lava. Back-arc basalt overlaps with arcs.`), CARE];
			} },

		thickness: { name: 'Crust thickness', about: 'How thick the crust was under an old arc, from strontium, yttrium, lanthanum and ytterbium.', fields: () => [pair(box('thickness-sr', 'Strontium, ppm', '520'), box('thickness-y', 'Yttrium, ppm', '15')), pair(box('thickness-la', 'Lanthanum, ppm', 'optional'), box('thickness-yb', 'Ytterbium, ppm', 'optional')), example('thickness', { 'thickness-sr': '520', 'thickness-y': '15', 'thickness-la': '22', 'thickness-yb': '1.4' })],
			answer() {
				const ids = ['thickness-sr', 'thickness-y', 'thickness-la', 'thickness-yb'], [sr, y, la, yb] = ids.map(number), { strontium, lanthanum, both } = Environments.thick;
				if (unread(ids)) return problem(UNREAD);
				const one = sr !== null && y !== null, two = la !== null && yb !== null;
				if (!one && !two) return problem('Type strontium and yttrium, or lanthanum and ytterbium. All four is best.');
				if ([sr, y, la, yb].some(value => value !== null && value <= 0)) return problem('Each has to be above zero.');
				const first = sr / y, second = la / yb / Environments.CHONDRITE, deep = one && two ? both(first, second) : one ? strontium(first) : lanthanum(second), rows = [...(one ? [['Strontium over yttrium', say(first), `${whole(strontium(first))} km`]] : []), ...(two ? [['La/Yb, over chondrite', say(second), `${whole(lanthanum(second))} km`]] : []), ...(one && two ? [['Both together', '', `${whole(deep)} km`]] : [])];
				if (deep < 10 || deep > 90) return [result('Outside the range', `It works out to ${whole(deep)} km, which no arc has.`, 'Check the numbers, and whether the rock is altered or a pile of crystals.'), table(['From', 'Ratio', 'Crust'], rows)];
				return [result(`About ${whole(deep)} km`, `Give or take ${one && two ? 8 : 11} km.`, deep < 25 ? 'A thin island arc.' : deep < 38 ? 'A mature island arc, or ordinary continent.' : deep < 55 ? 'Thickened crust.' : 'Very thick, like the central Andes or Tibet.'), table(['From', 'Ratio', 'Crust'], rows), note('For arc rocks with 55 to 68% silica, under 4% MgO, and rubidium over strontium from 0.05 to 0.2. Use the middle value of many fresh samples. Sundell and others, 2021.')];
			} },

		// ── Looked up ──
		textures: { name: 'Textures', about: 'What each looks like, and what happened.', fields: () => [select('textures-one', 'Texture', [...Igneous.TEXTURES, ...Igneous.FINER].sort((a, b) => a.word.localeCompare(b.word)).map(({ id, word }) => [id, word]), 'porphyry')],
			answer() { const one = [...Igneous.TEXTURES, ...Igneous.FINER].find(({ id }) => id === typed('textures-one', 'porphyry')); return [result(one.word, `${one.name}.`, one.means), figure({ thin: { kind: one.id, names: false } }), table(null, [['For example', one.like]])]; } },

		cases: Places.tool({ el, box, result, problem, typed, select }),

		terms: { name: 'Glossary', about: 'Terms used for igneous rocks, with a note on each.', fields: () => [box('terms-find', 'Look for', 'tuya, solidus, perthite…', 'search'), select('terms-group', 'Or pick a subject', [...Facts.GROUPS.map(name => [name, name]), ['all', 'All of them']])],
			answer() {
				const find = String(typed('terms-find')).trim().toLowerCase(), group = typed('terms-group') || Facts.GROUPS[0], has = one => one.name.toLowerCase().includes(find), all = Facts.TERMS.filter(one => find ? `${one.name} ${one.means} ${one.note}`.toLowerCase().includes(find) : group === 'all' || one.group === group).sort((a, b) => (find ? has(b) - has(a) : 0) || a.name.localeCompare(b.name));
				if (!all.length) return problem('No term here matches that. Try part of it, or pick a subject.');
				return [el('div', { className: 'candidates' }, ...all.map(({ name, means, note: more }) => el('div', { className: 'found-item' }, el('h3', { textContent: name }), el('p', { textContent: `${means}.` }), el('p', { className: 'muted', textContent: more }))))];
			} },
	};

	start(TOOLS);
})();
