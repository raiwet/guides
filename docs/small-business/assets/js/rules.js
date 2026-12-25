// Every rate, limit and date, with the year it's for, and the words. Nothing here touches the page. To bring the guide up
// to date, change them here: the lessons, problems and tools all read from this. about/small-business.md says what to check.
//   TAX        personal tax and CPP for YEAR: brackets are [starts at, rate]
//   COMPANY    corporate tax: small up to a limit, and what a personal services business pays
//   GST, PST   rates, limits, and the quick method
//   CAR, KEEP, COURT   kilometres, how long to keep records, small claims
//   TERMS      { id, name, group, means, note }
//   KINDS      the kinds of business
//   SIGNS      what the CRA asks about contractors: { id, ask, options: [[points, answer]], why }. Plus points is a business
//   COVERS     kinds of insurance
//   WRITE      what can be written off: { id, name, how, note }
const Rules = (function () {
	const YEAR = 2027, CHECKED = 'December 2026';
	const TAX = {
		federal: [[0, 0.14], [60044, 0.205], [120088, 0.26], [186157, 0.29], [265203, 0.33]], province: [[0, 0.105], [55950, 0.125], [159856, 0.145]],
		basic: { most: 16879, least: 15214, from: 186157, to: 265203 }, local: 21411, job: 1540,
		cpp: { free: 3500, top: 76700, second: 87400, base: 0.0475, extra: 0.01, two: 0.04 },
		dividend: { gross: 0.15, federal: 0.090301, province: 0.02519 },
	};
	const COMPANY = { small: 0.10, middle: 0.16, general: 0.27, limit: 500000, local: 600000, hired: 0.45, staff: 5 };
	const GST = { rate: 0.05, small: 30000, days: 29, quick: 0.036, goods: 0.018, credit: 0.01, first: 30000, most: 400000 }, PST = 0.06;
	const CAR = { first: 0.77, rest: 0.71, after: 5000, most: 40000 }, KEEP = 6, COURT = 50000, SUE = 2, INSTALMENT = 3000;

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
		['truck', 'A truck', 'The business share of fuel, insurance and repairs, and 30% of its value a year', 'Keep a log of kilometres. Many cars have a limit on the price that counts.'],
		['home', 'A home office', 'Its share of heat, power, insurance and rent or mortgage interest', 'Only if it’s your main place of work, or where you regularly meet clients. It can’t make a loss.'],
		['laptop', 'A laptop', '55% of its value a year', 'In most cases. First-year rules change often, and you may get more at once.'],
		['fines', 'A speeding ticket', 'None of it', 'Fines can’t be written off, even on the way to a job.'],
		['clothes', 'Everyday clothes', 'None of it', 'Fire-rated coveralls and steel toes are fine. Jeans aren’t.'],
		['premiums', 'Business insurance', 'All of it', 'Liability, errors and omissions, and tools.'],
		['pay', 'What you pay yourself as a sole proprietor', 'None of it', 'It’s a draw. You’re taxed on the profit before it.'],
	].map(([id, name, how, note]) => ({ id, name, how, note }));
	return { YEAR, CHECKED, TAX, COMPANY, GST, PST, CAR, KEEP, COURT, SUE, INSTALMENT, TERMS, KINDS, SIGNS, COVERS, WRITE, find: (list, id) => list.find(one => one.id === id) };
})();
