// The practice problems. Each kind makes a new one every time, with a reason for every wrong
// answer. Nothing here touches the page.
//   id, name, lesson    lesson is where it's taught (lessons.js)
//   make(random)        { ask, figure, choices: [{ text, right, why }], worked, after }
//                       figure and after are { section }, { worth } and so on: what figures.js draws
const Practice = (function () {
	const { say } = Figures, { DEPOSITS, COMMODITIES, nameOfClue, find, commodityOf, apart, match } = Deposits, whole = Math.round;
	const anyOf = (random, list) => list[Math.floor(random() * list.length)];
	const mixed = (random, list) => { const all = [...list]; for (let i = all.length - 1; i > 0; i--) { const j = Math.floor(random() * (i + 1)); [all[i], all[j]] = [all[j], all[i]]; } return all; };
	const lower = text => /^[A-Z]{2}|^(Carlin|Mississippi)/.test(text) ? text : text.charAt(0).toLowerCase() + text.slice(1);
	const clueWords = ids => ids.map(id => lower(nameOfClue[id])).join('; ');  // some have commas in them
	const words = (random, right, wrong) => mixed(random, [{ text: right, right: true, why: '' }, ...wrong.map(([text, why]) => ({ text, right: false, why }))]);
	function numbers(random, right, wrong, write) {
		const kept = [{ value: right, right: true, why: '' }];
		for (const [value, why] of wrong) if (value > 0 && kept.length < 4 && kept.every(other => Math.abs(Math.log(other.value / value)) > 0.1)) kept.push({ value, right: false, why });
		return mixed(random, kept).map(({ value, ...rest }) => ({ text: write(value), ...rest }));
	}
	// Three others, look-alikes first
	const others = (random, deposit, isFair = () => true) => [...mixed(random, deposit.alike.map(find)), ...mixed(random, DEPOSITS)].filter((one, i, all) => one !== deposit && all.indexOf(one) === i && isFair(one)).slice(0, 3);

	const PLACES = { ridge: ['On the sea floor', 'vms'], arc: ['Beside volcanoes, above a sinking plate', 'porphyry epithermal skarn'], belt: ['In mountains, deep down', 'orogenic greisen pegmatite'], basin: ['In or under an old basin', 'unconformity mvt redbed rollfront potash brine'], craton: ['Up through an old, thick continent', 'kimberlite carbonatite'] };
	const METALS = [['copper', '% copper', 0.01, [0.3, 0.4, 0.5, 0.8, 1, 1.5, 2], [10, 20, 50, 100, 200, 400]], ['zinc', '% zinc', 0.01, [3, 4, 5, 8, 10], [2, 5, 10, 20, 50]], ['nickel', '% nickel', 0.01, [0.5, 1, 1.5, 2, 3], [2, 5, 10, 20, 40]], ['gold', 'g/t gold', 1e-6, [0.8, 1, 2, 4, 5, 8], [1, 2, 5, 10, 20, 50]]];

	const KINDS = [
		{ id: 'enriched', name: 'How many times richer?', lesson: 'ore', make(random) {
			const { id, name, crust } = anyOf(random, COMMODITIES.filter(({ id }) => ['gold', 'copper', 'zinc', 'nickel', 'lead', 'lithium', 'uranium'].includes(id))), grade = anyOf(random, { gold: [1, 2, 5, 10], copper: [0.4, 0.8, 1.5, 2], zinc: [4, 6, 10], nickel: [1, 2, 3], lead: [3, 4, 8], lithium: [0.4, 0.5, 0.6], uranium: [0.1, 0.5, 2, 5] }[id]), isGold = id === 'gold', ppm = isGold ? grade : grade * 1e4, right = ppm / crust;
			return { ask: `Ordinary rock holds about ${say(crust)} ppm ${lower(name)}. A deposit runs ${say(grade)}${isGold ? ' g/t' : '%'}. How many times richer is it?`, choices: numbers(random, right, [[right / 10, 'Ten times too low. Count the zeros.'], [right * 10, 'Ten times too high. Count the zeros.'], [isGold ? ppm * crust * 1e4 : grade / crust * 1000, isGold ? 'You multiplied. Divide the grade by what ordinary rock has.' : '1% is 10,000 ppm, not 1,000.'], [right / 100, 'A hundred times too low. Put both in ppm first.']], value => `About ${say(Number(value.toPrecision(2)))} times`), worked: `${isGold ? '1 g/t is 1 ppm.' : `${say(grade)}% is ${say(ppm)} ppm.`} Divided by ${say(crust)}, that\u2019s about ${say(Number(right.toPrecision(2)))}.` };
		} },
		{ id: 'setting', name: 'Where would you look?', lesson: 'where', make(random) {
			const place = anyOf(random, Object.keys(PLACES)), deposit = find(anyOf(random, PLACES[place][1].split(' ')));
			return { ask: `Where on Earth does this form: ${lower(deposit.name)}?`, choices: words(random, PLACES[place][0], mixed(random, Object.keys(PLACES).filter(id => id !== place)).slice(0, 3).map(id => [PLACES[id][0], `That\u2019s where you\u2019d find ${lower(find(PLACES[id][1].split(' ')[0]).name)}.`])), worked: deposit.how, after: { settings: { at: place } } };
		} },
		{ id: 'section', name: 'Name the sketch', lesson: 'where', make(random) {
			const deposit = anyOf(random, DEPOSITS.filter(({ id }) => ['porphyry', 'vms', 'unconformity', 'rollfront', 'mvt', 'sedex', 'kimberlite', 'potash', 'placer', 'laterite', 'layered', 'ironformation', 'pegmatite', 'magmaticnickel', 'skarn', 'orogenic', 'redbed'].includes(id)));
			return { ask: 'The ore is gold-coloured, and the words are missing. What kind of deposit is this?', figure: { section: { id: deposit.id, quiet: true } }, choices: words(random, deposit.name, others(random, deposit).map(one => [one.name, `Its shape would be different: ${lower(one.shape)}`])), worked: deposit.shape, after: { section: { id: deposit.id } } };
		} },
		{ id: 'name', name: 'Name the deposit', lesson: 'which', make(random) {
			let deposit, clues, fair;
			// Enough clues that nothing else fits them as well
			do { deposit = anyOf(random, DEPOSITS); clues = [...mixed(random, deposit.clues).slice(0, 4), ...mixed(random, deposit.rest).slice(0, 1)]; const [first, second] = match(clues); fair = first.deposit === deposit && first.score - (second?.score ?? 0) >= 2; } while (!fair);
			return { ask: `You see: ${clueWords(mixed(random, clues))}. What\u2019s your best guess?`, choices: words(random, deposit.name, others(random, deposit).map(one => { const cannot = clues.filter(clue => !one.clues.includes(clue) && !one.rest.includes(clue)); return [one.name, `${cannot.length ? `It doesn\u2019t explain: ${clueWords(cannot.slice(0, 3))}.` : 'It could have all of those, but it isn\u2019t known for them.'} There, you\u2019d look for: ${clueWords(apart(one, deposit).slice(0, 2))}.`]; })), worked: deposit.what, after: { section: { id: deposit.id } } };
		} },
		{ id: 'apart', name: 'Tell two apart', lesson: 'which', make(random) {
			const one = anyOf(random, DEPOSITS), other = find(anyOf(random, one.alike)), right = anyOf(random, apart(one, other)), theirs = apart(other, one)[0], both = [...one.clues, ...one.rest].filter(clue => [...other.clues, ...other.rest].includes(clue)), neither = Object.keys(nameOfClue).filter(clue => ![one, other].some(({ clues, rest }) => clues.includes(clue) || rest.includes(clue)));
			return { ask: `It could be ${lower(one.name)} or ${lower(other.name)}. Which of these would point to ${lower(one.name)}?`, choices: words(random, nameOfClue[right], [...(theirs ? [[nameOfClue[theirs], `That points the other way, to ${lower(other.name)}.`]] : []), ...(both.length ? [[nameOfClue[anyOf(random, both)], 'Both can have that, so it doesn\u2019t help.']] : []), [nameOfClue[anyOf(random, neither)], 'That isn\u2019t usual for either one.']]), worked: `Look for: ${clueWords(apart(one, other).slice(0, 3))}. For ${lower(other.name)}, it would be: ${clueWords(apart(other, one).slice(0, 3))}.`, after: { section: { id: one.id } } };
		} },
		{ id: 'minerals', name: 'What\u2019s it ore of?', lesson: 'nickel', make(random) {
			const PAIRS = [['Pentlandite', 'nickel'], ['Sphalerite', 'zinc'], ['Galena', 'lead'], ['Spodumene', 'lithium'], ['Cassiterite', 'tin'], ['Scheelite', 'tungsten'], ['Molybdenite', 'molybdenum'], ['Chromite', 'chromium'], ['Uraninite', 'uranium'], ['Sylvite', 'potash'], ['Ilmenite', 'titanium'], ['Bornite', 'copper'], ['Gibbsite', 'aluminum'], ['Monazite', 'rareearths'], ['Hematite', 'iron'], ['Columbite', 'niobium'], ['Acanthite', 'silver'], ['Cobaltite', 'cobalt']];
			const [mineral, id] = anyOf(random, PAIRS), wrong = mixed(random, PAIRS.filter(([, other]) => other !== id && !commodityOf(other).minerals.includes(mineral))).slice(0, 3);
			return { ask: `What do people mine ${lower(mineral)} for?`, choices: words(random, commodityOf(id).name, wrong.map(([other, metal]) => [commodityOf(metal).name, `That comes from ${lower(other)}, among others.`])), worked: `${commodityOf(id).uses.replace(/\.$/, '')}: that\u2019s where it goes. ${commodityOf(id).note}` };
		} },
		{ id: 'metal', name: 'How much metal?', lesson: 'worth', make(random) {
			const [id, unit, factor, grades, sizes] = anyOf(random, METALS), grade = anyOf(random, grades), size = anyOf(random, sizes), tonnes = size * 1e6 * grade * factor, isGold = id === 'gold', right = isGold ? tonnes * 32150.7466 / 1e6 : tonnes / 1e6, write = value => isGold ? `${say(value)} million ounces` : value >= 1 ? `${say(value)} million tonnes` : `${say(value * 1e6)} tonnes`;
			return { ask: `A deposit is ${size} Mt at ${say(grade)}${unit.startsWith('%') ? '' : ' '}${unit}. How much ${id} does it hold?`, choices: numbers(random, right, isGold ? [[size * grade / 1000 * 32.15 * 10, 'Ten times too high.'], [right / 10, 'Ten times too low.'], [size * grade / 28.35, 'That uses kitchen ounces. Gold goes by the troy ounce, 31.1 g.'], [size * grade, 'That\u2019s grams, in millions. Divide by 31.1 for ounces.']] : [[right * 10, 'Ten times too high. Percent means out of 100.'], [right / 10, 'Ten times too low. Percent means out of 100.'], [right * 100, 'You didn\u2019t divide by 100 for the percent.']], write), worked: isGold ? `${size} million tonnes \u00d7 ${say(grade)} g = ${say(size * grade)} million grams. Divided by 31.1, that\u2019s ${write(right)}.` : `${size} million \u00d7 ${say(grade)} / 100 = ${write(right)}.` };
		} },
		{ id: 'better', name: 'Which holds more?', lesson: 'worth', make(random) {
			let one, two;
			const [id, unit, factor, grades, sizes] = anyOf(random, METALS), make = () => ({ size: anyOf(random, sizes), grade: anyOf(random, grades) }), metal = ({ size, grade }) => size * grade;
			do { one = make(); two = make(); } while (one.size <= two.size || one.grade >= two.grade || Math.abs(Math.log(metal(one) / metal(two))) < 0.2);
			const isFirst = metal(one) > metal(two), write = ({ size, grade }) => `${size} Mt at ${say(grade)}${unit.startsWith('%') ? '' : ' '}${unit}`, [right, wrong] = isFirst ? [one, two] : [two, one];
			return { ask: `Which one holds more ${id}?`, choices: words(random, write(right), [[write(wrong), isFirst ? 'It\u2019s richer, but there isn\u2019t enough of it. Multiply size by grade.' : 'It\u2019s bigger, but too poor. Multiply size by grade.'], ['They\u2019re about the same', 'Multiply each size by its grade, and compare.']]), worked: `${right.size} \u00d7 ${say(right.grade)} = ${say(metal(right))}, against ${wrong.size} \u00d7 ${say(wrong.grade)} = ${say(metal(wrong))}. That\u2019s ${say(metal(right) / metal(wrong))} times as much. ${isFirst ? 'The richer one could still be the better mine, since it costs less to dig.' : 'It\u2019s also the cheaper one to dig, per tonne of metal.'}`, after: { worth: { unit, spot: { tonnes: right.size, grade: right.grade }, known: [{ name: 'The other one', tonnes: wrong.size, grade: wrong.grade }] } } };
		} },
	];
	return { KINDS, lower, clueWords };
})();
