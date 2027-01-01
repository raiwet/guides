// The lessons, in order. Nothing here touches the page.
//   id, title, about     about is the line under its name in the list
//   parts                what's in it, top to bottom: { text }, { heading }, { list } or
//                        { explore, start }: something to play with, from explorers.js
//   check                a question at the end: ask, and choices as [text, isRight, why]. The right one goes first
//   practice, tool       the kinds of problem, and the tool, that go with it
const Lessons = (function () {
	const PARTS = [
		{ title: 'Overview', lessons: [
			{ id: 'what', title: 'The life of a mine', about: 'From an idea to long after the last truck', parts: [
				{ text: 'A mine is open for ten to fifty years. But its whole life is much longer. It starts with someone choosing a piece of ground, and ends with someone testing the water decades after everyone’s gone.' },
				{ explore: 'valley', start: { step: 0 } },
				{ text: 'This guide goes through all of it, in order. It covers what happens at each stage, what has to be decided, who decides, and what the geologist does.' },
				{ text: 'Other guides go deeper on some parts: <a href="/guides/mining-finance/">Mining Finance</a> on raising money, <a href="/guides/resource-estimation/">Resource Estimation</a> on the numbers, and <a href="/guides/commodity/">Commodity</a> on processing and prices.' },
			], check: { ask: 'When does a mine’s life end?', choices: [['When the closed site no longer needs care, if it ever does', true, 'Some need looking after with no end date.'], ['When the ore runs out', false, 'Closing and watching it can take decades more.'], ['When the company sells it', false, 'It only changes hands.']] }, practice: ['stages'], tool: 'stage' },
			{ id: 'stages', title: 'The stages', about: 'Nine steps, and the question each one answers', parts: [
				{ explore: 'stage', start: { id: 'before' } },
				{ text: 'Each stage answers one question, and costs about ten times the one before it. So you ask the cheap questions first.' },
				{ text: 'They <b>overlap</b>. Baseline studies start during exploration. Exploration goes on while the mine runs. Closing starts on the first day, if it’s done well.' },
			], check: { ask: 'Which question does resource drilling answer?', choices: [['How much is there, and how good is it?', true, 'The answer is a mineral resource.'], ['Is anything there?', false, 'That’s exploration.'], ['Could it make money?', false, 'That’s for the studies.']] }, practice: ['stages'], tool: 'stage' },
			{ id: 'gates', title: 'Stage gates', about: 'Go, wait, change or stop', parts: [
				{ text: 'Between stages, good companies stop and decide. That’s a <b>stage gate</b>. The project has to earn its next round of money.' },
				{ list: ['<b>Go:</b> the answer was good enough.', '<b>Wait:</b> it’s good, but not at today’s price.', '<b>Change:</b> smaller, larger, or a different method.', '<b>Stop:</b> sell it or drop it.'] },
				{ text: 'The hardest one is <b>stop</b>. People have given years to it, and money’s been spent. But that money’s gone either way. The only question is whether the <b>next</b> dollar is a good one.' },
				{ explore: 'decide', start: { at: 20 } },
				{ text: 'The choices that matter most are made early, when little’s been spent and little’s known. That’s the strongest reason to do early studies well.' },
			], check: { ask: '$40 million has been spent, and new drilling shows half the ore isn’t there. What should decide what happens next?', choices: [['Whether what’s left is worth the money still to spend', true, 'What’s spent is gone, whatever you choose.'], ['The $40 million, which would be wasted', false, 'It’s spent in every version of the future.'], ['How long people have worked on it', false, 'It’s hard on them, but it isn’t a reason.']] }, practice: ['stages'], tool: 'stage' },
			{ id: 'time', title: 'How long it takes', about: 'About 16 years, and often longer', parts: [
				{ text: 'S&P Global follows mines around the world. In its 2026 study, the average from <b>discovery to production was 16 years</b>, over 232 projects. For ones that hadn’t opened yet, it was heading toward 30.' },
				{ explore: 'clock', start: { explore: 4, study: 8, build: 3 } },
				{ text: 'It’s getting longer. Mines that opened in the 1990s took about 6 years. Most of the added time is before building starts: drilling, studies, approvals, and waiting for money.' },
				{ text: 'In a 2024 report, Canada’s average was 27 years, when projects still waiting were counted. Building is usually the shortest part, at two to four years.' },
			], check: { ask: 'Where does most of the time go?', choices: [['Before construction', true, 'Drilling, studies, approvals and financing.'], ['Construction', false, 'That’s usually two to four years.'], ['Ramp-up', false, 'That’s a year or two.']] }, practice: ['times'], tool: 'timeline' },
			{ id: 'odds', title: 'The odds', about: 'Hundreds of prospects for each mine', parts: [
				{ explore: 'odds', start: { find: 5, size: 15, build: 40 } },
				{ text: 'Nobody has one true number. People quote anything from 1 in 100 to 1 in 1,000 or worse, depending on what they count as a prospect. But it always narrows like this.' },
				{ text: 'So exploration companies hold many prospects, test each one cheaply, and drop most of them. <b>Dropping one is the usual result</b>, and not a failure.' },
				{ text: 'Near an existing mine, the odds are better. That’s called <b>brownfield</b>. Far from any is <b>greenfield</b>.' },
			], check: { ask: 'One in 20 prospects gets a good hit, 1 in 10 of those is large enough, and half of those get built. What are the odds for one prospect?', choices: [['1 in 400', true, '20 × 10 × 2.'], ['1 in 32', false, 'That adds them. Multiply.'], ['1 in 200', false, 'That leaves out the last step.']] }, practice: ['odds'], tool: 'odds' },
		] },

		{ title: 'Before exploration', lessons: [
			{ id: 'choose', title: 'Choosing what to look for, and where', about: 'The decision that shapes all the others', parts: [
				{ text: 'Before anyone stakes a claim, someone picks a <b>commodity</b>, a <b>deposit type</b> and a <b>region</b>. It’s the cheapest decision in the whole business, and one of the most important.' },
				{ list: ['<b>Will people want it in 15 years?</b> That’s when it would be sold.', '<b>Is the geology right?</b> Look for districts that already have some.', '<b>How large would it have to be?</b> A find that’s good in Timmins might be useless on Baffin Island.', '<b>Can you get permission?</b> Look at how the last three projects there went.', '<b>Can you afford the answer?</b> A small company can test a gold vein. A deep potash bed takes a giant.'] },
				{ text: 'Write down the <b>smallest deposit worth finding</b> there. It tells you how far apart to drill, and when to stop.' },
				{ text: 'The <a href="/guides/mineral-systems/">Mineral Systems Guide</a> is about picking a district, and the <a href="/guides/commodity/">Commodity Guide</a> is about what’s worth looking for.' },
			], check: { ask: 'Why decide on a smallest worthwhile size before you start?', choices: [['It tells you how to drill, and when to walk away', true, 'You don’t need to chase something that could never pay.'], ['The law requires it', false, 'It’s only good practice.'], ['So you can announce it', false, 'You’d have nothing to announce.']] }, practice: ['before'] },
			{ id: 'desktop', title: 'The desktop study', about: 'What’s already known, before you go', parts: [
				{ explore: 'set_desk', start: { which: 'Assessment files' } },
				{ text: 'Most ground worth looking at has been looked at before. In Saskatchewan, companies have had to hand in their work for decades, and nearly all of it’s free to read.' },
				{ text: 'The question isn’t only what they found. It’s <b>why they stopped</b>. Gold was US$35 an ounce until the late 1960s. A hole that was worthless then might not be now.' },
			], check: { ask: 'An old report has a good drill hole that nobody followed up. What should you find out first?', choices: [['Why they stopped', true, 'Money, price, land or rock. Only the last one is bad news.'], ['Who logged it', false, 'Useful, but later.'], ['How to repeat the hole', false, 'That’s costly. Read first.']] }, practice: ['before'] },
			{ id: 'land', title: 'Rights to the land', about: 'Claims, leases and the surface', parts: [
				{ explore: 'set_rights', start: { which: 'A mineral claim' } },
				{ text: 'Having the right to look isn’t the right to mine, and neither is the right to be on the surface. They come separately, and often from different people.' },
				{ text: 'Check for what’s already attached: old <b>royalties</b>, partners, and agreements with communities. They stay with the ground when it’s sold.' },
				{ text: 'The <a href="/guides/reporting/">Reporting Guide</a> covers keeping claims in good standing, and the <a href="/guides/land-survey/">Land Survey Guide</a> covers how they’re described.' },
			], check: { ask: 'You hold a mineral claim in northern Saskatchewan. Can you start a small mine on it?', choices: [['No. You need a lease, approvals and the right to the surface', true, 'A claim is only for exploring.'], ['Yes, if it’s small', false, 'Size doesn’t change what a claim allows.'], ['Yes, after one good hole', false, 'Nothing changes automatically.']] }, practice: ['before'], tool: 'approvals' },
			{ id: 'people', title: 'Talking to people first', about: 'Before the first helicopter', parts: [
				{ text: 'Somebody lives, hunts, traps or prays there. They’ll be there long after you’ve gone. The first thing they learn about you is whether you <b>called before you came</b>.' },
				{ list: ['<b>Find out who:</b> First Nations, Métis locals, northern villages, trappers, outfitters and cabin owners.', '<b>Go in person,</b> early, and with someone who can make decisions.', '<b>Ask</b> what matters, where not to go, and when.', '<b>Say what you don’t know.</b> Most exploration finds nothing, so don’t promise jobs.', '<b>Go back,</b> even with no news. Tell them when you’ve left, too.'] },
				{ text: 'How an exploration crew behaves can decide whether a mine’s possible twenty years later. A messy camp or a broken promise is remembered.' },
				{ text: 'The <a href="/guides/indigenous-history/">Indigenous History Guide</a> has the history behind this.' },
			], check: { ask: 'A small company has one summer of sampling planned, and no drilling. When should it contact the nearest community?', choices: [['Before the crew arrives', true, 'It costs little, and it sets the tone for everything after.'], ['Once it has a discovery', false, 'By then, they’ve seen helicopters for two years.'], ['When the law requires it', false, 'That’s the least you can do, and not the best.']] }, practice: ['before', 'people'] },
			{ id: 'early', title: 'Collecting baseline from the start', about: 'Cheap now, and impossible later', parts: [
				{ text: 'You can’t go back in time to test the water. Once roads and drills arrive, “before” is over.' },
				{ list: ['A few <b>water samples</b> each season from nearby lakes and creeks', '<b>Photos</b> of each site, before and after', '<b>Weather and ice</b> dates', '<b>Groundwater</b> levels in a few holes, rather than cementing them all', 'Where you saw <b>animals</b>, and when'] },
				{ text: 'It’s cheap during exploration. If there’s ever a mine, it could save a year. And if a lake already has high arsenic from its own rock, you’ll be glad you can show it.' },
			], check: { ask: 'Why test the water during exploration, if there might never be a mine?', choices: [['It shows what was natural, and you can’t get it later', true, 'It also protects you if someone asks what you did.'], ['It finds ore', false, 'Sometimes it helps, but that isn’t why.'], ['It’s required for a claim', false, 'It usually isn’t. That’s why people skip it.']] }, practice: ['before', 'baseline'] },
		] },

		{ title: 'From discovery to resource', lessons: [
			{ id: 'explore', title: 'Exploration', about: 'Getting smaller and more certain', parts: [
				{ text: 'Exploration is a funnel. It starts with a whole district and cheap methods, and ends with a few hectares and a drill.' },
				{ list: ['<b>Regional:</b> airborne surveys, lake sediments and till. Dollars for each square kilometre.', '<b>Local:</b> mapping, soils and ground geophysics. Hundreds to thousands.', '<b>Drilling:</b> hundreds of dollars for each metre.'] },
				{ explore: 'valley', start: { step: 1 } },
				{ text: 'Each step should make the next one smaller. If you can’t say what a survey would change, don’t pay for it.' },
				{ text: 'The <a href="/guides/drill-planning/">Drill Planning and Targeting Guide</a> covers choosing where to drill.' },
			], check: { ask: 'What makes a survey worth paying for?', choices: [['Its result could change what you do next', true, 'If you’d drill the same hole either way, skip it.'], ['It makes a good map', false, 'Maps are nice, but they aren’t decisions.'], ['Other companies do it', false, 'They may have different questions.']] }, practice: ['stages', 'before'] },
			{ id: 'discovery', title: 'Discovery', about: 'One hole, and what it does and doesn’t mean', parts: [
				{ text: 'A discovery hole is the most exciting day in exploration. It’s also <b>one hole</b>. It could be the edge of something huge, or all there is.' },
				{ list: ['<b>Check it.</b> Look at the core again, and check the standards before anyone says anything.', '<b>Keep quiet.</b> If the company’s listed, you know something the market doesn’t.', '<b>Step out.</b> Drill far enough away to learn something.', '<b>Look after the land.</b> Is the ground around it yours? Stake it before you announce.'] },
				{ text: 'Most discoveries never become mines. Many are too small, too deep or too poor. Nobody’s done anything wrong.' },
			], check: { ask: 'Your hole hits 20 m of ore, 200 m from the edge of your claims, and it dips toward the edge. What’s urgent?', choices: [['Securing the ground next door', true, 'Once it’s announced, someone else will stake it.'], ['A second hole beside the first', false, 'You’d learn little. Step out.'], ['A feasibility study', false, 'That’s years away.']] }, practice: ['stages', 'before'] },
			{ id: 'define', title: 'Drilling it off', about: 'From one hole to a resource', parts: [
				{ text: 'Next comes finding its edges, and filling in between. Holes go in on a grid, often 50 to 100 m apart at first. Then closer.' },
				{ explore: 'valley', start: { step: 2 } },
				{ text: 'The closer they are, the more certain you get: <b>inferred</b>, then <b>indicated</b>, then <b>measured</b>. Only the last two can become reserves.' },
				{ text: 'Don’t drill it all to “measured”. It’s costly, and the first five years of mining matter most. That’s what has to pay back the loan.' },
				{ text: 'These holes have other jobs. Plan for <b>ground strength, water, metallurgy and acid rock</b> from the same core, while the rig’s there.' },
			], check: { ask: 'Which part of a deposit most needs close drilling?', choices: [['The part that’d be mined first', true, 'Its grade pays back the loan.'], ['The deepest part', false, 'It may not be mined for twenty years.'], ['All of it, equally', false, 'That costs far more than it’s worth.']] }, practice: ['resource'] },
			{ id: 'advanced', title: 'Advanced exploration', about: 'Going in before you’ve decided to mine', parts: [
				{ text: 'Sometimes core isn’t enough. You need tonnes of rock, or to see it underground.' },
				{ explore: 'set_advanced', start: { which: 'A bulk sample' } },
				{ text: 'In Saskatchewan, this has rules of its own. Waste rock, fuel and pumped water need <b>proper containment</b>, with approvals to build and to run it. You also need an approved closure plan and the money for it, <b>before</b> you start. Everything has to be sized for the test, and not for the mine you hope for.' },
				{ text: 'If the mine doesn’t go ahead, it all has to be taken out again.' },
			], check: { ask: 'Why might a diamond project need a bulk sample of thousands of tonnes?', choices: [['Diamonds are so rare that core holds too few to value', true, 'You need hundreds of carats to set a price.'], ['To start selling early', false, 'It’s a test. It rarely pays for itself.'], ['To find its edges', false, 'Drilling does that.']] }, practice: ['resource'], tool: 'approvals' },
			{ id: 'reserve', title: 'From resource to reserve', about: 'Modifying factors', parts: [
				{ text: 'A <b>resource</b> is rock that might be mined one day. A <b>reserve</b> is the part that a study shows you can mine, at a profit, with permission. What’s in between is called the <b>modifying factors</b>:' },
				{ list: ['<b>Mining:</b> what you can reach, and what waste comes with it', '<b>Processing:</b> how much metal comes out', '<b>Roads, power and water</b>', '<b>Money:</b> prices and costs', '<b>Law, people and the environment</b>'] },
				{ text: 'So a reserve can change with <b>no new drilling at all</b>. If the price falls or a permit’s refused, tonnes drop out. The rock’s the same.' },
				{ text: 'The <a href="/guides/resource-estimation/">Resource Estimation Guide</a> has the sums.' },
			], check: { ask: 'A company’s reserves fell by 30%, and no holes were drilled. How?', choices: [['Prices, costs or permits changed', true, 'A reserve is an economic idea, and not only a geological one.'], ['The metal leaked away', false, 'It’s still there.'], ['They must have lied before', false, 'It may have been right at the old price.']] }, practice: ['resource'] },
		] },

		{ title: 'Studies', lessons: [
			{ id: 'three', title: 'The three studies', about: 'Could it, which way, and should we?', parts: [
				{ explore: 'set_studies', start: { which: 'Scoping study' } },
				{ text: 'Each does the same job with more detail. The last one costs the most, often <b>2 to 4% of what the mine would cost</b> to build. It’s still cheap next to building the wrong one.' },
				{ explore: 'accuracy', start: { id: 'scoping' } },
				{ text: 'These ranges are typical. Each company and textbook has its own, so look for what the study says about itself.' },
			], check: { ask: 'Which study can be the first to declare reserves?', choices: [['Pre-feasibility', true, 'It’s the least that’s needed.'], ['A PEA', false, 'It can’t have reserves. It may include inferred resources.'], ['Only feasibility', false, 'Pre-feasibility is enough, under Canada’s rules.']] }, practice: ['studies'], tool: 'estimate' },
			{ id: 'pea', title: 'The scoping study, or PEA', about: 'A first look, on thin evidence', parts: [
				{ text: 'The first study asks whether it’s worth going on. It borrows costs from similar mines, and guesses at the method. In Canada, a published one is a <b>preliminary economic assessment</b>.' },
				{ text: 'It can use <b>inferred</b> resources, which are too uncertain for the later studies. So it has to carry a warning that it may never come true.' },
				{ list: ['<b>Good for:</b> finding what matters most, and choosing what to test next', '<b>Bad for:</b> deciding to build. Companies have gone straight from a PEA to construction. It often ends badly'] },
				{ text: 'Read one as a list of questions. What would have to be true for this to work?' },
			], check: { ask: 'A PEA shows a wonderful return, and 80% of its ore is inferred. What should you think?', choices: [['It’s a reason to drill, and not to build', true, 'Most of it is still a guess.'], ['It’s ready for a bank', false, 'Banks want reserves.'], ['It’s dishonest', false, 'It’s allowed, if it’s labelled.']] }, practice: ['studies'], tool: 'estimate' },
			{ id: 'tradeoffs', title: 'Pre-feasibility and trade-offs', about: 'Choosing one plan from many', parts: [
				{ text: 'Pre-feasibility is where the real design choices are made. Each one gets a <b>trade-off study</b>.' },
				{ explore: 'set_trade', start: { which: 'Open pit or underground' } },
				{ text: 'They push on each other. Going underground changes the tonnes, which changes the mill, which changes the power. So it goes around several times before it settles.' },
				{ text: 'By the end there should be <b>one plan</b>. Changing it during the next study is slow. Changing it during construction is a disaster.' },
			], check: { ask: 'When’s the best time to compare a pit with an underground mine?', choices: [['Pre-feasibility', true, 'There’s enough data to compare, and it’s still cheap to change.'], ['During construction', false, 'By then it costs millions to change.'], ['After the first ore', false, 'Too late.']] }, practice: ['studies'], tool: 'access' },
			{ id: 'feasibility', title: 'The feasibility study', about: 'The one that people lend against', parts: [
				{ text: 'This takes one plan and works it out in detail: drawings, quotes from suppliers, a schedule, staff, permits, and a year-by-year forecast of cash.' },
				{ list: ['<b>Reserves,</b> with a mine plan for each year', '<b>Test work</b> on every type of ore', '<b>Foundations</b> drilled where the mill and dam would go', '<b>Costs</b> from real quotes, usually good to about 15%', '<b>A schedule</b> with long-lead items on it', '<b>Closure,</b> with its cost'] },
				{ text: 'A bank’s own engineer then goes through it looking for holes. They’ll ask to see core.' },
				{ text: 'It goes out of date. Costs and prices from three years ago mean little, so old studies have to be <b>updated</b> before anyone builds from them.' },
			], check: { ask: 'A feasibility study from 2019 is all a company has. What needs doing before it builds?', choices: [['Updating costs and prices, at least', true, 'Building costs rose a great deal after 2020.'], ['Nothing. Feasibility is the highest level', false, 'It was right for 2019.'], ['Starting again from a PEA', false, 'The design may still be good.']] }, practice: ['studies'], tool: 'estimate' },
			{ id: 'team', title: 'Who works on a study', about: 'And what each one needs from the geologist', parts: [
				{ explore: 'set_team', start: { which: 'Mining engineer' } },
				{ text: 'The geologist’s model is under all of it. If it changes late, everyone’s work changes.' },
				{ text: 'The most useful thing you can do is <b>ask each of them early</b> what they’ll need from the core. A metallurgist wants whole intervals of each ore type, kept frozen if it’s sulphide. Once it’s split and been outside for a year, it’s too late.' },
			], check: { ask: 'Which should you ask before splitting the core?', choices: [['The metallurgist', true, 'Test work needs fresh core from each type of ore.'], ['The cost estimator', false, 'They work from everyone else’s numbers.'], ['The bank', false, 'They come later.']] }, practice: ['studies'] },
			{ id: 'types', title: 'Ore types and test work', about: 'Why averages hide trouble', parts: [
				{ text: 'A deposit isn’t one rock. Some parts are hard, some are oxidized, some have clay that plugs filters, or arsenic that smelters charge for. Each is an <b>ore type</b>, and each acts differently in the mill.' },
				{ text: 'One blended sample gives a comfortable average. The real mill gets them one after another, in the order they’re mined. If the first two years are the difficult type, the mine could fail before reaching the good part.' },
				{ list: ['<b>Map the types</b> in the model, along with grade. It’s called <b>geometallurgy</b>.', '<b>Test each one by itself.</b>', '<b>Look at what’s mined first.</b>'] },
				{ text: 'Your log is where it starts. “Clay, moderate, 42 to 51 m” could be worth millions.' },
			], check: { ask: 'Recovery averages 90% in tests, but the ore near surface gives 60%. Why does it matter so much?', choices: [['It’s mined first, when the loan has to be paid', true, 'The average comes too late to help.'], ['It doesn’t. The average is fine', false, 'Money comes in year by year.'], ['It’s heavier', false, 'That isn’t the trouble.']] }, practice: ['studies', 'resource'] },
			{ id: 'costs', title: 'Costs, and what gets left out', about: 'Capex, opex and the rest', parts: [
				{ list: ['<b>Capex:</b> what it takes to build.', '<b>Opex:</b> what it takes to run, usually for each tonne.', '<b>Sustaining capital:</b> new trucks, more tunnels and dam raises, every year.', '<b>Closure:</b> at the end, and some along the way.'] },
				{ heading: 'Often missed' },
				{ list: ['<b>Owner’s costs:</b> the company’s own team, insurance, land and training', '<b>Working capital:</b> months of running before the first cheque', '<b>Roads and power lines</b> beyond the property', '<b>The ramp-up,</b> when costs are full and sales aren’t', '<b>Taxes, royalties and community payments</b>'] },
				{ text: 'Then there’s <b>contingency</b>: 10 to 15% in a feasibility study, and more in the earlier ones. It isn’t a cushion to hope you’ll keep. It’s for things that always happen, without anyone knowing which.' },
			], check: { ask: 'A study shows no contingency, “because every item has been quoted”. Is that good?', choices: [['No. Something unplanned always comes up', true, 'Weather, ground, missed items and changes.'], ['Yes. It shows care', false, 'Quotes don’t cover what nobody thought of.'], ['Yes, if the company’s large', false, 'Large projects overrun more.']] }, practice: ['estimates'], tool: 'estimate' },
			{ id: 'value', title: 'What it’s worth', about: 'NPV, IRR and payback', parts: [
				{ text: 'All the years of spending and earning are boiled down to a few numbers:' },
				{ list: ['<b>NPV:</b> everything it earns minus everything it costs, with later money counted for less. Above zero is good.', '<b>IRR:</b> the yearly return. Many companies want over 15 to 20%.', '<b>Payback:</b> how many years of mining until the cost is covered. Banks like under four or so.'] },
				{ explore: 'worth', start: { over: 0, delay: 0, rate: 8 } },
				{ text: 'Try being 40% over budget and a year late. That’s close to what really happens. Being late hurts because <b>every later year moves</b> as well.' },
				{ text: 'The <a href="/guides/commodity/">Commodity Guide</a> explains discounting from the start.' },
			], check: { ask: 'Two mines cost the same and earn the same in total. One earns it faster. Which has the higher NPV?', choices: [['The faster one', true, 'Money sooner counts for more.'], ['The slower one', false, 'Its money comes later, so it’s worth less now.'], ['They’re the same', false, 'Only if time didn’t matter.']] }, practice: ['value'], tool: 'value' },
			{ id: 'stall', title: 'Why good projects wait', about: 'Most of them aren’t dead', parts: [
				{ explore: 'set_stall', start: { which: 'The price fell' } },
				{ text: 'McIlvenna Bay, southwest of Flin Flon, was found in 1988. It took 38 years to produce. The rock never changed. Prices, owners and money did.' },
				{ explore: 'tale_bay', start: { which: 'Discovery' } },
				{ text: 'That’s why old drill core and good records are worth keeping. Someone may need them in 30 years.' },
			], check: { ask: 'A deposit found in 1985 has had four owners and no mine. What does that tell you?', choices: [['Very little, until you know why each one stopped', true, 'It might only have needed a better price.'], ['It’s worthless', false, 'Many mines began this way.'], ['It’ll be a mine soon', false, 'Not without a reason that’s changed.']] }, practice: ['stall'], tool: 'cases' },
		] },

		{ title: 'Assessment, people and approvals', lessons: [
			{ id: 'baseline', title: 'Baseline studies', about: 'What’s there now, in every season', parts: [
				{ explore: 'set_baseline', start: { which: 'Surface water' } },
				{ text: 'Plan on <b>two or three years</b>. You can’t hurry a winter. If caribou surveys have to be done in February, missing one costs a year.' },
				{ text: 'The geologist’s part is the <b>rock</b>. Every type of waste needs testing, in proportion to how much of it there’ll be. That means keeping core that has no ore in it.' },
			], check: { ask: 'Which core should be kept for waste rock testing?', choices: [['The rock with no ore in it, of every type', true, 'Most of what’s dug up is waste.'], ['Only the ore', false, 'That goes to the mill.'], ['The best-looking pieces', false, 'They won’t represent the pile.']] }, practice: ['baseline'] },
			{ id: 'provincial', title: 'Environmental assessment in Saskatchewan', about: 'Permission in principle', parts: [
				{ text: 'Before a mine can get permits, it needs the Minister of Environment’s approval under the <b>Environmental Assessment Act</b>.' },
				{ list: ['<b>Technical proposal:</b> you describe it, and ask if it’s a “development”. A mine nearly always is.', '<b>Terms of reference:</b> what you’ll study.', '<b>Environmental impact statement:</b> the study itself. Often thousands of pages, and years of work.', '<b>Review:</b> government experts first, then the public.', '<b>Decision:</b> yes, yes with conditions, or no.'] },
				{ text: 'This is a yes to the <b>idea</b>. Permits to build and to run come after. And what you said in the statement becomes what you have to do.' },
				{ text: 'The <a href="/guides/environmental-science/">Environmental Science Guide</a> has what counts as a development.' },
			], check: { ask: 'The Minister approves your project. Can you start clearing?', choices: [['No. You still need permits and a surface lease', true, 'Approval of the project comes first. The rest follows.'], ['Yes', false, 'It’s one step of several.'], ['Yes, if it’s winter', false, 'The season doesn’t change that.']] }, practice: ['approvals'], tool: 'approvals' },
			{ id: 'federal', title: 'When Ottawa is involved', about: 'Size, fish and uranium', parts: [
				{ list: ['<b>Size:</b> a new metal mine or mill that handles <b>5,000 tonnes a day</b> or more is on the federal list for impact assessment. For rare earths, it’s 2,500. (As of September 2026.)', '<b>Fish:</b> harming fish habitat needs an authorization. Using a fish-bearing lake for tailings needs a change to federal rules.', '<b>Uranium:</b> the <b>Canadian Nuclear Safety Commission</b> licenses each step, with public hearings.', '<b>Federal land,</b> such as a reserve.'] },
				{ text: 'Potash and salt aren’t metals, so they’re usually left to the province. If the province’s review covers the same ground, Ottawa can accept it in place of its own.' },
				{ text: 'These rules change with governments. In October 2026 there was a draft agreement for Canada and Saskatchewan to do one review together. Check where it stands.' },
			], check: { ask: 'A new copper mine in Saskatchewan would mill 3,500 tonnes a day, and no lake has to be drained. What’s likely?', choices: [['A provincial assessment, and probably no federal one', true, 'It’s under 5,000 tonnes a day. Fish habitat could still need a federal permit.'], ['A federal one only', false, 'The province still has to approve it.'], ['Neither', false, 'A mine is nearly always a “development” here.']] }, practice: ['approvals'], tool: 'approvals' },
			{ id: 'consult', title: 'The duty to consult', about: 'The Crown’s duty, and the company’s part', parts: [
				{ text: 'When a decision could harm Aboriginal or treaty rights, the <b>Crown</b> has to consult first, and make changes where it should. The Supreme Court set that out in 2004, in the <b>Haida Nation</b> case. It applies even where rights haven’t been proven in court yet.' },
				{ list: ['It’s the <b>government’s</b> duty. It can hand parts of the work to a company, but not the responsibility.', 'How much is needed depends on <b>how strong the right is, and how serious the harm</b>.', 'It isn’t a <b>veto</b>. But it isn’t a formality either. Courts have cancelled approvals when it was done badly.'] },
				{ text: 'Saskatchewan’s policy was revised in 2023, and took effect on January 1, 2024. The Federation of Sovereign Indigenous Nations rejected it, and said First Nations hadn’t been properly heard. Companies working here should know both views.' },
				{ text: 'The best projects go well past the legal duty. The next lesson is about that.' },
			], check: { ask: 'Who’s responsible if consultation was poor?', choices: [['The Crown', true, 'But it’s the company’s approval that gets cancelled.'], ['The company', false, 'It may do much of the work, but the legal duty isn’t its own.'], ['The community', false, 'They’re the ones who are owed it.']] }, practice: ['people'] },
			{ id: 'agreements', title: 'Agreements with communities', about: 'Jobs, business, money and a say', parts: [
				{ text: 'Separate from any government process, companies and Indigenous communities sign their own contracts. They’re called <b>impact benefit agreements</b>, collaboration agreements or other names.' },
				{ explore: 'set_agreements', start: { which: 'Jobs and training' } },
				{ text: 'At Voisey’s Bay, it took years to reach agreements with the Innu Nation and Labrador Inuit. The mine opened in 2005, twelve years after the discovery. It’s often given as the example of why to start early, and to start with respect.' },
				{ text: 'Some communities now own <b>part of the project</b>. That changes the conversation, because they’re on both sides of the table.' },
			], check: { ask: 'What part of an agreement gets used the most?', choices: [['How the two sides meet and settle problems', true, 'Something always comes up over 20 years.'], ['The opening ceremony', false, 'It’s one day.'], ['The clause on what happens if the price doubles', false, 'Useful, but rare.']] }, practice: ['people'], tool: 'cases' },
			{ id: 'permits', title: 'Permits and leases', about: 'Dozens of them, from many offices', parts: [
				{ explore: 'set_permits', start: { which: 'Ministry of Environment' } },
				{ text: 'A mine here needs dozens. In Saskatchewan, the main ones are an approval to <b>construct</b> each pollutant control facility, another to <b>operate</b> it, a <b>surface lease</b> and a <b>water rights licence</b>.' },
				{ text: 'Keep them in one table: what it’s for, who issued it, when it ends, what it makes you do, and who’s in charge of it. Missing a report is the easiest way to get in trouble.' },
				{ text: 'Stopping for more than <b>180 days in a row</b> needs permission too.' },
			], check: { ask: 'The mill is built under a construction approval. Can it start running?', choices: [['Not until there’s an approval to operate', true, 'They’re separate, and the closure plan and money must be in place.'], ['Yes', false, 'Building and running are two approvals.'], ['Yes, for 180 days', false, 'That number’s about stopping, and not starting.']] }, practice: ['approvals'], tool: 'approvals' },
			{ id: 'uranium', title: 'Uranium: one more regulator', about: 'How Rook I got its licence', parts: [
				{ explore: 'tale_rook', start: { which: 'Discovery' } },
				{ text: 'A uranium mine needs a <b>federal licence</b> for each step: to prepare the site and build, then to operate, then to decommission. Each one comes with a public hearing.' },
				{ text: 'Rook I’s licence is for building only. Before it can mine, the company has to go back and ask again.' },
				{ text: 'The regulator looks at radiation, and at nearly everything else: training, fire, security, packaging, and whether the company can pay to close it.' },
			], check: { ask: 'NexGen got its licence in March 2026. What did it allow?', choices: [['Preparing the site and building', true, 'Operating needs another.'], ['Mining and milling', false, 'That’s a later licence.'], ['Exploring', false, 'It had been doing that since 2013 or so.']] }, practice: ['approvals'], tool: 'cases' },
			{ id: 'rules', title: 'How the rules got here', about: 'Each one was written after something went wrong', parts: [
				{ explore: 'tale_rules', start: { which: 'Dig and leave' } },
				{ text: 'It’s easy to complain about paperwork. But nearly every rule traces back to a real place: a lake, a town or a dam.' },
			], check: { ask: 'What did Saskatchewan start to require in 1996?', choices: [['An approved closure plan, and money for it, at every mine', true, 'So that the public isn’t left with the bill.'], ['Environmental assessment', false, 'That Act is from 1980.'], ['A world tailings standard', false, 'That was 2020.']] }, practice: ['order', 'approvals'] },
		] },

		{ title: 'The decision to build', lessons: [
			{ id: 'decision', title: 'The final investment decision', about: 'When a board says yes', parts: [
				{ text: 'The studies are done and the approvals are in. Now a board has to commit hundreds of millions of dollars, or billions. It’s called the <b>final investment decision</b>, or FID.' },
				{ heading: 'What should be in hand' },
				{ list: ['A <b>current</b> feasibility study', 'The <b>main permits,</b> and agreements with communities', '<b>All the money,</b> with some to spare', '<b>A team</b> that’s built one before', '<b>Design</b> far enough along: a third or more', '<b>A buyer</b> for what it makes, if it isn’t sold on an open market'] },
				{ text: 'Starting without one of these is common. It’s also behind many of the worst overruns.' },
			], check: { ask: 'Everything’s ready, but only 80% of the money. Should it start?', choices: [['No. Running out partway is the worst place to be', true, 'You’d have to raise the rest at any price.'], ['Yes, the rest will come', false, 'Lenders know when you’re desperate.'], ['Yes, if it skips contingency', false, 'Then it’s even shorter.']] }, practice: ['decision'], tool: 'value' },
			{ id: 'paying', title: 'Where the money comes from', about: 'In layers', parts: [
				{ text: 'Large companies pay from what they already earn. Small ones have to piece it together: shares, bank loans, a <b>stream</b> or <b>royalty</b>, a loan from the buyer, equipment leases, or a government fund. Or they sell the project to someone who can afford it.' },
				{ text: 'Being bought is the usual ending for a small company’s good project. Eldorado Gold bought Foran in April 2026, two months before McIlvenna Bay made its first concentrate.' },
				{ text: 'Each lender sets conditions. So by the time it opens, several people have a say in how the mine’s run.' },
				{ text: 'The <a href="/guides/mining-finance/">Mining Finance Guide</a> goes through each kind.' },
			], check: { ask: 'What usually happens to a small company with a very good project?', choices: [['A larger one buys it', true, 'Building takes money and people it doesn’t have.'], ['It builds the mine alone', false, 'Some do, but it’s rare and hard.'], ['The government takes over', false, 'Not here.']] }, practice: ['decision'] },
			{ id: 'overruns', title: 'Why mines cost more than planned', about: 'Most do, and by a lot', parts: [
				{ text: 'McKinsey looked at 80 large mining projects. <b>83% had cost or schedule trouble</b>, and overruns averaged more than 40%. A study by Export Development Canada found 37%, over 78 projects. Larger ones did worse.' },
				{ explore: 'worth', start: { over: 40, delay: 1, rate: 8 } },
				{ list: ['<b>Hope:</b> everyone at the table wants it to go ahead.', '<b>Too little design</b> before the promise was made.', '<b>Changes</b> after building starts.', '<b>Everyone building at once,</b> when prices are high, so steel and welders cost more.', '<b>Ground:</b> water, weak rock or a missing layer. That one’s ours.'] },
				{ text: 'Jansen’s first stage went from US$5.7 billion to <b>US$8.4 billion</b>. BHP is one of the largest and most experienced miners in the world.' },
				{ text: 'A good habit is to look up what <b>similar mines really cost</b>, rather than building up from your own plan. It’s called the outside view.' },
			], check: { ask: 'What’s the best check on a cost estimate?', choices: [['What similar mines actually cost in the end', true, 'They include all the surprises that plans leave out.'], ['More decimals', false, 'That only looks exact.'], ['Asking the team that wants to build it', false, 'They’re hopeful. It’s part of the trouble.']] }, practice: ['estimates', 'value'], tool: 'value' },
		] },

		{ title: 'Building it', lessons: [
			{ id: 'contracts', title: 'Who builds it', about: 'Contracts, and who carries the risk', parts: [
				{ explore: 'set_contract', start: { which: 'EPCM' } },
				{ text: 'Every contract is a deal about <b>risk</b>. If the ground’s worse than expected, who pays? A builder who has to take that risk will charge for it, or argue later.' },
				{ text: 'That’s where the geologist’s report comes back. If it said “good rock” and the crew finds mud, it’ll be read out in front of lawyers. Say what you know, and say what you don’t.' },
			], check: { ask: 'A fixed-price contract is signed when the design’s 15% done. What’s likely?', choices: [['Fights over every change', true, 'Nobody knew what the price was for.'], ['A bargain', false, 'The builder has either padded it or misjudged it.'], ['It finishes early', false, 'Not because of that.']] }, practice: ['building'] },
			{ id: 'order', title: 'The order of work', about: 'What has to come before what', parts: [
				{ explore: 'set_build', start: { which: 'Roads and camp' } },
				{ text: 'The jobs that set the finish date are the <b>critical path</b>. Lose a day there, and you’ve lost it for good. Lose a day somewhere else, and there may be slack.' },
				{ text: '<b>Long-lead items</b> get ordered first. Grinding mills, hoists and large transformers can take one to three years to arrive. So companies often have to pay for them before they’ve decided to build.' },
				{ text: 'In the north, <b>seasons</b> are on the critical path. Miss the ice road, and your steel waits a year or comes by air.' },
			], check: { ask: 'The transformer takes 30 months, and everything else takes 24. What sets the opening date?', choices: [['The transformer', true, 'It’s the critical path. Order it first.'], ['The mill building', false, 'It’s done before the power arrives.'], ['The average of the two', false, 'The longest chain decides.']] }, practice: ['building'], tool: 'timeline' },
			{ id: 'foundations', title: 'Ground under everything', about: 'Mills, dams and waste need geology too', parts: [
				{ text: 'The ore isn’t the only ground that matters. Mills shake. Dams are heavy. Waste piles weigh more than small mountains.' },
				{ list: ['<b>Condemnation drilling:</b> prove there’s no ore under the mill and waste piles.', '<b>Overburden:</b> till, clay, peat and permafrost, drilled and tested.', '<b>Weak layers:</b> a thin clay can let a whole dam slide.', '<b>Borrow:</b> where the clay, sand and gravel for dams and roads will come from.'] },
				{ text: 'At <b>Mount Polley</b> in 2014, a layer of glacial lake clay under the dam wasn’t recognized. Part of the dam slid on it, and about 25 million m³ of water and tailings poured out.' },
				{ text: 'For a geologist on the Prairies, glacial layers may be the most useful thing you know. The <a href="/guides/glacial/">Glacial Guide</a> can help you read them.' },
			], check: { ask: 'Why drill where you expect to find nothing?', choices: [['To be sure the mill isn’t being built on ore', true, 'And to learn what the ground’s like.'], ['To use up the budget', false, 'It has a real purpose.'], ['To keep the claims', false, 'It may count, but that isn’t why.']] }, practice: ['building'] },
			{ id: 'access', title: 'Ramps and shafts', about: 'Two ways down', parts: [
				{ explore: 'way', start: { kind: 'ramp', depth: 400 } },
				{ list: ['<b>Ramp:</b> starts quickly, and trucks drive straight out. But it’s about seven times as long as it is deep, and trucks burn fuel all the way.', '<b>Shaft:</b> slow and costly to set up. Then it lifts ore cheaply for decades.'] },
				{ text: 'Many mines do both: a ramp to get going, and a shaft later when they’re deeper.' },
				{ text: 'You also need <b>two ways out</b>, and air. A second opening isn’t optional.' },
			], check: { ask: 'A small, rich deposit starts at 80 m and goes to 300 m. Which would you look at first?', choices: [['A ramp', true, 'It’s shallow and small, and a ramp starts quickly.'], ['A shaft', false, 'It would take too long to pay for itself.'], ['Block caving', false, 'That’s a mining method, for something huge.']] }, practice: ['building', 'access'], tool: 'access' },
			{ id: 'freezing', title: 'Freezing the ground', about: 'How Saskatchewan gets through wet rock', parts: [
				{ explore: 'frozen', start: { view: 'how' } },
				{ text: 'Potash in Saskatchewan is about 1 km down, under wet sands and limestone. The <b>Blairmore</b> sands are the worst. Early shafts in the 1950s and 1960s flooded, and some took years to finish. Freezing made it possible.' },
				{ text: 'At <b>Cigar Lake</b>, the ore itself is in wet, broken sandstone. The mine flooded in 2006, and again in 2008 while it was being pumped out. Production began in 2014, 33 years after the discovery. Now the rock around the ore is frozen, and it’s cut out by jets of water from below.' },
				{ text: 'Freezing takes months to start, and power the whole time. If it stops, the ground thaws.' },
			], check: { ask: 'Why are potash shafts frozen?', choices: [['To keep water-filled sand from pouring in', true, 'The Blairmore is the worst of it.'], ['To keep the salt cold', false, 'Cold does nothing useful for salt.'], ['To harden the ore', false, 'The ore’s far below the frozen part.']] }, practice: ['building'], tool: 'cases' },
			{ id: 'commissioning', title: 'Starting up', about: 'Empty, then water, then ore', parts: [
				{ explore: 'set_start', start: { which: 'Dry commissioning' } },
				{ text: 'Nothing works the first time. That’s the point of doing it in steps. The people who’ll run it should be there from the first one.' },
				{ text: 'For the geologist, the first ore matters most. Is it the grade the model said? Have samples, assays and a quick way to compare them ready <b>before</b> that day.' },
			], check: { ask: 'Why run water through the mill first?', choices: [['To find leaks and bad settings without losing ore', true, 'Water’s cheap to spill.'], ['To clean it', false, 'It helps, but that isn’t why.'], ['To freeze the pipes', false, 'You’re hoping that doesn’t happen.']] }, practice: ['building'] },
			{ id: 'rampup', title: 'Ramp-up and commercial production', about: 'The year or two that makes or breaks it', parts: [
				{ explore: 'climb', start: { begin: 30, years: 2 } },
				{ text: 'Plans often show full production within months. Simple mills with familiar methods can do that. New methods, or difficult ore, can take three years or never get there.' },
				{ text: '<b>Commercial production</b> is a line that the company sets for itself, such as 60% of design for 30 days. Before it, sales are treated as part of building. After it, it’s a business with profits and losses.' },
				{ text: 'At McIlvenna Bay, first concentrate came in June 2026. Commercial production was expected that summer, then moved to the end of the year. That’s normal.' },
			], check: { ask: 'What’s the danger of a slow ramp-up?', choices: [['Full costs, with little to sell, just when loans come due', true, 'Many new mines fail right here.'], ['The ore goes bad', false, 'It’s waited a billion years.'], ['The permits end', false, 'They usually last for years.']] }, practice: ['rampup'], tool: 'rampup' },
		] },

		{ title: 'Running it', lessons: [
			{ id: 'plan', title: 'The mine plan', about: 'What gets mined, and when', parts: [
				{ text: 'A plan says which rock gets moved in each year, month and shift. There are several, and they have to agree:' },
				{ list: ['<b>Life of mine:</b> everything, to the last tonne', '<b>Five years</b> and <b>one year:</b> for budgets', '<b>Three months:</b> which stopes or benches', '<b>This week:</b> who digs where'] },
				{ text: 'Good ore usually comes <b>first</b>, to pay back the loan. Low-grade rock might be piled up for the end.' },
				{ text: 'The temptation is to take only the best, every time. It’s called <b>high-grading</b>. It looks good this year, and can leave a mine that can’t pay for the rest.' },
			], check: { ask: 'What’s the harm in mining only the richest ore?', choices: [['What’s left may be too poor to mine by itself', true, 'The mine closes early, with ore still in it.'], ['It breaks the mill', false, 'Mills like steady feed, but that’s not the main harm.'], ['There’s none', false, 'It can shorten the mine’s life by years.']] }, practice: ['operating'] },
			{ id: 'geologist', title: 'What a mine geologist does', about: 'Ore or waste, every day', parts: [
				{ explore: 'set_sterile', start: { which: 'Grade control' } },
				{ text: 'In exploration, you work on one question for months. In a mine, you answer twenty before lunch, and a machine is waiting for each.' },
				{ text: 'What ties it together is <b>reconciliation</b>: what the model said, what was mined, and what the mill made. If they don’t agree, find out which one’s wrong.' },
			], check: { ask: 'The mill’s grade is 10% below the model for six months. What’s the first thing to do?', choices: [['Compare model, mine and mill step by step', true, 'It could be dilution, sampling, or the model itself.'], ['Lower the model by 10%', false, 'You’d hide the cause.'], ['Blame the mill', false, 'It may be right.']] }, practice: ['operating'] },
			{ id: 'tailings', title: 'Tailings, from start to finish', about: 'The largest thing most mines build', parts: [
				{ explore: 'dam', start: { kind: 'Downstream dam' } },
				{ text: 'A house is finished when it’s built. A tailings dam gets <b>higher for decades</b>, with new engineers, new owners and new budgets along the way. Then it has to stand for good.' },
				{ text: 'After <b>Brumadinho</b> in 2019, which killed 270 people, a world standard came out in 2020. It says one named executive is accountable, independent experts must review each facility, and people who could be harmed have to be told. By August 2025, two-thirds of the 836 run by the largest mining group’s members met it in full.' },
				{ explore: 'store', start: { tonnes: 40, back: 0, deep: 25 } },
			], check: { ask: 'Why is an upstream dam the riskiest?', choices: [['Each raise stands on soft, wet tailings', true, 'They can turn to liquid.'], ['It’s beside a river', false, '“Upstream” is about which way the raises go.'], ['It’s the tallest', false, 'Any kind can be tall.']] }, practice: ['tailings'], tool: 'tailings' },
			{ id: 'water', title: 'Water, every day', about: 'Too much, too little, or too dirty', parts: [
				{ text: 'Every mine has a <b>water balance</b>: all that flows in, minus all that flows out.' },
				{ list: ['<b>In:</b> rain, snow, groundwater, and water pumped from a lake', '<b>Out:</b> evaporation, water left in tailings, and water that’s treated and released', '<b>Around:</b> the mill reuses most of its own'] },
				{ text: 'If more comes in than goes out, ponds fill. Spring melt and a wet year come together sooner or later, and the dam has to hold that.' },
				{ text: '<b>Keep clean water clean.</b> A ditch that sends rain around the site costs little. Treating that rain after it’s touched waste rock costs a lot, maybe forever.' },
			], check: { ask: 'What’s the cheapest way to have less dirty water?', choices: [['Keep clean water from touching the site', true, 'Ditches are cheaper than treatment plants.'], ['A larger treatment plant', false, 'That’s the costly way.'], ['Let it evaporate', false, 'It helps in dry places, but leaves salts and metals.']] }, practice: ['tailings', 'operating'] },
			{ id: 'longer', title: 'Making it last', about: 'Most mines outlive their first plan', parts: [
				{ text: 'A mine with ten years of reserves often runs for thirty. Nobody drills it all at the start, since it costs money that isn’t needed yet. So each year, geologists try to find at least as much as was mined.' },
				{ list: ['<b>Near the mine</b> is the best ground there is. The mill’s paid for, and the permits are mostly in place.', '<b>A small deposit</b> that could never pay for its own mill can feed this one.', '<b>Satellite pits</b> can keep a mill going for decades.'] },
				{ text: 'But don’t count ore that hasn’t been found. Towns have been hurt by a “ten-year mine life” that was true, and by one that wasn’t.' },
			], check: { ask: 'A deposit of 1 million tonnes is found 12 km from a working mill. Why could it be ore there and nowhere else?', choices: [['It doesn’t have to pay for a mill', true, 'Only for its own digging, trucking and milling.'], ['It’s richer because it’s near a mine', false, 'The rock’s the same anywhere.'], ['It needs no permits', false, 'It needs some of its own.']] }, practice: ['operating', 'stall'] },
			{ id: 'paused', title: 'Care and maintenance', about: 'Closed for now', parts: [
				{ text: 'When prices fall, a mine can <b>pause</b>. A small crew keeps the pumps, fans and dams going, so that it can reopen. It’s called <b>care and maintenance</b>.' },
				{ text: 'McArthur River, one of the world’s largest uranium mines, paused in 2018 because of low prices. It started again in late 2022.' },
				{ text: 'It costs millions a year, with nothing coming in. Some pauses never end. So Saskatchewan requires permission to stop for more than 180 days, with reasons and a tentative date to start again. Otherwise “paused” can become a way to avoid paying for closure.' },
			], check: { ask: 'Why do governments watch paused mines closely?', choices: [['Some never reopen, and put off closure for years', true, 'The security money needs to be right all that time.'], ['They might reopen', false, 'That would be good news.'], ['To collect royalties', false, 'There’s nothing being sold.']] }, practice: ['operating', 'closing'] },
		] },

		{ title: 'Closing it', lessons: [
			{ id: 'closure', title: 'Planning to close', about: 'Before it opens', parts: [
				{ text: 'The first closure plan’s written <b>before the mine starts</b>. It sounds odd, but it changes the design. Where waste goes, how steep it is, and which rock’s kept apart are all nearly free to choose on the first day, and very costly to change at the end.' },
				{ explore: 'set_objectives', start: { which: 'Physically stable' } },
				{ text: 'In Saskatchewan, the plan and its cost have to be reviewed at least <b>every five years</b>. Each time, it should get more detailed.' },
				{ text: 'The people who’ll live beside it should help decide <b>what it’s for</b> afterward. A lake to fish in needs a different plan from a fenced hill.' },
			], check: { ask: 'Why plan for closing before you open?', choices: [['Early choices about waste decide what closing will cost', true, 'Moving a waste pile later can cost more than the mill.'], ['To close sooner', false, 'It doesn’t change how long it runs.'], ['Only because it’s the law', false, 'It is the law, but it also saves a lot of money.']] }, practice: ['closing'], tool: 'cover' },
			{ id: 'security', title: 'Security money', about: 'In case the company’s gone', parts: [
				{ explore: 'secure', start: { cost: 80, held: 100 } },
				{ text: 'Mines usually close when prices are low. That’s just when the owner’s least able to pay. So the government holds money or a promise, and can use it if the company fails.' },
				{ explore: 'set_security', start: { which: 'Letter of credit' } },
				{ text: 'In Saskatchewan, no mine or mill can run until it’s in place. The minister sets the amount, and it’s reviewed with the plan.' },
				{ text: 'The weak point is the <b>estimate</b>. It should be what it’d cost the <b>government</b>, hiring contractors, with no trucks or crew on site. That’s more than it would cost the mine itself.' },
			], check: { ask: 'Whose costs should the security be based on?', choices: [['A government hiring outside contractors', true, 'That’s who’d be doing it if the company failed.'], ['The company’s own crews', false, 'They won’t be there.'], ['The cheapest quote', false, 'It has to be enough in a bad case.']] }, practice: ['closing', 'security'], tool: 'care' },
			{ id: 'progressive', title: 'Reclaiming as you go', about: 'While the machines are there', parts: [
				{ text: 'When one pile or pit is finished, reclaim it then. It’s called <b>progressive reclamation</b>.' },
				{ list: ['<b>Cheaper:</b> trucks, fuel and people are already on site.', '<b>Less security</b> to hold, since there’s less left to do.', '<b>You learn what works.</b> If the first cover grows weeds, you’ve got ten years to try another.', '<b>People can see it.</b> A green hill says more than any report.'] },
				{ text: 'It starts with <b>topsoil</b>. It took thousands of years to form, and there’s never enough. Strip it first, pile it low so that it stays alive, and write down where it is. Many mines have lost theirs under waste.' },
			], check: { ask: 'What should be saved first when clearing land?', choices: [['Topsoil, in its own low pile', true, 'You can’t buy it back later at a fair price.'], ['Large boulders', false, 'They have uses, but they’re easy to get.'], ['Nothing. It grows back', false, 'Not on bare rock.']] }, practice: ['closing'], tool: 'cover' },
			{ id: 'parts', title: 'What happens to each part', about: 'Pits, tunnels, waste, tailings and buildings', parts: [
				{ explore: 'set_pieces', start: { which: 'Open pit' } },
				{ explore: 'valley', start: { step: 6 } },
				{ text: 'Underground openings need the most care for <b>safety</b>. An old wooden cover over a shaft rots, snow hides it, and somebody walks there. In Saskatchewan’s north, old openings are still being found and capped.' },
				{ text: 'Draw everything on a <b>final plan</b>: shafts, raises, tunnels near surface, buried concrete and landfills. In 80 years, it may be all that anyone has.' },
			], check: { ask: 'What’s the most lasting record a closing mine can leave?', choices: [['An accurate map of every opening and buried thing', true, 'People forget. Ground doesn’t.'], ['A plaque', false, 'Nice, but it won’t stop anyone falling in.'], ['Its share price', false, 'That’s no help to anyone.']] }, practice: ['closing'], tool: 'cover' },
			{ id: 'covers', title: 'Covers and acid rock', about: 'Keeping air and water apart from sulphides', parts: [
				{ explore: 'cover', start: { kind: 'simple' } },
				{ text: 'If waste has <b>sulphides</b>, such as pyrite, air and rain turn it into acid. The acid pulls out metals, and runs to the nearest creek. Once it starts, it can go on for hundreds of years.' },
				{ list: ['<b>Keep air out:</b> under water, or under a tight cover', '<b>Keep water out:</b> shape it to shed rain, with clay or a liner', '<b>Mix in</b> rock that uses up acid, such as limestone', '<b>Treat what runs out,</b> which is the last choice'] },
				{ text: 'It’s far cheaper to <b>sort the waste</b> while it’s mined. That’s the geologist’s job, every day, from a log that says how much pyrite there is.' },
			], check: { ask: 'Why does covering tailings with water stop acid?', choices: [['Little oxygen gets through water', true, 'No oxygen, no acid.'], ['It washes the acid away', false, 'That would only spread it.'], ['It cools them', false, 'A little. It’s the oxygen that counts.']] }, practice: ['covers'], tool: 'cover' },
			{ id: 'pitlakes', title: 'Pit lakes', about: 'How long a hole takes to fill', parts: [
				{ text: 'Once pumping stops, groundwater comes back and the pit becomes a lake. How fast, and how good it’ll be, depends on the rock and the weather.' },
				{ explore: 'fill', start: { volume: 50, ground: 1, year: 20 } },
				{ text: 'In southern Saskatchewan, more water dries up in a year than falls as rain. So a pit there can only fill if groundwater or a river feeds it. Companies often pump in river water to speed it up. It covers the sulphides sooner, too.' },
				{ text: 'Deep, narrow lakes may never mix from top to bottom. Salty or metal-rich water can stay at the bottom. That can be useful, or a worry, so they’re watched.' },
			], check: { ask: 'Why pump river water into a closed pit?', choices: [['To cover acid-making walls before they do harm', true, 'Years matter.'], ['To lower the river', false, 'It’s done so that the river’s barely touched.'], ['To cool the rock', false, 'It doesn’t need cooling.']] }, practice: ['pitlake', 'covers'], tool: 'pitlake' },
			{ id: 'town', title: 'The people left behind', about: 'Jobs, towns and what comes next', parts: [
				{ text: 'When a mine closes, people lose jobs, and sometimes a school, a store and the value of their house. <b>Uranium City</b> had close to 5,000 people in 1981. Eldorado Nuclear announced in December that its mines would close the next year. Most left within months, and only dozens live there now.' },
				{ list: ['<b>Say when,</b> years ahead, and mean it.', '<b>Train people</b> for work that isn’t mining.', '<b>Help other businesses</b> start while there’s still money around.', '<b>Fly-in camps</b> avoid leaving a town behind, but families pay for that in other ways.'] },
				{ text: '<b>Kimberley, BC,</b> knew for years that the Sullivan mine would close in 2001. It turned to skiing, golf, and later a solar farm on old mine land. It’s still there.' },
				{ explore: 'set_others', start: { which: 'Energy' } },
			], check: { ask: 'What helped Kimberley most?', choices: [['Years of warning, and using them', true, 'It had something else going before the last shift.'], ['A new mine', false, 'There wasn’t one.'], ['Luck', false, 'Some. But it planned.']] }, practice: ['closing', 'people'], tool: 'cases' },
		] },

		{ title: 'After closure', lessons: [
			{ id: 'monitoring', title: 'Watching it', about: 'Is it doing what you said it would?', parts: [
				{ text: 'For years after the work’s done, someone goes back. They look at <b>water, covers, dams, plants and fish</b>, and compare them with what the plan promised.' },
				{ list: ['Every month at first, then every season, then every few years', 'The same places, in the same way, so it can be compared', 'A level that, if it’s passed, means <b>doing something</b>, and not only writing it down'] },
				{ text: 'Groundwater’s slow. A bad seep may take 30 years to reach a lake. So a clean result after five years isn’t the end of the story. Look at the <b>trend</b>.' },
			], check: { ask: 'Sulphate in a well has risen a little every year for eight years, and it’s still under the limit. What does it mean?', choices: [['Something’s coming. Find out what, and how fast', true, 'The trend tells you before the limit does.'], ['All’s well. It’s under the limit', false, 'For now.'], ['The lab’s wrong', false, 'Not eight years in a row in the same direction.']] }, practice: ['after'] },
			{ id: 'release', title: 'Giving it back', about: 'Release, and Saskatchewan’s long-term program', parts: [
				{ text: 'When a site’s shown to be stable, the company can ask to be <b>released</b>. In Saskatchewan it has to hand in the monitoring results, and a list of anything that could still go wrong.' },
				{ text: 'Then the site can go to the province’s <b>Institutional Control Program</b>, which began in 2007. It’s one of the first of its kind in the world.' },
				{ list: ['The company pays what it’ll cost to <b>inspect and look after</b> the site, for the long term.', 'It also pays into a fund for <b>surprises</b>.', 'The province keeps a <b>public registry</b>, and takes over.', 'As of March 2026, <b>78 sites</b> were in it. 28 of them had been added that year, around the old Beaverlodge uranium mines.'] },
				{ explore: 'tale_cluff', start: { which: 'Found' } },
			], check: { ask: 'What does a company do before it can walk away in Saskatchewan?', choices: [['Shows the site’s stable, and pays for its long-term care', true, 'Then the province takes it on.'], ['Waits ten years', false, 'There’s no set number. It’s about results.'], ['Plants trees', false, 'It’s part of it, but not enough.']] }, practice: ['after', 'security'], tool: 'care' },
			{ id: 'forever', title: 'When it never ends', about: 'Treating water with no last day', parts: [
				{ text: 'Some sites can’t be made to look after themselves. <b>Britannia</b>, north of Vancouver, closed in 1974. Since 2006, a plant has treated its acid water, and it’ll have to for as long as anyone can see.' },
				{ text: 'At <b>Giant Mine</b> in Yellowknife, 237,000 tonnes of arsenic dust sit in chambers underground. The plan is to keep them <b>frozen</b>. The cost was put at $4.38 billion in 2022, and it’s paid by the public, since the owner went broke.' },
				{ explore: 'forever', start: { yearly: 1, rate: 2, long: 'all' } },
				{ text: 'In theory, a fund can pay for it forever from what it earns. In practice, it has to last through wars, recessions and governments who’d like to spend it. “Forever” is a long time to trust anyone.' },
			], check: { ask: 'Care costs $500,000 a year, and a fund earns 2.5% after inflation. How much would it take to pay for it forever?', choices: [['$20 million', true, '0.5 ÷ 0.025.'], ['$12.5 million', false, 'That’s 25 years of it.'], ['$1.25 million', false, 'That’s multiplying where you’d divide.']] }, practice: ['security'], tool: 'care' },
			{ id: 'abandoned', title: 'Abandoned mines', about: 'What happens when nobody pays', parts: [
				{ text: 'Canada has over <b>10,000</b> abandoned mines. Most are small holes. A few are among the most expensive clean-ups in the country.' },
				{ text: '<b>Gunnar</b>, on Lake Athabasca, ran from 1955 to 1964, then was simply left. In 2006, cleaning it up was estimated at $24.6 million. By 2018, it was about <b>$280 million</b>. The Saskatchewan Research Council runs the work, along with the Lorado mill and 35 smaller sites.' },
				{ text: 'Why did it grow so much? The first number was made before anyone had really looked. That’s a lesson for all estimates, and not only this one.' },
				{ explore: 'valley', start: { step: 5 } },
			], check: { ask: 'Who pays to clean up a mine like Gunnar?', choices: [['The public', true, 'The company’s long gone, and there was no security.'], ['The company', false, 'It closed in the 1960s.'], ['Today’s uranium mines', false, 'They pay for their own.']] }, practice: ['after', 'closing'], tool: 'cases' },
		] },

		{ title: 'Putting it together', lessons: [
			{ id: 'role', title: 'The geologist at every stage', about: 'What changes, and what doesn’t', parts: [
				{ explore: 'stage', start: { id: 'define' } },
				{ text: 'The questions change, but the work’s the same: say what’s there, how sure you are, and what you don’t know.' },
				{ heading: 'Things worth doing early' },
				{ list: ['Log <b>sulphides and carbonates</b> everywhere, and not only in ore', 'Record <b>fractures, water and clay</b>', 'Keep <b>waste core</b>', 'Leave some <b>holes open</b> as wells', 'Write <b>why</b> you made a decision, for whoever’s next'] },
				{ text: 'They cost minutes. Each has saved some project a year.' },
			], check: { ask: 'Which log entry will the closure team want most?', choices: [['How much pyrite and carbonate is in the waste', true, 'It decides whether it’ll make acid.'], ['The colour of the ore', false, 'Useful for other things.'], ['The driller’s name', false, 'Good to have, but not for this.']] }, practice: ['stages', 'studies'], tool: 'stage' },
			{ id: 'judging', title: 'Judging a project', about: 'Questions to ask of any study', parts: [
				{ explore: 'set_signs', start: { which: 'Price used' } },
				{ text: 'Every study says yes. Nobody publishes one that says no. So read it for what would have to go right.' },
				{ text: 'A quick test: take 20% off the price, add 40% to the cost and a year to the schedule. If it still works, it’s a strong one. Few are.' },
			], check: { ask: 'A PEA has an IRR of 45%, using a price 30% above today’s. What should you do?', choices: [['Look at what it earns at today’s price', true, 'Studies have a table for it.'], ['Trust it. It’s published', false, 'It can be allowed and still be hopeful.'], ['Ignore it', false, 'There’s still good information in it.']] }, practice: ['judging'], tool: 'value' },
			{ id: 'places', title: 'Notable Saskatchewan projects', about: 'Rich, slow, flooded and restored', parts: [
				{ explore: 'cases_places', start: { which: 'Rook I' } },
			], check: { ask: 'What set Cigar Lake back the most?', choices: [['Water', true, 'It flooded in 2006 and again in 2008.'], ['Low grade', false, 'It’s one of the richest anywhere.'], ['No approval', false, 'It had that.']] }, practice: ['cases-places'], tool: 'cases' },
			{ id: 'otherplaces', title: 'Notable projects elsewhere', about: 'From Labrador to Bougainville', parts: [
				{ explore: 'cases_otherplaces', start: { which: 'Voisey’s Bay' } },
			], check: { ask: 'What do Panguna and Cobre Panamá have in common?', choices: [['Working mines shut by opposition', true, 'Permission can be lost after you’ve opened.'], ['They ran out of ore', false, 'Both still have plenty.'], ['Their dams failed', false, 'Neither closed for that.']] }, practice: ['cases-otherplaces'], tool: 'cases' },
			{ id: 'glossary', title: 'Terminology', about: 'Pairs that are easily confused', parts: [
				{ list: ['<b>Resource</b> and <b>reserve:</b> might be mined, and shown to be worth mining.', '<b>Approval</b> and <b>permit:</b> yes to the project, and yes to one part of it.', '<b>Duty to consult</b> and <b>agreement:</b> the Crown’s legal duty, and a company’s contract.', '<b>Capex</b> and <b>sustaining capital:</b> to open it, and to keep it open.', '<b>First production</b> and <b>commercial production:</b> the first product, and steady running.', '<b>Tailings</b> and <b>waste rock:</b> been through the mill, and never went near it.', '<b>Decommissioning</b> and <b>reclamation:</b> taking it apart, and making the land useful.', '<b>Care and maintenance</b> and <b>closure:</b> paused, and finished.'] },
				{ text: 'The rest are in the glossary, under Tools.' },
			], check: { ask: 'Which has been through a mill?', choices: [['Tailings', true, 'They’re what’s left of the ore.'], ['Waste rock', false, 'It’s moved to get at the ore.'], ['Overburden', false, 'That’s soil and loose ground on top.']] }, practice: ['terms'], tool: 'terms' },
		] },
	];
	const LIST = PARTS.flatMap(({ lessons }) => lessons);
	return { PARTS, LIST, find: id => LIST.find(lesson => lesson.id === id) };
})();
