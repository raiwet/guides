(function () {
	const { say } = Figures, { lower, clueWords } = Practice, { FAMILIES, DEPOSITS, COMMODITIES, CLUES, nameOfClue, find, commodityOf, nameOf, sourcesOf, match, apart } = Deposits;

	// The lessons, the problems and the tabs are the shared part of every guide: learn.js
	const { $, el, data, keep, start, number, box, result, problem, showTool, showAnswer, showView } = Learn({ key: 'deposit-guide' });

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

		commodities: { name: 'By commodity', about: 'Where each metal or mineral comes from, and what it\u2019s used for.', fields: () => [select('commodity', 'Commodity', [['', byName(COMMODITIES).map(option)]], 'gold')],
			answer() {
				const commodity = commodityOf(typed('commodity', 'gold')) ?? commodityOf('gold'), { id, name, symbol, crust, uses, note } = commodity, { main, also } = sourcesOf(id);
				return [el('div', { className: 'card' }, el('h2', { textContent: `${name}${symbol && id !== 'diamonds' ? ` (${symbol})` : ''}` }), paragraph(uses), paragraph(note), ...(crust ? [paragraph(`Ordinary rock has about ${crust >= 1000 ? `${say(crust / 1e4)}%` : crust < 0.1 ? `${say(crust * 1000)} ppb` : `${say(crust)} ppm`}.`, 'muted')] : []),
					el('h3', { textContent: 'Minerals it comes from' }), minerals(commodity.minerals),
					...(main.length ? [el('h3', { textContent: 'Mined from' }), ...main.map(deposit => el('div', { className: 'guess' }, el('button', { type: 'button', className: 'link', textContent: deposit.name, onclick() { open('deposits', { deposit: deposit.id }); } }), paragraph(deposit.grade)))] : []),
					...(also.length ? [el('h3', { textContent: main.length ? 'Also comes along in' : 'Comes along in' }), row(...also.map(toDeposit))] : []))];
			} },

		which: { name: 'What is it?', about: 'Tick what you see, and it ranks the deposits that fit. It\u2019s for practice, not proof.', fields() {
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
				if (!all.length) return problem('Nothing here fits those together. Take back the one you\u2019re least sure of. It may also be a mix of two, or a kind that isn\u2019t in the list.');
				const isClear = picked.length > 2 && first.score - (second?.score ?? 0) >= 2;
				return [result(isClear ? first.deposit.name : 'Not clear yet', isClear ? 'It fits best. Look for what would rule it out.' : second ? `It could be ${lower(first.deposit.name)} or ${lower(second.deposit.name)}. To tell them apart, look for: ${clueWords([...apart(first.deposit, second.deposit).filter(id => !picked.includes(id)).slice(0, 2), ...apart(second.deposit, first.deposit).filter(id => !picked.includes(id)).slice(0, 2)]) || 'anything else you can see'}.` : `${first.deposit.name} fits, but that\u2019s on very little. Tick more.`),
					el('div', { className: 'card' }, ...all.slice(0, 5).map(({ deposit, fits, can, not }) => el('div', { className: 'guess' }, el('button', { type: 'button', className: 'link', textContent: deposit.name, onclick() { open('deposits', { deposit: deposit.id }); } }), ...(fits.length ? [paragraph(`Known for: ${clueWords(fits)}.`)] : []), ...(can.length ? [paragraph(`Can have: ${clueWords(can)}.`)] : []), ...(not.length ? [paragraph(`Doesn\u2019t explain: ${clueWords(not)}.`, 'muted')] : []))))];
			} },

		compare: { name: 'Compare', about: 'Two deposits side by side, starting with what tells them apart.', fields: () => [select('one', 'First', allDeposits(), 'vms'), select('other', 'Second', allDeposits(), 'sedex')],
			answer() {
				const one = find(typed('one', 'vms')) ?? find('vms'), other = find(typed('other', 'sedex')) ?? find('sedex');
				if (one === other) return problem('That\u2019s the same one twice. Change either side.');
				const side = (title, left, right) => el('div', { className: 'compare-line' }, el('h4', { textContent: title }), el('div', { className: 'compare-pair' }, el('div', {}, left), el('div', {}, right))), only = (a, b) => clueWords(apart(a, b)).replace(/^./, letter => letter.toUpperCase()) || '\u2013';
				return [el('div', { className: 'card' }, el('div', { className: 'compare-pair' }, el('h3', { textContent: one.name }), el('h3', { textContent: other.name })), side('Only this one is known for', only(one, other), only(other, one)), el('div', { className: 'compare-pair' }, figure({ section: { id: one.id, quiet: true } }), figure({ section: { id: other.id, quiet: true } })),
					...[['shape', 'Shape'], ['rocks', 'Rocks'], ['alteration', 'Alteration'], ['how', 'How it got there'], ['size', 'Size'], ['grade', 'Grade'], ['survey', 'What surveys see']].map(([id, title]) => side(title, one[id], other[id])), row(toDeposit(one), toDeposit(other)))];
			} },

		metal: { name: 'Metal in it', about: 'How much metal a deposit holds, from its size and grade.', fields: () => [select('metal', 'Metal', [['', byName(COMMODITIES.filter(({ sold }) => sold)).map(option)]], 'gold'), el('div', { className: 'pair' }, box('tonnes', 'Million tonnes', '5'), box('grade', gradeUnit() === 'g/t' ? 'Grade, g/t' : 'Grade, %', '2'))], after: () => { const label = document.querySelector('label[for="box-grade"]'); if (label) label.textContent = `Grade, ${gradeUnit()}`; },
			answer() {
				const { name, sold: [unit, each], id } = commodityOf(typed('metal', 'gold')), size = number('tonnes'), grade = number('grade'), unitOf = gradeUnit();
				if (size === null || grade === null) return problem('Type the size and the grade.');
				if (!(size > 0) || !(grade > 0)) return problem('Both have to be numbers above zero.');
				if (unitOf === '%' && grade > 100) return problem('A grade can\u2019t be over 100%.');
				const tonnes = size * 1e6 * grade * (unitOf === '%' ? 0.01 : 1e-6), much = (value, word) => `${value >= 1e9 ? `${say(value / 1e9)} billion` : value >= 1e6 ? `${say(value / 1e6)} million` : say(value)} ${word}`, times = commodityOf(id).crust && grade * (unitOf === '%' ? 1e4 : 1) / commodityOf(id).crust;
				return [result(much(tonnes * each, { oz: 'ounces', lb: 'pounds', t: 'tonnes' }[unit]), ...(unit === 't' ? [] : [`That\u2019s ${much(tonnes, 'tonnes')} of ${lower(name)}.`]), `It\u2019s all that\u2019s in the ground. A mine recovers less: some is left behind, and some is lost in the mill.`, times ? `The grade is about ${say(Number(times.toPrecision(2)))} times what ordinary rock has.` : ''),
					...(id === 'copper' ? [figure({ worth: { unit: '% copper', spot: { tonnes: size, grade }, known: [{ name: 'Typical porphyry', tonnes: 240, grade: 0.44 }, { name: 'Abitibi sulphide', tonnes: 9.2, grade: 1.47 }] } })] : []),
					...(['uranium', 'lithium', 'potash', 'titanium', 'niobium', 'chromium', 'tungsten', 'aluminum'].includes(id) ? [paragraph('Check what the grade is written as. These are often given as an oxide, and then so is the answer.', 'muted')] : [])];
			} },
	};
	const gradeUnit = () => ['gold', 'silver', 'platinum'].includes(typed('metal', 'gold')) ? 'g/t' : '%';

	start(TOOLS);

	// ── Links: ?deposit=unconformity or ?commodity=copper ──
	const link = new URLSearchParams(location.search), asked = (link.get('deposit') ?? '').toLowerCase(), wanted = (link.get('commodity') ?? '').toLowerCase(), plain = text => text.toLowerCase().replace(/[^a-z]/g, '');
	const deposit = asked && (find(asked) ?? DEPOSITS.find(({ name }) => plain(name).includes(plain(asked)))), commodity = wanted && COMMODITIES.find(({ id, name }) => id === plain(wanted) || plain(name) === plain(wanted));
	if (deposit) open('deposits', { deposit: deposit.id }); else if (commodity) open('commodities', { commodity: commodity.id });
	if (asked || wanted) history.replaceState(history.state, '', location.pathname);  // a refresh shouldn't bring it back
})();
