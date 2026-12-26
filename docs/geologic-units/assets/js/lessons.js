// The lessons, in order. Nothing here touches the page.
//   id, title, about     about is the line under its name in the list
//   parts                what's in it, top to bottom: { text }, { heading }, { list } or
//                        { explore, start }: something to play with, from explorers.js
//   check                a question at the end: ask, and choices as [text, isRight, why]
//   practice, tool       the kinds of problem, and the tool, that go with it
const Lessons = (function () {
	const PARTS = [
		{ title: 'The big picture', lessons: [
			{ id: 'four', title: 'Four ways to divide the same ground', about: 'Why these words don’t fit on one ladder', parts: [
				{ text: 'Formation, group, lithodeme, suite, domain, terrane, province, craton. It’s natural to look for one ladder, from small to big, with each word on its own rung. <b>There isn’t one.</b> That’s why the words are confusing.' },
				{ text: 'They belong to <b>different systems</b>, and each system answers its own question about the same ground.' },
				{ explore: 'ground', start: { what: 'layered' } },
				{ list: ['<b>Layered rock</b> (lithostratigraphic units): what is this rock, and where does it sit in the pile? Bed, member, formation, group, supergroup', '<b>Rock with no original layering</b> (lithodemic units): what is this body of rock? Lithodeme, suite, supersuite, and complex', '<b>Pieces of crust</b> (tectonic divisions): which piece is this, and what happened to it? Domain, terrane, province, orogen, craton', '<b>Time:</b> when? Period, era, eon'] },
				{ text: 'So “is a domain bigger than a formation?” is a bit like asking if a city is bigger than a Tuesday. A domain usually covers more ground. But a formation isn’t a small domain, and stacking up formations never makes one.' },
			], check: { ask: 'What makes a domain different in kind from a formation?', choices: [['A domain is a piece of crust. A formation is a layered body of rock', true, 'They answer different questions.'], ['A domain is several formations', false, 'That’s a group. A domain can have no formations at all.'], ['A domain is older', false, 'Many are, but age isn’t what makes one.']] }, practice: ['system'], tool: 'reader' },
			{ id: 'place', title: 'One place, many names', about: 'All of them true at once', parts: [
				{ text: 'Because the systems are separate, one outcrop can have a name from each. None of them replaces the others.' },
				{ explore: 'spots', start: { what: 'santoy' } },
				{ text: 'When a report gives you a name you don’t know, ask <b>which system is it from?</b> before you ask how big it is. The last word of the name usually tells you.' },
				{ text: 'Watch for names that share a first word. The Wollaston <b>Domain</b> and the Wollaston <b>Supergroup</b> were named for the same lake, and they’re different things. So are the Athabasca <b>Basin</b> and the Athabasca <b>Supergroup</b>.' },
			], check: { ask: 'Is the old granite under the Wollaston Supergroup part of the Wollaston Domain?', choices: [['Yes. The domain is the whole piece of crust', true, 'It holds the sediment and the granite it was laid on.'], ['No. It’s not Wollaston rock', false, 'It isn’t in the Supergroup. It is in the Domain.'], ['Only if it’s the same age', false, 'Domains can hold rock of any age.']] }, practice: ['same', 'system'], tool: 'spots' },
		] },
		{ title: 'Layered rock', lessons: [
			{ id: 'formation', title: 'Formations', about: 'The basic unit for layers', parts: [
				{ text: 'A <b>formation</b> is a body of layered rock that you can <b>recognize</b> and <b>map</b>. Recognize means by what it’s made of, and by what’s above and below it. Map means it’s big enough to draw at a regional scale, or to trace from hole to hole.' },
				{ list: ['There’s no minimum thickness. It could be a few metres or a few kilometres', 'It doesn’t have to be one rock type. The Bakken is shale, siltstone and sandstone, then shale again. The pattern is what you recognize', 'Its edges go where the <b>rock</b> changes, not where the time changes'] },
				{ text: 'That last one matters. A beach that moved inland for five million years leaves one sheet of sand. It’s one formation, and it’s five million years older at one end than the other.' },
				{ text: 'Volcanic rock counts too, if it was laid down in layers. So does slightly metamorphosed rock, as long as you can still read the original beds.' },
			], check: { ask: 'Two shales look the same, but one is under the Viking and one is over it. One formation, or two?', choices: [['Two', true, 'Position counts, as well as rock type.'], ['One, since they look the same', false, 'Where it sits in the pile is half of what defines it.'], ['It depends on their age', false, 'Age isn’t part of the definition.']] }, practice: ['layers'], tool: 'choose' },
			{ id: 'ranks', title: 'Groups, members and beds', about: 'Up and down from a formation', parts: [
				{ text: 'The formation is the starting point. The other ranks are optional, and get used when they help.' },
				{ explore: 'ladders', start: { what: 'formation' } },
				{ text: 'People don’t always follow the ranks. In the Madison of southeast Saskatchewan, units like the Midale are called <b>beds</b> but used like members. Near Lloydminster, the names from Colony to Dina are informal. Go by how a name is used where you’re working.' },
				{ text: 'The same rock can change rank across a border. A formation in one province can be a group in the next, where it’s thicker and easier to divide.' },
			], check: { ask: 'What’s the smallest thing that has to exist before you can name a member?', choices: [['A formation for it to be part of', true, 'A member is always a part of one formation.'], ['A group', false, 'Many formations aren’t in one.'], ['A bed', false, 'A member doesn’t need named beds.']] }, practice: ['layers', 'bigger'], tool: 'compare' },
		] },
		{ title: 'Rock without layers', lessons: [
			{ id: 'lithodeme', title: 'Lithodemes', about: 'What to call rock that was never a pile', parts: [
				{ text: 'The rule behind formations is that what’s on top is younger. A granite breaks it: it comes up from below and cuts what’s there. A gneiss breaks it too. It’s been folded, stretched and cooked until nobody can say which way was up.' },
				{ text: 'So in 1983, North America’s rulebook, the <b>Stratigraphic Code</b>, added a second system. Its basic unit is the <b>lithodeme</b>: a body of rock you can recognize and map <b>by rock type alone</b>. It’s the match for a formation.' },
				{ list: ['Its edges can be <b>intrusive</b>, <b>faulted</b> or <b>metamorphic</b>, as well as where the rock type changes', 'You can’t work out its age from its position. Look at what cuts what, or date it', 'The word is hardly ever in the name. <b>Sahli Granite</b> is a lithodeme. Nobody writes “Sahli Lithodeme”'] },
				{ text: 'You’ve probably been using lithodemes for years without the word. Any named granite, gabbro or gneiss is one.' },
			], check: { ask: 'Why isn’t a granite a formation?', choices: [['It wasn’t laid down in order, so position says nothing about its age', true, 'It’s named for its rock type alone.'], ['It’s too small', false, 'Some are thousands of square kilometres.'], ['It’s too old', false, 'There are young ones. Age has nothing to do with it.']] }, practice: ['which', 'bodies'], tool: 'choose' },
			{ id: 'suite', title: 'Suites, supersuites and complexes', about: 'Putting lithodemes together', parts: [
				{ list: ['<b>Suite:</b> several lithodemes of one class that belong together, such as all the granites from one episode of melting. It’s the match for a group', '<b>Supersuite:</b> suites and complexes together. The match for a supergroup', '<b>Complex:</b> a mixture, often of different classes, that can’t be usefully pulled apart. It has no fixed rank'] },
				{ text: 'A quick test: could you give each part its own name and map it? Then it’s a <b>suite</b>. Is it such a tangle that the tangle is the best description? Then it’s a <b>complex</b>.' },
				{ text: 'The Wathaman Intrusive <b>Suite</b> is granites and their relatives, all igneous. The Peter Lake <b>Complex</b> is old gneiss of several kinds, cut and folded together.' },
				{ text: 'Older names don’t always follow this, and the Code has loosened the rule for complexes. The Sudbury Igneous Complex is all one class. Names stick.' },
			], check: { ask: 'Old gneiss, slices of sediment and sheets of granite are too tangled to map apart. What is it?', choices: [['A complex', true, 'The mixture is the unit.'], ['A suite', false, 'That’s for one class of rock, like all granites.'], ['A group', false, 'That’s for layered formations.']] }, practice: ['bodies', 'which'], tool: 'choose' },
			{ id: 'which', title: 'Formation or lithodeme?', about: 'Where the line falls in metamorphic rock', parts: [
				{ text: 'In the Shield, this is the real question. The rock was sediment once. Is it still a formation?' },
				{ text: '<b>Can you still follow the original layers in order?</b> If yes, use a formation. If not, it’s a lithodeme.' },
				{ explore: 'choose', start: { origin: 'sediment', order: 'yes', size: 'one' } },
				{ text: 'So slate usually stays with formations, and gneiss usually doesn’t. In between, it’s a judgment. The Wollaston’s sediments were cooked at up to 770 °C, and they’re still called groups and formations, because people worked out their order by careful mapping.' },
				{ text: 'When the order can’t be found but the rocks clearly belong together, people in the Shield often write <b>assemblage</b>. It’s useful, and the Code doesn’t rank it.' },
			], check: { ask: 'A quartzite is metamorphosed, but its beds and cross-beds are clear, and you can tell which way is up. What do you use?', choices: [['Formation', true, 'Its layers and their order can be read.'], ['Lithodeme, because it’s metamorphic', false, 'Being metamorphic isn’t the test. Losing the layers is.'], ['Domain', false, 'That’s a piece of crust, not a rock unit.']] }, practice: ['which'], tool: 'choose' },
			{ id: 'shapes', title: 'Plutons, batholiths and belts', about: 'Words that describe and don’t rank', parts: [
				{ text: 'Some common words aren’t in any system. They describe a shape, a size or a kind of place.' },
				{ list: ['<b>Pluton:</b> one body that cooled underground', '<b>Batholith:</b> a very big one, usually many plutons. By custom, over 100 km²', '<b>Greenstone belt:</b> a strip of old volcanic rock and sediment, squeezed between granites', '<b>Basin:</b> a low place that filled with sediment', '<b>Assemblage:</b> rocks that seem to have formed together'] },
				{ text: 'They can overlap with the ranked units. The <b>Wathaman Batholith</b> is a shape. The <b>Wathaman Intrusive Suite</b> is the same granite as rock units. The <b>Wathaman Domain</b> is the same granite again, as a piece of crust.' },
				{ text: 'And <b>zone</b> means almost nothing by itself. A shear zone is a structure, an ore zone is where the metal is, and the Reindeer Zone is over a third of the exposed Shield in Saskatchewan.' },
			], check: { ask: 'Which word tells you the size and shape of an intrusion?', choices: [['Batholith', true, 'It’s a very large body of intrusive rock.'], ['Suite', false, 'That’s about which rocks belong together.'], ['Lithodeme', false, 'That’s the basic rock unit, of any size you can map.']] }, practice: ['same', 'system'], tool: 'terms' },
		] },
		{ title: 'Pieces of crust', lessons: [
			{ id: 'craton', title: 'Cratons, shields and platforms', about: 'The old, steady parts', parts: [
				{ text: 'A <b>craton</b> is a piece of continent that’s been stable for a very long time. It’s thick, cold and strong. Plates crash into its edges, and its middle hardly notices.' },
				{ list: ['<b>Shield:</b> where that old crust is at the surface', '<b>Platform:</b> where it’s covered by flat, younger layers'] },
				{ text: 'So “shield” and “craton” aren’t the same. The Canadian Shield is an area you can walk on. It’s made of <b>several</b> cratons, and the collision belts that welded them together. And the <b>Sask Craton</b> is a craton that’s almost entirely hidden: the Reindeer Zone was pushed right over it.' },
				{ text: 'To add to it, people also call the whole old core of North America <b>the</b> craton, or Laurentia. Check which one a paper means.' },
			], check: { ask: 'The rock under Regina is old, stable crust, beneath about 2 km of flat layers. What is this area?', choices: [['A platform', true, 'The same old crust, with a cover.'], ['A shield', false, 'That’s only where the old rock is at the surface.'], ['Not part of any craton', false, 'The old crust carries on under the prairies.']] }, practice: ['crust'], tool: 'compare' },
			{ id: 'orogen', title: 'Orogens', about: 'The belts between cratons', parts: [
				{ text: 'When an ocean closes, the crust between two continents gets folded, stacked, cooked and filled with granite. The belt it leaves is an <b>orogen</b>. The mountains wear away. The orogen stays.' },
				{ text: 'An <b>orogeny</b> is the event. The Trans-Hudson <b>orogeny</b> happened about 1.83 to 1.80 billion years ago. The Trans-Hudson <b>Orogen</b> is the belt of rock it left, from the Dakotas through Saskatchewan and Hudson Bay to Quebec.' },
				{ text: 'An orogen holds two kinds of crust: new crust, like the volcanic islands of the Reindeer Zone, and the <b>reworked edges</b> of the old continents on each side. So the Wollaston is part of the old Hearne, <b>and</b> it’s in the Trans-Hudson Orogen. Both are true.' },
			], check: { ask: 'Is there a Trans-Hudson Orogen today?', choices: [['Yes. The belt of deformed rock is still there', true, 'Only the mountains are gone.'], ['No. It ended 1.8 billion years ago', false, 'That was the orogeny, the event.'], ['Only where there are mountains', false, 'An orogen is defined by its rock, not its height.']] }, practice: ['crust'], tool: 'compare' },
			{ id: 'province', title: 'Provinces', about: 'The big regions of a shield', parts: [
				{ text: 'A <b>geological province</b> is a large part of a shield with its own overall age and grain. Cross into the next one, and the structures run another way and the dates change. Canada’s were first drawn in the mid-1900s, from the direction of the folds and the early dates.' },
				{ text: 'National maps use the word more widely. They divide all of Canada into 17: seven in the Shield, four platforms, three orogens and three continental shelves. <a href="/geologic-provinces/">Geologic Provinces</a> has a map of them.' },
				{ list: ['<b>Superior:</b> in Ontario, Quebec and Manitoba. Mostly 2.7 billion years old, and quiet since', '<b>Slave:</b> in the Northwest Territories and Nunavut. About the same age', '<b>Churchill:</b> from Alberta to Baffin Island. Old crust, reworked about 1.9 to 1.8 billion years ago. It holds the <b>Rae</b> and the <b>Hearne</b>', '<b>Grenville:</b> in southern Ontario and Quebec, and Labrador. Reworked about 1.1 billion years ago'] },
				{ text: 'A craton and a province can be the same ground. “Superior Craton” stresses that it’s <b>stable</b>. “Superior Province” stresses that it’s a <b>region with its own character</b>. The Churchill is a province, but it isn’t one craton. It’s several, stuck together.' },
				{ explore: 'inside', start: { what: 'hearne' } },
			], check: { ask: 'Why is the Churchill a province but not a craton?', choices: [['It’s several old pieces welded and reworked by collisions', true, 'A region with one character, but not one steady block.'], ['It’s too small', false, 'It’s enormous.'], ['It isn’t in the Shield', false, 'It’s a large part of it.']] }, practice: ['crust', 'bigger'], tool: 'compare' },
			{ id: 'domain', title: 'Domains', about: 'The parts of a province or orogen', parts: [
				{ text: 'A <b>domain</b> is a part of a province or orogen that’s different from the parts beside it. The difference can be:' },
				{ list: ['<b>Rock:</b> mostly volcanic (La Ronge), or mostly sediment (Kisseynew)', '<b>Structure:</b> round domes (Mudjatik), or long straight folds (Wollaston)', '<b>Metamorphism:</b> squeezed 40 km down (Tantato), or hardly at all (Ennadai)', '<b>Age or history:</b> old crust (Peter Lake) beside new (Wathaman)'] },
				{ text: 'A domain is <b>a description, with a line around it</b>. It doesn’t claim to know where the piece came from. That makes it a safe word when nobody’s sure.' },
				{ heading: 'What’s at the edge?' },
				{ explore: 'edges', start: { what: 'fault' } },
				{ text: 'This is why domains get redrawn. The La Ronge once held far more than it does now: its sediments went to the Rottenstone and Kisseynew, and some gneiss to the Glennie. <b>The rocks didn’t change. The line did.</b> With an old report, check which map its names come from.' },
			], check: { ask: 'The Mudjatik passes into the Wollaston with no fault. Are they still separate domains?', choices: [['Yes. Their structure and rock differ enough', true, 'A gradual edge is allowed. It’s just harder to place.'], ['No. There has to be a fault', false, 'That’s for a terrane.'], ['No. They’re one formation', false, 'Neither of them is a formation.']] }, practice: ['crust', 'same'], tool: 'reader' },
			{ id: 'terrane', title: 'Terranes', about: 'Pieces from somewhere else', parts: [
				{ text: 'A <b>terrane</b> makes a stronger claim than a domain. It has <b>faults all around it</b>, and its history doesn’t match its neighbours’, so it <b>formed somewhere else</b> and was brought in.' },
				{ text: 'The word caught on in the 1970s, in the mountains of western North America. Much of British Columbia is terranes: islands and ocean floor that rode in on the Pacific’s plates and stuck.' },
				{ list: ['<b>Every terrane could be called a domain.</b> It’s a distinct piece', '<b>Not every domain is a terrane.</b> The Wollaston formed right where it is, on the Hearne’s edge', '<b>Some domains probably are terranes,</b> or several. The Flin Flon is a stack of islands that joined up at sea'] },
				{ text: 'It’s spelled <b>terrane</b>. Terrain is the shape of the land.' },
			], check: { ask: 'What would you need to show before calling a domain a terrane?', choices: [['Faults on every side, and a history unlike its neighbours’', true, 'It has to have come from elsewhere.'], ['That it’s bigger than its neighbours', false, 'Size doesn’t matter.'], ['That it has volcanic rock', false, 'Terranes can be made of anything.']] }, practice: ['crust'], tool: 'compare' },
		] },
		{ title: 'Putting it together', lessons: [
			{ id: 'time', title: 'Time is separate too', about: '“Cretaceous” isn’t a formation', parts: [
				{ text: 'Eons, eras and periods divide <b>time</b>. They say nothing about rock type. “Cretaceous rock” could be shale in Saskatchewan or granite in British Columbia.' },
				{ text: 'Rock made during a period has its own word: a <b>system</b>. So the Cretaceous <b>Period</b> is the time, and the Cretaceous <b>System</b> is the rock. That’s also why it’s <b>Lower</b> Cretaceous for rock and <b>Early</b> Cretaceous for time.' },
				{ text: 'A formation can cross from one period into the next. A craton can hold rock from three eons. The edges of rock units, crust and time don’t have to line up, and usually they don’t.' },
			], check: { ask: 'Which is right?', choices: [['The Lower Cretaceous Mannville Group', true, 'It’s rock, so it’s Lower.'], ['The Early Cretaceous Mannville Group', false, 'Often written, but Early is for time. The Mannville was laid down in the Early Cretaceous.'], ['The Cretaceous Formation', false, 'A period isn’t a formation.']] }, practice: ['system', 'writing'], tool: 'terms' },
			{ id: 'writing', title: 'Writing the names', about: 'Capitals, order and slips', parts: [
				{ list: ['<b>Formal names get capitals on every word:</b> Bakken Formation, Wathaman Intrusive Suite', '<b>Informal ones don’t:</b> the upper sand, the Pine Lake greenstone belt', '<b>A formation can end in its rock type instead:</b> Bearpaw Shale. A lithodeme usually does: Sahli Granite', '<b>A group leaves the rock type out:</b> Mannville Group, not Mannville Sandstone Group', '<b>One name, one rank:</b> don’t write “the Bakken Formation Group”'] },
				{ text: 'With domains there’s no rulebook. Both Glennie Domain and Glennie domain are in print. Pick one, follow the province’s survey or your company’s style, and stay with it.' },
				{ text: 'The first time you mention a unit, give its full name and rank. After that, “the Bakken” is fine, <b>unless two things share the name</b>. Then “the Wollaston” isn’t enough.' },
			], check: { ask: 'Which is written properly?', choices: [['Mannville Group', true, 'A place name and the rank.'], ['Mannville Sandstone Group', false, 'Groups leave out the rock type.'], ['mannville group', false, 'It’s formal, so it gets capitals.']] }, practice: ['writing'], tool: 'reader' },
			{ id: 'reading', title: 'Reading a real paragraph', about: 'Sorting a report’s names', parts: [
				{ text: 'Here’s the kind of thing a report says:' },
				{ text: '“The property is in the <b>Glennie Domain</b> of the <b>Reindeer Zone</b>, within the <b>Trans-Hudson Orogen</b>. It’s underlain by mafic volcanic rocks of the <b>Pine Lake greenstone belt</b>, cut by gabbro of the <b>Laonil Lake Complex</b> and overlain by sedimentary rocks of the <b>Porky Lake Group</b>.”' },
				{ text: 'Six names, and it looks like a list. Sort them by system, and it turns into a picture:' },
				{ list: ['<b>Pieces of crust, big to small:</b> Trans-Hudson Orogen, Reindeer Zone, Glennie Domain. That’s <b>where you are</b>', '<b>A description:</b> Pine Lake greenstone belt. That’s <b>the strip you’re in</b>', '<b>Rock units:</b> Laonil Lake Complex (no layers) and Porky Lake Group (layers). That’s <b>what you’ll hit with a hammer</b>'] },
				{ text: 'Most regional geology sections go in that order: the piece of crust, then the belt, then the rock units. To write one, do the same.' },
			], check: { ask: 'In that paragraph, which names are rock units you could log in core?', choices: [['Laonil Lake Complex and Porky Lake Group', true, 'One without layers, one with.'], ['Glennie Domain and Reindeer Zone', false, 'Those are pieces of crust. You’re in them, but you don’t log them.'], ['All six', false, 'They’re from different systems.']] }, practice: ['system', 'same'], tool: 'spots' },
		] },
	];
	const LIST = PARTS.flatMap(({ lessons }) => lessons);
	return { PARTS, LIST, find: id => LIST.find(lesson => lesson.id === id) };
})();
