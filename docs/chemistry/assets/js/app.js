(function () {
	const { say, whole } = Draw, { LIST, BY, METALS, ACIDS } = Elements, { read, pretty, massOf, balance } = Reactions;

	// The lessons, the problems and the tabs are the shared part of every guide: learn.js. ToolParts is in learn-parts.js
	const learn = Learn({ key: 'chemistry-guide' }), { el, data, start, number, box, pills, result, problem, showTool } = learn;
	const { typed, figure, pair, trio, note, table, select, example, unread, UNREAD } = ToolParts(learn);
	const signedBox = (id, name, place) => box(id, name, place, 'text');  // an iPhone's number pad has no minus sign
	const KIND = { metal: 'A metal', nonmetal: 'A nonmetal', metalloid: 'In between a metal and a nonmetal', noble: 'A noble gas: it hardly reacts', unknown: 'Too short-lived for anyone to be sure what it’s like' };

	const TOOLS = {
		mass: { name: 'Molar mass', about: 'What a mole weighs, what percent each element is, and grams to moles.', fields: () => [box('formula', 'Formula', 'CuFeS2', 'text'), note('Capitals matter: Co is cobalt, and CO is carbon monoxide. For built-in water, use a dot or a star: CaSO4*2H2O.'), pair(box('formula-grams', 'Grams', '100'), box('formula-moles', 'Or moles', '')), example('mass', { formula: 'CuFeS2', 'formula-grams': '100', 'formula-moles': '' })],
			answer() {
				const words = String(typed('formula')).trim(), grams = number('formula-grams'), moles = number('formula-moles');
				if (!words) return problem('Type a formula, like CuFeS2.');
				const { counts, problem: wrong } = read(words);
				if (wrong) return problem(wrong);
				if (unread(['formula-grams', 'formula-moles'])) return problem(UNREAD);
				if ([grams, moles].some(value => value !== null && value < 0)) return problem('The amount can’t be below zero.');
				const each = massOf(counts), amount = grams !== null ? grams / each : moles, both = grams !== null && moles !== null;
				return [result(`${say(each, 5)} g a mole`, `${pretty(words)}`, both ? 'You typed both grams and moles, so this goes by the grams.' : '', amount !== null ? grams !== null ? `${say(grams, 5)} g is ${say(amount, 4)} moles.` : `${say(moles, 5)} moles is ${say(moles * each, 5)} g.` : ''),
					table(['Element', 'Atoms', 'By weight', ...(amount !== null ? ['Grams'] : [])], Object.entries(counts).sort(([a, x], [b, y]) => y * BY[b].mass - x * BY[a].mass).map(([symbol, count]) => [BY[symbol].name, whole(count), `${say(100 * count * BY[symbol].mass / each, 4)}%`, ...(amount !== null ? [say(amount * count * BY[symbol].mass, 4)] : [])]))];
			} },

		balance: { name: 'Balance an equation', about: 'Finds the numbers that balance a reaction, and how much of everything it takes.', fields: () => [box('reaction', 'Reaction', 'FeS2 + O2 -> Fe2O3 + SO2', 'text'), note('Put + between things, and -> or = between the sides. You don’t need numbers in front.'), pair(select('reaction-which', 'You have this much of', parts().map((one, i) => [String(i), pretty(one)]), '0'), box('reaction-grams', 'Grams', '100')), example('balance', { reaction: 'FeS2 + O2 -> Fe2O3 + SO2', 'reaction-which': '0', 'reaction-grams': '100' })],
			answer() {
				if (!String(typed('reaction')).trim()) return problem('Type a reaction, like H2 + O2 -> H2O.');
				const made = balance(typed('reaction')), grams = number('reaction-grams');
				if (made.problem) return problem(made.problem);
				// The list to pick from changes with the reaction
				const list = document.getElementById('box-reaction-which'), names = [...made.left, ...made.right], shown = [...list.options].map(({ textContent }) => textContent);
				if (shown.join() !== names.map(pretty).join()) { list.replaceChildren(...names.map((one, i) => el('option', { value: String(i), textContent: pretty(one) }))); list.value = names[typed('reaction-which', '0')] ? typed('reaction-which', '0') : '0'; }
				if (unread(['reaction-grams'])) return problem(UNREAD);
				if (grams !== null && grams < 0) return problem('The amount can’t be below zero.');
				const which = names[typed('reaction-which', '0')] ? Number(typed('reaction-which', '0')) : 0, side = (from, to) => names.slice(from, to).map((one, i) => `${made.numbers[from + i] > 1 ? `${made.numbers[from + i]} ` : ''}${pretty(one)}`).join(' + '), masses = made.counts.map(massOf), times = grams === null ? null : grams / masses[which] / made.numbers[which];
				return [result(`${side(0, made.left.length)} → ${side(made.left.length)}`), table(['', 'Moles', ...(times !== null ? ['Grams'] : [])], names.map((one, i) => [`${pretty(one)}${i < made.left.length ? ' (used)' : ' (made)'}`, times === null ? whole(made.numbers[i]) : say(made.numbers[i] * times, 4), ...(times !== null ? [say(made.numbers[i] * times * masses[i], 4)] : [])])), note(times === null ? 'Type how many grams you have of one, to see how much of the rest.' : `If all the ${pretty(names[which])} reacts, and nothing else runs out first.`)];
			} },

		ph: { name: 'pH', about: 'The pH of an acid or a base, from how strong it’s mixed.', fields: () => [select('ph-what', 'What', [...Object.entries(ACIDS).map(([id, [name]]) => [id, name]), ['own', 'Another weak acid']], 'acetic', () => showTool('ph')), ...(typed('ph-what') === 'own' ? [signedBox('ph-pka', 'Its pKa', '4.2')] : []), box('ph-strength', 'Moles per litre', '0.1'), example('ph', { 'ph-what': 'acetic', 'ph-strength': '0.1' })],
			answer() {
				const own = typed('ph-what') === 'own', strength = number('ph-strength'), pKa = number('ph-pka');
				if (unread(['ph-strength', ...(own ? ['ph-pka'] : [])])) return problem(UNREAD);
				if (strength === null || (own && pKa === null)) return problem(own ? 'Type its pKa and how strong it’s mixed.' : 'Type how many moles are in each litre.');
				if (!(strength >= 0) || strength > 20) return problem('Moles per litre goes from 0 to about 20.');
				const [name, K, isBase] = own ? ['Your acid', 10 ** -pKa, false] : ACIDS[typed('ph-what', 'acetic')], at = Reactions.pH(strength, K, isBase), split = K === null || !strength ? null : 100 * 10 ** -(isBase ? 14 - at : at) / strength;
				return [result(`pH ${at.toFixed(2)}`, K === null ? 'It’s strong, so all of it splits up.' : split !== null ? `Only ${say(Math.min(100, split))}% of it splits up, so it’s ${isBase ? 'a weak base' : 'a weak acid'}.` : 'With nothing in it, it’s only water.', K === null ? '' : `p${isBase ? 'Kb' : 'Ka'} is ${say(-Math.log10(K))}.`), figure({ scale: { at: Math.min(14, Math.max(0, at)) } }), note(`At 25 °C, in pure water.${strength > 0.5 ? ' At this strength, the real pH can be off by a few tenths.' : ''}${typed('ph-what') === 'carbonic' ? ' This counts all the dissolved CO₂ as the acid, and only the first H⁺ it gives up.' : ''}`)];
			} },

		solution: { name: 'Solutions', about: 'How much to weigh out, or how much to dilute.', fields: () => { const isDilute = Boolean(typed('solution-kind')); return [pills('solution-kind', 'Do', [['', 'Weigh it out'], ['dilute', 'Dilute it']], () => showTool('solution')), ...(isDilute ? [pair(box('dilute-from', 'You have, M', '12'), box('dilute-to', 'You want, M', '1')), box('dilute-final', 'How much in all, mL', '500')] : [box('solution-formula', 'What’s dissolved', 'NaCl', 'text'), pair(box('solution-strength', 'Moles per litre', '0.5'), box('solution-volume', 'How much in all, mL', '250'))]), example('solution', isDilute ? { 'dilute-from': '12', 'dilute-to': '1', 'dilute-final': '500' } : { 'solution-formula': 'NaCl', 'solution-strength': '0.5', 'solution-volume': '250' })]; },
			answer() {
				if (typed('solution-kind')) {
					const ids = ['dilute-from', 'dilute-to', 'dilute-final'], [from, to, final] = ids.map(number);
					if (unread(ids)) return problem(UNREAD);
					if ([from, to, final].some(value => value === null)) return problem('Type all three.');
					if (![from, to, final].every(value => value > 0)) return problem('They all have to be above zero.');
					if (to > from) return problem('Adding water can’t make it stronger.');
					const take = to * final / from;
					return [result(`${say(take, 4)} mL, topped up to ${say(final, 4)} mL`, `That’s about ${say(final - take, 4)} mL of water. It’s ${say(from / to)} times weaker.`), note('For a strong acid, start with most of the water, and pour the acid into it slowly. Never the other way around: it can boil and spit.')];
				}
				const { counts, problem: wrong } = read(typed('solution-formula')), ids = ['solution-strength', 'solution-volume'], [strength, volume] = ids.map(number);
				if (!String(typed('solution-formula')).trim()) return problem('Type the formula of what’s dissolved.');
				if (wrong) return problem(wrong);
				if (unread(ids)) return problem(UNREAD);
				if (strength === null || volume === null) return problem('Type how strong you want it, and how much.');
				if (!(strength > 0 && volume > 0)) return problem('They both have to be above zero.');
				const moles = strength * volume / 1000, grams = moles * massOf(counts);
				return [result(`Weigh out ${say(grams, 4)} g`, `${say(moles)} moles at ${say(massOf(counts), 5)} g each.`, `Dissolve it in some of the water, then top it up to ${say(volume, 4)} mL.`), table(['', ''], [['Grams per litre', say(strength * massOf(counts), 4)], ['mg/L', say(strength * massOf(counts) * 1000, 4)]]), note('It doesn’t check that this much will dissolve.')];
			} },

		gas: { name: 'Gases', about: 'Type any three of pressure, volume, moles and temperature.', fields: () => [pair(box('gas-pressure', 'Pressure, kPa', '101.3'), box('gas-volume', 'Volume, L', '')), pair(box('gas-moles', 'Moles', '1'), signedBox('gas-warm', 'Temperature, °C', '25')), box('gas-formula', 'Which gas (if you want its weight)', 'CO2', 'text'), example('gas', { 'gas-pressure': '101.325', 'gas-volume': '', 'gas-moles': '1', 'gas-warm': '25', 'gas-formula': 'CO2' })],
			answer() {
				const ids = ['gas-pressure', 'gas-volume', 'gas-moles', 'gas-warm'], [P, V, n, T] = ids.map(number), words = String(typed('gas-formula')).trim(), count = [P, V, n, T].filter(value => value !== null).length;
				if (unread(ids)) return problem(UNREAD);
				if (count !== 3) return problem(count < 3 ? `Type ${3 - count} more.` : 'That’s all four. Clear the one you want worked out.');
				if ([P, V, n].some(value => value !== null && !(value > 0))) return problem('Pressure, volume and moles have to be above zero.');
				if (T !== null && T <= -273.15) return problem('Nothing can be as cold as −273.15 °C.');
				const found = Reactions.gas({ P, V, n, T }), all = { P: P ?? found, V: V ?? found, n: n ?? found, T: T ?? found }, made = words ? read(words) : null, out = [result(P === null ? `${say(found, 4)} kPa` : V === null ? `${say(found, 4)} L` : n === null ? `${say(found, 4)} moles` : `${say(found, 4)} °C`, `PV = nRT, with the temperature as ${say(all.T + 273.15, 4)} K.`, `The pressure is ${say(all.P / 101.325)} times ordinary air.`)];
				if (made?.problem) out.push(note(made.problem)); else if (made) { const each = massOf(made.counts); out.push(el('p', { textContent: `That’s ${say(all.n * each, 4)} g of ${pretty(words)}, at ${say(all.n * each / all.V)} g/L. It’s ${each > 28.97 ? 'heavier than air, so it settles in low spots' : 'lighter than air, so it rises'}.` })); }
				return [...out, note(all.P > 1000 || all.T < -50 ? 'At high pressure or very low temperature, real gases stray from this rule.' : 'Pressure here is the full pressure. A gauge leaves out the air: add 101 kPa to what it says.')];
			} },

		elements: { name: 'Elements', about: 'Look up an element, or two to see how they’d bond.', fields: () => [select('element-one', 'Element', LIST.map(({ symbol, name, number }) => [symbol, `${name} (${symbol}, ${number})`]).sort((a, b) => a[1].localeCompare(b[1], 'en')), 'Cu'), select('element-other', 'With', [['', 'Nothing'], ...LIST.map(({ symbol, name }) => [symbol, `${name} (${symbol})`]).sort((a, b) => a[1].localeCompare(b[1], 'en'))], ''), pills('element-show', 'Shade the table by', [['kind', 'Kind'], ['pull', 'Pull on electrons']])],
			answer() {
				const one = BY[typed('element-one', 'Cu')] ?? BY.Cu, other = BY[typed('element-other')], picked = [one.symbol, ...(other ? [other.symbol] : [])], rows = ({ symbol, name, number, mass, pull }) => [name, whole(number), say(mass, 6), pull === null ? '–' : say(pull), symbol in METALS ? `${say(METALS[symbol])} V` : '–'], out = [result(`${one.name}, ${one.symbol}`, `Number ${one.number}. ${KIND[one.kind]}.`)];
				if (other) { if (one.pull === null || other.pull === null) out.push(note('One of these hardly bonds, or hasn’t been measured, so there’s nothing to compare.')); else if (one.kind === 'metal' && other.kind === 'metal') out.push(el('p', { textContent: 'Two metals pool their electrons. That’s an alloy, not a bond with a formula.' })); else { const { gap, kind } = Reactions.bond(one.pull, other.pull); out.push(el('p', { textContent: `They differ by ${say(gap)}, so the bond is ${{ ionic: 'ionic: one takes the electrons', polar: 'polar: shared, but unevenly', even: 'covalent: shared about evenly' }[kind]}.` }), figure({ shared: { one: one.symbol, other: other.symbol } })); } }
				return [...out, figure({ table: { show: typed('element-show', 'kind'), picked } }), table(['', 'Number', 'Mass', 'Pull', 'As a metal'], [rows(one), ...(other ? [rows(other)] : [])]), note('Mass is grams a mole. Pull is electronegativity (Pauling). The voltage says how keen a metal is to give up electrons: the lower, the keener.')];
			} },
	};
	// What's in the reaction that's typed, for the list to pick from
	function parts() { const made = balance(data.typed.reaction || 'FeS2 + O2 -> Fe2O3 + SO2'); return made.problem ? ['FeS2'] : [...made.left, ...made.right]; }

	start(TOOLS);
})();
