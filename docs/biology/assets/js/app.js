(function () {
	const { say, whole } = Draw, { ACIDS } = Living;

	// The lessons, the problems and the tabs are the shared part of every guide: learn.js. ToolParts is in learn-parts.js
	const learn = Learn({ key: 'biology-guide' }), { el, data, start, number, box, pasteBox, pills, result, problem, showTool } = learn;
	const { typed, figure, pair, note, table, select, example, unread, UNREAD } = ToolParts(learn);
	const signedBox = (id, name, place) => box(id, name, place, 'text');  // an iPhone's number pad has no minus sign
	const fraction = (many, all) => { let [a, b] = [many, all]; while (b) [a, b] = [b, a % b]; return all === a ? 'all' : `${many / a} in ${all / a}`; };
	const pct = value => `${say(value * 100)}%`;
	const SIZE = { mm: 1e-3, um: 1e-6, nm: 1e-9, cm: 1e-2 }, UNITS = [['um', 'µm'], ['mm', 'mm'], ['nm', 'nm'], ['cm', 'cm']];
	const sized = metres => { const [name, size] = [['m', 1], ['mm', 1e-3], ['µm', 1e-6], ['nm', 1e-9]].find(([, size]) => metres >= size * 0.9999) ?? ['nm', 1e-9]; return `${say(metres / size)} ${name}`; };

	const TOOLS = {
		cross: { name: 'Genetic crosses', about: 'What two parents’ children could get, for up to three genes.', fields: () => [pair(box('cross-one', 'One parent', 'AaBb', 'text'), box('cross-two', 'The other', 'AaBb', 'text')), note('Two letters for each gene: a capital for the version that shows, and a small one for the version that hides.'), example('cross', { 'cross-one': 'AaBb', 'cross-two': 'AaBb' })],
			answer() {
				if (!String(typed('cross-one')).trim() || !String(typed('cross-two')).trim()) return problem('Type both parents, like Aa and Aa.');
				const [one, two] = ['cross-one', 'cross-two'].map(id => Genes.parent(typed(id))), wrong = one.problem ?? two.problem, names = ({ pairs }) => pairs.map(([a]) => a.toUpperCase()).join('');
				if (wrong) return problem(wrong);
				if (names(one) !== names(two)) return problem('Both parents need the same genes, like AaBb and Aabb.');
				const made = Genes.cross(one.pairs, two.pairs), all = made.square.flat().length, shows = name => [...name].map(letter => letter === letter.toUpperCase() ? letter : `no ${letter.toUpperCase()}`).join(', ');
				return [result(made.looks.length === 1 ? 'They all look the same' : made.looks.map(({ share }) => Math.round(share * 64)).map((value, _, list) => value / list.reduce((a, b) => { while (b) [a, b] = [b, a % b]; return a; })).join(' : '), made.looks.length === 1 ? `Every child shows: ${shows(made.looks[0].name)}.` : 'How many show each thing, in the order below.'),
					...(all <= 16 ? [figure({ square: made })] : []), table(['Shows', 'Chance', ''], made.looks.map(({ name, many, share }) => [shows(name), fraction(many, all), pct(share)])), el('details', {}, el('summary', { textContent: 'Every combination' }), table(['Genes', 'Chance', ''], made.kinds.map(({ name, many, share }) => [name, fraction(many, all), pct(share)]))), note('That’s for each child, however many there are. It takes the genes as being on different chromosomes, with one version hiding the other. Many real traits aren’t that simple.')];
			} },

		dna: { name: 'DNA to protein', about: 'Paste some DNA or RNA to get its other strand, its message, and the protein it makes.', fields: () => [pasteBox('dna-letters', 'DNA', 'ATGGAAGTTTGA', 6), pills('dna-from', 'Start reading at letter', [['', '1'], ['1', '2'], ['2', '3']]), example('dna', { 'dna-letters': 'GCCATGGAAGTTCTGTCACCGGGTAAATGACTT', 'dna-from': '' })],
			answer() {
				if (!String(typed('dna-letters')).trim()) return problem('Type or paste some DNA: the letters A, C, G and T.');
				const { letters, problem: wrong } = Genes.read(typed('dna-letters'));
				if (wrong) return problem(wrong);
				if (letters.length > 100000) return problem('That’s more than 100,000 letters. Paste a shorter piece.');
				const long = (title, words) => el('div', {}, el('h3', { textContent: title }), el('p', { className: 'letters', textContent: words })), shift = Number(typed('dna-from')) || 0, made = Genes.protein(letters.slice(shift)), [best] = Genes.reading(letters), three = made.split('').map(one => ACIDS[one] ?? '?');
				return [result(`${whole(letters.length)} letter${letters.length === 1 ? '' : 's'}`, `${pct(Genes.strong(letters))} are G or C.${letters.includes('N') ? ' That leaves out the N’s.' : ''}`, best ? `The longest gene-like stretch makes ${whole(best.protein.length)} amino acids. It’s on ${best.strand === 'as typed' ? 'the strand as typed' : 'the other strand'}, from letter ${whole(best.start)} to ${whole(best.end)}${best.strand === 'as typed' ? '' : ', counting from its own start'}.` : 'There’s no stretch from a start (ATG) to a stop.'),
					...(letters.length - shift >= 3 && letters.length <= 12 && !shift && letters.length % 3 === 0 && !letters.includes('N') ? [figure({ strand: { letters } })] : []), ...(made ? [long(`Protein, from letter ${shift + 1}`, three.length <= 60 ? three.join(' ') : made)] : []), ...(best ? [long('The longest stretch', best.protein)] : []), long('The other strand, read its own way', Genes.reversed(letters)), long('As RNA', Genes.message(letters)), note('The other strand runs the opposite way, so it’s written backward here, as biologists do. Single letters are the usual short names for amino acids, and a * is a stop.')];
			} },

		pool: { name: 'Allele frequencies', about: 'From how many show a hidden trait, how many carry it. And how selection changes that.', fields: () => [box('pool-shows', 'Show the hidden trait (aa), %', '1'), signedBox('pool-help', 'The A version helps by, %', '0'), box('pool-times', 'Generations', '100'), example('pool', { 'pool-shows': '4', 'pool-help': '5', 'pool-times': '100' })],
			answer() {
				const ids = ['pool-shows', 'pool-help', 'pool-times'], [shows, help, times] = ids.map(number);
				if (unread(ids)) return problem(UNREAD);
				if (shows === null) return problem('Type what percent show the hidden trait.');
				if (!(shows >= 0 && shows <= 100)) return problem('It has to be from 0 to 100%.');
				if (help !== null && (help <= -100 || help > 1000)) return problem('The help goes from above −100% to 1,000%.');
				if (times !== null && !(times >= 0 && times <= 10000)) return problem('Generations go from 0 to 10,000.');
				const q = Math.sqrt(shows / 100), p = 1 - q, { two, one, none } = Genes.mixed(p), out = [result(`${pct(one)} carry it`, `The hidden version is ${pct(q)} of all the copies.`, one > 0 ? none > 0 ? `For each one who shows it, about ${say(one / none)} carry it unseen.` : '' : ''), table(['', 'Share'], [['Two that show (AA)', pct(two)], ['One of each (Aa)', pct(one)], ['Two hidden (aa)', pct(none)]])];
				if (help && times) { const all = [p]; for (let i = 0; i < times; i++) all.push(Genes.select(all.at(-1), help / 100, false)); const end = 1 - all.at(-1), step = Math.max(1, Math.ceil(all.length / 300)); out.push(el('h3', { textContent: `After ${whole(Math.floor(times))} generations` }), el('p', { textContent: `${pct(end * end)} show it, and the hidden version is ${pct(end)} of the copies. ${help > 0 && end > 0.01 ? 'It fades more and more slowly, because carriers keep it out of sight.' : ''}` }), figure({ graph: { label: 'The hidden version over time', x: { from: 0, to: all.length - 1, name: 'generations' }, y: { from: 0, to: 100, name: '% of copies that are a' }, lines: [{ points: all.map((value, i) => [i, 100 * (1 - value)]).filter((_, i) => i % step === 0 || i === all.length - 1) }] } })); }
				return [...out, note('This is the Hardy-Weinberg rule. It takes a big population that breeds at random, with nobody coming or going.')];
			} },

		growth: { name: 'Populations', about: 'How a population grows, with or without a limit.', fields: () => [pair(box('growth-start', 'Start with', '20'), box('growth-rate', 'Growth each year, %', '40')), pair(box('growth-limit', 'Most it can hold (if any)', '600'), box('growth-time', 'Years', '15')), example('growth', { 'growth-start': '20', 'growth-rate': '40', 'growth-limit': '600', 'growth-time': '15' })],
			answer() {
				const ids = ['growth-start', 'growth-rate', 'growth-limit', 'growth-time'], [from, rate, limit, time] = ids.map(number);
				if (unread(ids)) return problem(UNREAD);
				if ([from, rate, time].some(value => value === null)) return problem('Type how many to start with, how fast they grow, and how long.');
				if (!(from > 0 && rate > 0 && time > 0) || (limit !== null && !(limit > 0))) return problem('Use numbers above zero.');
				const real = Math.log(1 + rate / 100), rule = x => limit === null ? from * Math.exp(real * x) : Genes.crowded(from, real, limit, x), end = rule(time);
				if (!Number.isFinite(end) || end > 1e30) return problem('That’s more than there could ever be. Add a limit, or try a shorter time.');
				const half = limit && from < limit / 2 ? Math.log((limit - from) / from) / real : null;
				return [result(`About ${end >= 1e7 ? say(end) : whole(end)}`, `With nothing in the way, it doubles every ${say(Math.log(2) / real)} years.`, half ? `It grows fastest at ${say(limit / 2)}, after ${say(half)} years. Then it adds about ${whole(real * limit / 4)} a year.` : limit && from > limit ? 'It starts above the limit, so it falls.' : ''), figure({ graph: { label: 'The population over time', x: { from: 0, to: time, name: 'years' }, y: { from: 0, to: Math.max(from, end, limit ?? 0) * 1.12 }, lines: [{ points: Array.from({ length: 161 }, (_, i) => [time * i / 160, rule(time * i / 160)]) }], marks: limit ? [{ y: limit, name: 'the limit' }] : [] } }), note('Use any unit of time, as long as the growth is for each one. Real populations are bumpier: weather, disease and hunters all have a say.')];
			} },

		variety: { name: 'Biodiversity', about: 'How varied a place is, from a count of each species.', fields: () => [pasteBox('variety-list', 'A species and a count on each line', 'Spruce 40\nPine 25\nBirch 10', 7), example('variety', { 'variety-list': 'Wheatgrass 120\nFescue 45\nClover 30\nThistle 12\nSage 6' })],
			answer() {
				const lines = String(typed('variety-list')).split('\n').map(line => line.trim()).filter(Boolean), rows = lines.map(line => { const [, name, count] = line.match(/^(.*?)[\s,;:]*(\d[\d,]*\.?\d*)$/) ?? []; return count === undefined ? null : { name: name.trim() || 'Unnamed', count: Number(count.replace(/,/g, '')) }; }), good = rows.filter(row => row && Number.isFinite(row.count)), counted = good.filter(({ count }) => count > 0);
				if (!lines.length) return problem('Type a species and a count on each line, like: Spruce 40');
				if (!counted.length) return problem('I couldn’t find any counts. Put a number at the end of each line.');
				const { all, kinds, shannon, evenly, simpson, like } = Genes.variety(counted.map(({ count }) => count)), sorted = [...counted].sort((a, b) => b.count - a.count);
				return [result(`${kinds} kind${kinds === 1 ? '' : 's'}`, kinds === 1 ? 'With only one, there’s no variety.' : `It’s as varied as a place with ${say(like)} equally common kinds.`, kinds > 1 ? evenly > 0.8 ? 'They’re spread quite evenly.' : evenly > 0.5 ? 'A few are much more common than the rest.' : 'One or two take up nearly all of it.' : ''),
					figure({ bars: { label: 'Share of each', unit: '%', rows: sorted.slice(0, 12).map(({ name, count }) => ({ name, value: 100 * count / all })) } }), ...(sorted.length > 12 ? [note(`Showing the 12 most common of ${sorted.length}.`)] : []), table(['', ''], [['Counted in all', say(all, 6)], ['Shannon index (H)', say(shannon)], ['Evenness, 0 to 1', kinds > 1 ? say(evenly) : '–'], ['Simpson’s (1 − D)', say(simpson)]]), note(`Shannon uses the natural log. Simpson’s is the chance that two picked at random are different kinds. Only compare places that were counted the same way, with about the same effort.${good.length < lines.length ? ` Left out ${lines.length - good.length} line${lines.length - good.length === 1 ? '' : 's'} with no count.` : ''}`)];
			} },

		scale: { name: 'Magnification', about: 'How big something really is, from a picture. Type any two.', fields: () => [pair(box('scale-shown', 'Size in the picture', '30'), select('scale-shown-unit', 'In', UNITS, 'mm')), pair(box('scale-real', 'Real size', ''), select('scale-real-unit', 'In', UNITS, 'um')), box('scale-times', 'Magnification (times)', '400'), example('scale', { 'scale-shown': '30', 'scale-shown-unit': 'mm', 'scale-real': '', 'scale-real-unit': 'um', 'scale-times': '400' })],
			answer() {
				const ids = ['scale-shown', 'scale-real', 'scale-times'], [shown, real, times] = ids.map(number), given = [shown, real, times].filter(value => value !== null);
				if (unread(ids)) return problem(UNREAD);
				if (given.length !== 2) return problem(given.length < 2 ? 'Type two of the three.' : 'That’s all three. Clear the one you want worked out.');
				if (!given.every(value => value > 0)) return problem('They have to be above zero.');
				const inPicture = shown === null ? null : shown * SIZE[typed('scale-shown-unit', 'mm')], actual = real === null ? null : real * SIZE[typed('scale-real-unit', 'um')], found = actual ?? inPicture / times;
				return [result(times === null ? `${say(inPicture / actual)} times` : real === null ? `Really ${sized(found)}` : `${sized(actual * times)} in the picture`, 'Magnification = size in the picture / real size, in the same unit.'), figure({ ladder: { label: 'How it compares, in metres', rows: [...Living.SIZES.slice(2, 8).map(({ name, size }) => ({ name, value: size })), { name: 'Yours', value: found, picked: true }].sort((a, b) => a.value - b.value) } }), note('A light microscope can’t show anything smaller than about 0.2 µm, however much it enlarges it. If a picture has a scale bar, trust that over the magnification: pictures get resized.')];
			} },
	};

	start(TOOLS);
})();
