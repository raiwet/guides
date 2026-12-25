// The lessons, in order. Nothing here touches the page.
//   id, title, about     about is the line under its name in the list
//   parts                what's in it, top to bottom: { text }, { heading }, { list } or
//                        { explore, start }: something to play with, from explorers.js
//   check                a question at the end: ask, and choices as [text, isRight, why]
//   practice, tool       the kinds of problem, and the tool, that go with it
const Lessons = (function () {
	const PARTS = [
		{ title: 'Cells', lessons: [
			{ id: 'alive', title: 'What life is made of', about: 'Small bags of busy water', parts: [
				{ text: 'Every living thing is made of <b>cells</b>. Some are just one. You’re about 30 trillion. And every cell came from another cell, in a line that has never broken, going back about four billion years.' },
				{ explore: 'sizes', start: { what: 'blood' } },
				{ text: 'What makes something alive? There’s no perfect answer, but living things all do these:' },
				{ list: ['<b>Use energy</b> to keep themselves in order', '<b>Grow and copy themselves</b>, with instructions they pass on', '<b>Keep their insides steady</b> while the outside changes', '<b>Change over generations</b>'] },
				{ text: 'A crystal grows, but it has no instructions. A virus has instructions, but can’t do anything until it’s inside a cell. That’s why people still argue about viruses.' },
			], check: { ask: 'An elephant is far bigger than a mouse. What’s different about its cells?', choices: [['It has many more of them', true, 'The cells themselves are about the same size.'], ['They’re much bigger', false, 'A big cell can’t get oxygen to its middle fast enough.'], ['They’re packed more loosely', false, 'They’re packed about the same.']] }, practice: ['size'], tool: 'scale' },
			{ id: 'inside', title: 'Inside a cell', about: 'A factory with a power plant and a library', parts: [
				{ text: 'There are two basic plans. <b>Bacteria</b> are small and simple, with their DNA loose inside. Everything else, from yeast to you, has bigger cells, with a <b>nucleus</b> and other separate rooms.' },
				{ explore: 'inside', start: { kind: 'animal', part: 'nucleus' } },
				{ text: 'Think of making something. The nucleus keeps the plans. A copy goes out to the ribosomes, which build it. The Golgi body packs it and ships it. The mitochondria keep the lights on.' },
				{ text: '<b>Mitochondria and chloroplasts used to be bacteria.</b> One got swallowed over a billion years ago, and stayed. They still have their own loop of DNA, and still split in two by themselves.' },
			], check: { ask: 'Which cells would you expect to have the most mitochondria?', choices: [['Heart muscle', true, 'It works without a break, so it burns the most fuel.'], ['Skin on your heel', false, 'The outer layers are dead.'], ['Red blood cells', false, 'They have none. They leave the room for oxygen instead.']] }, practice: ['part'] },
			{ id: 'membranes', title: 'Getting in and out', about: 'Why salt kills slugs', parts: [
				{ text: 'The membrane is two layers of fat molecules, with proteins set in it as gates and pumps. Small things like oxygen slip through. Sugar and salt need a gate.' },
				{ text: 'Left alone, things spread from where there’s more to where there’s less. That’s <b>diffusion</b>, and it’s free. When <b>water</b> does it through a membrane, it’s called <b>osmosis</b>, and it goes <b>toward the salty side</b>.' },
				{ explore: 'soaking', start: { outside: 0.9, kind: 'animal' } },
				{ text: 'To go the other way, uphill, a cell has to <b>pump</b>, and that costs energy. About a fifth of what you burn at rest goes into pumping sodium out and potassium in. Your nerves run on the difference.' },
			], check: { ask: 'You put limp celery into fresh water, and it goes crisp. Why?', choices: [['Water moved into its cells and pressed on their walls', true, 'It’s less salty outside, so water goes in.'], ['It made new cells', false, 'It happens in minutes, with no growth.'], ['Salt moved into its cells', false, 'There’s hardly any in the water.']] }, practice: ['osmosis'] },
		] },
		{ title: 'Energy', lessons: [
			{ id: 'molecules', title: 'Four kinds of molecule', about: 'And the ones that do the work', parts: [
				{ list: ['<b>Carbohydrates:</b> sugars, and long chains of them like starch and wood. Fuel and building material.', '<b>Fats:</b> stored fuel, with twice the energy for the weight. Also what membranes are made of.', '<b>Proteins:</b> long chains of 20 kinds of piece, called amino acids, folded into shapes. They do nearly everything.', '<b>Nucleic acids:</b> DNA and RNA. The instructions.'] },
				{ text: 'The most important proteins are <b>enzymes</b>. Each one speeds up one reaction, often by millions of times. It has a pocket that fits just the right molecule, like a lock. It isn’t used up.' },
				{ explore: 'working', start: { warm: 37 } },
				{ text: 'Since the <b>shape is the job</b>, anything that spoils the shape stops it: heat, acid, or something else stuck in the pocket. Many medicines and poisons work in that last way.' },
			], check: { ask: 'Why does cooking an egg turn it solid for good?', choices: [['Its proteins unfold and tangle together', true, 'Once they’re tangled, cooling won’t fold them back.'], ['Its water boils away', false, 'A hard-boiled egg is still about three-quarters water.'], ['Its fat hardens', false, 'Fat melts when it’s hot.']] }, practice: ['molecule', 'enzyme'] },
			{ id: 'energy', title: 'Sun to sugar to you', about: 'Two reactions that run nearly everything', parts: [
				{ text: '<b>Photosynthesis</b> takes light, water and CO₂, and makes sugar and oxygen. <b>Respiration</b> runs it backward: sugar and oxygen in, water, CO₂ and energy out.' },
				{ text: '<b>6 CO₂ + 6 H₂O + light ⇌ C₆H₁₂O₆ + 6 O₂</b>' },
				{ explore: 'light', start: { bright: 50 } },
				{ list: ['<b>Plants do both.</b> They make sugar in the light, and burn it day and night.', '<b>A tree is made of air.</b> Most of its dry weight is carbon from CO₂, not from the soil.', '<b>ATP</b> is the small change of energy. Cells break sugar to charge it up, and spend it everywhere. You go through about your own weight of it in a day.', '<b>Without oxygen,</b> cells can still get a little energy out of sugar. Yeast makes alcohol that way, and hard-working muscle makes lactate.'] },
				{ text: 'Coal, oil and gas are old photosynthesis that never got burned. Burning them now finishes the reaction, and puts the CO₂ back.' },
			], check: { ask: 'A seed weighs a gram, and the tree weighs a tonne. Where did most of its dry weight come from?', choices: [['The air', true, 'It’s carbon from CO₂. The soil gives only a small part.'], ['The soil', false, 'Minerals are only a few percent of it.'], ['The sunlight', false, 'Light gives energy, not weight.']] }, practice: ['exchange'] },
		] },
		{ title: 'Genetics', lessons: [
			{ id: 'dna', title: 'DNA', about: 'Four letters, three billion long', parts: [
				{ text: 'DNA is two long strands twisted together. Along each run four letters: <b>A, C, G and T</b>. They only pair one way: <b>A with T, and C with G</b>. So each strand is a full copy of the other, and that’s how it can be copied.' },
				{ text: 'You have about three billion letters in each set, and two sets, one from each parent. A <b>gene</b> is a stretch that says how to make one thing, usually a protein. You have about 20,000. They’re only 1 to 2% of it. Some of the rest switches genes on and off, and much of it may do nothing.' },
				{ text: 'To use a gene, the cell copies it into <b>RNA</b>, which has <b>U</b> in place of T. A ribosome reads that <b>three letters at a time</b>. Each three means one amino acid, or “stop”.' },
				{ explore: 'coding', start: { change: 'none' } },
				{ text: 'Changes like these are <b>mutations</b>. You were born with about 60 that neither parent has. Most do nothing, a few do harm, and now and then one helps.' },
				{ text: 'Every cell in you has the same DNA. A nerve cell and a skin cell differ in <b>which genes are switched on</b>.' },
			], check: { ask: 'One strand reads ATGC. What’s across from it?', choices: [['TACG', true, 'A with T, and C with G.'], ['ATGC', false, 'Each letter pairs with a different one.'], ['CGTA', false, 'That’s it backward. Match them letter by letter.']] }, practice: ['pairing', 'translate', 'mutation'], tool: 'dna' },
			{ id: 'division', title: 'How cells divide', about: 'Two ways, for two jobs', parts: [
				{ text: 'DNA comes in long pieces called <b>chromosomes</b>. You have 46: 23 from your mother, and a matching 23 from your father.' },
				{ explore: 'dividing', start: { kind: 'mitosis' } },
				{ list: ['<b>Mitosis</b> makes an exact copy. It’s how you grow and heal.', '<b>Meiosis</b> makes eggs and sperm, with 23 each. When two meet, it’s back to 46.'] },
				{ text: 'Meiosis shuffles the deck. Each pair splits at random, and the pairs swap pieces first. So apart from identical twins, <b>no two of your parents’ children could ever be the same</b>.' },
				{ text: 'Cells have brakes to stop them from dividing when they shouldn’t. When enough of those brakes break in one cell, it keeps dividing. That’s cancer.' },
			], check: { ask: 'A dog’s skin cell has 78 chromosomes. How many are in its sperm?', choices: [['39', true, 'Half. The egg brings the other half.'], ['78', false, 'Then the puppies would have 156.'], ['23', false, 'That’s for people.']] }, practice: ['chromosomes'] },
			{ id: 'inherit', title: 'What gets passed on', about: 'Mendel’s peas, and why traits skip', parts: [
				{ text: 'You have two copies of most genes. They can be different versions. If one version shows whenever it’s there, it’s <b>dominant</b>, and gets a capital letter. One that only shows when it’s alone is <b>recessive</b>.' },
				{ explore: 'crossing', start: { one: 'Aa', two: 'Aa' } },
				{ text: 'Each parent passes on <b>one of their two, at random</b>. The square shows every way that can go. Each box is just as likely.' },
				{ list: ['<b>Aa and Aa:</b> 3 to 1. One in four shows the hidden one.', '<b>That’s for each child.</b> Having one doesn’t change the odds for the next.', '<b>Two genes on different chromosomes</b> are dealt separately, so multiply the chances. That gives 9 to 3 to 3 to 1.', '<b>Dominant doesn’t mean common,</b> or better. Having six fingers is dominant.'] },
				{ text: 'Most things that matter don’t work this simply. Height involves thousands of genes, and food as well. <b>Eye colour isn’t one gene either</b>, whatever you were taught.' },
			], check: { ask: 'Two brown-haired parents have a red-haired child. How?', choices: [['Both carried a hidden red version', true, 'Red is mostly recessive. Each passed one on.'], ['It’s a new mutation', false, 'It could be, but two carriers is far more likely.'], ['It’s impossible', false, 'It happens all the time.']] }, practice: ['punnett', 'twogenes', 'carrier'], tool: 'cross' },
		] },
		{ title: 'Evolution', lessons: [
			{ id: 'selection', title: 'Natural selection', about: 'No plan, and no goal', parts: [
				{ text: 'It takes only three things. <b>Living things vary. Some of that gets passed on. And some leave more young than others.</b> If those hold, whatever helps will become more common. It can’t not happen.' },
				{ explore: 'choosing', start: { help: 5, size: '1000' } },
				{ text: 'Luck matters too. In a small group, a gene can take over or vanish by chance alone. That’s <b>drift</b>, and it’s why tiny populations lose variety and get into trouble.' },
				{ heading: 'What people get wrong' },
				{ list: ['<b>Individuals don’t evolve.</b> Populations do. A giraffe didn’t stretch its neck: ones with longer necks left more calves.', '<b>It isn’t trying to get anywhere.</b> “Fittest” means fits best here and now.', '<b>It can only work with what’s there.</b> That’s why your spine is a poor design for standing up.', '<b>It isn’t only slow.</b> Bacteria can come to resist a drug within days. The drug didn’t cause it. It killed the rest.'] },
				{ text: 'When two groups stay apart long enough, they get too different to breed. Then they’re two species.' },
			], check: { ask: 'Insects on a farm become resistant to a spray. What happened?', choices: [['A few were resistant already, and they left the most young', true, 'The spray did the choosing. It didn’t make the change.'], ['Each insect built up a tolerance and passed it on', false, 'What you build up in life isn’t written into your genes.'], ['The spray gave them the right mutation', false, 'Mutations are random. They don’t come when they’re needed.']] }, practice: ['selection', 'hardy'], tool: 'pool' },
			{ id: 'tree', title: 'The tree of life', about: 'Everyone’s a cousin', parts: [
				{ text: 'Species split, and split again, so life makes a <b>tree</b>. Any two living things share an ancestor somewhere. The only question is how far back.' },
				{ explore: 'cousins', start: { who: 'mushroom' } },
				{ heading: 'Reading a tree' },
				{ list: ['<b>Follow the lines back to where they meet.</b> The more recent the meeting, the closer the relatives.', '<b>Ignore the order of the names.</b> Any fork can be flipped, like a mobile hanging from the ceiling.', '<b>Nobody at the tips is an ancestor</b> of anybody else there. And nobody is “more evolved”: they’ve all had the same time.'] },
				{ text: 'We know it from three separate lines of evidence that agree: <b>DNA, bodies and fossils</b>. You share broken genes with chimps, in the same places, broken in the same way.' },
				{ text: 'There are three great branches: bacteria, archaea, and everything with a nucleus. Nearly all the variety in life is too small to see.' },
			], check: { ask: 'Which is the closest relative of a mushroom?', choices: [['You', true, 'Fungi and animals split after plants had already gone their own way.'], ['A spruce tree', false, 'It looks closer, but plants branched off first.'], ['A bacterium', false, 'That’s the most distant of all.']] }, practice: ['related'] },
			{ id: 'time', title: 'Life in deep time', about: 'What the rocks say', parts: [
				{ text: 'You know the rocks. Here’s the life in them. For most of the Earth’s history, it was all too small to see.' },
				{ explore: 'ages', start: { what: 'cambrian' } },
				{ list: ['<b>Oxygen was pollution.</b> Microbes made it as waste. It rusted the iron out of the sea, which gave us banded iron formation, and then filled the air.', '<b>Shells changed the record.</b> Fossils seem to explode at 539 million years, partly because hard parts keep so well.', '<b>There have been five great dyings.</b> The one at 252 million years took most of the species in the sea. After each, whoever was left spread into the empty places.'] },
				{ text: 'Fossils also tell time. A species lives for a while, then never comes back. So a fossil that was <b>common, widespread and short-lived</b> dates the bed it’s in. The best are called index fossils: ammonites, conodonts, and pollen in younger rocks.' },
			], check: { ask: 'What makes the best index fossil?', choices: [['It lived everywhere, but not for long', true, 'Then it’s easy to find, and pins down the time.'], ['It lived in one place for a very long time', false, 'It would be hard to find elsewhere, and wouldn’t narrow the date.'], ['It’s very rare', false, 'You need to be able to find it.']] }, practice: ['order'] },
		] },
		{ title: 'The human body', lessons: [
			{ id: 'supply', title: 'Why you need a heart', about: 'The trouble with being big', parts: [
				{ text: 'A single cell gets oxygen for free: it drifts in. That works over short distances and fails badly over long ones.' },
				{ explore: 'spreading', start: { far: -5 } },
				{ text: 'So big animals need <b>pipes and a pump</b>, to bring everything close. They also need <b>huge surfaces, folded small</b>. Your lungs, opened flat, would cover about a quarter of a tennis court or more. Your gut is folded the same way, and so are gills, leaves and roots.' },
				{ list: ['<b>Lungs</b> swap oxygen for CO₂, by drift, over less than a thousandth of a millimetre.', '<b>Red blood cells</b> carry it on iron. That’s why blood is red.', '<b>The heart</b> is two pumps side by side: one for the lungs, and one for everything else.', '<b>Arteries</b> go away from the heart, and <b>veins</b> come back.'] },
				{ text: 'Plants do it without a pump. Water evaporating from the leaves pulls the whole column up from the roots.' },
			], check: { ask: 'Why are there no insects the size of dogs?', choices: [['Air can’t drift down their breathing tubes fast enough', true, 'They have no lungs. When there was more oxygen in the air, some did grow bigger.'], ['Their legs are too thin', false, 'That’s part of it, but legs could be thicker.'], ['They don’t live long enough', false, 'Some live for years, and stay small.']] }, practice: ['spread'] },
			{ id: 'balance', title: 'Staying the same', about: 'How a body keeps its settings', parts: [
				{ text: 'Your temperature, blood sugar, salt and water all stay close to a set point, whatever you do. That’s <b>homeostasis</b>. The trick is simple: <b>measure it, and push the other way</b>.' },
				{ explore: 'steady', start: { push: 3, late: 0 } },
				{ list: ['<b>Too hot:</b> you sweat, and blood goes to your skin. <b>Too cold:</b> you shiver.', '<b>Blood sugar up:</b> insulin tells cells to take it in. <b>Down:</b> glucagon tells the liver to let some out.', '<b>Too dry:</b> you get thirsty, and your kidneys hold on to water.'] },
				{ text: 'Messages go two ways. <b>Nerves</b> are fast and aimed at one place, like a phone call. <b>Hormones</b> go everywhere in the blood and last longer, like a radio broadcast.' },
				{ text: 'A few things run the other way, on purpose. In <b>positive feedback</b>, a push leads to more of the same, until it’s finished. Blood clotting and childbirth do that.' },
			], check: { ask: 'Which one is negative feedback?', choices: [['You get hot, so you sweat', true, 'The answer pushes back against the change.'], ['A clot attracts more platelets, which attract more', false, 'That pushes it further along: positive feedback.'], ['One sheep runs, so they all run', false, 'That builds on itself too.']] }, practice: ['feedback'] },
			{ id: 'defence', title: 'Fighting off germs', about: 'A guard at the door, and a long memory', parts: [
				{ text: 'You’re covered in microbes, about as many as you have cells, and most do you good. Keeping the rest out is a job done in layers.' },
				{ list: ['<b>Walls:</b> skin, mucus, stomach acid.', '<b>The quick, general answer:</b> cells that swallow anything that looks foreign, and swelling and fever. It takes hours.', '<b>The slow, exact answer:</b> white blood cells that fit one germ and no other. It takes a week or more the first time.'] },
				{ explore: 'meeting', start: { when: 60 } },
				{ text: 'You already have a cell for nearly any germ there could be, because they’re made by shuffling genes at random. Only the ones that happen to fit get to multiply. <b>It’s natural selection, inside you, in days.</b>' },
				{ text: '<b>Bacteria</b> are living cells, and antibiotics hit parts that they have and you don’t. <b>Viruses</b> aren’t cells and use yours, so antibiotics do nothing to them.' },
			], check: { ask: 'Why don’t antibiotics help with a cold?', choices: [['A cold is a virus, and has none of the parts they attack', true, 'They hit things like a bacterium’s wall.'], ['Colds have become resistant to them', false, 'They never worked on viruses in the first place.'], ['They’re too weak', false, 'More of them wouldn’t help.']] }, practice: ['germs'] },
		] },
		{ title: 'Ecology', lessons: [
			{ id: 'food', title: 'Who eats what', about: 'And why hunters are rare', parts: [
				{ text: 'Energy comes in as light, plants catch it, and then it gets eaten, and eaten again. At each step, <b>only about a tenth gets passed on</b>. The rest is used up by living, and leaves as heat.' },
				{ explore: 'eating', start: { share: 10 } },
				{ list: ['<b>Energy goes one way.</b> It comes in as light and leaves as heat, so it always needs topping up.', '<b>Stuff goes in circles.</b> The same carbon and nitrogen get used over and over. Fungi and bacteria close the loop, by taking dead things apart.', '<b>Some poisons climb.</b> If a body can’t break it down, like mercury, it builds up at every step. The top hunters get the most.'] },
				{ text: 'Real food webs are tangled. Take out one species, and the effects go further than you’d guess. When sea otters were hunted out, urchins ate the kelp forests bare.' },
				{ text: 'What builds up along the way, like mercury, is in the <a href="/guides/environmental-science/">Environmental Science Guide</a>.' },
			], check: { ask: 'It takes far more land to feed people on beef than on grain. Why?', choices: [['Most of the energy is lost at the extra step', true, 'The cow burns most of what it eats just by living.'], ['Cows are too big', false, 'Small ones lose energy too. It’s the extra step.'], ['Grass has no energy in it', false, 'It has plenty, though we can’t digest it.']] }, practice: ['pyramid'], tool: 'variety' },
			{ id: 'populations', title: 'Growing and crashing', about: 'What holds numbers back', parts: [
				{ text: 'With enough food and no enemies, anything grows by a <b>percent</b> each year, faster and faster. One bacterium dividing every 20 minutes would outweigh the Earth in two days. It never happens, because something always runs out.' },
				{ explore: 'crowding', start: { rate: 40, limit: 600 } },
				{ list: ['<b>The limit</b> is called the carrying capacity: how many a place can feed for good.', '<b>Hares and lynx</b> go up and down together about every ten years, with the lynx a step behind.', '<b>Harvesting</b> is most productive at about half the limit, where growth is fastest. Take more than it grows, and it collapses. Canada’s cod did, in 1992.'] },
				{ heading: 'Variety' },
				{ text: 'A healthy place has <b>many kinds, spread fairly evenly</b>. Ten species where one makes up 95% isn’t very varied. That’s why ecologists count both, and why your reclamation site gets a seed mix and not just grass.' },
			], check: { ask: 'A herd can grow to 1,000 where it lives. When does it add the most animals in a year?', choices: [['At about 500', true, 'Plenty of parents, and still plenty of food.'], ['At about 50', false, 'It grows by the biggest percent, but there are few parents.'], ['At about 1,000', false, 'It’s full, so births only match deaths.']] }, practice: ['doublings', 'harvest'], tool: 'growth' },
		] },
	];
	const LIST = PARTS.flatMap(({ lessons }) => lessons);
	return { PARTS, LIST, find: id => LIST.find(lesson => lesson.id === id) };
})();
