(function () {
	const { CLASSES, POWDERS, written } = Structures;
	const { say } = Figures, { SLIDES, SEEN, CLASHES, GROUPS, HAND, handOf } = Minerals, whole = Math.round;

	// The lessons, the problems and the tabs are the shared part of every guide: learn.js
	const { el, data, keep, start, number, isIn, box, pasteBox, pills, result, problem, showTool, showAnswer } = Learn({ key: 'mineralogy-guide', more: { seen: [] } });

	// ── Pieces the tools share ───────────────────
	const figure = spec => { const [name] = Object.keys(spec); return el('figure', { className: 'figure', innerHTML: Figures[name](spec[name]) }); };
	const typed = (id, first = '') => data.typed[id] ?? first;
	const pair = (...boxes) => el('div', { className: 'pair' }, ...boxes);
	const note = textContent => el('p', { className: 'muted', textContent });
	const table = (heads, rows) => el('div', { className: 'table-wrap' }, el('table', {}, ...(heads ? [el('thead', {}, el('tr', {}, ...heads.map(textContent => el('th', { textContent }))))] : []), el('tbody', {}, ...rows.map(row => el('tr', {}, ...row.map(textContent => el('td', { textContent })))))));
	function select(id, name, options, first, changed = showAnswer) {
		const made = el('select', { id: `box-${id}`, onchange() { data.typed[id] = this.value; keep(); changed(); } }, ...options.map(([value, textContent]) => el('option', { value, textContent })));
		made.value = typed(id, first);
		return el('div', {}, el('label', { htmlFor: `box-${id}`, textContent: name }), made);
	}
	const example = (tool, values) => el('button', { type: 'button', className: 'example', textContent: 'Fill in an example', onclick() { Object.assign(data.typed, values); keep(); showTool(tool); } });
	const clear = (tool, ids) => el('button', { type: 'button', textContent: 'Clear', onclick() { for (const id of ids) delete data.typed[id]; keep(); showTool(tool); } });
	const row = (...buttons) => el('div', { className: 'row' }, ...buttons);
	const toMineral = (name, words = name) => el('a', { href: `/mineral-identifier/?mineral=${name.toLowerCase().replace(/ /g, '-')}`, textContent: words });
	const percent = value => `${value < 9.95 ? value.toFixed(1) : whole(value)}%`;

	// ── Naming a grain ───────────────────────────
	// What can be picked for each question, and whether a mineral fits: 2 yes, 1 maybe, 0 no
	const brightest = one => Optics.retardation(one.split[1]), dullest = one => Optics.retardation(one.split[0]);
	const LEVELS = [['black', 'Black, always', 0, 15], ['grey', 'Grey to white', 15, 275], ['yellow', 'Yellow to red', 275, 555], ['second', 'Bright: blue, green, pink', 555, 1150], ['third', 'Paler rounds of those', 1150, 2400], ['pearl', 'Pearly white', 2400, 99999]];
	const QUESTIONS = [
		{ id: 'colour', name: 'Plain colour', options: [['none', 'Clear'], ['brown', 'Brown'], ['green', 'Green'], ['yellow', 'Yellow'], ['blue', 'Blue or lilac'], ['pink', 'Pink'], ['black', 'Black']], fit: (one, value) => one.colour[0] === value ? 2 : one.colour.includes(value) ? 1.6 : 0, weight: 2 },
		{ id: 'relief', name: 'How much it stands out', options: [['low', 'Hardly'], ['fair', 'Some'], ['high', 'A lot'], ['very', 'Black outlines'], ['sunk', 'A lot, but it\u2019s lower than the glue']], fit: ({ n }, value) => { const order = ['low', 'fair', 'high', 'very'], kinds = n.map(Optics.relief), high = n[1] < 1.5; if (value === 'sunk') return high ? 2 : n[0] < 1.5 ? 1 : 0; if (high) return value === 'low' ? 0 : 1; const [from, to] = kinds.map(kind => Math.max(0, order.indexOf(kind))), at = order.indexOf(value); return at >= from && at <= to ? 2 : at === from - 1 || at === to + 1 ? 1 : 0; }, weight: 1.5 },
		{ id: 'crossed', name: 'Brightest colour, crossed', options: LEVELS.map(([value, name]) => [value, name]), fit(one, value) { const [, , from, to] = LEVELS.find(([id]) => id === value), most = brightest(one), least = dullest(one); if (value === 'black') return most < 15 ? 2 : least < 60 ? 1 : 0; if (most < 15) return 0; return most >= from && least < to ? (most < to ? 2 : 1.7) : most >= to ? (from > most / 5 ? 1.2 : 0.7) : most * 1.25 > from ? 1 : 0; }, weight: 2.5 },
		{ id: 'breaks', name: 'Cleavage', options: [['none', 'None'], ['cracks', 'Only curved cracks'], ['one', 'One'], ['square', 'Two, near 90\u00b0'], ['slanted', 'Two or more, slanted']], fit: (one, value) => one.breaks[0] === value ? 2 : one.breaks.includes(value) ? 1.6 : value === 'one' && one.breaks[0] !== 'none' && one.breaks[0] !== 'cracks' ? 1.4 : value === 'none' ? (one.breaks[0] === 'cracks' ? 1.5 : ['kfeldspar', 'plagioclase', 'microcline', 'kyanite', 'gypsum'].includes(one.id) ? 1.2 : 0.8) : 0, weight: 1.5 },
		{ id: 'dark', name: 'Goes dark', options: [['parallel', 'Along its length or cleavage'], ['inclined', 'At an angle to it'], ['wavy', 'In waves'], ['always', 'It\u2019s never lit']], fit: (one, value) => one.dark[0] === value ? 2 : one.dark.includes(value) ? 1.6 : value === 'wavy' && one.dark[0] !== 'always' ? 0.8 : 0, weight: 1.5 },
		{ id: 'twins', name: 'Twins', options: [['none', 'None seen'], ['stripes', 'Straight stripes'], ['tartan', 'Tartan'], ['simple', 'Two halves']], fit: (one, value) => one.twins[0] === value ? 2 : one.twins.includes(value) ? 1.6 : value === 'none' ? 1 : 0, weight: 1.5 },
		{ id: 'figure', name: 'Interference figure', options: [['u+', 'Uniaxial +'], ['u-', 'Uniaxial \u2212'], ['b+', 'Biaxial +'], ['b-', 'Biaxial \u2212']], fit: (one, value) => one.figure.includes(value) ? 2 : one.figure[0] === 'iso' ? 0 : value[0] === 'u' && one.figure[0][0] === 'b' && one.angle?.[0] < 12 && one.figure.some(sign => sign[1] === value[1]) ? 1.5 : 0, weight: 2 },
	];
	function rankSlides(picks) {
		return SLIDES.map(one => {
			let got = 0, most = 0;
			const wrong = [];
			for (const { id, name, options, fit, weight } of picks) { const picked = typed(`slide-${id}`), value = fit(one, picked); got += weight * value; most += weight * 2; if (value < 0.75) { got -= weight * 1.6; wrong.push(`${name.toLowerCase()}: ${options.find(([value]) => value === picked)[1].toLowerCase()}`); } }
			return { one, score: got / most, wrong };
		}).sort((a, b) => b.score - a.score || a.wrong.length - b.wrong.length);
	}
	const FIGURES = { iso: 'isotropic', 'u+': 'uniaxial +', 'u-': 'uniaxial \u2212', 'b+': 'biaxial +', 'b-': 'biaxial \u2212' };
	const span = ([from, to], places) => from === to ? from.toFixed(places) : `${from.toFixed(places)} to ${to.toFixed(places)}`;
	const facts = one => `Index ${span(one.n, 2)}. ${one.split[1] ? `Birefringence ${span(one.split, 3)}. ` : ''}${one.figure.map(sign => FIGURES[sign]).join(' or ').replace(/^./, letter => letter.toUpperCase())}${one.angle ? `, 2V ${one.angle[0] === one.angle[1] ? one.angle[0] : `${one.angle[0]} to ${one.angle[1]}`}\u00b0` : ''}.`;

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
		slide: { name: 'Name a grain', about: 'Tick what you see down the microscope, and it ranks the minerals. Skip what you\u2019re not sure of.', fields: () => [...[['colour', 'twins'], ['crossed'], ['relief'], ['breaks'], ['dark'], ['figure']].map(ids => { const [one, other] = ids.map(id => { const { name, options } = QUESTIONS.find(one => one.id === id); return select(`slide-${id}`, name, [['', 'Not sure'], ...options], ''); }); return other ? pair(one, other) : one; }), row(example('slide', { 'slide-colour': 'none', 'slide-relief': 'high', 'slide-crossed': 'second', 'slide-breaks': 'cracks', 'slide-dark': '', 'slide-twins': 'none', 'slide-figure': '' }), clear('slide', QUESTIONS.map(({ id }) => `slide-${id}`)))],
			answer() {
				const picks = QUESTIONS.filter(({ id }) => typed(`slide-${id}`));
				if (!picks.length) return problem('Start with the colour in plain light and the brightest colour when crossed. Those two do most of the work.');
				const all = rankSlides(picks), [best] = all, close = all.filter(({ score }, i) => i < 6 && score > 0.45 && score > best.score - 0.3), rest = QUESTIONS.filter(({ id }) => !typed(`slide-${id}`) && id !== 'figure');
				// What would split the front runners best: the question they answer most differently
				const next = close.length > 1 ? rest.map(({ name, options, fit }) => ({ name, split: options.reduce((sum, [value]) => { const fits = close.slice(0, 4).map(({ one }) => fit(one, value)); return sum + Math.max(...fits) - Math.min(...fits); }, 0) / options.length })).sort((a, b) => b.split - a.split)[0] : null;
				if (!close.length) return problem('Nothing in the list fits all that. One of them may be off: check that quartz is grey, and look at another grain.');
				return [result(best.score > 0.97 && all[1].score < 0.9 ? best.one.name : close.length === 1 ? best.one.name : `Most like ${best.one.name.replace(', or another opaque', '').toLowerCase()}`, best.one.tell, next ? `To narrow it down, check this next: ${next.name.toLowerCase()}.` : ''),
					el('div', { className: 'candidates' }, ...close.map(({ one, wrong }) => el('div', { className: 'candidate' }, el('h3', {}, toMineral(one.link, one.name), el('span', { className: 'candidate-formula', textContent: one.formula })), el('p', { textContent: one.tell }), el('p', { className: 'muted', textContent: facts(one) }), ...(wrong.length ? [el('p', { className: 'candidate-wrong', textContent: `Doesn\u2019t fit ${wrong.join(', or ')}.` })] : [])))), note(`It knows ${SLIDES.length} common minerals, not every one there is.`)];
			} },

		colours: { name: 'Interference colours', about: 'Colour to birefringence, or the other way, for any thickness.', fields: () => [pills('colours-from', 'Start from', [['', 'Birefringence'], ['colour', 'The colour I see']], () => showTool('colours')), typed('colours-from') ? pair(select('colours-order', 'Order', [['1', 'First'], ['2', 'Second'], ['3', 'Third']], '1'), select('colours-colour', 'Colour', [['grey', 'Grey'], ['white', 'White'], ['yellow', 'Yellow'], ['orange', 'Orange'], ['red', 'Red'], ['violet', 'Violet'], ['blue', 'Blue'], ['green', 'Green'], ['pink', 'Pink']], 'grey')) : box('colours-split', 'Birefringence', '0.009'), box('colours-thick', 'Thickness, \u00b5m', '30')],
			answer() {
				const thick = number('colours-thick') ?? 30;
				if (!isIn(thick, 1, 1000)) return problem('Thickness should be between 1 and 1,000 \u00b5m. A thin section is 30.');
				const like = (from, to) => SLIDES.filter(({ split }) => split[1] > 0.0005 && split[1] >= from && split[0] <= to).map(({ name }) => name);
				let split = number('colours-split');
				if (typed('colours-from')) {
					const order = Number(typed('colours-order', '1')), name = typed('colours-colour', 'grey');
					let low = null, high = null;
					for (let late = 41; late <= 1653; late++) if (Optics.order(late) === order && (Optics.nameOf(late) === name || (name === 'blue' || name === 'green') && Optics.nameOf(late) === 'blue-green')) { low ??= late; high = late; }
					if (low === null) return problem(`There\u2019s no ${['', 'first', 'second', 'third'][order]}-order ${name}.${order === 1 && ['blue', 'green', 'violet', 'pink'].includes(name) ? ' If you see it, it\u2019s second order or higher.' : ' Grey and white are only in the first.'}`);
					const from = low / (thick * 1000), to = high / (thick * 1000);
					split = (from + to) / 2;
					return [result(`About ${split.toFixed(3)}`, `${from.toFixed(3)} to ${to.toFixed(3)}, from ${low} to ${high} nm at ${say(thick)} \u00b5m.`, 'If this is the brightest grain you can find, that\u2019s the mineral\u2019s birefringence. Any one grain can show less.'), figure({ chart: { split, thick: Math.min(50, thick) } }), el('p', { textContent: `Minerals that can reach it: ${SLIDES.filter(one => one.split[1] >= from * 0.97 && one.split[0] <= to * 1.03).map(({ name }) => name).join(', ') || 'none in the list'}.` })];
				}
				if (split === null) return problem('Type a birefringence, like 0.009 for quartz.');
				if (!isIn(split, 0, 0.5)) return problem('Birefringence is a small number: 0.009 for quartz, 0.172 for calcite.');
				const late = Optics.retardation(split, thick), paint = el('div', { className: 'paint' });
				paint.style.background = Optics.css(Optics.colour(late));
				return [result(`${Optics.nth(late).replace(/^./, letter => letter.toUpperCase())}-order ${Optics.nameOf(late)}`, `${split} \u00d7 ${say(thick)} \u00b5m = ${say(late)} nm. That\u2019s the brightest it can get.`), paint, figure({ chart: { split: Math.max(split, 0.0001), thick: Math.min(50, thick) } }), el('p', { textContent: `Near that: ${like(split * 0.93, split * 1.07).join(', ') || 'none in the list'}.` }), note('The colours are worked out from physics and how the eye sees. A screen can\u2019t show the strongest ones, and your lamp may be warmer.')];
			} },

		stripes: { name: 'Plagioclase', about: 'The calcium in plagioclase, from how far its stripes turn before they go dark.', fields: () => [pasteBox('stripes-rows', 'Left and right angle for each grain, one grain on a row', '27 29\n31 33\n24 25', 5), pills('stripes-relief', 'Against the glue or quartz, does it stand out?', [['', 'Not sure'], ['higher', 'Yes, higher'], ['lower', 'No, or lower']]), row(example('stripes', { 'stripes-rows': '27 29\n31 33\n24 25\n12 22\n30 32\n18 19', 'stripes-relief': 'higher' }))],
			answer() {
				const lines = String(typed('stripes-rows')).split('\n').filter(line => /\S/.test(line)), grains = lines.map(line => line.trim().split(/[\s,;/]+/).map(Number)), bad = grains.findIndex(list => list.length > 2 || list.some(value => !isIn(value, 0, 90)));
				if (!lines.length) return problem('Line the stripes up with the crosshair. Turn left until one set goes dark, then right until the other does, and type both angles.');
				if (bad >= 0) return problem(`Row ${bad + 1} should be one or two angles, from 0 to 90\u00b0.`);
				const isEven = ([left, right = left]) => Math.abs(left - right) <= 5, good = grains.filter(isEven), means = good.map(([left, right = left]) => (left + right) / 2);
				if (!good.length) return problem('The two angles don\u2019t match in any grain. They should be within 5\u00b0. If they aren\u2019t, the grain is cut at a slant, so try another.');
				const most = Math.max(...means), shares = Optics.fromStripes(most), relief = typed('stripes-relief'), fits = shares.length > 1 && relief ? shares.filter(share => relief === 'higher' ? share >= 20 : share < 20) : shares;
				if (!shares.length) return problem(`${say(most)}\u00b0 is more than this method covers. If you measured from the other crosshair, take it away from 90.`);
				const called = share => `An${whole(share)}: ${Optics.plagioclase(share).toLowerCase()}`;
				return [result(fits.length === 1 ? `About ${called(fits[0])}` : `${called(fits[0])}, or ${called(fits[1])}`, `The biggest angle is ${say(most)}\u00b0, from ${good.length} good grain${good.length === 1 ? '' : 's'}.`, fits.length > 1 ? 'Below 20\u00b0, two answers fit. If the grain stands out above the glue, it\u2019s the second.' : ''),
					...(good.length < grains.length ? [note(`Left out ${grains.length - good.length}: the two sides were more than 5\u00b0 apart.`)] : []), ...(good.length < 5 ? [note('Measure at least five or six grains. With fewer, you may have missed the biggest angle, and the real answer has more calcium.')] : []),
					table(['Biggest angle', 'Plagioclase'], [['12 to 20\u00b0, lower than the glue', 'Albite, An0 to 10'], ['0 to 12\u00b0', 'Oligoclase, An10 to 30'], ['12 to 28\u00b0', 'Andesine, An30 to 50'], ['28 to 39\u00b0', 'Labradorite, An50 to 70'], ['40 to 52\u00b0', 'Bytownite, An70 to 90'], ['Over 52\u00b0', 'Anorthite']]), note('Good to about 5 An. It\u2019s for rock that cooled slowly. Lava reads a little differently.')];
			} },

		analysis: { name: 'Analysis to formula', about: 'Turns a microprobe analysis into a mineral\u2019s formula, names it, and checks if it\u2019s any good.', fields: () => [select('analysis-kind', 'Mineral', Object.entries(Formulas.KINDS).map(([id, { name }]) => [id, name]), 'olivine'), pasteBox('analysis-rows', 'Oxide and percent on each row', 'SiO2 40.8\nFeO 9.6\nMgO 49.2', 8), row(el('button', { type: 'button', className: 'example', textContent: 'Fill in an example', onclick() { const id = typed('analysis-kind', 'olivine'), kind = ANALYSES[id] ? id : 'olivine'; Object.assign(data.typed, { 'analysis-kind': kind, 'analysis-rows': ANALYSES[kind] }); keep(); showTool('analysis'); } }))],
			answer() {
				const { found, unread } = readOxides(typed('analysis-rows')), id = typed('analysis-kind', 'olivine'), kind = Formulas.KINDS[id];
				if (!Object.keys(found).length) return problem('Type the oxides from the lab, one on each row, like SiO2 40.8.');
				const made = Formulas.work(found, id);
				if (!made) return problem('There\u2019s nothing in there to work with. Check the percents.');
				const { atom, checks, isGood, sum, name, mix } = made, SIGN = { Fe3: 'Fe\u00b3\u207a', Fe: kind.hasRust ? 'Fe\u00b2\u207a' : 'Fe' }, others = isGood ? [] : Formulas.fits(found), wet = { mica: 95.5, chlorite: 88, amphibole: 98, epidote: 98 }[id], [low, high] = wet ? [wet - 2.5, wet + 2] : [98.5, 101.2], isWhole = sum >= low && sum <= high;
				return [result(isGood ? name : 'It doesn\u2019t fit', isGood ? mix.filter(([, value]) => value >= 0.5).map(([name, value]) => `${name} ${whole(value)}%`).join(', ') : `The metals don\u2019t fill a ${kind.name.toLowerCase()} formula. ${others.length ? `It fits ${others.map(id => Formulas.KINDS[id].name.toLowerCase()).join(' or ')}.` : 'It may be another mineral, two at once, or a bad analysis.'}`, isWhole ? '' : `The total is ${sum.toFixed(1)}%. For this, it should be about ${low} to ${high}, so be careful with it.`),
					...(isGood && (id === 'feldspar' || id === 'pyroxene' && mix.length === 3 && !['Jadeite', 'Aegirine', 'Omphacite', 'Aegirine-augite'].includes(name)) ? [figure({ triangle: { which: id, dots: [{ share: id === 'feldspar' ? [mix[2][1], mix[1][1], mix[0][1]] : [mix[2][1], mix[0][1], mix[1][1]] }] } })] : []),
					el('h3', { textContent: `Atoms, for ${kind.oxygens} oxygens` }), table(null, Object.entries(atom).filter(([, value]) => value >= 0.0005).map(([element, value]) => [SIGN[element] ?? element, value.toFixed(3)])),
					el('h3', { textContent: 'Checks' }), table(['', 'Got', 'Should be'], checks.map(({ name, value, wanted, isGood }) => [`${isGood ? '\u2713' : '\u2717'} ${name}`, value.toFixed(2), id === 'mica' && name === 'Si + Al' ? '3.7 to 6' : id === 'pyroxene' && name === 'Si' ? '1.7 to 2' : id === 'amphibole' && name === 'Si' ? '5.7 to 8' : `${wanted}`])),
					...(kind.hasRust && atom.Fe3 >= 0.005 ? [note('The iron with three plus is worked out from the charges, not measured. Small errors in silica change it a lot.')] : []), ...(unread.length ? [note(`Couldn\u2019t read: ${unread.slice(0, 3).join('; ')}${unread.length > 3 ? `, and ${unread.length - 3} more` : ''}.`)] : [])];
			} },

		xray: { name: 'X-ray lines', about: 'Type the peaks from a powder pattern, strongest first if you can, and it says which minerals they fit.', fields: () => [pills('xray-as', 'The numbers are', [['', '2\u03b8, degrees'], ['space', 'Spacing, \u00c5']]), pasteBox('xray-rows', 'Peaks, one on a row', '26.6\n29.4\n20.9', 7), box('xray-wave', 'X-ray wavelength, \u00c5', '1.5406'), row(example('xray', { 'xray-as': '', 'xray-rows': '26.64\n29.41\n20.86\n30.96\n50.14\n8.85\n39.42\n41.15', 'xray-wave': '' }))],
			answer() {
				const wave = number('xray-wave') ?? Crystals.COPPER, isSpace = typed('xray-as') === 'space', lines = String(typed('xray-rows')).split(/[\n;]+/).map(line => line.trim()).filter(Boolean), values = lines.map(line => Number(line.split(/[\s,]+/)[0]));
				if (!lines.length) return problem('Type at least two or three peaks.');
				if (!isIn(wave, 0.3, 3)) return problem('The wavelength should be in \u00e5ngstr\u00f6ms: 1.5406 for copper, 1.789 for cobalt.');
				const bad = values.findIndex(value => !(value > 0) || (isSpace ? value <= wave / 2 || value > 60 : value >= 180));
				if (bad >= 0) return problem(`Row ${bad + 1} can\u2019t be right: \u201c${lines[bad].slice(0, 20)}\u201d.${isSpace ? ' Spacings are usually 1.3 to 20 \u00c5.' : ' Angles are usually 3 to 70\u00b0.'}`);
				const seen = values.map(value => isSpace ? { space: value, angle: Crystals.bragg(value, wave) } : { space: Crystals.unbragg(value, wave), angle: value }), near = 0.2;
				const all = POWDERS.map(one => {
					const ours = one.lines.map(([h, k, l, strong]) => { const angle = Crystals.bragg(Crystals.spacing(one.cell, [h, k, l]), wave); return { strong, angle, at: angle === null ? -1 : seen.findIndex(peak => Math.abs(peak.angle - angle) <= near) }; }), hits = ours.filter(({ at }) => at >= 0), first = ours.reduce((a, b) => b.strong > a.strong ? b : a);
					return { one, ours, hits, isFirst: first.at >= 0, score: hits.reduce((sum, { strong }) => sum + strong, 0) / ours.reduce((sum, { strong }) => sum + strong, 0) };
				}).filter(({ isFirst }) => isFirst).sort((a, b) => b.score - a.score), shown = all.slice(0, 7), names = seen.map((_, i) => shown.filter(({ hits }) => hits.some(({ at }) => at === i)).map(({ one }) => one.name)), left = seen.filter((_, i) => !names[i].length), clays = seen.filter(({ space }) => space > 6.9);
				return [result(shown.length ? shown[0].score > 0.6 || shown.length === 1 ? shown[0].one.name : `Maybe ${shown[0].one.name.toLowerCase()}` : 'No match', shown.length ? `${shown[0].hits.length} of its ${shown[0].ours.length} main lines are there.${shown.length > 1 ? ` The rest could be ${shown.slice(1).map(({ one }) => one.name.toLowerCase()).join(', ')}.` : ''}` : 'None of the minerals it knows has its strongest line at one of those. Check the wavelength, and that the angles are 2\u03b8.'),
					el('h3', { textContent: 'Each peak' }), table(['2\u03b8', 'Spacing', 'Could be'], seen.map(({ space, angle }, i) => [`${angle.toFixed(2)}\u00b0`, `${space.toFixed(3)} \u00c5`, names[i].join(', ') || 'Nothing here'])),
					...(shown.length ? [el('h3', { textContent: 'Lines to look for' }), table(['', 'Found', 'Missing, strongest first'], shown.map(({ one, ours, hits }) => [one.name, `${hits.length} of ${ours.length}`, ours.filter(({ at, angle }) => at < 0 && angle).sort((a, b) => b.strong - a.strong).slice(0, 3).map(({ angle }) => `${angle.toFixed(1)}\u00b0`).join(', ') || 'None']))] : []),
					...shown.filter(({ one }) => one.note).map(({ one }) => note(`${one.name}: ${one.note.charAt(0).toLowerCase()}${one.note.slice(1)}.`)), ...(clays.length ? [note('Peaks past 7 \u00c5 are usually clay or mica. Run it again with glycol, and after baking at 550\u00b0C, to tell which.')] : []), note(`It knows ${POWDERS.length} minerals, and allows 0.2\u00b0 either way.${left.length ? ` ${left.length === 1 ? 'One peak doesn\u2019t' : `${left.length} peaks don\u2019t`} fit any of them, so there may be something else in it.` : ''}`)];
			} },

		cell: { name: 'Cells and faces', about: 'Spacing, X-ray angle, the angle between two faces, and density, for any crystal.', fields: () => [select('cell-mineral', 'Fill in a mineral\u2019s cell', [['', 'My own'], ...[...POWDERS].sort((a, b) => a.name.localeCompare(b.name)).map(({ name }) => [name, name])], '', () => { const found = POWDERS.find(({ name }) => name === typed('cell-mineral')); if (found) ['a', 'b', 'c', 'alpha', 'beta', 'gamma'].forEach((id, i) => { data.typed[`cell-${id}`] = String(found.cell[i]); }); keep(); showTool('cell'); }), el('div', { className: 'pair pair-3' }, box('cell-a', 'a, \u00c5', '5.64'), box('cell-b', 'b, \u00c5', 'same'), box('cell-c', 'c, \u00c5', 'same')), el('div', { className: 'pair pair-3' }, box('cell-alpha', '\u03b1, \u00b0', '90'), box('cell-beta', '\u03b2, \u00b0', '90'), box('cell-gamma', '\u03b3, \u00b0', '90')), pair(box('cell-one', 'Face (h k l)', '1 1 0', 'text'), box('cell-other', 'Another face', '1 -1 0', 'text')), pair(box('cell-formula', 'Formula', 'NaCl', 'text'), box('cell-many', 'Formulas in it (Z)', '4')), row(example('cell', { 'cell-mineral': 'Halite', 'cell-a': '5.6402', 'cell-b': '5.6402', 'cell-c': '5.6402', 'cell-alpha': '90', 'cell-beta': '90', 'cell-gamma': '90', 'cell-one': '1 1 1', 'cell-other': '1 0 0', 'cell-formula': 'NaCl', 'cell-many': '4' }))],
			answer() {
				const a = number('cell-a'), cell = [a, number('cell-b') ?? a, number('cell-c') ?? a, ...['alpha', 'beta', 'gamma'].map(id => number(`cell-${id}`) ?? 90)];
				if (a === null) return problem('Pick a mineral, or type a, the length of the first edge. Leave b and c out if they\u2019re the same.');
				if (!cell.slice(0, 3).every(value => value > 0 && value < 200) || !cell.slice(3).every(value => value > 20 && value < 160)) return problem('Edges should be in \u00e5ngstr\u00f6ms, and angles between 20 and 160\u00b0.');
				const size = Crystals.volume(cell);
				if (!(size > 0.01)) return problem('Those angles can\u2019t close into a box. Check them.');
				// 104, 1 0 4, 1 0 -1 4 or (10-14): with four numbers, the third is left out
				const read = id => { const text = typed(id).trim(); if (!text) return null; const found = (text.match(/[-\u2212]?\d+/g) ?? []).length > 2 ? text.match(/[-\u2212]?\d+/g) : text.match(/[-\u2212]?\d/g) ?? [], list = found.map(value => Number(value.replace('\u2212', '-'))), index = list.length === 4 ? [list[0], list[1], list[3]] : list; return index.length === 3 && index.some(Boolean) ? index : NaN; };
				const one = read('cell-one'), other = read('cell-other'), out = [], bar = index => `(${Structures.indexed(index)})`;
				if ([one, other].some(index => index !== null && !Array.isArray(index))) return problem('Type a face as three whole numbers, like 1 1 0 or 1 -1 0.');
				if (one) { const space = Crystals.spacing(cell, one), angle = Crystals.bragg(space); out.push(result(`${space.toFixed(3)} \u00c5 apart`, `That\u2019s the ${bar(one)} planes. ${angle ? `With a copper tube, they\u2019d show at ${angle.toFixed(2)}\u00b0 (2\u03b8), if the pattern lets them show at all.` : 'They\u2019re too close to show with a copper tube.'}`)); }
				if (one && other) { const between = Crystals.angle(cell, one, other); out.push(result(`${(180 - between).toFixed(1)}\u00b0 corner`, `That\u2019s inside the crystal, where ${bar(one)} meets ${bar(other)}. The lines square to them are ${between.toFixed(1)}\u00b0 apart. As cleavages, they meet at ${between.toFixed(1)} and ${(180 - between).toFixed(1)}\u00b0.`)); }
				const formula = typed('cell-formula').trim(), many = number('cell-many'), made = formula ? Formulas.contents(formula) : null;
				out.push(el('p', { textContent: `The cell holds ${say(size)} cubic \u00e5ngstr\u00f6ms.` }));
				if (formula && !made) out.push(note('That formula can\u2019t be read. Check the capitals.'));
				if (made && many > 0) out.push(result(`${Crystals.density(cell, made.weight, many).toFixed(2)} g/cm\u00b3`, `The density, with ${say(many)} of ${formula} in each cell.`)); else if (made) out.push(note('Type how many formulas are in the cell to get the density.'));
				if (one) out.push(figure({ plane: { index: one } }), note('The drawing is a cube, whatever the cell. It shows where the plane cuts a, b and c.'));
				return out;
			} },

		classes: { name: 'Crystal classes', about: 'All 32, with what each one means for the crystal.', fields: () => [select('class-symbol', 'Class', CLASSES.map(({ symbol, system, like }) => [symbol, `${written(symbol)}: ${system.toLowerCase()}${like === 'Rare' ? '' : `, ${like.split(',')[0].toLowerCase()}`}`]), 'm-3m')],
			answer() {
				const symbol = typed('class-symbol', 'm-3m'), { made, system, like } = CLASSES.find(one => one.symbol === symbol) ?? CLASSES[0], count = Crystals.moves(made).length, isCentred = Crystals.hasCentre(made), OPTICS = { Cubic: 'Isotropic: always black between crossed polars', Tetragonal: 'Uniaxial', Hexagonal: 'Uniaxial', Trigonal: 'Uniaxial', Orthorhombic: 'Biaxial, going dark parallel to its length', Monoclinic: 'Biaxial, usually going dark at an angle', Triclinic: 'Biaxial, going dark at an angle' }, polar = ['1', '2', 'm', 'mm2', '4', '4mm', '3', '3m', '6', '6mm'].includes(symbol);
				return [result(`${written(symbol)}, ${system.toLowerCase()}`, like === 'Rare' ? 'Hardly any minerals are in this one.' : `${like}.`), figure({ net: { symbol } }), note('Dots are faces on the upper half, and rings are underneath. It\u2019s every face that must come with one ordinary face.'), table(null, [['Faces that come together', String(count)], ['Centre', isCentred ? 'Yes: every face has a match straight across' : 'No'], ['Squeeze it for a voltage', isCentred || symbol === '432' ? 'No' : 'Yes (piezoelectric)'], ['Heat it for a voltage', polar ? 'Yes (pyroelectric): its two ends differ' : 'No'], ['Under the microscope', OPTICS[system]]])];
			} },

		axes: { name: 'Indices to 2V', about: 'From a mineral\u2019s refractive indices: its sign, 2V, birefringence and brightest colour.', fields: () => [el('div', { className: 'pair pair-3' }, box('axes-alpha', '\u03b1, lowest', '1.565'), box('axes-beta', '\u03b2, middle', '1.596'), box('axes-gamma', '\u03b3, highest', '1.600')), note('For a uniaxial mineral, type \u03c9 twice and \u03b5 once.'), row(example('axes', { 'axes-alpha': '1.565', 'axes-beta': '1.596', 'axes-gamma': '1.600' }))],
			answer() {
				const values = ['alpha', 'beta', 'gamma'].map(id => number(`axes-${id}`));
				if (values.some(value => value === null)) return problem('Type all three. They can be in any order.');
				if (!values.every(value => isIn(value, 1.2, 4))) return problem('Refractive indices are between about 1.3 and 3.3.');
				const [alpha, beta, gamma] = [...values].sort((a, b) => a - b), { kind, angle } = Optics.axes(alpha, beta, gamma), split = gamma - alpha, late = Optics.retardation(split), swing = angle ? [-0.001, 0.001].map(off => Optics.axes(alpha, Math.min(gamma, Math.max(alpha, beta + off)), gamma)) : [], like = SLIDES.filter(one => one.figure.includes(kind) && alpha >= one.n[0] - 0.01 && gamma <= one.n[1] + 0.01 && split >= one.split[0] - 0.003 && split <= one.split[1] + 0.003).map(({ name }) => name);
				if (kind === 'iso') return [result('Isotropic', 'All three are the same, so it\u2019s cubic or a glass, and always black between crossed polars.')];
				const spread = swing.map(one => one.angle === undefined ? 0 : one.kind === kind ? one.angle : 180 - one.angle).sort((a, b) => a - b);
				return [result(angle ? `Biaxial ${kind[1] === '+' ? 'positive' : 'negative'}, 2V ${whole(angle)}\u00b0` : `Uniaxial ${kind[1] === '+' ? 'positive' : 'negative'}`, angle ? `If the middle one is off by just 0.001, 2V could be ${whole(spread[0])} to ${whole(Math.min(180, spread[1]))}\u00b0.${spread[1] > 90 ? ' Past 90 means the sign flips.' : ''}` : '', `Birefringence ${split.toFixed(3)}: up to ${Optics.nth(late)}-order ${Optics.nameOf(late)} in a normal slice.`), figure({ cone: { split, half: angle ? angle / 2 : 0, isPlus: kind[1] === '+', turned: 45, plate: 0 } }), el('p', { textContent: `Minerals like that: ${like.join(', ') || 'none in the list'}.` })];
			} },

		contents: { name: 'What\u2019s in a formula', about: 'The percent by weight of everything in any mineral.', fields: () => [box('contents-formula', 'Formula', 'KCl', 'text'), note('Capitals matter: Co is cobalt, CO is carbon and oxygen. Brackets work, and so does a dot for water, like CaSO4\u00b72H2O. For atoms that share a place, use a comma: (Mg,Fe)2SiO4 is taken as half and half.'), row(...[['Carnallite', 'KMgCl3\u00b76H2O'], ['Chalcopyrite', 'CuFeS2'], ['Spodumene', 'LiAlSi2O6']].map(([name, formula]) => el('button', { type: 'button', className: 'example', textContent: name, onclick() { data.typed['contents-formula'] = formula; keep(); showTool('contents'); } })))],
			answer() {
				const text = typed('contents-formula').trim();
				if (!text) return problem('Type a formula, like CuFeS2.');
				const made = Formulas.contents(text);
				if (!made) return problem('That can\u2019t be read as a formula. Check the capitals and the brackets.');
				const { weight, elements, oxides } = made, share = value => `${value.toFixed(value < 1 ? 3 : 2)}%`;
				const potash = elements.find(({ name }) => name === 'K'), asK2O = potash && !oxides.some(({ name }) => name === 'K2O') ? potash.percent * 1.20459 : null;
				return [result(elements.filter(({ name }) => name !== 'O' && name !== 'H').sort((a, b) => b.percent - a.percent).slice(0, 2).map(({ name, percent }) => `${percent.toFixed(1)}% ${name}`).join(', ') || `${elements[0].percent.toFixed(1)}% ${elements[0].name}`, `One formula weighs ${weight.toFixed(2)}.`, asK2O ? `As K\u2082O, the way potash is graded: ${asK2O.toFixed(1)}%.` : ''), el('h3', { textContent: 'Elements' }), table(null, elements.map(({ name, percent }) => [name, share(percent)])), ...(oxides.length ? [el('h3', { textContent: 'As oxides, the way a lab reports it' }), table(null, oxides.map(({ name, percent }) => [name, share(percent)]))] : [])];
			} },

		density: { name: 'Density', about: 'Weigh it dry and in water, and see what it could be, or how much of each in a mix.', fields: () => [pair(box('heft-dry', 'Dry, g', '450'), box('heft-wet', 'In water, g', '350')), pills('heft-hard', 'Scratches with a knife?', [['', 'Not sure'], ['soft', 'Yes'], ['hard', 'No']]), el('h3', { textContent: 'If it\u2019s a mix of two' }), pair(...[['heft-one', 'This', 'Quartz'], ['heft-other', 'And this', 'Galena']].map(([id, name, first]) => select(id, name, [...HAND].sort((a, b) => a.name.localeCompare(b.name)).map(({ name }) => [name, name]), first))), row(example('density', { 'heft-dry': '450', 'heft-wet': '350', 'heft-hard': '' }))],
			answer() {
				const dry = number('heft-dry'), wet = number('heft-wet');
				if (dry === null || wet === null) return problem('Hang the piece from the scale on a thread, and weigh it dry. Then lower it into water so it\u2019s covered but not touching the bottom, and weigh it again.');
				if (!(dry > 0) || !(wet > 0)) return problem('Both have to be numbers above zero.');
				if (wet >= dry) return problem('It should weigh less in water. Check that they aren\u2019t swapped.');
				const density = Formulas.heft(dry, wet), hard = typed('heft-hard'), near = density * 0.02, fits = HAND.filter(({ density: [from, to], hardness: [soft, most] }) => density >= from - near && density <= to + near && (!hard || (hard === 'soft' ? soft < 5.6 : most > 5.4))).sort((a, b) => b.common - a.common || Math.abs((a.density[0] + a.density[1]) / 2 - density) - Math.abs((b.density[0] + b.density[1]) / 2 - density)), [one, other] = [['heft-one', 'Quartz'], ['heft-other', 'Galena']].map(([id, first]) => handOf(typed(id, first)) ?? handOf(first)).map(one => ({ ...one, at: (one.density[0] + one.density[1]) / 2 })).sort((a, b) => a.at - b.at), out = [];
				out.push(result(`${density.toFixed(2)} g/cm\u00b3`, density < 1.5 ? 'That\u2019s very light. Are there holes in it, or air bubbles on it?' : density < 2.5 ? 'Light for a rock. Salt, gypsum, clay, or something with holes in it.' : density < 2.9 ? 'Ordinary, for rock.' : density < 4 ? 'Heavy for a rock.' : 'Very heavy. There\u2019s metal in it.'));
				const links = el('p');
				fits.slice(0, 14).forEach(({ name }, i) => links.append(...(i ? [', ', toMineral(name)] : [toMineral(name)])));
				out.push(el('h3', { textContent: 'If it\u2019s one mineral' }), fits.length ? links : note('Nothing common is that dense by itself. It\u2019s probably a mix.'));
				if (one.name !== other.name && other.at - one.at > 0.05) {
					const { volume, weight } = Formulas.mixed(density, one.at, other.at);
					out.push(el('h3', { textContent: `If it\u2019s ${one.name.toLowerCase()} and ${other.name.toLowerCase()}` }), volume < -0.01 || volume > 1.01 ? note(`It can\u2019t be only those two: they\u2019re ${one.at.toFixed(2)} and ${other.at.toFixed(2)}.`) : table(['', 'By volume', 'By weight'], [[other.name, percent(100 * Math.max(0, volume)), percent(100 * Math.max(0, weight))], [one.name, percent(100 * Math.min(1, 1 - volume)), percent(100 * Math.min(1, 1 - weight))]]));
				} else out.push(note('Those two are too close in weight to tell apart this way.'));
				out.push(note('It\u2019s only as good as your scale. For a small piece, being off by 1 g in water changes a lot. Don\u2019t put salts or crumbly rock in water.'));
				return out;
			} },

		together: { name: 'What goes together', about: 'Tap the minerals you\u2019re sure of. It says what doesn\u2019t belong, and what kind of rock it looks like.', fields: () => [el('div', { className: 'choices', role: 'group', ariaLabel: 'Minerals in the rock' }, ...SEEN.map(name => el('label', {}, el('input', { type: 'checkbox', name: 'seen', value: name, checked: data.seen.includes(name), onchange() { data.seen = SEEN.filter(one => one === name ? this.checked : data.seen.includes(one)); keep(); showAnswer(); } }), el('span', { textContent: name === 'Feldspar' ? 'K-feldspar' : name })))), row(el('button', { type: 'button', className: 'example', textContent: 'Fill in an example', onclick() { data.seen = ['Quartz', 'Muscovite', 'Biotite', 'Garnet', 'Staurolite']; keep(); showTool('together'); } }), el('button', { type: 'button', textContent: 'Clear', onclick() { data.seen = []; keep(); showTool('together'); } }))],
			answer() {
				const seen = data.seen, has = name => seen.includes(name);
				if (seen.length < 2) return problem('Tap at least two minerals.');
				const clashes = CLASHES.filter(([one, other]) => has(one) && has(other)), groups = GROUPS.filter(([all, any]) => all.every(has) && (!any.length || any.some(has))).sort((a, b) => b[0].length - a[0].length || b[1].filter(has).length - a[1].filter(has).length), listed = names => names.map((name, i) => i ? name.toLowerCase() : name).join(' with ');
				// One more mineral from finishing a group
				const nearly = groups.length ? [] : GROUPS.map(([all, any, name]) => ({ name, some: all.some(has), missing: [...all.filter(one => !has(one)), ...(any.length && !any.some(has) ? [any.slice(0, 3).join(' or ').toLowerCase()] : [])] })).filter(({ some, missing }) => some && missing.length === 1).slice(0, 3);
				return [result(clashes.length ? (clashes.length === 1 ? 'Two of those don\u2019t belong together' : `${clashes.length} pairs don\u2019t belong together`) : groups.length ? groups[0][2] : 'Nothing wrong with that', clashes.length ? 'Check that you\u2019ve named them right. If you have, one came later.' : groups.length ? groups[0][3] : 'They can all live together, but they don\u2019t point to one kind of rock.'),
					...clashes.map(([one, other, why]) => el('div', {}, el('h3', { textContent: listed([one, other]) }), el('p', { textContent: why }))),
					...(clashes.length ? groups : groups.slice(1)).map(([, , name, why]) => el('div', {}, el('h3', { textContent: `${clashes.length ? 'Looks like' : 'Also'}: ${name.charAt(0).toLowerCase()}${name.slice(1)}` }), el('p', { textContent: why }))),
					...(nearly.length ? [el('h3', { textContent: 'Worth looking for' }), el('ul', {}, ...nearly.map(({ name, missing }) => el('li', { textContent: `${missing[0].charAt(0).toUpperCase()}${missing[0].slice(1)}, which would make it: ${name.charAt(0).toLowerCase()}${name.slice(1)}` })))] : []), note('These are common groups, not rules. How much of each there is matters, and so does the texture. For naming a rock by its amounts, use the Rock Classifier.')];
			} },
	};

	start(TOOLS);
})();
