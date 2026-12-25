// The lessons, in order. Nothing here touches the page.
//   id, title, about     about is the line under its name in the list
//   parts                what's in it, top to bottom: { text }, { heading }, { list } or
//                        { explore, start }: something to play with, from explorers.js
//   check                a question at the end: ask, and choices as [text, isRight, why]
//   practice, tool       the kinds of problem, and the tool, that go with it
const Lessons = (function () {
	const PARTS = [
		{ title: 'How ore happens', lessons: [
			{ id: 'ore', title: 'What makes a deposit', about: 'Four things that all have to go right', parts: [
				{ text: 'There\u2019s copper in the rock under your feet. There just isn\u2019t enough. A <b>deposit</b> is a place where nature collected something until it was worth digging up. If it pays to mine, it\u2019s <b>ore</b>.' },
				{ explore: 'enriched', start: { metal: 'copper' } },
				{ text: 'Iron only has to be made a few times richer. Gold needs over a thousand. That\u2019s why gold deposits are small and strange, and iron ones are whole mountains.' },
				{ heading: 'What it takes' },
				{ list: ['<b>A source.</b> Something with metal to give: magma, or a great deal of ordinary rock.', '<b>A way to move it.</b> Usually hot, salty water. Sometimes melt, rain or a river.', '<b>A path.</b> Faults, cracks or leaky layers, to bring a lot of it to one place.', '<b>A trap.</b> A reason for it to drop there: cooling, boiling, mixing, or meeting a different rock.'] },
				{ text: 'Then it has to survive. Rain and rivers strip off whatever\u2019s near the surface, so shallow deposits are mostly young, and old ones mostly formed deep.' },
				{ text: 'When you look at any deposit, ask those four questions. <b>The trap is the one that tells you where to drill.</b>' },
				{ text: 'The <a href="/guides/mineral-systems/">Mineral Systems Guide</a> takes those questions apart, one by one, and uses them to choose a whole district.' },
			], check: { ask: 'A big fault runs through 10 km of the same granite, then hits a thin bed of iron-rich rock. Where do you look first for gold?', choices: [['Where the fault meets the iron-rich rock', true, 'The fault is the path, and a change of rock can be the trap.'], ['Anywhere along the fault: it\u2019s all the same', false, 'The path is the same, but something has to make the gold drop.'], ['Far from the fault, where it\u2019s calm', false, 'No path, so nothing got there.']] }, practice: ['enriched'], tool: 'deposits' },
			{ id: 'where', title: 'Where they form', about: 'The place decides what you can find', parts: [
				{ text: 'Every kind of deposit needs its own kind of place. Know the setting, and you\u2019ve ruled out most of the list before you pick up a hammer.' },
				{ explore: 'settings', start: { at: 'arc' } },
				{ text: 'The place may be long gone. The Canadian Shield is flat now, but its greenstone belts were once sea floor and volcanoes, squeezed into mountains and worn down again. So <b>read the old setting from the rocks, not from the map</b>. Pillow basalt means sea floor, wherever it is today.' },
				{ heading: 'In Saskatchewan' },
				{ list: ['<b>Athabasca Basin:</b> an old basin on older gneiss. Uranium.', '<b>Flin Flon and La Ronge belts:</b> old sea floor and volcanoes, then mountains. Copper, zinc and gold.', '<b>The south:</b> a sea that dried up. Potash, salt, and lithium in deep brine.', '<b>Fort \u00e0 la Corne:</b> old continent underneath. Kimberlite.'] },
			], check: { ask: 'You\u2019re mapping pillow basalt and rhyolite. What\u2019s most worth looking for?', choices: [['Volcanic massive sulphide', true, 'Both are signs of an underwater volcano, which is just where it forms.'], ['Potash', false, 'That needs a sea that dried up.'], ['Kimberlite', false, 'It can turn up anywhere old, but nothing here points to it.'], ['Laterite', false, 'That needs a hot, wet climate and no ice.']] }, practice: ['setting', 'section'], tool: 'deposits' },
		] },
		{ title: 'Gold and copper', lessons: [
			{ id: 'gold', title: 'Four kinds of gold', about: 'Why it matters which one you have', parts: [
				{ text: 'Gold is gold, but the four main kinds have different shapes, neighbours and depths. Get it wrong, and you\u2019ll drill in the wrong place.' },
				{ explore: 'gold', start: { deposit: 'orogenic' } },
				{ heading: 'It\u2019s mostly about depth' },
				{ explore: 'depth', start: { at: 1 } },
				{ text: 'That\u2019s the use of it. If your quartz is <b>banded and lacy</b>, you\u2019re near the old surface, and the gold may be just below you. If it\u2019s <b>milky, with slivers of wall rock</b>, it formed deep, and can carry on down a long way.' },
				{ text: 'Porphyries can hold a lot of gold as well, with copper. And iron formation is a good trap for the deep kind, since iron pulls the sulphur out of the fluid, and the gold drops with it.' },
			], check: { ask: 'Lacy, banded quartz, clay, and more silver than gold, in young volcanic rock. Which kind?', choices: [['Epithermal', true, 'Shallow, boiling, volcanic: all three fit.'], ['Orogenic', false, 'Those are deep, with carbonate and usually more gold than silver.'], ['Carlin-type', false, 'Those are in limestone, with next to no silver.'], ['Placer', false, 'That\u2019s loose grains in gravel.']] }, practice: ['name', 'apart'], tool: 'compare' },
			{ id: 'porphyry', title: 'Porphyry copper and its family', about: 'One magma, several kinds of ore', parts: [
				{ text: 'A porphyry is the engine room. Magma stops a few kilometres down, freezes from the outside, and its trapped water bursts the rock into a maze of cracks. Then it happens again, and again.' },
				{ explore: 'rings', start: { at: 60 } },
				{ text: 'You\u2019ll almost never land in the middle on your first hole. But the rings are kilometres across, so <b>work out which ring you\u2019re in, then walk inward</b>. Bright rusty hills are the pyrite ring. They look the best, and have the least copper.' },
				{ explore: 'magma', start: { deposit: 'porphyry' } },
				{ text: 'They come together because it\u2019s one plumbing system. Find a skarn or a shallow gold vein, and there may be a porphyry under it or beside it.' },
				{ text: 'Rain can improve a porphyry. It leaches copper from the top and drops it lower down as chalcocite, in a blanket two or three times richer. In Canada, ice scraped most of those away.' },
			], check: { ask: 'Your hole hits sericite and a lot of pyrite, with 0.05% copper. What now?', choices: [['Head toward the middle or deeper', true, 'You\u2019re in the pyrite ring, right outside the copper.'], ['Give up: there\u2019s no copper', false, 'That\u2019s what the ring just outside the ore looks like.'], ['Move out to the green rock', false, 'That\u2019s farther away.'], ['Drill more right here: it\u2019s the brightest', false, 'The brightest rust is pyrite, not copper.']] }, practice: ['name', 'apart'], tool: 'deposits' },
		] },
		{ title: 'Sea floor and basins', lessons: [
			{ id: 'zinc', title: 'Massive sulphides and zinc', about: 'Three ways to get zinc and lead', parts: [
				{ text: 'Zinc and lead travel well in warm, salty water. So the question is always <b>where was the water when it dropped them?</b>' },
				{ explore: 'seafloor', start: { deposit: 'vms' } },
				{ list: ['<b>With copper, in volcanics:</b> volcanic massive sulphide. Expect chlorite under it.', '<b>In thin layers, in black shale:</b> sediment-hosted. Little copper.', '<b>In holes, in dolomite:</b> Mississippi Valley. No copper, hardly any silver.'] },
				{ heading: 'Which way was up?' },
				{ text: 'A volcanic massive sulphide was built upward from a vent. Copper is hottest, so it\u2019s at the bottom and in the pipe. Zinc is at the top and edges. In folded rock, that tells you if it\u2019s upside down, and <b>which side to drill for the stringer zone</b>.' },
				{ text: 'And they come in groups, along one old piece of sea floor. When you find one, follow that layer. Flin Flon\u2019s camp has dozens.' },
			], check: { ask: 'Zinc and lead in open holes in dolomite, no copper, no volcano for miles. What is it?', choices: [['Mississippi Valley type', true, 'Late brine filling holes in old limestone.'], ['Volcanic massive sulphide', false, 'It needs volcanics, and usually has copper.'], ['Sediment-hosted (SEDEX)', false, 'Those are fine layers in shale, not fillings in holes.'], ['Skarn', false, 'That needs an intrusion, and garnet.']] }, practice: ['name', 'apart'], tool: 'compare' },
			{ id: 'uranium', title: 'Uranium', about: 'It dissolves in rusty water and drops in black', parts: [
				{ text: 'Uranium has one trick that explains nearly all of its deposits. <b>With oxygen around, it dissolves. Without it, it drops out.</b> So look for places where the two meet.' },
				{ explore: 'uranium', start: { deposit: 'unconformity' } },
				{ heading: 'The Athabasca kind' },
				{ text: 'Water with oxygen filled the sandstone. Below lay old gneiss, with graphite in its faults and no oxygen at all. Where those faults kept moving, water got through, and uranium piled up. It\u2019s some of the richest on Earth.' },
				{ list: ['<b>Find the graphite:</b> it conducts electricity, so electromagnetics can trace it through hundreds of metres of sandstone.', '<b>Look for a step</b> in the unconformity. It means the fault moved after the sandstone was laid down.', '<b>Read the sandstone above:</b> clay, bleaching, boron, and missing quartz all spread much farther than the uranium.', '<b>Look below, too.</b> Some are right at the unconformity, and some are hundreds of metres down in the gneiss.'] },
				{ text: 'Check the units: U and U\u2083O\u2088 aren\u2019t the same. 1% U\u2083O\u2088 is 0.85% U.' },
			], check: { ask: 'A hole in the Athabasca sandstone hits no uranium, but 80 m of bleached clay and high boron. What do you make of it?', choices: [['Close: check the fault below and beside it', true, 'That\u2019s the halo. It\u2019s many times bigger than the ore.'], ['Barren: move on', false, 'Fresh sandstone would be barren. This was soaked by something.'], ['It\u2019s just weathering', false, 'Weathering is at the top, and doesn\u2019t bring in boron.']] }, practice: ['name', 'apart'], tool: 'deposits' },
			{ id: 'salt', title: 'Potash, brine and red beds', about: 'What a dried-up sea leaves', parts: [
				{ text: 'When seawater evaporates, salts come out in order: <b>gypsum, then halite, then potassium salts</b>. Potash needs nearly all of the water to go, without a storm refilling it. That\u2019s why it\u2019s rare, and why Saskatchewan\u2019s is such a prize.' },
				{ explore: 'salty', start: { deposit: 'potash' } },
				{ text: 'The water left at the end is worth a look too. It\u2019s heavy and salty, and good at carrying metal. Under southern Saskatchewan, some of it holds lithium. In other basins, the same kind of water made copper and zinc deposits.' },
				{ heading: 'At a well' },
				{ list: ['<b>Gamma log:</b> potash is a sharp high, since potassium is slightly radioactive. Shale is high as well, so check it against the density log: salt is light.', '<b>Core:</b> drill it with salt-saturated or oil-based mud, or it\u2019ll dissolve on the way up.', '<b>Carnallite</b> goes wet in air. It\u2019s weaker than sylvite, and poorer.'] },
			], check: { ask: 'Which comes out last as seawater dries up?', choices: [['Potassium salts', true, 'They need nearly all the water gone.'], ['Gypsum', false, 'That comes out early.'], ['Halite', false, 'That\u2019s in the middle.']] }, practice: ['name', 'minerals'], tool: 'commodities' },
		] },
		{ title: 'Out of melted rock', lessons: [
			{ id: 'nickel', title: 'Nickel, platinum and chromium', about: 'Heavy things sink', parts: [
				{ text: 'Some magma holds enough sulphur that it splits, like oil and vinegar. The sulphide droplets are heavy, and they grab nickel, copper and platinum as they fall. <b>So look at the bottom.</b>' },
				{ explore: 'nickel', start: { deposit: 'magmaticnickel' } },
				{ list: ['<b>Hot, runny magma</b> (komatiite) or a big gabbro.', '<b>Extra sulphur</b>, usually from rock it melted on the way: black shale or iron sulphide beds.', '<b>A hollow</b> for the droplets to collect in.'] },
				{ text: 'In core, <b>net texture</b> is a great sign: sulphide filling the gaps between olivine crystals, like mortar. It means the solid sulphide may be just under it.' },
				{ text: 'Don\u2019t be fooled by nickel locked in olivine. Ordinary ultramafic rock has 0.2 or 0.3% of it, and no mill can get it out. Ask if there\u2019s sulphur, copper and platinum with it.' },
			], check: { ask: 'Ultramafic rock assays 0.25% nickel, with almost no sulphur or copper. Is it ore?', choices: [['No: the nickel is in the olivine', true, 'That\u2019s ordinary for ultramafic rock.'], ['Yes: 0.25% over a wide width is good', false, 'Not if it can\u2019t be recovered. There\u2019s no sulphide here to float.'], ['Yes, if the hole is deep enough', false, 'Depth doesn\u2019t change what mineral it\u2019s in.']] }, practice: ['name', 'minerals'], tool: 'deposits' },
			{ id: 'leftovers', title: 'Lithium, tin, rare earths, diamonds', about: 'Odd elements from odd melts', parts: [
				{ text: 'Some elements don\u2019t fit into ordinary crystals. They stay in the melt until there\u2019s hardly any left, and then they all come out together.' },
				{ explore: 'late', start: { deposit: 'pegmatite' } },
				{ text: 'So <b>rare metals come from small things at the end of big ones</b>: a dyke off a granite, or a tiny melt from deep in the mantle.' },
				{ list: ['<b>Lithium, tantalum, tin and tungsten</b> come from granite made of melted sediments.', '<b>Rare earths and niobium</b> come from carbonatite and syenite, which are short on silica.', '<b>Diamonds</b> didn\u2019t form in the kimberlite. It\u2019s just the elevator.'] },
				{ heading: 'Finding kimberlite in till' },
				{ text: 'Its minerals are tough and bright: purple garnet, green diopside, black ilmenite. Ice spread them out in a trail. Count them in till samples, and follow the trail <b>up-ice</b> until it stops. The Glacial Guide covers how till trails work.' },
			], check: { ask: 'A swarm of pegmatites surrounds a granite. Which ones do you check first for lithium?', choices: [['The ones farthest from the granite', true, 'The last, most evolved melt travelled farthest.'], ['The ones right beside it', false, 'Those are usually plain quartz and feldspar.'], ['The granite itself', false, 'It has a little lithium, spread too thin.'], ['The biggest one, wherever it is', false, 'Size helps later. Distance tells you more about lithium.']] }, practice: ['name', 'minerals'], tool: 'commodities' },
			{ id: 'surface', title: 'Weather and water', about: 'Ore made by rain and rivers', parts: [
				{ text: 'You don\u2019t need heat to make ore. Rain and rivers do it by <b>taking everything else away</b>.' },
				{ explore: 'surface', start: { deposit: 'placer' } },
				{ text: 'Laterite needs millions of years of warm rain and flat land, so look near the equator. In Canada, ice sheets scraped the soil away, and spread placers and ore through the till instead.' },
				{ text: 'For a placer, think about where a river slows down: inside bends, behind big rocks, where a steep stretch goes flat, and in the cracks of the bedrock. <b>Rough, chunky gold hasn\u2019t gone far.</b>' },
				{ text: 'The oldest placers have pyrite and uraninite in them as rounded grains. Both would rust or dissolve in a river today, so those formed before the air had oxygen, over about 2.3 billion years ago.' },
			], check: { ask: 'Why are there no big nickel laterites in Canada?', choices: [['Ice scraped them off, and it\u2019s been too cold since', true, 'They need long, warm, wet weathering, and land that\u2019s left alone.'], ['There\u2019s no ultramafic rock here', false, 'There\u2019s plenty.'], ['Nobody has looked', false, 'They have. The rotted blanket isn\u2019t there.']] }, practice: ['name', 'section'], tool: 'deposits' },
		] },
		{ title: 'Putting it to use', lessons: [
			{ id: 'worth', title: 'Is it any good?', about: 'Size, grade, and everything else', parts: [
				{ text: 'Size times grade gives you the metal in the ground. A small rich one and a huge poor one can hold the same amount.' },
				{ explore: 'worth', start: { size: 1.5, grade: 0 } },
				{ text: 'But they aren\u2019t worth the same. Going underground costs many times more per tonne than a big open pit. So <b>grade decides how you can mine it, and size decides if it\u2019s worth building</b>.' },
				{ heading: 'What else can sink it' },
				{ list: ['<b>Can you get it out of the mineral?</b> Fine grains, or metal in the wrong mineral, can lose half.', '<b>What else is in it?</b> Arsenic, mercury and fluorine bring penalties.', '<b>How deep, how thick, how solid?</b> Bad rock and water cost more than drilling does.', '<b>Where is it?</b> A road, power, and people who agree to it.'] },
				{ text: 'Mind the words. A <b>resource</b> is what\u2019s likely there. A <b>reserve</b> is the part shown to be worth mining. In Canada, public numbers have to follow NI 43-101, with a qualified person\u2019s name on them. Inferred resources are the shakiest kind.' },
			], check: { ask: '20 Mt at 2% copper, or 100 Mt at 0.4%. Which holds more copper?', choices: [['They\u2019re the same', true, '20 \u00d7 2% and 100 \u00d7 0.4% are both 0.4 Mt.'], ['The 2% one', false, 'It\u2019s richer, but there\u2019s a fifth as much of it.'], ['The 100 Mt one', false, 'It\u2019s bigger, but a fifth as rich.']] }, practice: ['metal', 'better'], tool: 'metal' },
			{ id: 'which', title: 'Working out what you have', about: 'From a box of core to a name', parts: [
				{ text: 'You rarely get told what kind of deposit you\u2019re on. You get a rock, some alteration, a few minerals and an assay. Here\u2019s an order that works.' },
				{ list: ['<b>What\u2019s the rock, and what was it before?</b> That gives you the setting, and cuts the list to a few.', '<b>What shape is the ore?</b> Along the layers, across them, in cracks or in a pipe.', '<b>What did the fluid change?</b> Alteration is bigger than the ore, so it\u2019s what you\u2019ll see most of.', '<b>Which metals, and which are missing?</b> Zinc with no copper says as much as zinc with it.'] },
				{ heading: 'An example' },
				{ text: 'Black chlorite with chalcopyrite stringers, in altered rhyolite. Solid pyrite and sphalerite 20 m above, with sharp edges along the layers. <b>Underwater volcanics, a lens along the layers, chlorite underneath, and copper below zinc:</b> a volcanic massive sulphide, right way up. So the next hole follows the layer sideways.' },
				{ text: 'Keep a second guess, and <b>ask what would rule it out</b>. If it\u2019s really a skarn, there should be garnet and limestone. If you look and there\u2019s neither, you\u2019ve learned something.' },
				{ text: 'The What is it? tool does this with clues you tick off. It\u2019s a way to practise thinking, not an answer. Real deposits break the rules, and plenty are a mix of two.' },
			], check: { ask: 'Garnet, pyroxene and scheelite beside marble, near a granite. What\u2019s the best guess?', choices: [['Skarn', true, 'Limestone, cooked and replaced beside an intrusion.'], ['Orogenic gold', false, 'You\u2019d expect veins, carbonate and arsenic.'], ['Greisen', false, 'That\u2019s inside the granite: quartz and mica, not garnet.'], ['Carbonatite', false, 'Marble can look like it, but garnet and scheelite point to a skarn.']] }, practice: ['name', 'apart', 'section'], tool: 'which' },
		] },
	];
	const LIST = PARTS.flatMap(({ lessons }) => lessons);
	return { PARTS, LIST, find: id => LIST.find(lesson => lesson.id === id) };
})();
