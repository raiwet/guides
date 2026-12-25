// The lessons, in order. Nothing here touches the page.
//   id, title, about     about is the line under its name in the list
//   parts                what's in it, top to bottom: { text }, { heading }, { list } or
//                        { explore, start }: something to play with, from explorers.js
//   check                a question at the end: ask, and choices as [text, isRight, why]
//   practice, tool       the kinds of problem, and the tool, that go with it
const Lessons = (function () {
	const { NOW } = Nations, { whole } = Draw, LINE = { text: 'If this is close to home, the National Residential School Crisis Line is open day and night, at <b>1-866-925-4419</b>.' };
	const PARTS = [
		{ title: 'Approach and sources', lessons: [
			{ id: 'words', title: 'Who, and what to say', about: 'Three peoples, hundreds of nations', parts: [
				{ text: `There isn’t one Indigenous history. There are hundreds. The Constitution names three peoples: <b>First Nations, Métis and Inuit</b>. Together they were ${Draw.say(NOW.all / 1e6, 2)} million people in the 2021 Census, or 1 in 20. In Saskatchewan, it’s about 1 in 6.` },
				{ explore: 'three', start: { what: 'first' } },
				{ heading: 'Names' },
				{ list: ['<b>Name the nation</b> if you can: Dakota, Haida, Mi’kmaq', '<b>Indigenous</b> covers everyone. It takes a capital, like any people’s name.', '<b>“Indian”</b> is a word in law. Leave it there, unless someone uses it of themselves.', 'Many old names were given by outsiders, or enemies. A lot of nations have gone back to their own.'] },
				{ text: 'You’ll get one wrong sometimes. Ask, thank people, and use what they tell you.' },
				{ heading: 'About this guide' },
				{ text: 'It wasn’t written by an Indigenous person or community. It’s a way in. The people whose history it is tell it better, and the <b>Guide</b> button below lists places to find them.' },
			], check: { ask: 'Which is the best way to describe someone from Whitecap?', choices: [['Dakota', true, 'It names their own nation.'], ['Native', false, 'It’s vague, and dated.'], ['Métis', false, 'That’s a different people.']] }, practice: ['names', 'terms'], tool: 'words' },
			{ id: 'knowing', title: 'How we know', about: 'Memory, ground and paper', parts: [
				{ text: 'For a long time, historians said that history began with writing. By that rule, nearly everything here would be left out. There’s much more to go on.' },
				{ explore: 'knowing', start: { what: 'oral' } },
				{ text: '<b>Oral history isn’t gossip.</b> In many nations, certain people are trained to carry it, and must tell it right, in front of others who know it too. It’s been proved right about earthquakes, volcanoes, comets, and where ships went down.' },
				{ text: 'The best work uses all of them together, and is led by the people it’s about. Some knowledge isn’t meant for everyone. If you’re told that something isn’t to be shared, that’s your answer.' },
			], check: { ask: 'A trader’s journal and a nation’s oral history disagree about a fight. What should a historian do?', choices: [['Weigh both, and look for other evidence', true, 'Neither wins just by being written or spoken.'], ['Trust the journal, it’s written', false, 'People write down mistakes and lies.'], ['Ignore both', false, 'Then you’d have nothing.']] }, practice: ['knowing'] },
		] },
		{ title: 'Before contact', lessons: [
			{ id: 'before', title: 'Fourteen thousand years', about: 'Longer than you can picture', parts: [
				{ explore: 'scale', start: { back: 500 } },
				{ text: 'Archaeologists agree that people were here by about 14,000 years ago, and some sites may be far older. At <b>Bluefish Caves</b> in the Yukon, cut marks on bones have been dated to 24,000 years, though not everyone is convinced. Many nations’ own histories say that they’ve <b>always been here</b>, or came into the world in this place.' },
				{ text: 'In Saskatchewan, a site called <b>Âsowanânihk</b>, “a place to cross”, was found eroding from a riverbank near Prince Albert. Charcoal from its hearths is nearly 11,000 years old. Sturgeon Lake First Nation leads the work there.' },
				{ list: ['<b>Head-Smashed-In</b>, Alberta: a buffalo jump used for some 6,000 years', '<b>Wanuskewin</b>, by Saskatoon: camps for over 6,000 years, and rock carvings that a buffalo dug up in 2020', '<b>The Medicine Wheel</b> at Majorville, Alberta: begun some 5,000 years ago', '<b>Clam gardens</b> on the BC coast: sea walls built up to 3,500 years ago, that still work'] },
				{ text: 'If you went for a walk of 140 steps, one for each century, Canada’s whole history would be <b>the last step and a half</b>.' },
			], check: { ask: 'How do many nations’ own histories say they came to be here?', choices: [['They’ve been here from the beginning', true, 'Creation is often tied to one particular place. That and the dates from archaeology answer different questions.'], ['They sailed from France', false, 'That’s the newcomers.'], ['They don’t say', false, 'They say it in great detail.']] }, practice: ['order'], tool: 'years' },
			{ id: 'lands', title: 'Many ways to live', about: 'Six regions', parts: [
				{ text: 'How people lived depended on where. Here are six broad regions. Each held many nations, with languages as different as English and Chinese.' },
				{ explore: 'lands', start: { what: 'plains' } },
				{ text: 'Canada had more than <b>a dozen language families</b>. BC alone has about half of them. All of Europe has about four.' },
				{ text: 'People changed the land as well. They <b>burned</b> grassland to bring buffalo and berries, moved rocks to farm clams, built weirs for fish, and bred corn that could ripen in Ontario’s short summer.' },
				{ text: 'The <b>Nations</b> tool has a page for each of these, and the <b>Territories</b> tool starts from your town.' },
			], check: { ask: 'Why could people on the northwest coast live in large, settled towns without farming?', choices: [['Salmon and the sea gave so much food', true, 'Enough could be dried in weeks to last the year.'], ['They had no neighbours', false, 'There were many, and they traded, married and fought.'], ['They grew corn', false, 'That was in the east.']] }, practice: ['regions', 'nations'], tool: 'nations' },
			{ id: 'governing', title: 'Laws and trade', about: 'Governments older than Canada', parts: [
				{ text: 'Every nation had law: who could fish where, how to settle a killing, how to make peace, how to choose a leader. It just wasn’t written in books.' },
				{ explore: 'law', start: { what: 'great' } },
				{ text: 'And everything moved. Copper from Lake Superior, obsidian from BC and Wyoming, shells from the Gulf of Mexico, <b>oolichan grease</b> over the mountains on “grease trails”, some of which are highways now. Trade carried news, songs, marriages and peace.' },
				{ text: 'It wasn’t paradise. There were wars, raids, and slavery on parts of the coast. People were people. But when newcomers said there was “no government here”, they were wrong, and often knew it: they’d been making treaties with those governments.' },
			], check: { ask: 'Canada banned the potlatch in 1884. Why did it matter so much?', choices: [['It was how law, land and rank were settled', true, 'Ban it, and you’ve taken away a people’s government.'], ['It was the only holiday', false, 'It was far more than a party.'], ['It brought in tax', false, 'It gave wealth away. It wasn’t taxed.']] }, practice: ['before'] },
		] },
		{ title: 'Contact and treaties', lessons: [
			{ id: 'meeting', title: 'Allies, furs and disease', about: 'The first 300 years', parts: [
				{ explore: 'meeting', start: { when: 'early' } },
				{ text: 'For most of the time since Europeans arrived, they were <b>the weaker side</b>. They needed food, guides, canoes, snowshoes, furs and allies. Nations dealt with them as they would with any other: with gifts, marriages and terms.' },
				{ text: 'Women were at the centre of it. <b>Country marriages</b> joined traders to families, and made them welcome. Their knowledge kept the trade alive.' },
				{ heading: 'Disease' },
				{ text: 'Smallpox, measles and flu were new here. In place after place, <b>half the people or more died</b>, often before they’d ever seen a European. Think what that means: elders, healers, leaders and children, all at once. No army did as much.' },
				{ heading: 'A promise in 1763' },
				{ text: 'After beating France, Britain issued the <b>Royal Proclamation</b>. It said that nations’ lands were theirs, and only the Crown could get them, by agreement, in the open. In 1764, some 2,000 leaders came to <b>Niagara</b> to make that a treaty. It’s still quoted in court.' },
				{ text: 'Then the wars ended, and allies weren’t needed any more.' },
			], check: { ask: 'What did the Royal Proclamation of 1763 recognize?', choices: [['That nations held their lands until they made a treaty', true, 'It’s the root of every treaty since.'], ['That Britain owned everything outright', false, 'It claimed to rule, but said the land had to be bought by agreement.'], ['That France could return', false, 'It had lost.']] }, practice: ['meeting'], tool: 'years' },
			{ id: 'metis', title: 'A new nation', about: 'The Métis', parts: [
				{ text: 'In the fur trade West, children of traders and First Nations women grew up, married each other, and became <b>a people of their own</b>. They had their own language, music, clothes, beadwork, laws, and great buffalo hunts run like armies.' },
				{ explore: 'metis', start: { step: 2 } },
				{ text: 'After 1870 the government gave out <b>scrip</b> in place of land. It was slow, confusing and full of fraud, and speculators ended up with most of it. After 1885, many families lived on <b>road allowances</b>, the strips of Crown land beside roads. Children were sometimes turned away from school because their parents paid no land tax.' },
				{ text: 'They didn’t disappear. They organized, wrote, fiddled and went to court. Maria Campbell’s <i>Halfbreed</i>, from 1973, is a good place to start.' },
				{ text: 'In Saskatchewan, visit <b>Batoche</b>, where the rifle pits are still there. And listen for <b>Michif</b>: Cree verbs, French nouns.' },
			], check: { ask: 'What makes someone Métis, as the Supreme Court put it in 2003?', choices: [['Saying so, ancestry in a historic Métis community, and being accepted by it', true, 'That’s the Powley test: all three.'], ['Any Indigenous ancestor at all', false, 'It’s a nation, not a mixture.'], ['Speaking French', false, 'Many do, but that isn’t the test.']] }, practice: ['metis'], tool: 'nations' },
			{ id: 'treaties', title: 'The numbered treaties', about: 'What was promised, and what was heard', parts: [
				{ text: 'Between 1871 and 1921, the Crown made <b>eleven treaties</b> across the Prairies and north. Canada wanted land for settlers and a railway. First Nations wanted to survive: the buffalo were vanishing, smallpox had just swept through, and they’d seen the wars in the US.' },
				{ explore: 'treaties', start: { what: '4' } },
				{ text: 'They weren’t fooled children. They bargained for days, asked for more than was offered, and won things: farm tools, schools, a medicine chest, ammunition, help in famine. At Fort Qu’Appelle, talks stalled for days over a hard question: if this land is ours, <b>why did Canada pay the Hudson’s Bay Company for it?</b>' },
				{ heading: 'Two versions' },
				{ explore: 'sides', start: { what: 'land' } },
				{ text: 'To the Crown it was a contract, in English. To many First Nations it was a <b>sacred bond between nations</b>, made with the pipe, with the Creator as witness. It isn’t history. It’s in force today.' },
				{ text: 'Regina, Saskatoon and every town in between stand on that promise. That’s what’s meant by <b>“we are all treaty people”</b>.' },
			], check: { ask: 'If you live in Saskatoon and aren’t First Nations, does Treaty 6 have anything to do with you?', choices: [['Yes, it’s what lets you live there', true, 'The Crown signed it on behalf of everyone who came after.'], ['No, it’s between others', false, 'You’re one of the two sides.'], ['Only if you farm', false, 'It covers the city, too.']] }, practice: ['treaties', 'promises'], tool: 'land' },
		] },
		{ title: 'Colonial policy', lessons: [
			{ id: 'hunger', title: 'Hunger, and 1885', about: 'How the plains were cleared', parts: [
				{ text: 'This part of the story is hard to read. It happened here.' },
				{ explore: 'buffalo', start: { year: 1870 } },
				{ text: 'By 1879 the buffalo were gone from the Canadian plains. The treaty had promised help in famine. The government had food, and <b>used it as a tool</b>: rations were cut, or held back until people moved to reserves away from the railway. Officials reported it in their own letters. Thousands died of hunger and tuberculosis.' },
				{ heading: '1885' },
				{ text: 'When the Métis rose at Batoche, some hungry Cree and Nakoda took food, and at Frog Lake young men killed nine people. Most First Nations stayed out of it. <b>All were punished.</b> Mistahimaskwa (Big Bear) and Pîhtokahanapiwiyin (Poundmaker), who had both tried to stop the killing, went to prison. They died within months of getting out.' },
				{ text: 'On November 27, 1885, eight Cree and Nakoda men were hanged together at Fort Battleford. Children from the residential school were brought to watch. In <b>2019</b>, Canada said that Poundmaker had done no wrong.' },
				{ text: 'Afterward came the <b>pass system</b>. To leave the reserve, even to visit your child at school, you needed a slip from the agent. It was never a law.' },
			], check: { ask: 'Were the famines on the plains only a natural disaster?', choices: [['No, food was held back on purpose', true, 'The buffalo were gone, but there was food in the storehouses. It was used to force people to move.'], ['Yes, nobody could help', false, 'The government could have, and had promised to.'], ['There was no famine', false, 'It’s in the government’s own records.']] }, practice: ['hunger'], tool: 'years' },
			{ id: 'act', title: 'The Indian Act', about: 'One law over nearly everything', parts: [
				{ text: 'In 1876, Parliament put all its laws about “Indians” into one act. First Nations weren’t asked. Its aim, as officials said, was that in time there would be no Indians left: they would all be absorbed.' },
				{ explore: 'act', start: { what: 'dance' } },
				{ text: 'It replaced their own governments with elected chiefs and councils that an agent could overrule. It decided who could sell a cow or a load of wheat. Farmers on reserves who did well were held back by rules so that they wouldn’t compete with settlers.' },
				{ heading: 'Still here' },
				{ text: 'The worst parts are gone, but the act remains. Many First Nations want to be rid of it, <b>and</b> don’t trust Ottawa to simply scrap it, since it also holds the promise that reserve land is protected. So they’re leaving it piece by piece, through their own land codes, laws and self-government.' },
			], check: { ask: 'Why did many First Nations fight the 1969 plan to scrap the Indian Act?', choices: [['It would also have ended status, treaties and reserves', true, 'The bad law would have gone, and the promises with it.'], ['They liked the act', false, 'They’d been fighting it for 90 years.'], ['It cost too much', false, 'It was about rights and land.']] }, practice: ['act'], tool: 'words' },
			{ id: 'schools', title: 'Residential schools', about: 'What was done to children', parts: [
				{ text: 'This lesson is about harm to children. You can stop at any time.' },
				LINE,
				{ text: 'From the 1880s to the late 1990s, more than <b>150,000</b> First Nations, Métis and Inuit children were sent to residential schools, paid for by the government and mostly run by churches. The goal was to <b>break the tie</b> between children and their families, languages and beliefs. From 1920, parents could be jailed for keeping a child home.' },
				{ text: 'Children had their hair cut and their clothes taken. Many were given numbers. They were punished for speaking their own language, even to a brother or sister. They worked half the day. They were often hungry, cold and sick. Many were beaten. <b>Many were sexually abused.</b>' },
				{ text: `The National Centre for Truth and Reconciliation had named <b>${whole(NOW.register)}</b> children who died, then in ${NOW.addedWhen} added ${whole(NOW.added)} more names. It says that the full number will never be known. Families were often told late, or not at all, and many children were never sent home.` },
				{ heading: 'People knew' },
				{ text: 'Parents hid their children, wrote letters, and refused. A government doctor, <b>Peter Bryce</b>, reported the deaths in 1907. He was ignored, and pushed out. Children ran away. Some, like <b>Chanie Wenjack</b> in 1966, died trying to walk home.' },
				{ text: 'In 2021, the Tk’emlúps te Secwépemc and Cowessess First Nations announced likely unmarked graves near old schools, found with ground-penetrating radar. Radar shows disturbed ground, not what’s in it. <b>What happens next is up to each community</b>, and many are taking their time. That children died at the schools, and were buried there, isn’t in doubt.' },
				{ heading: 'And after' },
				{ text: 'Survivors broke the silence. They took it to court, and won the largest settlement of its kind in Canada’s history. That paid for the Truth and Reconciliation Commission. <b>It’s because of them that we know any of this.</b>' },
			], check: { ask: 'How did what happened in the schools become widely known?', choices: [['Survivors spoke out and went to court', true, 'They did it at great cost to themselves, for decades.'], ['The government announced it', false, 'It had known for a century.'], ['It was always taught', false, 'Most people your parents’ age never heard of it in school.']] }, practice: ['schools'] },
			{ id: 'north', title: 'In the Arctic', about: 'Inuit, and Ottawa’s arrival', parts: [
				{ text: 'Inuit lived mostly on their own terms until quite late. Whalers came in the 1800s, then traders, missionaries and police. The big change came after 1945, when Ottawa suddenly wanted the Arctic.' },
				{ explore: 'north', start: { what: 'moved' } },
				{ text: 'In one generation, people who had lived in small camps, on the land, with dogs, were living in settlements with an office, a store and a school. That happened <b>within living memory</b>.' },
				{ text: 'Then Inuit turned it around. They organized in 1971, mapped their land use hunter by hunter, and negotiated. Today, all four regions of <b>Inuit Nunangat</b> have agreements, and Inuktut is a working language of government.' },
				{ text: 'It isn’t finished. Food in the north costs two or three times as much, houses are crowded, and the sea ice is changing faster than anyone has seen.' },
			], check: { ask: 'Why did Canada move Inuit families to the High Arctic?', choices: [['To strengthen its claim to the islands', true, 'People living there made the claim look better. The families weren’t told that.'], ['Because they wanted to go', false, 'They were promised things that didn’t come true.'], ['Because food had run out at home', false, 'Officials said so then, but the inquiry found that wasn’t the real reason.']] }, practice: ['north'] },
			{ id: 'children', title: 'Taken again', about: 'The Sixties Scoop, and since', parts: [
				{ text: 'As the schools began to close, child welfare took their place. From the 1950s into the 80s, <b>some 20,000 or more</b> children were taken and placed mostly in non-Indigenous homes, across Canada, in the US, and as far as Europe. Many grew up not knowing who they were. Saskatchewan even advertised children, in a program called Adopt Indian Métis.' },
				{ text: 'Poverty was often treated as neglect. A family with a crowded house needed a bigger house, and lost a child instead.' },
				{ text: 'It isn’t only the past. In the 2021 Census, about <b>54% of children in foster care were Indigenous</b>, though they were about 8% of children.' },
				{ heading: 'Turning it around' },
				{ list: ['In 2016, the Canadian Human Rights Tribunal found that Canada <b>discriminated</b> by underfunding services for First Nations children', 'A <b>$23.3 billion</b> settlement followed, for those who were harmed', 'Since 2020, a federal law lets nations run their own child welfare. <b>Cowessess</b>, in Saskatchewan, was among the first.', 'Chiefs twice turned down a $47.8 billion national plan in 2024, saying that it didn’t go far enough. Ontario’s own deal, for $8.5 billion, was approved in March 2026.'] },
			], check: { ask: 'What does Jordan’s Principle say to do when governments disagree about who pays for a First Nations child’s care?', choices: [['Give the care now, and settle the bill later', true, 'Jordan River Anderson spent over two years in hospital waiting while they argued, and never got home.'], ['Wait for a judge', false, 'That’s just what it’s meant to stop.'], ['Ask the family to pay', false, 'It’s a duty of governments.']] }, practice: ['children'] },
		] },
		{ title: 'Rights and resistance', lessons: [
			{ id: 'standing', title: 'Never gone quiet', about: 'From petitions to Idle No More', parts: [
				{ text: 'There was never a time when people didn’t push back. Chiefs went to London to see the king in 1906 and 1909. In 1923, <b>Deskaheh</b> of the Six Nations took their case to the League of Nations in Geneva. When it was a crime to raise money for a claim, people did it in secret.' },
				{ explore: 'standing', start: { when: 'wake' } },
				{ text: '<b>Section 35</b> of the 1982 Constitution says that “existing aboriginal and treaty rights” are “recognized and affirmed”. It’s one short line, it was nearly left out, and everything since has been built on it.' },
				{ heading: 'Some people to know' },
				{ list: ['<b>Francis Pegahmagabow</b> (Anishinaabe), the most decorated First Nations soldier of the First World War, who came home and fought for rights', '<b>Mary Two-Axe Earley</b> (Mohawk), who won back status for women', '<b>Harold Cardinal</b> (Cree), who answered the White Paper at 24, with a book', '<b>Tagak Curley</b> and <b>John Amagoalik</b> (Inuit), who helped to build Nunavut', '<b>Elijah Harper</b> (Oji-Cree), who said no', '<b>Murray Sinclair</b> (Anishinaabe), judge and senator, who led the Truth and Reconciliation Commission'] },
			], check: { ask: 'What does section 35 of the Constitution do?', choices: [['Protects rights that already existed', true, 'It says “recognized”, not “granted”. The rights were there before Canada.'], ['Gives new rights', false, 'It recognizes ones that people already had.'], ['Ends the treaties', false, 'It protects them.']] }, practice: ['standing'], tool: 'years' },
			{ id: 'courts', title: 'In court', about: 'Fifty years of cases, and one open question', parts: [
				{ text: 'From 1927 to 1951, it was a crime to raise money for a land claim. Once that was gone, the cases came.' },
				{ explore: 'cases', start: { what: 'calder' } },
				{ heading: 'Title' },
				{ text: '<b>Aboriginal title</b> is a right to the land itself, from having been there first. It belongs to the whole nation. Where there’s no treaty, as in most of BC, it may never have been given up. In 2014 the Tŝilhqot’in proved theirs. In 2025, a court declared the <b>Haida’s</b>, to all the land of Haida Gwaii, after BC and Canada had agreed to it.' },
				{ heading: 'And private land?' },
				{ text: 'As of December 2026, this is <b>unsettled</b>. In August 2025, a BC judge found that the Cowichan hold title to an old village site in Richmond, part of it privately owned, and that the two can exist together. In New Brunswick, an appeal court said that they can’t. The Supreme Court of Canada declined to hear the New Brunswick case, without saying why. The BC one is under appeal.' },
				{ list: ['<b>One side:</b> the land was taken without a treaty, against the Crown’s own rules. A wrong doesn’t become right because it was then sold. It’s for governments to fix, and the Cowichan say that they aren’t after people’s homes.', '<b>The other:</b> people bought in good faith from a government that said it was theirs to sell. If titles can be doubted, homes, loans and businesses are at risk. The remedy should be money from the Crown.'] },
				{ text: 'Nearly everyone agrees on one thing: it should be worked out by <b>talking</b>, not one trial at a time.' },
			], check: { ask: 'What did the Calder case change, in 1973?', choices: [['Canada began to negotiate land claims', true, 'Six of the seven judges agreed that title existed, even though the Nisg̱a’a lost.'], ['It gave the Nisg̱a’a their land at once', false, 'It took until 2000.'], ['It ended all treaties', false, 'It led to new ones.']] }, practice: ['cases'], tool: 'courts' },
			{ id: 'consult', title: 'The duty to consult', about: 'What it means if you work on the land', parts: [
				{ text: 'If you’re a geologist, forester, driller or planner, this is the part that meets you at work.' },
				{ text: 'Before a government allows something that could harm Aboriginal or treaty rights, it <b>must consult</b>, and if needed, change its plans. That includes rights that are claimed but not proved yet. The Haida case settled that in 2004.' },
				{ explore: 'consult', start: { claim: 3, harm: 3 } },
				{ text: 'The duty is <b>the Crown’s</b>. It can hand parts of the work to a company, but not the blame. If it’s done badly, a court can cancel the permit, even after years of work.' },
				{ heading: 'What good looks like' },
				{ list: ['<b>Early:</b> before the plan is fixed. Show up, don’t only write.', '<b>Learn whose land it is</b>, and who speaks for it. It may be several nations, and Métis locals as well.', '<b>Listen for places</b> you should stay away from. You may not be told why.', '<b>Hire, train and buy locally</b>, and mean it', '<b>Do what you said</b>, and come back after'] },
				{ heading: 'And the UN Declaration' },
				{ text: 'It speaks of <b>free, prior and informed consent</b>. Canada passed a law in 2021 to bring its own laws into line with it. BC did so in 2019. In December 2025, a BC court said that this had real force, and that BC’s online claim-staking didn’t measure up. BC appealed, and in December 2026 it was planning to <b>repeal</b> its law. So watch for changes, and check the rules where you work.' },
				{ text: 'If you find old tools, bones or stone circles in the field: <b>stop, leave them, note where, and report it</b>. In Saskatchewan that’s the law. If it could be a person, call the police first.' },
			], check: { ask: 'A company met with a First Nation five times. The government never spoke to it. Is the duty met?', choices: [['Maybe not: the duty is the government’s', true, 'It can lean on what the company did, but it has to make sure for itself that it was enough.'], ['Yes, five is plenty', false, 'It’s about who, and how, not how many.'], ['It doesn’t apply to companies’ projects', false, 'It applies because the government has to give a permit.']] }, practice: ['consult'], tool: 'land' },
			{ id: 'modern', title: 'New treaties', about: 'Self-government, and land that’s owed', parts: [
				{ text: 'Treaties didn’t stop in 1921. After Calder, a new kind began. There are now more than 25 <b>modern treaties</b>, mostly in the north, Quebec and BC. They run to hundreds of pages, and cover land, money, wildlife and government.' },
				{ list: ['<b>James Bay, 1975:</b> Cree and Inuit, after they took Quebec’s dams to court', '<b>Nunavut, 1993:</b> the largest', '<b>Yukon, from 1993:</b> 11 of its 14 First Nations have their own agreements and governments', '<b>Nisg̱a’a, 2000:</b> the first in BC', '<b>Whitecap Dakota, 2023:</b> self-government, just south of Saskatoon. It also recognized the Dakota as a people of Canada at last.'] },
				{ heading: 'Land that was never given' },
				{ text: 'In Saskatchewan, many nations got less land than their treaty promised. In <b>1992</b>, 25 of them signed a <b>Treaty Land Entitlement</b> agreement, for money to buy land back. More have since. That’s added over 800,000 acres, and made <b>urban reserves</b>, where nations run gas stations, offices and businesses.' },
				{ text: 'Muskeg Lake Cree Nation’s, in Saskatoon since 1988, was among the first. It’s a business park, and it pays the city for services.' },
				{ text: 'Not everyone is for modern treaties. Some say that they give up too much for certainty. Others say they’re the only way out from under the Indian Act. Each nation decides for itself.' },
			], check: { ask: 'What is Treaty Land Entitlement?', choices: [['Paying a debt from the first treaties', true, 'Those nations were shorted when reserves were surveyed.'], ['A new gift of land', false, 'It was owed all along.'], ['A way to end treaties', false, 'It’s a way to keep them.']] }, practice: ['now'], tool: 'nations' },
		] },
		{ title: 'Today', lessons: [
			{ id: 'truth', title: 'Truth, then reconciliation', about: 'Two inquiries, and what’s been done', parts: [
				{ text: 'From 2008 to 2015, the <b>Truth and Reconciliation Commission</b> travelled the country and listened to more than 6,500 people, most of them survivors. It called what was done <b>cultural genocide</b>, and made <b>94 calls to action</b>.' },
				{ explore: 'register', start: { what: 'calls' } },
				{ heading: 'Missing and murdered' },
				{ text: 'Indigenous women and girls are killed or go missing at a rate many times higher than other women. Families marched for decades before a national inquiry was called. It reported in 2019, with <b>231 calls for justice</b>, and said that the violence amounts to genocide. Some people dispute the word. Few dispute the harm. May 5 is Red Dress Day.' },
				{ text: 'What is reconciliation? Murray Sinclair said that it isn’t an Indigenous problem, it’s a <b>Canadian</b> one. It means knowing what happened, owning up to it, making up for the harm, and changing what we do. Some Indigenous people doubt the word itself: they ask when the relationship was ever good enough to go back to.' },
				{ heading: 'What one person can do' },
				{ list: ['Read the <b>94 calls</b>. It takes half an hour.', 'Learn whose land you’re on, and one true thing about it', 'Go: to a powwow, Batoche, Wanuskewin, National Indigenous Peoples Day on June 21', 'Buy from Indigenous artists and businesses', 'When someone says something false, say so'] },
			], check: { ask: 'Why does “truth” come before “reconciliation” in the name?', choices: [['You can’t repair what you won’t admit', true, 'The commission said that without truth there’s no reconciliation.'], ['Reconciliation was already done', false, 'It had hardly begun.'], ['It was only a legal rule', false, 'It’s about how trust is rebuilt.']] }, practice: ['schools', 'now'] },
			{ id: 'today', title: 'Still here', about: 'Young, growing and busy', parts: [
				{ text: 'It would be wrong to end on harm. That’s what was <b>done to</b> people. It isn’t who they are.' },
				{ explore: 'today', start: { what: 'young' } },
				{ list: ['<b>Language:</b> immersion schools, apps, and children who are the first in two generations to grow up speaking', '<b>Business:</b> nations own potash services, trucking, hotels, solar farms, and shares in pipelines and power lines. The <b>Meadow Lake</b> nations own mills and power plants.', '<b>Learning:</b> the First Nations University in Regina, and the Gabriel Dumont Institute', '<b>Art and film:</b> Kent Monkman (Cree), Tanya Tagaq (Inuk), Jeremy Dutcher (Wolastoqiyik), Alanis Obomsawin (Abenaki) and Christi Belcourt (Métis)', '<b>Science:</b> Inuit sea-ice maps, prairie fire, and water testing, with people who’ve watched the land for generations', '<b>Leaders:</b> Wab Kinew became premier of Manitoba in 2023, the first First Nations premier of a province'] },
				{ text: 'Gaps remain, in health, housing, water, income and prison. They’re not mysteries. They come from the history you’ve just read, and most can be fixed with money, time, and control in the right hands.' },
				{ text: 'What next? Look up your own town in the <b>Territories</b> tool. Find that nation’s website. Let them tell you.' },
			], check: { ask: 'What’s the best next step after this guide?', choices: [['Learn from the nations where you live, in their own words', true, 'They’re the ones whose history it is.'], ['You’re done: that’s all of it', false, 'It’s a sketch of hundreds of histories.'], ['Read only old textbooks', false, 'Many left most of this out.']] }, practice: ['now', 'order'], tool: 'land' },
		] },
	];
	const LIST = PARTS.flatMap(({ lessons }) => lessons);
	return { PARTS, LIST, find: id => LIST.find(lesson => lesson.id === id) };
})();
