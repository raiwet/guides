(function () {
	const { say, whole } = Draw, { LIST, GROUPS, SCRAP, find, small, stop } = Commodities, { UNITS, COMPOUNDS, TERMS } = Money;

	// The lessons, the problems and the tabs are the shared part of every guide: learn.js. ToolParts is in learn-parts.js
	const learn = Learn({ key: 'commodity-guide' }), { el, data, keep, start, number, box, result, problem, showTool, showView } = learn;
	const { typed, figure, pair, trio, note, table, select, example, unread, UNREAD } = ToolParts(learn);
	const signedBox = (id, name, place) => box(id, name, place, 'text');  // an iPhone's number pad has no minus sign
	const { dollars } = Money, round = value => `${value < 0 ? '−' : ''}$${whole(Math.abs(value))}`;
	const options = Object.entries(GROUPS).flatMap(([group, name]) => LIST.filter(one => one.group === group).map(one => [one.id, one.name]).sort(([, a], [, b]) => a < b ? -1 : 1)).sort(([, a], [, b]) => a < b ? -1 : 1);
	const first = text => text && text[0].toUpperCase() + text.slice(1);
	const lists = ({ critical: [here, there] }) => here && there ? 'Canada’s and the United States’' : here ? 'Canada’s' : there ? 'The United States’, not Canada’s' : 'Neither';
	const leads = one => one.top.length ? one.top.map(([name, share]) => `${name} ${share}%`).join(', ') : 'China, mostly. The numbers aren’t published';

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

		convert: { name: 'Prices', about: 'Turn a price into other units, and see what a grade is worth.', fields: () => [pair(box('convert-price', 'Price, $', '4.5'), select('convert-unit', 'For each', Object.entries(UNITS).map(([id, [name]]) => [id, name]), 'lb')), pair(box('convert-grade', 'Grade (if you want)', '0.8'), select('convert-in', 'in', [['%', '%'], ['g', 'g/t, or ppm'], ['ozst', 'oz per short ton']], '%')), example('convert', { 'convert-price': '4.5', 'convert-unit': 'lb', 'convert-grade': '0.8', 'convert-in': '%' })],
			answer() {
				const price = number('convert-price'), grade = number('convert-grade'), from = typed('convert-unit', 'lb'), way = typed('convert-in', '%');
				if (unread(['convert-price', 'convert-grade'])) return problem(UNREAD);
				if (price === null) return problem('Type a price.');
				if (!(price > 0) || (grade !== null && grade < 0)) return problem('The price has to be above zero, and a grade can’t be below it.');
				if (way === '%' && grade > 100) return problem('A grade can’t be over 100%.');
				const share = grade === null ? null : way === '%' ? grade / 100 : way === 'g' ? grade / 1e6 : grade * Money.OUNCE / 907184.74, ton = Money.priceIn(price, from, 't');
				return [...(share !== null ? [result(`${dollars(ton * share)} in each tonne of rock`, 'That’s all of it, before any is lost or anything’s paid for. A mine gets a good deal less.')] : [result(`${dollars(ton)} a tonne`, `From ${dollars(price)} a ${UNITS[from][0]}.`)]), table(['For each', 'Price'], ['g', 'oz', 'lb', 'kg', 'mtu', 'st', 't', 'carat'].map(to => [UNITS[to][0][0].toUpperCase() + UNITS[to][0].slice(1), dollars(Money.priceIn(price, from, to))])), note('Whatever currency goes in comes out. Metal prices are usually in U.S. dollars.')];
			} },

		oxide: { name: 'Oxides', about: 'Turn an oxide or mineral into metal, and back.', fields: () => [select('oxide-name', 'Written as', COMPOUNDS.map(({ name, use }) => [name, `${name}: ${small(use)}`])), pair(box('oxide-given', `${typed('oxide-name', 'Li₂O')}`, '1.4'), box('oxide-metal', 'Or the metal', '')), note('Any unit works: %, ppm, tonnes or pounds.'), example('oxide', { 'oxide-given': '1.4', 'oxide-metal': '' })],
			answer() {
				const one = Money.compound(typed('oxide-name', 'Li₂O')), [given, metal] = ['oxide-given', 'oxide-metal'].map(number);
				if (unread(['oxide-given', 'oxide-metal'])) return problem(UNREAD);
				if ((given === null) === (metal === null)) return problem('Type one of them, and leave the other empty.');
				if ((given ?? metal) < 0) return problem('It can’t be below zero.');
				const inside = metal ?? given * one.share, carbonate = Money.compound('Li₂CO₃').share;
				return [result(given !== null ? `${say(inside)} ${one.metal}` : `${say(metal / one.share)} ${one.name}`, `${one.name} is ${say(one.share * 100, 4)}% ${one.metal}.`, `To go from ${one.metal} to ${one.name}, multiply by ${say(1 / one.share, 4)}.`), ...(one.metal === 'Li' ? [table(['The same lithium as', ''], [['Li', say(inside)], ['Li₂O', say(inside / Money.compound('Li₂O').share)], ['Li₂CO₃ (LCE)', say(inside / carbonate)], ['LiOH·H₂O', say(inside / Money.compound('LiOH·H₂O').share)]])] : []), ...(one.metal === 'K' ? [table(['The same potassium as', ''], [['K', say(inside)], ['K₂O', say(inside / Money.compound('K₂O').share)], ['KCl', say(inside / Money.compound('KCl').share)]])] : [])];
			} },

		concentrate: { name: 'Concentrate', about: 'How much concentrate the ore makes, and what’s lost.', fields: () => [pair(box('concentrate-grade', 'Ore, %', '0.6'), box('concentrate-recovery', 'Recovery, %', '88')), box('concentrate-target', 'Concentrate, %', '27'), box('concentrate-ore', 'Ore, tonnes (if you want)', '1000000'), example('concentrate', { 'concentrate-grade': '0.6', 'concentrate-recovery': '88', 'concentrate-target': '27', 'concentrate-ore': '1000000' })],
			answer() {
				const ids = ['concentrate-grade', 'concentrate-recovery', 'concentrate-target', 'concentrate-ore'], [grade, recovery, target, ore] = ids.map(number);
				if (unread(ids)) return problem(UNREAD);
				if ([grade, recovery, target].includes(null)) return problem('Type the first three.');
				if (!(grade > 0 && recovery > 0 && recovery <= 100 && target > 0 && target <= 100) || (ore !== null && !(ore > 0))) return problem('Grades and recovery go from just above 0 to 100%, and tonnes have to be above zero.');
				if (grade >= target) return problem('The concentrate has to be richer than the ore.');
				const made = Money.mill({ grade, recovery, target });
				return [result(`${say(made.ratio)} t of ore for each tonne`, `Each tonne of ore makes ${say(made.made * 1000)} kg of concentrate.`, `The tailings still have ${say(made.left)}% in them.`), figure({ mill: { ...made, grade, target } }), ...(ore !== null ? [table(null, [['Concentrate', `${say(ore * made.made)} t`], ['Metal in it', `${say(ore * grade * recovery / 1e4)} t`], ['Metal lost', `${say(ore * grade * (100 - recovery) / 1e4)} t`], ['Tailings', `${say(ore * (1 - made.made))} t, dry`]])] : [])];
			} },

		paid: { name: 'Smelter', about: 'What a mine gets for its concentrate, after the smelter’s cut.', fields: () => [select('paid-kind', 'Metal', [['copper', 'Copper'], ['lead', 'Lead'], ['zinc', 'Zinc'], ['own', 'Another one']], 'copper', () => showTool('paid')), ...(typed('paid-kind', 'copper') === 'own' ? [pair(box('paid-keep', 'Pays for, %', '90'), box('paid-lose', 'But keeps at least, points', '1'))] : []), pair(box('paid-grade', 'Concentrate, %', '26'), box('paid-price', 'Price, $ a pound', '4.5')), trio(signedBox('paid-treatment', 'Treating, $/t', '20'), signedBox('paid-refining', 'Refining, ¢/lb', '2'), box('paid-freight', 'Freight, $/t', '100')), box('paid-ratio', 'Tonnes of ore for each tonne (if you want)', '50'), example('paid', { 'paid-kind': 'copper', 'paid-grade': '26', 'paid-price': '4.5', 'paid-treatment': '20', 'paid-refining': '2', 'paid-freight': '100', 'paid-ratio': '50' })],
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
	};

	// ?commodity=copper opens it
	const link = new URLSearchParams(location.search).get('commodity')?.toLowerCase().replace(/[^a-z]/g, ''), wanted = link && LIST.find(({ id, name }) => [id, name.toLowerCase().replace(/[^a-z]/g, '')].includes(link));
	if (link !== undefined) history.replaceState(history.state, '', location.pathname);  // a refresh shouldn't bring it back
	if (wanted) { data.typed['find-one'] = wanted.id; data.tool = 'find'; keep(); }
	start(TOOLS);
	if (wanted) showView('tools');
})();
