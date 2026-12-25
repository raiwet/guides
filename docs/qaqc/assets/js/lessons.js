// The lessons, in order. Nothing here touches the page. Limits and checklists come from protocols.js.
//   id, title, about     about is the line under its name in the list
//   parts                what's in it, top to bottom: { text }, { heading }, { list } or
//                        { explore, start }: something to play with, from explorers.js
//   check                a question at the end: ask, and choices as [text, isRight, why]
//   practice, tool       the kinds of problem, and the tool, that go with it
const Lessons = (function () {
	const { RULES, VISIT, CUSTODY, SOP, FLAGS, NEWS } = Protocols;
	const PARTS = [
		{ title: 'Principles', lessons: [
			{ id: 'what', title: 'Two halves: QA and QC', about: 'Stop mistakes, then prove you did', parts: [
				{ text: 'An assay’s just a number. <b>QA/QC is why anyone should believe it.</b>' },
				{ list: ['<b>Quality assurance (QA)</b> is what you do ahead of time, so things go right: training, written steps, a good lab, clean equipment', '<b>Quality control (QC)</b> is checking that they did: standards, blanks, duplicates, a second lab'] },
				{ text: 'People often do only the second half. But a check can’t fix a bad sample. It can only tell you that you have one, and only if it’s the right kind of check.' },
				{ text: 'And it’s cheap: extra checks add about a fifth to the assay bill, and assays are a small part of what a hole costs. <b>Redrilling isn’t.</b>' },
			], check: { ask: 'Which one is assurance, and not control?', choices: [['A written procedure for cutting core', true, 'It stops the problem from happening.'], ['Charting the standards', false, 'That checks the results after.'], ['Sending pulps to a second lab', false, 'That’s a check as well.']] }, practice: ['terms', 'what'], tool: 'terms' },
			{ id: 'target', title: 'Accurate, or just precise?', about: 'Two ways to be wrong', parts: [
				{ explore: 'target', start: { lean: 0.8, scatter: 0.2 } },
				{ list: ['<b>Accuracy:</b> on average, are you on target? If not, there’s a <b>bias</b>. Standards find it', '<b>Precision:</b> do repeats agree? If not, there’s <b>scatter</b>. Duplicates find it'] },
				{ text: 'Bias is the dangerous one. Scatter averages out over hundreds of samples. <b>Bias goes straight into the ounces</b>, and every repeat agrees with it.' },
				{ text: 'There’s a third problem that’s neither: <b>contamination</b>, where one sample gets into the next. Blanks find that.' },
			], check: { ask: 'Every sample is assayed twice at one lab, and each pair agrees within 2%. Is the lab right?', choices: [['You can’t tell from that', true, 'They could both be 10% high. It takes a standard, or another lab.'], ['Yes, 2% is superb', false, 'It’s precise. That isn’t the same as right.'], ['No, 2% is too much', false, 'It’s excellent agreement.']] }, practice: ['target'], tool: 'standard' },
			{ id: 'creep', title: 'Where error creeps in', about: 'Mostly before the lab', parts: [
				{ text: 'From rock to number, a sample’s cut down again and again: a hole, half the core, a scoop of crushed rock, a spoon of powder. <b>Every cut adds error.</b>' },
				{ text: 'Three kinds of duplicate let you see how much comes from where, because each one starts at a different step.' },
				{ explore: 'creep', start: { field: 35, coarse: 16, pulp: 6 } },
				{ text: 'Errors don’t just add. Their <b>squares</b> do, so the biggest one runs the show: 30, 10 and 5 make 32, and not 45. Fix the biggest first. For gold, that’s hardly ever the assaying.' },
			], check: { ask: 'Your field duplicates vary by 40%, and your pulps by 5%. The lab offers a better assay. Do you buy it?', choices: [['No: spend it on bigger samples', true, 'Taking the 5 down to 2 leaves you at 39.7%.'], ['Yes, every bit helps', false, 'This bit wouldn’t show.'], ['Yes, for field duplicates only', false, 'The assay isn’t what makes them differ.']] }, practice: ['creep'], tool: 'stages' },
			{ id: 'story', title: 'Why anyone checks: Bre-X', about: 'The gold that was never there', parts: [
				{ text: 'In the mid-1990s, a small Calgary company called <b>Bre-X</b> said it had found one of the biggest gold deposits in the world, at Busang in Indonesia. By 1997, it said 71 million ounces. Its shares were worth billions.' },
				{ text: 'There was no deposit. Gold had been added to the samples before they got to the lab. In March 1997, a partner drilled holes right beside the best ones, and found almost nothing. In May, an outside firm drilled its own, guarded every step, and found the same.' },
				{ heading: 'What was there to see' },
				{ list: ['Nearly <b>all the core was crushed</b>. Only bits about 10 cm long were kept, so there was little left to check', '<b>Repeats didn’t agree.</b> A sample at 1 g/t could come back as 2, or as nearly nothing', 'The gold grains <b>didn’t suit the rock</b>', 'Samples were out of independent hands on the way to the lab'] },
				{ text: 'The lab did its job. <b>Its standards would have passed.</b> That’s the lesson: QA/QC has to cover the whole trip, and someone who doesn’t gain from the answer has to be able to check it. Canada’s rules for mining news, NI 43-101, came out of this in 2001.' },
			], check: { ask: 'Which check would have caught it soonest?', choices: [['An outsider sampling the kept half of the core', true, 'If there’d been a kept half. That’s why you keep one.'], ['More standards', false, 'The lab was reading right.'], ['More pulp duplicates', false, 'The same salted powder, twice.']] }, practice: ['story'] },
			{ id: 'enough', title: 'How good is good enough?', about: 'Start from the decision', parts: [
				{ text: 'Before you plan any checks, ask: <b>what will these numbers decide?</b> And how wrong could they be before you’d decide differently?' },
				{ list: ['<b>Is there anything here?</b> A soil survey needs to tell a pattern from noise. Exact numbers don’t matter much', '<b>Where do we drill next?</b> You need to trust that rich is rich', '<b>How many ounces?</b> A 5% bias is 5% of the metal. Now it matters a lot', '<b>Ore or waste?</b> At a mine, it’s all about being right near the cut-off'] },
				{ text: 'Write down your <b>pass and fail rules now</b>, before a single result comes in. Rules made up later tend to suit what you were hoping for.' },
				{ text: 'If you think a project might turn into a resource one day, do it properly from the <b>first hole</b>. You can’t go back and add checks to a finished one.' },
			], check: { ask: 'It’s an early program with ten holes. Why bother with full QA/QC?', choices: [['If it works, those holes will be in the resource', true, 'Without checks, they may have to be redrilled.'], ['It’s the law for every hole', false, 'You have to say what you did. Nobody sets a number.'], ['It makes the grades higher', false, 'If anything, it takes away false hope.']] }, practice: ['enough'] },
		] },
		{ title: 'Planning a program', lessons: [
			{ id: 'size', title: 'How big a sample?', about: 'Crush finer, or take more', parts: [
				{ text: 'Imagine a bucket of white beans with four red ones in it. Take a cupful, and count. You might get none, or two. <b>Gold’s like that</b>: a few heavy grains, in a lot of rock.' },
				{ text: 'A French engineer named Pierre Gy worked out the least error a scoop can have. It depends on how <b>coarse</b> the pieces are, how <b>much</b> you take, how big the <b>grains</b> are, and the <b>grade</b>.' },
				{ explore: 'size', start: { size: 2, take: 300, grain: '0.1', grade: 2 } },
				{ list: ['Twice as much rock takes off about <b>30%</b> of the error', 'Crushing <b>half as big</b> takes off much more', 'The <b>lower</b> the grade, the worse it gets', 'Coarse gold makes everything hard'] },
				{ text: 'So a common fix is to crush finer before splitting, and to split out <b>1 kg</b> and not 250 g. It costs a few dollars a sample.' },
			], check: { ask: 'You want half the sampling error. How much more rock is that, if you don’t crush any finer?', choices: [['Four times', true, 'It goes with the square root of the weight.'], ['Twice', false, 'That only takes off about 30%.'], ['Half', false, 'Less rock makes more error.']] }, practice: ['size'], tool: 'protocol' },
			{ id: 'rates', title: 'How many checks?', about: 'About one in five, all told', parts: [
				{ text: 'There’s no law. But people who do this for a living mostly land near <b>20%</b> extra samples, counting every kind.' },
				{ explore: 'rates', start: { samples: 1000, one: 20, price: 45 } },
				{ list: ['<b>Standards:</b> 1 in 20 or so, and at least one in each group the lab runs', '<b>Coarse blanks:</b> 1 in 20, and after rich rock', '<b>Field duplicates:</b> 1 in 20', '<b>Coarse and pulp duplicates:</b> 1 in 20 to 1 in 40. Count the lab’s own, if it sends them to you', '<b>Second lab:</b> about 5% of the pulps'] },
				{ text: 'Heavier at the start, while you find out how your rock behaves. Lighter later, if everything’s calm. <b>Small jobs need a higher share</b>: ten samples still want one of each.' },
			], check: { ask: 'Your lab runs gold 48 at a time, and you put in one standard for every 60. What’s wrong?', choices: [['Some groups will have none of yours', true, 'You couldn’t judge those at all.'], ['Too many standards', false, 'It’s too few for that group size.'], ['Nothing, it’s over 1%', false, 'It isn’t the share. It’s where they land.']] }, practice: ['rates'], tool: 'plan' },
			{ id: 'kinds', title: 'What each check can see', about: 'It only tests the steps it goes through', parts: [
				{ explore: 'kinds', start: { kind: 'standard' } },
				{ text: 'That’s the whole trick. <b>A check only tests the steps it’s been through.</b> A packet of powder never met the crusher, so it can’t tell you about the crusher.' },
				{ text: 'And two results from one lab can’t find a lean. If the lab’s 8% high, both are 8% high, and they agree nicely.' },
			], check: { ask: 'The lab’s grinding bowl isn’t being cleaned. Which check will show it?', choices: [['A coarse blank after a rich sample', true, 'It gets ground in the same dirty bowl.'], ['A standard', false, 'It’s powder already, and may skip the bowl.'], ['A pulp duplicate', false, 'It’s the same dirty powder, twice.']] }, practice: ['kinds'], tool: 'plan' },
			{ id: 'standards', title: 'Choosing standards', about: 'Right grade, right rock, right method', parts: [
				{ text: 'A <b>certified reference material (CRM)</b> is a powder that many labs have assayed. Its certificate gives the agreed value, and how much good labs vary.' },
				{ list: ['<b>Three grades:</b> near your cut-off, near your average, and up where the riches are', '<b>Rock like yours:</b> sulphides if yours has sulphides', '<b>Your method:</b> many have one value for four acids and another for two', '<b>Enough of it</b> to last the program. A new batch is a new standard, with a new value', '<b>In sealed packets</b> of the size you need, such as 60 g. Loose jars settle, with the heavy grains at the bottom'] },
				{ heading: 'The number that trips people up' },
				{ text: 'A certificate has more than one “plus or minus”. The <b>SD between labs</b> is the one for your limits. The <b>95% confidence interval</b> is much smaller: it’s how sure they are of the average. Use that by mistake, and good results fail all day.' },
			], check: { ask: 'Your certificate says 2.40 g/t, SD 0.07, and 95% confidence interval ± 0.02. Where’s your fail line?', choices: [['2.19 and 2.61', true, 'Three SDs each way: 3 × 0.07 = 0.21.'], ['2.38 and 2.42', false, 'That’s the confidence interval. Nearly everything would fail.'], ['2.33 and 2.47', false, 'That’s one SD. A third of good results are outside it.']] }, practice: ['pick'], tool: 'standard' },
			{ id: 'blanks', title: 'Choosing blanks', about: 'Real rock, really barren', parts: [
				{ text: 'The best blank is <b>coarse</b>: fist-sized barren rock that has to be crushed and ground like everything else. Quartz, marble, granite, or barren core from nearby all work.' },
				{ list: ['<b>Prove it’s barren first.</b> Send ten, and to a second lab if you can', '<b>About the weight</b> of a real sample', '<b>Hard</b> enough to scour. A soft one cleans the machine less, and catches less', 'Barren for <b>every metal you care about</b>. Granite has some zinc and copper in it'] },
				{ heading: 'Where to put them' },
				{ text: 'Some at regular spots. And some <b>right after the richest rock</b>, where they’d catch the most. If you see visible gold, put two after it.' },
				{ heading: 'What passes?' },
				{ text: 'A common line is <b>5 or 10 times the detection limit</b>. For gold, 0.05 g/t is typical. What matters more is whether it’s big enough to change a decision.' },
			], check: { ask: 'Your blanks are packets of silica powder. They’ve all been clean for a year. What do you know?', choices: [['The furnace is clean. Nothing about the crusher', true, 'They’ve never been near it.'], ['There’s no contamination', false, 'Only in the last step.'], ['The powder’s expired', false, 'Silica keeps.']] }, practice: ['blank'], tool: 'blank' },
			{ id: 'hide', title: 'Keeping it blind', about: 'So nobody treats them differently', parts: [
				{ list: ['Number them <b>in the same series</b> as the core. Leave gaps in the tag book as you go', 'Take the <b>name off</b> the packet. Keep your own list of which is which', 'Don’t make a <b>pattern</b>. If every number ending in 0 is a standard, people notice', 'Never tell the lab the values until the results are in'] },
				{ text: 'The lab can see that a packet’s a packet. It’ll guess it’s a standard, but not which one. <b>That’s why you use several.</b>' },
				{ text: 'Coarse blanks and field duplicates can be truly blind: they’re rocks in a bag, like all the rest.' },
				{ text: 'The lab runs its own checks too. Ask for them with every job. They’re useful, and free, but they don’t replace yours: the lab knows what its own should read.' },
			], check: { ask: 'Who should decide where the checks go in the sequence?', choices: [['Your geologist, following the written plan', true, 'And moving some to sit beside the interesting rock.'], ['The lab', false, 'Then they aren’t blind.'], ['Nobody. Leave it to luck', false, 'Then some batches will have none.']] }, practice: ['hide'], tool: 'plan' },
			{ id: 'sop', title: 'One page that everyone follows', about: 'If it isn’t written, it isn’t the same twice', parts: [
				{ text: 'Write a <b>standard operating procedure</b> before you start. It should let someone new do the job right at 7 pm, with nobody to ask. It covers:' },
				{ list: SOP },
				{ text: 'Use numbers, and not adjectives. “Rerun if past 3 SD” is a rule. “Results are reviewed carefully” isn’t.' },
				{ text: 'Give it a <b>version and a date</b>. When you change it, write down when and why. Later you’ll need to know which samples were done which way.' },
			], check: { ask: 'What’s the test of a good procedure?', choices: [['Two people who’ve never met do it the same way', true, 'That’s what it’s for.'], ['It’s long', false, 'Then nobody will read it.'], ['It mentions best practice', false, 'It has to say what to do.']] }, practice: ['sop'] },
		] },
		{ title: 'Field practice', lessons: [
			{ id: 'rig', title: 'At the rig', about: 'You can’t check what never came up', parts: [
				{ heading: 'Core' },
				{ text: 'Write down the <b>recovery</b> of every run. If a soft, rich zone washes away, the sample that’s left isn’t the rock you drilled. No lab check will ever show it.' },
				{ heading: 'RC' },
				{ list: ['<b>Weigh every bag.</b> It’s your recovery. If one metre weighs a third of the last, find out why', 'Use a <b>cone or riffle splitter</b>, level and clean. Never a shovel or a pipe', '<b>Blow the hole clean</b> between metres', 'If it goes <b>wet</b>, stop. Wet cuttings smear up and down the hole, and the fine stuff floats away', 'Take <b>field duplicates</b> as a second split, at the rig'] },
				{ text: 'If you’ve got both kinds of drilling, put a few core holes beside RC ones, and compare them before you mix the data.' },
			], check: { ask: 'RC grades drop off slowly below a rich zone, for 20 m, in wet ground. What do you suspect?', choices: [['Smearing down the hole', true, 'Rich cuttings are falling back in. A core hole beside it will tell.'], ['A wonderful wide zone', false, 'Maybe. That’s what makes it so easy to fool yourself.'], ['A bad lab', false, 'It wouldn’t know the depth.']] }, practice: ['rig'] },
			{ id: 'shack', title: 'In the shack', about: 'Where samples get mixed up', parts: [
				{ list: ['<b>Draw the cut line</b> across the veins, so both halves match. Then always send the <b>same side</b>', 'Stop samples at <b>contacts</b>. Don’t mix barren and rich', 'Rinse the <b>saw</b>, and use fresh water. After visible gold, cut a brick', '<b>One bag open at a time.</b> Tag in, tag on the outside, tie it, next', 'Clean the table between samples', 'Have someone <b>check the bags against the list</b> before they’re sealed'] },
				{ text: 'For a <b>field duplicate</b> of core, there are two ways. Quarter it, and both parts are small. Or send the second half, and nothing’s left in the box. Either way, say which you did.' },
				{ text: 'The <a href="/guides/core-logging/">Drilling and Core Logging Guide</a> has the cutting and tagging in detail.' },
			], check: { ask: 'You’re about to cut core with a vein running along it. Where does the line go?', choices: [['So that half the vein’s on each side', true, 'Then either half stands for the whole.'], ['Beside the vein, to keep it whole', false, 'Then one half’s all vein, and the other has none.'], ['Wherever the core lies flat', false, 'Easy, and unfair.']] }, practice: ['shack'] },
			{ id: 'custody', title: 'Who’s had the samples?', about: 'Locks, seals and signatures', parts: [
				{ text: 'If anyone could have touched them, nobody can say they weren’t touched. <b>Chain of custody</b> is how you show it.' },
				{ list: CUSTODY },
				{ text: 'It protects honest people the most. If a number’s ever questioned, you’ve got the paper.' },
				{ heading: 'Signs that something’s wrong' },
				{ list: ['Repeats of the <b>same bag</b> don’t agree, and other bags do', 'Gold that <b>doesn’t suit the rock</b>: rounded river grains in a hard-rock vein', 'Grades that <b>don’t follow</b> the geology you logged', 'One person who’s always <b>alone with the samples</b>, and doesn’t want help'] },
			], check: { ask: 'Seal 1147 is on the list, and the sack shows up with 1174. What do you do?', choices: [['Hold it, and find out', true, 'It’s probably a slip of the pen. Prove it before it’s opened.'], ['Carry on. It’s close enough', false, 'That’s the one thing a seal’s for.'], ['Fix the list to say 1174', false, 'Not until you know what happened.']] }, practice: ['custody'] },
			{ id: 'surface', title: 'Soils, tills and rocks', about: 'Surface work needs checks as well', parts: [
				{ text: 'It’s cheaper than drilling, so people skip the checks. Then they drill the wrong hill.' },
				{ list: ['<b>Field duplicates</b>, 1 in 20: a second hole, a metre or two away. They tell you if a pattern’s real', '<b>Standards</b> at low levels, in soil or till, and not ore', '<b>Same layer</b> every time. Mixing horizons makes fake patterns', '<b>No jewellery, sunscreen or galvanized tools.</b> They leave gold, silver, zinc and titanium', 'If two crews work, have them <b>repeat</b> some of each other’s spots', 'Mix up the order before you send them. If the lab drifts, it won’t look like a trend on the map'] },
				{ text: 'That last one’s worth a lot, and it’s free. Send lines in order, and a lab’s bad afternoon turns into an anomaly.' },
			], check: { ask: 'A soil map has a sharp edge in copper, right where Monday’s samples end. What do you check first?', choices: [['The batch, the crew and the layer they dug', true, 'Nature doesn’t work Monday to Friday.'], ['The geology map for a fault', false, 'It could be. Rule out the calendar first.'], ['The price of copper', false, 'That won’t help.']] }, practice: ['soil'] },
		] },
		{ title: 'Laboratory practice', lessons: [
			{ id: 'choose', title: 'Picking a lab', about: 'What to ask before you send a rock', parts: [
				{ list: ['Is it <b>ISO 17025 accredited</b>, for <b>your method</b>, at the place where it’s done? Ask for the list', 'Is it <b>independent</b> of the company? If not, you’ll have to say so', 'What’s the <b>detection limit</b>? You want a tenth of the lowest grade that matters', 'What happens to results that are <b>too high</b>? Agree that they go on to the next method by themselves', 'How long are <b>rejects and pulps</b> kept, and what does it cost to get them back?', 'Will they send you <b>their own checks</b>, and the crush and grind tests?'] },
				{ text: 'The cheapest lab isn’t cheap if you have to do it twice. And the fastest one, in the busy season, may be cutting corners to get there.' },
				{ text: 'Pick your <b>second lab</b> at the same time. Send it 5% of the pulps every month or two, and not all at the end.' },
			], check: { ask: 'A lab’s accredited for copper by four acids. You need gold by fire assay. Is it accredited for your work?', choices: [['Not from what they’ve said', true, 'Ask to see if fire assay’s on the list.'], ['Yes, a lab is or it isn’t', false, 'It’s given method by method.'], ['Gold can’t be accredited', false, 'It can, and usually is.']] }, practice: ['choose'] },
			{ id: 'prep', title: 'Crush, split, grind', about: 'Where most lab trouble starts', parts: [
				{ explore: 'prep', start: { step: 'Crush' } },
				{ text: `The usual targets are <b>${RULES.crush}</b> after crushing, and <b>${RULES.grind}</b> after grinding. Labs test a few in every job with a sieve. <b>Ask for the results.</b>` },
				{ text: 'Coarse gold doesn’t grind. It’s soft, so it smears and flattens, and stays behind on the bowl. That’s bad for this sample, and worse for the next one. Ask for barren sand to be run after rich ones.' },
				{ text: 'And splitting matters. A <b>riffle</b> or <b>rotary splitter</b> is fair. A scoop off the top isn’t: heavy grains sink.' },
			], check: { ask: 'The lab’s crush test says 55% finer than 2 mm. The target was 70%. Why care?', choices: [['The 250 g they split out won’t stand for the bag as well', true, 'Coarser pieces mean more luck in the scoop.'], ['It’ll take longer to dry', false, 'It’s dried before that.'], ['The assay will fail', false, 'It’ll work fine, on the wrong scoop.']] }, practice: ['prep'], tool: 'protocol' },
			{ id: 'method', title: 'The right assay', about: 'What it dissolves, and how high it goes', parts: [
				{ list: ['<b>Fire assay</b> for gold: 30 or 50 g, melted with lead. Good from about 0.005 to 10 g/t, then a <b>gravimetric finish</b> above that', '<b>PhotonAssay</b> for gold: about 500 g of crushed rock, read with X-rays. No lead, much more rock, and a higher detection limit', '<b>Four acids</b> dissolve nearly everything. <b>Two acids (aqua regia)</b> leave some minerals behind', '<b>Handheld XRF</b> reads a spot. Good for picking samples. It needs its own standards, every day'] },
				{ text: 'Different methods give <b>different numbers for the same rock</b>, and neither’s wrong. So never mix them without checking. Keep the method beside every result in the database.' },
				{ text: 'And keep to one method for the whole program if you can. If you have to change, run 50 or so samples both ways.' },
			], check: { ask: 'Your nickel standard passes with four acids, and reads 15% low with two. Which one’s right?', choices: [['Both. They measure different things', true, 'Two acids give you the nickel in sulphides, mostly. That may be just what you want.'], ['Four acids', false, 'It’s the total. But some of that may never come out in a mill.'], ['Neither', false, 'They’re both doing what they do.']] }, practice: ['method'] },
			{ id: 'metallics', title: 'When gold’s coarse', about: 'Screen it out, and weigh it', parts: [
				{ text: 'If gold comes in grains you could see, a 30 g scoop mostly misses them. Now and then it grabs one, and reads 80 g/t. Neither number’s the rock.' },
				{ text: 'A <b>screen fire assay</b> takes about 1 kg of powder, sieves it, assays <b>everything</b> that stays on the screen, and averages it with the fines by weight.' },
				{ explore: 'metallics', start: { coarse: 2, fines: 1.4 } },
				{ list: ['Use it when <b>field pairs are wild</b>, or you see gold', 'Run some of the <b>ordinary-looking</b> samples too, and not only the rich ones', 'It also tells you <b>how much</b> of your gold is coarse. That sets your whole sampling plan'] },
			], check: { ask: 'You run screen assays only on samples that came back over 10 g/t, and most of them drop. What does it prove?', choices: [['Not much: you picked the lucky ones', true, 'High ones tend to come back lower, whatever you do. Test low ones too, and see how many go up.'], ['The lab reads high', false, 'Look at the standards for that.'], ['There’s no coarse gold', false, 'It’s more likely that there is.']] }, practice: ['screen'], tool: 'screen' },
			{ id: 'visit', title: 'Visit the lab', about: 'An hour in the prep room', parts: [
				{ text: 'Go once at the start, and then each year or so. Spend your time where the rock’s <b>received, crushed and ground</b>. Follow one sample the whole way.' },
				{ list: VISIT },
				{ text: 'Write it up the same day: date, who you met, what you saw, what they said they’d fix. It’s part of your QA, and it goes in the report.' },
			], check: { ask: 'What’s the best sign you’ll see in a prep room?', choices: [['Someone cleaning the machine, without being asked', true, 'It’s a habit, and not a show.'], ['A framed certificate', false, 'Nice. It doesn’t clean the bowl.'], ['A new machine', false, 'New ones get dirty too.']] }, practice: ['visit'] },
		] },
		{ title: 'Interpreting results', lessons: [
			{ id: 'chart', title: 'Draw it', about: 'Your eye finds what a table hides', parts: [
				{ text: 'Put a standard’s results <b>in the order they were run</b>, with lines at 2 and 3 SD. It’s called a control chart.' },
				{ explore: 'chart', start: { what: 'fine' } },
				{ text: 'Look at the <b>shape</b> before you look for fails. A slow creep, or a step, can sit inside the lines for months and still push every sample.' },
				{ text: 'If you’ve got several standards, turn each result into <b>SDs from its own value</b> (a z-score), and put them all on one chart. It’s the fastest way to see if it’s the lab, or only one standard.' },
			], check: { ask: 'Nothing on your chart is past 2 SD, but the last 12 points are all below the middle. What do you do?', choices: [['Ask the lab what changed', true, '12 in a row on one side is less likely than 1 in 1,000 by luck.'], ['Nothing. They all pass', false, 'The rule passed. The lab’s leaning.'], ['Rerun everything', false, 'Not yet. Find out how big the lean is, and if it matters.']] }, practice: ['charts'], tool: 'standard' },
			{ id: 'rules', title: 'Pass, warn or fail', about: 'And why 1 in 20 looks bad for no reason', parts: [
				{ list: ['<b>Past 3 SD:</b> fail', '<b>Two in a row past 2 SD, on the same side:</b> fail', '<b>One past 2 SD:</b> a warning. Watch the next one', `<b>${RULES.run} or more in a row on one side:</b> no fail, but the lab’s leaning`] },
				{ text: 'Why not fail at 2? Because a <b>perfect</b> lab goes past 2 SD about 1 time in 22. Past 3, it’s 1 in 370.' },
				{ explore: 'alarms', start: { many: 100, limit: 2, lean: 0 } },
				{ text: 'Now add a real lean, and see how few get caught one at a time. That’s why you need the average and the runs as well.' },
				{ text: 'After 30 or so results, compare your lab’s own scatter with the certificate’s. If it’s <b>much tighter</b>, you can use tighter limits. If it’s <b>looser</b>, ask why. Don’t just widen the lines.' },
			], check: { ask: 'A report has 400 standards, and says none was past 2 SD. What’s your reaction?', choices: [['Suspicion', true, 'About 18 should be, by luck alone.'], ['Admiration', false, 'Nobody’s that good. Something was left out, or the limits are too wide.'], ['Nothing', false, 'It’s a strong clue.']] }, practice: ['control', 'false'], tool: 'standard' },
			{ id: 'swap', title: 'Fail, or a mix-up?', about: 'Look for its twin first', parts: [
				{ text: 'When a standard’s <b>wildly</b> off, check your other standards. If it reads just like one of them, someone grabbed the wrong packet. It’s the most common “fail” there is.' },
				{ list: ['Does it match <b>another standard</b>, within 2 SD?', 'Does it match a <b>blank</b>?', 'Is it off for <b>every element</b>? A swap changes them all. A lab problem usually changes one or a few', 'Is a real sample next to it reading <b>exactly</b> like the standard? Then two bags were switched'] },
				{ text: 'If you can prove it, fix the label, keep the result, and write down why. If you <b>can’t</b> prove it, it’s a fail. “Probably a swap” is what people say when they don’t want to rerun.' },
			], check: { ask: 'A standard reads far too high for gold, but its copper, iron and arsenic are all just right. Swap?', choices: [['No. It’s the right packet, with bad gold', true, 'The other elements are its fingerprint.'], ['Yes, it’s far off', false, 'Then the others would be off as well.'], ['Yes, if the gold matches another one', false, 'The rest would have to match that one too.']] }, practice: ['swap'], tool: 'standard' },
			{ id: 'dirty', title: 'Reading blanks', about: 'How much, and does it matter?', parts: [
				{ text: 'When a blank isn’t clean, look <b>one sample back</b>. Divide the blank by the sample before it. That’s how much carries over.' },
				{ explore: 'dirty', start: { rich: 60, share: 0.5, cut: 0.4 } },
				{ list: ['Under about <b>0.5%</b> is what most labs manage', 'If the sample before <b>wasn’t</b> rich, it wasn’t carry-over. Look at the blank rock, or for dirt all over the lab', 'Plot every blank against the sample before it. If the line climbs, the cleaning’s poor'] },
				{ text: 'Carry-over takes from the rich, and gives to the poor. The total hardly changes. But zones look <b>wider</b> than they are, and that adds tonnes.' },
			], check: { ask: 'A blank reads 0.08 g/t after a barren sample, and the next five blanks are clean. What’s likely?', choices: [['A stray grain in the blank rock, or a mix-up', true, 'There was nothing rich to carry over. Log it, and watch.'], ['Terrible cleaning', false, 'You’d see it after rich ones, over and over.'], ['The whole batch is bad', false, 'One small one, out of six.']] }, practice: ['carry'], tool: 'blank' },
			{ id: 'repeat', title: 'Do pairs agree?', about: 'HARD, CV, and what’s fair to expect', parts: [
				{ text: 'For one pair: <b>HARD = half the gap ÷ the average</b>. 1.0 and 1.2 is 9%. For a pile of pairs, find the HARD that <b>90%</b> of them are under.' },
				{ text: 'Or use the average <b>coefficient of variation (CV)</b>. It’s a bit more maths, and it’s the fairest single number. The tool does both.' },
				{ explore: 'repeat', start: { spread: 18, metal: 'gold' } },
				{ list: ['What’s good depends on the <b>metal</b>. Copper in a porphyry should repeat within 5% (CV). Coarse gold may never beat 20%', '<b>Pulps</b> should beat <b>coarse</b> ones, which should beat <b>field</b> ones', 'Leave out pairs <b>near the detection limit</b>', 'Look at which side’s higher. It should be about <b>half and half</b>'] },
				{ text: 'And look at the picture. One wild pair out of 100 is a mix-up. A cloud that’s fat everywhere is the rock.' },
			], check: { ask: 'Field pairs of coarse gold: 90% are under 45% HARD. The lab’s pulps are under 10%. What do you tell your boss?', choices: [['The lab’s fine. The gold’s nuggety, so we need more rock', true, 'And no single assay should be trusted much.'], ['We need a new lab', false, 'Pulps under 10% is good work.'], ['Everything’s fine', false, 'It’s normal, and it has to change how you sample.']] }, practice: ['hard', 'agree'], tool: 'pairs' },
			{ id: 'limit', title: 'Down near nothing', about: 'Low numbers always look bad', parts: [
				{ explore: 'limit', start: { times: 3, best: 5 } },
				{ text: 'At the <b>detection limit</b>, a result can be off by 100%. At 10 times the limit, it’s about 10%, plus the method’s own error.' },
				{ list: ['Judge pairs only <b>above about 10 times</b> the limit', 'Choose a method whose limit is a <b>tenth of your cut-off</b>', 'Keep <b>&lt;0.005</b> in the database as it is. Put half the limit in another column, for sums', 'Never write it as <b>0</b>. And never leave it blank: blank means “not assayed”'] },
			], check: { ask: 'Someone shows you 300 pairs of soil samples with a terrible HARD. What do you ask?', choices: [['How many are near the detection limit?', true, 'In soils it’s often most of them.'], ['Which lab was it?', false, 'It’d look the same at any lab.'], ['Who took them?', false, 'Later, perhaps.']] }, practice: ['limit'], tool: 'pairs' },
			{ id: 'lean', title: 'Two labs that disagree', about: 'A slope, a shift, and who’s right', parts: [
				{ text: 'Send about 5% of your pulps to a second lab, <b>with standards mixed in</b>. Plot one lab against the other.' },
				{ explore: 'lean', start: { slope: 1.08, shift: 0, spread: 10 } },
				{ list: ['<b>A slope:</b> the gap grows with the grade. Often calibration, or a different digestion', '<b>A shift:</b> the same at every grade. It matters most near the cut-off', '<b>Scatter only:</b> no lean. They both have ordinary error'] },
				{ text: 'Use a line made for this, called <b>reduced major axis</b>. An ordinary trend line in Excel assumes one lab’s perfect, and tilts too flat.' },
				{ text: 'The line can’t say <b>who’s right</b>. The standards can. And don’t pick only rich samples to send: they’ll come back lower by luck alone.' },
			], check: { ask: 'The labs differ by 6%, and you forgot to send standards to the second one. What do you know?', choices: [['Only that they differ', true, 'Send the standards, and run some of the pulps again.'], ['Yours is wrong', false, 'You can’t tell.'], ['Theirs is wrong', false, 'You can’t tell that either.']] }, practice: ['lean'], tool: 'labs' },
		] },
		{ title: 'Handling failures', lessons: [
			{ id: 'fail', title: 'What to run again', about: 'From the last good one to the next', parts: [
				{ text: 'A failed standard isn’t about the standard. It’s about <b>the samples around it</b>.' },
				{ explore: 'fail', start: { bad: 's2' } },
				{ text: 'You only know it was fine at the last good one, and fine at the next. So everything in between goes again, from the <b>pulps</b>, with a fresh standard in it. If the crushing’s to blame, go back to the <b>rejects</b>.' },
				{ explore: 'fails', start: { what: 'far' } },
				{ text: 'Then <b>compare</b> the reruns with the first results. If they agree, the standard may have been the odd one out. If they don’t, use the new ones, and keep the old ones on file.' },
				{ text: '<b>Until it’s sorted, nobody hears the grades.</b> Not the boss, and not the market.' },
			], check: { ask: 'It’s Friday. The best hole of the year has a failed standard right in the middle of it. The president wants the numbers. What do you say?', choices: [['It’s being rerun, and I’ll have it next week', true, 'If it’s real, it’ll be there next week.'], ['Here they are, but don’t tell anyone', false, 'That never works.'], ['Here they are. It’s probably a swap', false, 'Prove it first.']] }, practice: ['fail'], tool: 'fail' },
			{ id: 'log', title: 'Write it all down', about: 'A failure with a fix beats no failures', parts: [
				{ text: 'Keep one log for the whole program. For each problem:' },
				{ list: ['<b>What</b> failed, by how much, on which certificate and what day', '<b>Which samples</b> it touches', '<b>What you think</b> happened, and how you know', '<b>What was done</b>, who decided, and when', '<b>What came back</b>, and which results are now in use'] },
				{ text: '<b>Never delete a check.</b> Not a swap, not a silly one, not the one that’s embarrassing. If your chart has 212 points and you sent 215, somebody will ask.' },
				{ text: 'When something comes up twice, stop fixing it and start asking <b>why</b>. The bowl’s dirty. Why? No sand. Why? It ran out. Why? Nobody orders it. <b>Fix that one.</b>' },
			], check: { ask: 'An auditor finds 31 failures in your log, each with a cause and a fix. What do they think?', choices: [['Someone’s paying attention', true, 'It’s the empty log that worries them.'], ['It’s a sloppy program', false, 'Failures are normal. Hiding them isn’t.'], ['It should have been tidied up', false, 'Tidying up is the worst thing you could do.']] }, practice: ['log'], tool: 'fail' },
			{ id: 'month', title: 'Look at it every month', about: 'Small leans hide in big piles', parts: [
				{ text: 'Check each batch the <b>day it arrives</b>. The lab still has the pulps out, and remembers. Then, <b>every month</b>, put everything together and look again.' },
				{ explore: 'see', start: { sd: 3, lean: 2, week: 8 } },
				{ text: 'A 2% lean is invisible in one batch. It takes dozens of results to see. But on a million-ounce deposit it’s 20,000 ounces.' },
				{ list: ['Every standard, as <b>SDs on one chart</b>', 'The <b>average</b> of each one, against its certificate', 'Blanks against the <b>sample before</b>', 'Pairs, by <b>kind</b>, with their CV', 'What’s come back from the <b>second lab</b>', 'What’s in the <b>log</b>, and what’s still open'] },
				{ text: 'One page, one hour, sent to whoever signs. If it’s boring, good.' },
			], check: { ask: 'You find the standard’s averaged 3% high since spring, and nothing ever failed. The best next step?', choices: [['Send a set of pulps, with standards, to the second lab', true, 'It tells you if your samples are high too, and by how much.'], ['Take 3% off every grade', false, 'Never. You’d be making up data from one clue.'], ['Wait and see', false, 'It’s waited since spring.']] }, practice: ['month'], tool: 'standard' },
		] },
		{ title: 'Data management', lessons: [
			{ id: 'survey', title: 'Not just assays', about: 'Collars, surveys, density and logs', parts: [
				{ text: 'A perfect assay in the wrong place is a wrong assay. Everything that goes in the model needs a check.' },
				{ list: ['<b>Collars:</b> survey them with a good GPS, and have some done twice. Compare with the ground surface: a hole can’t start 8 m in the air', '<b>Down-hole surveys:</b> run a test on a stand with a known direction. Watch for magnetic rock. Write <b>true or magnetic</b> every time', '<b>Density:</b> weigh a metal block every day, repeat 1 in 20, and send some to a lab', '<b>Recovery and RQD:</b> have a second person redo 1 in 20', '<b>Logging:</b> two people log the same 100 m, and compare', '<b>Magnetic and XRF readings:</b> a daily check on something you know'] },
				{ text: 'They’re all the same three ideas: something you <b>know</b> (a standard), something that should read <b>nothing</b> (a blank), and doing it <b>twice</b> (a duplicate).' },
			], check: { ask: 'What’s the “standard” for a density station?', choices: [['A metal block of known density', true, 'If it reads wrong today, so does every rock.'], ['A gold standard', false, 'It’s powder, and it’s for assays.'], ['The heaviest rock you have', false, 'You don’t know its true density.']] }, practice: ['measure'] },
			{ id: 'base', title: 'From lab to database', about: 'Load it, don’t type it', parts: [
				{ text: 'You can do everything right, and then lose it in a spreadsheet: a sorted column, a shifted row, a typed 1.4 for 14.' },
				{ text: 'Rules that stop most of that are in the <a href="/guides/databases/">Databases Guide</a>.' },
				{ list: ['Load the <b>lab’s own file</b>. No typing, and no copying from a PDF', 'Match on the <b>sample number</b>, and never on row order', 'Let <b>one or two people</b> change things, and keep a record of every change', 'Keep the <b>raw result, the unit, the method, the lab and the certificate</b> for each one', 'Use a <b>real database</b> once it’s more than a few holes. CIM’s guidelines say the same', '<b>Back it up</b>, somewhere else'] },
				{ heading: 'Then check it' },
				{ list: ['Run a program for <b>gaps, overlaps, repeats</b>, and depths past the end of the hole', 'Compare some with the <b>signed certificates</b>: 5 to 10%, and all of the rich ones. More than 1% wrong means check everything', 'Look at the <b>highest and lowest</b> 20 of everything'] },
			], check: { ask: 'You find 3 typing mistakes in 100 values. The database has 8,000. What’s next?', choices: [['Reload it all from the lab’s files', true, 'There could be over 200 of them.'], ['Fix the three', false, 'And leave the other 200-odd.'], ['Put in the report that it was checked', false, 'It was, and it failed.']] }, practice: ['data', 'intervals'], tool: 'table' },
			{ id: 'old', title: 'Old data', about: 'Rescue it, or leave it out', parts: [
				{ text: 'Old holes can save a fortune, or sink a resource. Work through what you have:' },
				{ list: ['<b>Certificates?</b> Then you can check the database against them', '<b>Core, rejects or pulps?</b> Resample 5 to 10%, with your own standards. It’s the cheapest rescue there is', '<b>Collars you can find?</b> Survey them', '<b>None of it?</b> Drill a few <b>twins</b>'] },
				{ text: 'With a twin, compare <b>the zone</b>: its depth, width and average. Don’t expect the metres to match. Two holes a few metres apart never do.' },
				{ text: 'Watch the <b>units</b>. 1 oz per short ton is 34.29 g/t. Watch the <b>detection limits</b> too: old ones were often higher than your cut-off is now.' },
				{ text: 'If you can’t confirm it, you may still use it for <b>shapes</b>, and to pick targets. Don’t use it for grades, and say so.' },
			], check: { ask: 'Old assays average 12% higher than your resamples of the same core. What’s the honest thing to do?', choices: [['Find out why, and don’t use the old grades until you have', true, 'It may be the old lab, the old sampling, or your resampling.'], ['Average the two', false, 'One of them’s wrong.'], ['Use the old ones. They’re published', false, 'You now have proof they may be high.']] }, practice: ['old'], tool: 'labs' },
		] },
		{ title: 'Reporting', lessons: [
			{ id: 'tell', title: 'Writing it up', about: 'What has to be said, and how', parts: [
				{ text: 'In Canada, <b>NI 43-101</b> says that when a company puts out results in writing, it has to say what QA/QC it had, and what the qualified person did to verify the data. A news release should cover:' },
				{ list: NEWS },
				{ text: 'In a <b>technical report</b>, it goes in <b>Item 11</b> (sample preparation, analyses and security) and <b>Item 12</b> (data verification). There, the qualified person has to give an <b>opinion</b>: is it good enough for what it’s used for?' },
				{ list: ['Give <b>numbers</b>: how many went in, how many failed, what you did', 'Show the <b>charts</b>, with limits and a sensible scale', 'Say what <b>wasn’t</b> done, or wasn’t good, and what it means', 'Skip “rigorous”, “industry-standard” and “robust”. They say nothing'] },
				{ text: 'These are the 2011 rules, still in force as of late 2026. A replacement was proposed in June 2025, and it asks for more about verification. Australia’s code (JORC) wants the same things in its Table 1, and is being updated too.' },
				{ text: 'The rest of a release, and of a technical report, is in the <a href="/guides/reporting/">Reporting Guide</a>.' },
			], check: { ask: 'Which line belongs in a report?', choices: [['“3 of 118 blanks were over 0.05 g/t. All followed samples over 20 g/t, and 41 samples were rerun”', true, 'What happened, why, and what was done.'], ['“Contamination wasn’t considered significant”', false, 'Says who, and from what?'], ['“The lab has an excellent reputation”', false, 'That’s gossip, and not a result.']] }, practice: ['tell'], tool: 'write' },
			{ id: 'judge', title: 'Judging someone else’s', about: 'Ten things that should make you ask', parts: [
				{ text: 'One day you’ll be reading a report to decide on a job, a joint venture or a purchase. Go to Items 11 and 12 first. Watch for:' },
				{ list: FLAGS },
				{ text: 'Then ask for the <b>raw file</b> of standards, blanks and duplicates, and chart it yourself. It takes an hour. If they won’t send it, that’s an answer too.' },
				{ text: 'And look for what’s <b>not there</b>. Recovery. Field duplicates. Who had the samples.' },
			], check: { ask: 'Which report worries you more?', choices: [['One with no failures at all', true, 'With enough checks, some always fail.'], ['One with 4% failures, all rerun', false, 'That’s a healthy program.'], ['One that says its 2015 holes were left out', false, 'That’s honest, and careful.']] }, practice: ['judge'] },
			{ id: 'start', title: 'On a shoestring', about: 'What to do when it’s just you', parts: [
				{ text: 'Small budget, sixty samples, one geologist. You can still do it right:' },
				{ list: ['<b>Two standards, two coarse blanks, one or two field duplicates.</b> It’s about $300', 'A bag of <b>barren rock</b>, checked once', 'One <b>written page</b>: how you sample, what goes in, what’s a fail', 'Ask the lab for <b>its own checks</b> and its grind tests. They’re free', '<b>Zip ties with numbers</b> on the sacks, and a photo of each', '<b>Keep the pulps and rejects.</b> Then you can always go back', 'A <b>chart</b>, the same day the results come in'] },
				{ text: 'The big programs do the same things, with more of each. If you only remember three: <b>know something, check for nothing, and do some twice.</b>' },
			], check: { ask: 'You can only do one thing from this whole guide. Which one keeps the most doors open?', choices: [['Keep the core, rejects and pulps, and label them', true, 'Every check can still be done later.'], ['Buy the priciest assay', false, 'It fixes the smallest error.'], ['Write a longer report', false, 'About what?']] }, practice: ['start'], tool: 'plan' },
		] },
	];
	const LIST = PARTS.flatMap(({ lessons }) => lessons);
	return { PARTS, LIST, find: id => LIST.find(lesson => lesson.id === id) };
})();
