// The lessons, in order. Nothing here touches the page.
//   id, title, about     about is the line under its name in the list
//   parts                what's in it, top to bottom: { text }, { heading }, { list } or
//                        { explore, start }: something to play with, from explorers.js
//   check                a question at the end: ask, and choices as [text, isRight, why]
//   practice, tool       the kinds of problem, and the tool, that go with it
const Lessons = (function () {
	const PARTS = [
		{ title: 'The numbers', lessons: [
			{ id: 'units', title: 'Percent, ppm and grams per tonne', about: 'What the numbers on an assay sheet mean', parts: [
				{ text: 'An assay says how much of something is in the rock, by weight. Common things are given in <b>percent</b>: parts in a hundred. Rare ones are given in <b>parts per million</b>, or ppm.' },
				{ text: 'A tonne is a million grams. So one gram in a tonne is one part in a million, and <b>1 ppm and 1 g/t are the same number</b>. Gold usually gets g/t. Everything else gets ppm.' },
				{ explore: 'units', start: { power: 0 } },
				{ list: ['<b>1% = 10,000 ppm.</b> Move the decimal four places.', '<b>1 ppm = 1,000 ppb</b> (parts per billion).', '<b>1 ounce per ton = 34.3 g/t.</b> You\u2019ll see it in old reports.'] },
				{ text: 'What counts as a lot depends on the element. Ordinary rock has a few ppb of gold, some tens of ppm of copper, and about 5% iron. So 1 ppm of gold is hundreds of times normal, and 1 ppm of copper is nothing.' },
				{ text: 'The easy mistake is reading one column\u2019s unit into the next. Labs mix ppb, ppm and percent on one sheet, so <b>read the row of units first</b>.' },
			], check: { ask: 'A rock has 4,500 ppm copper. What\u2019s that in percent?', choices: [['0.45%', true, 'Divide by 10,000.'], ['4.5%', false, 'That would be 45,000 ppm.'], ['0.045%', false, 'That would be 450 ppm.'], ['45%', false, 'That\u2019s more copper than chalcopyrite has.']] }, practice: ['units'], tool: 'convert' },
			{ id: 'minerals', title: 'Elements, oxides and minerals', about: 'Turning an assay into something you can see', parts: [
				{ text: 'The lab reports copper. In the core you see chalcopyrite. Chalcopyrite is only about a third copper, and the rest is iron and sulphur, so there\u2019s about three times as much of it as the assay says.' },
				{ explore: 'mineral', start: { which: '0', copper: 1 } },
				{ text: 'This is the best quick check there is. If you logged 3% chalcopyrite and the assay says 0.1% copper, something\u2019s wrong: maybe it was pyrite.' },
				{ heading: 'Why some are written as oxides' },
				{ text: 'The main things in rock are written as if each one came with its oxygen: SiO\u2082, Al\u2082O\u2083, K\u2082O. The rock doesn\u2019t hold little lumps of K\u2082O. It\u2019s an old habit, and a handy one, because <b>the oxides should add up to about 100%</b>. If they don\u2019t, something wasn\u2019t measured, or something\u2019s wrong.' },
				{ text: 'Potassium and K\u2082O aren\u2019t the same number. K\u2082O is 83% potassium. <b>Never compare an element column with an oxide column</b> without converting.' },
				{ list: ['<b>Iron</b> comes as FeO, Fe\u2082O\u2083, or a total written as one of them. Fe\u2082O\u2083 \u00d7 0.9 = FeO.', '<b>LOI</b> (loss on ignition) is what burned off in the furnace: water, carbon dioxide and sulphur. Fresh igneous rock has under about 2%. More means it\u2019s altered.'] },
			], check: { ask: 'You logged 6% chalcopyrite over a metre. About what copper assay should come back?', choices: [['About 2%', true, 'A third of it is copper.'], ['About 6%', false, 'That would need pure copper.'], ['About 18%', false, 'You multiplied by three. The copper is only part of the mineral, so divide.'], ['About 0.2%', false, 'Ten times too low.']] }, practice: ['mineral', 'oxide'], tool: 'convert' },
			{ id: 'limits', title: 'Detection limits', about: 'When a number isn\u2019t really a number', parts: [
				{ text: 'Every method has a floor. Under it, the lab can\u2019t tell something from nothing, so it writes <b>&lt;5</b>: less than five. That isn\u2019t zero, and it isn\u2019t five.' },
				{ text: 'Just above the floor, the numbers are still rough. Here\u2019s the same rock, measured twelve times.' },
				{ explore: 'repeats', start: { real: 8 } },
				{ list: ['<b>At the limit,</b> a result can be off by its own size.', '<b>At about ten times the limit,</b> it\u2019s good enough to compare samples.', '<b>So 6 and 9 ppb are the same number,</b> if the limit is 5.'] },
				{ text: 'For averages and maps, people swap &lt;5 for half the limit, 2.5. That\u2019s fine for a few. If half your samples are under the limit, no trick will fix it: <b>you need a better method</b>.' },
				{ text: 'There\u2019s a ceiling too. A result of &gt;10,000 means \u201cmore than we can measure this way\u201d. Ask for an <b>overlimit</b> assay, because that sample is probably your best one.' },
				{ text: 'And watch the limits when you join old data to new. An old limit of 100 ppb next to a new one of 1 can draw an \u201canomaly\u201d that\u2019s only a change of lab.' },
			], check: { ask: 'The limit is 5 ppb. Two samples come back at 7 and 11. What do you make of it?', choices: [['Nothing: they could be the same', true, 'So close to the limit, a gap of 4 is just noise.'], ['The second has 57% more gold', false, 'The arithmetic is right, but neither number is good enough to say so.'], ['There\u2019s an anomaly at the second', false, 'Not from this. Look for a group of high ones, well above the limit.'], ['The lab made a mistake', false, 'This is normal so close to the limit.']] }, practice: ['limits'] },
		] },
		{ title: 'Getting good numbers', lessons: [
			{ id: 'nugget', title: 'The nugget effect', about: 'Why the same gold vein assays 0 and 40', parts: [
				{ text: 'Gold comes in grains. If a sample catches one, the assay is high. If it misses, the assay is nearly nothing. The rock is the same. <b>You\u2019re counting luck.</b>' },
				{ text: 'Here are ten bags from one rock that really holds 2 g/t. Make the grains bigger.' },
				{ explore: 'grains', start: { size: 2, grams: '30' } },
				{ text: 'The gold didn\u2019t change. But the same 2 g/t in coarse grains is a handful of lumps, and most bags miss them.' },
				{ heading: 'What to do about it' },
				{ list: ['<b>Take more rock.</b> A bigger sample catches more grains, so it scatters less.', '<b>Screen it.</b> A screen fire assay (or metallic screen) sieves out the coarse gold from a kilogram or so, and weighs it by itself.', '<b>Crush finer before splitting.</b> Every time a sample is split, there\u2019s another chance to lose the grains.', '<b>Don\u2019t trust one assay,</b> high or low. If you see gold and the assay says nothing, believe your eyes and send more.'] },
				{ text: 'This isn\u2019t only gold. Diamonds, tin, platinum and tantalum do it too: anything rare that comes in lumps.' },
			], check: { ask: 'You can see gold in the core, and the 30 g fire assay says 0.3 g/t. What\u2019s the best next step?', choices: [['Send the rest for a screen fire assay', true, 'It uses far more rock, and weighs the coarse gold by itself.'], ['Report 0.3 g/t and move on', false, 'The 30 g may just have missed the grains.'], ['Tell the lab they\u2019re wrong', false, 'They may have measured their 30 g perfectly.'], ['Average it with a guess', false, 'You need more rock, not more arithmetic.']] }, practice: ['grains'] },
			{ id: 'digestion', title: 'Digestions and assays', about: 'Aqua regia, four-acid, fusion or fire', parts: [
				{ text: 'Most machines measure a liquid, so first the rock has to be dissolved. <b>What doesn\u2019t dissolve doesn\u2019t get measured.</b> Two labs can both be right about the same rock, and give different numbers.' },
				{ explore: 'dissolve', start: { method: 'aqua' } },
				{ list: ['<b>Aqua regia</b> (two acids) is cheap and gets the sulphides. Good for soils, and for finding ore metals. It\u2019s no good for judging the rock itself: its potassium or aluminum is only the part that came off.', '<b>Four-acid</b> gets nearly everything, so it\u2019s good for rock types and alteration. Tough minerals, like zircon, hold out, and silica can\u2019t be measured, because it boils off.', '<b>Fusion</b> melts the whole rock in a flux. Use it for silica, zirconium, the rare earths, and tough minerals of tin, tungsten or tantalum.', '<b>Fire assay</b> is for gold, platinum and palladium. It melts 30 or 50 g and collects them in lead, so it uses a hundred times more rock than the acids do.'] },
				{ text: 'So before you compare two sets of data, look up the method codes. <b>Aqua regia chromium can\u2019t be put on the same map as fusion chromium.</b>' },
			], check: { ask: 'You want to tell rock types apart by zirconium and titanium. Which method?', choices: [['Fusion', true, 'It\u2019s the only one that gets all of the zircon.'], ['Aqua regia', false, 'It hardly touches zircon.'], ['Fire assay', false, 'That\u2019s for gold, platinum and palladium.'], ['Four-acid', false, 'Close. But some zircon survives it, so zirconium can read low.']] }, practice: ['digestion'] },
			{ id: 'checks', title: 'Standards, blanks and duplicates', about: 'How to know if the lab is right', parts: [
				{ text: 'You can\u2019t check the lab by looking at its numbers. So you hide some samples in the job that you already know the answer to.' },
				{ list: ['<b>Standards</b> are powders with a known grade. They show if the lab reads <b>true</b>.', '<b>Blanks</b> are rock with nothing in it. They show if one sample is getting into <b>the next one</b>.', '<b>Duplicates</b> are the same rock sent twice. They show how much a result <b>bounces around</b>.'] },
				{ text: 'About one of each in every 20 samples is common. Each standard comes with its true value and a standard deviation, which is how far a good lab usually strays. So you can plot it like this.' },
				{ explore: 'control', start: { what: 'fine' } },
				{ list: ['<b>Past 3 on either side: it fails.</b>', '<b>Two in a row past 2, on the same side: that fails too.</b>', '<b>Nearly all on one side:</b> nothing failed, but the lab leans. Ask.'] },
				{ text: 'When one fails, don\u2019t just drop it. The ordinary samples around it went through the same furnace, so <b>get those redone</b>. First, though, check for a mix-up: if it reads exactly like one of your other standards, somebody grabbed the wrong packet.' },
				{ text: 'Put a blank <b>right after</b> the best-looking sample, not in a random spot. That\u2019s where dirt from the crusher would show.' },
				{ text: 'There\u2019s a whole guide on this: how many to send, which to buy, what to do when one fails, and how to write it up. See the <a href="/guides/qaqc/">QA/QC Guide</a>.' },
			], check: { ask: 'A blank placed after a 60 g/t sample comes back at 0.4 g/t. What happened?', choices: [['Some of the rich sample got into it', true, 'The crusher wasn\u2019t cleaned well enough. Whatever comes after a rich sample is in doubt.'], ['The lab reads everything high', false, 'You\u2019d see that in the standards.'], ['The blank has gold in it', false, 'Possible, but check how the other blanks did. The timing points at the 60.'], ['Nothing: 0.4 is small', false, 'It\u2019s 0.4 where there should be none. The next real sample would get it too.']] }, practice: ['control'], tool: 'checks' },
		] },
		{ title: 'Why elements go where they go', lessons: [
			{ id: 'families', title: 'Element families', about: 'What each element would rather bond with', parts: [
				{ text: 'You don\u2019t have to learn a hundred elements one by one. Each one has company it prefers, and there are four kinds.' },
				{ explore: 'families', start: { family: 'sulphide' } },
				{ text: 'That\u2019s why ore metals come in groups. Copper, zinc, lead, silver, arsenic and antimony all like sulphur. Where a fluid made one sulphide, it could make the others, so <b>one can lead you to another</b>.' },
				{ text: 'Some sit on the fence. Iron makes silicates, oxides and sulphides. Molybdenum and nickel lean on sulphur in ore, and on oxygen in ordinary rock. And tungsten and tin mostly go with oxygen in ore: scheelite and cassiterite have no sulphur in them.' },
				{ text: 'There\u2019s a second rule. Elements of about <b>the same size and charge swap for each other</b> in minerals. Rubidium hides in potassium minerals, strontium in calcium ones, and nickel in magnesium ones. It\u2019s why olivine is full of nickel that nobody can mine.' },
			], check: { ask: 'Which of these would you look for beside lead and zinc?', choices: [['Silver', true, 'It likes sulphur too, and it swaps into galena.'], ['Zirconium', false, 'It likes oxygen. It stays in zircon.'], ['Chromium', false, 'It likes oxygen. It sits in chromite.'], ['Lithium', false, 'It likes oxygen, and goes with late granites.']] }, practice: ['family'] },
			{ id: 'melts', title: 'Melts and leftovers', about: 'Why granite and basalt hold different things', parts: [
				{ text: 'When rock melts, or a melt freezes, it doesn\u2019t happen all at once. Each element has to pick: the crystals, or the melt.' },
				{ list: ['<b>Compatible</b> elements fit in the early crystals and leave the melt first: nickel, chromium, cobalt, magnesium.', '<b>Incompatible</b> ones don\u2019t fit, so they stay in the melt till the end: rubidium, cesium, thorium, uranium, the light rare earths, lithium.'] },
				{ explore: 'melt', start: { left: 60 } },
				{ text: 'Look how quickly the compatible one goes. And look how late the other one climbs: the melt has to be nearly used up. That\u2019s why <b>nickel is in the first rocks to form, and lithium in the last</b>. Lithium pegmatites are the final few percent of a big granite.' },
				{ text: 'It also works as a clock. In one family of rocks, plot nickel against thorium. The high-nickel ones came first, and the high-thorium ones last.' },
			], check: { ask: 'A melt starts with 5 ppm of an element that no crystal wants. When a quarter of the melt is left, how much is in it?', choices: [['About 20 ppm', true, 'All of it is packed into a quarter of the melt: four times as much.'], ['About 1 ppm', false, 'That\u2019s what happens to one that crystals do want.'], ['5 ppm: it doesn\u2019t react', false, 'It stays put, but the melt around it shrinks.'], ['About 7 ppm', false, 'Think of the same amount squeezed into a quarter of the space.']] }, practice: ['melt'] },
			{ id: 'mobile', title: 'What moves and what stays', about: 'Seeing through alteration to the first rock', parts: [
				{ text: 'Hot water changes rock, but it can\u2019t move everything. A few elements hardly budge, and they\u2019re how you find out what an altered rock used to be.' },
				{ list: ['<b>Usually stay:</b> aluminum, titanium, zirconium, niobium, thorium, yttrium, and the heavy rare earths.', '<b>Usually move:</b> sodium, potassium, calcium, rubidium, strontium, barium, cesium, and most ore metals.', '<b>Depends on the fluid:</b> silica, magnesium, iron, and the light rare earths.'] },
				{ text: 'Even the ones that stay change their numbers. See what happens when only quartz goes in.' },
				{ explore: 'dilute', start: { mass: 0 } },
				{ text: 'The numbers fall, but <b>the ratio between two that stay put doesn\u2019t change</b>. So Al\u2082O\u2083/TiO\u2082 or Zr/TiO\u2082 can still tell you a rock was a rhyolite when it\u2019s now all sericite and quartz. In the same layer, altered samples fall along a straight line through zero.' },
				{ text: '\u201cStays\u201d is a habit, not a law. Very acid water can move aluminum, and water rich in fluorine or carbonate can move zirconium and the rare earths. <b>Check with two or three</b>: if they agree, they stayed.' },
			], check: { ask: 'Two altered samples have different Al\u2082O\u2083 and different TiO\u2082, but the same ratio. What\u2019s likely?', choices: [['They were the same rock', true, 'Something came in or went out, but those two stayed.'], ['They were different rocks', false, 'Different rocks usually have different ratios.'], ['Aluminum was added to one', false, 'Then the ratio would have changed.'], ['The lab made a mistake', false, 'It would be odd for a mistake to keep the ratio.']] }, practice: ['immobile'], tool: 'gains' },
		] },
		{ title: 'Reading a rock', lessons: [
			{ id: 'patterns', title: 'Spider and rare earth plots', about: 'What the wiggles mean', parts: [
				{ text: 'The rare earths, lanthanum to lutetium, are nearly the same as each other, but each is a bit smaller than the last. So any difference between them comes from how the rock formed.' },
				{ text: 'Raw numbers zigzag, because even-numbered elements are more common everywhere in the universe. So each is <b>divided by the same element in something simple</b>, like a meteorite. What\u2019s left is a smooth line you can read.' },
				{ explore: 'rocks', start: { rock: 'crust', set: 'ree' } },
				{ heading: 'What to look for' },
				{ list: ['<b>The slope.</b> Steep down to the right means little melting, or a melt that\u2019s been through a lot. (La/Yb)<sub>N</sub> puts a number on it: 1 is flat, and 10 is steep.', '<b>The right-hand end.</b> If it\u2019s steep there too, garnet was left behind, holding the heavy ones. So it melted deep.', '<b>A dip at europium.</b> Europium swaps into plagioclase. A dip means plagioclase was left behind or settled out. A peak means it piled up here.', '<b>A trough at niobium, tantalum and titanium,</b> on the longer plot, points at a melt made above a sinking plate, or one that ate some continent.'] },
				{ text: 'Always say <b>what you divided by, and whose numbers</b>. The same rock looks different against a chondrite and against the mantle. And altered rock can fool you on the left-hand side, because rubidium, barium, potassium and strontium move.' },
				{ text: 'What’s a chondrite, and why’s it so close to what the Earth was made from? That’s in the <a href="/guides/astronomy/">Astronomy Guide</a>.' },
			], check: { ask: 'A granite\u2019s rare earths slope down to the right, with a deep dip at europium. What does the dip say?', choices: [['Plagioclase took europium out', true, 'It was left behind, or it crystallised and stayed below.'], ['Garnet was left behind', false, 'That shows as a steep right-hand end.'], ['The lab missed europium', false, 'It\u2019s common, and real, in granite.'], ['It came straight from the mantle', false, 'Those melts have little or no dip.']] }, practice: ['pattern', 'ratio'], tool: 'pattern' },
			{ id: 'alteration', title: 'Alteration indexes', about: 'One number for how altered it is', parts: [
				{ text: 'Around many ore deposits, hot water destroys feldspar. Sodium and calcium wash out, and potassium or magnesium goes in. You can turn that into one number.' },
				{ list: ['<b>Alteration index</b> (Ishikawa): 100 \u00d7 (K\u2082O + MgO) / (K\u2082O + MgO + Na\u2082O + CaO). Fresh volcanic rock is about 20 to 65. Near 100, the feldspar\u2019s gone.', '<b>Chlorite index</b> (CCPI): 100 \u00d7 (MgO + FeO) / (MgO + FeO + Na\u2082O + K\u2082O). It\u2019s high for chlorite, pyrite and iron carbonate, and low for sericite.'] },
				{ text: 'Plotted together, they show <b>which way</b> the rock was changed, not just how much.' },
				{ explore: 'box', start: { what: 'sericite', much: 40 } },
				{ text: 'Up and to the right is the way to a massive sulphide: chlorite right underneath, with sericite around it. Down and to the left is mostly old seawater, which is common and leads nowhere.' },
				{ text: 'The quickest check of all is <b>sodium by itself</b>. A volcanic rock with under 1% Na\u2082O has lost its feldspar. On a map, a patch of low sodium can be far bigger than the ore.' },
				{ text: 'The catch is that these compare amounts, so carbonate can fool them: calcite adds CaO, and pulls the alteration index down in a rock that\u2019s badly altered. Look at the core, too.' },
			], check: { ask: 'A rhyolite has 0.2% Na\u2082O, 0.1% CaO, 5% K\u2082O and 1% MgO. What happened to it?', choices: [['Its feldspar became sericite', true, 'Sodium and calcium are gone, and potassium is high.'], ['Nothing: it\u2019s fresh', false, 'Fresh rhyolite has about 3 or 4% Na\u2082O.'], ['It became chlorite', false, 'Then MgO would be high, and K\u2082O low.'], ['Seawater turned it to albite', false, 'That would add sodium.']] }, practice: ['alteration'], tool: 'alteration' },
			{ id: 'gains', title: 'Gains and losses', about: 'What really came in and went out', parts: [
				{ text: 'Percentages have to add up to 100. So if silica pours in, everything else goes down, even if none of it left. <b>A lower number doesn\u2019t mean it was lost.</b>' },
				{ text: 'The way around it is to find something that stayed put, and measure everything else against that. On this plot, each element\u2019s spot is its fresh amount across, and its altered amount up.' },
				{ explore: 'isocon', start: { mass: 30 } },
				{ list: ['<b>The solid line</b> goes through what stayed. It\u2019s called the isocon.', '<b>Above it</b> was gained. <b>Below it</b> was lost.', '<b>Its slope</b> tells you about the whole rock. Gentler than the dashed line means the rock gained mass.'] },
				{ heading: 'Doing it by hand' },
				{ text: 'Say TiO\u2082 was 0.6% fresh, and is 0.5% now. Then 100 g of fresh rock became 0.6 / 0.5 \u00d7 100 = 120 g. Multiply every altered number by 1.2, and take away the fresh one. If K\u2082O went from 2% to 3%, it\u2019s 3 \u00d7 1.2 \u2212 2 = <b>1.6 g gained for each 100 g of rock</b>.' },
				{ text: 'It all rests on picking the right fresh rock. If the \u201cfresh\u201d sample came from another layer, every answer is wrong, and they\u2019ll look fine. Use the ratios from <b>What moves and what stays</b> to check they match first.' },
			], check: { ask: 'TiO\u2082 went from 0.8% to 1.0%, and nothing moved it. What happened to the rock?', choices: [['It lost 20% of its mass', true, '0.8 / 1.0 = 0.8, so 100 g became 80 g.'], ['It gained 25% of its mass', false, 'It got richer in what stayed, so something else left.'], ['Titanium was added', false, 'We said it stayed.'], ['Nothing changed', false, 'Then TiO\u2082 would be the same.']] }, practice: ['gain'], tool: 'gains' },
		] },
		{ title: 'Finding ore', lessons: [
			{ id: 'background', title: 'Background and anomalies', about: 'How high is high?', parts: [
				{ text: '<b>Background</b> is what\u2019s normal here. An <b>anomaly</b> is what isn\u2019t. You can\u2019t have the second without the first, and there\u2019s no number for it in a book: 80 ppm nickel is odd in granite, and low in ultramafic rock.' },
				{ explore: 'line', start: { cut: 60, logs: '' } },
				{ text: 'Move the line. Lower catches more of the real ones, and more false alarms with them. No spot is perfect, so <b>pick it for what it costs you</b> to check one that turns out to be nothing.' },
				{ text: 'Now try the log scale. Metals in rock and soil pile up low, with a long tail to the right. On a log scale each pile looks even, and the two come apart. So <b>plot metals on a log scale</b>.' },
				{ heading: 'Drawing the line' },
				{ list: ['<b>Don\u2019t use the average.</b> A few high ones drag it up. Use the median, the one in the middle.', '<b>A common start</b> is the median plus two spreads, where the spread is measured in a way that high ones can\u2019t stretch. The Background tool does it.', '<b>Do each rock or soil type by itself.</b> Otherwise you\u2019ll just map the geology.', '<b>Look at the map.</b> Four middling samples in a row beat one high one by itself.'] },
			], check: { ask: 'Copper is about 15 ppm over granite, and 90 over basalt. Which sample deserves a second look?', choices: [['70 ppm over granite', true, 'Nearly five times what\u2019s normal there.'], ['100 ppm over basalt', false, 'Higher, but normal for basalt.'], ['20 ppm over granite', false, 'That\u2019s within the ordinary scatter.'], ['60 ppm over basalt', false, 'That\u2019s lower than usual.']] }, practice: ['anomaly'], tool: 'background' },
			{ id: 'pathfinders', title: 'Pathfinders', about: 'What to look for besides the metal itself', parts: [
				{ text: 'Gold is hard to find by looking for gold: there\u2019s little of it, and it\u2019s lumpy. But the fluid that brought it often brought arsenic too, often a thousand times more of it, and spread it wider. Arsenic is a <b>pathfinder</b>.' },
				{ explore: 'paths', start: { deposit: 'orogenic' } },
				{ text: 'The best thing about them is that they\u2019re <b>sorted by distance</b>. Metals drop out as the fluid cools and moves away. So the mix tells you if you\u2019re close, beside it, or above it.' },
				{ list: ['<b>One element alone proves little.</b> Arsenic is high in plenty of black shale. Look for the set.', '<b>Look for what\u2019s missing.</b> Gold and arsenic without copper, lead or zinc is a different deposit from gold with all of them.', '<b>Ratios can show direction.</b> Zinc over copper goes up as you move away from the hot middle of a massive sulphide.'] },
				{ text: 'These are the usual sets. Real deposits vary, so <b>the best guide is a known one nearby</b>: sample across it, and see what shows up.' },
			], check: { ask: 'Arsenic, antimony, mercury and thallium are up, with some gold, and base metals are low. Best match?', choices: [['Carlin-type gold', true, 'That\u2019s its set, and it has hardly any base metals.'], ['Porphyry copper', false, 'You\u2019d expect copper and molybdenum.'], ['Magmatic nickel-copper', false, 'You\u2019d expect nickel, copper and platinum.'], ['Volcanic massive sulphide', false, 'You\u2019d expect zinc and copper.']] }, practice: ['deposit'] },
			{ id: 'dispersal', title: 'Soil, streams and till', about: 'Following a trail back to its source', parts: [
				{ text: 'Weather, water and ice break ore up and spread it out. That makes a target far bigger than the ore, but fainter. <b>To follow it, you need to know what moved it, and which way.</b>' },
				{ heading: 'Streams' },
				{ text: 'A stream sample is a bit of everything uphill. The farther down you go, the more plain rock is mixed in.' },
				{ explore: 'stream', start: { at: 1 } },
				{ text: 'So a weak number from a big valley can mean more than a strong one from a small gully. <b>Always look at the area upstream.</b> Then sample each branch above it, and follow the one that\u2019s high.' },
				{ heading: 'Soil' },
				{ text: 'Where soil formed from the rock below, it shows what\u2019s right underneath, or just uphill. <b>Sample the same layer every time</b>, usually the rusty B horizon. The leached grey layer above it reads low, and black organic soil can soak metals up out of water.' },
				{ heading: 'Till' },
				{ text: 'Ice carries things down-ice, and not always in the direction it moved last. Its trail is a long ribbon that starts strong and fades. So the ore is <b>up-ice of the best samples</b>, and never under the middle of the trail. In Saskatchewan, that\u2019s most of the work. Soil on lake clay tells you about the clay, not the rock, so sample the till beneath it. The Glacial Guide shows how to tell them apart.' },
			], check: { ask: 'Two stream samples: 60 ppm with 1 km\u00b2 upstream, and 45 ppm with 20 km\u00b2 upstream. Background is 20. Which hints at more metal?', choices: [['45 ppm, with 20 km\u00b2', true, 'It\u2019s 25 over background after being mixed with 20 times the ground.'], ['60 ppm, with 1 km\u00b2', false, 'Higher, but hardly diluted. (60 \u2212 20) \u00d7 1 is far less than (45 \u2212 20) \u00d7 20.'], ['They\u2019re the same', false, 'Multiply each one\u2019s extra by its area, and compare.']] }, practice: ['dilution'] },
			{ id: 'intercepts', title: 'Drill intercepts', about: 'What \u201c12 m at 3 g/t\u201d hides', parts: [
				{ text: 'An intercept boils a lot of assays down to one line. To average them, <b>weight each by its length</b>: grade times metres, added up, then divided by all the metres.' },
				{ text: 'Say 1 m runs 10 g/t, and the next 3 m run 2. That\u2019s (10 + 6) / 4 = 4 g/t. The plain average of 10 and 2 is 6, and it\u2019s wrong.' },
				{ explore: 'hole', start: { cutoff: 0.5, waste: 2 } },
				{ text: 'Same hole, same gold. But you can make it long and thin or short and rich, just by picking the <b>cut-off</b> and how much barren rock to allow inside. So a report has to say which it used.' },
				{ heading: 'Four things to ask' },
				{ list: ['<b>Does one sample carry it?</b> Take out the best metre, and see what\u2019s left. If the answer is \u201cnothing\u201d, that\u2019s one rich metre dressed up as twenty. People call it smearing.', '<b>Is it capped?</b> One freak assay can swing a whole deposit, so very high ones are often cut down to a limit first.', '<b>Is that the true thickness?</b> A hole that runs along a vein makes it look thick. The Structure Guide shows how to fix that.', '<b>Was all the core there?</b> Lost core has no assay. It should count as zero, and be mentioned.'] },
				{ text: 'Joining intercepts from many holes into a whole deposit is the <a href="/guides/resource-estimation/">Resource Estimation Guide</a>.' },
			], check: { ask: 'A news release says 20 m at 5 g/t, including 1 m at 95. What do the other 19 m run?', choices: [['About 0.26 g/t', true, '20 \u00d7 5 = 100, less 95 leaves 5, spread over 19 m.'], ['About 5 g/t', false, 'That\u2019s with the rich metre in it.'], ['About 4.7 g/t', false, 'Take 95 away from the total of 100, not from the average.'], ['You can\u2019t tell', false, 'You can: grade times metres has to add up.']] }, practice: ['average', 'smear'], tool: 'intercepts' },
		] },
	];
	const LIST = PARTS.flatMap(({ lessons }) => lessons);
	return { PARTS, LIST, find: id => LIST.find(lesson => lesson.id === id) };
})();
