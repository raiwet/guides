// The facts: what each rule asks for, who reads what, and the words. Nothing here touches the page.
// NI 43-101 here is the 2011 text, still in force in late 2026. NEW lists what the proposed one would change.
//   PAPERS     kinds of report: { id, name, reader, wants, rule, public }
//   TRIGGERS   what can call for a technical report: { id, name, need, due, alone, why }. due: 'with' or days. alone: must it be independent?
//   ITEMS      the 27 parts of a technical report: { n, name, what, slip, group }
//   NEVER, RESULTS, HISTORY, RESOURCE, SWORN, FORWARD    checklists
//   STUDIES    { id, name, says, inferred }
//   CLOCKS     deadlines counted in days: { id, name, days, from, note }
//   WORK       what an assessment report needs, by kind of work: { id, name, unit, needs }
//   FIELD      permits and what has to be reported, by what you do: { id, name, papers, tell }
//   CLAIM      Saskatchewan's rules for assessment work
//   TERMS      { id, name, group, means, note }
const Papers = (function () {
	const PAPERS = [
		{ id: 'technical', name: 'Technical report', reader: 'Investors, and their advisers', wants: 'Can I trust these numbers, and what are the risks?', rule: 'NI 43-101, and its form', public: 'Yes, on SEDAR+' },
		{ id: 'news', name: 'News release', reader: 'Everyone, all at once', wants: 'What happened, and does it matter?', rule: 'Securities law, NI 43-101, and the exchange', public: 'Yes, right away' },
		{ id: 'assessment', name: 'Assessment report', reader: 'The province, and later any geologist', wants: 'Was the work done, where, and what did it find?', rule: 'The province’s mineral tenure rules', public: 'In Saskatchewan, after three years' },
		{ id: 'permit', name: 'Permit application', reader: 'Regulators, communities, and landowners', wants: 'What will you do to the ground, and how will you fix it?', rule: 'Environment, water and heritage law', public: 'Parts of it' },
		{ id: 'internal', name: 'Internal report', reader: 'Your boss, and whoever has your job next', wants: 'What do we do now?', rule: 'None but your own', public: 'No' },
		{ id: 'yearly', name: 'Yearly and quarterly filings', reader: 'Shareholders', wants: 'Where did the money go, and is there any left?', rule: 'NI 51-102', public: 'Yes, on SEDAR+' },
	];
	const TRIGGERS = [
		{ id: 'listing', name: 'Going public in Canada for the first time', need: true, due: 'with', alone: 'yes', why: 'Each material property needs one when a company becomes a reporting issuer.' },
		{ id: 'prospectus', name: 'A prospectus to raise money', need: true, due: 'with', alone: 'yes', why: 'It has to be there when the preliminary prospectus is filed. A short form one only calls for a report if it has a first resource, reserve or PEA, or a big change.' },
		{ id: 'first', name: 'News: our first resource, reserve or PEA', need: true, due: 45, alone: 'yes', why: 'The news can go first. The report has to back it up.' },
		{ id: 'change', name: 'News: our resource, reserve or PEA has changed a lot', need: true, due: 45, alone: 'double', why: 'It counts if the change matters to the company as a whole.' },
		{ id: 'bought', name: 'News: a resource on a property we’re buying, from the owner’s own report', need: true, due: 180, alone: 'yes', why: 'You can lean on the other company’s filed report for a while, if you name it, have your own qualified person look it over, and say nothing new makes it misleading.' },
		{ id: 'yearly', name: 'An annual information form', need: true, due: 'with', alone: 'double', why: 'If it has new technical information that matters, and no filed report covers it.' },
		{ id: 'shares', name: 'Paying for a property with shares, with a circular to shareholders', need: true, due: 'with', alone: 'double', why: 'The people voting need to be able to check what they’re getting.' },
		{ id: 'memo', name: 'An offering memorandum', need: true, due: 'with', alone: 'double', why: 'Unless it only goes to accredited investors.' },
		{ id: 'drill', name: 'News: drill results', need: false, why: 'Results alone don’t call for a report. The release still has to follow the rules, and name a qualified person.' },
		{ id: 'old', name: 'News: someone’s old estimate', need: false, why: 'Not if you call it historical, and say everything the rule asks for. Treat it as your own, and you’ll need a report.' },
		{ id: 'talk', name: 'A talk, a slide deck or a post', need: false, why: 'Not by itself. But if it has a first resource or a new economic number in it, it’s the same as news, and the 45 days start.' },
	];
	const ITEMS = [
		[1, 'Summary', 'The property, who owns it, the geology, where the work stands, any resources, and your conclusions', 'Written last, and often doesn’t match the body', 'all'],
		[2, 'Introduction', 'Who it’s for, why, where the information came from, and each qualified person’s site visit', 'Site visits with no dates', 'all'],
		[3, 'Reliance on other experts', 'Who you leaned on for legal title, tax, politics or environmental matters, and for which parts', 'Trying to use it for geology. You can’t', 'all'],
		[4, 'Property description and location', 'Area, location, claim numbers and expiry dates, your share, royalties, liabilities, and permits', 'Claims that lapse next month, not mentioned', 'all'],
		[5, 'Access, climate and local resources', 'How to get there, the season you can work, power, water and people', 'Copied from the last report, roads and all', 'all'],
		[6, 'History', 'Past owners, past work, old estimates, and past production', 'Old estimates without the warnings they need', 'all'],
		[7, 'Geology and mineralization', 'From the region down to the zone: rocks, controls, length, width, depth and continuity', 'Ten pages of region, and half a page on the zone', 'all'],
		[8, 'Deposit types', 'What kind of deposit you’re looking for, and the model behind the program', 'Three models, and no choice', 'all'],
		[9, 'Exploration', 'Everything but drilling: surveys, sampling, how good the samples are, and what they found', 'Other people’s work, not marked as theirs', 'all'],
		[10, 'Drilling', 'Type, how much, recovery, and how sample length compares with true thickness. For an early project: where each hole is, its direction, dip and depth', 'Only the good holes', 'all'],
		[11, 'Sample preparation, analyses and security', 'Splitting, custody, the labs, your checks, and your opinion on whether it was good enough', 'Listing the checks, with no results and no opinion', 'all'],
		[12, 'Data verification', 'What you did yourself to check the data, what you couldn’t, and whether it’s fit to use', '“The data was verified”, and nothing else', 'all'],
		[13, 'Processing and metallurgical testing', 'Tests, recoveries, how well the samples stand for the deposit, and anything harmful', 'One sample, from the best zone', 'all'],
		[14, 'Mineral resource estimates', 'Assumptions, methods, how you know it could be mined one day, and what could change it', 'No proof it could ever be mined', 'all'],
		[15, 'Mineral reserve estimates', 'How resources became reserves', 'Mixing up what’s included', 'advanced'],
		[16, 'Mining methods', 'How it would be mined, how fast, for how long, and how much waste', 'No study of whether the walls will stand', 'advanced'],
		[17, 'Recovery methods', 'The mill, and the power, water and chemicals it needs', 'A flowsheet that the tests don’t support', 'advanced'],
		[18, 'Project infrastructure', 'Roads, power, camps, tailings', 'Assuming someone else will build the road', 'advanced'],
		[19, 'Market studies and contracts', 'Who’ll buy it, and at what price', 'Today’s record price, forever', 'advanced'],
		[20, 'Environment, permits and communities', 'Studies, permits and where they stand, agreements, and the cost of closing', 'Saying “no known issues”, without asking', 'advanced'],
		[21, 'Capital and operating costs', 'What it costs to build and to run, with reasons', 'No range, and no date for the prices', 'advanced'],
		[22, 'Economic analysis', 'Cash flow, NPV, IRR, payback, tax, and what happens when things change', 'Before-tax numbers in the headline', 'advanced'],
		[23, 'Adjacent properties', 'What’s public about the neighbours, kept apart from yours, and marked as not verified', 'Letting a famous neighbour do the selling', 'all'],
		[24, 'Other relevant information', 'Anything else a reader needs, so they aren’t misled', 'Left blank when it shouldn’t be', 'all'],
		[25, 'Interpretation and conclusions', 'What it all means, and the risks that are real for this project', 'Risks that could be pasted into any report', 'all'],
		[26, 'Recommendations', 'What to do next, with a cost. Two phases at most, and a decision after each', 'A budget that doesn’t test the idea', 'all'],
		[27, 'References', 'Everything you cite', 'Old reports quoted from a website that quoted them', 'all'],
	].map(([n, name, what, slip, group]) => ({ id: String(n), n, name, what, slip, group }));
	const NEVER = ['Tonnes or grade for a deposit that isn’t in a proper resource or reserve category', 'An economic study that leans on inferred resources, unless it’s a PEA with the warnings', 'The gross value of metal in the ground, or in a drill hole', 'A metal equivalent, without each metal’s own grade', 'Inferred resources added to any other kind', '“Feasibility” or “pre-feasibility” for a study that isn’t one'];
	const RESULTS = ['Where the samples are from, and what kind: core, chip, channel, grab', 'Where each hole is, its direction and dip, and the depths', 'The grade and the width, with <b>true width</b> if you know it', 'High-grade bits shown inside the wider interval', 'Anything that makes them less certain: poor recovery, wet samples', 'The lab, where it is, the method and sample size, and any tie to you', 'What your quality checks were', 'The qualified person’s name, and their tie to the company', 'That they checked the data, how, and any limits. Or why not'];
	const HISTORY = ['Who made it, when, and in which report', 'Is it relevant, and can it be relied on?', 'The key assumptions and methods, as far as you know them', 'What its categories were, and how they differ from today’s', 'Any newer estimate or data', 'What it would take to check it or bring it up to date', 'And, just as prominent: a qualified person hasn’t done enough work to call it current, and the company isn’t treating it as current'];
	const RESOURCE = ['The date it’s good to', 'Tonnes and grade for <b>each</b> category', 'Key assumptions, and how it was made: cut-off, metal price, recovery', 'Known risks that could change it: title, permits, politics', 'If there’s economics in it: resources that aren’t reserves haven’t been shown to be economic', 'Whether resources include the reserves or not'];
	const SWORN = ['Your name, address and job', 'The report’s title, and its effective date', 'Your qualifications, your relevant experience, and your association', 'That you’re a qualified person', 'The date and length of your last site visit', 'Which items you’re responsible for', 'Whether you’re independent', 'Any earlier involvement with the property', 'That you’ve read NI 43-101, and your part follows it', 'That to the best of your knowledge, nothing that matters has been left out'];
	const FORWARD = ['Say which statements are about the future', 'Have a reasonable basis for each', 'Say what you’re assuming', 'Say what could go wrong, and mean it', 'Update it when it changes'];
	const STUDIES = [
		{ id: 'pea', name: 'PEA', full: 'Preliminary economic assessment', says: 'Could this ever make money?', inferred: 'Yes, with warnings', next: 'It can’t turn resources into reserves' },
		{ id: 'pre', name: 'Pre-feasibility', full: 'Pre-feasibility study', says: 'Which way of doing it is best, and does it work?', inferred: 'No', next: 'It can support reserves' },
		{ id: 'full', name: 'Feasibility', full: 'Feasibility study', says: 'Should we build it, and would a bank lend?', inferred: 'No', next: 'It can support reserves, and a decision to build' },
	];
	const CLOCKS = [
		{ id: 'report', name: 'Technical report, after news of a resource or PEA', days: 45, from: 'the day the news came out', note: 'Put out another release on the day you file it. If anything’s different from the first news, say what.' },
		{ id: 'bought', name: 'Technical report, leaning on the last owner’s', days: 180, from: 'the day you first gave their number', note: 'Only if they filed a report, and you met all the conditions. Otherwise it’s 45.' },
		{ id: 'change', name: 'Material change report', days: 10, from: 'the day it changed', note: 'The news release comes first, right away. This is the form that follows.' },
		{ id: 'assessment', name: 'Assessment report, Saskatchewan', days: 90, from: 'the end of the claim’s year', note: 'Miss it, with no payment or deposit made, and the claim lapses without a warning.' },
		{ id: 'revise', name: 'Fixing an assessment report they sent back', days: 30, from: 'the day they ask', note: 'Get it back to them early. They may have more questions.' },
		{ id: 'spill', name: 'Written report of a spill, Saskatchewan', days: 7, from: 'the day you phoned it in', note: 'The phone call comes first, within 24 hours. These are from the province’s 2016 guidelines, so check with the ministry.' },
	];
	const CLAIM = { CHECKED: 'December 2026', rates: [[1, 0, 0], [2, 15, 240], [11, 25, 400]], travel: 0.4, admin: 0.15, adminGuide: 0.1, airborne: 1.5, days: 90, back: 2, secret: 3, carry: 21, near: 700, group: 18000 };
	const WORK = [
		{ id: 'drill', name: 'Drilling', unit: 'metres', needs: ['A map of the holes, with claim lines', 'Collars in UTM NAD83, with the zone', 'Type of drill, core size, depth, direction and dip', 'Where the core is stored now', 'Full logs, with who logged them, as CSV', 'Assays by interval as CSV, with the lab’s signed certificates', 'Downhole surveys, and any geophysical logs as LAS'] },
		{ id: 'air', name: 'Airborne geophysics', unit: 'line-kilometres', needs: ['The aircraft, the instruments, and how height and position were controlled', 'A map of the flight lines, with their direction', 'All the raw digital data', 'Maps or profiles of the results, and of the anomalies, with a key', 'What you make of it'] },
		{ id: 'ground', name: 'Ground geophysics', unit: 'kilometres', needs: ['Instruments, and how far apart the readings were', 'A map of every reading', 'Coordinates and readings as a data file', 'The results drawn, and what they mean'] },
		{ id: 'geochem', name: 'Geochemistry', unit: 'samples', needs: ['How samples were taken, and how they were analysed', 'A map with sample numbers', 'A map with the values', 'Coordinates and results as a data file', 'The lab’s signed certificates'] },
		{ id: 'map', name: 'Mapping and prospecting', unit: 'person-days', needs: ['A map of outcrops, structures and showings', 'Where you walked, and what you looked at', 'What each sample was, and its results', 'A list of rock names and symbols', 'Who did the work'] },
		{ id: 'trench', name: 'Trenching', unit: 'cubic metres', needs: ['Where each trench is, and how big', 'A map of the rock in it', 'Assays, tied to where they came from'] },
	];
	const ALWAYS = ['A title page: project, kind of work, claim numbers, map sheet, UTM zone and datum, start and end dates, company, authors and report date', 'A summary', 'Where it is, how you get there, and who holds the claims', 'Geology, and what’s been done before', 'What you did, who did it, and with what', 'Results, and what you think they mean', 'Conclusions, and what should come next', 'References, and a list of who worked when', 'Costs go in with the expenditure record, and <b>not</b> in the report'];
	const FIELD = [
		{ id: 'walk', name: 'Mapping and sampling on foot', papers: ['Usually none for walking on Crown land with a claim. Ask first in a park or on a reserve', 'The landowner’s OK, on private land'], tell: ['What you found, in the assessment report'] },
		{ id: 'line', name: 'Cutting lines or trails', papers: ['Permission to work on Crown land', 'A forest product permit, if you cut trees'], tell: ['How much timber you cut, and where, once it’s done', 'Return the forest permit when it’s over'] },
		{ id: 'drill', name: 'Drilling', papers: ['Permission to work on Crown land', 'A temporary right to use water', 'An aquatic habitat permit, for work in or beside water', 'A check for heritage sites, and for rare species'], tell: ['Water that flows from a hole', 'Radioactive rock, and how the hole was sealed', 'Where the core is', 'Photos of each pad, before and after'] },
		{ id: 'camp', name: 'A camp', papers: ['A temporary work camp permit', 'Approval if it’s close to water, roads or canoe routes'], tell: ['Problems with bears and other wildlife', 'When it’s been taken down and cleaned up'] },
		{ id: 'fuel', name: 'Storing fuel', papers: ['A list of what’s stored, where and how much, in the application', 'An emergency plan'], tell: ['Spills, by phone, within 24 hours. Then in writing', 'Every spill again, in the closing report'] },
		{ id: 'end', name: 'Closing up', papers: ['An extension, if you won’t be done when the permit runs out. Ask before it does'], tell: ['A closing report, with photos', 'What’s left to do, and when you’ll do it', 'What you told communities at the start, and how it went'] },
	];
	const NEW = [
		{ id: 'visit', name: 'Site visits', now: 'Can be put off for snow, on an early project', then: 'Done before you file. No putting it off' },
		{ id: 'qp', name: 'Qualified person', now: 'Five years of experience', then: 'Five years after you’re registered' },
		{ id: 'pea', name: 'PEA', now: 'Preliminary economic assessment', then: 'Called a scoping study' },
		{ id: 'royalty', name: 'Royalty companies', now: 'Sometimes need a report', then: 'Don’t need one' },
		{ id: 'verify', name: 'Data verification', now: 'Mostly drilling and assays', then: 'Every part of the report' },
		{ id: 'people', name: 'Indigenous Peoples', now: 'Under community matters, on advanced projects', then: 'Permits, agreements and talks have to be described' },
		{ id: 'small', name: 'Projects that aren’t material', now: 'Fewer rules', then: 'Mostly the same rules as the others' },
	];
	// Words a careful reader stops at. find is looked for in the text
	const WORDS = [
		{ id: 'ore', kind: 'fix', find: /\bore\b(?!-forming)/gi, skip: /iron ore|mineral reserve/i, name: '“Ore”', why: 'It means rock that can be mined at a profit. Without reserves, say “mineralization”.' },
		{ id: 'value', kind: 'fix', find: /(gross|in[- ]?situ|in[- ]?ground|contained)( metal)? (value|worth)/gi, name: 'Value of metal in the ground', why: 'Not allowed. It ignores the cost of getting it out.' },
		{ id: 'sum', kind: 'fix', find: /(measured|indicated),? (and|&|\+|plus) inferred/gi, name: 'Inferred added in', why: 'Inferred has to be kept apart from the other categories.' },
		{ id: 'upto', kind: 'fix', find: /(up to|as high as)( about)? [\d.]+/gi, name: '“Up to”', why: 'It shows the best one, and hides the rest. Give the range, the number of samples, or all of them.' },
		{ id: 'sure', kind: 'fix', find: /\b(proves?|proven to|guarantees?|undoubtedly|without (a )?doubt|will become|certain to)\b/gi, name: 'Too sure', why: 'Holes suggest. They rarely prove. Say what you saw, and then what it may mean.' },
		{ id: 'hype', kind: 'fix', find: /\b(world[- ]class|bonanza|spectacular|monster|elephant|game[- ]chang\w+|unprecedented|phenomenal|jaw[- ]dropping)\b/gi, name: 'Selling words', why: 'A regulator will ask you to back them up. Numbers do the job better.' },
		{ id: 'equivalent', kind: 'check', find: /\b((au|ag|cu|zn|ni|u|li)eq|(gold|silver|copper|zinc|nickel|metal)[- ]equivalent)\b/gi, name: 'A metal equivalent', why: 'Give each metal’s own grade as well, with the prices and recoveries you used.' },
		{ id: 'tonnes', kind: 'check', find: /[\d.,]+ ?(million|billion|thousand)? ?(tonnes|ounces|moz|mt|pounds)\b/gi, unless: /measured|indicated|inferred|proven|probable|historical|exploration target/i, name: 'Tonnes or ounces, with no category', why: 'It has to be a resource or reserve category, a historical estimate with its warnings, or an exploration target given as a range.' },
		{ id: 'near', kind: 'check', find: /\b(adjacent to|next door|neighbou?ring|along strike (from|of)|same (belt|trend) as)\b/gi, name: 'The neighbours', why: 'Say that what’s found next door doesn’t mean it’s on your ground.' },
		{ id: 'grab', kind: 'check', find: /\bgrab samples?\b/gi, name: 'Grab samples', why: 'They’re picked by hand. Say so, and that they may not stand for the whole zone.' },
		{ id: 'visual', kind: 'check', find: /\b(visible gold|visual(ly)? estimat\w+|estimated? (at )?[\d.]+ ?% (chalcopyrite|sphalerite|galena|sulphides?|pentlandite))\b/gi, name: 'What it looks like', why: 'It isn’t an assay. Say that assays are pending, and don’t turn it into a grade.' },
		{ id: 'meter', kind: 'check', find: /\b(p?xrf|scintillometer|cps|eu3o8)\b/gi, name: 'Readings from a meter', why: 'Say which instrument it was, and that lab assays may differ.' },
		{ id: 'old', kind: 'check', find: /\bhistoric(al)? (resources?|reserves?|estimates?)\b/gi, name: 'A historical estimate', why: 'It needs its source, date, method, and the two warnings, every time you mention it.' },
		{ id: 'pea', kind: 'check', find: /\b(PEA|preliminary economic assessment|scoping study)\b/g, name: 'A PEA', why: 'If it uses inferred resources, say they’re too uncertain to count as reserves, and that the PEA may not come true.' },
	];
	const WANTED = [
		{ id: 'who', name: 'A qualified person, by name', find: /qualified person/i, why: 'Every written release with technical information needs one.' },
		{ id: 'approve', name: 'That they prepared or approved it', find: /(reviewed|approved|prepared|supervised)/i, why: 'And how they’re tied to the company.' },
		{ id: 'verify', name: 'That the data was verified', find: /verif/i, why: 'Say how, and any limits. If it wasn’t, say why not.' },
		{ id: 'width', name: 'True width', find: /true (width|thickness)/i, results: true, why: 'If you don’t know it, say it’s unknown.' },
		{ id: 'where', name: 'Where the holes are', find: /(azimuth|collar|coordinates|easting|\bdip\b)/i, results: true, why: 'Location, direction, dip and depth. A table does it.' },
		{ id: 'lab', name: 'The lab, by name', find: /\b(laborator(y|ies)|labs?|ALS|SGS|SRC|Actlabs|Bureau Veritas|MSALABS)\b/i, results: true, why: 'With where it is, and any tie to the company.' },
		{ id: 'method', name: 'How it was assayed', find: /(fire assay|ICP|digestion|finish|gravimetric|screen|fusion|analy[sz]ed (by|for|using))/i, results: true, why: 'The method, and the size of sample it used.' },
		{ id: 'checks', name: 'Your quality checks', find: /(QA ?\/ ?QC|quality (control|assurance)|blanks?|reference materials?|duplicates?)/i, results: true, why: 'Standards, blanks and duplicates, and how they did.' },
		{ id: 'forward', name: 'A caution about the future', find: /forward[- ]looking/i, why: 'If there are any plans or hopes in it. There nearly always are.' },
		{ id: 'contact', name: 'Someone to call', find: /(contact|phone|tel\b|@|\(?\d{3}\)?[ -.]\d{3}[ -.]\d{4})/i, why: 'The exchange wants a name and a number.' },
	];
	const TERMS = [
		['disclosure', 'Disclosure', 'The rules', 'Anything a company says to the public, out loud or in writing', 'A booth, a podcast and a post all count.'],
		['ni', 'NI 43-101', 'The rules', 'Canada’s rule for what companies can say about mineral projects', 'NI is for national instrument: a rule the provinces share.'],
		['csa', 'CSA', 'The rules', 'The provinces’ and territories’ securities regulators, working together', 'Saskatchewan’s is the FCAA.'],
		['issuer', 'Reporting issuer', 'The rules', 'A company that has to keep the public informed, by law', 'Usually because it’s listed, or has filed a prospectus.'],
		['venture', 'Venture issuer', 'The rules', 'A reporting issuer that isn’t on a senior exchange', 'It gets more time, and fewer forms.'],
		['producer', 'Producing issuer', 'The rules', 'A company with at least $30 million a year in mining revenue, and $90 million over three years', 'It can use its own people for some reports. The proposed rule would raise the numbers.'],
		['material', 'Material', 'The rules', 'Big enough that it could move the share price, or change someone’s mind', 'Bad news can be as material as good.'],
		['fact', 'Material fact', 'The rules', 'Anything that could be expected to move the price a lot', 'A strong drill hole can be one.'],
		['change', 'Material change', 'The rules', 'A change in the business, operations or capital that could move the price a lot', 'It needs news right away, and a report within 10 days.'],
		['qp', 'Qualified person', 'People', 'A licensed engineer or geoscientist, with five years or more of experience that fits', 'It depends on the job. You can be one for gold, and not for potash.'],
		['independent', 'Independent', 'People', 'With nothing that a reasonable person would think could sway your judgment', 'Shares, options and a job there all count against it.'],
		['expert', 'Expert', 'People', 'Someone whose report is used, with their consent, and who can be sued for it', 'That can be you.'],
		['ciro', 'CIRO', 'People', 'The body that watches trading on Canada’s exchanges', 'Big news goes to it first, and it can halt trading.'],
		['report', 'Technical report', 'Papers', 'The full public report on a mineral property, in the form the rule sets', 'It’s a summary, and not a place for every log.'],
		['release', 'News release', 'Papers', 'The first place that news goes, to everyone at once', 'Posting it only on your website isn’t enough.'],
		['mcr', 'Material change report', 'Papers', 'A form filed within 10 days of a material change', 'The news release usually gets attached.'],
		['mda', 'MD&A', 'Papers', 'Management’s discussion and analysis: the story behind the financial statements', 'Its project section often needs a qualified person too.'],
		['aif', 'AIF', 'Papers', 'Annual information form: a yearly description of the company and its projects', 'Venture companies don’t have to file one.'],
		['certificate', 'Certificate', 'Papers', 'A signed page saying who you are, and which parts of the report are yours', 'A false one can cost you your licence.'],
		['consent', 'Consent', 'Papers', 'A signed page letting the company file your report, and quote it', 'It says you’ve read what they wrote, and that it’s fair.'],
		['assessment', 'Assessment report', 'Papers', 'The report of work that keeps a mineral claim alive', 'After a few years it’s public. Read the old ones first.'],
		['sedar', 'SEDAR+', 'Places', 'The website where Canadian public companies file everything', 'It’s free to search.'],
		['smad', 'SMAD', 'Places', 'Saskatchewan’s online collection of assessment reports', 'Decades of them, free.'],
		['mars', 'MARS', 'Places', 'Saskatchewan’s online registry of mineral claims', 'You register the money you spent here.'],
		['effective', 'Effective date', 'Numbers', 'The date of the newest information in a report', 'It isn’t the date you signed.'],
		['historical', 'Historical estimate', 'Numbers', 'An estimate from before the company had the property, that it hasn’t verified', 'Use it as a clue. Never as a fact.'],
		['target', 'Exploration target', 'Numbers', 'A range of tonnes and grade that you hope to find', 'It has to be a range, with its basis and the warnings.'],
		['truewidth', 'True width', 'Numbers', 'How thick the zone is, measured straight across', 'Core length is nearly always longer.'],
		['composite', 'Composite', 'Numbers', 'Several samples reported as one interval, with an average weighted by length', 'Say which cut-off you used, and how much waste is in it.'],
		['including', 'Including', 'Numbers', 'A richer piece inside a longer interval', 'If it holds most of the metal, readers should see that.'],
		['equivalent', 'Metal equivalent', 'Numbers', 'Several metals turned into one number, using prices and recoveries', 'Always show the separate grades too.'],
		['inferred', 'Inferred', 'Numbers', 'The least certain kind of resource', 'Never added to the others.'],
		['pea', 'PEA', 'Numbers', 'A first, rough look at whether a project could make money', 'It isn’t a feasibility study, and can’t give reserves.'],
		['forward', 'Forward-looking', 'Words', 'About the future: plans, budgets, hopes and forecasts', 'You need a basis for it, and to say what could go wrong.'],
		['boilerplate', 'Boilerplate', 'Words', 'Standard text that’s pasted into everything', 'It’s fine for an address. It’s no good for risks.'],
		['nearology', 'Nearology', 'Words', 'Making a property sound good because of what’s next door', 'Ground doesn’t catch gold from its neighbours.'],
		['blackout', 'Blackout', 'Words', 'A time when people at the company can’t trade its shares', 'Usually from when results arrive until after they’re public.'],
		['halt', 'Halt', 'Words', 'A stop in trading while news goes out', 'Often under two hours.'],
		['jorc', 'JORC', 'Words', 'Australia’s code for reporting exploration results and resources', 'Its Table 1 is a good checklist anywhere.'],
		['sk', 'S-K 1300', 'Words', 'The United States’ rules for the same thing', 'Companies listed there may need both.'],
	].map(([id, name, group, means, note]) => ({ id, name, group, means, note }));
	return { PAPERS, TRIGGERS, ITEMS, NEVER, RESULTS, HISTORY, RESOURCE, SWORN, FORWARD, STUDIES, CLOCKS, CLAIM, WORK, ALWAYS, FIELD, NEW, WORDS, WANTED, TERMS, find: (list, id) => list.find(one => one.id === id) };
})();
