// The lessons, in order. Nothing here touches the page.
//   id, title, about     about is the line under its name in the list
//   parts                what's in it, top to bottom: { text }, { heading }, { list } or
//                        { explore, start }: something to play with, from explorers.js
//   check                a question at the end: ask, and choices as [text, isRight, why]
//   practice, tool       the kinds of problem, and the tool, that go with it
const Lessons = (function () {
	// The line about settings and scikit-learn at the end of each algorithm's lesson, from facts.js
	const card = id => { const { settings, scale, library } = Facts.algorithm(id); return { list: [`<b>What to set:</b> ${settings.charAt(0).toLowerCase()}${settings.slice(1)}`, `<b>Scale the columns first?</b> ${scale ? 'Yes' : 'No need'}`, `<b>In Python:</b> ${library}`] }; };
	const PARTS = [
		{ title: 'Foundations', lessons: [
			{ id: 'start', title: 'What machine learning is', about: 'Rules worked out from examples', parts: [
				{ text: 'You can tell shale from limestone in core at a glance. Now write down the rule, so that a computer can do it from logs alone. It’s hard: every cut-off you pick has exceptions.' },
				{ explore: 'rules', start: { what: 'machine' } },
				{ text: '<b>Machine learning</b> is having a computer work out the rule from examples. The thing it makes is called a <b>model</b>, and the recipe for making it is an <b>algorithm</b>. This guide goes through the main algorithms, one at a time.' },
				{ list: ['A <b>feature</b> is something it’s told about each sample: one column of your table', 'A <b>label</b> is the answer that goes with it', '<b>Training</b> is working out the rule, and <b>prediction</b> is using it on something new'] },
				{ text: 'The models here are real, and they learn on your phone as you move the sliders. Their data’s made up, so that we know the right answers.' },
			], check: { ask: 'Which of these calls for machine learning?', choices: [['Telling rock types apart in core photos', true, 'You can do it by eye, but you can’t write down how.'], ['Turning feet into metres', false, 'There’s an exact rule. Use it.'], ['Adding up a drilling invoice', false, 'That’s arithmetic.'], ['Looking up a hole’s collar', false, 'That’s a database.']] }, practice: ['glossary', 'kinds'], tool: 'terms' },
			{ id: 'kinds', title: 'Ways of learning', about: 'With answers, without them, and in between', parts: [
				{ text: 'Algorithms are sorted first by <b>what you can give them</b>. If you have answers, it’s supervised. If you don’t, it’s unsupervised. There are a few in between.' },
				{ explore: 'set_kinds', start: { which: 'Supervised' } },
				{ text: 'Most working models in geology are supervised, and <b>labels are nearly always the bottleneck</b>. Someone had to log that core.' },
			], check: { ask: 'You have 2,000 rock analyses, and no rock names. What can you do?', choices: [['Look for groups, then say what each one is', true, 'That’s unsupervised learning.'], ['Teach a random forest to name them', false, 'It has no names to learn from.'], ['Nothing, without labels', false, 'There’s structure in there to find.'], ['Reinforcement learning', false, 'That needs something to try, and a score.']] }, practice: ['kinds', 'glossary'], tool: 'choose' },
			{ id: 'tasks', title: 'Framing the question', about: 'Which kind, how much, or what’s odd?', parts: [
				{ text: 'The same data can answer different questions, and each needs its own kind of algorithm and its own kind of score.' },
				{ explore: 'set_tasks', start: { which: 'Which kind?' } },
				{ list: ['<b>Say who will act on it.</b> “Pick which 40 m of each hole to sample” beats “understand the alteration”', '<b>Say what a mistake costs.</b> Missing ore is worse than sampling waste', '<b>Check it’s known when you need it.</b> A model that needs lab results can’t tell you what to send to the lab'] },
			], check: { ask: 'You want to predict uranium grade from a gamma probe. What kind of question is it?', choices: [['Regression, since the answer’s a number', true, 'You’d score it in the same units as the grade.'], ['Classification', false, 'It would be if you only asked “ore or waste?”.'], ['Clustering', false, 'You have a right answer to aim for.'], ['Anomaly detection', false, 'You aren’t asking what’s strange.']] }, practice: ['kinds', 'errors'], tool: 'choose' },
			{ id: 'work', title: 'The work, start to finish', about: 'Where the time really goes', parts: [
				{ explore: 'work', start: { what: 'ask' } },
				{ text: 'The algorithm’s one step of eight. <b>Most of the time goes into gathering and cleaning,</b> and that’s where most of the gain is too.' },
				{ text: 'Steps 4 and 5 are the ones people skip. Skip the first, and you can’t trust your score. Skip the second, and you won’t know whether the score’s any good.' },
			], check: { ask: 'When should you set aside your test data?', choices: [['Before cleaning, filling blanks or choosing columns', true, 'Anything you do after seeing it leaks a little.'], ['After choosing the best model', false, 'Then you’ve already used it to choose.'], ['Only if you have a lot', false, 'With little data it matters more.'], ['At the end', false, 'By then the model’s seen it.']] }, practice: ['testing', 'kinds'], tool: 'critic' },
			{ id: 'descent', title: 'How a model learns', about: 'Loss, and rolling downhill', parts: [
				{ text: 'To learn, it needs one number that says <b>how wrong it is</b>. That’s the <b>loss</b>. For numbers, it’s often the average squared miss. For kinds, it’s a penalty that grows fast when the model’s sure and wrong.' },
				{ text: 'Then it changes its weights to bring the loss down. Think of a hillside in fog: feel which way is down, and take a step. That’s <b>gradient descent</b>.' },
				{ explore: 'downhill', start: { rate: 0.15, start: 2 } },
				{ text: 'The size of the step is the <b>learning rate</b>. It’s the most important setting in a neural network. Real models do this with thousands or billions of weights at once, on a hillside nobody can draw.' },
				{ text: 'Not every algorithm works this way. Linear regression can jump straight to the bottom, and trees don’t have a hillside at all.' },
			], check: { ask: 'A network’s loss jumps around wildly, and then goes to infinity. What do you try first?', choices: [['A smaller learning rate', true, 'It’s stepping over the valley.'], ['A bigger learning rate', false, 'That would make it worse.'], ['More layers', false, 'The steps are the trouble.'], ['A different test set', false, 'It’s going wrong while it’s learning.']] }, practice: ['step', 'nets'], tool: 'terms' },
			{ id: 'bias', title: 'Bias and variance', about: 'Too stiff, or too loose', parts: [
				{ text: 'Porosity drops with depth, and the points wobble. How much should a curve be allowed to bend?' },
				{ explore: 'fitting', start: { at: 1 } },
				{ list: ['<b>Bias:</b> too simple, so it’s wrong the same way every time. Also called <b>underfitting</b>', '<b>Variance:</b> too loose, so it chases every wobble, and another batch of samples would give a different answer. Also called <b>overfitting</b>'] },
				{ text: 'Every algorithm has a dial for this: the depth of a tree, the number of neighbours, the strength of a penalty. <b>Its score on its own examples always favours the loose end.</b> Only new data can tell you where to stop.' },
			], check: { ask: 'A model misses by 2.0 on its own examples, and by 2.1 on new ones. Something simple misses by 1.2. What’s wrong?', choices: [['It’s underfitting', true, 'It’s poor on both, so it’s too stiff for the job.'], ['It’s overfitting', false, 'Then it would do well on its own examples.'], ['Nothing', false, 'Something simpler beats it.'], ['The test’s leaking', false, 'A leak would make the score too good.']] }, practice: ['fit', 'testing'], tool: 'compare' },
		] },
		{ title: 'Linear models', lessons: [
			{ id: 'linear', title: 'Linear regression', about: 'A line through points, in any number of columns', parts: [
				{ text: 'The oldest one, and still among the most useful. <b>Prediction = a starting value + weight × column, for each column.</b> The best weights are those that make the squared misses add up to the least.' },
				{ explore: 'slant', start: { tilt: -2, base: 28 } },
				{ list: ['You can <b>read</b> it: “each extra km costs 4% porosity”', 'With several columns, a weight means “with the others held still”', 'Squaring means that <b>one wild value counts for a lot</b>. Plot before you fit', 'For a bend, give it more columns: depth, and depth squared'] },
				card('linear'),
				{ text: 'The <a href="/guides/statistics/">Statistics Guide</a> has more on lines, and on whether a slope’s real.' },
			], check: { ask: 'A model says density = 2.71 − 0.017 × porosity (%). What’s the density at 10% porosity?', choices: [['2.54', true, '2.71 − 0.17.'], ['2.69', false, 'You took off 0.017 once. Multiply it by 10.'], ['1.01', false, 'You took off 1.7. Check the decimal.'], ['2.88', false, 'The weight’s negative, so it goes down.']] }, practice: ['line', 'linears'], tool: 'train' },
			{ id: 'penalty', title: 'Ridge and lasso', about: 'Keeping weights small', parts: [
				{ text: 'With many columns, some of them near copies, ordinary regression gives big weights that fight each other. The fix is to add a <b>penalty for big weights</b> to the loss.' },
				{ explore: 'penalty', start: { kind: 'lasso', at: 3 } },
				{ list: ['<b>Ridge</b> shrinks them all, and shares credit between twins. Use it when most columns matter a little', '<b>Lasso</b> takes the weak ones out. Use it when you think only a few matter, or when you want a short list', '<b>Elastic net</b> is some of each'] },
				{ text: 'This idea is called <b>regularization</b>, and it turns up everywhere: in logistic regression, support vector machines, boosting and networks. It gives up a little fit to get a lot of steadiness.' },
				card('ridge'),
			], check: { ask: 'You have 60 elements, and suspect that about 5 matter. Which suits?', choices: [['Lasso', true, 'It takes the rest out, and leaves a list you can check.'], ['Ridge', false, 'It keeps all 60, only smaller.'], ['Plain linear regression', false, 'With that many overlapping columns, its weights would be wild.'], ['Neither, use fewer samples', false, 'More samples help. Fewer never do.']] }, practice: ['linears', 'fit'], tool: 'train' },
			{ id: 'logistic', title: 'Logistic regression', about: 'The line to beat, for kinds', parts: [
				{ text: 'To predict a kind, add up weighted columns as before, then <b>squash</b> the sum so it lands between 0 and 1.' },
				{ explore: 'squash', start: { sum: 1 } },
				{ explore: 'try_logistic', start: { pattern: 'line' } },
				{ text: 'It’s fast, it’s readable, and its chances can usually be taken at face value. Its weakness is plain in the picture: the edge is <b>always straight</b>. If two columns matter only together, multiply them into a new column first.' },
				card('logistic'),
				{ text: '<b>Run this one before anything fancier.</b> If a forest can’t clearly beat it, use this.' },
			], check: { ask: 'Logistic regression does no better than a coin toss, and a forest gets 93%. What does that tell you?', choices: [['The edge between the kinds isn’t straight', true, 'The columns do hold the answer, only not in a simple sum.'], ['The forest’s cheating', false, 'It might be, but this is a common and honest result.'], ['The columns are useless', false, 'Then the forest would fail too.'], ['You need more kinds', false, 'It doesn’t say that.']] }, practice: ['linears', 'odds'], tool: 'compare' },
			{ id: 'discriminant', title: 'Linear discriminant analysis', about: 'Which cloud is it nearest?', parts: [
				{ text: 'Picture each kind of rock as a cloud of points. This fits a <b>bell-shaped cloud</b> to each, all with the same shape, then asks which cloud a new sample most likely fell from.' },
				{ explore: 'try_discriminant', start: { pattern: 'muddle' } },
				{ list: ['It handles <b>several kinds at once</b>, with no extra work', 'It works with <b>few samples</b>, since there’s little to learn', 'It also gives you the <b>best flat picture</b> for telling the kinds apart. Geochemists have used those for decades to separate tectonic settings', '<b>Quadratic</b> discriminant analysis lets each cloud have its own shape, so its edges curve'] },
				card('discriminant'),
				{ text: 'For whole-rock data, take log-ratios first. Percentages that add up to 100 don’t make bell-shaped clouds.' },
			], check: { ask: 'Two rock types have the same average chemistry, but one varies far more. Can linear discriminant analysis separate them?', choices: [['No, it goes by the middles', true, 'Try the quadratic kind, naive Bayes or a forest.'], ['Yes, it uses the spread', false, 'It assumes that the spreads are the same.'], ['Yes, if there are enough samples', false, 'More samples won’t move the middles apart.'], ['Only with one column', false, 'It’s the same with any number.']] }, practice: ['linears', 'which'], tool: 'compare' },
			{ id: 'bayes', title: 'Naive Bayes', about: 'One column at a time', parts: [
				{ text: 'Start with how common each kind is. Then go through the columns: <b>how usual is this value for shale, and for sandstone?</b> Multiply as you go, and see who’s ahead at the end.' },
				{ explore: 'try_bayes', start: { pattern: 'ring' } },
				{ text: 'It’s <b>naive</b> because it treats every column as separate news. In rock, iron and titanium rise together, so the same news gets counted twice. The winner’s often still right, but <b>its chances come out too sure</b>.' },
				{ list: ['Very fast, and it learns from very few samples', 'Good for sorting short text, such as rock descriptions, by which words are in them', 'A blank’s easy: leave that column out of the multiplying'] },
				card('bayes'),
				{ text: 'Weights of evidence, in prospectivity mapping, is the same idea with yes-or-no maps.' },
			], check: { ask: 'You give naive Bayes the same gamma log twice, by accident. What happens?', choices: [['It counts gamma twice, and gets too sure', true, 'It thinks they’re separate pieces of evidence.'], ['Nothing', false, 'It would be nothing for a tree.'], ['It ignores the second', false, 'It has no way to know it’s a copy.'], ['It can’t run', false, 'It’ll run, and be overconfident.']] }, practice: ['multiply', 'linears'], tool: 'compare' },
		] },
		{ title: 'Neighbours and kernels', lessons: [
			{ id: 'neighbours', title: 'k-nearest neighbours', about: 'Ask the most similar examples', parts: [
				{ text: 'There’s no training. Keep every example. For something new, find the <b>k examples most like it</b>, and take a vote. For a number, take their average.' },
				{ explore: 'try_neighbours', start: { pattern: 'moons', count: 1 } },
				{ list: ['<b>Small k</b> follows every wiggle, and <b>big k</b> smooths them away', 'It can <b>show you the core</b> it’s going by: “it looks like these five”. Few algorithms can', 'It gets slower with every example you add', 'It’s lost with many columns. In 50 of them, everything’s about equally far from everything'] },
				card('neighbours'),
			], check: { ask: 'With k = 1, it’s 100% right about its own examples. What does that show?', choices: [['Nothing. Each is its own nearest neighbour', true, 'Test it on examples it doesn’t hold.'], ['It’s a perfect model', false, 'It’s only looking itself up.'], ['k should always be 1', false, 'That’s usually too jumpy.'], ['The data’s clean', false, 'Even random labels would give 100%.']] }, practice: ['vote', 'which'], tool: 'compare' },
			{ id: 'distance', title: 'Distance and scaling', about: 'What does “alike” mean?', parts: [
				{ text: 'Neighbours, support vector machines, k-means and most of the methods for finding groups rest on one question: <b>how far apart are two samples?</b> The answer depends on how you measure.' },
				{ explore: 'set_distances', start: { which: 'Straight line' } },
				{ text: 'Silica runs from 45 to 75, and gold from 0.001 to 5. With raw numbers, gold hardly exists. So <b>standardize</b>: take off the average, and divide by the standard deviation. For long tails, take logs first.' },
				{ list: ['<b>Need it:</b> neighbours, support vectors, Gaussian processes, networks, k-means, components, and anything with a penalty', '<b>Don’t:</b> trees, forests and boosting. They only ask if a number’s above a line'] },
			], check: { ask: 'You turn magnetics from nT into µT, and your random forest is taught again. What changes?', choices: [['Nothing that matters', true, 'It splits at the same places, only written in other units.'], ['Magnetics count for less', false, 'That would be true for neighbours.'], ['It overfits', false, 'Units don’t affect that.'], ['It can’t run', false, 'Any numbers will do.']] }, practice: ['prepare', 'vote'], tool: 'train' },
			{ id: 'vectors', title: 'Support vector machines', about: 'The widest gap', parts: [
				{ text: 'Many lines would split two groups. A <b>support vector machine</b> takes the one with the <b>widest gap</b> on both sides, since a new sample that’s slightly off will still land on the right side.' },
				{ explore: 'widest', start: { pattern: 'line', at: 1 } },
				{ text: 'Only the examples along the gap matter. They’re the <b>support vectors</b>, and they hold it up like props. Everything else could be thrown away.' },
				{ text: 'Real groups overlap, so some examples have to be let inside, or onto the wrong side. <b>C</b> is what each of those costs. A low C gives a wide, calm gap. A high C fights for every example.' },
				card('vectors'),
			], check: { ask: 'You take away half of the examples, all of them far from the edge. What happens to a support vector machine?', choices: [['Nothing. The edge stays put', true, 'It rests only on the ones near the gap.'], ['The edge moves toward where they were', false, 'That would happen with discriminant analysis.'], ['It gets half as good', false, 'Those examples weren’t doing anything.'], ['It has to be given a new C', false, 'The same one still works.']] }, practice: ['margins', 'which'], tool: 'compare' },
			{ id: 'kernels', title: 'Kernels', about: 'How a straight-line method draws curves', parts: [
				{ text: 'Put a ring of points on a flat table, with others in the middle. No straight cut will separate them. Now <b>lift the middle up</b> like a hill, and one flat cut does it. That’s the trick: add a dimension, cut straight, and look down from above.' },
				{ explore: 'kernels', start: { pattern: 'ring', kernel: 'radial' } },
				{ text: 'The clever part is that it never works out where the points went. All it needs is <b>how alike each pair is</b>, and a <b>kernel</b> gives that directly.' },
				{ list: ['<b>Linear:</b> no lift. It’s best with a great many columns, as in text', '<b>Radial:</b> each example’s influence fades with distance. The usual choice', '<b>Polynomial:</b> bends of a set order. Less used'] },
				{ text: 'Kernels aren’t only for this. Gaussian processes use them too, and so does kriging, where it’s called a <b>variogram</b>.' },
			], check: { ask: 'What does a kernel measure?', choices: [['How alike two samples are', true, 'Everything else follows from that.'], ['How deep a tree goes', false, 'It has nothing to do with trees.'], ['How sure the model is', false, 'That’s its score.'], ['How many columns there are', false, 'It can work with any number.']] }, practice: ['margins', 'linears'], tool: 'compare' },
			{ id: 'tuning_vectors', title: 'Setting C and gamma', about: 'Two dials that depend on each other', parts: [
				{ text: 'With a radial kernel there are two dials. <b>C</b> is what a mistake costs. <b>Gamma</b> is how quickly influence fades: high gamma means that each example speaks only for the ground right around it.' },
				{ explore: 'reach', start: { reach: '0.5', cost: '1' } },
				{ list: ['<b>High gamma:</b> islands around each example. It’s memorized them', '<b>Low gamma:</b> hardly bends. It’s nearly a straight line', 'A lower gamma often wants a higher C, so <b>try them in pairs</b>', 'Go in big steps, ten times each, then fine-tune around the best'] },
				{ text: 'scikit-learn’s own starting values (C = 1, and a gamma worked out from your columns) are sensible, once you’ve scaled. Without scaling, no setting will save it.' },
			], check: { ask: 'It gets 100% on its own examples, and 55% on new ones. Which way do you turn the dials?', choices: [['Lower gamma, and perhaps lower C', true, 'It’s memorizing, so give each example a longer, gentler reach.'], ['Higher gamma', false, 'That makes even smaller islands.'], ['Higher C', false, 'That fights harder for every example.'], ['Leave them', false, '55% is close to a coin toss.']] }, practice: ['margins', 'fit'], tool: 'compare' },
			{ id: 'gaussian', title: 'Gaussian processes', about: 'Kriging, by another name', parts: [
				{ text: 'Say only this: <b>places near each other are alike</b>, and likeness fades with distance. From that, and a handful of holes, you can work out the most likely grade everywhere, and <b>how unsure you should be</b>.' },
				{ explore: 'unsure', start: { reach: 0.8, noise: 0.3 } },
				{ text: 'Danie Krige did this for gold in South Africa in the 1950s, and Georges Matheron made it into kriging. Decades later, machine learning took up the same mathematics. The variogram’s range is the reach, its sill is how much things vary, and its nugget is the noise.' },
				{ list: ['It’s at its best with <b>tens to a few thousand</b> examples', 'It works with any columns, and not only with places', 'Because it knows where it’s unsure, it can <b>choose the next hole</b>: go where it’s promising or uncertain'] },
				card('gaussian'),
				{ text: 'The <a href="/guides/resource-estimation/">Resource Estimation Guide</a> has kriging in full.' },
			], check: { ask: 'Where’s a Gaussian process least sure?', choices: [['Far from any example', true, 'It has only its starting assumption to go by.'], ['Right at an example', false, 'It’s surest there.'], ['Where values are high', false, 'It goes by distance, not by value.'], ['It’s the same everywhere', false, 'Changing with distance is its best feature.']] }, practice: ['which', 'margins'], tool: 'choose' },
		] },
		{ title: 'Trees and ensembles', lessons: [
			{ id: 'tree', title: 'Decision trees', about: 'One question after another', parts: [
				{ text: 'Is the gamma over 75? Then is the resistivity under 10? A tree’s a flow chart that the computer works out for itself, and <b>anyone can follow it</b>.' },
				{ explore: 'try_tree', start: { pattern: 'corners', deep: 2 } },
				{ list: ['It finds <b>combinations</b> by itself: this matters, but only when that’s high', 'It takes numbers in any units, and yes-or-no columns, just as they are', 'For a number, each leaf gives the average of its examples, so its answers go in <b>steps</b>', 'It’s <b>jumpy</b>. Take away a few examples, and the first question can change, and everything below it'] },
				card('tree'),
				{ text: 'By itself, a tree’s a good way to explain something. For accuracy, use many: that’s the next few lessons.' },
			], check: { ask: 'The edge between two rock types runs at a slant across two columns. What does a tree do?', choices: [['Builds it from many small steps', true, 'Each question’s about one column. A ratio of the two would make it one question.'], ['Draws the slant in one question', false, 'It can’t mix two columns in one question.'], ['Gives up', false, 'It gets close, with enough steps.'], ['Turns the columns', false, 'You can do that, but it won’t.']] }, practice: ['trees', 'gini'], tool: 'compare' },
			{ id: 'purity', title: 'Choosing the question', about: 'Gini impurity and entropy', parts: [
				{ text: 'At each step, the tree tries every column and every cut-off. It needs a way to say which question sorts best. So it measures <b>how mixed</b> each side is.' },
				{ explore: 'purity', start: { left: 16, right: 3 } },
				{ list: ['<b>Gini impurity:</b> pick two samples at random from the group. It’s the chance that they differ in kind. Pure is 0, and half and half is 0.5', '<b>Entropy:</b> the same idea, in bits. Pure is 0, and half and half is 1', 'For numbers, it uses the <b>spread</b> on each side'] },
				{ text: 'The two nearly always choose the same question. Then it does the same again inside each side. It never looks ahead, so it can miss a pair of questions that only work together.' },
				{ text: '<b>Stop it early</b> (a limit on depth, or a least number of examples in a leaf), or grow it fully and cut back the branches that don’t help on new data. That’s <b>pruning</b>.' },
			], check: { ask: 'A group has 10 shale and 0 limestone. What’s its Gini impurity?', choices: [['0', true, 'Any two you pick are the same.'], ['1', false, 'Gini’s never as high as 1.'], ['0.5', false, 'That’s for half and half.'], ['10', false, 'It’s a chance, so it’s between 0 and 1.']] }, practice: ['gini', 'trees'], tool: 'split' },
			{ id: 'bagging', title: 'Bagging', about: 'Average out the jumpiness', parts: [
				{ text: 'If one tree’s jumpy, <b>grow many and average them</b>. But the same examples give the same tree. So give each its own random draw: as many as you have, picked with repeats. That’s a <b>bootstrap</b>, and bagging is short for bootstrap aggregating.' },
				{ explore: 'try_bagging', start: { pattern: 'moons', count: 1 } },
				{ text: 'It works because the trees’ mistakes are different, and partly cancel. It <b>cuts variance and leaves bias alone</b>: averaging stiff models gives you a stiff model.' },
				card('bagging'),
			], check: { ask: 'Would bagging help linear regression much?', choices: [['No, it’s already steady', true, 'Each copy would come out nearly the same.'], ['Yes, more than it helps trees', false, 'Trees gain the most, because they’re the jumpiest.'], ['Yes, it lets the line bend', false, 'The average of straight lines is a straight line.'], ['It can’t be done', false, 'It can. It just isn’t worth it.']] }, practice: ['ensembles', 'trees'], tool: 'compare' },
			{ id: 'forest', title: 'Random forests', about: 'Trees that can’t all ask the same thing', parts: [
				{ text: 'Bagged trees are still too alike: if gamma’s the best column, every tree starts with it. So at each question, let a tree look at <b>only a few columns, picked at random</b>. Now they really differ, and averaging does much more.' },
				{ explore: 'try_forest', start: { pattern: 'moons', count: 41, deep: 9 } },
				{ list: ['It’s the usual <b>first real model</b> for a table. The settings it starts with are nearly always fine', 'More trees never make it overfit. They only take longer, and past a few hundred there’s little to gain', 'The setting that matters most is <b>how many columns</b> each question sees. The usual choice is the square root of how many there are', 'It <b>can’t extrapolate</b>. Its highest answer is an average of what it’s seen'] },
				card('forest'),
				{ text: 'In 2014, one big comparison ran 179 kinds of classifier on 121 sets of data. Random forests came out on top overall, with support vector machines close behind.' },
			], check: { ask: 'You go from 500 trees to 5,000. What do you expect?', choices: [['About the same score, ten times slower', true, 'By 500 it’s already settled.'], ['Overfitting', false, 'More trees don’t cause that in a forest. In boosting, they can.'], ['A much better score', false, 'The gain’s in the first hundred or so.'], ['A worse score', false, 'It only gets steadier.']] }, practice: ['ensembles', 'which'], tool: 'train' },
			{ id: 'bag_score', title: 'Out-of-bag testing', about: 'A free test, with a catch', parts: [
				{ text: 'A bootstrap draw leaves out about <b>37%</b> of the examples. So for each example, more than a third of the trees have never seen it. Let only those vote, and you have a test without holding anything back.' },
				{ explore: 'try_forest', start: { pattern: 'muddle', count: 81, deep: 5 } },
				{ text: 'It’s handy for tuning, and it’s honest when the rows are separate things.' },
				{ text: '<b>The catch is geology’s usual one.</b> If your rows are metres in a hole, the metre above and below are in the lessons. The example wasn’t seen, but its twin was. So the out-of-bag score is too kind, and you still need to hold out whole holes.' },
			], check: { ask: 'Your forest’s out-of-bag score is 96%, and on a new hole it gets 78%. Why?', choices: [['Metres from the same beds were in the lessons', true, 'Out-of-bag leaves out rows, and not whole holes.'], ['Out-of-bag scores are always wrong', false, 'They’re fine when rows are separate.'], ['It needs more trees', false, 'That won’t close the gap.'], ['The new hole’s bad', false, 'It might be odd, but this gap’s the usual one.']] }, practice: ['ensembles', 'testing'], tool: 'train' },
			{ id: 'scattered', title: 'Extremely randomized trees', about: 'Random cuts as well', parts: [
				{ text: 'Go one step further: don’t even look for the best cut-off. <b>Draw one at random</b> for each column on offer, and keep the best of those few. Every tree’s worse, but they differ even more.' },
				{ explore: 'try_scattered', start: { pattern: 'ring', count: 41 } },
				{ text: 'It’s often as good as a forest, faster to teach, and smoother. If many of your columns are useless, though, random cuts waste themselves on those.' },
				card('scattered'),
			], check: { ask: 'Why would making each tree worse make the group better?', choices: [['Their mistakes are less alike, so more of them cancel', true, 'A crowd’s only useful if they don’t all make the same mistake.'], ['It wouldn’t', false, 'It often does, up to a point.'], ['Worse trees are deeper', false, 'Depth isn’t why.'], ['They use fewer examples', false, 'By default these see all of them.']] }, practice: ['ensembles', 'which'], tool: 'compare' },
			{ id: 'adaboost', title: 'AdaBoost', about: 'Listen harder to what you got wrong', parts: [
				{ text: 'A forest’s trees work side by side. In <b>boosting</b>, they work in turn, each one making up for those before. AdaBoost was the first to do it well.' },
				{ list: ['Ask the best single question', 'Whatever it got wrong now <b>counts for more</b>', 'Ask the best question for that new weighting', 'Go on, and give the better questions a bigger say in the vote'] },
				{ explore: 'try_adaboost', start: { pattern: 'moons', count: 11 } },
				{ text: 'Each question’s hardly better than guessing. Together they’re strong. That surprised people in the 1990s, and it still seems like it shouldn’t work.' },
				{ text: 'Its weakness is <b>wrong labels</b>. A mislogged metre can’t be got right, so it’s given more and more attention.' },
				card('adaboost'),
			], check: { ask: 'About 10% of your core’s mislogged. Which is most likely to suffer?', choices: [['AdaBoost', true, 'It keeps going back to the ones it can’t get right.'], ['A random forest', false, 'Averaging washes out a good deal of that.'], ['Nearest neighbours with k = 15', false, 'A vote of 15 can outvote a wrong one.'], ['They all ignore it', false, 'None does entirely.']] }, practice: ['ensembles', 'say'], tool: 'compare' },
			{ id: 'boosted', title: 'Gradient boosting', about: 'Fit what’s left over', parts: [
				{ text: 'Start with the average. Work out <b>what’s left over</b> for each example. Fit a small tree to that, and add a bit of it. Work out what’s left again. Repeat a few hundred times.' },
				{ explore: 'try_boosted', start: { pattern: 'moons', count: 45, rate: '0.15' } },
				{ list: ['<b>Learning rate:</b> how much of each tree to add. Small is safer, and needs more trees', '<b>Number of trees:</b> unlike a forest, <b>too many overfits</b>. Watch a held-out set, and stop when it stops improving', '<b>Depth:</b> keep them small, at 3 to 8 questions deep'] },
				{ text: 'With care, this is usually <b>the most accurate choice for a table</b> of more than a thousand or so rows. It’s won most contests on tables for years, including both of the well-log ones.' },
				card('boosted'),
			], check: { ask: 'You halve the learning rate. What else should you change?', choices: [['Use more trees, about twice as many', true, 'Each one’s doing half as much.'], ['Use half as many trees', false, 'It would stop far too soon.'], ['Make the trees deeper', false, 'It isn’t the usual trade.'], ['Nothing', false, 'It would underfit.']] }, practice: ['ensembles', 'boosting'], tool: 'train' },
			{ id: 'libraries', title: 'XGBoost, LightGBM and CatBoost', about: 'The same idea, made fast', parts: [
				{ text: 'You’ll hear these names more than “gradient boosting”. They’re free programs that do it quickly, on millions of rows.' },
				{ explore: 'set_libraries', start: { which: 'XGBoost' } },
				{ text: 'On most tables, they come out <b>close to each other</b>. Pick the one that suits your data: CatBoost if you have many columns of names, LightGBM if it’s huge, and scikit-learn’s if you’d rather not install anything.' },
				{ text: 'They all take blanks. But a blank that means “not sampled” isn’t like one that means “below detection”, and none of them knows the difference. Say which is which, in a column of its own.' },
			], check: { ask: 'Your table has 40 columns of formation and rock names. Which is easiest to start with?', choices: [['CatBoost', true, 'It takes names as they are.'], ['A support vector machine', false, 'You’d have to turn every name into columns, and scale them.'], ['Linear regression', false, 'The same, and it only adds things up.'], ['k-means', false, 'It’s for groups with no labels, and averages of names mean nothing.']] }, practice: ['boosting', 'which'], tool: 'lookup' },
			{ id: 'together', title: 'Voting and stacking', about: 'Different models, one answer', parts: [
				{ text: 'A forest, a support vector machine and logistic regression make <b>different kinds</b> of mistake. Average their answers, and you often match the best without knowing which it is.' },
				{ explore: 'together', start: { pattern: 'moons' } },
				{ list: ['<b>Voting:</b> average the chances, or count votes', '<b>Stacking:</b> teach one more small model on their answers, so that it learns whom to trust, and when', 'Teach that last one on answers for <b>held-out</b> examples, or it’ll trust whichever memorized best'] },
				{ text: 'It usually buys a point or two. In a contest that’s worth it. In a job, ask if it’s worth explaining, running and looking after four models.' },
				card('stacking'),
			], check: { ask: 'Which three would make the best team?', choices: [['A forest, a support vector machine and logistic regression', true, 'They see the data in different ways.'], ['Three random forests', false, 'That’s just one bigger forest.'], ['One good model and two useless ones', false, 'The useless ones drag it down.'], ['Three copies of the best one', false, 'Copies agree on every mistake.']] }, practice: ['ensembles', 'boosting'], tool: 'compare' },
		] },
		{ title: 'Neural networks', lessons: [
			{ id: 'node', title: 'One neuron', about: 'A weighted sum, and a bend', parts: [
				{ text: 'Strip away the talk of brains, and a <b>neuron</b> is simple. Multiply each input by a weight, add them up with a constant, and pass the total through a bend.' },
				{ explore: 'node', start: { a: 1, b: -0.5 } },
				{ text: 'The bend’s called an <b>activation function</b>. Without it, stacking layers would gain nothing, because a sum of sums is just another sum.' },
				{ explore: 'set_bends', start: { which: 'ReLU' } },
			], check: { ask: 'What if every node had no bend at all?', choices: [['The whole network would be one linear model', true, 'However many layers it had.'], ['It would learn faster and better', false, 'It could only draw straight edges.'], ['It would overfit', false, 'It would be far too stiff for that.'], ['Nothing would change', false, 'The bends are what let it curve.']] }, practice: ['nets', 'weights'], tool: 'terms' },
			{ id: 'network', title: 'Networks of layers', about: 'Bends built from bends', parts: [
				{ text: 'Put a row of neurons side by side. Each draws its own straight edge. The next one adds those up, and straight edges <b>become corners and curves</b>. Add another row, and curves become more complicated shapes.' },
				{ explore: 'try_network', start: { pattern: 'ring', nodes: 5, turns: '1500' } },
				{ text: 'It learns by gradient descent. After each guess, the mistake’s passed <b>backwards</b> through the layers to see how much each weight added to it, and every weight’s nudged. That’s <b>backpropagation</b>.' },
				card('network'),
				{ text: '<b>On an ordinary table, a forest or boosting usually does as well or better,</b> with far less fuss. Networks come into their own on pictures, sound and language.' },
			], check: { ask: 'Why does a network start with random weights, and not zeros?', choices: [['From zeros, every node would learn the same thing', true, 'They need to start out different to end up different.'], ['Zeros can’t be stored', false, 'They can.'], ['Random is closer to the answer', false, 'It’s no closer. It’s only different for each node.'], ['It’s a habit', false, 'It wouldn’t work without it.']] }, practice: ['nets', 'weights'], tool: 'compare' },
			{ id: 'train_net', title: 'Teaching a network', about: 'Epochs, batches and dropout', parts: [
				{ list: ['A <b>batch</b> is a handful of examples, used for one step', 'An <b>epoch</b> is one trip through all of them. There may be dozens or hundreds', 'The <b>optimizer</b> decides how big a step each weight takes. <b>Adam</b> is the usual one'] },
				{ explore: 'layers', start: { wide: 16, deep: 2, columns: 8 } },
				{ text: 'With that many weights, it can memorize almost anything. So people hold it back:' },
				{ list: ['<b>Early stopping:</b> watch a held-out set, and stop when it gets worse', '<b>Dropout:</b> switch off random nodes at each step, so that it can’t lean on any one', '<b>Weight decay:</b> ridge’s penalty again', '<b>Augmentation:</b> turn, flip and brighten pictures, for more examples'] },
				{ text: 'Teach it five times with different random starts. If the scores differ by more than the thing you’re comparing, the comparison means nothing.' },
			], check: { ask: 'The training loss keeps falling, but the validation loss started rising at epoch 30. What do you do?', choices: [['Keep the weights from epoch 30', true, 'After that it was memorizing.'], ['Go to epoch 300', false, 'It would only get worse on new data.'], ['Add layers', false, 'It has too much freedom already.'], ['Drop the validation set', false, 'That’s hiding the bad news.']] }, practice: ['nets', 'fit'], tool: 'weights' },
			{ id: 'convolution', title: 'Convolutional networks', about: 'Networks that see', parts: [
				{ text: 'A photo of core has millions of numbers. A plain network would need a weight for each, and would have to learn a crack all over again in every corner. A <b>convolutional network</b> slides the <b>same small filter</b> over the whole picture instead.' },
				{ explore: 'filter', start: { what: 'edge' } },
				{ text: 'People designed those three. The network <b>learns its own</b>, dozens in each layer, and stacks them.' },
				{ explore: 'set_layers', start: { which: 'First layers' } },
				{ list: ['<b>Which kind?</b> One name for the whole picture', '<b>Where?</b> A box around each thing', '<b>Every pixel:</b> an outline of each grain. <b>U-Net</b> is the famous one, and it’s used for faults and salt in seismic'] },
				card('convolution'),
			], check: { ask: 'Why does sliding one filter over the whole picture help so much?', choices: [['It learns a crack once, and can find it anywhere', true, 'And it has far fewer weights to learn.'], ['It makes the picture bigger', false, 'The output’s usually a bit smaller.'], ['It adds colour', false, 'It works with whatever’s there.'], ['It means no labels are needed', false, 'It still needs them.']] }, practice: ['pictures', 'slide'], tool: 'weights' },
			{ id: 'reuse', title: 'Transfer learning', about: 'Start from someone else’s network', parts: [
				{ text: 'The first layers of any picture network learn edges and textures, and those are the same in photos of dogs and of diorite. So take one that’s been taught on millions of photos, and <b>teach only the end of it</b> on yours.' },
				{ explore: 'set_reuse', start: { which: 'Just the last layer' } },
				{ text: 'With this, <b>a few hundred labelled photos can be enough</b>. It’s how nearly all core photo and thin section models are made.' },
				{ text: 'Your pictures still have to be split by <b>hole or by slide</b>. Two photos of the same box belong on the same side.' },
			], check: { ask: 'You have 400 labelled thin section photos. How do you start?', choices: [['Take a taught network, and teach only its last layer', true, 'It already knows edges and textures.'], ['Design a network from nothing', false, '400 is far too few for that.'], ['Take 100,000 more photos', false, 'Try what you have first.'], ['Use linear regression on the pixels', false, 'It can’t tell where anything is.']] }, practice: ['pictures', 'nets'], tool: 'choose' },
			{ id: 'sequences', title: 'Sequences', about: 'When order matters', parts: [
				{ text: 'Logs, seismograms and production records come in order, and what came before matters. A metre of clean sand means one thing above a flooding surface, and another in a channel.' },
				{ list: ['<b>Give it neighbours:</b> add columns for the metre above and below, or a running average. With a forest, this alone often does the job', '<b>Recurrent networks</b> read one step at a time, and carry a memory. The <b>LSTM</b> can choose what to keep and what to forget', '<b>One-dimensional convolutions</b> slide a filter along the log. They’re simple, fast, and often the best of these', '<b>Transformers</b> look at the whole thing at once. That’s the next lesson'] },
				card('recurrent'),
				{ text: '<b>Predicting the future needs a test in time order.</b> Teach on the past and test on what came after. Shuffle a production record, and it’ll “predict” March from February and April.' },
			], check: { ask: 'You’re naming rock from logs with a forest. What’s the simplest way to use order?', choices: [['Add columns for the metres above and below', true, 'Cheap, and it often gives a good lift.'], ['Shuffle the metres', false, 'That throws the order away.'], ['Build a transformer', false, 'It’s far more work, and may be no better.'], ['Number the metres and use only that', false, 'Depth alone would only learn this one hole.']] }, practice: ['pictures', 'prepare'], tool: 'train' },
			{ id: 'attention', title: 'Attention and transformers', about: 'Every piece looks at every other', parts: [
				{ text: 'In “the hole missed the vein because it was too shallow”, what’s “it”? You know at once. <b>Attention</b> lets each word look at all the others, and decide how much each one matters to it.' },
				{ explore: 'attend', start: { what: 'hole' } },
				{ text: 'Each word asks a question, and every word offers an answer. How well they match becomes a share, and the word takes in the others in those shares. Do that many times over, in many layers, and you have a <b>transformer</b>. The paper behind it, from 2017, is called “Attention Is All You Need”.' },
				{ text: 'It isn’t only for text. Cut a picture into patches, or a seismogram into slices, and the same machine works on those.' },
				card('transformer'),
			], check: { ask: 'What does attention let a model do?', choices: [['Use the parts of the input that matter most to each piece', true, 'However far apart they are.'], ['Stay awake', false, 'It’s only a name.'], ['Read one word at a time, in order', false, 'That’s a recurrent network. This looks at everything at once.'], ['Work with no training', false, 'It takes an enormous amount.']] }, practice: ['words', 'nets'], tool: 'lookup' },
			{ id: 'language', title: 'Large language models', about: 'Predicting the next word, very well', parts: [
				{ text: 'Teach a huge transformer to predict <b>the next piece of text</b>, on a good part of everything ever written. To do that well, it has to pick up grammar, facts, and something of how arguments go. Then people rate its answers, and it learns to be useful.' },
				{ list: ['<b>Good for:</b> reading reports, pulling tables out, sorting descriptions into a few names, writing code, and first drafts', '<b>Weak at:</b> knowing what it doesn’t know. It can make up a reference as smoothly as it gives a real one. That’s a <b>hallucination</b>', '<b>Better when:</b> you give it the document and ask for the page, than when you ask it to remember'] },
				{ text: 'For geology, the great use is <b>old paper</b>. Saskatchewan’s assessment files hold decades of holes and assays in scanned reports. A model can turn them into tables in minutes. <b>You still check a sample against the page,</b> and every number that matters.' },
				{ text: 'It can also turn a rock description into a list of numbers, an <b>embedding</b>, where similar descriptions land close together. Those make good columns for a forest.' },
				{ text: 'Before you paste anything in, ask whose data it is, and where it goes.' },
			], check: { ask: 'A language model gives you a reference that would settle an argument. What next?', choices: [['Find it, and read the part that matters', true, 'It may not exist, or may say something else.'], ['Cite it', false, 'Made-up references look exactly like real ones.'], ['Ask it if it’s sure', false, 'It’ll often say yes.'], ['Never use one again', false, 'It’s useful, with checking.']] }, practice: ['words', 'jobs'], tool: 'critic' },
			{ id: 'generate', title: 'Autoencoders and generators', about: 'Squeezing, rebuilding and making things up', parts: [
				{ text: 'Make a network squeeze its input through a <b>narrow middle</b>, and rebuild it at the other end. It can’t pass everything through, so it learns what matters. That’s an <b>autoencoder</b>.' },
				{ list: ['The narrow middle is a <b>short summary</b>, like principal components that can bend', 'What it <b>rebuilds badly is odd</b>. Teach it on ordinary spectra, and strange ones stand out', 'It can take noise out of seismic, or fill in a missing trace'] },
				{ text: 'Go further, and you can make <b>new</b> pictures. The image makers you’ve seen use <b>diffusion</b>: they learn to take noise away a little at a time, then start from pure noise. Geologists have used generators to make many possible channel patterns that all fit the wells.' },
				{ text: '<b>What it makes isn’t data.</b> A cleaned-up seismic line may show a neat fault where there was only noise. Keep the original beside it.' },
				card('autoencoder'),
			], check: { ask: 'An autoencoder, taught on barren core, rebuilds one box very badly. What does that mean?', choices: [['That box is unlike what it was taught on', true, 'It could be ore. It could also be a wet box, or bad light.'], ['It’s ore', false, 'Odd isn’t the same as ore.'], ['The network’s broken', false, 'This is just what you want from it.'], ['The box is ordinary', false, 'Those are rebuilt well.']] }, practice: ['words', 'oddness'], tool: 'lookup' },
		] },
		{ title: 'Without labels', lessons: [
			{ id: 'kmeans', title: 'k-means', about: 'Move the centres until they settle', parts: [
				{ text: 'Put down <b>k centres</b>. Give each sample to the nearest one. Move each centre to the middle of its samples. Repeat until nothing changes. That’s all of it.' },
				{ explore: 'try_groups', start: { crowd: 'rounds', count: 3 } },
				{ list: ['<b>You choose how many.</b> Plot the share explained against k, and look for the bend after which it gains little. That’s the <b>elbow</b>', 'It wants <b>round groups of about the same size</b>, and will cut anything else into round pieces', 'Where it starts matters, so programs run it several times and keep the tightest'] },
				card('kmeans'),
				{ text: 'It always gives you groups, even in pure noise. <b>What they mean is your job:</b> rock types, alteration, or two labs.' },
			], check: { ask: 'k-means finds 5 groups in your soil data. What does that prove?', choices: [['That you asked for 5', true, 'Try other numbers, then look at where the groups are on the map.'], ['That there are 5 soil types', false, 'It would give you 6 if you’d asked.'], ['That the data has groups', false, 'It would cut up a smooth cloud, too.'], ['That it’s converged on the truth', false, 'It’s settled. That isn’t the same.']] }, practice: ['clusters', 'which'], tool: 'groups' },
			{ id: 'hierarchy', title: 'Hierarchical clustering', about: 'A family tree of samples', parts: [
				{ text: 'Join the two most alike samples. Then the next two, or a sample and a pair. Go on until everything’s one group. Draw it, and you get a <b>dendrogram</b>.' },
				{ explore: 'joined', start: { how: 'ward', count: 3 } },
				{ text: 'You need a rule for how far apart two <b>groups</b> are:' },
				{ list: ['<b>Ward:</b> join whichever pair adds the least spread. Makes tidy, even groups, and it’s the usual choice', '<b>Average:</b> the average of all distances between them', '<b>Nearest</b> (single linkage): their two closest members. Makes long chains'] },
				card('hierarchy'),
				{ text: 'It’s the one to use when groups sit <b>inside other groups</b>, like units in a suite. With a few hundred samples, you can read the whole tree.' },
			], check: { ask: 'In a dendrogram, two branches join very high up. What does that mean?', choices: [['Those two groups are very different', true, 'Height is how far apart they were.'], ['They’re the most alike', false, 'The most alike join at the bottom.'], ['They have the most samples', false, 'Height’s about distance, not size.'], ['They’re a mistake', false, 'Something always joins last.']] }, practice: ['clusters', 'groups_when'], tool: 'groups' },
			{ id: 'density', title: 'DBSCAN', about: 'Groups are where it’s crowded', parts: [
				{ text: 'Stand on a sample, and look around within a set <b>reach</b>. If there are enough others, you’re in a crowd, and so is everyone you can see. Walk on from there until the crowd ends. Anyone in no crowd is a <b>stray</b>.' },
				{ explore: 'crowded', start: { crowd: 'curved', reach: 0.18 } },
				{ list: ['It finds groups of <b>any shape</b>, like a trend of small earthquakes along a fault', 'You don’t say how many', 'It <b>leaves out strays</b>, and doesn’t force them in', 'One reach has to suit the whole picture. <b>HDBSCAN</b> is a newer kind that gets around that'] },
				card('density'),
			], check: { ask: 'You have locations of 5,000 small earthquakes, and want the faults they lie on. Why DBSCAN and not k-means?', choices: [['Faults are long and thin, and there’ll be strays', true, 'k-means would cut them into round blobs.'], ['It’s faster', false, 'k-means is usually faster.'], ['k-means can’t handle 5,000', false, 'It can handle millions.'], ['It needs the number of faults', false, 'That’s k-means. You don’t know the number.']] }, practice: ['groups_when', 'clusters'], tool: 'lookup' },
			{ id: 'mixture', title: 'Gaussian mixtures', about: 'Overlapping clouds, with chances', parts: [
				{ text: 'k-means puts each sample in one group, full stop. Rock isn’t like that: a sample can be halfway between two. A <b>Gaussian mixture</b> fits several bell-shaped clouds, and says <b>how likely each sample is to be from each</b>.' },
				{ explore: 'clouds', start: { crowd: 'loose', count: 3 } },
				{ list: ['Clouds can be <b>stretched, tilted and different sizes</b>', 'It works by turns: guess who belongs where, refit the clouds, and guess again', 'You still choose how many, but there’s a yardstick for it (<b>BIC</b>) that rewards fit and charges for complexity'] },
				{ text: 'It has an old use in exploration: <b>separating background from anomaly</b> in soil or till, where the values are two populations mixed together.' },
				card('mixture'),
			], check: { ask: 'A sample’s 55% from cloud A and 45% from cloud B. What do you do with it?', choices: [['Say that it’s in between, and look at it', true, 'That’s more useful than being told “A”.'], ['Call it A', false, 'You’d be throwing away the interesting part.'], ['Delete it', false, 'It might be a mixed rock, or a contact.'], ['Add a third cloud for it', false, 'One sample isn’t a reason.']] }, practice: ['groups_when', 'clusters'], tool: 'groups' },
			{ id: 'components', title: 'Principal components', about: 'Forty elements, two axes', parts: [
				{ text: 'With 40 elements, many move together: iron with titanium, potassium with rubidium. <b>Principal component analysis</b> finds the directions in which samples vary the most, and gives you those in place of the 40.' },
				{ explore: 'axes', start: { what: 'load' } },
				{ text: 'Read what’s in each one, and it usually has a name. The first is often dark rock against pale. A later one, with arsenic, antimony and gold in it, might be your alteration. <b>Small ones can matter most.</b>' },
				{ list: ['For whole-rock data, take <b>log-ratios</b> first, or it’ll find that percentages add up to 100', 'It’s a good first step before finding groups, since repeats are gone', 'It only turns the picture. It <b>can’t follow a curve</b>'] },
				card('components'),
			], check: { ask: 'The first component holds 62% of the variation. The fourth holds 5%, and is mostly As, Sb, Au and Tl. For gold, which do you map?', choices: [['The fourth', true, 'Big variation is usually rock type. The signal you want is small.'], ['The first, because it’s the biggest', false, 'It’s likely just the rock type.'], ['All of them added up', false, 'That would bury the small one.'], ['Neither, 5% is noise', false, 'Those four belong together. That isn’t noise.']] }, practice: ['reduce', 'clusters'], tool: 'components' },
			{ id: 'embedding', title: 't-SNE and UMAP', about: 'Beautiful maps, easily misread', parts: [
				{ text: 'These draw a flat map of many columns, with one aim: <b>things that are close stay close</b>. Unlike components, they can bend and tear, so tangled groups come apart. You’ll see them in many papers, as coloured islands.' },
				{ list: ['<b>Trust:</b> samples that sit together are alike', '<b>Don’t trust:</b> the gap between islands, their size, or how tight they are. The method stretches and squeezes all of those', '<b>Don’t trust:</b> islands in general, until you’ve tried other settings. It can make islands out of noise', 'Run it <b>several times</b>. The picture changes each time'] },
				{ text: 'UMAP is faster, and keeps a bit more of the overall layout. Either’s for <b>looking</b>, not for measuring. Make your groups from the real columns or the components, then use this to draw them.' },
				card('embedding'),
			], check: { ask: 'On a t-SNE map, group A is twice as far from C as from B. What can you say?', choices: [['Nothing about distances. Check in the real columns', true, 'It only promises to keep close things close.'], ['A is more like B', false, 'It may be, but this map can’t show it.'], ['C is an anomaly', false, 'Being far off on this map doesn’t mean that.'], ['A and B are the same rock', false, 'They’re separate islands.']] }, practice: ['reduce', 'groups_when'], tool: 'lookup' },
			{ id: 'organize', title: 'Self-organizing maps', about: 'A grid where neighbours are alike', parts: [
				{ text: 'Take a small grid of squares, each holding a made-up sample. Show it a real one. The square most like it <b>moves closer, and pulls its neighbours along</b>. After thousands of these, similar samples sit on neighbouring squares.' },
				{ explore: 'tiles', start: { show: '0' } },
				{ text: 'Each column gets its own shaded picture of the same grid, so you can <b>see which ones go together</b>, and in which corner. That’s why geologists took to it, for geochemistry, geophysics and prospectivity.' },
				{ text: 'It’s from 1982, and there are newer ways to do most of this. It’s still one of the easiest to look at.' },
				card('organize'),
			], check: { ask: 'Two logs are strongly coloured in the same corner of the map. What does it suggest?', choices: [['They’re high together, in the same kind of rock', true, 'The corner holds one kind of sample.'], ['They measure the same thing', false, 'They go together here. It may differ elsewhere.'], ['The map’s wrong', false, 'It’s just what the map’s for.'], ['Those metres are close in depth', false, 'The grid’s arranged by likeness, and not by place.']] }, practice: ['reduce', 'groups_when'], tool: 'lookup' },
			{ id: 'odd', title: 'Finding odd ones out', about: 'Isolation forests, and distance', parts: [
				{ text: 'Cut a cloud of samples at random, again and again. One in the thick of it takes many cuts to separate. <b>One off by itself is alone after a few.</b> That’s an <b>isolation forest</b>.' },
				{ explore: 'odd', start: { cut: 0.6 } },
				{ text: 'The two planted ones are the point of this. A cut-off on one element at a time would pass them both. Together, they’re strange: high in one, and low in the other, where the two should agree.' },
				{ list: ['<b>Distance</b> that allows for spread (Mahalanobis) does this too, when the cloud’s bell-shaped', '<b>Leftovers:</b> predict zinc from the other elements, and map what’s left. High zinc that iron and manganese don’t explain is worth a look', '<b>First, check for mistakes.</b> Swapped columns, wrong units and typos are the oddest samples of all'] },
				card('isolation'),
			], check: { ask: 'Your isolation forest flags 12 of 600 till samples. What do you do first?', choices: [['Check them for typos and lab problems', true, 'Most oddities start there. Then look at where they are.'], ['Stake them', false, 'Odd isn’t the same as good.'], ['Delete them', false, 'They may be just what you’re after.'], ['Lower the cut until there are 100', false, 'You choose how many to flag. That isn’t a finding.']] }, practice: ['oddness', 'groups_when'], tool: 'lookup' },
		] },
		{ title: 'Preparing and testing', lessons: [
			{ id: 'prepare', title: 'Getting the table ready', about: 'Blanks, names, tails and new columns', parts: [
				{ list: ['<b>Blanks:</b> fill them with the middle value <b>and</b> add a column that says you did, or use a model that takes them. “Below detection” isn’t blank: it’s low', '<b>Names:</b> one yes-or-no column for each. Numbering them 1 to 9 tells the model that 9 is more than 1', '<b>Long tails:</b> logs, for most trace elements', '<b>Scale:</b> for anything that goes by distance, or has a penalty'] },
				{ heading: 'Better columns' },
				{ text: 'The surest way to a better model is usually <b>a better column</b>. You know things that the model doesn’t: that K/Al shows alteration, that distance above a contact matters, that a ratio cancels out dilution. Put that in, and even a simple model does well.' },
				{ text: 'Work out every average and spread <b>from the training rows only</b>. In scikit-learn, a <b>Pipeline</b> does that for you, and it’s worth learning on the first day.' },
			], check: { ask: 'You fill blanks with the column’s average, then split into training and test. What’s wrong?', choices: [['The test rows helped to set the average', true, 'It’s a small leak, and an easy one to avoid.'], ['Nothing', false, 'It’s often small, but it’s still a leak.'], ['Averages can’t be used', false, 'They can. Take them from the training rows.'], ['Blanks should be zero', false, 'Zero is a claim that it was measured and there was none.']] }, practice: ['prepare', 'testing'], tool: 'train' },
			{ id: 'split', title: 'Splitting the data', about: 'Whole holes, not metres', parts: [
				{ text: 'The aim’s simple: <b>test the way you’ll use it</b>. If it’s for new wells, test it on whole wells that it hasn’t seen.' },
				{ explore: 'near_copy', start: { how: 'random', kind: 'neighbours' } },
				{ list: ['<b>Training:</b> what it learns from', '<b>Validation:</b> what you tune with', '<b>Test:</b> what you score once, at the end', '<b>Cross-validation:</b> with little data, take turns. Split it into five, test on each fifth, and average'] },
				{ text: 'For anything with places, holes or time in it, keep what belongs together on one side: by <b>hole</b>, by <b>area</b>, or with the <b>past</b> on one side and the future on the other. In scikit-learn, that’s GroupKFold.' },
			], check: { ask: 'You have 40 holes with 8,000 metres logged. How many separate examples is that, for testing on new holes?', choices: [['About 40', true, 'Metres in one hole aren’t separate. Say 40 when someone asks how much data you have.'], ['8,000', false, 'Neighbouring metres are near copies.'], ['1', false, 'Holes are fairly separate from each other.'], ['320,000', false, 'You multiplied them.']] }, practice: ['testing', 'leaks'], tool: 'train' },
			{ id: 'scores', title: 'Scores for kinds', about: 'Precision, recall, F1 and AUC', parts: [
				{ text: 'Count what each metre was, against what it was called. That’s a <b>confusion matrix</b>, and it’s worth more than any single score.' },
				{ explore: 'counted', start: { kind: 'forest' } },
				{ list: ['<b>Recall:</b> of the real limestone, how much did it catch?', '<b>Precision:</b> when it said limestone, how often was it?', '<b>F1:</b> the two in one number, pulled toward the worse', '<b>Macro average:</b> every rock counts the same. The <b>weighted</b> one hides the rare rocks', '<b>AUC:</b> the chance that a random yes scores higher than a random no. 0.5 is luck'] },
				{ text: '<b>Accuracy misleads when one kind is common.</b> If 88% of your core’s shale, saying “shale” every time gets 88%. Always give that number beside yours.' },
				{ text: 'And choose by what a mistake costs. Missing kimberlite is worse than a false alarm, so ask for high recall.' },
			], check: { ask: 'It called 50 metres limestone, and 40 of them were. There were 80 metres of limestone. What are the precision and recall?', choices: [['Precision 80%, recall 50%', true, '40 of 50, and 40 of 80.'], ['Precision 50%, recall 80%', false, 'You have them the wrong way around.'], ['Both 80%', false, 'Recall is out of the real ones: 40 of 80.'], ['Precision 62%, recall 50%', false, 'Precision is out of what it called limestone: 40 of 50.']] }, practice: ['counts', 'testing'], tool: 'report' },
			{ id: 'errors', title: 'Scores for numbers', about: 'MAE, RMSE and R²', parts: [
				{ text: 'For a number, ask how far off it is, <b>in units that you understand</b>.' },
				{ explore: 'missed', start: { kind: 'forest' } },
				{ list: ['<b>MAE:</b> the average miss. The easiest to explain', '<b>RMSE:</b> squares the misses first, so big ones count for more. It’s never smaller than the MAE', '<b>R²:</b> the share of the variation explained. 0 is no better than the average, and <b>it can go below 0</b>', '<b>Bias:</b> is it high or low on average? A bias in density moves every tonne in the resource'] },
				{ text: 'Always plot predicted against measured. Forests and boosting <b>pull toward the middle</b>: the highs come out too low, and the lows too high. For grade, that’s the end that pays. It’s called <b>smoothing</b>, and kriging does it too.' },
			], check: { ask: 'RMSE is 0.9 and MAE is 0.3. What does that gap tell you?', choices: [['Most misses are small, but a few are very big', true, 'Find those few. They’re often bad data.'], ['One of them is wrong', false, 'RMSE is always the bigger one.'], ['It’s overfitting', false, 'You can’t tell from this.'], ['It’s biased', false, 'It says nothing about high or low.']] }, practice: ['errors', 'testing'], tool: 'errors' },
			{ id: 'tuning', title: 'Tuning', about: 'Choosing the settings, honestly', parts: [
				{ list: ['<b>Grid search:</b> try every combination on a list. Simple and slow', '<b>Random search:</b> try random combinations. It’s usually better for the same time, because most settings hardly matter and it doesn’t waste tries on them', '<b>Bayesian search:</b> use what you’ve learned to choose the next try. A Gaussian process often runs it'] },
				{ text: 'Score each try by cross-validation, with holes kept together. Then score the winner <b>once</b>, on data that had no part in choosing.' },
				{ text: 'Here’s why. Try 200 settings that are all equally good, and the best will still look better than the rest, <b>by luck</b>. The more you try, the luckier the winner looks. Its real score’s always a bit lower.' },
				{ text: 'And keep it in proportion. Tuning a forest might gain a point. <b>Fixing the labels might gain ten.</b>' },
			], check: { ask: 'You tried 300 settings, and the best scored 91% in cross-validation. What’s a fair guess for new data?', choices: [['Somewhat under 91%', true, 'Some of that 91 is luck in having been picked.'], ['91%', false, 'It’s the best of 300, so it’s flattered.'], ['Over 91%', false, 'There’s no reason to expect that.'], ['50%', false, 'It’s flattered, and not worthless.']] }, practice: ['fit', 'testing'], tool: 'compare' },
			{ id: 'balance', title: 'Rare kinds', about: 'When one answer is nearly always right', parts: [
				{ text: 'If 1 metre in 200 is ore, a model can say “waste” every time and be 99.5% right. Most algorithms will drift that way, because it’s an easy way to be right.' },
				{ list: ['<b>Change the score first.</b> Use recall and precision for the rare kind, and stop looking at accuracy', '<b>Weigh the kinds:</b> make a mistake on the rare one cost more. Nearly every program has a setting for it', '<b>Use fewer of the common one:</b> simple, and fast', '<b>Make up more of the rare one:</b> <b>SMOTE</b> invents examples between real ones. Do it only on the training side', '<b>Move the cut-off:</b> say yes at 20%, not at 50%. Often this is all you need'] },
				{ text: 'If you’ve changed the mix, <b>its chances are no longer real ones</b>. A model taught on half ore thinks the world’s half ore. The Mineral Prospectivity Mapping Guide has a tool that corrects for it.' },
			], check: { ask: 'You use SMOTE on the whole table, then split it. What’s wrong?', choices: [['Made-up copies of test examples end up in training', true, 'Split first, then add to the training side only.'], ['SMOTE never works', false, 'It sometimes helps.'], ['It makes the table too big', false, 'That isn’t the trouble.'], ['Nothing', false, 'Your score will be far too good.']] }, practice: ['counts', 'leaks'], tool: 'report' },
			{ id: 'leaks', title: 'Data leakage', about: 'When a score’s too good to be true', parts: [
				{ text: '<b>Leakage</b> is when the answer sneaks into the question. The model looks brilliant until the day you use it.' },
				{ list: ['<b>Copies on both sides:</b> metres from one hole, photos of one box, repeat assays', '<b>A column that’s really the answer:</b> predicting ore from “was it sampled?”, when people sample what looks like ore', '<b>A column from the future:</b> something that’s only known after the decision', '<b>Getting ready too early:</b> scaling, filling or choosing columns before you split', '<b>Learning the wrong thing:</b> every photo of ore was taken with the new camera'] },
				{ text: 'So <b>be suspicious of good news</b>. If a hard job comes out at 98%, look at which column it leans on most, and ask how it could know.' },
			], check: { ask: 'A model predicts sulphide from core photos at 99%. All the sulphide photos were taken in 2022, and the rest in 2015. What did it learn?', choices: [['Maybe only the camera, or the light', true, 'Mix the years within each kind, or test on photos from another year.'], ['What sulphide looks like', false, 'It might have, but you can’t tell from this.'], ['The date', false, 'It can’t see the date. It can see what changed with it.'], ['Nothing', false, 'It’s learned something. The question’s what.']] }, practice: ['leaks', 'testing'], tool: 'critic' },
			{ id: 'honest', title: 'Calibration', about: 'Does 80% mean 80%?', parts: [
				{ text: 'Take every metre that got “about 70% shale”. Was it shale 70% of the time? If so, the model’s <b>calibrated</b>, and you can use its numbers for odds and money.' },
				{ explore: 'honest', start: { kind: 'boosted' } },
				{ list: ['<b>Logistic regression</b> is usually close', '<b>Naive Bayes</b> and heavily boosted trees are often <b>too sure</b>', '<b>Forests</b> are often not sure enough: an average of many trees rarely reaches 0 or 1', '<b>Support vector machines</b> don’t give chances at all, only distances from the edge'] },
				{ text: 'You can fix it. Fit one more small model that turns its scores into honest chances, on held-out data. It won’t change the order, only the numbers. If all you need is a ranking, leave it.' },
			], check: { ask: 'Two models have the same AUC, and one’s badly calibrated. When does it matter?', choices: [['When you use the number itself, for odds or cost', true, 'For a ranking, both are the same.'], ['Never', false, '“80% likely” has to mean something if you spend money on it.'], ['Always', false, 'Not if you only take the top 20.'], ['When there are many columns', false, 'It isn’t about columns.']] }, practice: ['counts', 'explain'], tool: 'report' },
			{ id: 'explain', title: 'What it leans on', about: 'Importance and Shapley values', parts: [
				{ text: 'Shuffle one column so it’s nonsense, and see <b>how much worse</b> the model gets. That’s <b>permutation importance</b>, and it works for any algorithm.' },
				{ explore: 'leans', start: { kind: 'forest' } },
				{ list: ['<b>Twins hide each other.</b> If two columns say the same thing, shuffling either hardly hurts. Shuffle them together', 'A forest’s built-in importance favours columns with many different values. Use the shuffled kind instead', '<b>Shapley values</b> (SHAP) split one single answer fairly among the columns: why did it call <i>this</i> metre shale?', '<b>Partial dependence</b> shows how the answer changes as one column goes up'] },
				{ text: '<b>These explain the model, and not the rock.</b> But they’re the best leak detector you have. If it leans hardest on the hole’s number, stop and find out why.' },
			], check: { ask: 'Gamma from two runs of the same tool both show low importance. Can you drop both?', choices: [['No. Each may be covering for the other', true, 'Shuffle them together to find out.'], ['Yes, low is low', false, 'Not for twins.'], ['Yes, gamma doesn’t matter', false, 'It probably matters a lot.'], ['Drop everything else', false, 'That doesn’t follow.']] }, practice: ['explain', 'leaks'], tool: 'train' },
		] },
		{ title: 'Choosing an algorithm', lessons: [
			{ id: 'versus', title: 'Side by side', about: 'Ten algorithms, five kinds of data', parts: [
				{ text: 'Here are ten, each taught on the same 120 samples and scored on 500 new ones. Go through all five arrangements, and guess first.' },
				{ explore: 'versus', start: { pattern: 'moons' } },
				{ text: 'No one of them wins everywhere, and that’s been proved: averaged over every possible problem, no algorithm beats any other. It’s called the <b>no free lunch</b> theorem. Luckily, real problems aren’t every possible problem.' },
				{ text: 'The usual lesson is that <b>several good ones tie</b>. Then choose by something else: how easy it is to explain, to run, and to look after.' },
			], check: { ask: 'Five algorithms land within 1% of each other. Which do you choose?', choices: [['The one that’s easiest to explain and keep running', true, 'A 1% gap is usually within luck.'], ['The top one, always', false, 'Next time, another would be on top.'], ['The newest', false, 'That’s no reason.'], ['None of them', false, 'Five ways of agreeing is good news.']] }, practice: ['which', 'compare_all'], tool: 'compare' },
			{ id: 'choose', title: 'Where to start', about: 'Rules of thumb', parts: [
				{ list: ['<b>A table, under about 50 rows:</b> linear or logistic, with a penalty. Expect any score to be shaky', '<b>A table, 50 to 1,000 rows:</b> a random forest, beside logistic regression. A support vector machine’s worth a try', '<b>A table, over 1,000 rows:</b> gradient boosting, beside a forest', '<b>Pictures:</b> a convolutional network that’s already been taught', '<b>Text:</b> a language model, or naive Bayes on word counts for plain sorting', '<b>A few points in space:</b> kriging, or a Gaussian process', '<b>No labels:</b> components first, then groups'] },
				{ text: 'There’s a newcomer for small tables. <b>TabPFN</b> is a transformer that was taught on millions of made-up tables, so it can look at yours and answer at once, with no tuning. Its makers reported in <i>Nature</i> in 2025 that it beat tuned boosting on tables of up to 10,000 rows. Later versions take more. Test it against a forest before you believe it, and read its licence before you use it for work.' },
				{ text: 'Whatever you choose, <b>the examples matter more than the algorithm</b>.' },
			], check: { ask: 'You have 300 rows and 12 columns of numbers, with a rock name for each. What first?', choices: [['Logistic regression and a random forest, tested by hole', true, 'If they tie, you’re nearly done.'], ['A deep network', false, 'With 300 rows it’ll memorize.'], ['A language model', false, 'It’s a table of numbers.'], ['k-means', false, 'You have labels. Use them.']] }, practice: ['which', 'compare_all'], tool: 'choose' },
		] },
		{ title: 'Machine learning in geology', lessons: [
			{ id: 'jobs', title: 'Where it helps', about: 'Eight jobs worth giving it', parts: [
				{ explore: 'set_jobs', start: { which: 'Fill in a gap' } },
				{ text: '<b>The best jobs have cheap answers.</b> You can log 500 more metres and see if it was right. You can’t drill 500 more discoveries.' },
				{ text: 'And give it the dull work. Turning 40 years of paper into a table isn’t glamorous. It’s also where most of the time goes.' },
				{ text: 'Ranking targets on a map is a subject of its own, with its own traps. The <a href="/guides/prospectivity/">Mineral Prospectivity Mapping Guide</a> covers that.' },
			], check: { ask: 'Which job suits machine learning best?', choices: [['Predicting density from logs, with 200 measured samples to check against', true, 'There are plenty of answers, and they’re easy to test.'], ['Finding a new kind of deposit nobody’s seen', false, 'There’s nothing to learn from.'], ['Deciding if a company’s a good investment', false, 'That’s mostly about people and money.'], ['Predicting next year’s discovery from 5 known ones', false, 'Five examples aren’t enough to learn from.']] }, practice: ['jobs', 'kinds'], tool: 'choose' },
			{ id: 'logs', title: 'Naming rock from logs', about: 'What a fair score looks like', parts: [
				{ text: 'You have core with logs, and a hundred old holes with logs only. Can a model name the rock in those? Often, yes. It’s one of the most useful things here.' },
				{ explore: 'near_copy', start: { how: 'well', kind: 'forest' } },
				{ text: 'Set your hopes with this. In a 2016 contest on gas wells in Kansas, scored on wells that nobody had seen, the best of about 40 entries had an <b>F1 of 0.64</b>. In 2020, 148 teams tried North Sea wells. The top five to seven were nearly the same, and some of what they “got wrong” turned out to be mistakes in the answers.' },
				{ list: ['<b>Two geologists don’t agree either.</b> If they match 80% of the time, 80% is the ceiling', '<b>Near misses:</b> calling siltstone a sandstone is less wrong than calling it salt. Score it that way', '<b>Line up the wells first.</b> Tools read differently, so match each to a bed that they all share', '<b>Give it context:</b> the metre above and below, and where it is in the formation'] },
			], check: { ask: 'Two of your geologists agree on 78% of the core. A vendor’s model gets 97% on your labels. What do you suspect?', choices: [['A leak, like metres from the same hole on both sides', true, 'It’s agreeing with one person more than another person could.'], ['The model’s better than both', false, 'It’s being scored on copying one of them.'], ['Your geologists are poor', false, '78% is ordinary.'], ['Nothing', false, 'It’s too good. Ask how it was tested.']] }, practice: ['jobs', 'testing'], tool: 'train' },
			{ id: 'photos', title: 'Core photos, thin sections and drones', about: 'Teaching a computer to look', parts: [
				{ list: ['<b>Core photos:</b> rock type, veins, breaks and RQD', '<b>Thin sections and SEM:</b> how much of each mineral, and grain size', '<b>Drone and satellite pictures:</b> outcrop, lineaments and mapping', '<b>Infrared scans:</b> alteration minerals, metre by metre'] },
				{ text: 'Start from a <b>taught network</b>, and label a few hundred pictures. Labelling’s the work: agree on the names first, have two people label the same fifty, and see how often they match.' },
				{ list: ['<b>Even light, a colour card and dry core</b> (or always wet). It learns the lighting if you let it', '<b>Crop out</b> the box, the blocks and the writing. A metre block can give the answer away', '<b>Split by hole,</b> never by picture'] },
				{ text: 'It’s best as a <b>tireless second look</b>. It’ll do every metre the same way, at three in the morning. It won’t notice something that nobody taught it to look for.' },
			], check: { ask: 'Your core model works at your site, and fails at another. What’s most likely?', choices: [['It learned your lighting, boxes and rock', true, 'Teach it with some from the other site.'], ['Their rock isn’t rock', false, 'It’s just different from what it’s seen.'], ['Networks only work once', false, 'They work wherever the pictures are alike.'], ['It needs more layers', false, 'It needs more kinds of example.']] }, practice: ['pictures', 'jobs'], tool: 'choose' },
			{ id: 'cases', title: 'Real examples', about: 'From the Athabasca to the North Sea', parts: [
				{ text: 'Ten pieces of real work. For each, look at <b>which algorithm</b>, and at <b>how it was tested</b>.' },
				{ explore: 'cases_cases', start: { which: 'Athabasca drill holes' } },
				{ text: 'There’s a pattern. Boosted trees and forests do most of the work on tables, networks do it on waves and pictures, and the labels decide how good either can get.' },
			], check: { ask: 'In the North Sea contest, the top models nearly tied. What was holding them all back?', choices: [['The labels, and what logs can show', true, 'Everyone had the same ones.'], ['They all used the same algorithm', false, 'They didn’t, and they still tied.'], ['Too little computing', false, 'It wasn’t that kind of problem.'], ['Too few teams', false, 'There were 148.']] }, practice: ['cases-cases', 'jobs'], tool: 'cases' },
		] },
		{ title: 'Doing it', lessons: [
			{ id: 'python', title: 'Your first model in Python', about: 'About fifteen lines', parts: [
				{ text: 'Python’s free, and <b>scikit-learn</b> has nearly everything in this guide. In a notebook (Jupyter, or Google Colab with nothing to install), it goes like this:' },
				{ list: ['<code>import pandas as pd</code>', '<code>from sklearn.ensemble import RandomForestClassifier</code>', '<code>from sklearn.model_selection import GroupKFold, cross_val_predict</code>', '<code>from sklearn.metrics import classification_report</code>', '<code>logs = pd.read_csv("logs.csv")</code>', '<code>X = logs[["gamma", "density", "neutron"]]</code>', '<code>y = logs["rock"]</code>', '<code>model = RandomForestClassifier(500, random_state=0)</code>', '<code>said = cross_val_predict(model, X, y, groups=logs["hole"], cv=GroupKFold(5))</code>', '<code>print(classification_report(y, said))</code>'] },
				{ text: 'The line that matters is the one with <code>groups=</code>. It keeps each hole on one side. Leave it out, and your score’s a fairy tale.' },
				{ text: 'To try another algorithm, change one line: <code>SVC()</code>, <code>LogisticRegression()</code>, <code>HistGradientBoostingClassifier()</code>. They all work the same way, with <code>fit</code> to learn and <code>predict</code> to use. For the ones that go by distance, put <code>make_pipeline(StandardScaler(), SVC())</code>.' },
				{ text: 'Confidential logs shouldn’t go to Colab, which runs on someone else’s computer. Install Python on yours for those. If you’d rather not write code, <b>Orange</b> is free, and lets you join the same steps up with a mouse.' },
			], check: { ask: 'What does groups=logs["hole"] do?', choices: [['Keeps all of a hole’s metres on the same side of the split', true, 'So it’s always tested on holes it hasn’t seen.'], ['Teaches a model for each hole', false, 'There’s one model, taught five times.'], ['Uses the hole’s name as a clue', false, 'It’s only used for splitting. Never give the name to the model.'], ['Sorts the table', false, 'The order doesn’t change.']] }, practice: ['testing', 'prepare'], tool: 'train' },
			{ id: 'critic', title: 'Judging someone else’s model', about: 'Nine questions for a vendor', parts: [
				{ text: 'You’ll be sold more models than you build. You don’t need to know the mathematics to judge one. You need to ask <b>what it was tested on</b>, and <b>what something simple would score</b>.' },
				{ list: ['“Which holes was it tested on, and were any of their metres in training?”', '“What do you get by always giving the commonest answer?”', '“Which kinds does it get wrong?”', '“Can we try it on 200 m of ours, that you’ve never seen?”'] },
				{ text: 'That last one settles most arguments. <b>Keep the answers to yourself until they’ve sent theirs.</b>' },
				{ text: 'There’s a checklist in Tools, with what a good answer sounds like.' },
			], check: { ask: 'A vendor says “95% accurate, on 2 million data points”. What’s the best question?', choices: [['How many holes, and were they kept separate?', true, 'Two million metres might be 50 holes.'], ['Which computer?', false, 'It makes no difference.'], ['Can you get it to 99%?', false, 'You don’t know what the 95 means yet.'], ['How many layers?', false, 'It doesn’t tell you if it works.']] }, practice: ['leaks', 'counts'], tool: 'critic' },
			{ id: 'live', title: 'Using it, and looking after it', about: 'Models go stale', parts: [
				{ text: 'The day you put it to use, the world starts to move. A new lab, a new tool, a new zone. <b>The model won’t tell you.</b> It’ll go on answering, with the same confidence. That’s <b>drift</b>.' },
				{ list: ['<b>Check a random few by hand</b> every month, for as long as it’s used', '<b>Watch the inputs:</b> if gamma’s suddenly 20 higher everywhere, it’s the tool', '<b>Flag what’s outside</b> the range it learned from, and don’t predict there', '<b>Write it down:</b> which data, which version, which settings, what score, and who made it. In a year you’ll need it', '<b>Decide who’s responsible.</b> A qualified person signs the report. A model can’t'] },
				{ text: 'And tell people that a model was used, and for what. If it changed a log, a map or a grade, a reader should be able to find out how.' },
			], check: { ask: 'Your model’s been fine for a year, then a new logging contractor starts. What do you do?', choices: [['Check their logs against the old ones, and test the model again', true, 'Same rock, different numbers, is the classic way for a model to fail.'], ['Nothing, it’s been fine', false, 'It was fine on the old tool.'], ['Start again from nothing', false, 'A shift to line up the tools may be enough.'], ['Trust its confidence', false, 'It doesn’t know that anything’s changed.']] }, practice: ['jobs', 'leaks'], tool: 'critic' },
			{ id: 'glossary', title: 'Terminology', about: 'The words, and what they get confused with', parts: [
				{ text: 'People from statistics, computing and geology use different words for the same thing, and the same word for different things. These four cause the most trouble:' },
				{ list: ['<b>Regression</b> predicts a number. <b>Logistic regression</b> predicts a kind', '<b>Target</b> is the answer you want. In exploration, it’s where you’ll drill', '<b>Parameter</b> is what the model works out, and <b>hyperparameter</b> is what you set', '<b>Validation</b> is for choosing. <b>Test</b> is for the final score. Many papers swap them'] },
				{ text: 'There are over a hundred in the Glossary tool, and every algorithm has a page of its own under “Algorithms”.' },
			], check: { ask: 'A paper says “validated on 20% of the data”, and it chose its settings with that 20%. What’s missing?', choices: [['A test on data that had no part in choosing', true, 'Its score’s a bit flattered.'], ['More layers', false, 'It’s about the test.'], ['Nothing', false, 'The 20% was used up in choosing.'], ['A bigger computer', false, 'That won’t help.']] }, practice: ['glossary', 'testing'], tool: 'terms' },
		] },
	];
	const LIST = PARTS.flatMap(({ lessons }) => lessons);
	return { PARTS, LIST, find: id => LIST.find(lesson => lesson.id === id) };
})();
