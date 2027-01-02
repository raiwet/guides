// What's looked up and flipped through. Nothing here touches the page.
//   SETS    id: { label, items: [[name, words, [three steps]]] }, which become set_<id> in explorers.js
//   TALES   id: { label, items: [[name, from, to, words]] }, in years. to is null for a moment. They become tale_<id>
//   TERMS   the glossary, in GROUPS          CITIES and CODES come from the shared geodesy.js
const Facts = (function () {
	const SETS = {
		datumkinds: { label: 'Kind', items: [
			['Local', 'An ellipsoid pinned to one spot on the ground', ['Fits one continent well', 'Its middle can be over 100 m from the earth’s', 'NAD27, ED50 and the old Tokyo Datum']],
			['Centred on the earth', 'An ellipsoid with its middle at the earth’s centre of mass', ['Fits the whole world fairly well', 'Satellites orbit that point, so GPS needs it', 'WGS84, ITRF and, nearly, NAD83']],
			['Fixed to a plate', 'Turns along with one tectonic plate', ['Coordinates on the ground hardly change', 'Slowly drifts away from GPS', 'NAD83(CSRS), ETRS89 and NATRF2022']],
			['Vertical', 'For heights only', ['Starts from sea level, or a model of it', 'Quite separate from the one for position', 'CGVD28 and CGVD2013']],
		] },
		na: { label: 'Datum', items: [
			['NAD27', 'Clarke’s 1866 ellipsoid, pinned at Meades Ranch in Kansas', ['Made from chains of triangles', 'Stretched unevenly, by metres in places', 'Old claims, holes, reports and map sheets']],
			['NAD83 (original)', 'The GRS80 ellipsoid, meant to be centred on the earth', ['Released in 1986, from about 250,000 points', 'Its middle turned out to be about 2 m off', 'In Canada, up to about a metre from NAD83(CSRS)']],
			['NAD83(CSRS)', 'The same idea, measured again with GPS', ['Since 1996, in 3D', 'Good to a few centimetres', 'Has versions, and dates called epochs']],
			['WGS84', 'The one GPS uses', ['Run by the U.S. military', 'Kept within centimetres of ITRF', 'About 1.5 m from NAD83 in Saskatchewan']],
			['ITRF', 'The scientific standard, for the whole world', ['Points move, so each has a date', 'Redone every several years, such as ITRF2020', 'What the others are compared with']],
			['NATRF2022', 'What’s replacing NAD83', ['Centred properly, and fixed to North America', 'Canada’s government planned to start in early 2027', 'Provinces choose their own time, by about 2030']],
		] },
		convert: { label: 'Way', items: [
			['Three numbers', 'Slide the whole ellipsoid: east, north and up', ['Simple, and built into old GPS units', 'For NAD27, good to several metres at best', 'Different numbers for each region']],
			['Seven numbers', 'Slide, turn and resize', ['Exact between modern datums', 'Needs a date too, if they move', 'NAD83(CSRS) to ITRF']],
			['A grid file', 'A table of shifts, for everywhere', ['Follows the old survey’s uneven stretching', 'Canada’s is called NTv2', 'The right way for NAD27']],
			['Nothing', 'Call them the same', ['Fine for NAD83 and WGS84, if 2 m doesn’t matter', 'Never fine for NAD27', 'Some software does this without saying so']],
		] },
		world: { label: 'Datum', items: [
			['ED50', 'Europe after 1950', ['Hayford’s ellipsoid, pinned in Potsdam', 'Over 100 m from GPS', 'Still on older sea charts and oil maps']],
			['ETRS89', 'Europe now', ['Fixed to the Eurasian plate', 'Matched ITRF in 1989', 'Nearly a metre apart by now']],
			['OSGB36', 'Britain’s national grid', ['Airy’s ellipsoid, which fits Britain well', 'Around 100 m from GPS', 'Its own grid, with letters for squares']],
			['Tokyo Datum', 'Japan until 2002', ['Pinned at an old observatory in Tokyo', 'Over 400 m from GPS', 'Replaced by one centred on the earth']],
			['GDA2020', 'Australia', ['Fast plate: about 7 cm a year', 'Moved 1.8 m from the one before', 'So phones would match the map']],
		] },
		surfaces: { label: 'Surface', items: [
			['The ground', 'What you stand on', ['Bumpy', 'Where you put the tripod', 'Distances here are “ground” distances']],
			['The geoid', 'Where the sea would sit if it ran under the land', ['Level everywhere, though not smooth', 'Made by gravity', 'Heights on maps start here']],
			['The ellipsoid', 'A smooth, slightly flattened ball', ['Made by a formula', 'Latitude and longitude are on it', 'Heights from GPS start here']],
			['The map', 'Flat, on paper or a screen', ['Made from the ellipsoid by a projection', 'UTM is one', 'Distances here are “grid” distances']],
		] },
		vertical: { label: 'Datum', items: [
			['CGVD28', 'Levelled across Canada from tide gauges', ['Used from 1935', 'Took five tide gauges as zero, on both coasts', 'Found on brass marks in rock and walls']],
			['CGVD2013', 'A geoid model, in place of marks', ['Canada’s official one since 2015', 'Used with GPS, anywhere', 'In Regina, heights are about 33 cm lower than before']],
			['Ellipsoid heights', 'Straight from GPS', ['Not above sea level at all', 'In Saskatchewan, about 16 to 40 m lower than map heights', 'Need a geoid model to be useful']],
			['Mine datum', 'Sea level plus a round number', ['Such as 5,000 m, so that nothing’s below zero', 'Made up, and different at each mine', 'Written on the mine’s own plans']],
		] },
		people: { label: 'Person', items: [
			['Eratosthenes', 'Measured the earth with a shadow, about 240 BCE', ['Noon shadows in two cities', 'A gap of one-fiftieth of a circle', 'Close to right, though nobody’s sure how long his unit was']],
			['Alexander Ross Clarke', 'Worked out the ellipsoid behind NAD27, in 1866', ['A British army engineer', 'Used arcs measured around the world', 'Within 70 m of today’s radius']],
			['William F. King', 'First head of Canada’s Geodetic Survey, from 1909', ['Started surveying the Prairies in his teens', 'Chief Astronomer before that', 'Also worked on the Dominion Land Survey’s meridians']],
			['Gladys West', 'Modelled the earth’s shape for GPS, in the 1970s and 1980s', ['A mathematician with the U.S. Navy', 'Used satellites that measured the sea’s height', 'Her work went into the geoid models GPS needed']],
			['Friedrich Bessel', 'Made geodesy exact, in the 1830s', ['His 1841 ellipsoid was used for over a century', 'Germany, Japan and much of Asia used it', 'He was also first to measure the distance to a star']],
			['Irene Fischer', 'Gave the space age its earth, in the 1950s and 1960s', ['Fled Austria in 1938, and worked for the U.S. Army Map Service', 'Joined up surveys from many countries', 'Her ellipsoids were used for the first crewed space flights']],
		] },
		pillars: { label: 'Part', items: [
			['Shape and position', 'Where things are, and how the ground is changing', ['Coordinates, heights and datums', 'Plates, earthquakes and sinking land', 'The part that maps use']],
			['Gravity', 'How hard, and which way, the earth pulls', ['It sets what “level” and “down” mean', 'It shows dense and light rock', 'It shows where water and ice have gone']],
			['Rotation', 'How the earth turns and wobbles in space', ['The length of a day changes', 'The poles wander by metres', 'Without it, GPS and star charts wouldn’t line up']],
		] },
		everyday: { label: 'Where', items: [
			['Your phone', 'GPS, turned into a dot on a map', ['Satellites whose own positions are known to centimetres', 'Clocks corrected for relativity', 'A datum, which your map also has to use']],
			['Flood maps', 'Which way water will run', ['Heights good to centimetres', 'Above the geoid, and not the ellipsoid', 'A 30 cm error can move a shoreline a long way on flat land']],
			['Farm equipment', 'Steering itself along the same rows each year', ['GPS with corrections, good to a few centimetres', 'The same datum every season', 'A change of datum shifts every row']],
			['Sea level', 'How fast it’s rising', ['Satellites measure the sea’s height', 'Tide gauges measure it against the land', 'You need to know if the land’s moving too']],
			['Dams, mines and bridges', 'Is it moving?', ['Millimetres matter', 'Measured against points that don’t move', 'Checked by GPS, levelling and radar']],
		] },
		gmeasure: { label: 'Instrument', items: [
			['A pendulum', 'Its swing gets slower where gravity’s weaker', ['How it was done until the 1930s or so', 'In 1672, a Paris clock ran slow near the equator', 'That was the first sign that gravity varies']],
			['A spring gravimeter', 'A weight on a fine spring', ['Measures the difference between two places', 'Good to about 0.01 mGal', 'What exploration crews carry']],
			['A falling mirror', 'Dropped in a vacuum, and timed with a laser', ['Measures gravity itself, with no reference', 'Good to about 0.002 mGal', 'Ties everyone else’s surveys together']],
			['A floating superconductor', 'A metal ball held up by magnetism', ['Stays in one building for years', 'Feels tides, and rain soaking into the ground', 'Canada’s is at Cantley, in Quebec']],
			['Aircraft and satellites', 'From above, over large areas', ['Aircraft fill in mountains and coasts', 'GOCE mapped it from about 250 km up', 'GRACE watches it change']],
		] },
		loads: { label: 'Load', items: [
			['Ocean tides', 'Water piling up along a coast', ['Presses the coast down twice a day', 'A few centimetres at most', 'On North America’s east coast, 1 to 2 cm']],
			['Air pressure', 'A high weighs more than a low', ['Presses the ground down by several millimetres', 'Spread over hundreds of kilometres', 'Removed in the best GPS work']],
			['Snow and water', 'A wet winter on the land', ['Mountains sink a little each winter', 'They rise again as it melts', 'GPS stations can measure a drought this way']],
			['A reservoir', 'A new lake, all in one place', ['Lake Mead pressed its area down by over 10 cm', 'Some of it sprang back at once, and some took years', 'It can set off small earthquakes']],
			['Ice sheets', 'The largest load of all', ['Pushed Hudson Bay down by hundreds of metres', 'Still coming back up, thousands of years later', 'The slowest to let go']],
		] },
		sinks: { label: 'Where', items: [
			['Mexico City', 'Groundwater pumped from old lake clay', ['Up to about half a metre a year', 'Clay squeezes shut, and won’t open again', 'Buildings lean, and pipes break']],
			['Above Saskatchewan’s potash', 'Rooms in the salt slowly close', ['Centimetres a year or less at the surface', 'It’s expected, and measured', 'Wide and gentle, so buildings usually cope']],
			['Heavy oil country', 'Steam pumped in, and oil taken out', ['Ground goes up with steam and down after', 'Centimetres, seen by satellite radar', 'It shows where the steam’s going']],
			['River deltas', 'Mud packing down under its own weight', ['Worse where groundwater’s pumped', 'Dams upstream keep back new mud', 'With a rising sea, it adds up']],
		] },
		spoils: { label: 'Cause', items: [
			['The ionosphere', 'Charged gas, high up, slows the signal', ['Metres, and worse when the sun’s active', 'Using two frequencies removes most of it', 'Bad during northern lights']],
			['The air', 'Water vapour slows it too', ['About 2 m straight up, and more near the horizon', 'Dry air is easy to predict, and damp air isn’t', 'So weather forecasters use GPS to measure damp']],
			['Reflections', 'The signal reaches you off a wall or a cliff', ['Called multipath', 'Worst in cities, canyons and under wet trees', 'A good antenna and open sky help most']],
			['Poor spread', 'All the satellites are in one part of the sky', ['Called dilution of precision', 'Low numbers are good: under about 4', 'Waiting 20 minutes can fix it']],
			['The satellites', 'Their clocks and orbits aren’t perfect', ['About a metre, as broadcast', 'Better ones are published within hours to days', 'Precise point positioning uses those']],
		] },
		sharper: { label: 'Way', items: [
			['On its own', 'A phone or handheld receiver', ['About 3 to 10 m', 'Nothing else needed', 'Fine for a soil sample']],
			['With satellite corrections', 'WAAS, in North America', ['About 1 to 2 m', 'Free, and built into many receivers', 'Ground stations work out corrections, and satellites send them']],
			['RTK', 'A second receiver nearby, at a known point', ['1 to 2 cm, straight away', 'Needs a radio or phone link', 'Works within a few tens of kilometres, or over a network']],
			['PPP', 'A long recording, worked out afterwards', ['A centimetre or so, after several hours', 'Needs no second receiver, so it’s good in the north', 'Canada’s CSRS-PPP service is free']],
			['Permanent stations', 'Receivers that never stop', ['A few millimetres, averaged over a day', 'Years of it give movement to under 1 mm a year', 'They hold the whole system in place']],
		] },
		techniques: { label: 'Method', items: [
			['GPS and the others', 'Many cheap stations, everywhere', ['Ties everything else together', 'GPS, GLONASS, Galileo and BeiDou', 'Together, they’re called GNSS']],
			['VLBI', 'Radio telescopes listening to quasars', ['The only one that ties the earth to the stars', 'Gives the length of the day', 'Few stations, and costly']],
			['SLR', 'Lasers bounced off satellites', ['Best at finding the earth’s centre', 'Needs clear skies', 'The same idea measures the moon']],
			['DORIS', 'Radio beacons on the ground, heard by satellites', ['Well spread, with many on remote islands', 'A French system', 'Good for the orbits of sea-level satellites']],
		] },
		zeros: { label: 'Zero', items: [
			['The geoid', 'Heights on land maps', ['Near average sea level', 'CGVD2013 in Canada', 'For roads, floods and drill collars']],
			['Chart datum', 'Depths on sea charts', ['A very low tide, so there’s nearly always more water than it says', 'Different in each harbour', 'In the Bay of Fundy, it’s many metres under average']],
			['Lake datums', 'The Great Lakes have their own', ['Each lake has one level for its charts', 'Based on how hard gravity works, and not on metres alone', 'Redone every 25 to 35 years, as the land tilts']],
			['The ellipsoid', 'GPS, and some tunnels and space work', ['No gravity in it', 'Can’t tell you which way water goes', 'Simple to measure']],
		] },
		today: { label: 'Who or what', items: [
			['The Canadian Geodetic Survey', 'Part of Natural Resources Canada', ['Looks after Canada’s datums and the geoid', 'Runs permanent GPS stations across the country', 'Its tools are free online']],
			['The provinces', 'They choose when to adopt each datum', ['And look after their own survey marks', 'So two provinces can be on different versions', 'Saskatchewan uses epoch 1997']],
			['The world', 'The International Association of Geodesy', ['Hundreds of stations, in many countries', 'Mostly shared for free', 'In 2015, the UN passed a resolution to support it']],
		] },
		debates: { label: 'Question', items: [
			['Can we get to 1 mm?', 'The goal for the world’s frame', ['It’s at about 5 mm now', 'Sea level needs better, over decades', 'Old telescopes, and links between instruments, hold it back']],
			['Can a clock measure height?', 'Time runs faster higher up', ['A centimetre changes a clock by 1 part in 10¹⁸', 'The best clocks can now see that', 'It could replace levelling between countries']],
			['Why does the day change length?', 'Partly the core, and hard to predict', ['The moon slows the earth', 'The liquid core speeds it up and slows it down', 'Melting ice slows it too']],
			['What’s under the Indian Ocean?', 'The deepest dip in the geoid', ['About 106 m below the ellipsoid', 'Low-density rock deep in the mantle is the usual idea', 'How it got there is debated']],
		] },
	};

	const TALES = {
		canada: { label: 'Canada’s datums', items: [
			['First triangles', 1905, null, 'Triangulation began at King Mountain, near Ottawa. The Geodetic Survey of Canada followed in 1909.'],
			['One datum for a continent', 1913, null, 'Canada and Mexico took up the American datum, pinned at Meades Ranch. It was renamed the North American Datum.'],
			['NAD27', 1927, null, 'The triangles were worked out again together. It was the standard for about sixty years.'],
			['Heights', 1928, 1935, 'About 40,000 km of levelling gave Canada one set of heights: CGVD28.'],
			['Radio across the north', 1949, 1957, 'Aircraft timed radio signals between 119 stations. That tied in about two-thirds of the country where there were no triangles.'],
			['NAD83', 1986, null, 'Every station on the continent was worked out again on a modern ellipsoid. Canada’s maps changed over in the years after.'],
			['NAD83(CSRS)', 1996, null, 'GPS and a network of pillars set in rock gave a much better version, in three dimensions.'],
			['CGVD2013', 2013, 2015, 'Heights moved from brass marks to a model of gravity. It became official in 2015.'],
			['NATRF2022', 2027, null, 'Planned to replace NAD83 for federal work in early 2027. Coordinates in Canada will change by about 1 to 2 m.'],
		] },
		size: { label: 'Measuring the earth', items: [
			['Eratosthenes', -240, null, 'He compared noon shadows in two Egyptian cities, and got the whole earth from the difference.'],
			['Al-Biruni', 1020, null, 'He used a single mountain in what’s now Pakistan. He measured its height, then how far the horizon dipped from the top.'],
			['Newton’s guess', 1687, null, 'He reasoned that a spinning earth should bulge at the equator.'],
			['Lapland and the Andes', 1735, 1744, 'Two French expeditions measured a degree of latitude near the Arctic Circle and near the equator. The northern one was longer, so Newton was right.'],
			['The metre', 1792, 1799, 'Surveyors measured an arc through Paris, to make the metre one ten-millionth of the way from equator to pole. They were off by 0.2 mm.'],
			['The Struve Arc', 1816, 1855, 'A chain of triangles from Norway to the Black Sea.'],
			['Satellites', 1957, null, 'Sputnik’s radio let people work out its orbit, and orbits show the earth’s shape and its centre.'],
			['GPS', 1978, 1995, 'The first satellite went up in 1978. The full set was declared ready in 1995.'],
		] },
		space: { label: 'Geodesy from space', items: [
			['Sputnik', 1957, null, 'Listening to its radio showed that you can find an orbit from the ground. Turn that around, and an orbit can find you.'],
			['The earth is a pear', 1958, null, 'Tiny shifts in Vanguard 1’s orbit showed that the South Pole is a few tens of metres closer to the centre than the North Pole.'],
			['Canada links two telescopes', 1967, null, 'Dishes at Algonquin Park, in Ontario, and Penticton, in BC, listened to the same quasar at once. It was one of the first times it was done, and it became a way to measure continents.'],
			['Mirrors on the moon', 1969, null, 'Apollo 11 left reflectors. Lasers still measure the distance, and show the moon moving away by 3.8 cm a year.'],
			['Plates caught moving', 1980, 1990, 'Telescopes and lasers measured continents moving, a few centimetres a year.'],
			['GPS is ready', 1995, null, 'The full set of satellites is declared working.'],
			['The blur comes off', 2000, null, 'On May 2, the U.S. stopped making civilian GPS worse on purpose. It went from about 100 m to 10 m overnight.'],
			['Gravity in motion', 2002, null, 'GRACE’s twin satellites begin to map how water and ice move around, month by month.'],
			['GOCE', 2009, 2013, 'A satellite so low that it needed an engine to stay up maps the geoid to a centimetre or two.'],
			['Leap seconds end', 2027, null, 'From May 20, world time no longer waits for the earth. The vote was in October 2026.'],
		] },
	};

	// Plates turn about a point. These are how fast, about three axes, in thousandths of an arcsecond a year (ITRF2014: Altamimi and others, 2017)
	const PLATES = { 'North America': [0.024, -0.694, -0.063], Eurasia: [-0.085, -0.531, 0.77], Australia: [1.51, 1.182, 1.215], Pacific: [-0.409, 1.047, -2.169], India: [1.154, -0.005, 1.454], 'South America': [-0.27, -0.301, -0.14], 'Africa (Nubia)': [0.099, -0.614, 0.733], Nazca: [-0.333, -1.544, 1.623], Antarctica: [-0.248, -0.324, 0.675], Arabia: [1.154, -0.136, 1.444] };
	// Places on each plate: name, plate, latitude, longitude
	const SPOTS = [['Regina', 'North America', 50.45, -104.62], ['Halifax', 'North America', 44.65, -63.57], ['Reykjavik, west side', 'North America', 64.1, -21.9], ['London', 'Eurasia', 51.5, -0.13], ['Sydney', 'Australia', -33.87, 151.2], ['Honolulu', 'Pacific', 21.3, -157.86], ['Los Angeles', 'Pacific', 34.05, -118.25], ['Delhi', 'India', 28.6, 77.2], ['Lagos', 'Africa (Nubia)', 6.5, 3.4], ['Santiago', 'South America', -33.45, -70.67], ['Easter Island', 'Nazca', -27.1, -109.35], ['The South Pole station', 'Antarctica', -89.99, 0]].map(([name, plate, lat, lon]) => ({ name, plate, lat, lon }));
	const PEAKS = [['Everest', 27.988, 86.925, 8849, 4200], ['Chimborazo', -1.469, -78.817, 6263, 4000], ['Mauna Kea', 19.821, -155.468, 4207, 10200], ['Denali', 63.069, -151.007, 6190, 5500], ['Mount Logan', 60.567, -140.405, 5959, 4000]].map(([name, lat, lon, high, rise]) => ({ name, lat, lon, high, rise }));

	const GROUPS = ['Shape of the earth', 'Gravity', 'Datums', 'Heights', 'A moving earth', 'From space'];
	const TERMS = [
		['Shape of the earth', 'Geodesy', 'The science of measuring the earth’s size, shape, gravity and position in space', 'Everything here rests on it'],
		['Shape of the earth', 'Ellipsoid', 'A slightly flattened ball, used as a stand-in for the earth', 'Set by two numbers: its radius, and how flat it is'],
		['Shape of the earth', 'Flattening', 'How much shorter the earth is from pole to pole', 'About 1 part in 298, or 21 km in the radius'],
		['Shape of the earth', 'Geodetic latitude', 'The angle between the equator and a line straight out of the ellipsoid', 'The ordinary kind, on every map'],
		['Shape of the earth', 'Geocentric latitude', 'The angle measured at the earth’s centre', 'Up to 0.19° different'],
		['Shape of the earth', 'Triangulation', 'Finding places from one measured length and a lot of angles', 'How every old datum was made'],
		['Gravity', 'Deflection of the vertical', 'How far a plumb line leans from straight out of the ellipsoid', 'Why star sightings and GPS disagree at Greenwich'],
		['Datums', 'Datum', 'An ellipsoid and where it’s placed, so that coordinates mean something', 'Without one, a coordinate isn’t finished'],
		['Datums', 'Reference frame', 'A datum made real, by points with measured coordinates', 'ITRF2020 is one'],
		['Datums', 'Epoch', 'The date that coordinates are for', 'Needed because the ground moves'],
		['Datums', 'NTv2', 'Canada’s file of shifts from NAD27 to NAD83', 'The right way to convert old coordinates'],
		['From space', 'PPP', 'Precise point positioning: sending a GPS file away to be worked out to centimetres', 'Canada’s service is free'],
		['Datums', 'EPSG code', 'A number for each coordinate system', '2957 is NAD83(CSRS), zone 13'],
		['Heights', 'Geoid', 'The level surface that best fits the sea, carried on under the land', 'What “above sea level” is measured from'],
		['Heights', 'Ellipsoid height', 'Height above the ellipsoid, which is what GPS measures', 'Written as h'],
		['Heights', 'Orthometric height', 'Height above the geoid: “above sea level”', 'Written as H'],
		['Heights', 'Geoid height', 'How far the geoid is above the ellipsoid', 'Written as N. Below zero in nearly all of Canada'],
		['Heights', 'Benchmark', 'A lasting mark with a measured height', 'Many are brass, set in rock or a wall'],
		['A moving earth', 'Glacial rebound', 'The land rising since the ice sheets melted', 'About 1 cm a year near Hudson Bay'],
		['Shape of the earth', 'Conformal', 'Keeps angles, and the shape of small things', 'UTM, Mercator and Lambert’s cone all do'],
		['Shape of the earth', 'Geodesic', 'The shortest path between two places along the ellipsoid', 'On a perfect ball, it’s a great circle'],
		['Shape of the earth', 'Geocentric coordinates', 'X, Y and Z from the centre of the earth, in metres', 'Also called ECEF: earth-centred, earth-fixed'],
		['Shape of the earth', 'Prime meridian', 'The line of zero longitude', 'About 102 m east of the old line at Greenwich'],
		['Gravity', 'Gal', 'One centimetre a second, each second', 'Gravity is about 980. Named for Galileo'],
		['Gravity', 'Milligal', 'A thousandth of a gal: about a millionth of the earth’s gravity', 'The unit for surveys. Written mGal'],
		['Gravity', 'Normal gravity', 'What gravity would be on a smooth ellipsoid', 'It changes only with latitude and height'],
		['Gravity', 'Gravity anomaly', 'What’s measured, less what you’d expect', 'Dense or light rock makes it'],
		['Heights', 'Dynamic height', 'A height based on how much work it takes to lift something there', 'Water never flows from a low one to a high one'],
		['Heights', 'Chart datum', 'The zero for depths on a sea chart', 'A very low tide'],
		['A moving earth', 'Earth tide', 'The solid ground rising and falling with the moon and sun', 'Up to about 30 to 40 cm'],
		['A moving earth', 'Polar motion', 'The pole’s slow wander across the ground', 'Loops up to about 15 m across'],
		['A moving earth', 'Chandler wobble', 'One of the loops in polar motion, about 14 months long', 'Named for the American who found it in 1891'],
		['A moving earth', 'Leap second', 'A second added to clocks to let the earth catch up', '27 from 1972 to 2016. They end in May 2027'],
		['A moving earth', 'Subsidence', 'Sinking of the ground', 'From pumping, mining or packing down'],
		['From space', 'GNSS', 'All the satellite positioning systems together', 'GPS, GLONASS, Galileo and BeiDou'],
		['From space', 'RTK', 'Real-time kinematic: GPS corrected by a nearby receiver', 'A centimetre or two, straight away'],
		['From space', 'VLBI', 'Very long baseline interferometry: telescopes far apart, listening to one quasar', 'Measures continents to millimetres'],
		['From space', 'SLR', 'Satellite laser ranging: timing a flash to a satellite and back', 'Finds the earth’s centre'],
		['From space', 'InSAR', 'Radar pictures from two dates, compared', 'Sees the ground move by under a centimetre'],
		['From space', 'Multipath', 'A GPS signal that reaches you after a reflection', 'Common beside walls and cliffs'],
	].map(([group, name, means, note]) => ({ group, name, means, note }));
	return { SETS, TALES, PLATES, SPOTS, PEAKS, GROUPS, TERMS, CITIES: Geodesy.CITIES, CODES: Geodesy.CODES };
})();
