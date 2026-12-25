// The lessons, in order. Nothing here touches the page.
//   id, title, about     about is the line under its name in the list
//   parts                what's in it, top to bottom: { text }, { heading }, { list } or
//                        { explore, start }: something to play with, from explorers.js
//   check                a question at the end: ask, and choices as [text, isRight, why]
//   practice, tool       the kinds of problem, and the tool, that go with it
const Lessons = (function () {
	const PARTS = [
		{ title: 'What dinosaurs are', lessons: [
			{ id: 'what', title: 'What is a dinosaur?', about: 'It’s in the hips, not the size', parts: [
				{ text: 'Big and extinct isn’t enough. A dinosaur is one of a group that stood with its <b>legs straight under its body</b>. The sign is in the hip: a <b>hole right through the socket</b> where the leg fits.' },
				{ explore: 'stance', start: { kind: 'upright' } },
				{ text: 'So these are <b>not</b> dinosaurs:' },
				{ list: ['<b>Pterosaurs</b>, which flew. Close cousins', '<b>Mosasaurs, plesiosaurs and ichthyosaurs</b>, which swam', '<b>Dimetrodon</b>, with the sail. It’s closer to you, and 40 million years too early', '<b>Mammoths</b>, 60 million years too late'] },
				{ text: 'And these <b>are</b>: chickens, robins and ostriches. Birds are one branch of the family, and it never died out.' },
			], check: { ask: 'A huge reptile with flippers lived 70 million years ago. Is it a dinosaur?', choices: [['No', true, 'None of the big sea reptiles were. Their hips and legs are nothing like it.'], ['Yes, it’s the right age and size', false, 'Neither of those makes a dinosaur.'], ['Yes, all reptiles from then were', false, 'There were lizards, turtles and crocodiles too.']] }, practice: ['is'], tool: 'look' },
			{ id: 'tree', title: 'Two hips, five groups', about: 'The family tree, and a name that fools everyone', parts: [
				{ text: 'Since 1888, dinosaurs have been split in two by <b>which way one hip bone points</b>.' },
				{ explore: 'hips', start: { kind: 'lizard' } },
				{ text: 'From those two come five groups you’ll meet over and over.' },
				{ explore: 'tree', start: { id: 'theropod' } },
				{ text: 'Now the trap: <b>birds are lizard-hipped dinosaurs</b>. Their hip bone swung back later, on its own. The “bird-hipped” ones only look like it.' },
				{ text: 'In 2017 one team suggested redrawing the tree, with meat-eaters next to the bird-hipped ones. Most still use the old one, but the first few branches aren’t settled.' },
			], check: { ask: 'Which are birds descended from?', choices: [['Lizard-hipped meat-eaters', true, 'Small theropods, like Velociraptor’s family.'], ['Bird-hipped plant-eaters', false, 'The name fools everyone.'], ['Pterosaurs', false, 'They flew, but they’re cousins, not ancestors.']] }, practice: ['hips'], tool: 'look' },
			{ id: 'when', title: 'Three acts', about: '167 million years, and who lived with whom', parts: [
				{ text: 'The first ones we’re sure of are about <b>233 million years</b> old, from Argentina and Brazil. They were small and rare.' },
				{ explore: 'acts', start: { name: 'Jurassic' } },
				{ text: 'Toy boxes mix them up. <b>T. rex never saw a Stegosaurus.</b> There are nearly 80 million years between them, more than between T. rex and you.' },
				{ text: 'Land matters too. By the end the continents had split, so <b>Velociraptor in Mongolia and Spinosaurus in Africa</b> had their own worlds.' },
				{ text: 'About 1,260 kinds are well known so far, and a new one gets named nearly every week.' },
			], check: { ask: 'Which pair could have met?', choices: [['T. rex and Triceratops', true, 'Same place, same time. There are bite marks to prove it.'], ['T. rex and Stegosaurus', false, 'Nearly 80 million years apart.'], ['Allosaurus and Triceratops', false, 'Allosaurus was gone long before.']] }, practice: ['met', 'first'], tool: 'met' },
			{ id: 'names', title: 'What the names say', about: 'A little Greek goes a long way', parts: [
				{ text: 'The names look hard and are mostly simple. They’re built from a few pieces of Greek and Latin.' },
				{ list: ['<b>saurus:</b> lizard', '<b>tri, cerat, ops:</b> three, horn, face', '<b>raptor:</b> thief', '<b>micro, mega, titan:</b> small, big, giant', '<b>pachy, cephalo:</b> thick, head', '<b>ornitho, mimus:</b> bird, mimic', '<b>odon:</b> tooth'] },
				{ text: 'Others come from places or people: <b>Albertosaurus</b>, <b>Edmontosaurus</b>, and Thescelosaurus <b>assiniboiensis</b>, for the Assiniboia district of old, in what’s now Saskatchewan.' },
				{ text: 'The first word is the <b>genus</b>, with a capital. The second is the <b>species</b>, without. Both go in italics: <i>Tyrannosaurus rex</i>, or <i>T. rex</i>. It’s the only one everybody knows by its full name.' },
			], check: { ask: 'What would a “Microceratops” be?', choices: [['A small one with a horned face', true, 'Micro, cerat, ops. A real one was named that, until it turned out a wasp had the name first.'], ['A big lizard', false, 'That would be Megalosaurus, the first dinosaur ever named.'], ['A thick-headed thief', false, 'Pachycephalo-raptor? Nobody has used that yet.']] }, practice: ['names'], tool: 'look' },
		] },
		{ title: 'The groups', lessons: [
			{ id: 'theropods', title: 'Meat-eaters', about: 'From chicken-sized to T. rex', parts: [
				{ text: '<b>Theropods</b> walked on two legs, with three main toes and hollow bones. Most ate meat. Some gave up teeth for beaks.' },
				{ explore: 'theropods', start: { id: 'trex' } },
				{ text: '<b>T. rex</b> was built around its bite. Most hunters sliced. It <b>crushed</b>, bone and all.' },
				{ text: 'The small, quick, feathered ones are the more important, in a way. One branch of them is still here, at your bird feeder.' },
			], check: { ask: 'What does a turkey share with T. rex?', choices: [['Three main toes, hollow bones and a wishbone', true, 'They’re in the same group.'], ['Nothing, one is a bird', false, 'Birds are theropods.'], ['Size, at the start', false, 'A new T. rex was about a metre long, tail and all.']] }, practice: ['theropods'], tool: 'beside' },
			{ id: 'sauropods', title: 'Long-necks', about: 'The biggest animals ever to walk', parts: [
				{ text: '<b>Sauropods</b> were the giants. The biggest weighed <b>as much as nine or ten elephants</b>. How could anything on land get so big?' },
				{ explore: 'sauropods', start: { id: 'patago' } },
				{ list: ['<b>They didn’t chew.</b> So a small, light head could go on a long neck, and reach food without walking', '<b>Their bones were full of air</b>, like a bird’s', '<b>They laid eggs</b>, lots of them, instead of raising a few big babies', '<b>They grew fast</b>, tonnes a year at their quickest'] },
				{ text: 'We have almost none in Canada from the time of Scotty. Our rock from the right places and ages is missing, or was sea.' },
			], check: { ask: 'Why did not chewing help them get big?', choices: [['A small head could sit on a long neck', true, 'Chewing takes big jaws, teeth and muscles, and time.'], ['They ate less', false, 'They ate enormous amounts.'], ['Their food was softer', false, 'It was often tough. Their gut did the work.']] }, practice: ['sauropods'], tool: 'beside' },
			{ id: 'plants', title: 'Horns, plates and beaks', about: 'The bird-hipped plant-eaters', parts: [
				{ text: 'These had a <b>beak in front</b> and cheek teeth behind, and more ways of not being eaten than you’d think possible.' },
				{ explore: 'plants', start: { id: 'tri' } },
				{ list: ['<b>Horned and domed:</b> a shelf of bone at the back of the skull', '<b>Armoured and plated:</b> bone set in the skin', '<b>Duckbills and kin:</b> no weapons. Herds, good hearing, and the best chewing teeth of all'] },
				{ text: 'Frills, crests and plates are different in every kind, and only got big in adults. So they were likely <b>mostly for show</b>, like antlers.' },
				{ text: 'Alberta has beds with <b>thousands</b> of horned dinosaurs in them. They moved in herds, and rivers in flood caught them.' },
			], check: { ask: 'What’s the best evidence that frills were for display?', choices: [['Each kind’s is different, and they only grew big in adults', true, 'A shield would be useful to the young, and would all look alike.'], ['They’re solid bone', false, 'Many have big holes in them.'], ['They’re pretty', false, 'We don’t know what colour they were.']] }, practice: ['plants', 'who'], tool: 'look' },
		] },
		{ title: 'Evidence and methods', lessons: [
			{ id: 'size', title: 'How big, how heavy', about: 'Weighing something that’s been gone 66 million years', parts: [
				{ text: 'You can lay out a skeleton and measure its length, if you have it all. You rarely do. So the rest is scaled up from cousins.' },
				{ text: 'For weight, use the bones that <b>held it up</b>. In living animals, from mice to elephants, the distance around the leg bones tracks weight very well.' },
				{ explore: 'leg', start: { thigh: 590 } },
				{ text: 'Notice the curve. <b>Twice as thick means about 7 times as heavy.</b>' },
				{ text: 'The other way is to build a body in a computer around the skeleton, and work out its volume. The two can differ by a third. So “8.8 tonnes” means “somewhere around 7 to 11”.' },
				{ text: 'Be careful with “biggest ever”. It’s often based on one broken bone.' },
			], check: { ask: 'Two thigh bones: one 30 cm around, one 60. How much heavier was the second animal?', choices: [['About 7 times', true, 'It goes as the power 2.75.'], ['Twice', false, 'That’s the bone. Weight goes up much faster.'], ['The same', false, 'Thicker bones hold more.']] }, practice: ['weight'], tool: 'weight' },
			{ id: 'tracks', title: 'Tracks and speed', about: 'What a footprint can tell you', parts: [
				{ text: 'Bones tell you about death. <b>Tracks are from life.</b> First, whose are they?' },
				{ explore: 'tracks', start: { kind: 'three' } },
				{ text: 'Then, how fast? In 1976 Alexander found one rule that fits people, dogs, horses and elephants. All you need is the <b>footprint</b> and the <b>stride</b>.' },
				{ explore: 'stride', start: { foot: 0.5, stride: 2.6 } },
				{ list: ['<b>Hips:</b> about 4 footprints high', '<b>Stride under 2 hips:</b> walking', '<b>Over 2.9 hips:</b> running'] },
				{ text: 'Nearly every trackway ever found shows an animal <b>walking</b>, at about 5 km/h. The fastest known are small ones, at 40 or so. Nobody has found a running T. rex.' },
			], check: { ask: 'The footprints are 50 cm long. How high were the hips?', choices: [['About 2 m', true, '4 × 0.5.'], ['About 50 cm', false, 'That’s the foot.'], ['About 8 m', false, 'That’s 16 times. Use 4.']] }, practice: ['tracks', 'speed'], tool: 'speed' },
			{ id: 'food', title: 'Teeth and supper', about: 'What it ate, and how we know', parts: [
				{ text: 'If you only get one bone, hope it’s a tooth.' },
				{ explore: 'teeth', start: { kind: 'knife' } },
				{ text: 'There’s better proof too:' },
				{ list: ['<b>Stomachs:</b> a young Gorgosaurus from Alberta had two small dinosaurs’ legs inside', '<b>Bite marks:</b> T. rex teeth fit holes in Triceratops hips', '<b>Dung:</b> one over 40 cm long from Eastend, full of crushed bone', '<b>Wear:</b> scratches on teeth show how the jaw moved'] },
				{ text: 'Was T. rex a hunter or a scavenger? <b>Both, like a lion.</b> One Edmontosaurus has a T. rex tooth in its tail, with bone healed around it. It got away.' },
			], check: { ask: 'What proves that T. rex attacked living animals?', choices: [['A healed bite with its tooth still in it', true, 'Only a living animal heals.'], ['Big teeth', false, 'Those would work on the dead too.'], ['Bitten bones', false, 'Could be from an animal that was already dead. Healing is the key.']] }, practice: ['teeth'], tool: 'look' },
			{ id: 'warm', title: 'Warm blood and growing up', about: 'Rings in bone, and a new answer for T. rex', parts: [
				{ text: 'Cut a leg bone across and you’ll see <b>rings</b>, one for each year, like a tree. Count them for its age. Measure the gaps for how fast it grew.' },
				{ explore: 'growth', start: { age: 20 } },
				{ text: 'In January 2026, a study of 17 skeletons found faint rings nobody had counted. T. rex took <b>35 to 40 years</b> to reach full size, not 20 to 25. For most of its life it was a middle-sized hunter.' },
				{ text: 'Were they warm-blooded? Fast growth, feathers, and dinosaurs in <b>dark, snowy Alaska</b> all say they were, or nearly. It likely varied. Birds are what’s left, and they run hotter than you do.' },
				{ text: 'They laid eggs, and at least some <b>sat on them</b>. A few have been found still on the nest.' },
			], check: { ask: 'Why can’t you just count the rings in one big bone?', choices: [['The earliest ones get lost as the bone grows', true, 'The hollow middle gets bigger and eats them. So you need young ones too.'], ['They don’t have any', false, 'Most do.'], ['They’re all the same width', false, 'The widths are the useful part.']] }, practice: ['growth'], tool: 'weight' },
			{ id: 'birds', title: 'Feathers, colour and birds', about: 'How the family got wings', parts: [
				{ text: 'In 1996 a small dinosaur turned up in China with <b>fuzz</b> along its back. Dozens more have followed. Feathers came long before flight, likely for warmth and for show.' },
				{ list: ['<b>Simple fuzz:</b> on many kinds of meat-eater, and even a few plant-eaters', '<b>True feathers:</b> on Velociraptor. Its arm has the bumps where they were fixed', '<b>Wings that work:</b> by 150 million years ago, in Archaeopteryx'] },
				{ text: 'Some feathers still hold <b>tiny packets of pigment</b>. Their shape gives the colour, so we know one small dinosaur had a ginger tail with white rings.' },
				{ text: 'What about T. rex? The bits of its skin we have are <b>scaly</b>. It may have had a little fuzz somewhere, and chicks may have had more.' },
				{ text: 'In Myanmar, somebody found a feathered dinosaur <b>tail in amber</b>. One of the people who described it, Ryan McKellar, works at the Royal Saskatchewan Museum.' },
			], check: { ask: 'What were feathers for, at first?', choices: [['Likely warmth and show', true, 'The first animals to have them couldn’t fly.'], ['Flying', false, 'That came much later.'], ['Swimming', false, 'There’s no sign of it.']] }, practice: ['feathers'], tool: 'look' },
		] },
		{ title: 'Extinction and Saskatchewan', lessons: [
			{ id: 'end', title: 'The worst day', about: '66 million years ago, on a spring day', parts: [
				{ text: 'A rock about <b>10 km wide</b> hit what’s now Mexico. It left a crater about 180 km across.' },
				{ list: ['<b>Minutes:</b> heat, and quakes bigger than any known', '<b>Hours:</b> waves, fires, and glass beads raining down', '<b>Months:</b> dark. Plants stopped growing', '<b>Years:</b> cold', '<b>After:</b> ferns, then forest, with no dinosaurs in it but birds'] },
				{ text: 'How do we know? A <b>thin layer of clay, all over the world</b>, with iridium from the asteroid and quartz cracked by shock. It’s in the Frenchman River valley here in Saskatchewan. Just above it, fern spores jump.' },
				{ text: 'Fish from North Dakota died with glass beads in their gills. The way their bones were growing says it was <b>spring</b>.' },
				{ text: 'Huge eruptions in India were going on too, and may have made things worse. Most think the asteroid did the killing. <b>Small animals that could live on seeds, bugs and rot</b> got through.' },
			], check: { ask: 'What killed most animals far from Mexico?', choices: [['Dark and cold, so there was nothing to eat', true, 'It starts with plants, and works up.'], ['The crash itself', false, 'It killed those nearby.'], ['Lava', false, 'The eruptions were in India.']] }, practice: ['end'], tool: 'here' },
			{ id: 'scotty', title: 'Scotty', about: 'The biggest T. rex, from down the road', parts: [
				{ text: 'On August 16, 1991, a school principal from Eastend, <b>Robert Gebhardt</b>, went out with museum staff to learn how to look for bones. He found a worn tooth and a piece of tail.' },
				{ text: 'It was a T. rex, in rock so hard that getting it out and clean took <b>about 20 years</b>. They’d toasted the find with the only bottle they had: scotch.' },
				{ explore: 'scotty', start: { id: 'tri' } },
				{ list: ['<b>About 13 m long, and 8,870 kg:</b> the heaviest measured so far', '<b>About 65% complete</b>', '<b>Old, for a T. rex</b>, with broken and healed ribs, an infected jaw, and bites on its tail', '<b>Blood vessels:</b> in 2025 a team from the University of Regina showed traces of them in a healing rib, using the synchrotron in Saskatoon'] },
				{ text: 'You can visit at the <b>Royal Saskatchewan Museum</b> in Regina, and the <b>T. rex Discovery Centre</b> in Eastend. T. rex is the province’s official fossil.' },
			], check: { ask: 'How do we know Scotty weighed about 8.9 tonnes?', choices: [['From the distance around its thigh bone', true, '59 cm.'], ['They weighed the bones', false, 'They’re stone now, and it’s missing about a third.'], ['From its length alone', false, 'Length says little about weight. Think of Diplodocus.']] }, practice: ['scotty'], tool: 'beside' },
			{ id: 'near', title: 'Dinosaurs near here', about: 'Two provinces, two worlds, and where to look', parts: [
				{ text: 'For much of the Cretaceous, most of Saskatchewan was <b>under the sea</b>. The dinosaurs were on its western shore, in Alberta and the southwest corner here.' },
				{ list: ['<b>Dinosaur Provincial Park, Alberta:</b> 77 to 74 million years. Over 50 kinds. One of the richest places on Earth', '<b>Drumheller, Alberta:</b> 73 to 67 million years. Albertosaurus, Edmontosaurus, and the Royal Tyrrell Museum', '<b>Frenchman River valley, Saskatchewan:</b> 67 to 66 million years. Scotty, Triceratops, Edmontosaurus, Thescelosaurus', '<b>Grasslands National Park, Saskatchewan:</b> where the first dinosaur bones in western Canada were noted, by George Mercer Dawson in 1874'] },
				{ text: 'The end of the story is here. The Frenchman runs right up to the <b>asteroid’s layer</b>, so the last dinosaurs of all are in our rock.' },
				{ text: 'Found one? It belongs to the Crown. Leave it, take a photo, and call the museum. The <a href="/guides/fossils/">Fossils Guide</a> has the steps.' },
			], check: { ask: 'Why are there so few dinosaurs from under Regina?', choices: [['It was sea then', true, 'The shale down there has mosasaurs and shells in it.'], ['It’s been well searched, and there are none', false, 'It’s buried hundreds of metres down, so hardly anyone has looked. But it’s sea mud.'], ['Dinosaurs didn’t like it flat', false, 'It wasn’t the hills they needed. It was land.']] }, practice: ['scotty'], tool: 'here' },
			{ id: 'myths', title: 'What the films get wrong', about: 'And what changed while you weren’t looking', parts: [
				{ list: ['<b>Velociraptor</b> was turkey-sized, and had feathers', '<b>T. rex</b> could see you standing still. It could likely smell you first', '<b>T. rex couldn’t catch a car.</b> Best guesses are 20 to 30 km/h', '<b>Tails</b> were held up, not dragged', '<b>Dilophosaurus</b> had no neck frill, and didn’t spit. It was also 7 m long, not dog-sized', '<b>Most of “Jurassic Park”</b> is Cretaceous'] },
				{ text: 'Real answers change too, and that’s the good part. <b>Brontosaurus</b> was dropped in 1903, and brought back in 2015. <b>Nanotyrannus</b> was mostly written off as a young T. rex, until 2025, when a full-grown one settled it.' },
				{ text: 'DNA? The oldest found is about <b>2 million years</b> old. That’s 64 million short. No park.' },
			], check: { ask: 'What settled the argument over Nanotyrannus?', choices: [['Growth rings showing a small one was full-grown', true, 'With longer arms and more teeth than any T. rex.'], ['A vote', false, 'It was evidence. Two separate studies agreed.'], ['DNA', false, 'None lasts that long.']] }, practice: ['myths'], tool: 'met' },
		] },
	];
	const LIST = PARTS.flatMap(({ lessons }) => lessons);
	return { PARTS, LIST, find: id => LIST.find(lesson => lesson.id === id) };
})();
