// The philosophers, and what they're known for. To correct or add one, this is the place: the lessons, problems and tools
// all read it. Years before the common era are minus numbers, and old ones are rounded. Nothing here touches the page.
const Thinkers = (function () {
	const FIELDS = { know: 'Knowing', real: 'What there is', right: 'Right and wrong', live: 'How to live', rule: 'Politics and justice', mind: 'Mind', faith: 'God and religion', reason: 'Logic and language' };
	const LIST = [
		['Confucius', -551, -479, 'China', ['right', 'live'], 'Become good through practice, respect and doing your part. Don’t do to others what you wouldn’t want.', 'Analects'],
		['Laozi', -500, -430, 'China', ['live', 'real'], 'The Way can’t be put into words. Stop forcing things, and act like water.', 'Tao Te Ching'],
		['The Buddha', -480, -400, 'India', ['live', 'mind'], 'Suffering comes from craving. There’s no fixed self to cling to, and there’s a path out.', 'Early discourses'],
		['Socrates', -470, -399, 'Greece', ['know', 'live'], 'An unexamined life isn’t worth living. Keep asking until you find out what you don’t know.', 'Plato’s Apology, since he wrote nothing himself'],
		['Plato', -428, -348, 'Greece', ['real', 'know', 'rule'], 'What we see are shadows. The real things are perfect Forms that only reason can reach.', 'The Republic'],
		['Aristotle', -384, -322, 'Greece', ['right', 'reason', 'real'], 'Virtue is a habit, and it usually lies between two extremes. To flourish is to use your powers well.', 'Nicomachean Ethics'],
		['Mencius', -372, -289, 'China', ['right'], 'People are born with the seeds of goodness, and they need looking after.', 'Mencius'],
		['Zhuangzi', -369, -286, 'China', ['live', 'know'], 'Am I a man who dreamed he was a butterfly, or a butterfly dreaming he’s a man?', 'Zhuangzi'],
		['Epicurus', -341, -270, 'Greece', ['live', 'real'], 'A good life is a calm one: friends, simple pleasures, and no fear of death.', 'Letters'],
		['Epictetus', 50, 135, 'Rome', ['live'], 'Some things are up to you, and some aren’t. Put your heart only in the first.', 'Handbook'],
		['Marcus Aurelius', 121, 180, 'Rome', ['live'], 'You have power over your mind, and not over events.', 'Meditations'],
		['Nagarjuna', 150, 250, 'India', ['real', 'know'], 'Nothing stands on its own. Everything is empty of a separate self, even this idea.', 'Root Verses on the Middle Way'],
		['Augustine', 354, 430, 'North Africa', ['faith', 'mind'], 'Evil isn’t a thing. It’s a lack of good, and it comes from free will turned the wrong way.', 'Confessions'],
		['Shankara', 700, 750, 'India', ['real', 'faith'], 'There’s only one reality. The self in you and the ground of everything are the same.', 'Commentaries on the Upanishads'],
		['Avicenna', 980, 1037, 'Persia', ['mind', 'faith'], 'Picture a man floating in the dark who feels nothing. He would still know that he exists.', 'The Book of Healing'],
		['Averroes', 1126, 1198, 'Spain', ['faith', 'reason'], 'Reason and faith can’t really clash, since truth doesn’t contradict truth.', 'The Decisive Treatise'],
		['Thomas Aquinas', 1225, 1274, 'Italy', ['faith', 'right'], 'Everything has a cause, so there must be a first one that nothing caused.', 'Summa Theologica'],
		['René Descartes', 1596, 1650, 'France', ['know', 'mind'], 'Doubt everything you can. One thing is left: I think, therefore I am.', 'Meditations on First Philosophy'],
		['Baruch Spinoza', 1632, 1677, 'Netherlands', ['real', 'faith'], 'God and nature are one thing. We’re free when we understand why we do what we do.', 'Ethics'],
		['John Locke', 1632, 1704, 'England', ['know', 'mind', 'rule'], 'The mind starts as a blank page. You’re the same person as long as you remember.', 'An Essay Concerning Human Understanding'],
		['David Hume', 1711, 1776, 'Scotland', ['know', 'right'], 'We never see a cause, only one thing after another. You can’t get an “ought” from an “is”.', 'An Enquiry Concerning Human Understanding'],
		['Immanuel Kant', 1724, 1804, 'Prussia', ['know', 'right'], 'Only act on a rule that you could want everyone to follow. Never treat people only as tools.', 'Groundwork of the Metaphysics of Morals'],
		['Mary Wollstonecraft', 1759, 1797, 'England', ['rule', 'right'], 'Women seem less rational only because they’ve been kept from learning.', 'A Vindication of the Rights of Woman'],
		['John Stuart Mill', 1806, 1873, 'England', ['right', 'rule'], 'Do what brings the most happiness. And leave people free, unless they harm others.', 'Utilitarianism'],
		['Søren Kierkegaard', 1813, 1855, 'Denmark', ['live', 'faith'], 'The biggest choices can’t be proved right first. You have to leap.', 'Either/Or'],
		['Friedrich Nietzsche', 1844, 1900, 'Germany', ['right', 'live'], '“God is dead”: the old basis for our values is gone, so we have to make new ones.', 'Thus Spoke Zarathustra'],
		['William James', 1842, 1910, 'United States', ['know', 'mind'], 'An idea’s truth shows in what difference it makes.', 'Pragmatism'],
		['Ludwig Wittgenstein', 1889, 1951, 'Austria', ['reason', 'mind'], 'What a word means is how it’s used. Many deep puzzles are knots in our language.', 'Philosophical Investigations'],
		['Karl Popper', 1902, 1994, 'Austria', ['know', 'rule'], 'You can’t prove a theory, but you can prove it wrong. If nothing could, it isn’t science.', 'The Logic of Scientific Discovery'],
		['Jean-Paul Sartre', 1905, 1980, 'France', ['live', 'mind'], 'You exist first, and make yourself what you are after. We’re “condemned to be free”.', 'Being and Nothingness'],
		['Hannah Arendt', 1906, 1975, 'Germany', ['rule', 'right'], 'Great evil can be done by ordinary people who have stopped thinking.', 'Eichmann in Jerusalem'],
		['Simone de Beauvoir', 1908, 1986, 'France', ['live', 'rule'], 'One isn’t born a woman, but becomes one. Being free means wanting others to be.', 'The Second Sex'],
		['Philippa Foot', 1920, 2010, 'England', ['right'], 'She gave us the runaway trolley, and brought virtue back into ethics.', 'Natural Goodness'],
		['John Rawls', 1921, 2002, 'United States', ['rule', 'right'], 'Choose the rules of society as if you didn’t know who you’d be in it.', 'A Theory of Justice'],
		['Robert Nozick', 1938, 2002, 'United States', ['rule'], 'If you got it fairly, it’s yours. Taking it to even things out is wrong.', 'Anarchy, State, and Utopia'],
		['Kwasi Wiredu', 1931, 2022, 'Ghana', ['rule', 'know'], 'Decide by talking until everyone can live with it. And test ideas from Africa and Europe alike.', 'Philosophy and an African Culture'],
		['Charles Taylor', 1931, null, 'Canada', ['rule', 'live'], 'We find out who we are with others, and need them to recognize it.', 'Sources of the Self'],
		['Peter Singer', 1946, null, 'Australia', ['right'], 'If you can stop something terrible at little cost, you should. Animals’ pain counts too.', 'Animal Liberation'],
		['Martha Nussbaum', 1947, null, 'United States', ['rule', 'right'], 'Ask what people are really able to do and be, and not only what they own.', 'Creating Capabilities'],
	].map(([name, born, died, where, fields, idea, work]) => ({ name, born, died, where, fields, idea, work })).sort((a, b) => a.born - b.born);
	const find = name => LIST.find(one => one.name === name), year = at => at < 0 ? `${-at} BCE` : String(at), dates = ({ born, died }) => `${year(born)} to ${died === null ? 'now' : year(died)}`, NOW = new Date().getFullYear();
	const alive = (one, at) => one.born <= at && at <= (one.died ?? NOW), shared = (a, b) => Math.min(a.died ?? NOW, b.died ?? NOW) - Math.max(a.born, b.born);

	// Ways to look at a hard choice: what each one asks, and who it's from
	const LENSES = [
		{ id: 'results', name: 'Results', who: 'Mill, Singer', asks: 'Which does the most good, for everyone it touches?', trap: 'It can say to harm a few for the sake of many. And you never know all the results.' },
		{ id: 'duty', name: 'Duty', who: 'Kant', asks: 'Which could you want everyone to do? Does either one use a person only as a tool?', trap: 'Duties can clash. And following a rule can lead somewhere terrible.' },
		{ id: 'character', name: 'Character', who: 'Aristotle, Confucius', asks: 'Which would a good, wise person do?', trap: 'Good people disagree. And it can be vague just when you need an answer.' },
		{ id: 'fair', name: 'Fairness', who: 'Rawls', asks: 'Which would you pick if you didn’t know which person in it you’d be?', trap: 'It’s hard to forget who you are. And it says little about people who are close to you.' },
		{ id: 'care', name: 'Care', who: 'Gilligan, Noddings', asks: 'Who depends on you here, and what do they need from you?', trap: 'It can favour people who are near over people who are far.' },
	];
	return { FIELDS, LIST, find, year, dates, alive, shared, LENSES, NOW };
})();
