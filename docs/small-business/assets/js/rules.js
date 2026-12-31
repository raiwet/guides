// Every rate, limit and date, with the year it's for, and the words. Nothing here touches the page. To bring the guide up
// to date, change them here: the lessons, problems and tools all read from this. about/small-business.md says what to check.
//   TAX        personal tax and CPP for YEAR, from the shared taxes.js. Change them there
//   COMPANY    corporate tax: small up to a limit, and what a personal services business pays
//   GST, PST   rates, limits, and the quick method
//   CAR, KEEP, COURT   kilometres, how long to keep records, small claims
//   TERMS      { id, name, group, means, note }
//   KINDS      the kinds of business
//   SIGNS      what the CRA asks about contractors: { id, ask, options: [[points, answer]], why }. Plus points is a business
//   COVERS     kinds of insurance
//   WRITE      what can be written off: { id, name, how, note }
//   EXEMPT     the most gain on a small company's shares that's tax-free in a lifetime. PASSIVE: investment income in a company
//   WAGE, WCB, NOTICE, HOLIDAY   staff in Saskatchewan. NOTICE is [years worked, up to and including, weeks]
//   OVERDUE    the CRA's yearly interest on what's late, and its penalties
//   HST        [id, name, what you charge a client there, note]      CLASSES  what big purchases are written off at
const Rules = (function () {
	const { YEAR, CHECKED, TAX } = Taxes;   // personal tax and CPP are in the money guides' shared taxes.js
	const COMPANY = { small: 0.10, middle: 0.16, general: 0.27, limit: 500000, local: 600000, hired: 0.45, staff: 5 };
	const GST = { rate: 0.05, small: 30000, days: 29, quick: 0.036, goods: 0.018, credit: 0.01, first: 30000, most: 400000 }, PST = 0.06;
	const CAR = { first: 0.77, rest: 0.71, after: 5000, most: 40000 }, KEEP = 6, COURT = 50000, SUE = 2, INSTALMENT = 3000;
	const EXEMPT = 1308150, PASSIVE = { rate: 0.5067, back: 0.3067, free: 50000, gone: 150000, each: 5 }, WAGE = 15.70, WCB = { average: 1.22, top: 112477 }, HOLIDAY = 3 / 52, OVERDUE = { rate: 0.07, first: 0.05, month: 0.01, months: 12 };
	const NOTICE = [[0.25, 0], [1, 1], [3, 2], [5, 4], [10, 6], [Infinity, 8]];
	const HST = [
		['sk', 'Saskatchewan', 0.05, 'PST is separate: 6%, on goods and some services'],
		['ab', 'Alberta', 0.05, 'It has no sales tax of its own'],
		['mb', 'Manitoba', 0.05, 'Its own 7% tax is separate, with its own rules'],
		['bc', 'British Columbia', 0.05, 'Its own 7% tax is separate, with its own rules'],
		['on', 'Ontario', 0.13, 'HST: the GST and Ontario’s 8% in one tax'],
		['ns', 'Nova Scotia', 0.14, 'HST. It went down from 15% on April 1, 2025'],
		['nb', 'New Brunswick, PEI or Newfoundland and Labrador', 0.15, 'HST: the GST and the province’s 10% in one tax'],
		['qc', 'Quebec', 0.05, 'Its own tax, the QST, is 9.975% and run by Revenu Québec'],
		['no', 'The Yukon, NWT or Nunavut', 0.05, 'They have no sales tax of their own'],
		['us', 'Outside Canada', 0, 'Often zero-rated, but not work on land or things that are in Canada'],
	].map(([id, name, rate, note]) => ({ id, name, rate, note }));
	const CLASSES = [['8', 'Class 8: tools, furniture, microscopes', 0.20], ['10', 'Class 10: trucks and trailers', 0.30], ['101', 'Class 10.1: cars over the price limit', 0.30], ['50', 'Class 50: computers', 0.55], ['12', 'Class 12: small tools, most software', 1]].map(([id, name, rate]) => ({ id, name, rate }));

	const TERMS = [
		// Money in and out
		['Revenue', 'Money', 'Everything you charge, before taking off any costs', 'Also called sales, or gross. GST isn’t part of it: that was never yours.'],
		['Expense', 'Money', 'A cost of earning that revenue', 'If it wasn’t to earn money, it doesn’t count.'],
		['Profit', 'Money', 'Revenue − expenses', 'Net income. It’s what gets taxed.'],
		['Cash flow', 'Money', 'When money really comes in and goes out', 'You can be making a profit, and still run out.'],
		['Overhead', 'Money', 'Costs you have whether you work or not', 'Insurance, phone, software, dues, the accountant.'],
		['Margin', 'Money', 'Profit as a share of the price', 'Buy at $60, sell at $100: a 40% margin.'],
		['Markup', 'Money', 'Profit as a share of the cost', 'The same sale is a 67% markup. People mix these two up all the time.'],
		['Break-even', 'Money', 'Where you’ve sold just enough to cover your costs', 'Every sale after it is profit.'],
		['Billable day', 'Money', 'A day that a client pays for', 'Quotes, invoices, courses and travel often aren’t.'],
		// Kinds of business
		['Sole proprietorship', 'Set-up', 'You, doing business. The law sees no difference between you and it', 'Simple and cheap. Its debts are yours.'],
		['Partnership', 'Set-up', 'Two or more people in business together, with no company', 'You can be on the hook for what your partner signs. Get an agreement.'],
		['Corporation', 'Set-up', 'A separate legal person, owned by its shareholders', 'It signs contracts, owes debts and files its own tax return.'],
		['Shareholder', 'Set-up', 'An owner of a corporation', 'With a one-person company, it’s you.'],
		['Director', 'Set-up', 'Someone who runs a corporation for its shareholders, by law', 'Directors can owe unpaid GST and payroll tax themselves.'],
		['Limited liability', 'Set-up', 'Owners usually lose only what they put in', 'It doesn’t cover your own mistakes as a professional, or loans you’ve guaranteed.'],
		['Articles of incorporation', 'Set-up', 'The document that creates a corporation', 'It sets the kinds of shares. Get advice: it’s cheaper than changing it.'],
		['Minute book', 'Set-up', 'A corporation’s official records: shares, directors and decisions', 'Often forgotten. Banks and buyers will ask for it.'],
		['Business number', 'Set-up', 'Nine digits that the CRA knows your business by', 'GST, payroll and corporate tax are accounts under it.'],
		['Personal guarantee', 'Set-up', 'Your promise to pay if the corporation can’t', 'Banks nearly always want one. It undoes limited liability for that debt.'],
		// Tax
		['GST', 'Taxes', 'The federal 5% on most things sold in Canada', 'You collect it for the government. Keep it in a separate account.'],
		['PST', 'Taxes', 'Saskatchewan’s 6% on goods, and on some services', 'What’s taxed isn’t the same as for GST. Look yours up.'],
		['Small supplier', 'Taxes', 'A business with $30,000 or less in taxable sales over four quarters', 'It doesn’t have to charge GST. It can choose to.'],
		['Input tax credit', 'Taxes', 'GST you paid on business costs, that you get back', 'ITC for short. Only if you’re registered, and have the receipt.'],
		['Quick method', 'Taxes', 'An easier way to work out GST: send in a set share of your sales', 'Often good for people who sell their time, and have few costs.'],
		['Instalments', 'Taxes', 'Paying income tax four times a year, before it’s due', 'The CRA asks for them once you’ve owed more than $3,000 for a couple of years.'],
		['Capital cost allowance', 'Taxes', 'Writing off something big over several years', 'CCA for short. Trucks 30% a year, computers 55%, furniture and tools 20%.'],
		['T2125', 'Taxes', 'The form for business income in a personal tax return', 'For sole proprietors.'],
		['T2', 'Taxes', 'A corporation’s tax return', 'Due every year, even if it did nothing.'],
		['Personal services business', 'Taxes', 'A corporation whose owner would be an employee if it weren’t there', 'PSB for short. Taxed at about 45%, with few write-offs. The one to fear.'],
		['Small business rate', 'Taxes', 'The low tax on a Canadian private corporation’s first $500,000 of profit', '10% in Saskatchewan: 9% federal and 1% provincial.'],
		['Marginal rate', 'Taxes', 'The tax on your next dollar', 'It’s not the tax on all of them. A raise never leaves you with less.'],
		// Paying yourself
		['Draw', 'Paying yourself', 'Money a sole proprietor takes out for themselves', 'It isn’t an expense. You’re taxed on the profit, whatever you take.'],
		['Salary', 'Paying yourself', 'Pay from your corporation, with tax and CPP taken off', 'It lowers the company’s profit, and makes RRSP room.'],
		['Dividend', 'Paying yourself', 'A share of a corporation’s profit after tax, paid to shareholders', 'No CPP, and no RRSP room. Taxed less, as the company’s paid some already.'],
		['Shareholder loan', 'Paying yourself', 'Money you’ve lent the company, or taken out of it', 'Take money out and don’t pay it back in time, and it’s taxed as income.'],
		['Retained earnings', 'Paying yourself', 'Profit that’s been left in the corporation', 'It’s had the company’s tax, and not yours yet.'],
		// Clients and risk
		['Scope', 'Clients', 'What you’ve agreed to do, and what you haven’t', 'Most fights are about this. Write down what’s left out.'],
		['Retainer', 'Clients', 'Money paid up front, before the work', 'It also tells you if they can pay.'],
		['Net 30', 'Clients', 'Pay within 30 days of the invoice', 'You can ask for 15. Or “on receipt”.'],
		['Indemnity', 'Clients', 'A promise to cover someone else’s losses', 'Read these slowly. Some make you pay for things that weren’t your fault.'],
		['Hold harmless', 'Clients', 'A promise not to go after someone for a loss', 'It often comes along with an indemnity.'],
		['Liability cap', 'Clients', 'The most you can be made to pay', 'Often the size of your fee, or of your insurance. Ask for one.'],
		['Certificate of insurance', 'Clients', 'A page from your insurer that shows what you’re covered for', 'Clients ask for it before you set foot on site.'],
		['Letter of good standing', 'Clients', 'WCB’s word that you’re registered and paid up', 'Clients want it, or they may have to pay for you.'],
		['Master services agreement', 'Clients', 'One contract that covers all of the jobs you’ll do for a client', 'MSA for short. Each job then gets a short work order.'],
		// Added with the longer guide (2026-12-31)
		['Runway', 'Money', 'How many months you can last with nothing coming in', 'Savings ÷ what you spend in a month.'],
		['Fixed cost', 'Money', 'A cost that stays the same however much you sell', 'Insurance, software and rent.'],
		['Variable cost', 'Money', 'A cost that grows with each job or sale', 'Fuel, hotels and lab fees.'],
		['Receivables', 'Money', 'What clients owe you', 'Also called accounts receivable, or A/R. It isn’t cash yet.'],
		['Payables', 'Money', 'What you owe suppliers', 'Also called accounts payable, or A/P.'],
		['Accrual accounting', 'Money', 'Counting income when it’s earned, and costs when they’re owed', 'It’s what nearly every business has to use for tax.'],
		['Working capital', 'Money', 'What you have and will soon get, less what you’ll soon owe', 'It’s what gets you through to the next cheque.'],
		['Depreciation', 'Money', 'Spreading the cost of something over the years it lasts', 'For tax, the version you use is capital cost allowance.'],
		['Double entry', 'Money', 'Writing each transaction in two places, so that the books balance', 'Every debit has a credit.'],
		['Extra-provincial registration', 'Set-up', 'Registering a corporation in a province where it wasn’t formed', 'Between the four western provinces it’s simplified.'],
		['Common share', 'Set-up', 'A share that votes, and takes what’s left', 'It’s usually what a single owner holds.'],
		['Preferred share', 'Set-up', 'A share that’s paid first, up to a set amount', 'Often used when a business is moved into a corporation.'],
		['Shareholders’ agreement', 'Set-up', 'What co-owners promise each other', 'Who decides, who can sell, and what happens if one leaves or dies.'],
		['Significant control register', 'Set-up', 'A corporation’s own list of who really controls it', 'Saskatchewan corporations have had to keep one since March 2023.'],
		['Certificate of authorization', 'Set-up', 'APEGS’s permission for a business to offer engineering or geoscience', 'Even a one-person corporation needs one.'],
		['Rollover', 'Taxes', 'Moving something into a corporation without paying tax on it that day', 'Section 85. There’s a form, and a deadline.'],
		['Place of supply', 'Taxes', 'The province where a sale counts as made, for GST and HST', 'For most services, it’s where the client is.'],
		['Self-assess', 'Taxes', 'Working out and sending in tax that a seller didn’t charge you', 'Saskatchewan expects it for PST on things bought from elsewhere.'],
		['Non-capital loss', 'Taxes', 'A business loss that’s more than all your other income', 'It can go back 3 years, or ahead 20.'],
		['Passive income', 'Taxes', 'What a corporation earns by investing, not working', 'Taxed at about 51% at first in Saskatchewan.'],
		['Holding company', 'Set-up', 'A corporation that owns shares or investments, and does no work', 'It keeps savings away from the working company’s risks.'],
		['TOSI', 'Taxes', 'Tax on split income: the top rate on most dividends paid to family', 'There are exceptions for those who really work in the business.'],
		['Lifetime capital gains exemption', 'Taxes', 'Gains on a qualifying small company’s shares that are never taxed', `Up to $${EXEMPT.toLocaleString('en-CA')} for ${YEAR}.`],
		['Force majeure', 'Clients', 'A clause for events that nobody can control', 'Floods, fires and strikes. Check that it names yours.'],
		['Knock-for-knock', 'Clients', 'Each side pays for harm to its own people and property, whoever caused it', 'Common in oil and gas. Each side then insures its own.'],
		['Holdback', 'Clients', 'Part of a payment kept until the work’s finished', 'On construction in Saskatchewan, 10% by law.'],
		['Lien', 'Clients', 'A claim against property, for work done on it that wasn’t paid for', 'It has deadlines. Miss them, and it’s gone.'],
		['Without prejudice', 'Clients', 'Words that keep a settlement offer from being used against you', 'It has to be a real try at settling.'],
		['SECOR', 'Clients', 'A safety certificate for small employers', 'Small Employer Certificate of Recognition. Some clients won’t hire without it.'],
		['Clearance letter', 'Clients', 'WCB’s word that a contractor’s account is paid', 'Get one before the last payment. Otherwise their bill can become yours.'],
		['Amortization', 'Money', 'Paying a loan off in equal payments over time', 'Early payments are mostly interest.'],
		['Balloon', 'Money', 'A big last payment on a loan or lease', 'It makes the monthly payment look small.'],
		['Collateral', 'Money', 'What a lender can take if you don’t pay', 'Also called security.'],
		['Goodwill', 'Money', 'What a business is worth beyond its things', 'Its name, clients and habits.'],
	].map(([name, group, means, note]) => ({ id: name.toLowerCase().replace(/[^a-z0-9]+/g, '-'), name, group, means, note }));

	const KINDS = [
		['sole', 'Sole proprietor', 'It’s just you', 'You are. All of it, house included', 'On your own return, at your own rates', 'Little. Register the name if it isn’t your own', 'You’re starting out, or spend all that you make'],
		['partners', 'Partnership', 'You and others, sharing it', 'Each of you, for everything, in most cases', 'Each on their own return, for their share', 'Register it, and pay a lawyer for an agreement', 'You trust each other, and it’s in writing'],
		['company', 'Corporation', 'The company does, and you own the company', 'The company, mostly. You, for your own mistakes and guarantees', 'Its own return, then yours on what you take out', 'A few hundred dollars to start, and often $1,500 to $4,000 a year for an accountant', 'You leave money in it, clients insist, or the risks are big'],
	].map(([id, name, who, owes, taxed, cost, suits]) => ({ id, name, who, owes, taxed, cost, suits }));

	const SIGNS = [
		['control', 'Who decides how and when you do the work?', [[2, 'I do'], [0, 'A bit of both'], [-2, 'They do']], 'Being told what result is wanted is normal. Being told how, and when to start each morning, looks like a job.'],
		['clients', 'How many clients did you have this year?', [[2, 'Several'], [0, 'Two'], [-2, 'Just one']], 'One client for years is the biggest worry. Several is the best defence.'],
		['tools', 'Whose tools do you use?', [[1, 'Mine'], [0, 'Some of each'], [-1, 'Theirs']], 'Your own microscope, truck and software point to a business.'],
		['swap', 'Could you send someone else to do it?', [[1, 'Yes'], [0, 'Only if they agree'], [-1, 'No, it has to be me']], 'An employee can’t send a friend.'],
		['money', 'Can you lose money on a job?', [[2, 'Yes, if I misjudge it'], [0, 'A little'], [-2, 'No, I’m paid for every hour']], 'Fixed prices, your own costs, and fixing mistakes for free all point to a business.'],
		['fit', 'How do you look from outside?', [[1, 'My own name, site and insurance'], [0, 'Somewhere between'], [-1, 'On their phone list, with their email']], 'If a visitor would take you for staff, so might the CRA.'],
	].map(([id, ask, options, why]) => ({ id, ask, options, why }));

	const COVERS = [
		['general', 'General liability', 'Someone’s hurt, or their things are damaged, because of you', 'You back into a pump jack', 'Your advice being wrong'],
		['errors', 'Errors and omissions', 'Your professional work was wrong, and it cost them', 'You picked the wrong core point', 'Hurting someone, or breaking things'],
		['truck', 'Business vehicle', 'Driving for work', 'You hit a deer on the way to the lease', 'Work, if you only told them it’s for commuting'],
		['gear', 'Tools and equipment', 'Your gear’s lost, stolen or broken', 'The microscope’s stolen from your truck', 'Wearing out'],
		['wcb', 'WCB personal coverage', 'You’re hurt while working', 'You break a leg on the stairs', 'Being sick, or hurt on the weekend'],
		['disability', 'Disability insurance', 'You can’t work, for any reason', 'Your back gives out in the garden', 'The first weeks or months. That’s the waiting period'],
	].map(([id, name, when, like, not]) => ({ id, name, when, like, not }));

	const WRITE = [
		['phone', 'Phone and internet', 'The business share', 'Look at a month or two, and work out a fair share. All of it’s hard to defend.'],
		['meals', 'Meals away from home', 'Half', '50% of what you paid, on the road or with a client.'],
		['dues', 'Professional dues and courses', 'All of it', 'APEGS dues, H2S Alive, and courses that keep you up to date.'],
		['truck', 'A truck', 'The business share of fuel, insurance and repairs, and 30% of its value a year', 'More in the first year. Keep a log of kilometres. Many cars have a limit on the price that counts.'],
		['home', 'A home office', 'Its share of heat, power, insurance and rent or mortgage interest', 'Only if it’s your main place of work, or where you regularly meet clients. It can’t make a loss.'],
		['laptop', 'A laptop', '55% of its value a year', 'More in the first year. All of it at once, if the 2026 Mega Deduction becomes law.'],
		['fines', 'A speeding ticket', 'None of it', 'Fines can’t be written off, even on the way to a job.'],
		['clothes', 'Everyday clothes', 'None of it', 'Fire-rated coveralls and steel toes are fine. Jeans aren’t.'],
		['premiums', 'Business insurance', 'All of it', 'Liability, errors and omissions, and tools.'],
		['pay', 'What you pay yourself as a sole proprietor', 'None of it', 'It’s a draw. You’re taxed on the profit before it.'],
	].map(([id, name, how, note]) => ({ id, name, how, note }));
	return { YEAR, CHECKED, TAX, COMPANY, GST, PST, CAR, KEEP, COURT, SUE, INSTALMENT, EXEMPT, PASSIVE, WAGE, WCB, NOTICE, HOLIDAY, OVERDUE, HST, CLASSES, TERMS, KINDS, SIGNS, COVERS, WRITE, find: (list, id) => list.find(one => one.id === id) };
})();
