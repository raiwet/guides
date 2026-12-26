(function () {
	const { say } = Figures, { lower, clueWords } = Practice, { FAMILIES, DEPOSITS, COMMODITIES, CLUES, nameOfClue, find, commodityOf, nameOf, sourcesOf, match, apart } = Deposits;

	// The lessons, the problems and the tabs are the shared part of every guide: learn.js
	const learn = Learn({ key: 'deposit-guide' }), { $, el, data, keep, start, box, pasteBox, result, problem, showTool, showAnswer, showView } = learn;
	const parts = ToolParts(learn), { pair, trio, note, table, example, UNREAD } = parts, pick = parts.select, { read, given, or, unread, needs } = Amounts(parts.typed);  // given: 1,500 is fifteen hundred

	// ── Pieces the pages share ───────────────────
	const figure = spec => { const [name] = Object.keys(spec); return el('figure', { className: 'figure', innerHTML: Figures[name](spec[name]) }); };
	const byName = list => [...list].sort((a, b) => a.name < b.name ? -1 : 1);
	const typed = (id, start) => data.typed[id] ?? start;
	const paragraph = (textContent, className = '') => el('p', { className, textContent });
	const bullets = list => el('ul', {}, ...list.map(textContent => el('li', { textContent })));
	const go = (label, tool, values) => el('button', { type: 'button', className: 'go', textContent: label, onclick() { open(tool, values); } });
	const toDeposit = ({ id, name }) => go(name, 'deposits', { deposit: id });
	const toCommodity = id => commodityOf(id) ? go(nameOf(id), 'commodities', { commodity: id }) : el('span', { className: 'muted', textContent: nameOf(id) });
	const toMineral = name => el('a', { href: `/mineral-identifier/?mineral=${name.toLowerCase().replace(/ /g, '-')}`, textContent: name });
	const minerals = names => el('p', {}, ...names.flatMap((name, i) => i ? [', ', toMineral(name)] : [toMineral(name)]));
	const row = (...inside) => el('div', { className: 'go-row' }, ...inside);
	const facts = pairs => el('dl', { className: 'facts' }, ...pairs.map(([name, value]) => el('div', {}, el('dt', { textContent: name }), el('dd', { textContent: value }))));
	function open(tool, values) { Object.assign(data.typed, values); keep(); showTool(tool); showView('tools'); scrollTo(0, 0); }
	function select(id, name, groups, first) {
		const made = el('select', { id: `box-${id}`, onchange() { data.typed[id] = this.value; keep(); showAnswer(); } }, ...groups.map(([label, options]) => label ? el('optgroup', { label }, ...options) : options).flat());
		made.value = typed(id, first);
		return el('div', {}, el('label', { htmlFor: `box-${id}`, textContent: name }), made);
	}
	const option = ({ id, name }) => el('option', { value: id, textContent: name });
	const allDeposits = () => Object.entries(FAMILIES).map(([id, { name }]) => [name, byName(DEPOSITS.filter(({ family }) => family === id)).map(option)]);
	const FIRST = 'orogenic';
	const names = list => list.map(({ name }) => [name, name]), capital = text => text.charAt(0).toUpperCase() + text.slice(1), chosen = (id, list) => list.find(({ name }) => name === typed(id)) ?? list[0];
	// The answer to a list of facts: a heading, then a part for each
	const card = (title, ...inside) => el('div', { className: 'card' }, el('h2', { textContent: title }), ...inside);
	const item = (title, ...inside) => el('div', { className: 'guess' }, el('h3', { textContent: title }), ...inside.filter(Boolean).map(one => typeof one === 'string' ? paragraph(one) : one));
	const ticks = (name, all) => el('div', { className: 'choices' }, ...all.map(value => el('label', {}, el('input', { type: 'checkbox', name, value, checked: typed(name, []).includes(value), onchange() { data.typed[name] = [...document.querySelectorAll(`[name="${name}"]:checked`)].map(input => input.value); keep(); showAnswer(); } }), el('span', { textContent: value }))));
	const round = value => say(Number(value.toPrecision(3))), inSize = value => value >= 1e9 ? `${round(value / 1e9)} billion` : value >= 1e6 ? `${round(value / 1e6)} million` : round(value);
	const SIDE = { below: 'smaller than usual', inside: 'about usual', above: 'bigger than usual' }, RICH = { below: 'poorer than usual', inside: 'about usual', above: 'richer than usual' };

	const TOOLS = {
		deposits: { name: 'By deposit', about: 'What each kind of deposit looks like, how it got there, and how to find it.', fields: () => [select('deposit', 'Deposit', allDeposits(), FIRST)],
			answer() {
				const deposit = find(typed('deposit', FIRST)) ?? find(FIRST), { name, family, main, also, what, how, size, grade, rocks, shape, alteration, look, trap, survey, places, alike } = deposit;
				return [el('div', { className: 'card' }, el('h2', { textContent: name }), paragraph(FAMILIES[family].name, 'family'), paragraph(what), figure({ section: { id: deposit.id } }), paragraph('A sketch, not to scale. Ore is gold-coloured, whatever the metal.', 'muted key-note'),
					el('h3', { textContent: 'Mined for' }), row(...main.map(toCommodity)), ...(also.length ? [paragraph('And sometimes:', 'muted'), row(...also.map(toCommodity))] : []),
					el('h3', { textContent: 'How it got there' }), paragraph(how), facts([['Rocks', rocks], ['Shape', shape], ['Alteration', alteration], ['Size', size], ['Grade', grade]]),
					el('h3', { textContent: 'What to look for' }), bullets(look), el('h3', { textContent: 'What fools people' }), paragraph(trap), el('h3', { textContent: 'What surveys see' }), paragraph(survey),
					el('h3', { textContent: 'Minerals' }), minerals(deposit.minerals), el('h3', { textContent: 'Known ones' }), paragraph(`${places}.`),
					el('h3', { textContent: 'Mistaken for' }), ...alike.map(find).map(other => el('div', { className: 'guess' }, el('button', { type: 'button', className: 'link', textContent: other.name, onclick() { open('compare', { one: deposit.id, other: other.id }); } }), paragraph(`That one has: ${clueWords(apart(other, deposit).slice(0, 3))}.`, 'muted'))))];
			} },

		commodities: { name: 'By commodity', about: 'Where each metal or mineral comes from, and what it’s used for.', fields: () => [select('commodity', 'Commodity', [['', byName(COMMODITIES).map(option)]], 'gold')],
			answer() {
				const commodity = commodityOf(typed('commodity', 'gold')) ?? commodityOf('gold'), { id, name, symbol, crust, uses, note } = commodity, { main, also } = sourcesOf(id);
				return [el('div', { className: 'card' }, el('h2', { textContent: `${name}${symbol && id !== 'diamonds' ? ` (${symbol})` : ''}` }), paragraph(uses), paragraph(note), ...(crust ? [paragraph(`Ordinary rock has about ${crust >= 1000 ? `${say(crust / 1e4)}%` : crust < 0.1 ? `${say(crust * 1000)} ppb` : `${say(crust)} ppm`}.`, 'muted')] : []),
					el('h3', { textContent: 'Minerals it comes from' }), minerals(commodity.minerals),
					...(main.length ? [el('h3', { textContent: 'Mined from' }), ...main.map(deposit => el('div', { className: 'guess' }, el('button', { type: 'button', className: 'link', textContent: deposit.name, onclick() { open('deposits', { deposit: deposit.id }); } }), paragraph(deposit.grade)))] : []),
					...(also.length ? [el('h3', { textContent: main.length ? 'Also comes along in' : 'Comes along in' }), row(...also.map(toDeposit))] : []))];
			} },

		which: { name: 'Identify a deposit', about: 'Tick what you see, and it ranks the deposits that fit. It’s for practice, not proof.', fields() {
			const picked = typed('clues', []);
			return [...CLUES.map(({ title, clues }) => el('details', { className: 'clue-group', open: title === CLUES[0].title || clues.some(([id]) => picked.includes(id)) }, el('summary', { textContent: title }), el('div', { className: 'choices' }, ...clues.map(([id, name]) => el('label', {}, el('input', { type: 'checkbox', name: 'clue', value: id, checked: picked.includes(id), onchange() { data.typed.clues = [...document.querySelectorAll('[name="clue"]:checked')].map(input => input.value); keep(); showAnswer(); } }), el('span', { textContent: name })))))),
				el('div', { className: 'row clue-bar' }, el('button', { type: 'button', className: 'main', id: 'see-fits', onclick() { $('tool-answer').scrollIntoView({ block: 'start' }); } }), el('button', { type: 'button', id: 'clear-clues', textContent: 'Clear', onclick() { data.typed.clues = []; keep(); showTool('which'); } }))];
		},
			// The answer is below a long list on a phone, so a button there keeps the best guess in view
			after() { const best = document.querySelector('#tool-answer .result')?.textContent; $('see-fits').textContent = best ?? 'Nothing ticked yet'; $('see-fits').disabled = !best; },
			answer() {
				const picked = typed('clues', []).filter(id => nameOfClue[id]);
				if (!picked.length) return problem('Tick a few clues. Start with the rock and the shape.');
				const all = match(picked).filter(({ score }) => score > 0), [first, second] = all;
				if (!all.length) return problem('Nothing here fits those together. Take back the one you’re least sure of. It may also be a mix of two, or a kind that isn’t in the list.');
				const isClear = picked.length > 2 && first.score - (second?.score ?? 0) >= 2;
				return [result(isClear ? first.deposit.name : 'Not clear yet', isClear ? 'It fits best. Look for what would rule it out.' : second ? `It could be ${lower(first.deposit.name)} or ${lower(second.deposit.name)}. To tell them apart, look for: ${clueWords([...apart(first.deposit, second.deposit).filter(id => !picked.includes(id)).slice(0, 2), ...apart(second.deposit, first.deposit).filter(id => !picked.includes(id)).slice(0, 2)]) || 'anything else you can see'}.` : `${first.deposit.name} fits, but that’s on very little. Tick more.`),
					el('div', { className: 'card' }, ...all.slice(0, 5).map(({ deposit, fits, can, not }) => el('div', { className: 'guess' }, el('button', { type: 'button', className: 'link', textContent: deposit.name, onclick() { open('deposits', { deposit: deposit.id }); } }), ...(fits.length ? [paragraph(`Known for: ${clueWords(fits)}.`)] : []), ...(can.length ? [paragraph(`Can have: ${clueWords(can)}.`)] : []), ...(not.length ? [paragraph(`Doesn’t explain: ${clueWords(not)}.`, 'muted')] : []))))];
			} },

		compare: { name: 'Compare', about: 'Two deposits side by side, starting with what tells them apart.', fields: () => [select('one', 'First', allDeposits(), 'vms'), select('other', 'Second', allDeposits(), 'sedex')],
			answer() {
				const one = find(typed('one', 'vms')) ?? find('vms'), other = find(typed('other', 'sedex')) ?? find('sedex');
				if (one === other) return problem('That’s the same one twice. Change either side.');
				const side = (title, left, right) => el('div', { className: 'compare-line' }, el('h4', { textContent: title }), el('div', { className: 'compare-pair' }, el('div', {}, left), el('div', {}, right))), only = (a, b) => clueWords(apart(a, b)).replace(/^./, letter => letter.toUpperCase()) || '–';
				return [el('div', { className: 'card' }, el('div', { className: 'compare-pair' }, el('h3', { textContent: one.name }), el('h3', { textContent: other.name })), side('Only this one is known for', only(one, other), only(other, one)), el('div', { className: 'compare-pair' }, figure({ section: { id: one.id, quiet: true } }), figure({ section: { id: other.id, quiet: true } })),
					...[['shape', 'Shape'], ['rocks', 'Rocks'], ['alteration', 'Alteration'], ['how', 'How it got there'], ['size', 'Size'], ['grade', 'Grade'], ['survey', 'What surveys see']].map(([id, title]) => side(title, one[id], other[id])), row(toDeposit(one), toDeposit(other)))];
			} },

		metal: { name: 'Contained metal', about: 'How much metal a deposit holds, from its size and grade.', fields: () => [select('metal', 'Metal', [['', byName(COMMODITIES.filter(({ sold }) => sold)).map(option)]], 'gold'), pair(box('tonnes', 'Million tonnes', '5'), box('grade', gradeUnit() === 'g/t' ? 'Grade, g/t' : 'Grade, %', '2'))], after: () => { const label = document.querySelector('label[for="box-grade"]'); if (label) label.textContent = `Grade, ${gradeUnit()}`; },
			answer() {
				const { name, sold: [unit, each], id } = commodityOf(typed('metal', 'gold')), size = given('tonnes'), grade = given('grade'), unitOf = gradeUnit();
				if (size === null || grade === null) return problem('Type the size and the grade.');
				if (!(size > 0) || !(grade > 0)) return problem('Both have to be numbers above zero.');
				if (unitOf === '%' && grade > 100) return problem('A grade can’t be over 100%.');
				const tonnes = size * 1e6 * grade * (unitOf === '%' ? 0.01 : 1e-6), much = (value, word) => `${value >= 1e9 ? `${say(value / 1e9)} billion` : value >= 1e6 ? `${say(value / 1e6)} million` : say(value)} ${word}`, times = commodityOf(id).crust && grade * (unitOf === '%' ? 1e4 : 1) / commodityOf(id).crust;
				return [result(much(tonnes * each, { oz: 'ounces', lb: 'pounds', t: 'tonnes' }[unit]), ...(unit === 't' ? [] : [`That’s ${much(tonnes, 'tonnes')} of ${lower(name)}.`]), `It’s all that’s in the ground. A mine recovers less: some is left behind, and some is lost in the mill.`, times ? `The grade is about ${say(Number(times.toPrecision(2)))} times what ordinary rock has.` : ''),
					...(id === 'copper' ? [figure({ worth: { unit: '% copper', spot: { tonnes: size, grade }, known: [{ name: 'Typical porphyry', tonnes: 240, grade: 0.44 }, { name: 'Abitibi sulphide', tonnes: 9.2, grade: 1.47 }] } })] : []),
					...(['uranium', 'lithium', 'potash', 'titanium', 'niobium', 'chromium', 'tungsten', 'aluminum'].includes(id) ? [paragraph('Check what the grade is written as. These are often given as an oxide, and then so is the answer.', 'muted')] : [])];
			} },

		kinds: { name: 'Deposit subtypes', about: 'The types of porphyry, massive sulphide, skarn and others, and how to tell which one you have.', fields: () => [pick('family', 'Group', Facts.KINDS.map(({ id, name }) => [id, name]))],
			answer() { const { name, ask, kinds, deposit } = Facts.KINDS.find(({ id }) => id === typed('family')) ?? Facts.KINDS[0]; return [card(name, paragraph(ask, 'family'), ...kinds.map(({ name, what, clue, where }) => item(name, `From: ${lower(what)}.`, `Look for: ${lower(clue)}.`, note(`${where}.`))), row(toDeposit(find(deposit))))]; } },

		near: { name: 'Associated deposits', about: 'You’ve found one kind. Here’s what else is worth checking for, and where.', fields: () => [select('found', 'You’ve found', allDeposits(), 'porphyry')],
			answer() {
				const one = find(typed('found', 'porphyry')) ?? find('porphyry'), all = Facts.near(one.id);
				if (!all.length) return [result('Nothing that’s closely tied', 'Look for more of the same kind. They often come in groups.'), row(toDeposit(one))];
				return [card(`Near ${lower(one.name)}`, ...all.map(({ id, how, back }) => item(find(id).name, how ? `Look ${how}.` : `This one can turn up ${back}. So check whether you’re on the edge of something else.`, row(go('See its page', 'deposits', { deposit: id })))), note('And look for more of the same kind. They often come in groups.'))];
			} },

		alteration: { name: 'Alteration', about: 'Tick the new minerals, and it says what the fluid was like and where that happens.', fields: () => [ticks('altered', [...new Set(Facts.ALTERATION.flatMap(({ minerals }) => minerals))])],
			answer() {
				const picked = typed('altered', []);
				if (!picked.length) return problem('Tick a mineral or two that weren’t in the rock to begin with.');
				const all = Facts.ALTERATION.map(one => ({ ...one, has: one.minerals.filter(name => picked.includes(name)) })).filter(({ has }) => has.length).sort((a, b) => b.has.length - a.has.length), [first, second] = all, isTie = second && second.has.length === first.has.length;
				return [result(isTie ? 'More than one fits' : first.name, isTie ? 'They may be from different times, or one over another. See what cuts what.' : `The fluid was ${first.says}.`),
					card('What fits', ...all.slice(0, 5).map(({ name, has, minerals, says, where }) => item(name, `You ticked: ${has.map(lower).join(', ')}.`, `The fluid was ${says}.`, `${where}.`, has.length < minerals.length && note(`Look for the rest: ${minerals.filter(one => !has.includes(one)).map(lower).join(', ')}.`))))];
			} },

		textures: { name: 'Ore textures', about: 'What ore looks like up close, and what that says about how it got there.', fields: () => [pick('texture', 'Texture', names(Facts.TEXTURES))],
			answer() { const { name, draw, what, means } = chosen('texture', Facts.TEXTURES); return [card(name, figure({ texture: { draw } }), paragraph('Ore is gold-coloured, whatever the metal.', 'muted key-note'), paragraph(`${capital(what)}.`), el('h3', { textContent: 'What it means' }), paragraph(`${means}.`))]; } },

		next: { name: 'Drill follow-up', about: 'What you hit, what it likely means, and what to try next.', fields: () => [pick('drilled', 'You’re drilling', [...new Set(Facts.NEXT.map(({ deposit }) => deposit))].map(id => [id, find(id).name]))],
			answer() { const id = typed('drilled') || Facts.NEXT[0].deposit; return [card(find(id).name, ...Facts.NEXT.filter(({ deposit }) => deposit === id).map(({ hit, means, next, not }) => item(hit, `${means}.`, el('p', {}, el('b', { textContent: 'Next: ' }), `${lower(next)}.`), note(`Don’t: ${lower(not)}.`))), row(toDeposit(find(id)))), note('It’s a start for a conversation, not a drill plan. Your own maps and sections come first.')]; } },

		size: { name: 'Tonnage estimate', about: 'Tonnes from a few measurements, and how that compares with others of its kind.', fields: () => [pick('size-kind', 'Kind', Facts.TYPICAL.map(({ id }) => [id, find(id).name]), 'vms', () => showTool('size')), trio(box('size-long', 'Length, m', '400'), box('size-deep', 'Depth, m', '250'), box('size-thick', 'Thickness, m', '8')), trio(box('size-density', 'Tonnes in 1 m³', '2.8'), box('size-full', 'How full, %', '70'), box('size-grade', `Grade, ${typicalOf().unit.split(' ')[0]}`, 'Optional')),
			example('size', { 'size-kind': 'vms', 'size-long': '420', 'size-deep': '300', 'size-thick': '9', 'size-density': '4.2', 'size-full': '65', 'size-grade': '6.5' })],
			answer() {
				const ids = ['size-long', 'size-deep', 'size-thick'], { id, unit, size, grade, middle } = typicalOf(), full = or('size-full', 70), density = or('size-density', 2.8), percent = given('size-grade'), per = unit.startsWith('%') ? '%' : 'g/t';
				if (ids.every(id => given(id) === null)) return problem('Type how long, deep and thick it is.');
				if (unread([...ids, 'size-density', 'size-full', 'size-grade'])) return problem(UNREAD);
				if (needs(ids) || !(density > 0) || !(full > 0)) return problem('It needs a length, a depth and a thickness, all above zero.');
				if (full > 100) return problem('It can’t be more than 100% full.');
				if (density > 8) return problem('No ore is that heavy. Ordinary rock is about 2.7, and solid sulphide about 4.5.');
				if (percent !== null && (percent < 0 || (per === '%' && percent > 100))) return problem('That grade can’t be right.');
				const tonnes = Sums.tonnes({ long: given('size-long'), wide: given('size-deep'), thick: given('size-thick'), density, full: full / 100 }), mt = tonnes / 1e6, metal = percent ? Sums.metal(tonnes, percent, per) : 0;
				return [result(mt >= 0.001 ? `${round(mt)} Mt` : `${round(tonnes)} tonnes`, `For ${lower(find(id).name)}, that’s ${SIDE[Sums.beside(mt, size)]}: they mostly run ${say(size[0])} to ${say(size[1])} Mt.`,
						metal ? `It holds ${per === 'g/t' ? `${inSize(Sums.ounces(metal))} ounces` : `${inSize(metal)} tonnes`} of ${unit.replace(/^\S+ /, '')}. The grade is ${RICH[Sums.beside(percent, grade)]}: ${say(grade[0])} to ${say(grade[1])}${per === '%' ? '%' : ' g/t'} is common.` : ''),
					...(metal && mt >= 0.0001 ? [figure({ worth: { unit, spot: { tonnes: mt, grade: percent }, known: middle ? [{ name: 'A typical one', tonnes: middle[0], grade: middle[1] }] : [{ name: 'Small and poor', tonnes: size[0], grade: grade[0] }, { name: 'Big and rich', tonnes: size[1], grade: grade[1] }] } })] : []),
					note(`It uses true thickness, and ${say(density)} tonnes a cubic metre, and says ${say(full)}% of the box is ore. A few holes can’t give you a resource, so don’t publish this as one.`)];
			} },

		rank: { name: 'Rank deposits', about: 'Puts a list of deposits in order by how much metal they hold.', fields: () => [pick('rank-unit', 'Grades are in', [['%', '%'], ['g/t', 'g/t']]), pasteBox('rank-rows', 'A name, then Mt, then grade, on each line', 'North zone 12 1.8\nSouth zone 45 0.6'),
			example('rank', { 'rank-unit': '%', 'rank-rows': 'North zone 12 1.8\nSouth zone 45 0.6\nHilltop 3.2 4.1\nLake lens 0.9 7.5' })],
			answer() {
				const unit = typed('rank-unit', '%'), lines = String(typed('rank-rows', '')).split('\n').filter(line => /\S/.test(line)), rows = [], bad = [];
				if (!lines.length) return problem('Paste a few deposits, or fill in the example.');
				for (const line of lines) {
					const cells = line.trim().split(/\s+/), [size, grade] = cells.slice(-2).map(cell => read(cell.replace(/(mt|%|g\/t)$/i, '')));
					if (cells.length < 2 || !(size > 0) || !(grade > 0) || (unit === '%' && grade > 100)) bad.push(line); else rows.push({ name: cells.slice(0, -2).join(' ') || `Row ${rows.length + 1}`, size, grade, metal: Sums.metal(size * 1e6, grade, unit) });
				}
				if (!rows.length) return problem('None of those could be read. Put the name first, then the size in Mt, then the grade.');
				rows.sort((a, b) => b.metal - a.metal);
				const all = rows.reduce((sum, { metal }) => sum + metal, 0), write = metal => unit === '%' ? `${inSize(metal)} t` : `${inSize(Sums.ounces(metal))} oz`, [first] = rows, richest = rows.reduce((a, b) => b.grade > a.grade ? b : a);
				return [result(`${first.name} holds the most`, `${write(first.metal)}, which is ${Math.round(first.metal / all * 100)}% of the total.`, richest === first ? 'It’s the richest, too.' : `${richest.name} is richer, but ${first.name} holds ${round(first.metal / richest.metal)} times as much.`),
					figure({ rows: { label: 'Metal in each', rows: rows.slice(0, 10).map(({ name, metal }, i) => ({ name: name.slice(0, 34), value: metal, note: write(metal), look: i ? 'fill-soft' : 'fill-main' })) } }), table(['Name', 'Mt', unit, 'Metal'], rows.map(({ name, size, grade, metal }) => [name, say(size), say(grade), write(metal)])),
					...(bad.length ? [note(`Couldn’t read: ${bad.slice(0, 3).map(line => `“${line.trim().slice(0, 40)}”`).join(', ')}.`)] : []), note('Only compare deposits of the same metal. How deep they are, and how easily the metal comes out, can turn this order around.')];
			} },

		written: { name: 'Grade conversion', about: 'Turns U₃O₈ into U, Li₂O into LCE, and others like them.', fields() { const { forms } = writtenOf(); return [pick('written-metal', 'Metal', Facts.WRITTEN.map(({ id, name }) => [id, name]), 'uranium', () => { delete data.typed['written-form']; keep(); showTool('written'); }), pair(box('written-grade', 'Amount', '0.5'), pick('written-form', 'Written as', forms.map(([form]) => [form, form]), forms[1][0])), pick('written-unit', 'In', [['%', '%'], ['ppm', 'ppm or g/t'], ['tonnes', 'tonnes']])]; },
			answer() {
				const { name, forms } = writtenOf(), amount = given('written-grade'), form = forms.find(([one]) => one === typed('written-form')) ?? forms[1], unit = typed('written-unit', '%');
				if (amount === null) return problem('Type an amount.');
				if (!(amount >= 0)) return problem(UNREAD);
				if (unit === '%' && amount > 100) return problem('That’s more than 100%.');
				const write = value => `${round(value)}${unit === '%' ? '%' : ` ${unit}`}`, metal = Sums.convert(amount, form[1], 1), other = form === forms[0] ? forms[1] : forms[0];
				return [result(`${write(Sums.convert(amount, form[1], other[1]))} ${other[0]}`, `${write(amount)} ${form[0]} holds ${write(metal)} ${name.toLowerCase()}.`, unit === '%' ? `That’s ${round(metal * 1e4)} ppm of the element.` : ''),
					table(['Written as', 'Amount', 'Share that’s metal'], forms.map(([one, share]) => { const value = Sums.convert(amount, form[1], share); return [one, unit === '%' && value > 100 ? 'Not possible' : write(value), `${say(share * 100)}%`]; })), ...(name === 'Lithium' ? [note('LCE is lithium carbonate equivalent. Companies use it to add up different kinds of lithium.')] : [])];
			} },

		blanket: { name: 'Supergene enrichment', about: 'How rich the layer under a leached cap could be, if the copper from above went into it.', fields: () => [pair(box('blanket-fresh', 'Fresh rock, % copper', '0.4'), box('blanket-top', 'Leached cap, %', '0.05')), trio(box('blanket-cap', 'Cap, m', '80'), box('blanket-layer', 'Layer, m', '40'), box('blanket-kept', 'Stayed, %', '100')), example('blanket', { 'blanket-fresh': '0.38', 'blanket-top': '0.04', 'blanket-cap': '90', 'blanket-layer': '45', 'blanket-kept': '70' })],
			answer() {
				const ids = ['blanket-fresh', 'blanket-cap', 'blanket-layer'], [fresh, cap, layer] = ids.map(given), capGrade = or('blanket-top'), kept = or('blanket-kept', 100);
				if (ids.every(id => given(id) === null)) return problem('Type the grades and thicknesses, or fill in the example.');
				if (unread([...ids, 'blanket-top', 'blanket-kept'])) return problem(UNREAD);
				if (needs(ids)) return problem('It needs the fresh grade and both thicknesses, all above zero.');
				if (capGrade < 0 || kept < 0 || kept > 100) return problem('The cap’s grade can’t be below zero, and what stayed is from 0 to 100%.');
				if (capGrade > fresh) return problem('The cap is richer than the fresh rock, so nothing was lost from it.');
				const rich = Sums.blanket({ fresh, capGrade, cap, layer, kept: kept / 100 });
				if (rich > 79.9) return problem('That comes out richer than pure chalcocite. Make the layer thicker.');
				return [result(`About ${round(rich)}% copper`, `That’s ${round(rich / fresh)} times the fresh rock.`, rich > fresh * 4 ? 'That’s more than you’d usually see. Some copper most likely washed away.' : ''), figure({ blanket: { cap, layer, fresh, capGrade, rich } }), note('It takes the rock to weigh the same all the way down, and the fresh grade to have been even. If your assays are lower than this, copper left the area. Look downhill.')];
			} },

		brine: { name: 'Lithium brine', about: 'What wells could make in a year, from their flow and what’s in the water.', fields: () => [trio(box('brine-flow', 'Flow, m³ a day', '1,500'), box('brine-lithium', 'Lithium, mg/L', '110'), box('brine-got', 'Taken out, %', '85')), pair(box('brine-wells', 'Wells', '1'), box('brine-price', 'LCE, $ a tonne', 'Optional')), example('brine', { 'brine-flow': '2,500', 'brine-lithium': '120', 'brine-got': '88', 'brine-wells': '6', 'brine-price': '15,000' })],
			answer() {
				const ids = ['brine-flow', 'brine-lithium'], got = or('brine-got', 85), wells = or('brine-wells', 1), price = given('brine-price');
				if (ids.every(id => given(id) === null)) return problem('Type the flow of one well, and the lithium.');
				if (unread([...ids, 'brine-got', 'brine-wells', 'brine-price'])) return problem(UNREAD);
				if (needs(ids) || !(wells > 0)) return problem('The flow, the lithium and the number of wells have to be above zero.');
				if (!(got > 0) || got > 100) return problem('What’s taken out has to be above zero, and no more than 100%.');
				const metal = Sums.brine(given('brine-flow') * wells, given('brine-lithium'), got / 100), carbonate = metal * Sums.CARBONATE;
				return [result(`${inSize(carbonate)} tonnes of lithium carbonate a year`, `That’s ${inSize(metal)} tonnes of lithium.`, price > 0 ? `At $${say(price)} a tonne, about $${inSize(carbonate * price)} a year, before any costs.` : ''),
					figure({ rows: { rows: [{ name: 'This', value: carbonate, note: `${inSize(carbonate)} t`, look: 'fill-second' }, { name: 'A small plant', value: 2000, note: '2,000 t', look: 'fill-soft' }, { name: 'A big one', value: 20000, note: '20,000 t', look: 'fill-soft' }] } }), note(`All ${inSize(given('brine-flow') * wells)} m³ a day has to go back down somewhere. It says every day of the year, which no plant manages.`)];
			} },

		helium: { name: 'Helium', about: 'How much a granite has made, and what a gas test says.', fields: () => [trio(box('helium-uranium', 'Uranium, ppm', '4'), box('helium-thorium', 'Thorium, ppm', '16'), box('helium-years', 'Million years', '1,500')), box('helium-rock', 'Cubic kilometres of granite', '1'), pair(box('helium-flow', 'Gas flow, m³ a day', 'Optional'), box('helium-percent', 'Helium in it, %', 'Optional')),
			example('helium', { 'helium-uranium': '6', 'helium-thorium': '25', 'helium-years': '1,700', 'helium-rock': '10', 'helium-flow': '50,000', 'helium-percent': '1.1' })],
			answer() {
				const ids = ['helium-uranium', 'helium-years'], [uranium, years] = ids.map(given), thorium = or('helium-thorium', (uranium ?? 0) * 4), rock = or('helium-rock', 1), flow = given('helium-flow'), percent = given('helium-percent'), hasRock = ids.some(id => given(id) !== null), hasGas = flow !== null || percent !== null, out = [];
				if (!hasRock && !hasGas) return problem('Type about the granite, or a gas test, or both.');
				if (unread([...ids, 'helium-thorium', 'helium-rock', 'helium-flow', 'helium-percent'])) return problem(UNREAD);
				if (hasRock && (needs(ids) || thorium < 0 || !(rock > 0))) return problem('The granite needs uranium and an age, both above zero.');
				if (hasRock && years > 4540) return problem('That’s older than the Earth: 4,540 million years.');
				if (hasGas && (percent === null || percent < 0 || percent > 100 || flow < 0)) return problem('The gas test needs how much of it is helium, from 0 to 100%.');
				if (hasRock) out.push(result(`${inSize(Sums.helium({ uranium, thorium, years }) * rock)} m³ of helium made`, `By ${say(rock)} km³ of granite, over ${say(years)} million years.`, 'Most of it leaked away, or is still in the rock. This is the most there could be.'));
				if (hasGas) out.push(result(flow ? `${inSize(flow * percent / 100)} m³ of helium a day` : `${say(percent)}% helium`, percent >= 1 ? 'That’s rich.' : percent >= 0.3 ? 'That’s enough to be worth a serious look.' : 'That’s thin. It usually takes about 0.3% to pay by itself.', flow ? `Over a year, that’s ${inSize(flow * percent / 100 * 365)} m³ if the flow held up. It won’t: flow always falls.` : ''));
				return [...out, ...(hasRock ? [note('The rate is Craig and Lupton’s, at today’s speed. Old granite made it a little faster at first, since it had more uranium then.')] : [])];
			} },

		diamonds: { name: 'Diamond value', about: 'What a tonne of kimberlite is worth, from its grade and the price of its stones.', fields: () => [pair(box('diamonds-carats', 'Carats in 100 t', '60'), box('diamonds-price', 'Price a carat, $', '90')), pair(box('diamonds-size', 'Size, Mt', 'Optional'), box('diamonds-cost', 'Cost a tonne, $', 'Optional')), example('diamonds', { 'diamonds-carats': '14', 'diamonds-price': '230', 'diamonds-size': '170', 'diamonds-cost': '18' })],
			answer() {
				const ids = ['diamonds-carats', 'diamonds-price'], [grade, price] = ids.map(given), size = given('diamonds-size'), cost = given('diamonds-cost');
				if (ids.every(id => given(id) === null)) return problem('Type the grade and the price.');
				if (unread([...ids, 'diamonds-size', 'diamonds-cost'])) return problem(UNREAD);
				if (needs(ids) || size < 0 || cost < 0) return problem('The grade and the price have to be above zero.');
				const worth = Sums.diamonds(grade, price);
				return [result(`$${round(worth)} in a tonne`, cost ? `At a cost of $${say(cost)}, ${worth > cost ? `$${round(worth - cost)} is left over` : `it’s $${round(cost - worth)} short`}.` : '', size ? `The whole thing holds ${inSize(size * 1e6 * grade / 100)} carats.` : ''), note('The price has to come from a real parcel of stones from that pipe. One or two big stones can change it a lot, so ask how many carats were valued.')];
			} },

		when: { name: 'Deposits through time', about: 'When each kind mostly formed, and why then.', fields: () => [pick('when-name', 'Which', names(Facts.AGES))],
			answer() { const { name, from, to, why, deposit } = chosen('when-name', Facts.AGES), year = value => value.toLocaleString('en-CA'); return [result(from === to ? `About ${year(from)} million years ago` : `About ${year(from)} to ${year(to)} million years ago`, `${capital(why)}.`), figure({ timeline: { label: 'When they formed, in millions of years ago', when: at => year(-at), events: Facts.AGES.map(one => ({ name: one.name, at: -one.from, ...(one.to === one.from ? {} : { to: -one.to }), picked: one.name === name })) } }), note('In millions of years ago, and rounded.'), row(toDeposit(find(deposit)))]; } },

		home: { name: 'Saskatchewan deposits', about: 'The province’s known deposits: where they are, what they are, and what’s going on there.', fields: () => [pick('home-name', 'Deposit', byName(Facts.HOME).map(({ name }) => [name, name]), 'McArthur River')],
			answer() { const { name, where, what, now, deposit } = Facts.HOME.find(one => one.name === typed('home-name', 'McArthur River')) ?? Facts.HOME[0]; return [card(name, paragraph(find(deposit).name, 'family'), paragraph(`${capital(what)}.`), figure({ map: { spots: Facts.HOME, picked: name } }), paragraph('The dots are only roughly in place.', 'muted key-note'), facts([['Where', where], ['Now', now]]), row(toDeposit(find(deposit)))), note('Checked in December 2026. Mines open, close and change hands, so look up the latest.')]; } },

		cases: Places.tool({ el, box, result, problem, typed: parts.typed, select: pick }),

		terms: { name: 'Glossary', about: 'What the words about ore deposits mean, in plain language.', fields: () => [box('term-find', 'Look for', 'gossan, stockwork, manto…', 'search'), pick('term-group', 'Or pick a subject', [...Facts.GROUPS.map(name => [name, name]), ['all', 'All of them']])],
			answer() {
				const find = String(typed('term-find', '')).trim().toLowerCase(), group = typed('term-group') || Facts.GROUPS[0], all = Facts.TERMS.filter(one => find ? `${one.name} ${one.means} ${one.note}`.toLowerCase().includes(find) : group === 'all' || one.group === group).sort((a, b) => find ? b.name.toLowerCase().includes(find) - a.name.toLowerCase().includes(find) || a.name.localeCompare(b.name) : a.name.localeCompare(b.name));
				if (!all.length) return problem('No word here matches that. Try part of it, or pick a subject.');
				return [el('div', { className: 'card' }, ...all.map(one => item(one.name, `${one.means}.`, note(one.note))))];
			} },
	};
	const typicalOf = () => Facts.TYPICAL.find(({ id }) => id === typed('size-kind', 'vms')) ?? Facts.TYPICAL[0], writtenOf = () => Facts.WRITTEN.find(({ id }) => id === typed('written-metal', 'uranium')) ?? Facts.WRITTEN[0];
	const gradeUnit = () => ['gold', 'silver', 'platinum'].includes(typed('metal', 'gold')) ? 'g/t' : '%';

	start(TOOLS);

	// ── Links: ?deposit=unconformity or ?commodity=copper ──
	const link = new URLSearchParams(location.search), asked = (link.get('deposit') ?? '').toLowerCase(), wanted = (link.get('commodity') ?? '').toLowerCase(), plain = text => text.toLowerCase().replace(/[^a-z]/g, '');
	const deposit = asked && (find(asked) ?? DEPOSITS.find(({ name }) => plain(name).includes(plain(asked)))), commodity = wanted && COMMODITIES.find(({ id, name }) => id === plain(wanted) || plain(name) === plain(wanted));
	if (deposit) open('deposits', { deposit: deposit.id }); else if (commodity) open('commodities', { commodity: commodity.id });
	if (asked || wanted) history.replaceState(history.state, '', location.pathname);  // a refresh shouldn't bring it back
})();
