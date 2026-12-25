(function () {
	const { say, whole } = Draw;

	// The lessons, the problems and the tabs are the shared part of every guide: learn.js. ToolParts is in learn-parts.js
	const learn = Learn({ key: 'metamorphic-guide' }), { el, start, number, box, pills, result, problem, showTool } = learn;
	const { typed, figure, pair, trio, note, table, select, example, unread, UNREAD } = ToolParts(learn);
	const small = name => name[0].toLowerCase() + name.slice(1);
	const curve = (rule, from, to, count = 60) => Array.from({ length: count + 1 }, (_, i) => { const x = from + (to - from) * i / count; return [x, rule(x)]; });

	const TOOLS = {
		facies: { name: 'Facies', about: 'What heat and pressure make, and how deep it was.', fields: () => { const kind = typed('facies-kind'); return [box('facies-heat', 'Heat, °C', '550'), pills('facies-kind', 'And', [['', 'Pressure'], ['km', 'Depth'], ['each', 'Warming']], () => showTool('facies')), kind === 'km' ? box('facies-km', 'How deep, km', '20') : kind === 'each' ? box('facies-each', '°C for each km', '25') : box('facies-squeeze', 'Kilobars', '5.5'), example('facies', kind === 'km' ? { 'facies-heat': '550', 'facies-km': '20' } : kind === 'each' ? { 'facies-heat': '550', 'facies-each': '25' } : { 'facies-heat': '550', 'facies-squeeze': '5.5' })]; },
			answer() {
				const kind = typed('facies-kind'), id = kind === 'km' ? 'facies-km' : kind === 'each' ? 'facies-each' : 'facies-squeeze', heat = number('facies-heat'), other = number(id);
				if (unread(['facies-heat', id])) return problem(UNREAD);
				if (heat === null || other === null) return problem('Type both.');
				if (!(heat >= 0 && heat <= 1200)) return problem('Use a heat from 0 to 1,200 °C.');
				if (!(other >= 0) || (kind === 'each' && !(other > 0))) return problem('That has to be above zero.');
				const km = kind === 'km' ? other : kind === 'each' ? Math.max(0, heat - 10) / other : Heating.depth(other), squeeze = Heating.pressure(km), each = km > 0 ? (heat - 10) / km : 0;
				if (squeeze > 40) return problem(`That’s ${whole(km)} km down, past the bottom of any crust. This works to about 65 km.`);
				const one = Heating.facies(heat, squeeze), inView = heat >= 100 && heat <= 1000 && squeeze <= 18;
				return [result(one.name, `${one.looks}.`, `About ${say(squeeze)} kilobars, or ${say(km)} km down${km > 0 ? `. That’s ${whole(each)} °C for each km` : ''}.`), figure({ facies: { ...(inView ? { heat, squeeze } : {}), melt: true, ...(each > 4 ? { each } : {}) } }), table(null, [['Basalt becomes', one.basalt], ['Mud becomes', one.mud], ...(heat >= 300 && squeeze <= 12 ? [['With spare aluminium', Heating.aluminium(heat, squeeze)]] : []), ['Melting, with water', heat > Heating.melts(squeeze) ? 'Yes, granite and mud would start to' : `Not yet. That’s at about ${whole(Heating.melts(squeeze))} °C`], ['Found', one.where]]), note('The heavy line is where wet granite and mud start to melt, and the dashed one is how it warms going down. Real edges are blurry, by 50 °C or more.')];
			} },

		become: { name: 'Protolith and grade', about: 'A rock, heated under mountains.', fields: () => [select('become-rock', 'It started as', Metamorphic.FROM.map(({ id, name }) => [id, name]), 'mud'), box('become-heat', 'Heat, °C', '550'), example('become', { 'become-rock': 'mud', 'become-heat': '550' })],
			answer() {
				const heat = number('become-heat'), rock = Metamorphic.FROM.find(({ id }) => id === typed('become-rock', 'mud'));
				if (unread(['become-heat'])) return problem(UNREAD);
				if (heat !== null && !(heat >= 0 && heat <= 1000)) return problem('Use a heat from 0 to 1,000 °C.');
				const steps = table(['Up to', 'It’s', 'With'], rock.steps.map(([to, name, made]) => [to === Infinity ? 'Hotter' : `${to} °C`, name, made]));
				if (heat === null) return [...[problem('Type how hot it got.')].flat(), steps];
				const { name, made, look } = Metamorphic.become(rock.id, heat);
				return [result(name, `${look}.`, `Made of ${made}.`), el('p', { textContent: rock.why }), steps, note('For the pressures under ordinary mountains. Deep and cool, or shallow and hot, gives other rocks: see Facies.')];
			} },

		minerals: { name: 'Minerals', about: 'What each one says about heat and pressure.', fields: () => [select('mineral', 'Mineral', [...Metamorphic.MINERALS].map(({ name }) => [name, name]).sort((a, b) => a[0].localeCompare(b[0], 'en')), 'Garnet')],
			answer() {
				const one = Metamorphic.MINERALS.find(({ name }) => name === typed('mineral', 'Garnet'));
				return [result(one.name, one.tells), table(null, [['Looks like', one.look], ['Heat', one.heat], ['Where', one.where]]), note('For hardness, colour and tests, and to tell it from look-alikes, use the Mineral Identifier.')];
			} },

		bake: { name: 'Contact metamorphism', about: 'The hottest a spot gets near a dyke, sill or pluton.', fields: () => [pair(box('bake-wide', 'Magma’s width, m', '1000'), box('bake-away', 'How far from it, m', '200')), pair(box('bake-magma', 'Magma, °C', '850'), box('bake-rock', 'Rock, °C', '150')), example('bake', { 'bake-wide': '1000', 'bake-away': '200', 'bake-magma': '850', 'bake-rock': '150' })],
			answer() {
				const ids = ['bake-wide', 'bake-away', 'bake-magma', 'bake-rock'], [wide, away, magma, rock] = ids.map(number);
				if (unread(ids)) return problem(UNREAD);
				if (ids.some(id => number(id) === null)) return problem('Type all four. Granite magma is about 700 to 850 °C, and basalt about 1,150.');
				if (!(wide > 0 && away >= 0 && magma > rock && magma <= 1800 && rock >= -50)) return problem('The magma has to be hotter than the rock, and have some width.');
				const { heat, years } = Heat.peak({ wide, magma, rock, away }), most = Math.max(away * 1.5, wide);
				return [result(`Up to ${whole(heat)} °C`, away ? `After about ${Heat.write(years)}.` : 'Right away, and never more.', heat > 480 ? 'Enough for hornfels, with new minerals all through it.' : heat > 350 ? 'Enough for spots, and harder rock.' : heat > 230 ? 'It might be a little harder.' : 'You wouldn’t see a change.'), figure({ graph: { label: 'The hottest each spot gets', x: { from: 0, to: most, name: 'm from the edge' }, y: { from: 0, to: Math.ceil((magma + rock) / 200) * 100 + 50, name: '°C' }, lines: [{ points: curve(x => Heat.peak({ wide, magma, rock, away: x }).heat, 0, most, 40) }], dots: [{ x: away, y: heat }] } }), note('For a flat sheet, with heat moving through still rock. Around a blob it’s less, since heat goes out every way. Hot water in cracks can carry it much farther.')];
			} },

		garnet: { name: 'Garnet thermometry', about: 'How hot it was, from garnet and biotite that touch.', fields: () => [pair(box('garnet-mg', 'Garnet: Mg', '0.35'), box('garnet-fe', 'Garnet: Fe', '2.2')), pair(box('garnet-biotite-mg', 'Biotite: Mg', '1.1'), box('garnet-biotite-fe', 'Biotite: Fe', '1.2')), box('garnet-squeeze', 'Pressure, kilobars', '5'), example('garnet', { 'garnet-mg': '0.35', 'garnet-fe': '2.2', 'garnet-biotite-mg': '1.1', 'garnet-biotite-fe': '1.2', 'garnet-squeeze': '5' })],
			answer() {
				const ids = ['garnet-mg', 'garnet-fe', 'garnet-biotite-mg', 'garnet-biotite-fe', 'garnet-squeeze'], [mg, fe, otherMg, otherFe, given] = ids.map(number), squeeze = given ?? 5;
				if (unread(ids)) return problem(UNREAD);
				if ([mg, fe, otherMg, otherFe].includes(null)) return problem('Type magnesium and iron for both, as atoms in the formula. For weight %, use the Mineralogy Guide’s formula tool first.');
				if (![mg, fe, otherMg, otherFe].every(value => value > 0) || !(squeeze >= 0 && squeeze <= 30)) return problem('They have to be above zero, and pressure under 30 kilobars.');
				const share = (mg / fe) / (otherMg / otherFe);
				if (share >= 1) return problem('Garnet should have less magnesium for its iron than the biotite does. Check they aren’t swapped.');
				const heat = Heating.garnet(mg / fe, otherMg / otherFe, squeeze);
				return [result(`About ${whole(heat / 10) * 10} °C`, 'Give or take 50.', heat > 750 ? 'That’s hot enough for atoms to keep swapping as it cooled, so the real peak may have been higher.' : heat < 400 ? 'That’s cool for garnet. The two may not have been in balance, or it’s a rim that changed later.' : ''), table(null, [['Garnet, Mg ÷ Fe', say(mg / fe)], ['Biotite, Mg ÷ Fe', say(otherMg / otherFe)], ['One over the other (K)', say(share)], ['At 5 kilobars more', `${whole(Heating.garnet(mg / fe, otherMg / otherFe, squeeze + 5))} °C`]]), note('Ferry and Spear’s 1978 version. If the garnet has much calcium or manganese, over about a fifth, it reads wrong, and you need a later one. Pressure hardly matters to it.')];
			} },
	};

	start(TOOLS);
})();
