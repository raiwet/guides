// What a well-site geologist looks up. Nothing here touches the page. Rules are Saskatchewan's, as of CHECKED.
// about/well-site.md says what to look up again.
//   CREW       { id, name, does, tell }          tell is what you'd talk to them about
//   TERMS      { id, name, group, means, note }
//   CHIPS      { id, name, kind, look, test, acid, care }    rocks as they look in cuttings. kind is how it's drawn (rocks.js)
//   JUNK       { id, name, look, from }          what's in the tray and isn't from the bit
//   PARTS      the choices for writing up a sample: part → [[shorthand, words]]
//   SHORT      shorthand → words, made from PARTS and a few more
//   OILS       the colour of oil’s fluorescence, by its gravity
//   MARKERS    { id, name, kind, signs, note }   what tells you where you are, from the top down
//   RULES      Saskatchewan's
const Wellsite = (function () {
	const CHECKED = 'December 2026';
	const CREW = [
		['supervisor', 'Well-site supervisor', 'Runs the job for the oil company. Also called the drilling consultant, or company man', 'Everything that could cost time or money, and anything about safety. They make the call on site'],
		['manager', 'Rig manager', 'Runs the rig and its crews for the drilling contractor. Also called the toolpush, or push', 'Where to park, plug in and set up, and the rig’s own rules'],
		['driller', 'Driller', 'At the controls. Watches weight, speed, pressure and mud', 'Tops coming up, rates to hold, and when to stop. And odd things you see, right away'],
		['derrickhand', 'Derrickhand', 'Works up in the derrick on trips, and looks after the mud and pumps', 'Mud weight, pump strokes and anything added to the mud'],
		['motorhand', 'Motorhand', 'Looks after the engines and the rig’s equipment', 'Power and heat for your shack'],
		['floorhand', 'Floorhand', 'Handles pipe on the floor. Also called a roughneck', 'Often the one who catches your samples. Be good to them'],
		['directional', 'Directional driller', 'Steers the bit to where you’ve asked', 'Targets, in depth and angle, and how much room you have. Many times a day'],
		['mwd', 'MWD hand', 'Runs the tools behind the bit that send up direction and gamma ray', 'The gamma log, surveys, and how far the sensors are behind the bit'],
		['mud', 'Mud man', 'Plans the mud, and visits to test it', 'What’s in it, and what that does to your samples and gas'],
		['office', 'Office geologist', 'Planned the well, and owns the target', 'Tops, shows and anything that isn’t going to plan. Early, and in plain words'],
	].map(([id, name, does, tell]) => ({ id, name, does, tell }));
	const TERMS = [
		['Kelly bushing', 'Depth', 'A fitting on the rig floor that depths are measured from', 'KB for short. Its height above sea level is on every log. Different rigs, different KB.'],
		['Ground level', 'Depth', 'The height of the ground above sea level', 'Usually about 4 to 6 m below the KB. Mix them up, and every top is off by that much.'],
		['Measured depth', 'Depth', 'How long the hole is, along its path', 'MD. It’s the length of pipe in the hole.'],
		['True vertical depth', 'Depth', 'How far straight down a point is', 'TVD. In a straight hole it’s the same as measured depth.'],
		['Subsea depth', 'Depth', 'Depth compared with sea level: KB height − true vertical depth', 'The only fair way to compare wells. It’s negative below sea level.'],
		['Structurally high', 'Depth', 'A top that’s nearer to the surface than expected, measured from sea level', 'Oil and gas float, so high is usually good.'],
		['Prognosis', 'Depth', 'The list of tops you’re expecting, and how deep', 'Made before drilling, from nearby wells. Prog for short.'],
		['Offset well', 'Depth', 'A well nearby that’s been drilled already', 'Its logs are your map.'],
		['Kickoff point', 'Horizontal wells', 'Where a hole starts to turn away from vertical', 'KOP.'],
		['Build section', 'Horizontal wells', 'The curve, where the hole turns from vertical to flat', 'Measured in degrees for each 30 m.'],
		['Landing', 'Horizontal wells', 'Reaching the target layer at the right angle', 'The most careful day of a horizontal well.'],
		['Intermediate casing point', 'Horizontal wells', 'Where casing is set at the end of the curve', 'ICP. Many wells now go without one, and drill straight on.'],
		['Lateral', 'Horizontal wells', 'The long, flat part of the hole, in the target', 'Also called the leg, or the horizontal.'],
		['Inclination', 'Horizontal wells', 'The angle of the hole from vertical', '0° is straight down, 90° is flat, and over 90° is climbing.'],
		['Azimuth', 'Horizontal wells', 'The compass direction the hole points', 'Clockwise from north. East is 90°.'],
		['Dogleg severity', 'Horizontal wells', 'How sharply the hole bends', 'In degrees for each 30 m. Too much, and pipe gets stuck.'],
		['Apparent dip', 'Horizontal wells', 'How steeply beds slope along the well’s direction', 'Less than the true dip, unless you’re drilling straight down the slope.'],
		['Sliding', 'Horizontal wells', 'Drilling with only the motor turning, to steer', 'Slower than rotating. It isn’t a change of rock.'],
		['Whipstock', 'Horizontal wells', 'A wedge set in the hole to push the bit off to one side', 'For starting a new leg, or getting around junk.'],
		['Lag', 'Samples', 'How long cuttings take to come up from the bit', 'In minutes, or better, in pump strokes.'],
		['Bottoms up', 'Samples', 'One whole trip of mud from the bit to the surface', '“Circulate bottoms up” means stop drilling, and pump until it’s all here.'],
		['Shale shaker', 'Samples', 'Vibrating screens that take cuttings out of the mud', 'Where samples are caught.'],
		['Cavings', 'Samples', 'Bits that fell in from higher up the hole', 'Often big, and splintery or blocky. Not from the bit’s depth.'],
		['Spot sample', 'Samples', 'An extra one, caught between the usual depths', 'For a drilling break, a show or a top.'],
		['Lost circulation material', 'Samples', 'Stuff put in the mud to plug leaks, such as sawdust, nut shells or fibre', 'LCM. It fills your tray, and some of it glows.'],
		['Strip log', 'Samples', 'The long picture of the well: rock, drilling rate, gas, shows and notes, by depth', 'Your main product. Kept up daily.'],
		['Rate of penetration', 'Drilling', 'How fast the hole gets deeper', 'ROP. In m/h, or in minutes for each metre, where small means fast.'],
		['Drilling break', 'Drilling', 'A sudden change in how fast it drills', 'Often a new rock. Fast can also mean holes, and a kick.'],
		['Connection', 'Drilling', 'Stopping to add more pipe', 'The pumps stop for a few minutes, so a little gas may seep in.'],
		['Trip', 'Drilling', 'Pulling all of the pipe out, or running it back in', 'For a new bit or tool. It takes hours.'],
		['Weight on bit', 'Drilling', 'How hard the bit’s being pushed', 'More weight drills faster, with no change of rock.'],
		['Annulus', 'Drilling', 'The gap between the pipe and the wall of the hole', 'Mud and cuttings come up through it.'],
		['Casing', 'Drilling', 'Steel pipe cemented into the hole', 'It keeps the walls up, and fresh water safe.'],
		['Drill-out', 'Drilling', 'Drilling through the cement and shoe at the bottom of the casing', 'Your next samples are full of cement.'],
		['Rig release', 'Drilling', 'When the rig’s finished with the well', 'Deadlines are counted from the end of drilling and from this. So is your trip home.'],
		['Invert mud', 'Mud and gas', 'Mud made mostly of oil, with some water in it', 'Good for the hole, hard on shows: it fluoresces and stains by itself.'],
		['Mud weight', 'Mud and gas', 'How heavy the mud is, in kg for each cubic metre', 'Water’s 1,000. It holds back what’s in the rock.'],
		['Background gas', 'Mud and gas', 'The gas that’s always there, from the rock being drilled', 'Know what it is, so that you’ll see a change.'],
		['Connection gas', 'Mud and gas', 'A short bump one lag after a connection', 'If the bumps grow, the mud may be too light. Say so.'],
		['Trip gas', 'Mud and gas', 'A bump one lag after a trip', 'Gas that seeped in while the pumps were off.'],
		['Gas show', 'Mud and gas', 'More gas than the background, from a new rock', 'Write how much above the background, and over what depths.'],
		['Kick', 'Mud and gas', 'Fluid from the rock getting into the hole', 'Out of control, it’s a blowout. Tell the driller about any sign at once.'],
		['Lost circulation', 'Mud and gas', 'Mud going into the rock, and not coming back', 'No returns means no samples.'],
		['Flow check', 'Mud and gas', 'Stopping the pumps to see if the well flows by itself', 'If it does, it’s kicking.'],
		['Blowout preventer', 'Mud and gas', 'Big valves under the floor that can shut the well in', 'BOP.'],
		['Core point', 'Testing', 'The depth where you stop drilling and start coring', 'Your call, and a dear one. Too late, and the top of the target’s gone.'],
		['Drill stem test', 'Testing', 'Letting a zone flow up the pipe for a while, to see what’s in it', 'DST. It gives fluid and pressure.'],
		['Total depth', 'Testing', 'The bottom of the well', 'TD. You often help to call it. Leave enough room for the logging tools.'],
		['Tour', 'Testing', 'A crew’s shift, usually 12 hours', 'Said like “tower”.'],
		['Bit projection', 'Depth', 'A guess at where the bit is, carried on from the last survey', 'The sensors are metres behind. The guess gets worse with distance.'],
		['Pipe tally', 'Depth', 'The list of every piece of pipe in the hole, and its length', 'Added up, it’s the driller’s depth. One missed joint is about 9.5 m.'],
		['Strapping', 'Depth', 'Measuring pipe with a steel tape as it’s pulled out', 'It checks the tally.'],
		['Rathole', 'Depth', 'Extra hole drilled below the target', 'Room for the logging tools, and for cuttings to settle.'],
		['Stratigraphic thickness', 'Depth', 'How thick a bed is, measured square to it', 'The one to use when matching a slanted well with a straight one.'],
		['Bottom-hole assembly', 'Drilling', 'The bit, motor, sensors and heavy pipe at the end of the string', 'BHA. Get its sheet after each trip, for the sensor distances.'],
		['PDC bit', 'Drilling', 'A bit with fixed blades and cutters of man-made diamond', 'It shears rock. Small chips, and curled flakes of shale.'],
		['Mud motor', 'Drilling', 'A motor behind the bit, driven by the mud going through it', 'It turns the bit without turning the pipe.'],
		['Rotary steerable', 'Drilling', 'A tool that steers while the whole string turns', 'No slides, so the drilling rate’s easier to read.'],
		['Float shoe', 'Drilling', 'The rounded piece on the end of the casing, with a one-way valve', 'Drilled out afterwards. Your tray gets rubber, cement and aluminum.'],
		['Bit balling', 'Drilling', 'Sticky shale packed around the bit', 'Drilling slows right down, with no change in gamma.'],
		['Stand', 'Drilling', 'Two or three joints of pipe, kept screwed together', 'They stand in the derrick during a trip.'],
		['Pore pressure', 'Mud and gas', 'The pressure of the fluid in the rock’s pores', 'About 10 kPa for each metre is normal.'],
		['Overpressure', 'Mud and gas', 'Pore pressure that’s well above normal for its depth', 'Shale above gives the first signs.'],
		['Fracture pressure', 'Mud and gas', 'The pressure that cracks the rock at the hole', 'Mud has to stay under it.'],
		['Equivalent circulating density', 'Mud and gas', 'How heavy the mud acts at the bottom while it’s being pumped', 'ECD. A bit more than when it’s still.'],
		['Leak-off test', 'Mud and gas', 'Pushing on the rock below the casing until it just takes mud', 'It shows how heavy the mud may get.'],
		['Drilling exponent', 'Mud and gas', 'Drilling rate with weight, turning speed and bit size taken out', 'It climbs with depth in normal shale. A turn back hints at overpressure.'],
		['Swabbing', 'Mud and gas', 'Sucking fluid out of the rock by pulling pipe too fast', 'A common way for a kick to start.'],
		['Trip sheet', 'Mud and gas', 'A record of how much mud fills the hole as pipe comes out', 'Less than the steel that left? Something else is filling it.'],
		['Fluid loss', 'Mud and gas', 'Water that leaks from the mud into the rock', 'High loss weakens shows and waters down tests.'],
		['Mud filtrate', 'Mud and gas', 'The water from the mud, once it’s in the rock', 'Know its chlorides, so that you don’t take it for the rock’s own water.'],
		['Gas trap', 'Mud and gas', 'A box with a stirrer that beats gas out of the mud', 'If mud’s too low in it, gas reads low.'],
		['Chromatograph', 'Mud and gas', 'An instrument that splits gas into methane, ethane, propane and so on', 'It takes a minute or more for each reading.'],
		['Normalized gas', 'Mud and gas', 'Gas adjusted to a standard drilling rate, bit and pump', 'For comparing zones. Report the raw reading too.'],
		['Possum belly', 'Mud and gas', 'The tank where mud arrives, just before the shaker', 'The gas trap sits in it.'],
		['Fluorescence', 'Samples', 'Light given off under an ultraviolet lamp', 'Oil does it, and so do some minerals and pipe dope.'],
		['Cut', 'Samples', 'Oil coming out of a chip into a drop of solvent', 'Fast and streaming is best. No cut usually means no live oil.'],
		['Dead oil', 'Samples', 'Old oil that’s lost its light parts, and won’t flow', 'Black, brittle, with little or no cut.'],
		['Calcimeter', 'Samples', 'A sealed jar that measures gas from a crushed sample in acid', 'Limestone reacts at once, and dolomite slowly.'],
		['Dunham’s names', 'Samples', 'Names for limestone, by its mud and whether its grains touch', 'Mudstone, wackestone, packstone, grainstone and boundstone.'],
		['Vuggy porosity', 'Samples', 'Holes that are bigger than the grains or crystals', 'In chips you see only their curved, crystal-lined edges.'],
		['Carbide', 'Samples', 'Calcium carbide: it makes gas when it gets wet', 'Dropped down the pipe to measure the lag.'],
		['Drill cuttings vial', 'Samples', 'The small bottle that a dried sample’s stored in', 'Saskatchewan’s are 11 mL, two sets.'],
		['MWD', 'Logs', 'Measurement while drilling: tools behind the bit that measure direction', 'Usually with gamma as well.'],
		['LWD', 'Logs', 'Logging while drilling: tools behind the bit that measure the rock', 'Gamma, resistivity, density and more.'],
		['Mud pulse', 'Logs', 'Sending numbers up as pressure waves in the mud', 'Slow, and it needs the pumps on.'],
		['Azimuthal gamma', 'Logs', 'Gamma that’s kept apart by the side it came from', 'It tells you if the shale’s above or below.'],
		['Caliper', 'Logs', 'A log of how wide the hole is', 'Wider than the bit is a washout. Narrower is often mud cake, on permeable rock.'],
		['Mud cake', 'Logs', 'Solids left on the wall where mud’s water leaked into the rock', 'A sign that the rock’s permeable.'],
		['Repeat section', 'Logs', 'A stretch that’s logged twice, to compare', 'If the two don’t agree, fix it before the truck leaves.'],
		['Correlation', 'Logs', 'Matching beds from one well to the next', 'By the whole shape, not one peak.'],
		['Pilot hole', 'Horizontal wells', 'A hole straight through the target, drilled before the curve', 'It shows you the top, the base and the shale below.'],
		['Geosteering', 'Horizontal wells', 'Keeping a well in the target by reading the rock as you go', 'The main job in a lateral.'],
		['Sidetrack', 'Horizontal wells', 'A new hole started from part way up an old one', 'New log, new surveys, new samples.'],
		['Vertical section', 'Horizontal wells', 'How far along the planned direction the well has gone', 'It’s the across scale on a drawing from the side.'],
		['Packer', 'Testing', 'A rubber seal that’s pushed out against the hole or casing', 'It shuts off the zone being tested.'],
		['Misrun', 'Testing', 'A test that failed, often as a packer leaked', 'It says nothing about the zone.'],
		['Shut-in', 'Testing', 'Closing the valve, to let pressure build back up', 'How it climbs shows how well the rock flows.'],
		['Horner plot', 'Testing', 'A way of drawing shut-in pressure so that it makes a straight line', 'Follow the line to get the pressure in the rock.'],
		['Sidewall core', 'Testing', 'A small plug cut from the wall of a hole', 'For when the core point was missed.'],
		['Core recovery', 'Testing', 'The core that came out ÷ what was cut', 'Usually in percent. Say where the gap is.'],
	].map(([name, group, means, note]) => ({ id: name.toLowerCase().replace(/[^a-z0-9]+/g, '-'), name, group, means, note }));

	const CHIPS = [
		['sandstone', 'Sandstone', 'sand', 'Loose grains, or little clumps of them. Sugary', 'Rub it. Grains come off, and scratch glass', 'Fizzes only if the cement is calcite', 'Loose sand can wash away, so you’ll see less than there was'],
		['siltstone', 'Siltstone', 'silt', 'Dull and gritty, with no grains you can make out', 'Gritty on your teeth, and not smooth', 'Usually none', 'It’s easy to call it shale. Feel it'],
		['shale', 'Shale', 'mud', 'Flat flakes or blocks, grey to black', 'Smooth. Soft ones go to mush in water', 'None, unless it’s limy', 'The commonest cavings. Look at the size and edges'],
		['limestone', 'Limestone', 'lime', 'White, buff or brown. Chalky to glassy, maybe with bits of shell', 'A knife scratches it', 'Fizzes hard, right away', 'Limy cement in a sandstone fizzes too. Look at what’s left after'],
		['dolomite', 'Dolomite', 'dolomite', 'Buff to brown. Often sugary, with little diamond-shaped crystals', 'A bit harder than limestone', 'Slow. Faster if it’s powdered, or the acid’s warm', 'Dolomite is often more porous than the limestone beside it. Watch for shows'],
		['anhydrite', 'Anhydrite', 'gypsum', 'White to grey, dense, and like bathroom tile or candle wax', 'A knife scratches it, but a fingernail can’t. Gypsum’s softer', 'None', 'It’s a seal, so the good stuff may be right under it'],
		['salt', 'Salt', 'salt', 'Clear to pink cubes, if you see it at all', 'Taste a clean bit, if it’s allowed. Or watch it vanish in fresh water', 'None', 'Fresh mud melts it. A fast bit, no cuttings and saltier mud mean salt'],
		['coal', 'Coal', 'coal', 'Black, light and shiny, with blocky breaks', 'It floats up in the water, and burns', 'None', 'It gives a big gas bump. Black shale’s duller and heavier'],
		['chert', 'Chert', 'silt', 'Smooth and waxy, with sharp, curved edges', 'Scratches steel', 'None', 'Eats bits. The rate falls right off'],
	].map(([id, name, kind, look, test, acid, care]) => ({ id, name, kind, look, test, acid, care }));
	const JUNK = [
		['cavings', 'Cavings', 'Big, splintery or blocky bits, often dark shale', 'The walls, higher up. The hole’s wide or the mud’s too light'],
		['cement', 'Cement', 'Pale grey, soft and dull, with black specks. Fizzes', 'Drilling out casing, or a plug. It fizzes like limestone, so look for the specks'],
		['steel', 'Metal shavings', 'Shiny curls and flakes. They jump to a magnet', 'Casing, or a worn bit. Tell the driller if there’s a lot'],
		['plugging', 'Plugging stuff', 'Fibre, sawdust, nut shells, flakes of plastic or mica', 'Put in the mud to stop leaks. Ask what they’ve added'],
		['old', 'Old cuttings', 'Small, rounded and mixed, from all sorts of depths', 'Ones the screens missed, going around again'],
		['paint', 'Pipe dope and paint', 'Smears and flakes, often bright. Dope glows', 'Grease from the pipe joints. It can look like a show'],
	].map(([id, name, look, from]) => ({ id, name, look, from }));

	// The parts of a description, in the order they're written
	const PARTS = {
		rock: [['ss', 'Sandstone'], ['sltst', 'Siltstone'], ['sh', 'Shale'], ['ls', 'Limestone'], ['dol', 'Dolomite'], ['anhy', 'Anhydrite'], ['coal', 'Coal']],
		shade: [['', ''], ['lt', 'light'], ['med', 'medium'], ['dk', 'dark']],
		colour: [['gry', 'grey'], ['wh', 'white'], ['buff', 'buff'], ['brn', 'brown'], ['blk', 'black'], ['grn', 'green'], ['rd', 'red'], ['tan', 'tan'], ['crm', 'cream'], ['clr', 'clear']],
		grain: [['', ''], ['vf', 'very fine'], ['f', 'fine'], ['m', 'medium'], ['c', 'coarse'], ['vc', 'very coarse']],
		crystal: [['', ''], ['micxln', 'microcrystalline'], ['vfxln', 'very finely crystalline'], ['fxln', 'finely crystalline'], ['mxln', 'medium crystalline'], ['cxln', 'coarsely crystalline']],
		round: [['', ''], ['ang', 'angular'], ['sbang', 'subangular'], ['sbrnd', 'subrounded'], ['rnd', 'rounded']],
		sort: [['', ''], ['p srt', 'poorly sorted'], ['mod srt', 'moderately sorted'], ['w srt', 'well sorted']],
		hard: [['', ''], ['uncons', 'unconsolidated'], ['fri', 'friable'], ['sft', 'soft'], ['frm', 'firm'], ['hd', 'hard']],
		cement: [['', ''], ['calc cmt', 'calcite cement'], ['sil cmt', 'silica cement'], ['dol cmt', 'dolomite cement'], ['anhy cmt', 'anhydrite cement']],
		extra: [['', ''], ['arg', 'argillaceous (clayey)'], ['slty', 'silty'], ['sdy', 'sandy'], ['calc', 'calcareous'], ['dolc', 'dolomitic'], ['pyr', 'pyritic'], ['glauc', 'glauconitic'], ['carb', 'carbonaceous'], ['foss', 'fossiliferous'], ['ool', 'oolitic']],
		pores: [['', ''], ['tt', 'tight'], ['p por', 'poor porosity'], ['fr por', 'fair porosity'], ['g por', 'good porosity']],
		show: [['', ''], ['NS', 'no show'], ['spty stn', 'spotty stain'], ['even stn', 'even stain'], ['sat', 'oil saturated']],
		glow: [['', ''], ['no fluor', 'no fluorescence'], ['bl-wh fluor', 'blue-white fluorescence'], ['yel fluor', 'yellow fluorescence'], ['or fluor', 'orange fluorescence'], ['brn fluor', 'brown fluorescence']],
		cut: [['', ''], ['no ct', 'no cut'], ['slow ct', 'slow cut'], ['strmg ct', 'streaming cut'], ['inst ct', 'instant cut']],
	};
	const SHORT = { ...Object.fromEntries(Object.values(PARTS).flat().filter(([short]) => short && !/[ -]/.test(short)).map(([short, words]) => [short.toLowerCase(), words.toLowerCase()])),
		por: 'porosity', p: 'poor', fr: 'fair', g: 'good', ex: 'excellent', srt: 'sorted', w: 'well', mod: 'moderately', cmt: 'cement', sil: 'silica', calc: 'calcareous', gr: 'grained', grd: 'grained', xln: 'crystalline', stn: 'stain', fluor: 'fluorescence', ct: 'cut', 'n': 'no', ns: 'no show', tr: 'trace', abd: 'abundant', occ: 'some', rr: 'rare', v: 'very', sl: 'slightly', 'i/p': 'in part', 'w/': 'with', spty: 'spotty', strmg: 'streaming', inst: 'instant', yel: 'yellow', or: 'orange', bl: 'blue', o: 'oil', od: 'odour', blky: 'blocky', fis: 'fissile', splty: 'splintery', plty: 'flat', lam: 'laminated', intbd: 'interbedded with', incl: 'with inclusions of', intgran: 'intergranular', intxln: 'intercrystalline', vug: 'vuggy', vuggy: 'vuggy', frac: 'fractured', qtz: 'quartz', mica: 'mica', salt: 'salt', cht: 'chert', cgl: 'conglomerate', clyst: 'claystone', gyp: 'gypsum', bit: 'bituminous', wxy: 'waxy', dns: 'dense', aa: 'as above', prob: 'probably', pred: 'mostly', mtrx: 'matrix', biocl: 'bioclastic', dd: 'dead', liv: 'live', even: 'even', slow: 'slow', pyr: 'pyrite', glauc: 'glauconite', foss: 'fossils', ool: 'ooids', carb: 'carbonaceous matter' };
	const OILS = [[15, 'brown', 'Heavy oil'], [25, 'orange', 'Fairly heavy oil'], [35, 'yellow to cream', 'Medium oil'], [45, 'white', 'Light oil'], [Infinity, 'blue-white to violet', 'Very light oil']];

	const MARKERS = [
		['specks', 'Second White Specks', 'mud', 'Dark grey shale with tiny white dots that fizz. High gamma', 'The dots are bits of plankton. An easy first check on the way down. Saskatchewan’s rules for sample spacing in horizontal wells start at its top'],
		['viking', 'Viking', 'sand', 'Fine sand and shale, mixed. Gamma falls, and there may be gas', 'A producer around Kindersley. Often thin, so don’t blink'],
		['mannville', 'Mannville', 'sand', 'Much more sand, some coal. Faster drilling, and gas from the coal', 'Changes from one well to the next. Don’t expect its sands to match'],
		['watrous', 'Watrous red beds', 'silt', 'Red silt and shale, with anhydrite above it', 'You can’t miss red. The big unconformity is just under it'],
		['madison', 'Madison limestones', 'lime', 'Pale limestone and dolomite, with anhydrite. Low gamma', 'The Midale, Frobisher, Alida and Tilston are all in here. Which one’s first depends on how much was worn away'],
		['bakken', 'Bakken', 'mud', 'Black shale, then silt or sand, then black shale again. The gamma goes off the scale in the shales', 'The clearest marker there is. The middle, between the shales, is the target'],
		['torquay', 'Torquay (Three Forks)', 'dolomite', 'Red, green and tan dolomite and shale', 'If you meant to stay in the Bakken and see green, you’re too low'],
		['redbeds', 'Second Red Beds', 'mud', 'Red and green shale, right on top of the salt', 'It means “potash next”. Time to be ready to core'],
		['prairie', 'Prairie Evaporite', 'salt', 'Fast drilling, clean salt, few cuttings. Potash shows as high gamma', 'It needs salty or oil mud, or it melts'],
		['winnipegosis', 'Winnipegosis', 'dolomite', 'Brown dolomite under the salt', 'May rise as a reef. Then it comes in early'],
	].map(([id, name, kind, signs, note]) => ({ id, name, kind, signs, note }));

	const RULES = { straight: 5, build: [5, 10], lateral: [5, 20], sets: 2, days: 30, deeper: 50, comments: 'January 21, 2027' };
	// ppm of H2S, and what it does
	const SOUR = [[1, 'You smell rotten eggs.', 'Your nose can pick it up well under 1 ppm.'], [10, 'The most you may breathe over an 8-hour day.', 'Your monitor alarms here. Leave the area, upwind.'], [15, 'The most you may breathe for 15 minutes.', 'Nobody works here without breathing air.'], [100, 'Your nose stops working. The smell goes away.', 'It hasn’t gone away. This is immediately dangerous.'], [500, 'You stagger and fall within minutes.', 'Anyone who goes in after you without air falls too.'], [700, 'One or two breaths, and you’re down. Death in minutes.', 'It gives no warning at all.']];
	return { CHECKED, CREW, TERMS, CHIPS, JUNK, PARTS, SHORT, OILS, MARKERS, RULES, SOUR, find: (list, id) => list.find(one => one.id === id) };
})();
