(function () {
	const { say } = Figures, { sub } = Practice, { ORDER, NORMS, ROCKS, OXIDES, MINERALS, WEIGHTS } = Elements, whole = Math.round;

	// The lessons, the problems and the tabs are the shared part of every guide: learn.js
	const { el, data, keep, start, number, isIn, box, pasteBox, pills, result, problem, showTool, showAnswer } = Learn({ key: 'geochemistry-guide' });

	// ── Pieces the tools share ───────────────────
	const figure = spec => { const [name] = Object.keys(spec); return el('figure', { className: 'figure', innerHTML: Figures[name](spec[name]) }); };
	const pair = (...boxes) => el('div', { className: 'pair' }, ...boxes);
	const typed = id => String(data.typed[id] ?? '');
	const lines = id => typed(id).split('\n').filter(line => /\S/.test(line));
	const many = (count, word) => `${count} ${word}${count === 1 ? '' : 's'}`;
	const example = (tool, values) => el('div', { className: 'row' }, el('button', { type: 'button', className: 'example', textContent: 'Fill in an example', onclick() { Object.assign(data.typed, values); keep(); showTool(tool); } }));
	const table = (heads, rows) => el('div', {}, el('div', { className: 'table-wrap' }, el('table', {}, el('thead', {}, el('tr', {}, ...heads.map(textContent => el('th', { textContent })))), el('tbody', {}, ...rows.map(row => el('tr', {}, ...row.map(cell => el('td', typeof cell === 'object' ? cell : { textContent: cell }))))))),
		el('div', { className: 'row' }, el('button', { type: 'button', textContent: 'Copy the table', async onclick() { let said = 'Copied'; try { await navigator.clipboard.writeText([heads, ...rows.map(row => row.map(cell => typeof cell === 'object' ? cell.textContent : cell))].map(cells => cells.join('\t')).join('\n')); } catch (e) { said = 'Couldn\u2019t copy'; } this.textContent = said; } })));
	const note = text => text ? [el('p', { className: 'muted', textContent: text })] : [];
	const underNote = count => count ? `${many(count, 'result')} under the detection limit, counted as half of it. ` : '';

	const TOOLS = {
		intercepts: { name: 'Intercepts', about: 'Turns a list of assays into intercepts, and shows if one rich sample is carrying them.', fields: () => [
			pasteBox('hole-rows', 'From, to and grade on each row. A hole\u2019s name can go first', '101 102 0.4\n102 103 6.2\n103 104 1.1'),
			pair(box('hole-cutoff', 'Cut-off grade', '0.5'), box('hole-waste', 'Barren metres allowed inside', '2')), pair(box('hole-least', 'Shortest to report (m)', '1'), box('hole-cap', 'Cap grades at', 'No cap')),
			example('intercepts', { 'hole-rows': 'MR-01 100 101 0.02\nMR-01 101 102 0.61\nMR-01 102 103 1.2\nMR-01 103 104 0.8\nMR-01 104 105 0.05\nMR-01 105 106 0.6\nMR-01 106 107 14.5\nMR-01 107 108 2.1\nMR-01 108 109 0.7\nMR-01 109 110 <0.02\nMR-01 110 111 0.1', 'hole-cutoff': '0.5', 'hole-waste': '2', 'hole-least': '', 'hole-cap': '' })],
			answer() {
				if (!lines('hole-rows').length) return problem('Paste some assays, or fill in the example.');
				const cutoff = number('hole-cutoff'), [waste, least, cap] = ['hole-waste', 'hole-least', 'hole-cap'].map(number);
				if (!(cutoff > 0)) return problem('Type a cut-off grade above zero. It\u2019s the lowest grade that counts.');
				if ([waste, least, cap].some(value => value !== null && !(value >= 0))) return problem('One of those numbers can\u2019t be read.');
				const holes = new Map(), bad = []; let under = 0;
				for (const line of lines('hole-rows')) {
					const all = Chemistry.cells(line), read = all.slice(-3).map(Chemistry.reading), [from, to, grade] = read.map(cell => cell?.value), name = all.slice(0, -3).join(' ');
					if (all.length < 3 || read.some(cell => !cell) || !(to > from) || grade < 0) { bad.push(line); continue; }
					if (read[2].under) under++;
					holes.set(name, [...(holes.get(name) ?? []), { from, to, grade }]);
				}
				if (!holes.size) return problem('No rows could be read. Each needs from, to and grade, in that order.');
				const out = [], all = [], crossed = [];
				for (const [name, rows] of holes) {
					const sorted = [...rows].sort((a, b) => a.from - b.from), overlap = sorted.findIndex((row, i) => i && row.from < sorted[i - 1].to - 1e-6);
					if (overlap > 0) { crossed.push(`${name ? `${name}: ` : ''}${say(sorted[overlap - 1].from)}\u2013${say(sorted[overlap - 1].to)} and ${say(sorted[overlap].from)}\u2013${say(sorted[overlap].to)}`); continue; }
					const found = Chemistry.intercepts(rows, { cutoff, waste: waste ?? 0, least: least ?? 0, cap: cap || Infinity });
					all.push(...found.map(one => ({ name, ...one })));
					if (out.length < 4) out.push(...(holes.size > 1 ? [el('h3', { textContent: name || 'No name' })] : []), figure({ hole: { rows: rows.length > 120 && found.length ? sorted.filter(({ from, to }) => to > found[0].from - 10 && from < found[0].to + 30) : sorted, cutoff, found: rows.length > 120 ? found.slice(0, 1) : found } }));
				}
				const best = all.length ? all.reduce((a, b) => b.length * b.grade > a.length * a.grade ? b : a) : null, long = value => Number(value.toFixed(2));
				return [...(crossed.length ? [result('', `These rows overlap, so that hole can\u2019t be worked out: ${crossed.join('; ')}.`)] : []),
					...(best ? [result(`${long(best.length)} m at ${say(best.grade)} g/t`, `${best.name ? `${best.name}, f` : 'F'}rom ${long(best.from)} m, at a cut-off of ${say(cutoff)}${waste ? `, with up to ${say(waste)} m of barren rock inside` : ''}${cap ? `, capped at ${say(cap)}` : ''}.`,
						best.rest === null ? 'It\u2019s all one sample.' : `${best.bestShare > 0.5 ? 'One sample carries it: ' : 'The richest sample is '}${long(best.best.to - best.best.from)} m at ${say(best.best.grade)}, with ${whole(best.bestShare * 100)}% of the metal. Without it, the rest runs ${say(best.rest)}.`, best.missing ? 'Part of it has no assay. That part counts as zero.' : '')] : crossed.length < holes.size ? [result('Nothing above that', 'Try a lower cut-off.')] : []), ...out,
					...(all.length ? [table([...(holes.size > 1 || all[0].name ? ['Hole'] : []), 'From', 'To', 'Metres', 'Grade', 'Best sample\u2019s share'], all.map(({ name, from, to, length, grade, bestShare }) => [...(holes.size > 1 || all[0].name ? [name] : []), String(long(from)), String(long(to)), String(long(length)), say(grade), `${whole(bestShare * 100)}%`]))] : []),
					...note(`${underNote(under)}${bad.length ? `${many(bad.length, 'row')} couldn\u2019t be read, like \u201c${bad[0].trim().slice(0, 40)}\u201d. ` : ''}Lengths are along the hole, not the true thickness. It says g/t, but any unit works.`)];
			} },

		convert: { name: 'Convert', about: 'Changes units, and turns an element into its oxides and minerals.', fields: () => [pair(box('amount', 'How much', '0.45'), select('substance', 'Of what', [['', 'Anything'], ...Object.keys(WEIGHTS).filter(name => name !== 'O' && name !== 'H').map(name => [name, name]), ...OXIDES.map(name => [name, sub(name)])])), pills('amount-unit', 'In', Object.keys(Chemistry.UNITS).map(unit => [unit, unit]))],
			answer() {
				const amount = number('amount'), unit = data.typed['amount-unit'] ?? '%', what = typed('substance');
				if (amount === null) return problem('Type an amount.');
				if (!(amount >= 0)) return problem('That number can\u2019t be read.');
				const ppm = amount * Chemistry.UNITS[unit], percent = ppm / 1e4, isRare = percent < 0.1, inUnit = value => isRare ? `${say(value * 1e4)} ppm` : `${say(value)}%`;
				if (percent > 100) return problem('That\u2019s more than 100% of the rock.');
				const others = Object.keys(Chemistry.UNITS).filter(other => other !== unit && !(other === 'g/t' && unit === 'ppm') && !(other === 'ppm' && unit === 'g/t')), units = others.map(other => `${say(ppm / Chemistry.UNITS[other])}${other === '%' ? '%' : ` ${other}`}`), out = [result(units[0], `Or ${units.slice(1).join(', ')}.`, ppm > 0 && ppm < 1000 ? `${say(ppm)} grams in each tonne of rock.` : ppm > 0 ? `${say(ppm / 1000)} kg in each tonne of rock.` : '')];
				if (!what || !ppm) return out;
				const element = OXIDES.includes(what) ? Chemistry.elementOf(what) : what, metal = percent * Chemistry.share(element, what), as = name => metal / Chemistry.share(element, name);
				const forms = [element, ...OXIDES.filter(oxide => Chemistry.elementOf(oxide) === element)].filter(name => name !== what), minerals = MINERALS.filter(({ formula }) => Chemistry.atoms(formula)[element] && as(formula) <= 100);
				if (forms.length) out.push(table([`${sub(what)}, written as`, 'Amount'], forms.map(name => [sub(name), inUnit(as(name))])));
				if (minerals.length) out.push(table([`If all the ${element} is in`, 'The rock is'], minerals.map(({ name, formula }) => [name, inUnit(as(formula))])));
				return out;
			} },

		pattern: { name: 'Spider plots', about: 'Draws rare earth and spider plots from what you paste, and works out the usual ratios.', fields: () => [pasteBox('pattern-rows', 'One element on each line, or a table with the elements across the top', 'La 31\nCe 63\nPr 7.1\nNd 27'), el('p', { className: 'muted', textContent: 'In ppm, unless the column says ppb or %. K\u2082O, TiO\u2082 and P\u2082O\u2085 in percent work too.' }),
			pills('pattern-set', 'Plot', [['ree', 'Rare earths'], ['multi', 'More elements']]), pills('pattern-norm', 'Divide by', Object.entries(NORMS).map(([id, { name }]) => [id, name])), pills('pattern-with', 'Compare with', [['', 'Nothing'], ...Object.entries(ROCKS).map(([id, { short }]) => [id, short])]),
			example('pattern', { 'pattern-rows': 'Sample La Ce Pr Nd Sm Eu Gd Tb Dy Ho Er Tm Yb Lu\nGranite 42 85 9.4 33 6.4 0.62 5.6 0.92 5.5 1.1 3.2 0.49 3.2 0.48\nBasalt 6.1 15.2 2.2 10.4 3.1 1.12 3.7 0.63 4.1 0.86 2.5 0.36 2.3 0.35', 'pattern-set': 'ree', 'pattern-norm': 'chondrite' })],
			answer() {
				if (!lines('pattern-rows').length) return problem('Paste some results, or fill in the example.');
				const set = data.typed['pattern-set'] ?? 'ree', norm = data.typed['pattern-norm'] ?? 'chondrite', all = Chemistry.samples(typed('pattern-rows')).map(({ name, values }) => ({ name, values: Chemistry.inPpm(values) })), drawn = all.filter(({ values }) => ORDER[set].filter(element => values[element] > 0).length > 1), shown = drawn.slice(0, 4).map((sample, i) => ({ ...sample, look: `look-${i + 1}` })), other = ROCKS[data.typed['pattern-with']];
				if (!all.length) return problem('No elements could be read. Try a line like \u201cLa 31\u201d.');
				if (!drawn.length) return problem('It needs at least two elements from this plot.');
				const ratios = shown.map(({ name, values }) => ({ name, found: Chemistry.patternNumbers(values, NORMS.chondrite.values, NORMS.mantle.values) })), names = ['La/Yb', 'La/Sm', 'Gd/Yb', 'Eu/Eu*', 'Ce/Ce*', 'Nb/Nb*'].filter(ratio => ratios.some(({ found }) => ratio in found));
				const [{ found }] = ratios, says = [found['La/Yb'] > 0 && `The slope is ${say(found['La/Yb'])}: ${found['La/Yb'] < 0.8 ? 'it drops off to the left, like ridge basalt' : found['La/Yb'] < 2 ? 'nearly flat' : found['La/Yb'] < 8 ? 'gentle' : 'steep'}.`, found['Eu/Eu*'] > 0 && (found['Eu/Eu*'] < 0.9 ? `Europium dips to ${found['Eu/Eu*'].toFixed(2)}, so plagioclase was taken out.` : found['Eu/Eu*'] > 1.1 ? `Europium peaks at ${found['Eu/Eu*'].toFixed(2)}, so plagioclase may have piled up.` : 'There\u2019s no real dip or peak at europium.'), found['Gd/Yb'] > 2 && 'The right-hand end is steep, which hints at garnet.', found['Nb/Nb*'] < 0.6 && 'There\u2019s a trough at niobium.'].filter(Boolean);
				return [figure({ pattern: { set, norm, lines: [...(other ? [{ ...other, look: 'look-faint' }] : []), ...shown] } }), el('ul', { className: 'sample-key' }, ...[...shown, ...(other ? [{ name: other.name, look: 'look-faint' }] : [])].map(({ name, look }) => { const row = el('li', { innerHTML: `<svg viewBox="0 0 14 14" width="14" height="14" aria-hidden="true"><circle cx="7" cy="7" r="6" class="series-dot ${look}"/></svg>` }); row.append(name); return row; })),
					...(says.length ? [result('', `${shown.length > 1 ? `${shown[0].name}: ` : ''}${says.join(' ')}`)] : []), ...(names.length ? [table(['', ...names], ratios.map(({ name, found }) => [name, ...names.map(ratio => ratio in found ? say(found[ratio]) : '\u2013')]))] : []),
					...note(`${drawn.length > 4 ? `Showing the first 4 of ${drawn.length}. ` : ''}Divided by ${NORMS[norm].name.toLowerCase().replace('n-morb', 'N-MORB')}, ${NORMS[norm].from}. The ratios always use chondrite, and Nb/Nb* uses primitive mantle.`)];
			} },

		alteration: { name: 'Alteration', about: 'Works out how altered a volcanic rock is, and which way. In percent.', fields: () => [
			el('div', { className: 'pair pair-3' }, ...[['Na2O', '0.3'], ['K2O', '4.8'], ['CaO', '0.2'], ['MgO', '2.1'], ['FeO', '3.5'], ['Fe2O3', ''], ['Al2O3', '14.5']].map(([oxide, place]) => box(`rock-${oxide}`, sub(oxide), place))), el('p', { className: 'muted', textContent: 'If iron is one total, put it under the one it\u2019s written as, and leave the other blank. Al\u2082O\u2083 is only for the weathering index.' }),
			el('details', { open: Boolean(typed('rock-rows')) }, el('summary', { textContent: 'Do a whole list' }), pasteBox('rock-rows', 'A table with the oxides across the top', 'Sample Na2O K2O CaO MgO FeO\nA-1 3.4 2.6 1.9 1.1 2.4')),
			example('alteration', { 'rock-Na2O': '', 'rock-K2O': '', 'rock-CaO': '', 'rock-MgO': '', 'rock-FeO': '', 'rock-Fe2O3': '', 'rock-Al2O3': '', 'rock-rows': 'Sample Al2O3 Na2O K2O CaO MgO Fe2O3\nFresh 13.8 3.6 2.7 1.9 1.1 2.6\nOuter 14.1 1.4 4.2 0.6 1.9 3.1\nInner 13.2 0.2 1.9 0.2 8.8 9.7' })],
			answer() {
				const NEEDS = ['Na2O', 'K2O', 'CaO', 'MgO'], one = Object.fromEntries([...NEEDS, 'FeO', 'Fe2O3', 'Al2O3'].map(oxide => [oxide, number(`rock-${oxide}`)]).filter(([, value]) => value !== null)), list = Chemistry.samples(typed('rock-rows')).map(({ name, values }) => ({ name, values })), all = [...(Object.keys(one).length ? [{ name: 'Your rock', values: one }] : []), ...list];
				if (!all.length) return problem('Type the oxides, or fill in the example.');
				if (all.some(({ values }) => Object.values(values).some(value => !(value >= 0 && value <= 100)))) return problem('Every oxide has to be a percent, from 0 to 100.');
				const missing = NEEDS.filter(oxide => all.every(({ values }) => !(oxide in values)));
				if (missing.length) return problem(`Still needs ${missing.map(sub).join(', ')}.`);
				const rocks = all.filter(({ values }) => NEEDS.every(oxide => oxide in values)).map(({ name, values }) => { const hasIron = 'FeO' in values || 'Fe2O3' in values; return { name, values, ai: Chemistry.ishikawa(values), index: hasIron ? Chemistry.chloriteIndex(values) : null, weathering: values.Al2O3 > 0 ? Chemistry.weathering(values) : null }; }).filter(({ ai }) => Number.isFinite(ai)), plotted = rocks.filter(({ index }) => index !== null);
				if (!rocks.length) return problem('No rock there has all four of Na\u2082O, K\u2082O, CaO and MgO.');
				const read = ({ ai, index, values: { Na2O, K2O, MgO } }) => ai > 65 ? `${ai > 85 ? 'Strongly altered' : 'Somewhat altered'}. ${index === null ? '' : index > 75 ? 'It plots towards chlorite and pyrite.' : index < 45 ? 'It plots towards sericite.' : 'It\u2019s between sericite and chlorite.'}` : ai < 20 ? 'It plots towards albite, epidote or calcite, which is usually old seawater, or added carbonate.' : `It plots where fresh rock does. ${Na2O < 1 ? 'But sodium is low, so it\u2019s probably altered, with carbonate hiding it.' : ''}`;
				return [...(rocks.length === 1 ? [result(`Alteration index ${whole(rocks[0].ai)}`, read(rocks[0]), rocks[0].index === null ? 'Add iron to get the chlorite index, and the plot.' : `Chlorite index ${whole(rocks[0].index)}.`)] : []), ...(plotted.length ? [figure({ box: { dots: plotted } })] : []),
					...(rocks.length > 1 ? [table(['', 'Alteration', 'Chlorite', 'Looks', 'Weathering'], rocks.map(rock => [rock.name, String(whole(rock.ai)), rock.index === null ? '\u2013' : String(whole(rock.index)), rock.ai > 85 ? 'Strongly altered' : rock.ai > 65 ? 'Altered' : rock.ai < 20 ? 'Albite or carbonate' : rock.values.Na2O < 1 ? 'Low sodium' : 'Fresh', rock.weathering === null ? '\u2013' : String(whole(rock.weathering))]))] : rocks[0].weathering === null ? [] : [result('', `Weathering index (CIA) ${whole(rocks[0].weathering)}. Fresh igneous rock is about 45 to 55, and 100 is all clay. It counts every bit of CaO, so carbonate pulls it down.`)]), ...note('The boxes are where fresh volcanic rocks usually plot, from Large and others (2001).')];
			} },

		gains: { name: 'Gains and losses', about: 'Compares an altered rock with a fresh one, and finds what really came in and went out.', fields: () => [pasteBox('gain-rows', 'Element, fresh and altered on each row', 'SiO2 70 74\nTiO2 0.6 0.5\nAl2O3 15 12.5\nK2O 2 3', 8), box('gain-still', 'What stayed put', 'Al2O3 TiO2', 'text'),
			example('gains', { 'gain-rows': 'SiO2 71.2 74.6\nTiO2 0.36 0.30\nAl2O3 14.1 11.8\nMgO 1.1 1.3\nCaO 1.9 0.2\nNa2O 3.8 0.3\nK2O 2.7 4.1\nZr 210 176\nAs 4 85', 'gain-still': 'Al2O3 TiO2 Zr' })],
			answer() {
				if (!lines('gain-rows').length) return problem('Paste a fresh rock and an altered one, or fill in the example.');
				const fresh = {}, altered = {}, bad = [];
				for (const line of lines('gain-rows')) { const [name, ...rest] = Chemistry.cells(line), [one, two] = rest.filter(cell => Chemistry.reading(cell)).map(cell => Chemistry.reading(cell).value); if (!name || Chemistry.reading(name) || two === undefined || one < 0 || two < 0) { bad.push(line); continue; } fresh[name] = one; altered[name] = two; }
				const find = word => Object.keys(fresh).find(name => name.toLowerCase() === word.toLowerCase()), asked = (typed('gain-still') || 'Al2O3 TiO2').split(/[\s,;]+/).filter(Boolean), still = asked.map(find).filter(name => name && fresh[name] > 0 && altered[name] > 0), pretty = name => OXIDES.includes(name) ? sub(name) : name;
				if (!Object.keys(fresh).length) return problem('No rows could be read. Each needs a name and two numbers.');
				if (!still.length) return problem(`Say what stayed put. ${asked.join(' or ')} ${asked.length > 1 ? 'aren\u2019t' : 'isn\u2019t'} in the list, or ${asked.length > 1 ? 'are' : 'is'} zero.`);
				const { scale, massChange, spread, changes } = Chemistry.gains(fresh, altered, still), names = Object.keys(fresh).sort((a, b) => still.includes(b) - still.includes(a)), plotted = names.filter(name => fresh[name] > 0 && altered[name] > 0).slice(0, 12), signed = value => `${value > 0 ? '+' : value < 0 ? '\u2212' : ''}${say(Math.abs(value))}`;
				return [result(Math.abs(massChange) < 2 ? 'About the same mass' : `${massChange > 0 ? 'Gained' : 'Lost'} ${say(Math.abs(whole(massChange)))}% of its mass`, `100 g of fresh rock became ${whole(scale * 100)} g.`, still.length > 1 ? spread > 15 ? `But ${still.map(pretty).join(', ')} don\u2019t agree, by ${whole(spread)}%. Either one moved, or these weren\u2019t the same rock to start with.` : `${still.map(pretty).join(', ')} agree to within ${Math.max(1, whole(spread))}%, which is a good sign.` : 'It\u2019s based on one element. Add another to check it.'), figure({ isocon: { rows: plotted.map(name => ({ name: pretty(name), fresh: fresh[name], altered: altered[name] })), scale, still: still.map(pretty) } }),
					table(['', 'Fresh', 'Altered', 'Real change', '%'], names.map(name => { const { change, percent } = changes[name], look = still.includes(name) ? '' : percent > 5 ? 'gained' : percent < -5 ? 'lost' : ''; return [pretty(name), say(fresh[name]), say(altered[name]), { textContent: still.includes(name) ? 'Stayed' : signed(Number(change.toPrecision(3))), className: look }, still.includes(name) || !Number.isFinite(percent) ? '' : `${signed(whole(percent))}%`]; })),
					...note(`${bad.length ? `${many(bad.length, 'row')} couldn\u2019t be read. ` : ''}The real change is in grams for each 100 g of fresh rock, or in ppm of fresh rock. Changes under about 10% are usually just scatter.`)];
			} },

		checks: { name: 'Lab checks', about: 'Checks a lab\u2019s standards, blanks and duplicates.', fields: () => { const kind = data.typed['check-kind'] ?? 'standard', again = () => showTool('checks'); return [pills('check-kind', 'What you\u2019re checking', [['standard', 'A standard'], ['blank', 'Blanks'], ['pair', 'Duplicates']], again),
			...(kind === 'standard' ? [pair(box('standard-value', 'What it should be', '2.5'), box('standard-spread', 'One standard deviation', '0.08')), pasteBox('standard-rows', 'Its results, in the order they were run', '2.46\n2.55\n2.49'), example('checks', { 'standard-value': '2.5', 'standard-spread': '0.08', 'standard-rows': '2.46\n2.55\n2.49\n2.58\n2.44\n2.52\n2.68\n2.69\n2.51\n2.47' })]
				: kind === 'blank' ? [box('blank-limit', 'Detection limit', '0.005'), pasteBox('blank-rows', 'The blanks\u2019 results, in order', '<0.005\n<0.005\n0.006'), example('checks', { 'blank-limit': '0.005', 'blank-rows': '<0.005\n<0.005\n0.006\n<0.005\n0.041\n<0.005' })]
					: [pasteBox('pair-rows', 'The two results on each row', '1.20 1.31\n0.45 0.41'), example('checks', { 'pair-rows': '1.20 1.31\n0.45 0.41\n3.60 3.12\n0.88 0.95\n12.4 9.1\n0.22 0.25\n2.05 2.11\n5.4 6.2' })])]; },
			answer() {
				const kind = data.typed['check-kind'] ?? 'standard', readings = id => lines(id).map(line => Chemistry.cells(line).map(Chemistry.reading).filter(Boolean)).filter(row => row.length);
				if (kind === 'pair') {
					const pairs = readings('pair-rows').filter(row => row.length > 1).map(row => row.slice(-2)), good = pairs.filter(row => row.every(({ under, value }) => !under && value > 0)).map(row => row.map(({ value }) => value));
					if (good.length < 3) return problem('Paste at least three pairs, both above the detection limit.');
					const spread = Chemistry.pairSpread(good), worst = good.map(([a, b]) => ({ a, b, off: 200 * Math.abs(a - b) / (a + b) })).sort((x, y) => y.off - x.off), lean = 100 * (Math.exp(Chemistry.mean(good.map(([a, b]) => Math.log(b / a)))) - 1);
					return [result(`Results repeat to about \u00b1${say(Number(spread.toPrecision(2)))}%`, `From ${good.length} pairs. Two times in three, a result is within that of the true value.`, 'Pulp duplicates, split from the same powder, should be tight: often under 10%. Two halves of core with coarse gold can be 40% or more, and that\u2019s the rock, not the lab.', Math.abs(lean) > 5 && good.length > 7 ? `The second result runs ${whole(Math.abs(lean))}% ${lean > 0 ? 'higher' : 'lower'} on average. A lean like that shouldn\u2019t happen by chance too often, so ask why.` : ''),
						table(['First', 'Second', 'Apart'], worst.slice(0, 20).map(({ a, b, off }) => [say(a), say(b), `${whole(off)}%`])), ...note(`Worst first. ${pairs.length > good.length ? `${many(pairs.length - good.length, 'pair')} under the limit left out.` : ''} The spread is the average coefficient of variation.`)];
				}
				if (kind === 'blank') {
					const limit = number('blank-limit'), rows = readings('blank-rows').map(row => row.at(-1));
					if (!(limit > 0)) return problem('Type the detection limit.');
					if (!rows.length) return problem('Paste the blanks\u2019 results.');
					const dirty = rows.map((row, i) => ({ ...row, at: i + 1 })).filter(({ value, under }) => !under && value > 5 * limit);
					return [result(dirty.length ? `${many(dirty.length, 'blank')} ${dirty.length === 1 ? 'isn\u2019t' : 'aren\u2019t'} clean` : 'They\u2019re clean', dirty.length ? `Number ${dirty.map(({ at, value }) => `${at} (${say(value)})`).join(', ')}. Look at the sample just before: if it\u2019s rich, some of it carried over, and the next real samples may have it too.` : `None of the ${rows.length} is over five times the limit.`), ...note(`This fails a blank at over five times the limit (${say(5 * limit)}), which is a common rule. Yours may differ.`)];
				}
				const expected = number('standard-value'), deviation = number('standard-spread'), values = readings('standard-rows').map(row => row.at(-1).value);
				if (!(expected > 0) || !(deviation > 0)) return problem('Type what the standard should be, and its standard deviation. Both are on its certificate.');
				if (!values.length) return problem('Paste the results.');
				const { off, failed, bias } = Chemistry.checkStandard(values, expected, deviation), bad = failed.map((why, i) => ({ why, at: i + 1, value: values[i] })).filter(({ why }) => why), oneSide = Math.max(off.filter(z => z > 0).length, off.filter(z => z < 0).length), leans = values.length > 7 && oneSide / values.length >= 0.85;
				return [result(bad.length ? `${bad.length} of ${values.length} fail` : `All ${values.length} pass`, bad.length ? `Number ${bad.map(({ at, value, why }) => `${at} (${say(value)}${why === 'pair' ? ', two together' : ''})`).join(', ')}. Rule out a swapped sample first, then redo the samples around ${bad.length === 1 ? 'it' : 'them'}.` : '', `On average, it reads ${Math.abs(bias) < 0.05 ? 'dead on' : `${say(Number(Math.abs(bias).toPrecision(2)))}% ${bias > 0 ? 'high' : 'low'}`}.`, leans ? `${oneSide} of ${values.length} are on the same side, so the lab leans. Ask about it, even though most pass.` : ''), figure({ control: { off, failed } }), ...note('It fails past 3 standard deviations, or when two in a row are past 2 on the same side.')];
			} },

		background: { name: 'Background', about: 'Finds what\u2019s normal in a set of samples, and which ones stand out.', fields: () => [pasteBox('background-rows', 'One result on each row. A sample\u2019s name can go first', 'S-01 22\nS-02 31\nS-03 18', 8), pills('background-logs', 'Work it out on', [['', 'A log scale'], ['no', 'The plain numbers']]),
			example('background', { 'background-rows': ['22 31 18 27 35 24 41 29 16 33 26 38 21 30 45 19 28 36 25 140 32 23 88 34 20 27 39 210 17 30'].flatMap(list => list.split(' ')).map((value, i) => `S-${String(i + 1).padStart(2, '0')} ${value}`).join('\n') })],
			answer() {
				const rows = lines('background-rows').map(line => { const all = Chemistry.cells(line), read = Chemistry.reading(all.at(-1)); return read && { name: all.slice(0, -1).join(' '), ...read }; }).filter(Boolean), values = rows.map(({ value }) => value), logs = data.typed['background-logs'] !== 'no', under = rows.filter(row => row.under).length;
				if (values.length < 10) return problem(`Paste at least 10 results${values.length ? `. There are ${values.length} so far` : ', or fill in the example'}. More is better: with under 30, this is a rough guess.`);
				if (logs && values.some(value => value <= 0)) return problem('A log scale can\u2019t use zero or less. Use the plain numbers, or write zeros as under the limit, like <5.');
				if (under > values.length / 2) return problem('More than half are under the detection limit, so there\u2019s no telling what\u2019s normal. A better method would help.');
				const { median, threshold, flat } = Chemistry.threshold(values, logs);
				if (flat) return problem('More than half the results are the same number, so there\u2019s no spread to measure.');
				const above = rows.map((row, i) => ({ ...row, at: i + 1 })).filter(({ value }) => value > threshold).sort((a, b) => b.value - a.value);
				return [result(`Look above ${say(threshold)}`, `The middle one is ${say(median)}. ${above.length ? `${above.length} of ${values.length} are above the line.` : 'None are above the line.'}`, 'If they\u2019re from more than one rock or soil type, do each by itself.'), figure({ counts: { values, cut: threshold, logs } }), ...(above.length ? [table(['Sample', 'Result', 'Times the middle'], above.slice(0, 50).map(({ name, at, value }) => [name || `Row ${at}`, say(value), `${say(value / median)}\u00d7`]))] : []), ...note(`${underNote(under)}The line is the median plus two spreads, using the median absolute deviation, so high results can\u2019t drag it up.`)];
			} },
	};
	function select(id, name, options) { const made = el('select', { id: `box-${id}`, onchange() { data.typed[id] = this.value; keep(); showAnswer(); } }, ...options.map(([value, textContent]) => el('option', { value, textContent }))); made.value = typed(id); return el('div', {}, el('label', { htmlFor: `box-${id}`, textContent: name }), made); }

	start(TOOLS);
})();
