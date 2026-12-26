(function () {
	const { say, whole } = Draw, { TERMS, STAGES, WAYS, PROVINCES, CHECKED, find, lowest, lifeLimit } = Finance, { cash, price, count, percent } = Deals;

	// The lessons, the problems and the tabs are the shared part of every guide: learn.js. ToolParts is in learn-parts.js
	const learn = Learn({ key: 'mining-finance-guide' }), { el, start, number, box, pasteBox, pills, result, problem, showTool } = learn;
	const { typed, figure, pair, trio, note, table, select, example, unread, UNREAD } = ToolParts(learn);
	const sub = text => el('h3', { textContent: text }), GROUPS = [...new Set(TERMS.map(({ group }) => group))], plural = (value, word) => `${say(value, 2)} ${word}${Number(say(value, 2)) === 1 ? '' : 's'}`;
	// Numbers from boxes. An empty one is null, and zero or below isn't allowed where it's needed
	const needs = ids => ids.map(number).some(value => value === null || !(value > 0)), below = ids => ids.some(id => (number(id) ?? 0) < 0);

	// One round on each line: name, price, dollars. "2.5m" and "$300,000" are fine: the last part keeps its commas
	function readRounds(text) {
		return String(text ?? '').split('\n').map(line => line.trim()).filter(Boolean).map(line => {
			const [, name, at, amount] = line.match(/^(.+?)\s*[,\t]\s*\$?\s*([\d.]+)\s*[,\t]\s*\$?\s*([\d.,\s]+(?:k|m)?)\s*$/i) ?? []; if (!name) return { bad: line };
			const size = Number(amount.replace(/[,\skm]/gi, '')) * (/m$/i.test(amount) ? 1e6 : /k$/i.test(amount) ? 1e3 : 1), one = { name: name.slice(0, 24), price: Number(at), amount: size }; return one.price > 0 && size > 0 ? one : { bad: line };
		});
	}
	const ROUNDS = 'Founders, 0.01, 50000\nSeed, 0.05, 300000\nListing, 0.20, 1500000\nDrilling, 0.35, 4000000';

	const TOOLS = {
		terms: { name: 'Glossary', about: 'What it means, and why it matters. Search, or pick a subject.', fields: () => [box('terms-find', 'Look for', 'warrant, hold, flow…', 'search'), select('terms-group', 'Or pick a subject', [...GROUPS.map(name => [name, name]), ['all', 'All of them']])],
			answer() {
				const wanted = String(typed('terms-find')).trim().toLowerCase(), group = typed('terms-group', GROUPS[0]), list = TERMS.filter(one => (wanted || group === 'all' || one.group === group) && (!wanted || `${one.name} ${one.means} ${one.note}`.toLowerCase().includes(wanted))).sort((a, b) => (wanted ? b.name.toLowerCase().includes(wanted) - a.name.toLowerCase().includes(wanted) : 0) || a.name.localeCompare(b.name));
				if (!list.length) return problem('That word isn’t here. Try a shorter piece of it.');
				return [...(list.length === 1 ? [] : [note(`${list.length} words`)]), ...list.map(one => el('div', { className: 'found-item' }, sub(one.name), el('p', { textContent: `${one.means}.` }), note(one.note))), note(`Canadian rules, as of ${CHECKED}.`)];
			} },

		ways: { name: 'Stages and funding', about: 'What each stage is about, and each way to raise money.', fields: () => [select('ways-stage', 'Stage', STAGES.map(({ id, name }) => [id, name]), 'early'), select('ways-way', 'A way to raise money', WAYS.map(({ id, name }) => [id, name]), 'placement')],
			answer() { const stage = find(STAGES, typed('ways-stage', 'early')), way = find(WAYS, typed('ways-way', 'placement')); return [sub(stage.name), figure({ story: { picked: stage.id } }), table(null, [['The question', stage.asks], ['The work', stage.work], ['How much', stage.size], ['From', stage.from], ['How', stage.how], ['Paperwork', stage.papers], ['The risk', stage.risk]]), sub(way.name), table(null, [['What', way.what], ['Who from', way.who], ['When', way.when], ['What it costs', way.cost], ['The catch', way.catch]]), note('Amounts are rough, and change a lot with the place and the times.')]; } },

		raise: { name: 'Private placement', about: 'New shares, dilution, warrants, and what’s left to spend.', fields: () => [pair(box('raise-shares', 'Shares now, millions', '40'), box('raise-others', 'Warrants and options, millions', '6')), pair(box('raise-amount', 'Raising, $ million', '3'), box('raise-price', 'Price, $', '0.20')), select('raise-warrant', 'Each share comes with', [['0', 'No warrant'], ['0.5', 'Half a warrant'], ['1', 'A whole warrant']], '0.5'), trio(box('raise-strike', 'Warrant at, $', '0.30'), box('raise-fee', 'Fees, %', '7'), box('raise-held', 'You own, millions', '1')), example('raise', { 'raise-shares': '40', 'raise-others': '6', 'raise-amount': '3', 'raise-price': '0.20', 'raise-warrant': '0.5', 'raise-strike': '0.30', 'raise-fee': '7', 'raise-held': '1' })],
			answer() {
				const ids = ['raise-shares', 'raise-others', 'raise-amount', 'raise-price', 'raise-strike', 'raise-fee', 'raise-held'];
				if (unread(ids)) return problem(UNREAD);
				if (needs(['raise-shares', 'raise-amount', 'raise-price'])) return problem('It needs the shares now, how much is being raised, and the price.');
				if (below(ids) || number('raise-fee') >= 100) return problem('Those can’t be below zero, and fees have to be under 100%.');
				const shares = number('raise-shares') * 1e6, held = (number('raise-held') ?? 0) * 1e6; if (held > shares) return problem('You can’t own more shares than there are.');
				const at = number('raise-price'), strike = number('raise-strike') ?? 0, amount = number('raise-amount') * 1e6, one = Deals.raise({ shares, price: at, amount, warrant: Number(typed('raise-warrant', '0.5')), strike, fee: number('raise-fee') ?? 0, held, others: (number('raise-others') ?? 0) * 1e6 }), limit = lifeLimit(one.pre);
				return [result(`${percent(one.dilution)} goes to the new buyers`, `${count(one.made)} new shares at ${price(at)}. ${cash(one.pre)} before the money, and ${cash(one.post)} after.`, held ? `You go from ${percent(one.was)} to ${percent(one.now)}, or ${percent(one.then)} fully diluted. To stay at ${percent(one.was)}, you’d buy ${cash(one.keep)} of it.` : ''),
					figure({ owners: { steps: [...(held ? [{ name: 'Before', note: `${count(shares)} shares`, slices: [{ name: 'You', share: one.was }, { name: 'Other old holders', share: 1 - one.was }] }] : [{ name: 'Before', note: `${count(shares)} shares`, slices: [{ name: 'Other old holders', share: 1 }] }]), { name: 'After', note: `${count(one.after)} shares`, slices: [...(held ? [{ name: 'You', share: one.now }] : []), { name: 'Other old holders', share: 1 - one.dilution - one.now }, { name: 'New buyers', share: one.dilution }] }].map(step => ({ ...step, slices: step.slices.filter(({ share }) => share > 1e-9) })) } }),
					table(null, [['New shares', count(one.made)], ['Shares after', count(one.after)], ['Fully diluted after', count(one.full)], ['New buyers, fully diluted', percent(one.fully)], ['Left after fees', cash(one.net)], ...(one.warrants ? [['New warrants', count(one.warrants)], ...(strike ? [['Comes in later, if they’re all used', cash(one.later)]] : [])] : [])]),
					...(one.warrants && strike && strike < at ? [note('The warrants are priced below the shares. That’s unusual, and exchanges generally don’t allow it.')] : []), ...(one.dilution > 0.5 ? [note('More than half the company is changing hands. Holders or the exchange may have to approve that.')] : []), note(`If the market price is ${price(at)}, a TSX Venture company could usually sell for as low as about ${price(lowest(at))}. Its LIFE limit would be about ${cash(limit)} in 12 months, and no more than 50% new shares.`)];
			} },

		rounds: { name: 'Dilution over rounds', about: 'Who owns what after each financing, from the founders on.', fields: () => [pasteBox('rounds-list', 'One on each line: name, price, dollars', ROUNDS, 6), example('rounds', { 'rounds-list': ROUNDS })],
			answer() {
				const list = readRounds(typed('rounds-list')), bad = list.find(one => one.bad);
				if (!list.length) return problem('Type each round on its own line, such as: Seed, 0.05, 300000');
				if (bad) return problem(`“${bad.bad.slice(0, 40)}” can’t be read. It needs a name, a price and an amount, with commas between.`);
				if (list.length > 6) return problem('Up to 6 rounds. Put some of the small ones together.');
				if (new Set(list.map(({ name }) => name)).size < list.length) return problem('Give each round its own name.');
				const { owners, steps } = Deals.rounds(list), last = steps.at(-1);
				return [result(`${cash(last.cap)} after ${last.name}`, `${count(last.all)} shares at ${price(last.price)}. ${owners[0].name} own${/s$/.test(owners[0].name) ? '' : 's'} ${percent(owners[0].shares / last.all)}.`, `${cash(list.reduce((sum, { amount }) => sum + amount, 0))} raised in all.`), figure({ owners: { steps: steps.map(one => ({ name: one.name, note: `${count(one.all)} at ${price(one.price)}`, slices: one.slices })) } }), table(['', 'Shares', 'Paid', 'Worth now'], owners.map(({ name, shares, paid }) => [name, count(shares), cash(shares * paid), `${cash(shares * last.price)} (${say(last.price / paid, 3)} ×)`])), ...(steps.some((one, i) => i && one.price < steps[i - 1].price) ? [note('One round was cheaper than the one before it: a down round. Everyone who paid more is losing, on paper.')] : []), note('This leaves out warrants and options, which would shrink every slice. “Worth now” is on paper. Selling that many could sink the price.')];
			} },

		unit: { name: 'Units and warrants', about: 'What a buyer makes, with and without the warrant.', fields: () => [box('unit-paid', 'Paid for each unit, $', '0.20'), select('unit-warrant', 'Each one comes with', [['0.5', 'Half a warrant'], ['1', 'A whole warrant'], ['0', 'No warrant']], '0.5'), pair(box('unit-strike', 'Warrant at, $', '0.30'), box('unit-later', 'Share price later, $', '0.50')), box('unit-many', 'Units bought (if you want)', '50000'), example('unit', { 'unit-paid': '0.20', 'unit-warrant': '0.5', 'unit-strike': '0.30', 'unit-later': '0.50', 'unit-many': '50000' })],
			answer() {
				const ids = ['unit-paid', 'unit-strike', 'unit-later', 'unit-many'], warrant = Number(typed('unit-warrant', '0.5'));
				if (unread(ids)) return problem(UNREAD);
				if (needs(warrant ? ['unit-paid', 'unit-strike'] : ['unit-paid']) || number('unit-later') === null) return problem('It needs what was paid, the warrant’s price, and a share price later.');
				if (below(ids)) return problem('Those can’t be below zero.');
				const paid = number('unit-paid'), strike = number('unit-strike') ?? 0, later = number('unit-later'), many = number('unit-many'), one = Deals.holder({ paid, warrant, strike, later }), isIn = warrant > 0 && later > strike, signed = value => `${value < 0 ? '−' : '+'}${price(Math.abs(value))}`;
				return [result(`${one.all < 0 ? 'Down' : 'Up'} ${percent(Math.abs(one.unit))}`, `${signed(one.all)} on each unit: ${signed(one.plain)} from the share${isIn ? `, and ${signed(one.spare)} from the warrant` : warrant ? '. The warrant isn’t worth using' : ''}.`, many ? `On ${whole(many)} units, that’s ${cash(one.all * many)}.${isIn ? ` Using the warrants would cost ${cash(many * warrant * strike)}, and make ${count(many * warrant)} more shares.` : ''}` : ''), figure({ payoff: { paid, warrant, strike, at: later } }), note(warrant ? 'The upper line is the unit, and the lower one is the share alone. This is what the warrant’s worth if you use it. Before it runs out, one can be worth more than that, for the time that’s left.' : 'With no warrant, it’s just the share.'), note('Before fees and tax.')];
			} },

		flow: { name: 'Flow-through', about: 'What it really costs the buyer, after tax.', fields: () => { const { top } = find(PROVINCES, typed('flow-province', 'sk')); return [select('flow-province', 'Lives and explores in', PROVINCES.map(({ id, name }) => [id, name]), 'sk', () => showTool('flow')), pills('flow-credit', 'Federal credit', [['15', '15%, most minerals'], ['30', '30%, critical'], ['0', 'None']]), pair(box('flow-amount', 'Invested, $', '10000'), box('flow-top', 'Tax rate, %', String(top))), pair(box('flow-price', 'Flow-through price, $ (if you want)', '0.26'), box('flow-market', 'Market price, $', '0.20')), example('flow', { 'flow-province': 'sk', 'flow-credit': '30', 'flow-amount': '10000', 'flow-top': '', 'flow-price': '0.26', 'flow-market': '0.20' })]; },
			answer() {
				const ids = ['flow-amount', 'flow-top', 'flow-price', 'flow-market'], place = find(PROVINCES, typed('flow-province', 'sk'));
				if (unread(ids)) return problem(UNREAD);
				if (needs(['flow-amount'])) return problem('Type how much is invested.');
				const top = number('flow-top') ?? place.top; if (below(ids) || top > 60) return problem('The tax rate goes from 0 to 60%, and nothing can be below zero.');
				const amount = number('flow-amount'), one = Deals.flow({ amount, top, credit: Number(typed('flow-credit', '15')), local: place.credit }), at = number('flow-price'), market = number('flow-market'), hasPrices = at > 0 && market > 0;
				return [result(`Really costs about ${cash(one.cost)}`, `${percent(one.share)} of the ${cash(amount, 4)}, at a ${say(top, 4)}% tax rate.`, hasPrices ? `They pay ${price(at)}, ${at >= market ? `${percent(at / market - 1)} above` : `${percent(1 - at / market)} below`} the market. After tax, that’s like paying ${price(at * one.share)} a share.` : ''), figure({ steps: { rows: [{ name: 'Invested', value: amount, isTotal: true }, { name: 'Tax saved', value: -one.deducted }, ...(place.credit ? [{ name: 'Provincial credit', value: -one.province }] : []), ...(one.federal ? [{ name: 'Federal credit', value: -one.federal }] : []), ...(one.back ? [{ name: 'Tax on credits', value: one.back }] : []), { name: 'Real cost', value: one.cost, isTotal: true }] } }),
					table(null, [['Tax saved by the deduction', cash(one.deducted)], [`${place.name}’s credit, ${place.credit}%`, cash(one.province)], ['Federal credit', cash(one.federal)], ['Tax on the credits, next year', cash(one.back)], ['Real cost', cash(one.cost)], ['Breaks even if the shares sell for', cash(one.even * amount)], ...(hasPrices ? [['Or, for each share', price(at * one.even)]] : [])]), note(`${place.note}. The federal credit is worked out on what’s left after the provincial one. Selling counts as a capital gain on the whole amount, with half of it taxed.`), note(`Top tax rates and credits as of ${CHECKED}. Someone who earns less saves less, and minimum tax can change it. The two federal credits cover agreements up to March 31, 2027. A budget proposal would make that 2032. This is a rough guide, and not tax advice.`)];
			} },

		runway: { name: 'Cash runway', about: 'Cash, the office, and the drilling. Good before you take a job, or send a bill.', fields: () => [pair(box('runway-cash', 'Cash, $ million', '2.5'), box('runway-owed', 'Bills due soon, $ million', '0.3')), pair(box('runway-tied', 'Unspent flow-through in that, $ million', '1'), box('runway-program', 'Exploration planned, $ million', '1.4')), box('runway-burn', 'Office costs a month, $ thousand', '70'), example('runway', { 'runway-cash': '2.5', 'runway-owed': '0.3', 'runway-tied': '1', 'runway-program': '1.4', 'runway-burn': '70' })],
			answer() {
				const ids = ['runway-cash', 'runway-owed', 'runway-tied', 'runway-program', 'runway-burn'];
				if (unread(ids)) return problem(UNREAD);
				if (needs(['runway-cash', 'runway-burn'])) return problem('It needs the cash, and what the office costs each month.');
				if (below(ids)) return problem('Those can’t be below zero.');
				const [have, owed, tied, program] = ids.slice(0, 4).map(id => (number(id) ?? 0) * 1e6), burn = number('runway-burn') * 1000; if (tied > have) return problem('The flow-through money is part of the cash, so it can’t be more than that.');
				const hard = have - tied - owed, rest = Math.max(0, program - tied), { months, short } = Deals.runway({ cash: Math.max(0, hard), burn, program: rest }), idle = Math.max(0, tied - program), none = Math.max(0, hard) / burn;
				return [result(hard <= 0 ? 'It’s out of hard dollars now' : short > 0 ? `It’s ${cash(short)} short of its plan` : months > 60 ? 'More than 5 years' : `About ${plural(months, 'month')}`, hard <= 0 ? 'What it owes is more than it’s free to spend.' : short > 0 ? `If it drills less, or not at all, the office could last ${plural(none, 'month')}.` : `That’s after the exploration. With none, ${none > 60 ? 'over 5 years' : plural(none, 'month')}.`), figure({ steps: { rows: [{ name: 'Cash', value: have, isTotal: true }, ...(owed ? [{ name: 'Bills due', value: -owed }] : []), ...(tied ? [{ name: 'Flow-through', value: -tied }] : []), ...(rest ? [{ name: 'Rest of the drilling', value: -rest }] : []), { name: 'For the office', value: have - owed - tied - rest, isTotal: true }] } }), ...(idle > 0 ? [note(`${cash(idle)} of flow-through has no work planned for it. It has a deadline, and can’t pay for the office.`)] : []), note('Where to look: SEDAR+, the latest financial statements and the discussion that goes with them (MD&A). Cash is on the first page. Office costs are under general and administrative. Unspent flow-through is in the notes. A raise can take months, so under 6 is close.')];
			} },

		value: { name: 'Valuation', about: 'Market cap, enterprise value, and dollars an ounce or pound.', fields: () => [pair(box('value-shares', 'Shares, millions', '80'), box('value-price', 'Price, $', '0.50')), pair(box('value-full', 'Fully diluted, millions (if you want)', '110'), box('value-cash', 'Cash, $ million', '6')), pair(box('value-debt', 'Debt, $ million', '0'), box('value-ounces', 'In the ground, millions', '1.5')), pills('value-unit', 'Of', [['ounce', 'Ounces'], ['pound', 'Pounds']]), example('value', { 'value-shares': '80', 'value-price': '0.50', 'value-full': '110', 'value-cash': '6', 'value-debt': '0', 'value-ounces': '1.5', 'value-unit': 'ounce' })],
			answer() {
				const ids = ['value-shares', 'value-price', 'value-full', 'value-cash', 'value-debt', 'value-ounces'];
				if (unread(ids)) return problem(UNREAD);
				if (needs(['value-shares', 'value-price'])) return problem('It needs the number of shares, and the price.');
				if (below(ids)) return problem('Those can’t be below zero.');
				const [shares, at, full, have, debt, ounces] = ids.map(id => number(id) ?? 0), unit = typed('value-unit', 'ounce'); if (full && full < shares) return problem('Fully diluted can’t be fewer than the shares there are now.');
				const one = Deals.value({ shares: shares * 1e6, price: at, cash: have * 1e6, debt: debt * 1e6, ounces: ounces * 1e6, full: full * 1e6 });
				return [result(`${cash(one.cap)} market cap`, `Enterprise value: ${cash(one.whole)}.`, one.each === null ? '' : one.whole <= 0 ? 'The market values the rocks at nothing, or less.' : `That’s $${say(one.each, 3)} for each ${unit} in the ground.`), figure({ steps: { rows: [{ name: 'Market cap', value: one.cap, isTotal: true }, ...(debt ? [{ name: 'Add debt', value: debt * 1e6 }] : []), ...(have ? [{ name: 'Less cash', value: -have * 1e6 }] : []), { name: 'For the rocks', value: one.whole, isTotal: true }] } }), table(null, [['Market cap', cash(one.cap)], ...(full ? [['Market cap, fully diluted', cash(one.full)]] : []), ['Enterprise value', cash(one.whole)], ['Cash behind each share', price(have / shares)], ...(one.each === null ? [] : [[`For each ${unit}`, `$${say(one.each, 3)}`]])]), note('Compare it only with companies at the same stage, in the same kind of place, with a similar grade and depth. It doesn’t say if a share is cheap, or what it’ll do next.')];
			} },

		joint: { name: 'Joint venture', about: 'What happens to a share when one side doesn’t pay.', fields: () => [pair(box('joint-share', 'You own, %', '30'), box('joint-spent', 'Spent so far, $ million', '10')), pair(box('joint-program', 'New program, $ million', '4'), box('joint-paid', 'You pay, $ million', '0')), box('joint-floor', 'Turns into a royalty under, % (if it does)', '10'), example('joint', { 'joint-share': '30', 'joint-spent': '10', 'joint-program': '4', 'joint-paid': '0', 'joint-floor': '10' })],
			answer() {
				const ids = ['joint-share', 'joint-spent', 'joint-program', 'joint-paid', 'joint-floor'];
				if (unread(ids)) return problem(UNREAD);
				if (needs(ids.slice(0, 3))) return problem('It needs your share, what’s been spent, and the new program.');
				if (below(ids)) return problem('Those can’t be below zero.');
				const [share, spent, program, paid, floor] = ids.map(id => number(id) ?? 0); if (share >= 100) return problem('Your share has to be under 100%.');
				const bill = share / 100 * program; if (paid > bill * 1.0001) return problem(`Your share of the program is ${cash(bill * 1e6)}. You can’t be asked for more than that.`);
				const now = (share / 100 * spent + paid) / (spent + program), gone = floor > 0 && now * 100 < floor, steps = []; for (let left = share / 100, sum = spent, i = 1; i <= 4; i++) { left = left * sum / (sum + program); sum += program; steps.push([`After ${i} like this, paying nothing`, percent(left)]); }
				return [result(`${percent(share / 100)} becomes ${percent(now)}`, `Your share of the bill is ${cash(bill * 1e6)}${paid ? `, and you paid ${cash(paid * 1e6)}` : ', and you paid nothing'}.`, gone ? `That’s under ${say(floor)}%, so it could turn into a royalty.` : ''), figure({ owners: { steps: [{ name: 'Now', note: `$${say(spent)} million spent`, slices: [{ name: 'You', share: share / 100 }, { name: 'Your partner', share: 1 - share / 100 }] }, { name: 'After the program', note: `$${say(spent + program)} million spent`, slices: [{ name: 'You', share: now }, { name: 'Your partner', share: 1 - now }] }] } }), table(null, steps), note('This is the plain way: your money ÷ all of the money. Many agreements dilute you faster than that if you’d said you would pay. Some set a value for the project at the start, and not what was really spent. Read yours.')];
			} },
	};
	start(TOOLS);
})();
