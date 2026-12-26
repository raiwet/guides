(function () {
	const { whole } = Draw, { FIELDS, LIST, find, year, dates, alive, shared, LENSES, NOW } = Thinkers;

	// The lessons, the problems and the tabs are the shared part of every guide: learn.js. ToolParts is in learn-parts.js
	const learn = Learn({ key: 'philosophy-guide' }), { el, start, box, pasteBox, pills, result, problem } = learn;
	const { typed, figure, note, table, select, example } = ToolParts(learn);
	const words = id => String(typed(id)).trim(), lines = id => words(id).split('\n').map(line => line.trim()).filter(Boolean), end = text => text.replace(/[.!?\s]+$/, ''), join = names => names.length < 2 ? names.join('') : `${names.slice(0, -1).join(', ')} and ${names.at(-1)}`;
	const surname = name => name.split(' ').at(-1), sorted = [...LIST].sort((a, b) => surname(a.name).localeCompare(surname(b.name)));

	const TOOLS = {
		look: { name: 'Thinkers', about: 'Look up a philosopher, or find some by what they wrote about.', fields: () => [box('look-for', 'Name, place or word', 'Hume, China, death', 'search'), select('look-field', 'About', [['', 'Anything'], ...Object.entries(FIELDS)]), example('look', { 'look-for': 'free', 'look-field': '' })],
			answer() {
				const plain = text => text.toLowerCase().replace(/ø/g, 'o').normalize('NFD').replace(/[\u0300-\u036f]/g, ''), wanted = plain(words('look-for')), field = typed('look-field'), found = LIST.filter(one => (!field || one.fields.includes(field)) && (!wanted || plain(`${one.name} ${one.where} ${one.idea} ${one.work}`).includes(wanted)));
				if (!found.length) return problem('Nobody in this list fits that. Try a shorter word, or a different topic.');
				if (found.length > 1) return [result(`${found.length} thinkers`, wanted || field ? 'Oldest first.' : 'Everyone here, oldest first. Type something to narrow it down.'), ...found.map(({ name, where, idea, work, ...rest }) => el('div', { className: 'found-item' }, el('h3', { textContent: name }), el('p', { textContent: idea }), note(`${where}, ${dates(rest)}. Try reading: ${work}.`)))];
				const [one] = found, near = LIST.filter(other => other !== one && shared(one, other) > 0).slice(0, 8);
				return [result(one.name, `${one.where}, ${dates(one)}`, one.idea), table(null, [['Wrote about', join(one.fields.map(id => FIELDS[id].toLowerCase()))], ['Try reading', one.work]]), ...(near.length ? [el('h3', { textContent: 'Alive at the same time' }), figure({ lives: { people: [one, ...near].sort((a, b) => a.born - b.born).map(person => ({ ...person, picked: person === one })) } })] : [note('Nobody else in this list was alive at the same time.')])];
			} },

		alive: { name: 'Contemporaries', about: 'Whether two philosophers could have met, and who else was around.', fields: () => { const names = sorted.map(({ name }) => [name, name]); return [select('alive-one', 'First', names, 'Confucius'), select('alive-two', 'Second', names, 'Socrates'), example('alive', { 'alive-one': 'David Hume', 'alive-two': 'Immanuel Kant' })]; },
			answer() {
				const one = find(typed('alive-one', 'Confucius')), two = find(typed('alive-two', 'Socrates'));
				if (one === two) return problem('Pick two different people.');
				const both = shared(one, two), [early, late] = one.born <= two.born ? [one, two] : [two, one], middle = both > 0 ? Math.round((Math.max(one.born, two.born) + Math.min(one.died ?? NOW, two.died ?? NOW)) / 2) : null, others = middle === null ? [] : LIST.filter(other => other !== one && other !== two && alive(other, middle)), gap = late.born - (early.died ?? NOW) - (late.born > 0 && (early.died ?? NOW) < 0 ? 1 : 0);
				return [result(both > 0 ? 'Their lives overlapped' : 'They missed each other', both > 0 ? `For about ${whole(both)} year${both === 1 ? '' : 's'}.` : `${early.name} died about ${whole(gap)} year${gap === 1 ? '' : 's'} before ${late.name} was born.`, both > 0 && one.where !== two.where ? `One was in ${one.where} and the other in ${two.where}, so they may never have met.` : ''), figure({ lives: { people: [early, late, ...others.slice(0, 6)].map(person => ({ ...person, picked: person === one || person === two })), now: middle ?? undefined } }), ...[early, late].map(({ name, idea }) => el('p', {}, el('b', { textContent: `${name}: ` }), idea)), note('Dates before about 500 are rounded, and some are guesses. Laozi may be more than one person, or a legend.')];
			} },

		dilemma: { name: 'Dilemma', about: 'Look at a hard choice of your own through five lenses, and see where they agree.', fields: () => [box('dilemma-one', 'You could', 'Tell her the truth', 'text'), box('dilemma-two', 'Or you could', 'Say nothing', 'text'), ...LENSES.map(({ id, name, asks }) => pills(`dilemma-${id}`, `${name}. ${asks}`, [['', 'Not sure'], ['one', 'The first'], ['two', 'The second'], ['both', 'Either']])), example('dilemma', { 'dilemma-one': 'Tell him that his work isn’t good enough', 'dilemma-two': 'Fix it quietly myself', 'dilemma-results': 'one', 'dilemma-duty': 'one', 'dilemma-character': 'one', 'dilemma-fair': 'one', 'dilemma-care': 'two' })],
			answer() {
				const one = end(words('dilemma-one')) || 'The first', two = end(words('dilemma-two')) || 'The second';
				if (!words('dilemma-one') || !words('dilemma-two')) return problem('Type the two things you’re choosing between. Then go through the five questions.');
				const said = LENSES.map(lens => ({ ...lens, pick: typed(`dilemma-${lens.id}`) })), by = pick => said.filter(lens => lens.pick === pick), [first, second, both, open] = [by('one'), by('two'), by('both'), said.filter(({ pick }) => !pick)], names = list => join(list.map(({ name }) => name.toLowerCase()));
				if (open.length === LENSES.length) return problem('Answer at least one of the questions. “Not sure” is fine for the rest.');
				const split = first.length && second.length, lead = first.length > second.length ? one : two;
				return [result(split ? 'The lenses disagree' : first.length || second.length ? 'They point one way' : 'They leave it open', split ? `For “${one}”: ${names(first)}. For “${two}”: ${names(second)}.` : first.length || second.length ? `“${lead}”, by ${names(first.length ? first : second)}.` : 'Either one is fine, as far as you’ve looked.', open.length ? `You weren’t sure about ${names(open)}. That may be the part to think about.` : ''), table(['Lens', 'Points to', 'Watch out'], said.map(({ name, pick, trap }) => [name, { one: 'The first', two: 'The second', both: 'Either', '': 'Not sure' }[pick], trap])),
					el('h3', { textContent: 'Before you decide' }), el('ul', {}, ...['Is there a third way that you haven’t written down?', split ? 'What would you say to someone who sided with the other lenses?' : 'What’s the best case against it?', 'Who’s affected, and have you asked them?', 'How will you feel about it in ten years?'].map(textContent => el('li', { textContent }))), note('This isn’t a vote, so three to two settles nothing. One strong reason can outweigh four weak ones. It’s a way to see what you think, and the choice is yours.')];
			} },

		argue: { name: 'Argument', about: 'Lay out an argument, and get the questions that would test it.', fields: () => [pasteBox('argue-reasons', 'Reasons, one on each line', 'Lying uses people\nUsing people is wrong', 4), box('argue-end', 'So…', 'Lying is wrong', 'text'), example('argue', { 'argue-reasons': 'Everyone should follow the law\nThe law says to pay taxes', 'argue-end': 'We should pay taxes' })],
			answer() {
				const reasons = lines('argue-reasons'), conclusion = end(words('argue-end'));
				if (!reasons.length || !conclusion) return problem('Type at least one reason, and what it’s meant to show.');
				if (reasons.length > 8) return problem('Use up to 8 reasons. If there are more, some may belong to another argument.');
				const has = (text, pattern) => pattern.test(` ${text.toLowerCase()} `), OUGHT = /\b(should|shouldn['’]t|ought|must|right|wrong|good|bad|fair|unfair|duty|deserves?|better|worse|evil|just|unjust)\b/, ALL = /\b(all|every|everyone|everybody|always|never|none|nobody|no one|only|any)\b/, asks = [];
				if (has(conclusion, OUGHT) && !reasons.some(reason => has(reason, OUGHT))) asks.push(['From “is” to “ought”', 'The conclusion says what should be, and no reason does. What are you taking for granted about what matters? Write it in.']);
				for (const reason of reasons) if (has(reason, ALL)) asks.push([`“${end(reason).slice(0, 80)}”`, 'That’s a strong claim. Can you think of a single exception?']);
				if (reasons.some(reason => end(reason).toLowerCase() === conclusion.toLowerCase())) asks.push(['Going in a circle', 'One of the reasons is the conclusion again.']);
				if (reasons.length === 1) asks.push(['Only one reason', 'There’s probably a second one hiding. What links it to the conclusion?']);
				asks.push(['Does it follow?', `Picture every reason being true, and “${conclusion}” being false. If you can, something is missing.`], ['Are they true?', `Which of ${reasons.length === 1 ? 'your reasons' : `your ${reasons.length} reasons`} would a thoughtful opponent deny? Start there.`], ['What do the words mean?', 'Does any word change its meaning partway through?'], ['The other side', 'What’s the best argument against it? Try writing that one here, too.']);
				return [result('So: ' + conclusion, `Resting on ${reasons.length} reason${reasons.length === 1 ? '' : 's'}.`), figure({ flow: { steps: [...reasons.map(reason => ({ name: end(reason) })), { name: `So ${conclusion[0].toLowerCase()}${conclusion.slice(1)}`, picked: true }], join: ' ', label: 'Your argument' } }), el('h3', { textContent: 'Test it' }), table(null, asks), note('It only looks for a few words, so it can’t tell if your argument is good. That’s your job. To check if something follows, letter by letter, use the Logic Guide.')];
			} },
	};

	start(TOOLS);
})();
