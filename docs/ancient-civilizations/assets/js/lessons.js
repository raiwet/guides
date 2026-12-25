// The lessons, in order. Nothing here touches the page.
//   id, title, about     about is the line under its name in the list
//   parts                what's in it, top to bottom: { text }, { heading }, { list } or
//                        { explore, start }: something to play with, from explorers.js
//   check                a question at the end: ask, and choices as [text, isRight, why]
//   practice, tool       the kinds of problem, and the tool, that go with it
const Lessons = (function () {
	const PARTS = [
		{ title: 'How we know', lessons: [
			{ id: 'what', title: 'What’s a civilization?', about: 'A useful word, with baggage', parts: [
				{ text: 'People usually mean a big group with <b>cities, rulers, specialists, big buildings</b> and often <b>writing</b>. The word’s from Latin, for people who live in towns.' },
				{ explore: 'marks', start: { who: 'indus' } },
				{ text: 'It isn’t a grade. For a long time, “civilized” was a way to say “better than you”, and an excuse to take someone’s land. People without cities had law, science, art and trade, too. This guide uses the word only for <b>a way of living, crowded together</b>.' },
				{ text: 'It covers from about 9500 BCE to 900 CE. The rest is in the <a href="/guides/history/">History Guide</a>. First Nations, Métis and Inuit have <a href="/guides/indigenous-history/">a guide of their own</a>.' },
			], check: { ask: 'The Indus cities had streets, drains and trade, but no palace that we can find. Were they a civilization?', choices: [['Yes, by most people’s use of the word', true, 'No one had every item on the list.'], ['No, they need a king', false, 'Then the checklist’s wrong, not the city.'], ['Only if we can read their writing', false, 'That’s our problem, not theirs.']] }, practice: ['which', 'where'], tool: 'places' },
			{ id: 'when', title: 'How long is long?', about: 'Your sense of time is off. Everyone’s is', parts: [
				{ explore: 'gap', start: { who: 'cleo' } },
				{ text: 'Ancient Egypt lasted about <b>3,000 years</b>. It had tourists, and its own archaeologists. One of Ramesses II’s sons went around fixing up pyramids that were 1,300 years old, and put up signs saying whose they were.' },
				{ explore: 'who', start: { at: -500 } },
				{ text: 'Years before the year 1 count <b>down</b>: 500 BCE is earlier than 400 BCE. And there’s no year 0. Dates before about 700 BCE are mostly <b>rounded, and argued about</b>, by decades or more.' },
			], check: { ask: 'Which is closer in time to Cleopatra?', choices: [['The first smartphone', true, 'It’s about 2,040 years after her. The pyramid’s about 2,530 before.'], ['The building of the Great Pyramid', false, 'It was already ancient to her.'], ['They’re about the same', false, 'She’s about 500 years closer to the phone.']] }, practice: ['first', 'gaps', 'together'], tool: 'around' },
			{ id: 'digging', title: 'Reading the ground', about: 'You already know how', parts: [
				{ text: 'Lower is older. Whatever cuts something is younger than it. A layer’s no older than the newest thing in it. <b>It’s your trade</b>, with a trowel in place of a drill, and pits in place of faults.' },
				{ explore: 'layers', start: { what: 'top' } },
				{ text: 'Digging <b>destroys</b> what it studies. You can only do it once. So good digs go slowly, write everything down, and leave some for later people with better tools. That’s paid off: DNA, and scans that read a burned scroll without opening it.' },
				{ list: ['<b>Radiocarbon:</b> for anything that lived, up to about 50,000 years', '<b>Tree rings:</b> good to the year, where there’s wood', '<b>Pots:</b> styles change like car fins, and they’re everywhere', '<b>Isotopes:</b> where the metal, stone or tooth came from', '<b>Lidar:</b> lasers that see the ground through trees'] },
			], check: { ask: 'You find a coin of 120 CE sealed under a floor. When was the floor laid?', choices: [['In 120 CE, or later', true, 'It can’t be under there before it was made.'], ['In 120 CE', false, 'It could have been in someone’s pocket for 50 years.'], ['Before 120 CE', false, 'Then how did it get in?']] }, practice: ['dig', 'words'], tool: 'terms' },
			{ id: 'scripts', title: 'Cracking lost writing', about: 'And the ones we still can’t read', parts: [
				{ explore: 'script', start: { which: 'hieroglyphs' } },
				{ text: 'You need three things: <b>enough of it</b>, some idea of <b>the language</b>, and if you’re lucky, the <b>same words in a script you know</b>. The Rosetta Stone had all three. The Indus script has none.' },
				{ text: 'Count the signs first. Around 20 to 40, and it’s likely an alphabet. 50 to 100, syllables. Hundreds, and it uses whole words.' },
				{ text: 'Be careful with “solved!” in the news. In November 2026, someone said that he’d read the Indus script with the help of an AI. Others ran the same method with <b>Japanese</b>, and it “worked” just as well. A real answer has to be able to fail.' },
			], check: { ask: 'A new script has 87 different signs. What’s your first guess?', choices: [['Each stands for a syllable', true, 'Like Linear B, which has about 87.'], ['It’s an alphabet', false, 'That’s too many. Few have over 40.'], ['Each stands for a word', false, 'You’d need far more words than that.']] }, practice: ['scripts'], tool: 'name' },
			{ id: 'whose', title: 'Whose is it?', about: 'Museums, looters, and who gets a say', parts: [
				{ text: 'Museums in London, Paris, Berlin and New York are full of other people’s ancestors. Some was bought. Some was shared by the rules of the day. <b>Some was simply taken.</b>' },
				{ heading: 'The Parthenon sculptures' },
				{ list: ['<b>Greece says:</b> Lord Elgin took them while the Ottomans held Athens, so nobody had the right to give them away. They belong together, in sight of the building', '<b>The British Museum says:</b> he had permission, it looked after them, and millions see them for free beside the rest of the world’s art. The law doesn’t let it give them back', '<b>Where it stands:</b> in October 2026, its chair was hopeful about showing them in turns. Greece says that it won’t borrow what it owns'] },
				{ text: 'Meanwhile, holes are being dug by night, right now, in Iraq, Syria, Egypt and Peru. A looted pot has <b>lost where it lay and what lay with it</b>, which was most of what it could tell us. So don’t buy old things with no papers.' },
			], check: { ask: 'An old coin for sale online has “from an old collection” and no papers. What’s the worry?', choices: [['It may be looted, and buying it pays for more digging', true, '“Old collection” is what they all say.'], ['It may be worn', false, 'It’s the least of it.'], ['Nothing, it’s only one coin', false, 'So’s everyone’s.']] }, practice: ['whose'] },
		] },
		{ title: 'Mesopotamia', lessons: [
			{ id: 'before', title: 'Before cities', about: 'Temples first, or farms?', parts: [
				{ text: 'On a hill in Türkiye, around <b>9500 BCE</b>, people who hadn’t yet started farming carved pillars up to 5.5 m tall, with foxes, scorpions and vultures on them. It’s called <b>Göbekli Tepe</b>. That’s 7,000 years before the pyramids.' },
				{ text: 'We used to say that farming came first, then spare food, then temples. This looks the other way around: maybe <b>feeding the crowd that came to build</b> is what pushed people to farm.' },
				{ text: 'It was also called a temple where nobody lived. That’s <b>changing</b>: at its sister site, Karahan Tepe, over 30 houses have turned up, and in 2026, likely houses and burials at Göbekli Tepe, too.' },
				{ explore: 'seeds', start: { back: 8 } },
			], check: { ask: 'Why did Göbekli Tepe surprise everyone?', choices: [['Hunters built it, before farming', true, 'We’d thought that you needed farms and bosses for that.'], ['It’s the biggest ruin on Earth', false, 'It isn’t. It’s about how old it is.'], ['It’s made of metal', false, 'Limestone, cut with flint.']] }, practice: ['fields'], tool: 'fields' },
			{ id: 'uruk', title: 'The first city', about: 'Uruk, 5,000 years ago', parts: [
				{ text: 'Southern Iraq has mud, reeds and two rivers. It has <b>no stone, no metal and hardly any rain</b>. So why did cities start there? Partly for that: you have to dig ditches together, and trade for everything else.' },
				{ explore: 'city', start: { what: 'bowls' } },
				{ text: 'Sumer gave us the potter’s wheel in use at scale, sailing up the Gulf for copper, the city wall, the epic poem, schools, taxes, and complaints. One clay letter, from about 1750 BCE, is from a man called Nanni, to a merchant named <b>Ea-nasir</b>, about the poor quality of his copper.' },
				{ text: 'Watering a hot plain has a price. The water dries, and <b>the salt stays</b>. Over 1,000 years, their records show wheat giving way to barley, which can stand it. In the south, both got worse. (Farmers on the Prairies know that white crust, too.)' },
			], check: { ask: 'Why did wheat give way to barley in Sumer?', choices: [['Watering left salt in the soil', true, 'Barley puts up with it better.'], ['They liked beer better', false, 'They did like it. It isn’t why.'], ['The Romans asked for it', false, 'They’re 2,000 years off.']] }, practice: ['which', 'cities'], tool: 'places' },
			{ id: 'clay', title: 'Writing starts as a receipt', about: 'Not poems. Sheep', parts: [
				{ explore: 'tablets', start: { what: 'flat' } },
				{ text: 'It’s called <b>cuneiform</b>, which means “wedge-shaped”. It was used for at least 15 languages, over 3,000 years. The last tablet we have is about the stars, from around 75 CE.' },
				{ text: 'Clay’s a gift. Paper burns, and papyrus rots. <b>When a library of clay burns down, it’s fired like pottery</b>, and lasts for ever. We have about half a million tablets, and most haven’t been read. There are only a few hundred people who can.' },
				{ text: 'Writing was invented at least three times from nothing: in Iraq, in China, and in Mexico and Guatemala. In Egypt, too, unless they’d heard about it.' },
			], check: { ask: 'What are the oldest written texts mostly about?', choices: [['Lists of grain, beer and sheep', true, 'Someone had to keep track.'], ['Prayers', false, 'Those come later.'], ['Kings’ battles', false, 'Also later. Bragging needs grammar.']] }, practice: ['scripts', 'words'], tool: 'terms' },
			{ id: 'sixty', title: 'Counting in sixties', about: 'Why there are 60 minutes in an hour', parts: [
				{ explore: 'sixty', start: { number: 3661 } },
				{ text: 'Why 60? You can split it evenly by 2, 3, 4, 5, 6, 10, 12, 15, 20 and 30. With no decimals, that’s a blessing.' },
				{ text: 'Where a wedge <b>stands</b> says what it’s worth, just as with our digits. That’s one of the great ideas, and Rome never had it. With it, they could do square roots, compound interest, and triangles, <b>1,000 years before Pythagoras</b>.' },
			], check: { ask: 'In Babylon’s numbers, what’s “2, 30”?', choices: [['150', true, '2 × 60 + 30. Like 2 minutes 30.'], ['230', false, 'That’s in tens.'], ['32', false, 'The 2 stands in the sixties’ place.']] }, practice: ['sixty'], tool: 'numbers' },
			{ id: 'gods', title: 'Gods, kings and laws', about: 'From Gilgamesh to Hammurabi', parts: [
				{ text: 'In Sumer, each city belonged to a god, who lived in the temple on top of its <b>ziggurat</b>. People were made to do the gods’ chores. If the river flooded, someone upstairs was annoyed.' },
				{ text: 'The oldest great story we have is <b>Gilgamesh</b>. A king loses his friend, goes looking for a way not to die, and fails. An innkeeper tells him, more or less: eat, dance, hold your child’s hand, love your wife. It’s got a man in a boat who lives through a flood, too, over 1,000 years before Genesis was written down.' },
				{ explore: 'law', start: { what: 'lord' } },
				{ text: 'Hammurabi’s 282 laws, from about 1754 BCE, aren’t the first. Ur-Nammu’s are 300 years older, and mostly use <b>fines</b>. But it’s the first time a king put up so many, in public, and said: so that the strong won’t wrong the weak.' },
			], check: { ask: 'What does Hammurabi’s stone show about his world?', choices: [['Your rank decided what you were worth', true, 'The same injury has three prices.'], ['Everyone was equal', false, 'Read it again.'], ['There were no judges', false, 'It’s full of them.']] }, practice: ['belief', 'which'] },
			{ id: 'assyria', title: 'Empires of clay and iron', about: 'Akkad, Assyria, Babylon', parts: [
				{ text: '<b>Sargon of Akkad</b> beat all of Sumer’s cities around 2334 BCE, and made the first empire. He put his daughter in charge of the great temple at Ur. She was <b>Enheduanna</b>, and she wrote hymns and signed them. She’s the first author in history whose name we know.' },
				{ text: 'The <b>Assyrians</b> ran the largest one yet, from about 900 to 612 BCE. They had iron weapons, siege towers, and terror. They carved it on their walls. They also moved whole peoples, by the hundred thousand, far from home, so that they’d stop rebelling.' },
				{ text: 'And the last great one, <b>Ashurbanipal</b>, boasted that he could do hard sums, and sent men out to copy every tablet in the land. When enemies burned Nineveh in 612 BCE, they baked his library. That’s how we have Gilgamesh.' },
				{ text: 'Then came Babylon’s last great age, under <b>Nebuchadnezzar</b>: blue gates, and the Hanging Gardens. Nobody’s ever found those. They may have been in Nineveh, or in a story.' },
			], check: { ask: 'Who’s the first author we know by name?', choices: [['Enheduanna, a priestess at Ur', true, 'About 1,500 years before Homer.'], ['Homer', false, 'If there was one Homer.'], ['Hammurabi', false, 'He had writers for that. And he’s 500 years later.']] }, practice: ['which', 'first'], tool: 'compare' },
		] },
		{ title: 'Egypt and Nubia', lessons: [
			{ id: 'nile', title: 'A river that farms for you', about: 'Until it doesn’t', parts: [
				{ text: 'Every summer, rain in Ethiopia sent the Nile over its banks, and left a coat of black mud. Then it went back down. You planted, waited, and picked. <b>And it washed the salt away</b>, which Iraq’s rivers didn’t.' },
				{ explore: 'flood', start: { high: 7.5 } },
				{ text: 'You could sail the whole country. The river flows north, and the wind blows south. So a boat with its sail up means “going south”, even in the writing. With desert on both sides, few people attacked. It’s part of why Egypt could stay so much the same.' },
				{ text: '<b>Narmer</b>, or someone like him, joined the valley and the delta around 3100 BCE. After that, a king wore both crowns.' },
			], check: { ask: 'Why did Egypt’s soil not salt up as Sumer’s did?', choices: [['The flood rinsed it each year', true, 'It was a free wash and a free top-dressing. The Aswan dam ended both, in 1970.'], ['It rained more', false, 'It hardly rains at all.'], ['They grew no wheat', false, 'They grew lots.']] }, practice: ['fields', 'gaps'], tool: 'fields' },
			{ id: 'pyramids', title: 'Pyramids', about: 'How they learned, with mistakes', parts: [
				{ explore: 'pyramid', start: { which: 'bent' } },
				{ text: 'From the first try to the biggest one took about <b>110 years</b>. After that they got smaller, and shoddier. It was too much work for one tomb.' },
				{ text: 'They measured slope as a <b>seked</b>: how many palms in, for each cubit up. The Great Pyramid’s is 5½, which is how you’d tell a mason, with no trigonometry.' },
				{ explore: 'gang', start: { years: 23 } },
				{ text: 'How did the stone go up? <b>Ramps, sledges and wet sand</b>, and maybe levers for the top. Which kind of ramp is still argued over. We have a ramp with post holes at one quarry, and the diary of <b>Merer</b>, whose crew of about 40 brought white stone down the river for Khufu.' },
				{ text: 'There’s still something inside. Cosmic rays show a big empty space over the Grand Gallery, and nobody’s seen in. In 2026, the real burial chamber of another king, <b>Sahure</b>, was found behind a doorway, 190 years after people thought they had it.' },
			], check: { ask: 'What does the Bent Pyramid tell us?', choices: [['They were learning as they went', true, 'You don’t change your mind halfway up if someone gave you the plans.'], ['They ran out of stone', false, 'The king built another whole one right after.'], ['It’s been squashed', false, 'It was built that way.']] }, practice: ['pyramid', 'myths'], tool: 'pyramid' },
			{ id: 'after', title: 'Getting ready to be dead', about: 'It was the opposite of gloomy', parts: [
				{ text: 'Egyptians loved life so much that they wanted <b>more of the same</b>. A tomb’s packed for the trip: food, games, wigs, underwear.' },
				{ explore: 'heart', start: { what: 'weigh' } },
				{ text: 'At first it was only for the king. Within 1,000 years, anyone who could pay could have an afterlife, with a papyrus of <b>spells and answers</b> for the exam. We call it the Book of the Dead. They called it “coming out by day”.' },
				{ text: 'They mummified cats, ibises, crocodiles and beetles, too, by the million, to sell to visitors as gifts for the gods. When some were X-rayed, about <b>a third had no animal in them</b>.' },
			], check: { ask: 'What was the heart weighed against?', choices: [['A feather, for truth and order', true, 'It’s Ma’at’s.'], ['Gold', false, 'It’d be a very hard test.'], ['The brain', false, 'They’d thrown that away.']] }, practice: ['belief'], tool: 'terms' },
			{ id: 'pharaohs', title: 'The New Kingdom', about: 'Egypt’s empire, 1550 to 1070 BCE', parts: [
				{ explore: 'pharaoh', start: { what: 'akh' } },
				{ text: 'They hid their tombs in the <b>Valley of the Kings</b>, and robbers still got nearly all of them. The people who carved them lived in a village called <b>Deir el-Medina</b>, and could write. So we have their laundry lists, love poems, sick notes (“bitten by a scorpion”, “brewing beer”), and the first strike we know of, around 1157 BCE, when their grain was late. <b>They sat down behind the temple, and they won.</b>' },
				{ text: 'After Kadesh, Ramesses II and the Hittite king signed a <b>peace treaty</b>. We have both sides’ copies. Each says that the other one asked for it.' },
			], check: { ask: 'Why’s Tutankhamun so famous?', choices: [['His tomb was found nearly full', true, 'As a king, he did little. He died at 19.'], ['He built the Great Pyramid', false, 'It was 1,200 years old by then.'], ['He ruled for 66 years', false, 'That’s Ramesses.']] }, practice: ['which', 'first'], tool: 'around' },
			{ id: 'kush', title: 'Kush and Aksum', about: 'The other great powers on the Nile', parts: [
				{ text: 'South of Egypt, in Sudan, was <b>Kush</b>: gold, cattle, archers and iron. Egypt ruled it for 500 years. Then, around 730 BCE, <b>Kush ruled Egypt</b>, for about 70 years. Its kings brought back pyramids, and thought of themselves as the better Egyptians.' },
				{ text: 'At <b>Meroë</b>, they went on for another 1,000 years. Some of their rulers were women, called <b>kandakes</b>. One, Amanirenas, fought Rome around 25 BCE, lost an eye, and got good terms. A bronze head of Augustus was found under a temple’s doorstep there, where everyone would walk on it.' },
				{ text: '<b>Aksum</b>, in Ethiopia, traded with Rome and India, made its own gold coins, and carved the biggest single stones that anyone’s ever tried to stand up. King Ezana became a Christian around 330 CE, about when Rome’s did.' },
				{ text: 'European diggers of the 1800s and early 1900s couldn’t believe that Black Africans had built this, and wrote that someone else must have. <b>They were wrong, and it slowed things down for decades.</b> It’s one reason that we still know far less about Kush than about Egypt.' },
			], check: { ask: 'Which has more pyramids?', choices: [['Sudan', true, 'Over 200, against about 120 in Egypt. They’re smaller.'], ['Egypt', false, 'It has the biggest. Not the most.'], ['Greece', false, 'A few small ones. Nobody’s sure what for.']] }, practice: ['which', 'where'], tool: 'compare' },
		] },
		{ title: 'India and China', lessons: [
			{ id: 'indus', title: 'The Indus cities', about: 'Drains, and no kings', parts: [
				{ text: 'Around 2600 BCE, cities went up in Pakistan and India that were <b>planned</b>: straight streets, wells everywhere, and covered drains from nearly every house. London didn’t manage that until the 1860s. It was the biggest of the early civilizations: over a million square km.' },
				{ explore: 'brick', start: { who: 'indus' } },
				{ text: 'They also shared one set of <b>weights</b>, small cubes of banded chert that double as they go: 1, 2, 4, 8, 16, 32, 64. And we find few weapons, and no pictures of war. That may mean peace. Or it may mean that we can’t read the caption.' },
				{ explore: 'dry', start: { when: 3750 } },
			], check: { ask: 'What’s the best explanation now for the Indus cities emptying?', choices: [['Droughts that lasted for generations', true, 'People moved to smaller places. It took centuries.'], ['An invasion', false, 'It was the theory for years. The evidence didn’t hold up.'], ['A volcano', false, 'There’s none nearby.']] }, practice: ['which', 'cities'], tool: 'places' },
			{ id: 'india', title: 'Vedas, Buddha and Ashoka', about: 'India after the cities', parts: [
				{ text: 'After about 1500 BCE, people in north India made the <b>Vedas</b>: hymns, in an early kind of Sanskrit. They weren’t written down for over 1,000 years. They were <b>memorized, forward and backward</b>, so well that we can hear how it was pronounced.' },
				{ text: 'Around 500 BCE, new cities and iron tools brought new questions. The <b>Buddha</b> and <b>Mahavira</b>, who taught Jainism, both walked away from being rich, and both said: harm no one.' },
				{ text: '<b>Ashoka</b> ruled nearly all of India. Around 261 BCE, he took Kalinga, and by his own count, 100,000 died. Then he did something kings don’t do. He had it carved on rocks that he was <b>sorry</b>, and that he’d try to rule by kindness: wells, shade trees, clinics for people and animals. He kept the army, though.' },
				{ text: 'Later, under the <b>Guptas</b>, India gave the world the digits that you use, with a zero. <b>Aryabhata</b>, at 23, wrote that the Earth spins, and that the Moon shines with borrowed light.' },
			], check: { ask: 'What’s so odd about Ashoka’s rock carvings?', choices: [['A king says he’s sorry for a war he won', true, 'Most kings carve the opposite.'], ['They’re in Greek', false, 'One or two are, in Afghanistan. It isn’t the oddest part.'], ['They’re fake', false, 'They’re very real.']] }, practice: ['belief', 'which'] },
			{ id: 'shang', title: 'Bronze and bones', about: 'China’s first writing', parts: [
				{ explore: 'bone', start: { what: 'check' } },
				{ text: 'In 1899, a scholar found writing on old bones that were being ground up as <b>medicine</b>. They led to Anyang, the last capital of the <b>Shang</b>. Until then, some historians thought the Shang were a myth. The bones named their kings, in nearly the same order as a book written 1,000 years later.' },
				{ text: 'Shang bronze is astonishing. Others hammered it, or used wax. They cast it in <b>fitted clay moulds</b>, up to 830 kg at a time. It went into the ground with kings. So did people: hundreds at a time, killed for the funeral.' },
				{ text: 'Around 1046 BCE the <b>Zhou</b> beat them, and came up with a clever reason: heaven had taken away the Shang’s right to rule, as they’d ruled badly. It’s the <b>Mandate of Heaven</b>. Every rebel in China used it for the next 3,000 years.' },
			], check: { ask: 'How do we know that the Shang were real?', choices: [['Their own bones name their kings', true, 'And they match the later lists.'], ['A book said so', false, 'It did. People doubted it.'], ['There’s a photo', false, 'You’d think.']] }, practice: ['scripts', 'which'], tool: 'around' },
			{ id: 'qin', title: 'One China', about: 'Thinkers, then the First Emperor', parts: [
				{ text: 'The Zhou fell apart into fighting states. In the mess came the great thinkers. <b>Confucius</b>: be good to your parents, your ruler and your guests, and all will be well. <b>Laozi</b>: stop trying so hard. The <b>Legalists</b>: people are selfish, so use clear rules and hard punishments.' },
				{ text: 'The state of <b>Qin</b> picked the third one, and won. In 221 BCE, its king became the First Emperor.' },
				{ explore: 'same', start: { what: 'script' } },
				{ text: 'He died hunting for a pill that would let him live for ever. It may have had mercury in it. He’s under a hill near Xi’an, guarded by about 8,000 <b>clay soldiers</b>. An old book says that there are rivers of mercury inside. Tests of the soil do find mercury. <b>Nobody’s opened it</b>: the paint on the soldiers curled off within minutes of meeting the air, and they want to be ready.' },
			], check: { ask: 'What did Qin do that’s lasted the longest?', choices: [['Made one way to write', true, 'It still ties China together.'], ['Ruled for 1,000 years', false, 'It lasted about 15.'], ['Built the wall you see today', false, 'That’s mostly Ming, about 1,700 years later. His was packed earth.']] }, practice: ['which', 'first'] },
			{ id: 'han', title: 'The Han, and silk', about: 'China and Rome, at opposite ends', parts: [
				{ text: 'The <b>Han</b> kept most of Qin’s machine, and hid it under Confucius. They had exams for officials, a count of the people in 2 CE (<b>57.7 million</b>), steel, seed drills, and paper. Most people in China still call themselves Han.' },
				{ explore: 'silk', start: { stop: 't' } },
				{ text: 'It began with a horse problem. In 138 BCE, the emperor sent <b>Zhang Qian</b> west to find friends against the Xiongnu. He was held captive for ten years, married, escaped, went on, and came home after 13, with no treaty, but with the first real report on what lay beyond the desert.' },
				{ text: 'Rome and Han knew of each other, dimly. Each had 50 to 60 million people. A Han envoy got as far as the Gulf in 97 CE, and some Parthian sailors told him that the crossing took two years. <b>They were lying, to protect their trade.</b> He went home.' },
			], check: { ask: 'Why did Parthia tell the Han envoy that the trip to Rome was awful?', choices: [['It made its living in the middle', true, 'If they’d met, who’d need Parthia?'], ['It was awful', false, 'It was a few weeks, by sea.'], ['They didn’t know', false, 'They were at war with Rome half the time.']] }, practice: ['together', 'which'], tool: 'journey' },
		] },
		{ title: 'The Bronze Age Mediterranean', lessons: [
			{ id: 'bronze', title: 'Tin, the oil of its day', about: 'Why the whole world had to trade', parts: [
				{ explore: 'tin', start: { share: 10 } },
				{ text: 'Copper’s here and there. <b>Tin’s rare</b>, as you’d expect of something that comes with a certain kind of granite. There’s hardly any near the cities that needed it. So for 1,500 years, every sword depended on someone’s very long trip.' },
				{ text: 'From where? For 200 years, people guessed. In 2025, a team compared trace metals and isotopes of lead and tin, and showed that ingots from wrecks off Israel, from about 1300 BCE, came from <b>Cornwall and Devon</b>, 4,000 km away. Older tin in the east came from Uzbekistan, Tajikistan and Türkiye.' },
				{ explore: 'cargo', start: { what: 'tin' } },
				{ text: 'That’s not the oldest wreck. In October 2026, divers dated a cargo of jars off Türkiye, near Kekova, to about <b>2700 to 2400 BCE</b>: the time of the pyramids.' },
			], check: { ask: 'Why was tin such a big deal?', choices: [['You need it for bronze, and hardly anyone has it', true, 'It was a critical mineral.'], ['It’s pretty', false, 'It’s grey.'], ['It was their money', false, 'Silver, by weight, was closer to that.']] }, practice: ['bronze', 'stones'], tool: 'measures' },
			{ id: 'minoans', title: 'Crete', about: 'Bulls, dolphins, and a volcano', parts: [
				{ text: 'From about 2000 BCE, Crete had palaces with light wells, plumbing, and wall paintings of dolphins and of people <b>jumping over bulls</b>. They had no big walls around them. We call these people <b>Minoans</b>, after King Minos, in a Greek story. We don’t know what they called themselves: their writing, Linear A, hasn’t been read.' },
				{ text: '110 km to the north, around <b>1600 BCE</b>, the island of <b>Thera</b> blew up. It was among the biggest eruptions of the last 10,000 years. It buried a whole town, Akrotiri, with its paintings still on the walls. No bodies: they’d had warning, and left.' },
				{ heading: 'Did it kill the Minoans?' },
				{ text: 'It’s a great story, but they lasted <b>about 150 years more</b>. It may have wrecked their ships and harbours, and started the slide. Then someone burned nearly every palace but one, and the people writing at Knossos were Greek.' },
				{ text: 'The date matters, as it’s a marker bed for the whole region. Radiocarbon has always said earlier than the pottery did. In 2025, dates from Egyptian objects put the eruption <b>before the New Kingdom</b>, which backs radiocarbon.' },
			], check: { ask: 'Why do archaeologists care so much about Thera’s date?', choices: [['Its ash ties together the clocks of Egypt, Crete and the Levant', true, 'It’s a tephra marker. You’d use it the same way.'], ['It ended the Minoans that day', false, 'They went on for about 150 years.'], ['It’s when Atlantis sank', false, 'Plato made that up.']] }, practice: ['first', 'volcano'], tool: 'around' },
			{ id: 'troy', title: 'Mycenae and Troy', about: 'How much of Homer’s true?', parts: [
				{ text: 'The first Greeks we can read are the <b>Mycenaeans</b>: gold masks, giant walls, and boar’s-tusk helmets just like one in Homer. Their writing, <b>Linear B</b>, was solved in 1952 by an architect, building on careful work by a classicist named <b>Alice Kober</b>, who’d died two years before. It turned out to be lists: sheep, chariot wheels, and offerings to gods with names you know.' },
				{ text: 'Was there a <b>Trojan War</b>? Troy’s real. It’s a hill in Türkiye, with nine cities stacked up. One was burned around 1180 BCE, and there are arrowheads in its streets. Hittite letters mention trouble over a place called <b>Wilusa</b>, which is likely Ilios, Troy’s other name.' },
				{ text: 'So: a real city, in the right place, that was really attacked, more than once. A horse, a face that launched 1,000 ships, ten years? <b>Homer sang 450 years later.</b> It’s as if all we knew of the 1500s was a very good song.' },
				{ text: 'Heinrich Schliemann, who dug it in the 1870s, went right through the layer he wanted, and threw most of it on the heap. It’s why we go slowly now.' },
			], check: { ask: 'What’s fair to say about the Trojan War?', choices: [['A real place, and real fights. The story grew', true, 'The hard part’s knowing how much.'], ['It’s all made up', false, 'People said so of Troy itself, until it was dug.'], ['It happened just as Homer says', false, 'With gods on both sides?']] }, practice: ['myths', 'which'] },
			{ id: 'collapse', title: 'Around 1177 BCE', about: 'When it all came apart', parts: [
				{ text: 'Within about 50 years, the Hittites were gone. The Mycenaean palaces burned. So did Ugarit, a rich port, with a letter in its files: “the enemy’s ships are already here. They’ve set fire to my towns.” Egypt beat off the <b>Sea Peoples</b>, and was never the same.' },
				{ explore: 'web', start: { cut: 'rain' } },
				{ text: 'For years, people wanted <b>one</b> cause: raiders, earthquakes, drought, revolt, iron. Most now think it was several at once, hitting a system where everyone leaned on everyone. Any one of them, they’d lived through before.' },
				{ text: 'It wasn’t the end of the world for everybody. Out of the gap came <b>iron</b>, which needs no tin; small free towns; the Phoenicians; and Israel.' },
			], check: { ask: 'What’s the best answer to “what caused the collapse?”', choices: [['Several things together, in a system that was tightly linked', true, 'It’s the same with a pit wall: many small causes, and one day.'], ['The Sea Peoples', false, 'They may have been running from it themselves.'], ['Nobody has any idea', false, 'We have lots. They just don’t boil down to one.']] }, practice: ['ends', 'first'] },
			{ id: 'letters', title: 'The alphabet', about: 'You’re using it', parts: [
				{ explore: 'letter', start: { which: 'a' } },
				{ text: 'It was likely invented <b>once</b>, by Canaanite workers and soldiers in Egypt who couldn’t read hieroglyphs. They took some pictures, and used each for the <b>first sound</b> of its name in their own language. 22 signs or so, and you can write anything. You could learn it in a week.' },
				{ text: 'The <b>Phoenicians</b> carried it around the sea. The Greeks had some letters left over, for sounds that they didn’t have, and used them for <b>vowels</b>. Nearly every alphabet, from Hebrew, Arabic and Greek to Cyrillic, comes from it, and maybe India’s scripts, too.' },
				{ text: 'The Phoenicians lived by the sea in Lebanon, and sold cedar, glass, and a purple dye that took <b>thousands of snails for one robe</b>. They sailed out into the Atlantic, and may have gone right around Africa. Their colony, <b>Carthage</b>, became Rome’s great rival.' },
			], check: { ask: 'Why was the alphabet such a big change?', choices: [['You don’t need years of school to use it', true, 'Writing stopped being only for scribes.'], ['It looks nicer', false, 'Hieroglyphs win that one.'], ['It’s faster to carve', false, 'True, but it’s not the main thing.']] }, practice: ['scripts', 'letters'], tool: 'name' },
		] },
		{ title: 'Persia and Greece', lessons: [
			{ id: 'persia', title: 'Persia', about: 'How to run a third of the world', parts: [
				{ text: '<b>Cyrus</b> started with a small kingdom around 550 BCE. By 500, his heirs held everything from Libya to the Indus: perhaps <b>a third of all the people alive</b>. Mostly they let them be. Keep your gods, your language and your laws. Pay your tax, send soldiers, and don’t rebel.' },
				{ text: 'When Cyrus took Babylon in 539 BCE, he let its captives go home, and paid for temples. The Bible thanks him by name. (People call his clay cylinder “the first human rights charter”. It’s closer to a new boss’s speech. But he did it.)' },
				{ explore: 'road', start: { by: 'relay' } },
				{ text: 'We mostly know Persia from the <b>Greeks, who were at war with it</b>. They call it soft and cruel. Its own tablets, from Persepolis, show workers getting paid, women running crews, and new mothers getting extra rations.' },
			], check: { ask: 'Why be careful with what Greek writers say about Persia?', choices: [['They were enemies', true, 'It’s as if all we knew of you came from your ex.'], ['They never went there', false, 'Some did, and some worked for it.'], ['Greek’s hard to read', false, 'It’s well understood.']] }, practice: ['which', 'journey'], tool: 'journey' },
			{ id: 'athens', title: 'Athens', about: 'Everyone votes. Well, some', parts: [
				{ text: 'Greece wasn’t a country. It was about <b>1,000 city states</b>, on rocky coasts, “like frogs around a pond”, as Plato said. They shared a language, gods and the Olympics. They fought each other nearly every summer.' },
				{ explore: 'vote', start: { show: 'all' } },
				{ text: 'In 508 BCE, Athens gave power to the <b>assembly</b>: any citizen could speak, and vote. Juries had 201 people or more, so you couldn’t bribe them. Once a year, they could vote to <b>throw anyone out</b> for ten years, by scratching his name on a bit of pot.' },
				{ text: 'It was paid for with <b>silver from Laurion</b>. In 483 BCE, miners hit a rich new vein. They nearly shared out the cash. Themistocles talked them into 200 warships. Three years later, those ships beat Persia at <b>Salamis</b>. The miners were enslaved, many of them children, and worked by lamplight.' },
			], check: { ask: 'What paid for the fleet that beat Persia?', choices: [['A silver strike at Laurion', true, 'It’s galena, in marble and schist. The dumps are still there.'], ['Olive oil', false, 'It helped. It wasn’t 200 ships’ worth.'], ['A loan from Sparta', false, 'Sparta didn’t even like coins.']] }, practice: ['which', 'words'], tool: 'around' },
			{ id: 'sparta', title: 'Sparta, and a long war', about: 'Two ways to live', parts: [
				{ explore: 'sparta', start: { what: 'slaves' } },
				{ text: 'In 480 BCE, 300 Spartans, <b>and about 700 Thespians who don’t get a movie</b>, held a pass at Thermopylae until they were all dead. Together, the Greeks threw Persia out. Then they turned on each other.' },
				{ text: 'The <b>Peloponnesian War</b> ran from 431 to 404 BCE. Athens had ships, and Sparta had soldiers. Plague killed a quarter of Athens, crowded behind its walls. It lost a whole army in Sicily, on a reckless vote. In the end, Sparta won, with <b>Persian money</b>.' },
				{ text: '<b>Thucydides</b>, a general whom Athens had sacked, wrote it all down as it happened. He wanted causes, not gods: Sparta’s fear of Athens’ rise. It’s still read in war colleges.' },
			], check: { ask: 'Why was Sparta always ready for war?', choices: [['It lived in fear of the people it had enslaved', true, 'They were outnumbered in their own fields.'], ['It was very rich', false, 'It was plain, on purpose.'], ['Persia made it', false, 'It was like that long before.']] }, practice: ['which', 'first'] },
			{ id: 'thinkers', title: 'Asking why', about: 'Science’s first tries', parts: [
				{ explore: 'think', start: { what: 'archi' } },
				{ text: 'The new thing wasn’t being clever. Egypt and Babylon were clever. It was <b>arguing in public about how you know</b>, and proving things from the start. Euclid’s geometry book was still used in schools in 1900.' },
				{ explore: 'earth', start: { angle: 7.2 } },
				{ text: 'They could build, too. A lump of bronze from a wreck near <b>Antikythera</b> turned out to be a box of over 30 gears that shows where the Sun, Moon and planets will be, and when eclipses come. Nothing like it is known for the next 1,000 years. <b>So we’ve lost a lot.</b>' },
				{ text: 'Plato, Socrates and the rest have more room in the <a href="/guides/philosophy/">Philosophy Guide</a>.' },
			], check: { ask: 'Eratosthenes found that the shadows in two towns differed by 7.2° at noon. What else did he need?', choices: [['How far apart the towns are', true, 'Then it’s 360 ÷ 7.2 = 50 times that.'], ['How tall the stick is', false, 'The angle takes care of it.'], ['The time in Rome', false, 'It’s noon in both, as one’s nearly due north of the other.']] }, practice: ['earth'], tool: 'earth' },
			{ id: 'alexander', title: 'Alexander, and after', about: 'Eleven years, and 300', parts: [
				{ text: 'His father, Philip of Macedon, built the army and beat the Greeks. <b>Alexander</b> took over at 20. He beat Persia, was made pharaoh, burned Persepolis, and marched to India, where his men said: enough. He died in Babylon at 32, in 323 BCE. Fever, drink or poison: nobody knows.' },
				{ text: 'He never lost a battle. He also wiped out whole cities: Thebes, Tyre, Gaza. <b>“The Great” depends on where you were standing.</b> In Persia’s old faith, he’s “the accursed”.' },
				{ text: 'His generals split it up, and fought for 40 years. But Greek became the language to know, from Egypt to Afghanistan. <b>Ptolemy</b> took Egypt, and built <b>Alexandria</b>, with a library that wanted a copy of every book. Ships were searched. Books were copied, and the <b>copies</b> were given back.' },
				{ text: 'It didn’t burn down in one night. It was cut, burned in part, ignored and underfunded, over centuries. It’s how most libraries die.' },
			], check: { ask: 'What lasted longest from Alexander’s conquests?', choices: [['Greek, as everyone’s second language', true, 'It’s why the New Testament’s in Greek.'], ['His empire', false, 'It broke up within months.'], ['His family', false, 'They were all killed within about 15 years.']] }, practice: ['together', 'which'], tool: 'compare' },
		] },
		{ title: 'Rome', lessons: [
			{ id: 'republic', title: 'A city with no king', about: 'And how it lost its way', parts: [
				{ explore: 'grow', start: { at: 'b' } },
				{ text: 'Around 509 BCE, Rome threw out its last king, and swore never to have another. It had two <b>consuls</b>, for one year, who could each say <b>veto</b>: “I forbid”. The rich sat in the <b>Senate</b>. After going on strike, ordinary people won their own officials, called tribunes.' },
				{ text: 'Then it fought <b>Carthage</b>. Hannibal brought an army and elephants over the Alps, and at Cannae in 216 BCE he killed perhaps 50,000 Romans <b>in an afternoon</b>. Any other city would have given up. Rome raised another army. In 146 BCE, it burned Carthage to the ground.' },
				{ text: 'Winning broke it. Slaves and money poured in. Small farmers, away at war for years, lost their land. Generals’ soldiers were loyal to whoever paid them. After 100 years of riots and civil wars, <b>Julius Caesar</b> took over for life. In 44 BCE, that turned out to be a month.' },
			], check: { ask: 'What did Rome do with the Italian towns that it beat?', choices: [['Made them allies, who had to send soldiers', true, 'So each win made the army bigger. It’s how it could lose at Cannae, and go on.'], ['Burned them all', false, 'Some. Mostly not.'], ['Left them alone', false, 'There was always a price.']] }, practice: ['which', 'cipher'], tool: 'cipher' },
			{ id: 'emperors', title: 'Emperors', about: 'A king, by another name', parts: [
				{ text: 'Caesar’s heir, <b>Augustus</b>, learned from the knives. He never said king. He was “first citizen”, and handed power back to the Senate, which begged him to keep it. He ruled for 40 years, and most people were glad of the quiet.' },
				{ text: 'Some who came after were able, like Trajan, Hadrian and Marcus Aurelius. Some were awful. Be a bit careful with <b>Caligula and Nero</b>: the people who wrote about them were senators, who’d hated them. Nero wasn’t fiddling while Rome burned. He was 50 km away, and there were no fiddles.' },
				{ text: 'For about 200 years, there was no big war inside the empire. Trade boomed. You could go from Scotland to Syria on one coin and two languages. Rome had about <b>a million people</b>. No city in Europe got back to that until London, around 1810.' },
				{ explore: 'haul', start: { far: 300 } },
			], check: { ask: 'Why should we be careful with stories about Nero?', choices: [['His enemies wrote them, after he died', true, 'It doesn’t make him nice. He did have his mother killed.'], ['He never lived', false, 'He’s on the coins.'], ['They’re in Latin', false, 'We can read it well.']] }, practice: ['roman', 'calendar'], tool: 'latin' },
			{ id: 'building', title: 'Concrete, roads and water', about: 'What Rome was best at', parts: [
				{ explore: 'mix', start: { what: 'lumps' } },
				{ text: '<b>Roads:</b> about 80,000 km of main ones, dug down, filled in layers, with a crown and ditches. They go straight, since carts were slow and soldiers walk. A legion did 30 km a day.' },
				{ text: '<b>Water:</b> 11 aqueducts brought Rome perhaps 500,000 cubic metres a day or more. They ran by gravity alone. The Pont du Gard’s channel drops <b>about 12 m in 50 km</b>. They surveyed that with a wooden table, and water in a groove.' },
				{ text: '<b>The arch:</b> others had it. Rome used it for everything, then spun it into a dome. The <b>Pantheon</b>’s is 43 m across, with a hole at the top. It’s still the biggest of its kind.' },
				{ text: 'Did lead pipes poison them? Some. But hard water lines a pipe with calcite, and it never stopped flowing. The <b>wine sweetener boiled in lead pots</b> was worse.' },
			], check: { ask: 'What do the white lumps in Roman concrete do?', choices: [['Dissolve, and seal new cracks', true, 'It’s a big part of why it’s lasted 2,000 years.'], ['Nothing. It’s sloppy mixing', false, 'So we thought, until 2023.'], ['Make it lighter', false, 'That’s the pumice.']] }, practice: ['stones', 'slope'], tool: 'measures' },
			{ id: 'life', title: 'An ordinary day', about: 'As left behind at Pompeii', parts: [
				{ explore: 'town', start: { what: 'wall' } },
				{ text: 'Most Romans lived in a rented room, up some stairs, and hauled their water. They ate bread, beans, oil, cheese, and <b>garum</b>, a fermented fish sauce, on everything. The baths cost next to nothing, and everybody went.' },
				{ text: 'About <b>1 in 5 to 1 in 3 people in Italy were enslaved</b>. They were from anywhere, and did anything, from mines to medicine. Some were freed, and their children were citizens. Some revolted: Spartacus held out for two years. 6,000 were crucified along the road.' },
				{ text: 'A father had the power of life and death over the house. Women couldn’t vote or hold office. They could own property, run businesses, and divorce. Half of all children died before they were ten.' },
				{ text: 'Next door, in Herculaneum, the heat turned a library to charcoal. In June 2026, <b>a whole scroll was read for the first time without unrolling it</b>, with a particle accelerator and machine learning. It’s Greek philosophy. More than 600 are left.' },
			], check: { ask: 'What’s special about Pompeii, for a historian?', choices: [['It shows ordinary people, on an ordinary day', true, 'Books are by the rich, about the powerful.'], ['It was Rome’s capital', false, 'It was a middling town.'], ['It’s the oldest Roman city', false, 'It’s just the best kept.']] }, practice: ['volcano', 'words'], tool: 'terms' },
			{ id: 'cross', title: 'From many gods to one', about: 'How a small sect took over', parts: [
				{ text: 'Rome didn’t mind your gods, if you’d also burn a pinch of incense for the emperor. It would rather collect gods than fight them. <b>Jews</b> were excused, mostly, as their faith was so old. In 70 CE, after a revolt, Rome burned the Temple in Jerusalem. It’s never been rebuilt.' },
				{ text: 'Around 30 CE, a teacher named <b>Jesus of Nazareth</b> was crucified, under a governor called Pontius Pilate. His followers said that he’d risen. <b>Paul</b> took that to non-Jews, by letter and by Roman road.' },
				{ text: 'Why did it spread? People argue. It took in slaves and women. It looked after the sick, in plagues, when others ran. It promised something after death. And now and then Rome killed some for it, which <b>impressed people</b>.' },
				{ text: 'In 312 CE, <b>Constantine</b> won a battle that he’d credited to the Christian god. By 380, it was the state’s religion, and by the 390s, the old temples were being shut. What each faith teaches is in the <a href="/guides/history/">History Guide</a>.' },
			], check: { ask: 'What did Rome mostly want from people of other faiths?', choices: [['A show of loyalty to the emperor', true, 'It was more like standing for an anthem than believing something.'], ['That they give up their gods', false, 'Not until it was Christian.'], ['Nothing at all', false, 'There was always the incense.']] }, practice: ['belief', 'first'] },
			{ id: 'fall', title: 'The end of the west', about: 'Fell, or changed?', parts: [
				{ explore: 'fell', start: { what: 'outside' } },
				{ text: 'In 410 CE, Goths took Rome, for three days. In 476, a general sent the last western emperor, a boy, off to live with his relatives, and <b>didn’t bother to pick another one</b>. Few noticed at the time.' },
				{ text: 'One historian counted <b>210 reasons</b> that people have given. Watch for the ones that match the writer’s own worries: taxes, immigrants, morals, climate. Rome’s a mirror.' },
				{ text: 'And <b>half of it didn’t fall</b>. The rich east, with its capital at Constantinople, called itself Roman until 1453. In Greek.' },
			], check: { ask: 'A writer says that Rome fell because of high taxes, and that so will we. What do you check first?', choices: [['Why the east, with the same taxes, didn’t', true, 'It’s a good test for any single cause.'], ['How high the taxes were', false, 'It’s worth knowing. But the first question’s sharper.'], ['If he’s rich', false, 'It might explain him. It doesn’t test him.']] }, practice: ['ends', 'fair'], tool: 'compare' },
		] },
		{ title: 'The Americas', lessons: [
			{ id: 'alone', title: 'A world of its own', about: 'The great natural experiment', parts: [
				{ text: 'People reached the Americas over 15,000 years ago, and likely well before. Then the seas rose. After that, they invented <b>farming, cities, writing, astronomy, empires and zero</b> with no help from anyone. So those aren’t one lucky accident. <b>People do this.</b>' },
				{ explore: 'andes', start: { what: 'caral' } },
				{ text: 'They did it with no iron, no horses, and no carts. They knew about wheels: there are Mexican toys with them. Without an ox to pull it, on a mountain, a cart’s not much use.' },
				{ text: 'Potatoes, corn, tomatoes, beans, squash, cassava, chocolate, chillies, sunflowers, tobacco and rubber are all <b>theirs</b>. A good part of what the world grows for food today started here.' },
			], check: { ask: 'Why does it matter that the Americas were cut off?', choices: [['It shows that cities and writing can be invented more than once', true, 'It’s as near to an experiment as history gets.'], ['It explains why they had no wheels', false, 'They had them, on toys.'], ['It means they were behind', false, 'Behind whom? Their calendar was better than Europe’s.']] }, practice: ['where', 'which'], tool: 'compare' },
			{ id: 'olmec', title: 'Olmec and Teotihuacan', about: 'Mexico before the Aztecs', parts: [
				{ text: 'From about 1400 BCE, on the hot Gulf coast, the <b>Olmecs</b> carved heads up to 3 m tall, from basalt. The nearest is in the Tuxtla mountains, <b>about 80 km away</b>. They weigh up to 25 tonnes or so, and the last part was swamp. Each has its own face, so they’re likely real rulers.' },
				{ text: 'They also made rubber, by mixing latex with juice from a vine, 3,000 years before Goodyear. It was for the <b>ball game</b>, which people played for sport, for bets, and sometimes for their lives.' },
				{ text: '<b>Teotihuacan</b>, near Mexico City, was one of the world’s biggest cities around 300 CE. Over 100,000 people lived there, in about 2,000 <b>stone apartment blocks</b>, with plastered floors and drains. Its pyramids line up with a street 2.5 km long. We don’t know its language, its real name, or a single king’s name.' },
				{ text: 'The Aztecs found it empty, 700 years after it burned. They thought that <b>the gods had made it</b>, and called it “the place where gods were born”.' },
			], check: { ask: 'Who built Teotihuacan?', choices: [['We don’t know what they called themselves', true, 'The name’s from the Aztecs, much later.'], ['The Aztecs', false, 'They found it in ruins.'], ['The Maya', false, 'They knew it well, and it meddled in their wars.']] }, practice: ['stones', 'which'], tool: 'places' },
			{ id: 'maya', title: 'The Maya', about: 'Cities under the trees', parts: [
				{ text: 'The Maya were never one empire. They were <b>dozens of rival cities</b>, like Greece: Tikal, Calakmul, Palenque, Copán. For a long time people thought they were peaceful stargazers. Then we learned to read what they’d carved. It’s mostly <b>kings, wars, captives and marriages</b>.' },
				{ explore: 'twenty', start: { number: 400 } },
				{ text: 'Lasers have changed the picture. A 2025 study of the lowlands counted houses under the forest, and got <b>9.5 to 16 million people</b> around 700 CE. That’s about as crowded as parts of China. It wasn’t jungle. It was farms, all the way.' },
				{ text: 'We even know a mathematician’s name now. On a wall at Xultun is a formula that ties together Venus, Mars and the calendar. In 2026, the last two signs were read: <b>“so says Sak Tahn Waax”</b>.' },
				{ text: 'From about 800, the southern cities stopped, one by one. There was <b>drought, war, and worn-out land</b>, and people lost faith in kings who couldn’t bring rain. Cities in the north went on. There are over <b>7 million Maya</b> now, and they’d like you to stop saying that they vanished.' },
			], check: { ask: 'What happened to the Maya?', choices: [['They’re still there', true, 'Many southern cities were left. The people weren’t gone.'], ['They vanished', false, 'Millions of people would be surprised.'], ['The Spanish found them all dead', false, 'They fought the Spanish until 1697.']] }, practice: ['twenty', 'which'], tool: 'numbers' },
			{ id: 'count', title: 'The Maya calendar', about: 'Good to the day', parts: [
				{ explore: 'wheel', start: { days: 0 } },
				{ text: 'The <b>Long Count</b> counts every day from one start: August 11, 3114 BCE. It’s five numbers: 20 days, 18 of those, then 20, and 20 again. So 9.12.11.5.18 is one exact day in 683 CE, when King <b>Pakal</b> of Palenque died.' },
				{ text: 'That’s better than we can do for Hammurabi, or Moses, or Buddha. We’re not sure of those within decades.' },
				{ text: 'December 21, 2012 was 13.0.0.0.0: a big round number. That’s all. One carving at Palenque gives a date in the year <b>4772</b>.' },
			], check: { ask: 'Why’s the Long Count so useful to us?', choices: [['It names one exact day, and never repeats for thousands of years', true, 'It’s the same idea as an astronomer’s day number.'], ['It tells the future', false, 'It tells the date.'], ['It’s in English', false, 'You’d need to read the glyphs. The numbers are easy.']] }, practice: ['longcount'], tool: 'maya' },
		] },
		{ title: 'Collapse, legacy and myths', lessons: [
			{ id: 'rocks', title: 'What it’s all made of', about: 'A geologist’s tour', parts: [
				{ text: 'Every great building’s also a <b>map of the local rock</b>. Mud where there’s mud. Limestone where there’s a sea floor. And a few stones hauled absurdly far, to show off.' },
				{ explore: 'stone', start: { which: 'stonehenge' } },
				{ text: 'You can trace a surprising amount. <b>Obsidian</b>, by its trace elements, to one volcano. <b>Marble</b>, by carbon and oxygen isotopes. <b>Copper</b>, by lead isotopes. <b>Lapis lazuli</b> came from basically one valley, Sar-i Sang in Afghanistan, for 6,000 years. If it’s in your tomb in Egypt, you were connected.' },
				{ text: 'Then there’s what they <b>wrote</b> on rock. The Behistun carving’s on limestone, high enough up that nobody could deface it. A spring washed out part of it. That’s your kind of problem, not a historian’s.' },
			], check: { ask: 'You find a chip of obsidian in a village with no volcano for 800 km. What can you learn?', choices: [['Which volcano it’s from, and so who they traded with', true, 'A handheld XRF will do it, in a minute.'], ['Nothing', false, 'It’s one of the best things you could find.'], ['That a volcano used to be here', false, 'You’d know it if there was.']] }, practice: ['stones', 'trace'], tool: 'places' },
			{ id: 'mines', title: 'Mines', about: 'Copper, silver, gold and lead', parts: [
				{ text: 'At <b>Timna</b>, in Israel, and <b>Wadi Feynan</b>, in Jordan, people dug copper 6,000 years ago. The slag’s still there, and so’s the metal in the soil. In Egypt, a papyrus from about 1150 BCE is the <b>oldest geological map we have</b>: it shows a gold mine, in colour, with different rocks in pink and black.' },
				{ explore: 'ice', start: { when: 'c' } },
				{ text: 'In Spain, Rome brought down whole mountains with water. They cut tunnels into the ground above, filled reservoirs, and let it all go at once. Pliny watched, and called it <b>“the ruin of mountains”</b>. At Las Médulas, you can still see the red stumps. We’d call it hydraulicking, and need a permit.' },
				{ text: 'In deep mines at Rio Tinto, they lifted water with <b>big wheels, in stacks</b>, each turned by one man, walking. Mining’s where the enslaved lasted the shortest time.' },
				{ text: 'How deposits like these form is in the <a href="/guides/deposit/">Deposit Guide</a>.' },
			], check: { ask: 'How can ice in Greenland tell you about Rome’s economy?', choices: [['Smelting silver put lead in the air, and it fell with the snow', true, 'More lead means more silver, and more coins.'], ['Romans went there', false, 'No. Their smoke did.'], ['The ice melted in Roman times', false, 'Then there’d be no record.']] }, practice: ['trace', 'ends'], tool: 'measures' },
			{ id: 'ends', title: 'Why do they end?', about: 'And do they?', parts: [
				{ text: 'You’ve now seen a dozen of them end. A few things keep turning up:' },
				{ list: ['<b>Drought</b>, for longer than the grain lasts', '<b>Enemies</b>, often invited in first', '<b>Fights at the top</b>, while the roof’s on fire', '<b>Worn-out land:</b> salt, stripped hills, silted ditches', '<b>Disease</b>', '<b>Leaning on one thing</b>, or one trade route'] },
				{ text: 'But every one of those hit places that <b>didn’t</b> fall. Egypt lived through three long breakdowns, and came back each time. Caral moved. Rome’s east outlived its west by 1,000 years. So the better question may be: <b>what let some of them bend?</b>' },
				{ text: 'And “collapse” is often what the palace would call it. For a farmer, no king can mean no tax. After Mycenae fell, and after the Maya kings did, <b>most people did what they’d been doing</b>, a bit poorer, and freer. Skeletons sometimes get healthier.' },
				{ text: 'There’s nearly always somebody still there. Ask them.' },
			], check: { ask: 'What’s wrong with “drought destroyed them”?', choices: [['Others had droughts, and carried on', true, 'It’s part of it. How they’d set themselves up is the rest.'], ['Droughts didn’t happen', false, 'They’re well recorded, in caves and lake mud.'], ['Nothing', false, 'It’s too simple by half.']] }, practice: ['ends', 'fair'], tool: 'compare' },
			{ id: 'myths', title: 'Aliens, curses and Atlantis', about: 'How to check a good story', parts: [
				{ explore: 'claim', start: { what: 'alien' } },
				{ heading: 'Four questions' },
				{ list: ['<b>Who says so,</b> and what are they selling?', '<b>What would show that it’s wrong?</b> If nothing could, it’s not an idea, it’s a mood', '<b>Does it say that the people who lived there couldn’t have done it?</b> Ask why', '<b>What do the people who dig there say?</b> They’d love to find something strange. They’d be famous'] },
				{ text: 'It’s fine not to know. We don’t know how the biggest stones at Aksum were moved, or what the Indus seals say. <b>“We don’t know” isn’t the same as “so it was aliens”.</b>' },
			], check: { ask: '“Nobody can explain how this was built!” What’s the likeliest truth?', choices: [['There are several good ideas, and people argue over which', true, 'That’s not the same as no idea.'], ['It’s a true mystery', false, 'Ask an engineer, or someone who’s tried it.'], ['Someone had help from space', false, 'It’d be the first time.']] }, practice: ['myths', 'fair'] },
			{ id: 'left', title: 'What’s left', about: 'You use it before breakfast', parts: [
				{ explore: 'left', start: { what: 'zero' } },
				{ text: 'We have maybe <b>1 in 100</b> of the books that Greeks and Romans wrote. We have seven of Sophocles’ 120 plays. What lived was what someone thought was worth copying by hand, every century or so, for 1,000 years. Many of those were monks, and scholars in Baghdad.' },
				{ text: 'So what you’ve read here is <b>what got lucky</b>: stone, clay, dry sand, ash, and a few stubborn copyists. Most people who ever lived left no name. Most of what they knew was how to do things, and it went from hand to hand.' },
				{ text: 'If you want to see some of it, you don’t have to go to Egypt. There are bison jumps, boulder effigies and medicine wheels in Saskatchewan, some of them thousands of years old. Read more in the <a href="/guides/indigenous-history/">Indigenous History Guide</a>. Go with someone whose family’s from there.' },
			], check: { ask: 'Why do we know more about Egypt than about most places?', choices: [['It’s dry, and they built and wrote on stone', true, 'What’s kept isn’t a fair sample. You’d call it preservation bias.'], ['They were the smartest', false, 'They’d agree.'], ['They wrote the most', false, 'Clay in Iraq may beat them.']] }, practice: ['fair', 'left'], tool: 'terms' },
		] },
	];
	const LIST = PARTS.flatMap(({ lessons }) => lessons);
	return { PARTS, LIST, find: id => LIST.find(lesson => lesson.id === id) };
})();
