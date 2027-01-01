// The lessons, in order. Nothing here touches the page.
//   id, title, about     about is the line under its name in the list
//   parts                what's in it, top to bottom: { text }, { heading }, { list } or
//                        { explore, start }: something to play with, from explorers.js
//   check                a question at the end: ask, and choices as [text, isRight, why]. The right one goes first
//   practice, tool       the kinds of problem, and the tool, that go with it
const Lessons = (function () {
	const PARTS = [
		{ title: 'Overview', lessons: [
			{ id: 'what', title: 'What UTM is', about: 'A grid in metres for nearly the whole world', parts: [
				{ text: '<b>UTM</b> stands for <b>Universal Transverse Mercator</b>. It’s a way to say where something is in <b>metres</b>: so many east, and so many north.' },
				{ text: 'Latitude and longitude are angles, so you can’t use a ruler or simple arithmetic with them. UTM flattens the earth one strip at a time. Inside a strip, you can treat the ground like graph paper.' },
				{ explore: 'code', start: { part: '0' } },
				{ text: 'That’s the Legislature in Regina. This guide goes through each part, why it’s like that, and who came up with it. Then it covers what’s underneath: the shape of the earth, and the datums that every coordinate depends on.' },
			], check: { ask: 'What’s the main advantage of UTM over latitude and longitude?', choices: [['It’s in metres, so distances are easy to work out', true, 'You subtract, and use Pythagoras.'], ['It’s more exact', false, 'Either can be as exact as you like, with enough digits.'], ['It needs no datum', false, 'It needs one just as much.']] }, practice: ['parts'], tool: 'read' },
			{ id: 'reading', title: 'Reading a UTM coordinate', about: 'Zone, easting, northing and datum', parts: [
				{ text: '<b>NAD83, zone 13U, 527365 E, 5586802 N</b> has everything you need.' },
				{ list: ['<b>Datum:</b> NAD83. Which version of the earth it’s measured on.', '<b>Zone:</b> 13. Which of the 60 strips.', '<b>Band:</b> U. A letter for how far north. It’s optional.', '<b>Easting:</b> 527,365 m. Six digits.', '<b>Northing:</b> 5,586,802 m. Seven digits, in Canada.'] },
				{ explore: 'code', start: { part: '2' } },
				{ text: 'Easting nearly always goes first: <b>across, then up</b>. Latitude and longitude go the other way, which is how they get swapped. If you’re unsure, count the digits.' },
			], check: { ask: 'A list has columns X and Y. One is 6,112,450 and the other is 498,220. Which is the easting?', choices: [['498,220', true, 'Six digits. Northings in Canada have seven.'], ['6,112,450', false, 'No zone is 6,000 km wide.'], ['You can’t tell', false, 'In Canada, the number of digits always gives it away.']] }, practice: ['parts'], tool: 'read' },
			{ id: 'missing', title: 'What happens when a part is missing', about: 'Same numbers, sixty places', parts: [
				{ text: 'Every zone uses the same numbers. So 527365 E, 5586802 N is near Regina in zone 13. In zone 12 it’s near Medicine Hat, Alberta, and in zone 14 it’s in Manitoba. All three are on dry land and look fine.' },
				{ list: ['<b>No zone:</b> off by about 425 km, or any number of times that.', '<b>No datum:</b> off by about 220 m in Canada, if it’s NAD27. It looks fine on a map, so it’s the most dangerous one to leave out.', '<b>No hemisphere:</b> only matters if someone could think you’re south of the equator.', '<b>No band:</b> nothing lost.'] },
				{ text: 'Put the zone and datum in every file, every table and every photo of a GPS screen.' },
			], check: { ask: 'A report’s table of drill holes gives eastings and northings only. Which missing part is hardest to notice?', choices: [['The datum', true, 'The holes still plot on the property, about 220 m off.'], ['The zone', false, 'A wrong one puts them in another province.'], ['The band', false, 'It isn’t needed.']] }, practice: ['parts', 'errors'], tool: 'mismatch' },
			{ id: 'uses', title: 'Where UTM is used', about: 'Maps, drill holes, lidar and search and rescue', parts: [
				{ explore: 'set_uses', start: { which: 'Exploration' } },
				{ text: 'It’s best for an area that fits in one zone: a property, a map sheet, a city. For a whole province or country, other grids do better. Those come later in this guide.' },
			], check: { ask: 'Which job suits UTM best?', choices: [['A soil grid on a 5 km claim', true, 'It’s small, and everything’s in metres.'], ['A map of all of Canada', false, 'That crosses 16 zones.'], ['A flight from Regina to London', false, 'It crosses many zones. Pilots use latitude and longitude.']] }, practice: ['systems'], tool: 'systems' },
			{ id: 'geodesy', title: 'What geodesy is', about: 'The science underneath every map', parts: [
				{ text: '<b>Geodesy</b> is the science of measuring the earth: its size, its shape, its gravity, and where things are on it. UTM is only the last step.' },
				{ explore: 'set_surfaces', start: { which: 'The ground' } },
				{ list: ['<b>The ground</b> is too bumpy to do sums on.', 'So we use a smooth <b>ellipsoid</b> for latitude and longitude.', 'We use the <b>geoid</b> for heights, since water follows it.', 'Then we flatten the ellipsoid to make a <b>map</b>.'] },
				{ text: 'A <b>datum</b> says exactly where the ellipsoid sits. Most of the trouble people have with coordinates comes from that step.' },
			], check: { ask: 'Latitude and longitude are measured on which surface?', choices: [['The ellipsoid', true, 'A smooth ball, slightly flattened.'], ['The ground', false, 'It’s too bumpy for a formula.'], ['The geoid', false, 'That’s for heights.']] }, practice: ['earth'], tool: 'terms' },
		] },

		{ title: 'The UTM grid', lessons: [
			{ id: 'zones', title: 'Zones', about: '60 strips, each 6° wide', parts: [
				{ explore: 'world', start: { zone: 13 } },
				{ text: 'There are 360° around the world, so 60 zones of 6° each. They’re numbered from <b>180°</b>, in the Pacific, going <b>east</b>.' },
				{ text: 'To find a zone from a longitude, count west as below zero:' },
				{ list: ['Add 180. For Regina, −104.6 + 180 = 75.4.', 'Divide by 6: 12.57.', 'Round up: <b>zone 13</b>.'] },
				{ text: 'If it divides evenly, you’re on an edge. Edges belong to the zone on their east side.' },
			], check: { ask: 'What zone is 97° west in?', choices: [['14', true, '(−97 + 180) ÷ 6 is 13.83, so round up.'], ['13', false, 'That ends at 102° west.'], ['17', false, 'That would be 97 ÷ 6, which counts from the wrong place.']] }, practice: ['zones'], tool: 'zone' },
			{ id: 'canadazones', title: 'Zones in Canada and Saskatchewan', about: '7 to 22, and three in one province', parts: [
				{ explore: 'canada', start: { west: 105 } },
				{ text: 'Canada uses zones 7, in Yukon, to 22, in Newfoundland. Each one narrows to the north. Six degrees is 439 km at the U.S. border, and 335 km at the 60th parallel.' },
				{ explore: 'province', start: { zone: '13' } },
				{ text: 'Saskatchewan has three, with edges at <b>108°</b> and <b>102°</b>. Swift Current is only just in 13. The southeast corner and Creighton are in 14, so a project there can easily cross an edge.' },
			], check: { ask: 'Kindersley is at 109.2° west. What zone is it in?', choices: [['12', true, 'It’s west of 108°.'], ['13', false, 'That starts at 108°.'], ['11', false, 'That ends at 114°, in Alberta.']] }, practice: ['zones'], tool: 'zone' },
			{ id: 'centre', title: 'Central meridians', about: 'The line each zone is built around', parts: [
				{ text: 'Down the middle of each zone is its <b>central meridian</b>. It’s the one line of longitude that’s perfectly straight, and runs exactly north, on the grid.' },
				{ text: 'To find it, multiply the zone by 6 and take away 183. For zone 13: 78 − 183 = <b>−105</b>, or 105° west. For 12 it’s 111° west, and for 14 it’s 99°.' },
				{ explore: 'world', start: { zone: 12 } },
				{ text: 'The 105th meridian runs through the middle of Saskatchewan, just west of Regina near Pense, and just east of La Ronge. Near it, UTM is at its simplest, because grid north and true north are the same.' },
			], check: { ask: 'What’s the central meridian of zone 10, which has Vancouver in it?', choices: [['123° west', true, '10 × 6 − 183 = −123.'], ['120° west', false, 'That’s its east edge.'], ['126° west', false, 'That’s its west edge.']] }, practice: ['centre'], tool: 'zone' },
			{ id: 'easting', title: 'Easting', about: 'Counted from 500,000 at the centre', parts: [
				{ text: 'The central meridian is given an easting of <b>500,000 m</b>. East of it, numbers go up. West of it, they go down.' },
				{ explore: 'point', start: { east: 530000, north: 5590000 } },
				{ list: ['Over 500,000: you’re <b>east</b> of the centre.', 'Under 500,000: you’re <b>west</b>.', 'The difference from 500,000 is how far, in metres.'] },
				{ text: 'In zone 13, eastings run from about 281,000 to 719,000 at the U.S. border, and only 333,000 to 667,000 at the 60th parallel. At the equator, it’s 166,000 to 834,000. So an easting never needs a seventh digit.' },
			], check: { ask: 'How far is an easting of 462,300 from the central meridian?', choices: [['37.7 km west', true, '500,000 − 462,300 = 37,700 m.'], ['462.3 km east', false, 'The count starts at 500,000 in the middle.'], ['37.7 km east', false, 'It’s below 500,000, so it’s west.']] }, practice: ['side'], tool: 'read' },
			{ id: 'northing', title: 'Northing', about: 'Metres from the equator', parts: [
				{ text: 'In the northern half of the world, the northing is the distance from the <b>equator</b>, in metres. Canada’s go from about 4,620,000 in southern Ontario to over 9,200,000 in the far Arctic.' },
				{ explore: 'point', start: { east: 500000, north: 5430000 } },
				{ text: 'For a quick check, divide the kilometres by 111. 5,586,802 m is 5,587 km, and 5,587 ÷ 111 is about 50.3, so it’s near latitude 50°.' },
				{ text: 'In the south, northings would be below zero, so <b>10,000,000</b> is added. That’s about how far it is from the equator to a pole. It’s no accident: the metre was first defined as one ten-millionth of that distance.' },
			], check: { ask: 'A northing is 6,100,000. About what latitude is that?', choices: [['55° north', true, '6,100 ÷ 111 is about 55.'], ['61° north', false, 'A degree is about 111 km, not 100.'], ['49° north', false, 'That’s about 5,430,000.']] }, practice: ['northings'], tool: 'read' },
			{ id: 'falseorigin', title: 'False origins', about: 'Why 500,000 and 10,000,000 are added', parts: [
				{ text: 'If each zone were counted from its real centre, half the world would have eastings below zero, and everywhere south of the equator would have northings below zero. Minus signs get lost when people copy numbers by hand.' },
				{ text: 'So large round numbers are added. 500,000 is the <b>false easting</b>, and 10,000,000 is the <b>false northing</b>. Together they make a <b>false origin</b>: a starting point that isn’t really in the zone.' },
				{ explore: 'point', start: { east: 400000, north: 6000000 } },
				{ text: 'The arrow for easting starts at zero, which is 500 km west of the centre and outside the zone. Nothing is there. It’s only where the counting starts.' },
			], check: { ask: 'What’s at an easting of 0?', choices: [['Nothing. It’s outside the zone', true, 'It’s only there to keep the numbers above zero.'], ['The zone’s west edge', false, 'At the equator, that’s about 166,000.'], ['The central meridian', false, 'That’s 500,000.']] }, practice: ['side', 'northings'], tool: 'read' },
			{ id: 'bands', title: 'Latitude bands and hemispheres', about: 'Letters C to X, and the trouble with S', parts: [
				{ text: 'The letter after a zone is a <b>latitude band</b>, 8° tall. They go from C, at 80° south, to X, which is 12° tall and ends at 84° north. I and O are left out, since they look like 1 and 0.' },
				{ list: ['<b>T:</b> 40° to 48°. Toronto and Halifax.', '<b>U:</b> 48° to 56°. Most of the Prairies, to just past La Ronge.', '<b>V:</b> 56° to 64°. Northern Saskatchewan, Whitehorse and Yellowknife.', '<b>W:</b> 64° to 72°.', '<b>X:</b> 72° to 84°.'] },
				{ text: 'N and up are north of the equator. But some software uses <b>N</b> and <b>S</b> to mean north and south instead. So <b>13S</b> could be Colorado or the South Pacific. To be safe, write “zone 13 north”.' },
			], check: { ask: 'A file says “Zone 13N”. What does the N most likely mean?', choices: [['North of the equator', true, 'As a band, N is only 0° to 8° north, which zone 13 crosses in open ocean.'], ['Northern Saskatchewan', false, 'Zones aren’t split by province.'], ['NAD83', false, 'The datum has to be given separately.']] }, practice: ['parts', 'mgrs'], tool: 'read' },
			{ id: 'cylinder', title: 'The transverse Mercator projection', about: 'A cylinder turned on its side', parts: [
				{ text: 'You can’t flatten a ball without stretching it. A <b>map projection</b> is a rule for how to stretch it.' },
				{ list: ['<b>Mercator</b> wraps a cylinder around the <b>equator</b>. It’s nearly exact there, and far too big near the poles.', '<b>Transverse Mercator</b> turns the cylinder on its side, so it touches along a <b>meridian</b>. It’s nearly exact along that line, all the way from pole to pole.', '<b>UTM</b> does that 60 times, turning the cylinder 6° each time, and uses only a narrow strip of each.'] },
				{ explore: 'stretch', start: { lat: 50 } },
				{ text: 'The cylinder is a picture to help you think. Really it’s a formula, chosen so that <b>angles and small shapes stay true</b>. Maps like that are called <b>conformal</b>.' },
			], check: { ask: 'Why is UTM made of narrow strips?', choices: [['Each map is only accurate close to its central meridian', true, 'So it uses a strip, then starts again.'], ['Old paper was narrow', false, 'It’s about distortion.'], ['To match time zones', false, 'Those are 15° wide, and follow borders.']] }, practice: ['scale', 'earth'], tool: 'grids' },
			{ id: 'secant', title: 'Scale factor and 0.9996', about: 'Spreading the error evenly', parts: [
				{ text: 'If the cylinder just touched the central meridian, every distance off to the side would be too long, and worse toward the edges. So UTM shrinks the whole map slightly, to <b>0.9996</b> of its size at the centre.' },
				{ explore: 'secant', start: { where: 'middle' } },
				{ text: 'That’s like letting the cylinder cut through the surface. Now it’s slightly too short in the middle, exact along two lines about <b>180 km</b> out, and slightly too long past them. The error is shared, and never gets past about 1 part in 1,000.' },
				{ text: 'In numbers, 0.9996 means a kilometre at the central meridian is <b>40 cm short</b> on the grid. For a soil line, ignore it. For a pipeline or a mine, don’t.' },
			], check: { ask: 'At an easting of 500,000, two posts are 2,000 m apart on the ellipsoid. How far apart are they on the grid?', choices: [['1,999.2 m', true, '2,000 × 0.9996.'], ['2,000.8 m', false, 'It’s shorter in the middle.'], ['2,000 m', false, 'It’s only exact about 180 km out.']] }, practice: ['scale'], tool: 'factor' },
			{ id: 'across', title: 'Scale across a zone', about: 'From 40 cm short to 20 cm long', parts: [
				{ explore: 'scale', start: { far: 0 } },
				{ text: 'The scale depends almost only on how far you are from the central meridian. North or south hardly matters.' },
				{ list: ['<b>Regina,</b> 27 km out: 0.99961, or 39 cm short in a kilometre.', '<b>Easting 320,000 or 680,000:</b> exact.', '<b>A zone’s edge at the U.S. border:</b> 1.00019, or 19 cm long.', '<b>A zone’s edge at the equator:</b> 1.00098, or nearly a metre long.'] },
				{ text: 'So in Canada, UTM is never off by more than 40 cm in a kilometre, if you stay in the right zone.' },
			], check: { ask: 'Where in zone 13 is a grid distance exactly right?', choices: [['Near eastings of 320,000 and 680,000', true, 'About 180 km each side of the centre.'], ['On the central meridian', false, 'It’s 0.9996 there.'], ['At the edges', false, 'They’re slightly too long.']] }, practice: ['scale'], tool: 'factor' },
			{ id: 'convergence', title: 'Grid north and convergence', about: 'Why grid lines don’t point north', parts: [
				{ text: 'Lines of longitude all meet at the pole. Grid lines never meet. So they can only agree along the central meridian. Everywhere else there’s an angle between them: <b>grid convergence</b>.' },
				{ explore: 'lean', start: { side: '1' } },
				{ text: 'It’s close to the <b>longitude difference times the sine of the latitude</b>. At Regina that’s 0.38° × 0.77, or 0.3°. At the edge of a zone it’s about 2.3° at the U.S. border and 2.6° at the 60th parallel.' },
				{ explore: 'turn', start: { off: 3, lat: 50 } },
			], check: { ask: 'You’re at 107.5° west, in zone 13. Which side of true north is grid north?', choices: [['West', true, 'You’re west of the central meridian, at 105°.'], ['East', false, 'That’s for east of 105°.'], ['They’re the same', false, 'Only on the central meridian.']] }, practice: ['convergence'], tool: 'norths' },
			{ id: 'edges', title: 'Crossing a zone edge', about: 'Two right answers for one place', parts: [
				{ text: 'At an edge, eastings jump. Going west along 52° north, you go from 294,000 in zone 13 straight to 706,000 in zone 12. Two holes 100 m apart can look 400 km apart.' },
				{ explore: 'neighbours', start: { over: 20 } },
				{ text: 'A zone doesn’t really stop at its edge. You can carry its numbers on into the next one, and they’re still correct, with slightly more stretching. So for a project near an edge:' },
				{ list: ['<b>Pick one zone for everything,</b> even the part outside it.', '<b>Say which</b> in the file’s name and in every report.', '<b>Never mix zones</b> in one table without a column for it.'] },
			], check: { ask: 'A property lies 5 km on each side of 108° west. What should you do?', choices: [['Put it all in one zone, and say which', true, 'The extra stretching is tiny.'], ['Use zone 12 for the west half and 13 for the east', false, 'Then nothing lines up, and distances across the line fail.'], ['Take the average of the two', false, 'That’s nowhere.']] }, practice: ['zones', 'errors'], tool: 'neighbour' },
			{ id: 'exceptions', title: 'Exceptions: Norway, Svalbard and the poles', about: 'Where the pattern is broken', parts: [
				{ list: ['<b>Southwest Norway:</b> zone 32 is widened to 9°, so that the coast around Bergen stays in one zone. Zone 31 there is only 3° wide.', '<b>Svalbard:</b> zones 31, 33, 35 and 37 are widened, and 32, 34 and 36 aren’t used.', '<b>North of 84° and south of 80°:</b> zones get too narrow to be useful. A separate grid, <b>UPS</b>, covers each pole with one flat map.'] },
				{ text: 'None of them affects Canada. Even the top of Ellesmere Island, at 83°, is in ordinary UTM. But it’s why software should look a zone up, rather than only dividing by 6.' },
				{ explore: 'world', start: { zone: 32 } },
			], check: { ask: 'What covers the North Pole?', choices: [['UPS, a polar grid', true, 'Universal Polar Stereographic.'], ['Zone 60', false, 'All 60 zones would come to a point there.'], ['Nothing', false, 'It has a grid of its own.']] }, practice: ['zones'], tool: 'zone' },
		] },

		{ title: 'Using UTM', lessons: [
			{ id: 'onamap', title: 'Reading UTM from a topographic map', about: 'Right, then up', parts: [
				{ text: 'On a 1:50,000 sheet, the grid’s lines are 1 km apart. Along the edges, two large digits number each line. The full number is at the corners.' },
				{ explore: 'square', start: { across: 300, up: 800 } },
				{ list: ['Find the line to the <b>left</b> of your point, and read its number.', 'Estimate <b>tenths</b> of the way to the next line. Each is 100 m.', 'Find the line <b>below</b>, and do the same.', 'Put the full easting and northing together, using the corner.'] },
				{ text: 'You’ll be good to about 50 to 100 m by eye. A plastic <b>roamer</b>, a small ruler for the squares, gets you to about 25 m.' },
			], check: { ask: 'A point is halfway between lines 27 and 28, on line 86. The corner says 527000 and 5586000. Where is it?', choices: [['527,500 E, 5,586,000 N', true, 'Half a square is 500 m.'], ['528,000 E, 5,586,500 N', false, 'The half goes with the easting.'], ['527,050 E, 5,586,000 N', false, 'A square is 1,000 m, so half is 500.']] }, practice: ['square'], tool: 'read' },
			{ id: 'short', title: 'Short grid references', about: 'Six figures, for one map sheet', parts: [
				{ text: 'If everyone has the same map, you can leave out most digits. A <b>six-figure reference</b> such as <b>273868</b> is easting 27.3 and northing 86.8, from the edges of the sheet.' },
				{ explore: 'square', start: { across: 600, up: 400 } },
				{ text: 'It’s good to 100 m. Eight figures are good to 10 m. There’s always an even number: the first half is east, and the second half is north.' },
				{ text: 'These numbers <b>repeat every 100 km</b>. For someone without your map, add the zone and the square’s letters, as in MGRS, or write it out in full.' },
			], check: { ask: 'What does 415072 mean?', choices: [['Easting 41.5, northing 07.2', true, 'Split it down the middle.'], ['Easting 415,072', false, 'It’s two numbers of three digits.'], ['Northing 41.5, easting 07.2', false, 'East goes first.']] }, practice: ['square', 'mgrs'], tool: 'read' },
			{ id: 'distance', title: 'Distance and bearing', about: 'Subtract, then use Pythagoras', parts: [
				{ text: 'Take one point from the other. You get how far east, and how far north.' },
				{ explore: 'pythagoras', start: { e: 300, n: 400 } },
				{ list: ['<b>Distance:</b> square both, add them, and take the square root.', '<b>Bearing:</b> the angle whose tangent is east over north. In a spreadsheet: =MOD(DEGREES(ATAN2(north, east)), 360).'] },
				{ text: 'That bearing is from <b>grid north</b>. And it only works if both points are in the <b>same zone and datum</b>.' },
			], check: { ask: 'Hole A is at 527,000 E, 5,586,000 N. Hole B is at 527,600 E, 5,585,200 N. How far apart are they?', choices: [['1,000 m', true, '600 and 800 make 1,000.'], ['1,400 m', false, 'That’s going around the corner.'], ['800 m', false, 'That’s only the north part.']] }, practice: ['distances'], tool: 'distance' },
			{ id: 'ground', title: 'Grid and ground distances', about: 'The combined factor', parts: [
				{ text: 'A tape or a total station measures on the <b>ground</b>. Coordinates give <b>grid</b> distances. Two things make them differ.' },
				{ list: ['<b>Scale factor:</b> the map’s own stretching, 0.9996 to about 1.0002 here.', '<b>Height factor:</b> the ground is above the ellipsoid, where everything’s slightly larger. Divide the earth’s radius by the radius plus your height. At 500 m it’s 0.99992.'] },
				{ explore: 'ground', start: { high: 600, far: 20 } },
				{ text: 'Multiply them for the <b>combined factor</b>. Then <b>ground × factor = grid</b>. In Regina it’s about 0.99952, so 1 km on the ground is 48 cm shorter on the grid. Over a 10 km pipeline, that’s nearly 5 m.' },
				{ text: 'Some projects scale all their coordinates so that they match the ground. Those are <b>no longer UTM</b>, though they look like it. Look for a note that says “ground coordinates” or gives a factor.' },
			], check: { ask: 'The combined factor is 0.9995. A tape says 800.0 m. What should the coordinates say?', choices: [['799.6 m', true, '800 × 0.9995.'], ['800.4 m', false, 'That’s dividing. Grid is smaller here.'], ['800.0 m', false, 'Only if the factor were 1.']] }, practice: ['ground'], tool: 'factor' },
			{ id: 'norths', title: 'True, grid and magnetic north', about: 'Three norths, and how to convert', parts: [
				{ explore: 'norths', start: { turn: 1.5, magnetic: 8 } },
				{ list: ['<b>True north</b> is the North Pole. Use it for the sun, stars and old surveys.', '<b>Grid north</b> is up the map’s grid. Use it with coordinates and software.', '<b>Magnetic north</b> is where a compass points. It moves every year.'] },
				{ text: 'To convert, draw all three. From grid to compass, <b>take away the angle from grid north to magnetic north</b>, counting east as above zero.' },
				{ text: 'Say grid north is 1.5° east of true, and magnetic is 8° east. The gap is 6.5°. A grid bearing of 090° is 083.5° on the compass.' },
				{ text: 'When you report a strike, a drill azimuth or a line direction, say <b>which north</b>.' },
			], check: { ask: 'Grid north is 2° west of true, and magnetic north is 7° east. What’s the gap between grid and magnetic?', choices: [['9°', true, 'They’re on opposite sides, so add.'], ['5°', false, 'That’s if they were on the same side.'], ['7°', false, 'That’s from true north.']] }, practice: ['norths'], tool: 'norths' },
			{ id: 'precision', title: 'How many digits to write', about: 'Metres, centimetres and false detail', parts: [
				{ list: ['<b>Phone or handheld GPS:</b> whole metres. It’s good to about 3 to 10 m.', '<b>Better GPS with corrections:</b> centimetres, with how it was corrected.', '<b>Read from a paper map:</b> round to 50 or 100 m.', '<b>From an old report’s figure:</b> round, and say how far off it could be.'] },
				{ text: 'Software will show 527364.716391678. Those last digits are smaller than a speck of dust. Writing them makes a guess look like a survey.' },
				{ text: 'But <b>don’t round off the front</b>. “5274, 55868” saves a second, and costs somebody an afternoon.' },
				{ text: 'Keep a column for <b>accuracy</b>, and another for <b>how it was measured</b>. Both matter more than extra decimals.' },
			], check: { ask: 'A handheld GPS shows 527364.72. What should you write down?', choices: [['527365, ±5 m, handheld GPS', true, 'It says what you know.'], ['527364.72', false, 'It can’t tell centimetres.'], ['527000', false, 'That throws away good information.']] }, practice: ['errors'], tool: 'read' },
			{ id: 'receiver', title: 'Setting up a GPS receiver', about: 'Two settings that matter', parts: [
				{ text: 'A receiver works in latitude and longitude on WGS84. Then it converts to whatever you’ve asked for. So there are two settings, and both have to be right.' },
				{ list: ['<b>Position format:</b> UTM UPS.', '<b>Map datum:</b> match your map or project. NAD83, usually. NAD27 Canada, for an old sheet.', '<b>North reference:</b> true, grid or magnetic. Match your compass and your notes.', '<b>Units:</b> metres, for heights too.'] },
				{ text: 'Before you start, stand somewhere you know, such as a survey marker or a clear road junction. Compare. If it’s about 220 m off to the north or south, it’s the datum.' },
				{ text: 'On many handhelds, “NAD83” and “WGS84” give the same numbers. The maker has ignored the 1 to 2 m between them, which is less than the unit’s own error.' },
			], check: { ask: 'Your GPS puts you about 220 m south of a junction on a new NAD83 map. What’s the likely cause?', choices: [['It’s set to NAD27', true, 'NAD27 northings here are about 220 m smaller.'], ['Weak signal', false, 'That gives a scatter, and usually under 20 m.'], ['The wrong zone', false, 'That would be hundreds of kilometres.']] }, practice: ['errors', 'shift'], tool: 'mismatch' },
			{ id: 'writing', title: 'Writing coordinates down', about: 'So that someone can use them in 40 years', parts: [
				{ text: 'For one point: <b>NAD83(CSRS), UTM zone 13N, 527365 E, 5586802 N, ±5 m, handheld GPS, 2027-01-01</b>.' },
				{ heading: 'For a table' },
				{ list: ['Separate columns for <b>easting</b>, <b>northing</b> and <b>elevation</b>, named with those words and not X and Y.', 'A column for <b>zone</b>, and one for <b>datum</b>, even if every row’s the same.', 'A column for <b>how it was measured</b>, and how good it is.', 'If you converted it, <b>keep the original</b> and say what it was converted from, and how.'] },
				{ text: 'The <a href="/guides/databases/">Databases Guide</a> has more on tables, and the <a href="/guides/reporting/">Reporting Guide</a> covers what assessment reports need.' },
			], check: { ask: 'You convert a 1974 table from NAD27 to NAD83. What do you do with the old columns?', choices: [['Keep them, labelled NAD27', true, 'Then anyone can check or redo it.'], ['Delete them, so nobody gets confused', false, 'If the conversion was wrong, the original’s gone.'], ['Type over them', false, 'That’s how points get converted twice.']] }, practice: ['errors'], tool: 'mismatch' },
		] },

		{ title: 'How UTM came about', lessons: [
			{ id: 'need', title: 'Why armies wanted a grid', about: 'Aiming at what you can’t see', parts: [
				{ text: 'By the First World War, guns could hit targets far out of sight. To aim, you needed the distance and direction between two places on a map, quickly. In latitude and longitude, that’s hard arithmetic. On a square grid, it’s easy.' },
				{ text: 'So armies printed grids on their maps, and each did it differently. They had different ellipsoids, map projections, starting points and even units. By the end of the Second World War, the American army alone was dealing with about <b>85 grids</b>. Where two met, batteries on each side had numbers that didn’t match.' },
				{ text: 'It also had to be <b>conformal</b>: an angle on the map has to be the angle on the ground. That ruled out most other ways to flatten the earth.' },
				{ explore: 'set_people', start: { which: 'Gerardus Mercator' } },
			], check: { ask: 'Why did artillery need a conformal map?', choices: [['So that a direction on the map is the same on the ground', true, 'A wrong angle means a miss.'], ['So that areas are right', false, 'Conformal maps stretch areas slightly.'], ['So that it could be printed in colour', false, 'It’s about angles.']] }, practice: ['history'], tool: 'terms' },
			{ id: 'story', title: 'From Mercator to UTM', about: 'Four hundred years, step by step', parts: [
				{ explore: 'tale_utm', start: { which: 'Mercator’s map' } },
				{ text: 'No one person invented UTM. The map itself is mostly Lambert’s, Gauss’s and Krüger’s. The strips, the 500,000 and the 6° came from German and Soviet surveyors. The American army put those together with 0.9996, and made one system for the world.' },
			], check: { ask: 'Who published the formulas that made the projection practical, in 1912?', choices: [['Louis Krüger', true, 'It’s often called the Gauss–Krüger projection.'], ['Gerardus Mercator', false, 'He drew his map in 1569.'], ['The U.S. Army', false, 'They adopted UTM in 1947.']] }, practice: ['history', 'order'], tool: 'terms' },
			{ id: 'who', title: 'Who was first?', about: 'American tables and German photo maps', parts: [
				{ text: 'American histories say the U.S. Army Corps of Engineers developed UTM in the 1940s. The army adopted it in <b>1947</b>, and the other services in <b>1949</b>.' },
				{ text: 'In 2014, researchers in Germany’s military archive found photo maps of East Prussia and Estonia from about <b>1943 and 1944</b>. Each has “UTMREF” written on it, with a zone, a band and two letters, just as MGRS has today. They argue that the German military used it first, and that the Americans took over the lettering.' },
				{ text: 'The German version was different in one way: its scale at the centre was 1, and not 0.9996. And the office that made those maps lost its records, so nobody can say who designed it.' },
				{ text: 'Both can be partly right. The pieces were widely known, and both sides captured each other’s maps.' },
			], check: { ask: 'What’s the evidence that Germany used a UTM-like grid first?', choices: [['Photo maps from 1943 and 1944 with “UTMREF” on them', true, 'Found in an archive in 2014.'], ['A patent', false, 'None is known.'], ['Gauss’s notebooks', false, 'He worked out the projection, and not the zones.']] }, practice: ['history'], tool: 'terms' },
			{ id: 'choices', title: 'Why 6°, and why 0.9996', about: 'Choices that could have gone another way', parts: [
				{ list: ['<b>Why not wider zones?</b> The army had been using 9° ones with another projection. The errors at their edges were too large for guns.', '<b>Why not narrower?</b> Germany’s were 3°. They’re twice as accurate at the edges, or better, but you cross an edge twice as often.', '<b>Why 6°?</b> It was already used in the Soviet Union and Germany. It also matched the International Map of the World, whose sheets were 6° wide and numbered from 180°.'] },
				{ text: '<b>0.9996</b> balances the error. With 1 at the centre, everything off to the side is too long. At 0.9996, the centre is 4 parts in 10,000 too short, so the edges are less stretched. The two exact lines fall about 180 km out.' },
				{ explore: 'scale', start: { far: 180 } },
				{ text: 'The aim was to stay within about 1 part in 2,500 over most of each zone. In Canada, it does.' },
			], check: { ask: 'What would happen if the central scale were 1 instead of 0.9996?', choices: [['Every distance off the centre would be too long', true, 'And the edges would be worse than they are now.'], ['The map would have no error', false, 'You can’t flatten a ball without some.'], ['Zones would be wider', false, 'Their width is a separate choice.']] }, practice: ['scale', 'history'], tool: 'factor' },
			{ id: 'incanada', title: 'How it reached Canada’s maps', about: 'From a military overlay to everyone’s grid', parts: [
				{ text: 'Canada was a founding member of NATO, which took up UTM around 1951. The national topographic maps were partly the military’s work, so they carried the grid. Today’s 1:50,000 and 1:250,000 sheets are drawn <b>on</b> UTM, and the grid is printed over them in blue.' },
				{ text: 'The early sheets used NAD27. From the late 1980s, new editions changed to NAD83. In that change, many sheets were printed with the <b>wrong letters</b> for their 100 km squares. Natural Resources Canada has a page with the corrections. The eastings and northings are fine.' },
				{ text: 'For geologists, metres on the map were worth more than the letters. By the 1980s, most exploration reports gave UTM, often without saying which datum.' },
				{ explore: 'set_people', start: { which: 'William F. King' } },
			], check: { ask: 'What was wrong with many NAD83 map sheets?', choices: [['The two letters for the 100 km squares', true, 'The ordinary coordinates are right.'], ['The eastings', false, 'Those were fine.'], ['They were upside down', false, 'Only the letters were wrong.']] }, practice: ['history', 'mgrs'], tool: 'terms' },
		] },

		{ title: 'The shape of the earth', lessons: [
			{ id: 'shadow', title: 'How big is the earth?', about: 'Measured with a shadow', parts: [
				{ text: 'About 240 BCE, Eratosthenes ran the library at Alexandria, in Egypt. He’d heard that at noon on the longest day, the sun shone straight down a well in Syene, now Aswan. In Alexandria, it cast a shadow at about <b>7.2°</b>.' },
				{ explore: 'shadow', start: { angle: 7.2, far: 800 } },
				{ text: 'The sun’s rays are parallel. So the difference comes from the ground curving, and 7.2° is one-fiftieth of a circle. The earth must be 50 times as far around as the distance between the cities.' },
				{ text: 'He got 250,000 <i>stadia</i>. Nobody’s sure how long his stadion was, so his answer was anywhere from nearly perfect to about 15% too large. The method is exactly right.' },
			], check: { ask: 'Two towns are 555 km apart, north to south. At noon the sun is 5° higher in one. How far around is the earth?', choices: [['About 40,000 km', true, '5° is 1/72 of a circle, and 72 × 555 is 39,960.'], ['About 2,800 km', false, 'That’s 5 × 555.'], ['About 200,000 km', false, 'That’s 360 × 555.']] }, practice: ['round'], tool: 'degree' },
			{ id: 'flattened', title: 'It isn’t quite round', about: 'Newton, Lapland and the Andes', parts: [
				{ text: 'In 1687, Isaac Newton reasoned that a spinning earth should bulge at the equator. French measurements seemed to show the opposite, that it was longer from pole to pole.' },
				{ text: 'So in the 1730s, France sent two expeditions to measure one degree of latitude: one to <b>Lapland</b>, near the Arctic Circle, and one to what’s now <b>Ecuador</b>. If the earth is flattened, it curves less near the poles, so a degree there should be longer. It was. Newton was right.' },
				{ explore: 'flat', start: { times: '1' } },
				{ text: 'The earth is <b>21 km</b> shorter from centre to pole than from centre to equator. That’s 1 part in 298. You’d never see it, but ignore it and a map of Canada is off by kilometres.' },
			], check: { ask: 'Where is a degree of latitude longest?', choices: [['Near the poles', true, 'It curves less there: 111.7 km, against 110.6 at the equator.'], ['At the equator', false, 'That’s where a degree of longitude is longest.'], ['It’s the same everywhere', false, 'Only on a perfect ball.']] }, practice: ['earth'], tool: 'degree' },
			{ id: 'ellipsoids', title: 'Ellipsoids', about: 'A flattened ball, and two numbers', parts: [
				{ text: 'An <b>ellipsoid</b> is a ball flattened evenly. It takes two numbers: the radius at the equator, and how flat it is. (Older books say <b>spheroid</b>.)' },
				{ explore: 'ellipsoids', start: { id: 'clarke' } },
				{ text: 'Every country used to choose the one that fit its own land best. That’s why there are so many. Satellites gave us one that fits the whole earth, <b>GRS80</b>, in 1980.' },
				{ text: 'WGS84’s ellipsoid was meant to be the same as GRS80’s. A rounding difference makes it 0.1 mm different at the poles. You can forget about that. The <b>datums</b> are different for other reasons.' },
			], check: { ask: 'What two numbers describe an ellipsoid?', choices: [['Its radius at the equator, and its flattening', true, 'The rest can be worked out.'], ['Latitude and longitude', false, 'Those are places on it.'], ['Mass and volume', false, 'It’s only a shape.']] }, practice: ['earth'], tool: 'degree' },
			{ id: 'twolatitudes', title: 'What latitude really measures', about: 'Straight out of the surface, and not from the centre', parts: [
				{ text: 'On a perfect ball, a line straight up from the ground goes through the centre. On a flattened one, it misses. So there are two latitudes.' },
				{ explore: 'latitudes', start: { lat: 50 } },
				{ list: ['<b>Geodetic:</b> the angle of the line straight out of the ellipsoid. It’s the one on every map.', '<b>Geocentric:</b> the angle at the earth’s centre. Used in some physics and geophysics.'] },
				{ text: 'They agree at the equator and the poles. At 45°, they’re 0.19° apart, which is 21 km on the ground. If someone’s own formula is about 20 km off, this is a likely reason.' },
			], check: { ask: 'Which latitude does a GPS show?', choices: [['Geodetic', true, 'Like every map.'], ['Geocentric', false, 'It’s worked out inside, then converted.'], ['Magnetic', false, 'That’s a third thing, used for auroras.']] }, practice: ['earth'], tool: 'degree' },
			{ id: 'degrees', title: 'How long is a degree?', about: '111 km north, and it depends, east', parts: [
				{ explore: 'degree', start: { lat: 50 } },
				{ text: 'A degree of <b>latitude</b> is about 111 km everywhere. A degree of <b>longitude</b> is 111 km at the equator, 71 km at Regina, 56 km at the 60th parallel, and nothing at the pole.' },
				{ text: 'So you can’t use Pythagoras on degrees. At Regina, 0.01° north is 1,112 m, and 0.01° east is only 710 m. A “square” in degrees is a tall rectangle on the ground.' },
				{ text: 'For a rough sum, multiply the longitude difference by 111 km and by the cosine of the latitude.' },
			], check: { ask: 'At 60° north, about how long is a degree of longitude?', choices: [['56 km', true, 'The cosine of 60° is a half.'], ['111 km', false, 'That’s at the equator.'], ['67 km', false, 'That’s 111 × 60%. Use the cosine.']] }, practice: ['round', 'earth'], tool: 'degree' },
			{ id: 'triangulation', title: 'Triangulation', about: 'One measured line, and a lot of angles', parts: [
				{ text: 'Before satellites, measuring long distances over hills and rivers was slow and poor. Measuring <b>angles</b> was quick and very good. So surveyors measured one line, then did everything else with angles.' },
				{ explore: 'chain', start: { step: 1 } },
				{ text: 'Chains of triangles crossed whole continents. Stations went on hilltops, or on wooden towers in the bush. Lamps were sighted at night, when the air was steadier. Every so often a new baseline was measured, to check.' },
				{ text: 'Small errors still built up along each chain. That’s why old datums are <b>stretched unevenly</b>, and why one simple shift can’t fix NAD27.' },
			], check: { ask: 'In triangulation, what’s measured directly?', choices: [['One side, and all the angles', true, 'The other sides are worked out.'], ['Every side', false, 'That’s trilateration, which needed radio or lasers.'], ['Only angles', false, 'Without one length, you’d have the shape and not the size.']] }, practice: ['earth'], tool: 'cases' },
			{ id: 'history', title: 'Measuring the earth over time', about: 'From wells to satellites', parts: [
				{ explore: 'tale_size', start: { which: 'Eratosthenes' } },
				{ explore: 'set_people', start: { which: 'Gladys West' } },
			], check: { ask: 'What did satellites give geodesy that triangles couldn’t?', choices: [['The earth’s centre', true, 'Everything in orbit goes around it.'], ['Angles', false, 'Triangulation was very good at those.'], ['The first measure of its size', false, 'That’s over 2,000 years old.']] }, practice: ['order', 'earth'], tool: 'terms' },
		] },

		{ title: 'Datums', lessons: [
			{ id: 'datum', title: 'What a datum is', about: 'An ellipsoid, and where it’s put', parts: [
				{ text: 'An ellipsoid is only a shape. To give a place coordinates, you have to decide where that shape sits: where its centre is, and which way it’s turned. That’s a <b>datum</b>.' },
				{ explore: 'set_datumkinds', start: { which: 'Local' } },
				{ text: 'Move the ellipsoid, and the same rock gets a new latitude and longitude. The rock hasn’t moved. So two maps can both be right and disagree by 200 m.' },
				{ text: 'People also say <b>reference frame</b>. It’s much the same thing, for the modern kind: a datum made real by stations with measured coordinates.' },
			], check: { ask: 'You change a project from NAD27 to NAD83. What happened to the drill holes?', choices: [['Nothing. Only their numbers changed', true, 'They’re where they were drilled.'], ['They moved about 220 m', false, 'The steel’s in the same place.'], ['They moved about 1.5 m', false, 'Nothing moved.']] }, practice: ['datums'], tool: 'datum' },
			{ id: 'nad27', title: 'NAD27', about: 'A continent hung from a ranch in Kansas', parts: [
				{ text: 'The <b>North American Datum of 1927</b> uses Clarke’s ellipsoid from 1866. It’s pinned at one point: a bronze mark on <b>Meades Ranch</b>, in Kansas. Every other coordinate was worked out from there, triangle by triangle.' },
				{ text: 'It fit North America well. But its centre is over 200 m from the earth’s real one. And the farther you went from Kansas, the more the errors built up, by several metres in parts of Canada.' },
				{ text: 'You’ll meet it in anything from before about 1990: reports, claim maps, drill logs and older map sheets. Many don’t say so.' },
				{ explore: 'datum', start: { place: 'Regina' } },
			], check: { ask: 'A 1968 drill log gives UTM coordinates, with no datum. What should you assume?', choices: [['NAD27, until you can check', true, 'NAD83 didn’t exist until 1986.'], ['NAD83', false, 'It was 18 years away.'], ['WGS84', false, 'That came in the 1980s.']] }, practice: ['datums', 'shift'], tool: 'datum' },
			{ id: 'nad83', title: 'NAD83', about: 'The same idea, centred on the earth', parts: [
				{ text: 'By the 1970s, satellites had found the earth’s centre, and computers could work out a whole continent at once. The U.S., Canada and others redid everything: about 250,000 stations together. The result, in 1986, was the <b>North American Datum of 1983</b>.' },
				{ list: ['It uses the <b>GRS80</b> ellipsoid.', 'It was meant to be centred on the earth. Better measurements later showed its centre is about <b>2 m</b> off.', 'It’s <b>fixed to the North American plate</b>, so coordinates here hardly change.'] },
				{ text: 'That first version is now called <b>NAD83 (original)</b>. It was still built mostly from triangles, so it has errors of up to about a metre in places.' },
			], check: { ask: 'What’s the biggest difference between NAD27 and NAD83?', choices: [['NAD83 is centred on the earth, or nearly, and NAD27 is pinned to a spot in Kansas', true, 'And they use different ellipsoids.'], ['NAD83 is in metres', false, 'Either can be in metres or degrees.'], ['NAD27 is only for the U.S.', false, 'Canada used it for about 60 years.']] }, practice: ['datums'], tool: 'datum' },
			{ id: 'twoshifts', title: 'Why the shift is 220 m in UTM and 40 m in degrees', about: 'Different earths, different distances', parts: [
				{ text: 'This confuses nearly everyone. In Regina, NAD27 and NAD83 are about <b>226 m</b> apart in UTM, but only about <b>40 m</b> apart in latitude and longitude. Both are right.' },
				{ explore: 'twoways', start: { place: 'Regina' } },
				{ list: ['<b>In degrees,</b> the shift is from moving the ellipsoid.', '<b>In UTM,</b> there’s more. A northing is the distance from the equator along the ellipsoid. Clarke’s is flatter, and a slightly different size. So the same latitude is about 220 m farther from the equator on GRS80.'] },
				{ text: 'This is a handy clue. If old points are off by about 220 m north to south, they were plotted from <b>UTM</b>. If they’re off by only tens of metres, and mostly east to west, they were plotted from <b>degrees</b>.' },
			], check: { ask: 'In Regina, some old points plot about 40 m too far east, and hardly off in the north. What likely happened?', choices: [['NAD27 latitudes and longitudes were read as NAD83', true, 'In degrees, the shift there is mostly west.'], ['NAD27 UTM was read as NAD83', false, 'That would be about 220 m off to the south.'], ['The wrong zone', false, 'That’s hundreds of kilometres.']] }, practice: ['shift'], tool: 'datum' },
			{ id: 'wgs84', title: 'WGS84 and ITRF', about: 'What your phone uses', parts: [
				{ text: '<b>WGS84</b> is the American military’s datum, made for GPS. <b>ITRF</b> is the scientific one, kept by an international group. They’ve been lined up to within a few centimetres, so for most purposes they’re the same.' },
				{ text: 'NAD83 and WGS84 were meant to match, and in the 1980s nobody could tell them apart. Now we can. In Saskatchewan they differ by about <b>1.5 m</b>, and the gap is growing.' },
				{ explore: 'drift', start: { place: 'Regina', year: 2025 } },
				{ text: 'For a soil sample, it doesn’t matter. For lidar, property lines or a mine, it does. And be careful: much software treats them as the same, without telling you.' },
			], check: { ask: 'Your drone’s picture sits about 1.5 m from the survey points everywhere. What’s likely?', choices: [['One’s in WGS84 and the other’s in NAD83', true, 'It’s the right size, and the same everywhere.'], ['One’s in NAD27', false, 'That’s tens to hundreds of metres.'], ['Bad satellites', false, 'That wouldn’t be the same everywhere.']] }, practice: ['modern', 'shift'], tool: 'datum' },
			{ id: 'plates', title: 'The ground moves', about: 'Two centimetres a year, and why dates matter', parts: [
				{ text: 'North America is moving. In Saskatchewan, it’s about <b>2 cm a year</b> to the west-southwest, compared with the rest of the world. In ten years, that’s 20 cm.' },
				{ explore: 'drift', start: { place: 'Regina', year: 2050 } },
				{ list: ['<b>ITRF and WGS84</b> don’t follow any plate. So a post’s coordinates change every year, and need a date: an <b>epoch</b>, such as 2020.0.', '<b>NAD83</b> turns with the plate, so a post’s coordinates stay put. But it drifts away from GPS.'] },
				{ text: 'Neither is wrong. One is steady for a surveyor, and the other for a satellite. Australia moves 7 cm a year, and had to update its maps by 1.8 m so that phones would match.' },
			], check: { ask: 'Why do ITRF coordinates need a date?', choices: [['The ground moves, so they change', true, 'About 2 cm a year here.'], ['The satellites get replaced', false, 'That doesn’t change where a post is.'], ['The ellipsoid grows', false, 'It’s a fixed shape.']] }, practice: ['modern'], tool: 'datum' },
			{ id: 'csrs', title: 'NAD83(CSRS), versions and epochs', about: 'Canada’s improved NAD83', parts: [
				{ text: 'In the 1990s, Canada measured NAD83 again with GPS, from a network of pillars set in rock. The result is <b>NAD83(CSRS)</b>, for the Canadian Spatial Reference System. It’s good to centimetres, and includes height.' },
				{ text: 'It has <b>versions</b>, up to v8 in 2024, and provinces use different <b>epochs</b>:' },
				{ list: ['<b>Saskatchewan,</b> Quebec and New Brunswick: 1997', '<b>Alberta, Manitoba,</b> Ontario and most others: 2010', '<b>BC’s mainland</b> and Yukon: 2002'] },
				{ text: 'The difference between them is mostly in height, since the land’s still rising after the ice age. Sideways, it’s a centimetre or so on the Prairies.' },
				{ text: 'For exploration, “NAD83” is usually enough to say. For survey work, give it all: <b>NAD83(CSRS) v7, epoch 2010.0</b>.' },
			], check: { ask: 'What does CSRS add to NAD83?', choices: [['A much better measurement, by GPS', true, 'Centimetres, and not up to a metre.'], ['A new ellipsoid', false, 'It’s still GRS80.'], ['A new grid', false, 'UTM works on top of either.']] }, practice: ['modern'], tool: 'datum' },
			{ id: 'natrf', title: 'What’s replacing NAD83', about: 'NATRF2022, and another shift', parts: [
				{ text: 'The U.S. and Canada are replacing NAD83 with the <b>North American Terrestrial Reference Frame of 2022</b>, or <b>NATRF2022</b>. It’s centred properly on the earth, and turns with the plate.' },
				{ list: ['As of late 2026, Canada’s federal government planned to start using it in <b>early 2027</b>.', '<b>Provinces decide for themselves,</b> and are expected to by about 2030.', 'Coordinates will change by about <b>1 to 2 m</b>. In Saskatchewan, it’s about 1.5 m.', '<b>Canada’s geoid</b> will be updated as well.'] },
				{ text: 'So for some years there will be files in both. That’s like the change from NAD27, with one difference: 220 m is easy to see, and 1.5 m isn’t. Label everything.' },
				{ explore: 'tale_canada', start: { which: 'NATRF2022' } },
			], check: { ask: 'Why will the change to NATRF2022 be harder to catch than NAD27 to NAD83?', choices: [['It’s only 1 to 2 m, so mistakes won’t stand out', true, 'They’ll look like ordinary GPS error.'], ['It’s secret', false, 'It’s well published.'], ['It changes the zones', false, 'UTM works the same way on it.']] }, practice: ['modern'], tool: 'datum' },
			{ id: 'converting', title: 'Converting between datums', about: 'Three numbers, seven numbers or a grid file', parts: [
				{ explore: 'set_convert', start: { which: 'A grid file' } },
				{ text: 'For NAD27 in Canada, use <b>NTv2</b>, the national grid file. Software may also offer a list of “NAD27 to WGS84” choices with numbers in brackets. Many of those are three-number shifts for another country, or for one region.' },
				{ list: ['<b>QGIS</b> may ask which to use. Pick the one with the best accuracy for your area, and let it download the grid.', '<b>The <a href="/coordinate-converter/">Coordinate Converter</a></b> uses NTv2’s numbers, and takes lists.', '<b>Check one point you know,</b> every time.'] },
				{ text: '<b>Setting</b> a file’s datum and <b>converting</b> it are different. Setting fixes a wrong label, and changes no numbers. Converting changes the numbers. First set it right, and then convert.' },
			], check: { ask: 'A file’s numbers are NAD27, but it’s labelled NAD83. What do you do first?', choices: [['Set its label to NAD27', true, 'Then convert it to NAD83.'], ['Convert it to NAD83', false, 'The software thinks it’s NAD83 already, so nothing would change.'], ['Convert it to NAD27', false, 'That would shift numbers that are already in it.']] }, practice: ['datums', 'errors'], tool: 'mismatch' },
			{ id: 'which', title: 'Working out an unlabelled datum', about: 'Dates, known points and the size of the gap', parts: [
				{ list: ['<b>Date.</b> Before about 1988, it’s NAD27. From then to the late 1990s, it could be either.', '<b>The base map.</b> If points were read off an NTS sheet, look up that sheet’s datum.', '<b>Something you can see.</b> Plot a few holes, roads or shorelines on a satellite picture, both ways.', '<b>Overlap.</b> If a newer survey has any of the same points, subtract.'] },
				{ heading: 'In Saskatchewan, newer minus older' },
				{ list: ['About <b>+220 m north, and 15 to 70 m west:</b> NAD27 to NAD83, in UTM.', '<b>1 to 2 m:</b> NAD83 to WGS84.', '<b>Around 400 km east or west:</b> a zone.', '<b>Different for every point:</b> not a datum. Look for typing mistakes, or poor surveying.'] },
				{ text: 'Write down how you decided. “Assumed NAD27: fits the 1971 road” is worth a lot to the next person.' },
			], check: { ask: 'Six holes are resurveyed. New minus old is +223, +221, +224, +222, +223 and +12 m north. What’s going on?', choices: [['Five are in NAD27. The sixth is different, so check it', true, 'It may have been converted already, or mistyped.'], ['All are in NAD27, with one good survey', false, 'The datum shift doesn’t skip a hole.'], ['All are in NAD83', false, 'Then they’d be within metres.']] }, practice: ['shift', 'errors'], tool: 'mismatch' },
			{ id: 'canada', title: 'Canada’s datums over time', about: 'From King Mountain to satellites', parts: [
				{ explore: 'tale_canada', start: { which: 'First triangles' } },
				{ explore: 'set_na', start: { which: 'NAD27' } },
				{ text: 'The Prairies had been surveyed long before any of this. The Dominion Land Survey is tied to posts in the ground, and not to a datum. The <a href="/guides/land-survey/">Land Survey Guide</a> covers that.' },
			], check: { ask: 'How was most of Canada’s north first tied to the south?', choices: [['Radio signals timed from aircraft', true, 'Shoran, from 1949 to 1957.'], ['Triangles across the tundra', false, 'It was too large and too hard to reach.'], ['Dog sleds and tapes', false, 'Distances were far too long.']] }, practice: ['order', 'datums'], tool: 'terms' },
			{ id: 'others', title: 'Datums elsewhere', about: 'Europe, Britain, Japan and Australia', parts: [
				{ explore: 'set_world', start: { which: 'ED50' } },
				{ text: 'Work abroad brings its own. Most countries have an old local datum and a new one centred on the earth, just as we do. Gaps of 100 to 1,000 m are common.' },
				{ text: 'The best-known example is at Greenwich. Stand on the brass line at the observatory, and GPS says you’re about 102 m west of zero.' },
			], check: { ask: 'You’re given drill collars in South America, in “UTM 19S”. What should you ask?', choices: [['Which datum', true, 'Several old ones are still in use there, hundreds of metres from WGS84.'], ['Whether it’s in metres', false, 'UTM always is.'], ['Nothing', false, 'The zone isn’t enough.']] }, practice: ['datums'], tool: 'cases' },
		] },

		{ title: 'Heights', lessons: [
			{ id: 'heights', title: 'Ellipsoid, geoid and ground', about: 'What h, H and N are', parts: [
				{ text: '“Above sea level” sounds simple, until you’re 1,000 km from a sea. You need a surface that carries on under the land. There are two, and they’re tens of metres apart.' },
				{ explore: 'heights', start: { place: 'Regina' } },
				{ list: ['<b>h, ellipsoid height:</b> above the smooth ellipsoid. It’s what GPS measures.', '<b>H, orthometric height:</b> above the geoid. It’s “above sea level”, and it’s what maps show.', '<b>N, geoid height:</b> how far the geoid is above the ellipsoid. In Canada it’s nearly always below zero.'] },
				{ text: '<b>h = H + N</b>, so <b>H = h − N</b>. In Regina, the ground is at 577 m and N is about −19, so GPS gives about 558.' },
			], check: { ask: 'GPS gives h = 480 m, and N is −22 m. What’s the height above sea level?', choices: [['502 m', true, '480 − (−22). Taking away a number below zero adds.'], ['458 m', false, 'That adds N. It should be taken away.'], ['480 m', false, 'That’s from the ellipsoid.']] }, practice: ['heights'], tool: 'height' },
			{ id: 'geoid', title: 'The geoid', about: 'A lumpy sea level, made by gravity', parts: [
				{ text: 'Gravity isn’t the same everywhere. Dense rock pulls slightly harder, and water heaps up toward it. So even with no tides or wind, the sea would have broad rises and dips, up to about <b>100 m</b> high across the world.' },
				{ text: 'The <b>geoid</b> is that surface, carried on under the continents. It’s the real meaning of level: a ball placed on it wouldn’t roll, and water wouldn’t flow.' },
				{ explore: 'heights', start: { place: 'Churchill' } },
				{ text: 'Canada’s lowest part is <b>Hudson Bay</b>, at about −48 m. Some of that is left from the weight of the ice sheet, which pushed rock aside that hasn’t all flowed back. The rest is from deep in the mantle.' },
			], check: { ask: 'Why isn’t the geoid a smooth ellipsoid?', choices: [['Gravity varies, because the earth’s rock does', true, 'So “level” is slightly bumpy.'], ['Waves', false, 'It’s what the sea would be without them.'], ['Mountains stick up through it', false, 'It’s under them.']] }, practice: ['heights', 'vertical'], tool: 'height' },
			{ id: 'vertical', title: 'Canada’s two height datums', about: 'CGVD28 and CGVD2013', parts: [
				{ explore: 'set_vertical', start: { which: 'CGVD28' } },
				{ text: '<b>CGVD28</b> took the sea as zero at five tide gauges, on both coasts. But the sea isn’t level: the Pacific side stands higher than the Atlantic. Forcing them both to zero tilted the whole country’s heights.' },
				{ text: '<b>CGVD2013</b> is a geoid model instead. The change depends on where you are:' },
				{ list: ['Halifax: 64 cm lower', 'Regina: about 33 cm lower', 'Edmonton: 4 cm lower', 'Calgary: about 12 cm higher'] },
				{ text: 'Not everyone has moved, so for anything about floods, drainage or groundwater, <b>ask which one</b>. 33 cm can turn a slope around.' },
			], check: { ask: 'Two wells in Regina were levelled years apart, one in each datum. Their water levels look 30 cm different. What should you suspect?', choices: [['The datums', true, 'They’re about 33 cm apart there.'], ['Water flowing between them', false, 'Maybe, but not until the heights agree.'], ['The tide', false, 'Not in Regina.']] }, practice: ['vertical'], tool: 'height' },
			{ id: 'levelling', title: 'Levelling and GPS heights', about: 'Two ways to get a height', parts: [
				{ list: ['<b>Levelling:</b> a level sight to a rod behind, then to one ahead. Take one reading from the other, move on, and repeat. Slow, and good to millimetres over short distances.', '<b>GPS:</b> gives h. Take away N from a geoid model. Quick, and good to a few centimetres with good equipment.', '<b>Handheld GPS:</b> off by 10 m or more in height, often two or three times worse than its position.', '<b>Lidar:</b> good to about 10 cm, over a whole landscape.'] },
				{ text: 'For drill collars, it’s often better to take the height from <b>lidar</b> at a good GPS position than to trust the GPS’s own height.' },
				{ text: 'A phone’s height may come from GPS, air pressure or a map. Apps don’t always say which, or whether they’ve used a geoid.' },
			], check: { ask: 'All your GPS collar heights are about 20 m below the lidar. Why?', choices: [['They’re from the ellipsoid, with no geoid model', true, 'N is about −20 m there.'], ['The lidar’s wrong', false, 'It’s good to about 10 cm.'], ['The ground sank', false, 'Not by 20 m.']] }, practice: ['heights', 'vertical'], tool: 'height' },
			{ id: 'rebound', title: 'Land that’s still rising', about: 'The ice sheet’s slow release', parts: [
				{ text: 'The last ice sheet was about 3 km thick over Hudson Bay, and it pushed the crust down by hundreds of metres. The ice was gone by about 7,000 years ago, and the land is still coming back up. That’s <b>glacial rebound</b>.' },
				{ list: ['<b>Churchill</b> rises about 1 cm a year.', '<b>Northern Saskatchewan</b> rises by a few millimetres a year.', '<b>South of the Great Lakes,</b> the land is slowly sinking.'] },
				{ text: 'So heights have a date, just as positions do. It’s the main reason NAD83(CSRS) needs epochs at all. The <a href="/guides/geomorphology/">Geomorphology Guide</a> has more on old shorelines.' },
				{ explore: 'cases_otherplaces', start: { which: 'Churchill' } },
			], check: { ask: 'A harbour in Churchill was built 100 years ago. What’s happened to its depth?', choices: [['About a metre shallower', true, '1 cm a year, for 100 years. Rising seas take some of that back.'], ['About a metre deeper', false, 'The land’s rising, not sinking.'], ['Nothing', false, 'It’s one of the fastest-rising places on the continent.']] }, practice: ['vertical'], tool: 'cases' },
		] },

		{ title: 'Compared with other systems', lessons: [
			{ id: 'latlon', title: 'UTM and latitude and longitude', about: 'Metres or degrees', parts: [
				{ list: ['<b>Latitude and longitude:</b> one system for the whole world, with no zones. Good for sharing a place, flying, sailing and web maps.', '<b>UTM:</b> in metres. Good for measuring, planning and working within one area.'] },
				{ text: 'They’re two ways to write the same point, and converting between them is exact. So there’s <b>no loss</b> in going back and forth, as long as the datum stays the same.' },
				{ explore: 'degree', start: { lat: 55 } },
				{ text: 'For degrees, five decimals is about a metre. Use plain decimals rather than minutes and seconds, and keep the minus sign on the longitude.' },
			], check: { ask: 'Converting latitude and longitude to UTM and back loses how much accuracy?', choices: [['None worth mentioning', true, 'It’s only a formula, if the datum stays the same.'], ['About 40 cm in a kilometre', false, 'That’s about distances on the grid, not positions.'], ['About 220 m', false, 'That’s if you change the datum by mistake.']] }, practice: ['systems'], tool: 'grids' },
			{ id: 'dls', title: 'UTM and the Dominion Land Survey', about: 'Numbers worked out, and posts in the ground', parts: [
				{ text: 'The Prairies already had a grid: townships, sections and LSDs. It’s a very different kind of thing.' },
				{ list: ['<b>UTM is worked out.</b> It’s a formula on a datum, and it doesn’t care what’s on the ground.', '<b>The DLS was marked.</b> The post is the corner, even if it’s in the wrong place.', '<b>UTM gives a point.</b> An LSD is a square about 400 m across.', '<b>UTM’s lines are straight.</b> The DLS follows true north, and jogs at correction lines.', '<b>The DLS has legal force.</b> Titles and leases are written in it.'] },
				{ text: 'So grid roads aren’t parallel to UTM lines on a map. East of 105°, UTM’s lines lean to the right of the roads, and west of it, to the left. At 108°, it’s more than 2°.' },
				{ text: 'The <a href="/guides/land-survey/">Land Survey Guide</a> goes through the DLS in full. To convert, use the <a href="/coordinate-converter/">Coordinate Converter</a>.' },
			], check: { ask: 'A UTM coordinate and a section post disagree about a property’s corner. Which wins?', choices: [['The post', true, 'Where it was set is the legal corner.'], ['The coordinate', false, 'It only describes where someone measured.'], ['The average', false, 'The law doesn’t work that way.']] }, practice: ['systems'], tool: 'systems' },
			{ id: 'mgrs', title: 'MGRS', about: 'UTM with letters', parts: [
				{ text: 'The <b>Military Grid Reference System</b> is UTM written in a shorter way. The large digits are swapped for two letters, which name a <b>100 km square</b>.' },
				{ explore: 'military', start: { part: '1' } },
				{ text: 'After that, the digits are split down the middle: half are east, and half are north. Fewer digits means a larger square.' },
				{ explore: 'digits', start: { digits: 3 } },
				{ text: 'Cut digits off rather than rounding, because the reference is for a <b>square</b>, named by its southwest corner. Search and rescue teams and the military use it, and the American <b>National Grid</b> is the same thing.' },
			], check: { ask: 'How big a square is 13U ER 273 868?', choices: [['100 m', true, 'Three digits each.'], ['1 m', false, 'That takes five digits each.'], ['10 m', false, 'That takes four digits each.']] }, practice: ['mgrs'], tool: 'read' },
			{ id: 'letters', title: 'How the MGRS letters work', about: 'Columns go east, and rows go north', parts: [
				{ explore: 'letters', start: { place: 'Regina' } },
				{ list: ['<b>First letter: the column.</b> A to H in one zone, J to R in the next, S to Z in the third, and then A again.', '<b>Second letter: the row.</b> A to V going north, then over again every 2,000 km. In even zones, it starts at F.', '<b>I and O</b> are never used.'] },
				{ text: 'The same two letters come up again far away, so the zone and band have to go in front. Without them, the next match is over 1,000 km off, so on one map sheet it’s safe to leave them out.' },
				{ text: 'Many of Canada’s NAD83 map sheets were printed with the wrong letters. If yours don’t match a GPS, check Natural Resources Canada’s list.' },
			], check: { ask: 'Zone 13’s squares start with the letters A to H. What about zone 14’s?', choices: [['J to R', true, 'The next set, without O.'], ['A to H', false, 'It changes from zone to zone, so that neighbours differ.'], ['S to Z', false, 'That’s zone 15.']] }, practice: ['mgrs'], tool: 'read' },
			{ id: 'othergrids', title: '3TM, 10TM and MTM', about: 'UTM’s relatives in Canada', parts: [
				{ text: 'These are all the same projection as UTM, with different choices. Narrower strips mean less error. One wide strip means no edges.' },
				{ explore: 'set_grids', start: { which: 'Alberta 3TM' } },
				{ explore: 'ways', start: { place: 'Calgary' } },
				{ text: 'If a file from Alberta has small eastings, or some below zero, it’s 3TM. If eastings in Ontario or Quebec are near 300,000 and don’t fit UTM, try MTM.' },
			], check: { ask: 'Why do cities often use 3° strips instead of UTM?', choices: [['Distances are closer to true', true, 'The scale is 0.9999 at the centre, so 10 cm in a kilometre and not 40.'], ['They’re easier to spell', false, 'It’s about accuracy.'], ['They need no datum', false, 'They need one too.']] }, practice: ['systems'], tool: 'grids' },
			{ id: 'cones', title: 'Cones and web maps', about: 'For whole countries, and for screens', parts: [
				{ text: 'For something wide from east to west, such as Canada, a <b>cone</b> fits better than a cylinder. The <b>Lambert conformal conic</b> touches along two parallels: 49° and 77°, for national maps. Between them, lengths are within a few percent.' },
				{ text: 'To compare areas, use an <b>equal-area</b> map instead, such as Albers. No map keeps both shapes and areas.' },
				{ explore: 'stretch', start: { lat: 60 } },
				{ text: '<b>Web Mercator</b> is what Google and most web maps use. It’s in “metres”, but at 60° north they’re half as long as real ones. Never measure or make a buffer in it. Its code is EPSG:3857.' },
			], check: { ask: 'You make a 100 m buffer in Web Mercator, at 60° north. How wide is it on the ground?', choices: [['About 50 m', true, 'Everything’s drawn twice as long there.'], ['100 m', false, 'Only at the equator.'], ['About 200 m', false, 'It’s the other way.']] }, practice: ['systems'], tool: 'grids' },
			{ id: 'mines', title: 'Mine grids and local grids', about: 'A grid for one place', parts: [
				{ text: 'Many mines use a grid of their own. It might be turned so that the ore runs along “north”, start at 10,000, and have 5,000 m added to heights so that nothing underground is below zero.' },
				{ list: ['It makes <b>sections and mine plans</b> simple.', 'It’s true to the <b>ground</b>, with no scale factor.', '“Mine north” can be <b>any direction</b>. An azimuth of 090° may not be east.'] },
				{ text: 'To get to UTM, you need at least two points known in both, or the official sums: a turn, a shift and a scale. <b>Find those before the mine closes.</b> Plenty of old mines have good drilling that nobody can place.' },
				{ text: 'Cut lines on exploration properties are the same idea: line 12+00 E, station 3+50 N. The <a href="/guides/maps/">Maps and GIS Guide</a> shows how to line up an old map.' },
			], check: { ask: 'An old mine’s report gives a hole at 10,250 E, 9,800 N. What do you need?', choices: [['A few points known in both the mine grid and UTM', true, 'Then you can work out the turn and the shift.'], ['The zone', false, 'It isn’t UTM.'], ['Nothing. Add 500,000', false, 'It’s probably turned as well as moved.']] }, practice: ['systems'], tool: 'systems' },
			{ id: 'choosing', title: 'Choosing a system', about: 'What to use, and when', parts: [
				{ list: ['<b>One property or map sheet:</b> UTM.', '<b>A lease, title or licence:</b> the land survey, plus UTM for the exact spot.', '<b>Sharing one place by phone:</b> latitude and longitude.', '<b>Search and rescue on foot:</b> UTM or MGRS, whichever they use.', '<b>All of Alberta:</b> 10TM.', '<b>All of Canada:</b> Lambert’s cone, or Albers for areas.', '<b>An engineering site:</b> a local or ground grid, tied to UTM.'] },
				{ explore: 'ways', start: { place: 'Regina' } },
				{ text: 'For all of Saskatchewan, many people stretch zone 13 over the whole province. At the west edge, lengths are about 0.1% too long. That’s fine for a picture, and not for a survey.' },
			], check: { ask: 'You need the area of every forest fire in Canada. Which kind of map?', choices: [['An equal-area one, such as Albers', true, 'It keeps areas right everywhere.'], ['Web Mercator', false, 'Northern fires would be several times too large.'], ['UTM', false, 'They’re spread over 16 zones.']] }, practice: ['systems'], tool: 'systems' },
		] },

		{ title: 'Working with coordinates', lessons: [
			{ id: 'epsg', title: 'EPSG codes', about: 'One number for the whole system', parts: [
				{ text: 'An <b>EPSG code</b> is a number for one exact system: the datum, the projection and the units. Oil companies’ surveyors in Europe started the list, and now nearly all mapping software uses it.' },
				{ explore: 'epsg', start: { zone: '13' } },
				{ list: ['<b>326</b> and the zone: WGS84, north', '<b>269</b> and the zone: NAD83 (original)', '<b>267</b> and the zone: NAD27', '<b>4326:</b> WGS84, in degrees', '<b>3857:</b> Web Mercator'] },
				{ text: 'Give the code along with the words. If they don’t match, someone will notice.' },
			], check: { ask: 'What’s EPSG:26713?', choices: [['NAD27, UTM zone 13', true, '267 is NAD27, and 13 is the zone.'], ['NAD83, UTM zone 13', false, 'That’s 26913.'], ['WGS84, UTM zone 13', false, 'That’s 32613.']] }, practice: ['codes'], tool: 'zone' },
			{ id: 'spreadsheets', title: 'Coordinates in a spreadsheet', about: 'Useful formulas, and ways to lose data', parts: [
				{ heading: 'Formulas' },
				{ list: ['<b>Zone:</b> =INT((longitude + 180) / 6) + 1', '<b>Central meridian:</b> =zone * 6 − 183', '<b>Distance:</b> =SQRT((E2 − E1)^2 + (N2 − N1)^2)', '<b>Grid bearing:</b> =MOD(DEGREES(ATAN2(N2 − N1, E2 − E1)), 360)', '<b>Rough convergence:</b> =(longitude − central) * SIN(RADIANS(latitude))'] },
				{ text: 'Excel’s ATAN2 takes the <b>x</b> value first, so for a bearing from north you give it north and then east. Most programming languages do the opposite. Test it on a point due east: the answer should be 90.' },
				{ heading: 'Quick checks' },
				{ list: ['Sort by easting, then by northing, and look at both ends.', 'Make a scatter plot. A stray point shows at once.', 'Count digits: =LEN(INT(easting)) should be 6, and 7 for northing.'] },
			], check: { ask: 'You sort a list by northing, and one is 558,680. The rest are about 5,586,000. What happened?', choices: [['A digit was dropped', true, 'It has six digits, and not seven.'], ['It’s in the southern hemisphere', false, 'Those go up to 10,000,000.'], ['It’s in another zone', false, 'That changes northing by only some kilometres.']] }, practice: ['errors', 'distances'], tool: 'distance' },
			{ id: 'mistakes', title: 'Common mistakes', about: 'And how each one looks on a map', parts: [
				{ explore: 'set_mistakes', start: { which: 'NAD27 plotted as NAD83' } },
				{ text: 'The pattern matters more than the size. <b>All points off by the same amount</b> is a system problem: a datum, zone or setting. <b>One point off</b> is a typing mistake. <b>Every point off differently</b> is poor measuring, or an old map that was lined up badly.' },
				{ text: 'The tool <b>Compare two coordinates</b> checks for most of these. Give it the same spot from two sources.' },
			], check: { ask: 'All of a list plots in Asia, in the right shape. What’s missing?', choices: [['The minus sign on the longitudes', true, 'They’ve gone to the other side of the world.'], ['The datum', false, 'That’s metres, not continents.'], ['The elevation', false, 'That doesn’t move a point sideways.']] }, practice: ['errors'], tool: 'mismatch' },
			{ id: 'places', title: 'Notable Saskatchewan places', about: 'Where you can see it here', parts: [
				{ explore: 'cases_places', start: { which: 'The 108th meridian' } },
			], check: { ask: 'Why does one benchmark in Regina have two heights?', choices: [['They’re in two height datums', true, 'CGVD28 and CGVD2013, 33 cm apart.'], ['It was moved', false, 'It’s one mark, in one place.'], ['One’s in feet', false, 'Both are in metres.']] }, practice: ['cases-places'], tool: 'cases' },
			{ id: 'otherplaces', title: 'Notable places outside Saskatchewan', about: 'From King Mountain to Greenwich', parts: [
				{ explore: 'cases_otherplaces', start: { which: 'Laufenburg Bridge' } },
			], check: { ask: 'What went wrong at Laufenburg?', choices: [['A height correction was made the wrong way', true, 'So 27 cm became 54.'], ['Nobody knew the two countries’ heights differed', false, 'They knew, and allowed for it.'], ['The river rose', false, 'It was in the sums.']] }, practice: ['cases-otherplaces'], tool: 'cases' },
			{ id: 'glossary', title: 'Terminology', about: 'Pairs that are easily confused', parts: [
				{ list: ['<b>UTM</b> and <b>datum:</b> the grid, and the earth it’s drawn on. You need both.', '<b>Ellipsoid</b> and <b>datum:</b> a shape, and a shape put in place.', '<b>Ellipsoid</b> and <b>geoid:</b> smooth and made by a formula, or bumpy and made by gravity.', '<b>Zone</b> and <b>band:</b> which strip, and how far north in it.', '<b>Convergence</b> and <b>declination:</b> true north to grid north, and true north to magnetic north.', '<b>Scale</b> and <b>scale factor:</b> 1:50,000 is how much smaller the map is. 0.9996 is how much it’s stretched.', '<b>Set</b> and <b>convert:</b> fix the label, or change the numbers.', '<b>NAD83</b> and <b>WGS84:</b> about 1.5 m apart here, and growing.'] },
				{ text: 'The rest are in the glossary, under Tools.' },
			], check: { ask: 'Someone says “it’s in UTM, so it’s fine”. What’s missing?', choices: [['The datum and the zone', true, 'UTM is only the grid.'], ['The scale', false, 'Coordinates don’t need a map’s scale.'], ['The declination', false, 'That’s for a compass.']] }, practice: ['terms'], tool: 'terms' },
		] },
	];
	const LIST = PARTS.flatMap(({ lessons }) => lessons);
	return { PARTS, LIST, find: id => LIST.find(lesson => lesson.id === id) };
})();
