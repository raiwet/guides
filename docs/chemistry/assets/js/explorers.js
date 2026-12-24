// The things to play with in the lessons: some sliders and choices, and what they draw and say.
//   controls   { id, name, from, to, step, show } for a slider, or { id, name, options } to pick one
//   show       takes their values, and gives back { figures, words }
// Nothing here touches the page.
const Explorers = (function () {
	const { say, whole, raised, scientific } = Draw, { LIST, BY, STEADY, METALS, DISSOLVES, CHAINS } = Elements, plain = value => say(value), unit = name => value => `${say(value)} ${name}`;
	const curve = (rule, from, to, count = 140) => Array.from({ length: count + 1 }, (_, i) => { const x = from + (to - from) * i / count; return [x, rule(x)]; });
	const STUFF = [['H2O', 'Water'], ['NaCl', 'Salt'], ['CaCO3', 'Calcite'], ['CO2', 'Carbon dioxide'], ['Au', 'Gold']];

	return {
		building: { controls: [{ id: 'protons', name: 'Protons', from: 1, to: 10, step: 1, show: plain }, { id: 'neutrons', name: 'Neutrons', from: 0, to: 12, step: 1, show: plain }, { id: 'electrons', name: 'Electrons', from: 0, to: 10, step: 1, show: plain }], show({ protons, neutrons, electrons }) {
			const { name, symbol } = LIST[protons - 1], charge = protons - electrons, steady = STEADY[protons].includes(neutrons);
			return { figures: [{ atom: { protons, neutrons, electrons } }], words: `<b>${name}-${protons + neutrons}</b>${charge ? `, as an ion: ${symbol}${raised(`${Math.abs(charge) > 1 ? Math.abs(charge) : ''}`)}${charge > 0 ? '⁺' : '⁻'}` : ', with no charge'}. ${steady ? 'It’s stable.' : 'That many neutrons isn’t stable, so it would fall apart sooner or later.'}` };
		} },
		mapped: { controls: [{ id: 'show', name: 'Shade by', options: [['kind', 'Kind'], ['pull', 'Pull on electrons']] }], show: ({ show }) => ({ figures: [{ table: { show } }], words: show === 'kind' ? '<b>Metals</b> are most of it, on the left. <b>Nonmetals</b> are at the top right. A staircase of in-between ones divides them, and silicon is on it. The last column hardly reacts at all.' : 'Darker pulls harder. It’s called <b>electronegativity</b>. It goes up toward the top right, and <b>fluorine pulls hardest of all</b>.' }) },
		sharing: { controls: [{ id: 'one', name: 'One atom', options: ['H', 'C', 'Na', 'Si', 'Fe'].map(symbol => [symbol, BY[symbol].name]) }, { id: 'other', name: 'The other', options: ['H', 'C', 'S', 'O', 'Cl'].map(symbol => [symbol, BY[symbol].name]) }], show({ one, other }) {
			const { gap, kind } = Reactions.bond(BY[one].pull, BY[other].pull);
			return { figures: [{ shared: { one, other } }], words: `${say(BY[one].pull)} against ${say(BY[other].pull)}: a difference of ${say(gap)}. ${{ ionic: '<b>One takes the electrons outright.</b> The two are held by opposite charge. That’s an ionic bond.', polar: '<b>Shared, but not fairly.</b> One end is a little negative, and the other a little positive.', even: '<b>Shared about evenly.</b> A plain covalent bond.' }[kind]}` };
		} },
		moles: { controls: [{ id: 'what', name: 'What', options: STUFF }, { id: 'grams', name: 'How much', from: 0, to: 200, step: 1, show: unit('g') }], show({ what, grams }) {
			const mass = Reactions.mass(what), count = grams / mass;
			return { figures: [{ bars: { label: 'The mass of one mole', unit: ' g', most: 200, rows: STUFF.map(([id, name]) => ({ name: `One mole of ${name.toLowerCase()}`, value: Reactions.mass(id), look: id === what ? 'fill-second' : 'fill-soft' })) } }], words: `${grams} g / ${say(mass, 4)} g = <b>${say(count)} moles</b>. That’s ${grams ? scientific(count * Reactions.AVOGADRO) : 'no'} of them.` };
		} },
		balancing: { controls: [{ id: 'hydrogen', name: 'Hydrogen, H₂', from: 1, to: 6, step: 1, show: plain }, { id: 'oxygen', name: 'Oxygen, O₂', from: 1, to: 6, step: 1, show: plain }, { id: 'water', name: 'Water, H₂O', from: 1, to: 6, step: 1, show: plain }], show({ hydrogen, oxygen, water }) {
			const isH = hydrogen === water, isO = oxygen * 2 === water;
			return { figures: [{ counted: { left: [{ name: 'H₂', atoms: ['H', 'H'], count: hydrogen }, { name: 'O₂', atoms: ['O', 'O'], count: oxygen }], right: [{ name: 'H₂O', atoms: ['H', 'O', 'H'], count: water }] } }], words: `Hydrogen: ${hydrogen * 2} in, ${water * 2} out${isH ? ' ✓' : ''}. Oxygen: ${oxygen * 2} in, ${water} out${isO ? ' ✓' : ''}. ${isH && isO ? `<b>Balanced!</b>${oxygen > 1 ? ' You could divide them all, to get 2, 1 and 2.' : ''}` : 'Not yet.'}` };
		} },
		limiting: { controls: [{ id: 'nitrogen', name: 'Nitrogen, N₂', from: 1, to: 6, step: 1, show: plain }, { id: 'hydrogen', name: 'Hydrogen, H₂', from: 1, to: 12, step: 1, show: plain }], show({ nitrogen, hydrogen }) {
			const times = Math.min(nitrogen, Math.floor(hydrogen / 3)), leftN = nitrogen - times, leftH = hydrogen - 3 * times;
			return { figures: [{ bars: { label: 'What you end up with', most: 12, rows: [{ name: 'Ammonia made, NH₃', value: 2 * times }, { name: 'Nitrogen left', value: leftN, look: 'fill-second' }, { name: 'Hydrogen left', value: leftH, look: 'fill-second' }] } }], words: `N₂ + 3 H₂ → 2 NH₃, so each nitrogen needs three hydrogens. ${leftN === 0 && leftH === 0 ? '<b>Just right: nothing’s left over.</b>' : `<b>${hydrogen / 3 < nitrogen ? 'Hydrogen' : 'Nitrogen'} runs out first.</b> More of the other wouldn’t help.`}` };
		} },
		barrier: { controls: [{ id: 'warm', name: 'Temperature', from: 0, to: 100, step: 5, show: unit('°C') }, { id: 'helper', name: 'Catalyst', options: [['', 'None'], ['yes', 'Added']] }, { id: 'kind', name: 'It', options: [['out', 'Gives off heat'], ['in', 'Takes in heat']] }], show({ warm, helper, kind }) {
			const change = kind === 'out' ? -80 : 60, high = helper ? 75 : 100, times = Reactions.enough(high, warm) / Reactions.enough(100, 25);
			return { figures: [{ hill: { barrier: high + (kind === 'in' ? 60 : 0), change } }], words: `It goes ${Math.abs(times - 1) < 0.01 ? '<b>just as fast</b>' : `<b>${say(times)} times</b> as fast`} as it would at 25 °C with no catalyst. ${helper ? 'The catalyst found a lower way over. It isn’t used up.' : 'Warmer means more hits hard enough to get over the hill.'} The start and the end don’t move.` };
		} },
		balanced: { controls: [{ id: 'start', name: 'Start with this much A', from: 0, to: 100, step: 5, show: value => `${value}%` }, { id: 'K', name: 'K', from: -2, to: 2, step: 0.25, show: value => say(10 ** value) }], show({ start, K }) {
			const real = 10 ** K, [a, b] = Reactions.settle(start, 100 - start, real), over = x => Math.exp(-x * 0.9);
			return { figures: [{ graph: { label: 'A and B settling down', x: { from: 0, to: 6, name: 'time', ticks: [] }, y: { from: 0, to: 100, name: '%' }, lines: [{ points: curve(x => a + (start - a) * over(x), 0, 6) }, { points: curve(x => b + (100 - start - b) * over(x), 0, 6), look: 'look-second' }], dots: [{ x: 6, y: a, look: 'fill-main', name: 'A' }, { x: 6, y: b, name: 'B' }] } }], words: `It settles at ${say(a)}% A and ${say(b)}% B. <b>Where you start makes no difference</b>, only K does. ${real > 3 ? 'A big K means mostly B.' : real < 0.33 ? 'A small K means mostly A.' : 'K near 1 leaves plenty of both.'}` };
		} },
		acidity: { controls: [{ id: 'at', name: 'pH', from: 0, to: 14, step: 0.5, show: plain }], show({ at }) {
			const times = 10 ** Math.abs(7 - at);
			return { figures: [{ scale: { at } }], words: `H⁺ is ${say(10 ** -at)} moles a litre. ${at === 7 ? '<b>Neutral</b>, like pure water.' : `That’s <b>${say(times)} times ${at < 7 ? 'more' : 'less'}</b> than in pure water, so it’s ${at < 7 ? 'an acid' : 'a base'}.`} Each step is ten times.` };
		} },
		metals: { controls: [{ id: 'solid', name: 'Put in a piece of', options: ['Mg', 'Zn', 'Fe', 'Cu', 'Ag'].map(symbol => [symbol, BY[symbol].name]) }, { id: 'dissolved', name: 'With this dissolved', options: ['Cu', 'Zn', 'Ag', 'Pb'].map(symbol => [symbol, BY[symbol].name]) }], show({ solid, dissolved }) {
			const gap = METALS[dissolved] - METALS[solid], [one, other] = [BY[solid].name, BY[dissolved].name.toLowerCase()], volts = METALS;
			return { figures: [{ graph: { label: 'The metals, from the keenest to give up electrons to the least', x: { from: -2.6, to: 1.8, name: 'volts: keener on the left', ticks: [-2, -1, 0, 1] }, y: { from: 0, to: 1, ticks: [] }, tall: 130, dots: Object.keys(volts).map((symbol, i) => ({ x: volts[symbol], y: i % 2 ? 0.28 : 0.62, name: symbol, side: 'left', look: symbol === solid ? 'fill-main' : symbol === dissolved ? 'fill-second' : 'fill-soft' })) } }], words: solid === dissolved ? 'The same metal, so nothing changes.' : gap > 0 ? `<b>${one} gives its electrons to the ${other}.</b> The ${one.toLowerCase()} dissolves, and ${other} metal grows on it. Wire them apart and you have a ${say(gap)} volt battery.` : `Nothing happens. <b>${one} holds its electrons tighter than ${other} does.</b>` };
		} },
		dissolving: { controls: [{ id: 'warm', name: 'Water temperature', from: 0, to: 100, step: 5, show: unit('°C') }], show: ({ warm }) => ({ figures: [{ graph: { label: 'How much dissolves in 100 grams of water', x: { from: 0, to: 100, name: '°C' }, y: { from: 0, to: 80, name: 'g in 100 g of water' }, lines: [['halite', 'look-main'], ['sylvite', 'look-second'], ['nitre', 'look-faint']].map(([id, look]) => ({ points: curve(x => Reactions.dissolves(id, x), 0, 100, 100), look })), dots: [{ x: warm, y: Reactions.dissolves('halite', warm), look: 'fill-main' }, { x: warm, y: Reactions.dissolves('sylvite', warm) }] } }], words: `Salt (the flat line): <b>${say(Reactions.dissolves('halite', warm))} g</b>. Potash (the rising one): <b>${say(Reactions.dissolves('sylvite', warm))} g</b>. Heat hardly helps salt, but nearly doubles potash. <b>So cool a hot, full brine, and potash comes out while the salt stays in.</b>` }) },
		squeezing: { controls: [{ id: 'warm', name: 'Temperature', from: -50, to: 300, step: 10, show: unit('°C') }, { id: 'room', name: 'Volume', from: 5, to: 50, step: 1, show: unit('L') }], show({ warm, room }) {
			const press = V => Reactions.gas({ V, n: 1, T: warm });
			return { figures: [{ graph: { label: 'The pressure of one mole of gas', x: { from: 5, to: 50, name: 'litres' }, y: { from: 0, to: 1000, name: 'kPa' }, lines: [{ points: curve(V => Reactions.gas({ V, n: 1, T: 25 }), 5, 50), look: 'look-faint' }, { points: curve(press, 5, 50) }], dots: [{ x: room, y: press(room) }] } }], words: `One mole at ${say(warm)} °C in ${room} L pushes with <b>${say(press(room))} kPa</b>. ${warm === 25 ? '' : 'The grey line is 25 °C. '}Half the room, twice the pressure. Twice the <i>kelvins</i>, twice the pressure.` };
		} },
		chains: { controls: [{ id: 'carbons', name: 'Carbons', from: 1, to: 10, step: 1, show: plain }], show({ carbons }) {
			const [name, boils] = CHAINS[carbons - 1];
			return { figures: [{ chain: { carbons } }], words: `<b>${name}, C${carbons > 1 ? Draw.lowered(carbons) : ''}H${Draw.lowered(2 * carbons + 2)}.</b> It boils at ${say(boils, 4)} °C, so at room temperature it’s ${boils < 20 ? 'a gas' : 'a liquid'}. ${{ 1: 'Natural gas is mostly this.', 3: 'What’s in a barbecue tank.', 4: 'Lighter fluid. It’s kept liquid by pressure.', 8: 'Gasoline is a mix of ones around this size.', 10: 'Diesel starts at about this size.' }[carbons] ?? 'Longer chains cling to each other more, so they boil hotter.'}` };
		} },
	};
})();
