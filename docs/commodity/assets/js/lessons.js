// The lessons, in order. Nothing here touches the page.
//   id, title, about     about is the line under its name in the list
//   parts                what's in it, top to bottom: { text }, { heading }, { list } or
//                        { explore, start }: something to play with, from explorers.js
//   check                a question at the end: ask, and choices as [text, isRight, why]
//   practice, tool       the kinds of problem, and the tool, that go with it
const Lessons = (function () {
	const PARTS = [
		{ title: 'The basics', lessons: [
			{ id: 'what', title: 'What’s a commodity?', about: 'Stuff that’s the same whoever sells it', parts: [
				{ text: 'A <b>commodity</b> is something that’s the same no matter who makes it. A pound of pure copper from Chile is a pound of pure copper from B.C. So nobody can charge more for theirs. The world sets one price, and a mine takes it or leaves it.' },
				{ text: 'That one fact drives the whole business. <b>A mine can’t choose its price. It can only choose what it digs, and what it spends.</b>' },
				{ explore: 'sorts', start: { kind: 'battery' } },
				{ text: 'Some things only half count. Rare earths, graphite and diamonds come in many grades, so they’re sold in private deals and nobody outside knows the real price.' },
			], check: { ask: 'Your copper mine is cleaner and safer than the one down the road. Can you charge more for your copper?', choices: [['Hardly', true, 'Copper is copper. A few buyers pay a little extra for clean sources, but not much.'], ['Yes, a lot more', false, 'Buyers would just get it from someone else.'], ['Only in Canada', false, 'It’s one world price.']] }, practice: ['family'], tool: 'find' },
			{ id: 'units', title: 'Pounds, ounces and tonnes', about: 'The units nobody agreed on', parts: [
				{ list: ['<b>Tonne:</b> 1,000 kg, or 2,204.6 lb. A U.S. “short ton” is 2,000 lb.', '<b>Troy ounce:</b> 31.1 g, for precious metals. A kitchen ounce is 28.3.', '<b>Pound:</b> for copper in New York, uranium, cobalt, moly', '<b>Carat:</b> a fifth of a gram, for diamonds', '<b>Metric tonne unit:</b> 10 kg, for tungsten and manganese'] },
				{ explore: 'weigh', start: { kind: 'lb', price: 4 } },
				{ heading: 'Three to keep in your head' },
				{ list: ['<b>1% of a tonne is 22 pounds.</b>', '<b>1 g/t is one part in a million.</b>', '<b>34.3 g/t is one ounce in a short ton,</b> for old reports.'] },
				{ text: 'So at $4 a pound, rock with 1% copper has $88 of copper in each tonne. At $3,000 an ounce, 1 g/t gold has $96.' },
			], check: { ask: 'Zinc is 5% of the rock. How many pounds are in a tonne?', choices: [['About 110', true, '5 × 22.'], ['5', false, '1% of a tonne is 22 pounds.'], ['50', false, 'That’s kilograms.']] }, practice: ['price', 'rockvalue'], tool: 'convert' },
			{ id: 'written', title: 'Oxides that aren’t there', about: 'What a grade is really telling you', parts: [
				{ text: 'Old chemists weighed oxides, and the habit stuck. So some grades are given as an <b>oxide</b> that isn’t even in the rock. There’s less metal in it than the number suggests.' },
				{ explore: 'inside', start: { name: 'Li₂O' } },
				{ text: 'Lithium is the worst. The same deposit can be in <b>Li, Li₂O or LCE</b> (lithium carbonate equivalent). Ore is in Li₂O, brine in milligrams of Li per litre, and prices in LCE. Turn them all into the same thing before you compare.' },
				{ list: ['<b>Li to Li₂O:</b> × 2.15', '<b>Li to LCE:</b> × 5.32', '<b>U to U₃O₈:</b> × 1.18', '<b>K₂O to KCl:</b> × 1.58'] },
			], check: { ask: 'One company has 1.4% Li₂O, and another has 0.9% Li. Which is richer?', choices: [['0.9% Li', true, 'It’s 1.9% as Li₂O.'], ['1.4% Li₂O', false, 'That’s only 0.65% Li.'], ['They’re the same', false, 'Turn both into Li first.']] }, practice: ['oxide'], tool: 'oxide' },
		] },
		{ title: 'From rock to product', lessons: [
			{ id: 'mining', title: 'Getting it out', about: 'Six ways, and when each makes sense', parts: [
				{ explore: 'ways', start: { kind: 'pit' } },
				{ text: 'Which one you use comes down to <b>how deep, how thick and how rich</b> it is. Pits can pay at a few dollars’ worth in each tonne. Underground, it takes ten times that or more.' },
				{ explore: 'waste', start: { ratio: 3 } },
				{ text: 'That’s the <b>strip ratio</b>. It’s the first thing to look for in a story about an open pit, right after the grade.' },
			], check: { ask: 'Potash is 1,600 m down. Why not send people?', choices: [['It’s too hot, and salt flows shut around the tunnels', true, 'So it’s dissolved with water, and pumped up.'], ['It isn’t rich enough', false, 'It’s as rich as the shallower beds.'], ['It’s too hard to dig', false, 'It’s soft. That’s part of the trouble.']] }, practice: ['method', 'strip'] },
			{ id: 'milling', title: 'Making concentrate', about: 'Throwing out the rock you don’t want', parts: [
				{ text: 'Ore is mostly worthless rock. Shipping it would cost more than it’s worth, so a <b>mill</b> at the mine gets rid of most of that. It’s crushed, ground to powder, and sorted.' },
				{ list: ['<b>Flotation:</b> the main one, for sulphides. A soapy chemical makes them stick to bubbles.', '<b>Gravity:</b> for gold, tin and other heavy grains', '<b>Magnets:</b> for magnetite', '<b>Leaching:</b> dissolves the metal instead. For gold, uranium and rusted copper'] },
				{ explore: 'float', start: { grade: 0.6, recovery: 88, target: 27 } },
				{ text: '<b>Recovery</b> is the share of metal that’s caught. It depends on the mineral, how fine it’s ground in the rock, and what else is there. <b>A good grade with poor recovery isn’t a good grade.</b>' },
				{ text: 'The rest is <b>tailings</b>: fine, wet sand, held behind a dam for good. That dam is often the riskiest thing on the site.' },
			], check: { ask: 'Two deposits both have 2 g/t gold. One recovers 92%, and the other 55%. What does that mean?', choices: [['The second one is worth far less', true, 'Nearly half its gold goes out with the tailings.'], ['They’re worth the same', false, 'You only sell what you catch.'], ['The second has more gold', false, 'They have the same. It just loses more.']] }, practice: ['concentrate', 'recovery'], tool: 'concentrate' },
			{ id: 'refining', title: 'From concentrate to metal', about: 'Furnaces, acid and electricity', parts: [
				{ explore: 'steps', start: { kind: 'copper' } },
				{ text: 'Few mines have their own smelter. They cost billions, and need a steady feed from many mines. So <b>most mines sell a dusty black powder, not metal</b>.' },
				{ text: 'Where it’s refined matters as much as where it’s dug. China mines about 8% of the world’s copper, but refines nearly half.' },
				{ text: 'Smelters are picky. <b>Arsenic, mercury, antimony and bismuth</b> bring a fine, or get the load turned away. A deposit can be rich and still be hard to sell.' },
			], check: { ask: 'Why are aluminum smelters in Quebec, when Canada has no bauxite?', choices: [['Cheap electricity', true, 'Power is a big part of the cost, so the ore goes to the power.'], ['It’s close to the mines', false, 'The nearest are in the Caribbean and Africa.'], ['Quebec uses a lot of it', false, 'Most is sold to the United States.']] }, practice: ['route'] },
			{ id: 'paid', title: 'What the mine gets paid', about: 'It’s never the full price', parts: [
				{ text: 'You sell a tonne of concentrate. The smelter doesn’t pay for all the metal in it, then charges you for the work.' },
				{ list: ['<b>Payable:</b> it pays for about 96.5% of the copper, 95% of the lead, or 85% of the zinc.', '<b>Treatment charge (TC):</b> dollars for each tonne of concentrate', '<b>Refining charge (RC):</b> cents for each pound of metal', '<b>Penalties:</b> for arsenic and other bad stuff', '<b>Freight:</b> trucks, trains, ships'] },
				{ explore: 'cheque', start: { price: 4, treatment: 60, freight: 100 } },
				{ text: 'What’s left is the <b>net smelter return</b>, or NSR. Divide it by the tonnes of ore it took, and you get what a tonne of your rock is really worth.' },
				{ text: 'A gold mine that pours its own bars does much better, and keeps about <b>99%</b>.' },
			], check: { ask: 'There are too many smelters, and not enough concentrate. What happens to treatment charges?', choices: [['They fall', true, 'Smelters compete for it. The yearly benchmark for copper hit zero for 2026, and one-off deals went well below.'], ['They rise', false, 'That’s when there’s too much concentrate.'], ['Nothing', false, 'They’re bargained over every year.']] }, practice: ['paid', 'charges'], tool: 'paid' },
		] },
		{ title: 'Prices and money', lessons: [
			{ id: 'prices', title: 'Who sets the price?', about: 'And why it never sits still', parts: [
				{ list: ['<b>On an exchange:</b> copper, zinc, nickel, gold, oil. Traded all day in London, New York and Shanghai, and anyone can look.', '<b>From a price reporter:</b> lithium, cobalt, uranium. Someone phones around and publishes a number.', '<b>By contract:</b> potash, iron ore, niobium, helium. Settled between buyer and seller, sometimes for years.'] },
				{ text: 'Prices swing because <b>mines are slow and buyers aren’t</b>. It takes 10 to 20 years to find, permit and build one.' },
				{ explore: 'boom', start: { jump: 20, lag: 8 } },
				{ text: 'It works the other way too. In a slump nobody explores, and ten years later there’s a shortage. The old saying is <b>“the cure for high prices is high prices.”</b>' },
				{ text: 'And most of it is priced in <b>U.S. dollars</b>. When the Canadian dollar falls, a mine here gets paid more, while its wages stay the same.' },
			], check: { ask: 'Lithium went up about ten times in two years, then fell most of the way back. Why the fall?', choices: [['Lots of new supply arrived at once', true, 'Everyone had rushed to build.'], ['People stopped buying electric cars', false, 'Sales kept growing, only more slowly than the supply.'], ['The world ran out', false, 'Then it would have gone up.']] }, practice: ['why'] },
			{ id: 'extras', title: 'What comes along', about: 'By-products, and equal grades', parts: [
				{ text: 'Few ores have just one metal. What comes along can pay for the whole mine, or it can be the only place some metals come from.' },
				{ text: 'Cobalt comes with copper and nickel. Gallium comes with aluminum. <b>If their price doubles, hardly any more gets made,</b> because nobody opens an aluminum plant for the gallium. So by-products can shoot up in price, and stay there.' },
				{ heading: 'Equivalent grades' },
				{ text: 'To add up two metals, turn one into the other by <b>what it’s worth</b>. That’s a copper equivalent (CuEq) or gold equivalent (AuEq).' },
				{ explore: 'mixture', start: { copper: 0.5, gold: 0.4, ounce: 3000 } },
				{ text: '<b>Watch these closely.</b> The number depends on what prices they picked, and whether they allowed for losses. If a company leaves out recovery, its “grade” is too high.' },
			], check: { ask: 'The price of cobalt falls by half. What do most cobalt producers do?', choices: [['Keep going', true, 'They’re really copper and nickel mines.'], ['Shut down', false, 'They’d lose their copper too.'], ['Dig faster', false, 'It’s copper that sets the pace.']] }, practice: ['extra', 'equal'], tool: 'equal' },
			{ id: 'costs', title: 'Costs decide who lives', about: 'Cutoffs, margins and swings', parts: [
				{ text: '<b>Ore is rock that pays.</b> So whether rock is ore depends on the price that day. The lowest grade worth sending to the mill is the <b>cutoff</b>.' },
				{ text: 'Cutoff = what it costs to handle a tonne ÷ (what each gram or percent is worth × recovery). The <a href="/guides/resource-estimation/">Resource Estimation Guide</a> goes further with it.' },
				{ explore: 'swing', start: { cost: 3, price: 4 } },
				{ text: 'Line up all the world’s mines from cheapest to dearest and you get a <b>cost curve</b>. When the price falls, they shut from the dear end. A mine in the cheapest quarter can live through nearly anything.' },
				{ text: 'For gold, companies quote an <b>all-in sustaining cost</b> (AISC): what it takes to make an ounce and keep the place going. It leaves out the cost of building the mine, plus interest and most taxes.' },
			], check: { ask: 'The gold price doubles. What happens to the amount of ore in a deposit?', choices: [['It goes up', true, 'Poorer rock now pays, so it counts.'], ['It stays the same', false, 'The gold does. What counts as ore changes.'], ['It goes down', false, 'That’s when the price drops.']] }, practice: ['cutoff', 'margin'] },
			{ id: 'later', title: 'Money later is worth less', about: 'How a whole mine gets one number', parts: [
				{ text: 'Would you rather have $100 now or in ten years? Now, of course. You could put it to work, and something might go wrong.' },
				{ explore: 'fade', start: { rate: 8, years: 10 } },
				{ text: 'Add up every year’s money, shrunk like this, and take off what it costs to build. That’s the <b>net present value</b> (NPV). Above zero, it’s worth doing, if the guesses are right.' },
				{ list: ['<b>Rate:</b> gold companies often use 5%, and others 8%. A lower rate makes any project look better.', '<b>IRR:</b> the rate at which NPV hits zero. Think of it as the interest the project pays.', '<b>Payback:</b> how long until you’ve got your money back.'] },
				{ text: '<b>Check the prices they used.</b> A study at today’s high price, for a mine that opens in eight years, is a hope and not a plan.' },
			], check: { ask: 'A company switches from an 8% rate to 5%. What happens to its NPV?', choices: [['It goes up, and nothing real has changed', true, 'Later money shrinks less.'], ['It goes down', false, 'A lower rate shrinks later money less.'], ['Nothing', false, 'It can move it by a lot.']] }, practice: ['later'], tool: 'later' },
			{ id: 'deals', title: 'Who else gets a cut', about: 'Royalties, streams and governments', parts: [
				{ explore: 'share', start: { kind: 'nsr', sales: 160 } },
				{ text: 'Prospectors often sell a claim and keep a <b>1 to 3% NSR</b>. If it turns into a mine, that can be worth more than everything they were paid.' },
				{ text: 'The <b>Crown</b> owns most minerals in Canada, so mines pay the province too. Each has its own rules. Saskatchewan has separate ones for potash, uranium, oil and the rest.' },
				{ text: 'Many mines also have <b>impact benefit agreements</b> with First Nations and Métis communities, covering jobs, contracts, money and care for the land. Governments have a duty to consult them before allowing work.' },
				{ text: 'How all of this gets paid for, from the first claim to the mine, is in the <a href="/guides/mining-finance/">Mining Finance Guide</a>.' },
			], check: { ask: 'A mine loses money this year. Which deal still gets paid?', choices: [['An NSR royalty', true, 'It comes off the top, before costs.'], ['A net profits interest', false, 'There’s no profit to share.'], ['Neither', false, 'An NSR doesn’t care about costs.']] }, practice: ['royalty'] },
		] },
		{ title: 'One group at a time', lessons: [
			{ id: 'precious', title: 'Precious metals and diamonds', about: 'Gold, silver, platinum, palladium, diamonds', parts: [
				{ explore: 'precious', start: { one: 'gold' } },
				{ text: '<b>Gold is odd.</b> It’s hardly used up, so nearly all of it ever mined, over 200,000 t, is still around. A year’s mining adds under 2%. So its price is about how people feel, not about mines.' },
				{ text: 'Silver, platinum and palladium are half savings and half factory metals. They get pulled both ways.' },
			], check: { ask: 'Why does a big new gold mine hardly move the gold price?', choices: [['There’s far more gold sitting in vaults than any mine can add', true, 'All mining together adds under 2% a year.'], ['Governments fix the price', false, 'Not since the 1970s.'], ['New gold is worth less', false, 'Gold is gold.']] }, practice: ['who-precious'], tool: 'find' },
			{ id: 'base', title: 'Base metals', about: 'Copper, zinc, lead, nickel, tin, aluminum', parts: [
				{ explore: 'base', start: { one: 'copper' } },
				{ text: 'These build things, so they <b>follow the economy</b>, and China’s above all. It uses about half of most of them.' },
				{ text: 'Copper’s problem is supply. Grades are dropping, big finds are rare, and nearly everything electric needs it.' },
			], check: { ask: 'What changed the nickel market so much in the last ten years?', choices: [['Cheap nickel from Indonesia', true, 'It went from a small share to two-thirds of the world’s.'], ['Nickel ran out', false, 'There’s been too much.'], ['Stainless steel went out of style', false, 'It’s still the main use.']] }, practice: ['who-base'], tool: 'find' },
			{ id: 'battery', title: 'Battery metals', about: 'Lithium, cobalt, graphite, manganese', parts: [
				{ explore: 'battery', start: { one: 'lithium' } },
				{ text: 'Every lithium battery has a graphite side and a metal side. There are two main kinds: <b>nickel, manganese and cobalt</b> (goes farther), and <b>iron phosphate</b> (cheaper, lasts longer, needs no nickel or cobalt). The second is winning in cheaper cars, which is bad news for cobalt.' },
				{ text: 'None of these is really scarce in the ground. What’s scarce is <b>plants to refine them</b> outside China.' },
			], check: { ask: 'Cars switch to iron-phosphate batteries. Which metal still sells?', choices: [['Lithium', true, 'Both kinds need it. Graphite too.'], ['Cobalt', false, 'There’s none in them.'], ['Nickel', false, 'There’s none in them.']] }, practice: ['who-battery'], tool: 'find' },
			{ id: 'steel', title: 'Steel, and what goes in it', about: 'Iron, chromium, moly, tungsten, vanadium and more', parts: [
				{ explore: 'steel', start: { one: 'iron' } },
				{ text: 'Iron ore is about <b>bulk</b>. Rich ore in the wrong place is worth nothing, because the railway and port cost more than the mine.' },
				{ text: 'The others are like spices. <b>A few hundred grams of niobium in a tonne of steel</b> makes it a third stronger. So steel mills will pay almost anything for them, but only need a little.' },
			], check: { ask: 'Why does one niobium mine supply most of the world?', choices: [['It’s huge and rich, and the world doesn’t need much', true, 'New mines have a hard time finding buyers.'], ['It’s the only niobium there is', false, 'There’s plenty elsewhere, including in Canada.'], ['The others are illegal', false, 'They aren’t. The market’s just small.']] }, practice: ['who-steel'], tool: 'find' },
			{ id: 'tech', title: 'Rare and high-tech', about: 'Rare earths, gallium, germanium, helium and more', parts: [
				{ explore: 'tech', start: { one: 'rareearths' } },
				{ text: '<b>Rare earths aren’t rare.</b> There are 17 of them, always mixed, and only four or so are worth much. When you read a grade, ask how much is <b>neodymium, praseodymium, dysprosium and terbium</b>. That’s where the money is.' },
				{ text: 'These markets are tiny. All the gallium made in a year would fit in a few dozen trucks. One export rule can double the price overnight.' },
			], check: { ask: 'Two deposits both have 2% rare earths. What decides which is better?', choices: [['Which ones are in it, and how hard they are to split out', true, 'Cerium and lanthanum are nearly worthless. Neodymium isn’t.'], ['Whichever is bigger', false, 'Not if it’s all cerium.'], ['They’re the same', false, 'The mix makes all the difference.']] }, practice: ['who-tech'], tool: 'find' },
			{ id: 'farm', title: 'Farm and industry', about: 'Potash, phosphate, sulphur, salt', parts: [
				{ explore: 'farm', start: { one: 'potash' } },
				{ text: 'Plants need three things from the ground above all: <b>nitrogen, phosphorus and potassium</b>. That’s the N-P-K on a fertilizer bag. Nitrogen is made from natural gas. The other two are mined, and nothing can stand in for them.' },
				{ text: 'These are cheap by the tonne, so <b>getting them to a ship</b> is half the business. Saskatchewan’s potash goes about 1,600 km by rail to Vancouver, or farther.' },
				{ text: 'Even cheaper is <b>sand and gravel</b>. The world digs more of it than anything else, by far, but it’s hardly ever trucked over 50 km. That’s why every town has its own pit.' },
			], check: { ask: 'Why can’t farmers use something else when potash gets expensive?', choices: [['Plants need potassium, and nothing replaces it', true, 'They can skip a year if the soil has some stored up, but not forever.'], ['The law requires it', false, 'It doesn’t.'], ['Nothing else is allowed on food', false, 'It’s the plant that needs it.']] }, practice: ['who-farm'], tool: 'find' },
			{ id: 'energy', title: 'Energy', about: 'Uranium, oil, gas, coal', parts: [
				{ explore: 'energy', start: { one: 'uranium' } },
				{ text: '<b>Uranium</b> packs so much energy that fuel is a small part of what nuclear power costs. So power plants don’t fuss much over price. They want a sure supply, and sign contracts years ahead. The spot price in the news covers only a small part of what’s sold.' },
				{ text: '<b>Oil</b> isn’t all alike. Light and sweet (thin, low sulphur) is easy to refine. Heavy oil from Lloydminster or the oil sands sells for less, and that gap is called the <b>differential</b>. It widens when pipelines are full.' },
				{ text: '<b>Gas</b> is stuck where the pipes go. The same gas can be nearly free in Alberta, and dear in Japan, on the same day.' },
			], check: { ask: 'Why does Canadian heavy oil sell for less than the price on the news?', choices: [['It’s harder to refine, and far from buyers', true, 'That gap is the differential.'], ['It has less energy', false, 'Per barrel it has as much, or more.'], ['It’s taxed before it’s sold', false, 'That isn’t why.']] }, practice: ['who-energy'], tool: 'find' },
		] },
		{ title: 'The big picture', lessons: [
			{ id: 'critical', title: 'Critical minerals', about: 'Needed, and easy to lose', parts: [
				{ text: 'A mineral is called <b>critical</b> when two things are true: we can’t do without it, and its supply is at risk. It isn’t about price. Gold isn’t on Canada’s list, and potash is.' },
				{ explore: 'risk', start: { one: 'cobalt' } },
				{ text: 'Canada’s list has 34. The United States has 60, and added copper, silver, potash and uranium in 2025. Being on a list can bring <b>grants, tax credits and faster permits</b>, so companies like to say so.' },
				{ text: '<b>The narrow spot is often refining, not mining.</b> A new mine doesn’t fix it if the concentrate still goes to the same place.' },
			], check: { ask: 'Why isn’t gold on Canada’s critical list?', choices: [['It comes from many countries, and there’s plenty stored', true, 'Losing one source wouldn’t stop anything.'], ['It isn’t worth enough', false, 'Worth isn’t the test.'], ['Canada doesn’t mine any', false, 'It’s fourth in the world.']] }, practice: ['critical'], tool: 'compare' },
			{ id: 'scrap', title: 'Recycling and swapping', about: 'The other sources', parts: [
				{ text: 'Metal doesn’t wear out. Copper from a Roman pipe is as good as new. But it only gets recycled when it’s <b>worth the bother, and easy to pull out</b>.' },
				{ list: ['<b>Lots:</b> lead batteries, steel, aluminum cans, gold', '<b>Hardly any:</b> lithium, rare earths, gallium, tantalum. A phone holds tiny bits of dozens of metals, glued together', '<b>None:</b> fertilizer, fuel, paint. They’re used up or spread too thin'] },
				{ text: 'Recycled aluminum takes about <b>5% of the energy</b> of new. For copper, it’s roughly 15 to 20%.' },
				{ text: 'But <b>recycling can’t catch up while demand grows</b>. A car built now is scrap in 15 years, and there are far more being built than scrapped.' },
				{ heading: 'Swapping' },
				{ text: 'When something gets dear, people use less, or something else. Aluminum for copper, platinum for palladium, iron phosphate for cobalt. <b>That’s what ends most booms, as much as new mines do.</b>' },
			], check: { ask: 'Why are so few rare earths recycled, though they’re worth a lot?', choices: [['There’s only a gram or so in each thing, glued in', true, 'Getting it out costs more than it’s worth.'], ['They wear out', false, 'Elements don’t.'], ['It’s against the law', false, 'It isn’t. It just doesn’t pay yet.']] }, practice: ['swap'] },
			{ id: 'canada', title: 'Canada and Saskatchewan', about: 'What’s here, and why', parts: [
				{ text: 'Canada mines over 60 things, worth about <b>$64 billion</b> in 2024. Gold is the biggest by value, at about a quarter.' },
				{ list: ['<b>First in the world:</b> potash', '<b>Second:</b> uranium and niobium', '<b>Third:</b> palladium', '<b>Fourth:</b> gold, nickel, platinum, aluminum, and about tied for second in gem diamonds'] },
				{ heading: 'Saskatchewan' },
				{ list: ['<b>Potash:</b> about a third of the world’s', '<b>Uranium:</b> all of Canada’s, and the richest ore anywhere', '<b>Oil,</b> and some gas', '<b>Helium,</b> drilled for on purpose in the southwest', '<b>Coal,</b> for its own power plants', '<b>Gold,</b> around La Ronge', '<b>On the way, maybe:</b> copper and zinc at McIlvenna Bay, lithium from brine, rare earths, diamonds'] },
				{ text: 'Potash and uranium both come from <b>the edges of old basins</b>: a dried-up sea in the south, and buried sand in the north. The <a href="/guides/geology/">Geology Guide</a> has how that happened, and the <a href="/guides/deposit/">Deposit Guide</a> has what the ore looks like.' },
			], check: { ask: 'Which two is Saskatchewan known for around the world?', choices: [['Potash and uranium', true, 'About a third of the world’s potash, and a fifth of its uranium.'], ['Gold and nickel', false, 'Those are more Ontario, Quebec and Manitoba.'], ['Copper and zinc', false, 'There’s some, but not enough to be known for.']] }, tool: 'find' },
			{ id: 'news', title: 'Reading a news release', about: 'What the words mean, and what they hide', parts: [
				{ text: 'In Canada, mining companies have to follow <b>NI 43-101</b>, and a <b>qualified person</b> has to sign off on the science. The words have exact meanings.' },
				{ list: ['<b>Inferred, indicated, measured resource:</b> how sure they are that it’s there', '<b>Probable, proven reserve:</b> shown to be worth mining', '<b>PEA, pre-feasibility, feasibility:</b> how carefully the money’s been worked out'] },
				{ heading: 'Be careful when you see' },
				{ list: ['<b>“In-situ value”</b> or “billions in the ground”', '<b>One great metre</b> inside a long interval. Ask what the rest runs', '<b>“Drilled width”</b> with no true width', '<b>Equivalent grades</b> with no prices or recoveries given', '<b>“Up to”</b> a grade. That’s the single best sample', '<b>“Next to”</b> a famous mine. Rock doesn’t know who’s next door', '<b>A price</b> far above today’s in the study'] },
				{ text: 'The full technical reports are free on <b>SEDAR+</b>. Go to the drill maps and the metallurgy section before the summary. The <a href="/guides/geochemistry/">Geochemistry Guide</a> has a tool to check drill intercepts.' },
			], check: { ask: 'A release says “inferred resource of 2 million ounces”. How sure is that?', choices: [['Not very. It’s from widely spaced holes', true, 'Studies aren’t allowed to call it a reserve.'], ['As sure as a reserve', false, 'It’s the least certain kind of resource.'], ['It’s been shown to be worth mining', false, 'That’s a reserve.']] }, practice: ['release'] },
		] },
	];
	const LIST = PARTS.flatMap(({ lessons }) => lessons);
	return { PARTS, LIST, find: id => LIST.find(lesson => lesson.id === id) };
})();
