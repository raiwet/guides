// The lessons, in order. Nothing here touches the page.
//   id, title, about     about is the line under its name in the list
//   parts                what's in it, top to bottom: { text }, { heading }, { list } or
//                        { explore, start }: something to play with, from explorers.js
//   check                a question at the end: ask, and choices as [text, isRight, why]
//   practice, tool       the kinds of problem, and the tool, that go with it
const Lessons = (function () {
	const PARTS = [
		{ title: 'Getting good data', lessons: [
			{ id: 'data', title: 'What statistics is for', about: 'Saying something true about what you didn’t measure', parts: [
				{ text: 'You can’t assay a whole mountain, or ask everyone in Canada. So you measure <b>some</b>, and say something about <b>all</b>. Statistics is how to do that honestly, with a number for how wrong you might be.' },
				{ list: ['<b>Population:</b> everything you care about', '<b>Sample:</b> the part you measured'] },
				{ heading: 'First, what kind of data is it?' },
				{ list: ['<b>Names:</b> rock type, colour. Count them. Never average them', '<b>Names in order:</b> weak, moderate, strong. You can rank them, but the steps may not be equal', '<b>Numbers:</b> grade, depth, weight. Do sums on them'] },
				{ text: 'Digits don’t make it a number. The average of hole numbers 12 and 40 is 26, and it means nothing.' },
			], check: { ask: 'Hardness was logged as soft, medium or hard, and typed in as 1, 2, 3. Is the average, 2.3, useful?', choices: [['Not really. The steps may not be equal', true, 'Say what share was soft, medium and hard.'], ['Yes, it’s a number', false, 'It’s a name wearing a number.'], ['Yes, if you round it', false, 'Rounding doesn’t help.']] }, practice: ['kinds'], tool: 'list' },
			{ id: 'samples', title: 'Fair samples', about: 'The one thing no sum can fix', parts: [
				{ text: 'If the sample isn’t like the whole, the answer is wrong, however many you take. That’s <b>bias</b>.' },
				{ explore: 'sample', start: { how: 'easy', n: 60 } },
				{ text: 'It sneaks in when:' },
				{ list: ['<b>You take the easy ones:</b> outcrops, or people who answer the phone', '<b>They pick themselves:</b> online reviews and call-in polls', '<b>The missing ones are different:</b> lost core, holes nobody reported', '<b>You only see survivors:</b> old buildings look better made, because the bad ones fell down'] },
				{ text: 'The cure is to <b>pick at random</b>, or on a grid with a random start. If you can’t, write down who’s missing, and which way that would push the answer.' },
			], check: { ask: 'A poll gets 50,000 online replies. Another picks 1,000 people at random. Which is better?', choices: [['The 1,000', true, 'A fair small sample beats a huge lopsided one.'], ['The 50,000', false, 'Size doesn’t fix who chose to answer.'], ['Add them together', false, 'Then the lopsided one swamps the fair one.']] }, practice: ['samples'], tool: 'many' },
			{ id: 'pictures', title: 'Look before you calculate', about: 'Histograms, and four sets that fool everyone', parts: [
				{ text: 'Always <b>draw it first</b>. A <b>histogram</b> counts how many fall in each range, and shows the shape.' },
				{ explore: 'bars', start: { shape: 'two', bins: 4 } },
				{ text: 'Two humps usually mean <b>two things mixed up</b>: two rock types, or two labs. Split them before doing anything else.' },
				{ text: 'Why not just use the numbers? In 1973 Frank Anscombe made four sets that answer that.' },
				{ explore: 'four', start: { which: '1' } },
				{ text: 'And watch the axis. <b>Bars must start at zero.</b> Cut off the bottom, and 97 can look twice as big as 96.' },
			], check: { ask: 'A histogram of grades shows two clear humps. What do you do first?', choices: [['Find out what the two groups are', true, 'Rock type, zone, lab or year. Then treat each on its own.'], ['Take the average', false, 'It lands in the dip, where there’s almost nothing.'], ['Drop the smaller hump', false, 'It might be the ore.']] }, practice: ['pictures'], tool: 'list' },
			{ id: 'middle', title: 'Middle and spread', about: 'Two numbers to sum up a list', parts: [
				{ text: 'Say where the <b>middle</b> is, and how <b>spread out</b> it is. Never one without the other.' },
				{ explore: 'odd', start: { odd: 8 } },
				{ list: ['<b>Mean and standard deviation:</b> use every value, so one odd one can wreck both', '<b>Median and middle half:</b> just use the order, so they hardly notice'] },
				{ text: 'If they disagree a lot, that’s worth knowing in itself. There’s a long tail, or a mistake.' },
				{ text: 'And don’t throw out the odd one because it’s odd. <b>Find out why</b> first. Satellites saw the hole in the ozone layer early, and their software flagged it as likely errors.' },
			], check: { ask: 'The mean is 12 and the median is 4. What does that tell you?', choices: [['A few big values are pulling the mean up', true, 'More than half the values are at or below 4.'], ['Someone made a mistake', false, 'It could be, but long tails do this all the time.'], ['Most values are near 12', false, 'Half are 4 or less.']] }, practice: ['middle'], tool: 'list' },
		] },
		{ title: 'The shapes of chance', lessons: [
			{ id: 'bell', title: 'The bell curve', about: '68, 95 and 99.7', parts: [
				{ text: 'When many small, separate things add up, you get a <b>normal</b> curve: a bell. Two numbers describe all of it, the mean and the standard deviation (SD).' },
				{ explore: 'bell', start: { z: 2 } },
				{ text: 'To see how unusual something is, count how many SDs it is from the mean. That’s its <b>z-score</b>: (value − mean) ÷ SD.' },
				{ list: ['<b>Under 1:</b> ordinary', '<b>Past 2:</b> about 1 in 20. Take a look', '<b>Past 3:</b> about 1 in 370. Something’s up'] },
				{ text: 'That’s how labs watch their standards. But only if it <i>is</i> a bell. Plenty of things aren’t.' },
			], check: { ask: 'A standard should read 2.00, with an SD of 0.05. It reads 2.16. What do you do?', choices: [['Have the batch run again', true, 'It’s 3.2 SDs away.'], ['Nothing, it’s close', false, 'Close compared to what? It’s over 3 SDs.'], ['Take 0.16 off everything', false, 'One reading isn’t enough to correct by.']] }, practice: ['bell', 'z'], tool: 'curves' },
			{ id: 'logs', title: 'Long tails', about: 'Grades, floods and incomes', parts: [
				{ text: 'Some things grow by <b>multiplying</b>, not adding. They pile up low, with a long tail of big ones. Assays are the classic.' },
				{ explore: 'logs', start: { as: 'plain' } },
				{ text: 'Take logs, and the tail folds in. If you get a bell, the data is <b>lognormal</b>, and all the bell-curve tools work on the logs.' },
				{ text: 'One trap: the middle of the logs, turned back, is the <b>geometric mean</b>. It’s a typical sample, but <b>lower than the real mean</b>. For tonnes and grade you need the real one.' },
				{ text: 'With a long tail, the mean leans on a few samples. So people <b>cap</b> very high assays. It’s a judgment, and you should say you did it.' },
			], check: { ask: 'Why not use the average of the logs for a resource?', choices: [['Turned back, it’s lower than the real mean', true, 'It’s a typical sample, not what the mill will get.'], ['Logs are always wrong', false, 'They’re great for seeing the shape.'], ['It’s higher than the real mean', false, 'Lower. The big values count for less in logs.']] }, practice: ['logs'], tool: 'list' },
			{ id: 'counts', title: 'Hits and rare events', about: 'Drill holes, rockfalls and other counts', parts: [
				{ text: 'If each try is a yes or no, the number of yeses follows the <b>binomial</b>.' },
				{ explore: 'hits', start: { n: 10, p: 20 } },
				{ text: 'Things that turn up at random in time or space, like rockfalls, floods, diamonds or typing mistakes, follow the <b>Poisson</b>. All you need is the average.' },
				{ list: ['<b>Its wobble is the square root of the average.</b> Expect 9, get 9 give or take 3', '<b>Chance of none:</b> e to the minus the average. With 2 a year, 14% of years have none', '<b>Clusters are normal.</b> Random isn’t the same as evenly spread'] },
				{ text: 'So a “hundred-year flood” has a 1 in 100 chance <b>every year</b>. Two in three years is unlucky, not impossible.' },
			], check: { ask: 'A road gets 4 rockfalls a year on average. This year it had 7. Is something wrong?', choices: [['Likely not. The usual wobble is about 2', true, '7 or more happens in about 1 year in 9.'], ['Yes, it’s nearly double', false, 'Small counts jump around a lot.'], ['Yes, it should be 4 every year', false, 'That’s the average, not a promise.']] }, practice: ['counts'], tool: 'curves' },
		] },
		{ title: 'From some to all', lessons: [
			{ id: 'wobble', title: 'How averages wobble', about: 'The most useful idea in the whole subject', parts: [
				{ text: 'Take ten samples and average them. Take another ten. You’ll get a different answer. <b>How different?</b> That’s the whole game.' },
				{ explore: 'wobble', start: { shape: 'tail', n: 1 } },
				{ text: 'Two things happen as you average more:' },
				{ list: ['<b>They pull in,</b> by the square root of how many. 4 times the samples, half the wobble', '<b>They turn into a bell,</b> whatever the rock looked like. That’s the <b>central limit theorem</b>'] },
				{ text: 'The wobble has a name, the <b>standard error</b>: SD ÷ √n. Don’t mix them up. <b>The SD is about the rock. The standard error is about your average.</b>' },
			], check: { ask: '25 samples have an SD of 10. What’s the standard error of their mean?', choices: [['2', true, '10 ÷ √25 = 10 ÷ 5.'], ['0.4', false, 'Divide by the square root of 25, not by 25.'], ['10', false, 'That’s the SD, for single samples.']] }, practice: ['error'], tool: 'list' },
			{ id: 'sure', title: 'Error bars', about: 'What a 95% interval promises', parts: [
				{ text: 'Go about <b>2 standard errors</b> each way from your mean, and you have a <b>95% confidence interval</b>. With few samples it’s a little more than 2, and the tools allow for that.' },
				{ explore: 'catch', start: { n: 9, set: 1 } },
				{ text: 'What’s promised is the <b>method</b>: it catches the true value 95 times in 100. Yours is one of those hundred, and you don’t know which.' },
				{ list: ['It is <b>not</b> where 95% of the samples are', 'It <b>doesn’t</b> cover bias. It only knows about chance', 'Wide means you don’t know much yet. That’s a useful answer'] },
				{ text: 'A number without an interval is half an answer. <b>“1.5 g/t” and “1.5 ± 1.4 g/t” are very different news.</b>' },
			], check: { ask: 'The 95% interval for a mean grade is 0.9 to 2.3 g/t. What’s a fair thing to say?', choices: [['The true mean is likely somewhere in there', true, 'And you’d want more samples before spending much.'], ['95% of the rock is 0.9 to 2.3', false, 'Single samples vary far more than the mean does.'], ['The mean is 1.6, exactly', false, 'That’s only the best guess.']] }, practice: ['sure'], tool: 'list' },
			{ id: 'enough', title: 'How many is enough?', about: 'Work it out before you start', parts: [
				{ text: 'You need three things: how <b>varied</b> it is, how <b>close</b> you want to be, and how <b>sure</b>.' },
				{ explore: 'need', start: { within: 5 } },
				{ text: 'For 95%: <b>n = (2 × spread ÷ error)²</b>. You won’t know the spread, so take a few first, or use somebody else’s.' },
				{ text: 'For a share, like a poll, about <b>1,000 gets you ± 3%</b>. It doesn’t matter if it’s a city or a country. A spoonful tells you about the soup, whatever the size of the pot, if it’s been stirred.' },
				{ text: 'Too few, and you’ll miss things that are there. That’s <b>low power</b>, and it wastes the money you did spend.' },
			], check: { ask: 'With 100 samples you’re at ± 4. You want ± 1. How many?', choices: [['1,600', true, 'A quarter of the error takes 16 times the samples.'], ['400', false, 'That gets you to ± 2.'], ['104', false, 'That hardly changes it.']] }, practice: ['enough'], tool: 'many' },
		] },
		{ title: 'Is it real?', lessons: [
			{ id: 'tests', title: 'Could it just be chance?', about: 'P-values, and what they don’t say', parts: [
				{ text: 'Two groups never average exactly the same. So ask: <b>if there were really no difference, how often would chance give one this big?</b> That’s the <b>p-value</b>.' },
				{ explore: 'chance', start: { gap: 1, n: 8 } },
				{ text: 'Small p: chance is a poor excuse, so something’s likely there. The usual line is 0.05, but it’s only a habit.' },
				{ list: ['It’s <b>not</b> the chance that nothing’s going on', 'It <b>doesn’t</b> say how big the difference is', 'A big p <b>doesn’t</b> prove there’s none. You may have looked at too few'] },
				{ text: 'So don’t stop at p. <b>Give the size of the difference and its interval.</b>' },
			], check: { ask: 'p = 0.02 for a difference between two zones. What can you say?', choices: [['Chance alone would do this about 2 times in 100', true, 'So it’s likely real. Now ask how big it is.'], ['There’s a 98% chance that they’re different', false, 'It feels like that, but it’s a different question.'], ['The difference is 2%', false, 'p says nothing about size.']] }, practice: ['p'], tool: 'groups' },
			{ id: 'groups', title: 'Comparing two groups', about: 'The t-test, without the fear', parts: [
				{ text: 'You have samples from two zones. Is one really richer? Find the <b>gap</b> between the means, then the <b>standard error of the gap</b>. Divide.' },
				{ list: ['<b>t = gap ÷ its standard error</b>', '<b>Past about 2:</b> likely real', '<b>Under 1:</b> it’s nothing, or you need more samples'] },
				{ text: 'Student worked this out in 1908 for small batches of barley at the Guinness brewery. The version in the tool, <b>Welch’s</b>, doesn’t need the two groups to be equally varied. Use it always.' },
				{ text: 'If the <b>same things</b> were measured twice, like one sample at two labs, don’t compare the two lists. <b>Take the difference for each pair</b>, and ask if those average zero. It’s much sharper.' },
				{ text: 'Long tails? Compare the logs, or be careful with small groups.' },
			], check: { ask: '30 samples were each sent to two labs. How do you compare the labs?', choices: [['Take the difference for each sample, then average those', true, 'That cancels out how varied the rock is.'], ['Compare the two averages as two groups', false, 'It works, but the rock’s own ups and downs drown the answer.'], ['Compare the two highest', false, 'That uses 2 of your 60 numbers.']] }, practice: ['groups'], tool: 'groups' },
			{ id: 'table', title: 'Counts in a table', about: 'Do two things go together?', parts: [
				{ text: 'For yes-or-no things there’s nothing to average, so compare <b>counts</b>. Work out what you’d <b>expect if the two had nothing to do with each other</b>, and see how far off you are.' },
				{ explore: 'expected', start: { gold: 25 } },
				{ text: 'Expected = <b>row total × column total ÷ grand total</b>. For each box, take (got − expected)² ÷ expected, and add them up. That’s <b>chi-squared</b>.' },
				{ text: 'Use real counts, <b>not percents</b>. 3 of 4 and 300 of 400 are both 75%, and nothing alike as evidence. And if an expected count is under 5, be careful.' },
			], check: { ask: 'Half of all samples have gold. If gold ignores rock type, how many of 60 shale samples would have it?', choices: [['About 30', true, 'The same share as overall.'], ['60', false, 'That would be all of them.'], ['You can’t say', false, 'If they’re unrelated, shale has the same share as the rest.']] }, practice: ['table'], tool: 'counts' },
			{ id: 'wrong', title: 'Two ways to be wrong', about: 'False alarms, misses, and trying too many things', parts: [
				{ list: ['<b>False alarm:</b> you say it’s there, and it isn’t', '<b>Miss:</b> it’s there, and you say it isn’t'] },
				{ text: 'With the same data, cutting one raises the other. Which is worse depends on the job. For a tailings dam, you want alarms. For a drill budget, maybe not.' },
				{ text: 'Now the big trap. At the 0.05 line, <b>1 test in 20 is a false alarm</b>. So try enough things, and something will “work”.' },
				{ explore: 'many', start: { tests: 20 } },
				{ text: 'With 40 elements in every assay, this happens to geologists all the time. <b>Say how many things you tried</b>, use a stricter line, and check what you found on new samples.' },
			], check: { ask: 'You check 40 elements against gold and find 2 with p < 0.05. What do you think?', choices: [['Chance alone would give about 2', true, '5% of 40. Test those two again on new samples.'], ['Two real links found', false, 'That’s just what you’d get from nothing.'], ['The other 38 are proven useless', false, 'Not finding a link doesn’t prove there’s none.']] }, practice: ['wrong'], tool: 'counts' },
		] },
		{ title: 'How things go together', lessons: [
			{ id: 'together', title: 'Correlation', about: 'One number for how two things move', parts: [
				{ text: '<b>r</b> runs from −1 to 1. At 1 they’re on a rising line, at −1 a falling one, and at 0 there’s no line.' },
				{ explore: 'together', start: { r: 0.7 } },
				{ text: 'Square it for the share explained. <b>r = 0.7 sounds high, but it’s only half</b> of the ups and downs.' },
				{ list: ['It only sees <b>straight lines</b>. A perfect U has an r near 0', 'One far-off point can <b>make or break it</b>', 'Percents that add to 100 are <b>forced</b> to go against each other. If silica goes up, something else must go down'] },
				{ text: 'That last one matters for rock chemistry. Use ratios, or logs of ratios.' },
			], check: { ask: 'r = 0.5 between depth and grade. How much of the change in grade does depth explain?', choices: [['A quarter', true, '0.5² = 0.25.'], ['Half', false, 'Square it first.'], ['All of it', false, 'That would be r = 1.']] }, practice: ['r'], tool: 'line' },
			{ id: 'line', title: 'A line through the points', about: 'Regression, and what a line can’t do', parts: [
				{ text: 'The usual line makes the <b>squares of the misses</b> as small as they can be. It gives a slope, how much y goes up for each 1 of x, and a starting point.' },
				{ explore: 'pull', start: { odd: 13 } },
				{ list: ['<b>Look at what’s left over.</b> It should look like nothing. A curve or a funnel means the line is wrong', '<b>Don’t go past your points.</b> A line fitted to 300 m knows nothing about 900', '<b>The line’s band isn’t for single samples.</b> Those scatter much wider. The tool gives both', '<b>It goes one way.</b> The line for y from x isn’t the line for x from y'] },
				{ text: 'Squares give far-off points a big say. If one point is running the show, say so, and show the line without it.' },
			], check: { ask: 'Assays rise steadily to 200 m, where drilling stopped. The line says 9 g/t at 600 m. Do you believe it?', choices: [['No. There’s nothing down there to go on', true, 'It’s a reason to drill, not a grade.'], ['Yes, the fit is good', false, 'Good where there were points.'], ['Yes, if r is over 0.9', false, 'r only speaks for where you’ve been.']] }, practice: ['fit'], tool: 'line' },
			{ id: 'cause', title: 'Does it cause it?', about: 'Hidden causes, mixed groups and good luck', parts: [
				{ text: 'If A and B move together, there are four ways it can happen: A causes B, B causes A, <b>something else causes both</b>, or it’s chance.' },
				{ explore: 'hidden', start: { split: 'all' } },
				{ text: 'That flip is <b>Simpson’s paradox</b>. Splitting by what matters can turn the answer around.' },
				{ text: 'Another trap: <b>regression to the mean</b>. The best result is partly luck, so what follows it is usually worse. It explains disappointing twin holes, second albums, and why shouting at a pilot after a bad landing “works”.' },
				{ text: 'The cleanest proof is to <b>decide by chance</b> who gets what. On a mountain you can’t, so build a case: it comes first, more does more, and there’s a way it could work.' },
			], check: { ask: 'Towns with more fire trucks have more fires. Should we get rid of the trucks?', choices: [['No. Bigger towns have more of both', true, 'Size is behind both.'], ['Yes, the data is clear', false, 'It’s clear that they go together. Not why.'], ['Yes, if r is high', false, 'A strong link can still have a hidden cause.']] }, practice: ['cause'], tool: 'line' },
		] },
		{ title: 'Putting it to work', lessons: [
			{ id: 'after', title: 'Changing your mind', about: 'What a positive test is worth', parts: [
				{ text: 'You start with a rough chance. Evidence comes in, and you <b>move it</b>, by the right amount. That’s <b>Bayes’ rule</b>, and the easy way to do it is to count a crowd.' },
				{ explore: 'after', start: { have: 2, alarms: 10 } },
				{ text: 'When a thing is <b>rare, most alarms are false</b>, even with a good test. It’s why one positive for something rare gets checked again.' },
				{ text: 'Exploration is just like this. Say 1 target in 100 has ore, and your survey lights up 9 in 10 real ones and 1 in 10 of the others. A bright target now has about <b>an 8% chance</b>. That’s 8 times better, and still a long shot.' },
				{ text: 'A second, <b>different</b> check multiplies it again. The same check twice doesn’t, if it fails the same way.' },
			], check: { ask: 'A test is right 99% of the time. 1 person in 10,000 has the thing. You test positive. What’s likely?', choices: [['It’s a false alarm', true, 'About 100 false alarms for each real one.'], ['You’re 99% likely to have it', false, 'That mixes up two questions. Count 10,000 people.'], ['It’s 50/50', false, 'It’s about 1%.']] }, practice: ['bayes'], tool: 'after' },
			{ id: 'assays', title: 'Can you trust the assays?', about: 'Blanks, standards, duplicates and nuggets', parts: [
				{ text: 'Before you do sums on assays, find out what the assays are worth. Three checks go in with the samples, and the lab isn’t told which:' },
				{ list: ['<b>Blanks:</b> no gold. Is anything carried over from the sample before?', '<b>Standards:</b> a known grade. Is the lab reading high or low? That’s <b>bias</b>', '<b>Duplicates:</b> the same thing twice. How much do they differ? That’s <b>scatter</b>'] },
				{ text: 'For duplicates, people use <b>HARD</b>: half the gap ÷ the average. For pulps, 90% of pairs under 10% is a usual target. Coarse duplicates do worse.' },
				{ heading: 'The nugget effect' },
				{ text: 'When gold comes in lumps, two halves of one core can be 2 and 11 g/t with <b>nobody at fault</b>.' },
				{ explore: 'nugget', start: { size: 4 } },
				{ text: 'Notice that the usual result is <b>too low</b>, with a rare one far too high. <b>Bigger samples and finer crushing help. More decimals don’t.</b>' },
			], check: { ask: 'Your standards are perfect, but duplicates are all over the place. What’s the trouble?', choices: [['The samples, not the lab', true, 'Likely coarse gold. Use bigger samples, or screen for metallics.'], ['The lab is biased', false, 'The standards say it isn’t.'], ['Nothing', false, 'It means single assays can’t be trusted.']] }, practice: ['assays'], tool: 'pairs' },
			{ id: 'claims', title: 'Reading a claim', about: 'Six questions for anything with a number in it', parts: [
				{ list: ['<b>Compared to what?</b> “Up 50%” from 2 is 3', '<b>Out of how many?</b> 3 of 4 isn’t 300 of 400', '<b>Who’s missing?</b> The holes that weren’t mentioned, and the people who didn’t answer', '<b>How sure?</b> No interval, no trust', '<b>How many things were tried?</b> You’re being shown the one that worked', '<b>Who’s telling me, and what do they want?</b>'] },
				{ text: 'Watch for <b>“up to”</b>, <b>“as much as”</b>, a chart with its bottom cut off, and an average with no median.' },
				{ text: 'And hold your own work to it. The easiest person to fool is yourself. <b>Decide what would change your mind before you look.</b>' },
			], check: { ask: '“Twice as likely!” What’s the first thing to ask?', choices: [['Twice what?', true, 'Twice almost nothing is almost nothing.'], ['Is it on sale?', false, 'They’ll be sure to tell you.'], ['What’s the p-value?', false, 'Good, but even a sure thing can be tiny.']] }, practice: ['claims'], tool: 'after' },
		] },
	];
	const LIST = PARTS.flatMap(({ lessons }) => lessons);
	return { PARTS, LIST, find: id => LIST.find(lesson => lesson.id === id) };
})();
