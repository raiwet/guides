// The lessons, in order. Nothing here touches the page.
//   id, title, about     about is the line under its name in the list
//   parts                what's in it, top to bottom: { text }, { heading }, { list } or
//                        { explore, start }: something to play with, from explorers.js
//   check                a question at the end: ask, and choices as [text, isRight, why]
//   practice, tool       the kinds of problem, and the tool, that go with it
const Lessons = (function () {
	const PARTS = [
		{ title: 'Reading a map', lessons: [
			{ id: 'what', title: 'What a map is', about: 'A picture that leaves nearly everything out', parts: [
				{ text: 'A map as big and detailed as the world would be no use to anyone. So every map <b>leaves out nearly everything</b>, and keeps what somebody needed. A road map doesn’t show rock. A geology map barely shows roads.' },
				{ text: 'So the first question isn’t “Is it right?” but <b>“What’s it for?”</b>' },
				{ heading: 'Read these first' },
				{ list: ['<b>Title:</b> what, and where', '<b>Date:</b> trails and buildings don’t last. Hills do', '<b>Scale:</b> how much smaller than life', '<b>Datum and grid:</b> what its numbers mean', '<b>Legend:</b> what the colours mean', '<b>Who made it</b>, and what they wanted you to think'] },
				{ text: 'It takes ten seconds. Hardly anyone does it.' },
			], check: { ask: 'Your map shows a trail, and you’re standing in thick bush. What’s the first thing to check on the map?', choices: [['Its date', true, 'Trails grow over in twenty years.'], ['Its colours', false, 'They won’t tell you when.'], ['Its size', false, 'It won’t help you here.']] }, practice: ['terms', 'what'], tool: 'terms' },
			{ id: 'scale', title: 'Scale', about: 'How far is a centimetre?', parts: [
				{ text: '<b>1:50,000</b> means that one of anything on the map is 50,000 of it on the ground. One centimetre’s 50,000 cm, or 500 m. Drop two zeros, and you’ve got metres for each centimetre.' },
				{ explore: 'scale', start: { scale: '50000' } },
				{ text: 'The words are backwards from what you’d think. A <b>large-scale</b> map shows a small place in lots of detail. A small-scale one shows a province. It’s the size of the <b>things on it</b> that’s large.' },
				{ text: 'Scale also tells you <b>how much to trust it</b>. A pencil line on a 1:250,000 map is 125 m wide. Zooming in on a screen doesn’t make it any better.' },
			], check: { ask: 'On a 1:20,000 map, a creek’s 6 cm from your camp. How far’s the walk?', choices: [['1.2 km', true, '1 cm is 200 m.'], ['120 m', false, 'You’ve slipped a zero.'], ['12 km', false, 'You’ve slipped a zero.']] }, practice: ['scale', 'other'], tool: 'scale' },
			{ id: 'coords', title: 'Latitude and longitude', about: 'Angles, not distances', parts: [
				{ text: '<b>Latitude</b>’s how far north of the equator you are, and <b>longitude</b>’s how far west of Greenwich, near London. They’re <b>angles</b>, in degrees. Regina’s at about 50.45° N, 104.62° W.' },
				{ list: ['<b>West is a minus:</b> 104.62° W is −104.62. Forget it, and Saskatchewan’s in China', '<b>Latitude first,</b> when people write it. But lots of software wants longitude first', '<b>Minutes and seconds:</b> 60 minutes in a degree, and 60 seconds in a minute. 50° 27′ is 50.45°, not 50.27°'] },
				{ explore: 'degree', start: { lat: 50 } },
				{ text: 'Because a degree’s length changes, you can’t use a ruler on them. For distances, use a grid in metres.' },
			], check: { ask: 'What’s 52° 30′ in plain degrees?', choices: [['52.5°', true, '30 out of 60 is a half.'], ['52.3°', false, 'There are 60 minutes, not 100.'], ['52.03°', false, 'There are 60 minutes, not 1,000.']] }, practice: ['dms', 'coords'], tool: 'utm' },
			{ id: 'exact', title: 'How many decimals?', about: 'Five’s plenty', parts: [
				{ explore: 'exact', start: { many: 5 } },
				{ text: 'Your phone will hand you nine decimals. The last four are noise. Copying them all makes it look as if somebody surveyed it with a laser.' },
				{ list: ['<b>Degrees:</b> 5 decimals', '<b>UTM from a phone:</b> whole metres', '<b>UTM from a survey:</b> two decimals, and say who surveyed it'] },
				{ text: 'Go the other way, too. A point given as “50.4, −104.6” might be kilometres out. So don’t mark it as if it’s a drill hole.' },
			], check: { ask: 'A sample’s listed at 55.10, −105.28. How well do you know where it is?', choices: [['To about half a kilometre', true, 'Two decimals is steps of a kilometre.'], ['To about a metre', false, 'That needs five decimals.'], ['Exactly', false, 'Nothing’s known exactly.']] }, practice: ['exact'], tool: 'exact' },
			{ id: 'contours', title: 'Contours', about: 'The shape of the land, in lines', parts: [
				{ text: 'A contour joins places at <b>one height</b>. Walk along it, and you never go up or down.' },
				{ explore: 'hills', start: { step: '10' } },
				{ list: ['<b>Close together</b> is steep, and far apart’s gentle', '<b>Closed rings</b> are hills. If they have little ticks pointing in, they’re pits', '<b>In a valley, they point upstream</b>', 'Every fifth one’s thicker, and has its height on it'] },
				{ text: 'The gap between lines is the <b>contour interval</b>. It’s in the margin. On Canada’s old sheets it might be in feet, so look. The <a href="/guides/geomorphology/">Geomorphology Guide</a> has more on reading land from them.' },
			], check: { ask: 'V-shaped contours point north. The numbers get bigger to the north. What is it?', choices: [['A valley, running down to the south', true, 'They point upstream, and up is north.'], ['A ridge', false, 'On a ridge, they’d point downhill.'], ['A flat', false, 'There’d be hardly any lines.']] }, practice: ['contour'], tool: 'scale' },
			{ id: 'north', title: 'Three norths', about: 'Where a compass really points', parts: [
				{ list: ['<b>True north:</b> the North Pole', '<b>Magnetic north:</b> where a compass points, somewhere in the Arctic Ocean, and moving', '<b>Grid north:</b> straight up along the map’s grid lines'] },
				{ explore: 'norths', start: { place: 'regina', way: 45 } },
				{ text: 'The gap between true and magnetic is <b>declination</b>. It’s east all over Saskatchewan, and it’s shrinking by about a tenth of a degree a year. A map from the 1980s has it wrong by several degrees.' },
				{ text: '<b>True = compass + declination</b>, with east as a plus. Better still, <b>set it on your compass</b> at the start of the season, and forget about it. Then write in your notebook that you did.' },
				{ text: 'Being 1° off is about 17 m in every kilometre. And keep your hammer, truck and phone well away. In iron formation, a compass is no use at all.' },
			], check: { ask: 'Declination’s 9° east, and your compass isn’t set. It reads 120°. What’s the true bearing?', choices: [['129°', true, 'True = compass + east.'], ['111°', false, 'That’s the wrong way.'], ['120°', false, 'Only if declination were zero.']] }, practice: ['bearing', 'north'], tool: 'compass' },
			{ id: 'gps', title: 'GPS, and what it can’t do', about: 'A good guess, once a second', parts: [
				{ text: 'Satellites call out the time. Your receiver works out how long each call took to arrive, and so <b>how far away each one is</b>. With four or more, it can say where you are.' },
				{ explore: 'gps', start: { kind: 'phone' } },
				{ list: ['It needs <b>sky</b>. It doesn’t need cell service: your map picture does', 'It’s worse beside cliffs and under wet trees', '<b>Heights</b> are two or three times worse than positions', '<b>It can’t tell which way you’re facing</b> until you move', 'Check the <b>datum and units</b> in the settings. Somebody’s changed them'] },
				{ text: 'On the first day of every job, stand on a spot with known coordinates and compare. It catches nearly everything.' },
			], check: { ask: 'You’re picking up drill collars for a resource. What do you use?', choices: [['Corrected GPS, on a pole', true, 'A few centimetres, and good heights.'], ['A phone', false, 'It could be 5 m out, and more in height.'], ['A tape from the last hole', false, 'Every mistake adds to the next.']] }, practice: ['gps'], tool: 'exact' },
		] },
		{ title: 'Coordinates and projections', lessons: [
			{ id: 'datums', title: 'Datums', about: 'Same numbers, different place', parts: [
				{ text: 'To give something coordinates, you need somewhere to <b>measure from</b>: a shape for the earth, pinned down somewhere. That’s a <b>datum</b>. Change the datum, and the same spot gets different numbers.' },
				{ explore: 'datum', start: { kind: 'nad27' } },
				{ text: 'If you remember one thing from this guide, make it this: <b>coordinates without a datum aren’t finished.</b>' },
				{ heading: 'Two buttons that people mix up' },
				{ list: ['<b>Set</b> (or define, or assign): tells the software what the numbers <b>already are</b>. Nothing’s changed', '<b>Convert</b> (or reproject, or export as): works out <b>new numbers</b> for the same place'] },
				{ text: 'If a layer’s in the wrong place, its label is wrong, so <b>set</b> it. If it’s in the right place, and you need it in another system, <b>convert</b> it. Do the wrong one, and you’ll wreck the file quietly.' },
				{ text: 'The <a href="/guides/utm-geodesy/">UTM and Geodesy Guide</a> goes much deeper on this.' },
			], check: { ask: 'A 1978 report’s holes all plot 220 m too far south. What do you do?', choices: [['Set the file to NAD27, then convert it', true, 'Its label was wrong. The numbers are fine.'], ['Drag them all north', false, 'It’d be close, and nobody would know why.'], ['Convert it to NAD27', false, 'You’d be moving numbers that are already in it.']] }, practice: ['datum', 'datums'], tool: 'guess' },
			{ id: 'height', title: 'How high is it?', about: 'Above what?', parts: [
				{ explore: 'height', start: { kind: 'ball' } },
				{ text: 'The sea isn’t level. Gravity’s stronger in some places, and it pulls the water into gentle bumps, tens of metres high over thousands of km. The shape that the sea would have if it ran under the land is the <b>geoid</b>.' },
				{ list: ['<b>GPS</b> measures from a smooth ball: the ellipsoid', '<b>Maps</b> measure from the geoid', 'A <b>geoid model</b> takes you from one to the other. Good receivers have one inside'] },
				{ text: 'It bites when you mix them: half your collars from GPS, and half from lidar, and there’s a <b>20 m cliff</b> down the middle of your deposit.' },
			], check: { ask: 'Your GPS collars sit 23 m below the lidar surface, all of them. What’s wrong?', choices: [['The GPS heights are from the ellipsoid', true, 'Add a geoid model.'], ['The lidar’s bad', false, 'It’s good to about 10 cm.'], ['The ground rose', false, 'Not by 23 m.']] }, practice: ['gps'] },
			{ id: 'project', title: 'Flattening the earth', about: 'You can’t, without breaking something', parts: [
				{ text: 'Peel an orange, and try to press the peel flat. It tears, or it stretches. A <b>projection</b>’s a rule for how to stretch it.' },
				{ explore: 'world', start: { kind: 'mercator' } },
				{ text: 'You can keep <b>shapes</b>, or you can keep <b>sizes</b>. You can’t keep both. So pick the one that suits your question.' },
				{ text: 'The one to watch out for is <b>Web Mercator</b>. Every web map uses it, and it’s in “metres” that aren’t metres. In Regina, lengths come out 1.57 times too long, and areas <b>2.5 times too big</b>. At 60° north, it’s twice and four times.' },
			], check: { ask: 'You’re comparing how much forest burned in the north and in the south. Which projection?', choices: [['Equal-area', true, 'So a hectare’s the same size everywhere.'], ['Web Mercator', false, 'Fires in the north would look far too big.'], ['It doesn’t matter', false, 'It could change your answer by double.']] }, practice: ['project', 'flat'] },
			{ id: 'utm', title: 'UTM', about: 'A grid in real metres', parts: [
				{ text: 'UTM cuts the world into <b>60 strips</b>, each 6° wide, and flattens each one by itself. Inside a strip, a metre’s a metre to within 0.04%. So you can use a ruler, and Pythagoras.' },
				{ explore: 'zone', start: { lon: -104.5 } },
				{ list: ['<b>Easting:</b> 6 digits. 500,000 is the middle of the zone', '<b>Northing:</b> 7 digits here. Metres from the equator', '<b>Zone:</b> 12, 13 or 14 in Saskatchewan. The numbers mean nothing without it'] },
				{ text: 'If your project crosses into the next zone, <b>pick one and stay in it</b>. It’s fine for a hundred kilometres or so past the edge.' },
				{ text: 'The <a href="/guides/utm-geodesy/">UTM and Geodesy Guide</a> goes much deeper on this.' },
			], check: { ask: 'Two holes: 526,100 E 5,588,000 N, and 526,400 E 5,588,400 N. How far apart?', choices: [['500 m', true, '300 and 400 make 500.'], ['700 m', false, 'That’s around the corner.'], ['400 m', false, 'That’s only the north part.']] }, practice: ['zone', 'utm'], tool: 'utm' },
			{ id: 'codes', title: 'Codes for all of it', about: 'Four digits, and no more guessing', parts: [
				{ text: '“NAD83 UTM 13” sounds clear. But which NAD83? So every system has a number, called an <b>EPSG code</b>. (It’s named for the European oil surveyors who started the list.)' },
				{ explore: 'code', start: { code: '2957' } },
				{ text: 'Learn the three or four that you use. For most of Saskatchewan, that’s <b>2957</b> for maps and <b>4326</b> for phones. Type them into any GIS, and you’ll get exactly the right one.' },
				{ text: 'Then put it in the <b>file’s name</b>. The person who opens it in ten years may well be you.' },
			], check: { ask: 'Someone sends you “EPSG:4326”. What are the numbers in?', choices: [['Degrees of latitude and longitude', true, 'WGS84, like a phone.'], ['Metres', false, 'That’d be a UTM code.'], ['Feet', false, 'Not this one.']] }, practice: ['code'], tool: 'guess' },
			{ id: 'town', title: 'Townships and LSDs', about: 'How the Prairies were cut up', parts: [
				{ text: 'Starting in 1871, surveyors with chains laid out a grid from Winnipeg to the Rockies. It’s still how land, wells and roads are named.' },
				{ list: ['<b>Meridian:</b> the 2nd and 3rd run through Saskatchewan, and the 4th is the Alberta border', '<b>Range:</b> counted west from a meridian, about 6 miles each', '<b>Township:</b> counted north from the US border, about 6 miles each', '<b>Section:</b> 36 in a township, a mile square', '<b>Quarter:</b> 160 acres. <b>LSD</b> (legal subdivision): 16 in a section, 40 acres each'] },
				{ explore: 'town', start: { section: 12, lsd: 4 } },
				{ text: 'Most of the time, you’ll see it all in one line, small to big: <b>04-12-017-20W2</b> is LSD 4, section 12, township 17, range 20, west of the 2nd.' },
				{ text: 'Lines that point north get closer together as they go, so squares won’t fit. Every four townships, the grid’s <b>started over</b>, and the road jogs. For a list of LSDs, use the <a href="/coordinate-converter/">Coordinate Converter</a>. But for anything legal, you need a land surveyor. The <a href="/guides/land-survey/">Land Survey Guide</a> has all of this in detail.' },
			], check: { ask: 'Which section’s just north of section 6?', choices: [['7', true, 'It goes back and forth, like a plough.'], ['12', false, 'That’s above section 1.'], ['5', false, 'That’s beside it, to the east.']] }, practice: ['section', 'lsd', 'town'], tool: 'township' },
			{ id: 'nts', title: 'Canada’s map sheets', about: 'What 72I/7 means', parts: [
				{ text: 'Old reports, claims and geology maps are filed by <b>NTS sheet</b>, for National Topographic System. It’s a box in a box in a box.' },
				{ explore: 'sheet', start: { place: 'regina' } },
				{ text: 'Canada’s stopped updating these sheets, but scans of all of them are <b>free to download</b>. They’re still the best thing to have on paper when a battery dies.' },
				{ text: 'The old ones are treasure, too. They show mine roads, camps and cut lines that have since grown over. Check the corner for <b>NAD27</b>, which most of them are in.' },
			], check: { ask: 'Which covers the most land?', choices: [['72', true, 'A block of 16 lettered sheets.'], ['72I', false, 'It’s one sixteenth of 72.'], ['72I/7', false, 'It’s one sixteenth of 72I.']] }, practice: ['sheet'], tool: 'utm' },
		] },
		{ title: 'GIS basics', lessons: [
			{ id: 'stack', title: 'Layers', about: 'Points, lines, polygons and pictures', parts: [
				{ text: 'A <b>GIS</b> is a stack of see-through maps that all know where they are. Each sheet’s a <b>layer</b>, and holds one kind of thing.' },
				{ explore: 'stack', start: { kind: 'point' } },
				{ text: 'What makes it more than a drawing is that <b>each thing has facts attached</b>. Click on a drill hole, and there’s its depth, date and grade. So you can ask: “Show me every hole over 5 g/t within a kilometre of a fault.”' },
				{ text: 'What’s on top hides what’s below. So: points, then lines, then polygons, then pictures.' },
			], check: { ask: 'A fault, a claim, a collar. Which kinds of layer?', choices: [['Line, polygon, point', true, 'And each in its own layer.'], ['All polygons', false, 'A fault’s a line, and a collar’s a point.'], ['All one layer', false, 'A layer holds one kind.']] }, practice: ['kind', 'stack'] },
			{ id: 'raster', title: 'Outlines or squares?', about: 'Vector and raster', parts: [
				{ text: '<b>Vectors</b> are points joined by lines. <b>Rasters</b> are grids of squares, with a number in each. Use vectors for things with edges, and rasters for things that are different everywhere, like height.' },
				{ explore: 'squares', start: { cell: 25 } },
				{ list: ['You can’t see anything narrower than about <b>two or three squares</b>', 'Halve the squares, and the file’s <b>four times</b> bigger', 'Cutting squares up smaller later <b>adds nothing</b>', 'If the numbers are codes (1 for granite), never average them. Take the <b>nearest</b>'] },
			], check: { ask: 'You need to see a 5 m wide trench. Which squares will do?', choices: [['1 to 2 m', true, 'So there are a few across it.'], ['5 m', false, 'It’d be a smudge, one square wide.'], ['30 m', false, 'It’d vanish.']] }, practice: ['raster', 'pixels'], tool: 'picture' },
			{ id: 'table', title: 'The table behind the map', about: 'Where most of the trouble is', parts: [
				{ text: 'Every vector layer has a table. One row’s one thing, and one column’s one fact. Most GIS headaches are really <b>table</b> headaches.' },
				{ text: 'For more on tables, keys and joins, see the <a href="/guides/databases/">Databases Guide</a>.' },
				{ explore: 'join', start: { kind: 'good' } },
				{ list: ['<b>One fact in each cell.</b> Not “12.5 m, basalt?”', '<b>Units in the column’s name:</b> Au_ppm', '<b>Numbers as numbers.</b> One “<0.5” turns the whole column into words', '<b>Empty means empty.</b> Don’t use 0 for “didn’t measure”, or −9999 without telling anyone', '<b>Names spelled one way,</b> forever', 'After a join, <b>count</b> how many matched'] },
			], check: { ask: 'Your grade column has “<0.01” in it, and it won’t average. What’s the best fix?', choices: [['Keep that column, and add one with numbers, such as half the limit', true, 'And write down that you did.'], ['Delete those rows', false, 'Your average would come out too high.'], ['Change them to 0.01', false, 'That’s a bit too high, and nobody can tell which were real.']] }, practice: ['table'] },
			{ id: 'files', title: 'Kinds of files', about: 'And why a shapefile’s really five', parts: [
				{ explore: 'file', start: { kind: 'gpkg' } },
				{ text: 'If you get to choose, use a <b>GeoPackage</b>. If you’re sending it to a stranger, a zipped shapefile’s still the safest bet. If they only want to look, send a KMZ.' },
				{ text: 'A <b>project file</b> is something else. It holds your colours, labels and layout, and <b>only remembers where the data is</b>. Email someone your project alone, and they’ll get a page of red exclamation marks.' },
			], check: { ask: 'Someone emails you “claims.shp”, and nothing else. Can you use it?', choices: [['No. Ask for the rest of its files', true, 'The .dbf holds its table, the .shx its index, and the .prj its datum.'], ['Yes', false, 'It’s one part of at least three.'], ['Yes, if you rename it', false, 'The name isn’t the trouble.']] }, practice: ['file'] },
			{ id: 'qgis', title: 'Your first hour in QGIS', about: 'It’s free, and it’s very good', parts: [
				{ text: '<b>QGIS</b> is free, and does nearly everything the expensive ones do. Get the <b>long-term release</b> from qgis.org. As of December 2026, that’s <b>3.44</b>. Version 4 takes its place around the end of March 2027.' },
				{ heading: 'Try this' },
				{ list: ['<b>Make a folder</b> for the project. Everything goes in it', 'Start a new project. Set its coordinate system, in the bottom right corner, to <b>EPSG:2957</b>', 'Add a background: Browser panel, <b>XYZ Tiles</b>, OpenStreetMap', 'Download a layer from the <b>Saskatchewan GeoHub</b>, and drag the file in', 'Right-click it, and choose <b>Zoom to Layer</b>', 'Open its <b>attribute table</b>, and sort a column', 'Under <b>Symbology</b>, pick Categorized or Graduated, and colour it by that column', 'Save the project into your folder'] },
				{ text: 'That’s most of what people do all day. When something doesn’t show up, it’s nearly always one of three things: it’s <b>under</b> another layer, you’re <b>looking somewhere else</b>, or its <b>coordinate system’s wrong</b>.' },
			], check: { ask: 'You add a layer, zoom to it, and land in the ocean off Africa. What’s wrong?', choices: [['Its coordinate system', true, 'UTM metres are being read as degrees, or the coordinates are blank.'], ['Its colour', false, 'You wouldn’t move to the ocean for that.'], ['Your internet', false, 'It’d only affect the background.']] }, practice: ['qgis'] },
		] },
		{ title: 'Spatial analysis', lessons: [
			{ id: 'ask', title: 'Cookie cutters', about: 'Clip, intersect, union and friends', parts: [
				{ explore: 'task', start: { kind: 'clip' } },
				{ text: 'Nearly every GIS question’s a few of these in a row. “How much peatland is in our claims, by claim?” is: intersect claims with peatland, work out areas, then add them up by claim.' },
				{ text: 'Two more work on <b>facts</b>, not shapes. <b>Join by place</b> gives each sample the rock unit that it’s sitting in. <b>Join by name</b> hooks on a spreadsheet.' },
				{ text: 'Say the question <b>out loud in plain words</b> before you touch a menu. If you can’t, the software can’t either.' },
			], check: { ask: 'You have 300 soil samples and a geology map. You want each sample’s rock unit. Which tool?', choices: [['Join by place', true, 'It looks at which polygon each point’s in.'], ['Buffer', false, 'That draws zones.'], ['Clip', false, 'That cuts things off.']] }, practice: ['task'] },
			{ id: 'near', title: 'What’s near it?', about: 'Buffers and distances', parts: [
				{ explore: 'near', start: { far: 200 } },
				{ text: 'A <b>buffer</b>’s a zone a set distance around things. It answers “What’s within 100 m of a creek?”, and it’s in half of all permits.' },
				{ list: ['Do it in <b>UTM</b>. In degrees, a buffer of 100 covers three provinces', 'It’s only as good as the <b>line it’s around</b>. A creek from a 1:250,000 map could be 100 m out by itself', 'For more than yes or no, ask for the <b>distance to the nearest</b> one'] },
			], check: { ask: 'A permit says to stay 100 m from water. What do you buffer?', choices: [['A shoreline from new, detailed data, then check it on foot', true, 'High water moves, too.'], ['A lake from a map of Canada', false, 'It could be a kilometre out.'], ['The middle of the lake', false, 'It says from the water’s edge.']] }, practice: ['near', 'nearby'], tool: 'distance' },
			{ id: 'between', title: 'Filling in between', about: 'Where pretty maps go wrong', parts: [
				{ text: 'You have numbers at a few spots, and want a map of everywhere. The software will always give you one. <b>Whether you should believe it</b> is up to you.' },
				{ explore: 'filled', start: { way: 'smooth', holes: 5 } },
				{ list: ['<b>Show the points</b> it came from', '<b>Cut it off</b> at the edge of your data', 'Don’t trust round <b>bull’s-eyes</b>', 'Never do it to <b>names</b>, such as rock types', 'Try hiding one point, and see how well it’s guessed'] },
				{ text: 'For grades, there’s a careful way that uses how alike nearby samples really are. It’s called kriging, and it’s in the <a href="/guides/resource-estimation/">Resource Estimation Guide</a>.' },
			], check: { ask: 'Which gives a map you can trust more?', choices: [['200 points, and a simple method', true, 'Data beats maths.'], ['8 points, and a clever method', false, 'It’s cleverly made up.'], ['They’re the same', false, 'Count the points.']] }, practice: ['between'] },
			{ id: 'dem', title: 'Heights and hillshade', about: 'Seeing the ground through the trees', parts: [
				{ text: 'An <b>elevation model</b> has a height in every square. From it, a GIS can work out slope, which way it faces, where water runs, and contours. Best of all, it can <b>light it up</b>.' },
				{ explore: 'sun', start: { sun: 315 } },
				{ list: ['<b>Terrain model:</b> bare ground. <b>Surface model:</b> treetops and roofs', '<b>Lidar</b> measures it with laser pulses from a plane. Some get between the leaves', 'Light it from <b>several sides</b>. A single one hides whatever runs along it', 'Perfectly straight things are usually <b>people, or seams</b> in the flying'] },
				{ text: 'Canada gives away heights at 30 m for everywhere, and at <b>1 to 2 m</b> wherever lidar’s been flown. For anyone who maps till, eskers or faults, it’s like getting new glasses. The <a href="/guides/glacial/">Glacial Guide</a> has what to look for.' },
			], check: { ask: 'Ice ridges run northeast. Which sun shows them best?', choices: [['Northwest, 315°', true, 'It shines across them.'], ['Northeast, 45°', false, 'It shines along them, so there’s no shadow.'], ['Straight down', false, 'Then there are hardly any shadows.']] }, practice: ['dem'] },
			{ id: 'sky', title: 'Pictures from space', about: 'Free, every few days, in colours you can’t see', parts: [
				{ explore: 'sky', start: { kind: 'sentinel' } },
				{ text: 'Satellites record <b>bands</b>: slices of colour, and some that eyes can’t see. You pick three, and show them as red, green and blue.' },
				{ explore: 'colours', start: { kind: 'false' } },
				{ text: 'For rock, wait for <b>no snow and no leaves</b>, and use shortwave. Clay soaks up one part of it, so altered rock stands out. In most of Saskatchewan, though, there’s till, lichen or spruce on top. It’ll show you the land more than the rock.' },
				{ text: 'Look at a few dates before you believe anything. Smoke, thin cloud and wet ground all look like something else.' },
			], check: { ask: 'You want to know when a trail was cut, sometime in the 1990s. What do you use?', choices: [['Landsat', true, 'It goes back to 1972.'], ['Sentinel-2', false, 'It started in 2015.'], ['A drone', false, 'It’s a bit late.']] }, practice: ['sky', 'colours'], tool: 'picture' },
			{ id: 'fit', title: 'Lining up an old map', about: 'Georeferencing, without tears', parts: [
				{ text: 'A scan’s only a picture. To make it a map, you tell the computer where a few spots are, called <b>control points</b>. It works out the rest.' },
				{ explore: 'line', start: { bad: 0 } },
				{ list: ['Scan it <b>flat</b>, at 300 dots an inch or more', 'Use <b>grid crossings</b> if there are any. Then road corners. Never shorelines', 'Use at least <b>four, spread out</b> to the corners, and one or two more to check', 'Type them in the <b>map’s own datum</b>, which is probably NAD27. Convert after', 'Use the <b>simplest fit</b> that works. The fancy ones bend the map to hide your mistakes', 'Then lay it over a good picture, and look'] },
				{ text: 'How good’s good? About the width of a pencil line. On a 1:20,000 map, that’s 10 m.' },
			], check: { ask: 'Your fit’s perfect: zero error, with three control points. How good is it?', choices: [['You can’t tell. Three always fit perfectly', true, 'You need a fourth to check them.'], ['Perfect', false, 'Any three will do that, even wrong ones.'], ['Terrible', false, 'It may be fine. You just don’t know.']] }, practice: ['fit', 'scan'], tool: 'fit' },
			{ id: 'dig', title: 'Drawing it yourself', about: 'Tracing, snapping and saying how sure you are', parts: [
				{ text: '<b>Digitizing</b> is tracing over a map or picture to make a layer. It’s slow, and it’s where a geologist adds the most.' },
				{ list: ['Pick <b>one zoom</b>, and stay there', 'Turn on <b>snapping</b>, so edges meet', 'For geology, draw the <b>contacts as lines</b>, then build the polygons from them', 'Fill in the table <b>as you go</b>', 'Add a column for <b>how you know</b>: seen, close, or guessed. Draw those solid, dashed and dotted'] },
				{ text: 'When you’re done, look for <b>slivers</b> (thin scraps between polygons), gaps and overlaps. QGIS has a checker for it.' },
			], check: { ask: 'You find 400 tiny polygons along a contact. What are they?', choices: [['Slivers. Two edges were drawn separately', true, 'Snap them together, or draw the edge once.'], ['Real rock', false, 'Look closer. They’re a few cm wide.'], ['A virus', false, 'It’s only untidy.']] }, practice: ['dig'], tool: 'area' },
		] },
		{ title: 'Cartography', lessons: [
			{ id: 'classes', title: 'Colours and classes', about: 'Same numbers, four stories', parts: [
				{ explore: 'classes', start: { way: 'even', many: 4 } },
				{ list: ['<b>Low to high:</b> one colour, light to dark', '<b>Above and below something:</b> two colours, with a pale middle', '<b>Kinds of things:</b> different colours, and no more than about eight', '<b>No rainbows.</b> They make edges that aren’t there, and about 1 man in 12 can’t read them'] },
				{ text: 'For grades, natural gaps are a fair start, but <b>your own numbers</b> are usually better: 0.1, 0.5, 1, 5. People know what they mean, and they’re the same on every map.' },
				{ text: 'And shade areas by <b>rates</b>, not totals. A map of “most of anything” by town is only a map of where people live.' },
			], check: { ask: 'You’re making one map a year, to compare. How should you split the classes?', choices: [['With the same fixed numbers each year', true, 'So a colour always means the same thing.'], ['Natural gaps, each year', false, 'The colours would mean something new each time.'], ['Whatever looks best', false, 'Then you can’t compare them.']] }, practice: ['classes'], tool: 'classes' },
			{ id: 'page', title: 'What goes on the page', about: 'Seven things, and then take some away', parts: [
				{ explore: 'page', start: { piece: 'title' } },
				{ text: 'Now the hard part: <b>take things out</b>. If you’ve got five roads and two matter, drop three. Make the background pale, and what matters strong.' },
				{ list: ['One map, <b>one point</b>. If it needs “and”, make two', '<b>Biggest and darkest</b> is what they’ll see first. Is it the right thing?', 'Words at least as big as a newspaper’s, at the size it’ll be <b>used</b>', 'Use a scale <b>bar</b>. “1:20,000” is wrong as soon as someone shrinks it', 'Show it to someone for <b>five seconds</b>, and ask what it said'] },
			], check: { ask: 'Your map’s going into slides, a report, and someone’s phone. Which scale do you put on it?', choices: [['A bar', true, 'It shrinks along with the map.'], ['“1:20,000”', false, 'It’ll be wrong in all three.'], ['None', false, 'Then nobody can tell how big it is.']] }, practice: ['page'], tool: 'check' },
			{ id: 'lie', title: 'How maps fool people', about: 'And how not to', parts: [
				{ text: 'Every map picks what you see. Most fooling isn’t lying. It’s <b>leaving out</b>.' },
				{ list: ['<b>The blob:</b> a big red shape around three holes. Where are the others?', '<b>The neighbour:</b> a famous mine beside yours. Check the scale bar', '<b>The split:</b> a class set so that everything’s red', '<b>The stretch:</b> Web Mercator making the north look huge', '<b>The sharp line:</b> a border or contact that’s really a guess', '<b>The missing date</b>'] },
				{ text: 'Doing it by accident’s just as bad. Before you send one, ask what the <b>grumpiest person</b> who’ll see it would say.' },
				{ text: 'If you’re a geologist, it’s more than manners. Maps in a news release fall under NI 43-101, like the numbers do. The <a href="/guides/mining-finance/">Mining Finance Guide</a> has more on that.' },
			], check: { ask: 'Your map shows the 6 holes that hit. You drilled 14. What do you do?', choices: [['Show all 14', true, 'Misses are results, too.'], ['Show the 6, and say so in small print', false, 'Few people will read it.'], ['Show the 6', false, 'That’s fooling people.']] }, practice: ['lie'], tool: 'check' },
		] },
		{ title: 'Field and data practice', lessons: [
			{ id: 'data', title: 'Free data', about: 'Canada gives a lot of it away', parts: [
				{ explore: 'data', start: { kind: 'geoatlas' } },
				{ text: 'Before you pay for anything, spend an hour looking. Old assessment reports are free, too, and hold maps, assays and drill logs that cost someone millions.' },
				{ list: ['<b>How old</b> is it?', 'What <b>scale</b> was it made for? 1:1,000,000 geology won’t find your contact', 'What does its <b>licence</b> ask? Usually, only that you say where it came from', '<b>Download</b> it, and write down the date. Websites change'] },
			], check: { ask: 'The province’s bedrock map puts your outcrop in the wrong unit. Is the map wrong?', choices: [['Not for its scale. Its lines could be a kilometre out', true, 'Trust the outcrop. Then tell the Survey: they’d like to know.'], ['Yes. Throw it out', false, 'It’s still the best picture of the region.'], ['No. You’re in the wrong place', false, 'Check your GPS. Then believe the rock.']] }, practice: ['data'] },
			{ id: 'field', title: 'Collecting it outside', about: 'Forms, batteries and rain', parts: [
				{ text: 'Free apps such as <b>QField</b> put your whole QGIS project on a phone or tablet, and work with no signal. You tap a spot, fill in a form, and take a picture. At night, it all goes back into the map.' },
				{ heading: 'Before you go' },
				{ list: ['Make <b>pick lists</b>: rock, colour, who, how sure', 'Make the important boxes <b>have to be filled in</b>', 'Load the <b>background picture</b> onto the device, and try it in airplane mode', 'Bring a <b>battery</b>, a paper map, and a compass', 'Decide how things are <b>numbered</b>, before two crews both make a “sample 1”'] },
				{ heading: 'Every night' },
				{ list: ['<b>Copy it</b> onto something else', '<b>Look at it on a map.</b> A point in the lake’s easier to fix today than in January'] },
			], check: { ask: 'Two crews are sampling for a month. What’s the most important thing to settle first?', choices: [['How samples are numbered, and the form', true, 'Mixing them up can’t be undone.'], ['Which tablet’s nicer', false, 'Either one will do.'], ['The map’s colours', false, 'You can change those any time.']] }, practice: ['field'], tool: 'exact' },
			{ id: 'tidy', title: 'So it still works in ten years', about: 'Folders, names and one text file', parts: [
				{ text: 'The best GIS habit’s the dullest. Most of the money ever spent on maps has been lost because nobody could tell <b>which file was the right one</b>.' },
				{ list: ['<b>raw:</b> what you were given. Never edit it', '<b>work:</b> what you’re doing now', '<b>out:</b> what you sent, with the date', '<b>Names</b> that say what, which system, and when: collars_2957_2026-12-24', 'A <b>read-me file</b> with who, when, how, the datum, and what every column means'] },
				{ text: 'Dates written as year-month-day sort by themselves. “Final” means nothing. And back it up in <b>two places</b>.' },
			], check: { ask: 'Which belongs in the read-me file?', choices: [['“Collars were surveyed by GPS, NAD83(CSRS) epoch 2010, in June 2026”', true, 'It’s the thing nobody can work out later.'], ['“This is the good one”', false, 'Good how?'], ['A list of the colours', false, 'The project file has those.']] }, practice: ['tidy'], tool: 'check' },
		] },
	];
	const LIST = PARTS.flatMap(({ lessons }) => lessons);
	return { PARTS, LIST, find: id => LIST.find(lesson => lesson.id === id) };
})();
