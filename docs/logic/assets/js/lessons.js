// The lessons, in order. Nothing here touches the page.
//   id, title, about     about is the line under its name in the list
//   parts                what's in it, top to bottom: { text }, { heading }, { list } or
//                        { explore, start }: something to play with, from explorers.js
//   check                a question at the end: ask, and choices as [text, isRight, why]
//   practice, tool       the kinds of problem, and the tool, that go with it
const Lessons = (function () {
	const PARTS = [
		{ title: 'Arguments', lessons: [
			{ id: 'argument', title: 'What an argument is', about: 'Reasons, and what they’re for', parts: [
				{ text: 'In logic, an <b>argument</b> isn’t a fight. It’s one or more reasons, given to back something up. The thing being backed up is the <b>conclusion</b>. The reasons are the <b>premises</b>.' },
				{ explore: 'parts', start: { what: 'road' } },
				{ heading: 'Finding the conclusion' },
				{ text: 'Ask: what does this want me to believe or do? A few words give it away:' },
				{ list: ['<b>so, therefore, that means, it follows that</b> come just before the conclusion', '<b>because, since, after all, given that</b> come just before a premise'] },
				{ text: 'If there are no such words, try putting “because” in between. “Bring a coat. It’s cold.” makes sense as “bring a coat, because it’s cold”. It makes no sense the other way around.' },
				{ heading: 'What’s left out' },
				{ text: 'People skip what they think you know already. “She has a key, so she can get in” takes for granted that it’s the right key. That missing piece is a <b>hidden premise</b>. When an argument feels wrong but you can’t say why, the hidden premise is the first place to look.' },
			], check: { ask: '“We should leave now, since the storm is coming.” What’s the conclusion?', choices: [['We should leave now', true, '“Since” points at the reason, so the other part is what it’s for.'], ['The storm is coming', false, 'That’s the reason. “Since” gives it away.'], ['Storms are dangerous', false, 'That’s a hidden premise. It’s needed, but it isn’t the point.']] }, practice: ['parts'] },
			{ id: 'valid', title: 'Valid and sound', about: 'Good reasoning, and good reasons', parts: [
				{ text: 'There are two separate questions to ask about any argument. Does the conclusion follow from the premises? And are the premises true?' },
				{ list: ['<b>Valid:</b> if the premises were true, the conclusion would have to be true. There’s no way out.', '<b>Sound:</b> it’s valid, and the premises really are true.'] },
				{ explore: 'valid', start: { what: 'silly' } },
				{ text: 'To test if it’s valid, try to imagine a world where every premise is true and the conclusion is false. If you can, even in a silly world, it isn’t valid. That world is called a <b>counterexample</b>.' },
				{ text: 'This gives you two ways to disagree with someone. You can say <b>“that’s not true”</b> about a premise, or <b>“that doesn’t follow”</b> about the step. It helps to know which one you mean.' },
				{ text: 'And if an argument is valid but the conclusion is false, one of the premises must be false. You may not know which one, but you know it’s in there.' },
			], check: { ask: 'All the premises are true, and the argument is valid. What about the conclusion?', choices: [['It has to be true', true, 'That’s what sound means, and why it’s worth wanting.'], ['It’s probably true', false, 'It’s stronger than that. Valid leaves no way out.'], ['You still have to check it', false, 'You can, but you’ll find it’s true.']] }, practice: ['valid'], tool: 'argument' },
			{ id: 'likely', title: 'Certain or likely', about: 'Three kinds of reasoning', parts: [
				{ text: 'Not every good argument is airtight. Most of what we know comes from arguments that make something likely.' },
				{ list: ['<b>Deduction</b> unpacks what you already have. If the premises are true, so is the end.', '<b>Induction</b> goes from the ones you’ve seen to the ones you haven’t. Forty holes hit gravel, so the next one probably will.', '<b>Abduction</b> picks the best explanation. The snow has small tracks in it, so there’s a mouse.'] },
				{ explore: 'sample', start: { seen: 20 } },
				{ text: 'Induction is <b>strong</b> or <b>weak</b>, not valid or invalid. It gets stronger with more cases, with cases picked fairly, and with a variety of them. Forty holes on one drill pad tell you less than ten spread over the whole property.' },
				{ text: 'Geology runs on abduction. Nobody watched the ice sheet, but polished rock, far-travelled boulders and long ridges of gravel all make sense if it was there. The risk is that you never thought of the right explanation, so it pays to list several before you pick.' },
				{ text: 'New facts can’t hurt a valid deduction. They can sink the best induction there is. That isn’t a flaw. It’s how we learn anything new.' },
			], check: { ask: 'A detective sees a tan line, a military bearing and a hurt arm, and says “You’ve been in a war.” What kind of reasoning is it?', choices: [['Abduction', true, 'It’s the best explanation of the clues. Another one could still be right, whatever the stories call it.'], ['Deduction', false, 'The stories say so, but he could be wrong. A tanned rancher with a sore arm would fit too.'], ['Induction', false, 'It doesn’t go from many cases to the rest.']] }, practice: ['certain'] },
		] },
		{ title: 'Propositional logic', lessons: [
			{ id: 'joiners', title: 'And, or, not', about: 'Joining statements together', parts: [
				{ text: 'Now to build arguments out of small, exact parts. Take any statement that’s true or false, like “it’s cold”, and give it a letter. Then there are only a few ways to join them.' },
				{ explore: 'joiner', start: { sign: 'P or Q', p: 'yes', q: 'yes' } },
				{ list: ['<b>¬P</b> means not P. It flips it.', '<b>P ∧ Q</b> means P and Q. Both have to be true.', '<b>P ∨ Q</b> means P or Q. At least one is true, and maybe both.'] },
				{ heading: 'Watch the “or”' },
				{ text: 'In daily life, “soup or salad” means pick one. In logic, plain “or” means <b>at least one</b>. When it has to be exactly one, that’s “exclusive or”, written ⊕.' },
				{ heading: 'Watch the “but”' },
				{ text: '“It’s old, but it works” means it’s old <b>and</b> it works. “But”, “although” and “even though” are all “and” with a raised eyebrow. Logic keeps the “and” and leaves out the eyebrow.' },
				{ text: 'When there’s more than one sign, ¬ goes first, then ∧, then ∨. Brackets beat all of them, like in math.' },
			], check: { ask: '“You need a passport or a birth certificate.” You bring both. In logic, is “passport or certificate” true?', choices: [['Yes', true, 'At least one is true, so the “or” is true. Both is fine.'], ['No, it has to be only one', false, 'That’s the “or” of soup or salad. Plain “or” allows both.'], ['It depends on which they check', false, 'You have both, so it’s true either way.']] }, practice: ['joiners', 'symbols'], tool: 'table' },
			{ id: 'if', title: 'If, then', about: 'The one that trips everyone up', parts: [
				{ text: '<b>P → Q</b> says “if P, then Q”. It’s a promise about what happens when P is true. The only way to break it is for P to be true and Q to be false.' },
				{ text: 'So when P is false, the promise is kept, whatever Q is. “If it rains, I’ll drive you.” It didn’t rain. Whether I drove you or not, I never broke my word.' },
				{ heading: 'A famous puzzle' },
				{ text: 'Each card has a letter on one side and a number on the other. The rule: <b>if there’s a vowel on one side, there’s an even number on the other.</b> Which cards must you turn over to check it?' },
				{ explore: 'cards', start: { what: 'four' } },
				{ text: 'Fewer than one person in ten gets it right, and that’s been true for sixty years. But make the rule “if you’re drinking beer, you must be 19”, with cards for beer, pop, 25 and 16, and nearly everyone gets it. We’re good at catching rule-breakers, and bad at bare “ifs”.' },
				{ heading: 'Three ways to flip it' },
				{ list: ['<b>If Q, then P</b> (the converse) is a different claim. All dogs are animals, but not all animals are dogs.', '<b>If not P, then not Q</b> (the inverse) is a different claim too.', '<b>If not Q, then not P</b> (the contrapositive) says exactly the same thing. If it isn’t an animal, it isn’t a dog.'] },
			], check: { ask: '“If the sample is ore, it’s heavy.” What does a light sample tell you?', choices: [['It isn’t ore', true, 'That’s the contrapositive: if it isn’t heavy, it isn’t ore.'], ['Nothing', false, 'If it were ore, it would be heavy. It isn’t heavy.'], ['It might be ore', false, 'The rule says ore is always heavy, so that’s ruled out.']] }, practice: ['ifs', 'flips'] },
			{ id: 'tables', title: 'Truth tables', about: 'Trying everything, in order', parts: [
				{ text: 'With only true and false to choose from, you can try every case there is. A <b>truth table</b> lists them all, one to a row. It never gets tired, and it never misses one.' },
				{ explore: 'build', start: { what: 'and' } },
				{ text: 'Each new letter doubles the rows: 2, 4, 8, 16. With 10 letters, it’s 1,024 rows, which is why computers do the big ones. The chips inside them are built from these same few signs.' },
				{ heading: 'Three kinds of statement' },
				{ list: ['<b>Always true</b> (a tautology). “It’s raining or it isn’t.” You can’t argue with it, but it tells you nothing about the weather.', '<b>Never true</b> (a contradiction). “It’s raining and it isn’t.”', '<b>It depends</b>. These are the ones that say something about the world.'] },
				{ text: 'A table can test an argument as well. List every case, look at the rows where all the premises are true, and check that the conclusion is true there too. One bad row, and it isn’t valid.' },
			], check: { ask: 'How do you use a table to test if an argument is valid?', choices: [['Look for a row with true premises and a false conclusion', true, 'If there isn’t one, there’s no way out, and it’s valid.'], ['Check that every row is true', false, 'Only the rows where the premises are true matter.'], ['Check that the conclusion is true in one row', false, 'One good row doesn’t rule out a bad one.']] }, practice: ['tables'], tool: 'table' },
			{ id: 'alike', title: 'Saying the same thing', about: 'Different words, same meaning', parts: [
				{ text: 'Two statements <b>mean the same</b> in logic if they’re true in exactly the same cases. Put their columns side by side, and see if they match.' },
				{ explore: 'alike', start: { what: 'both' } },
				{ heading: 'The two that matter most' },
				{ text: 'These are De Morgan’s laws. When a “not” goes inside the brackets, it lands on both parts, and <b>the “and” and the “or” trade places</b>:' },
				{ list: ['<b>¬(P ∧ Q)</b> is <b>¬P ∨ ¬Q</b>. Not both: at least one is missing.', '<b>¬(P ∨ Q)</b> is <b>¬P ∧ ¬Q</b>. Neither: both are missing.'] },
				{ text: 'People get this wrong in rules, contracts and computer code all the time. “Not open Saturday and Sunday”: closed for one of them, or both? “Closed Saturdays. Closed Sundays.” leaves no doubt.' },
				{ text: 'An “if” can be written without an “if”, too: <b>P → Q</b> is <b>¬P ∨ Q</b>. “If you’re late, call” is the same as “be on time, or call”.' },
			], check: { ask: '“It’s false that he’s tall and rich.” What do you know?', choices: [['He’s not tall, or not rich, or neither', true, 'At least one part fails. You don’t know which one.'], ['He’s not tall, and not rich', false, 'That’s too strong. Only one has to fail.'], ['He’s tall, but not rich', false, 'It doesn’t say which part is false.']] }, practice: ['alike'], tool: 'same' },
		] },
		{ title: 'Proof', lessons: [
			{ id: 'moves', title: 'Good moves, and their lookalikes', about: 'Two that work, two that don’t', parts: [
				{ text: 'You don’t need a table for every argument. A few shapes come up again and again, so it pays to know them on sight. Two of them work. Two only look like they do.' },
				{ explore: 'moves', start: { what: 'ponens' } },
				{ text: 'The lookalikes are the most common mistake in all of reasoning. “If I had the flu, I’d be tired. I’m tired. So I have the flu.” There are a hundred other reasons to be tired.' },
				{ text: 'The lookalikes aren’t always worthless. If the flu is going around, being tired does make it a bit more likely. That’s evidence, and it has a lesson of its own. It just isn’t proof.' },
				{ heading: 'More moves that work' },
				{ list: ['<b>A chain of ifs:</b> if P then Q, and if Q then R. So if P, then R.', '<b>Ruling one out:</b> P or Q. Not P. So Q. This is how Sherlock Holmes, Sudoku and electricians work.', '<b>Two roads, one end:</b> P or Q. Either one leads to R. So R.'] },
			], check: { ask: 'If a hole hits the vein, there’s quartz in the core. There’s no quartz. What follows?', choices: [['It missed the vein', true, 'That’s modus tollens. The thing that should have followed didn’t.'], ['Nothing', false, 'If it had hit, there would be quartz.'], ['There’s no vein', false, 'There might be one. This hole just didn’t hit it.']] }, practice: ['moves'], tool: 'argument' },
			{ id: 'proof', title: 'Building a proof', about: 'Small steps you can’t argue with', parts: [
				{ text: 'A <b>proof</b> is a chain of small steps. Each one is either a premise, or follows from earlier ones by a move that works. If you accept the start, you’re carried to the end.' },
				{ heading: 'Supposing the opposite' },
				{ text: 'The cleverest kind is <b>proof by contradiction</b>. Suppose that what you want to prove is false. Follow where it leads. If it leads to nonsense, then what you supposed was wrong.' },
				{ explore: 'proof', start: { step: 1 } },
				{ text: 'You do this without thinking. “If he’d come home, his boots would be by the door. They aren’t.” Suppose he came home, get something false, and so he didn’t.' },
				{ heading: 'Tips for finding one' },
				{ list: ['<b>Work from both ends.</b> Ask what you can get from what you have, and what you’d need to get what you want.', '<b>Take cases.</b> If it’s P or Q, show it works for each.', '<b>Look for a counterexample as well.</b> If you can’t prove it, maybe it’s false.'] },
				{ text: 'Proof is what makes math different from science. A million examples of something being true don’t prove it. In 1769, Euler guessed that at least four fourth powers are needed to add up to another one. It took until 1986 to find that three can do it, with numbers up to 20 million.' },
			], check: { ask: 'You suppose something, and it leads to a contradiction. What have you shown?', choices: [['What you supposed is false', true, 'As long as every step was sound, the only thing left to blame is what you supposed.'], ['Logic has a flaw', false, 'The steps are fine. It’s what you fed them that’s wrong.'], ['What you supposed is true', false, 'It led to nonsense, so it’s the opposite.']] }, practice: ['follows'], tool: 'argument' },
		] },
		{ title: 'Sets and quantifiers', lessons: [
			{ id: 'groups', title: 'Groups and circles', about: 'All dogs, no dogs, some dogs', parts: [
				{ text: 'A letter for each statement can’t see inside it. “All dogs are animals” and “Rex is a dog” share the word dog, and that’s what makes the argument work. So draw each group as a circle.' },
				{ explore: 'groups', start: { what: 'all' } },
				{ text: 'These are <b>Venn diagrams</b>. Stripes mean nothing is there. An X means something is. Anywhere blank, we don’t know.' },
				{ text: 'With three circles you can test an argument about three groups. Draw the premises. Then see if the conclusion is already on the page. If you’d have to add something, it doesn’t follow. Aristotle worked out which ones do more than 2,300 years ago.' },
				{ heading: 'What “some” means' },
				{ text: '<b>Some</b> means at least one. It could be one, and it could be all. If I say “some of the eggs are broken”, you’d guess that not all are. But that’s manners, not logic.' },
				{ text: 'And “all” doesn’t promise that there are any. “All trespassers will be fined” can be true with no trespassers. That’s sort of the hope.' },
			], check: { ask: 'All geologists like rocks. Some people who like rocks are climbers. Are some geologists climbers?', choices: [['It doesn’t follow', true, 'The rock lovers who climb might all be from outside of geology.'], ['Yes', false, 'It may well be true, but not because of this. The climbers might not be geologists.'], ['No', false, 'It doesn’t rule it out. It just doesn’t settle it.']] }, practice: ['venn'], tool: 'groups' },
			{ id: 'order', title: 'Every and some', about: 'Where the order matters', parts: [
				{ text: 'Modern logic has two signs for how many. <b>∀</b> is “for every”, and <b>∃</b> is “there is at least one”.' },
				{ heading: 'Saying no to them' },
				{ list: ['The opposite of <b>“all are”</b> is <b>“at least one isn’t”</b>. It isn’t “none are”.', 'The opposite of <b>“some are”</b> is <b>“none are”</b>. It isn’t “some aren’t”.'] },
				{ text: 'So an “all” is easy to break and hard to prove. One case against it is enough. A “there is one” is the reverse. One case proves it, and to break it you’d have to look everywhere.' },
				{ heading: 'Order' },
				{ explore: 'order', start: { what: 'each' } },
				{ text: '“Every minute, someone is born in this city.” It isn’t the same person every minute. English hides the order, and jokes like that depend on it. So do real mistakes: “every problem has a solution” doesn’t mean there’s one solution to every problem.' },
				{ text: 'The one-for-everybody version is always stronger. If one friend works for all, then all have a friend. It doesn’t go the other way.' },
			], check: { ask: 'Someone says “all contracts have a hidden fee.” What’s the least it would take to prove them wrong?', choices: [['One contract without a hidden fee', true, 'A single case breaks an “all”.'], ['Showing that no contract has one', false, 'That would do it, but it’s far more than you need.'], ['Showing that most don’t', false, 'One is enough.']] }, practice: ['nots'] },
			{ id: 'needed', title: 'Needed and enough', about: 'Two words that end many arguments', parts: [
				{ text: 'Two questions sort out a lot of muddles. Is it <b>needed</b> (necessary)? And is it <b>enough</b> (sufficient)?' },
				{ explore: 'needed', start: { what: 'fire' } },
				{ list: ['P is <b>enough</b> for Q: if P, then Q. Having P gets you Q.', 'P is <b>needed</b> for Q: if Q, then P. No P means no Q.', '<b>Both:</b> P if and only if Q, written P ↔ Q.'] },
				{ text: 'They’re the same arrow, read from each end. If being in Regina is enough to be in Canada, then being in Canada is needed to be in Regina.' },
				{ heading: '“If” and “only if”' },
				{ text: '“You can vote <b>only if</b> you’re 18” means being 18 is needed. It doesn’t say that every 18-year-old can. “<b>If</b> you’re 18, you can vote” says being 18 is enough. That’s a different rule, and it’s wrong: you have to be a citizen too.' },
				{ text: 'Listen for this in arguments about causes. “Plenty of smokers never get lung cancer” shows that smoking isn’t <b>enough</b>. “Some people who never smoked got it” shows it isn’t <b>needed</b>. Neither one shows that it isn’t a cause.' },
			], check: { ask: 'A job says: “You’ll be hired only if you have a licence.” You have a licence. Will you be hired?', choices: [['Not for sure', true, 'It’s needed. It never says that it’s enough.'], ['Yes', false, 'That would be “if you have a licence, you’ll be hired”.'], ['No', false, 'You might be. You’ve got one of the things you need.']] }, practice: ['needed'] },
		] },
		{ title: 'Everyday reasoning', lessons: [
			{ id: 'fallacies', title: 'Fallacies', about: 'Bad arguments that feel good', parts: [
				{ text: 'A <b>fallacy</b> is a mistake in reasoning that’s common enough to have a name. They work because each one looks like something sensible.' },
				{ explore: 'fallacy', start: { what: 'straw' } },
				{ text: 'There are more in Practice: ones about proof, about what’s already been spent, and about “you do it too”.' },
				{ heading: 'Use them with care' },
				{ text: 'Shouting “straw man!” isn’t an answer. Say what’s wrong in plain words: “that isn’t what I said, I said this.” It’s kinder, and it works better.' },
				{ text: 'And a bad argument can still have a true conclusion. If someone says the Earth is round because their horoscope told them, it’s still round. Thinking that a bad argument proves its conclusion false is a mistake of its own: the <b>fallacy fallacy</b>.' },
				{ text: 'The best use for this list is on yourself. We’re quick to see the holes in what we don’t like, and slow to see them in what we do.' },
			], check: { ask: 'Someone’s argument is a clear fallacy. What do you know about their conclusion?', choices: [['Nothing yet', true, 'They haven’t backed it up. It could still be true for some other reason.'], ['It’s false', false, 'That’s the fallacy fallacy. People give bad reasons for true things all the time.'], ['It’s probably true', false, 'They’ve given you no reason to think so.']] }, practice: ['fallacies'] },
			{ id: 'causes', title: 'What causes what', about: 'Two things that go together', parts: [
				{ text: 'On days when more ice cream is sold, more people drown. That’s true. So what’s going on? When two things go together, there are always a few possible reasons.' },
				{ explore: 'cause', start: { what: 'real' } },
				{ text: 'There’s one more: <b>we only see some of them</b>. In the Second World War, planes came back with bullet holes in the wings and tail, and few in the engines. The army wanted armour where the holes were. Abraham Wald said to put it where they weren’t. The planes hit in the engines hadn’t come back.' },
				{ heading: 'How to find a real cause' },
				{ list: ['<b>Change one thing on purpose</b>, by the flip of a coin, and see what happens. That’s an experiment.', 'If you can’t, <b>compare like with like</b>: days with the same heat, people of the same age.', 'Check that the cause <b>comes first</b>, that <b>more of it does more</b>, and that there’s a way it <b>could</b> work.'] },
				{ text: 'Nobody ever ran an experiment that forced people to smoke for thirty years. The case was built from the other two, by many people, over decades. That’s slower, but it can be just as solid.' },
			], check: { ask: 'People who eat breakfast do better at school. What should you ask first?', choices: [['What else is different about them?', true, 'More sleep, more money, a calmer home: any of those could be behind both.'], ['Which breakfast is best?', false, 'That takes for granted that breakfast is the cause.'], ['How can we get everyone to eat it?', false, 'It might help. But you don’t know that it’s the breakfast yet.']] }, practice: ['causes'] },
			{ id: 'evidence', title: 'Weighing evidence', about: 'How much should a clue change your mind?', parts: [
				{ text: 'Proof is rare. Mostly we get clues, and each one should move us a little. How much? It depends on two things: how sure you were before, and <b>how much likelier the clue is if you’re right than if you’re wrong</b>.' },
				{ explore: 'evidence', start: { before: 5, right: 90, wrong: 10 } },
				{ text: 'With 5% ore and a beeper that’s right nine times in ten, two beeps in three are <b>false alarms</b>. There’s so much more plain rock that even its few mistakes swamp the real thing.' },
				{ text: 'Leaving out where you started is called <b>base rate neglect</b>, and trained people do it too. The rule for doing it right is Bayes’ rule. It’s in the <a href="/guides/math/">Math Guide</a> as well.' },
				{ heading: 'Without the numbers' },
				{ list: ['<b>Ask “compared to what?”</b> A clue you’d see either way tells you nothing.', '<b>Start from how common it is.</b> When you hear hooves in Saskatchewan, think horses, not zebras.', '<b>Big claims need strong clues.</b> A small one won’t move you far from “very unlikely”.', '<b>Not finding something counts</b>, if you looked where it should be.', '<b>Two clues from one source are one clue.</b>'] },
				{ text: 'Changing your mind by the right amount is the whole skill. Not at all is stubborn. All the way, for every new clue, is gullible.' },
			], check: { ask: 'Your friend says his dog barks before every storm. What do you most need to know?', choices: [['How often it barks with no storm', true, 'If it barks all day, every day, then it barks before every storm too.'], ['How loud it barks', false, 'That doesn’t tell you how well it goes with storms.'], ['How many storms there were', false, 'Useful, but if it’s always barking, no number of storms would mean a thing.']] }, practice: ['evidence'], tool: 'evidence' },
		] },
	];
	const LIST = PARTS.flatMap(({ lessons }) => lessons);
	return { PARTS, LIST, find: id => LIST.find(lesson => lesson.id === id) };
})();
