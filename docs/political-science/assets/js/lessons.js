// The lessons, in order. Nothing here touches the page.
//   id, title, about     about is the line under its name in the list
//   parts                what's in it, top to bottom: { text }, { heading }, { list } or
//                        { explore, start }: something to play with, from explorers.js
//   check                a question at the end: ask, and choices as [text, isRight, why]
//   practice, tool       the kinds of problem, and the tool, that go with it
const Lessons = (function () {
	const PARTS = [
		{ title: 'Power and the state', lessons: [
			{ id: 'power', title: 'Power', about: 'Who gets what, and why others go along', parts: [
				{ text: '<b>Politics</b> is how a group of people who disagree make decisions that bind all of them. A family does it. So does a curling club. Political science studies it, mostly in countries.' },
				{ text: 'At the centre is <b>power</b>: getting others to do what they wouldn’t have done. It has more than one face.' },
				{ list: ['<b>Winning the decision.</b> The vote goes your way.', '<b>Setting the agenda.</b> The thing you don’t like never comes to a vote.', '<b>Shaping what people want.</b> Nobody even thinks to ask.'] },
				{ heading: 'Why people obey' },
				{ text: 'Force is a costly way to rule. It’s far cheaper if people think you have the <b>right</b> to. Power that’s accepted as rightful is <b>authority</b>, and the acceptance is called <b>legitimacy</b>. Max Weber, around 1919, saw three kinds.' },
				{ explore: 'authority', start: { what: 'custom' } },
				{ text: 'You can see how much it matters when it’s lost. In 1989, governments across Eastern Europe had all their police and tanks, and fell in weeks. People had stopped believing, and then they noticed that everyone else had, too.' },
			], check: { ask: 'A new prime minister that you voted against raises your taxes, and you pay. Why does that work?', choices: [['You accept that they won fairly', true, 'That’s legitimacy: you can hate the decision and still accept the right to make it.'], ['You agree with it', false, 'You don’t have to. That’s the clever part.'], ['Police are watching you', false, 'There are far too few of them for that.']] }, practice: ['power'] },
			{ id: 'state', title: 'State, nation, government', about: 'Three words that get mixed up', parts: [
				{ text: 'People say “the country” for all three. They’re different things, and mixing them up causes real trouble.' },
				{ explore: 'layers', start: { what: 'state' } },
				{ text: 'Weber’s definition of the <b>state</b> is the famous one: it’s whoever has the <b>only rightful use of force</b> in a territory. If you lock someone in your basement, it’s a crime. If a court does it, it’s a sentence.' },
				{ heading: 'Nations' },
				{ text: 'A <b>nation</b> is a people who feel that they’re one. Benedict Anderson called it an “imagined community”: you’ll never meet most of its members, but you feel tied to them. It’s newer than it looks. In 1789, fewer than half the people in France spoke French.' },
				{ text: 'The idea that every nation should have its own state redrew the map of the world. It freed colonies. It also drove people from their homes, wherever two nations lived on the same land.' },
				{ text: '<b>Sovereignty</b> is the claim that nobody outside has a say. It’s a claim, more than a fact. Treaties, markets, climate and big neighbours all get a say.' },
			], check: { ask: 'A diplomat says: “We have no quarrel with the people, only with the government.” What are they separating?', choices: [['The government from the nation', true, 'Governments change. The people will still be there to deal with.'], ['The state from its army', false, 'The army is part of the state.'], ['The nation from its history', false, 'Nobody can manage that.']] }, practice: ['states'] },
			{ id: 'regimes', title: 'Kinds of rule', about: 'It’s a slope, and not two boxes', parts: [
				{ text: 'Who can be thrown out, and how? That’s the quickest way to tell one <b>regime</b> from another. A <b>democracy</b> is a system where the people in charge can lose an election, and leave.' },
				{ explore: 'regimes', start: { what: 'liberal' } },
				{ text: 'Voting alone isn’t enough. An election only means something if people can speak, organize, get news, and count on the count.' },
				{ heading: 'How they change' },
				{ text: 'Democracy has come in waves: after 1918, after 1945, and from 1974 to the 1990s. Each time, some of it washed back out. These days it’s rarely tanks in the street. It’s an <b>elected leader</b> who bends the courts, then the press, then the rules for the next election, one legal step at a time.' },
				{ heading: 'Is democracy better?' },
				{ list: ['<b>For:</b> it treats people as equals, gets rid of bad rulers without blood, and makes famines and wars between democracies rare.', '<b>Against:</b> it can be slow and short-sighted, voters often know little, and a majority can be cruel.', '<b>Churchill’s answer</b>, in 1947: it’s the worst form of government, except for all the others that have been tried.'] },
			], check: { ask: 'Which one tells you the most about whether a country is a democracy?', choices: [['Whether a ruling party has ever lost and left', true, 'That’s the real test. Anyone can hold a vote.'], ['Whether it calls itself one', false, 'North Korea is officially the Democratic People’s Republic.'], ['Whether it holds elections', false, 'Nearly all countries do. Many of them don’t matter.']] }, practice: ['regimes'] },
		] },
		{ title: 'Political ideas', lessons: [
			{ id: 'contract', title: 'Why have a government?', about: 'Hobbes, Locke and Rousseau', parts: [
				{ text: 'Imagine there’s no government at all. No police, no courts, no laws. What’s life like? And what would you give up to get out of it? This is the <b>social contract</b>, and three people gave three famous answers.' },
				{ explore: 'contract', start: { what: 'hobbes' } },
				{ text: 'Their arguments are still running. When someone says “without order there’s nothing”, that’s Hobbes. “It’s my right”, that’s Locke. “We’re all in this together”, that’s Rousseau.' },
				{ heading: 'Who was left out' },
				{ text: 'The contract was supposed to be with everyone, but it wasn’t. Women, the enslaved, workers with no property and colonized peoples weren’t asked. <b>Mary Wollstonecraft</b> pointed this out in 1792. If rights come from reason, she said, then women have them. Much of politics since has been about widening who counts.' },
				{ heading: 'And others' },
				{ text: '<b>Machiavelli</b> told rulers how power really works, and not how it ought to. <b>Montesquieu</b> said to split it up. <b>Burke</b> said to be careful what you tear down. <b>Marx</b> said that the state serves whoever owns things. <b>Mill</b> said to leave people alone unless they harm others.' },
			], check: { ask: 'The American Declaration says people may “alter or abolish” a government that breaks their rights. Whose idea is it?', choices: [['Locke’s', true, 'Nearly word for word in places.'], ['Hobbes’s', false, 'He thought that revolt was worse than nearly any ruler.'], ['Machiavelli’s', false, 'He was giving advice to the ruler.']] }, practice: ['thinkers'] },
			{ id: 'ideologies', title: 'Ideologies', about: 'Seven ways to see it, each at its best', parts: [
				{ text: 'An <b>ideology</b> is a bundle of ideas about how society works, what’s wrong with it, and what to do. Everyone has some of one, whether they know it or not.' },
				{ text: 'Here’s each one the way its own supporters would put it, along with the worry you’ll hear most. The aim isn’t to pick a winner. It’s to be able to <b>explain each one so well that its believers would nod</b>.' },
				{ explore: 'ideology', start: { what: 'liberal' } },
				{ text: 'Most parties, and most people, mix a few. A “liberal conservative” isn’t a contradiction. Nor is a green nationalist.' },
				{ heading: 'And the extremes' },
				{ text: '<b>Fascism</b> puts the nation and its leader above everything, scorns democracy, and glorifies force. <b>Soviet-style communism</b> put the party above everything, in the name of equality. They hated each other, and in power they killed on a scale of millions. Both had a lot of ordinary supporters who thought they were on the right side.' },
				{ text: 'Be careful with those words. Calling every strict policy “fascist”, or every tax “communist”, wears them out for when they’re needed.' },
			], check: { ask: 'What do liberals and conservatives in countries like Canada mostly agree on?', choices: [['Elections, rights and the rule of law', true, 'They argue inside a shared frame. That’s easy to miss when they’re shouting.'], ['Nothing', false, 'Compare either one to a fascist or a communist party.'], ['Taxes', false, 'That’s one of the things they argue about.']] }, practice: ['ideologies'] },
			{ id: 'spectrum', title: 'Left, right, and off the line', about: 'Useful, and never enough', parts: [
				{ text: 'In the French assembly of 1789, the king’s supporters sat on the right, and those who wanted change sat on the left. The words stuck.' },
				{ explore: 'compass', start: { what: 'line' } },
				{ text: 'What’s “left” or “right” shifts with the time and place. Public health care is a left-wing idea in the United States, and something that most Conservatives in Canada or Britain promise to protect.' },
				{ heading: 'What people are really like' },
				{ text: 'Politicians and keen followers line up neatly. Most others don’t. Ask ordinary people about ten issues, and you’ll find <b>a mix</b>, often a strong one. Many who call themselves “moderate” hold firm views that just don’t come as a set.' },
				{ text: 'And we tend to be wrong about the other side. In study after study, people think that their opponents are <b>more extreme, and more hostile, than they really are</b>. The people who follow politics most closely are often the most wrong.' },
			], check: { ask: 'Why do people use a left-right line at all, if it’s so rough?', choices: [['It’s a quick map, and good enough for many things', true, 'All maps leave things out. The trouble starts when you forget that.'], ['Because it’s exact', false, 'It’s anything but.'], ['Because the law requires it', false, 'No law does.']] }, practice: ['spectrum'] },
		] },
		{ title: 'Institutions', lessons: [
			{ id: 'systems', title: 'Parliament or president', about: 'Who picks the leader, and who can fire them', parts: [
				{ text: 'There are two main designs for a democracy, and some mixtures.' },
				{ explore: 'systems', start: { what: 'parliament' } },
				{ heading: 'Which is better?' },
				{ list: ['<b>Parliaments</b> can act fast, and drop a failing leader any day. But a big majority has few brakes, and a small one can keep falling.', '<b>Presidents</b> give a clear choice and a steady term. But a bad one is hard to remove, and two branches with their own mandates can lock up.'] },
				{ text: 'Juan Linz argued in 1990 that presidential systems break down into dictatorships more often. That’s true of the record, but many of them were in Latin America during the Cold War, where a lot was going wrong. Scholars still argue about it.' },
				{ heading: 'Head of state, head of government' },
				{ text: 'In a presidential system, one person is both. In a parliament they’re split: a <b>king or a president</b> cuts ribbons and stands for everyone, and a <b>prime minister</b> does the arguing. You can despise the one without insulting the other.' },
			], check: { ask: 'Halfway through a term, most people want the leader gone. Where is it easier?', choices: [['In a parliament', true, 'Their own party can do it in an afternoon. Britain had three prime ministers in 2022.'], ['With a president', false, 'It takes an impeachment. No U.S. president has ever been removed by one.'], ['The same in both', false, 'It’s one of the biggest differences.']] }, practice: ['systems'] },
			{ id: 'federal', title: 'Sharing power out', about: 'Federal countries, and the rest', parts: [
				{ text: 'Should one capital decide for everyone? In a <b>unitary</b> state, it does, though it may lend some power to regions. In a <b>federation</b>, the constitution gives each level its own powers, and neither can take the other’s.' },
				{ explore: 'countries', start: { by: 'shape' } },
				{ list: ['<b>For:</b> regions can be different, try things out, and check the centre. It can hold together peoples who’d otherwise split.', '<b>Against:</b> it’s slow, costs more, and lets each level blame the other. Your rights may depend on where you live.'] },
				{ text: 'Federations always argue about <b>money</b>. One level has the taxes and the other has the bills. Watch who pays, and with what strings, and you’ll understand most of it.' },
				{ text: 'The <b>European Union</b> doesn’t fit either box. Its 27 members are sovereign states that have pooled some of that sovereignty, on things like trade and farming. Any of them can leave, and in 2020 one did.' },
			], check: { ask: 'Medicare began in one province and spread to the rest. What does that show?', choices: [['Regions can work as test labs', true, 'If it had failed, only one province would have paid for it.'], ['Provinces should run everything', false, 'One example doesn’t show that.'], ['Federations are always faster', false, 'They’re usually slower.']] }, practice: ['federal'] },
			{ id: 'courts', title: 'Rules for the rulers', about: 'Constitutions, courts and rights', parts: [
				{ text: 'What stops a leader from simply doing as they please? A <b>constitution</b> sets out who can do what, and what nobody can. But paper doesn’t enforce itself. The Soviet Union’s promised free speech.' },
				{ text: 'The <b>rule of law</b> means that the rules bind everyone, the ruler most of all. It helps to split the work three ways.' },
				{ explore: 'branches', start: { what: 'none' } },
				{ text: 'Parliaments blur the first two, since the cabinet sits in the legislature. That puts more weight on courts, the press, the opposition and custom.' },
				{ heading: 'Judges and democracy' },
				{ text: 'In many countries, courts can strike down a law. Is that good?' },
				{ list: ['<b>Yes:</b> a majority shouldn’t be able to vote away a minority’s rights. Someone who isn’t up for election has to be able to say so.', '<b>No:</b> on questions where good people disagree, why should a few judges decide, and not millions of voters?'] },
				{ text: 'Most countries try to split the difference. In Canada, a government can answer back, by showing that a limit is reasonable, or by using the notwithstanding clause.' },
			], check: { ask: 'A president loses in court, and says “the judges have no army”. What’s being tested?', choices: [['Whether people will still treat the ruling as binding', true, 'Courts run on legitimacy. It works as long as enough people insist on it.'], ['Whether the judges are clever', false, 'It isn’t about their reasoning any more.'], ['The army', false, 'It might come to that. Then it’s already gone badly wrong.']] }, practice: ['courts'] },
		] },
		{ title: 'Elections', lessons: [
			{ id: 'votes', title: 'Turning votes into seats', about: 'Same votes, different winners', parts: [
				{ text: 'Here are 100 seats and four parties. The votes stay exactly the same. Only the <b>way of counting</b> changes.' },
				{ explore: 'seats', start: { what: 'first' } },
				{ list: ['<b>Most votes wins</b> in each seat: Canada, the U.K., the U.S., India.', '<b>Two rounds:</b> the top ones run again. France.', '<b>Proportional:</b> seats match votes, from party lists. Most of Europe and Latin America.', '<b>Mixed:</b> you vote for a local member and a party. Germany and New Zealand top up the seats so the total matches. Japan just adds the two.'] },
				{ heading: 'What you gain, and what you give up' },
				{ text: 'No system does everything. Do you want <b>seats that match votes</b>? A <b>local member</b> who answers to you? <b>One party</b> that you can hold to account? You can’t have all three in full.' },
				{ text: 'Supporters of “most votes wins” like that it’s simple, local and decisive. Supporters of proportional systems like that fewer votes are wasted and more voices are heard. In Canada, B.C., Ontario and P.E.I. have all held votes on changing. None has gone through, though a couple came close.' },
			], check: { ask: 'Under “most votes wins”, which small party does better?', choices: [['One with all of its support in one region', true, 'It comes first in those seats. The Bloc Québécois shows how.'], ['One with support spread evenly', false, 'It comes third everywhere, and gets nothing.'], ['It makes no difference', false, 'It makes all the difference.']] }, practice: ['sharing', 'voteways'], tool: 'seats' },
			{ id: 'ranked', title: 'When people rank', about: 'Five fair ways to count, and different winners', parts: [
				{ text: 'What if voters could put everyone in order? You learn more about what they want. But then you have to decide how to add it up.' },
				{ explore: 'campus', start: { what: 'most' } },
				{ text: 'Every one of those is a sensible method. They don’t agree. <b>Who wins depends on how you count</b>, as well as on what people think.' },
				{ list: ['<b>Instant runoff</b> drops the last and moves their votes, until someone has half. Australia uses it. So do most Canadian parties, to pick a leader.', '<b>Points</b> (Borda) reward being widely liked.', '<b>Head to head</b> (Condorcet) asks who would beat each of the others alone. Sometimes nobody does.'] },
				{ heading: 'It can go in circles' },
				{ text: 'Three voters rank three options: ABC, BCA, CAB. Two of three prefer A to B. Two prefer B to C. And two prefer <b>C to A</b>. The group goes around in a circle, though each person made perfect sense.' },
				{ text: 'In 1951, <b>Kenneth Arrow</b> proved that it can’t be fixed. With three or more options, no way of adding up rankings can meet a short list of fair-sounding rules all at once. It won him a Nobel Prize. It doesn’t mean that voting is pointless. It means there’s always a choice to make about what kind of fair you want.' },
			], check: { ask: 'Your favourite can’t win, so you vote for your second choice to stop your last. What is it?', choices: [['Strategic voting', true, 'It makes sense, and it means that the count doesn’t show what people really want. No system is fully free of it.'], ['Fraud', false, 'It’s your vote. Use it how you like.'], ['A wasted vote', false, 'It’s how people avoid wasting one.']] }, practice: ['ranking'], tool: 'ranked' },
			{ id: 'districts', title: 'Where the lines go', about: 'How to win with fewer votes', parts: [
				{ text: 'If each area elects one person, then <b>whoever draws the areas</b> has a lot of power. Here are 25 voters. Nobody moves, and nobody changes their mind.' },
				{ explore: 'districts', start: { what: 'fair' } },
				{ text: 'Doing this on purpose is called <b>gerrymandering</b>. There are two tricks: <b>pack</b> the other side’s voters into a few districts, and <b>crack</b> the rest so they’re never quite enough.' },
				{ heading: 'Who draws them?' },
				{ text: 'In Canada, independent commissions have, since 1964. In much of the United States, the party in power does, and both parties have done it. As one saying goes, voters are supposed to choose their politicians, and not the other way around.' },
				{ heading: 'It isn’t always a plot' },
				{ text: 'City voters are often packed together all by themselves, so a party of the cities can waste votes on any map. To tell a trick from bad luck, researchers have a computer draw <b>thousands of neutral maps</b>. If the real one is far outside all of them, someone was busy.' },
			], check: { ask: 'You want to rig a map against a party with 45% support. What do you do?', choices: [['Pack some of its voters, and spread the rest thin', true, 'It wins a couple of districts by miles, and narrowly loses all the others.'], ['Give it one big district of its own', false, 'That’s the packing half. You’d want to crack the rest, too.'], ['Make every district identical', false, 'Then it loses all of them, true. But you can’t usually, since people live where they live.']] }, practice: ['districts'] },
			{ id: 'parties', title: 'Parties and coalitions', about: 'Why there are two, or ten', parts: [
				{ text: 'Parties turn millions of opinions into a few choices. Without them, every vote in a parliament would be a fresh negotiation among hundreds of people.' },
				{ heading: 'How many?' },
				{ text: 'The voting system matters a lot. With <b>one winner per seat</b>, small parties look like a wasted vote, so it tends toward two big ones. With <b>proportional</b> seats, there’s room for more. That’s Duverger’s law, and it’s more of a strong habit.' },
				{ heading: 'Racing to the middle' },
				{ text: 'With two parties, and voters along a line, where should you stand? The other one is a little to the right.' },
				{ explore: 'middle', start: { at: 20 } },
				{ text: 'That’s the <b>median voter</b> idea. It explains why two big parties can sound so alike. What pulls them apart again is their own members, their donors, and the need to get people off the couch to vote.' },
				{ heading: 'Governing together' },
				{ text: 'When nobody has a majority, parties either make a <b>coalition</b> and share the cabinet, or one governs in a <b>minority</b> and bargains for each vote. A party’s power then depends on <b>how often it’s needed</b>, and not on its size. A party with 5 seats can matter as much as one with 47.' },
			], check: { ask: 'Seats are 49, 48 and 3. How much bargaining power does the smallest have?', choices: [['The same as the others', true, 'Any two make a majority, and no one can do it alone. They’re all equally needed.'], ['3%', false, 'That’s its share of the seats, not of the power.'], ['None', false, 'It can put either of the others in charge.']] }, practice: ['parties'], tool: 'coalition' },
			{ id: 'polls', title: 'Polls', about: 'How 1,000 people can speak for 40 million', parts: [
				{ text: 'You don’t have to drink the whole pot to know if the soup is salty. You need one spoonful, if it’s <b>well stirred</b>. In a poll, stirring means picking people <b>at random</b>.' },
				{ explore: 'poll', start: { people: 1000, part: 40 } },
				{ text: 'The size of the country hardly matters. A thousand people do as well for Canada as they do for Regina. The <b>margin of error</b> only covers luck, though. It doesn’t cover:' },
				{ list: ['<b>Who wasn’t reached</b>, or hung up. These days, well over nine in ten do.', '<b>How it was asked.</b> “Welfare” and “help for the poor” get very different answers.', '<b>What people admit to.</b>', '<b>What changed</b> since.'] },
				{ heading: 'Reading one' },
				{ list: ['A 2-point lead with a 3-point margin is <b>not a lead</b> you can count on.', '<b>Average several polls.</b> One odd one is usually just odd.', 'Ask who paid, who was asked, when, and in what words.', 'An online “vote” where anyone can click <b>isn’t a poll</b>.'] },
			], check: { ask: 'A party goes from 31% to 33% in the same poll. The news says it’s “surging”. What do you think?', choices: [['It may be nothing', true, 'Two points is inside the usual margin. Wait and see if other polls agree.'], ['It’s surging', false, 'The same poll done twice on one day could differ by that much.'], ['Polls are useless', false, 'They’re quite good, if you don’t ask too much of them.']] }, practice: ['polls'], tool: 'poll' },
		] },
		{ title: 'Cooperation and international relations', lessons: [
			{ id: 'together', title: 'Why cooperation is hard', about: 'Games that explain a lot', parts: [
				{ text: 'Many problems in politics have the same shape. Everyone would be better off if everyone helped, and each one is better off <b>letting the others do it</b>. A <b>game</b> shows it in four boxes. The first number is yours, and the second is theirs. Higher is better.' },
				{ explore: 'game', start: { what: 'prisoner' } },
				{ text: 'The outlined box is where they end up: neither would gain by changing alone. It’s called a <b>Nash equilibrium</b>. In the first game, it’s the worst place for the two of them together.' },
				{ heading: 'Getting out of it' },
				{ list: ['<b>Meet again.</b> If you’ll play many times, helping pays, because cheating gets remembered.', '<b>Make a rule with teeth.</b> This is Hobbes’s whole case for government.', '<b>Talk, and trust.</b> Elinor Ostrom found villages that had shared water and pasture for centuries, with rules of their own.'] },
				{ heading: 'Who gets heard' },
				{ text: 'It also explains <b>lobbying</b>. A rule that costs you a dollar and earns a few firms millions will see the firms at every meeting, and you at none. <b>Small groups with a lot at stake</b> tend to beat big groups with a little at stake. It isn’t always corruption. It’s who bothered to come.' },
			], check: { ask: 'Why do countries find it so hard to cut emissions together?', choices: [['Each pays the cost of its own cuts, and shares the benefit with everyone', true, 'So each is tempted to let the others do it. It’s the prisoner’s dilemma with 195 players.'], ['Nobody believes there’s a problem', false, 'Nearly every government has signed on to it.'], ['There’s no way to cut', false, 'There are many ways. Agreeing on who pays is the hard part.']] }, practice: ['games', 'groups'], tool: 'game' },
			{ id: 'world', title: 'Between countries', about: 'A world with no one in charge', parts: [
				{ text: 'Inside a country, you can call the police. Between countries, there’s nobody to call. Political scientists call that <b>anarchy</b>. It doesn’t mean chaos. It means that no one is above the rest. How countries behave then has three classic answers.' },
				{ list: ['<b>Realism:</b> power and fear come first. Countries look after themselves.', '<b>Liberalism:</b> trade, democracy and shared rules can make peace pay.', '<b>Constructivism:</b> what countries want depends on who they think they are, and who they think you are.'] },
				{ explore: 'schools', start: { what: 'real' } },
				{ text: 'Each lights up something that the others miss. The invasion broke international law, and the UN’s members said so by 141 votes to 5. Explaining it isn’t excusing it.' },
				{ heading: 'What holds it together' },
				{ list: ['The <b>UN</b> has 193 members. Its General Assembly can only advise. The <b>Security Council</b> can order, but any of its five permanent members can veto.', '<b>Alliances:</b> in NATO, an attack on one is an attack on all.', '<b>International law</b> is followed most of the time, mostly because it’s useful. When a great power breaks it, there’s little anyone can do but make it costly.'] },
				{ text: 'One of the strongest patterns in the field: <b>settled democracies almost never fight wars with one another</b>. People agree on the pattern. They’re still arguing about why.' },
			], check: { ask: 'Two countries each arm only to defend themselves, and both feel less safe. What’s it called?', choices: [['The security dilemma', true, 'From outside, a shield looks a lot like a sword.'], ['Appeasement', false, 'That’s giving in to demands to avoid a war.'], ['The balance of trade', false, 'That’s about imports and exports.']] }, practice: ['world'] },
			{ id: 'evidence', title: 'How do they know?', about: 'Is it a science?', parts: [
				{ text: 'You can’t run the First World War again without the murder in Sarajevo. So how can anyone say what causes what?' },
				{ explore: 'cases', start: { what: 'five' } },
				{ list: ['<b>Compare a few cases closely.</b> Pick ones that are alike in most ways, and differ in one.', '<b>Count many.</b> Statistics across countries and years.', '<b>Experiment.</b> Send letters to half the voters, picked by a coin toss, and see who turns out.', '<b>Look for accidents.</b> A border drawn with a ruler, or a rule that starts at a certain town size, can work like an experiment.'] },
				{ text: 'The answers are rarely “always”. They’re more like “usually, by about this much, under these conditions”. People also read the studies and change what they do, which electrons never have.' },
				{ heading: 'What it can’t tell you' },
				{ text: 'It can tell you that a law will likely raise wages and cost some jobs, and argue about how many. It can’t tell you <b>if that’s worth it</b>. That depends on what you value. Keeping those two apart, <b>what is</b> and <b>what should be</b>, is one of the most useful habits there is. For the second, see the <a href="/guides/philosophy/">Philosophy Guide</a>, and for weighing evidence, the <a href="/guides/logic/">Logic Guide</a>.' },
			], check: { ask: '“Studies show that this policy is wrong.” What’s off about that?', choices: [['Studies can show what it does, and not whether it’s wrong', true, 'You need the facts and a value. It helps to say which is which.'], ['Studies are always biased', false, 'Some are. That isn’t the trouble here.'], ['Nothing', false, 'It slides from “what is” to “what should be” without saying so.']] }, practice: ['evidence'] },
		] },
	];
	const LIST = PARTS.flatMap(({ lessons }) => lessons);
	return { PARTS, LIST, find: id => LIST.find(lesson => lesson.id === id) };
})();
