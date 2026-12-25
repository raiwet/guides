// The lessons, in order. Nothing here touches the page. Rates and limits come from rules.js, so change them there.
//   id, title, about     about is the line under its name in the list
//   parts                what's in it, top to bottom: { text }, { heading }, { list } or
//                        { explore, start }: something to play with, from explorers.js
//   check                a question at the end: ask, and choices as [text, isRight, why]
//   practice, tool       the kinds of problem, and the tool, that go with it
const Lessons = (function () {
	const { YEAR, TAX, ROOM, HOME, WORK, PENSION, RATES, SAFE, QUICK, KIDS, FRAUD, PROBATE, DEBTS } = Rules, dollars = value => `$${value.toLocaleString('en-CA')}`, percent = value => `${Number((value * 100).toPrecision(4))}%`;
	const PARTS = [
		{ title: 'Where your money goes', lessons: [
			{ id: 'pay', title: 'Reading your pay stub', about: 'Why $80,000 doesn’t feel like $80,000', parts: [
				{ text: 'The number in a job offer is your <b>gross pay</b>. What lands in your account is <b>net pay</b>. Three things come off in between:' },
				{ list: ['<b>Income tax:</b> federal and provincial, together', `<b>CPP:</b> about 5.75% for your pension, up to ${dollars(TAX.cpp.top)} of pay in ${YEAR}, and a bit more past that. Your employer pays the same again`, `<b>EI:</b> ${percent(TAX.ei.rate)}, up to ${dollars(TAX.ei.top)} of pay. It’s insurance for losing your job`] },
				{ explore: 'pay', start: { salary: 80000 } },
				{ text: 'Your stub may also show a <b>pension</b>, <b>union dues</b> or <b>benefits</b>. They come off too, and you get something for each.' },
				{ text: 'CPP and EI stop once you’ve paid the most for the year. If your pay goes up a little in the fall, that’s why. It drops back in January.' },
			], check: { ask: 'You’re comparing two job offers. Which number matters most for paying the rent?', choices: [['Net pay', true, 'It’s what you can spend. Then look at the pension and benefits, which are worth real money too.'], ['Gross pay', false, 'You never see all of it.'], ['The hourly rate', false, 'It’s a start, but the hours and what comes off matter too.']] }, practice: ['terms', 'pay'], tool: 'pay' },
			{ id: 'budget', title: 'A budget you’ll really use', about: 'Look first, then decide', parts: [
				{ text: 'A budget isn’t a diet. It’s deciding where money goes <b>before</b> it’s gone.' },
				{ list: ['<b>Look back.</b> Open your bank’s app, and add up the last two months. Don’t judge it. Just look', '<b>Sort it into three:</b> must pay, want, and saving', '<b>Change one thing.</b> Start with a bill you pay every month. You fix it once, and it stays fixed', '<b>Move savings out on payday</b>, by itself. What’s left is yours to spend without guilt'] },
				{ explore: 'budget', start: { pay: 4800, fixed: 3200, fun: 1100 } },
				{ text: 'You may hear <b>50/30/20</b>: half for needs, 30% for wants, 20% for saving. It’s a handy check, and not a law. When rent is high, needs can be 65% through no fault of yours.' },
				{ text: 'If your pay jumps around, budget on a <b>normal low month</b>. Let the good months fill a buffer for the slow ones.' },
			], check: { ask: 'You’ve tried three budgeting apps, and quit each one. What’s most likely to work?', choices: [['Savings that move out by themselves on payday', true, 'It takes no willpower and no tracking.'], ['A fourth app, with more categories', false, 'If tracking’s the part you hate, more of it won’t help.'], ['Giving up on saving', false, 'You don’t need to track every coffee to save.']] }, practice: ['budget'], tool: 'budget' },
			{ id: 'yearly', title: 'Bills that shouldn’t surprise you', about: 'Winter tires aren’t an emergency', parts: [
				{ text: 'Budgets break on things that don’t come every month: plates, property tax, tires, the dentist, December. You know they’re coming. You just don’t know the day.' },
				{ list: ['<b>List them.</b> Look through a whole year of statements', '<b>Add them up</b>, and divide by 12', '<b>Move that much</b> each month into a separate savings account', 'When one shows up, pay it <b>from there</b>'] },
				{ text: 'It’s sometimes called a <b>sinking fund</b>. $3,600 a year of these is $300 a month. If that’s not in your budget, your budget’s off by $300 a month.' },
			], check: { ask: 'Your car needs $900 of tires every four years. What belongs in your monthly budget?', choices: [['About $19', true, '$900 over 48 months.'], ['Nothing until it happens', false, 'Then it’s $900, all at once.'], ['$225', false, 'That’s for each year. Divide it by 12 as well.']] }, practice: ['yearly'] },
			{ id: 'worth', title: 'What are you worth?', about: 'One number, once a year', parts: [
				{ text: 'Add up what you <b>own</b>. Take off what you <b>owe</b>. That’s your <b>net worth</b>.' },
				{ list: ['<b>Own:</b> savings, investments, pension, your home, your car at what it’d really sell for', '<b>Owe:</b> mortgage, car loan, student loan, cards'] },
				{ text: 'After school it’s often <b>below zero</b>. That’s normal. What counts is which way it’s moving.' },
				{ text: 'Pay isn’t the same thing. Someone earning $150,000 and spending $155,000 is getting poorer. Someone on $55,000 who saves $5,000 isn’t.' },
				{ text: 'Work it out <b>once a year</b>, on the same day. More often than that just shows you the stock market’s mood.' },
			], check: { ask: 'You pay $1,000 off your credit card from savings. What happens to your net worth?', choices: [['Nothing, today', true, 'You own $1,000 less, and owe $1,000 less. But you’ve stopped paying 21% on it.'], ['It drops by $1,000', false, 'What you owe dropped as well.'], ['It rises by $1,000', false, 'The money came from somewhere you own.']] }, practice: ['worth'] },
			{ id: 'order', title: 'What to do first', about: 'A sensible order, when everything seems urgent', parts: [
				{ text: 'You can’t do everything at once. Most planners would put it in about this order:' },
				{ list: ['<b>1. Keep the lights on.</b> Pay what has to be paid', '<b>2. Put away $1,000 or so</b>, for small emergencies', '<b>3. Take the match</b>, if your employer adds to a pension or RRSP. It doubles your money on day one', '<b>4. Clear the expensive debt:</b> anything over about 8%', '<b>5. Fill the emergency fund:</b> three to six months', '<b>6. Save and invest</b> for the things you want, in a TFSA, FHSA or RRSP', '<b>7. Then extra on the mortgage</b>, or whatever you’d like'] },
				{ text: 'It isn’t a rule. A shaky job can move the emergency fund up. But if you’re paying 21% on a card, almost nothing you could invest in will beat paying it off.' },
			], check: { ask: 'You’re paying 21% on a card, and putting $200 a month into a TFSA. What would most planners say?', choices: [['Send the $200 to the card until it’s gone', true, 'It’s like earning 21%, with no risk and no tax.'], ['Keep going. Saving’s a good habit', false, 'It is. This is saving, too: it’s just a better place for it.'], ['Stop both', false, 'The card won’t go away.']] }, practice: ['order'] },
		] },
		{ title: 'Saving', lessons: [
			{ id: 'rainy', title: 'Money for a bad day', about: 'How much, and where to keep it', parts: [
				{ text: 'An <b>emergency fund</b> is what stops a bad week from turning into a bad year. It’s for a lost job, a dead furnace, or a flight to a sick parent.' },
				{ explore: 'rainy', start: { need: 3000, have: 4000, each: 300 } },
				{ list: ['<b>Three months</b> of must-pay bills, if you have steady work or two earners', '<b>Six or more</b>, if you’re self-employed, work in something that booms and busts, or you’re the only one earning'] },
				{ text: 'Keep it in a <b>high-interest savings account</b>, in a TFSA if you have the room. Not in shares, since they fall at the same time as people lose jobs. And not in a GIC you can’t open.' },
			], check: { ask: 'Your emergency fund is earning 2.5% while your friend’s shares made 15%. What’s the best way to look at it?', choices: [['It’s insurance, and it’s doing its job', true, 'You’re paying a little growth to never need a card at 21%.'], ['Move it all to shares', false, 'Until the year that you’re laid off and they’re down 30%.'], ['Emergency funds are a waste', false, 'Until you need one.']] }, practice: ['rainy'], tool: 'budget' },
			{ id: 'bank', title: 'Banks, credit unions and GICs', about: 'What’s safe, and what it costs', parts: [
				{ list: ['A <b>chequing account</b> is for paying things. Don’t pay for one if you can help it: online banks and many credit unions have free ones', 'A <b>savings account</b> should pay you something. The big banks’ ordinary ones often pay almost nothing', 'A <b>GIC</b> pays a set rate for a set time. You usually can’t touch it until it’s done'] },
				{ heading: 'What if it fails?' },
				{ list: [`<b>Banks:</b> CDIC covers <b>${dollars(SAFE.cdic)}</b> in each category at each bank. A TFSA, an RRSP and an ordinary account are separate categories. In November 2026, Ottawa proposed raising it to $250,000`, '<b>Saskatchewan credit unions:</b> every dollar’s guaranteed, with no limit. A few have moved to federal law, and have CDIC instead', '<b>Not covered:</b> shares, funds and crypto. Nobody promises you won’t lose money on those'] },
				{ text: `If a payment bounces, a bank can charge <b>$${SAFE.nsf} at most</b>, since March 2026. It used to be about $48.` },
			], check: { ask: 'You sold your house, and have $400,000 to park for two months. What’s the simplest way to have it all guaranteed?', choices: [['A Saskatchewan credit union', true, 'There’s no limit, if it’s one that’s under provincial law.'], ['One big bank', false, `CDIC covers ${dollars(SAFE.cdic)} of it.`], ['A share fund', false, 'It isn’t guaranteed at all.']] }, practice: ['bank'] },
			{ id: 'grow', title: 'Interest on interest', about: 'Why time beats almost everything', parts: [
				{ text: 'You put in $1,000, and earn 5%. Now you have $1,050. Next year you earn 5% on <b>$1,050</b>. That’s <b>compound interest</b>, and it starts slowly.' },
				{ explore: 'grow', start: { start: 0, each: 300, rate: 6, long: 30 } },
				{ text: 'Drag the years. For the first ten, it’s nearly all your own money. By thirty, it’s mostly growth.' },
				{ text: '<b>A shortcut:</b> divide 72 by the rate, to get the years it takes to double. At 6%, that’s 12 years.' },
				{ text: 'Real investments don’t go up evenly. This is the long-run average, drawn as a smooth line.' },
			], check: { ask: 'Ana saves $200 a month from 25 to 35, then stops. Ben saves $200 a month from 35 to 65. At 7%, who has more at 65?', choices: [['It’s close, though Ben put in three times as much', true, 'Ana’s ten years, with thirty more to grow, come out a little ahead of his thirty.'], ['Ben, by a mile', false, 'He put in $72,000 to her $24,000, and it barely shows.'], ['Neither has any', false, 'They both have a good pile.']] }, practice: ['grow', 'double'], tool: 'grow' },
			{ id: 'real', title: 'What inflation takes', about: 'A dollar that sits still shrinks', parts: [
				{ text: `Prices creep up. The Bank of Canada aims for <b>2% a year</b>. At that speed, a dollar buys about a third less after 20 years.` },
				{ explore: 'real', start: { have: 20000, up: 2.5, earn: 1, long: 15 } },
				{ text: 'What matters is your <b>real return</b>: what you earned, less inflation. An account at 1% with inflation at 2.5% feels safe, and loses 1.5% a year.' },
				{ text: 'So cash is right for <b>soon</b>, and wrong for <b>someday</b>. When you plan for years ahead, think in today’s dollars.' },
			], check: { ask: 'Your savings earned 3%, and prices rose 3%. How much better off are you?', choices: [['Not at all', true, 'And if you paid tax on the interest, a little worse.'], ['3%', false, 'That’s before prices are counted.'], ['6%', false, 'They work against each other.']] }, practice: ['real'], tool: 'grow' },
		] },
		{ title: 'Debt', lessons: [
			{ id: 'borrow', title: 'What borrowing costs', about: 'From 0% to 365%', parts: [
				{ text: 'Interest is rent on money. The riskier you look to a lender, the more rent they charge.' },
				{ explore: 'borrow', start: { kind: 'card', owe: 3000 } },
				{ text: `These are rough, for late 2026, when the big banks’ prime rate was ${RATES.prime}%. Compare loans by their <b>APR</b>, which counts the fees too.` },
				{ heading: 'The ones to stay away from' },
				{ list: [`<b>Payday loans:</b> $${QUICK.each} for each $100. For two weeks, that’s 365% a year`, `<b>High-interest lenders:</b> up to 35%, the legal limit since 2025. Extra insurance gets added on`, '<b>Cash from a credit card:</b> interest from the first minute'] },
				{ text: 'If you’re stuck, try these first: ask for your bill’s due date to move, ask your credit union for a small loan, or ask your employer for an advance.' },
			], check: { ask: 'A store offers a couch with “no payments for a year”. What do you need to know?', choices: [['What happens if it’s not paid off by then', true, 'Often, interest for the whole year gets added, at about 30%.'], ['The colour', false, 'Sure. But the other thing first.'], ['Nothing. It’s free', false, 'It is, if you pay all of it in time. They’re counting on people who don’t.']] }, practice: ['loans', 'payday'], tool: 'debt' },
			{ id: 'card', title: 'How credit cards work', about: 'Free, or very expensive', parts: [
				{ text: '<b>Pay the whole balance by the due date</b>, and a card’s a free loan with points. Miss by a dollar, and you’re charged interest from the day you bought each thing.' },
				{ explore: 'card', start: { owe: 5000, rate: 21, each: 200 } },
				{ text: 'The <b>minimum payment</b> gets smaller as your balance does. That’s what makes it so slow. Pick a fixed amount, and keep paying it.' },
				{ list: ['Set up <b>automatic payment of the full balance</b>', 'If you can’t, stop using that card until it’s clear. New purchases get charged interest right away', 'Ask for a <b>low-rate card</b>. Many banks have one at about 13%', 'Points are worth about 1 or 2%. They never make up for 21%'] },
			], check: { ask: 'You owe $1,000, and pay $990 on time. What are you charged interest on?', choices: [['Usually everything you bought, from the day you bought it', true, 'The free days only count if you pay all of it.'], ['Only the $10', false, 'It seems fair. It’s not how most cards work.'], ['Nothing', false, 'It wasn’t paid in full.']] }, practice: ['card'], tool: 'debt' },
			{ id: 'plan', title: 'Getting out of debt', about: 'Two good orders, and which costs less', parts: [
				{ text: 'Pay the <b>minimum on everything</b>. Then put every spare dollar on <b>one</b>. When it’s gone, roll its whole payment onto the next.' },
				{ list: ['<b>Highest rate first</b> costs the least. Some call it the avalanche', '<b>Smallest first</b> gives you a win sooner. Some call it the snowball'] },
				{ explore: 'plan', start: { order: 'rate', spend: 750 } },
				{ text: 'The gap’s often smaller than you’d think. <b>The best one is the one you’ll finish.</b>' },
				{ text: 'You can also swap expensive debt for cheaper, with a bank loan or a 0% offer. It helps a lot if the card <b>stays empty</b> afterward. If it doesn’t, you’ll owe both.' },
			], check: { ask: 'You clear your first card. It was taking $250 a month. What now?', choices: [['Add the $250 to the next debt’s payment', true, 'You’re already used to living without it. Each one goes faster than the last.'], ['Enjoy the extra $250', false, 'Maybe one dinner. Then keep it rolling.'], ['Get a new card', false, 'Not yet.']] }, practice: ['plan'], tool: 'debts' },
			{ id: 'score', title: 'Your credit score', about: 'What’s in it, and what isn’t', parts: [
				{ text: 'It’s a number from <b>300 to 900</b> that guesses how likely you are to pay on time. Above about 660 is fine. Above 760, you’ll get the best rates.' },
				{ list: ['<b>Paying on time:</b> about a third of it', '<b>How much of your limits you’re using:</b> nearly another third. Under 30% is good', '<b>How long</b> you’ve had credit', '<b>New applications</b>, and the mix of what you have'] },
				{ text: '<b>Not in it:</b> your pay, your savings, your age, or whether you’ve looked at it yourself.' },
				{ list: ['Get your <b>free reports</b> from Equifax and TransUnion once a year. Look for accounts that aren’t yours', 'Fix mistakes yourself, for free. Anyone who wants $500 to “repair” your credit is selling you nothing', 'You <b>don’t</b> need to carry a balance to build credit. That’s a myth, and it costs 21%'] },
			], check: { ask: 'You’ve never borrowed a cent. What’s your score likely to be?', choices: [['Missing or thin: there’s nothing to go on', true, 'One card for one small bill, paid off by itself each month, starts to fix that.'], ['Perfect', false, 'They can’t tell careful from unknown.'], ['Terrible', false, 'It’s just empty.']] }, practice: ['score'] },
			{ id: 'car', title: 'Cars', about: 'Look at the price, not the payment', parts: [
				{ text: 'Salespeople ask what monthly payment you want. It’s a trap: <b>any</b> car fits your payment, if the loan’s long enough.' },
				{ explore: 'car', start: { price: 45000, rate: 7.5, long: 7 } },
				{ text: 'A new car loses something like a fifth of its value in the first year. On a long loan, you owe more than it’s worth for years. If you trade it in then, what you still owe gets added to the next one.' },
				{ list: ['Agree on the <b>price</b> first. Talk about payments after', 'Get a loan offer from your <b>bank or credit union</b> before you go', 'Two or three years old, with someone else’s first-year drop already paid, is often the sweet spot', 'Count <b>all of it</b>: insurance, fuel, tires, repairs. One 2026 estimate put the average at about $1,370 a month in all'] },
			], check: { ask: 'The payment’s too high, so the dealer drops it by $120 a month. What should you ask?', choices: [['How long is the loan now?', true, 'They’ve likely stretched it, and it costs you more in all.'], ['Where do I sign?', false, 'Not yet.'], ['Can I get it in blue?', false, 'Check the length first.']] }, practice: ['loan'], tool: 'debt' },
			{ id: 'stuck', title: 'When you can’t pay', about: 'Help that’s free, and help that isn’t', parts: [
				{ text: 'It happens to plenty of careful people. A job, a separation or an illness is enough. <b>The earlier you act, the more choices you have.</b>' },
				{ list: ['<b>Pay in this order:</b> a roof, heat, food, and getting to work. Then the rest', '<b>Call before you miss one.</b> Ask for a lower rate, a skipped payment, or a longer loan', '<b>Non-profit credit counselling</b> is free or cheap. They can often get interest cut'] },
				{ heading: 'If it’s past that' },
				{ list: [`<b>Consumer proposal:</b> you pay back part of what you owe over up to five years, with no more interest, and keep what you own. It’s for debts up to ${dollars(DEBTS)}, not counting your mortgage`, '<b>Bankruptcy:</b> most debts are wiped out, and you may lose some of what you own. A first one often ends after nine months'] },
				{ text: 'Only a <b>Licensed Insolvency Trustee</b> can do either one. The first talk is usually free, and stops you paying someone else to send you there. Once it’s filed, collectors have to stop calling.' },
			], check: { ask: 'An ad says “the government program to cut your debt by 80%”, and wants $1,500 to start. What is it?', choices: [['Likely a middleman for something you can get directly', true, 'Go straight to a Licensed Insolvency Trustee. There’s no secret program.'], ['A new law', false, 'It’s the consumer proposal, dressed up.'], ['Worth it for 80%', false, 'Nobody can promise the number. Your creditors vote on it.']] }, practice: ['stuck'] },
		] },
		{ title: 'Taxes, and the accounts that cut them', lessons: [
			{ id: 'tax', title: 'How tax brackets work', about: 'No, a raise won’t cost you money', parts: [
				{ text: `Canada taxes income in <b>slices</b>. In ${YEAR}, federal tax is 14% on the first ${dollars(TAX.federal[1][0])}, 20.5% on the next slice, and so on up. Saskatchewan adds 10.5%, 12.5% or 14.5% the same way.` },
				{ explore: 'tax', start: { income: 60000, more: 5000 } },
				{ list: ['Your <b>marginal rate</b> is the tax on your <b>next</b> dollar', 'Your <b>average rate</b> is all your tax over all your income. It’s always lower'] },
				{ text: 'Moving “into a higher bracket” only changes the tax on the part above the line. And the first bit of income isn’t taxed at all: about $16,900 federally, and $21,400 in Saskatchewan.' },
				{ text: 'Use your marginal rate when you’re deciding something: overtime, an RRSP deposit, or a side job.' },
			], check: { ask: 'Your coworker turns down overtime because “it’ll push me into the next bracket”. What are they missing?', choices: [['Only the overtime above the line is taxed at the higher rate', true, 'They’d still take home most of it.'], ['Nothing', false, 'It’s one of the most common mistakes about tax.'], ['Overtime isn’t taxed', false, 'It’s taxed like any other pay. Your employer may just take off extra that day.']] }, practice: ['tax'], tool: 'pay' },
			{ id: 'credits', title: 'Filing your taxes', about: 'Deductions, credits, and money you’d miss', parts: [
				{ list: ['A <b>deduction</b> comes off your income. It’s worth your marginal rate: RRSP and FHSA deposits, child care, some moving costs', 'A <b>credit</b> comes off your tax. Most are worth the same to everyone: tuition, medical bills, gifts to charity', 'A <b>refundable</b> credit gets paid to you even if you owe nothing'] },
				{ text: '<b>File every year, even with no income.</b> It’s how you get:' },
				{ list: [`The <b>Canada Groceries and Essentials Benefit</b>, which took over from the GST credit in July 2026: up to ${dollars(KIDS.grocery)} for a single person`, `The <b>Canada Child Benefit</b>: up to ${dollars(KIDS.young)} for each child under 6, and ${dollars(KIDS.older)} up to 17`, 'RRSP room, and most provincial help'] },
				{ heading: 'In Saskatchewan' },
				{ text: 'If you’ve graduated in the last few years, look up the <b>Graduate Retention Program</b>: up to $24,000 back over seven years, for a four-year degree.' },
				{ heading: 'When' },
				{ text: '<b>April 30</b> to file and pay. If you or your spouse has a business, you have until June 15 to file, but <b>tax is still due April 30</b>. The November 2026 budget proposed one date for everyone, <b>May 15</b>. It would start with 2027 taxes, so in spring 2028. It wasn’t law yet as of December 2026.' },
				{ text: 'Simple returns are free with several kinds of certified software, and at community tax clinics.' },
			], check: { ask: 'You can’t pay the tax you owe by April 30. What should you do?', choices: [['File on time anyway, then call the CRA about payments', true, 'Filing late adds a fine of 5% or more. Owing only adds interest.'], ['Wait until you have the money', false, 'The fine for filing late is on top of the interest.'], ['Leave out some income', false, 'They get a copy of your slips.']] }, practice: ['credits'] },
			{ id: 'tfsa', title: 'The TFSA', about: 'A bad name for a great account', parts: [
				{ text: 'It isn’t only a savings account. It’s a <b>box</b>. You can put cash, GICs, funds or shares in it, and <b>nothing inside is ever taxed</b>, even when you take it out.' },
				{ list: [`You get new room each year once you’re 18: <b>${dollars(ROOM.tfsa[YEAR])} in ${YEAR}</b>`, 'What you don’t use <b>carries forward</b> forever', 'What you take out comes back as room <b>the next January 1</b>', 'It doesn’t count as income, so it can’t cut your benefits'] },
				{ explore: 'room', start: { adult: 2012 } },
				{ heading: 'The two mistakes' },
				{ list: ['<b>Putting money back the same year</b> you took it out, without other room. It costs 1% a month', '<b>Leaving it in cash</b> for 20 years. If it’s for later, the point of the box is to let it grow'] },
				{ text: 'Your own number’s on the CRA’s website, but it can be months behind. Keep your own list as well.' },
			], check: { ask: 'You put $7,000 in a TFSA, and it grows to $11,000. You take out all of it. What room comes back next January?', choices: [['$11,000, plus the new year’s', true, 'You get back what you took out, growth and all.'], ['$7,000', false, 'It’s what came out, and not what went in.'], ['None', false, 'It always comes back, the next January.']] }, practice: ['room'], tool: 'room' },
			{ id: 'rrsp', title: 'The RRSP', about: 'Tax later, in place of tax now', parts: [
				{ text: 'Money you put in <b>comes off your income</b>. It grows with no tax. When you take it out, all of it counts as income, and you pay then.' },
				{ explore: 'refund', start: { income: 80000, put: 6000 } },
				{ list: [`Your room is <b>18% of last year’s pay</b>, up to ${dollars(ROOM.rrsp.most)} for ${YEAR}, less what a pension at work uses up`, `The last day to count for 2026 is <b>${ROOM.rrsp.last}</b>`, 'You can put money in now, and <b>save the deduction</b> for a year when you earn more', `At ${ROOM.rrsp.until}, it has to turn into a RRIF, which makes you take some out each year. Ottawa’s looking at dropping that switch`] },
				{ text: `<b>For a first home</b>, you can borrow up to ${dollars(ROOM.rrsp.home)} from it, and pay yourself back over 15 years.` },
				{ text: 'Take it out early for anything else, and the bank holds back 10 to 30% for tax right away. You may owe more in spring, and <b>the room’s gone for good</b>.' },
			], check: { ask: 'You put $5,000 in an RRSP, and get $1,650 back. What do you do with the $1,650 to come out ahead?', choices: [['Save it too', true, 'It’s tax you’ll owe later, handed to you early. Spend it, and the RRSP looks much worse.'], ['Take a trip', false, 'It’s fun. But it’s the part that makes the RRSP work.'], ['Give it back', false, 'It’s yours. It’s just not a bonus.']] }, practice: ['refund'], tool: 'shelter' },
			{ id: 'which', title: 'TFSA or RRSP?', about: 'It comes down to two tax rates', parts: [
				{ text: 'One takes the tax now. The other takes it later. So ask: <b>will my rate be higher now, or then?</b>' },
				{ explore: 'which', start: { now: 33, later: 25 } },
				{ list: ['<b>Earning under about $60,000,</b> or expecting to earn much more: usually the TFSA', '<b>Earning a lot now,</b> and expecting less later: usually the RRSP, with the refund saved too', '<b>Low income when you’re old:</b> the TFSA. RRSP money can cut the Guaranteed Income Supplement', '<b>Might need it soon:</b> the TFSA', '<b>Buying a first home:</b> neither, at first. See the next one'] },
				{ text: 'If your employer matches an RRSP, that beats all of this. And if you can’t decide, either one is far better than neither.' },
			], check: { ask: 'You’re in the best-paid year of your life, and next year you’ll earn much less. What’s a good use of this year?', choices: [['A big RRSP deposit', true, 'You save tax at this year’s high rate, and can even take some out in a low year.'], ['Wait until next year', false, 'The deduction would be worth less then.'], ['Only the TFSA', false, 'It’s good. It just does nothing about this year’s tax.']] }, practice: ['which'], tool: 'shelter' },
			{ id: 'fhsa', title: 'The first home account', about: 'The best of both, if you qualify', parts: [
				{ text: 'The <b>FHSA</b> gives you a deduction going in, like an RRSP, <b>and</b> no tax coming out, like a TFSA, if it’s for a first home.' },
				{ list: [`<b>${dollars(ROOM.fhsa.year)} a year</b>, and ${dollars(ROOM.fhsa.life)} for life`, `Room <b>only starts when you open one</b>. You can carry forward up to ${dollars(ROOM.fhsa.year)}`, 'It has to be in by <b>December 31</b> to count for the year', `You have ${ROOM.fhsa.years} years to use it. If you never buy, move it to your RRSP with no tax`] },
				{ text: '“First” is looser than it sounds. You qualify if you haven’t lived in a home that you or your spouse owned, <b>this year or in the four before it</b>.' },
				{ text: 'You can use it <b>together with</b> the RRSP’s Home Buyers’ Plan. For a couple buying together, that’s two of each.' },
			], check: { ask: 'You might buy in five years, and have nothing to put in right now. Is it worth opening one?', choices: [['Yes: it starts your room building', true, 'Open it with nothing in it this year, and you could put in $16,000 next year.'], ['No, wait until you have money', false, 'Then the room only starts then.'], ['No, you’d have to buy', false, 'You don’t. It can move to your RRSP.']] }, practice: ['fhsa'], tool: 'shelter' },
			{ id: 'kids', title: 'Saving for a child', about: 'Free money, if you know to ask', parts: [
				{ text: `Put money in an <b>RESP</b>, and Ottawa adds <b>20%</b>: up to $${ROOM.resp.year} a year on your first ${dollars(ROOM.resp.first)}, and ${dollars(ROOM.resp.life)} for each child in all.` },
				{ explore: 'kids', start: { put: 200, from: 0, rate: 5 } },
				{ list: ['Missed some years? You can <b>catch up one at a time</b>, so $5,000 can earn $1,000 of grant', 'It’s for <b>trades, college and university</b>', 'If they don’t go, you get your own money back, and the grants go back to Ottawa', '<b>Low income?</b> The Canada Learning Bond adds up to $2,000, even if you put in nothing', 'If a child has a <b>disability</b>, look into an RDSP. Its grants can be up to three times what goes in'] },
				{ text: 'Skip any plan with big sign-up fees, or where you must pay every month or lose out. A bank, credit union or online broker can open one for free.' },
			], check: { ask: 'You can only manage $50 a month. Is an RESP worth it?', choices: [['Yes: you’d get $120 a year on top', true, 'Nothing else gives you a sure 20%.'], ['No, you need $2,500 a year', false, 'That’s only what gets the most grant.'], ['No, it’s only for university', false, 'It covers trades and college as well.']] }, practice: ['kids'] },
		] },
		{ title: 'Investing, the basics', lessons: [
			{ id: 'invest', title: 'Shares, bonds and cash', about: 'Three things, and what each is for', parts: [
				{ list: [`<b>Cash and GICs:</b> safe, and barely ahead of inflation. Planners expect about ${RATES.short}% a year`, `<b>Bonds:</b> loans to governments and companies. A bit more, and a bit bumpier: about ${RATES.bonds}%`, `<b>Shares:</b> pieces of companies. The most growth, and the biggest drops: about ${RATES.shares}%`] },
				{ text: `Those are FP Canada’s 2026 guidelines for the long run, before fees, with inflation at ${RATES.inflation}%. They’re an assumption, and not a promise.` },
				{ text: 'So match the money to <b>when you’ll need it</b>:' },
				{ list: ['<b>Under two years:</b> cash', '<b>Two to five:</b> cash, GICs, some bonds', '<b>More than five or ten:</b> shares start to make sense, if you can watch them fall and leave them alone'] },
			], check: { ask: 'Your cousin says his crypto coin is “basically a savings account that pays 12%”. What’s the best answer?', choices: [['Nothing that pays that much is like a savings account', true, 'A high promised return means high risk, or a lie. Usually it’s one that he hasn’t noticed.'], ['Ask how to sign up', false, 'Ask who guarantees it first. Nobody does.'], ['Put in just the emergency fund', false, 'That’s the last money to risk.']] }, practice: ['invest'] },
			{ id: 'risk', title: 'How much can you stand?', about: 'Be honest about the bad years', parts: [
				{ text: 'Shares have dropped by <b>a third or more</b> several times in living memory. In 2008 and 2009, Canada’s market fell by about half. In early 2020, it lost over a third in about a month. It came back both times. It took months in one case, and years in the other.' },
				{ explore: 'risk', start: { share: 70, fall: 35, have: 100000 } },
				{ text: 'People lose the most by <b>selling at the bottom</b>, and buying back after it’s gone up. So the best mix is the one you’d really hold on to.' },
				{ list: ['Hold <b>fewer shares</b> if a drop would make you sell', 'Hold <b>more</b> if you won’t need it for decades', 'Don’t look every day. Once a quarter is plenty'] },
			], check: { ask: 'Your savings fall 25% in two months. You’ll need them in 20 years. What’s usually the best thing to do?', choices: [['Nothing, or keep adding', true, 'It’s the hardest thing, and it’s usually right. What you add now buys more.'], ['Sell, and wait until it’s safe', false, 'By the time it feels safe, it’s usually gone back up.'], ['Bet it all on whatever dropped most', false, 'Some of those never come back.']] }, practice: ['drop'] },
			{ id: 'fees', title: 'What fees do', about: 'The one thing you can control', parts: [
				{ text: 'Every fund takes a cut each year, called the <b>MER</b>. You never get a bill. It comes out of the fund a little each day, in good years and bad.' },
				{ explore: 'fees', start: { each: 500, high: 2, long: 30 } },
				{ text: `At the end of 2025, index funds in Canada cost about <b>${RATES.fees.index}%</b> on average, and funds where someone picks the shares about <b>${RATES.fees.active}%</b>. Ones sold through a branch, with advice built in, are often about 2%.` },
				{ text: 'You can’t control the market. You can control this. <b>Ask: “What do I pay each year, in dollars, for all of it?”</b> They have to be able to tell you.' },
			], check: { ask: 'A 2% fee doesn’t sound like much. If your fund makes 6% before fees, how much of your growth is it?', choices: [['A third', true, '2 out of 6. And it’s more than that after inflation.'], ['2%', false, 'It’s 2% of everything you have, each year, and not of the growth.'], ['Almost none', false, 'It’s 2 of the 6.']] }, practice: ['fees'], tool: 'fees' },
			{ id: 'spread', title: 'Spreading it out', about: 'Owning everything, and picking nothing', parts: [
				{ text: 'Nobody knows which company will do well. So own <b>all of them</b>. An <b>index fund</b> holds a whole market, and an <b>ETF</b> is a common way to buy one.' },
				{ text: 'Most funds that try to beat the market end up behind it over 10 or 20 years, after their fees. It’s not that the managers aren’t smart. They’re trading against each other.' },
				{ heading: 'Don’t bet twice on the same thing' },
				{ text: 'If you work in mining or oil, your <b>pay</b> already rides on it. Your house may too, if the whole town does. Try to have your savings depend on something else.' },
				{ heading: 'What a simple start looks like' },
				{ list: ['One fund that holds shares from around the world, and bonds too if you want it calmer', 'Money added <b>by itself</b> every payday', 'Left alone, for years'] },
				{ text: 'Some people pick their own shares for fun. Keep that to money you could lose. How markets and trading work is in the <a href="/guides/markets/">Stocks, Trading and Markets Guide</a>.' },
			], check: { ask: 'You own eight different funds, all full of big American companies. How spread out are you?', choices: [['Not very', true, 'They likely hold many of the same names.'], ['Very. That’s eight funds', false, 'Look inside them.'], ['Too spread out', false, 'You have a lot of funds, and not much variety.']] }, practice: ['spread'] },
			{ id: 'gains', title: 'Tax on what you make', about: 'Which kinds of growth cost less', parts: [
				{ text: 'Inside a TFSA, RRSP or FHSA, none of this matters. In an <b>ordinary account</b>, it does:' },
				{ list: ['<b>Interest:</b> all of it’s taxed, every year', '<b>Capital gains:</b> half is taxed, and only when you sell', '<b>Dividends</b> from big Canadian companies: they get a credit, so most people pay less than on interest', '<b>Foreign dividends:</b> taxed like interest'] },
				{ explore: 'gains', start: { income: 80000, made: 5000 } },
				{ text: 'Sell your <b>main home</b> for more than you paid, and there’s usually no tax at all. You do have to report it. A cottage or a rental is taxed.' },
				{ text: 'If you sell something at a <b>loss</b>, it can cancel out gains, for the last three years or any year ahead.' },
			], check: { ask: 'Your TFSA’s full. You have a GIC and a share fund, and one has to go in an ordinary account. Which is often better to have outside?', choices: [['The share fund', true, 'Its growth is taxed at half, and only when you sell. The GIC’s interest is taxed in full, every year.'], ['The GIC', false, 'It’s taxed the hardest of all.'], ['It makes no difference', false, 'It can be hundreds of dollars a year.']] }, practice: ['gains'] },
			{ id: 'advice', title: 'Who’s giving you advice?', about: 'Ask how they get paid', parts: [
				{ text: 'Many people in Canada who give advice about investing are paid to <b>sell</b> something. They may still be helpful and kind. Just know which it is.' },
				{ list: ['<b>At a branch:</b> no bill, and mostly the bank’s own funds. You pay through the MER', '<b>An adviser who runs it for you:</b> often about 1% a year of what you have', '<b>A robo-adviser:</b> a website that does it, for about half a percent', '<b>A planner by the hour or project:</b> nothing to sell you. Often $150 to $300 an hour', '<b>Yourself</b>, through an online broker: cheapest, if you’ll leave it alone'] },
				{ heading: 'Four questions' },
				{ list: ['How do you get paid, and how much is it, in dollars?', 'Do you have to put my interests first, by law?', 'What are you <b>not</b> able to offer me?', 'What licence do you have? Look for <b>CFP</b> for planning, and check them at <b>aretheyregistered.ca</b>'] },
			], check: { ask: 'An adviser says there’s no fee. What’s the likeliest truth?', choices: [['You pay through the products', true, 'Nobody works for free. Ask what the fund pays them.'], ['They’re volunteers', false, 'They have rent to pay.'], ['The government pays them', false, 'It doesn’t.']] }, practice: ['advice'], tool: 'fees' },
		] },
		{ title: 'A place to live', lessons: [
			{ id: 'rent', title: 'Rent or buy?', about: 'Compare what you’d never get back', parts: [
				{ text: '“Renting is throwing money away.” But owners throw money away too: <b>interest, property tax, insurance and repairs</b>. Only what comes off the mortgage is yours.' },
				{ explore: 'rent', start: { price: 340000, month: 1900, up: 2.5, long: 7 } },
				{ text: 'Move the years. It costs so much to buy and to sell that <b>short stays rarely pay</b>. Then move how fast homes go up. Everything hangs on it, and nobody knows it.' },
				{ list: ['<b>Owning</b> makes you save, holds your payment steadier, and lets you paint the walls', '<b>Renting</b> lets you move for work, and someone else fixes the furnace'] },
				{ text: 'If your work moves you around, that last one can be worth more than any of the numbers.' },
			], check: { ask: 'Which part of a $1,900 mortgage payment is like rent: gone for good?', choices: [['The interest', true, 'In the early years, that’s most of it.'], ['All of it', false, 'Some comes off what you owe, and that’s yours.'], ['None of it', false, 'Interest’s the bank’s, and not yours.']] }, practice: ['rent'] },
			{ id: 'afford', title: 'How much house?', about: 'What a bank allows, and what’s comfortable', parts: [
				{ text: `A lender adds up two things, out of your pay <b>before</b> tax. Housing can take about <b>${percent(HOME.housing)}</b>, and all your debts together <b>${percent(HOME.debts)}</b>. Then it checks that you could still pay if your rate were <b>2% higher</b>. That’s the <b>stress test</b>.` },
				{ explore: 'afford', start: { income: 90000, down: 40000, owing: 400, rate: 4.75 } },
				{ text: 'Move the other debts up, and watch the house shrink. A truck payment can cost you a bedroom.' },
				{ text: '<b>It’s a ceiling, and not a goal.</b> The bank doesn’t know about daycare, hockey, or your plan to work less. Try living on the new payment for three months, and save the difference.' },
				{ text: 'Keep some cash after you buy. The first year always wants something: a snow blower, a fence, or a water heater.' },
			], check: { ask: 'The bank approves you for $420,000. You feel comfortable with a payment that fits $330,000. What should you look at?', choices: [['Houses around $330,000', true, 'You know your life. The bank only knows your pay stub.'], ['Houses at $420,000', false, 'You’d have no slack when something breaks.'], ['A little over $420,000, and bargain', false, 'That’s how people end up with a house and no money.']] }, practice: ['afford'], tool: 'home' },
			{ id: 'down', title: 'Down payments and closing', about: 'The cash you need on the day', parts: [
				{ list: [`<b>At least 5%</b> of the first ${dollars(HOME.first)}, and 10% of the rest, up to ${dollars(HOME.limit)}. Above that, 20%`, 'Under <b>20%</b>, you have to buy <b>mortgage insurance</b>. It protects the bank, not you, and costs 2.8 to 4% of the loan'] },
				{ explore: 'down', start: { price: 340000, share: 5 } },
				{ text: 'The insurance goes on the mortgage. In Saskatchewan, the <b>6% PST on it doesn’t</b>: it’s due in cash. Saskatchewan has no land transfer tax, but ISC charges <b>0.4%</b> to put the title in your name.' },
				{ heading: 'Help for a first home' },
				{ list: ['The <b>FHSA</b>, and up to $60,000 from an RRSP', `A federal tax credit worth <b>${dollars(HOME.credit)}</b>, and Saskatchewan’s, worth up to <b>${dollars(HOME.local)}</b>`, 'On a <b>newly built</b> home: a rebate of some PST, and for first-time buyers, of GST'] },
				{ text: 'Always get an <b>inspection</b>. $500 or so is cheap next to a bad foundation, and Regina’s clay moves a lot of them.' },
			], check: { ask: 'Who does mortgage insurance pay if you lose your job and can’t keep up?', choices: [['The bank', true, 'You pay for it, and it covers them. You could still lose the house, and owe the insurer.'], ['You', false, 'That’s disability or job-loss insurance. It’s separate.'], ['Your family', false, 'That’s life insurance.']] }, practice: ['down'], tool: 'home' },
			{ id: 'mortgage', title: 'How a mortgage works', about: 'Terms, rates, and getting out early', parts: [
				{ text: 'Two lengths get mixed up. The <b>amortization</b> is how long until it’s paid off: 25 years, or 30 for first-time buyers and new homes. The <b>term</b> is how long your rate lasts: often five. Then you renew, at whatever rates are.' },
				{ explore: 'mortgage', start: { owe: 320000, rate: 4.75, long: 25, extra: 0 } },
				{ list: ['<b>Fixed rate:</b> it doesn’t change until the term’s up. You sleep better', '<b>Variable rate:</b> moves with prime. It’s often been cheaper over time, and hurt badly in 2022 and 2023', '<b>Open or closed:</b> nearly all are closed. You can usually pay 10 to 20% extra a year, and no more'] },
				{ text: '<b>Before you sign, ask how the penalty works.</b> Leaving a fixed one early, to sell or move, can cost many thousands. Ask too if you can take it with you.' },
				{ text: 'When you renew, the first offer isn’t the best one. Start shopping <b>four months</b> ahead. At renewal you can switch for free.' },
			], check: { ask: 'You add $200 a month to a $320,000 mortgage at 4.75%. What’s the main thing you gain?', choices: [['Years off the end, and tens of thousands in interest', true, 'Every extra dollar comes straight off what you owe.'], ['A lower payment next month', false, 'The payment stays the same. The end comes sooner.'], ['A better credit score', false, 'It hardly matters for that.']] }, practice: ['mortgage'], tool: 'mortgage' },
		] },
		{ title: 'When life happens', lessons: [
			{ id: 'insure', title: 'What to insure', about: 'Big things you couldn’t replace', parts: [
				{ text: 'Insurance is for what would <b>ruin</b> you, and not for what would annoy you. On average you pay in more than you get back. You’re buying sleep.' },
				{ explore: 'insure', start: { kind: 'disability' } },
				{ list: ['<b>Raise the deductible</b> if you have an emergency fund. It cuts the price every year', '<b>Skip</b> extended warranties, phone plans, and balance insurance on cards', '<b>Tell the truth</b> on the form. A small lie can cancel the whole thing when you need it', '<b>Shop around</b> every couple of years. Being loyal rarely pays'] },
			], check: { ask: 'You have $200 a month for insurance, a spouse, two kids and a mortgage. What comes first?', choices: [['Term life and disability', true, 'Those are what would sink the family.'], ['A warranty on the appliances', false, 'You could replace a fridge.'], ['Whole life, as an investment', false, 'It’s many times the price for the same cover, so people end up with too little.']] }, practice: ['insure'] },
			{ id: 'job', title: 'Leaving a job', about: 'What to sort out before your last day', parts: [
				{ heading: 'Before you give notice' },
				{ list: ['<b>Pension:</b> are you vested? What are your choices, and by when? Some can’t be undone', '<b>Benefits:</b> when do they stop? Fill prescriptions, and see the dentist and the eye doctor first', '<b>Your own health plan:</b> many insurers skip the health questions if you apply within 60 or 90 days', '<b>Money you’re owed:</b> vacation, banked time, expenses, a bonus that needs you there on a certain day', '<b>Your contract:</b> limits on where you can work next, or what you can say'] },
				{ heading: 'The pension money' },
				{ text: 'You can usually leave it there, move it to your next plan, or move it to a <b>locked-in account (LIRA)</b>. With a plan that <b>promises</b> you an amount for life, think hard before you give that up. For plans under Saskatchewan law, you can generally get at locked-in money from <b>55</b>.' },
				{ heading: 'EI' },
				{ list: [`It pays <b>${percent(WORK.share)}</b> of your pay, up to <b>$${WORK.week} a week</b> in ${YEAR}, for ${WORK.weeks} weeks`, `You need ${WORK.hours} hours of work in the last year, depending on where you live`, '<b>If you quit without a good reason</b>, by EI’s rules, you usually get nothing', `For claims that start by ${WORK.until}, there’s no waiting week, and severance doesn’t hold it up`] },
				{ text: 'If you’re <b>let go</b>, don’t sign on the day. A lawyer’s hour often pays for itself. And if you’re going out on your own, the <a href="/guides/small-business/">Small Business Guide</a> picks up from here.' },
			], check: { ask: 'You’re leaving for a new job in a month. What has a clock on it that people miss?', choices: [['Keeping health cover with no questions asked', true, 'After 60 or 90 days, you may be turned down for what you already have.'], ['Your TFSA', false, 'It doesn’t know where you work.'], ['CPP', false, 'It follows you from job to job.']] }, practice: ['job'] },
			{ id: 'pension', title: 'CPP and OAS', about: 'What you’ll get, and when to start', parts: [
				{ list: [`<b>CPP</b> comes from what you paid in at work. In 2026, the most for someone starting at 65 was about ${dollars(PENSION.cpp.most)} a month. The average was about <b>$${PENSION.cpp.usual}</b>`, `<b>OAS</b> comes from living in Canada. After ${PENSION.oas.years} years here as an adult, it’s about $${PENSION.oas.most} a month in early ${YEAR}. You need at least ${PENSION.oas.least}`, '<b>GIS</b> is extra for people with little else'] },
				{ explore: 'cpp', start: { full: 900, age: 65, until: 85 } },
				{ list: ['Start CPP at <b>60</b>, and it’s 36% less for life. Wait until <b>70</b>, and it’s 42% more', 'OAS starts at 65. Waiting until 70 adds 36%', `If your income’s over <b>${dollars(PENSION.oas.back)}</b> in ${YEAR}, you pay back some OAS: 15¢ of each dollar above that`] },
				{ text: 'Waiting suits you if you’re healthy and have other money. Starting early makes sense if you need it, or don’t expect a long life. <b>Your own estimate’s on My Service Canada Account.</b>' },
			], check: { ask: 'Why do planners often call waiting for CPP “insurance”?', choices: [['It pays the most if you live a very long time', true, 'That’s when savings run out, and a bigger cheque for life matters most.'], ['It pays out if you die', false, 'It’s the other way around: that’s when waiting costs you.'], ['You have to buy it', false, 'You’ve already paid in.']] }, practice: ['cpp'], tool: 'cpp' },
			{ id: 'enough', title: 'How much is enough?', about: 'A rough target, and its limits', parts: [
				{ text: 'Start with <b>what you’d spend</b>, and not what you earn. Work costs stop. So does saving, and with luck the mortgage. Take off your pensions. Savings have to cover the rest.' },
				{ explore: 'last', start: { have: 600000, spend: 25000, rate: 3 } },
				{ text: 'The best-known rule: have about <b>25 times</b> what you’ll take out in the first year. That’s the same as taking out <b>4%</b>. It was worked out from American history, for about 30 years. If you retire at 50, use less.' },
				{ list: ['A bad market in the <b>first few years</b> does the most harm. Keep a few years of spending somewhere calm', 'Being able to <b>spend less</b> in a bad year helps more than any formula', 'Even a little part-time work changes the sums a lot'] },
				{ text: 'If this looks impossible: CPP and OAS together already replace much of a modest income. Every bit past that is yours.' },
			], check: { ask: 'You’ll spend $45,000 a year, and pensions will bring in $25,000. About how much in savings is the rule of thumb?', choices: [['$500,000', true, 'Savings have to cover $20,000 a year. Times 25.'], ['$1,125,000', false, 'You’ve forgotten the pensions.'], ['$1 million, like everyone says', false, 'It depends on what you spend, and what else you have.']] }, practice: ['enough'], tool: 'last' },
			{ id: 'together', title: 'Money with someone else', about: 'Couples, co-signing, and splitting up', parts: [
				{ text: 'There’s no one right way to share. There’s only one wrong way: <b>never talking about it</b>.' },
				{ explore: 'together', start: { one: 5500, two: 3000, bills: 4000 } },
				{ heading: 'In Saskatchewan' },
				{ list: ['After <b>two years</b> living together, the law treats you much like a married couple if you split up. What you each gained is generally shared', 'The <b>family home</b> gets special treatment, even if one of you owned it first', 'You can agree on something else, in writing, with <b>a lawyer each</b>'] },
				{ heading: 'Co-signing' },
				{ text: 'If you co-sign a loan, you owe <b>all of it</b> when the other person doesn’t pay. Only do it if you could pay it yourself, and still have them at Christmas.' },
				{ text: 'And if someone <b>controls</b> your money, takes your pay, or makes you ask for groceries, that’s a kind of abuse. In Saskatchewan, 211 can point you to help, by phone or text.' },
			], check: { ask: 'You’ve lived together for four years in the house you bought before you met. You split up. Is the house simply yours?', choices: [['Not simply. The law may give your partner a share', true, 'The family home is treated differently from other things. Talk to a lawyer early.'], ['Yes, it’s in your name', false, 'After two years together, that doesn’t settle it.'], ['No, you lose it', false, 'It’s usually about its value, and not who gets the keys.']] }, practice: ['together'] },
			{ id: 'will', title: 'Wills, and who decides', about: 'It’s for the people you leave', parts: [
				{ text: 'If you die without a will, the <b>law</b> picks who gets what. It may not be who you’d pick.' },
				{ explore: 'will', start: { worth: 500000, spouse: 'yes', kids: 'more' } },
				{ heading: 'Three papers' },
				{ list: ['<b>A will:</b> who gets what, who looks after your kids, and who carries it out', '<b>A power of attorney:</b> who can pay your bills if you can’t. It ends when you die', '<b>A health care directive:</b> who speaks for you, and what you’d want'] },
				{ heading: 'And one thing people forget' },
				{ text: 'The <b>name on your RRSP, TFSA, pension and life insurance</b> goes ahead of your will. If it’s still your ex, your ex very likely gets it. Check them all once a year.' },
				{ text: `Probate, a court’s okay on the will, costs <b>$${PROBATE} for each $1,000</b> here. A lawyer’s will is often a few hundred dollars. A handwritten one can count too, if it’s all in your writing and signed, but unclear ones start fights.` },
			], check: { ask: 'You’re 30, with a partner and a baby. Why bother with a will now?', choices: [['To say who’d raise the baby, and look after the money', true, 'Without one, a court and the province have to work it out.'], ['You don’t need one until you’re old', false, 'It’s most needed when children are small.'], ['To save tax', false, 'It can help a little. It isn’t the reason.']] }, practice: ['will'] },
			{ id: 'scams', title: 'Scams', about: 'They rush you, and ask for quiet', parts: [
				{ text: `Canadians reported losing <b>$${FRAUD.lost} million</b> to fraud in 2025. Half of it was fake investments. Fewer than one in ten people report it, so the real number’s far bigger. <b>Smart people get caught.</b>` },
				{ heading: 'What they have in common' },
				{ list: ['It’s <b>urgent</b>', 'It’s a <b>secret</b>: don’t tell your family, or the bank', 'You pay in a way that <b>can’t be undone</b>: e-transfer, wire, crypto, gift cards, or cash to a courier', 'It started with <b>them</b> reaching you'] },
				{ heading: 'So have a rule' },
				{ list: ['<b>Hang up, and call back</b> on a number you find yourself', '<b>Tell one person</b> before you send money', 'Never let anyone <b>control your screen</b>, or read them a code', 'Pick a <b>family code word</b>. A voice can be copied from a few seconds of video'] },
				{ heading: 'If it’s happened' },
				{ text: `Call your <b>bank</b> right now, then the police, then the Canadian Anti-Fraud Centre at <b>${FRAUD.phone}</b>. Change your passwords. Watch out for people offering to get it back for a fee: it’s often the same ones.` },
			], check: { ask: 'The caller knows your name, your address, and the last four digits of your card. Does that prove it’s the bank?', choices: [['No', true, 'All of that gets stolen and sold. Hang up, and call the number on your card.'], ['Yes', false, 'It’s how they get you to trust them.'], ['Yes, if they’re polite', false, 'They’re very polite.']] }, practice: ['scams'] },
			{ id: 'year', title: 'A year of money', about: 'Eight dates, and one good afternoon', parts: [
				{ list: Rules.DATES.map(([month, day, what]) => `<b>${['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'][month - 1]} ${day}:</b> ${what}`) },
				{ heading: 'One afternoon a year' },
				{ list: ['Work out your <b>net worth</b>', 'Get your <b>credit reports</b>', 'Check the <b>names</b> on your accounts and insurance', 'Call about your <b>phone, internet and insurance</b>', 'Raise your automatic savings by <b>a little</b>, even $25'] },
				{ text: 'That’s most of it. Spend less than you make, stay out of expensive debt, let time do the work, and don’t let anyone rush you.' },
			], check: { ask: 'You have an hour a year for this. What’s the best use of it?', choices: [['Raise the savings that happen by themselves', true, 'It works all year with no more effort.'], ['Read about the stock market', false, 'It’s interesting. It won’t change much.'], ['Sort receipts from last year', false, 'It’s already spent.']] }, practice: ['year'] },
		] },
	];
	const LIST = PARTS.flatMap(({ lessons }) => lessons);
	return { PARTS, LIST, find: id => LIST.find(lesson => lesson.id === id) };
})();
