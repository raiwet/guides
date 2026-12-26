(function () {
	const { say, whole } = Draw;

	// The lessons, the problems and the tabs are the shared part of every guide: learn.js. ToolParts is in learn-parts.js
	const learn = Learn({ key: 'metamorphic-guide' }), { el, start, data, keep, number, box, pasteBox, pills, result, problem, showTool, showAnswer } = learn;
	const ticks = (id, all) => el('div', { className: 'choices' }, ...all.map(value => el('label', {}, el('input', { type: 'checkbox', name: `tick-${id}`, value, checked: (data.typed[id] ?? []).includes(value), onchange() { data.typed[id] = [...document.querySelectorAll(`[name="tick-${id}"]:checked`)].map(input => input.value); keep(); showAnswer(); } }), el('span', { textContent: value }))));  // tick any that apply
	const { typed, figure, pair, trio, note, table, select, example, unread, UNREAD } = ToolParts(learn);
	const small = name => name[0].toLowerCase() + name.slice(1);
	const curve = (rule, from, to, count = 60) => Array.from({ length: count + 1 }, (_, i) => { const x = from + (to - from) * i / count; return [x, rule(x)]; });

	const TOOLS = {
		facies: { name: 'Facies', about: 'What temperature and pressure make, and how deep it was.', fields: () => { const kind = typed('facies-kind'); return [box('facies-heat', 'Temperature, °C', '550'), pills('facies-kind', 'And', [['', 'Pressure'], ['km', 'Depth'], ['each', 'Warming']], () => showTool('facies')), kind === 'km' ? box('facies-km', 'How deep, km', '20') : kind === 'each' ? box('facies-each', '°C for each km', '25') : box('facies-squeeze', 'Kilobars', '5.5'), example('facies', kind === 'km' ? { 'facies-heat': '550', 'facies-km': '20' } : kind === 'each' ? { 'facies-heat': '550', 'facies-each': '25' } : { 'facies-heat': '550', 'facies-squeeze': '5.5' })]; },
			answer() {
				const kind = typed('facies-kind'), id = kind === 'km' ? 'facies-km' : kind === 'each' ? 'facies-each' : 'facies-squeeze', heat = number('facies-heat'), other = number(id);
				if (unread(['facies-heat', id])) return problem(UNREAD);
				if (heat === null || other === null) return problem('Type both.');
				if (!(heat >= 0 && heat <= 1200)) return problem('Use a temperature from 0 to 1,200 °C.');
				if (!(other >= 0) || (kind === 'each' && !(other > 0))) return problem('That has to be above zero.');
				const km = kind === 'km' ? other : kind === 'each' ? Math.max(0, heat - 10) / other : Heating.depth(other), squeeze = Heating.pressure(km), each = km > 0 ? (heat - 10) / km : 0;
				if (squeeze > 40) return problem(`That’s ${whole(km)} km down, past the bottom of any crust. This works to about 65 km.`);
				const one = Heating.facies(heat, squeeze), inView = heat >= 100 && heat <= 1000 && squeeze <= 18;
				return [result(one.name, `${one.looks}.`, `About ${say(squeeze)} kilobars, or ${say(km)} km down${km > 0 ? `. That’s ${whole(each)} °C for each km` : ''}.`), figure({ facies: { ...(inView ? { heat, squeeze } : {}), melt: true, ...(each > 4 ? { each } : {}) } }), table(null, [['Basalt becomes', one.basalt], ['Mud becomes', one.mud], ...(heat >= 300 && squeeze <= 12 ? [['With spare aluminium', Heating.aluminium(heat, squeeze)]] : []), ['Melting, with water', heat > Heating.melts(squeeze) ? 'Yes, granite and mud would start to' : `Not yet. That’s at about ${whole(Heating.melts(squeeze))} °C`], ['Found', one.where]]), note('The heavy line is where wet granite and mud start to melt, and the dashed one is how it warms going down. Real edges are blurry, by 50 °C or more.')];
			} },

		become: { name: 'Protolith and grade', about: 'A rock, heated under mountains.', fields: () => [select('become-rock', 'It started as', Metamorphic.FROM.map(({ id, name }) => [id, name]), 'mud'), box('become-heat', 'Temperature, °C', '550'), example('become', { 'become-rock': 'mud', 'become-heat': '550' })],
			answer() {
				const heat = number('become-heat'), rock = Metamorphic.FROM.find(({ id }) => id === typed('become-rock', 'mud'));
				if (unread(['become-heat'])) return problem(UNREAD);
				if (heat !== null && !(heat >= 0 && heat <= 1000)) return problem('Use a temperature from 0 to 1,000 °C.');
				const steps = table(['Up to', 'It’s', 'With'], rock.steps.map(([to, name, made]) => [to === Infinity ? 'Hotter' : `${to} °C`, name, made]));
				if (heat === null) return [...[problem('Type how hot it got.')].flat(), steps];
				const { name, made, look } = Metamorphic.become(rock.id, heat);
				return [result(name, `${look}.`, `Made of ${made}.`), el('p', { textContent: rock.why }), steps, note('For the pressures under ordinary mountains. Deep and cool, or shallow and hot, gives other rocks: see Facies.')];
			} },

		minerals: { name: 'Minerals', about: 'What each one says about temperature and pressure.', fields: () => [select('mineral', 'Mineral', [...Metamorphic.MINERALS].map(({ name }) => [name, name]).sort((a, b) => a[0].localeCompare(b[0], 'en')), 'Garnet')],
			answer() {
				const one = Metamorphic.MINERALS.find(({ name }) => name === typed('mineral', 'Garnet'));
				return [result(one.name, one.tells), table(null, [['Looks like', one.look], ['Temperature', one.heat], ['Where', one.where]]), note('For hardness, colour and tests, and to tell it from look-alikes, use the Mineral Identifier.')];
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

		assemblage: { name: 'Mineral assemblage', about: 'The temperature and pressure that suit every mineral you see together.', fields: () => { const kind = typed('assemblage-kind', 'mud'); return [pills('assemblage-kind', 'The rock was', [['mud', 'Mudstone'], ['basalt', 'Basalt']], () => showTool('assemblage')), el('b', { textContent: 'Minerals that grew together' }), ticks(`assemblage-${kind}`, Sums.RANGES[kind].map(([name]) => name)), example('assemblage', kind === 'mud' ? { 'assemblage-kind': 'mud', 'assemblage-mud': ['Biotite', 'Garnet', 'Staurolite', 'Kyanite'] } : { 'assemblage-kind': 'basalt', 'assemblage-basalt': ['Hornblende', 'Garnet'] })]; },
			answer() {
				const kind = typed('assemblage-kind', 'mud'), names = typed(`assemblage-${kind}`, []) || [];
				if (!names.length) return problem('Tick what you can see. Leave out anything that only fills cracks or rims.');
				const { list, clash, pair: two, heat, squeeze, three = [] } = Sums.together(kind, names), each = table(['Mineral', '°C', 'Kilobars'], list.map(([name, a, b, c, d]) => [name, b >= 1000 ? `over ${a}` : `${a} to ${b}`, d >= 18 ? c ? `over ${say(c)}` : 'any' : c ? `${say(c)} to ${say(d)}` : `under ${say(d)}`]));
				if (clash) return [result('They don’t fit together', two?.length ? `${two.join(' and ')} have no range in common.` : '', 'One is likely left over from an earlier stage, or came later as it cooled. Look at where each one sits.'), each];
				const say2 = squeeze[1] >= 17.9 ? `over ${say(Math.round(squeeze[0] * 10) / 10)} kilobars` : `${say(Math.round(squeeze[0] * 10) / 10)} to ${say(Math.round(squeeze[1] * 10) / 10)} kilobars`;
				return [result(heat[1] >= 1000 ? `Over ${whole(heat[0])} °C` : `${whole(heat[0])} to ${whole(heat[1])} °C`, `At ${say2}, or ${squeeze[1] >= 17.9 ? `over ${whole(Heating.depth(squeeze[0]))}` : `${whole(Heating.depth(squeeze[0]))} to ${whole(Heating.depth(squeeze[1]))}`} km down.`), figure({ facies: { zone: { heat, squeeze } } }), each, ...(three.length > 1 ? [note('More than one of andalusite, kyanite and sillimanite usually means it moved from one to the other. They’re slow to change.')] : []), ...(names.includes('Garnet') && kind === 'mud' ? [note('Garnet rich in manganese can start much cooler, even in greenschist facies.')] : []), note(`Rough ranges, for ordinary ${kind === 'mud' ? 'mudstone' : 'basalt'}. Each one shifts by 50 °C or more with the rock’s chemistry. For real work, use a phase diagram made for your rock.`)];
			} },

		reactions: { name: 'Metamorphic reactions', about: 'What turns into what, and about where.', fields: () => [select('reactions-system', 'In', [...new Set(Metamorphic.REACTIONS.map(({ system }) => system))].map(name => [name, name])), box('reactions-find', 'Or look for a mineral', 'garnet, tremolite…', 'search')],
			answer() {
				const find = String(typed('reactions-find')).trim().toLowerCase(), system = typed('reactions-system') || 'Mudstone', all = Metamorphic.REACTIONS.filter(one => find ? `${one.from} ${one.to}`.toLowerCase().includes(find) : one.system === system).sort((a, b) => a.heat - b.heat);
				if (!all.length) return problem('No reaction here has that. Try part of the name.');
				return [el('div', { className: 'candidates' }, ...all.map(one => el('div', { className: 'found-item' }, el('h3', { textContent: `${one.from} → ${one.to}` }), el('p', { textContent: `About ${one.heat} °C${find ? `, in ${small(one.system)}` : ''}.` }), el('p', { className: 'muted', textContent: one.note })))), note('Simplified, and not balanced. Temperatures are rough middles, and move with pressure, chemistry and what’s in the fluid.')];
			} },

		protolith: { name: 'Protolith from chemistry', about: 'What a metamorphic rock started as, from its analysis.', fields: () => [trio(box('protolith-SiO2', 'SiO₂, %', '62.8'), box('protolith-Al2O3', 'Al₂O₃, %', '18.9'), box('protolith-FeO', 'FeO, %', '6.5')), pair(box('protolith-MgO', 'MgO, %', '2.2'), box('protolith-CaO', 'CaO, %', '1.3')), pair(box('protolith-Na2O', 'Na₂O, %', '1.2'), box('protolith-K2O', 'K₂O, %', '3.7')), example('protolith', { 'protolith-SiO2': '62.8', 'protolith-Al2O3': '18.9', 'protolith-FeO': '6.5', 'protolith-MgO': '2.2', 'protolith-CaO': '1.3', 'protolith-Na2O': '1.2', 'protolith-K2O': '3.7' })],
			answer() {
				const names = ['SiO2', 'Al2O3', 'FeO', 'MgO', 'CaO', 'Na2O', 'K2O'], ids = names.map(name => `protolith-${name}`), values = ids.map(number);
				if (unread(ids)) return problem(UNREAD);
				if (values.includes(null)) return problem('Type all seven, as weight %. If your lab gives Fe₂O₃, multiply it by 0.9 to get FeO.');
				if (values.some(value => !(value >= 0 && value <= 100)) || values.reduce((a, b) => a + b, 0) > 103) return problem('They’re percentages, and shouldn’t add up to over 100 or so.');
				const { id, total, spare, aluminous, mg } = Sums.source(Object.fromEntries(names.map((name, i) => [name, values[i]]))), SAYS = { lime: ['Limestone or dolomite', 'Mostly calcium, with little silica.'], marl: ['Limy mud, or skarn', 'Calcium-rich, with silica. Beside a granite, it could be skarn.'], sand: ['Quartz sandstone or chert', 'Nearly all silica. A vein or strong alteration can look the same.'], iron: ['Iron formation', 'Far too much iron for ordinary rock.'], peridotite: ['Peridotite or komatiite', 'Magnesium-rich, with little aluminum.'], altered: ['Altered volcanic rock', 'Magnesium and iron, with calcium and sodium nearly gone. That’s typical under sea-floor sulphide, so look closely.'], mud: ['Mudstone', 'More aluminum than feldspar can use, and more potassium than sodium.'], basalt: ['Basalt or gabbro', 'Calcium, iron and magnesium, in basalt’s range of silica.'], andesite: ['Andesite or diorite', 'Between basalt and granite.'], granite: ['Granite, rhyolite or feldspar-rich sandstone', 'Silica and feldspar, nicely balanced. Chemistry alone can’t separate these: date its zircons.'], grey: ['Greywacke, or something mixed', 'Between mudstone and granite. Dirty sandstone is the usual answer.'] }[id];
				return [result(SAYS[0], SAYS[1]), table(null, [['Aluminum over Ca + Na + K, in moles', Number.isFinite(spare) ? say(spare, 2) : 'no Ca, Na or K'], ['Magnesium number', whole(mg)], ...(id === 'mud' || id === 'grey' ? [['Room for index minerals', aluminous > 0.4 ? 'High: staurolite and kyanite likely' : aluminous > 0.1 ? 'Middling: garnet and biotite, perhaps staurolite' : 'Low: biotite, maybe no garnet']] : []), ['Total', `${say(total)}%`]]), ...(total < 90 ? [note('The total’s low. The rest may be water, carbon dioxide or something not measured.')] : []), note('A first guess, from simple limits. It fails for rock that was altered, partly melted, or is a mixture. Check it against titanium, zirconium and what the rock lies beside.')];
			} },

		trace: { name: 'Single-mineral thermometry', about: 'Temperature from one element in one mineral.', fields: () => { const kind = typed('trace-kind') || 'biotite', two = { biotite: ['Titanium, atoms for 22 oxygens', '0.2'], rutile: ['Zirconium in rutile, ppm', '300'], zircon: ['Titanium in zircon, ppm', '10'], carbon: ['R2, from the Raman bands', '0.3'] }[kind]; return [select('trace-kind', 'Mineral', [['biotite', 'Biotite: titanium'], ['rutile', 'Rutile: zirconium'], ['zircon', 'Zircon: titanium'], ['carbon', 'Graphite: how ordered it is']], 'biotite', () => showTool('trace')), kind === 'biotite' ? pair(box('trace-biotite', two[0], two[1]), box('trace-mg', 'Mg ÷ (Mg + Fe)', '0.45')) : kind === 'rutile' ? pair(box('trace-rutile', two[0], two[1]), box('trace-squeeze', 'Pressure, kilobars', '10')) : kind === 'zircon' ? pair(box('trace-zircon', two[0], two[1]), box('trace-titanium', 'Titania activity', '1')) : box('trace-carbon', two[0], two[1]), example('trace', { 'trace-kind': kind, [`trace-${kind}`]: two[1], ...{ biotite: { 'trace-mg': '0.45' }, rutile: { 'trace-squeeze': '10' }, zircon: { 'trace-titanium': '1' }, carbon: {} }[kind] })]; },
			answer() {
				const kind = typed('trace-kind') || 'biotite', extra = { biotite: 'trace-mg', rutile: 'trace-squeeze', zircon: 'trace-titanium' }[kind], one = number(`trace-${kind}`), two = extra ? number(extra) : null, ids = [`trace-${kind}`, ...(extra ? [extra] : [])];
				if (unread(ids)) return problem(UNREAD);
				if (one === null || (kind === 'biotite' && two === null)) return problem(kind === 'biotite' ? 'Type both, from a microprobe analysis.' : 'Type the first box.');
				const wrong = { biotite: !(one > 0 && one <= 1 && two >= 0 && two <= 1) && 'Titanium is usually 0.04 to 0.6 atoms, and the magnesium share is from 0 to 1.', rutile: !(one >= 1 && one <= 20000 && (two ?? 10) >= 0 && (two ?? 10) <= 40) && 'Use 1 to 20,000 ppm, and up to 40 kilobars.', zircon: !(one >= 0.1 && one <= 500 && (two ?? 1) > 0 && (two ?? 1) <= 1) && 'Use 0.1 to 500 ppm, and an activity above 0, up to 1.', carbon: !(one >= 0 && one <= 1) && 'R2 is a share, from 0 to 1.' }[kind];
				if (wrong) return problem(wrong);
				const heat = { biotite: () => Sums.biotite(one, two), rutile: () => Sums.rutile(one, two ?? 10), zircon: () => Sums.zircon(one, two ?? 1), carbon: () => Sums.carbon(one) }[kind](), [low, high, off, needs] = { biotite: [480, 800, '12 to 24', 'For mudstone with graphite, and with ilmenite or rutile, at about 4 to 6 kilobars.'], rutile: [500, 1100, '30', 'Needs zircon and quartz beside it. Rutile sealed in garnet keeps the best record.'], zircon: [550, 1100, '30', 'Set the activity to 1 if there’s rutile, and to about 0.6 if there’s only ilmenite or titanite. Needs quartz.'], carbon: [330, 650, '50', 'It keeps the highest temperature the rock ever reached. Measure 15 or more grains, and don’t use polished ones.'] }[kind], isIn = heat >= low && heat <= high;
				if (!Number.isFinite(heat)) return problem('That’s outside what this can work out.');
				return [result(isIn ? `About ${whole(heat / 5) * 5} °C` : heat < low ? `Below about ${low} °C` : `Over about ${high} °C`, isIn ? `Give or take ${off} °C, at best.` : 'That’s outside the range it was tested for, so don’t lean on it.'), ...(isIn ? [table(null, [['Mudstone here would be', small(Metamorphic.become('mud', heat).name)], ['Basalt here would be', small(Metamorphic.become('basalt', heat).name)]])] : []), note(needs)];
			} },

		pressure: { name: 'Garnet–plagioclase barometry', about: 'How deep it was, from garnet and plagioclase with quartz and kyanite or sillimanite.', fields: () => [pair(box('pressure-garnet', 'Calcium in garnet, %', '8'), box('pressure-feldspar', 'Anorthite, %', '25')), box('pressure-heat', 'Temperature, °C', '600'), example('pressure', { 'pressure-garnet': '8', 'pressure-feldspar': '25', 'pressure-heat': '600' })],
			answer() {
				const ids = ['pressure-garnet', 'pressure-feldspar', 'pressure-heat'], [ca, an, heat] = ids.map(number);
				if (unread(ids)) return problem(UNREAD);
				if ([ca, an, heat].includes(null)) return problem('Type all three. Get the temperature from the garnet or single-mineral tool first.');
				if (!(ca > 0 && ca <= 100 && an > 0 && an <= 100 && heat >= 400 && heat <= 1100)) return problem('Shares are over 0 and up to 100%, and temperature from 400 to 1,100 °C.');
				const at = value => Sums.barometer(value, ca / 100, an / 100), squeeze = at(heat);
				if (squeeze <= 0) return problem('That gives a pressure below zero, so the two weren’t in balance, or a number is off.');
				const which = squeeze <= 12 ? Heating.aluminium(heat, squeeze) : 'Kyanite';
				return [result(`About ${say(squeeze, 2)} kilobars`, `Or ${whole(Heating.depth(squeeze))} km down. Give or take 1.5 kilobars, or 5 km.`), figure({ aluminium: squeeze <= 10 && heat >= 300 && heat <= 850 ? { heat, squeeze } : {} }), table(null, [['If it was 50 °C hotter', `${say(at(heat + 50), 2)} kilobars`], ['If it was 50 °C cooler', at(heat - 50) > 0 ? `${say(at(heat - 50), 2)} kilobars` : 'below zero'], ['The one you should see', small(which)]]), ...(ca < 5 || an < 17 ? [note('With garnet under 5% calcium, or plagioclase under 17% anorthite, small errors in the analysis swing it a lot.')] : []), note(`Check that the rock really has ${small(which)}. If it has another, the temperature or the pair is wrong. It’s Koziol and Newton’s 1988 version, treating both minerals as ideal mixes, which can read a kilobar or so high.`)];
			} },

		route: { name: 'Pressure–temperature path', about: 'A rock’s trip, from points in order.', fields: () => [pasteBox('route-points', 'Temperature in °C and kilobars, one point to a line, oldest first', '320, 6\n480, 8.5\n690, 7.5', 6), example('route', { 'route-points': '150, 2\n320, 6\n480, 8.5\n600, 9.5\n690, 7.5\n560, 4\n300, 1.5' })],
			answer() {
				const lines = String(typed('route-points')).split('\n').map(line => line.trim()).filter(Boolean), points = lines.map(line => line.split(/[\s,;]+/).filter(Boolean).map(Number)), bad = points.findIndex(([a, b]) => !(a >= 0 && a <= 1200 && b >= 0 && b <= 40));
				if (!lines.length) return problem('Type at least two points, like 600, 9.5.');
				if (bad >= 0) return problem(`Line ${bad + 1} can’t be read: “${lines[bad].slice(0, 40)}”. It should look like 600, 9.5.`);
				if (points.length < 2) return problem('Two points or more, please.');
				const { deepest, hottest, deepFirst, same } = Sums.path(points), last = points.at(-1), first = points[0], isLoop = points.length > 2 && !same, km = value => whole(Heating.depth(value)), rise = deepest === last ? null : (last[0] - deepest[0]) / (Heating.depth(deepest[1]) - Heating.depth(last[1]));
				return [result(same ? 'Hottest and deepest together' : deepFirst ? 'Deepest first, then hottest' : 'Hottest first, then deepest', !isLoop ? '' : deepFirst ? 'A clockwise path, with pressure drawn upward. Usual where continents collide.' : 'An anticlockwise path, with pressure drawn upward. Often magma heated it before it was buried.'), figure({ facies: { heat: last[0], squeeze: Math.min(18, last[1]), route: points.map(([a, b]) => [Math.max(100, Math.min(1000, a)), Math.min(18, b)]) } }), table(null, [['Started in', small(Heating.facies(...first).name)], ['Deepest', `${say(deepest[1])} kilobars, ${km(deepest[1])} km, at ${whole(deepest[0])} °C`], ['Hottest', `${whole(hottest[0])} °C, at ${say(hottest[1])} kilobars`], ['Hottest part’s facies', small(Heating.facies(...hottest).name)], ...(rise === null ? [] : [['Coming up from its deepest', deepFirst && hottest !== last ? 'it went on heating, then cooled' : rise > 2 ? 'it heated as it rose' : rise > -8 ? 'it hardly cooled: fast' : 'it cooled steadily: slower']])]), note('The dot is where it ended. This map has pressure going down, like depth, so the loop looks turned the other way from most papers.')];
			} },

		closure: { name: 'Closure temperature and cooling', about: 'When a mineral’s clock starts, and how fast rock cooled between two.', fields: () => { const kind = typed('closure-kind', 'one'), clocks = Sums.CLOCKS.map(({ id, name }) => [id, name]); return [pills('closure-kind', 'You have', [['one', 'One mineral'], ['two', 'Two ages']], () => showTool('closure')), ...(kind === 'two' ? [select('closure-first', 'The older', clocks, 'hornblende'), pair(box('closure-first-age', 'Age, million years', '1795'), box('closure-first-size', 'Radius, thousandths of a mm', '80')), select('closure-second', 'The younger', clocks, 'biotite'), pair(box('closure-second-age', 'Age, million years', '1750'), box('closure-second-size', 'Radius, thousandths of a mm', '150')), example('closure', { 'closure-kind': 'two', 'closure-first': 'hornblende', 'closure-first-age': '1795', 'closure-first-size': '80', 'closure-second': 'biotite', 'closure-second-age': '1750', 'closure-second-size': '150' })] : [select('closure-clock', 'Clock', clocks, 'biotite'), pair(box('closure-size', 'Radius, thousandths of a mm', '150'), box('closure-rate', 'Cooling, °C in a million years', '10')), example('closure', { 'closure-kind': 'one', 'closure-clock': 'biotite', 'closure-size': '150', 'closure-rate': '10' })])]; },
			answer() {
				const kind = typed('closure-kind', 'one'), find = id => Sums.CLOCKS.find(one => one.id === id), about = note('Worked out from lab tests of how fast atoms leak (Dodson’s way). Real crystals leak along flaws too, so treat it as good to 30 to 50 °C.');
				if (kind === 'one') {
					const ids = ['closure-size', 'closure-rate'], [size, rate] = ids.map(number), clock = find(typed('closure-clock', 'biotite'));
					if (unread(ids)) return problem(UNREAD);
					if (size === null || rate === null) return problem('Type the crystal’s radius and how fast it cooled. If you don’t know, 1 to 10 °C in a million years is usual for a shield.');
					if (!(size >= 1 && size <= 20000 && rate >= 0.001 && rate <= 100000)) return problem('Use a radius from 1 to 20,000, and cooling from 0.001 to 100,000.');
					const at = Sums.closure(clock, size, rate);
					return [result(`About ${whole(at / 5) * 5} °C`, `${clock.name} keeps time below this.`), table(null, [['Ten times slower', `${whole(Sums.closure(clock, size, rate / 10))} °C`], ['Ten times faster', `${whole(Sums.closure(clock, size, rate * 10))} °C`], ['Twice the radius', `${whole(Sums.closure(clock, size * 2, rate))} °C`], ['Depth, at 25 °C a km', `${say(Math.max(0, (at - 10) / 25), 2)} km`]]), ...(clock.id === 'biotite' || clock.id === 'muscovite' ? [note('In mica, use the size of a flake up to about 150 to 200. Bigger ones often leak as if they were that small.')] : []), about];
				}
				const ids = ['closure-first-age', 'closure-first-size', 'closure-second-age', 'closure-second-size'], [ageOne, sizeOne, ageTwo, sizeTwo] = ids.map(number), one = find(typed('closure-first', 'hornblende')), two = find(typed('closure-second', 'biotite'));
				if (unread(ids)) return problem(UNREAD);
				if ([ageOne, sizeOne, ageTwo, sizeTwo].includes(null)) return problem('Type both ages and both sizes.');
				if (![sizeOne, sizeTwo].every(size => size >= 1 && size <= 20000)) return problem('Use a radius from 1 to 20,000.');
				if (!(ageOne > ageTwo && ageTwo >= 0 && ageOne < 4600)) return problem('The first has to be the older one. If they’re the same age, it cooled too fast to measure this way.');
				if (Sums.closure(one, sizeOne, 10) <= Sums.closure(two, sizeTwo, 10)) return problem('The older clock should be the one that starts at the higher temperature. As typed, it isn’t, so one may have been reset, or have extra argon.');
				const { rate, from, to } = Sums.cooling([one, sizeOne, ageOne], [two, sizeTwo, ageTwo]);
				return [result(`${say(rate, 2)} °C in a million years`, `From ${whole(from)} to ${whole(to)} °C, over ${say(ageOne - ageTwo)} million years.`), figure({ graph: { label: 'Cooling between the two', x: { from: 0, to: (ageOne - ageTwo) * 1.15, name: 'million years since the first' }, y: { from: 0, to: 700, name: '°C' }, lines: [{ points: [[0, from], [ageOne - ageTwo, to]] }], dots: [{ x: 0, y: from }, { x: ageOne - ageTwo, y: to }] } }), table(null, [['Rising, at 25 °C a km', `${say(rate / 25, 2)} mm a year`]]), note(rate < 3 ? 'Slow: usual for the roots of an old mountain belt, wearing down quietly.' : rate < 20 ? 'Middling: usual after a collision.' : 'Fast: young mountains, a stretching fault, or a small body that magma heated.'), about];
			} },

		water: { name: 'Water released by metamorphism', about: 'How much water heated rock gives off, and the gold it could carry.', fields: () => { const kind = typed('water-rock') || 'basalt', steps = Sums.HELD[kind].map(([name], i) => [String(i), name]); return [select('water-rock', 'Rock', [['basalt', 'Basalt'], ['mud', 'Mudstone'], ['peridotite', 'Peridotite']], 'basalt', () => { data.typed['water-from'] = '1'; data.typed['water-to'] = '2'; keep(); showTool('water'); }), pair(select('water-from', 'From', steps, '1'), select('water-to', 'To', steps, '2')), pair(box('water-cube', 'How much, km³', '100'), box('water-gold', 'Gold in it, ppb', '10')), example('water', { 'water-rock': kind, 'water-from': '1', 'water-to': '2', 'water-cube': '100', 'water-gold': '10' })]; },
			answer() {
				const list = Sums.HELD[typed('water-rock') || 'basalt'], from = list[Number(typed('water-from', '1'))] ?? list[0], to = list[Number(typed('water-to', '2'))] ?? list.at(-1), ids = ['water-cube', 'water-gold'], [cube, carries] = ids.map(number);
				if (unread(ids)) return problem(UNREAD);
				if (cube === null) return problem('Type how many cubic kilometres were heated.');
				if (!(cube > 0 && cube <= 1e7 && (carries ?? 0) >= 0 && (carries ?? 0) <= 10000)) return problem('Use a volume above zero, and up to 10,000 parts per billion of gold.');
				if (from[1] <= to[1]) return problem('It has to go from cooler to hotter to give off water. Going back, it would take water in.');
				const { tonnes, gold, ounces, slab } = Sums.water({ from: from[1], to: to[1], cube, carries: carries ?? 0 }), much = value => value >= 1e9 ? `${say(value / 1e9, 2)} billion` : value >= 1e6 ? `${say(value / 1e6, 2)} million` : whole(value < 10 ? value : Number(value.toPrecision(2)));
				return [result(`${much(tonnes)} tonnes of water`, `${from[0]} holds about ${say(from[1])}%, and ${small(to[0])} ${say(to[1])}%.`), table(null, [['For each km of rock, a layer of water', `${whole(slab)} m deep`], ...(carries ? [['Gold it could carry', `${say(gold, 2)} tonnes, or ${much(ounces)} oz`], ['If a tenth was trapped', `${much(ounces / 10)} oz`]] : [])]), note('Water contents are round numbers, and vary by half or more. How much gold such fluid holds is known only from tiny bubbles and lab work: roughly 1 to 30 parts per billion. It shows what’s possible, not what’s there.')];
			} },

		cases: Places.tool({ el, box, result, problem, typed, select }),

		terms: { name: 'Glossary', about: 'Terms used for metamorphic rocks, with a note on each.', fields: () => [box('terms-find', 'Look for', 'augen, isograd, restite…', 'search'), select('terms-group', 'Or pick a subject', [...Facts.GROUPS.map(name => [name, name]), ['all', 'All of them']])],
			answer() {
				const find = String(typed('terms-find')).trim().toLowerCase(), group = typed('terms-group') || Facts.GROUPS[0], has = one => one.name.toLowerCase().includes(find), all = Facts.TERMS.filter(one => find ? `${one.name} ${one.means} ${one.note}`.toLowerCase().includes(find) : group === 'all' || one.group === group).sort((a, b) => (find ? has(b) - has(a) : 0) || a.name.localeCompare(b.name));
				if (!all.length) return problem('No term here matches that. Try part of it, or pick a subject.');
				return [el('div', { className: 'candidates' }, ...all.map(({ name, means, note: more }) => el('div', { className: 'found-item' }, el('h3', { textContent: name }), el('p', { textContent: `${means}.` }), el('p', { className: 'muted', textContent: more }))))];
			} },
	};

	start(TOOLS);
})();
