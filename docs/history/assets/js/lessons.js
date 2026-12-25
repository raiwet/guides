// The lessons, in order. Nothing here touches the page.
//   id, title, about     about is the line under its name in the list
//   parts                what's in it, top to bottom: { text }, { heading }, { list } or
//                        { explore, start }: something to play with, from explorers.js
//   check                a question at the end: ask, and choices as [text, isRight, why]
//   practice, tool       the kinds of problem, and the tool, that go with it
const Lessons = (function () {
	const PARTS = [
		{ title: 'Sources and dating', lessons: [
			{ id: 'sources', title: 'What’s left behind', about: 'The past is gone. This is what we have', parts: [
				{ text: '<b>The past</b> is everything that happened. <b>History</b> is what we can work out about it, from what’s left. Most of the past left nothing at all.' },
				{ list: ['A <b>primary source</b> comes from the time: a letter, a law, a photo, a pot, a bone, a story handed down.', 'A <b>secondary source</b> was made later, by someone who studied the first kind.'] },
				{ text: 'With any source, ask three things. Who made it? Why? And what is it <b>really</b> evidence of?' },
				{ explore: 'source', start: { what: 'letter' } },
				{ text: 'Every source has a <b>bias</b>, a lean one way. That doesn’t make it useless. A letter full of lies is excellent evidence of what someone wanted people to believe.' },
				{ heading: 'Checking it' },
				{ list: ['Do <b>separate</b> sources agree? Copies of each other don’t count.', 'Was it made <b>close to</b> the event, or years after?', 'Does it fit with <b>things</b>: ruins, coins, tree rings, DNA?', '<b>Who’s missing?</b> Most of what survives was made by a few well-off men.'] },
			], check: { ask: 'A queen’s official history says she was loved by all. What does it prove?', choices: [['That she wanted people to think so', true, 'It’s good evidence of her image, and weak evidence of the truth.'], ['That she was loved', false, 'She paid for it. Look for people who had nothing to gain.'], ['Nothing', false, 'It says a lot about what a queen was meant to be.']] }, practice: ['sources'] },
			{ id: 'years', title: 'Counting years', about: 'BCE, CE, and why the 1800s are the 19th century', parts: [
				{ text: 'Most of the world counts from a traditional date for the birth of Jesus, worked out by a monk in the year 525. He was likely off by a few years. Dates since are <b>CE</b> (common era), or AD. Dates before are <b>BCE</b>, or BC. They’re the same years with different labels.' },
				{ explore: 'century', start: { at: -300 } },
				{ list: ['<b>BCE years run backward.</b> 500 BCE is earlier than 100 BCE.', '<b>There’s no year 0.</b> It goes from 1 BCE straight to 1 CE. So to count across it, add the two and take away one.', '<b>Centuries run one ahead.</b> The 1800s are the 19th century.', '<b>c.</b> or <i>circa</i> means “about”.'] },
				{ heading: 'The missing days' },
				{ text: 'Julius Caesar’s calendar had a leap year every four years, which is a bit too many. By the 1500s it had slipped 10 days from the seasons. In 1582, Pope Gregory XIII fixed it, and people went to bed on October 4 and woke up on October 15.' },
				{ text: 'Britain and its colonies waited until 1752. Russia waited until 1918, so its “October Revolution” happened in November by everyone else’s count. The <b>Dates</b> tool changes one to the other.' },
				{ text: 'Other calendars are alive and well. In Islam, Judaism, China, India, Iran and Ethiopia, it’s a different year right now.' },
			], check: { ask: 'Augustus ruled from 27 BCE to 14 CE. How many years is that?', choices: [['40', true, '27 + 14 is 41, less one for the year 0 that never was.'], ['41', false, 'Nearly. There was no year 0.'], ['13', false, 'You took one from the other. They’re on opposite sides, so add.']] }, practice: ['centuries', 'apart'], tool: 'between' },
			{ id: 'dating', title: 'Dating things', about: 'Layers, rings and carbon', parts: [
				{ text: 'How do you date something with no date on it? The first rule comes from geology: <b>what’s underneath is older</b>. Things found together in one layer were likely dropped around the same time.' },
				{ text: 'That gives an order. For years, you need a clock.' },
				{ list: ['<b>Tree rings</b> give an exact year, back about 12,000 years where the record is good.', '<b>Radiocarbon</b> works on anything that lived, back about 50,000 years.', '<b>Coins, styles and handwriting</b> can narrow it to a generation or two.', '<b>Volcanic ash</b> can be dated by its argon, for the really old things.'] },
				{ heading: 'How radiocarbon works' },
				{ text: 'Living things take in a little radioactive carbon-14 all the time. When they die, they stop, and it slowly fades. <b>Half is gone every 5,730 years.</b> Measure what’s left, and you know how long it’s been.' },
				{ explore: 'carbon', start: { years: 5500 } },
				{ text: 'There’s a catch: the air hasn’t always had the same amount. So labs correct the result with tree rings and cave deposits, and give you a <b>range</b>, not a year. A date like “3340 ± 30 BP” is raw. BP means years before 1950.' },
			], check: { ask: 'You find a charred seed under a stone wall. It’s 2,000 years old by radiocarbon. How old is the wall?', choices: [['2,000 years or less', true, 'The wall was built on top, so it can’t be older than what’s under it.'], ['Exactly 2,000 years', false, 'It could have been built long after the seed fell.'], ['More than 2,000 years', false, 'What’s on top came later.']] }, practice: ['carbon', 'digging'], tool: 'carbon' },
		] },
		{ title: 'Overview', lessons: [
			{ id: 'scale', title: 'The whole story, quickly', about: '300,000 years in five minutes', parts: [
				{ text: 'Before the details, get the shape. Our species has been around for about <b>300,000 years</b>. Writing has been around for about 5,300 of them. So <b>98% of our story was never written down</b>.' },
				{ explore: 'people', start: { what: 'out' } },
				{ text: 'For nearly all of that time, everyone lived in small groups, and hunted and gathered. They had language, art, jokes, medicine and grief. They were as clever as you.' },
				{ heading: 'Then it speeds up' },
				{ explore: 'story', start: { part: 'old' } },
				{ text: 'You don’t need to memorize dates. Learn <b>a few pegs</b>, and hang the rest on them: farming (about 9500 BCE), writing (3300 BCE), Rome falls (476), Columbus (1492), steam (1769), the end of the Second World War (1945).' },
				{ text: 'And always ask <b>what was going on elsewhere</b>. When Rome was building the Colosseum, China had paper mills on the way. When the Aztecs were founding their city, Oxford had been teaching for over 200 years.' },
			], check: { ask: 'Why do history books give the last 5,000 years nearly all of the pages?', choices: [['That’s when there’s writing to work from', true, 'It’s where the evidence is, and not the only time that mattered.'], ['Nothing happened before that', false, 'People spread over the whole world, and invented art, boats and farming.'], ['People were less clever before that', false, 'Same brains, as far as anyone can tell.']] }, practice: ['first', 'same'], tool: 'around' },
			{ id: 'farming', title: 'Farms, cities, writing', about: 'The biggest change people ever made', parts: [
				{ text: 'About 11,000 years ago, as the ice was going, people in the Middle East began to plant what they used to gather. Then it happened again, in place after place, <b>on its own each time</b>.' },
				{ explore: 'crops', start: { what: 'east' } },
				{ text: 'It wasn’t an obvious improvement. Early farmers worked harder, ate worse and caught more diseases than hunters. But a field feeds more people than a forest, and once there were more people, there was no going back.' },
				{ heading: 'What came with it' },
				{ list: ['<b>Extra food</b>, so some people could be potters, priests or soldiers', '<b>Property</b>, and so the rich and the poor', '<b>Cities</b>, first in Sumer, then on the Nile, the Indus and the Yellow River', '<b>Rulers, taxes and armies</b>'] },
				{ text: 'And <b>writing</b>, around 3300 BCE. It wasn’t for poetry. It was for keeping track of barley and beer. The oldest name we know may belong to an accountant, called Kushim.' },
				{ text: 'Writing was invented from scratch at least three times: in Sumer, in China and in Mexico. Egypt may make four.' },
			], check: { ask: 'If farming made people less healthy, why did it win?', choices: [['It fed more people from the same land', true, 'Farmers outnumbered their neighbours, and spread.'], ['Kings forced everyone to do it', false, 'Kings came after farming, not before.'], ['It was less work', false, 'By most accounts, it was more.']] }, practice: ['farmers'] },
		] },
		{ title: 'Ancient and medieval', lessons: [
			{ id: 'empires', title: 'Empires', about: 'Persia, Athens, Rome, China, India', parts: [
				{ text: 'An <b>empire</b> is one people ruling many others. From about 550 BCE, they came one after another. Slide along and see who was around together.' },
				{ explore: 'empires', start: { at: 100 } },
				{ list: ['<b>Persia</b> was the first really big one. It ruled by letting people keep their gods and customs, as long as they paid.', '<b>Athens</b> was small, but it tried something new: citizens voting on everything. Women and enslaved people had no part in it.', '<b>Rome</b> grew from a town to rule the whole Mediterranean. It gave out citizenship, built roads, and enslaved millions.', '<b>Han China</b> was as big and as rich, with officials picked partly for what they knew. Most Chinese people still call themselves Han.', '<b>Maurya India</b> under Ashoka tried to rule by kindness, after a war that sickened him.'] },
				{ heading: 'Why do they fall?' },
				{ text: 'There’s no single answer. They get too big to defend. The rich stop paying. Generals fight over the throne. The climate turns, or plague comes, and someone at the border notices. Most of them face all of that many times, and survive. Then once, they don’t.' },
				{ text: 'And “fall” can mislead. When the last western emperor was sent home in 476, most people’s lives didn’t change that day. The eastern half went on for another <b>thousand years</b>.' },
				{ text: 'Sumer, Egypt, the Indus, Greece, Rome, the Maya and more have a guide of their own: the <a href="/guides/ancient-civilizations/">Ancient Civilizations Guide</a>.' },
			], check: { ask: 'What did Rome and Persia both do that helped them last?', choices: [['Let conquered people keep a lot of their own ways', true, 'It’s cheaper than fighting them forever. Rome even made many of them citizens.'], ['Treated everyone as equals', false, 'Far from it. Both had slaves, nobles and heavy taxes.'], ['Never lost a battle', false, 'Both lost plenty. They could afford to.']] }, practice: ['ancient'], tool: 'around' },
			{ id: 'faiths', title: 'Beliefs that spread', about: 'Six faiths that shaped the world', parts: [
				{ text: 'You can’t follow history without knowing a little about what people believed. These are a few of the many, in a line or two each. Every one has whole libraries, and many branches.' },
				{ explore: 'faiths', start: { what: 'hindu' } },
				{ text: 'Around 500 BCE, something odd happened. The Buddha in India, Confucius in China, the Hebrew prophets, and the first Greek philosophers all lived within a few lifetimes, asking <b>how a person should live</b>. Some historians call it the Axial Age. Others say it’s us, seeing a pattern.' },
				{ heading: 'How they spread' },
				{ list: ['<b>With trade:</b> Buddhism to China, Islam to Indonesia and West Africa', '<b>With rulers:</b> Rome made Christianity official in 380', '<b>With conquest</b>, though people often took generations to convert', '<b>With empire and missions</b>, after 1500'] },
				{ text: 'Historians don’t rule on whether a faith is true. They ask what people believed, and what they did because of it. That includes hospitals, universities and movements to end slavery. It also includes persecution and war.' },
			], check: { ask: 'The country with the most Muslims today is Indonesia. How did Islam get there?', choices: [['Mostly through traders and teachers', true, 'No Arab army ever went there.'], ['By Arab conquest', false, 'The conquests stopped far to the west.'], ['It began there', false, 'It began in Arabia, 8,000 km away.']] }, practice: ['faiths'] },
			{ id: 'middle', title: 'The middle centuries', about: 'Baghdad, Mali, the Mongols and the plague', parts: [
				{ text: 'From about 500 to 1500, Europe was mostly a poor corner of the world. The centres were elsewhere.' },
				{ list: ['<b>Baghdad</b>, from 762, gathered scholars of every faith. They gave us algebra, better medicine, and copies of Greek books that Europe had lost.', '<b>Song China</b> had paper money, gunpowder, the compass, printing, and a city of over a million.', '<b>Mali</b> grew rich on gold and salt. Its king, <b>Mansa Musa</b>, crossed Egypt in 1324 and gave away so much gold that he broke the market.', '<b>Angkor</b>, in Cambodia, spread over more ground than any city before it.', 'In the Americas, the <b>Maya</b> charted Venus, and <b>Cahokia</b> built great mounds beside the Mississippi.'] },
				{ heading: 'The Mongols' },
				{ text: 'In 1206, Genghis Khan united the peoples of the steppe. Within 70 years, his family ruled the biggest connected empire there has ever been. They killed millions, and then made the roads safe from China to the Black Sea. Trade, ideas and Marco Polo travelled on them.' },
				{ heading: 'The Black Death' },
				{ text: 'So did the <b>plague</b>. It reached Europe in 1347. In five years, a third to a half of the people were dead. It hit the Middle East and North Africa just as hard.' },
				{ explore: 'plague', start: { share: 40 } },
			], check: { ask: 'Why is “the Dark Ages” a poor name for these centuries?', choices: [['They were bright in much of the world, and less dark in Europe than people think', true, 'Universities, cathedrals and windmills all come from Europe’s middle ages too.'], ['The Sun was brighter', false, 'It was about the same.'], ['They only lasted 50 years', false, 'It’s about a thousand.']] }, practice: ['middle'], tool: 'around' },
		] },
		{ title: 'Early modern to industrial', lessons: [
			{ id: 'print', title: 'Print and new ideas', about: 'Books, faith, science and rights', parts: [
				{ text: 'Around 1450, in Mainz, <b>Johannes Gutenberg</b> put together metal type, oily ink and a wine press. China had printed for centuries, and Korea had metal type before him. But with an alphabet of only a few dozen letters, his way was fast and cheap. In 50 years, Europe went from thousands of books to <b>20 million</b>.' },
				{ list: ['<b>The Renaissance</b> had already begun in Italy: a rush of art and learning, inspired by Greece and Rome.', '<b>The Reformation:</b> in 1517, a monk named Martin Luther attacked the Church for selling forgiveness. Print carried it everywhere in weeks. Western Christianity split, and fought over it for more than a century.', '<b>The Scientific Revolution:</b> Copernicus, Galileo, Harvey, Newton. Don’t trust the old books. Measure.', '<b>The Enlightenment:</b> if reason can explain the planets, why not kings? People have rights, and rulers need their consent.'] },
				{ text: 'Each one fed the next. And each had a dark side. The same presses that spread Newton also spread a handbook for hunting witches. Around 50,000 people were put to death as witches in Europe, mostly women.' },
				{ text: 'New ways to share ideas nearly always do this. They spread the best and the worst at once, and the old gatekeepers are the last to see it coming.' },
			], check: { ask: 'Others had called for church reform before Luther. Why did his catch fire?', choices: [['Print spread it faster than it could be stopped', true, 'A century before, Jan Hus said similar things and was burned. His words had to be copied by hand.'], ['He had an army', false, 'Some princes protected him, for their own reasons, but the pamphlets came first.'], ['The Pope agreed with him', false, 'The Pope threw him out.']] }, practice: ['print'] },
			{ id: 'oceans', title: 'Oceans joined', about: 'What 1492 did to everyone', parts: [
				{ text: 'Europeans wanted Asia’s spices and silk without paying the middlemen. Portugal went around Africa. In 1492, <b>Columbus</b> went west for Spain, badly wrong about the size of the Earth, and ran into the Americas. Perhaps 50 million people already lived there.' },
				{ explore: 'swap', start: { what: 'west' } },
				{ text: 'This is called the <b>Columbian Exchange</b>. For the Americas, it was a catastrophe. Smallpox often got there before the soldiers did. In many places, up to <b>nine in ten people</b> died within a century or so. Conquest, forced labour and hunger went with it.' },
				{ heading: 'The slave trade' },
				{ text: 'With so many dead, Europeans turned to Africa for labour. Over 350 years, about <b>12.5 million</b> people were forced onto ships. About 1.8 million died on the way. Most went to Brazil and the Caribbean, to grow sugar, and many lived only a few years.' },
				{ text: 'It was the first time that <b>slavery was tied to race</b>, for good, with children born into it. Ideas made up to excuse it are still doing harm.' },
				{ text: 'For most of this time, Europe didn’t rule Asia or Africa. It held forts on the edge, and paid Chinese prices in silver. That changed with steam.' },
			], check: { ask: 'How could a few hundred Spaniards bring down great empires?', choices: [['Local allies, disease and steel, together', true, 'Take away the allies or the smallpox, and it likely fails.'], ['Better courage', false, 'There was no shortage of that on either side.'], ['The empires were small', false, 'Tenochtitlan was bigger than any city in Spain.']] }, practice: ['oceans'] },
			{ id: 'revolts', title: 'Revolutions', about: 'When people decided that kings could go', parts: [
				{ text: 'Between 1776 and 1825, one idea crossed the Atlantic and back: that <b>government needs the consent of the people it rules</b>.' },
				{ explore: 'revolts', start: { what: 'america' } },
				{ text: 'Each time, there was the same awkward question: <b>who counts as “the people”?</b> Not women, said nearly everyone. Olympe de Gouges wrote a Declaration of the Rights of Woman in 1791, and was sent to the guillotine two years later. Not the enslaved, said the Americans. In Haiti, the enslaved answered for themselves.' },
				{ heading: 'After the revolution' },
				{ text: 'France shows how it can go. First came hope. Then war, fear, and the <b>Terror</b>, when about 17,000 people were sentenced to death. Then a general who promised order. <b>Napoleon</b> crowned himself emperor in 1804, conquered most of Europe, and lost it all by 1815. He also spread French law, and the idea of a nation, wherever he went.' },
				{ text: 'The unfinished business took the next two centuries: ending slavery, votes for workers, votes for women, and freedom for the colonies.' },
			], check: { ask: 'Why do many historians put Haiti at the centre of this story, and not at the edge?', choices: [['It took “all people are free” further than the others dared', true, 'It ended slavery at once, by the enslaved themselves, and terrified slave owners everywhere.'], ['It came first', false, 'America and France came before it.'], ['It was the biggest', false, 'It was small. What it proved wasn’t.']] }, practice: ['revolts'] },
			{ id: 'industry', title: 'Steam', about: 'Why the graph goes straight up', parts: [
				{ text: 'For thousands of years, everything was done by muscle, wood, wind and water. Then, in Britain in the 1700s, people learned to turn <b>coal into motion</b>.' },
				{ explore: 'crowd', start: { since: '-10000' } },
				{ heading: 'Why there, and why then?' },
				{ text: 'Historians have argued about it for a century. Britain had coal near the surface and near water, high wages that made machines worth buying, a big market overseas, and plenty of tinkerers. How much was paid for by slavery and empire is one of the liveliest arguments of all.' },
				{ heading: 'What it did' },
				{ list: ['<b>At first, for many, it made life worse.</b> Fourteen-hour days, children in mines, cities with no sewers.', 'Then came <b>unions, laws, schools and clean water</b>, one fight at a time.', 'In the end, people lived <b>more than twice as long</b>, and were many times richer.', 'It gave Europe the power to take <b>most of Africa and much of Asia</b>, in the late 1800s.', 'And it began to <b>warm the planet</b>.'] },
				{ text: 'It isn’t over. Much of the world industrialized within living memory. China did in 40 years what had taken Britain 150.' },
			], check: { ask: 'For most of history, why didn’t better farming make people richer?', choices: [['Populations grew to eat up the gain', true, 'That’s Malthus’s trap. From about 1800, output finally grew faster than people did.'], ['It never got better', false, 'It did, slowly, all the time.'], ['Kings took all of it', false, 'They took plenty. But the same thing happened where they were weak.']] }, practice: ['steam'], tool: 'crowds' },
		] },
		{ title: 'The twentieth century', lessons: [
			{ id: 'wars', title: 'Two world wars', about: 'How it happened, and what it cost', parts: [
				{ explore: 'war', start: { what: 'a' } },
				{ text: 'Everyone thought that the <b>First World War</b> would be over by Christmas. It lasted four years, and killed around <b>16 to 20 million people</b>. Four empires fell: German, Austrian, Russian and Ottoman. In Russia, the Bolsheviks took over in 1917. As it ended, a flu killed perhaps 50 million more.' },
				{ heading: 'The twenty years between' },
				{ text: 'The peace pleased nobody. Then in 1929 the world’s economy collapsed. Millions lost their jobs, and many lost faith in democracy. In Italy, Germany, Spain and Japan, power went to people who promised greatness and named someone to blame.' },
				{ heading: 'The second one' },
				{ text: 'In 1939, <b>Hitler’s</b> Germany invaded Poland. The war spread from Norway to New Guinea, and killed <b>70 to 85 million people</b>, mostly civilians. It ended in 1945, with Berlin in ruins and two atomic bombs dropped on Japan.' },
				{ text: 'Within it was the <b>Holocaust</b>. The Nazis set out to kill every Jew in Europe, and murdered about <b>six million</b>, by shooting, starvation and gas. They murdered millions of others too, including Roma, disabled people, Poles and Soviet prisoners. It was planned by educated people in offices, and carried out with timetables.' },
				{ text: 'It’s one of the most thoroughly documented events in history. The word <b>genocide</b> was invented to describe it, and it hasn’t been the last.' },
			], check: { ask: 'What’s the danger in saying that the Holocaust was done by monsters?', choices: [['It hides that ordinary people did it, or let it happen', true, 'That’s the most important thing to know about it.'], ['It’s unfair to monsters', false, 'It’s unfair to the truth.'], ['There’s no danger', false, 'If only monsters do such things, there’s nothing for the rest of us to watch for.']] }, practice: ['worldwars'] },
			{ id: 'coldwar', title: 'Cold war, and freedom', about: 'Two giants, and a hundred new countries', parts: [
				{ text: 'After 1945, two countries were left standing tall. The <b>United States</b> stood for markets and elections. The <b>Soviet Union</b> stood for communism and one party. Both had nuclear bombs, so neither dared to attack the other.' },
				{ text: 'Instead they raced, for bombs, for the Moon and for friends. And they fought <b>through others</b>: Korea, Vietnam, Afghanistan, Angola, Central America. Millions died in a war called cold. In October 1962, over missiles in Cuba, it came within hours of ending everything.' },
				{ heading: 'The bigger story' },
				{ text: 'For most people in the world, something else mattered more. <b>The empires ended.</b> India in 1947, Indonesia in 1949, Ghana in 1957, and then nearly all of Africa.' },
				{ explore: 'members', start: { when: 'b' } },
				{ text: 'Some won it by protest, and some by war. The new borders were often lines that Europeans had drawn, through peoples who’d never been one country. Some of today’s wars start there.' },
				{ heading: 'And since' },
				{ text: 'In 1989 the <b>Berlin Wall</b> opened, and by 1991 the Soviet Union was gone. China kept its party and opened its markets, and <b>800 million people</b> climbed out of extreme poverty. Then came the internet, September 11, a financial crash, a pandemic, and a warming climate.' },
				{ text: 'The closer you get to now, the harder history is. The records are still locked up, and we don’t know how it ends.' },
			], check: { ask: 'Why do many people in Africa and Asia see 1945 to 1975 as more than “the Cold War”?', choices: [['It’s when their countries became free', true, 'Whose story it is decides what gets the headline.'], ['They weren’t affected by it', false, 'Much of the fighting was there.'], ['They call it something ruder', false, 'Perhaps. But it’s mostly about independence.']] }, practice: ['coldwar'], tool: 'around' },
			{ id: 'causes', title: 'Why did it happen?', about: 'Thinking like a historian', parts: [
				{ text: 'Listing what happened is a <b>chronicle</b>. History asks <b>why</b>. And big events never have one cause.' },
				{ explore: 'layers', start: { what: 'spark' } },
				{ heading: 'Good habits' },
				{ list: ['<b>Look for layers.</b> What was brewing for decades? What was the trigger?', '<b>Try taking one out.</b> Without it, would things have gone differently?', '<b>Remember that they didn’t know the ending.</b> What looks bound to happen now was one of many roads then.', '<b>Understanding isn’t excusing.</b> You can explain why people did something terrible and still call it terrible.', '<b>Things change, and things stay.</b> Ask what didn’t change, too.'] },
				{ heading: 'Does it repeat?' },
				{ text: 'Not exactly. No two times are the same, so be careful with anyone who says “this is just like 1938”. Ask what’s alike, and what’s different. But there are patterns, and knowing them helps you to ask better questions of the news.' },
				{ text: 'History also changes as we do. New evidence turns up, and new people ask new things. For a long time few historians asked about women, workers, the enslaved or the climate. When people say history is being “rewritten”, that’s often just history being done.' },
			], check: { ask: 'Someone says: “The assassination caused the First World War.” What’s the best reply?', choices: [['It set it off, but why was everything ready to burn?', true, 'That separates the trigger from the causes.'], ['No, it had nothing to do with it', false, 'Without it, there’d have been no war that summer.'], ['Yes, exactly', false, 'Other assassinations at the time led to nothing.']] }, practice: ['why'] },
		] },
	];
	const LIST = PARTS.flatMap(({ lessons }) => lessons);
	return { PARTS, LIST, find: id => LIST.find(lesson => lesson.id === id) };
})();
