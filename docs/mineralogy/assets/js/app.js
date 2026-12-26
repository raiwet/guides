(function () {
	const { CLASSES, POWDERS, written } = Structures;
	const { say } = Figures, { SLIDES, SEEN, CLASHES, GROUPS, HAND, handOf } = Minerals, whole = Math.round;

	// The lessons, the problems and the tabs are the shared part of every guide: learn.js
	const learn = Learn({ key: 'mineralogy-guide', more: { seen: [] } }), { el, data, keep, start, isIn, box, pasteBox, pills, result, problem, showTool, showAnswer } = learn, parts = ToolParts(learn), { given, or } = Amounts(parts.typed);

	// ── Pieces the tools share ───────────────────
	const { figure, pair, trio, note, table, typed, select, example } = parts, UNREAD = 'One of those numbers can’t be read.';
	const row = (...buttons) => el('div', { className: 'row' }, ...buttons);
	const clear = (tool, ids) => el('button', { type: 'button', textContent: 'Clear', onclick() { for (const id of ids) delete data.typed[id]; keep(); showTool(tool); } });
	const facts = pairs => el('dl', { className: 'facts' }, ...pairs.map(([name, value]) => el('div', {}, el('dt', { textContent: name }), el('dd', { textContent: value })))), broken = ids => ids.some(id => given(id) !== null && !Number.isFinite(given(id)));
	const IONS = Facts.IONS.map(({ id, name, charge }) => [id, `${name} (${charge}+)`]);
	const toMineral = (name, words = name) => el('a', { href: `/mineral-identifier/?mineral=${name.toLowerCase().replace(/ /g, '-')}`, textContent: words });
	const percent = value => `${value < 9.95 ? value.toFixed(1) : whole(value)}%`;

	// ── Naming a grain ───────────────────────────
	// What can be picked for each question, and whether a mineral fits: 2 yes, 1 maybe, 0 no
	const brightest = one => Optics.retardation(one.split[1]), dullest = one => Optics.retardation(one.split[0]);
	const LEVELS = [['black', 'Black, always', 0, 15], ['grey', 'Grey to white', 15, 275], ['yellow', 'Yellow to red', 275, 555], ['second', 'Bright: blue, green, pink', 555, 1150], ['third', 'Paler rounds of those', 1150, 2400], ['pearl', 'Pearly white', 2400, 99999]];
	const QUESTIONS = [
		{ id: 'colour', name: 'Plain colour', options: [['none', 'Clear'], ['brown', 'Brown'], ['green', 'Green'], ['yellow', 'Yellow'], ['blue', 'Blue or lilac'], ['pink', 'Pink'], ['black', 'Black']], fit: (one, value) => one.colour[0] === value ? 2 : one.colour.includes(value) ? 1.6 : 0, weight: 2 },
		{ id: 'relief', name: 'How much it stands out', options: [['low', 'Hardly'], ['fair', 'Some'], ['high', 'A lot'], ['very', 'Black outlines'], ['sunk', 'A lot, but it’s lower than the glue']], fit: ({ n }, value) => { const order = ['low', 'fair', 'high', 'very'], kinds = n.map(Optics.relief), high = n[1] < 1.5; if (value === 'sunk') return high ? 2 : n[0] < 1.5 ? 1 : 0; if (high) return value === 'low' ? 0 : 1; const [from, to] = kinds.map(kind => Math.max(0, order.indexOf(kind))), at = order.indexOf(value); return at >= from && at <= to ? 2 : at === from - 1 || at === to + 1 ? 1 : 0; }, weight: 1.5 },
		{ id: 'crossed', name: 'Brightest colour, crossed', options: LEVELS.map(([value, name]) => [value, name]), fit(one, value) { const [, , from, to] = LEVELS.find(([id]) => id === value), most = brightest(one), least = dullest(one); if (value === 'black') return most < 15 ? 2 : least < 60 ? 1 : 0; if (most < 15) return 0; return most >= from && least < to ? (most < to ? 2 : 1.7) : most >= to ? (from > most / 5 ? 1.2 : 0.7) : most * 1.25 > from ? 1 : 0; }, weight: 2.5 },
		{ id: 'breaks', name: 'Cleavage', options: [['none', 'None'], ['cracks', 'Only curved cracks'], ['one', 'One'], ['square', 'Two, near 90°'], ['slanted', 'Two or more, slanted']], fit: (one, value) => one.breaks[0] === value ? 2 : one.breaks.includes(value) ? 1.6 : value === 'one' && one.breaks[0] !== 'none' && one.breaks[0] !== 'cracks' ? 1.4 : value === 'none' ? (one.breaks[0] === 'cracks' ? 1.5 : ['kfeldspar', 'plagioclase', 'microcline', 'kyanite', 'gypsum'].includes(one.id) ? 1.2 : 0.8) : 0, weight: 1.5 },
		{ id: 'dark', name: 'Goes dark', options: [['parallel', 'Along its length or cleavage'], ['inclined', 'At an angle to it'], ['wavy', 'In waves'], ['always', 'It’s never lit']], fit: (one, value) => one.dark[0] === value ? 2 : one.dark.includes(value) ? 1.6 : value === 'wavy' && one.dark[0] !== 'always' ? 0.8 : 0, weight: 1.5 },
		{ id: 'twins', name: 'Twins', options: [['none', 'None seen'], ['stripes', 'Straight stripes'], ['tartan', 'Tartan'], ['simple', 'Two halves']], fit: (one, value) => one.twins[0] === value ? 2 : one.twins.includes(value) ? 1.6 : value === 'none' ? 1 : 0, weight: 1.5 },
		{ id: 'figure', name: 'Interference figure', options: [['u+', 'Uniaxial +'], ['u-', 'Uniaxial −'], ['b+', 'Biaxial +'], ['b-', 'Biaxial −']], fit: (one, value) => one.figure.includes(value) ? 2 : one.figure[0] === 'iso' ? 0 : value[0] === 'u' && one.figure[0][0] === 'b' && one.angle?.[0] < 12 && one.figure.some(sign => sign[1] === value[1]) ? 1.5 : 0, weight: 2 },
	];
	function rankSlides(picks) {
		return SLIDES.map(one => {
			let got = 0, most = 0;
			const wrong = [];
			for (const { id, name, options, fit, weight } of picks) { const picked = typed(`slide-${id}`), value = fit(one, picked); got += weight * value; most += weight * 2; if (value < 0.75) { got -= weight * 1.6; wrong.push(`${name.toLowerCase()}: ${options.find(([value]) => value === picked)[1].toLowerCase()}`); } }
			return { one, score: got / most, wrong };
		}).sort((a, b) => b.score - a.score || a.wrong.length - b.wrong.length);
	}
	const FIGURES = { iso: 'isotropic', 'u+': 'uniaxial +', 'u-': 'uniaxial −', 'b+': 'biaxial +', 'b-': 'biaxial −' };
	const span = ([from, to], places) => from === to ? from.toFixed(places) : `${from.toFixed(places)} to ${to.toFixed(places)}`;
	const slideFacts = one => `Index ${span(one.n, 2)}. ${one.split[1] ? `Birefringence ${span(one.split, 3)}. ` : ''}${one.figure.map(sign => FIGURES[sign]).join(' or ').replace(/^./, letter => letter.toUpperCase())}${one.angle ? `, 2V ${one.angle[0] === one.angle[1] ? one.angle[0] : `${one.angle[0]} to ${one.angle[1]}`}°` : ''}.`;

	// ── Reading a lab's oxides ───────────────────
	const LABELS = Object.fromEntries(Object.keys(Formulas.RECIPES).map(oxide => [oxide.toLowerCase(), oxide]));
	function readOxides(text) {
		const found = {}, unread = [];
		for (const line of String(text).split('\n').filter(line => /\S/.test(line))) {
			const [, label, amount] = line.trim().match(/^([A-Za-z]+[0-9A-Za-z]*)\*?(?:\s*\(?(?:wt)?\s*%?\)?)?[\s:=,;_]+[<~]?\s*(-?\d*[.,]?\d+)\s*%?$/) ?? [], oxide = label && (LABELS[label.toLowerCase()] ?? LABELS[label.toLowerCase().replace(/(t|tot|total)$/, '')]);
			if (!oxide) { if (!/^total/i.test(line.trim())) unread.push(line.trim()); continue; }
			const value = Number(amount.replace(',', '.'));
			if (value >= 0) found[oxide] = (found[oxide] || 0) + value; else unread.push(line.trim());
		}
		return { found, unread };
	}
	const ANALYSES = { olivine: 'SiO2 40.8\nFeO 9.6\nMnO 0.14\nMgO 49.2\nNiO 0.37', garnet: 'SiO2 37.9\nAl2O3 21.4\nFeO 32.6\nMnO 1.2\nMgO 5.2\nCaO 2.1', feldspar: 'SiO2 55.0\nAl2O3 28.4\nFeO 0.2\nCaO 10.6\nNa2O 5.4\nK2O 0.2' };

	const TOOLS = {
		slide: { name: 'Identify a grain', about: 'Tick what you see down the microscope, and it ranks the minerals. Skip what you’re not sure of.', fields: () => [...[['colour', 'twins'], ['crossed'], ['relief'], ['breaks'], ['dark'], ['figure']].map(ids => { const [one, other] = ids.map(id => { const { name, options } = QUESTIONS.find(one => one.id === id); return select(`slide-${id}`, name, [['', 'Not sure'], ...options], ''); }); return other ? pair(one, other) : one; }), row(el('button', { type: 'button', className: 'example', textContent: 'Fill in an example', onclick() { Object.assign(data.typed, { 'slide-colour': 'none', 'slide-relief': 'high', 'slide-crossed': 'second', 'slide-breaks': 'cracks', 'slide-dark': '', 'slide-twins': 'none', 'slide-figure': '' }); keep(); showTool('slide'); } }), clear('slide', QUESTIONS.map(({ id }) => `slide-${id}`)))],
			answer() {
				const picks = QUESTIONS.filter(({ id }) => typed(`slide-${id}`));
				if (!picks.length) return problem('Start with the colour in plain light and the brightest colour when crossed. Those two do most of the work.');
				const all = rankSlides(picks), [best] = all, close = all.filter(({ score }, i) => i < 6 && score > 0.45 && score > best.score - 0.3), rest = QUESTIONS.filter(({ id }) => !typed(`slide-${id}`) && id !== 'figure');
				// What would split the front runners best: the question they answer most differently
				const next = close.length > 1 ? rest.map(({ name, options, fit }) => ({ name, split: options.reduce((sum, [value]) => { const fits = close.slice(0, 4).map(({ one }) => fit(one, value)); return sum + Math.max(...fits) - Math.min(...fits); }, 0) / options.length })).sort((a, b) => b.split - a.split)[0] : null;
				if (!close.length) return problem('Nothing in the list fits all that. One of them may be off: check that quartz is grey, and look at another grain.');
				return [result(best.score > 0.97 && all[1].score < 0.9 ? best.one.name : close.length === 1 ? best.one.name : `Most like ${best.one.name.replace(', or another opaque', '').toLowerCase()}`, best.one.tell, next ? `To narrow it down, check this next: ${next.name.toLowerCase()}.` : ''),
					el('div', { className: 'candidates' }, ...close.map(({ one, wrong }) => el('div', { className: 'candidate' }, el('h3', {}, toMineral(one.link, one.name), el('span', { className: 'candidate-formula', textContent: one.formula })), el('p', { textContent: one.tell }), el('p', { className: 'muted', textContent: slideFacts(one) }), ...(wrong.length ? [el('p', { className: 'candidate-wrong', textContent: `Doesn’t fit ${wrong.join(', or ')}.` })] : [])))), note(`It knows ${SLIDES.length} common minerals, not every one there is.`)];
			} },

		colours: { name: 'Interference colours', about: 'Colour to birefringence, or the other way, for any thickness.', fields: () => [pills('colours-from', 'Start from', [['', 'Birefringence'], ['colour', 'The colour I see']], () => showTool('colours')), typed('colours-from') ? pair(select('colours-order', 'Order', [['1', 'First'], ['2', 'Second'], ['3', 'Third']], '1'), select('colours-colour', 'Colour', [['grey', 'Grey'], ['white', 'White'], ['yellow', 'Yellow'], ['orange', 'Orange'], ['red', 'Red'], ['violet', 'Violet'], ['blue', 'Blue'], ['green', 'Green'], ['pink', 'Pink']], 'grey')) : box('colours-split', 'Birefringence', '0.009'), box('colours-thick', 'Thickness, µm', '30')],
			answer() {
				const thick = given('colours-thick') ?? 30;
				if (!isIn(thick, 1, 1000)) return problem('Thickness should be between 1 and 1,000 µm. A thin section is 30.');
				const like = (from, to) => SLIDES.filter(({ split }) => split[1] > 0.0005 && split[1] >= from && split[0] <= to).map(({ name }) => name);
				let split = given('colours-split');
				if (typed('colours-from')) {
					const order = Number(typed('colours-order', '1')), name = typed('colours-colour', 'grey');
					let low = null, high = null;
					for (let late = 41; late <= 1653; late++) if (Optics.order(late) === order && (Optics.nameOf(late) === name || (name === 'blue' || name === 'green') && Optics.nameOf(late) === 'blue-green')) { low ??= late; high = late; }
					if (low === null) return problem(`There’s no ${['', 'first', 'second', 'third'][order]}-order ${name}.${order === 1 && ['blue', 'green', 'violet', 'pink'].includes(name) ? ' If you see it, it’s second order or higher.' : ' Grey and white are only in the first.'}`);
					const from = low / (thick * 1000), to = high / (thick * 1000);
					split = (from + to) / 2;
					return [result(`About ${split.toFixed(3)}`, `${from.toFixed(3)} to ${to.toFixed(3)}, from ${low} to ${high} nm at ${say(thick)} µm.`, 'If this is the brightest grain you can find, that’s the mineral’s birefringence. Any one grain can show less.'), figure({ chart: { split, thick: Math.min(50, thick) } }), el('p', { textContent: `Minerals that can reach it: ${SLIDES.filter(one => one.split[1] >= from * 0.97 && one.split[0] <= to * 1.03).map(({ name }) => name).join(', ') || 'none in the list'}.` })];
				}
				if (split === null) return problem('Type a birefringence, like 0.009 for quartz.');
				if (!isIn(split, 0, 0.5)) return problem('Birefringence is a small number: 0.009 for quartz, 0.172 for calcite.');
				const late = Optics.retardation(split, thick), paint = el('div', { className: 'paint' });
				paint.style.background = Optics.css(Optics.colour(late));
				return [result(`${Optics.nth(late).replace(/^./, letter => letter.toUpperCase())}-order ${Optics.nameOf(late)}`, `${split} × ${say(thick)} µm = ${say(late)} nm. That’s the brightest it can get.`), paint, figure({ chart: { split: Math.max(split, 0.0001), thick: Math.min(50, thick) } }), el('p', { textContent: `Near that: ${like(split * 0.93, split * 1.07).join(', ') || 'none in the list'}.` }), note('The colours are worked out from physics and how the eye sees. A screen can’t show the strongest ones, and your lamp may be warmer.')];
			} },

		stripes: { name: 'Plagioclase', about: 'The calcium in plagioclase, from how far its stripes turn before they go dark.', fields: () => [pasteBox('stripes-rows', 'Left and right angle for each grain, one grain on a row', '27 29\n31 33\n24 25', 5), pills('stripes-relief', 'Against the glue or quartz, does it stand out?', [['', 'Not sure'], ['higher', 'Yes, higher'], ['lower', 'No, or lower']]), example('stripes', { 'stripes-rows': '27 29\n31 33\n24 25\n12 22\n30 32\n18 19', 'stripes-relief': 'higher' })],
			answer() {
				const lines = String(typed('stripes-rows')).split('\n').filter(line => /\S/.test(line)), grains = lines.map(line => line.trim().split(/[\s,;/]+/).map(Number)), bad = grains.findIndex(list => list.length > 2 || list.some(value => !isIn(value, 0, 90)));
				if (!lines.length) return problem('Line the stripes up with the crosshair. Turn left until one set goes dark, then right until the other does, and type both angles.');
				if (bad >= 0) return problem(`Row ${bad + 1} should be one or two angles, from 0 to 90°.`);
				const isEven = ([left, right = left]) => Math.abs(left - right) <= 5, good = grains.filter(isEven), means = good.map(([left, right = left]) => (left + right) / 2);
				if (!good.length) return problem('The two angles don’t match in any grain. They should be within 5°. If they aren’t, the grain is cut at a slant, so try another.');
				const most = Math.max(...means), shares = Optics.fromStripes(most), relief = typed('stripes-relief'), fits = shares.length > 1 && relief ? shares.filter(share => relief === 'higher' ? share >= 20 : share < 20) : shares;
				if (!shares.length) return problem(`${say(most)}° is more than this method covers. If you measured from the other crosshair, take it away from 90.`);
				const called = share => `An${whole(share)}: ${Optics.plagioclase(share).toLowerCase()}`;
				return [result(fits.length === 1 ? `About ${called(fits[0])}` : `${called(fits[0])}, or ${called(fits[1])}`, `The biggest angle is ${say(most)}°, from ${good.length} good grain${good.length === 1 ? '' : 's'}.`, fits.length > 1 ? 'Below 20°, two answers fit. If the grain stands out above the glue, it’s the second.' : ''),
					...(good.length < grains.length ? [note(`Left out ${grains.length - good.length}: the two sides were more than 5° apart.`)] : []), ...(good.length < 5 ? [note('Measure at least five or six grains. With fewer, you may have missed the biggest angle, and the real answer has more calcium.')] : []),
					table(['Biggest angle', 'Plagioclase'], [['12 to 20°, lower than the glue', 'Albite, An0 to 10'], ['0 to 12°', 'Oligoclase, An10 to 30'], ['12 to 28°', 'Andesine, An30 to 50'], ['28 to 39°', 'Labradorite, An50 to 70'], ['40 to 52°', 'Bytownite, An70 to 90'], ['Over 52°', 'Anorthite']]), note('Good to about 5 An. It’s for rock that cooled slowly. Lava reads a little differently.')];
			} },

		analysis: { name: 'Analysis to formula', about: 'Turns a microprobe analysis into a mineral’s formula, names it, and checks if it’s any good.', fields: () => [select('analysis-kind', 'Mineral', Object.entries(Formulas.KINDS).map(([id, { name }]) => [id, name]), 'olivine'), pasteBox('analysis-rows', 'Oxide and percent on each row', 'SiO2 40.8\nFeO 9.6\nMgO 49.2', 8), row(el('button', { type: 'button', className: 'example', textContent: 'Fill in an example', onclick() { const id = typed('analysis-kind', 'olivine'), kind = ANALYSES[id] ? id : 'olivine'; Object.assign(data.typed, { 'analysis-kind': kind, 'analysis-rows': ANALYSES[kind] }); keep(); showTool('analysis'); } }))],
			answer() {
				const { found, unread } = readOxides(typed('analysis-rows')), id = typed('analysis-kind', 'olivine'), kind = Formulas.KINDS[id];
				if (!Object.keys(found).length) return problem('Type the oxides from the lab, one on each row, like SiO2 40.8.');
				const made = Formulas.work(found, id);
				if (!made) return problem('There’s nothing in there to work with. Check the percents.');
				const { atom, checks, isGood, sum, name, mix } = made, SIGN = { Fe3: 'Fe³⁺', Fe: kind.hasRust ? 'Fe²⁺' : 'Fe' }, others = isGood ? [] : Formulas.fits(found), wet = { mica: 95.5, chlorite: 88, amphibole: 98, epidote: 98 }[id], [low, high] = wet ? [wet - 2.5, wet + 2] : [98.5, 101.2], isWhole = sum >= low && sum <= high;
				return [result(isGood ? name : 'It doesn’t fit', isGood ? mix.filter(([, value]) => value >= 0.5).map(([name, value]) => `${name} ${whole(value)}%`).join(', ') : `The metals don’t fill a ${kind.name.toLowerCase()} formula. ${others.length ? `It fits ${others.map(id => Formulas.KINDS[id].name.toLowerCase()).join(' or ')}.` : 'It may be another mineral, two at once, or a bad analysis.'}`, isWhole ? '' : `The total is ${sum.toFixed(1)}%. For this, it should be about ${low} to ${high}, so be careful with it.`),
					...(isGood && (id === 'feldspar' || id === 'pyroxene' && mix.length === 3 && !['Jadeite', 'Aegirine', 'Omphacite', 'Aegirine-augite'].includes(name)) ? [figure({ triangle: { which: id, dots: [{ share: id === 'feldspar' ? [mix[2][1], mix[1][1], mix[0][1]] : [mix[2][1], mix[0][1], mix[1][1]] }] } })] : []),
					el('h3', { textContent: `Atoms, for ${kind.oxygens} oxygens` }), table(null, Object.entries(atom).filter(([, value]) => value >= 0.0005).map(([element, value]) => [SIGN[element] ?? element, value.toFixed(3)])),
					el('h3', { textContent: 'Checks' }), table(['', 'Got', 'Should be'], checks.map(({ name, value, wanted, isGood }) => [`${isGood ? '✓' : '✗'} ${name}`, value.toFixed(2), id === 'mica' && name === 'Si + Al' ? '3.7 to 6' : id === 'pyroxene' && name === 'Si' ? '1.7 to 2' : id === 'amphibole' && name === 'Si' ? '5.7 to 8' : `${wanted}`])),
					...(kind.hasRust && atom.Fe3 >= 0.005 ? [note('The ferric iron (Fe³⁺) is estimated from the charges, not measured. Small errors in silica change it a lot.')] : []), ...(unread.length ? [note(`Couldn’t read: ${unread.slice(0, 3).join('; ')}${unread.length > 3 ? `, and ${unread.length - 3} more` : ''}.`)] : [])];
			} },

		xray: { name: 'X-ray lines', about: 'Type the peaks from a powder pattern, strongest first if you can, and it says which minerals they fit.', fields: () => [pills('xray-as', 'The numbers are', [['', '2θ, degrees'], ['space', 'Spacing, Å']]), pasteBox('xray-rows', 'Peaks, one on a row', '26.6\n29.4\n20.9', 7), box('xray-wave', 'X-ray wavelength, Å', '1.5406'), example('xray', { 'xray-as': '', 'xray-rows': '26.64\n29.41\n20.86\n30.96\n50.14\n8.85\n39.42\n41.15', 'xray-wave': '' })],
			answer() {
				const wave = given('xray-wave') ?? Crystals.COPPER, isSpace = typed('xray-as') === 'space', lines = String(typed('xray-rows')).split(/[\n;]+/).map(line => line.trim()).filter(Boolean), values = lines.map(line => Number(line.split(/[\s,]+/)[0]));
				if (!lines.length) return problem('Type at least two or three peaks.');
				if (!isIn(wave, 0.3, 3)) return problem('The wavelength should be in ångströms: 1.5406 for copper, 1.789 for cobalt.');
				const bad = values.findIndex(value => !(value > 0) || (isSpace ? value <= wave / 2 || value > 60 : value >= 180));
				if (bad >= 0) return problem(`Row ${bad + 1} can’t be right: “${lines[bad].slice(0, 20)}”.${isSpace ? ' Spacings are usually 1.3 to 20 Å.' : ' Angles are usually 3 to 70°.'}`);
				const seen = values.map(value => isSpace ? { space: value, angle: Crystals.bragg(value, wave) } : { space: Crystals.unbragg(value, wave), angle: value }), near = 0.2;
				const all = POWDERS.map(one => {
					const ours = one.lines.map(([h, k, l, strong]) => { const angle = Crystals.bragg(Crystals.spacing(one.cell, [h, k, l]), wave); return { strong, angle, at: angle === null ? -1 : seen.findIndex(peak => Math.abs(peak.angle - angle) <= near) }; }), hits = ours.filter(({ at }) => at >= 0), first = ours.reduce((a, b) => b.strong > a.strong ? b : a);
					return { one, ours, hits, isFirst: first.at >= 0, score: hits.reduce((sum, { strong }) => sum + strong, 0) / ours.reduce((sum, { strong }) => sum + strong, 0) };
				}).filter(({ isFirst }) => isFirst).sort((a, b) => b.score - a.score), shown = all.slice(0, 7), names = seen.map((_, i) => shown.filter(({ hits }) => hits.some(({ at }) => at === i)).map(({ one }) => one.name)), left = seen.filter((_, i) => !names[i].length), clays = seen.filter(({ space }) => space > 6.9);
				return [result(shown.length ? shown[0].score > 0.6 || shown.length === 1 ? shown[0].one.name : `Maybe ${shown[0].one.name.toLowerCase()}` : 'No match', shown.length ? `${shown[0].hits.length} of its ${shown[0].ours.length} main lines are there.${shown.length > 1 ? ` The rest could be ${shown.slice(1).map(({ one }) => one.name.toLowerCase()).join(', ')}.` : ''}` : 'None of the minerals it knows has its strongest line at one of those. Check the wavelength, and that the angles are 2θ.'),
					el('h3', { textContent: 'Each peak' }), table(['2θ', 'Spacing', 'Could be'], seen.map(({ space, angle }, i) => [`${angle.toFixed(2)}°`, `${space.toFixed(3)} Å`, names[i].join(', ') || 'Nothing here'])),
					...(shown.length ? [el('h3', { textContent: 'Lines to look for' }), table(['', 'Found', 'Missing, strongest first'], shown.map(({ one, ours, hits }) => [one.name, `${hits.length} of ${ours.length}`, ours.filter(({ at, angle }) => at < 0 && angle).sort((a, b) => b.strong - a.strong).slice(0, 3).map(({ angle }) => `${angle.toFixed(1)}°`).join(', ') || 'None']))] : []),
					...shown.filter(({ one }) => one.note).map(({ one }) => note(`${one.name}: ${one.note.charAt(0).toLowerCase()}${one.note.slice(1)}.`)), ...(clays.length ? [note('Peaks past 7 Å are usually clay or mica. Run it again with glycol, and after baking at 550°C, to tell which.')] : []), note(`It knows ${POWDERS.length} minerals, and allows 0.2° either way.${left.length ? ` ${left.length === 1 ? 'One peak doesn’t' : `${left.length} peaks don’t`} fit any of them, so there may be something else in it.` : ''}`)];
			} },

		cell: { name: 'Cells and faces', about: 'Spacing, X-ray angle, the angle between two faces, and density, for any crystal.', fields: () => [select('cell-mineral', 'Fill in a mineral’s cell', [['', 'My own'], ...[...POWDERS].sort((a, b) => a.name.localeCompare(b.name)).map(({ name }) => [name, name])], '', () => { const found = POWDERS.find(({ name }) => name === typed('cell-mineral')); if (found) ['a', 'b', 'c', 'alpha', 'beta', 'gamma'].forEach((id, i) => { data.typed[`cell-${id}`] = String(found.cell[i]); }); keep(); showTool('cell'); }), el('div', { className: 'pair pair-3' }, box('cell-a', 'a, Å', '5.64'), box('cell-b', 'b, Å', 'same'), box('cell-c', 'c, Å', 'same')), el('div', { className: 'pair pair-3' }, box('cell-alpha', 'α, °', '90'), box('cell-beta', 'β, °', '90'), box('cell-gamma', 'γ, °', '90')), pair(box('cell-one', 'Face (h k l)', '1 1 0', 'text'), box('cell-other', 'Another face', '1 -1 0', 'text')), pair(box('cell-formula', 'Formula', 'NaCl', 'text'), box('cell-many', 'Formulas in it (Z)', '4')), example('cell', { 'cell-mineral': 'Halite', 'cell-a': '5.6402', 'cell-b': '5.6402', 'cell-c': '5.6402', 'cell-alpha': '90', 'cell-beta': '90', 'cell-gamma': '90', 'cell-one': '1 1 1', 'cell-other': '1 0 0', 'cell-formula': 'NaCl', 'cell-many': '4' })],
			answer() {
				const a = given('cell-a'), cell = [a, given('cell-b') ?? a, given('cell-c') ?? a, ...['alpha', 'beta', 'gamma'].map(id => given(`cell-${id}`) ?? 90)];
				if (a === null) return problem('Pick a mineral, or type a, the length of the first edge. Leave b and c out if they’re the same.');
				if (!cell.slice(0, 3).every(value => value > 0 && value < 200) || !cell.slice(3).every(value => value > 20 && value < 160)) return problem('Edges should be in ångströms, and angles between 20 and 160°.');
				const size = Crystals.volume(cell);
				if (!(size > 0.01)) return problem('Those angles can’t close into a box. Check them.');
				// 104, 1 0 4, 1 0 -1 4 or (10-14): with four numbers, the third is left out
				const read = id => { const text = typed(id).trim(); if (!text) return null; const found = (text.match(/[-−]?\d+/g) ?? []).length > 2 ? text.match(/[-−]?\d+/g) : text.match(/[-−]?\d/g) ?? [], list = found.map(value => Number(value.replace('−', '-'))), index = list.length === 4 ? [list[0], list[1], list[3]] : list; return index.length === 3 && index.some(Boolean) ? index : NaN; };
				const one = read('cell-one'), other = read('cell-other'), out = [], bar = index => `(${Structures.indexed(index)})`;
				if ([one, other].some(index => index !== null && !Array.isArray(index))) return problem('Type a face as three whole numbers, like 1 1 0 or 1 -1 0.');
				if (one) { const space = Crystals.spacing(cell, one), angle = Crystals.bragg(space); out.push(result(`${space.toFixed(3)} Å apart`, `That’s the ${bar(one)} planes. ${angle ? `With a copper tube, they’d show at ${angle.toFixed(2)}° (2θ), if the pattern lets them show at all.` : 'They’re too close to show with a copper tube.'}`)); }
				if (one && other) { const between = Crystals.angle(cell, one, other); out.push(result(`${(180 - between).toFixed(1)}° corner`, `That’s inside the crystal, where ${bar(one)} meets ${bar(other)}. The lines square to them are ${between.toFixed(1)}° apart. As cleavages, they meet at ${between.toFixed(1)} and ${(180 - between).toFixed(1)}°.`)); }
				const formula = typed('cell-formula').trim(), many = given('cell-many'), made = formula ? Formulas.contents(formula) : null;
				out.push(el('p', { textContent: `The cell holds ${say(size)} cubic ångströms.` }));
				if (formula && !made) out.push(note('That formula can’t be read. Check the capitals.'));
				if (made && many > 0) out.push(result(`${Crystals.density(cell, made.weight, many).toFixed(2)} g/cm³`, `The density, with ${say(many)} of ${formula} in each cell.`)); else if (made) out.push(note('Type how many formulas are in the cell to get the density.'));
				if (one) out.push(figure({ plane: { index: one } }), note('The drawing is a cube, whatever the cell. It shows where the plane cuts a, b and c.'));
				return out;
			} },

		classes: { name: 'Crystal classes', about: 'All 32, with what each one means for the crystal.', fields: () => [select('class-symbol', 'Class', CLASSES.map(({ symbol, system, like }) => [symbol, `${written(symbol)}: ${system.toLowerCase()}${like === 'Rare' ? '' : `, ${like.split(',')[0].toLowerCase()}`}`]), 'm-3m')],
			answer() {
				const symbol = typed('class-symbol', 'm-3m'), { made, system, like } = CLASSES.find(one => one.symbol === symbol) ?? CLASSES[0], count = Crystals.moves(made).length, isCentred = Crystals.hasCentre(made), OPTICS = { Cubic: 'Isotropic: always black between crossed polars', Tetragonal: 'Uniaxial', Hexagonal: 'Uniaxial', Trigonal: 'Uniaxial', Orthorhombic: 'Biaxial, going dark parallel to its length', Monoclinic: 'Biaxial, usually going dark at an angle', Triclinic: 'Biaxial, going dark at an angle' }, polar = ['1', '2', 'm', 'mm2', '4', '4mm', '3', '3m', '6', '6mm'].includes(symbol);
				return [result(`${written(symbol)}, ${system.toLowerCase()}`, like === 'Rare' ? 'Hardly any minerals are in this one.' : `${like}.`), figure({ net: { symbol } }), note('Dots are faces on the upper half, and rings are underneath. It’s every face that must come with one ordinary face.'), table(null, [['Faces that come together', String(count)], ['Centre', isCentred ? 'Yes: every face has a match straight across' : 'No'], ['Squeeze it for a voltage', isCentred || symbol === '432' ? 'No' : 'Yes (piezoelectric)'], ['Heat it for a voltage', polar ? 'Yes (pyroelectric): its two ends differ' : 'No'], ['Under the microscope', OPTICS[system]]])];
			} },

		axes: { name: 'Indices to 2V', about: 'From a mineral’s refractive indices: its sign, 2V, birefringence and brightest colour.', fields: () => [el('div', { className: 'pair pair-3' }, box('axes-alpha', 'α, lowest', '1.565'), box('axes-beta', 'β, middle', '1.596'), box('axes-gamma', 'γ, highest', '1.600')), note('For a uniaxial mineral, type ω twice and ε once.'), example('axes', { 'axes-alpha': '1.565', 'axes-beta': '1.596', 'axes-gamma': '1.600' })],
			answer() {
				const values = ['alpha', 'beta', 'gamma'].map(id => given(`axes-${id}`));
				if (values.some(value => value === null)) return problem('Type all three. They can be in any order.');
				if (!values.every(value => isIn(value, 1.2, 4))) return problem('Refractive indices are between about 1.3 and 3.3.');
				const [alpha, beta, gamma] = [...values].sort((a, b) => a - b), { kind, angle } = Optics.axes(alpha, beta, gamma), split = gamma - alpha, late = Optics.retardation(split), swing = angle ? [-0.001, 0.001].map(off => Optics.axes(alpha, Math.min(gamma, Math.max(alpha, beta + off)), gamma)) : [], like = SLIDES.filter(one => one.figure.includes(kind) && alpha >= one.n[0] - 0.01 && gamma <= one.n[1] + 0.01 && split >= one.split[0] - 0.003 && split <= one.split[1] + 0.003).map(({ name }) => name);
				if (kind === 'iso') return [result('Isotropic', 'All three are the same, so it’s cubic or a glass, and always black between crossed polars.')];
				const spread = swing.map(one => one.angle === undefined ? 0 : one.kind === kind ? one.angle : 180 - one.angle).sort((a, b) => a - b);
				return [result(angle ? `Biaxial ${kind[1] === '+' ? 'positive' : 'negative'}, 2V ${whole(angle)}°` : `Uniaxial ${kind[1] === '+' ? 'positive' : 'negative'}`, angle ? `If the middle one is off by just 0.001, 2V could be ${whole(spread[0])} to ${whole(Math.min(180, spread[1]))}°.${spread[1] > 90 ? ' Past 90 means the sign flips.' : ''}` : '', `Birefringence ${split.toFixed(3)}: up to ${Optics.nth(late)}-order ${Optics.nameOf(late)} in a normal slice.`), figure({ cone: { split, half: angle ? angle / 2 : 0, isPlus: kind[1] === '+', turned: 45, plate: 0 } }), el('p', { textContent: `Minerals like that: ${like.join(', ') || 'none in the list'}.` })];
			} },

		contents: { name: 'Formula composition', about: 'The percent by weight of everything in any mineral.', fields: () => [box('contents-formula', 'Formula', 'KCl', 'text'), note('Capitals matter: Co is cobalt, CO is carbon and oxygen. Brackets work, and so does a dot for water, like CaSO4·2H2O. For atoms that share a place, use a comma: (Mg,Fe)2SiO4 is taken as half and half.'), row(...[['Carnallite', 'KMgCl3·6H2O'], ['Chalcopyrite', 'CuFeS2'], ['Spodumene', 'LiAlSi2O6']].map(([name, formula]) => el('button', { type: 'button', className: 'example', textContent: name, onclick() { data.typed['contents-formula'] = formula; keep(); showTool('contents'); } })))],
			answer() {
				const text = typed('contents-formula').trim();
				if (!text) return problem('Type a formula, like CuFeS2.');
				const made = Formulas.contents(text);
				if (!made) return problem('That can’t be read as a formula. Check the capitals and the brackets.');
				const { weight, elements, oxides } = made, share = value => `${value.toFixed(value < 1 ? 3 : 2)}%`;
				const potash = elements.find(({ name }) => name === 'K'), asK2O = potash && !oxides.some(({ name }) => name === 'K2O') ? potash.percent * 1.20459 : null;
				return [result(elements.filter(({ name }) => name !== 'O' && name !== 'H').sort((a, b) => b.percent - a.percent).slice(0, 2).map(({ name, percent }) => `${percent.toFixed(1)}% ${name}`).join(', ') || `${elements[0].percent.toFixed(1)}% ${elements[0].name}`, `One formula weighs ${weight.toFixed(2)}.`, asK2O ? `As K₂O, the way potash is graded: ${asK2O.toFixed(1)}%.` : ''), el('h3', { textContent: 'Elements' }), table(null, elements.map(({ name, percent }) => [name, share(percent)])), ...(oxides.length ? [el('h3', { textContent: 'As oxides, the way a lab reports it' }), table(null, oxides.map(({ name, percent }) => [name, share(percent)]))] : [])];
			} },

		density: { name: 'Density', about: 'Weigh it dry and in water, and see what it could be, or how much of each in a mix.', fields: () => [pair(box('heft-dry', 'Dry, g', '450'), box('heft-wet', 'In water, g', '350')), pills('heft-hard', 'Scratches with a knife?', [['', 'Not sure'], ['soft', 'Yes'], ['hard', 'No']]), el('h3', { textContent: 'If it’s a mix of two' }), pair(...[['heft-one', 'This', 'Quartz'], ['heft-other', 'And this', 'Galena']].map(([id, name, first]) => select(id, name, [...HAND].sort((a, b) => a.name.localeCompare(b.name)).map(({ name }) => [name, name]), first))), example('density', { 'heft-dry': '450', 'heft-wet': '350', 'heft-hard': '' })],
			answer() {
				const dry = given('heft-dry'), wet = given('heft-wet');
				if (dry === null || wet === null) return problem('Hang the piece from the scale on a thread, and weigh it dry. Then lower it into water so it’s covered but not touching the bottom, and weigh it again.');
				if (!(dry > 0) || !(wet > 0)) return problem('Both have to be numbers above zero.');
				if (wet >= dry) return problem('It should weigh less in water. Check that they aren’t swapped.');
				const density = Formulas.heft(dry, wet), hard = typed('heft-hard'), near = density * 0.02, fits = HAND.filter(({ density: [from, to], hardness: [soft, most] }) => density >= from - near && density <= to + near && (!hard || (hard === 'soft' ? soft < 5.6 : most > 5.4))).sort((a, b) => b.common - a.common || Math.abs((a.density[0] + a.density[1]) / 2 - density) - Math.abs((b.density[0] + b.density[1]) / 2 - density)), [one, other] = [['heft-one', 'Quartz'], ['heft-other', 'Galena']].map(([id, first]) => handOf(typed(id, first)) ?? handOf(first)).map(one => ({ ...one, at: (one.density[0] + one.density[1]) / 2 })).sort((a, b) => a.at - b.at), out = [];
				out.push(result(`${density.toFixed(2)} g/cm³`, density < 1.5 ? 'That’s very light. Are there holes in it, or air bubbles on it?' : density < 2.5 ? 'Light for a rock. Salt, gypsum, clay, or something with holes in it.' : density < 2.9 ? 'Ordinary, for rock.' : density < 4 ? 'Heavy for a rock.' : 'Very heavy. There’s metal in it.'));
				const links = el('p');
				fits.slice(0, 14).forEach(({ name }, i) => links.append(...(i ? [', ', toMineral(name)] : [toMineral(name)])));
				out.push(el('h3', { textContent: 'If it’s one mineral' }), fits.length ? links : note('Nothing common is that dense by itself. It’s probably a mix.'));
				if (one.name !== other.name && other.at - one.at > 0.05) {
					const { volume, weight } = Formulas.mixed(density, one.at, other.at);
					out.push(el('h3', { textContent: `If it’s ${one.name.toLowerCase()} and ${other.name.toLowerCase()}` }), volume < -0.01 || volume > 1.01 ? note(`It can’t be only those two: they’re ${one.at.toFixed(2)} and ${other.at.toFixed(2)}.`) : table(['', 'By volume', 'By weight'], [[other.name, percent(100 * Math.max(0, volume)), percent(100 * Math.max(0, weight))], [one.name, percent(100 * Math.min(1, 1 - volume)), percent(100 * Math.min(1, 1 - weight))]]));
				} else out.push(note('Those two are too close in weight to tell apart this way.'));
				out.push(note('It’s only as good as your scale. For a small piece, being off by 1 g in water changes a lot. Don’t put salts or crumbly rock in water.'));
				return out;
			} },

		together: { name: 'Mineral assemblages', about: 'Tap the minerals you’re sure of. It says what doesn’t belong, and what kind of rock it looks like.', fields: () => [el('div', { className: 'choices', role: 'group', ariaLabel: 'Minerals in the rock' }, ...SEEN.map(name => el('label', {}, el('input', { type: 'checkbox', name: 'seen', value: name, checked: data.seen.includes(name), onchange() { data.seen = SEEN.filter(one => one === name ? this.checked : data.seen.includes(one)); keep(); showAnswer(); } }), el('span', { textContent: name === 'Feldspar' ? 'K-feldspar' : name })))), row(el('button', { type: 'button', className: 'example', textContent: 'Fill in an example', onclick() { data.seen = ['Quartz', 'Muscovite', 'Biotite', 'Garnet', 'Staurolite']; keep(); showTool('together'); } }), el('button', { type: 'button', textContent: 'Clear', onclick() { data.seen = []; keep(); showTool('together'); } }))],
			answer() {
				const seen = data.seen, has = name => seen.includes(name);
				if (seen.length < 2) return problem('Tap at least two minerals.');
				const clashes = CLASHES.filter(([one, other]) => has(one) && has(other)), groups = GROUPS.filter(([all, any]) => all.every(has) && (!any.length || any.some(has))).sort((a, b) => b[0].length - a[0].length || b[1].filter(has).length - a[1].filter(has).length), listed = names => names.map((name, i) => i ? name.toLowerCase() : name).join(' with ');
				// One more mineral from finishing a group
				const nearly = groups.length ? [] : GROUPS.map(([all, any, name]) => ({ name, some: all.some(has), missing: [...all.filter(one => !has(one)), ...(any.length && !any.some(has) ? [any.slice(0, 3).join(' or ').toLowerCase()] : [])] })).filter(({ some, missing }) => some && missing.length === 1).slice(0, 3);
				return [result(clashes.length ? (clashes.length === 1 ? 'Two of those don’t belong together' : `${clashes.length} pairs don’t belong together`) : groups.length ? groups[0][2] : 'Nothing wrong with that', clashes.length ? 'Check that you’ve named them right. If you have, one came later.' : groups.length ? groups[0][3] : 'They can all live together, but they don’t point to one kind of rock.'),
					...clashes.map(([one, other, why]) => el('div', { className: 'found-item' }, el('h3', { textContent: listed([one, other]) }), el('p', { textContent: why }))),
					...(clashes.length ? groups : groups.slice(1)).map(([, , name, why]) => el('div', { className: 'found-item' }, el('h3', { textContent: `${clashes.length ? 'Looks like' : 'Also'}: ${name.charAt(0).toLowerCase()}${name.slice(1)}` }), el('p', { textContent: why }))),
					...(nearly.length ? [el('h3', { textContent: 'Worth looking for' }), el('ul', {}, ...nearly.map(({ name, missing }) => el('li', { textContent: `${missing[0].charAt(0).toUpperCase()}${missing[0].slice(1)}, which would make it: ${name.charAt(0).toLowerCase()}${name.slice(1)}` })))] : []), note('These are common groups, not rules. How much of each there is matters, and so does the texture. For naming a rock by its amounts, use the Rock Classifier.')];
			} },
		coordination: { name: 'Coordination and substitution', about: 'How many oxygens an ion fits, and what it can replace.', fields: () => [pair(select('ion-one', 'Ion', IONS, 'Mg'), select('ion-other', 'Compare with', IONS, 'Fe')), box('ion-radius', 'Or your own radius, Å', 'Optional')],
			answer() {
				const one = Facts.ion(typed('ion-one', 'Mg')) ?? Facts.IONS[0], other = Facts.ion(typed('ion-other', 'Fe')) ?? Facts.IONS[1], own = given('ion-radius');
				if (own !== null && !isIn(own, 0.05, 3)) return problem('A radius is in ångströms: 0.72 for magnesium.');
				const radius = own ?? one.radius, ratio = radius / Sums.OXYGEN, { count, shape } = Sums.neighbours(ratio), off = Sums.mismatch(one.radius, other.radius), apart = Math.abs(one.charge - other.charge);
				return [result(`${count} oxygens, as ${shape}`, `${say(radius)} / 1.36 is a ratio of ${ratio.toFixed(2)}.`, own === null && count !== one.around ? `In real minerals, ${one.name.toLowerCase()} usually has ${one.around}. The rule treats ions as hard balls, so it’s only a guide.` : ''),
					...(own === null ? [el('h3', { textContent: `${one.name} against ${other.name.toLowerCase()}` }), table(['', one.name, other.name], [['Charge', `${one.charge}+`, `${other.charge}+`], ['Radius, Å', String(one.radius), String(other.radius)], ['Usual neighbours', String(one.around), String(other.around)], ['Where it sits', one.where, other.where]]), one === other ? note('Pick two different ones to compare them.') : el('p', { textContent: one.around !== other.around ? 'These usually have different numbers of neighbours, so they prefer different positions. The radii can’t be compared directly.' : `They differ by ${whole(off)}% in size and ${apart} in charge. ${off > 30 || apart > 1 ? 'That’s too much for more than a trace.' : off <= 15 ? apart ? 'They could swap, if another swap balances the charge.' : 'They should swap freely.' : 'They could swap partly, and more when hot.'}` })] : []), note('Under about 15% in size and one in charge is the usual rule (Goldschmidt’s). Radii are Shannon’s, for the usual number of neighbours.')];
			} },

		clay: { name: 'Clay identification', about: 'From the first X-ray peak in air, with glycol and after baking.', fields: () => [trio(box('clay-air', 'In air, Å', '14.5'), box('clay-glycol', 'With glycol, Å', '17'), box('clay-baked', 'After 550°C, Å', '10')), note('Type 0 if the peak disappears. Leave out any run you don’t have.'), example('clay', { 'clay-air': '14.6', 'clay-glycol': '16.9', 'clay-baked': '9.9' })],
			answer() {
				const ids = ['clay-air', 'clay-glycol', 'clay-baked'], seen = ids.map(given);
				if (seen[0] === null) return problem('Type at least the spacing in air. From an angle, use the X-ray lines tool to get it.');
				if (broken(ids)) return problem(UNREAD);
				if (seen.some(value => value !== null && value !== 0 && !isIn(value, 6, 35))) return problem('First clay peaks are between about 7 and 18 Å.');
				const all = Sums.clay(seen, Structures.SHEETS).map(({ id, off }) => ({ ...Structures.SHEETS[id], off })), [best] = all, close = all.filter(({ off }) => off < Math.max(0.8, best.off + 0.45)), tell = ({ spacing: [air, glycol, baked] }) => [air, glycol, baked || 'gone'].map(String);
				if (best.off > 2.5) return [result('No simple match', 'It may be a mixed-layer clay, such as illite with smectite, or more than one clay.'), table(['', 'Air', 'Glycol', '550°C'], all.map(one => [one.name, ...tell(one)]))];
				return [result(close.map(({ name }) => name).join(' or '), close.length > 1 ? 'These can’t be told apart from what you typed. Add the other runs, or look at the higher-order peaks.' : best.words.replace(/<\/?b>/g, '')), el('h3', { textContent: 'How each behaves, in Å' }), table(['', 'Air', 'Glycol', '550°C'], all.slice(0, 5).map(one => [one.name, ...tell(one)])), note('Spacings follow the U.S. Geological Survey’s clay chart. A peak between two values usually means layers of both.')];
			} },

		zone: { name: 'Zone axis', about: 'The direction two faces share, and whether another face belongs.', fields: () => [pair(box('zone-one', 'First face', '1 1 0', 'text'), box('zone-other', 'Second face', '0 0 1', 'text')), box('zone-third', 'Is this one in it?', 'Optional', 'text'), select('zone-cell', 'Draw it for', [['cube', 'A cubic crystal'], ...['Quartz', 'Calcite', 'Zircon', 'Olivine', 'Barite', 'Gypsum', 'Diopside', 'Microcline'].map(name => [name, name])], 'cube'), example('zone', { 'zone-one': '1 0 0', 'zone-other': '1 1 1', 'zone-third': '2 1 1', 'zone-cell': 'cube' })],
			answer() {
				const readFace = id => { const text = typed(id).trim().replace(/−/g, '-'); if (!text) return null; const found = /[\s,]/.test(text) ? text.match(/-?\d+/g) ?? [] : text.match(/-?\d/g) ?? [], list = found.map(Number), index = list.length === 4 ? [list[0], list[1], list[3]] : list; return index.length === 3 && index.some(Boolean) && index.every(value => Math.abs(value) < 30) ? index : 'bad'; };
				const [one, other, third] = ['zone-one', 'zone-other', 'zone-third'].map(readFace), write = index => `(${Structures.indexed(index)})`;
				if ([one, other, third].includes('bad')) return problem('Type a face as three whole numbers, like 1 1 0 or 1 -1 0.');
				if (!one || !other) return problem('Type two faces.');
				const along = Sums.zone(one, other);
				if (!along) return problem('Those two are parallel, so they don’t meet in an edge.');
				const name = typed('zone-cell', 'cube'), cell = name === 'cube' ? [1, 1, 1, 90, 90, 90] : POWDERS.find(one => one.name === name).cell, faces = [one, other, ...(third ? [third] : [])], angle = Crystals.angle(cell, one, other), isIn3 = third && Sums.isInZone(third, along);
				return [result(`[${Structures.indexed(along)}]`, `${write(one)} and ${write(other)} meet along this direction, with ${angle.toFixed(1)}° between the lines square to them.`, third ? isIn3 ? `${write(third)} is in the same zone.` : `${write(third)} isn’t in this zone.` : ''),
					figure({ stereo: { cell, circle: along, faces: faces.map(index => ({ index: Crystals.facing(cell, index)[2] < -1e-9 ? index.map(value => -value) : index, picked: Sums.isInZone(index, along) })) } }), note('It’s a stereogram, seen down c. Faces pointing down are shown as the one opposite. Every face in the zone falls on the arc.')];
			} },

		mode: { name: 'Mineral percentages to grade', about: 'From percent by volume, the density, percent by weight, and metal grade.', fields: () => [pasteBox('mode-rows', 'Mineral and percent by volume on each line', 'Chalcopyrite 3\nPyrite 8\nQuartz 89', 7), note('It knows about 120 minerals. For any other, add its density: Mymineral 5 3.4.'), example('mode', { 'mode-rows': 'Chalcopyrite 3\nPyrite 8\nSphalerite 2\nChlorite 27\nQuartz 60' })],
			answer() {
				const lines = String(typed('mode-rows')).split('\n').filter(line => /\S/.test(line)), rows = lines.map(line => { const [, name, percent, own] = line.trim().match(/^([A-Za-zä\- ]+?)[\s:,]+([\d.]+)\s*%?(?:[\s,]+([\d.]+))?$/) ?? [], found = name && HAND.find(one => one.name.toLowerCase() === name.trim().toLowerCase().replace(/^k-?feldspar$/, 'feldspar')), ore = name && Facts.ORES.find(one => one.name.toLowerCase() === name.trim().toLowerCase()); return { line, name: found?.name ?? name, volume: Number(percent), density: own ? Number(own) : ore?.density ?? (found ? (found.density[0] + found.density[1]) / 2 : NaN), ore }; });
				if (!lines.length) return problem('Paste the minerals and their percent by volume, or fill in the example.');
				const bad = rows.find(({ name, volume, density }) => !name || !(volume >= 0) || !(density > 0));
				if (bad) return problem(`Couldn’t use “${bad.line.trim().slice(0, 40)}”. Type a mineral, then its percent. If it’s unusual, add its density.`);
				const total = rows.reduce((sum, { volume }) => sum + volume, 0);
				if (!(total > 0)) return problem('Those add up to nothing.');
				if (total > 105) return problem(`Those add up to ${say(total)}%. Percent by volume should come to 100.`);
				const { density, weights } = Sums.rock(rows), metals = {};
				rows.forEach(({ ore }, i) => { if (ore && !['S', 'Fe'].includes(ore.metal)) metals[ore.metal] = (metals[ore.metal] ?? 0) + weights[i] * ore.share; });
				const sulphur = rows.reduce((sum, { ore }, i) => sum + (ore ? weights[i] * ore.sulphur : 0), 0), CALLED = { Cu: 'copper', Zn: 'zinc', Pb: 'lead', Ni: 'nickel', Mo: 'molybdenum', U: 'uranium', W: 'tungsten', Li: 'lithium' };
				return [result(Object.keys(metals).length ? Object.entries(metals).map(([metal, share]) => `${say(share)}% ${CALLED[metal]}`).join(', ') : `Density ${density.toFixed(2)}`, `Density: ${density.toFixed(2)} g/cm³.${sulphur > 0.01 ? ` Sulphur: ${say(sulphur)}%.` : ''}`, Math.abs(total - 100) > 1 ? `They add up to ${say(total)}%, so it’s been scaled to 100.` : ''), table(['Mineral', 'By volume', 'By weight', 'Density'], rows.map(({ name, volume, density }, i) => [name, percent(100 * volume / total), percent(weights[i]), density.toFixed(2)])), note('Grades assume pure minerals and no holes in the rock. By eye, sulphide is easy to overestimate, so compare it with assays.')];
			} },

		assay: { name: 'Assays to minerals', about: 'How much of each sulphide an assay would need.', fields: () => [trio(box('assay-cu', 'Cu, %', '1.2'), box('assay-zn', 'Zn, %', '0'), box('assay-pb', 'Pb, %', '0')), pair(box('assay-ni', 'Ni, %', '0'), box('assay-s', 'S, %', 'Optional')), pair(select('assay-copper', 'Copper is in', ['Chalcopyrite', 'Bornite', 'Chalcocite'].map(name => [name, name]), 'Chalcopyrite'), select('assay-rest', 'Leftover sulphur is in', ['Pyrite', 'Pyrrhotite'].map(name => [name, name]), 'Pyrite')), example('assay', { 'assay-cu': '1.8', 'assay-zn': '4.2', 'assay-pb': '0.3', 'assay-ni': '', 'assay-s': '16', 'assay-copper': 'Chalcopyrite', 'assay-rest': 'Pyrite' })],
			answer() {
				const ids = ['assay-cu', 'assay-zn', 'assay-pb', 'assay-ni', 'assay-s'], values = ids.map(given);
				if (values.every(value => value === null)) return problem('Type at least one assay.');
				if (broken(ids)) return problem(UNREAD);
				if (values.some(value => value !== null && !isIn(value, 0, 100))) return problem('Assays here are in percent, from 0 to 100. 10,000 ppm is 1%.');
				const [Cu, Zn, Pb, Ni, S] = values, use = name => { const { metal, share, sulphur } = Facts.ore(name); return { metal, mineral: name, share, sulphur }; }, { found, left } = Sums.sulphides({ Cu, Zn, Pb, Ni, S }, [typed('assay-copper', 'Chalcopyrite'), 'Sphalerite', 'Galena', 'Pentlandite'].map(use), { mineral: typed('assay-rest', 'Pyrite'), sulphur: Facts.ore(typed('assay-rest', 'Pyrite')).sulphur }), total = found.reduce((sum, { percent }) => sum + percent, 0);
				if (!found.length) return problem('There’s no metal in there to turn into minerals.');
				if (total > 101) return problem(`That would need ${say(total)}% sulphide. Check the assays, or pick a richer copper mineral.`);
				return [result(`${say(total)}% sulphide, by weight`, left !== null && left < -0.05 ? `There isn’t enough sulphur: it’s ${say(-left)}% short. Some of the metal must be in oxides, carbonates or silicates.` : ''), table(['Mineral', 'By weight'], found.map(({ mineral, percent }) => [mineral, `${say(percent)}%`])), note(`Each metal is put in one mineral, at its pure composition.${left === null ? ' Add sulphur to see how much pyrite or pyrrhotite is left.' : ''} Iron in sphalerite, nickel in pyrrhotite and barite’s sulphur would all change it. Compare it with what you logged.`)];
			} },

		count: { name: 'Point counting', about: 'Percentages from counts, with how far off each could be.', fields: () => [pasteBox('count-rows', 'Mineral and points on each line', 'Quartz 142\nPlagioclase 98\nBiotite 31', 7), example('count', { 'count-rows': 'Quartz 131\nPlagioclase 152\nK-feldspar 88\nBiotite 24\nMagnetite 5' })],
			answer() {
				const lines = String(typed('count-rows')).split('\n').filter(line => /\S/.test(line)), rows = lines.map(line => { const [, name, count] = line.trim().match(/^(.*?)[\s:,]+(\d+)$/) ?? []; return { line, name, count: Number(count) }; }), bad = rows.find(({ name }) => !name);
				if (!lines.length) return problem('Paste each mineral and how many points landed on it, or fill in the example.');
				if (bad) return problem(`Couldn’t read “${bad.line.trim().slice(0, 40)}”. Type a name, then a whole number.`);
				const total = rows.reduce((sum, { count }) => sum + count, 0);
				if (!total) return problem('Those add up to nothing.');
				const made = rows.map(({ name, count }) => ({ name, count, share: 100 * count / total, off: Sums.countError(100 * count / total, total) })), rare = made.filter(({ count }) => count && count < 10);
				return [result(`${total.toLocaleString('en-CA')} points`, total < 300 ? 'That’s on the low side. 300 to 500 is usual.' : 'That’s enough for the main minerals.'), table(['Mineral', 'Percent', 'Likely range'], made.map(({ name, share, off }) => [name, percent(share), `${Math.max(0, share - off).toFixed(1)} to ${Math.min(100, share + off).toFixed(1)}%`])), figure({ rows: { unit: '%', rows: made.slice(0, 10).map(({ name, share }) => ({ name, value: share })) } }), note(`The range holds 19 times in 20, for this slide.${rare.length ? ` With under 10 points, ${rare.map(({ name }) => name.toLowerCase()).join(' and ')} is too rare for it to mean much.` : ''} It doesn’t cover how well one slide represents the rock.`)];
			} },

		quantify: { name: 'Percent from X-ray peaks', about: 'A rough mix from main peak heights and reference intensity ratios.', fields: () => [pasteBox('quantify-rows', 'Mineral and main peak height on each line', 'Quartz 5200\nCalcite 1800\nDolomite 900', 6), note(`It has typical ratios for ${Object.keys(Facts.RATIOS).join(', ').toLowerCase()}. For others, add your own: Albite 700 2.1.`), example('quantify', { 'quantify-rows': 'Quartz 5200\nCalcite 1800\nDolomite 900\nAlbite 640 2.1' })],
			answer() {
				const lines = String(typed('quantify-rows')).split('\n').filter(line => /\S/.test(line)), rows = lines.map(line => { const [, name, height, own] = line.trim().match(/^([A-Za-z\- ]+?)[\s:,]+([\d.]+)(?:\s+([\d.]+))?$/) ?? [], known = Object.keys(Facts.RATIOS).find(one => one.toLowerCase() === name?.trim().toLowerCase()); return { line, name: known ?? name, height: Number(height), ratio: own ? Number(own) : Facts.RATIOS[known], isOwn: Boolean(own) }; });
				if (!lines.length) return problem('Paste each mineral and the height of its strongest peak, or fill in the example.');
				const bad = rows.find(({ name, height }) => !name || !(height > 0)), unknown = rows.find(({ ratio }) => !(ratio > 0));
				if (bad) return problem(`Couldn’t read “${bad.line.trim().slice(0, 40)}”. Type a mineral, then a height above zero.`);
				if (unknown) return problem(`There’s no ratio here for ${unknown.name.toLowerCase()}. Add its I/Ic after the height.`);
				const shares = Sums.byPeaks(rows), top = shares.indexOf(Math.max(...shares));
				return [result(`About ${whole(shares[top])}% ${rows[top].name.toLowerCase()}`, 'By weight, if these are the only minerals there.'), table(['Mineral', 'Height', 'Ratio', 'By weight'], rows.map(({ name, height, ratio }, i) => [name, say(height), String(ratio), percent(shares[i])])), note('Expect to be off by a tenth to a fifth of each value, or far more for mica and clay, whose flakes lie flat. Glass and anything you leave out makes everything else too high. For numbers that matter, ask for Rietveld refinement.')];
			} },

		swir: { name: 'Infrared features', about: 'Names clays, micas and carbonates from where a spectrum dips.', fields: () => [pasteBox('swir-rows', 'Dips in nm, deepest first if you can', '2207 2165 1413 1398', 3), note('Or pick one to see what it looks like.'), select('swir-which', 'Mineral', [['', 'None'], ...Facts.SWIR.map(({ name }) => [name, name])], ''), example('swir', { 'swir-rows': '2342 2252 2000', 'swir-which': '' })],
			answer() {
				const seen = (String(typed('swir-rows')).match(/\d+(\.\d+)?/g) ?? []).map(Number), picked = Facts.SWIR.find(({ name }) => name === typed('swir-which')), draw = ({ name, lines }) => figure({ graph: { label: `${name} in the shortwave infrared`, tall: 220, x: { from: 1300, to: 2500, name: 'Wavelength, nm', ticks: [1400, 1700, 2000, 2200, 2400] }, y: { from: 0, to: 1, name: 'Reflectance', ticks: [] }, lines: [{ points: Array.from({ length: 401 }, (_, i) => { const x = 1300 + i * 3; return [x, 0.85 * (1 - lines.reduce((sum, [middle, deep, wide]) => sum + deep * Math.exp(-0.5 * ((x - middle) / wide) ** 2), 0))]; }) }], marks: seen.length && !picked ? seen.slice(0, 5).filter(value => isIn(value, 1300, 2500)).map(x => ({ x })) : [] } });
				const card = one => [el('h3', { textContent: one.name }), draw(one), facts([['Features', `${one.tell}.`], ['Suggests', `${one.means}.`]])];
				if (picked) return card(picked);
				if (!seen.length) return problem('Type the wavelengths of the dips, or pick a mineral.');
				if (seen.some(value => !isIn(value, 1300, 2500))) return problem('Shortwave infrared runs from 1,300 to 2,500 nm.');
				// Every feature seen should be explained, and the mineral's deepest should be there
				const all = Facts.SWIR.map(one => { const near = ([at, , wide]) => seen.some(value => Math.abs(value - at) <= Math.max(6, wide * 0.6)), deep = one.lines.reduce((sum, [, depth]) => sum + depth, 0), found = one.lines.filter(near).reduce((sum, [, depth]) => sum + depth, 0) / deep, explained = seen.filter(value => one.lines.some(([at, , wide]) => Math.abs(value - at) <= Math.max(6, wide * 0.6))).length / seen.length; return { one, score: 0.5 * found + 0.5 * explained, explained }; }).sort((a, b) => b.score - a.score), [best] = all, close = all.filter(({ score }) => score > 0.45 && score > best.score - 0.12);
				if (best.score < 0.45) return problem('Nothing here fits those. Check the wavelengths, or it may be a mixture.');
				return [result(close.length > 1 ? `${close[0].one.name}, or ${close.slice(1, 3).map(({ one }) => one.name.toLowerCase()).join(' or ')}` : best.one.name, best.explained < 1 ? 'It doesn’t explain every dip, so there may be a second mineral.' : ''), ...card(best.one), ...close.slice(1, 3).map(({ one }) => el('p', {}, el('b', { textContent: `${one.name}: ` }), `${one.tell.charAt(0).toLowerCase()}${one.tell.slice(1)}.`)), note('The curve is a simple sketch from typical positions. Real spectra vary with composition and mixing. Quartz, feldspar and sulphide don’t show at all.')];
			} },

		thermometer: { name: 'Thermometers and barometers', about: 'Temperature or pressure from a mineral’s composition.', fields: () => { const which = typed('thermo-which', 'zircon'); return [select('thermo-which', 'Method', [['zircon', 'Titanium in zircon'], ['biotite', 'Titanium in biotite'], ['garnet', 'Garnet and biotite'], ['hornblende', 'Aluminium in hornblende']], 'zircon', () => showTool('thermometer')), ...{ zircon: () => [box('thermo-ppm', 'Titanium, ppm', '10'), pair(box('thermo-silica', 'Silica activity', '1'), box('thermo-titania', 'Titania activity', '1')), note('Use 1 with quartz, and 1 with rutile. Without rutile, titania is usually 0.3 to 0.8.'), example('thermometer', { 'thermo-ppm': '8.5', 'thermo-silica': '1', 'thermo-titania': '0.6' })], biotite: () => [pair(box('thermo-ti', 'Ti atoms, for 22 oxygens', '0.3'), box('thermo-mg', 'Mg / (Mg + Fe)', '0.5')), example('thermometer', { 'thermo-ti': '0.28', 'thermo-mg': '0.45' })], garnet: () => [pair(box('thermo-gmg', 'Garnet Mg', '0.4'), box('thermo-gfe', 'Garnet Fe', '2.3')), pair(box('thermo-bmg', 'Biotite Mg', '1.2'), box('thermo-bfe', 'Biotite Fe', '1.2')), box('thermo-bar', 'Pressure, kbar', '5'), note('In atoms, or moles. Not percent by weight.'), example('thermometer', { 'thermo-gmg': '0.42', 'thermo-gfe': '2.21', 'thermo-bmg': '1.21', 'thermo-bfe': '1.24', 'thermo-bar': '5' })], hornblende: () => [box('thermo-al', 'All Al atoms, for 23 oxygens', '1.5'), example('thermometer', { 'thermo-al': '1.62' })] }[which]()]; },
			answer() {
				const which = typed('thermo-which', 'zircon'), near = value => whole(value / 5) * 5;
				if (which === 'zircon') {
					const ids = ['thermo-ppm', 'thermo-silica', 'thermo-titania'], ppm = given('thermo-ppm'), silica = or('thermo-silica', 1), titania = or('thermo-titania', 1);
					if (ppm === null) return problem('Type the titanium in ppm.');
					if (broken(ids)) return problem(UNREAD);
					if (!isIn(ppm, 0.1, 1000)) return problem('Zircon usually has 1 to 100 ppm titanium.');
					if (!(silica > 0) || !(titania > 0) || silica > 1.2 || titania > 1.2) return problem('Activities run from just above 0 to 1.');
					return [result(`About ${near(Sums.zircon(ppm, silica, titania))}°C`, `With titania at 0.5, it would be ${near(Sums.zircon(ppm, silica, 0.5))}°C, and at 1, ${near(Sums.zircon(ppm, silica, 1))}°C.`), note('Ferry and Watson (2007). It’s when the zircon grew, which can be well below the magma’s hottest. Cracks and inclusions add titanium, so throw out odd high values. Calibrated at 10 kilobars, and a few tens of degrees off at low pressure.')];
				}
				if (which === 'biotite') {
					const ti = given('thermo-ti'), mg = given('thermo-mg');
					if (ti === null || mg === null) return problem('Type both.');
					if (broken(['thermo-ti', 'thermo-mg'])) return problem(UNREAD);
					if (!(ti > 0) || ti > 1.5) return problem('Titanium is usually 0.04 to 0.6 atoms, for 22 oxygens. If yours is for 11, double it.');
					if (!isIn(mg, 0, 1)) return problem('Mg / (Mg + Fe) runs from 0 to 1.');
					const heat = Sums.biotite(ti, mg), isInside = isIn(ti, 0.04, 0.6) && isIn(mg, 0.275, 1) && heat && isIn(heat, 480, 800);
					return heat ? [result(`About ${near(heat)}°C`, isInside ? '' : 'That’s outside the range it was made for, so don’t rely on it.'), note('Henry and others (2005), for mudstones with ilmenite or rutile, quartz and graphite, at 4 to 6 kilobars. It covers 480 to 800°C.')] : problem('That’s too little titanium for this method.');
				}
				if (which === 'garnet') {
					const ids = ['thermo-gmg', 'thermo-gfe', 'thermo-bmg', 'thermo-bfe'], [gmg, gfe, bmg, bfe] = ids.map(given), press = or('thermo-bar', 5);
					if (ids.some(id => given(id) === null)) return problem('It needs magnesium and iron from both minerals.');
					if (broken([...ids, 'thermo-bar'])) return problem(UNREAD);
					if (ids.some(id => !(given(id) > 0)) || press < 0 || press > 40) return problem('These have to be above zero, with pressure up to 40 kilobars.');
					const spread = gmg / gfe / (bmg / bfe), heat = Sums.garnetBiotite(gmg / gfe, bmg / bfe, press);
					if (!(heat > 100 && heat < 1500)) return problem('Those don’t give a sensible temperature. In real pairs, garnet has much less magnesium for its iron than biotite does.');
					return [result(`About ${near(heat)}°C`, `KD is ${say(spread)}. Each extra kilobar adds about ${say(Sums.garnetBiotite(gmg / gfe, bmg / bfe, press + 1) - heat)}°.`, isIn(heat, 500, 850) ? '' : 'That’s outside the 550 to 800°C of the experiments.'), note('Ferry and Spear (1978). It ignores calcium and manganese in the garnet, which should be low, and assumes all the iron is ferrous. It’s easily reset on cooling, so treat it as a minimum in hot rock.')];
				}
				const al = given('thermo-al');
				if (al === null) return problem('Type the total aluminium.');
				if (!isIn(al, 0, 4)) return problem('Total aluminium in hornblende is usually 0.5 to 3 atoms.');
				const press = Sums.hornblende(al);
				return [result(`About ${press.toFixed(1)} kilobars`, `That’s about ${whole(Optics.depthOf(press))} km down.`, Sums.hornblendeOld(al) > 0 ? `The older straight-line version gives ${Sums.hornblendeOld(al).toFixed(1)}.` : ''), note('Mutch and others (2016), and Schmidt (1992). Only for granite with hornblende, biotite, plagioclase, quartz, K-feldspar, titanite or ilmenite, magnetite and apatite. Use the rims.')];
			} },

		dose: { name: 'Radiation damage in zircon', about: 'Alpha decays since it formed, and what they’ve done to it.', fields: () => [trio(box('dose-u', 'U, ppm', '500'), box('dose-th', 'Th, ppm', '250'), box('dose-age', 'Age, Ma', '1,830')), example('dose', { 'dose-u': '850', 'dose-th': '420', 'dose-age': '1,830' })],
			answer() {
				const u = given('dose-u'), age = given('dose-age'), th = or('dose-th');
				if (u === null || age === null) return problem('Type the uranium and the age.');
				if (broken(['dose-u', 'dose-th', 'dose-age'])) return problem(UNREAD);
				if (u < 0 || th < 0 || !(u + th > 0) || !(age > 0) || age > 4600) return problem('Amounts can’t be below zero, and ages run up to 4,600 million years.');
				if (u > 200000 || th > 200000) return problem('These are in ppm.');
				const alphas = Sums.dose(u, th, age), stage = Sums.damage(alphas);
				return [result(['', 'Mostly intact', 'Partly damaged', 'Metamict'][stage], `${say(alphas / 1e18)} × 10¹⁸ alpha decays in each gram.`, ['', 'Good for dating, as far as damage goes.', 'Expect some lead loss. Ask for chemical abrasion, or date the clearest parts.', 'The structure is gone. Dates are likely to be unreliable.'][stage]), figure({ rows: { most: Math.max(10, alphas / 1e18), rows: [{ name: 'This zircon', value: alphas / 1e18, note: say(alphas / 1e18), look: 'fill-second' }, { name: 'Damage becomes serious', value: 3, note: '3', look: 'fill-soft' }, { name: 'Structure gone', value: 8, note: '8', look: 'fill-soft' }] } }), note('The stages are from Murakami and others (1991). Heat heals damage, so a zircon that’s been warm has less than this.')];
			} },

		indicator: { name: 'Mantle garnet classes', about: 'Sorts garnets from till or kimberlite, G0 to G12.', fields: () => [trio(box('garnet-cr', 'Cr₂O₃, %', '7.2'), box('garnet-ca', 'CaO, %', '4.1'), box('garnet-mg', 'MgO, %', '21')), trio(box('garnet-fe', 'FeO, %', '7.5'), box('garnet-ti', 'TiO₂, %', '0.1'), box('garnet-mn', 'MnO, %', 'Optional')), box('garnet-na', 'Na₂O, %', 'Optional'), example('indicator', { 'garnet-cr': '8.4', 'garnet-ca': '3.9', 'garnet-mg': '21.8', 'garnet-fe': '7.1', 'garnet-ti': '0.08', 'garnet-mn': '0.34', 'garnet-na': '0.03' })],
			answer() {
				const ids = ['garnet-cr', 'garnet-ca', 'garnet-mg', 'garnet-fe', 'garnet-ti', 'garnet-mn', 'garnet-na'], values = ids.map(given);
				if (values.every(value => value === null)) return problem('Type a microprobe analysis, or fill in the example.');
				if (broken(ids)) return problem(UNREAD);
				if (values.slice(0, 4).some(value => value === null)) return problem('It needs at least Cr₂O₃, CaO, MgO and FeO.');
				if (values.some(value => value !== null && !isIn(value, 0, 45)) || !(values[2] > 0) || !(values[3] > 0)) return problem('These are oxides in percent, and MgO and FeO have to be above zero.');
				const [Cr2O3, CaO, MgO, FeO, TiO2, MnO, Na2O] = values.map(value => value ?? 0), { kind, isDiamond, magnesium, intercept } = Sums.garnet({ Cr2O3, CaO, MgO, FeO, TiO2, MnO, Na2O }), [name, words] = Facts.GARNETS[kind];
				return [result(`${kind}${isDiamond ? 'D' : ''}: ${name.toLowerCase()}`, `${words}.`, isDiamond ? 'The D means its depth or chemistry fits the diamond stability field.' : ''), figure({ graph: { label: 'Calcium against chromium', x: { from: 0, to: Math.max(14, Cr2O3 * 1.1), name: 'Cr₂O₃, %' }, y: { from: 0, to: Math.max(9, CaO * 1.1), name: 'CaO, %' }, areas: [{ points: [[1, 0], [1, 3.625], [14, 6.875], [14, 0]] }], dots: [{ x: Cr2O3, y: CaO, look: 'fill-second', name: kind }] } }), table(null, [['Mg / (Mg + Fe)', `${magnesium.toFixed(1)}%`], ['Calcium intercept', `${intercept.toFixed(2)}%`], ['TiO₂ limit for this magnesium', `${(2.13 - 0.021 * magnesium).toFixed(2)}%`]]), note(`Grütter and others (2004).${values[4] === null ? ' You left out titanium, which can move a grain to G1 or G11.' : ''}${['G3', 'G4', 'G5'].includes(kind) ? ' This class overlaps with garnet from the crust, so look at what else is in the sample.' : ''} The shaded part is where G10 plots. One grain means little: look at the whole population.`)];
			} },

		methods: { name: 'Choosing a method', about: 'What each lab or field method sees, misses and suits.', fields: () => [select('methods-which', 'Method', Facts.METHODS.map(({ id, name }) => [id, name]))],
			answer() { const { name, sees, misses, cost, when } = Facts.METHODS.find(({ id }) => id === typed('methods-which')) ?? Facts.METHODS[0]; return [el('h2', { textContent: name }), facts([['Sees', `${sees}.`], ['Misses', `${misses}.`], ['Best for', `${when}.`], ['Cost', `${cost}.`]]), note('Costs are only relative. Labs differ, so ask.')]; } },

		hazards: { name: 'Handling and hazards', about: 'Which minerals need care, and what to do.', fields: () => [],
			answer: () => [el('div', { className: 'candidates' }, ...Facts.HAZARDS.map(({ name, like, risk, care }) => el('div', { className: 'candidate' }, el('h3', { textContent: name }), el('p', { className: 'muted', textContent: `${like}.` }), el('p', { textContent: `${risk}.` }), el('p', {}, el('b', { textContent: 'What to do: ' }), `${care.charAt(0).toLowerCase()}${care.slice(1)}.`)))), note('Your site’s own rules come first.')] },

		cases: Places.tool({ el, box, result, problem, typed, select }),

		terms: { name: 'Glossary', about: 'Terms used in mineralogy, with a note on each.', fields: () => [box('terms-find', 'Look for', 'perthite, 2V, metamict…', 'search'), select('terms-group', 'Or pick a subject', [...Facts.GROUPS.map(name => [name, name]), ['all', 'All of them']])],
			answer() {
				const find = String(typed('terms-find')).trim().toLowerCase(), group = typed('terms-group') || Facts.GROUPS[0], has = one => one.name.toLowerCase().includes(find), all = Facts.TERMS.filter(one => find ? `${one.name} ${one.means} ${one.note}`.toLowerCase().includes(find) : group === 'all' || one.group === group).sort((a, b) => (find ? has(b) - has(a) : 0) || a.name.localeCompare(b.name));
				if (!all.length) return problem('No term here matches that. Try part of it, or pick a subject.');
				return [el('div', { className: 'candidates' }, ...all.map(({ name, means, note: more }) => el('div', { className: 'candidate' }, el('h3', { textContent: name }), el('p', { textContent: `${means}.` }), el('p', { className: 'muted', textContent: more }))))];
			} },
	};

	start(TOOLS);
})();
