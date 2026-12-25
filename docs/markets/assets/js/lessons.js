// The lessons, in order. Nothing here touches the page.
//   id, title, about     about is the line under its name in the list
//   parts                what's in it, top to bottom: { text }, { heading }, { list } or
//                        { explore, start }: something to play with, from explorers.js
//   check                a question at the end: ask, and choices as [text, isRight, why]
//   practice, tool       the kinds of problem, and the tool, that go with it
const Lessons = (function () {
	const PARTS = [
		{ title: 'How markets work', lessons: [
			{ id: 'what', title: 'What you’re buying', about: 'It’s a piece of a business', parts: [
				{ text: 'A <b>share</b> is a small piece of a company. If a company’s cut into a million shares, and you have a thousand, you own a tenth of a percent: of the trucks, the ideas, the debts and the profit.' },
				{ text: 'When you buy one on an exchange, you’re nearly always buying it from <b>someone else who owned it</b>. The company gets nothing. It got its money years ago, when it first sold them.' },
				{ text: 'So why does it care about the price? Because it’ll want to sell more one day, because its bosses own some, and because a cheap company gets bought.' },
				{ heading: 'Why have a market at all?' },
				{ text: 'Because it lets you <b>change your mind</b>. A mine takes 15 years to pay off. Nobody would put money in for 15 years if they couldn’t get out on a Tuesday. The market’s what makes long things possible.' },
				{ text: '<b>This guide explains how it all works. It never says what to buy.</b> Your own money, and what to do with it first, is in the <a href="/guides/personal-finance/">Personal Finance Guide</a>.' },
			], check: { ask: 'You buy $5,000 of a railway’s shares. What can the railway do with your $5,000?', choices: [['Nothing. It went to whoever sold you the shares', true, 'The company only gets money when it sells new ones.'], ['Buy a locomotive', false, 'It would need a bigger cheque, and it never saw yours.'], ['Pay you a dividend with it', false, 'Dividends come from its profits.']] }, practice: ['terms', 'cap'], tool: 'terms' },
			{ id: 'why', title: 'Why prices move', about: 'It isn’t the news. It’s the surprise', parts: [
				{ text: 'A share’s worth whatever money it’ll bring its owners from now on. Nobody knows what that is. So the price is a running <b>argument about the future</b>, settled every second by people trading.' },
				{ explore: 'news', start: { kind: 'less' } },
				{ text: 'Three things move nearly everything: <b>profits</b> (what it’ll make), <b>interest rates</b> (what safe things pay instead), and <b>mood</b>. Over a day, it’s mostly mood. Over 20 years, it’s mostly profits.' },
				{ text: 'You’ll hear “more buyers than sellers”. There never are. Every trade has one of each. The price moves until they match.' },
			], check: { ask: 'A gold company reports its best quarter ever, and falls 8%. What’s the likeliest reason?', choices: [['People had expected even better', true, 'The good news was already in the price.'], ['The market’s broken', false, 'It’s doing what it always does.'], ['Someone made a typing mistake', false, 'It’s happened. It isn’t likely.']] }, practice: ['why'] },
			{ id: 'who', title: 'Who’s on the other side?', about: 'When you buy, someone’s glad to sell', parts: [
				{ text: 'Each time you trade, someone takes the other side. It’s worth asking who, and what they know.' },
				{ explore: 'player', start: { who: 'maker' } },
				{ text: 'Most trades are done by professionals, and by their computers. That doesn’t mean you’ll lose. It means you shouldn’t play <b>their</b> game, which is speed. You have things they don’t: you can wait ten years, and buy things too small for them to bother with.' },
			], check: { ask: 'What’s your best edge over a hedge fund?', choices: [['You can wait, and nobody will fire you', true, 'They’re judged every month.'], ['Faster news', false, 'They pay for theirs by the millisecond.'], ['Better charts', false, 'They have the same ones, and 40 people looking.']] }, practice: ['who'] },
			{ id: 'book', title: 'The order book', about: 'What’s behind that one price', parts: [
				{ text: 'The price on your phone is just the <b>last</b> trade. What matters is who’s waiting now. Buyers line up at their prices (<b>bids</b>), and sellers at theirs (<b>asks</b>). The gap’s the <b>spread</b>.' },
				{ explore: 'fill', start: { what: 'thin', size: 10000, how: 'market' } },
				{ text: 'Try the bank, then the junior. In a busy stock, you can buy $100,000 and nobody notices. In a junior, a few thousand dollars can <b>move the price by a third</b>. It works the same way going out, and that’s when it hurts.' },
				{ text: 'So before you buy something small, look at how much trades in a day. If it’s $5,000, and you own $20,000 of it, you’re not getting out this week.' },
			], check: { ask: 'The bid’s 20 cents, and the ask’s 25. You buy at 25, and sell right away. What happens?', choices: [['You lose 20%', true, 'You paid 25, and got 20. Nothing even moved.'], ['Nothing', false, 'You’d pay the ask, and get the bid.'], ['You make 5 cents', false, 'It’s the other way around.']] }, practice: ['book', 'fills'], tool: 'order' },
			{ id: 'orders', title: 'Kinds of orders', about: 'Say exactly what you want', parts: [
				{ explore: 'order', start: { kind: 'limit' } },
				{ text: 'If you remember one thing: <b>use limit orders</b>. They cost nothing extra, and they stop a bad surprise.' },
				{ heading: 'Stops, and what they can’t do' },
				{ explore: 'gap', start: { open: 7, kind: 'stop' } },
				{ text: 'An order can be good for <b>today only</b>, or until you cancel it. Check the ones you’ve left lying around. A forgotten limit order can fill on the day the bad news comes out, which is just when you don’t want it to.' },
			], check: { ask: 'You own a junior, with a stop at 30 cents. Bad drill results come out, and it opens at 18. What happens?', choices: [['You sell at about 18', true, 'The stop turns into a market order, at whatever’s there.'], ['You sell at 30', false, 'Nobody’s paying 30 now.'], ['Nothing', false, 'It’s under 30, so it’s set off.']] }, practice: ['orders', 'stops'], tool: 'order' },
			{ id: 'day', title: 'A day on the exchange', about: 'Hours, lots, and when you really own it', parts: [
				{ explore: 'clock', start: { season: 'winter' } },
				{ text: 'The first and last half hours are the busiest, and the jumpiest. At 4:00 Eastern, there’s a <b>closing auction</b>, and a big part of the day’s trading happens in it.' },
				{ list: ['<b>Longer hours are coming.</b> A new marketplace, CIX, plans to trade earlier and later from January 11, 2027, and the TSX’s owner has asked to do the same. Fewer people are there at those times, so prices are worse', '<b>Board lots:</b> 100 shares for most, 500 if it’s from 10 cents to a dollar, and 1,000 below that', '<b>Smallest step in price:</b> a cent, or half a cent under 50 cents', '<b>Settlement:</b> the shares and money change hands <b>one business day</b> later'] },
				{ text: 'That half cent matters for juniors. At 5 cents, one step’s <b>10%</b>.' },
			], check: { ask: 'It’s January in Regina. When does Toronto open?', choices: [['8:30 am', true, 'We’re an hour behind in winter, and two in summer.'], ['9:30 am', false, 'That’s Toronto’s own time.'], ['7:30 am', false, 'That’s in summer.']] }, practice: ['day', 'lots'], tool: 'order' },
			{ id: 'pause', title: 'When trading stops', about: 'Halts and circuit breakers', parts: [
				{ list: ['<b>One big stock</b> that moves <b>10%</b> in five minutes stops for five minutes. It’s 20% in the first 20 minutes of the day', '<b>A company with news</b> gets halted until it’s out. Juniors are halted a lot, often for assays', '<b>The whole market</b> stops if it falls far enough'] },
				{ explore: 'stopwatch', start: { drop: 7 } },
				{ text: 'The five-minute rule’s only for big, busy ones. A junior can fall 60% with nothing to slow it.' },
				{ text: 'If your stock’s halted, <b>you can’t sell</b>. If it’s halted by a securities commission, it can be for months, or for ever. It’s one more reason not to have too much in one.' },
			], check: { ask: 'Your junior’s halted, “pending news”. What does that tell you?', choices: [['Something important’s coming. You don’t know which way', true, 'It could be a discovery, or a financing.'], ['It’s good news', false, 'People always hope so.'], ['It’s been caught doing something', false, 'Rarely. It’s nearly always routine.']] }, practice: ['pause'] },
			{ id: 'index', title: 'What “the market” means', about: 'An average with favourites', parts: [
				{ text: 'When the news says “the market was up”, they mean an <b>index</b>: a number that follows a group of companies.' },
				{ explore: 'index', start: { big: -10 } },
				{ list: ['<b>S&P/TSX Composite:</b> about 210 of Canada’s biggest', '<b>S&P/TSX Venture:</b> juniors, a big share of them miners', '<b>S&P 500:</b> 500 big American ones', '<b>Dow Jones:</b> 30 American ones, counted by share price, for no good reason but age', '<b>MSCI World:</b> about 1,300, in rich countries. Around 70% of it’s the US'] },
				{ text: 'Canada’s index is <b>lopsided</b>. In late 2025, banks and insurers were 32% of it, mining and materials 18%, and energy 15%. Three things were two-thirds of the whole. If you work in mining or oil here, your job and Canada’s market can go down together.' },
			], check: { ask: 'The index went up 1%, and most companies in it fell. How?', choices: [['A few giants went up a lot', true, 'It’s counted by size.'], ['It’s a mistake', false, 'It happens often.'], ['It counts yesterday’s prices', false, 'It’s live.']] }, practice: ['index'] },
		] },
		{ title: 'What you can own', lessons: [
			{ id: 'things', title: 'The menu', about: 'Eight things, and what each is for', parts: [
				{ explore: 'thing', start: { kind: 'fund' } },
				{ text: 'There’s a line through the middle of that list. Companies, bonds and rent <b>make money</b>, so you can be paid without anyone else losing. Gold, crypto, options and futures don’t. With those, you only do well if someone pays you more later.' },
				{ text: 'That doesn’t make the second kind bad. It makes them a different kind of bet.' },
			], check: { ask: 'Which one makes something, year after year?', choices: [['A company', true, 'It sells things, and keeps what’s left.'], ['A gold bar', false, 'You’ll have the same bar in 100 years.'], ['A bitcoin', false, 'It’s the same one, too.']] }, practice: ['things'] },
			{ id: 'funds', title: 'ETFs', about: 'A whole market, in one share', parts: [
				{ text: 'An <b>exchange-traded fund</b> is a basket that trades like a share. Buy one, and you own a sliver of everything in it. The first one in the world started in <b>Toronto, in 1990</b>.' },
				{ text: 'It stays close to what’s inside it because big dealers can swap baskets for shares of the fund, and pocket any gap.' },
				{ heading: 'What to look at' },
				{ list: ['<b>What’s in it?</b> The name can fool you. A “battery metals” fund may be mostly giant miners', '<b>What does it cost?</b> The management expense ratio (MER) is a percent a year. Broad ones are often under 0.25%. Fancy ones can be over 1%', '<b>Is it plain?</b> Be careful with “2x”, “inverse”, “yield max” and “single stock”', '<b>Where do its dividends come from?</b> US ones lose 15% to tax first, outside an RRSP'] },
				{ text: 'From January 2027, your broker’s yearly report has to show what your funds cost you <b>in dollars</b>. Look for it. It’s the first year they’ve had to.' },
			], check: { ask: 'Two funds hold the same 500 companies. One costs 0.1% a year, and the other 1.5%. What’s the difference?', choices: [['The dear one will trail by about 1.4% every year', true, 'It’s the same stuff, for a higher price.'], ['The dear one’s better run', false, 'They hold the same things.'], ['Nothing you’d notice', false, 'Over 30 years, it’s about a third of your money.']] }, practice: ['funds'] },
			{ id: 'pays', title: 'Dividends', about: 'Not free money, but not nothing', parts: [
				{ explore: 'dividend', start: { pays: 1 } },
				{ list: ['<b>Declared:</b> the company says how much, and when', '<b>Ex-dividend date:</b> buy before this day to get it. On this day or after, the seller keeps it', '<b>Paid:</b> a few weeks later'] },
				{ text: 'A <b>steady, rising</b> dividend says that the bosses are sure of their money. A very <b>high</b> yield usually says the opposite: the price has fallen, as people expect a cut.' },
				{ text: 'In an ordinary account, dividends from Canadian companies get a tax break. American ones don’t. What you do with it counts, too: a good part of the market’s long-run return came from dividends that were <b>put back in</b>.' },
			], check: { ask: 'A share pays a 14% dividend. What’s your first thought?', choices: [['People expect it to be cut', true, 'If it were safe, buyers would have pushed the price up.'], ['What a deal!', false, 'It’s what everyone thinks, just before the cut.'], ['It must be a bank', false, 'A bank’s is more often 3 to 5%.']] }, practice: ['pays', 'yields'], tool: 'ratios' },
			{ id: 'bonds', title: 'Bonds', about: 'The seesaw', parts: [
				{ text: 'A bond’s a loan you can sell. It pays a set amount, on set days, and then pays you back. The trick is that its <b>price moves</b>, and it moves the opposite way to interest rates.' },
				{ explore: 'bond', start: { want: 6, years: '10' } },
				{ text: 'In 2022, rates shot up, and safe government bonds lost more than they had in decades. “Safe” means you’ll be <b>paid back</b>. It doesn’t mean the price holds still.' },
				{ text: 'Riskier borrowers have to pay more. The gap between what a company pays and what the government does is the <b>credit spread</b>. When it widens fast, lenders are getting scared, often before shareholders do.' },
			], check: { ask: 'Interest rates fall by 1%. What happens to the price of a 30-year bond?', choices: [['It goes up, a lot', true, 'Its old, higher rate’s worth more now, for 30 years.'], ['It goes down', false, 'It’s the seesaw: rates down, bonds up.'], ['Nothing', false, 'Only if you hold it to the end can you ignore it.']] }, practice: ['bonds'], tool: 'bond' },
			{ id: 'rates', title: 'Why everyone watches rates', about: 'They’re gravity', parts: [
				{ text: 'The Bank of Canada sets one very short rate, eight times a year. Markets set the rest. When safe money pays 5%, a risky thing has to promise a lot more. So when rates go up, <b>nearly everything’s worth less</b>, and things with profits far in the future fall the most.' },
				{ explore: 'slope', start: { kind: 'up' } },
				{ text: 'Markets don’t wait for the announcement. By the day of it, the price already has it in. What moves things is a <b>surprise</b>, or a hint about next time.' },
				{ text: 'How inflation and interest rates work is in the <a href="/guides/economics/">Economics Guide</a>.' },
			], check: { ask: 'The bank cuts its rate, just as everyone expected, and shares fall. What could explain it?', choices: [['It hinted that there won’t be more cuts', true, 'The cut was old news. The hint was new.'], ['Cuts are bad for shares', false, 'They usually help.'], ['Nobody noticed', false, 'It’s all anyone was watching.']] }, practice: ['rates'] },
			{ id: 'goods', title: 'Gold, oil and futures', about: 'Prices you already follow', parts: [
				{ text: 'A <b>future</b> is a promise: so many barrels, this price, that month. A mine can sell next year’s copper today, and sleep. Someone has to take the other side, and wants to be paid for the worry.' },
				{ list: ['<b>You put up a small part</b>, often 5 to 15%. So a 10% move can double your money, or take all of it and more', '<b>Contracts end.</b> Funds that hold them have to sell this month’s and buy the next. If later ones cost more, that slowly eats your money', '<b>Gold</b> has roughly held its value against prices for a century: about 1.3% a year above inflation. Along the way, it’s had 20-year slumps', '<b>Miners aren’t metal.</b> A gold miner can fall while gold rises: costs, floods, politics, a bad quarter'] },
				{ text: 'How metal prices get set, and what a mine gets paid, is in the <a href="/guides/commodity/">Commodity Guide</a>.' },
			], check: { ask: 'In April 2020, a barrel of oil sold for less than zero. How?', choices: [['Contracts were ending, and there was nowhere to put the oil', true, 'People paid others to take it off their hands.'], ['Oil was free that week', false, 'Not at the pump.'], ['A computer mistake', false, 'It was real, at about −$37.']] }, practice: ['goods'] },
			{ id: 'crypto', title: 'Crypto', about: 'The fair version', parts: [
				{ text: 'Bitcoin’s a record of who has what, kept by thousands of computers, with no one in charge. There’ll only ever be 21 million. Thousands of other coins have been made since, and most are now worth nothing.' },
				{ list: ['<b>What supporters say:</b> it can’t be printed or seized easily, it works across borders, and it’s still early', '<b>What critics say:</b> it earns nothing, it’s mostly used to bet on itself, and its price is only what the next person will pay', '<b>What’s plain:</b> it’s had drops of 75% or more several times, it often falls along with shares, and it’s full of fraud'] },
				{ text: 'In Canada, a platform has to be <b>registered</b>. Look it up before you use it. Funds that hold bitcoin trade on the TSX like any share. Canada had the first one, in 2021.' },
				{ text: 'It’s taxed like shares are. <b>Trading one coin for another counts as a sale.</b>' },
			], check: { ask: 'You swap bitcoin for another coin, and never turn it into dollars. Is there tax?', choices: [['Yes, if it’s gone up since you got it', true, 'A swap’s a sale, to the taxman.'], ['No, you never got dollars', false, 'It surprises a lot of people in April.'], ['No, crypto isn’t taxed', false, 'It is.']] }, practice: ['crypto'] },
			{ id: 'dollar', title: 'The dollar in the middle', about: 'When you own things elsewhere', parts: [
				{ text: 'Canada’s about 3% of the world’s market. If you own anything outside it, you’ve made a second bet: on the <b>dollar</b>.' },
				{ explore: 'dollar', start: { share: 10, loonie: 5 } },
				{ text: 'And there’s a toll. Brokers often charge about <b>1.5%</b> to turn Canadian dollars into American ones, and again to come back. On a $10,000 trade, that’s $300, in and out. It’s usually more than every other cost put together, and it doesn’t show as a fee.' },
			], check: { ask: 'Your US shares are flat for a year, and the loonie falls 8%. How did you do?', choices: [['Up about 9%', true, 'Each US dollar buys more Canadian ones.'], ['Flat', false, 'In American dollars, yes.'], ['Down 8%', false, 'It’s the other way around.']] }, practice: ['dollar'], tool: 'trade' },
		] },
		{ title: 'What’s a company worth?', lessons: [
			{ id: 'reports', title: 'Reading the accounts', about: 'Three pages, three questions', parts: [
				{ text: 'Every public company in Canada has to put its accounts on <b>SEDAR+</b>, for free. There are three that matter:' },
				{ list: ['<b>Income statement:</b> did it make money this year? Sales, less costs', '<b>Balance sheet:</b> what does it own, and owe, today?', '<b>Cash flow statement:</b> where did the actual cash come from, and go?'] },
				{ text: 'Start with the <b>third</b>. Profit has opinions in it: how fast a truck wears out, when a sale counts. Cash is harder to dress up. If profit’s fine every year and cash never shows up, something’s off.' },
				{ heading: 'Then read' },
				{ list: ['<b>The MD&A:</b> the bosses explain, in words. Compare what they said last year with what happened', '<b>The notes:</b> where the bad news lives. Debts coming due, lawsuits, deals with insiders', '<b>What’s “adjusted”:</b> they’ve left something out. Look at what, and if they leave it out every year'] },
				{ text: 'Reading a junior’s accounts, where there’s no profit at all, is in the <a href="/guides/mining-finance/">Mining Finance Guide</a>.' },
			], check: { ask: 'A company shows a profit five years running, but runs out of cash each year and borrows. What do you think?', choices: [['The profit may not be real, or it’s all tied up', true, 'Follow the cash.'], ['It’s doing well', false, 'It keeps having to borrow.'], ['It’s growing', false, 'It can be. Then ask when the cash shows up.']] }, practice: ['reports'], tool: 'ratios' },
			{ id: 'ratios', title: 'Ratios', about: 'Quick ways to compare', parts: [
				{ text: 'A $400 share can be cheap, and a $2 one dear. <b>The price alone tells you nothing.</b> You have to put it over something.' },
				{ explore: 'ratio', start: { kind: 'pe' } },
				{ text: 'The big market averages have mostly been between <b>10 and 25</b> times earnings. A company at 60 isn’t wrong. It just has to grow like mad for years to earn it.' },
				{ text: '<b>Miners fool everyone.</b> When copper’s high, profits are huge, and the ratio looks tiny. That’s often the top. At the bottom, there’s no profit, and no ratio at all.' },
			], check: { ask: 'A miner trades at 4 times earnings, and metal prices are at a record. Is it cheap?', choices: [['Maybe not. Profit could be about to fall', true, 'The market’s looking at next year’s, not last year’s.'], ['Yes, 4 is low', false, 'It’s low for a reason.'], ['No, 4 is high', false, 'It’s very low. That’s the trap.']] }, practice: ['ratios', 'pe'], tool: 'ratios' },
			{ id: 'worth', title: 'Adding up the future', about: 'And how shaky it is', parts: [
				{ text: 'In theory, a company’s worth all the cash it’ll ever hand its owners, <b>marked down</b> for having to wait. It’s the same idea as the net present value of a mine.' },
				{ explore: 'worth', start: { grows: 8, want: 9 } },
				{ text: 'It isn’t much good for finding “the” answer. It’s very good <b>backward</b>: take today’s price, and ask how fast the company would have to grow for that to make sense. Then ask if that’s likely.' },
				{ text: 'Over ten years, very few companies have grown at 15% or more. If the price needs 25%, you’re betting on a miracle.' },
			], check: { ask: 'A model says a share’s worth $43.17. How sure should you be?', choices: [['Not very. Somewhere from $30 to $60, say', true, 'Change one guess by 1%, and it moves by $10.'], ['Sure. It’s maths', false, 'The maths is fine. What you fed it are guesses.'], ['It’s worthless', false, 'It’s good for seeing what a price assumes.']] }, practice: ['worth'], tool: 'worth' },
			{ id: 'events', title: 'Splits, buybacks and takeovers', about: 'What changes, and what only looks like it', parts: [
				{ explore: 'split', start: { kind: 'split' } },
				{ text: 'In a <b>takeover</b>, the offer’s usually 20 to 50% over the market price. By the time you read about it, it’s already jumped. If you own some, you’ll be asked to vote, or to hand in your shares. Doing nothing usually means you’re bought out anyway, a bit later.' },
				{ text: 'Buying ahead of a rumour is a popular hobby. Most rumoured takeovers don’t happen.' },
			], check: { ask: 'A share splits 4 for 1. You had 50 at $80. Now?', choices: [['200 at $20', true, 'It’s $4,000 either way.'], ['200 at $80', false, 'That would be a very good day.'], ['50 at $20', false, 'You’d have lost $3,000 to arithmetic.']] }, practice: ['events'] },
			{ id: 'season', title: 'Earnings day', about: 'Four times a year', parts: [
				{ text: 'Companies report every three months. Analysts have guesses, and the average of those is the <b>consensus</b>. The game’s about beating it, and companies know that, so they often hint low.' },
				{ list: ['<b>The numbers:</b> sales and profit, against the consensus', '<b>Guidance:</b> what they expect next. It often moves the price more', '<b>The call:</b> anyone can listen. The questions are better than the speech', '<b>The first jump’s often wrong,</b> and can turn around within the hour'] },
				{ text: 'A share can move 10 or 20% overnight on this. Your stop won’t save you. If that would hurt too much, the time to own less is <b>the day before</b>.' },
			], check: { ask: 'It beat on sales and profit, and the shares fell 15%. Where do you look?', choices: [['At what it said about next year', true, 'The future’s what you’re buying.'], ['At last year’s report', false, 'It’s old news.'], ['At the weather', false, 'Only if it’s a grain company.']] }, practice: ['season'] },
			{ id: 'juniors', title: 'Trading the juniors', about: 'You know the rocks. Here’s the other half', parts: [
				{ text: 'You can read a drill result better than nearly anyone trading it. That helps less than you’d think. <b>The price moves on hope, cash and who’s selling</b>, at least as much as on rock.' },
				{ list: ['<b>It’s thin.</b> Always use a limit. Look at the bid before you look at anything else', '<b>Know when shares come free.</b> Four months and a day after a financing, people sell', '<b>Hope often peaks before the news.</b> “Buy the rumour, sell the news” is a cliché because it’s so often true', '<b>Most go to nothing.</b> So does most of what’s in any basket of them. A few pay for all the rest', '<b>You can’t borrow against them.</b> Under $1.50, brokers count them as zero'] },
				{ text: 'And <b>you may not be allowed</b>. If you work for one, or have a client that’s drilling next door, or saw the core, you know things. That’s in the lesson on inside information.' },
				{ text: 'Share structures, warrants and financings are in the <a href="/guides/mining-finance/">Mining Finance Guide</a>. What good intervals look like on paper is in <a href="/guides/reporting/">Reporting</a>.' },
			], check: { ask: 'A junior hits 40 m of 3 g/t gold, and drops 20%. You think it’s a great hole. What’s likely?', choices: [['It had run up on hope, and people are selling the news', true, 'You can be right about the rock, and wrong about the price.'], ['The market can’t read assays', false, 'Some can’t. But the price was already in.'], ['It’s a sure buy now', false, 'Nothing’s that. See who’s selling, and why.']] }, practice: ['juniors'] },
			{ id: 'bubbles', title: 'Bubbles', about: 'When the story’s worth more than the business', parts: [
				{ text: 'Tulips, railways, radio, the internet. The pattern repeats: something <b>really is</b> new, early people get rich, everyone hears about it, borrowed money comes in, and prices leave the ground.' },
				{ explore: 'crash', start: { which: 'dot' } },
				{ text: 'Notice that the internet people were <b>right</b>. It did change everything. Most of the companies still went to nothing. Being right about the future isn’t the same as paying the right price for it.' },
				{ text: 'You can’t time them. People called the last few tops years too soon. What you can do is not borrow, not put in what you need, and notice when your barber has a tip.' },
			], check: { ask: 'You’re sure it’s a bubble. Should you bet against it?', choices: [['It’s very risky. It can go up for years first', true, '“The market can stay irrational longer than you can stay solvent.”'], ['Yes, it has to pop', false, 'It does. You may be broke by then.'], ['Bubbles aren’t real', false, 'Ask someone who owned Nortel.']] }, practice: ['bubbles', 'earliest'] },
		] },
		{ title: 'Risk', lessons: [
			{ id: 'history', title: 'What it’s paid', about: '126 years of it', parts: [
				{ text: 'From 1900 to 2025, American shares paid about <b>6.6% a year more than inflation</b>, and bonds about 1.6%. Shares beat bonds in every country with records that long. The US did better than most, and that’s partly luck: nobody in 1900 knew which country to pick.' },
				{ explore: 'crash', start: { which: 'banks' } },
				{ text: 'That’s what you’re paid <b>for</b>. If shares went up smoothly, they’d pay what a savings account does.' },
				{ text: 'Look at the time to get back. From 1929, it was 25 years. In Japan, 34. So “it always comes back” is true so far, for whole markets, if you can wait longer than you’d like. It isn’t true for one company.' },
			], check: { ask: 'Why do shares pay more than bonds, over the long run?', choices: [['They can fall by half, and people have to be paid to put up with it', true, 'No fear, no extra.'], ['The government makes them', false, 'No.'], ['Companies are generous', false, 'It isn’t that.']] }, practice: ['history'], tool: 'returns' },
			{ id: 'falls', title: 'The arithmetic of losing', about: 'Down 50% needs up 100%', parts: [
				{ explore: 'regain', start: { loss: 50 } },
				{ text: 'That curve’s the most useful thing in this guide. It’s why people who last are careful, not clever.' },
				{ text: 'Two words for risk get mixed up. <b>Volatility</b> is how much something jumps around. <b>Loss</b> is when you sell low, or it never comes back. If you don’t need the money for 20 years, the first is only noise. If you need it in June, they’re the same thing.' },
			], check: { ask: 'Your $10,000 falls 40%, then rises 40%. What do you have?', choices: [['$8,400', true, '$6,000, and then 40% of that.'], ['$10,000', false, 'The 40% going up is of a smaller number.'], ['$9,600', false, 'Do it in two steps.']] }, practice: ['falls', 'regain'], tool: 'prices' },
			{ id: 'spread', title: 'Spreading it out', about: 'The nearest thing to a free lunch', parts: [
				{ explore: 'mix', start: { many: 5, together: '0.3' } },
				{ text: 'Owning many things gets rid of the risk of <b>any one</b> going bad. It can’t get rid of the risk of everything falling at once. And you’re only paid for the second kind. Nobody pays you extra for owning just one company, as you could so easily have owned more.' },
				{ explore: 'few', start: { many: 10 } },
				{ text: 'That’s from every US share since 1926. <b>Most did worse than cash.</b> About 4 in 100 made all the gains. The whole market does well because a few do unbelievably well. Leave those out, and you’ve left out everything.' },
			], check: { ask: 'You own eight gold explorers. Are you spread out?', choices: [['No. They’ll mostly rise and fall together', true, 'If gold drops, so do all eight.'], ['Yes, there are eight', false, 'Count the bets, not the names.'], ['Yes, if they’re in different provinces', false, 'It helps with floods. Not with the gold price.']] }, practice: ['spread'] },
			{ id: 'beat', title: 'Can you beat it?', about: 'Both sides, fairly', parts: [
				{ explore: 'funds', start: { years: 'ten' } },
				{ text: 'There’s a simple reason. All the investors together <b>are</b> the market. So before costs, they make what it makes, on average. After costs, most have to be behind. It’s arithmetic, not an insult.' },
				{ list: ['<b>The case for just buying the market:</b> it’s cheap, it takes no time, and it’s beaten nearly every professional', '<b>The case for picking:</b> a few people have done it for decades. Small, dull or hated companies get looked at less. And you may enjoy it', '<b>What both sides agree on:</b> costs matter, trading a lot hurts, and most people think they’re better at it than they are'] },
				{ text: 'If you pick, <b>keep score honestly</b>. Compare with a fund you could have bought instead, with dividends in, every year. Lots of people find they’ve been paying for a hobby. That’s fine, if you know.' },
			], check: { ask: 'You made 12% last year from your picks. Was that good?', choices: [['It depends what the market did', true, 'If it made 20%, you’d have done better doing nothing.'], ['Yes, 12% is great', false, 'Compared with what?'], ['No, it’s only one year', false, 'It’s true that one year says little. But first, compare.']] }, practice: ['beat'], tool: 'returns' },
			{ id: 'when', title: 'Waiting for the right time', about: 'It costs more than it saves', parts: [
				{ explore: 'wait', start: { missed: 10 } },
				{ text: 'To time the market, you have to be right <b>twice</b>: getting out, and getting back in. The second’s harder. The best moment to buy never feels like it. It feels like the end of the world.' },
				{ text: 'There’s a cost you can measure. Over ten years to 2025, American funds made about 9.9% a year, and the average dollar in them made about <b>8.7%</b>. Part of that gap’s from money coming in late and leaving early. How much is argued about: one 2026 paper says very little.' },
				{ text: 'If you have a lump of money, history says that putting it in at once has beaten feeding it in about two times out of three. If a drop the next week would make you give up for good, feed it in. <b>The plan you’ll stick to wins.</b>' },
			], check: { ask: 'The market’s down 30%, and the news is awful. What have good buying times usually felt like?', choices: [['Like this', true, 'It’s no promise. It’s only how it’s been.'], ['Calm and hopeful', false, 'Those are more often near the top.'], ['There’s a bell', false, 'Nobody’s ever heard it.']] }, practice: ['when'], tool: 'returns' },
		] },
		{ title: 'Trading', lessons: [
			{ id: 'styles', title: 'Ways to trade', about: 'From years to seconds', parts: [
				{ explore: 'style', start: { kind: 'day' } },
				{ text: 'Before going on, here’s the honest part.' },
				{ explore: 'odds', start: { which: 'brazil' } },
				{ text: 'It isn’t that they’re foolish. They’re paying a cost on every trade, against people who are faster and better informed. The few who win do it for years, treat it as a job, and have a lot of money behind them.' },
				{ text: 'So why learn it? Because it’s interesting, because it helps you <b>see what’s being sold to you</b>, and because some people will try anyway. If that’s you, the next few lessons are about not getting hurt.' },
			], check: { ask: 'Someone’s made money day trading for three months. What does it show?', choices: [['Very little. Most who try lose in the end', true, 'Three good months happen by luck all the time.'], ['They’ve cracked it', false, 'Look again in two years.'], ['It’s easy', false, '97 in 100 of those who kept at it in Brazil lost.']] }, practice: ['styles'] },
			{ id: 'charts', title: 'Charts', about: 'What’s in them, and what isn’t', parts: [
				{ explore: 'candle', start: { close: 11 } },
				{ text: 'Charts are a fine way to see <b>what’s happened</b>: how jumpy it is, how much trades, where it’s been. The question’s whether they tell you what’s next.' },
				{ explore: 'random', start: { which: '1' } },
				{ list: ['<b>Best supported:</b> momentum. What’s gone up over the past 6 to 12 months has tended to go on a bit longer. It works across countries and centuries, and it can turn around violently', '<b>Some, mostly self-made:</b> round numbers, and old highs and lows, as people put their orders there', '<b>Little or none:</b> most named shapes, waves and magic ratios. When they’re tested on lots of data, after costs, they mostly vanish'] },
				{ text: 'And anything simple that did work, a computer’s already doing.' },
			], check: { ask: 'Someone shows you a pattern that worked on five charts. What do you ask?', choices: [['How often didn’t it work?', true, 'Five good ones can be found for anything.'], ['Where do I sign up?', false, 'It’s what they’re hoping for.'], ['What’s it called?', false, 'A good name isn’t evidence.']] }, practice: ['charts'], tool: 'prices' },
			{ id: 'edge', title: 'Do you have an edge?', about: 'Being right isn’t the point', parts: [
				{ explore: 'edge', start: { wins: 60, win: 75 } },
				{ text: 'That’s called <b>expectancy</b>. Two things make it: <b>how often</b> you’re right, and <b>how much</b> you make when you are, beside what you lose when you aren’t. Most people only think about the first.' },
				{ text: 'You can be right 70% of the time and go broke, by taking tiny wins and holding big losses. It’s the most natural way there is to trade, and it’s backward.' },
				{ text: 'You can’t know your numbers until you’ve written down <b>a lot of trades</b>. Twenty tells you nothing. A few hundred starts to.' },
			], check: { ask: 'You’re right 40% of the time. You make $300 when right, and lose $100 when wrong. Is that good?', choices: [['Yes. It’s about $60 a trade, before costs', true, '0.4 × 300 − 0.6 × 100.'], ['No, you’re wrong more than half the time', false, 'Your wins are three times as big.'], ['You can’t tell', false, 'You have all you need.']] }, practice: ['edge'], tool: 'edge' },
			{ id: 'size', title: 'How much to risk', about: 'The one thing you control', parts: [
				{ text: 'You don’t choose if you’re right. You do choose <b>how much it costs to be wrong</b>.' },
				{ explore: 'size', start: { risk: 10 } },
				{ heading: 'The sum' },
				{ list: ['Decide the most you’ll lose on one trade: many people say <b>1% or less</b> of the account', 'Decide where you’d admit you’re wrong. That’s your stop', 'Divide: <b>dollars at risk ÷ the gap from your price to your stop</b>. That’s how many shares'] },
				{ text: 'A closer stop means more shares, and a farther one means fewer. Either way, being wrong costs the same. Then cut it again if it’s thin, or if news is due, as you may not get out at your stop.' },
			], check: { ask: 'You have $20,000, and will risk 1%. You’d buy at $10, with a stop at $9. How many shares?', choices: [['200', true, '$200 at risk, at $1 a share.'], ['20', false, 'That risks only $20.'], ['2,000', false, 'It’s your whole account, and risks 10% of it.']] }, practice: ['size'], tool: 'size' },
			{ id: 'costs', title: 'What trading costs', about: 'Even when it’s “free”', parts: [
				{ list: ['<b>Commission:</b> zero to $10 a trade', '<b>The spread:</b> a hair on a big one, and 5 to 20% on a junior', '<b>Slippage:</b> what your own order does to the price', '<b>Changing dollars:</b> about 1.5% each way, at many brokers', '<b>Tax:</b> every time you win, outside a TFSA or RRSP', '<b>Your time.</b> Put a number on it'] },
				{ explore: 'drag', start: { trades: 20, cost: 0.3 } },
				{ text: 'When trading’s free, <b>someone’s still paying the app</b>. It can be the exchange rate, interest on your cash, options fees, or hoping that you’ll borrow. An app that cheers when you trade is built to make you trade.' },
			], check: { ask: 'Which of these likely costs the most, on a $5,000 trade in a US share with a “free” app?', choices: [['Changing the dollars', true, 'About $75, each way.'], ['The commission', false, 'It’s zero.'], ['The spread', false, 'Pennies, on a big US company.']] }, practice: ['costs'], tool: 'trade' },
			{ id: 'journal', title: 'Write it down', about: 'The cheapest teacher', parts: [
				{ text: 'Good traders and good investors have this in common, and hardly anything else: <b>they keep notes</b>.' },
				{ heading: 'Before' },
				{ list: ['What, how many, and at what price', '<b>Why.</b> In two sentences', '<b>What would prove you wrong,</b> and what you’ll do then', 'How sure you are, from 50 to 100%'] },
				{ heading: 'After' },
				{ list: ['What happened, after costs', 'Did you follow your plan?', 'Was it <b>skill or luck</b>? A bad decision can make money, and a good one can lose it'] },
				{ text: 'You’ll be tempted to change the reason afterward. Everyone is. That’s why it has to be <b>written</b>.' },
				{ text: 'You can also try it on <b>paper</b>, with pretend money, for six months. It won’t teach you what fear’s like. It’ll teach you everything else for free.' },
			], check: { ask: 'You broke your own rules, and made $900. How do you mark it?', choices: [['A bad trade that got lucky', true, 'Do that ten times, and see.'], ['A good trade', false, 'You’ll do it again, and it won’t go this way.'], ['Don’t write it down', false, 'It’s the most useful one in the book.']] }, practice: ['journal'] },
		] },
		{ title: 'Borrowing and options', lessons: [
			{ id: 'margin', title: 'Margin', about: 'Borrowing to buy more', parts: [
				{ explore: 'margin', start: { mine: 50, move: -20 } },
				{ text: 'In Canada, the least you can put up is <b>30%</b> for the bigger, steadier ones, and <b>50%</b> for others at $2 and up. It climbs below that, and under <b>$1.50</b> you can’t borrow at all. Brokers can ask for more, and can <b>change it overnight</b>.' },
				{ text: 'The trouble isn’t only that losses are bigger. It’s that you <b>lose the choice to wait</b>. Someone who owns shares outright can sit through a crash. With a margin call, you’re sold out at the bottom. That’s a big part of what makes crashes so steep.' },
				{ text: 'And you pay interest the whole time.' },
			], check: { ask: 'What can your broker do if you can’t meet a margin call?', choices: [['Sell your shares, without asking, at whatever price', true, 'You agreed to it when you opened the account.'], ['Wait until it comes back', false, 'It’s not their job to hope.'], ['Take you to court first', false, 'They’ll just sell. They may sue for what’s still owing.']] }, practice: ['margin'], tool: 'margin' },
			{ id: 'short', title: 'Selling short', about: 'Betting that it falls', parts: [
				{ text: 'You borrow shares, sell them, and hope to buy them back cheaper. If you do, you give them back, and keep the difference.' },
				{ explore: 'short', start: { now: 80 } },
				{ text: 'You also pay a fee to borrow them, and any dividends. And whoever lent them can <b>ask for them back</b>.' },
				{ text: 'When lots of people are short and the price jumps, they all have to buy at once to get out. That’s a <b>squeeze</b>. In January 2021, GameStop went from about $20 to over $480 in two weeks, and a big hedge fund was wrecked. Most of the people who bought in that last week lost money, too.' },
				{ heading: 'Are short sellers bad?' },
				{ text: 'Companies say they spread rumours and beat down prices. Others say that they’re the only ones paid to <b>look for fraud</b>, and they’ve found some big ones. Canada tightened its rule in August 2026: before you sell short, your broker has to have good reason to think the shares can be delivered.' },
			], check: { ask: 'What’s the most you can lose by shorting one share at $10?', choices: [['There’s no limit', true, 'It could go to $1,000. It would be yours to pay.'], ['$10', false, 'That’s the most you can make.'], ['Nothing. You don’t own it', false, 'You owe it.']] }, practice: ['short'], tool: 'short' },
			{ id: 'options', title: 'Options', about: 'Four plans, and what each is betting on', parts: [
				{ text: 'A <b>call</b> is the right to <b>buy</b> at a set price until a set day. A <b>put</b> is the right to <b>sell</b>. You pay for the right, and you can walk away. Whoever sold it to you <b>can’t</b>. If you know warrants, a call’s much the same, but between traders, and not from the company.' },
				{ explore: 'payoff', start: { plan: 'call', end: 58 } },
				{ list: ['One <b>contract</b> is 100 shares. A price of $3 costs you $300', 'It’s <b>in the money</b> if it’d be worth using right now', 'Here, most can be used on any day, so if you’ve sold one, you can be <b>assigned</b> at any time', 'You don’t have to use it. Most people sell it on before the end'] },
				{ text: 'Look at the shapes. Buyers have small losses, often. Sellers have small wins, often, and a rare disaster. Neither’s free money. It’s <b>insurance</b>, and you’re on one side or the other.' },
			], check: { ask: 'You buy one call for $2.50, and it ends worthless. What did you lose?', choices: [['$250', true, 'It’s for 100 shares.'], ['$2.50', false, 'That’s for one share.'], ['There’s no limit', false, 'That’s for people who sell them.']] }, practice: ['options', 'payoffs'], tool: 'option' },
			{ id: 'melt', title: 'What an option’s worth', about: 'Time, and how jumpy it is', parts: [
				{ explore: 'decay', start: { days: 90, swing: '20' } },
				{ text: 'An option’s price has two parts: what it’d be worth if you used it now, and <b>hope</b>. Hope shrinks every day. And it’s bigger for jumpy shares, as anything could happen.' },
				{ text: 'The price tells you how jumpy people <b>expect</b> it to be. That’s <b>implied volatility</b>. Before earnings, it goes up. The next morning, it collapses. So you can be right about the direction, and <b>still lose</b>. It’s the most common surprise there is.' },
				{ text: 'The usual formula’s from Black, Scholes and Merton, in 1973. It assumes that prices move smoothly. They don’t. A fund that had two Nobel winners as partners blew up in 1998.' },
			], check: { ask: 'You buy a call the day before earnings. The share rises 3%, and your call loses money. How?', choices: [['The hope went out of it, once the news was known', true, 'It had been priced for a bigger jump.'], ['The broker cheated', false, 'It’s ordinary.'], ['Calls fall when shares rise', false, 'Not usually. But time and jumpiness count, too.']] }, practice: ['melt'], tool: 'option' },
			{ id: 'double', title: 'Funds that multiply', about: '2x, 3x and upside down', parts: [
				{ explore: 'double', start: { swing: 3, times: '3' } },
				{ text: 'These are made for people who’ll hold them for <b>a day</b>. If a market goes straight up, they do even better than you’d expect. If it bounces around, they wear away, even when the market ends up where it started.' },
				{ text: 'Newer ones do it to a <b>single company</b>. Others promise yields of 20 or 50%, by selling options on something jumpy. The cash is real. So’s the slow leak in the price. Add the two together before you judge.' },
			], check: { ask: 'An index falls 10%, then rises 11.1%, so it’s back to even. Where’s a 3x fund?', choices: [['Down about 7%', true, 'Down 30%, then up 33.3% of what’s left.'], ['Even, too', false, 'It multiplies each day, not the trip.'], ['Up 3%', false, 'It’s down.']] }, practice: ['double'] },
		] },
		{ title: 'You, and the people after your money', lessons: [
			{ id: 'mind', title: 'Your own head', about: 'It was built for lions, not markets', parts: [
				{ explore: 'mind', start: { which: 'loss' } },
				{ text: 'Everyone has these. Smart people are just better at explaining why it’s different this time.' },
				{ heading: 'What works' },
				{ list: ['<b>Do it by itself:</b> money moved every payday, with no decision', '<b>Wait a day</b> before any trade you’re excited or scared about', '<b>Look less.</b> A market’s down on nearly half of all days, but only on about a quarter of all years', '<b>Keep a small play account,</b> if you love it, and leave the rest alone'] },
				{ text: 'Trading can turn into <b>gambling</b>: chasing losses, hiding it, betting more to feel the same. If that’s starting to sound familiar, there’s free, private help in Saskatchewan at <b>1-800-306-6789</b>, day or night.' },
			], check: { ask: 'You won’t sell a loser until it’s “back to what I paid”. What’s going on?', choices: [['You’re stuck on a number the market doesn’t know', true, 'Ask if you’d buy it today.'], ['Good discipline', false, 'It feels like it.'], ['A fine tax plan', false, 'If anything, a loss could help with tax.']] }, practice: ['mind'] },
			{ id: 'luck', title: 'Skill or luck?', about: 'Where geniuses come from', parts: [
				{ explore: 'luck', start: { rounds: 5 } },
				{ text: 'It’s called <b>survivorship bias</b>. You only see the ones who are still standing. It’s in fund ads (the bad funds were closed), in “how I made a million” videos, and in lists of companies that did well.' },
				{ text: 'You know it from exploration. Everyone’s heard how Hemlo was found. Nobody wrote a book on the thousands of programs that did all the same things, and hit nothing.' },
				{ text: 'To tell skill from luck, you need <b>many</b> tries, a fair thing to compare with, and to have picked who you’d watch <b>before</b> you knew how it went.' },
			], check: { ask: 'A fund company shows you its three best funds. What’s missing?', choices: [['The ones that did badly, and were shut', true, 'Start enough funds, and three will look brilliant.'], ['Nothing', false, 'Ask how many they started.'], ['The fees', false, 'Those, too. But the big one’s the dead funds.']] }, practice: ['luck'] },
			{ id: 'scams', title: 'Being sold to', about: 'Tips, gurus and fakes', parts: [
				{ explore: 'sign', start: { kind: 'pump' } },
				{ text: 'Since mid-2025, Canada’s regulators have taken down over <b>11,000</b> fake investment sites. They look real. The videos of famous people telling you to invest are <b>fakes</b>, made by computer.' },
				{ list: ['<b>Did they find you?</b> It’s the first sign', '<b>Are they registered?</b> Look at <b>aretheyregistered.ca</b>', '<b>Is it guaranteed, or a hurry, or a secret?</b> Any one’s enough to stop', '<b>Can you take your money out?</b> A small test withdrawal proves nothing. They’ll let you have $200, to get $20,000'] },
				{ text: 'People online who talk about stocks may be paid to, and have to say so. Many don’t. If someone has a method that really makes 5% a month, <b>they don’t need your $49</b>.' },
			], check: { ask: 'Your app shows a $40,000 profit. To take it out, you first have to pay $6,000 in tax. What’s happening?', choices: [['It’s a scam. The profit isn’t real', true, 'Nobody collects your tax before paying you. Stop, and report it.'], ['It’s normal', false, 'You pay tax to the CRA, in April.'], ['Pay it. You’ll still be ahead', false, 'There’ll be another fee after that.']] }, practice: ['scams'] },
			{ id: 'inside', title: 'What you’re not allowed to use', about: 'It’s a real risk in your line of work', parts: [
				{ explore: 'inside', start: { who: 'log' } },
				{ text: 'Two words do the work: is it <b>material</b> (would it move the price?), and is it <b>public</b> (has it been put out properly, and had time to sink in)? If it’s the first and not the second, you can’t trade, and you can’t tell.' },
				{ list: ['It covers <b>everyone who’s been told</b>, not just bosses: drillers, samplers, lab staff, the pilot, your roommate', '<b>Knowing it’s bad</b> counts just as much. So does not selling because you know it’s good, and telling a friend to hang on', 'It covers the <b>company next door</b>, if your hole makes theirs worth more', 'You can go to jail, be fined far more than you made, and lose your P.Geo.'] },
				{ text: 'The simplest rule for a consultant: <b>don’t own any junior you might work for, or beside</b>. Then it never comes up. How companies have to handle news is in <a href="/guides/reporting/">Reporting</a>.' },
			], check: { ask: 'You’re logging a hole full of visible gold. It’s not public. Can you buy shares in the company beside it?', choices: [['No', true, 'What you know could move that one, too.'], ['Yes, you don’t work for them', false, 'It’s the information that matters, not the paycheque.'], ['Yes, if it’s under $5,000', false, 'There’s no small amount.']] }, practice: ['inside'] },
		] },
		{ title: 'Doing it', lessons: [
			{ id: 'account', title: 'Opening an account', about: 'What to pick, and what to check', parts: [
				{ list: ['<b>What kind of broker?</b> Most online ones only take orders. They <b>can’t tell you</b> if it’s a bad idea. A full-service one can, and costs more', '<b>Which box?</b> A TFSA, RRSP or FHSA first, if you have the room. An ordinary account after that', '<b>Cash or margin?</b> Pick <b>cash</b>. Some sign you up for margin by default. You can’t owe money you haven’t borrowed', '<b>What does it cost?</b> Trades, <b>changing dollars</b>, moving out, and doing nothing'] },
				{ heading: 'What if something goes wrong?' },
				{ explore: 'cover', start: { what: 'broke' } },
				{ text: 'Which box to use first, and how each one works, is in the <a href="/guides/personal-finance/">Personal Finance Guide</a>.' },
			], check: { ask: 'You put $30,000 in a fund at a CIRO broker, and the market falls by a third. What does CIPF pay?', choices: [['Nothing', true, 'It’s for when your broker fails, not your fund.'], ['$10,000', false, 'It doesn’t cover losses.'], ['$30,000', false, 'You still own the fund.']] }, practice: ['account'] },
			{ id: 'first', title: 'Placing an order', about: 'Slowly, the first few times', parts: [
				{ list: ['<b>Look up the symbol twice.</b> People have bought the wrong company for years, because of one letter', '<b>Check which market and which dollar.</b> Many trade in both countries', '<b>Look at the bid, the ask and the volume.</b> If the gap’s wide, slow down', '<b>Pick “buy”, a number of shares, and “limit”.</b> For a price, use the ask, or something in between', '<b>Pick “day”,</b> so it’s gone tonight if it doesn’t fill', '<b>Read the last screen out loud,</b> with the total', '<b>Then check</b> that it filled, at what price, and write it down'] },
				{ text: 'Skip the first and last 15 minutes. And if you’ve made a mistake, <b>fix it right away</b>. Don’t wait to see if it works out. That’s how a typing mistake turns into a position.' },
			], check: { ask: 'You meant to buy 100 shares, and bought 1,000. What do you do?', choices: [['Sell the extra 900 now', true, 'It’s a mistake, not an investment.'], ['Wait until they go up', false, 'You’ve let a typo pick your portfolio.'], ['Call the exchange to undo it', false, 'They only do that for wild, obvious errors.']] }, practice: ['first'], tool: 'order' },
			{ id: 'tax', title: 'Tax on trades', about: 'What to write down', parts: [
				{ text: 'In a TFSA, RRSP or FHSA, skip this. In an ordinary account, <b>half</b> of a gain’s taxed. A plan to raise that was dropped in March 2025. Your gain’s what you got, less your <b>adjusted cost base</b>: the average of all you’ve paid, with fees.' },
				{ list: ['<b>It’s an average.</b> You can’t pick which ones you sold', '<b>Count all your accounts together,</b> outside the registered ones', '<b>Use Canadian dollars,</b> at the rate on each day', '<b>Return of capital</b> lowers your cost. Funds do this a lot. It’s on the T3 slip'] },
				{ heading: 'The 30-day trap' },
				{ text: 'Sell at a loss, and you can use it against gains. But if <b>you, your spouse, or your own RRSP or TFSA</b> buys the same thing from 30 days before to 30 days after, and still has it, the loss doesn’t count yet. It’s added to the cost of the new ones. If it was your TFSA or RRSP that bought them, <b>it’s gone for good</b>.' },
				{ text: '<b>If you trade a lot,</b> the CRA can say it’s a business, and tax all of it. It can do that inside a TFSA, too, and has won in court.' },
				{ text: 'US dividends lose <b>15%</b> before you see them, even in a TFSA. In an RRSP, shares listed in the US don’t. Tell your broker you’re Canadian with a <b>W-8BEN</b> form, or it’s 30%.' },
			], check: { ask: 'You sell at a $2,000 loss, and buy the same shares in your TFSA the next week. What happens to the loss?', choices: [['It’s gone for good', true, 'The TFSA counts as you, and there’s no cost to add it to.'], ['You can use it', false, 'It’s inside 30 days.'], ['Half of it counts', false, 'None of it does.']] }, practice: ['tax', 'base'], tool: 'base' },
			{ id: 'plan', title: 'A plan on one page', about: 'Written on a calm day', parts: [
				{ list: ['<b>What’s it for,</b> and when will I need it?', '<b>What will I own,</b> and how much of each?', '<b>How much can go in one thing?</b> Many people say 5%', '<b>When do I add money?</b> A date, not a feeling', '<b>When do I sell?</b> “The reason I bought it’s no longer true” is a good one. “It fell” isn’t', '<b>What will I do when it drops 30%?</b> Write the actual words', '<b>What am I not allowed to do?</b> Borrow. Average down on a junior. Trade after 10 pm'] },
				{ text: 'Sign it. Then once a year, look at how you did <b>against a fund you could have bought</b>, and at whether you followed it.' },
				{ text: 'Most people who do that end up with a big, dull part that they hardly touch, and maybe a small part for fun. Nobody makes a video about it. It’s worked very well.' },
			], check: { ask: 'It’s down 30%, and your plan says “do nothing”. You feel sick. What’s the plan for?', choices: [['For exactly this', true, 'You wrote it when you could think.'], ['For good times', false, 'You don’t need one then.'], ['To be changed when you’re scared', false, 'Change it in a calm month.']] }, practice: ['plan'], tool: 'size' },
			{ id: 'news', title: 'Reading the business news', about: 'What to do with it: mostly nothing', parts: [
				{ list: ['<b>“Stocks fell on fears of…”</b> Nobody knows why it fell. Someone had to write something by 4:15', '<b>“The Dow dropped 500 points!”</b> Points mean nothing. It’s about 1%', '<b>“Wiped out $2 trillion.”</b> No one had it in a wallet. It’s a price', '<b>“Analysts rate it a buy.”</b> Most ratings are “buy”. Some work for the bank that wants the company’s business', '<b>“Up 400% since…”</b> Since when? Someone chose that date', '<b>“Best time to buy in years.”</b> Who’s saying so, and what do they sell?'] },
				{ text: 'Ask three things. <b>Is it new?</b> Is it already in the price? <b>And does it change my plan?</b> The answer to the last one’s nearly always no.' },
			], check: { ask: '“Markets plunge 600 points!” What do you want to know?', choices: [['Out of how many?', true, '600 out of 30,000 is 2%.'], ['Who’s to blame?', false, 'You’ll be told, whether or not it’s true.'], ['Should I sell?', false, 'Not until you know if it’s even big.']] }, practice: ['news'] },
		] },
	];
	const LIST = PARTS.flatMap(({ lessons }) => lessons);
	return { PARTS, LIST, find: id => LIST.find(lesson => lesson.id === id) };
})();
