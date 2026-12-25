// The facts: the rig, the crew, breaks, strength, alteration, minerals, checks, hazards, and the words. Nothing here touches the page.
// about/core-logging.md says what to look up again.
const Shack = (function () {
	const CHECKED = 'December 2026', SILICA = 0.05, PUBLIC = 1, NEAR = 1;  // mg/m3 over 8 hours. mSv a year. μSv an hour, 1 m above stored core
	const PARTS = [
		{ id: 'bit', name: 'Bit', does: 'A ring of metal with diamonds through it. It cuts a donut, and leaves the middle standing', wrong: 'It polishes and stops cutting, or wears out fast' },
		{ id: 'shell', name: 'Reaming shell', does: 'Sits behind the bit, and keeps the hole full size', wrong: 'The hole gets narrow, and the next bit jams' },
		{ id: 'tube', name: 'Inner tube', does: 'Holds the core, and stays still while the rods spin around it', wrong: 'If it turns, it grinds the core to pieces' },
		{ id: 'lifter', name: 'Core lifter', does: 'A split ring at the bottom of the tube. It grips the core when they pull, and snaps it off', wrong: 'It slips, and the core stays down the hole' },
		{ id: 'overshot', name: 'Overshot', does: 'Goes down the rods on a cable, grabs the full tube, and brings it up', wrong: 'It misses, and somebody has to fish' },
		{ id: 'rods', name: 'Rods', does: 'The pipe that turns the bit, and carries water to it', wrong: 'They stick, bend, or break' },
		{ id: 'casing', name: 'Casing', does: 'Wider pipe set into solid rock, to hold back loose ground', wrong: 'Gravel falls in, and grips the rods' },
		{ id: 'pump', name: 'Pump', does: 'Pushes water down, to cool the bit and wash the cuttings up', wrong: 'With no water, a bit burns in minutes' },
	];
	const CYCLE = [
		{ id: 'cut', name: 'Drill', does: 'The rods turn, and core slides up into the still inner tube. A run’s usually 3 m' },
		{ id: 'break', name: 'Break', does: 'They stop and pull up a little. The lifter grips, and the core snaps' },
		{ id: 'fetch', name: 'Fetch', does: 'The overshot goes down on a cable, latches on, and brings the tube up inside the rods' },
		{ id: 'empty', name: 'Empty', does: 'The helper lays the core in the box, in order, and puts in a block with the depth' },
		{ id: 'send', name: 'Send', does: 'An empty tube goes down and latches, and they’re drilling again' },
	];
	const CREW = [['Driller', 'runs the rig, and is the boss of the drill site'], ['Helper', 'handles rods and tubes, and boxes the core'], ['Foreman', 'looks after both shifts, supplies and trouble'], ['Geotech, or core tech', 'fetches, lays out, measures, photographs and cuts'], ['Geologist', 'logs it, picks samples, and decides when to stop']];
	const RETURNS = [
		{ id: 'grey', name: 'Grey and steady', means: 'All’s well. It’s the rock you’re in, ground up', act: 'Carry on' },
		{ id: 'red', name: 'It turns red or brown', means: 'Rust or clay: a fault, or weathered rock', act: 'Expect poor recovery. Ask for shorter runs' },
		{ id: 'black', name: 'It turns black', means: 'Graphite, or lots of sulphide', act: 'Look closely at the next tube' },
		{ id: 'none', name: 'Nothing comes back', means: 'The water’s going into a crack or a cave', act: 'Write the depth down. It’s a real structure' },
		{ id: 'more', name: 'More comes back than goes in', means: 'The hole’s making water. The ground has pressure', act: 'Tell the foreman now. It’ll have to be sealed, and reported' },
	];
	// natural: was the break there before the drill came?
	const BREAKS = [
		{ id: 'fresh', name: 'Clean and bright, straight across', natural: false, why: 'Nothing’s grown on it. The core was snapped by the drill or the box' },
		{ id: 'rust', name: 'Rusty or stained', natural: true, why: 'Water’s been through it for a long time' },
		{ id: 'coat', name: 'Coated with chlorite, clay or calcite', natural: true, why: 'Minerals only grow on an open crack' },
		{ id: 'slick', name: 'Polished, with grooves', natural: true, why: 'It slid. It’s a small fault' },
		{ id: 'spin', name: 'Rounded ends, that fit like a ball in a cup', natural: false, why: 'The pieces spun on each other in the tube. Some core’s been ground away' },
		{ id: 'match', name: 'The two sides fit perfectly, and are fresh', natural: false, why: 'It broke when it was handled. Fit it back, and count it as one piece' },
		{ id: 'disc', name: 'Thin, even discs, like a roll of coins', natural: false, why: 'The rock was squeezed so hard that it popped apart. It’s stress: write it down' },
	];
	// ISRM field grades, in MPa
	const STRENGTH = [
		{ id: 'R1', name: 'R1, very weak', test: 'Crumbles under the point of a hammer. A knife peels it', from: 1, to: 5 },
		{ id: 'R2', name: 'R2, weak', test: 'A knife peels it, with effort. The hammer’s point leaves a dent', from: 5, to: 25 },
		{ id: 'R3', name: 'R3, medium', test: 'A knife won’t scrape it. One firm blow breaks it', from: 25, to: 50 },
		{ id: 'R4', name: 'R4, strong', test: 'It takes more than one blow', from: 50, to: 100 },
		{ id: 'R5', name: 'R5, very strong', test: 'It takes many blows', from: 100, to: 250 },
		{ id: 'R6', name: 'R6, extremely strong', test: 'The hammer only chips it, and rings', from: 250, to: 400 },
	];
	const ALTERED = [
		{ id: 'silica', name: 'Silica', looks: 'Hard, glassy, pale or grey. You can’t scratch it, and textures fade', means: 'Hot, silica-rich fluid, often close to the plumbing', fools: 'Fine-grained rock that was always hard, such as rhyolite or chert' },
		{ id: 'sericite', name: 'Sericite', looks: 'Pale, silky and soft, with a greenish or cream shine', means: 'Acid fluid with potassium. Common beside gold and copper', fools: 'Bleached rock, or talc' },
		{ id: 'chlorite', name: 'Chlorite', looks: 'Dark green and soft. Scratches pale green', means: 'Iron and magnesium. Under some massive sulphides, a dark pipe of it', fools: 'Ordinary green basalt that was only buried and heated' },
		{ id: 'carbonate', name: 'Carbonate', looks: 'Cream to brown, and fizzes, or fizzes as powder. Weathers rusty if it has iron', means: 'Fluid with carbon dioxide. A good sign around many gold veins', fools: 'Late calcite veins, which are everywhere' },
		{ id: 'potassic', name: 'Potassic', looks: 'Pink feldspar, or brown shreddy biotite', means: 'The hot middle of a porphyry', fools: 'Pink feldspar that belongs to the granite' },
		{ id: 'clay', name: 'Clay', looks: 'Soft, pale, and swells or falls apart when wet', means: 'Cooler, acid fluid. Around Athabasca uranium, it’s the big clue', fools: 'Weathering, near the surface' },
		{ id: 'hematite', name: 'Hematite', looks: 'Red to purple. Scratches red-brown', means: 'Oxygen-rich fluid, or old weathering', fools: 'Rust from last week, on core left in the rain' },
	];
	// metal is percent by weight in the mineral. heavy is its density
	const MINERALS = [
		{ id: 'cpy', name: 'Chalcopyrite', of: 'copper', metal: 34.6, heavy: 4.2, looks: 'Deep brassy yellow, soft enough for a knife' },
		{ id: 'bn', name: 'Bornite', of: 'copper', metal: 63.3, heavy: 5.1, looks: 'Bronze when fresh, and purple-blue soon after' },
		{ id: 'cc', name: 'Chalcocite', of: 'copper', metal: 79.8, heavy: 5.6, looks: 'Sooty grey, and soft' },
		{ id: 'sph', name: 'Sphalerite', of: 'zinc', metal: 64, heavy: 4, looks: 'Yellow to black, resin shine, pale streak that smells of rotten eggs' },
		{ id: 'gn', name: 'Galena', of: 'lead', metal: 86.6, heavy: 7.5, looks: 'Lead grey cubes, and very heavy' },
		{ id: 'mo', name: 'Molybdenite', of: 'molybdenum', metal: 59.9, heavy: 4.7, looks: 'Blue-grey, greasy flakes that mark your fingers' },
		{ id: 'pn', name: 'Pentlandite', of: 'nickel', metal: 34, heavy: 4.8, looks: 'Bronze, lighter than the pyrrhotite it hides in. Not magnetic' },
	];
	const CHECKS = [
		{ id: 'standard', name: 'Standard', is: 'A packet of powder with a known grade', finds: 'a lab that reads high or low' },
		{ id: 'blank', name: 'Blank', is: 'Rock with none of your metal, in lumps so that it gets crushed too', finds: 'dirt carried over from the sample before' },
		{ id: 'half', name: 'Core duplicate', is: 'The other half, or two quarters', finds: 'how lumpy the metal is in the rock' },
		{ id: 'coarse', name: 'Coarse duplicate', is: 'A second split after crushing', finds: 'if the lab’s crushing is fine enough' },
		{ id: 'pulp', name: 'Pulp duplicate', is: 'A second scoop of the final powder', finds: 'how well the measuring repeats' },
		{ id: 'other', name: 'Second lab', is: 'The same powder, sent somewhere else', finds: 'an error that your own lab makes every time' },
	];
	const HAZARDS = [
		{ id: 'saw', name: 'The core saw', harm: 'Cuts, kickback, and dust that scars lungs', do: 'Cut wet, always. Guard on, no gloves near the blade, and eye and ear protection. Fresh air' },
		{ id: 'dust', name: 'Silica dust', harm: 'Silicosis and lung cancer. It’s slow, and there’s no cure', do: 'Keep it wet, and never sweep or blow it dry. Wear a fitted respirator if you can’t control it' },
		{ id: 'lift', name: 'Lifting boxes', harm: 'Backs. A full box can weigh over 25 kg', do: 'Two people, or carry it close. Racks at waist height' },
		{ id: 'hot', name: 'Radioactive core', harm: 'Gamma from outside, and dust and radon inside you', do: 'Less time, more distance, and good airflow. No food in there, and wash your hands' },
		{ id: 'rig', name: 'Visiting the rig', harm: 'Turning rods, cables, falling pipe', do: 'Stop where they can see you, and wait to be waved in. No loose clothes. The driller’s the boss' },
		{ id: 'fibre', name: 'Fibrous minerals', harm: 'Asbestos, in some altered ultramafic rocks', do: 'If it’s fibrous, wet it, bag it, and get advice before you cut it' },
	];
	const DONE = [
		{ id: 'blocks', ask: 'Do the depth blocks add up, with no jumps?', no: 'Every sample’s depth rests on them. Sort it out with the driller while they remember.', weight: 3 },
		{ id: 'rec', ask: 'Is recovery measured for every run?', no: 'Without it, nobody can tell a poor assay from missing core.', weight: 3 },
		{ id: 'photo', ask: 'Is it photographed, wet and dry, before cutting?', no: 'Once it’s cut, the whole core’s gone for good.', weight: 3 },
		{ id: 'cover', ask: 'Does the log run from top to bottom, with no gaps or overlaps?', no: 'A gap in a database gets filled with whatever the software likes.', weight: 2 },
		{ id: 'see', ask: 'Did you write what you see before what you think?', no: 'Your ideas will change. What’s in the box won’t.', weight: 2 },
		{ id: 'angle', ask: 'Are the main contacts and veins measured?', no: 'Someone has to join this hole to the next one. Angles tell them how.', weight: 2 },
		{ id: 'cont', ask: 'Do samples stop at contacts?', no: 'Vein and wall in one bag gives you neither.', weight: 2 },
		{ id: 'past', ask: 'Did you sample past the ore, on both sides?', no: 'Then nobody knows where it ends.', weight: 2 },
		{ id: 'qc', ask: 'Are standards, blanks and duplicates in?', no: 'Then you’re taking the lab’s word for it.', weight: 3 },
		{ id: 'dens', ask: 'Is density measured, in ore and in waste?', no: 'Half of every tonne in a resource comes from this.', weight: 2 },
		{ id: 'tags', ask: 'Are boxes tagged in metal, and stacked where you can find them?', no: 'Marker fades in two summers.', weight: 1 },
	];
	const TERMS = [
		['run', 'Run', 'The drill', 'What’s drilled between one trip for the tube and the next', 'Usually 3 m, and shorter in bad ground.'],
		['wireline', 'Wireline', 'The drill', 'Pulling the core up on a cable, inside the rods', 'Before it, all the rods had to come out for every run.'],
		['matrix', 'Matrix', 'The drill', 'The metal that holds a bit’s diamonds', 'Hard rock needs a soft one, so that it wears and shows new diamonds.'],
		['trip', 'Tripping rods', 'The drill', 'Pulling all the rods out, and putting them back', 'For a new bit. It can take hours in a deep hole.'],
		['return', 'Return', 'The drill', 'The water and mud that come back up around the rods', 'Its colour tells you about the rock before the core does.'],
		['lost', 'Lost circulation', 'The drill', 'When the water goes into the rock and not back up', 'There’s an open crack or hole down there.'],
		['reduce', 'Reducing', 'The drill', 'Going to a smaller size, and leaving the bigger rods in as casing', 'HQ to NQ, most often.'],
		['cave', 'Cave', 'The drill', 'Loose rock that’s fallen into the hole', 'It turns up at the top of a run. It isn’t core.'],
		['tour', 'Tour', 'The drill', 'A 12-hour shift. Said “tower”', 'Ask for a handover sheet at each change.'],
		['block', 'Depth block', 'Handling', 'A marker in the box that gives the depth at the end of a run', 'If two of them disagree with the core between, find out why.'],
		['recovery', 'Core recovery', 'Handling', 'The core you got, as a share of what was drilled', 'Over 100% means some was left behind by the run before.'],
		['rqd', 'RQD', 'Handling', 'The share of a run in sound pieces of 10 cm or more', 'Rock quality designation. Count only the breaks that nature made.'],
		['fracture', 'Fracture frequency', 'Handling', 'How many natural breaks there are in each metre', 'It still tells you something when RQD’s stuck at 0 or 100.'],
		['ground', 'Ground core', 'Handling', 'Core worn away by pieces spinning on each other', 'Look for rounded ends. Some’s missing.'],
		['orient', 'Orientation line', 'Handling', 'A line along the core that was the bottom of the hole', 'It lets you measure real strikes and dips.'],
		['cutline', 'Cut line', 'Handling', 'The line that the saw follows', 'Draw it across the veins, so that each half gets the same.'],
		['litho', 'Lithology', 'Describing', 'What kind of rock it is', 'Name it by what you can see. Save the clever name for later.'],
		['contact', 'Contact', 'Describing', 'Where one rock meets another', 'Sharp, faded, broken or chilled? And at what angle?'],
		['chill', 'Chilled margin', 'Describing', 'A finer-grained edge, where hot rock met cold', 'The chilled one’s younger.'],
		['alter', 'Alteration', 'Describing', 'Minerals changed by hot fluid', 'Log what, how strong, and how it’s spread.'],
		['pervasive', 'Pervasive', 'Describing', 'All through the rock', 'Not only beside veins, or in spots.'],
		['halo', 'Selvage', 'Describing', 'A changed rim along a vein', 'Also called a halo. How wide it is matters.'],
		['dissem', 'Disseminated', 'Describing', 'Scattered through as specks', 'Not in veins, and not massive.'],
		['massive', 'Massive sulphide', 'Describing', 'Over about 60% sulphide', 'Semi-massive is less than that, down to about 20%.'],
		['gouge', 'Gouge', 'Describing', 'Rock ground to clay in a fault', 'It washes away easily. Look for it where core’s missing.'],
		['breccia', 'Breccia', 'Describing', 'Broken pieces in something finer', 'Say what the pieces are, their shape, and what’s between them.'],
		['legend', 'Rock codes', 'Describing', 'Short names for rocks that everyone on the project uses', 'Keep a rack of real examples beside them.'],
		['quick', 'Quick log', 'Describing', 'A one-page summary written the day the core comes in', 'It’s what the next hole gets planned from.'],
		['split', 'Half core', 'Sampling', 'One side goes to the lab, and the other stays in the box', 'Always send the same side.'],
		['tag', 'Sample tag', 'Sampling', 'A numbered ticket: one part in the bag, and one in the box', 'Never write the hole or depth on what the lab sees.'],
		['chain', 'Chain of custody', 'Sampling', 'A record of who had the samples, from box to lab', 'Seal the bags. It’s how you show that nobody added anything.'],
		['crm', 'Certified standard', 'Sampling', 'Powder with a grade that many labs agreed on', 'Pick some near your cut-off, and some near your best.'],
		['blank', 'Blank', 'Sampling', 'Material with none of the metal in it', 'Put one right after the richest sample.'],
		['suscept', 'Magnetic susceptibility', 'Sampling', 'How strongly a rock’s drawn to a magnet, by a small meter', 'Quick, cheap, and it ties the core to the magnetic map.'],
		['xrf', 'Handheld XRF', 'Sampling', 'A gun that reads the elements on a tiny spot', 'Good for clues. It isn’t an assay, and shouldn’t be reported as one.'],
		['scint', 'Scintillometer', 'Sampling', 'A meter that counts gamma rays', 'For finding and marking radioactive core. Counts aren’t grades.'],
		['wax', 'Wax method', 'Sampling', 'Sealing a piece of core before weighing it in water', 'So that water can’t hide in the holes.'],
		['rmr', 'RMR', 'Rock mass', 'A score out of 100 for how good the ground is', 'Strength, RQD, spacing, the state of the cracks, and water.'],
		['q', 'Q', 'Rock mass', 'Another score, from RQD, crack sets, roughness and coatings', 'It runs from 0.001 to 1,000, so ten times is one step.'],
		['joint', 'Joint', 'Rock mass', 'A natural crack that hasn’t slid', 'If it’s slid, it’s a fault.'],
		['set', 'Joint set', 'Rock mass', 'Cracks that all run the same way', 'Three sets make blocks, and blocks fall out.'],
		['ucs', 'UCS', 'Rock mass', 'How hard you have to squeeze rock before it breaks, in MPa', 'A hammer gives you a fair guess.'],
		['point', 'Point load test', 'Rock mass', 'Squeezing core between two points until it breaks', 'A cheap way to check your hammer.'],
	].map(([id, name, group, means, note]) => ({ id, name, group, means, note }));
	return { CHECKED, SILICA, PUBLIC, NEAR, PARTS, CYCLE, CREW, RETURNS, BREAKS, STRENGTH, ALTERED, MINERALS, CHECKS, HAZARDS, DONE, TERMS, find: (list, id) => list.find(one => one.id === id) };
})();
