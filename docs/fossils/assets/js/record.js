// What's known about each kind of fossil. Nothing here touches the page. Ages are in millions of years, and rounded.
//   KINDS      { id, name, group, from, to, look, was, where, mix, shape, note }
//                look is how to tell, was is what it was, mix is what it gets mixed up with, and shape is where the Name it tool lists it
//   INDEX      narrower ones that are better for dating: { name, from, to }
//   WAYS       how a fossil is kept: { id, name, how, tell, like }
//   DEATHS     the five worst extinctions: { id, name, at, lost, cause, gone, after }
//   COLOURS    conodont colours: { index, name, from, to, oil } in °C
//   FINDS      Saskatchewan's: { name, what, at, where, note }
const Record = (function () {
	const KINDS = [
		['trilobite', 'Trilobite', 'Joint-legged animals', 521, 252, 'Three lobes side by side, and a head, a ribbed body and a tail', 'A sea-floor animal with a hard, jointed shell, like a distant cousin of crabs', 'Sea', 'Wood lice, and ribbed clams when only a bit shows', 'ribbed', 'They shed their shells as they grew, so one animal could leave many fossils.'],
		['ammonite', 'Ammonite', 'Squid family', 409, 66, 'A flat coil with chambers. The lines where they meet the shell are wavy or frilly', 'A swimmer like a squid, living in the last chamber of its shell', 'Sea', 'Snails, whose coil has no chambers and usually rises to a point', 'coil', 'They changed fast and lived everywhere, so they’re some of the best fossils for dating.'],
		['baculite', 'Baculite', 'Squid family', 90, 66, 'A straight, flat-sided tube with frilly lines', 'An ammonite that uncoiled as it grew', 'Sea', 'Straight nautiloids, whose lines are plain, and fossil bone', 'straight', 'Common in the Bearpaw shale. Some still have their pearly shell.'],
		['nautiloid', 'Straight nautiloid', 'Squid family', 495, 200, 'A long cone with plain, gently curved lines across it', 'A hunter like a squid, in a long shell', 'Sea', 'Baculites, whose lines are frilly', 'straight', 'The biggest were several metres long. You can see them in Tyndall Stone walls. Their cousin, the coiled nautilus, is still alive.'],
		['belemnite', 'Belemnite', 'Squid family', 234, 66, 'A smooth, solid stone bullet', 'The inside part of a squid-like animal', 'Sea', 'Bullets, and burrows, which don’t have rays in a broken end', 'straight', 'Break one across and you’ll see crystals spread out from the middle.'],
		['clam', 'Clam', 'Shellfish', 525, 0, 'Two shells that mirror each other. Each one is lopsided', 'Clams, oysters, mussels and scallops', 'Sea and fresh water', 'Lampshells, whose single shells are even left to right', 'two', 'They did poorly until the worst extinction, and well after it.'],
		['lampshell', 'Lampshell (brachiopod)', 'Shellfish', 525, 0, 'Two shells that don’t match. Each is even left to right', 'Looks like a clam, but it’s in a group of its own', 'Sea', 'Clams, whose single shells are lopsided', 'two', 'The usual shell on Paleozoic sea floors. A few still live in cold or deep water.'],
		['snail', 'Snail', 'Shellfish', 500, 0, 'A coil that rises to a point, with no chambers', 'A snail', 'Sea, fresh water and land', 'Ammonites, which have chambers and lie flat', 'coil', 'Hard to use for dating, as many shapes keep coming back.'],
		['horncoral', 'Horn coral', 'Reef builders', 470, 252, 'A curved cone, with thin walls inside like the spokes of a wheel', 'One big coral animal, living alone', 'Warm, clear sea', 'Teeth and horns. Look for the spokes at the wide end', 'cone', 'They all died in the worst extinction. The corals alive now came later.'],
		['honeycomb', 'Honeycomb coral', 'Reef builders', 480, 252, 'Many-sided tubes packed together', 'A colony of tiny coral animals', 'Warm, clear sea', 'Wasp nests, and bone, whose holes are much smaller', 'holes', 'Common in Devonian reefs, and in Tyndall Stone.'],
		['sealily', 'Sea lily (crinoid)', 'Star family', 480, 0, 'Stacks of little discs or stars with a hole in the middle', 'A cousin of starfish, on a long stem', 'Sea', 'Beads and small bolts', 'disc', 'The stems fell apart, so you nearly always find the pieces. Some limestones are made of them.'],
		['urchin', 'Sea urchin', 'Star family', 450, 0, 'A dome or ball with five rows of holes, like a flower', 'A sea urchin, or a flat sand dollar', 'Sea', 'Round pebbles', 'disc', 'The five-part pattern gives away the whole star family.'],
		['graptolite', 'Graptolite', 'Floaters', 510, 320, 'A pencil mark on shale, with teeth like a saw blade', 'A colony of tiny animals, drifting in the open sea', 'Sea', 'Plant bits and scratches', 'saw', 'They drifted all over the world and changed fast. The Silurian is dated by them.'],
		['conodont', 'Conodont', 'Tiny', 500, 201, 'Tiny shiny combs and cones, less than a millimetre long', 'The mouth parts of an eel-like animal', 'Sea', 'Fish teeth', 'saw', 'You need acid and a microscope. They date rock, and their colour tells how hot it got.'],
		['foram', 'Foram', 'Tiny', 540, 0, 'A tiny shell of chambers, like popcorn or a coil', 'A single cell with a shell', 'Sea', 'Sand grains', 'tiny', 'Oil wells are dated by them, from the bits that come up in the mud.'],
		['shark', 'Shark tooth', 'Bones and teeth', 410, 0, 'A shiny pointed blade on a dull root', 'Sharks shed thousands of teeth in a lifetime', 'Sea, mostly', 'Dinosaur teeth, which are thicker and have no wide root', 'cone', 'The rest of a shark is gristle, and rots.'],
		['fern', 'Fern leaf', 'Plants', 380, 0, 'A black or brown leaf shape, flat on a bed', 'A fern, or an extinct seed plant with fern-like leaves', 'Land', 'Branching black crystals on cracks', 'leaf', 'The coal swamps were full of them.'],
		['mat', 'Microbe mounds (stromatolites)', 'Mats', 3480, 0, 'Thin layers stacked in domes', 'Slimy mats of microbes that trapped mud, layer on layer', 'Shallow sea', 'Bent beds, which don’t get thicker on the tops', 'layers', 'The oldest fossils most people will ever see. They still grow in Australia.'],
		['sunflower', 'Sunflower “coral” (receptaculitid)', 'Uncertain', 475, 260, 'A disc of diamond shapes, spiralling out like a sunflower', 'Nobody is sure. Perhaps an alga', 'Warm sea', 'Honeycomb coral, which doesn’t spiral', 'holes', 'The showiest fossil in Tyndall Stone.'],
		['mammoth', 'Mammoth tooth', 'Bones and teeth', 5, 0.004, 'A block the size of a shoebox, with flat ridges on top', 'A mammoth’s grinding tooth', 'Cold grassland', 'Mastodon teeth, which have bumps in place of ridges', 'ribbed', 'They turn up in Prairie gravel pits. The last ones lived on an Arctic island 4,000 years ago.'],
	].map(([id, name, group, from, to, look, was, where, mix, shape, note]) => ({ id, name, group, from, to, look, was, where, mix, shape, note }));
	const INDEX = [
		['Any trilobite', 521, 252], ['Any conodont', 500, 201], ['Horn corals', 470, 252], ['Tuning-fork graptolites', 475, 458], ['Single-row graptolites', 441, 408], ['Ammonoids with zigzag lines', 390, 252], ['Rice-shaped big forams (fusulinids)', 330, 252], ['Six-sided corals (still alive)', 240, 0], ['Belemnites', 234, 66], ['Ammonites with frilly lines', 200, 66], ['Giant flat clams (inoceramids)', 190, 66], ['Pollen from flowering plants', 135, 0], ['Baculites', 90, 66], ['Horned dinosaurs, big ones', 82, 66], ['T. rex', 68, 66], ['Brontotheres', 53, 34], ['Three-toed grazing horses', 17, 1], ['Mammoths', 5, 0.004],
	].map(([name, from, to]) => ({ name, from, to }));
	const WAYS = [
		['same', 'Still the same stuff', 'Hard, stable parts just last. So do frozen, dried or tarred bodies', 'Shiny shell or enamel', 'Shark teeth, oyster shells, mammoths in ice'],
		['filled', 'Pores filled in', 'Water carries minerals into the tiny holes in bone and wood', 'Heavy, with the fine structure still there', 'Most dinosaur bone, and petrified wood'],
		['swapped', 'Swapped for another mineral', 'The shell dissolves as something else grows in its place', 'Right shape, wrong mineral: gold-coloured, or it scratches glass', 'Pyrite ammonites, and shells turned to silica'],
		['mould', 'A hole or a filled hole', 'The shell dissolves and leaves its shape. That’s a mould. Fill it, and that’s a cast', 'A dent, or a lump with no shell on it', 'Many shells in sandstone and dolomite'],
		['film', 'A film of carbon', 'It’s squashed flat, and all but the carbon is driven off', 'A black or brown shape, flat on the bed', 'Leaves, graptolites and the Burgess Shale'],
		['amber', 'Caught in amber', 'Tree resin traps it, then hardens over millions of years', 'You can see through it', 'Insects, and even a feathered tail'],
	].map(([id, name, how, tell, like]) => ({ id, name, how, tell, like }));
	const DEATHS = [
		['ordovician', 'End of the Ordovician', 444, 86, 'An ice age drops the sea, and then ends', 'Many trilobites, lampshells and graptolites', 'The same kinds of animal come back, from fewer survivors'],
		['devonian', 'Late Devonian', 372, 75, 'The sea loses its oxygen, in several waves. Forests, then new, may have helped cause it', 'The great reefs, and armoured fish', 'Reefs take 100 million years to get that big again'],
		['permian', 'End of the Permian', 252, 81, 'Huge eruptions in Siberia. The world heats, and the sea turns sour and loses oxygen', 'The last trilobites, horn corals and most lampshells. Most land animals too', 'Clams and snails take over the sea floor. Reptiles take over the land'],
		['triassic', 'End of the Triassic', 201, 80, 'Eruptions as Pangaea splits', 'The last conodonts, and most of the dinosaurs’ rivals', 'Dinosaurs take over'],
		['cretaceous', 'End of the Cretaceous', 66, 76, 'An asteroid 10 km wide hits Mexico. Months of dark, then years of cold', 'Dinosaurs except for birds, ammonites, belemnites and the big sea reptiles', 'Mammals and birds take over'],
	].map(([id, name, at, lost, cause, gone, after]) => ({ id, name, at, lost, cause, gone, after }));
	const COLOURS = [
		[1, 'Pale yellow', 20, 80, 'Too cool to have made oil, or only just'], [1.5, 'Very pale brown', 50, 90, 'Starting to make oil'], [2, 'Brown', 60, 140, 'Good for oil'], [3, 'Dark brown', 110, 200, 'Past oil for the most part. Gas'], [4, 'Nearly black', 190, 300, 'Dry gas, if anything'], [5, 'Black', 300, 480, 'Too hot. It’s turning into metamorphic rock'],
	].map(([index, name, from, to, oil]) => ({ index, name, from, to, oil }));
	const FINDS = [
		['Scotty', 'Tyrannosaurus rex', 66, 'Near Eastend', 'Found in 1991 by a high school principal, Robert Gebhardt, out with museum staff. One of the biggest known. T. rex is the province’s official fossil.'],
		['Big Bert', 'A crocodile, Terminonaris', 92, 'Near Carrot River', 'Found in 1991 on a river bank. It lived in the sea, and was 6 m long or more.'],
		['Mo', 'A long-necked sea reptile, Terminonatator', 73, 'Near Ponteix', 'Found in the 1990s. Its name means “last swimmer”: it’s one of the last of its kind.'],
		['The Herschel plesiosaur', 'A short-necked sea reptile', 73, 'Near Herschel', 'A big head, a short neck and four flippers.'],
		['Tylosaurus', 'A mosasaur: a giant sea lizard', 73, 'Lake Diefenbaker', 'Found in 1995 near Herbert Ferry. A top hunter in the last Prairie sea.'],
		['Thescelosaurus', 'A small plant-eating dinosaur', 66, 'Near Eastend', 'About as heavy as a pony. It lived beside Scotty.'],
		['Brontotheres', 'Rhino-like mammals', 36, 'Cypress Hills', 'Bigger than a bison, with a forked horn on the nose.'],
		['The Kyle mammoth', 'A woolly mammoth', 0.012, 'Near Kyle', 'Found in 1964 by a road crew. About 12,000 years old.'],
	].map(([name, what, at, where, note]) => ({ name, what, at, where, note }));
	// What span of time all of these share. rows: [{ from, to }]. Null when they don't
	function overlap(rows) { const from = Math.min(...rows.map(one => one.from)), to = Math.max(...rows.map(one => one.to)); return from > to ? { from, to } : null; }
	const find = id => KINDS.find(one => one.id === id), way = id => WAYS.find(one => one.id === id), death = id => DEATHS.find(one => one.id === id);
	return { KINDS, INDEX, WAYS, DEATHS, COLOURS, FINDS, overlap, find, way, death };
})();
