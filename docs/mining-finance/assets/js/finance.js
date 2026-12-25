// The words, the stages, and the ways to raise money. Nothing here touches the page. Canadian rules, as of CHECKED.
// about/mining-finance.md lists what to look up again now and then.
//   TERMS      { id, name, group, means, note }      note is a catch, an example or why a geologist should care
//   STAGES     { id, name, work, asks, from, size, how, papers, risk }
//   WAYS       { id, name, what, who, when, cost, catch, kind }    kind is shares, project or debt
//   CAST       { id, name, does, wants }
//   DISCOUNTS  the TSX Venture's biggest discount for each price: [up to, share off]
//   PROVINCES  { id, name, top, credit, note }       top is the top tax rate with the federal part, credit is the province's own
const Finance = (function () {
	const CHECKED = 'December 2026';
	const TERMS = [
		// Shares and value
		['Common share', 'Shares', 'One small piece of a company. It gets a vote, and whatever’s left after everyone else is paid', 'In a junior, it’s nearly always the only kind.'],
		['Issued and outstanding', 'Shares', 'How many shares exist today', 'Often written I/O. Multiply by the price for market cap.'],
		['Fully diluted', 'Shares', 'How many shares there’d be if every warrant, option and convertible became one', 'Always look at both. The gap can be huge.'],
		['Market cap', 'Shares', 'Shares outstanding × share price', 'Short for market capitalization. It’s what the market says all of the shares are worth.'],
		['Enterprise value', 'Shares', 'Market cap, plus debt, less cash', 'What you’d really pay for the rocks. Used for comparing dollars per ounce.'],
		['Float', 'Shares', 'The shares that are free to trade', 'Leaves out insiders and shares still on hold. A small float moves fast.'],
		['Liquidity', 'Shares', 'How easily you can buy or sell without moving the price', 'Many juniors trade hardly at all. You can be right, and still not be able to sell.'],
		['Treasury', 'Shares', 'Where new shares come from: the company itself', 'Money from a treasury sale goes to the company. In ordinary trading it goes to whoever sold.'],
		['Cap table', 'Shares', 'A list of who owns what', 'Short for capitalization table. Shares, warrants, options, and at what prices.'],
		['Share structure', 'Shares', 'How many shares, warrants and options there are, and who has them', '“Tight” means few shares, in friendly hands.'],
		['Rollback', 'Shares', 'Swapping many old shares for fewer new ones: 10 for 1, say', 'Also called a consolidation. Your slice is the same. It’s often a sign that a financing is coming.'],
		['Split', 'Shares', 'Swapping each share for several', 'The opposite of a rollback, and much rarer in juniors.'],
		['Dilution', 'Shares', 'Your slice shrinking as new shares are made', 'It isn’t always bad. A smaller slice of something worth more can be worth more.'],
		['Pre-money', 'Shares', 'What the company was valued at just before the new money', 'Shares before × the new price.'],
		['Post-money', 'Shares', 'The same, with the new money in', 'Pre-money + the amount raised.'],
		['Down round', 'Shares', 'Raising money at a lower price than last time', 'Hurts everyone who paid more, and the mood.'],
		// Units, warrants and options
		['Unit', 'Warrants', 'A share and a warrant (or half of one) sold together', 'The usual thing juniors sell.'],
		['Warrant', 'Warrants', 'The right to buy a new share from the company, at a set price, until a set date', 'A sweetener. If it’s used, the company gets more cash and there are more shares.'],
		['Half warrant', 'Warrants', 'Two of them make one whole warrant', 'Written “one-half of one warrant”. Kinder to the other shareholders.'],
		['Exercise price', 'Warrants', 'What you pay to turn a warrant or option into a share', 'Also called the strike.'],
		['In the money', 'Warrants', 'The share price is above the exercise price, so it’s worth using', 'Out of the money is the opposite.'],
		['Overhang', 'Warrants', 'A lot of cheap warrants waiting, which can hold the price down', 'Each time the price rises, holders use them and sell.'],
		['Acceleration clause', 'Warrants', 'If the price stays high for so many days, the company can make warrants expire early', 'It forces people to use them, and brings in cash.'],
		['Stock option', 'Warrants', 'The right to buy shares at a set price, given to staff, directors and consultants', 'Many venture companies keep a pool of up to 10% of the shares.'],
		['Vesting', 'Warrants', 'Options that become yours bit by bit', 'It gives you a reason to stay.'],
		['Restricted share unit', 'Warrants', 'A promise of a share later, with nothing to pay', 'RSU for short. Taxed as income when you get it.'],
		// Selling shares
		['Private placement', 'Selling shares', 'Selling new shares straight to certain buyers, with no prospectus', 'How most juniors raise most of their money.'],
		['Non-brokered', 'Selling shares', 'The company finds the buyers itself', 'Cheaper. Finders may still get a fee.'],
		['Brokered', 'Selling shares', 'An investment dealer finds the buyers, for a fee', 'Usually about 6 to 7% in cash, and some warrants.'],
		['Best efforts', 'Selling shares', 'The dealer tries to sell it, and promises nothing', 'If nobody buys, the company gets nothing.'],
		['Bought deal', 'Selling shares', 'The dealer buys the whole thing first, then sells it on', 'The company knows it’ll get the money. The dealer takes the risk, so wants a lower price.'],
		['Over-allotment', 'Selling shares', 'An extra 15% or so that the dealer can sell if people want it', 'Also called a greenshoe.'],
		['Prospectus', 'Selling shares', 'A long legal document that lets a company sell shares to anyone', 'Slow and costly. Shares sold with one can trade right away.'],
		['Prospectus exemption', 'Selling shares', 'A rule that lets a company sell to certain people without a prospectus', 'Nearly every private placement uses one.'],
		['Accredited investor', 'Selling shares', 'Someone the rules treat as able to look after themselves, by income or wealth', 'For a person: over $200,000 a year, or $300,000 with a spouse; over $1 million in cash and securities before tax, less debts; or $5 million in all, less debts.'],
		['Family, friends and business associates', 'Selling shares', 'An exemption for people close to the company’s directors, officers or founders', 'Close means close. Meeting someone at a conference doesn’t count. Saskatchewan and Ontario want a signed form.'],
		['Offering memorandum', 'Selling shares', 'A shorter document than a prospectus, that lets more people buy, up to a limit each', 'Used less by listed juniors.'],
		['LIFE offering', 'Selling shares', 'The listed issuer financing exemption: a listed company can sell to anyone with a short document, and no hold', 'Since May 2025: up to $25 million, or 20% of its market value to a top of $50 million, in 12 months.'],
		['Hold period', 'Selling shares', 'Time before new shares can be sold: usually four months and a day', 'Watch for selling when it ends. The date is on the share’s legend.'],
		['Discount', 'Selling shares', 'How far below the market price new shares are sold', 'The TSX Venture allows up to 25% off under $0.50, 20% to $2, and 15% above.'],
		['Tranche', 'Selling shares', 'One part of a financing that closes in pieces', '“Closes first tranche” means the rest isn’t in yet.'],
		['Upsized', 'Selling shares', 'Made bigger because more people wanted in', 'A good sign, usually.'],
		['Oversubscribed', 'Selling shares', 'More orders than shares for sale', 'Then somebody gets cut back.'],
		['Lead order', 'Selling shares', 'The first big buyer, whose name brings others', 'Often the hardest one to get.'],
		['The book', 'Selling shares', 'The list of who wants to buy, and how much', '“Building the book” is phoning around.'],
		['Finder’s fee', 'Selling shares', 'Paid to someone who brings a buyer', 'Often 6 to 8% in cash, and as many warrants. Finders may need to be registered.'],
		['Closing', 'Selling shares', 'When the money and the shares change hands', 'Until then, it isn’t money.'],
		['Use of proceeds', 'Selling shares', 'What the company says it’ll spend the money on', 'You’ll be asked to write this. It has to be true.'],
		['Rights offering', 'Selling shares', 'Every shareholder gets the chance to buy more, in proportion', 'The fairest way. Nobody who takes part is diluted.'],
		['Shelf prospectus', 'Selling shares', 'One prospectus that covers financings for 25 months', 'Then each one takes days, not weeks.'],
		['At-the-market', 'Selling shares', 'Selling new shares bit by bit into the market at the going price', 'ATM for short. It needs lots of trading, so it suits bigger companies.'],
		['Subscription agreement', 'Selling shares', 'The contract a buyer signs in a private placement', 'It says which exemption they’re using.'],
		['Subscription receipt', 'Selling shares', 'Money held in trust until something happens, like a merger closing', 'If it doesn’t happen, buyers get their money back.'],
		['Pro rata right', 'Selling shares', 'The right to buy enough of the next financing to keep your slice', 'Big investors ask for it. Also called anti-dilution or participation.'],
		// Flow-through
		['Flow-through share', 'Flow-through', 'A new share that comes with the tax deductions from the company’s exploration', 'Canada only. The company gives up deductions it can’t use, and gets a better price.'],
		['Renounce', 'Flow-through', 'To pass the tax deductions on to the buyers', 'Done on paper, usually effective December 31.'],
		['Canadian exploration expense', 'Flow-through', 'CEE: spending to find a mineral resource, or work out its extent and quality', '100% deductible. Mapping, geophysics, drilling, assays, trenching. Not head-office costs.'],
		['Canadian development expense', 'Flow-through', 'CDE: spending such as sinking a shaft or buying a property', '30% a year. A 2026 proposal would allow 100% at once, from September 15, 2026.'],
		['Look-back rule', 'Flow-through', 'Buyers can deduct this year for work done by the end of next year', 'So money raised in December 2026 has to be in the ground by December 31, 2027.'],
		['Mineral exploration tax credit', 'Flow-through', 'METC: 15% more for people who buy flow-through that pays for early, surface exploration', 'For agreements to March 31, 2027. The 2026 budget proposes 2032.'],
		['Critical mineral exploration tax credit', 'Flow-through', 'CMETC: 30% in place of the 15%, for certain minerals such as copper, nickel, lithium and uranium', 'A P.Geo. or P.Eng. has to certify that the target is one of them. That could be you.'],
		['Hard dollars', 'Flow-through', 'Money from ordinary shares, that can be spent on anything', 'Flow-through can’t pay the rent, the lawyers or your boss.'],
		['Charity flow-through', 'Flow-through', 'A donor buys flow-through, gives it to a charity, and the charity sells it right away to an investor', 'The donor stacks up tax savings, so the company gets a much higher price.'],
		['Part XII.6 tax', 'Flow-through', 'A monthly charge on flow-through money still unspent, from February of the next year', 'A reason to drill early in the year.'],
		['Indemnity', 'Flow-through', 'The company’s promise to pay the buyers’ extra tax if it doesn’t spend the money properly', 'It’s in the agreement. Missing the deadline is expensive.'],
		// Going public
		['Going public', 'Going public', 'Getting shares listed on an exchange, so that anybody can trade them', 'It opens the door to more money, and brings rules and costs that never stop.'],
		['Reporting issuer', 'Going public', 'A company that has to publish its accounts and important news', 'Everything’s filed on SEDAR+, for anyone to read.'],
		['IPO', 'Going public', 'Initial public offering: the first sale of shares to the public, with a prospectus', 'The classic way. Slow and dear for a small explorer.'],
		['Capital pool company', 'Going public', 'CPC: a listed shell with cash and no business, whose only job is to find one', 'A TSX Venture program. It can raise up to $10 million.'],
		['Qualifying transaction', 'Going public', 'The deal in which a capital pool company takes in a real business', 'A 43-101 report on the property is usually part of it.'],
		['Reverse takeover', 'Going public', 'RTO: a private company goes into a listed one, and its owners end up in control', 'The small listed one buys, on paper. Really it’s the other way around.'],
		['Shell', 'Going public', 'A listed company with nothing in it', 'Worth something because it’s listed. Check for old debts.'],
		['Spinout', 'Going public', 'Putting one project into a new company, and giving its shares to the old one’s holders', 'Often done when the market isn’t giving a project any credit.'],
		['Escrow', 'Going public', 'Insiders’ shares locked up and let go bit by bit', 'So founders can’t sell on day one.'],
		['Seed round', 'Going public', 'The first money from outside, at the lowest price', 'Cheap shares, bought when there’s least to go on.'],
		// Rules
		['Qualified person', 'Rules', 'QP: an engineer or geoscientist, licensed, with 5 years or more of experience that fits', 'All technical disclosure rests on one. They’re named in every release.'],
		['Technical report', 'Rules', 'The full public report on a property, to National Instrument 43-101', 'Needed for a listing, for a first resource, and for big changes. Usually within 45 days of the news.'],
		['Material', 'Rules', 'Would reasonably be expected to move the share price', 'A discovery hole is. So can be a bad one.'],
		['Material change', 'Rules', 'Something new in the business that’s material. It has to be announced right away', 'With a report filed within 10 days.'],
		['Insider', 'Rules', 'Directors, senior officers, and anyone with over 10% of the votes', 'They report trades within 5 days. But the ban on trading with secret news covers everyone who has it.'],
		['Tipping', 'Rules', 'Telling someone material news before it’s public', 'As illegal as trading on it, even if you make nothing.'],
		['Blackout', 'Rules', 'A time when people in the know mustn’t trade', 'Starts before assays come back, not after.'],
		['Selective disclosure', 'Rules', 'Giving some people news before the rest', 'Watch what you say on site visits, and in the core shack.'],
		['Early warning', 'Rules', 'Anyone who reaches 10% has to say so publicly', 'Then again at each further 2%.'],
		['Control person', 'Rules', 'Someone with enough votes to steer the company: 20% is taken as enough', 'A financing that makes one needs shareholders to agree.'],
		['Going concern note', 'Rules', 'A warning in the accounts that the company may not be able to carry on', 'Nearly every junior has one. How many months of cash is the real question.'],
		// The ground
		['Option', 'The ground', 'The right to earn a share of a property, by paying and spending over some years', 'You can walk away. You keep nothing if you stop early.'],
		['Earn-in', 'The ground', 'The same idea: spend so much, get so much of the project', 'Often in steps: 51%, then 70%.'],
		['Joint venture', 'The ground', 'Two or more companies own a project together, and pay their share', 'JV for short. One is the operator.'],
		['Operator', 'The ground', 'The partner that runs the work', 'It usually charges a fee of 5 to 10% for that.'],
		['Cash call', 'The ground', 'The bill for your share of the next program', 'Don’t pay, and you’re diluted.'],
		['Free carry', 'The ground', 'Keeping a share without paying, up to some point', '“Carried to production” is the best kind.'],
		['Area of interest', 'The ground', 'New claims staked nearby become part of the deal', 'Check the map before you stake anything.'],
		['Prospect generator', 'The ground', 'A company that finds projects, and gets partners to pay for the drilling', 'Less dilution, and a smaller piece of any win.'],
		['Work commitment', 'The ground', 'Spending you’ve promised, by a date', 'It’s in the option. The geologist’s budget has to meet it.'],
		// Royalties, streams and debt
		['NSR royalty', 'Royalties and debt', 'Net smelter return: a percent of what the metal sells for, after smelting and shipping', 'Usually 1 to 3%. It stays with the ground, whoever owns it.'],
		['Buyback', 'Royalties and debt', 'The right to buy back part of a royalty for a set price', 'Worth a lot later. Fight for it early.'],
		['Stream', 'Royalties and debt', 'Cash now, for the right to buy some of the metal later at a low, set price', 'Often for the by-product, like silver from a copper mine.'],
		['Offtake', 'Royalties and debt', 'A promise to buy what the mine makes', 'Banks like to see one. Buyers may lend, too.'],
		['Convertible debenture', 'Royalties and debt', 'A loan that can be turned into shares', 'Fine if the price goes up. A burden if it doesn’t.'],
		['Bridge loan', 'Royalties and debt', 'A short loan until the next financing', 'Dear, and often secured on the project.'],
		['Project finance', 'Royalties and debt', 'Bank debt paid back out of the mine’s own cash', 'It takes a feasibility study, permits, and more equity than you’d like.'],
		['Covenant', 'Royalties and debt', 'A promise to a lender, like keeping so much cash', 'Break one, and they can call the loan.'],
		['Strategic investor', 'Royalties and debt', 'A bigger miner or a buyer of metal that takes a stake', 'Often up to 19.9%, to stay under the takeover line.'],
		// The end
		['Takeover bid', 'Takeovers', 'An offer straight to the shareholders to buy their shares', 'Crossing 20% makes it one. It stays open 105 days, and needs more than half.'],
		['Plan of arrangement', 'Takeovers', 'A friendly merger, voted on by shareholders and approved by a court', 'How most friendly deals get done. Usually needs two-thirds of the votes.'],
		['Premium', 'Takeovers', 'How far above the market price an offer is', '30 to 50% isn’t unusual.'],
		['Poison pill', 'Takeovers', 'A plan that floods the market with shares if someone creeps past 20%', 'Its proper name is a shareholder rights plan.'],
		['Contingent value right', 'Takeovers', 'A promise of more later, if something good happens', 'Used when the two sides can’t agree on what a deposit is worth.'],
	].map(([name, group, means, note]) => ({ id: name.toLowerCase().replace(/[^a-z0-9]+/g, '-'), name, group, means, note }));
	const STAGES = [
		['idea', 'An idea and some claims', 'Reading old reports, staking, prospecting', 'Is there a reason to look here?', 'Founders, and people who know them', 'Tens to hundreds of thousands', 'Founders’ shares, seed shares, prospector grants', 'Claims, a map and a story', 'Nearly certain to fail, and cheap to try'],
		['early', 'Early exploration', 'Mapping, sampling, geophysics, first holes', 'Is there anything here at all?', 'Friends, accredited investors, flow-through funds', 'Hundreds of thousands to a few million', 'Private placements, flow-through, an option to a bigger partner', 'A 43-101 report on the property, to get listed', 'Most stop here'],
		['discovery', 'Discovery', 'Follow-up drilling, step-outs', 'How big could it be?', 'Resource funds, newsletter readers, maybe a major', 'Several million to tens of millions', 'Brokered and LIFE placements, a strategic investor', 'News releases, and a QP behind each one', 'Prices swing on every hole'],
		['resource', 'Resource and first study', 'Infill drilling, metallurgy, a preliminary economic assessment', 'Is it worth more than it costs?', 'Funds, majors, royalty companies', 'Tens of millions', 'Bought deals, early royalties, a joint venture', 'A resource estimate and a PEA', 'The excitement fades, and the work gets dearer'],
		['studies', 'Prefeasibility and feasibility', 'Reserves, engineering, permits, baseline studies', 'Can it really be built, and will they let you?', 'Bigger funds, strategics, governments', 'Tens to over a hundred million', 'Prospectus offerings, a strategic stake, streams', 'Feasibility study, permits, agreements with communities', 'Slow and quiet. The market gets bored'],
		['build', 'Construction', 'Building the mine and mill', 'Will it come in on time and on budget?', 'Banks, stream and royalty companies, shareholders', 'Hundreds of millions to billions', 'Project debt, streams, offtake loans, equity', 'Loan agreements and an independent engineer', 'Overruns. Going back for more money at the worst time'],
		['mine', 'Production', 'Mining, and exploring near the mine', 'Does it make money?', 'Itself, at last', 'From its own cash', 'Cash flow, bank lines, bonds', 'Quarterly results', 'Prices and grade'],
	].map(([id, name, work, asks, from, size, how, papers, risk]) => ({ id, name, work, asks, from, size, how, papers, risk }));
	const WAYS = [
		['seed', 'Seed shares', 'shares', 'Cheap shares, sold before the company is listed', 'Founders, family and friends', 'At the very start', 'A big slice, for little money', 'They set a low price that later buyers will see'],
		['placement', 'Private placement', 'shares', 'New shares or units, sold straight to buyers', 'Accredited investors, insiders, funds', 'Any time after listing, and before', 'Sold below the market, often with warrants. Fees of about 7%', 'Four-month hold, then possible selling'],
		['flow', 'Flow-through shares', 'shares', 'Shares that carry the tax deductions from exploring in Canada', 'High earners, and funds that pool them', 'While there’s exploration to do in Canada', 'Usually sells above the market price', 'Must go on qualifying work, by a deadline. Buyers often sell once they have the tax break'],
		['life', 'LIFE offering', 'shares', 'A listed company sells to anyone with a short document', 'Anyone, including small investors', 'Listed for a year, with filings up to date', 'Cheaper and faster than a prospectus', 'No hold, so buyers can sell the same day'],
		['bought', 'Bought deal', 'shares', 'A dealer buys it all, then sells it on', 'Funds, through the dealer', 'When a company’s big enough, or the news is good', 'About 6%, and a discount', 'The price drops to the deal price the next morning'],
		['rights', 'Rights offering', 'shares', 'Every holder may buy more, in proportion', 'The shareholders you already have', 'When you want to be fair, or have no other choice', 'Low fees, often a deep discount', 'Those who don’t take part are diluted'],
		['option', 'Option or joint venture', 'project', 'A partner pays for the work, and earns part of the project', 'Majors and mid-sized miners', 'When drilling costs more than your company can raise', 'A share of the project, often the bigger one', 'You lose control. If they walk, people wonder why'],
		['royalty', 'Selling a royalty', 'project', 'Cash now, for a percent of future sales', 'Royalty companies, and early on, private buyers', 'Any stage, once someone believes in it', 'A cut of revenue, forever', 'It comes off the top, even in bad years. Too many can kill a mine'],
		['stream', 'Stream', 'project', 'A big cheque up front, for metal later at a low price', 'Streaming companies', 'Near construction', 'A share of the metal, for the life of the mine', 'Great when prices are low, painful when they’re high'],
		['strategic', 'Strategic investor', 'shares', 'A bigger miner or a metal buyer takes a stake', 'Majors, car and battery makers, state companies', 'After a discovery', 'Often a premium, plus rights: a board seat, a first look', 'Others may stay away, thinking the company’s spoken for'],
		['convertible', 'Convertible debenture', 'debt', 'A loan that can turn into shares', 'Funds and lenders', 'When shares are too cheap to sell', 'Interest, and shares later', 'If the price falls it has to be paid back, with money you don’t have'],
		['debt', 'Project debt', 'debt', 'Bank loans paid back out of the mine’s cash', 'Banks, export agencies', 'With a feasibility study and permits', 'Interest, and strict promises', 'They want equity in first, and get paid before shareholders do'],
		['grant', 'Grants and incentives', 'project', 'Governments pay back part of the cost', 'Provinces, territories and Ottawa', 'Early exploration, mostly', 'Paperwork', 'Usually paid after you’ve spent. Budgets run out'],
	].map(([id, name, kind, what, who, when, cost, trouble]) => ({ id, name, kind, what, who, when, cost, catch: trouble }));
	const CAST = [
		['board', 'Management and board', 'Decide what to do, and raise the money', 'A rising price, and to keep going'],
		['dealer', 'Investment dealer', 'Finds buyers and sells them the shares', 'Fees, and deals that work, so the next one sells'],
		['fund', 'Resource fund', 'Buys big pieces of financings', 'A good price, warrants, and a way out'],
		['retail', 'Retail investor', 'Buys on the market, from a phone', 'News, and a story that’s easy to tell'],
		['strategic', 'Major miner', 'Takes a stake, options a project, or buys the lot', 'Deposits big enough to matter to it'],
		['royalty', 'Royalty company', 'Pays now for a cut later', 'Good ground, with somebody else paying for it'],
		['lawyer', 'Securities lawyer', 'Writes the documents and keeps you legal', 'No surprises'],
		['exchange', 'Exchange and regulators', 'Set the rules, and check the filings', 'Investors told the truth, all at the same time'],
		['analyst', 'Analysts and newsletter writers', 'Tell others what they think of you', 'To be right. Some are paid by the company, and must say so'],
		['geologist', 'You', 'Find it, prove it, and say honestly what it is', 'To drill the next hole'],
	].map(([id, name, does, wants]) => ({ id, name, does, wants }));
	const DISCOUNTS = [[0.5, 0.25], [2, 0.2], [Infinity, 0.15]], FLOOR = 0.05;
	const lowest = price => price <= FLOOR ? Math.max(0.01, price) : Math.max(FLOOR, price * (1 - DISCOUNTS.find(([to]) => price <= to)[1]));
	const PROVINCES = [
		['sk', 'Saskatchewan', 47.5, 30, 'For people who live here, and work done here'], ['mb', 'Manitoba', 50.4, 30, 'For people who live there, and work done there'], ['bc', 'British Columbia', 53.5, 20, 'For people who live there, and work done there'], ['on', 'Ontario', 53.53, 5, 'For people who live there, and work done there. This one’s refundable'], ['ab', 'Alberta', 48, 0, 'No provincial credit'],
	].map(([id, name, top, credit, note]) => ({ id, name, top, credit, note }));
	const LIFE = { base: 25e6, share: 0.2, most: 50e6 }, lifeLimit = cap => Math.min(LIFE.most, Math.max(LIFE.base, cap * LIFE.share));
	return { CHECKED, TERMS, STAGES, WAYS, CAST, DISCOUNTS, FLOOR, PROVINCES, lowest, lifeLimit, find: (list, id) => list.find(one => one.id === id), term: name => TERMS.find(one => one.name === name) };
})();
