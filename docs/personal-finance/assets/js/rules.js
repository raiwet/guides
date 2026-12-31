// Every limit, rate and date, with the year it's for, and the words. Nothing here touches the page. To bring the guide up to
// date, change them here, and income tax, CPP and EI in the money guides' shared taxes.js. about/personal-finance.md says what
// to check, and when.
//   ROOM       TFSA limits by year, and the RRSP, FHSA and RESP
//   HOME       down payments, mortgage insurance, the stress test, and fees
//   WORK       EI
//   PENSION    CPP and OAS
//   RATES      interest rates, and what planners assume that investments earn
//   SAFE       what's guaranteed if a bank fails
//   LEAVE      EI for a new baby, illness and caring for someone, and what high earners pay back
//   RRIF       the least that has to come out each year, from age 71, in %. Before that, it's 1 ÷ (90 − your age)
//   RENTING    Saskatchewan's rules on deposits and rent increases
//   PLATES     what's on a basic Saskatchewan licence plate
//   ABLE       the RDSP, and the Canada Disability Benefit
//   CREDITS    what a gift to charity earns, and where medical bills start to count
//   LOANS      kinds of borrowing: { id, name, rate, note, watch }. rate is typical, for December 2026
//   COVERS     kinds of insurance
//   DATES      the year, as [month, day, what]
//   TERMS      { id, name, group, means, note }
const Rules = (function () {
	const { YEAR, CHECKED, TAX } = Taxes;
	const ROOM = {
		tfsa: { 2009: 5000, 2010: 5000, 2011: 5000, 2012: 5000, 2013: 5500, 2014: 5500, 2015: 10000, 2016: 5500, 2017: 5500, 2018: 5500, 2019: 6000, 2020: 6000, 2021: 6000, 2022: 6000, 2023: 6500, 2024: 7000, 2025: 7000, 2026: 7000, 2027: 7500 },
		rrsp: { share: 0.18, most: 35390, spare: 2000, home: 60000, until: 71, last: 'March 1, 2027' }, fhsa: { year: 8000, life: 40000, years: 15 }, resp: { grant: 0.2, first: 2500, year: 500, life: 7200, most: 50000 }, over: 0.01,
	};
	const HOME = { first: 500000, limit: 1500000, low: 0.05, next: 0.1, plain: 0.2, premium: [[0.8, 0], [0.85, 0.028], [0.9, 0.031], [0.95, 0.04]], longer: 0.002, pst: 0.06, title: 0.004, housing: 0.39, debts: 0.44, floor: 0.0525, extra: 0.02, credit: 1400, local: 1575 };
	const WORK = { share: 0.55, week: 749, hours: '420 to 700', weeks: '14 to 45', until: 'October 9, 2027' };
	const PENSION = { cpp: { most: 1508, usual: 858, early: 0.006, late: 0.007 }, oas: { most: 766, late: 0.006, back: 97801, years: 40, least: 10 } };
	const RATES = { bank: 2.75, prime: 4.95, shares: 6.3, bonds: 3.2, short: 2.4, inflation: 2.1, fees: { index: 0.29, active: 1.28 } };
	const SAFE = { cdic: 100000, broker: 1000000, nsf: 10 }, QUICK = { each: 14, days: 62, legal: 0.35 };
	const KIDS = { young: 8157, older: 6883, grocery: 679 }, FRAUD = { lost: 704, invest: 351, phone: '1-888-495-8501' }, PROBATE = 7, SPOUSE = 200000, DEBTS = 250000;
	const LEAVE = { extended: 0.33, low: 449, mother: 15, one: 35, both: 40, longOne: 61, longBoth: 69, sick: 26, back: 88500, share: 0.3 };
	const RRIF = { 71: 5.28, 72: 5.4, 73: 5.53, 74: 5.67, 75: 5.82, 76: 5.98, 77: 6.17, 78: 6.36, 79: 6.58, 80: 6.82, 81: 7.08, 82: 7.38, 83: 7.71, 84: 8.08, 85: 8.51, 86: 8.99, 87: 9.55, 88: 10.21, 89: 10.99, 90: 11.92, 91: 13.06, 92: 14.49, 93: 16.34, 94: 18.79, 95: 20 };
	const RENTING = { deposit: 1, first: 0.5, back: 7, plain: { notice: 12, start: 18, every: 12 }, member: { notice: 6, start: 12, every: 6 } }, PLATES = { others: 200000, first: 700 };
	const ABLE = { grant: 3500, life: 70000, bond: 1000, bonds: 20000, month: 204.2 }, CREDITS = { small: 200, federal: [0.14, 0.29], local: [0.105, 0.145], medical: 2891 }, NOTICE = [[10, 8], [5, 6], [3, 4], [1, 2], [0.25, 1]];

	const LOANS = [
		{ id: 'mortgage', name: 'Mortgage', rate: 4.8, note: 'The house backs it, so it’s cheap', watch: 'It’s long. Small differences in the rate add up to a lot' },
		{ id: 'line', name: 'Line of credit on a home', rate: 5.45, note: 'Often prime plus half a percent. You borrow only what you need', watch: 'The rate moves, and you can pay only interest for years and still owe all of it' },
		{ id: 'student', name: 'Federal student loan', rate: 0, note: 'The federal part has had no interest since 2023', watch: 'The provincial part can be different, and a bank’s student line of credit isn’t the same thing' },
		{ id: 'car', name: 'Car loan', rate: 7.5, note: 'The car backs it', watch: 'Over seven or eight years, you can owe more than the car’s worth' },
		{ id: 'personal', name: 'Bank loan', rate: 11, note: 'Nothing backs it but your promise', watch: 'A payment that looks small may just be a long loan' },
		{ id: 'card', name: 'Credit card', rate: 20.99, note: 'Free if you pay it all by the due date', watch: 'If you don’t, interest runs from the day you bought each thing' },
		{ id: 'cash', name: 'Cash from a credit card', rate: 22.99, note: 'Interest starts that day, and there’s a fee', watch: 'There’s no free time at all' },
		{ id: 'high', name: 'High-interest lender', rate: 34.99, note: 'For people a bank turned down', watch: '35% is the most that’s legal. Insurance and fees get added on' },
		{ id: 'payday', name: 'Payday loan', rate: 365, note: '$14 for each $100, for about two weeks', watch: 'It’s due all at once, from your next pay. That’s how a second one starts' },
	];
	const COVERS = [
		{ id: 'life', name: 'Life', pays: 'A lump sum to people who depend on you, if you die', who: 'Anyone whose family needs their pay. Without that, often nobody', note: 'Term insurance covers a set number of years, and costs a fraction of the kind that lasts for life' },
		{ id: 'disability', name: 'Disability', pays: 'Part of your pay, if you’re too sick or hurt to work', who: 'Nearly everyone who lives on their pay', note: 'You’re more likely to need this than life insurance before you retire. Ask if it covers your own job, or only any job' },
		{ id: 'critical', name: 'Critical illness', pays: 'One lump sum if you’re told you have something on its list, such as cancer or a stroke', who: 'People with little sick pay or savings', note: 'Read the list. It pays for what’s on it, and nothing else' },
		{ id: 'health', name: 'Health and dental', pays: 'Dentists, prescriptions, glasses, and what the province doesn’t cover', who: 'People without a plan at work', note: 'When you leave a job, many insurers let you switch without health questions, if you apply in 60 or 90 days' },
		{ id: 'home', name: 'Home or tenant', pays: 'Your things, somewhere to stay after a fire, and lawsuits if someone’s hurt at your place', who: 'Everyone, renters too', note: 'A landlord’s policy doesn’t cover your things. Ask about sewer backup and overland flooding: they’re often extra' },
		{ id: 'car', name: 'Car', pays: 'Injuries and damage you cause, and your own car', who: 'Every driver. In Saskatchewan, plates come with basic cover from SGI', note: 'Basic plates cover little if you hurt someone in another province or the US. A package policy adds to it' },
		{ id: 'travel', name: 'Travel', pays: 'A hospital or a flight home, outside Canada', who: 'Anyone leaving the country, even for a day', note: 'Saskatchewan pays only a small part of a hospital bill in the US. Say everything on the health form, or it may not pay' },
	];
	const DATES = [
		[1, 1, `New TFSA room: $${ROOM.tfsa[YEAR].toLocaleString('en-CA')} for ${YEAR}. What you took out last year comes back too`], [2, 28, 'Your T4 should be here, or on the CRA’s website'], [3, 1, 'Last day for an RRSP to count against 2026 taxes'], [4, 30, 'File and pay 2026 taxes'],
		[6, 15, 'File, if you or your spouse has a business. Any tax was still due April 30'], [7, 1, 'Benefits change, based on the return you just filed'], [11, 1, 'Look over your benefits at work. Many plans let you change them once a year'], [12, 31, 'Last day for the FHSA, RESP grants, and gifts to charity to count for the year'],
	];

	const TERMS = [
		['Gross pay', 'Pay and budgets', 'What you earn before anything’s taken off', 'It’s the number in a job offer. You won’t see all of it.'],
		['Net pay', 'Pay and budgets', 'What lands in your account', 'Also called take-home pay. Build your budget on this one.'],
		['Deduction at source', 'Pay and budgets', 'Tax, CPP and EI that your employer takes off and sends in', 'If too much was taken, you get it back as a refund.'],
		['Fixed cost', 'Pay and budgets', 'A bill that’s about the same every month', 'Rent, insurance, phone. Cut one of these once, and it stays cut.'],
		['Sinking fund', 'Pay and budgets', 'Money put away a little at a time for a bill you know is coming', 'Winter tires aren’t an emergency. They come every few years.'],
		['Emergency fund', 'Pay and budgets', 'Cash you can get at quickly, for a lost job or a dead furnace', 'Usually three to six months of what you have to spend.'],
		['Net worth', 'Pay and budgets', 'Everything you own, less everything you owe', 'It can be below zero, and often is just after school.'],
		['Interest', 'Saving', 'The price of using someone else’s money', 'You pay it on a loan. The bank pays it to you on savings.'],
		['Compound interest', 'Saving', 'Interest that earns interest of its own', 'It works for you in savings, and against you on a card.'],
		['Inflation', 'Saving', 'Prices going up over time, so that a dollar buys less', 'The Bank of Canada aims for 2% a year.'],
		['Real return', 'Saving', 'What you earned after taking off inflation', 'A 3% account with 2% inflation is really earning about 1%.'],
		['GIC', 'Saving', 'A deposit locked in for a set time, at a set rate', 'Guaranteed investment certificate. You usually can’t get at it early.'],
		['High-interest savings account', 'Saving', 'A savings account that pays a decent rate, often at an online bank', 'Watch for a “special” rate that ends after a few months.'],
		['CDIC', 'Saving', 'The federal agency that pays you back if a bank fails', 'Up to $100,000 in each category, at each bank. It doesn’t cover shares or funds.'],
		['Principal', 'Borrowing', 'The amount you borrowed, not counting interest', 'Early on, less than half of a mortgage payment goes to it.'],
		['Annual percentage rate', 'Borrowing', 'The yearly cost of a loan with its fees counted in', 'APR for short. It’s the number to compare loans by.'],
		['Prime rate', 'Borrowing', 'The rate banks set other rates from', 'It moves with the Bank of Canada. “Prime plus 1” means one percent above it.'],
		['Secured loan', 'Borrowing', 'A loan backed by something the lender can take', 'A house or a car. It’s cheaper, because the lender’s risk is less.'],
		['Minimum payment', 'Borrowing', 'The least you can pay on a card without being late', 'It’s set so that you’ll be paying for a very long time.'],
		['Grace period', 'Borrowing', 'The days you have to pay for card purchases with no interest', 'At least 21. You lose it if you don’t pay the whole balance.'],
		['Credit score', 'Borrowing', 'A number from 300 to 900 that says how likely you are to pay on time', 'Lenders each see slightly different ones.'],
		['Utilization', 'Borrowing', 'How much of your credit limit you’re using', 'Under about 30% is good for your score.'],
		['Line of credit', 'Borrowing', 'A loan you can draw on, pay back, and draw on again', 'Handy, and easy to never finish paying.'],
		['Consumer proposal', 'Borrowing', 'A legal deal to pay back part of what you owe, over up to five years', 'Only a Licensed Insolvency Trustee can set one up.'],
		['Collateral', 'Borrowing', 'What a lender can take if you don’t pay', 'For a mortgage, it’s the house.'],
		['Tax bracket', 'Taxes', 'A slice of income taxed at its own rate', 'Moving into a higher one only changes the tax on what’s above the line.'],
		['Marginal rate', 'Taxes', 'The tax on your next dollar', 'It’s what a raise, or an RRSP deposit, is taxed or saved at.'],
		['Average rate', 'Taxes', 'All your tax, as a share of all your income', 'It’s always lower than your marginal rate.'],
		['Tax deduction', 'Taxes', 'Something that comes off your income before tax is worked out', 'RRSP deposits are the big one. It’s worth more if you earn more.'],
		['Tax credit', 'Taxes', 'Something that comes off the tax itself', 'Most are worth 14% federally, whatever you earn.'],
		['Refundable credit', 'Taxes', 'A credit you’re paid even if you owe no tax', 'It’s why it can pay to file with no income at all.'],
		['Notice of assessment', 'Taxes', 'The CRA’s reply to your return', 'It shows your RRSP room. Keep it: banks ask for it.'],
		['TFSA', 'Accounts', 'An account where nothing you earn or take out is taxed', 'Tax-free savings account. It can hold cash, GICs, funds and shares.'],
		['RRSP', 'Accounts', 'An account that puts off tax until you take the money out', 'Registered retirement savings plan. You get a deduction going in.'],
		['FHSA', 'Accounts', 'An account for a first home: a deduction going in, and no tax coming out', 'First home savings account. The best of the other two, if you’re buying.'],
		['RESP', 'Accounts', 'An account for a child’s schooling, with grants from Ottawa', 'Registered education savings plan. The grant’s 20% of what you put in, up to a limit.'],
		['RDSP', 'Accounts', 'A long-term account for someone who gets the disability tax credit', 'Registered disability savings plan. Grants can be up to three times what goes in.'],
		['Contribution room', 'Accounts', 'How much you’re allowed to put in', 'Unused room carries forward. Going over costs 1% a month.'],
		['Home Buyers’ Plan', 'Accounts', 'Borrowing up to $60,000 from your own RRSP for a first home', 'You pay it back to yourself over 15 years, or it’s taxed.'],
		['RRIF', 'Accounts', 'What an RRSP turns into when you start living on it', 'You have to take some out every year. It has to happen by the end of the year you turn 71.'],
		['Share', 'Investing', 'A small piece of a company', 'Also called a stock. It can go up, pay dividends, or go to nothing.'],
		['Bond', 'Investing', 'A loan you make to a government or company', 'It pays interest. Its price falls when rates go up.'],
		['Index fund', 'Investing', 'A fund that owns a whole market, and doesn’t try to pick winners', 'Cheap to run, so more of what it earns stays with you.'],
		['ETF', 'Investing', 'A fund you buy and sell like a share', 'Exchange-traded fund. Many are index funds. Some are very risky, so read what it holds.'],
		['Mutual fund', 'Investing', 'A pool of investments bought through a bank or an adviser', 'Fees in Canada have been among the world’s highest.'],
		['MER', 'Investing', 'What a fund takes each year, as a share of what you have in it', 'Management expense ratio. It comes off whether the fund goes up or down.'],
		['Diversification', 'Investing', 'Spreading your money so that no one thing can sink you', 'If you work in mining, mining shares put your pay and savings in the same boat.'],
		['Capital gain', 'Investing', 'What you make by selling something for more than you paid', 'Half of it’s taxed. In a TFSA, none is.'],
		['Dividend', 'Investing', 'Part of a company’s profit, paid to its shareholders', 'Canadian ones get a tax credit. Foreign ones don’t.'],
		['Asset allocation', 'Investing', 'How you split your money between shares, bonds and cash', 'It decides most of how bumpy the ride is.'],
		['Rebalancing', 'Investing', 'Selling some of what went up to buy what didn’t, to get back to your split', 'Once a year is plenty.'],
		['Fiduciary', 'Investing', 'Someone who has to put your interests ahead of their own, by law', 'Many people who sell investments aren’t one. Ask.'],
		['Amortization', 'Homes', 'How long until a mortgage is completely paid off', 'Usually 25 years, and 30 for some.'],
		['Mortgage term', 'Homes', 'How long your rate and deal last, before you renew', 'Often five years. Then the rate can change.'],
		['Down payment', 'Homes', 'The part of the price you pay yourself', 'At least 5% of the first $500,000, and 10% of the rest.'],
		['Mortgage insurance', 'Homes', 'Insurance that protects the lender when you put less than 20% down', 'You pay for it, and it protects them. CMHC is the best-known seller.'],
		['Stress test', 'Homes', 'Showing a bank you could still pay if rates were higher', 'Your rate plus 2%, or 5.25%, whichever’s more.'],
		['Equity', 'Homes', 'The part of your home you really own', 'Its value, less what you owe on it.'],
		['Closing costs', 'Homes', 'What it costs to buy, on top of the price', 'Lawyer, title transfer, inspection, tax adjustments. Set aside about 1.5%.'],
		['Prepayment penalty', 'Homes', 'What it costs to get out of a mortgage early', 'On a fixed rate, it can be many thousands of dollars.'],
		['Severance', 'Work and later', 'Money an employer pays when it lets you go', 'The first offer often isn’t the last. An hour with an employment lawyer can pay off.'],
		['Record of employment', 'Work and later', 'What your employer sends Service Canada when you stop working', 'ROE for short. EI starts with it.'],
		['Defined benefit pension', 'Work and later', 'A pension that promises you a set amount for life', 'The risk’s on the employer, not you.'],
		['Defined contribution pension', 'Work and later', 'A pension that’s worth whatever its investments grow to', 'The risk’s on you.'],
		['Vested', 'Work and later', 'When what your employer put in is yours to keep', 'Check before you quit.'],
		['LIRA', 'Work and later', 'An account for pension money you’ve moved out of a job’s plan', 'Locked-in retirement account. In Saskatchewan, you can generally get at it from 55.'],
		['CPP', 'Work and later', 'The Canada Pension Plan: a pension you earn by working', 'It’s for life, and goes up with prices.'],
		['OAS', 'Work and later', 'Old Age Security: a pension for living in Canada, whether or not you worked', 'High earners pay some of it back.'],
		['Will', 'Work and later', 'What you want done with your things when you die, and who’s to do it', 'Without one, the law decides.'],
		['Executor', 'Work and later', 'The person who carries out a will', 'It’s a lot of work. Ask them first.'],
		['Beneficiary', 'Work and later', 'Who gets something when you die', 'The name on an RRSP or insurance policy goes straight there, whatever your will says.'],
		['Power of attorney', 'Work and later', 'A paper that lets someone handle your money while you’re alive', 'You have to sign it while you’re well.'],
		['Probate', 'Work and later', 'A court’s okay that a will is real', 'In Saskatchewan it costs $7 for each $1,000.'],
		['Total compensation', 'Pay and budgets', 'Everything a job is worth: pay, pension, benefits and time off', 'A match of 5% is a raise of 5% that isn’t in the salary.'],
		['Effective annual rate', 'Saving', 'What a rate really comes to in a year, once compounding’s counted', '12% a year, charged monthly, is really 12.68%.'],
		['GIC ladder', 'Saving', 'Several GICs that come due a year apart', 'Some of your money’s always about to be free.'],
		['Cashable GIC', 'Saving', 'A GIC you can break early', 'It pays less, for the freedom.'],
		['HELOC', 'Borrowing', 'A line of credit backed by your home', 'Home equity line of credit. Miss enough payments, and the house is at risk.'],
		['Consolidation', 'Borrowing', 'Swapping several debts for one, at a lower rate', 'It only helps if the old cards stay empty.'],
		['Residual value', 'Borrowing', 'What a leased car’s expected to be worth when the lease ends', 'It’s also what you’d pay to keep it.'],
		['Limitation period', 'Borrowing', 'How long someone has to sue you', 'Two years for most debts in Saskatchewan. A payment, or admitting it in writing, starts it again.'],
		['Net income', 'Taxes', 'Income after deductions like an RRSP deposit. It’s line 23600', 'Most benefits are worked out from it.'],
		['Notice of objection', 'Taxes', 'A formal way to say the CRA’s wrong', 'You usually have 90 days, or a year from when the return was due, whichever’s later.'],
		['Spousal RRSP', 'Accounts', 'An RRSP you put money in, and your spouse owns', 'You get the deduction now. They pay the tax later.'],
		['Pension income splitting', 'Taxes', 'Moving up to half of a pension onto your spouse’s return', 'It’s only on paper. No money has to move.'],
		['Disability tax credit', 'Taxes', 'A credit for people with a severe, long-lasting impairment', 'It opens the door to the RDSP and other help, so it’s worth having even if you owe no tax.'],
		['Volatility', 'Investing', 'How much something’s value jumps around', 'It isn’t the same as losing money, unless you have to sell.'],
		['Dollar-cost averaging', 'Investing', 'Putting money in a little at a time, on a schedule', 'It’s what everyone with a payday deposit already does.'],
		['Yield', 'Investing', 'What an investment pays each year, as a share of its price', 'When a bond’s price falls, its yield goes up.'],
		['Fund Facts', 'Investing', 'A short sheet every fund has to give you before you buy', 'Fees, risk and what it holds, in a few pages. ETFs have one too.'],
		['Stock option', 'Investing', 'The right to buy shares at a set price', 'A common part of pay at exploration companies. It’s worth nothing if the price stays below that.'],
		['Interest rate differential', 'Homes', 'A mortgage penalty based on how far rates have fallen', 'IRD for short. It’s how a penalty gets to five figures.'],
		['Portable mortgage', 'Homes', 'One you can take with you to the next house', 'It can save you the penalty. There’s a deadline, often 30 to 120 days.'],
		['Condition', 'Homes', 'Something that has to happen before an offer’s final', 'Financing and an inspection are the usual two.'],
		['Property assessment', 'Homes', 'The value your city taxes a home on', 'It isn’t the same as what it would sell for. You can appeal it.'],
		['Deductible', 'Insurance', 'The part of a claim you pay yourself', 'A higher one makes the policy cheaper.'],
		['Premium', 'Insurance', 'What you pay for insurance', 'Paying by the year is often cheaper than by the month.'],
		['Liability cover', 'Insurance', 'Insurance for harm you cause to someone else', 'It’s the part that can save your house.'],
		['Replacement cost', 'Insurance', 'A claim that pays for a new one', 'The other kind, actual cash value, takes off for age.'],
		['Own occupation', 'Insurance', 'Disability cover that pays if you can’t do your own job', 'Many plans switch to “any occupation” after two years.'],
		['Elimination period', 'Insurance', 'The wait before disability insurance starts to pay', 'Often 90 or 120 days. It’s what an emergency fund’s for.'],
		['Exclusion', 'Insurance', 'Something a policy won’t pay for', 'Read this page before any other.'],
		['Commuted value', 'Work and later', 'What a promised pension is worth as one lump sum today', 'It goes up when interest rates fall.'],
		['Bridge benefit', 'Work and later', 'Extra pension paid until 65, when CPP’s expected to take over', 'Your pension drops when it ends. That’s planned.'],
		['Annuity', 'Work and later', 'Income for life, bought with a lump sum', 'You can’t outlive it, and you can’t get the lump sum back.'],
		['Deemed disposition', 'Work and later', 'Being taxed as if you’d sold everything the day you died', 'It’s how Canada taxes estates. There’s no inheritance tax as such.'],
		['Clearance certificate', 'Work and later', 'The CRA’s okay to pay out an estate', 'Without one, an executor can owe the tax personally.'],
	].map(([name, group, means, note]) => ({ id: name.toLowerCase().replace(/[^a-z]+/g, '-'), name, group, means, note }));
	const find = (list, id) => list.find(one => one.id === id);
	return { YEAR, CHECKED, TAX, ROOM, HOME, WORK, PENSION, RATES, SAFE, QUICK, KIDS, FRAUD, PROBATE, SPOUSE, DEBTS, LEAVE, RRIF, RENTING, PLATES, ABLE, CREDITS, NOTICE, LOANS, COVERS, DATES, TERMS, find };
})();
