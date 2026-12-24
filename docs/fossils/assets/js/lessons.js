// The lessons, in order. Nothing here touches the page.
//   id, title, about     about is the line under its name in the list
//   parts                what's in it, top to bottom: { text }, { heading }, { list } or
//                        { explore, start }: something to play with, from explorers.js
//   check                a question at the end: ask, and choices as [text, isRight, why]
//   practice, tool       the kinds of problem, and the tool, that go with it
const Lessons = (function () {
	const PARTS = [
		{ title: 'How it happens', lessons: [
			{ id: 'what', title: 'What counts as a fossil', about: 'Bodies, and things that bodies did', parts: [
				{ text: 'A <b>fossil</b> is any sign of old life, kept in rock or sediment. Most people draw the line at about 10,000 years.' },
				{ list: ['<b>Body fossils:</b> part of the living thing. Shell, bone, tooth, leaf, or the shape one left', '<b>Trace fossils:</b> something it did. A track, a burrow, a bite, a nest or dung'] },
				{ text: 'It <b>doesn’t have to be stone</b>. A mammoth frozen in the ground is a fossil. So is a clam that’s still a shell. The word comes from the Latin for “dug up”.' },
				{ text: 'Every one is evidence of three things: <b>what lived, when, and what the place was like</b>. The rest of this guide is about reading those.' },
			], check: { ask: 'Which one is a trace fossil?', choices: [['A worm’s burrow', true, 'It’s something the worm did.'], ['A worm’s jaw', false, 'That’s part of the worm.'], ['A fly in amber', false, 'That’s the fly itself.']] }, practice: ['counts'], tool: 'look' },
			{ id: 'how', title: 'The odds', about: 'Why nearly nothing becomes a fossil', parts: [
				{ text: 'Nearly everything that dies is eaten, rots or breaks up. To last, it has to <b>have hard parts, get buried soon, stay buried</b>, and then come back to the surface just as somebody walks by.' },
				{ explore: 'chance', start: { life: 'dino' } },
				{ text: 'So the record is <b>tilted</b>. It’s full of shellfish from muddy seas, and nearly empty of soft things, and of life on mountains and in forests.' },
				{ text: 'Now and then the odds change. In a few places, mud smothered everything, and even eyes and guts were kept. The <b>Burgess Shale</b> in British Columbia is the most famous.' },
				{ text: 'When you don’t find something, ask: <b>was it not there, or did it just not last?</b>' },
			], check: { ask: 'Why are there so few fossil butterflies?', choices: [['They’re soft, and rarely get buried', true, 'The few we have are mostly in amber or fine lake mud.'], ['There were hardly any', false, 'We can’t tell from that. They just don’t last.'], ['They only appeared lately', false, 'Moths and butterflies go back to around 200 million years.']] }, practice: ['odds'], tool: 'look' },
			{ id: 'ways', title: 'Six ways to last', about: 'Filled, swapped, squashed or just left alone', parts: [
				{ text: 'What happens underground decides what you find.' },
				{ explore: 'ways', start: { id: 'filled' } },
				{ text: 'You can often tell which by <b>looking closely, weighing it in your hand, and trying a drop of weak acid on the rock around it</b>. Shell fizzes. Silica and pyrite don’t.' },
				{ text: 'The rock matters too. <b>Shale</b> seals things in, so shells can still be pearly. Water moves through <b>sandstone</b> and dissolves them, so you get moulds.' },
			], check: { ask: 'A shell shape in sandstone has nothing in it, just a hollow. What is it?', choices: [['A mould', true, 'The shell dissolved after the sand set.'], ['A cast', false, 'A cast is the filling, a solid copy.'], ['A trace', false, 'It’s the body’s shape, not something it did.']] }, practice: ['kept'], tool: 'look' },
			{ id: 'fooled', title: 'Things that fool you', about: 'And how not to be fooled', parts: [
				{ text: 'Rock makes shapes all by itself. Museums get far more round stones than eggs.' },
				{ explore: 'fooled', start: { id: 'dendrite' } },
				{ text: 'Three questions sort out most of them:' },
				{ list: ['<b>Is there a pattern that repeats</b>, like ribs, chambers or cells?', '<b>Is it even</b>, left to right, or around a middle?', '<b>Is it in the bed</b>, or on a crack that came later?'] },
				{ text: 'If you’re buying one, look for <b>bubbles, tool marks and paint</b>. Trilobites with long thin spines are often fakes, or many broken ones glued into one.' },
			], check: { ask: 'Black branches spread out along a crack in limestone. What are they?', choices: [['Crystals', true, 'Dendrites, of manganese oxide.'], ['Ferns', false, 'Ferns have stems and veins, and lie in the beds.'], ['Roots', false, 'Roots go through the rock, and taper.']] }, practice: ['fooled'], tool: 'clues' },
		] },
		{ title: 'Who’s who', lessons: [
			{ id: 'shells', title: 'Clam or lampshell?', about: 'The first thing to learn, and it takes ten seconds', parts: [
				{ text: 'Most fossils you’ll ever find are shells with two halves. There are two kinds, and <b>symmetry</b> tells them apart.' },
				{ explore: 'shells', start: { id: 'lampshell' } },
				{ list: ['<b>Clam:</b> the two shells match each other. Each one is lopsided, like your hand', '<b>Lampshell</b> (brachiopod): the two don’t match. Each one is even, like your face'] },
				{ text: 'It’s worth knowing, since it hints at the age. <b>Lampshells ruled before 252 million years ago. Clams ruled after.</b>' },
			], check: { ask: 'You find one half of a shell. Folded down the middle, it matches itself. What is it?', choices: [['A lampshell', true, 'Each of its shells is even.'], ['A clam', false, 'One clam shell is lopsided.'], ['You need both halves', false, 'One is enough. That’s what makes it so handy.']] }, practice: ['pair'], tool: 'clues' },
			{ id: 'coils', title: 'Coils and tubes', about: 'Ammonites and the squid family', parts: [
				{ text: 'Squids once had shells. The animal lived in the last chamber, and the empty ones behind it held gas, so it could float.' },
				{ explore: 'coils', start: { id: 'ammonite' } },
				{ text: 'The lines where the chamber walls meet the shell are <b>sutures</b>. They got more complicated with time:' },
				{ list: ['<b>Plain curves:</b> nautiloids, from the Cambrian to now', '<b>Zigzags:</b> mostly Devonian to Permian', '<b>Frills, like moss:</b> true ammonites, Jurassic and Cretaceous'] },
				{ text: 'No chambers? If it coils up to a point, it’s a <b>snail</b>.' },
				{ text: 'Around Lake Diefenbaker, the dark shale is full of <b>baculites</b>: ammonites that grew straight.' },
			], check: { ask: 'A coiled shell has mossy, frilly lines all over it. How old is it, roughly?', choices: [['Jurassic or Cretaceous', true, 'True ammonites. They died with the dinosaurs.'], ['Cambrian', false, 'Nothing had frills then.'], ['Last year', false, 'The only coiled one left is the nautilus, whose lines are plain.']] }, practice: ['coils'], tool: 'clues' },
			{ id: 'trilobites', title: 'Trilobites', about: '270 million years of success', parts: [
				{ text: 'They showed up 521 million years ago, already with good eyes and hard shells. More than 20,000 kinds are known.' },
				{ text: 'The name means <b>three lobes</b>, and that’s how you know one: a raised middle, and a flat side on each side of it. Across the other way it’s a <b>head, a body of many pieces, and a tail</b>.' },
				{ text: 'They <b>shed their shells</b> as they grew. So most finds are loose heads and tails, not dead animals. A whole one is a treat.' },
				{ text: 'Their shapes say how they lived: smooth ones dug, spiny ones sat on soft mud or put off hunters, big-eyed ones swam, and blind ones lived in the dark.' },
				{ text: 'They did best in the Cambrian and Ordovician, dwindled, and <b>the last few died 252 million years ago</b>.' },
			], check: { ask: 'What are the three lobes?', choices: [['A middle, and a side on each side of it, running lengthwise', true, 'Look for two grooves from front to back.'], ['Head, body and tail', false, 'A common mix-up. Those run across.'], ['Three eyes', false, 'Most had two, and some had none.']] }, practice: ['trilobites'], tool: 'look' },
			{ id: 'reefs', title: 'Reefs and their neighbours', about: 'Corals, sea lilies, urchins and slime', parts: [
				{ text: 'Limestone is mostly made by living things. These are the ones you’ll see most.' },
				{ explore: 'reef', start: { id: 'horncoral' } },
				{ list: ['<b>Spokes in a circle:</b> coral', '<b>Fives:</b> the star family. Starfish, urchins and sea lilies', '<b>Little discs with a hole:</b> bits of a sea lily’s stem'] },
				{ text: '<b>Tyndall Stone</b>, on the walls of the Legislative Building in Regina, is the best place in the province to practise. It has corals, snails, straight nautiloids and “sunflowers”, 450 million years old, all on a wall you can walk up to.' },
			], check: { ask: 'You see lots of small discs, each with a hole in the middle. What are they?', choices: [['Pieces of sea lily stem', true, 'The stem was a stack of them.'], ['Beads', false, 'People have strung them, but they’re animals.'], ['Horn corals', false, 'Those are curved cones with spokes.']] }, practice: ['sea'], tool: 'clues' },
			{ id: 'tiny', title: 'Too small to see', about: 'Forams, conodonts, graptolites and pollen', parts: [
				{ text: 'The most <b>useful</b> fossils are the smallest. A drill smashes a shell, but a spoonful of cuttings can hold hundreds of these, whole.' },
				{ explore: 'tiny', start: { id: 'conodont' } },
				{ text: '<b>Pollen and spores</b> belong here too. They’re tough, plants shed millions, and they blow everywhere. They can date rock from rivers, where sea fossils can’t help.' },
				{ heading: 'A thermometer' },
				{ text: 'Conodonts <b>darken as they’re heated</b>, and never go back. So they show how hot a rock ever got, and whether it could have made oil.' },
				{ explore: 'colour', start: { heat: 100 } },
			], check: { ask: 'Conodonts from a limestone are black. Would you look for oil there?', choices: [['No, it got too hot', true, 'Oil breaks down to gas, and then even that goes.'], ['Yes, black means oil', false, 'It’s burnt carbon in the fossil, not oil.'], ['You can’t tell', false, 'It’s a standard test.']] }, practice: ['tiny'], tool: 'heat' },
			{ id: 'bones', title: 'Bones, teeth and leaves', about: 'Life with a backbone, and life with roots', parts: [
				{ text: 'These are rarer, so museums care about them the most.' },
				{ explore: 'solid', start: { id: 'shark' } },
				{ list: ['<b>Bone:</b> a dense outside, and a spongy inside full of tiny holes', '<b>Teeth:</b> shiny and smooth. They last best of all', '<b>Leaves:</b> flat, dark shapes with veins, in shale or silt', '<b>Wood:</b> rings and grain, even when it’s stone'] },
				{ text: 'How bones lie tells a story. <b>Still joined:</b> buried quickly. <b>Scattered:</b> left out, or pulled about. <b>Rounded and sorted:</b> rolled down a river.' },
				{ text: 'For the biggest ones, see the <a href="/guides/dinosaurs/">Dinosaurs Guide</a>.' },
			], check: { ask: 'What’s the best sign that a stone is really bone?', choices: [['A spongy inside, with tiny holes', true, 'Look at a broken edge with a lens.'], ['It’s white', false, 'Fossil bone is often brown or black.'], ['It’s shaped like a bone', false, 'Many stones are. Check the inside.']] }, practice: ['bones'], tool: 'clues' },
			{ id: 'traces', title: 'Tracks and burrows', about: 'What an animal did, right there', parts: [
				{ text: 'A shell can be washed for miles. <b>A burrow or a track was made on the spot</b>, by something alive. That makes it the most honest fossil there is.' },
				{ list: ['<b>Tracks:</b> how it walked, how fast, and whether it was alone', '<b>Burrows:</b> what the water, sand and oxygen were like', '<b>Bites:</b> who ate whom', '<b>Dung:</b> what was for supper. One from Eastend, over 40 cm long, is full of crushed bone, and likely from a T. rex'] },
				{ text: 'They’re named on their own, not after an animal, because <b>different animals can leave the same mark</b>, and one animal can leave many.' },
				{ text: 'Burrows are the most useful fossils in Prairie core. The <a href="/guides/sedimentary/">Sedimentary Guide</a> has a lesson on them.' },
			], check: { ask: 'Why don’t burrows make good index fossils?', choices: [['The same shapes were dug in every age', true, 'They tell you about the place, not the time.'], ['They’re too rare', false, 'They’re very common.'], ['They wash around', false, 'They can’t. That’s their strength.']] }, practice: ['traces'], tool: 'look' },
			{ id: 'naming', title: 'Putting a name to it', about: 'What to look at, in order', parts: [
				{ text: 'Start with <b>shape</b>, not with a book of pictures.' },
				{ list: ['<b>Coil?</b> With chambers, ammonite. Without, snail', '<b>Two shells?</b> Lopsided, clam. Even, lampshell', '<b>Straight tube?</b> Walls across it, nautiloid or baculite. Solid, belemnite', '<b>Cone?</b> Spokes inside, coral. Shiny, tooth', '<b>Discs or fives?</b> Sea lily or urchin', '<b>Ribs in three lobes?</b> Trilobite', '<b>Saw blade on shale?</b> Graptolite'] },
				{ text: 'Then ask <b>what the rock is</b>. Limestone: likely a warm sea. Dark shale: a quiet sea. Sand and coal: a river or swamp.' },
				{ text: 'And be happy with “ribbed lampshell”. <b>A right family beats a wrong species.</b>' },
			], check: { ask: 'What should you look at first?', choices: [['Its overall shape', true, 'It narrows things down fastest.'], ['Its colour', false, 'That comes from the rock, so it says little.'], ['Its size', false, 'Young ones and old ones differ. It helps later.']] }, practice: ['any'], tool: 'clues' },
		] },
		{ title: 'What they tell you', lessons: [
			{ id: 'time', title: 'When', about: 'Dating a bed from what’s in it', parts: [
				{ text: 'Each kind lived for a while, then was <b>gone for good</b>. So it stands for a slice of time. Two together narrow it down: the bed is from when <b>both</b> were alive.' },
				{ explore: 'overlap', start: { set: 'shale' } },
				{ text: 'The best ones, <b>index fossils</b>, were common, lived everywhere, are easy to tell, and <b>didn’t last long</b>. Ammonites, graptolites and conodonts are the stars.' },
				{ text: 'Two warnings. A fossil can be <b>washed out of old rock into a new bed</b>. And the first one <i>found</i> isn’t the first that <i>lived</i>, so ranges only ever get longer.' },
			], check: { ask: 'A bed has a trilobite (521 to 252) and a horn coral (470 to 252). When did it form?', choices: [['470 to 252 million years ago', true, 'That’s when both were alive.'], ['521 to 252 million years ago', false, 'Horn corals hadn’t started before 470.'], ['Exactly 361 million years ago', false, 'It’s a range. The middle isn’t special.']] }, practice: ['date', 'index'], tool: 'date' },
			{ id: 'place', title: 'Where, and what it was like', about: 'Water, warmth and air', parts: [
				{ text: 'Animals are picky. So the list of who’s there is a description of the place.' },
				{ list: ['<b>Corals, sea lilies, lampshells:</b> warm, clear, salty and shallow', '<b>Oysters and nothing else:</b> a bay, half fresh', '<b>Only swimmers, in black shale:</b> no oxygen at the bottom', '<b>Leaves, roots and coal:</b> a swamp', '<b>Crocodiles and palms:</b> no hard frost'] },
				{ text: 'A good rule: <b>many kinds means an easy place to live. Huge numbers of one or two kinds means a hard one.</b>' },
				{ text: 'And look at how they sit. Whole and joined, in place: that’s where they lived. Broken, sorted and all facing one way: <b>they were brought there</b>.' },
			], check: { ask: 'A bed has thirty kinds of shell, coral and sea lily. What was it like there?', choices: [['Normal sea water, warm and clear', true, 'Lots of kinds means an easy place to live.'], ['Brackish', false, 'Then you’d see very few kinds.'], ['Starved of oxygen', false, 'Then you’d see none on the bottom.']] }, practice: ['water'], tool: 'look' },
			{ id: 'extinct', title: 'The five worst days', about: 'Great extinctions, and what came next', parts: [
				{ text: 'Kinds of life die out all the time. Five times, <b>most of them</b> went nearly at once.' },
				{ explore: 'deaths', start: { id: 'permian' } },
				{ text: 'The usual cause is <b>climate and the sea changing too fast</b>, often from giant eruptions. The one everybody knows, the asteroid, is the exception.' },
				{ text: 'The numbers are estimates, of species that leave fossils in the sea. You’ll see 96% for the worst one. A 2016 study found that was a mistake in the counting, and got 81%. The others haven’t been recounted that way, so <b>don’t rank them by these bars</b>. The end of the Permian still changed life the most.' },
				{ text: 'Afterward it takes <b>millions of years</b> to recover, and somebody new is in charge. Without the last one, you wouldn’t be here.' },
				{ text: 'Are we in a sixth? Kinds are being lost much faster than usual. But the total so far is still far below any of the five.' },
			], check: { ask: 'Which extinction ended the dinosaurs’ time?', choices: [['End of the Cretaceous, 66 million years ago', true, 'The asteroid. Only birds got through.'], ['End of the Permian, 252 million years ago', false, 'The worst, but it was before dinosaurs.'], ['End of the Triassic, 201 million years ago', false, 'That one helped the dinosaurs.']] }, practice: ['death'], tool: 'deaths' },
			{ id: 'change', title: 'How life changes', about: 'In-between forms, and one from Nunavut', parts: [
				{ text: 'Go up through the rock and life changes, always in the same order. No one has ever found a rabbit in the Cambrian.' },
				{ text: 'Sometimes you catch the change halfway. In 2004, on <b>Ellesmere Island in Nunavut</b>, a team found <b>Tiktaalik</b>, 375 million years old: scales and gills like a fish, a neck and wrists like us. They’d looked at the maps for river rock of the right age, and gone there to find it.' },
				{ list: ['<b>Fish to four legs:</b> Tiktaalik', '<b>Dinosaur to bird:</b> Archaeopteryx, with feathers, teeth and a bony tail', '<b>Land to whale:</b> a run of whales with ever smaller back legs'] },
				{ text: 'The gaps are real, because so little lasts. And <b>looking alike isn’t the same as being related</b>: sharks, dolphins and the reptile ichthyosaurs all got the same shape, from the same way of life.' },
			], check: { ask: 'What made Tiktaalik such a strong find?', choices: [['They predicted where it would be, and it was', true, 'Right age, right kind of rock.'], ['It was the biggest fish', false, 'It was 1 to 3 m long.'], ['It was found by accident', false, 'They’d been looking for years.']] }, practice: ['change'], tool: 'look' },
		] },
		{ title: 'Close to home', lessons: [
			{ id: 'here', title: 'Saskatchewan’s finds', about: 'Scotty, Big Bert and Mo', parts: [
				{ text: 'For much of the Cretaceous this was a sea. So we have <b>sea reptiles and crocodiles</b> as well as dinosaurs, and mammals on top.' },
				{ explore: 'finds', start: { name: 'Scotty' } },
				{ list: ['<b>Royal Saskatchewan Museum, Regina:</b> Scotty and more', '<b>T. rex Discovery Centre, Eastend:</b> where Scotty was found', '<b>Tyndall Stone walls</b>, in Regina and Saskatoon: free, and open all night'] },
				{ text: 'More turn up every year, many found by farmers, hikers and road crews.' },
			], check: { ask: 'What’s Saskatchewan’s official fossil?', choices: [['T. rex', true, 'Chosen by a public vote in 2016. Scotty won.'], ['The mammoth', false, 'The Kyle mammoth was in the running.'], ['The trilobite', false, 'It wasn’t among the seven.']] }, practice: ['finds'], tool: 'found' },
			{ id: 'law', title: 'If you find one', about: 'The law, and how to be useful', parts: [
				{ text: 'In Saskatchewan <b>fossils belong to the Crown</b>, wherever they are, private land included. Collecting or disturbing them takes a <b>permit</b>, under The Heritage Property Act.' },
				{ text: 'That isn’t to spoil the fun. A fossil out of its place loses most of what it could tell.' },
				{ list: ['<b>Leave it where it is</b>', '<b>Photograph it</b>, with something for size, then step back and show the spot', '<b>Mark the place:</b> save it on your phone’s map', '<b>Tell the Royal Saskatchewan Museum.</b> They answer, and often visit', '<b>Ask first</b> on private land, and never collect in a park'] },
				{ text: 'Other places differ. In Alberta you can keep loose ones from the surface, with the landowner’s permission, but the province still owns them.' },
				{ heading: 'On the job' },
				{ text: 'In core or cuttings, write down <b>what you see, how much of it, and how it sits</b>. “Ribbed shells, 1–2 cm, broken, lined up on beds, 5%” is worth more than a guess at a name.' },
			], check: { ask: 'A friend says you can keep a bone you found on their land in Saskatchewan. Is that right?', choices: [['No. It belongs to the Crown', true, 'Owning the land doesn’t mean owning its fossils here.'], ['Yes, it’s their land', false, 'That’s the rule in much of the United States, not here.'], ['Yes, if it’s small', false, 'Size doesn’t matter.']] }, practice: ['law'], tool: 'found' },
		] },
	];
	const LIST = PARTS.flatMap(({ lessons }) => lessons);
	return { PARTS, LIST, find: id => LIST.find(lesson => lesson.id === id) };
})();
