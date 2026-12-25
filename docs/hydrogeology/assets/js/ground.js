// What's looked up: what each kind of ground does with water, Saskatchewan's aquifers and rules, what's in water, and the
// words. Numbers are from the sources in about/hydrogeology.md. Nothing here touches the page.
const Ground = (function () {
	const CHECKED = 'December 2026', HOME = 5000, EACH = 350;   // m³ a year without a licence, and litres a person a day
	// k is how fast it lets water through, in m/s, lowest to highest. pores and gives are percents. rock is its symbol in rocks.js
	const MATERIALS = [
		{ id: 'gravel', name: 'Gravel', rock: 'gravel', k: [3e-4, 3e-2], pores: [25, 40], gives: 23, job: 'aquifer', note: 'The best there is. It gives water fast, and lets dirt through just as fast' },
		{ id: 'sand', name: 'Coarse sand', rock: 'sand', k: [9e-7, 6e-3], pores: [25, 50], gives: 27, job: 'aquifer', note: 'What every driller hopes for' },
		{ id: 'fine', name: 'Fine sand', rock: 'sand', k: [2e-7, 2e-4], pores: [25, 50], gives: 21, job: 'aquifer', note: 'Good water, but it can plug a screen or fill the well' },
		{ id: 'silt', name: 'Silt', rock: 'silt', k: [1e-9, 2e-5], pores: [35, 50], gives: 8, job: 'between', note: 'Holds lots, and lets go slowly' },
		{ id: 'till', name: 'Till', rock: 'till', k: [1e-12, 2e-6], pores: [10, 30], gives: 6, job: 'aquitard', note: 'Tight below. Near the top, where it’s brown and cracked, it leaks' },
		{ id: 'clay', name: 'Clay', rock: 'mud', k: [1e-11, 4.7e-9], pores: [40, 70], gives: 2, job: 'aquitard', note: 'Full of water, and won’t give you any' },
		{ id: 'sandstone', name: 'Sandstone', rock: 'sand', k: [3e-10, 6e-6], pores: [5, 30], gives: 21, job: 'aquifer', note: 'Depends on the cement and the cracks' },
		{ id: 'shale', name: 'Shale', rock: 'mud', k: [1e-13, 2e-9], pores: [1, 10], gives: 1, job: 'aquitard', note: 'Under most of the south. It’s the floor of the fresh water' },
		{ id: 'karst', name: 'Limestone with caves', rock: 'lime', k: [1e-6, 2e-2], pores: [5, 50], gives: 14, job: 'aquifer', note: 'Water can move kilometres in a day' },
		{ id: 'granite', name: 'Granite, cracked', rock: 'granite', k: [8e-9, 3e-4], pores: [1, 10], gives: 1, job: 'aquifer', note: 'All the water’s in the cracks. Hit one, or go dry' },
		{ id: 'solid', name: 'Granite, solid', rock: 'granite', k: [3e-14, 2e-10], pores: [0, 5], gives: 0, job: 'aquitard', note: 'Next to nothing moves' },
	];
	const AQUIFERS = [
		{ id: 'surface', name: 'Sand and gravel at surface', from: 'Meltwater rivers and lakes, at the end of the ice age', like: 'Shallow, easy to dig, and often the freshest', risk: 'Nothing covers it. Whatever’s spilled goes straight in, and it drops in a drought' },
		{ id: 'between', name: 'Sand between tills', from: 'Meltwater, between one advance of the ice and the next', like: 'The most common kind in the south. Covered, so it’s safer. Regina’s are like this', risk: 'They pinch out. Your neighbour’s good well says little about yours' },
		{ id: 'valley', name: 'Buried valleys', from: 'Big rivers that ran before the ice, filled with sand and gravel, then covered', like: 'The Hatfield, Tyner and Estevan valleys. Deep, long and thick, and they can give a lot', risk: 'Often hard and salty, with iron. They fill back up slowly' },
		{ id: 'judith', name: 'Judith River sandstone', from: 'Sand from rivers and deltas beside the Cretaceous sea', like: 'A bedrock aquifer under much of the southwest and centre', risk: 'Fine sand, soft water, and lots of sodium' },
		{ id: 'young', name: 'Eastend, Frenchman and Ravenscrag', from: 'The last sand of the sea, and rivers after it left', like: 'Sandstone and coal under the southern hills', risk: 'Patchy, and some of it’s stained brown by coal' },
		{ id: 'deep', name: 'Mannville and deeper', from: 'Older sand and limestone', like: 'Huge, and mostly far too salty to drink. Industry uses it, and gets rid of brine in it', risk: 'If an old well links it to fresh water, the salt comes up' },
		{ id: 'shield', name: 'Cracks in the Shield', from: 'Old hard rock, broken by time', like: 'Cottages and mines in the north. Usually soft and fresh', risk: 'Thin soil on top. Some carries arsenic or uranium from the rock' },
	];
	// Drinking water. most is mg/L. kind is health, or looks and taste. federal is Health Canada's, where it's different
	const LIMITS = [
		{ id: 'no3', name: 'Nitrate', most: 45, kind: 'health', say: 'Babies under six months can’t carry oxygen properly. Boiling makes it stronger', from: 'manure, fertilizer and septic fields', fix: 'reverse osmosis, or a better well' },
		{ id: 'as', name: 'Arsenic', most: 0.01, kind: 'health', say: 'Cancer, over years. You can’t taste it', from: 'the rock and sand itself', fix: 'reverse osmosis, or a filter made for it' },
		{ id: 'u', name: 'Uranium', most: 0.02, kind: 'health', say: 'Hard on kidneys', from: 'the rock and sand itself', fix: 'reverse osmosis' },
		{ id: 'mn', name: 'Manganese', most: 0.12, kind: 'health', say: 'It can affect babies’ brains. It stains black well before that', from: 'sand with no oxygen in it', fix: 'an oxidizing filter' },
		{ id: 'f', name: 'Fluoride', most: 1.5, kind: 'health', say: 'Marks on children’s teeth, then bones', from: 'minerals, mostly in soft, deep water', fix: 'reverse osmosis' },
		{ id: 'pb', name: 'Lead', most: 0.01, federal: 0.005, kind: 'health', say: 'Bad for children’s brains', from: 'old pipes and fittings, not the ground', fix: 'new pipes' },
		{ id: 'se', name: 'Selenium', most: 0.01, federal: 0.05, kind: 'health', say: 'Hair, nails and nerves', from: 'shale, and till made from it', fix: 'reverse osmosis' },
		{ id: 'so4', name: 'Sulphate', most: 500, kind: 'taste', say: 'Bitter, and it can send you to the bathroom', from: 'gypsum and pyrite in till', fix: 'reverse osmosis' },
		{ id: 'solids', name: 'Dissolved solids', most: 1500, federal: 500, kind: 'taste', say: 'Tastes salty or flat', from: 'everything it’s touched', fix: 'reverse osmosis' },
		{ id: 'hard', name: 'Hardness', most: 800, kind: 'taste', say: 'Scale in kettles, and soap that won’t lather', from: 'calcium and magnesium', fix: 'a softener' },
		{ id: 'na', name: 'Sodium', most: 300, federal: 200, kind: 'taste', say: 'Salty. Matters if you’ve been told to cut down on salt', from: 'clay, shale, and water softeners', fix: 'reverse osmosis' },
		{ id: 'cl', name: 'Chloride', most: 250, kind: 'taste', say: 'Salty, and it eats metal', from: 'deep brine, road salt and septic fields', fix: 'reverse osmosis' },
		{ id: 'fe', name: 'Iron', most: 0.3, federal: 0.1, kind: 'taste', say: 'Orange stains, and slime in the pipes', from: 'sand with no oxygen in it', fix: 'an iron filter' },
	];
	const WELLS = [
		{ id: 'bored', name: 'Bored', wide: 'about 90 cm across', deep: 'usually under 30 m', good: 'Works in tight ground: it stores water overnight, and fills between uses', bad: 'Shallow, hard to seal, and the first to get dirty or go dry' },
		{ id: 'drilled', name: 'Drilled', wide: '10 to 15 cm across', deep: 'to 300 m or more', good: 'Reaches deep, covered water, and can be sealed well', bad: 'Holds little, so the ground has to give water as fast as you use it' },
		{ id: 'point', name: 'Sand point', wide: 'about 5 cm across', deep: 'under 15 m', good: 'Cheap, and you can drive it in by hand', bad: 'Only in shallow, clean sand. Uncommon in Saskatchewan' },
	];
	const PIECES = [
		{ id: 'cap', name: 'Cap', does: 'Keeps out mice, bugs, rain and kids. A drilled one has a screened vent', fails: 'Mice fall in' },
		{ id: 'casing', name: 'Casing', does: 'Holds the hole open, and shuts out shallow water. It sticks up 0.6 to 0.9 m', fails: 'It rusts through, or was cut off in a pit' },
		{ id: 'grout', name: 'Grout', does: 'Fills the gap around the casing, so nothing runs down the outside', fails: 'Barnyard water slides down to your drinking water' },
		{ id: 'pack', name: 'Sand pack', does: 'Coarse, clean sand around the screen, to hold the fine stuff back', fails: 'Sand in the kettle' },
		{ id: 'screen', name: 'Screen', does: 'Lets water in, and keeps sand out. Its slots are picked to suit the sand', fails: 'It plugs with iron slime or scale, and the well slows down' },
		{ id: 'pump', name: 'Pump', does: 'Hangs in the water, well above the bottom', fails: 'It runs dry and burns out' },
	];
	const HARMS = [
		{ id: 'septic', name: 'Septic field', brings: 'Germs, nitrate and chloride', how: 'It’s meant to soak in. In sand, it’s too fast to be cleaned', keep: 'at least 90 m, and up to 200 on a slope' },
		{ id: 'barn', name: 'Manure and corrals', brings: 'Germs and nitrate', how: 'Rain runs through it, then down a badly sealed well', keep: 'downhill, with big animals at least 10 m from the well' },
		{ id: 'fuel', name: 'Fuel tank', brings: 'Benzene, and a smell', how: 'It leaks for years. The fuel floats on the water table, and the benzene dissolves', keep: 'at least 100 m' },
		{ id: 'solvent', name: 'Dry cleaner or shop', brings: 'Chlorinated solvents', how: 'Heavier than water, so they sink right through the aquifer, and lie on the bottom', keep: 'It’s been found kilometres away' },
		{ id: 'brine', name: 'Brine', brings: 'Salt', how: 'From a broken pipeline, an old pit, or a tailings pile. Bacteria don’t eat it', keep: 'It moves as fast as water, and it stays' },
		{ id: 'old', name: 'Old, open well', brings: 'Whatever’s on top', how: 'A straight pipe from the yard to the aquifer', keep: 'Fill and seal every one of them' },
		{ id: 'mine', name: 'Mine waste', brings: 'Acid, metals and sulphate', how: 'Pyrite, air and water make acid, for as long as there’s pyrite left', keep: 'Cover it, or keep it under water' },
	];
	const FIXES = [
		{ id: 'dig', name: 'Dig it out', good: 'Fast and sure, if it’s small and shallow', bad: 'It gets very dear once it’s below the water table' },
		{ id: 'pump', name: 'Pump and treat', good: 'Stops it spreading', bad: 'It can take decades. The last bit clings to the clay' },
		{ id: 'air', name: 'Blow air through', good: 'Gets fuel vapours out of sand', bad: 'It doesn’t work in clay' },
		{ id: 'feed', name: 'Feed the bacteria', good: 'They really do eat fuel, given oxygen', bad: 'Slow in the cold, and no help with salt or metals' },
		{ id: 'wall', name: 'A wall that cleans', good: 'Water flows through iron filings, and solvents break down', bad: 'You have to know exactly where it flows' },
		{ id: 'wait', name: 'Watch and wait', good: 'Honest and cheap, if it’s shrinking and nobody’s near', bad: 'You have to prove it, with years of samples' },
	];
	// Four waters, in mg/L. They're made up, and typical of their kind
	const WATERS = [
		{ id: 'young', name: 'Fresh from the rain', where: 'A shallow sand, near where the rain goes in', ions: { ca: 80, mg: 25, na: 12, k: 3, hco3: 360, so4: 35, cl: 8 }, note: 'It’s only had time to pick up calcite. Good water' },
		{ id: 'till', name: 'Through till', where: 'A sand between tills', ions: { ca: 240, mg: 130, na: 160, k: 9, hco3: 520, so4: 1020, cl: 30 }, note: 'Pyrite rusted and gypsum dissolved in the till above. Hard, and full of sulphate' },
		{ id: 'judith', name: 'Long in sandstone', where: 'A deep sandstone under shale', ions: { ca: 8, mg: 3, na: 420, k: 3, hco3: 800, so4: 150, cl: 90 }, note: 'Clay took its calcium, and gave back sodium. Soft as a softener’s, and bad for gardens' },
		{ id: 'brine', name: 'Deep and old', where: 'Far down, under the shale', ions: { ca: 1200, mg: 400, na: 14000, k: 200, hco3: 300, so4: 2500, cl: 22500 }, note: 'Saltier than the sea is, or close to it. It hardly moves' },
	];
	const CHECKS = [
		{ id: 'cap', ask: 'Is the cap tight, and the casing at least 60 cm above the ground?', no: 'Fix it first. It’s cheap, and it’s how mice and runoff get in.', weight: 3 },
		{ id: 'slope', ask: 'Does the ground slope away from it, all around?', no: 'Build it up with clay. Puddles at a well end up in it.', weight: 3 },
		{ id: 'septic', ask: 'Is the septic field at least 90 m away, and the tank at least 9?', no: 'Test for bacteria and nitrate more often. When one of them needs replacing, move it.', weight: 3 },
		{ id: 'fuel', ask: 'Are fuel, chemicals and manure at least 100 m away?', no: 'Move them. It’s the easiest fix on this list.', weight: 3 },
		{ id: 'germs', ask: 'Has it been tested for bacteria and nitrate in the last six months?', no: 'Do it, and again after spring melt or a flood. If there’s a baby in the house, do it now.', weight: 3 },
		{ id: 'metals', ask: 'Has it ever been tested for arsenic, uranium and manganese?', no: 'You can’t see, taste or smell them. Get a full test, then again every 5 to 10 years.', weight: 3 },
		{ id: 'report', ask: 'Do you have the driller’s report?', no: 'Look it up by land location in the Water Security Agency’s well database. It’s free.', weight: 1 },
		{ id: 'level', ask: 'Do you know its usual water level?', no: 'Measure it twice a year. A slow drop is a warning you can use.', weight: 1 },
		{ id: 'pit', ask: 'Is it out of any pit or basement?', no: 'Get a contractor to extend the casing. And never climb into a well pit: bad air has killed people in them.', weight: 3 },
		{ id: 'old', ask: 'Are the old, unused wells filled and sealed?', no: 'Each one’s a pipe into your water, and something a child can fall into.', weight: 3 },
	];
	const TERMS = [
		['aquifer', 'Aquifer', 'Ground that gives useful amounts of water to a well', 'Useful is the point. A farm’s aquifer may be no use to a town.', 'Where it is'],
		['aquitard', 'Aquitard', 'Ground that slows water down so much that a well in it’s no good', 'It still leaks, slowly, over a big area.', 'Where it is'],
		['table', 'Water table', 'The level below which every gap in the ground is full', 'It’s where water stands in a shallow, open hole.', 'Where it is'],
		['vadose', 'Unsaturated zone', 'The ground above the water table, with air and water in its gaps', 'It’s also called the vadose zone. Much of the cleaning happens here.', 'Where it is'],
		['unconfined', 'Unconfined', 'An aquifer with a water table, and nothing tight on top', 'Pump it, and you’re draining the sand.', 'Where it is'],
		['confined', 'Confined', 'An aquifer under a tight layer, with its water under pressure', 'Water rises in a well above the top of the aquifer.', 'Where it is'],
		['artesian', 'Flowing well', 'A well where pressure pushes water out at the surface', 'Artesian means confined. Not every artesian well flows.', 'Where it is'],
		['perched', 'Perched water', 'A small pool held up on a clay layer, above the real water table', 'It fools people into thinking they’ve hit water. It soon runs out.', 'Where it is'],
		['fringe', 'Capillary fringe', 'Wet ground just above the water table, held up like water in a paper towel', 'A few cm in sand, and metres in clay.', 'Where it is'],
		['porosity', 'Porosity', 'How much of the ground is gaps', 'Clay has more than sand.', 'What it does'],
		['conductivity', 'Hydraulic conductivity', 'How easily ground lets water through, called K', 'It ranges over more than ten powers of ten.', 'What it does'],
		['transmissivity', 'Transmissivity', 'K times how thick the aquifer is, called T', 'It’s what a pumping test measures.', 'What it does'],
		['yield', 'Specific yield', 'How much water drains out of sand when the water table drops', 'About 20 to 27% in clean sand.', 'What it does'],
		['retention', 'Specific retention', 'The water that clings to the grains, and won’t drain', 'In clay, it’s nearly all of it.', 'What it does'],
		['storativity', 'Storativity', 'How much water comes out of a square metre of aquifer for each metre the level drops, called S', 'Tiny if it’s confined: 0.00005 to 0.005.', 'What it does'],
		['head', 'Head', 'How high water stands in a pipe, measured from sea level', 'It’s height plus pressure. Water moves from high head to low.', 'How it moves'],
		['gradient', 'Gradient', 'How much head is lost over each metre of distance', '0.001 to 0.01 is common.', 'How it moves'],
		['darcy', 'Darcy’s law', 'Flow is K times gradient times area', 'Henry Darcy worked it out with pipes of sand in Dijon, in 1856.', 'How it moves'],
		['recharge', 'Recharge', 'Water that soaks down to the water table', 'On the Prairies, often just millimetres to a few centimetres a year.', 'How it moves'],
		['discharge', 'Discharge', 'Where groundwater comes back out: springs, streams, sloughs and wells', 'White, salty ground is often a sign.', 'How it moves'],
		['baseflow', 'Baseflow', 'The part of a stream that’s fed from the ground', 'It’s why creeks still run in a dry August.', 'How it moves'],
		['surfaceMap', 'Potentiometric surface', 'A map of how high water would stand in wells in one aquifer', 'Don’t mix wells from two aquifers on it.', 'How it moves'],
		['anisotropy', 'Anisotropy', 'Letting water through more easily one way than another', 'Beds usually carry it along ten times better than across.', 'How it moves'],
		['static', 'Static level', 'Where the water stands when nobody’s pumping', 'Measure it before every test.', 'Wells'],
		['drawdown', 'Drawdown', 'How far the water drops when you pump', 'More at the well, and less farther out.', 'Wells'],
		['cone', 'Cone of depression', 'The dip in the water around a pumping well', 'Two cones that meet add together.', 'Wells'],
		['specific', 'Specific capacity', 'How much a well gives for each metre of drawdown', 'If it falls over the years, the screen’s plugging.', 'Wells'],
		['development', 'Development', 'Surging and pumping a new well until it runs clear', 'It washes out mud and fine sand. Skip it, and the well’s poor forever.', 'Wells'],
		['piezometer', 'Piezometer', 'A thin pipe with a short screen, for measuring head at one depth', 'Two at different depths tell you if water’s going up or down.', 'Wells'],
		['slug', 'Slug test', 'Changing the level in one well all at once, and timing how it comes back', 'Quick and cheap. It only tests a metre or so around the well.', 'Wells'],
		['boundary', 'Boundary', 'Where an aquifer ends, or meets a lake', 'A test finds it as a bend in the line.', 'Wells'],
		['interference', 'Interference', 'When one well’s pumping lowers the water in another', 'It’s what most water fights are about.', 'Wells'],
		['solids', 'Total dissolved solids', 'Everything dissolved in the water, added up', 'Over 1,500 mg/L tastes bad to most people.', 'What’s in it'],
		['conductance', 'Conductivity of water', 'How well water carries electricity, which tells you how salty it is', 'In μS/cm, it’s a bit more than its dissolved solids in mg/L.', 'What’s in it'],
		['hardness', 'Hardness', 'Calcium and magnesium, written as if it were all calcite', 'A softener swaps them for sodium.', 'What’s in it'],
		['redox', 'Redox', 'Whether there’s oxygen in the water, or something else doing its job', 'With no oxygen, iron and manganese dissolve, and you may smell rotten eggs.', 'What’s in it'],
		['balance', 'Charge balance', 'A check that the pluses and minuses in a water test match', 'Within 5% is good.', 'What’s in it'],
		['sar', 'Sodium adsorption ratio', 'How much sodium there is next to calcium and magnesium', 'High sodium water ruins clay soil, so check before you irrigate.', 'What’s in it'],
		['plume', 'Plume', 'Contaminated water, spreading away from its source', 'It’s usually long and thin, like smoke.', 'When it’s dirty'],
		['advection', 'Advection', 'Being carried along by the moving water', 'It sets how far a plume gets.', 'When it’s dirty'],
		['dispersion', 'Dispersion', 'Spreading out, as some water takes faster paths than the rest', 'The front edge arrives early, and weak.', 'When it’s dirty'],
		['retardation', 'Retardation', 'Being slowed because it sticks to grains', 'Salt has none. Lead has lots.', 'When it’s dirty'],
		['floats', 'Light liquid (LNAPL)', 'A liquid that floats on water, such as gasoline', 'Look for it at the water table.', 'When it’s dirty'],
		['sinks', 'Dense liquid (DNAPL)', 'A liquid that sinks through water, such as dry-cleaning fluid', 'Look for it on top of the clay below.', 'When it’s dirty'],
		['captureZone', 'Capture zone', 'All the ground whose water ends up in one well', 'It reaches uphill, not in a circle.', 'When it’s dirty'],
		['model', 'Conceptual model', 'Your best picture of the layers, the water, and where it comes from and goes', 'Draw it on one page before you run any software.', 'When it’s dirty'],
	].map(([id, name, means, note, group]) => ({ id, name, means, note, group }));
	const find = (list, id) => list.find(one => one.id === id);
	return { CHECKED, HOME, EACH, MATERIALS, AQUIFERS, LIMITS, WATERS, WELLS, PIECES, HARMS, FIXES, CHECKS, TERMS, find };
})();
