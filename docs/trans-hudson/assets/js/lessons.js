// The lessons, in order. Nothing here touches the page.
//   id, title, about     about is the line under its name in the list
//   parts                what's in it, top to bottom: { text }, { heading }, { list } or
//                        { explore, start }: something to play with, from explorers.js
//   check                a question at the end: ask, and choices as [text, isRight, why]
//   practice, tool       the kinds of problem, and the tool, that go with it
const Lessons = (function () {
	const PARTS = [
		{ title: 'Overview', lessons: [
			{ id: 'what', title: 'The Trans-Hudson orogeny', about: 'An ocean that closed, and the belt it left', parts: [
				{ text: 'About 1,800 million years ago, an ocean finished closing where northern Saskatchewan is now. Two old continents met, with volcanic islands and a third, smaller continent caught between them. Mountains rose along the join.' },
				{ text: 'The event is the <b>Trans-Hudson orogeny</b>. The belt of rock it left is the <b>Trans-Hudson Orogen</b>. The mountains are long gone, but the rock from under them is at the surface from La Ronge to Baffin Island.' },
				{ explore: 'step', start: { id: 'superior' } },
				{ text: 'It matters for three reasons. It joined most of the Shield into one continent. It holds nearly all of Saskatchewan’s gold and copper, and guided its uranium. And it shows that plates were working much as they do today, 1.8 billion years ago.' },
				{ text: 'For how oceans open and close in general, see the <a href="/guides/tectonics/">Tectonics Guide</a>. This one is about this belt.' },
			], check: { ask: 'The mountains wore away over 1.7 billion years ago. Is there still a Trans-Hudson Orogen?', choices: [['Yes. It’s the belt of rock', true, 'The orogeny was the event. The orogen is what it left.'], ['No. It ended with the mountains', false, 'Only the height is gone.'], ['Only in Quebec', false, 'It runs through Saskatchewan and Manitoba too.']] }, practice: ['basics'], tool: 'when' },
			{ id: 'steps', title: 'The eight steps', about: 'From one continent splitting to flat land again', parts: [
				{ text: 'The rest of this guide goes through these in order. They take about 400 million years, though most of the action is in the last hundred.' },
				{ explore: 'clock', start: { age: 1900 } },
				{ list: ['<b>Opening</b> took about 150 million years.', '<b>Closing</b> took about 90, with arcs forming and joining the whole way.', '<b>The final collision</b> took about 40.', '<b>Wearing down</b> took about 100.'] },
				{ text: 'The dates are from hundreds of zircons. Most are good to a few million years, which is under 0.3%. What each one means is often less certain than the number.' },
			], check: { ask: 'Which came last?', choices: [['The Superior arriving', true, 'About 1,830 to 1,800 million years ago.'], ['The Wathaman Batholith', false, 'About 1,865 to 1,855.'], ['The arcs joining each other', false, 'About 1,880 to 1,865.']] }, practice: ['order', 'stepname'], tool: 'when' },
			{ id: 'where', title: 'Extent of the orogen', about: 'From South Dakota to Baffin Island', parts: [
				{ text: 'The belt is about 3,000 km long. It wraps around the west and north sides of the Superior Craton. Only about a third of it is at the surface.' },
				{ explore: 'reach', start: { part: 'sask' } },
				{ explore: 'set_reach', start: { which: 'Saskatchewan and Manitoba' } },
				{ text: 'The two ends are quite different. In the southwest, there are 500 km of arcs and mud. In Quebec, the edge of a continent went straight down under another, and little of the ocean is left.' },
			], check: { ask: 'What does the belt wrap around?', choices: [['The Superior Craton', true, 'On its west and north sides.'], ['The Hearne Craton', false, 'It runs along one side of that.'], ['The Grenville', false, 'That came 800 million years later, on the Superior’s other side.']] }, practice: ['basics', 'beyond'], tool: 'cases' },
			{ id: 'pieces', title: 'Main divisions', about: 'Two edges, a middle, and something hidden', parts: [
				{ text: 'Cross northern Saskatchewan and Manitoba from northwest to southeast, and you go through three parts, with a fourth underneath.' },
				{ explore: 'set_divisions', start: { which: 'Reindeer Zone' } },
				{ explore: 'section', start: { part: 'glennie' } },
				{ text: 'What’s unusual is the middle. In most collisions, the arcs and sea floor end up as a narrow strip. Here, there are hundreds of kilometres of them, and most is <b>new crust</b> that had never been part of a continent.' },
			], check: { ask: 'Why is so much of the ocean’s crust still here?', choices: [['The Sask Craton kept the two large continents from closing all the way', true, 'It jammed in the middle, with the arcs lying over it.'], ['The ocean was shallow', false, 'It was a real ocean, with arcs and sea floor.'], ['The collision never finished', false, 'It did, by about 1,800 million years ago.']] }, practice: ['basics', 'domainmap'], tool: 'domains' },
			{ id: 'domains', title: 'Lithotectonic domains', about: 'Ten blocks on the map, and what each one was', parts: [
				{ text: 'Saskatchewan’s Shield is divided into <b>domains</b>: blocks with their own rock and structure. Each one was something in the ocean, or beside it.' },
				{ explore: 'domain', start: { id: 'glennie' } },
				{ text: 'The colours are used all through this guide: <b>tan</b> for the Hearne, <b>green</b> for arcs, <b>yellow-green</b> for sediment, and <b>pink</b> for the Sask Craton.' },
				{ text: 'Domains are a mapping tool, and the lines have been redrawn several times. <a href="/geology/domains/">Geologic Domains</a> has each one in full, with its older names.' },
			], check: { ask: 'Which domain was a deep basin of mud between arcs?', choices: [['Kisseynew', true, 'It’s now garnet and graphite gneiss.'], ['Glennie', false, 'That was islands, then granite.'], ['Mudjatik', false, 'That’s old continent.']] }, practice: ['domainmap', 'domainwas'], tool: 'domains' },
			{ id: 'names', title: 'Older names', about: 'Reading reports from before 2012', parts: [
				{ text: 'The belt has been studied for over a century, and the names have moved. If you’re working from old assessment files, you’ll meet all of these.' },
				{ explore: 'set_oldnames', start: { which: 'Hudsonian orogeny' } },
				{ text: 'The name Trans-Hudson came into use in the early 1980s, from Paul Hoffman’s work. Before that, it was thought of as old crust that had been heated again, and not as an ocean closing.' },
				{ text: 'Old dates need care too. Ages from potassium–argon, common before about 1985, mostly record cooling. They’re often 50 to 100 million years too young for the event people wanted to date.' },
			], check: { ask: 'A 1978 report gives a potassium–argon age of 1,720 million years for a gneiss. What does it probably date?', choices: [['When the rock cooled', true, 'Mica starts keeping time only below about 300 °C.'], ['When the gneiss first formed', false, 'That was probably far earlier.'], ['The peak of heat', false, 'That was about 1,820 to 1,800.']] }, practice: ['dates'], tool: 'domains' },
			{ id: 'detective', title: 'History of ideas', about: 'A buried conductor, and a continent nobody knew about', parts: [
				{ text: 'Much of this was found in the last 50 years, a good part of it by people in Saskatoon and Regina.' },
				{ explore: 'set_detective', start: { which: 'Rock that was too old' } },
				{ text: 'The Sask Craton is the best story. In the 1980s, everyone thought the arcs lay on more arcs. Then gneiss from a few small patches near Pelican Narrows gave ages over 2,400 million years. Soon after, seismic surveys showed that the same rock carries on under everything for hundreds of kilometres.' },
			], check: { ask: 'What first showed that the belt carries on under the prairies?', choices: [['A buried zone that conducts electricity', true, 'Found in the late 1960s, and followed from the Black Hills to Saskatchewan.'], ['Drill holes for potash', false, 'Those stop far above the basement.'], ['Satellite photos', false, 'There’s nothing to see at the surface.']] }, practice: ['deep'], tool: 'terms' },
		] },

		{ title: 'Cratons and the Manikewan Ocean', lessons: [
			{ id: 'cratons', title: 'The cratons', about: 'Hearne, Superior, Sask, Rae and Wyoming', parts: [
				{ explore: 'set_cratons', start: { which: 'Sask' } },
				{ text: 'They’re told apart mainly by age. Granite about 2,700 million years old could be Superior or Hearne. At about 2,480, it’s almost certainly Sask. That makes zircon ages in sand very useful here.' },
				{ text: 'The Hearne wasn’t alone. By about 1,900 million years ago, it was joined to the Rae along the <b>Snowbird tectonic zone</b>. Whether an ocean closed there, or it’s a fault inside one continent, is still argued.' },
			], check: { ask: 'Drill core has granite gneiss about 2,480 million years old. Which craton is it, most likely?', choices: [['Sask', true, 'Its younger granites are about 2,530 to 2,430 million years old.'], ['Superior', false, 'Nearly all of it is over 2,650.'], ['Hearne', false, 'It’s mostly 2,700 to 2,570.']] }, practice: ['cratons', 'dates'], tool: 'date' },
			{ id: 'split', title: 'Rifting', about: 'About 2,100 to 2,050 million years ago', parts: [
				{ text: 'The Hearne’s southeast side stretched and broke. The evidence is at the very bottom of the Wollaston: coarse sand and lava, dated at about 2,075 to 2,080 million years.' },
				{ text: 'On the other side, dykes about 2,070 million years old cut the Superior’s edge. So the two sides were being stretched at about the same time.' },
				{ explore: 'step', start: { id: 'split' } },
				{ text: 'Does that mean the Hearne and Superior were joined before? Maybe not. A continent can split from one neighbour and meet another. What was on the other side of the Hearne isn’t known for sure.' },
			], check: { ask: 'What shows that a rift came first in the Wollaston?', choices: [['Lava and coarse sand at the bottom of the pile', true, 'That’s what fills a rift, before the sea gets in.'], ['Graphite', false, 'That was black mud from later, in quieter water.'], ['Its folds', false, 'Those came with the collision.']] }, practice: ['ocean'], tool: 'when' },
			{ id: 'wollaston', title: 'The Hearne margin: Wollaston Supergroup', about: 'The Wollaston, from beach to gneiss', parts: [
				{ text: 'For over 100 million years, the southeast edge of the Hearne was a quiet coast. What settled there is the <b>Wollaston Supergroup</b>, in four groups.' },
				{ explore: 'set_margin', start: { which: 'Daly Lake' } },
				{ text: 'The black mud is the important part. It had carbon from microbes, and heat turned that into <b>graphite</b>. Graphite is weak and slippery, so later faults followed it. And it conducts, so it shows up in EM surveys, even under the Athabasca sandstone.' },
				{ explore: 'tale_wollaston', start: { which: 'A quiet shore' } },
			], check: { ask: 'Where did the graphite in the Wollaston come from?', choices: [['Carbon in black sea-floor mud', true, 'From microbes. There were no plants yet.'], ['Coal swamps', false, 'Land plants came 1,500 million years later.'], ['Diamonds that broke down', false, 'They have nothing to do with it.']] }, practice: ['ocean', 'domainwas'], tool: 'domains' },
			{ id: 'farshore', title: 'The Superior margin', about: 'Sand and sulphur at Thompson, lava in Quebec', parts: [
				{ text: 'The other coast is in Manitoba and Quebec. At Thompson, sand, limestone, mud and iron formation were laid on old gneiss: the <b>Ospwagan Group</b>. Some of the mud had plenty of sulphur.' },
				{ text: 'About 1,880 million years ago, this edge was stretched again. Very hot magma from the mantle cut through the mud, took in its sulphur, and dropped nickel sulphide. The same happened in northern Quebec at about the same time, and that’s now the Raglan mine.' },
				{ explore: 'tale_thompson', start: { which: 'Nickel' } },
				{ text: 'So while arcs were running into each other in the ocean, its far side was having a quite separate pulse of magma. Why isn’t agreed. A plume, or stretching behind a trench, are both suggested.' },
			], check: { ask: 'What did the mud at Thompson add to the magma?', choices: [['Sulphur', true, 'It made drops of sulphide, which gathered the nickel.'], ['Nickel', false, 'That came from the mantle, in the magma.'], ['Water, which cooled it', false, 'It may have had some, but the sulphur is what mattered.']] }, practice: ['ocean', 'oreprocess'], tool: 'ores' },
			{ id: 'wide', title: 'Width of the Manikewan Ocean', about: 'Manikewan, and what’s left of its floor', parts: [
				{ text: 'The usual number is <b>up to about 5,000 km</b>, as wide as the North Atlantic. It’s from old magnetism, which gives how far north or south each side was.' },
				{ explore: 'size', start: { wide: 5000, speed: 6 } },
				{ text: 'Treat it as a rough upper figure. Few rocks of the right age have kept their magnetism through the later heat, and it says nothing about east to west.' },
				{ text: 'Most of the floor is gone. One good piece is in northern Quebec: the <b>Watts Group</b>, also called the Purtuniq ophiolite. It has mantle rock, gabbro, sheeted dykes and lava, about 1,998 million years old. Smaller slices are in Flin Flon and La Ronge.' },
			], check: { ask: 'What’s the ocean’s width based on?', choices: [['The tilt of magnetism in old rock', true, 'It gives latitude, so only the north to south distance.'], ['The width of the Reindeer Zone', false, 'That’s been squeezed, and was never the whole ocean.'], ['How long it took to close', false, 'You’d need a speed as well, and that isn’t known.']] }, practice: ['ocean'], tool: 'terms' },
		] },

		{ title: 'Island arcs and ore', lessons: [
			{ id: 'arcs', title: 'Island arcs', about: 'New land from 1,920 million years ago', parts: [
				{ text: 'From about 1,920 million years ago, sea floor began to sink within the ocean, and lines of volcanoes grew above it. Think of Tonga or the Marianas today.' },
				{ explore: 'step', start: { id: 'arcs' } },
				{ list: ['<b>Lava:</b> basalt to rhyolite, much of it in pillows, with thick piles of broken debris.', '<b>Chemistry:</b> plenty of water, and little niobium or titanium. That’s the mark of an arc.', '<b>Isotopes:</b> straight from the mantle, with hardly any old crust mixed in. That’s why it’s called <b>juvenile</b>.'] },
				{ text: 'The <a href="/guides/igneous/">Igneous Guide</a> has charts for telling an arc from sea floor by its chemistry.' },
			], check: { ask: 'What does “juvenile crust” mean?', choices: [['New crust, straight from the mantle', true, 'Not old continent, melted again.'], ['Crust under 100 million years old', false, 'It isn’t about its age now. This is 1.9 billion years old.'], ['Thin crust', false, 'It can be thick.']] }, practice: ['arcs'], tool: 'domains' },
			{ id: 'flinflon', title: 'Flin Flon and the Amisk Collage', about: 'Not one volcano, but a collage', parts: [
				{ text: 'For decades, all of Flin Flon’s green rock was mapped as one unit. In the 1990s, dating and chemistry showed it’s at least <b>four kinds of thing, from different places</b>.' },
				{ explore: 'set_flinflon', start: { which: 'Island arcs' } },
				{ text: 'The boundaries are shear zones, and granite about 1,870 million years old cuts across some of them. So the pieces were together by then, long before any continent arrived. The result is the <b>Amisk Collage</b>.' },
				{ explore: 'tale_flinflon', start: { which: 'They join' } },
				{ text: 'For exploration, the split matters. Nearly all of the massive sulphide is in the arcs, and hardly any in the ocean floor. Telling one basalt from the other is a first step.' },
			], check: { ask: 'You’re looking for copper and zinc near Flin Flon. Which basalt is better?', choices: [['Arc basalt, with rhyolite nearby', true, 'Nearly all of the deposits are in arc rock.'], ['Ocean-floor basalt', false, 'It has hardly any known ore here.'], ['It makes no difference', false, 'It makes a great deal of difference in this belt.']] }, practice: ['arcs', 'oreprocess'], tool: 'ores' },
			{ id: 'glennie', title: 'Glennie Domain', about: 'Islands, then granite after granite', parts: [
				{ text: 'The Glennie is mostly granite, with strips of volcanic rock and sediment in it. The largest strip is the <b>Pine Lake greenstone belt</b>, with the Seabee and Santoy gold.' },
				{ explore: 'tale_glennie', start: { which: 'Islands' } },
				{ text: 'Its arcs are about the same age as Flin Flon’s, and the two shared granite and sediment from about 1,870 on. So many treat them as one block: the <b>Flin Flon–Glennie Complex</b>. By then it was thick enough to act like a small continent.' },
				{ text: 'None of it is where it formed. The whole domain is a sheet that slid over the Sask Craton.' },
			], check: { ask: 'What’s under the Glennie?', choices: [['The Sask Craton', true, 'It shows through three small windows.'], ['The Hearne', false, 'That’s to the northwest, past the Wathaman.'], ['Sea floor', false, 'Scraps of it are in the sheet, but it isn’t what’s below.']] }, practice: ['arcs', 'domainwas'], tool: 'domains' },
			{ id: 'laronge', title: 'La Ronge Domain', about: 'A narrow arc with gold in it', parts: [
				{ text: 'This belt is only 10 to 30 km wide, but it carries on for hundreds of kilometres. In Manitoba, it’s called Lynn Lake.' },
				{ list: ['<b>Lawrence Point Assemblage:</b> a slice of ocean floor, over 1,880 million years old.', '<b>Reed Lake Assemblage:</b> a chain of islands beside it, about 1,900 to 1,860.', '<b>Plutons:</b> Star Lake and others, about 1,855 to 1,846. Gold is in and around them.'] },
				{ explore: 'domain', start: { id: 'la-ronge' } },
				{ text: 'Did it start as the same arc as the Glennie? It’s an open question. The seismic lines suggest a break between them that goes right to the base of the crust, so they may have been far apart.' },
			], check: { ask: 'What’s La Ronge called on the Manitoba side?', choices: [['Lynn Lake', true, 'The same belt, with another name.'], ['Chipewyan', false, 'That’s the Wathaman.'], ['Sickle', false, 'That’s a sediment, like the McLennan.']] }, practice: ['arcs', 'domainmap'], tool: 'domains' },
			{ id: 'rottenstone', title: 'Rottenstone Domain', about: 'Mud in front of an arc', parts: [
				{ text: 'Between the Wathaman and La Ronge is a wide band of gneiss that began as mud and sand. It probably piled up in front of the La Ronge’s islands, on the side facing the Hearne.' },
				{ text: 'As the arc closed on the continent, that sediment was squeezed and thickened. Then the Wathaman came up through it, and later heat melted it in place, about 1,835 to 1,815 million years ago. Many outcrops are half pale granite and half dark gneiss: <b>migmatite</b>.' },
				{ explore: 'domain', start: { id: 'rottenstone' } },
				{ text: 'There’s one odd deposit in it. The <b>Rottenstone mine</b> was a small, very rich pod of nickel, copper and platinum in ultramafic rock. It was mined out in the 1960s. Nobody has found another like it.' },
			], check: { ask: 'What’s the Rottenstone’s migmatite?', choices: [['Sediment that partly melted where it was', true, 'The pale parts are the melt.'], ['Lava with bubbles', false, 'It’s gneiss, from deep down.'], ['Weathered granite', false, 'Despite the domain’s name, it’s hard rock.']] }, practice: ['domainwas'], tool: 'domains' },
			{ id: 'hotsprings', title: 'Volcanogenic massive sulphides', about: 'Why there’s copper and zinc at Flin Flon', parts: [
				{ text: 'While the arcs were still at sea, hot water was running through the sea floor. Where it came out, metal piled up. These are <b>volcanogenic massive sulphides</b>, or VMS.' },
				{ explore: 'set_vms', start: { which: '2. Water takes up metal' } },
				{ text: 'The Flin Flon belt, from Hanson Lake to Snow Lake, has over 25 deposits that have been mined and dozens more that haven’t. The Flin Flon mine itself held over 60 million tonnes.' },
				{ text: 'At <b>McIlvenna Bay</b>, near Hanson Lake, the rock is hidden under flat limestone. It was found in 1988 by EM surveys, and made its first concentrate in June 2026.' },
				{ text: 'The heat that came later changed the clues. Altered rock full of chlorite and white mica turned into rock with garnet, kyanite, staurolite and cordierite. Around Snow Lake, that’s what people look for.' },
			], check: { ask: 'Near Snow Lake, you find volcanic rock packed with kyanite and staurolite. Why is that interesting?', choices: [['It may be rock that hot springs altered, then heat changed', true, 'Those minerals need extra aluminum, which is left when hot water strips other elements.'], ['It shows a deep trench', false, 'The heating was moderate, and came much later.'], ['It isn’t. Every basalt does that', false, 'Ordinary basalt turns to amphibolite.']] }, practice: ['oreprocess'], tool: 'ores' },
		] },

		{ title: 'Accretion', lessons: [
			{ id: 'joins', title: 'Accretion, step by step', about: 'Arcs meet arcs, then a continent', parts: [
				{ text: 'The ocean didn’t close with one crash. The pieces joined up in steps, and each has its own evidence.' },
				{ explore: 'set_joins', start: { which: 'La Ronge and the Hearne' } },
				{ heading: 'How the dates are fixed' },
				{ list: ['<b>Granite that cuts both sides</b> of a fault came after they joined.', '<b>Sediment lying across both</b> did too.', '<b>Rock heated or folded</b> in one step, then cut by undeformed granite, is caught in between.'] },
				{ text: 'The Wathaman does the first job for the Hearne and Rottenstone. Small plutons do it for Flin Flon.' },
			], check: { ask: 'A granite 1,865 million years old cuts both the Hearne’s gneiss and the Rottenstone. What does it show?', choices: [['The two were joined by then', true, 'The same magma went into both.'], ['They joined at exactly that time', false, 'It could have been earlier.'], ['The Rottenstone is part of the Hearne', false, 'They have different histories up to then.']] }, practice: ['joining'], tool: 'date' },
			{ id: 'wathaman', title: 'The Wathaman Batholith', about: 'Andes in Saskatchewan', parts: [
				{ text: 'With the La Ronge arc stuck to it, the Hearne now had a new edge. Sea floor began to sink under that, to the northwest. Magma filled the edge of the continent from about <b>1,865 to 1,855 million years ago</b>.' },
				{ explore: 'step', start: { id: 'andes' } },
				{ text: 'The result is about 900 km long, and among the largest granite bodies of its age anywhere. You can know much of it on sight, by <b>pink feldspar crystals several centimetres long</b>.' },
				{ text: 'It formed in about 10 to 20 million years, which is fast for its size. Then it stopped. Something shut off the magma: perhaps the arrival of the Glennie and Flin Flon.' },
				{ text: 'Volcanoes must have stood above it. They’ve all worn away. What’s left is what was 10 km or more below them.' },
			], check: { ask: 'Which modern mountains are most like the Wathaman’s?', choices: [['The Andes', true, 'Sea floor sinking under the edge of a continent.'], ['The Himalayas', false, 'That came next, with the collision.'], ['Hawaii', false, 'That’s a hot spot, far from any edge.']] }, practice: ['joining', 'domainmap'], tool: 'domains' },
			{ id: 'successor', title: 'Successor arcs', about: 'A second round of volcanoes, through the first', parts: [
				{ text: 'After the Flin Flon and Glennie joined, sea floor kept sinking somewhere nearby. A new arc grew <b>through</b> the old ones, from about 1,876 to 1,830 million years ago.' },
				{ list: ['Its granites cut the older faults, so they’re called <b>stitching plutons</b>.', 'They make up much of the Glennie, and a large share of Flin Flon.', 'Its own volcanoes are mostly gone, but some of their ash and lava is in the sediment.'] },
				{ text: 'The latest are richer in potassium. Some at Star Lake, about 1,855 to 1,846 million years old, have gold in and around them. The gold is younger than the granite, which was simply stiff enough to crack.' },
				{ text: 'When these granites stop, at about 1,830, the last sea floor had gone down. That’s one of the best dates for the end of the ocean.' },
			], check: { ask: 'Arc granite stops forming at about 1,830 million years ago. What does that suggest?', choices: [['There was no sea floor left to sink', true, 'No sinking plate, no arc magma.'], ['The mantle froze', false, 'It’s still hot today.'], ['The mountains got too high', false, 'Height doesn’t stop magma.']] }, practice: ['joining', 'dates'], tool: 'date' },
			{ id: 'kisseynew', title: 'The Kisseynew basin', about: 'A sea that lasted under 30 million years', parts: [
				{ text: 'Between the two groups of arcs was a deep sea. From about 1,855 million years ago, mud and sand poured into it, carried by currents down its slopes. That’s the <b>Burntwood Group</b>.' },
				{ explore: 'tale_kisseynew', start: { which: 'Mud and sand pour in' } },
				{ text: 'By 1,835 it was being squeezed shut, and by 1,810 its middle was at about 750 °C. Burial alone can’t heat rock that much, that fast, at only 20 km. So the crust below must already have been hot, or thin, or both. Many think the basin had only just opened, behind an arc.' },
				{ text: 'In Saskatchewan, it’s a narrow arm between the Glennie and La Ronge, and a wide part in the east. Most is in Manitoba.' },
			], check: { ask: 'What’s odd about the Kisseynew’s heat?', choices: [['It got very hot without being deep', true, 'About 750 °C, at around 20 km. That’s about 37 °C for each km.'], ['It never got hot', false, 'It partly melted.'], ['It was hottest at its edges', false, 'It was hottest in the middle.']] }, practice: ['joining', 'heat'], tool: 'depth' },
			{ id: 'rivers', title: 'Missi and McLennan groups', about: 'The Missi and McLennan groups', parts: [
				{ text: 'By about 1,845 million years ago, the joined arcs were high enough for rivers. They laid gravel and sand on worn volcanic rock. It’s the <b>Missi Group</b> on the Flin Flon side, and the <b>McLennan Group</b> on the La Ronge side.' },
				{ text: 'On Missi Island, in Amisk Lake, you can put a hand on the contact: red-weathered lava, then pebbles of that same lava. There were no plants, so the rivers spread out in wide, shallow braids.' },
				{ explore: 'sand', start: { which: 'missi' } },
				{ text: 'It’s useful for mapping. River sand has grains of <b>magnetite</b>, and the deep-sea mud doesn’t. So the Missi shows as bright bands on a magnetic map, and you can trace folds with it, even under limestone.' },
			], check: { ask: 'On a magnetic map of the Kisseynew, what are the bright, curving bands?', choices: [['River sandstone of the Missi or McLennan', true, 'It has magnetite, and the grey gneiss around it doesn’t.'], ['Graphite', false, 'That conducts, but isn’t magnetic.'], ['Iron meteorites', false, 'No.']] }, practice: ['joining', 'clues'], tool: 'sand' },
			{ id: 'sandclues', title: 'Detrital zircons', about: 'Zircons on three shores', parts: [
				{ text: 'Sand on each side of the ocean began with grains from one continent only. As the arcs came close, theirs appeared too. The first bed with both dates the approach.' },
				{ explore: 'sand', start: { which: 'late' } },
				{ list: ['<b>Lower Wollaston:</b> only Hearne grains, about 2,650 to 2,550.', '<b>Upper Wollaston:</b> grains as young as 1,880. The arcs were in reach.', '<b>Pipe Formation, at Thompson:</b> only Superior grains, about 2,700.', '<b>Grass River Group, by Thompson:</b> about 1,840, with arc grains. The arcs had reached the Superior.'] },
				{ text: 'The <b>Detrital zircon sources</b> tool sorts a list of ages this way.' },
			], check: { ask: 'The Pipe Formation at Thompson has only grains about 2,700 million years old. What does that say?', choices: [['The arcs were still far from the Superior', true, 'None of their grains reached it.'], ['It’s 2,700 million years old', false, 'It’s younger than its grains. It could be far younger.'], ['There were no arcs yet', false, 'There may have been, but out of reach.']] }, practice: ['clues', 'dates'], tool: 'sand' },
		] },

		{ title: 'Terminal collision', lessons: [
			{ id: 'pelican', title: 'The Pelican Thrust', about: 'The Pelican Thrust, about 1,840 to 1,830 million years ago', parts: [
				{ text: 'The joined arcs met a small continent, and it was too light to go down. Instead, <b>the arcs rode up over it</b>, to the southwest, for at least 100 km.' },
				{ explore: 'step', start: { id: 'sask' } },
				{ text: 'The surface they slid on is the <b>Pelican Thrust</b>: up to a few kilometres of mylonite, with hot rock above and below. It’s at the surface around four windows, where it was later folded up and worn through.' },
				{ explore: 'domain', start: { id: 'pelican' } },
				{ text: 'Everything you see in the Glennie and Flin Flon is the upper sheet. In the seismic images, it’s from a few kilometres to perhaps 20 km thick. A deep enough hole at Seabee would go right through into a different continent.' },
			], check: { ask: 'What is a window?', choices: [['A hole worn through a thrust sheet, showing the rock below', true, 'The Pelican window shows the Sask Craton.'], ['A gap in the cloud on air photos', false, 'It’s in the rock.'], ['An open cave', false, 'You walk on it. There’s nothing hollow.']] }, practice: ['collision', 'deep'], tool: 'domains' },
			{ id: 'superior', title: 'Collision with the Superior', about: 'The final collision, 1,830 to 1,800 million years ago', parts: [
				{ text: 'With the last sea floor gone, the Superior pressed in from the east and southeast. The Hearne, arcs, Sask and Superior were now one mass, and it had to get shorter.' },
				{ explore: 'step', start: { id: 'superior' } },
				{ text: 'The main heat and folding across the whole belt are from this time. In Saskatchewan, most dates for peak heat are about <b>1,820 to 1,800 million years</b>.' },
				{ text: 'It didn’t stop everywhere at once. Near Thompson, the Superior’s edge went on being squeezed and sheared until about 1,720. In Saskatchewan, it was mostly over by 1,770.' },
			], check: { ask: 'Where did squeezing go on the longest?', choices: [['At Thompson, on the Superior’s edge', true, 'Until about 1,750 to 1,720 million years ago.'], ['In the Mudjatik', false, 'That was far from the front, and mostly done by 1,800.'], ['In the Wathaman', false, 'It’s mostly undeformed, apart from its edges.']] }, practice: ['collision', 'order'], tool: 'when' },
			{ id: 'folds', title: 'Deformation phases', about: 'D1 to D4, and why outcrops are so complicated', parts: [
				{ text: 'Geologists number the times a rock was deformed: D1, D2 and so on. In the Reindeer Zone, there are usually four.' },
				{ explore: 'set_phases', start: { which: 'D2' } },
				{ text: 'D2 folds were nearly flat-lying. D3 then folded those again, along lines that run north and northeast. Where the two cross, you get <b>domes, basins and hooks</b>. The Mudjatik’s “egg tray” pattern is one result.' },
				{ text: 'Be careful with numbers from different reports. One author’s D2 can be another’s D3, or only a local event. Compare what each fold looks like and what cuts it, not the number.' },
			], check: { ask: 'Two reports both describe “D3”. Can you assume it’s the same event?', choices: [['No. Check what it looks like and its age', true, 'Each author counts what they can see in their own area.'], ['Yes. The numbers are official', false, 'Nobody assigns them centrally.'], ['Yes, if both are in Saskatchewan', false, 'They can still differ from one lake to the next.']] }, practice: ['collision'], tool: 'terms' },
			{ id: 'shearzones', title: 'Major shear zones', about: 'Five to know', parts: [
				{ text: 'As the collision went on, movement gathered into a few zones. Early ones were gently dipping thrusts. Later ones were steep, with blocks sliding sideways.' },
				{ explore: 'set_zones', start: { which: 'Tabbernor Fault' } },
				{ text: 'They matter for two reasons. They separate the domains, so you know when you’ve crossed one. And they were paths for hot water, so many gold occurrences are in or beside them.' },
				{ text: 'The <a href="/guides/structure/">Structure Guide</a> has a section on telling which way a shear zone moved.' },
			], check: { ask: 'The Needle Falls Shear Zone cuts the Wathaman Batholith. What does that tell you?', choices: [['It moved after about 1,855 million years ago', true, 'It has to be younger than what it cuts.'], ['It’s older than the Wathaman', false, 'Then the granite would cut it.'], ['It’s still moving', false, 'It’s been quiet for over a billion years, as far as is known.']] }, practice: ['collision', 'dates'], tool: 'terms' },
			{ id: 'heat', title: 'Metamorphism', about: 'Hot in the middle, deep at the edge', parts: [
				{ text: 'Minerals record how hot and how deep each rock got. Across this belt, the pattern is uneven, and it says a good deal about how the collision worked.' },
				{ explore: 'set_heat', start: { which: 'Kisseynew' } },
				{ explore: 'pt', start: { which: 'Kovik eclogite, Quebec' } },
				{ text: 'In Saskatchewan and Manitoba, most rock was <b>hot but not deep</b>. Herman Zwanzig, of the Manitoba survey, called the belt “hot, thin and mineral-rich”. Young arc crust has plenty of heat, and is weak, so it spreads out rather than stacking up very high.' },
				{ text: 'In Quebec, it was the reverse. Old, cold continent went down fast, and came back with eclogite.' },
			], check: { ask: 'Gneiss reached 770 °C at 5 kilobars. About how deep was it?', choices: [['About 18 km', true, 'Each kilobar is about 3.6 km of rock.'], ['About 50 km', false, 'That would be about 14 kilobars.'], ['About 5 km', false, 'A kilobar isn’t a kilometre.']] }, practice: ['heat'], tool: 'depth' },
			{ id: 'melts', title: 'Collisional granites', about: 'Melted mud, and melted continent', parts: [
				{ text: 'Two kinds of granite came with the collision. Neither needed a sinking plate.' },
				{ list: ['<b>White granite and pegmatite</b> in the Rottenstone, Kisseynew and Wollaston. It’s melted mudstone, with muscovite, garnet and tourmaline. About 1,835 to 1,800 million years old.', '<b>Hudson granites</b> across the Hearne and Rae, over a huge area behind the front. It’s melted old continent. About 1,850 to 1,810.'] },
				{ explore: 'tale_hinterland', start: { which: 'Hudson granites' } },
				{ text: 'The Hudson granites show that heat and strain reached <b>hundreds of kilometres</b> behind the collision, as they do in Tibet. Some pegmatites in the Wollaston have uranium, and may have been one source for the later deposits.' },
			], check: { ask: 'A pegmatite has muscovite, garnet and black tourmaline. What melted to make it?', choices: [['Mudstone', true, 'It has aluminum and boron to spare.'], ['Basalt', false, 'That gives melts with little aluminum to spare.'], ['Mantle', false, 'That gives basalt.']] }, practice: ['heat', 'collision'], tool: 'date' },
			{ id: 'deepimage', title: 'Deep structure and Lithoprobe', about: 'What seismic lines show', parts: [
				{ text: 'From 1991, a national project called <b>Lithoprobe</b> ran seismic lines across the whole belt. Trucks vibrated the road, and echoes came back from as deep as the mantle.' },
				{ explore: 'set_root', start: { which: 'The root' } },
				{ explore: 'section', start: { part: 'sask' } },
				{ text: 'The crust still has a small <b>root</b> under the Sask Craton. Most belts this old have flattened out at the base. This one seems to have cooled and stiffened before it could.' },
			], check: { ask: 'What did the seismic lines show about the Sask Craton?', choices: [['It’s over 100,000 km², though hardly any is exposed', true, 'It runs under most of the Reindeer Zone.'], ['It’s only as large as its windows', false, 'Those are tiny holes in what covers it.'], ['It isn’t there', false, 'It shows clearly.']] }, practice: ['deep'], tool: 'terms' },
			{ id: 'conductor', title: 'The North American Central Plains conductor', about: 'One of the longest on Earth', parts: [
				{ text: 'The <b>North American Central Plains anomaly</b> is a zone of rock that conducts electricity. It runs about 1,500 km, from the Black Hills under Saskatchewan, and then northeast along the belt.' },
				{ text: 'For 30 years, nobody knew what it was. Alan Jones and others tracked it to where it comes near the surface, near La Ronge. It’s <b>sulphide and graphite in old mud</b>, smeared together along fold hinges so that current can run along the belt.' },
				{ text: 'It dips northwest under the La Ronge. That fits mud on the Hearne’s edge being squeezed and carried down as the arc came in.' },
				{ text: 'For exploration, it’s a warning: graphite and barren sulphide make far more EM anomalies here than ore does. The <a href="/guides/geophysics/">Geophysics Guide</a> covers telling them apart.' },
			], check: { ask: 'What makes the long conductor?', choices: [['Sulphide and graphite, joined up along folds', true, 'From mud on the old sea floor.'], ['Salt water in the prairie beds', false, 'Those are above it. This is in the basement.'], ['Melted rock', false, 'It’s been cold for over a billion years.']] }, practice: ['deep'], tool: 'terms' },
		] },

		{ title: 'Cooling, erosion and later ore', lessons: [
			{ id: 'rising', title: 'Exhumation and cooling', about: 'From 20 km down to daylight', parts: [
				{ text: 'Rock now at the surface in the Glennie was 10 to 25 km down at the peak. It had to come up as the mountains wore away, and it cooled on the way.' },
				{ explore: 'tale_rising', start: { which: 'Gold' } },
				{ explore: 'rise', start: { deep: 20, years: 100 } },
				{ text: 'Different minerals start keeping time at different temperatures, so dating several from one rock gives its path. Most of the belt cooled at only a few degrees in a million years. That’s <b>slow wearing down</b>, not sudden collapse.' },
				{ text: 'In Quebec, the rock beside the eclogite took over 150 million years to cool. The Himalayas’ version took under 50.' },
			], check: { ask: 'Hornblende in a gneiss gives 1,790 million years, and biotite gives 1,750. Why the difference?', choices: [['Each starts keeping time at a different temperature', true, 'About 530 °C for hornblende and 300 °C for biotite, so it cooled between the two dates.'], ['One must be wrong', false, 'They can both be right.'], ['Biotite forms first', false, 'It’s about cooling, not which grew first.']] }, practice: ['dates', 'after'], tool: 'date' },
			{ id: 'goldtime', title: 'Timing of gold', about: 'Tens of millions of years after the peak', parts: [
				{ text: 'You might expect the gold to come with the collision. At Seabee, three methods agree that it didn’t. It came in at about <b>1,780 to 1,745 million years ago</b>, some 30 to 60 million years after the peak of heat.' },
				{ list: ['<b>Fisher:</b> pyrite with gold, 1,764 ± 6 (rhenium–osmium), and titanite, 1,756 ± 8.', '<b>Santoy:</b> zircon in altered rock, 1,754 ± 2.', '<b>Seabee:</b> biotite in the shear zone, 1,769 ± 7.'] },
				{ text: 'By then the rock had cooled to about 300 to 400 °C, and was about 10 km down. It was <b>stiff enough to crack</b> but still warm enough for water to carry gold. The faults were slipping sideways as the belt was squeezed one last time (D3).' },
				{ text: 'It may not be the whole story. A 2026 study of Porky Lake suggests the first gold came in earlier, and that later movement dissolved it and dropped it again. The young dates would then be for the second time.' },
			], check: { ask: 'Seabee’s gold is about 1,765 million years old, and the peak of heat was about 1,810. What does that mean for exploration?', choices: [['Look for late, brittle structures that cut the main foliation', true, 'The gold used faults that moved as the belt cooled.'], ['Look for the hottest rock', false, 'The peak was long over by then.'], ['Look in the oldest folds', false, 'Those had formed over 40 million years earlier.']] }, practice: ['after', 'oreprocess'], tool: 'ores' },
			{ id: 'hinterland', title: 'The hinterland and Baker Lake', about: 'A high plateau in Nunavut?', parts: [
				{ text: 'While the front was colliding, the land far behind it was changing too. Around Baker Lake, Nunavut, faults opened long basins. They filled with red gravel and strange, <b>potassium-rich lava</b> from about 1,840 to 1,810 million years ago.' },
				{ text: 'The same mix is found today in Tibet: basins opened by sideways faults, potassium-rich volcanoes, and granite below. So some geologists think there was a <b>high plateau</b> here.' },
				{ explore: 'tale_hinterland', start: { which: 'Baker Lake volcanoes' } },
				{ text: 'One idea is that the cold root of the thickened plate dropped off, and hot mantle rose to take its place. It would explain the heat over such a wide area. It isn’t proven.' },
			], check: { ask: 'What modern place is the Baker Lake area compared with?', choices: [['Tibet', true, 'Potassium-rich lava, and basins along sideways faults, on a high plateau behind a collision.'], ['Hawaii', false, 'That’s a hot spot in an ocean.'], ['The Great Lakes', false, 'Those were dug by ice.']] }, practice: ['after', 'beyond'], tool: 'when' },
			{ id: 'athabasca', title: 'The Athabasca Basin and uranium', about: 'The Athabasca Basin, on the roots', parts: [
				{ text: 'By about 1,700 million years ago, the mountains had worn to a low, deeply weathered plain. The ground then sank slowly, and rivers spread sand over it: the <b>Athabasca Basin</b>.' },
				{ explore: 'step', start: { id: 'worn' } },
				{ text: 'The Trans-Hudson set up the uranium in three ways.' },
				{ list: ['It turned black mud into <b>graphite</b>, which made weak layers.', 'It made <b>faults</b> along those layers, which slipped again long after.', 'It melted some of the old crust into <b>uranium-rich granite and pegmatite</b>, one possible source.'] },
				{ text: 'The ore itself is much younger: mostly from about 1,600 million years ago on, with uranium moved again since. The <a href="/guides/mineral-systems/">Mineral Systems Guide</a> has the whole system.' },
			], check: { ask: 'What did the Trans-Hudson have to do with uranium that formed 200 million years later?', choices: [['It made the graphite and the faults that later water used', true, 'The weak lines were already there.'], ['Nothing', false, 'Nearly every deposit is on one of its structures.'], ['It formed the uranium ore', false, 'The ore came much later.']] }, practice: ['after', 'oreprocess'], tool: 'ores' },
			{ id: 'under', title: 'The orogen under the prairies', about: 'It still matters in the south', parts: [
				{ text: 'The belt doesn’t end where the Shield does. It carries on under the south, below 0.5 to 3 km of flat beds.' },
				{ explore: 'buried', start: { id: 'sask' } },
				{ text: 'Its old faults have shifted a little, many times since. That has bent beds, cracked them, and let water through.' },
				{ explore: 'set_after', start: { which: 'Heat' } },
				{ text: 'If you’re working on a well in the southeast, the basement at the bottom is Trans-Hudson rock: gneiss, granite and arc volcanics, much like what’s at La Ronge.' },
			], check: { ask: 'A deep geothermal well near Estevan reaches the basement. What would you expect?', choices: [['Gneiss or granite of the Trans-Hudson', true, 'It carries on south into the Dakotas.'], ['Athabasca sandstone', false, 'That’s only in the north.'], ['Mantle', false, 'That’s 40 km down or more.']] }, practice: ['after', 'domainmap'], tool: 'domains' },
		] },

		{ title: 'Beyond Saskatchewan', lessons: [
			{ id: 'manitoba', title: 'Manitoba', about: 'The same belts, with other names', parts: [
				{ text: 'The domains cross the border without noticing it. Manitoba’s names for some of them are different.' },
				{ list: ['<b>Lynn Lake and Leaf Rapids</b> are La Ronge.', '<b>Southern Indian</b> is the Rottenstone.', '<b>Chipewyan</b> is the Wathaman.', '<b>Kisseynew</b> and <b>Flin Flon</b> keep their names, and are larger there.'] },
				{ text: 'What Manitoba has that Saskatchewan doesn’t, at the surface, is the <b>far side</b>: the Thompson belt and the Superior.' },
				{ text: 'The two surveys matched their maps in the 2020s, so names and lines are closer than they were. Older maps can jump at the border.' },
			], check: { ask: 'A Manitoba report mentions the Chipewyan Batholith. What’s that in Saskatchewan?', choices: [['The Wathaman', true, 'One body of granite, with two names.'], ['The Rottenstone', false, 'That’s the Southern Indian Domain.'], ['The Athabasca', false, 'That’s sandstone, and it isn’t in Manitoba.']] }, practice: ['beyond'], tool: 'domains' },
			{ id: 'thompson', title: 'The Thompson Nickel Belt', about: 'Nickel, and a boundary that leans the wrong way', parts: [
				{ text: 'The Thompson belt is about 35 km wide and 400 km long. It’s old Superior gneiss and its shoreline sediment, folded together. Nickel has been mined there since 1961.' },
				{ text: 'The ore began as sulphide at the base of ultramafic sills. Heat and strong folding then made it flow. At Thompson itself, much of it is in schist, away from the rock it formed in.' },
				{ text: 'People expected the arcs to have been pushed over the Superior, so the layers should dip west. The seismic lines showed them dipping <b>east</b>, under the craton’s edge. So late in the collision, the Superior’s side was driven up over the arcs.' },
				{ explore: 'reach', start: { part: 'thompson' } },
			], check: { ask: 'Why drill the folds at Thompson, and not just the ultramafic rock?', choices: [['The sulphide flowed away from it while hot', true, 'It’s softer than the rock around it, so it moved to the fold hinges.'], ['The nickel came from the schist', false, 'It came from the magma. The schist gave the sulphur.'], ['The ultramafic rock is too hard to drill', false, 'It isn’t.']] }, practice: ['beyond', 'oreprocess'], tool: 'ores' },
			{ id: 'dakotas', title: 'The Dakotas and Wyoming', about: 'A southern end that may be younger', parts: [
				{ text: 'Under the Dakotas, the belt is narrower and all buried. Drill holes, magnetism and gravity show arcs in the middle, with the Superior on the east and Wyoming on the west.' },
				{ text: 'It comes to the surface once, in the <b>Black Hills</b>. The Homestake mine there gave about 40 million ounces of gold, from folded iron formation.' },
				{ text: 'Dates there are younger: about <b>1,780 to 1,715 million years</b>, against 1,840 to 1,800 in Saskatchewan. So several geologists think Wyoming was still far away while the north was colliding, and came in last. If so, the northern and southern parts are really <b>two orogens</b> with one name.' },
				{ explore: 'reach', start: { part: 'dakotas' } },
			], check: { ask: 'Why might the Dakotas’ part be a separate orogen?', choices: [['Its main events are about 50 to 100 million years younger', true, 'Wyoming seems to have joined after the north was done.'], ['It’s in another country', false, 'Rocks don’t mind.'], ['It has no arcs', false, 'Drill holes suggest it does.']] }, practice: ['beyond', 'order'], tool: 'when' },
			{ id: 'quebec', title: 'Northern Quebec', about: 'Ophiolite, nickel and eclogite', parts: [
				{ text: 'In Nunavik, the Superior’s northern edge went down under the plate to the north. What’s left is one of the best-studied old collisions anywhere.' },
				{ list: ['<b>Cape Smith Belt:</b> lava and sediment of the Superior’s edge, stacked in thrust sheets, with the Raglan nickel mine.', '<b>Watts Group:</b> a slice of sea floor and mantle, about 1,998 million years old, on top.', '<b>Kovik window:</b> the craton below, with lumps of <b>eclogite</b>.'] },
				{ text: 'The eclogite is the key find. Owen Weller and Marc St-Onge reported it in 2017. It formed at about 25 kilobars and 735 °C, some 90 km down, about 1,831 million years ago. A temperature that low, at that depth, needs a cold plate sinking fast.' },
				{ explore: 'pt', start: { which: 'Kovik eclogite, Quebec' } },
				{ text: 'Before that, the lack of such rock was an argument that plates worked differently then.' },
			], check: { ask: 'Why was the Quebec eclogite important?', choices: [['It showed that continents were dragged deep and cold, as in the Himalayas', true, 'That’s modern-style plate tectonics, 1.83 billion years ago.'], ['It has diamonds to mine', false, 'It didn’t go quite deep enough.'], ['It’s the oldest rock in Canada', false, 'It’s far from that.']] }, practice: ['beyond', 'heat'], tool: 'depth' },
			{ id: 'baffin', title: 'Baffin Island and Greenland', about: 'The plate on top, and its cousins', parts: [
				{ text: 'Baffin Island was on the upper plate, where Tibet is in today’s collision. It was put together first: a small continent joined the Rae from the south about 1,880 to 1,865 million years ago. A great body of granite followed.' },
				{ text: 'Earthquake waves show crust under southern Baffin that looks like worn-down Tibet, over a similar width. So here at least, the mountains may well have been <b>as high as the Himalayas</b>.' },
				{ explore: 'reach', start: { part: 'baffin' } },
				{ text: 'Close Davis Strait, and the belt carries on into west Greenland. Belts of about the same age are in Labrador, around the Great Lakes, and in Scandinavia. They were all part of joining <b>Nuna</b>.' },
			], check: { ask: 'In a comparison with today’s Himalayas, what was Baffin Island?', choices: [['Tibet', true, 'The upper plate, thickened and heated.'], ['India', false, 'That’s the Superior’s edge, in Quebec.'], ['The Indian Ocean', false, 'That’s closest to what was left of the Manikewan.']] }, practice: ['beyond'], tool: 'cases' },
			{ id: 'himalaya', title: 'Comparison with the Himalayas', about: 'What’s alike, and what isn’t', parts: [
				{ text: 'The comparison was worked out mostly by Marc St-Onge, of the Geological Survey of Canada, and Mike Searle, of Oxford, who know one belt each.' },
				{ explore: 'set_himalaya', start: { which: 'The plate that sank' } },
				{ text: 'It’s useful both ways. In the Himalayas, you see the top of a collision but not the inside. In the Trans-Hudson, erosion has cut 20 km or more down, so you see the inside. Between them, you get the whole thing.' },
			], check: { ask: 'Why study the Trans-Hudson to understand the Himalayas?', choices: [['It shows what’s 20 km down inside a collision', true, 'The top has worn off.'], ['It’s easier to reach', false, 'Not if you’ve been to northern Quebec.'], ['It’s the same age', false, 'It’s about 30 times older.']] }, practice: ['beyond'], tool: 'depth' },
			{ id: 'otherplaces', title: 'Notable places outside Saskatchewan', about: 'Eight, from Thompson to Greenland', parts: [
				{ explore: 'cases_otherplaces', start: { which: 'Cape Smith Belt' } },
				{ text: 'If you’re driving, <b>Snow Lake</b> and the road from Flin Flon are the easiest to see. Rock cuts go through arc volcanics, altered rock and Kisseynew gneiss.' },
			], check: { ask: 'Where does the southern part of the belt come to the surface?', choices: [['The Black Hills', true, 'Squeezing about 60 million years ago lifted them through the plains.'], ['Regina', false, 'It’s 2 km down there.'], ['The Rockies', false, 'Those are younger beds, over the Hearne and others.']] }, practice: ['cases-otherplaces'], tool: 'cases' },
		] },

		{ title: 'Working with it', lessons: [
			{ id: 'ores', title: 'Ore deposits by step', about: 'What formed when, and where to look', parts: [
				{ text: 'Each step left its own deposits, in its own domains. So a domain and an age narrow down what to look for.' },
				{ list: ['<b>Rift and quiet shores:</b> copper in sandstone (Janice Lake), nickel on the Superior’s edge.', '<b>Arcs:</b> copper and zinc, with gold.', '<b>Joining and collision:</b> little that’s new, but old ore was folded, stretched and moved.', '<b>Cooling:</b> gold in shear zones.', '<b>Long after:</b> uranium, then diamonds.'] },
				{ text: 'Some are missing. There’s hardly any <b>porphyry copper</b>, since it forms shallow and wore off. There’s little <b>tin or tungsten</b>, though melted mudstone is common. Whether it isn’t there or hasn’t been found is a fair question.' },
				{ text: 'The <b>Ore deposits</b> tool lists the main deposits by step.' },
			], check: { ask: 'You have ground in arc volcanic rock with rhyolite, cut by a late shear zone. What two things could it have?', choices: [['Massive sulphide and gold', true, 'One from the arc, and one from much later.'], ['Potash and uranium', false, 'Wrong rock for both.'], ['Diamonds and oil', false, 'Neither forms in arc lava.']] }, practice: ['oreprocess'], tool: 'ores' },
			{ id: 'incore', title: 'Recognizing domains in core', about: 'Which domain am I in?', parts: [
				{ text: 'Under sandstone, limestone or till, core may be all you have. These are the most useful things to notice.' },
				{ explore: 'set_core', start: { which: 'Graphitic gneiss with garnet and sillimanite' } },
				{ heading: 'What to write down' },
				{ list: ['<b>What it was,</b> if you can tell: pillows, pebbles, big feldspars, graded beds.', '<b>Magnetism,</b> every metre or so. It separates river sandstone from deep-sea mud.', '<b>Foliation angle,</b> and whether veins follow it or cut it.', '<b>Late, brittle breaks,</b> apart from the old ductile fabric. They’re where gold and uranium moved.'] },
				{ text: 'If it matters which domain it is, date a zircon. It’s cheap next to a drill hole, and in this belt the ages are distinct.' },
			], check: { ask: 'Two grey gneisses look alike in core. One is magnetic, and the other isn’t. What might they be?', choices: [['River sandstone, and deep-sea mud', true, 'The Missi or McLennan has magnetite. The Burntwood has graphite instead.'], ['Both granite', false, 'Possible, but magnetism is a well-known way to split these two sediments.'], ['Fresh and rusty', false, 'Check for that too, but it wouldn’t be so regular.']] }, practice: ['clues'], tool: 'domains' },
			{ id: 'datemeaning', title: 'Interpreting ages', about: 'Four questions before you use one', parts: [
				{ list: ['<b>What was dated?</b> Zircon cores, zircon rims, monazite, titanite, mica, or pyrite.', '<b>What does that record?</b> Freezing, heating, cooling, or fluid.', '<b>Is it from this rock?</b> Granite can carry old zircons, and sand is always older than its bed.', '<b>How does it fit</b> the domain’s other dates?'] },
				{ text: 'In this belt, a few ages come up again and again. If yours isn’t near one of them, that’s either interesting or a mistake.' },
				{ list: ['<b>1,900 to 1,880:</b> arcs, and their copper and zinc', '<b>1,865 to 1,855:</b> Wathaman', '<b>1,820 to 1,800:</b> peak heat', '<b>1,780 to 1,745:</b> gold and cooling'] },
				{ text: 'The <b>Interpreting an age</b> tool goes through the choices for any age. For how dating works, see the <a href="/guides/geologic-time/">Geologic Time Guide</a>.' },
			], check: { ask: 'Zircon cores in a gneiss are 1,880 million years old, and the rims are 1,808. What’s the history?', choices: [['It was igneous at 1,880, and heated at 1,808', true, 'Cores record freezing, and rims grew in the heat.'], ['It’s 1,844, the average', false, 'Averaging two real events gives the date of nothing.'], ['The cores are wrong', false, 'They’re the original rock’s age.']] }, practice: ['dates'], tool: 'date' },
			{ id: 'debates', title: 'Open questions', about: 'Six open questions', parts: [
				{ text: 'After all this work, some of the basics are still argued over. It’s worth knowing which, so you don’t take one paper’s model as fact.' },
				{ explore: 'set_debates', start: { which: 'Where’s the main suture?' } },
				{ text: 'Cross-sections in papers usually show one model, with confident arrows. Look for what’s been measured (dates, dips, chemistry) and what’s been drawn to join it up.' },
			], check: { ask: 'What’s well agreed about the Trans-Hudson?', choices: [['An ocean closed between the Hearne and the Superior, by about 1,800 million years ago', true, 'The evidence for that is strong.'], ['Exactly which way every slab sank', false, 'That’s still argued for several of the arcs.'], ['How high the mountains were', false, 'Nobody can measure that directly.']] }, practice: ['basics'], tool: 'terms' },
			{ id: 'places', title: 'Notable Saskatchewan places', about: 'Eight to know', parts: [
				{ explore: 'cases_places', start: { which: 'Missi Island' } },
				{ text: 'With a canoe, the <b>Churchill River</b> is the best section there is. From the Hearne side down to the Manitoba border, it crosses every part of the belt, one after another.' },
			], check: { ask: 'What can you see on Missi Island?', choices: [['River gravel lying on worn-down volcanoes', true, 'The islands had become land.'], ['The Sask Craton', false, 'That’s farther northwest, at Pelican Narrows.'], ['Athabasca sandstone', false, 'It doesn’t reach there.']] }, practice: ['cases-places'], tool: 'cases' },
			{ id: 'glossary', title: 'Terminology', about: 'Pairs that are easily confused', parts: [
				{ list: ['<b>Trans-Hudson orogeny</b> and <b>Orogen:</b> the event, and the belt.', '<b>Reindeer Zone</b> and <b>Trans-Hudson Orogen:</b> the middle, and the whole. The Wollaston is in the second but not the first.', '<b>Sask Craton</b> and <b>Saskatchewan’s Shield:</b> a small hidden continent, and everything old that’s exposed in the province.', '<b>Hearne</b> and <b>Churchill:</b> one old continent, and a much larger province that holds it.', '<b>Wathaman</b> and <b>Hudson granites:</b> an arc’s root on the coast, and later melts far behind it.', '<b>Missi</b> and <b>Burntwood:</b> river sand, and deep-sea mud.', '<b>Snowbird</b> and <b>Trans-Hudson:</b> the Rae meeting the Hearne, about 1,900, and the Hearne meeting the Superior, about 1,800.'] },
				{ text: 'The rest are in the glossary, under Tools.' },
			], check: { ask: 'Is the Wollaston in the Reindeer Zone?', choices: [['No. It’s the Hearne’s edge', true, 'It’s in the Trans-Hudson Orogen, though, since it was folded with it.'], ['Yes', false, 'The Reindeer Zone starts on the other side of the Wathaman.'], ['It’s in neither', false, 'It was thoroughly folded and heated by the Trans-Hudson.']] }, practice: ['glossary'], tool: 'terms' },
		] },
	];
	const LIST = PARTS.flatMap(({ lessons }) => lessons);
	// The right answer is written first above. This moves it, so it isn't always first on the page
	LIST.forEach(({ check }, i) => { const [right, ...others] = check.choices; others.splice([1, 2, 0, 2, 1, 0, 1][i % 7], 0, right); check.choices = others; });
	return { PARTS, LIST, find: id => LIST.find(lesson => lesson.id === id) };
})();
