// The lessons, in order. Nothing here touches the page.
//   id, title, about     about is the line under its name in the list
//   parts                what's in it, top to bottom: { text }, { heading }, { list } or
//                        { explore, start }: something to play with, from explorers.js
//   check                a question at the end: ask, and choices as [text, isRight, why]. The right one goes first
//   practice, tool       the kinds of problem, and the tool, that go with it
const Lessons = (function () {
	const PARTS = [
		{ title: 'Overview', lessons: [
			{ id: 'what', title: 'What geostatistics is', about: 'Filling in between samples, and saying how sure you are', parts: [
				{ text: 'You have samples at some places, and you want to know about the rest. <b>Geostatistics</b> is the branch of statistics for that. It uses one fact: <b>things close together are usually more alike</b> than things far apart.' },
				{ explore: 'field', start: { way: 'random', many: 64 } },
				{ text: 'The same made-up ground comes back all through this guide: copper in till, over 2 km by 2 km. Since we made it up, we know the truth, so you can see how well each method does.' },
				{ text: 'Any map program can fill in between dots. What sets geostatistics apart is that it <b>measures</b> how alike nearby samples are, uses that to set the weights, and says <b>how far off</b> the answer could be.' },
			], check: { ask: 'What does geostatistics measure first, before it makes a map?', choices: [['How quickly things stop being alike with distance', true, 'That’s the variogram, and everything else rests on it.'], ['The highest value', false, 'It matters, but it doesn’t set the weights.'], ['How many samples fit on the page', false, 'That’s a mapping question.']] }, practice: ['terms'], tool: 'terms' },
			{ id: 'why', title: 'Why ordinary statistics isn’t enough', about: 'Your samples aren’t independent', parts: [
				{ text: 'Most of statistics assumes that each sample’s <b>independent</b>: knowing one tells you nothing about the next. That suits dice. It doesn’t suit the ground, where the sample next door is half the answer.' },
				{ list: ['<b>Good news:</b> a nearby sample is information. You can estimate spots you never sampled.', '<b>Bad news:</b> ten samples from one corner aren’t ten separate facts. The usual formulas will say you’re surer than you are.', '<b>And:</b> an average has no map. It can’t say where the high part is.'] },
				{ explore: 'set_questions', start: { which: 'What’s here?' } },
			], check: { ask: 'You take 50 soil samples in one corner of a farm. What’s wrong with using them for the farm’s average?', choices: [['They mostly repeat each other', true, 'They’re alike because they’re close. They describe the corner.'], ['Fifty is too few for an average', false, 'Fifty spread out would do nicely.'], ['Soil can’t be averaged', false, 'It can. The trouble’s where they were taken.']] }, practice: ['terms'], tool: 'method' },
			{ id: 'uses', title: 'Where it’s used', about: 'From gold to groundwater to fish', parts: [
				{ explore: 'set_fields', start: { which: 'Groundwater' } },
				{ text: 'It started with gold, and the words still sound like mining. But nothing in it needs a mine. If a thing has a place and a value, it can be done.' },
				{ text: 'For ore, cut-offs, block models and resource classes, see the <a href="/guides/resource-estimation/">Resource Estimation Guide</a>. This guide’s about the method itself.' },
			], check: { ask: 'Which of these is a poor fit for geostatistics?', choices: [['The chance that a coin lands heads', true, 'It has no location, and no neighbours.'], ['Salt in a field near Estevan', false, 'A value at a place, with likeness between neighbours.'], ['Snow depth across a watershed', false, 'It’s used for exactly that.']] }, practice: ['terms'], tool: 'cases' },
			{ id: 'steps', title: 'Steps in a study', about: 'From a question to a map you can defend', parts: [
				{ explore: 'set_stages', start: { which: '1. Ask' } },
				{ text: 'People hurry to step 5, because that’s where the map comes out. Most mistakes are made in steps 1 to 4. <b>Kriging’s the easy part</b>: a computer does it in a second.' },
			], check: { ask: 'Which step takes the most judgement?', choices: [['Looking at the data, and fitting a variogram', true, 'The computer can’t know what the ground’s like.'], ['Solving the kriging equations', false, 'The computer does that without help.'], ['Picking colours for the map', false, 'It matters for readers, but it isn’t the hard part.']] }, practice: ['traps'], tool: 'method' },
			{ id: 'origins', title: 'Origins of geostatistics', about: 'Gold, forests and weather, at about the same time', parts: [
				{ explore: 'tale_origins', start: { which: 'Krige’s regression' } },
				{ text: 'Three people in three fields found nearly the same answer within about ten years: <b>Matheron</b> for ore, <b>Gandin</b> for weather and <b>Matérn</b> for forests. None of them was copying the others.' },
				{ text: 'The French word <i>krigeage</i> was made up by a colleague, Pierre Carlier, and Matheron made it famous. “Krige” is said with a hard <i>g</i>. In English, “kriging” can have a hard or soft one.' },
			], check: { ask: 'What did Krige notice in South Africa’s gold mines?', choices: [['Blocks picked as rich turned out less rich', true, 'Picking the highest estimates also picks the luckiest ones.'], ['Gold grades follow a bell curve', false, 'They have a long tail. Sichel showed that.'], ['Deeper rock is richer', false, 'That isn’t what he’s known for.']] }, practice: ['history'], tool: 'cases' },
		] },
		{ title: 'Statistics first', lessons: [
			{ id: 'spread', title: 'Averages and spread', about: 'Mean, median, variance, and one bad sample', parts: [
				{ text: 'The <b>mean</b> is the total shared out evenly. The <b>median</b> is the middle value. The <b>variance</b> is the average squared distance from the mean, and its square root is the <b>standard deviation</b>, in the same units as your data.' },
				{ explore: 'outlier', start: { high: 50 } },
				{ text: 'The <b>coefficient of variation</b> (CV) is the standard deviation over the mean. Under about 0.5, most methods behave. Over 1, a few samples are running the show, and you should know which.' },
			], check: { ask: 'The mean’s 60, and the median’s 25. What does that tell you?', choices: [['A few high values are pulling the mean up', true, 'The median doesn’t feel them.'], ['Half the samples are over 60', false, 'Half are over 25. Far fewer are over 60.'], ['There’s been a mistake', false, 'It’s normal for metals, rain and pollution.']] }, practice: ['describe'], tool: 'describe' },
			{ id: 'histogram', title: 'Histograms and skewness', about: 'The first picture to draw', parts: [
				{ explore: 'heaped', start: { of: 'values' } },
				{ text: 'Draw this before anything else. You’re looking for:' },
				{ list: ['<b>A long tail,</b> which means logs or ranks may help later.', '<b>Two humps,</b> which usually means two kinds of ground mixed together. Split them.', '<b>A spike at the low end,</b> which is often the lab’s detection limit.', '<b>A lonely value</b> far from the rest. Check it before you trust it, and before you delete it.'] },
			], check: { ask: 'A histogram has two clear humps. What should you look for first?', choices: [['Two rock or soil types mixed together', true, 'Map each hump. They’re often in different places.'], ['A better colour', false, 'The colour isn’t the trouble.'], ['A bigger computer', false, 'The sums are fine. It’s two families in one.']] }, practice: ['describe'], tool: 'describe' },
			{ id: 'normalcurve', title: 'The normal distribution', about: 'The bell curve, and why it’s handy', parts: [
				{ explore: 'bell', start: { from: -1, to: 1 } },
				{ text: 'Two numbers describe all of it: the mean and the standard deviation. So if you know those, you know the odds of <b>any</b> value. About 68% falls within one standard deviation, 90% within 1.645, and 95% within 1.96.' },
				{ text: 'Ground rarely follows one. But errors often nearly do, and simulation is built on it. That’s why so much effort goes into turning data into a bell curve, and back.' },
			], check: { ask: 'An estimate’s 50, and its standard deviation is 10. If errors follow a bell curve, where’s the 90% range?', choices: [['About 34 to 66', true, '1.645 × 10 is about 16 either way.'], ['40 to 60', false, 'That’s one standard deviation, or about 68%.'], ['0 to 100', false, 'That’s five either way, which is nearly certain.']] }, practice: ['bellodds'], tool: 'odds' },
			{ id: 'longtails', title: 'The lognormal distribution', about: 'When the logs make a bell curve', parts: [
				{ explore: 'longtail', start: { cv: 1 } },
				{ text: 'If you multiply many small effects together, you get this shape. It’s common for gold, arsenic, permeability and rain. There’s no value below zero, most of them are low, and the tail’s long.' },
				{ text: 'The catch: <b>the average isn’t typical</b>. With a CV of 2, most of the ground’s far below it. And a handful of samples can easily miss the tail, so the average of a few comes out too low more often than not.' },
			], check: { ask: 'For a lognormal metal, a random spot is most likely…', choices: [['Below the mean', true, 'The median’s lower than the mean, so more than half are below it.'], ['Above the mean', false, 'Only the tail’s above it.'], ['Exactly at the mean', false, 'The mean’s pulled up by the tail.']] }, practice: ['lognormal'], tool: 'logs' },
			{ id: 'covariance', title: 'Covariance and correlation', about: 'Two things that rise and fall together', parts: [
				{ explore: 'together', start: { rho: 0.7 } },
				{ text: '<b>Covariance</b> is the average of one thing’s distance from its mean times the other’s. <b>Correlation</b> is the same, with the units taken out, so it runs from −1 to 1. Square it to get the share of the variance that one explains in the other.' },
				{ text: 'Here’s the jump that makes geostatistics work: the two things can be <b>the same metal at two places</b>. How alike are copper here, and copper 100 m from here? That’s a correlation too, and you can work it out for every distance.' },
			], check: { ask: 'Two metals have a correlation of 0.6. How much of one’s variance does the other explain?', choices: [['36%', true, '0.6 × 0.6 is 0.36.'], ['60%', false, 'Square it first, to get a share of the variance.'], ['40%', false, 'That’s 1 minus 0.6, which means nothing here.']] }, practice: ['together'], tool: 'describe' },
			{ id: 'randomfunction', title: 'Random variables and random functions', about: 'Treating the ground as one draw of many', parts: [
				{ text: 'The ground isn’t random. It has one real value at each spot. But <b>you</b> don’t know it, so we treat the unknown as a <b>random variable</b>: a list of possible values, each with its odds.' },
				{ text: 'Put one at every spot, tie them together so that neighbours agree, and you have a <b>random function</b>. The ground is taken to be one draw from it. Geologists sometimes dislike that. It’s a way to keep score of what you don’t know, and not a claim about how the rock formed.' },
				{ explore: 'parts', start: { range: 800, nugget: 0 } },
				{ text: 'Each setting above is a different random function. The map is one draw from it. A variogram is the recipe, and your ground is a cake.' },
			], check: { ask: 'What does “random” mean here?', choices: [['We don’t know the value, so we give it odds', true, 'The doubt’s ours, and not the rock’s.'], ['The rock formed by chance', false, 'It had reasons. We just can’t see them all.'], ['Samples were taken at random', false, 'That’s a different use of the word.']] }, practice: ['terms'], tool: 'terms' },
		] },
		{ title: 'Looking at spatial data', lessons: [
			{ id: 'support', title: 'Support', about: 'A value belongs to a size', parts: [
				{ text: 'An assay isn’t the value of a place. It’s the value of a <b>piece</b>: this much rock, this long and this wide. That size is its <b>support</b>.' },
				{ explore: 'set_supports', start: { which: 'A core sample' } },
				{ text: 'Never mix supports in one variogram. A 10 cm sample and a 3 m sample of the same rock have the same average, and very different spreads. Composite them to one length first.' },
			], check: { ask: 'Why are metre-long samples less jumpy than 10 cm ones?', choices: [['Highs and lows inside each one even out', true, 'An average of ten bits varies less than one bit.'], ['The lab’s more careful with them', false, 'The lab treats them the same way.'], ['They have a lower average', false, 'The average’s the same. The spread shrinks.']] }, practice: ['support'], tool: 'block' },
			{ id: 'mapfirst', title: 'Mapping your samples', about: 'Circles, sized by value, before any filling in', parts: [
				{ text: 'Plot every sample as a dot, sized or shaded by its value. Leave the gaps empty. It’s the most honest map you’ll make, and it takes five minutes.' },
				{ list: ['<b>Where are they?</b> On a grid, along roads, or bunched up where someone got excited?', '<b>Where are the highs?</b> All together, or sprinkled around?', '<b>Is there a slope,</b> or a line that they change across?', '<b>Any in the wrong place?</b> A sample in a lake is usually a typing mistake, or a wrong <a href="/guides/geodesy/">datum</a>.'] },
				{ explore: 'field', start: { way: 'crowded', many: 48 } },
				{ text: 'Use <a href="/guides/utm/">UTM</a> or another grid in metres. In latitude and longitude, a degree east is shorter than one north, and every distance would be wrong.' },
			], check: { ask: 'Why shouldn’t you work out distances straight from latitude and longitude?', choices: [['A degree of longitude is shorter than one of latitude', true, 'At Regina, it’s about 64% as long.'], ['Degrees can’t be typed into a computer', false, 'They can, and that’s how the mistake happens.'], ['GPS doesn’t give degrees', false, 'It does. Turn them into metres first.']] }, practice: ['traps'], tool: 'map' },
			{ id: 'decluster', title: 'Declustering', about: 'People sample where it’s high', parts: [
				{ explore: 'crowding', start: { way: 'crowded', cell: 350 } },
				{ text: 'Nobody samples at random. They go back to where it was good. So the plain average’s too high, and so is the histogram.' },
				{ text: '<b>Cell declustering</b> lays a grid over the map, and shares one vote among all the samples in a cell. A lonely sample gets a full vote. Five in one cell get a fifth each.' },
				{ text: 'Kriging sorts out crowding by itself when it makes a map. You still need this for the average, for the histogram, and for normal scores.' },
			], check: { ask: 'Four samples share one cell, and another sample has a cell to itself. How much does the lonely one count, against each of the four?', choices: [['Four times as much', true, 'Each cell gets one vote.'], ['The same', false, 'That’s the plain average, which is what we’re fixing.'], ['A quarter as much', false, 'It’s the other way around.']] }, practice: ['describe'], tool: 'decluster' },
			{ id: 'stationarity', title: 'Stationarity', about: 'Is it all one kind of ground?', parts: [
				{ text: 'To learn from pairs of samples, you have to believe that a pair <b>here</b> tells you about a pair <b>there</b>. That belief is called <b>stationarity</b>: the same average, and the same likeness, all over the area.' },
				{ explore: 'still', start: { which: 'flat' } },
				{ text: 'It can’t be proved or tested. It’s a <b>decision</b>, and it’s yours. What you choose to lump together matters more than which kind of kriging you pick. Geology should decide it: rock types, faults, soil zones.' },
			], check: { ask: 'A fault runs through the map, with high copper on one side and low on the other. What’s best?', choices: [['Treat each side by itself', true, 'They’re two families, each with its own average.'], ['Use one variogram for everything', false, 'It would smear the contact, and mix two averages.'], ['Leave out the low side', false, 'It’s real ground, and somebody will ask about it.']] }, practice: ['traps'], tool: 'method' },
			{ id: 'hscatter', title: 'Pairs at a distance', about: 'How likeness fades, one picture at a time', parts: [
				{ text: 'Take every pair of samples that’s about 50 m apart. Plot one against the other. Then do it again for 100 m, and for 200 m.' },
				{ explore: 'hscatter', start: { lag: 50 } },
				{ text: 'If two samples were the same, the dot would sit on the line. As the distance grows, the cloud gets fat. <b>The variogram is just how fat the cloud is,</b> one number for each distance.' },
			], check: { ask: 'At 50 m, the dots hug the line. What does that mean?', choices: [['Samples 50 m apart are nearly the same', true, 'So one tells you a lot about the other.'], ['There are only a few samples', false, 'The number of dots isn’t what makes them hug it.'], ['The average’s about 50', false, 'The 50 is a distance.']] }, practice: ['together'], tool: 'variogram' },
			{ id: 'proportional', title: 'The proportional effect', about: 'Where it’s richer, it’s jumpier', parts: [
				{ explore: 'effect', start: { of: 'values' } },
				{ text: 'With long tails, spread grows with the average. So a variogram from the rich corner’s higher than one from the poor corner, and neither fits the other.' },
				{ text: 'It has a practical side. Kriging’s error map knows nothing about it, so it claims <b>the same doubt around a 5 as around a 500</b>. Logs or normal scores fix most of that.' },
			], check: { ask: 'The rich part of a map has five times the spread of the rest. What helps most?', choices: [['Work with logs or normal scores', true, 'They even out the spread between rich and poor.'], ['Use more decimal places', false, 'Precision isn’t what’s missing.'], ['Take out the rich samples', false, 'They’re real, and probably why you’re there.']] }, practice: ['lognormal'], tool: 'scores' },
		] },
		{ title: 'The variogram', lessons: [
			{ id: 'variogram', title: 'What a variogram is', about: 'The most important graph in the subject', parts: [
				{ text: 'For each distance, take all the pairs that far apart. Find the differences, square them, average them, and halve it. Plot that against distance. That’s the <b>variogram</b>.' },
				{ explore: 'lags', start: { many: 200, lag: 100 } },
				{ text: 'It starts low, because neighbours are alike. It climbs as they get farther apart. And it usually levels off, at the distance where samples stop knowing about each other.' },
				{ text: 'Why half? So that it levels off at the variance, and not twice it. Strictly, it’s a “semivariogram”, and hardly anyone says so.' },
			], check: { ask: 'A variogram’s low at short distances. What does that say?', choices: [['Close samples are alike', true, 'Small differences, squared, are still small.'], ['The values are low', false, 'It’s about differences, and not the values.'], ['There are few close samples', false, 'That would make it jumpy, and not low.']] }, practice: ['gamma'], tool: 'variogram' },
			{ id: 'calculate', title: 'Working one out by hand', about: 'Eight samples and some subtraction', parts: [
				{ explore: 'pairs', start: { lag: 1 } },
				{ list: ['<b>Find the pairs</b> that are this far apart.', '<b>Subtract</b> one from the other. Which way around doesn’t matter.', '<b>Square</b> each difference, and add them up.', '<b>Divide</b> by the number of pairs, and then by 2.'] },
				{ text: 'With eight samples, there are 7 pairs at the first step and only 3 at the fifth. So the far end’s always shakier than the near end. Don’t trust it past half the width of your area.' },
			], check: { ask: 'Three pairs have differences of 2, −4 and 2. What’s the variogram?', choices: [['4', true, '4 + 16 + 4 is 24. ÷ 3 is 8, and ÷ 2 is 4.'], ['8', false, 'That forgets to halve it.'], ['0', false, 'Square them first, or the signs cancel.']] }, practice: ['gamma'], tool: 'variogram' },
			{ id: 'cloud', title: 'The variogram cloud', about: 'Every pair as a dot, to catch mistakes', parts: [
				{ explore: 'cloudy', start: { bad: 'no' } },
				{ text: 'Before you average, look at all the pairs. If a few dots float high above the rest, see which samples they belong to. Often it’s <b>one sample in all of them</b>.' },
				{ text: 'Then ask the lab, or look at the field notes. It may be a slipped decimal, a wrong unit, or the best thing you’ve found. Don’t delete it only because it’s in the way.' },
			], check: { ask: 'Every high dot in the cloud involves sample 13. What should you do?', choices: [['Check sample 13’s records', true, 'It could be an error, or it could be real.'], ['Delete sample 13', false, 'Not before you know why it’s different.'], ['Delete all the high pairs', false, 'The other sample in each pair did nothing wrong.']] }, practice: ['traps'], tool: 'variogram' },
			{ id: 'lags', title: 'Lags and tolerance', about: 'Grouping pairs, and how many is enough', parts: [
				{ text: 'Real samples aren’t spaced evenly, so almost no pair is exactly 100 m apart. You accept 50 to 150 m, and call it 100. The step is the <b>lag</b>, and the give either side is the <b>tolerance</b>.' },
				{ explore: 'lags', start: { many: 60, lag: 100 } },
				{ list: ['<b>Too narrow,</b> and each group has few pairs, so it jumps around.', '<b>Too wide,</b> and you blur the start, which is the part that matters most.', '<b>A good first try</b> is the usual gap between neighbouring samples, with half of it as tolerance.', '<b>Aim for 30 pairs</b> or more in each group. Under about 50 samples in all, be very suspicious of the result. Over 100 is comfortable.'] },
			], check: { ask: 'Your variogram’s jagged, and each point has about 8 pairs. What’s the first thing to try?', choices: [['A wider lag', true, 'More pairs in each group steadies it.'], ['A narrower lag', false, 'That leaves even fewer pairs in each.'], ['A different colour map', false, 'The trouble’s in the numbers.']] }, practice: ['clues'], tool: 'variogram' },
			{ id: 'sill', title: 'Nugget, sill and range', about: 'Three numbers that say nearly everything', parts: [
				{ explore: 'parts', start: { range: 800, nugget: 20 } },
				{ list: ['<b>Range:</b> how far likeness reaches. Past it, samples are strangers.', '<b>Sill:</b> where it levels off. It’s close to the variance.', '<b>Nugget:</b> the jump right at the start.'] },
				{ text: 'Turn the sliders, and watch the ground and not only the curve. <b>A long range makes broad shapes. A nugget adds static.</b> Once you can see one and picture the other, you’ve got it.' },
			], check: { ask: 'A variogram levels off at 300 m. Two samples are 500 m apart. What does one say about the other?', choices: [['Nothing beyond the average', true, 'They’re past the range.'], ['They’ll be nearly the same', false, 'That’s for samples much closer than 300 m.'], ['One’s high and the other’s low', false, 'They’re unrelated, and not opposites.']] }, practice: ['readit'], tool: 'model' },
			{ id: 'nugget', title: 'The nugget effect', about: 'Why two samples a hand apart can differ', parts: [
				{ text: 'If you took the same sample twice, you’d get the same number, so at a distance of zero the variogram’s zero. But step a hair away, and it often jumps. Two things cause that:' },
				{ list: ['<b>Real change</b> that’s smaller than your closest samples. The name comes from gold: one core hits a nugget, and the one beside it doesn’t.', '<b>Error,</b> in taking the sample, splitting it and assaying it.'] },
				{ explore: 'parts', start: { range: 800, nugget: 60 } },
				{ text: 'You can tell them apart. <b>Duplicates measure the error.</b> What’s left over is real. If it’s mostly error, better sampling shrinks it, and that’s often cheaper than more holes. The <a href="/guides/qaqc/">QA/QC Guide</a> covers duplicates.' },
				{ text: 'You can’t see the nugget. It’s read from where the curve would hit the axis, so it’s a guess unless you have some samples very close together. <b>Plan a few close pairs on purpose.</b>' },
			], check: { ask: 'How could you find out how much of the nugget is sampling error?', choices: [['Assay duplicates', true, 'They’re the same spot, so any difference is error.'], ['Drill farther apart', false, 'That tells you about the range.'], ['Use a different kriging', false, 'Kriging uses the nugget. It can’t explain it.']] }, practice: ['readit', 'clues'], tool: 'model' },
			{ id: 'shapes', title: 'Variogram models', about: 'Spherical, exponential, Gaussian and friends', parts: [
				{ text: 'Your points are at a few distances. Kriging needs a value at <b>every</b> distance, so you lay a smooth curve through them.' },
				{ explore: 'shape', start: { shape: 'exponential' } },
				{ text: 'What matters is the <b>start</b>. Steep means rough ground. Flat means smooth ground.' },
				{ explore: 'set_shapes', start: { which: 'Spherical' } },
				{ text: 'You can’t draw just any curve. Some would make kriging give a variance below zero, which is nonsense. The ones on the list are proven safe, and so is any sum of them.' },
			], check: { ask: 'Water levels change very smoothly from well to well. Which shape suits them?', choices: [['Gaussian, with a small nugget', true, 'It starts flat, which means smooth.'], ['Pure nugget', false, 'That says neighbours have nothing in common.'], ['Exponential', false, 'It starts steep, which means rough.']] }, practice: ['shapes', 'modelvalue'], tool: 'model' },
			{ id: 'fitting', title: 'Fitting a model', about: 'By eye first, then by computer', parts: [
				{ explore: 'fitting', start: { nugget: 200, sill: 300, range: 400 } },
				{ list: ['<b>The first few points matter most.</b> Kriging uses near samples, so that’s the part it reads.', '<b>Points with many pairs matter more</b> than points with few.', '<b>Simple’s better.</b> Don’t chase each bump. One shape and a nugget is often enough.', '<b>Does it make sense?</b> A range of 5 km on a 2 km map isn’t something you measured.'] },
				{ text: 'Software can fit one for you, by <b>least squares</b> or by <b>maximum likelihood</b>. Let it, then look. It doesn’t know about the bad sample, or the fault.' },
			], check: { ask: 'The model misses the last two points, but fits the first five. Is that a problem?', choices: [['Hardly. The near ones matter most', true, 'The far ones have few uses, and are shaky.'], ['Yes. It has to touch every point', false, 'The points have luck in them too.'], ['Yes. Start from the far end', false, 'It’s the other way around.']] }, practice: ['readit', 'modelvalue'], tool: 'variogram' },
			{ id: 'directions', title: 'Anisotropy', about: 'Alike for longer one way than another', parts: [
				{ text: 'Ice drags till. Rivers lay sand in strips. Layers go on sideways for kilometres, and change in a metre going down. So likeness often depends on direction. That’s <b>anisotropy</b>.' },
				{ explore: 'turning', start: { turn: 115 } },
				{ text: 'To find it, use only the pairs that line up with one direction, give or take 20° or so. Then turn, and try again. The points joined by a line are in your direction, and the others are at right angles to it.' },
				{ list: ['<b>Geometric:</b> the same sill, and a longer range one way. Squeeze the map, and it’s gone.', '<b>Zonal:</b> a different sill one way. Common across layers, where each layer has its own average.'] },
				{ text: 'Each direction uses only some of the pairs, so you need <b>more samples</b>: 100 or 200, and not 50. If the geology tells you the direction, start there.' },
			], check: { ask: 'The range is 900 m toward 25°, and 300 m toward 115°. What could explain it in Saskatchewan?', choices: [['Ice that moved along 25° to 205°', true, 'It smeared the till out along its path.'], ['A mistake. Ranges have to match', false, 'They often don’t.'], ['The samples were taken in a hurry', false, 'That might add a nugget, but not a direction.']] }, practice: ['direction'], tool: 'variogram' },
			{ id: 'variomap', title: 'Variogram maps', about: 'Every direction in one picture', parts: [
				{ explore: 'seen', start: { of: 'till' } },
				{ text: 'The middle is zero distance. Going out from it in any direction is a variogram that way. Pale means alike. <b>A stretched pale patch points along the long direction.</b>' },
				{ text: 'It needs many samples, or a full grid like a satellite picture or a magnetic survey. With a few dozen samples, it’s mostly speckle.' },
			], check: { ask: 'The pale patch in the middle of a variogram map is a circle. What does that mean?', choices: [['Likeness doesn’t depend on direction', true, 'That’s called isotropic.'], ['There’s no likeness at all', false, 'Then there’d be no pale patch.'], ['The ground’s a circle', false, 'It’s a map of distances, and not of the ground.']] }, practice: ['direction'], tool: 'variogram' },
			{ id: 'nested', title: 'Nested structures', about: 'Small things inside big things', parts: [
				{ explore: 'stacked', start: { share: 40 } },
				{ text: 'Soil changes over metres because of roots, over hundreds of metres because of hills, and over tens of kilometres because of the rock beneath. Each adds its own step to the variogram.' },
				{ text: 'You add models together: a nugget, plus a short one, plus a long one. Two is usually plenty. <b>Each should have a reason</b> that you could explain to someone.' },
			], check: { ask: 'A variogram has a kink at 50 m, and then climbs slowly to 2 km. What does that suggest?', choices: [['Two sizes of feature', true, 'One works over 50 m, and the other over 2 km.'], ['A broken computer', false, 'Kinks like this are common.'], ['No likeness at all', false, 'There’s likeness out to 2 km.']] }, practice: ['readit'], tool: 'variogram' },
			{ id: 'trendsign', title: 'Variograms that don’t level off', about: 'A trend in disguise', parts: [
				{ explore: 'climbing', start: { slope: 20 } },
				{ text: 'If the average itself is sloping, pairs far apart differ because of the slope. The variogram keeps going up, faster and faster.' },
				{ list: ['<b>Take the trend out,</b> then do the variogram of what’s left.', '<b>Or look across the slope,</b> where the trend doesn’t show.', '<b>Or ignore it,</b> if you’ll only ever use samples much closer than where it takes off.'] },
				{ text: 'Water levels nearly always do this, since water’s going somewhere.' },
			], check: { ask: 'The variogram climbs forever toward the east, and levels off toward the north. Why?', choices: [['There’s a trend from west to east', true, 'Going north, you stay at the same level of it.'], ['The samples in the east are bad', false, 'Bad samples make it jump, and not climb.'], ['The range to the east is zero', false, 'A range of zero would be flat from the start.']] }, practice: ['clues'], tool: 'variogram' },
			{ id: 'holeeffect', title: 'The hole effect', about: 'When something repeats', parts: [
				{ explore: 'repeats', start: { thick: 4 } },
				{ text: 'Sand, shale, sand, shale. Go the right distance and you’re back in sand, so the variogram dips. Dunes, folds and plough rows do it as well.' },
				{ text: 'Be careful. A high patch in the middle of a small area also makes a dip, because the far pairs are both on the low edges. <b>Only believe it if you can name what’s repeating.</b>' },
			], check: { ask: 'Down a core, the variogram dips at 6 m. How thick is each sand, if sands and shales are the same thickness?', choices: [['About 3 m', true, 'A sand and a shale together are 6 m.'], ['About 6 m', false, 'That’s the whole repeat: one sand plus one shale.'], ['About 12 m', false, 'That’s two whole repeats.']] }, practice: ['shapes'], tool: 'variogram' },
			{ id: 'robust', title: 'Outliers and robust variograms', about: 'Squaring makes one bad value huge', parts: [
				{ explore: 'sturdy', start: { times: 5 } },
				{ text: 'The usual formula <b>squares</b> each difference, so one value that’s ten times too high counts a hundredfold, in every pair it’s in. Other formulas don’t square:' },
				{ list: ['<b>Cressie and Hawkins:</b> averages square roots, then corrects for it. It’s the set that’s joined by a line.', '<b>Madogram:</b> plain differences, with no square. Good for finding the range and direction.', '<b>Logs or normal scores:</b> tame the values first, then use the usual formula.'] },
				{ text: 'Use them to <b>see</b> the shape. If you krige the raw values, the sill still has to match their real variance.' },
			], check: { ask: 'Why does one very high sample ruin a variogram?', choices: [['Its differences are squared, and it’s in many pairs', true, 'Both make it count far more than its share.'], ['It changes the distances', false, 'It’s in the right place. Only its value is high.'], ['The computer runs out of room', false, 'The sums are fine. The answer’s just misleading.']] }, practice: ['clues'], tool: 'variogram' },
			{ id: 'diagnose', title: 'Reading a strange variogram', about: 'What each odd shape is trying to say', parts: [
				{ explore: 'set_clues', start: { which: 'Keeps climbing' } },
				{ text: 'When you can’t get a clean one, try this, in order: fix mistakes, split the ground, take logs, widen the lag, and take out the trend. If it’s still flat, <b>believe it</b>. Your samples may simply be too far apart to help each other.' },
			], check: { ask: 'The variogram’s flat from the very first point. What’s the most useful thing to do next?', choices: [['Take some samples closer together', true, 'The likeness may be shorter than your spacing.'], ['Krige it anyway, and trust the map', false, 'The map would just be the average, with dots.'], ['Add more samples at the same spacing', false, 'They’d say the same thing.']] }, practice: ['clues'], tool: 'variogram' },
		] },
		{ title: 'Kriging', lessons: [
			{ id: 'idea', title: 'The idea of kriging', about: 'A weighted average that knows about distance and crowding', parts: [
				{ text: 'To guess a value here, average the samples nearby. The only question is <b>how much each should count</b>. Kriging picks the weights that are right on average, and have the <b>smallest expected error</b>.' },
				{ explore: 'weigh', start: { range: 250, nugget: 0 } },
				{ text: 'It thinks about two things at once:' },
				{ list: ['<b>How alike is each sample to this spot?</b> Closer ones count for more.', '<b>How alike are the samples to each other?</b> Ones that repeat each other share their weight.'] },
				{ text: 'Both answers come from the variogram. The second’s what simpler methods miss.' },
			], check: { ask: 'What does kriging make as small as it can?', choices: [['The expected squared error', true, 'While staying right on average.'], ['The number of samples', false, 'It uses whatever you give it.'], ['The estimate itself', false, 'It has no reason to prefer low values.']] }, practice: ['whichweight'], tool: 'estimate' },
			{ id: 'clusters', title: 'How kriging handles crowding', about: 'Three samples in one spot aren’t three votes', parts: [
				{ explore: 'crowd', start: { gap: 10 } },
				{ text: 'Inverse distance would give each of the three the same as the one on the left, so their side gets three quarters. Kriging sees that they’re saying the same thing, and treats them as <b>little more than one</b>.' },
				{ text: 'That’s a good reason to use it when people sampled the high spots heavily.' },
			], check: { ask: 'Five samples sit within a metre of each other, and one sits alone on the other side, just as far away. Roughly how does kriging split the weight?', choices: [['About half to each side', true, 'The five are nearly one sample.'], ['Five sixths to the five', false, 'That’s counting heads, as inverse distance does.'], ['All to the one that’s alone', false, 'The five still know something.']] }, practice: ['whichweight'], tool: 'estimate' },
			{ id: 'ordinary', title: 'Ordinary kriging', about: 'The one most people mean', parts: [
				{ text: '<b>Ordinary kriging</b> assumes that there’s an average nearby, and that you don’t know it. To stay fair without knowing it, the <b>weights have to add up to 1</b>.' },
				{ explore: 'rivals', start: { way: 'krige', from: 'random' } },
				{ text: 'Behind it’s a set of equations, one for each sample, plus one to make the weights add to 1. Eight samples make nine equations. They’re solved again for every cell on the map.' },
				{ text: 'If you don’t know which kind to use, use this one. Most of the others are for when something’s in the way.' },
			], check: { ask: 'Why do the weights in ordinary kriging add up to 1?', choices: [['So that it’s right on average without knowing the mean', true, 'If everything were 10 higher, the estimate would be too.'], ['To save time', false, 'It’s one more equation, so it takes longer.'], ['Because no weight can be negative', false, 'Some can be. Only the total’s fixed.']] }, practice: ['relatives'], tool: 'map' },
			{ id: 'hand', title: 'Kriging by hand', about: 'Two samples and one spot', parts: [
				{ text: 'With two samples, you can do it on paper. Call the variogram <b>γ</b>, “gamma”. You need three numbers from it:' },
				{ list: ['<b>γ₁</b>, from sample 1 to the spot.', '<b>γ₂</b>, from sample 2 to the spot.', '<b>γ₁₂</b>, between the two samples.'] },
				{ text: 'Then the weight of sample 1 is <b>½ + (γ₂ − γ₁) ÷ (2 × γ₁₂)</b>. Sample 2 gets the rest.' },
				{ heading: 'An example' },
				{ text: 'Sample 1 is 30 m away, and sample 2 is 70 m, on the other side. Say that γ₁ is 3, γ₂ is 7, and γ₁₂ is 10. Sample 1 gets ½ + 4 ÷ 20, or <b>70%</b>. Sample 2 gets 30%. If they’re 50 and 20 ppm, the estimate is 0.7 × 50 + 0.3 × 20, or <b>41 ppm</b>.' },
				{ text: 'If both were as far away, γ₁ and γ₂ would match, and each would get half. Kriging three or more by hand is no fun, and not worth it.' },
			], check: { ask: 'γ₁ is 2, γ₂ is 6, and γ₁₂ is 8. How much does sample 1 count?', choices: [['75%', true, '½ + 4 ÷ 16 is 0.75.'], ['25%', false, 'That’s sample 2. The closer one counts for more.'], ['100%', false, 'You left out the 2 under the line: 2 × 8 is 16.']] }, practice: ['twohand'], tool: 'estimate' },
			{ id: 'simplekriging', title: 'Simple kriging', about: 'When you already know the average', parts: [
				{ explore: 'known', start: { way: 'simple', mean: 40 } },
				{ text: '<b>Simple kriging</b> is given the mean. The weights don’t have to add to 1, and <b>whatever’s left goes to the mean</b>. Close to samples, that’s hardly anything. Far from them, it’s everything.' },
				{ text: 'On maps, people rarely use it, since they rarely know the mean. Inside <b>simulation</b>, it’s the standard, because there the mean’s known to be zero.' },
			], check: { ask: 'The weights add up to 0.7, and the mean’s 20. How much does the mean add to the estimate?', choices: [['6', true, 'It gets the other 0.3, and 0.3 × 20 is 6.'], ['14', false, 'That’s 0.7 × 20. The 0.7 went to the samples.'], ['20', false, 'It only gets what’s left over.']] }, practice: ['leftover'], tool: 'estimate' },
			{ id: 'effect', title: 'What the variogram does to the map', about: 'Same samples, different settings', parts: [
				{ explore: 'along', start: { shape: 'spherical', range: 300, nugget: 0 } },
				{ list: ['<b>A longer range</b> lets samples reach farther, so the line’s smoother and the band’s thinner.', '<b>A bigger nugget</b> pulls everything toward the average.', '<b>A Gaussian shape</b> gives smooth curves, and can overshoot.'] },
				{ text: 'And one that surprises people: <b>doubling the whole variogram changes no weights at all</b>. The map’s the same. Only the stated doubt goes up. So a bad sill ruins your error bars and leaves your map looking fine.' },
			], check: { ask: 'You multiply the nugget and the sill by 3. What happens to the kriged map?', choices: [['Nothing. Only the doubt changes', true, 'The weights depend on the shape, and not the height.'], ['Every value triples', false, 'The values come from samples, and they’re the same.'], ['It gets smoother', false, 'That takes a bigger share of nugget.']] }, practice: ['whichweight'], tool: 'estimate' },
			{ id: 'screening', title: 'The screen effect and negative weights', about: 'A near sample hides the one behind it', parts: [
				{ explore: 'screen', start: { behind: 120, kind: 'gaussian' } },
				{ text: 'If you already know what’s at 50 m, the sample at 120 m in the same direction has little to add. That’s the <b>screen effect</b>, and it’s why a few near samples are enough.' },
				{ text: 'Weights behind the screen can go <b>below zero</b>. It isn’t a bug: kriging’s guessing at a slope. But with a very high sample behind, it can give you a metal content below zero. If that happens, limit how many samples you use, or set those to zero and share out the rest.' },
			], check: { ask: 'A kriged map has copper at −4 ppm in one spot. What’s the likely cause?', choices: [['A negative weight on a very high sample', true, 'It pushed the estimate below zero.'], ['The lab made an error', false, 'No lab gives a negative result like that.'], ['Copper was taken away by ice', false, 'You can’t take away more than there is.']] }, practice: ['whichweight'], tool: 'estimate' },
			{ id: 'stretch', title: 'Kriging with a direction', about: 'Reach farther along the grain', parts: [
				{ explore: 'stretched', start: { turn: 30, times: 3 } },
				{ text: 'If likeness goes three times as far toward 30°, then a sample 90 m that way is as good as one 30 m across. Kriging works it out by squeezing the map, and then carrying on as usual.' },
				{ text: 'Get the direction wrong, and you’re worse off than if you’d ignored it. So put it in only if the variogram <b>and</b> the geology agree.' },
			], check: { ask: 'The range is 600 m north, and 200 m east. Which sample counts more: one 150 m north, or one 80 m east?', choices: [['The one to the north', true, '150 ÷ 600 is a quarter of the range. 80 ÷ 200 is 40% of it.'], ['The one to the east', false, 'It’s closer on the ground, but farther in ranges.'], ['They’re the same', false, 'Divide each by the range in its direction.']] }, practice: ['direction'], tool: 'estimate' },
			{ id: 'variance', title: 'The kriging variance', about: 'How far off, and what it leaves out', parts: [
				{ explore: 'doubt', start: { way: 'random', many: 48 } },
				{ text: 'Along with each estimate, you get its expected squared error. Take the square root, and you have a “give or take”.' },
				{ text: 'But look at how it’s made. It uses the variogram, and <b>where</b> the samples are. It <b>never looks at their values</b>. So it says the same around a 2 and a 200, and the same where neighbours agree and where they fight.' },
				{ list: ['<b>Good for:</b> comparing spots, planning samples, and blanking out places that are too far from data.', '<b>Not good for:</b> honest error bars on values with a long tail. Use indicators or simulation.', '<b>Left out:</b> the chance that your variogram’s wrong.'] },
			], check: { ask: 'Two spots have samples in the same layout. Around one, the samples are 10, 11, 9 and 10. Around the other, they’re 1, 90, 5 and 40. How do their kriging variances compare?', choices: [['They’re the same', true, 'It only sees the layout and the variogram.'], ['The second’s larger', false, 'It should be, in real life. Kriging doesn’t look.'], ['The first’s larger', false, 'Values don’t come into it at all.']] }, practice: ['interval'], tool: 'map' },
			{ id: 'hood', title: 'Choosing which samples to use', about: 'Near ones, and from every side', parts: [
				{ explore: 'hood', start: { most: 8 } },
				{ list: ['<b>How many:</b> 8 to 20 is usual. Past that, the screen effect means that more hardly help.', '<b>From all sides:</b> split the circle into four or eight, and take a few from each. Otherwise, one drill hole or one road could supply them all.', '<b>How far:</b> out to about the range. Farther ones still help to set the average.', '<b>How few is too few:</b> with under about 3 or 4, leave it blank.'] },
				{ text: 'When neighbours use different samples, you get <b>faint lines and steps</b> on the map that aren’t in the ground. Use more samples, and they fade.' },
			], check: { ask: 'A kriged map has odd straight edges where there’s no fault. What’s the likely cause?', choices: [['Samples dropping in and out of the search', true, 'Each side of the edge used a different set.'], ['Hidden faults', false, 'Check the search first. It’s far more common.'], ['Too long a range', false, 'That makes it smoother.']] }, practice: ['relatives'], tool: 'estimate' },
			{ id: 'exact', title: 'Samples with error', about: 'When the map shouldn’t touch the dots', parts: [
				{ explore: 'error', start: { off: 0 } },
				{ text: 'By default, kriging’s <b>exact</b>: it goes right through every sample, and then jumps away if there’s a nugget. That’s wrong if the nugget’s mostly error, because then the sample itself is off.' },
				{ text: 'Tell it how big the error is, and it <b>filters</b>: the map passes near each sample, and not through it. You can even give each sample its own error, and so mix good assays with handheld XRF readings.' },
			], check: { ask: 'You have 20 lab assays, and 200 rough readings from a handheld. How can one map use both?', choices: [['Give each kind its own error size', true, 'The rough ones then count for less.'], ['Average them all first', false, 'You’d lose where they came from.'], ['Use the handheld alone, since there are more', false, 'Many rough ones don’t make them right.']] }, practice: ['relatives'], tool: 'estimate' },
			{ id: 'smoothing', title: 'Smoothing', about: 'The map’s calmer than the ground', parts: [
				{ explore: 'flatter', start: { many: 48 } },
				{ text: 'The safest guess is never extreme. So kriging pulls highs down and lows up, most of all far from samples. Each spot’s a good guess, and yet <b>the map as a whole is too flat</b>.' },
				{ text: 'That’s fine if you want one best number. It’s a mistake to <b>count</b> on the map: “7% of this area is over the limit”. The count comes out wrong, and usually too low for a high limit.' },
			], check: { ask: 'On a kriged map, 2% of the field is over the limit. What’s probably true of the ground?', choices: [['More than 2% is over', true, 'The highs were shaved off.'], ['Exactly 2% is over', false, 'Only if the map had the real spread.'], ['None of it’s over', false, 'The map’s calmer than the ground, and not wilder.']] }, practice: ['simwhy'], tool: 'simulate' },
			{ id: 'blockkrige', title: 'Block kriging', about: 'The average over an area', parts: [
				{ explore: 'averaged', start: { size: 200 } },
				{ text: 'A farmer fertilizes a field, and not a point. Block kriging estimates the <b>average over the block</b> in one step. The doubt’s lower, because small ups and downs inside it cancel.' },
				{ text: 'Say which one you’ve made. A map of points and a map of blocks can look the same and have very different error bars. And <b>never block krige logs or indicators</b>. The average of logs isn’t the log of the average.' },
			], check: { ask: 'Why is a block’s average easier to estimate than one point in it?', choices: [['The ups and downs inside it cancel', true, 'You don’t need to know where they are.'], ['Blocks are bigger, so they have more samples', false, 'The samples are the same.'], ['It isn’t', false, 'The doubt’s always lower for a block.']] }, practice: ['support'], tool: 'block' },
			{ id: 'compare', title: 'Kriging and the simpler ways', about: 'Nearest neighbour, inverse distance, and when they’re fine', parts: [
				{ explore: 'rivals', start: { way: 'inverse', from: 'crowded' } },
				{ list: ['<b>Nearest neighbour</b> copies the closest sample. It keeps the real spread, and looks like tiles.', '<b>Inverse distance</b> weighs by distance. It’s quick, makes bullseyes, and is fooled by crowding.', '<b>Splines</b> bend a sheet through the samples. They’re lovely for smooth things, and wild past the edges.', '<b>Kriging</b> does best on average <b>if the variogram’s right</b>.'] },
				{ text: 'On an even grid with a good number of samples, they all come out much the same. Kriging wins where samples are crowded, sparse or directional. And it’s the only one that says how sure it is.' },
			], check: { ask: 'When does kriging beat inverse distance by the most?', choices: [['When samples are crowded in some places', true, 'It knows that crowded samples repeat each other.'], ['When they’re on an even grid', false, 'Then they’re nearly the same.'], ['When there’s no likeness between neighbours', false, 'Then nothing beats the plain average.']] }, practice: ['relatives'], tool: 'crosscheck' },
		] },
		{ title: 'Trends and helpers', lessons: [
			{ id: 'universal', title: 'Universal kriging', about: 'When the average slopes', parts: [
				{ explore: 'beyond', start: { way: 'ordinary' } },
				{ text: '<b>Universal kriging</b> assumes that the average’s a slope, or a gentle curve, in x and y. It works out the slope and the weights together.' },
				{ text: 'Between samples, it’s almost the same as ordinary kriging. <b>Past the edge, it’s very different</b>: it follows the slope out, which is sensible for 100 m and dangerous for 10 km. Keep to a straight slope. Curves go wild.' },
				{ text: 'The catch is that you need the variogram of what’s left <b>after</b> the trend, and you don’t know the trend yet. People fit the trend, look at the leftovers, and go around once or twice.' },
			], check: { ask: 'Groundwater drops steadily toward a river. Why not use ordinary kriging past the last well?', choices: [['It would bend back to the average', true, 'The level should keep on dropping.'], ['It can’t be used for water', false, 'It’s fine between the wells.'], ['It needs more than 100 wells', false, 'The number isn’t what’s wrong.']] }, practice: ['relatives'], tool: 'estimate' },
			{ id: 'external', title: 'Kriging with an external drift', about: 'Let a second map set the shape', parts: [
				{ explore: 'guided', start: { way: 'ordinary' } },
				{ text: 'You have four wells, and a seismic line that’s everywhere but not exact. With <b>external drift</b>, the average follows the second map, and the samples pull it into place.' },
				{ list: ['<b>Temperature or rain,</b> with elevation.', '<b>Depth to a layer,</b> with seismic.', '<b>Soil carbon,</b> with a satellite picture.', '<b>Metals on a floodplain,</b> with distance from the river.'] },
				{ text: '<b>Regression kriging</b> gets to nearly the same place in two steps: fit a line between the two, then krige the leftovers. It’s easier to see what’s going on, and the first step can be any model you like, such as a random forest.' },
				{ text: 'The second map has to be known <b>everywhere</b> you want an answer, and the link has to make sense.' },
			], check: { ask: 'What do you need before you can use elevation as an external drift for rainfall?', choices: [['Elevation everywhere on the map', true, 'Not only at the rain gauges.'], ['More rain gauges than elevations', false, 'It’s the other way around, and that’s the point.'], ['A flat area', false, 'On flat ground, elevation would say nothing.']] }, practice: ['relatives'], tool: 'method' },
			{ id: 'cokriging', title: 'Cokriging', about: 'A second metal to help the first', parts: [
				{ text: 'Silver assays cost a lot, and lead’s cheap. If they rise and fall together, lead samples can help to map silver. <b>Cokriging</b> uses both, with a variogram for each and a <b>cross-variogram</b> between them.' },
				{ explore: 'partner', start: { rho: 0.7 } },
				{ list: ['<b>It pays</b> when the second has many more samples, and they’re strongly linked.', '<b>It hardly pays</b> when both were measured in all the same places. The silver sample already says what the lead one would.', '<b>All the variograms have to fit together,</b> or the sums break. The usual way is the <b>linear model of coregionalization</b>: the same shapes and ranges for each, and only the heights differ.'] },
				{ text: '<b>Collocated cokriging</b> is the easy version, drawn above. It uses the second map only at the spot you’re estimating. It’s popular with seismic, which is known everywhere.' },
			], check: { ask: 'You have silver and lead at the same 80 spots, and nowhere else. Is cokriging worth it for silver?', choices: [['Probably not', true, 'Lead adds little where you already have silver.'], ['Yes, always', false, 'It pays when lead has extra places.'], ['Only if lead’s worth more', false, 'The price has nothing to do with it.']] }, practice: ['relatives'], tool: 'method' },
			{ id: 'family', title: 'Which kriging?', about: 'The family, side by side', parts: [
				{ explore: 'set_relatives', start: { which: 'Ordinary kriging' } },
				{ text: 'They’re all the same idea, with a different belief about the average, or a different thing being averaged. Pick by asking what you know: the average, a slope, a second map, or only whether it’s over a limit.' },
				{ text: 'The tool <b>Which method?</b> asks you those, and suggests one.' },
			], check: { ask: 'You want the chance that arsenic’s over 10 µg/L, and the values have a wild tail. Which one fits?', choices: [['Indicator kriging', true, 'It works on over or not over, so the tail can’t hurt.'], ['Universal kriging', false, 'That’s for a sloping average.'], ['Simple kriging of the raw values', false, 'The tail would swamp it, and you’d get no odds.']] }, practice: ['relatives'], tool: 'method' },
			{ id: 'gaussianprocess', title: 'Kriging and machine learning', about: 'Gaussian processes, random forests, and who wins', parts: [
				{ text: 'If you’ve met a <b>Gaussian process</b> in machine learning, you’ve met kriging. It’s the same equations. They say <b>kernel</b> for covariance, <b>length scale</b> for something like the range, and <b>noise</b> for the nugget. They work in any number of dimensions, where “distance” may be between two sets of settings and not two places.' },
				{ explore: 'along', start: { shape: 'gaussian', range: 400, nugget: 0 } },
				{ text: 'Should you use a random forest for a map? It’s good with many helper maps and lots of samples. But it doesn’t know that neighbours are alike, unless you tell it. A good pairing is to let it find the trend, and then <b>krige what’s left over</b>.' },
				{ text: 'Whichever you use, test it fairly. Hide whole <b>areas</b>, and not single samples, or its neighbours will give the answer away. The <a href="/guides/machine-learning/">Machine Learning</a> and <a href="/guides/prospectivity/">Prospectivity Mapping</a> guides go further.' },
			], check: { ask: 'What’s a Gaussian process, next to kriging?', choices: [['The same thing under another name', true, 'The field it grew up in is different.'], ['A faster computer', false, 'It’s a method, and not a machine.'], ['A kind of random forest', false, 'They work in quite different ways.']] }, practice: ['relatives'], tool: 'terms' },
		] },
		{ title: 'Odds and limits', lessons: [
			{ id: 'whyodds', title: 'Why the best guess isn’t enough', about: 'Over the limit, or not?', parts: [
				{ text: 'Say that the limit’s 50, and the best guess is 48. Is it safe? You can’t tell. If the doubt’s ±1, almost surely. If it’s ±30, it’s close to a coin toss.' },
				{ explore: 'bell', start: { from: 0.5, to: 3 } },
				{ text: 'So give the <b>chance</b> of being over, and not only the value. There are two ways to get it: make the values follow a bell curve and use the kriging variance, or work with the limit directly. The next lessons cover both.' },
			], check: { ask: 'Two fields have a best guess of 45, with a limit of 50. Field A’s doubt is ±2, and field B’s is ±20. Which one should worry you more?', choices: [['Field B', true, 'It has a fair chance of being over. A doesn’t.'], ['Field A', false, 'It’s well known, and under.'], ['They’re the same', false, 'The best guess is, but the odds aren’t.']] }, practice: ['bellodds'], tool: 'odds' },
			{ id: 'lognormal', title: 'Lognormal kriging', about: 'Logs, and the trap on the way back', parts: [
				{ explore: 'backward', start: { sd: 0.6 } },
				{ text: 'With a long tail, take logs, krige those, and then undo the log. The last step has a trap. Undoing the log of an average gives the <b>median</b>, and the average’s higher.' },
				{ text: 'The fix is to add half the variance before you undo it: <b>e^(estimate + variance ÷ 2)</b>. That’s for simple kriging. Ordinary kriging needs a slightly different one, which takes off the Lagrange multiplier.' },
				{ text: 'It’s touchy. The variance is inside an exponent, so a small mistake in the sill makes a large one in the answer. <b>Always check</b> that the map’s average is near the samples’ own declustered average.' },
			], check: { ask: 'You krige logs and undo them, with no correction. What happens?', choices: [['The map’s average comes out too low', true, 'You’ve mapped medians.'], ['It comes out too high', false, 'The median’s below the mean when the tail’s on the right.'], ['Nothing. Logs are exact', false, 'They are for one value, but not for an average.']] }, practice: ['lognormal'], tool: 'logs' },
			{ id: 'scores', title: 'Normal scores', about: 'Bending any data into a bell curve', parts: [
				{ explore: 'ranked', start: { share: 82 } },
				{ text: 'Logs only work if the data’s lognormal. <b>Normal scores</b> always work. Sort the samples, see how far up the list each one is, and give it the value at that place on a bell curve. To go back, do it in reverse.' },
				{ list: ['<b>Decluster first,</b> or you’ll copy the crowding into the curve.', '<b>Ties are awkward,</b> such as a hundred samples at the detection limit.', '<b>The ends need a decision.</b> What’s the highest it could be? The transform can’t go past what you’ve told it.'] },
				{ text: 'A bell curve at each spot doesn’t promise that pairs and groups behave like one too. That’s the <b>multigaussian</b> assumption. It says that very high values are scattered, and not strung together. If yours follow a channel or a vein, be careful.' },
			], check: { ask: 'A sample’s exactly in the middle of the list. What’s its normal score?', choices: [['0', true, 'The middle of a bell curve.'], ['0.5', false, 'That’s its place in the list, and not its score.'], ['The median, in ppm', false, 'Scores have no units.']] }, practice: ['bellodds'], tool: 'scores' },
			{ id: 'indicator', title: 'Indicator kriging', about: 'Ones and zeros', parts: [
				{ explore: 'yesno', start: { limit: 50 } },
				{ text: 'Write 1 for each sample that’s over the limit, and 0 for each that isn’t. Now krige those. The answer’s between 0 and 1, and it’s the <b>chance of being over</b>.' },
				{ list: ['<b>No bell curve needed.</b>', '<b>Extreme values can’t do harm.</b> A 51 and a 5,000 are both just 1.', '<b>But it throws information away.</b> A 49 and a 1 are both 0.', '<b>It can go a bit under 0% or over 100%.</b> Push those back.'] },
				{ text: 'Do it for several limits, and you have the whole spread of possible values at a spot. Sometimes they cross: a better chance of being over 60 than over 50. Software tidies that up afterward.' },
			], check: { ask: 'Indicator kriging gives 0.35 for a limit of 10 µg/L. What does that mean?', choices: [['There’s a 35% chance that it’s over 10', true, 'The average of ones and zeros is a chance.'], ['The estimate’s 0.35 µg/L', false, 'The units went away when you made ones and zeros.'], ['It’s 35% over the limit', false, 'It’s the odds of being over, and not how far over.']] }, practice: ['indicator'], tool: 'method' },
			{ id: 'chancemap', title: 'Maps of chance', about: 'Where you’re sure, and where you’re not', parts: [
				{ explore: 'odds', start: { limit: 60 } },
				{ text: 'Read it in three parts. <b>Near 0%:</b> leave it. <b>Near 100%:</b> deal with it. <b>In between:</b> that’s where a few more samples are worth their cost.' },
				{ text: 'Be careful how you show it. People read 30% as “no”. If it’s about drinking water, 30% is a good reason to test the well. And a map <b>never clears one well</b>: only a test does.' },
			], check: { ask: 'Where would extra samples help the decision most?', choices: [['Where the chance is near 50%', true, 'A sample could tip it either way.'], ['Where it’s near 100%', false, 'You already know what to do there.'], ['Where it’s near 0%', false, 'It’s unlikely to change anything.']] }, practice: ['indicator', 'cost'], tool: 'odds' },
			{ id: 'parts', title: 'Values that add up to 100%', about: 'Sand, silt and clay, and why they misbehave', parts: [
				{ text: 'Sand, silt and clay add to 100%. So do the oxides in a rock. If one goes up, the others have to go down, even if nothing real links them. That makes <b>false correlations</b>.' },
				{ list: ['<b>Krige each alone,</b> and they won’t add to 100% any more.', '<b>Krige all but one</b> and subtract, and the last one gets everyone’s errors. It can even go below zero.', '<b>Use log-ratios:</b> take the log of each part over another, krige those, and turn them back. They add up, and none goes below zero.'] },
				{ text: 'This is called <b>compositional data</b>. John Aitchison worked out how to treat it in the 1980s, and the <a href="/guides/geochemistry/">Geochemistry Guide</a> has more.' },
			], check: { ask: 'You krige sand, silt and clay on their own. What goes wrong?', choices: [['They don’t add up to 100%', true, 'Nothing told them that they had to.'], ['They all come out the same', false, 'Each has its own map.'], ['Kriging can’t use percentages', false, 'It can. It just doesn’t know about the total.']] }, practice: ['traps'], tool: 'terms' },
		] },
		{ title: 'Simulation', lessons: [
			{ id: 'whysim', title: 'Why simulate?', about: 'Many possible maps, and not one smooth one', parts: [
				{ explore: 'drawn', start: { which: 1 } },
				{ text: 'The kriged map is the best guess at each spot, and looks like nothing real. Each <b>realization</b> is a worse guess at each spot, and looks like the ground: same samples, same histogram, same variogram.' },
				{ list: ['<b>Use kriging</b> for the best value at a place.', '<b>Use simulation</b> when the highs, the lows or the connections matter: how much is over a limit, where water will go, or how far off a total could be.'] },
			], check: { ask: 'Which question needs simulation?', choices: [['How long will a spill take to reach the river?', true, 'It follows the connected, fast paths, which kriging smooths away.'], ['What’s the best single guess at this spot?', false, 'That’s what kriging’s for.'], ['What’s the average of the samples?', false, 'You don’t need either one.']] }, practice: ['simwhy'], tool: 'simulate' },
			{ id: 'sequential', title: 'Sequential simulation', about: 'One spot at a time, drawing from the odds', parts: [
				{ explore: 'stepby', start: { step: 1 } },
				{ list: ['<b>Turn the samples into normal scores.</b>', '<b>Pick an empty spot</b> at random.', '<b>Krige it,</b> which gives a bell curve: a middle, and a spread.', '<b>Draw one value</b> from that curve, and write it in.', '<b>Count it as a sample,</b> and go to the next spot.', '<b>When it’s full,</b> turn everything back.'] },
				{ text: 'Counting it as a sample is the clever bit. It keeps the next spots in step with it, so the whole map has the right variogram. Do it over with new random numbers, and you have another map.' },
			], check: { ask: 'Why does each simulated value count as a sample for the next ones?', choices: [['So that neighbours agree with each other', true, 'Otherwise, it’d be noise around the kriged map.'], ['To save on lab costs', false, 'They’re made up. The lab isn’t involved.'], ['So that the map gets smoother', false, 'It makes it as rough as it should be.']] }, practice: ['simwhy'], tool: 'simulate' },
			{ id: 'makers', title: 'Other ways to simulate', about: 'Waves, lines, patterns and shapes', parts: [
				{ explore: 'set_makers', start: { which: 'Turning bands' } },
				{ text: 'The first four make smooth numbers, such as grades. The others make <b>kinds</b> of thing, such as rock types. They don’t give the same maps, and the choice often matters more than the settings.' },
			], check: { ask: 'You need winding river channels. Which method suits?', choices: [['Multiple-point, or objects', true, 'A variogram only sees two spots at a time, so it can’t see a bend.'], ['Sequential Gaussian', false, 'It makes blobs, whatever the variogram.'], ['Ordinary kriging', false, 'It makes one smooth map.']] }, practice: ['makers'], tool: 'terms' },
			{ id: 'facies', title: 'Simulating rock types', about: 'Sand, silt and clay in the right order', parts: [
				{ explore: 'kinds', start: { sand: 50, shape: 'gaussian' } },
				{ text: 'Flow depends on what the rock is, before it depends on its porosity. So people simulate the <b>rock types first</b>, and then fill each with its own numbers.' },
				{ text: 'Ask which types may touch. On a shore, sand grades to silt and then to clay, so slicing one surface is right. In a fault zone, anything can touch anything, so use indicators. In a river plain, shapes matter most.' },
			], check: { ask: 'In a truncated Gaussian model with sand, silt and clay in order, where does sand touch clay?', choices: [['Nowhere', true, 'The surface has to pass through silt.'], ['Along every edge', false, 'There’s always silt between them.'], ['Only at samples', false, 'The order holds at samples too.']] }, practice: ['makers'], tool: 'terms' },
			{ id: 'connect', title: 'Connected paths', about: 'What kriging hides from you', parts: [
				{ explore: 'joined', start: { limit: 35, which: 1 } },
				{ text: 'A little gravel in the clay can let a spill through. Or a thin shale can stop steam. Kriging blurs both away, and then gives you one confident answer.' },
				{ text: 'Run a flow model on each realization, and you get a <b>range of arrival times</b>, and not one. If even 5 of 100 reach the river within a year, that’s worth knowing.' },
			], check: { ask: 'The kriged map shows no path for a spill. In 30 of 100 versions, there’s one. What do you report?', choices: [['About a 30% chance of a path', true, 'If the model’s fair, that’s the best answer.'], ['There’s no path', false, 'That’s the smooth map talking.'], ['There’s a path', false, 'In 70 of them, there isn’t.']] }, practice: ['simwhy'], tool: 'simulate' },
			{ id: 'usingmany', title: 'Using many versions', about: 'Count across all of them', parts: [
				{ explore: 'many', start: { many: 1 } },
				{ list: ['<b>Average them,</b> and you get kriging back.', '<b>Count how many are over</b> a limit at a spot, and you get its chance.', '<b>Add up each one,</b> and you get a range for the total: the P10, P50 and P90.', '<b>Never pick one</b> because it looks nice. They’re all equally likely.'] },
				{ text: 'How many do you need? For averages, 20 or so. For a 5% chance, at least 100. Keep making more until the answer stops moving.' },
			], check: { ask: 'You have 100 realizations. At one spot, 15 are over the limit. What’s the chance?', choices: [['15%', true, '15 of the 100.'], ['85%', false, 'That’s the chance of being under.'], ['It depends on which one’s true', false, 'You don’t know which. That’s why you count.']] }, practice: ['indicator'], tool: 'simulate' },
			{ id: 'simcheck', title: 'Checking a simulation', about: 'Did it do what you asked?', parts: [
				{ list: ['<b>Samples:</b> does each version match them?', '<b>Histogram:</b> is the spread close to the declustered data’s?', '<b>Variogram:</b> do the versions’ variograms scatter around your model, and not all sit to one side?', '<b>Looks:</b> does a geologist believe it? A map with the right numbers can still be nonsense.', '<b>A surprise test:</b> keep a few samples out, and see if they fall inside the range that the versions give.'] },
				{ text: 'The versions won’t match the model exactly. Small areas wander more than big ones. Those wobbles have a name, <b>ergodic fluctuations</b>, and they’re expected.' },
				{ text: 'All the versions share your model. So their spread leaves out the chance that <b>the model’s wrong</b>. If you aren’t sure of the range, simulate with a short one and a long one, and show both.' },
			], check: { ask: 'All 50 versions have a higher average than the data. What should you suspect?', choices: [['The samples weren’t declustered, or the turning back is off', true, 'If it were only luck, some would be lower.'], ['Nothing. They always wander', false, 'They wander both ways.'], ['The data’s wrong', false, 'Start with what you did to it.']] }, practice: ['simwhy'], tool: 'simulate' },
		] },
		{ title: 'Checking and deciding', lessons: [
			{ id: 'cross', title: 'Cross-validation', about: 'Hide a sample, and try to guess it', parts: [
				{ explore: 'hidden', start: { way: 'krige' } },
				{ text: 'Take out one sample, estimate it from the rest, and compare. Put it back, and do the next. At the end, you have a list of guesses and truths.' },
				{ list: ['<b>Bias:</b> the average error. It should be near zero.', '<b>Typical error</b> (the root mean square): smaller’s better. It should beat the plain average’s.', '<b>Slope:</b> do high guesses come out as high as they said?', '<b>Where:</b> map the errors. If they bunch up, there’s something you missed.'] },
				{ text: 'It’s a check, and not a proof. It tests spots that <b>have</b> samples nearby, and the gaps are worse. If samples are crowded, hide whole groups at once.' },
			], check: { ask: 'Kriging’s typical error is 18, and the plain average’s is 17. What does that tell you?', choices: [['The map’s no better than a single number', true, 'The variogram’s wrong, or there’s little likeness to use.'], ['Kriging has a small bias', false, 'This isn’t about bias.'], ['It’s a good map', false, 'It loses to no map at all.']] }, practice: ['crosscheck'], tool: 'crosscheck' },
			{ id: 'intervals', title: 'Is the doubt honest?', about: 'Nine in ten should mean nine in ten', parts: [
				{ explore: 'honest', start: { times: 50 } },
				{ text: 'If you give 90% ranges, then 90% of the truths should fall inside them. Check with the same hidden samples. Count how many landed in the 50% range, in the 90% one, and so on.' },
				{ text: 'A quick version: divide each error by its kriging standard deviation, square it, and average. <b>Near 1 is honest.</b> At 4, your doubt’s half of what it should be. Multiply the variogram by that number, and it’s fixed without changing the map.' },
			], check: { ask: 'Only 60% of the truths fall in your 90% ranges. What’s wrong?', choices: [['The ranges are too narrow', true, 'You’re claiming to know more than you do.'], ['The ranges are too wide', false, 'Then more than 90% would fall in.'], ['The map’s biased', false, 'It could be, but too little doubt is the plain reading.']] }, practice: ['crosscheck'], tool: 'crosscheck' },
			{ id: 'spacing', title: 'How close is close enough?', about: 'Sample spacing and the range', parts: [
				{ explore: 'gaps', start: { gap: 300, range: 500 } },
				{ text: 'Kriging’s doubt doesn’t need values. So you can work it out <b>before you sample</b>, for any spacing you like. All you need is a variogram, from a pilot or from ground like it.' },
				{ list: ['<b>Past the range,</b> samples don’t help each other.', '<b>About half to two thirds of the range</b> is a common target.', '<b>With a big nugget,</b> closer samples soon stop helping. Take bigger or better samples.', '<b>Halving the spacing</b> takes four times the samples on a map, and eight times in 3D.'] },
				{ text: 'For drill holes and resource classes, see “Drill spacing studies” in the <a href="/guides/resource-estimation/">Resource Estimation Guide</a>.' },
			], check: { ask: 'The range is 400 m, and you’ve budgeted for a 600 m grid. What’s the trouble?', choices: [['Between samples, you’d know only the average', true, 'The middle of each square is past the range, or nearly.'], ['There’d be too many samples', false, 'It’s too few.'], ['None. Wider’s always better', false, 'It’s cheaper, and that’s all.']] }, practice: ['spacing'], tool: 'spacing' },
			{ id: 'design', title: 'Planning where to sample', about: 'Cover the area, and add a few close pairs', parts: [
				{ explore: 'added', start: { more: 0 } },
				{ text: 'Two aims pull against each other. To <b>map</b>, spread samples evenly. To learn the <b>variogram</b>, you need some close together. So do both: put about 80% to 90% on a grid, and the rest as close partners.' },
				{ list: ['<b>A triangular grid</b> covers slightly better than squares.', '<b>A random start</b> for the grid keeps it fair.', '<b>Nested sampling</b> takes pairs 1 m, 10 m, 100 m and 1 km apart. It’s a cheap first look at which distance matters.', '<b>Two rounds</b> beat one. Look at the first, then fill the gaps.', '<b>Don’t only sample the good spots.</b> If you must, write down which ones those were.'] },
			], check: { ask: 'You have money for 60 samples, and no idea of the variogram. What’s a good plan?', choices: [['About 50 on a grid, and 10 right beside some of them', true, 'The grid makes the map, and the pairs show the start of the curve.'], ['All 60 on a perfect grid', false, 'You’d never see the nugget or a short range.'], ['All 60 where it looks rich', false, 'You’d learn about that corner only.']] }, practice: ['spacing'], tool: 'spacing' },
			{ id: 'changesupport', title: 'Change of support', about: 'Samples are jumpier than blocks', parts: [
				{ explore: 'blocks', start: { size: 50 } },
				{ text: 'The mean stays. The spread shrinks. So the <b>share over a limit changes with the size of block</b>, and a histogram of samples can’t tell you how many blocks are over.' },
				{ text: 'How much it shrinks can be worked out from the variogram: average it over all pairs of points inside the block, and take that off the sill. A long range means little’s lost. A big nugget means a lot is.' },
				{ text: 'That’s called <b>Krige’s relation</b>: the spread of points in an area equals the spread of points inside blocks, plus the spread of blocks in the area.' },
			], check: { ask: '10% of core samples are over the limit, which is well above the average. Of big blocks, how many are over?', choices: [['Fewer than 10%', true, 'The highs get mixed with the lows around them.'], ['10%', false, 'Only if blocks were as jumpy as samples.'], ['More than 10%', false, 'That happens when the limit’s below the average.']] }, practice: ['support'], tool: 'block' },
			{ id: 'decide', title: 'Deciding with odds', about: 'The cheaper mistake should happen more', parts: [
				{ explore: 'costs', start: { miss: 4 } },
				{ text: 'There are two ways to be wrong: clean up ground that was fine, or leave ground that wasn’t. They hardly ever cost the same. So <b>don’t act at 50%</b>. Act when the expected cost of waiting is more than the cost of acting.' },
				{ text: 'The rule’s short: act once the chance is over <b>1 ÷ (1 + how many times worse a miss is)</b>. If a miss is 9 times worse, that’s 10%.' },
				{ text: 'Who decides that it’s 9 times worse? Not the person with the software. It’s a question for whoever has to live with it, so ask them, and write down what they said.' },
			], check: { ask: 'Missing dirty ground is 3 times as bad as cleaning up for nothing. At what chance should you clean up?', choices: [['Over 25%', true, '1 ÷ (1 + 3).'], ['Over 50%', false, 'That’s for when both mistakes cost the same.'], ['Over 75%', false, 'That’s backward. It lets the worse mistake happen more.']] }, practice: ['cost'], tool: 'odds' },
		] },
		{ title: 'Beyond a fixed map', lessons: [
			{ id: 'spacetime', title: 'Space and time together', about: 'Today here, and yesterday next door', parts: [
				{ text: 'Air, water levels and snow change while you measure them. A reading here last week can help with today, and so can one 10 km off this morning. How much is each worth?' },
				{ explore: 'set_spacetime', start: { which: 'Time as a distance' } },
				{ text: 'Time isn’t just another direction. It only goes one way, it has seasons, and you often have thousands of times at a handful of places. Take the seasons out first.' },
			], check: { ask: 'You find that a day is “worth” 20 km. What does that mean?', choices: [['A reading a day old is as useful as one 20 km away', true, 'So you can put both in one kriging.'], ['The wind moves 20 km a day', false, 'It could be linked, but it’s about likeness.'], ['Samples should be 20 km apart', false, 'That’s a question of spacing.']] }, practice: ['terms'], tool: 'terms' },
			{ id: 'areas', title: 'Data for areas', about: 'Counties, rates and Moran’s I', parts: [
				{ text: 'Health and census numbers come for whole areas, and not for points. The first question’s the same: are neighbours alike? <b>Moran’s I</b> answers it with one number.' },
				{ explore: 'neighbours', start: { kind: 'clumped' } },
				{ text: 'Watch out for <b>small populations</b>. A village of 200 with two cases has a huge rate, and it’s mostly luck. So the highest <b>and</b> the lowest rates on such maps are usually in the smallest places. <b>Poisson kriging</b> and Bayesian maps lean on the neighbours to steady them.' },
				{ text: 'And redrawing the boundaries changes the answer, even with the same people. It’s called the <b>modifiable areal unit problem</b>, and it’s change of support again.' },
			], check: { ask: 'The county with the highest rate of a rare disease has 300 people. What’s the first thing to think?', choices: [['It may be luck', true, 'One case more or less moves the rate a lot.'], ['It has the worst water', false, 'Perhaps, but rule out luck first.'], ['The map’s wrong', false, 'The sum’s right. It just doesn’t mean much.']] }, practice: ['moran'], tool: 'moran' },
			{ id: 'streams', title: 'When a straight line’s the wrong distance', about: 'Rivers, roads, faults and folds', parts: [
				{ explore: 'streams', start: { which: 'straight' } },
				{ text: 'Likeness follows how things are <b>connected</b>. Fish swim around a point, and not through it. Two sides of a fault may have been 10 km apart when the ore formed. Folded beds are alike along the bed.' },
				{ list: ['<b>Rivers:</b> use distance along the water, and count only what flows past.', '<b>Folds and faults:</b> flatten the layer first, krige it flat, and fold it back.', '<b>The whole earth:</b> use distance over the curve. Flat formulas fail past a few thousand kilometres.'] },
				{ text: 'You can’t just put a new distance into an old model. Some shapes stop being safe, and give variances below zero. Use ones that were made for it.' },
			], check: { ask: 'A gold-bearing layer’s been folded into a tight U. How should distance be measured?', choices: [['Along the layer', true, 'The two arms are near each other now, but weren’t when it formed.'], ['Straight across the U', false, 'That crosses rock that has nothing to do with it.'], ['By depth alone', false, 'It goes down one arm and up the other.']] }, practice: ['traps'], tool: 'terms' },
			{ id: 'big', title: 'Very large data sets', about: 'When there are a million samples', parts: [
				{ text: 'Kriging with every sample at once means solving as many equations as there are samples. <b>Ten times the samples takes a thousand times as long.</b> At a million, it can’t be done head-on.' },
				{ list: ['<b>Use only the nearest few.</b> The oldest trick, and still the most used.', '<b>Cut off far pairs,</b> so that most of the table is zeros.', '<b>Use a mesh.</b> In 2011, Lindgren and others linked kriging to a kind of equation from physics. Each spot then only needs its neighbours.', '<b>Use fewer stand-in points</b> that sum up the rest. Machine learning likes this one.'] },
				{ text: 'With that much data, the map hardly depends on the method. The questions move on: is the sensor right, and is it all one kind of ground?' },
			], check: { ask: 'Kriging 1,000 samples at once takes one second. About how long would 10,000 take?', choices: [['About 17 minutes', true, 'A thousand times as long: 1,000 seconds.'], ['10 seconds', false, 'It grows with the cube, and not in step.'], ['100 seconds', false, 'That’s the square. It’s the cube.']] }, practice: ['terms'], tool: 'terms' },
		] },
		{ title: 'In practice', lessons: [
			{ id: 'geochem', title: 'Soil, till and lake geochemistry', about: 'Maps that lead to drilling', parts: [
				{ list: ['<b>Split by what you sampled.</b> Till, lake mud and soil don’t belong in one map.', '<b>Take logs,</b> or normal scores. Metals have long tails.', '<b>Look for the ice direction</b> in the variogram. It should agree with the striations.', '<b>Keep the dots on the map.</b> An anomaly that rests on one sample should look like it.'] },
				{ text: 'The target here is often the <b>odd one out</b>, and smoothing hides it. So also map the leftovers: each sample minus what its neighbours say it should be. High ones are worth a visit.' },
				{ text: 'A trick called <b>factorial kriging</b> splits a map by size: the regional background, the local part, and the noise. It uses the nested parts of the variogram to do it.' },
				{ explore: 'stacked', start: { share: 50 } },
			], check: { ask: 'Why might a kriged map hide the best target?', choices: [['It pulls a lonely high down toward its neighbours', true, 'Map the leftovers as well.'], ['Kriging removes high samples', false, 'It keeps them, but the area around them is smoothed.'], ['Targets are always between samples', false, 'If so, no method would find them.']] }, practice: ['traps'], tool: 'map' },
			{ id: 'water', title: 'Groundwater', about: 'Levels, quality and flow', parts: [
				{ list: ['<b>Levels slope,</b> so use universal kriging, or a flow model’s answer as the drift.', '<b>One aquifer at a time.</b> Two wells side by side at different depths can be in different water.', '<b>Same week, if you can.</b> A spring level and a fall level aren’t one map.', '<b>Permeability’s lognormal,</b> and often changes a thousandfold. Work in logs.', '<b>Quality’s about limits,</b> so map the chance of being over.'] },
				{ text: 'Check the map against common sense. Does water flow <b>toward</b> the river? Does the level sit above the ground anywhere? Kriging knows none of that, unless you tell it.' },
				{ explore: 'beyond', start: { way: 'trend' } },
				{ text: 'The <a href="/guides/hydrogeology/">Hydrogeology Guide</a> has the rest.' },
			], check: { ask: 'A kriged water table stands 5 m above a dry field. What’s likely wrong?', choices: [['Wells from two aquifers were mixed', true, 'A deep, pressured one can stand above the ground. Look at the depths.'], ['The field’s about to flood', false, 'Check the wells before you call anyone.'], ['Kriging can’t be used for water', false, 'It’s used all the time, with care.']] }, practice: ['traps'], tool: 'method' },
			{ id: 'petroleum', title: 'Oil, gas and carbon storage', about: 'Few wells, lots of seismic, and flow', parts: [
				{ list: ['<b>Down the well,</b> there’s a value every few centimetres. <b>Between wells,</b> there’s nothing for a kilometre. So the sideways range is the biggest guess in the model.', '<b>Borrow it:</b> from cliffs where the same kind of rock can be seen, from denser fields nearby, or from seismic.', '<b>Order:</b> surfaces first, then rock types, then porosity, then permeability.', '<b>Simulate,</b> since flow follows the connected rock.'] },
				{ explore: 'guided', start: { way: 'external' } },
				{ text: 'Then the field itself tests the model. If wells have produced for years, the versions that can’t repeat their history are thrown out. It’s called <b>history matching</b>. See the <a href="/guides/petroleum-geology/">Petroleum Geology Guide</a>.' },
			], check: { ask: 'Wells are 800 m apart. Can they show you a sideways range of 200 m?', choices: [['No. Nothing’s that close together', true, 'You’d see only a flat variogram.'], ['Yes, with enough wells', false, 'More at 800 m won’t show what happens at 200.'], ['Yes, from the downhole samples', false, 'Those show the range going down, and not sideways.']] }, practice: ['spacing'], tool: 'spacing' },
			{ id: 'soil', title: 'Soil and farming', about: 'Salt, carbon, and how much to spread', parts: [
				{ list: ['<b>Helpers are everywhere:</b> elevation, satellite pictures, yield maps, and electrical surveys pulled behind a quad.', '<b>So use drift or regression kriging,</b> and not samples alone.', '<b>Blocks, and not points.</b> A spreader covers 30 m.', '<b>Salt and wet spots repeat</b> with the knolls and potholes, so look for a hole effect.'] },
				{ explore: 'averaged', start: { size: 50 } },
				{ text: 'Soil carbon’s a good test of honesty. A change worth paying for is small next to how much it varies in one field. So the question isn’t only “how much?”, but <b>“could we even tell?”</b> Work that out from the variogram before anyone signs anything.' },
			], check: { ask: 'Why is block kriging a good fit for fertilizer maps?', choices: [['The spreader treats areas, and not points', true, 'The average over that area’s what matters.'], ['Soil has no variogram', false, 'It does, and it’s often a clear one.'], ['Blocks need no samples', false, 'They need the same ones.']] }, practice: ['relatives'], tool: 'block' },
			{ id: 'air', title: 'Weather, snow and air', about: 'Stations, radar and yesterday', parts: [
				{ list: ['<b>Temperature</b> drops with height, so use elevation.', '<b>Rain and snow</b> are zero in most places. Map <b>whether</b> first, and then <b>how much</b>.', '<b>Radar</b> sees everywhere and is off. Gauges are right, and few. Together, they’re better than either.', '<b>Smoke</b> follows wind, so a model that moves beats a still one.'] },
				{ text: 'Forecast centres have done this since the 1960s. They take a short forecast as the drift, and fix it with what was observed. They call it <b>data assimilation</b>, and Gandin’s method is its grandparent.' },
				{ explore: 'set_spacetime', start: { which: 'A model that moves' } },
			], check: { ask: 'Half of your rain gauges read zero. What’s a sensible way to map it?', choices: [['First the chance of rain, and then how much', true, 'The zeros and the amounts are two questions.'], ['Take logs of everything', false, 'Zero has no log.'], ['Leave out the zeros', false, 'Then it’d be raining everywhere.']] }, practice: ['relatives'], tool: 'method' },
			{ id: 'mining', title: 'Ore', about: 'What mining adds to all this', parts: [
				{ text: 'Mining’s where it started, and it asks the hardest version: which blocks are worth digging, <b>before</b> you dig them? So it leans on block kriging, change of support, cut-offs and the smoothing problem, all at once.' },
				{ list: ['<b>Domains first.</b> It’s the biggest decision.', '<b>3D,</b> with holes that are dense going down and sparse sideways. Get the nugget from downhole pairs.', '<b>Cap or limit</b> the wildest grades, and say so.', '<b>Check against what the mill got.</b> Few other fields get to do that.'] },
				{ explore: 'blocks', start: { size: 250 } },
				{ text: 'The <a href="/guides/resource-estimation/">Resource Estimation Guide</a> covers it in full, from wireframes to classes.' },
			], check: { ask: 'Where’s the best place to read the nugget in a drilled deposit?', choices: [['Between neighbouring samples down each hole', true, 'They’re the closest pairs you have.'], ['Between holes', false, 'They’re tens of metres apart.'], ['From the average grade', false, 'The average says nothing about it.']] }, practice: ['support'], tool: 'block' },
			{ id: 'software', title: 'Software', about: 'Free and paid, and what to ask of it', parts: [
				{ explore: 'set_programs', start: { which: 'gstat' } },
				{ text: 'Before you trust a new one, learn four things about it: whether the exponential’s range is the <b>practical</b> one or a third of it, how it measures <b>angles</b>, whether the sill it asks for <b>includes the nugget</b>, and which samples it uses by default. More bad maps come from those than from bad maths.' },
				{ text: 'A good way to find out is to krige four samples, and compare with this guide’s <b>Estimate one spot</b> tool.' },
			], check: { ask: 'Two programs give different maps from the same samples and a range of 300 m. What should you check first?', choices: [['What each means by “range”', true, 'For an exponential, one may be using 3 times the other’s.'], ['Which one cost more', false, 'Price won’t explain it.'], ['The screen’s brightness', false, 'The numbers differ, and not only the colours.']] }, practice: ['traps'], tool: 'estimate' },
			{ id: 'traps', title: 'Common mistakes', about: 'Eight ways to make a handsome, wrong map', parts: [
				{ explore: 'set_traps', start: { which: 'Letting the software choose' } },
				{ text: 'What they have in common: <b>the computer never complains</b>. Kriging gives a smooth, colourful map from rubbish just as gladly as from good data.' },
			], check: { ask: 'What’s the best protection against a bad map?', choices: [['Look at the variogram, and hide some samples', true, 'Two checks that catch most of it.'], ['A more expensive program', false, 'It’ll make the same mistake, faster.'], ['More decimal places', false, 'They only make it look surer.']] }, practice: ['traps'], tool: 'crosscheck' },
			{ id: 'report', title: 'Writing it up', about: 'So that someone could do it over', parts: [
				{ list: ['<b>The question,</b> and the size of area that the answers are for.', '<b>The data:</b> how many, when, which grid and datum, and what was left out, and why.', '<b>The histogram</b> and the average, before and after declustering.', '<b>The variogram,</b> with its points, the number of pairs, and the model’s numbers.', '<b>The method,</b> and how samples were picked.', '<b>The map, its doubt,</b> and the samples on top of both.', '<b>The check:</b> bias, typical error, and how the plain average did.', '<b>What it isn’t good for.</b>'] },
				{ text: 'Blank out what’s too far from any sample. Pick colours that don’t shout. And use plain words: “likely between 20 and 45” is clearer than “32, with a kriging variance of 58”.' },
			], check: { ask: 'Which one’s most often missing from a report, and most needed?', choices: [['The variogram and its numbers', true, 'Without them, nobody can check it or repeat it.'], ['The logo', false, 'It’s rarely missing, and never needed.'], ['The software’s price', false, 'The name and version would be useful.']] }, practice: ['traps'], tool: 'crosscheck' },
			{ id: 'unsolved', title: 'What’s still hard', about: 'Open questions, and honest limits', parts: [
				{ list: ['<b>Doubt about the model.</b> Most maps’ error bars assume the variogram’s right. Bayesian methods carry that doubt along, and are still not routine.', '<b>Where to draw the line.</b> Which samples belong together is still a human call.', '<b>Extremes.</b> A bell curve says that the highest highs are scattered. Veins and channels say they’re joined.', '<b>Sampling that isn’t fair.</b> If people sampled because they expected it to be high, the usual sums are off, and declustering only helps a little.', '<b>Training images.</b> Who says the picture’s right?'] },
				{ text: 'None of that makes it useless. The choice is never between geostatistics and the truth. It’s between geostatistics and some other way of guessing that <b>doesn’t say how wrong it could be</b>.' },
			], check: { ask: 'What do kriging’s error bars usually leave out?', choices: [['The chance that the variogram’s wrong', true, 'They treat it as known.'], ['The distance to samples', false, 'That’s the main thing in them.'], ['The nugget', false, 'It’s in the variogram, so it’s included.']] }, practice: ['interval'], tool: 'terms' },
			{ id: 'sask', title: 'Studies in Saskatchewan', about: 'Uranium, oil, wells and water', parts: [
				{ explore: 'cases_sask', start: { which: 'Midwest uranium deposit' } },
				{ text: 'One of the papers that taught the world indicator simulation was written about a deposit in the Athabasca Basin.' },
			], check: { ask: 'What did all three kinds of kriging do with arsenic in Saskatchewan’s wells?', choices: [['Guessed too low where it was high', true, 'That’s smoothing, and it matters for health.'], ['Guessed too high everywhere', false, 'The trouble was at the high end.'], ['Matched every well', false, 'No method does.']] }, practice: ['cases-sask'], tool: 'cases' },
			{ id: 'canada', title: 'Studies across Canada', about: 'Shrimp, lake mud and oil sands', parts: [
				{ explore: 'cases_canada', start: { which: 'Shrimp off Sept-Îles' } },
				{ text: 'Notice how often someone else’s old samples were enough. Canada has decades of surveys sitting in files.' },
			], check: { ask: 'For the shrimp surveys, what was kriging’s main advantage?', choices: [['Better guesses at hidden samples', true, 'The totals were close to the simpler methods.'], ['A much larger total', false, 'The totals were generally close.'], ['It needed no samples', false, 'It used every trawl.']] }, practice: ['cases-canada'], tool: 'cases' },
			{ id: 'world', title: 'Studies around the world', about: 'A tunnel, a contest and a textbook lake', parts: [
				{ explore: 'cases_world', start: { which: 'Channel Tunnel' } },
				{ text: 'The Channel Tunnel, the Swiss contest and Walker Lake have something in common: <b>the truth was known in the end</b>. They’re the best evidence that the method works.' },
			], check: { ask: 'Why is the Channel Tunnel such a good test?', choices: [['Holes drilled from the tunnel checked the prediction', true, 'You seldom get to dig up the answer.'], ['It was the first use of kriging', false, 'It had been around for decades.'], ['It had no clay', false, 'The clay was the whole worry.']] }, practice: ['cases-world'], tool: 'cases' },
			{ id: 'glossary', title: 'Terminology', about: 'Pairs that are easily confused', parts: [
				{ list: ['<b>Variogram</b> and <b>covariance:</b> how different, and how alike. One’s the sill minus the other.', '<b>Nugget</b> and <b>error:</b> error’s only part of the nugget.', '<b>Range</b> and <b>practical range:</b> where it stops, and where it’s 95% of the way.', '<b>Sill</b> and <b>partial sill:</b> with the nugget, and without it.', '<b>Simple</b> and <b>ordinary:</b> the mean’s known, or it isn’t.', '<b>Estimate</b> and <b>simulate:</b> the best guess, or a believable one.', '<b>Accurate</b> and <b>precise:</b> right on average, and close together.', '<b>Bias</b> and <b>conditional bias:</b> off overall, or off at the high and low ends.'] },
				{ text: 'The rest are in the glossary, under Tools.' },
			], check: { ask: 'The sill’s 10, and the nugget’s 3. What’s the partial sill?', choices: [['7', true, 'It’s the part above the nugget.'], ['13', false, 'The nugget’s already inside the sill.'], ['10', false, 'That’s the whole sill.']] }, practice: ['terms'], tool: 'terms' },
		] },
	];
	const LIST = PARTS.flatMap(({ lessons }) => lessons);
	return { PARTS, LIST, find: id => LIST.find(lesson => lesson.id === id) };
})();
