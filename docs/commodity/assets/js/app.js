(function () {
	const { say, whole } = Draw, { LIST, GROUPS, SCRAP, find, small, stop } = Commodities, { UNITS, COMPOUNDS, TERMS } = Money;

	// The lessons, the problems and the tabs are the shared part of every guide: learn.js. ToolParts is in learn-parts.js
	const learn = Learn({ key: 'commodity-guide' }), { el, data, keep, start, number, box, pasteBox, result, problem, showTool, showView } = learn;
	const { typed, figure, pair, trio, note, table, select, example, unread, UNREAD } = ToolParts(learn);
	const signedBox = (id, name, place) => box(id, name, place, 'text');  // an iPhone's number pad has no minus sign
	const { dollars } = Money, round = value => `${value < 0 ? '−' : ''}$${whole(Math.abs(value))}`;
	const options = Object.entries(GROUPS).flatMap(([group, name]) => LIST.filter(one => one.group === group).map(one => [one.id, one.name]).sort(([, a], [, b]) => a < b ? -1 : 1)).sort(([, a], [, b]) => a < b ? -1 : 1);
	const first = text => text && text[0].toUpperCase() + text.slice(1);
	const lists = ({ critical: [here, there] }) => here && there ? 'Canada’s and the United States’' : here ? 'Canada’s' : there ? 'The United States’, not Canada’s' : 'Neither';
	const leads = one => one.top.length ? one.top.map(([name, share]) => `${name} ${share}%`).join(', ') : 'China, mostly. The numbers aren’t published';

	const near = (value, digits = 3) => whole(Number(value.toPrecision(digits)));
	const MINES = 'Escarpa, 1100, 3400\nNorth Pit, 450, 4100\nDeep Lake, 180, 6900\nLos Altos, 800, 4700\nRiver, 260, 5600\nHighland, 390, 5900\nOld Town, 150, 8300\nSilver Bay, 310, 7400';
	const SHARES = 'DR Congo, 74\nIndonesia, 14\nRussia, 2\nMadagascar, 1';
	const EARTHS = 'La, 24, 1\nCe, 47, 1.5\nPr, 5, 80\nNd, 17, 80\nSm, 2, 3\nDy, 0.4, 300\nTb, 0.1, 1000\nOther, 4.5, 5';

	// The problems are listed in the same order as the lessons
	const place = ({ lesson }) => Lessons.LIST.findIndex(({ id }) => id === lesson);
	Practice.KINDS.sort((a, b) => place(a) - place(b));

	// Lines of a name and some numbers. Gives back { rows } or { wrong }: what to say about the first bad line
	function lines(id, count, looks) {
		const all = String(typed(id)).split('\n').map(line => line.trim()).filter(Boolean), rows = [];
		for (const [i, line] of all.entries()) {
			const [name, ...rest] = line.split(/\s*[,;\t]\s*/), values = rest.filter(Boolean).map(text => Number(text.replace('%', '')));
			if (i === 0 && all.length > 1 && values.length && values.every(Number.isNaN)) continue;  // a row of headings
			if (!name || values.length < count || !values.slice(0, count).every(value => Number.isFinite(value) && value >= 0)) return { wrong: `Line ${i + 1} can’t be read: “${line.slice(0, 40)}”. It should look like ${looks}.` };
			rows.push([name, ...values.slice(0, count)]);
		}
		return { rows };
	}

	const TOOLS = {
		find: { name: 'Commodities', about: 'What it’s for, who makes it, how it’s sold and what moves its price.', fields: () => [select('find-one', 'Commodity', options, 'copper')],
			answer() {
				const one = find(typed('find-one', 'copper'));
				return [result(one.symbol ? `${one.name} (${one.symbol})` : one.name, `${stop(one.uses)}`), ...(one.top.length ? [figure({ bars: { label: `Who produces ${small(one.name)}`, unit: '%', most: 100, rows: one.top.map(([name, value], i) => ({ name, value, look: i ? 'fill-soft' : 'fill-second' })) } })] : []), table(null, [['How much', `${one.made}${one.top.length ? ` in ${one.year}` : ''}`], ...(one.refines ? [['Refining', one.refines]] : []), ['What leaves the mine', one.ships], ['How it’s sold', one.sold], ...(one.extra ? [['Comes along with', first(one.extra)]] : []), ['What moves the price', one.moves], ['What could replace it', one.swap], ['Recycled', SCRAP[one.scrap]], ['In Canada', one.canada], ['On a critical list', lists(one)]]), ...(one.deposit ? [el('p', {}, el('a', { href: `/guides/deposit/?commodity=${one.deposit}`, textContent: 'Where it’s found, in the Deposit Guide' }))] : [])];
			} },

		compare: { name: 'Compare', about: 'Two of them, side by side.', fields: () => [pair(select('compare-one', 'One', options, 'lithium'), select('compare-two', 'The other', options, 'cobalt'))],
			answer() {
				const [one, two] = [find(typed('compare-one', 'lithium')), find(typed('compare-two', 'cobalt'))];
				if (one === two) return problem('Pick two different ones.');
				const row = (name, get) => [name, get(one), get(two)];
				return [table(['', one.name, two.name], [row('For', ({ uses }) => uses), row('A year', ({ made }) => made), row('Who', leads), row('Refining', ({ refines }) => refines || 'Much the same places'), row('Sold', ({ sold }) => sold), row('Comes with', ({ extra }) => first(extra) || 'Mined for itself'), row('Price moves on', ({ moves }) => moves), row('Swap for', ({ swap }) => swap), row('Recycled', ({ scrap }) => SCRAP[scrap]), row('Critical list', lists), row('In Canada', ({ canada }) => canada)])];
			} },

		convert: { name: 'Unit conversion', about: 'Turn a price into other units, and see what a grade is worth.', fields: () => [pair(box('convert-price', 'Price, $', '4.5'), select('convert-unit', 'For each', Object.entries(UNITS).map(([id, [name]]) => [id, name]), 'lb')), pair(box('convert-grade', 'Grade (if you want)', '0.8'), select('convert-in', 'in', [['%', '%'], ['g', 'g/t, or ppm'], ['ozst', 'oz per short ton']], '%')), example('convert', { 'convert-price': '4.5', 'convert-unit': 'lb', 'convert-grade': '0.8', 'convert-in': '%' })],
			answer() {
				const price = number('convert-price'), grade = number('convert-grade'), from = typed('convert-unit', 'lb'), way = typed('convert-in', '%');
				if (unread(['convert-price', 'convert-grade'])) return problem(UNREAD);
				if (price === null) return problem('Type a price.');
				if (!(price > 0) || (grade !== null && grade < 0)) return problem('The price has to be above zero, and a grade can’t be below it.');
				if (way === '%' && grade > 100) return problem('A grade can’t be over 100%.');
				const share = grade === null ? null : way === '%' ? grade / 100 : way === 'g' ? grade / 1e6 : grade * Money.OUNCE / 907184.74, ton = Money.priceIn(price, from, 't');
				return [...(share !== null ? [result(`${dollars(ton * share)} in each tonne of rock`, 'That’s all of it, before any is lost or anything’s paid for. A mine gets a good deal less.')] : [result(`${dollars(ton)} a tonne`, `From ${dollars(price)} a ${UNITS[from][0]}.`)]), table(['For each', 'Price'], ['g', 'oz', 'lb', 'kg', 'mtu', 'st', 't', 'carat'].map(to => [UNITS[to][0][0].toUpperCase() + UNITS[to][0].slice(1), dollars(Money.priceIn(price, from, to))])), note('Whatever currency goes in comes out. Metal prices are usually in U.S. dollars.')];
			} },

		oxide: { name: 'Oxide conversion', about: 'Turn an oxide or mineral into metal, and back.', fields: () => [select('oxide-name', 'Written as', COMPOUNDS.map(({ name, use }) => [name, `${name}: ${small(use)}`])), pair(box('oxide-given', `${typed('oxide-name', 'Li₂O')}`, '1.4'), box('oxide-metal', 'Or the metal', '')), note('Any unit works: %, ppm, tonnes or pounds.'), example('oxide', { 'oxide-given': '1.4', 'oxide-metal': '' })],
			answer() {
				const one = Money.compound(typed('oxide-name', 'Li₂O')), [given, metal] = ['oxide-given', 'oxide-metal'].map(number);
				if (unread(['oxide-given', 'oxide-metal'])) return problem(UNREAD);
				if ((given === null) === (metal === null)) return problem('Type one of them, and leave the other empty.');
				if ((given ?? metal) < 0) return problem('It can’t be below zero.');
				const inside = metal ?? given * one.share, carbonate = Money.compound('Li₂CO₃').share;
				return [result(given !== null ? `${say(inside)} ${one.metal}` : `${say(metal / one.share)} ${one.name}`, `${one.name} is ${say(one.share * 100, 4)}% ${one.metal}.`, `To go from ${one.metal} to ${one.name}, multiply by ${say(1 / one.share, 4)}.`), ...(one.metal === 'Li' ? [table(['The same lithium as', ''], [['Li', say(inside)], ['Li₂O', say(inside / Money.compound('Li₂O').share)], ['Li₂CO₃ (LCE)', say(inside / carbonate)], ['LiOH·H₂O', say(inside / Money.compound('LiOH·H₂O').share)]])] : []), ...(one.metal === 'K' ? [table(['The same potassium as', ''], [['K', say(inside)], ['K₂O', say(inside / Money.compound('K₂O').share)], ['KCl', say(inside / Money.compound('KCl').share)]])] : [])];
			} },

		concentrate: { name: 'Concentration ratio', about: 'How much concentrate the ore makes, and what’s lost.', fields: () => [pair(box('concentrate-grade', 'Ore, %', '0.6'), box('concentrate-recovery', 'Recovery, %', '88')), box('concentrate-target', 'Concentrate, %', '27'), box('concentrate-ore', 'Ore, tonnes (if you want)', '1000000'), example('concentrate', { 'concentrate-grade': '0.6', 'concentrate-recovery': '88', 'concentrate-target': '27', 'concentrate-ore': '1000000' })],
			answer() {
				const ids = ['concentrate-grade', 'concentrate-recovery', 'concentrate-target', 'concentrate-ore'], [grade, recovery, target, ore] = ids.map(number);
				if (unread(ids)) return problem(UNREAD);
				if ([grade, recovery, target].includes(null)) return problem('Type the first three.');
				if (!(grade > 0 && recovery > 0 && recovery <= 100 && target > 0 && target <= 100) || (ore !== null && !(ore > 0))) return problem('Grades and recovery go from just above 0 to 100%, and tonnes have to be above zero.');
				if (grade >= target) return problem('The concentrate has to be richer than the ore.');
				const made = Money.mill({ grade, recovery, target });
				return [result(`${say(made.ratio)} t of ore for each tonne`, `Each tonne of ore makes ${say(made.made * 1000)} kg of concentrate.`, `The tailings still have ${say(made.left)}% in them.`), figure({ mill: { ...made, grade, target } }), ...(ore !== null ? [table(null, [['Concentrate', `${say(ore * made.made)} t`], ['Metal in it', `${say(ore * grade * recovery / 1e4)} t`], ['Metal lost', `${say(ore * grade * (100 - recovery) / 1e4)} t`], ['Tailings', `${say(ore * (1 - made.made))} t, dry`]])] : [])];
			} },

		paid: { name: 'Smelter payment', about: 'What a mine gets for its concentrate, after the smelter’s cut.', fields: () => [select('paid-kind', 'Metal', [['copper', 'Copper'], ['lead', 'Lead'], ['zinc', 'Zinc'], ['own', 'Another one']], 'copper', () => showTool('paid')), ...(typed('paid-kind', 'copper') === 'own' ? [pair(box('paid-keep', 'Pays for, %', '90'), box('paid-lose', 'But keeps at least, points', '1'))] : []), pair(box('paid-grade', 'Concentrate, %', '26'), box('paid-price', 'Price, $ a pound', '4.5')), trio(signedBox('paid-treatment', 'Treating, $/t', '20'), signedBox('paid-refining', 'Refining, ¢/lb', '2'), box('paid-freight', 'Freight, $/t', '100')), box('paid-ratio', 'Tonnes of ore for each tonne (if you want)', '50'), example('paid', { 'paid-kind': 'copper', 'paid-grade': '26', 'paid-price': '4.5', 'paid-treatment': '20', 'paid-refining': '2', 'paid-freight': '100', 'paid-ratio': '50' })],
			answer() {
				const kind = typed('paid-kind', 'copper'), own = kind === 'own', ids = ['paid-grade', 'paid-price', 'paid-treatment', 'paid-refining', 'paid-freight', 'paid-ratio', ...(own ? ['paid-keep', 'paid-lose'] : [])], [grade, price, treatment, refining, freight, ratio, ownKeep, ownLose] = ids.map(number), [keepShare, lose] = own ? [ownKeep, ownLose ?? 0] : TERMS[kind];
				if (unread(ids)) return problem(UNREAD);
				if (grade === null || price === null) return problem('Type the grade and the price.');
				if (keepShare === null) return problem('Type how much of the metal the smelter pays for.');
				if (!(grade > 0 && grade <= 100 && price > 0 && keepShare > 0 && keepShare <= 100 && lose >= 0) || (freight !== null && freight < 0) || (ratio !== null && !(ratio >= 1))) return problem('Check those: grades from 0 to 100%, a price above zero, and at least 1 tonne of ore.');
				const made = Money.smelter({ grade, price, keep: keepShare, lose, treatment: treatment ?? 0, refining: (refining ?? 0) / 100, freight: freight ?? 0 }), fees = made.treatment + made.charge;
				return [result(`${round(made.net)} a tonne`, `That’s ${whole(made.share * 100)}% of the ${round(made.all)} of metal in it.`, ratio !== null ? `Each tonne of ore brings in ${dollars(made.net / ratio)}.` : ''), ...(made.net > 0 && fees >= 0 ? [figure({ split: { parts: [{ name: 'The mine', value: made.net, look: 'fill-main', note: round(made.net) }, { name: 'Metal it doesn’t pay for', value: made.unpaid, look: 'fill-soft', note: round(made.unpaid) }, { name: 'Treating and refining', value: fees, look: 'fill-second', note: round(fees) }, { name: 'Freight', value: made.freight, look: 'fill-third', note: round(made.freight) }] } })] : [table(null, [['Metal it doesn’t pay for', round(made.unpaid)], ['Treating and refining', round(fees)], ['Freight', round(made.freight)]])]), note(`${own ? '' : `It pays for ${keepShare}%, and always keeps at least ${lose} point${lose === 1 ? '' : 's'}. `}Gold and silver would add to this. Penalties for things like arsenic would take away. Charges change every year, and can be below zero.`)];
			} },

		equal: { name: 'Metal equivalents', about: 'Turn a mix of metals into one grade.', fields: () => { const UNIT = [['lb', '% and $ a pound'], ['oz', 'g/t and $ an ounce']]; return ['one', 'two', 'three'].flatMap((id, i) => [el('h3', { textContent: ['Turn everything into this', 'Add this', 'And this (if you want)'][i] }), select(`equal-${id}-unit`, 'In', UNIT, i ? 'oz' : 'lb'), trio(box(`equal-${id}-grade`, 'Grade', ['0.5', '0.4', '3'][i]), box(`equal-${id}-price`, 'Price, $', ['4.5', '3000', '40'][i]), box(`equal-${id}-recovery`, 'Recovery, %', ['88', '70', '65'][i]))]).concat(example('equal', { 'equal-one-unit': 'lb', 'equal-one-grade': '0.5', 'equal-one-price': '4.5', 'equal-one-recovery': '88', 'equal-two-unit': 'oz', 'equal-two-grade': '0.4', 'equal-two-price': '3000', 'equal-two-recovery': '70', 'equal-three-grade': '', 'equal-three-price': '', 'equal-three-recovery': '' })); },
			answer() {
				const read = (id, i) => { const [grade, price, recovery] = ['grade', 'price', 'recovery'].map(part => number(`equal-${id}-${part}`)), unit = typed(`equal-${id}-unit`, i ? 'oz' : 'lb'); return { grade, price, recovery: recovery ?? 100, unit, worth: unit === 'lb' ? price * 22.0462262 : price / Money.OUNCE }; }, all = ['one', 'two', 'three'].map(read);
				if (unread(['one', 'two', 'three'].flatMap(id => ['grade', 'price', 'recovery'].map(part => `equal-${id}-${part}`)))) return problem(UNREAD);
				if (all.slice(0, 2).some(({ grade, price }) => grade === null || price === null)) return problem('Type a grade and a price for the first two.');
				const used = all.filter(({ grade, price }) => grade !== null && price !== null);
				if (used.some(({ grade, price, recovery }) => grade < 0 || !(price > 0) || !(recovery > 0 && recovery <= 100))) return problem('Prices have to be above zero, and recovery from just above 0 to 100%.');
				const first = used[0], unit = first.unit === 'lb' ? '%' : ' g/t', total = Money.equal(used), plain = Money.equal(used.map(one => ({ ...one, recovery: 100 }))), values = used.map(({ worth, grade, recovery }) => worth * grade * recovery / 100), LOOKS = ['fill-main', 'fill-second', 'fill-third'];
				return [result(`${say(total)}${unit} equivalent`, `Each tonne has ${dollars(values.reduce((sum, value) => sum + value, 0))} of metal that would be recovered.`, used.some(({ recovery }) => recovery < 100) ? `Leave out recovery, and it would look like ${say(plain)}${unit}.` : 'This takes all of it as recovered, which never happens. Type recoveries if you know them.'), figure({ split: { label: 'Where the money comes from', parts: used.map((one, i) => ({ name: ['The first metal', 'The second', 'The third'][i], value: values[i], look: LOOKS[i], note: dollars(values[i]) })) } }), note('It changes whenever prices do, even though the rock doesn’t.')];
			} },

		later: { name: 'Project value', about: 'What a project is worth today, from what it costs and what it makes each year.', fields: () => [pair(box('later-first', 'Cost to build, $ million', '400'), box('later-yearly', 'Then makes each year, $ million', '80')), pair(box('later-years', 'For this many years', '12'), box('later-rate', 'Rate, % a year', '8')), example('later', { 'later-first': '400', 'later-yearly': '80', 'later-years': '12', 'later-rate': '8' })],
			answer() {
				const ids = ['later-first', 'later-yearly', 'later-years', 'later-rate'], [first, yearly, years, rate] = ids.map(number);
				if (unread(ids)) return problem(UNREAD);
				if ([first, yearly, years].includes(null)) return problem('Type the cost, what it makes each year, and for how many years.');
				if (!(first > 0 && yearly > 0 && years >= 1 && years <= 100) || (rate !== null && (rate < 0 || rate > 100))) return problem('Costs and earnings have to be above zero, years from 1 to 100, and the rate from 0 to 100%.');
				const given = { first, yearly, years: Math.round(years), rate: rate ?? 8 }, made = Money.project(given), back = Money.returns(given), ends = made.steps.map(([, value]) => value), low = Math.min(...ends), high = Math.max(...ends, 1);
				return [result(`${made.worth < 0 ? '−' : ''}$${say(Math.abs(made.worth))} million today`, made.worth >= 0 ? `Above zero, so it beats ${say(given.rate)}% a year.` : `Below zero, so it doesn’t make ${say(given.rate)}% a year.`, `Its return (IRR) is ${back === null ? 'below zero: it never earns back the cost' : `${say(back)}% a year`}.`), figure({ graph: { label: 'What it’s worth so far, in today’s money', x: { from: 0, to: given.years, name: 'years' }, y: { from: low * 1.08, to: Math.max(high * 1.1, first * 0.1), name: '$ million' }, lines: [{ points: made.steps }] } }), table(['Rate', 'Worth today, $ million'], [0, 5, 8, 10, 12].map(other => [`${other}%`, say(Money.project({ ...given, rate: other }).worth)])), table(null, [['Earned back in', made.back > given.years ? 'Never' : `${say(made.back)} years`]]), note('This leaves out taxes, the years it takes to build, rising costs, and cleaning up after. Real studies include them all, and the answer is usually lower.')];
			} },

		life: { name: 'Mine life and scale', about: 'A sensible life and rate for so much ore, and what a different size would cost.', fields: () => [pair(box('life-ore', 'Ore, million tonnes', '60'), box('life-days', 'Days a year', '350')), pair(box('life-cost', 'A known plant’s cost, $ million', ''), box('life-rate', 'and its tonnes a day', '')), example('life', { 'life-ore': '60', 'life-days': '350', 'life-cost': '250', 'life-rate': '5000' })],
			answer() {
				const ids = ['life-ore', 'life-days', 'life-cost', 'life-rate'], [ore, days, cost, rate] = ids.map(number);
				if (unread(ids)) return problem(UNREAD);
				if (ore === null) return problem('Type the ore, in millions of tonnes.');
				if (!(ore > 0 && ore <= 20000) || (days !== null && !(days >= 1 && days <= 366)) || (cost !== null && !(cost > 0)) || (rate !== null && !(rate > 0))) return problem('Use ore up to 20,000 million tonnes, 1 to 366 days, and costs and rates above zero.');
				if ((cost === null) !== (rate === null)) return problem('For a cost, type both the known plant’s cost and its tonnes a day.');
				const years = Sums.life(ore), day = Sums.daily(ore, days ?? 350);
				return [result(`About ${whole(years)} years`, `At about ${near(day, 2)} t a day.`, cost !== null ? `By the six-tenths rule, that plant would cost about $${near(Sums.scaled(cost, day / rate), 2)} million.` : ''), table(['Life, years', 'Tonnes a day'], [0.7, 1, 1.3].map(part => [whole(years * part), near(ore * 1e6 / (years * part) / (days ?? 350), 2)])), note('Taylor’s rule: 6.5 × (million tonnes) to the power of ¼, good to about 20%. A deep or narrow body often can’t be mined that fast: many underground mines go down only 30 to 50 m a year.')];
			} },

		grind: { name: 'Grinding power', about: 'What it takes to grind ore finer, by Bond’s law.', fields: () => [select('grind-ore', 'Ore', [...Sums.WORKS.map(({ id, name }) => [id, name]), ['own', 'Type my own work index']], 'middling', () => showTool('grind')), ...(typed('grind-ore', 'middling') === 'own' ? [box('grind-work', 'Work index, kWh/t', '15')] : []), pair(box('grind-from', 'From, microns', '10000'), box('grind-to', 'To, microns', '100')), pair(box('grind-day', 'Tonnes a day', '10000'), box('grind-price', 'Power, ¢ a kWh', '9')), example('grind', { 'grind-ore': 'middling', 'grind-from': '10000', 'grind-to': '100', 'grind-day': '10000', 'grind-price': '9' })],
			answer() {
				const own = typed('grind-ore', 'middling') === 'own', ids = ['grind-from', 'grind-to', 'grind-day', 'grind-price', ...(own ? ['grind-work'] : [])], [from, to, day, price, given] = ids.map(number), work = own ? given : Sums.WORKS.find(({ id }) => id === typed('grind-ore', 'middling')).work;
				if (unread(ids)) return problem(UNREAD);
				if (from === null || to === null) return problem('Type the size it starts at and ends at. They’re the sizes that 80% passes: 10,000 microns is 1 cm.');
				if (work === null) return problem('Type the work index.');
				if (!(from > to && to >= 5 && from <= 200000 && work > 0 && work <= 60) || (day !== null && !(day > 0)) || (price !== null && price < 0)) return problem('It has to end finer than it starts. Use 5 to 200,000 microns, and a work index up to 60.');
				const power = Sums.bond({ work, from, to }), at = size => Sums.bond({ work, from, to: size });
				return [result(`${say(power)} kWh a tonne`, day !== null ? `For ${near(day)} t a day, a mill of about ${near(power * day / 24 / 1000, 2)} MW.` : '', price !== null ? `At ${say(price)}¢, that’s ${dollars(power * price / 100)} a tonne.` : ''), figure({ graph: { label: 'Power, by how fine', x: { from: 0, to: Math.max(300, to * 1.4), name: 'microns' }, y: { from: 0, to: Math.max(at(20), power) * 1.05, name: 'kWh a tonne' }, lines: [{ points: Array.from({ length: 120 }, (_, i) => { const size = 20 + (Math.max(300, to * 1.4) - 20) * i / 119; return [size, at(Math.min(size, from))]; }) }], dots: [{ x: to, y: power }] } }), note('For ordinary crushing and ball mills. Below about 50 microns it takes more than this. Real mills add 10 to 30% for losses, and a lab should measure your ore’s work index.')];
			} },

		balance: { name: 'Mill balance', about: 'Recovery, worked out from three assays.', fields: () => [trio(box('balance-feed', 'Ore in', '0.6'), box('balance-made', 'Concentrate', '26'), box('balance-left', 'Tailings', '0.08')), box('balance-day', 'Ore, tonnes a day (if you want)', '20000'), note('Any unit works, if it’s the same for all three: %, g/t or ppm.'), example('balance', { 'balance-feed': '0.6', 'balance-made': '26', 'balance-left': '0.08', 'balance-day': '20000' })],
			answer() {
				const ids = ['balance-feed', 'balance-made', 'balance-left', 'balance-day'], [feed, made, left, day] = ids.map(number);
				if (unread(ids)) return problem(UNREAD);
				if ([feed, made, left].includes(null)) return problem('Type all three assays.');
				if (!(left >= 0 && feed > left && made > feed) || (day !== null && !(day > 0))) return problem('The concentrate has to be richest, then the ore, then the tailings. If yours aren’t, a sample or label is likely mixed up.');
				const now = Sums.balance({ feed, made, left }), other = Sums.balance({ feed: feed * 1.05, made, left });
				return [result(`${say(now.recovery)}% recovered`, `It takes ${say(now.ratio)} t of ore for each tonne of concentrate.`, day !== null ? `That’s ${near(day * now.pull / 100)} t of concentrate a day.` : ''), figure({ split: { label: 'Where the metal went', parts: [{ name: 'Concentrate', value: now.recovery, look: 'fill-main', note: `${say(now.recovery)}%` }, { name: 'Tailings', value: 100 - now.recovery, look: 'fill-second', note: `${say(100 - now.recovery)}%` }] } }), note(`Small errors matter. If the ore assay were 5% too low, the real recovery would be ${say(other.recovery)}%. This is for one product. With two, such as lead and zinc, it takes more assays.`)];
			} },

		ship: { name: 'Freight', about: 'What shipping costs for each dry tonne and each pound of metal.', fields: () => [trio(box('ship-each', 'Freight, $ a wet tonne', '110'), box('ship-wet', 'Water, %', '9'), box('ship-lost', 'Lost on the way, %', '0.5')), pair(box('ship-grade', 'Metal in it, % (if you want)', '26'), box('ship-price', 'Metal price, $ a pound', '4')), example('ship', { 'ship-each': '110', 'ship-wet': '9', 'ship-lost': '0.5', 'ship-grade': '26', 'ship-price': '4' })],
			answer() {
				const ids = ['ship-each', 'ship-wet', 'ship-lost', 'ship-grade', 'ship-price'], [each, wet, lost, grade, price] = ids.map(number);
				if (unread(ids)) return problem(UNREAD);
				if (each === null) return problem('Type the freight for each wet tonne: truck, rail, port and ship together.');
				if (!(each >= 0) || (wet !== null && !(wet >= 0 && wet < 60)) || (lost !== null && !(lost >= 0 && lost < 50)) || (grade !== null && !(grade > 0 && grade <= 100)) || (price !== null && !(price > 0))) return problem('Use water from 0 to 60%, losses under 50%, a grade from 0 to 100%, and a price above zero.');
				const made = Sums.ship({ wet: wet ?? 0, lost: lost ?? 0, each, grade }), worth = grade !== null && price !== null ? grade * 22.0462262 * price : null;
				return [result(`${dollars(made.perDry)} a dry tonne`, `Each wet tonne that leaves is ${say(made.arrives * 1000)} kg dry when it arrives.`, made.perPound !== null ? `That’s ${say(made.perPound * 100)}¢ for each pound of metal.` : ''), ...(worth !== null ? [table(null, [['Metal in a dry tonne', dollars(worth)], ['Freight, as a share of it', `${say(made.perDry / worth * 100)}%`]])] : []), note(`${(wet ?? 0) > 12 ? 'Concentrate this wet may not be allowed on a ship, since it can turn to soup and tip it. ' : ''}Smelters pay only for the dry weight that arrives. The ship’s own tests decide how wet is safe.`)];
			} },

		curve: { name: 'Cost curve', about: 'Line up mines by cost, and see which one sets the price.', fields: () => [pasteBox('curve-mines', 'Mine, how much a year, cost for each unit', MINES, 6), pair(box('curve-need', 'Demand', '3000'), box('curve-price', 'Or a price to test', '')), example('curve', { 'curve-mines': MINES, 'curve-need': '3000', 'curve-price': '7000' })],
			answer() {
				if (!String(typed('curve-mines')).trim()) return problem('Type or paste your mines, one a line: a name, how much it makes, and its cost.');
				const { rows, wrong } = lines('curve-mines', 2, 'North Pit, 450, 4100');
				if (wrong) return problem(wrong);
				if (unread(['curve-need', 'curve-price'])) return problem(UNREAD);
				const need = number('curve-need'), price = number('curve-price');
				if (rows.length < 2) return problem('Two mines or more, please.');
				if (rows.some(([, amount]) => !(amount > 0))) return problem('Each mine has to make more than zero.');
				if ((need !== null && !(need > 0)) || (price !== null && !(price > 0))) return problem('Demand and price have to be above zero.');
				const made = Sums.curve(rows, need ?? 0, price), top = Math.max(...made.rows.map(({ cost }) => cost), price ?? 0) * 1.1, isShort = need !== null && need > made.sum;
				return [need !== null ? result(isShort ? 'Not enough supply' : `The price settles near ${say(made.sets.cost, 4)}`, isShort ? `They make ${say(made.sum, 4)} in all. The price would climb until buyers cut back.` : `${made.sets.name} is the last mine needed.`, price !== null ? `At ${say(price, 4)}, ${whole(made.losing * 100)}% of the supply loses money.` : '') : result(price !== null ? `${whole(made.losing * 100)}% loses money at ${say(price, 4)}` : `${say(made.sum, 4)} of supply in all`, 'Type how much the world needs to see what sets the price.'), figure({ graph: { label: 'Cost of each mine, cheapest first', x: { from: 0, to: Math.max(made.sum, need ?? 0), name: 'supply' }, y: { from: 0, to: top, name: 'cost' }, areas: made.rows.map(({ from, to, cost }) => ({ points: [[from, 0], [from, cost], [to - made.sum * 0.005, cost], [to - made.sum * 0.005, 0]], look: need === null || from < need ? 'fill-main' : 'fill-soft' })), marks: [...(need !== null ? [{ x: need, name: '' }] : []), ...(price !== null ? [{ y: price, name: '' }] : [])] } }), table(['Mine', 'Cost', 'Running total', 'Quarter'], made.rows.map(({ name, cost, to, quarter }) => [name, say(cost, 4), say(to, 4), ['1st', '2nd', '3rd', '4th'][quarter - 1]])), note('The dashed lines are demand and the price you’re testing. Mines often run at a loss for a year or two before they shut, so the price can sit below this for a while. Costs have to be worked out the same way for every mine.')];
			} },

		carry: { name: 'Contango', about: 'What later delivery should cost, and what the real gap says.', fields: () => [pair(box('carry-price', 'Price now, $ a tonne', '9500'), box('carry-months', 'Months ahead', '3')), pair(box('carry-rate', 'Interest, % a year', '5'), box('carry-store', 'Storage, $ a tonne each month', '12')), box('carry-later', 'The real later price (if you want)', ''), example('carry', { 'carry-price': '9500', 'carry-months': '3', 'carry-rate': '5', 'carry-store': '12', 'carry-later': '9380' })],
			answer() {
				const ids = ['carry-price', 'carry-months', 'carry-rate', 'carry-store', 'carry-later'], [price, months, rate, store, later] = ids.map(number);
				if (unread(ids)) return problem(UNREAD);
				if (price === null || months === null) return problem('Type the price now, and how many months ahead.');
				if (!(price > 0 && months > 0 && months <= 120) || (rate !== null && !(rate >= 0 && rate <= 100)) || (store !== null && store < 0) || (later !== null && !(later > 0))) return problem('Use prices above zero, up to 120 months, and interest from 0 to 100%.');
				const fair = Sums.carry({ price, rate: rate ?? 0, store: store ?? 0, months }), gap = later === null ? null : later - price;
				return [result(later === null ? `$${near(fair, 4)} in ${say(months)} months` : later < price ? 'Backwardation: it’s short now' : later > fair * 1.001 ? 'More than it costs to store' : 'Contango', `Interest and storage add $${near(fair - price)}.`, later === null ? '' : later < price ? `Buyers are paying $${near(price - later)} extra to have it today.` : later > fair * 1.001 ? 'Someone could buy now, store it, sell ahead and come out in front.' : `It’s $${near(gap)} above today, and storing it would cost $${near(fair - price)}.`), table(null, [['Interest', `$${near(price * (rate ?? 0) / 100 * months / 12)}`], ['Storage', `$${near((store ?? 0) * months)}`], ...(later === null ? [] : [['Real gap', `${gap < 0 ? '−' : ''}$${near(Math.abs(gap))}`]])]), note('The later price isn’t a forecast. It’s for things that can be stored, so it doesn’t fit power, and only roughly fits natural gas.')];
			} },

		hedge: { name: 'Hedging', about: 'What a mine gets if it sells ahead, or buys a floor.', fields: () => [trio(box('hedge-locked', 'Sold ahead at, $', '4.2'), box('hedge-share', 'Share sold, %', '50'), box('hedge-cost', 'Cost to make, $', '3')), pair(box('hedge-low', 'Or a floor (put) at, $', '4'), box('hedge-fee', 'for a fee of, $', '0.25')), example('hedge', { 'hedge-locked': '4.2', 'hedge-share': '50', 'hedge-cost': '3', 'hedge-low': '4', 'hedge-fee': '0.25' })],
			answer() {
				const ids = ['hedge-locked', 'hedge-share', 'hedge-cost', 'hedge-low', 'hedge-fee'], [locked, share, cost, low, fee] = ids.map(number);
				if (unread(ids)) return problem(UNREAD);
				if (locked === null || share === null) return problem('Type the price it sold ahead at, and the share.');
				if (!(locked > 0 && share >= 0 && share <= 100) || (cost !== null && cost < 0) || (low !== null && !(low > 0)) || (fee !== null && fee < 0)) return problem('Prices have to be above zero, and the share from 0 to 100%.');
				const hasFloor = low !== null, prices = [0.5, 0.75, 1, 1.25, 1.5].map(part => locked * part), sold = price => Sums.hedge({ price, share, locked }), kept = price => Sums.floor({ price, low, fee: fee ?? 0 }), even = cost === null ? null : share === 100 ? null : (cost - locked * share / 100) / (1 - share / 100), top = locked * 1.6;
				return [result(even === null ? (cost !== null && locked >= cost ? 'Safe at any price' : cost !== null ? 'Loses money at any price' : `${say(share)}% locked at ${dollars(locked)}`) : even <= 0 ? 'Safe at any price' : `Breaks even at ${dollars(even)}`, even > 0 ? `Without the hedge, it would need ${dollars(cost)}.` : '', hasFloor && cost !== null ? `With the floor, the worst it can do is ${dollars(low - (fee ?? 0))}.` : ''), figure({ graph: { label: 'What it gets, by where the price ends up', x: { from: 0, to: top, name: 'market price, $' }, y: { from: 0, to: top, name: '$ received' }, lines: [{ points: [[0, 0], [top, top]], look: 'look-faint' }, { points: [[0, sold(0)], [top, sold(top)]] }, ...(hasFloor ? [{ points: [[0, kept(0)], [low, kept(low)], [top, kept(top)]], look: 'look-second' }] : [])], marks: cost === null ? [] : [{ y: cost, name: 'its cost' }] } }), table(['Market', 'No hedge', 'Sold ahead', ...(hasFloor ? ['Floor'] : [])], prices.map(price => [dollars(price), dollars(price), dollars(sold(price)), ...(hasFloor ? [dollars(kept(price))] : [])])), note('The faint line has no hedge. This leaves out margin calls: a mine that sold ahead can owe cash when the price climbs, before it has the metal to deliver. Not advice.')];
			} },

		real: { name: 'Real prices', about: 'An old U.S. price in the money of another year.', fields: () => { const years = [...Sums.YEARS].reverse().map(year => [String(year), String(year)]); return [box('real-price', 'Price, US$', '850'), pair(select('real-from', 'In', years, '1980'), select('real-to', 'In the money of', years, '2025')), example('real', { 'real-price': '850', 'real-from': '1980', 'real-to': '2025' })]; },
			answer() {
				const price = number('real-price'), from = Number(typed('real-from', '1980')), to = Number(typed('real-to', '2025'));
				if (unread(['real-price'])) return problem(UNREAD);
				if (price === null) return problem('Type a price.');
				if (!(price > 0)) return problem('The price has to be above zero.');
				const now = Sums.real(price, from, to), times = Sums.CPI[to] / Sums.CPI[from], rate = from === to ? 0 : (times ** (1 / (to - from)) - 1) * 100;
				return [result(`${dollars(Math.round(now * 100) / 100)} in ${to} dollars`, from === to ? 'Same year, same money.' : `Prices ${times >= 1 ? 'went up' : 'are lower by'} ${say(times >= 1 ? times : 1 / times)} times between them, or ${say(Math.abs(rate), 2)}% a year.`), figure({ graph: { label: 'What that price would be in each year’s money', x: { from: Sums.YEARS[0], to: Sums.YEARS.at(-1), name: 'year', ticks: [1960, 1980, 2000, 2020].map(year => [year, String(year)]) }, y: { from: 0, to: Sums.real(price, from, Sums.YEARS.at(-1)) * 1.05, name: 'US$' }, lines: [{ points: Sums.YEARS.map(year => [year, Sums.real(price, from, year)]) }], dots: [{ x: from, y: price }, { x: to, y: now }] } }), note('From the U.S. consumer price index, averaged over each year. Mining’s own costs have often risen faster or slower than this. For Canadian dollars, change to U.S. dollars at that year’s rate first.')];
			} },

		sens: { name: 'Sensitivity', about: 'Which guess a project depends on most, and its break-even price.', fields: () => [trio(box('sens-first', 'Cost to build, $ million', '900'), box('sens-amount', 'Sells a year, millions', '120'), box('sens-years', 'Years', '15')), trio(box('sens-price', 'Price, $', '4'), box('sens-cost', 'Running cost, $', '2.4'), box('sens-rate', 'Rate, %', '8')), box('sens-by', 'Move each by, %', '20'), note('Price and running cost are for each unit sold, such as a pound or an ounce.'), example('sens', { 'sens-first': '900', 'sens-amount': '120', 'sens-years': '15', 'sens-price': '4', 'sens-cost': '2.4', 'sens-rate': '8', 'sens-by': '20' })],
			answer() {
				const ids = ['sens-first', 'sens-amount', 'sens-years', 'sens-price', 'sens-cost', 'sens-rate', 'sens-by'], [first, amount, years, price, cost, rate, by] = ids.map(number);
				if (unread(ids)) return problem(UNREAD);
				if ([first, amount, years, price, cost].includes(null)) return problem('Type the cost to build, how much it sells, the years, the price and the running cost.');
				if (!(first > 0 && amount > 0 && years >= 1 && years <= 100 && price > 0 && cost >= 0) || (rate !== null && !(rate >= 0 && rate <= 100)) || (by !== null && !(by > 0 && by <= 90))) return problem('Check those: amounts above zero, 1 to 100 years, a rate from 0 to 100%, and a move from 1 to 90%.');
				const given = { first, amount, price, cost, years: Math.round(years), rate: rate ?? 8 }, now = Sums.worth(given), move = by ?? 20, list = Sums.swings(given, move), even = Sums.even(given), million = value => `${value < 0 ? '−' : ''}$${near(Math.abs(value))} M`;
				return [result(`Worth ${million(now)} today`, `It depends most on the ${small(list[0].name)}.`, `It breaks even at a price of ${dollars(Math.round(even * 100) / 100)}${even < price ? `, which is ${whole((1 - even / price) * 100)}% below yours` : `, which is above yours`}.`), figure({ bars: { label: `How far its value moves, $ million, for ${say(move)}% either way`, most: list[0].size, rows: list.map(({ name, size }, i) => ({ name, value: size, look: i ? 'fill-main' : 'fill-second', note: `$${near(size)} M` })) } }), table(['If this moves', `${say(move)}% down`, `${say(move)}% up`], list.map(({ name, low, high }) => [name, million(low), million(high)])), note('Taxes, royalties, building time and clean-up are left out. “Amount sold” stands for grade, recovery and tonnes together. In real life several move at once.')];
			} },

		share: { name: 'Supply concentration', about: 'How bunched-up a supply is, from each producer’s share.', fields: () => [pasteBox('share-list', 'Producer and its share, %, one a line', SHARES, 5), example('share', { 'share-list': SHARES })],
			answer() {
				if (!String(typed('share-list')).trim()) return problem('Type or paste each producer and its share, one a line.');
				const { rows, wrong } = lines('share-list', 1, 'Chile, 23');
				if (wrong) return problem(wrong);
				const made = Sums.bunched(rows.map(([, value]) => value));
				if (!(made.sum > 0)) return problem('The shares have to add up to more than zero.');
				if (made.sum > 101) return problem(`Those add up to ${say(made.sum)}%. If they’re tonnes, divide each by the total first.`);
				const known = ['copper', 'nickel', 'cobalt', 'niobium', 'gold'].map(find);
				return [result(`HHI ${whole(made.index)}`, `${Sums.bunchedName(made.index)}.`, `It’s as if there were ${say(made.as, 2)} equal producers. The top three have ${say(made.three)}%.`), figure({ ladder: { label: 'Next to a few others (mining)', rows: [...known.map(one => ({ name: one.name, value: Sums.bunched(one.top.map(([, value]) => value)).index })), { name: 'Yours', value: made.index, picked: true }] } }), note(`${made.sum < 99 ? `The other ${say(100 - made.sum)}% is taken as many small producers, so the real number could be a little higher. ` : ''}It says nothing about how friendly, steady or far away they are, or about who refines it.`)];
			} },

		basket: { name: 'Rare earth basket', about: 'What a mix of rare earths is worth, and how much is magnet metals.', fields: () => [pasteBox('basket-list', 'Element, its share of the total, $ a kg of oxide', EARTHS, 7), pair(box('basket-grade', 'Grade, % rare earths (if you want)', '2'), box('basket-paid', 'Share you’re paid, %', '35')), example('basket', { 'basket-list': EARTHS, 'basket-grade': '2', 'basket-paid': '35' })],
			answer() {
				if (!String(typed('basket-list')).trim()) return problem('Type or paste each element, its share of all the rare earths, and its price. The prices in the example are made up.');
				const { rows, wrong } = lines('basket-list', 2, 'Nd, 17, 80'), [grade, paid] = ['basket-grade', 'basket-paid'].map(number);
				if (wrong) return problem(wrong);
				if (unread(['basket-grade', 'basket-paid'])) return problem(UNREAD);
				if ((grade !== null && !(grade > 0 && grade <= 100)) || (paid !== null && !(paid > 0 && paid <= 100))) return problem('Grade and the share you’re paid go from just above 0 to 100%.');
				const made = Sums.basket(rows);
				if (!(made.sum > 0 && made.value > 0)) return problem('The shares and prices have to be above zero.');
				return [result(`${dollars(Math.round(made.value * 100) / 100)} a kg`, `Magnet metals are ${say(made.magnets)}% of the mix, and ${whole(made.fromMagnets * 100)}% of the value.`, grade !== null ? `At ${say(grade)}%, that’s ${dollars(made.value * grade * 10)} in a tonne of rock${paid !== null ? `, of which you’d see about ${dollars(made.value * grade * 10 * paid / 100)} before recovery` : ''}.` : ''), figure({ bars: { label: 'Share of the value', unit: '%', most: 100, rows: [...made.parts].sort((a, b) => b.value - a.value).slice(0, 8).map(({ name, value, isMagnet }) => ({ name, value: value / made.value * 100, look: isMagnet ? 'fill-second' : 'fill-soft' })) } }), note(`${Math.abs(made.sum - 100) > 1 ? `Your shares add up to ${say(made.sum)}, so they were scaled to 100. ` : ''}A basket price is for separated oxides. A mine sells a mixed product and gets much less. Magnet metals are neodymium, praseodymium, dysprosium and terbium.`)];
			} },

		fuel: { name: 'Nuclear fuel', about: 'How much uranium and enrichment it takes to run a reactor.', fields: () => [pair(box('fuel-rich', 'Fuel, % uranium-235', '4.5'), box('fuel-left', 'Left in the waste, %', '0.25')), pair(box('fuel-power', 'Reactor, MW', '1000'), box('fuel-burn', 'Burned to, MW-days a kg', '50')), note('For a CANDU, use 0.711% and 7.5 MW-days a kg.'), example('fuel', { 'fuel-rich': '4.5', 'fuel-left': '0.25', 'fuel-power': '1000', 'fuel-burn': '50' })],
			answer() {
				const ids = ['fuel-rich', 'fuel-left', 'fuel-power', 'fuel-burn'], [rich, left, power, burn] = ids.map(number);
				if (unread(ids)) return problem(UNREAD);
				if (rich === null) return problem('Type how rich the fuel is.');
				if (!(rich >= Sums.NATURAL && rich <= 20)) return problem('Use 0.711% (natural) to 20%.');
				if (rich > Sums.NATURAL && !((left ?? 0.25) > 0.01 && (left ?? 0.25) < Sums.NATURAL)) return problem('What’s left in the waste has to be between 0.01 and 0.711%.');
				if ((power !== null && !(power > 0)) || (burn !== null && !(burn > 0 && burn <= 200))) return problem('Power has to be above zero, and burning from 0 to 200.');
				const made = Sums.fuel({ rich, left: left ?? 0.25 }), year = power !== null && burn !== null ? power * 8760 * 0.9 / Sums.power(burn) : null;
				return [result(`${say(made.pounds)} lb of U₃O₈ for each kg`, rich > Sums.NATURAL ? `That’s ${say(made.feed)} kg of natural uranium, and ${say(made.work)} units of enrichment (SWU).` : 'Natural uranium, with no enrichment.', year !== null ? `Running a year at 90% takes ${near(year / 1000, 2)} t of fuel, from ${near(year * made.pounds, 2)} lb of U₃O₈.` : ''), ...(rich > Sums.NATURAL ? [table(['Left in the waste', 'U₃O₈, lb', 'SWU'], [0.15, 0.2, 0.25, 0.3, 0.35].map(other => { const one = Sums.fuel({ rich, left: other }); return [`${other}%`, say(one.pounds), say(one.work)]; }))] : []), note('Leaves out small losses in conversion and making fuel, and takes a third of the heat as electricity. The first load of a new reactor takes about three times a usual year’s.')];
			} },

		cases: Places.tool({ el, box, result, problem, typed, select }),

		terms: { name: 'Glossary', about: 'Terms used in mining and metal markets, with a note on each.', fields: () => [box('terms-find', 'Look for', 'contango, offtake, matte…', 'search'), select('terms-group', 'Or pick a subject', [...Facts.GROUPS.map(name => [name, name]), ['all', 'All of them']])],
			answer() {
				const look = String(typed('terms-find')).trim().toLowerCase(), group = typed('terms-group') || Facts.GROUPS[0], has = one => one.name.toLowerCase().includes(look), all = Facts.TERMS.filter(one => look ? `${one.name} ${one.means} ${one.note}`.toLowerCase().includes(look) : group === 'all' || one.group === group).sort((a, b) => (look ? has(b) - has(a) : 0) || a.name.localeCompare(b.name)), end = words => /[.?!]$/.test(words) ? words : `${words}.`;
				if (!all.length) return problem('No term here matches that. Try part of it, or pick a subject.');
				return [el('div', { className: 'candidates' }, ...all.map(({ name, means, note: more }) => el('div', { className: 'found-item' }, el('h3', { textContent: name }), el('p', { textContent: end(means) }), el('p', { className: 'muted', textContent: more }))))];
			} },
	};

	// ?commodity=copper opens it
	const link = new URLSearchParams(location.search).get('commodity')?.toLowerCase().replace(/[^a-z]/g, ''), wanted = link && LIST.find(({ id, name }) => [id, name.toLowerCase().replace(/[^a-z]/g, '')].includes(link));
	if (link !== undefined) history.replaceState(history.state, '', location.pathname);  // a refresh shouldn't bring it back
	if (wanted) { data.typed['find-one'] = wanted.id; data.tool = 'find'; keep(); }
	start(TOOLS);
	if (wanted) showView('tools');
})();
