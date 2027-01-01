// What's looked up and flipped through. Nothing here touches the page.
//   SETS    id: { label, items: [[name, words, [three steps]]] }, which become set_<id> in explorers.js
//   TALES   id: { label, items: [[name, from, to, words]] }, in years. to is null for a moment. They become tale_<id>
//   TERMS   the glossary, in GROUPS          CITIES    places to try          CODES    EPSG codes, by datum
const Facts = (function () {
	const SETS = {
		uses: { label: 'Where', items: [
			['Topographic maps', 'The fine grid on Canada’s 1:50,000 and 1:250,000 sheets', ['Lines are 1 km apart on 1:50,000', 'Numbers are along the edges', 'The margin says which zone and datum']],
			['Exploration', 'Claims, soil grids, samples and drill collars', ['Distances in metres, with no converting', 'Easy to plan lines and spacings', 'What most geology software expects']],
			['GPS receivers', 'A setting, usually called UTM or UTM UPS', ['They work in latitude and longitude inside', 'UTM is worked out for the screen', 'The datum’s a separate setting']],
			['Air photos, lidar and satellites', 'Most are delivered in UTM', ['A square pixel stays square', 'A tile’s name often has its corner in it', 'Big areas get split by zone']],
			['Search and rescue, and the military', 'As MGRS, a shorter way to write UTM', ['Fewer digits to say over a radio', 'Letters in place of the big numbers', 'The same lines on the map']],
		] },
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
		grids: { label: 'Grid', items: [
			['UTM', '60 zones, each 6° wide', ['Central scale 0.9996', '500,000 m at the centre', 'Everywhere but near the poles']],
			['Alberta 3TM', 'Strips 3° wide', ['Central scale 0.9999', 'Zero at the centre, so it can go below', 'City and property surveys']],
			['Alberta 10TM', 'One strip for the whole province', ['Central scale 0.9992', 'From 115° west', 'Provincial maps and data']],
			['MTM', 'Strips 3° wide, in Ontario, Quebec and the east', ['Central scale 0.9999', '304,800 m at the centre, which is a million feet', 'Engineering and city maps']],
			['Canada Atlas Lambert', 'A cone, for all of Canada', ['True along 49° and 77°', 'Shapes are right, and sizes nearly', 'National maps']],
			['Web Mercator', 'Google, and most web maps', ['North’s always up', 'At Regina, lengths are 1.57 times too long', 'For looking, and not for measuring']],
			['State Plane', 'The American states', ['Zones follow county lines', 'Some are in feet', 'Look for it in Montana and North Dakota reports']],
			['A mine grid', 'One site only', ['Often turned to follow the ore', 'Its north may not be north', 'Useless without the sums that tie it to UTM']],
		] },
		mistakes: { label: 'Mistake', items: [
			['NAD27 plotted as NAD83', 'About 220 m too far south, in Canada', ['All the points move the same way', 'East or west by up to about 100 m more', 'Set the right datum, then convert']],
			['Wrong zone', 'About 420 km east or west, at Regina’s latitude', ['Usually 12 typed for 13, or the other way', 'Lands in Alberta or Manitoba', 'Obvious on a map, and easy to miss in a table']],
			['Easting and northing swapped', 'Lands far away, or nowhere', ['An easting has six digits, and a northing has seven', 'Some countries and programs put north first', 'Check how many digits']],
			['No minus sign on longitude', 'Lands in Asia', ['Canada’s longitudes are below zero', 'Some old files leave it out on purpose', 'Regina turns up in Siberia']],
			['Converted twice', 'About 220 m too far north', ['Someone had already done it', 'The note in the file wasn’t changed', 'Keep the original columns']],
			['Grid bearing used as true', 'Off by up to about 2½° here', ['That’s 44 m off after a kilometre', 'Worst at a zone’s edges', 'Write which north beside every bearing']],
			['Too few digits', '5275 for 527,500', ['Shortened from a map’s edge', 'Without the map, nobody knows the rest', 'Write all of them']],
		] },
		people: { label: 'Person', items: [
			['Eratosthenes', 'Measured the earth with a shadow, about 240 BCE', ['Noon shadows in two cities', 'A gap of one-fiftieth of a circle', 'Close to right, though nobody’s sure how long his unit was']],
			['Gerardus Mercator', 'Made the sailors’ map, in 1569', ['A straight line on it is a steady compass course', 'Far too big near the poles', 'Turned on its side, it’s the basis of UTM']],
			['Johann Lambert', 'Turned Mercator’s map sideways, in 1772', ['Accurate along one line of longitude', 'Worked out for a round earth', 'The same paper has the cone used for maps of Canada']],
			['Carl Friedrich Gauss', 'Made it work for a flattened earth, in the 1820s', ['For a survey of Hanover, in Germany', 'Kept every small shape true', 'Left much of it unpublished']],
			['Louis Krüger', 'Published the formulas, in 1912', ['They could be worked through by hand', 'The map’s often called Gauss–Krüger', 'This guide’s tools still use his series']],
			['Alexander Ross Clarke', 'Worked out the ellipsoid behind NAD27, in 1866', ['A British army engineer', 'Used arcs measured around the world', 'Within 70 m of today’s radius']],
			['William F. King', 'First head of Canada’s Geodetic Survey, from 1909', ['Started surveying the Prairies in his teens', 'Chief Astronomer before that', 'Also worked on the Dominion Land Survey’s meridians']],
			['Gladys West', 'Modelled the earth’s shape for GPS, in the 1970s and 1980s', ['A mathematician with the U.S. Navy', 'Used satellites that measured the sea’s height', 'Her work went into the geoid models GPS needed']],
		] },
	};

	const TALES = {
		utm: { label: 'How UTM came about', items: [
			['Mercator’s map', 1569, null, 'A map wrapped around the equator. It keeps angles right, but the scale grows toward the poles.'],
			['Turned on its side', 1772, null, 'Johann Lambert wrapped it around a line of longitude instead. Now a strip running north and south is nearly perfect.'],
			['Gauss and Hanover', 1820, 1844, 'Carl Friedrich Gauss adapted it for a flattened earth, to survey one German kingdom.'],
			['Krüger’s formulas', 1912, null, 'Louis Krüger published a way to work it out by hand to any accuracy.'],
			['Germany’s strips', 1923, null, 'Germany chose strips 3° wide, with 500,000 m added to every easting so that none fell below zero.'],
			['Six-degree strips', 1930, 1943, 'The Soviet Union used strips 6° wide, since it was so large. Germany’s army took those up during the war.'],
			['UTMREF', 1943, 1944, 'German air photo maps from these years have a grid with the same zones and letters. They were found in an archive in 2014.'],
			['The American army’s grid', 1947, null, 'The U.S. Army adopted the Universal Transverse Mercator grid, with 0.9996 at the centre. It replaced dozens of older grids.'],
			['All the forces', 1949, null, 'UTM, a polar grid and the lettered squares of MGRS became standard for every U.S. service. NATO followed soon after.'],
			['On Canada’s maps', 1950, 1980, 'National topographic maps carried the grid, and civilians took it up. The dates are rough.'],
		] },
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
	};

	const CITIES = [['Regina', 50.4452, -104.6189], ['Saskatoon', 52.13, -106.67], ['La Ronge', 55.1, -105.28], ['Uranium City', 59.57, -108.61], ['Creighton', 54.756, -101.9], ['Estevan', 49.14, -102.99], ['Lloydminster', 53.28, -110.005], ['Vancouver', 49.28, -123.12], ['Calgary', 51.05, -114.07], ['Winnipeg', 49.9, -97.14], ['Toronto', 43.65, -79.38], ['Halifax', 44.65, -63.57], ['Whitehorse', 60.72, -135.05], ['Churchill', 58.77, -94.17]].map(([name, lat, lon]) => ({ name, lat, lon }));

	// EPSG codes for a UTM zone north of the equator. CSRS codes follow no pattern, so they're listed
	const CSRS = { 7: 3154, 8: 3155, 9: 3156, 10: 3157, 11: 2955, 12: 2956, 13: 2957, 14: 3158, 15: 3159, 16: 3160, 17: 2958, 18: 2959, 19: 2960, 20: 2961, 21: 2962, 22: 3761 };
	const CODES = zone => [['WGS84', 32600 + zone], ...(zone >= 1 && zone <= 23 ? [['NAD83 (original)', 26900 + zone]] : []), ...(CSRS[zone] ? [['NAD83(CSRS)', CSRS[zone]]] : []), ...(zone >= 1 && zone <= 22 ? [['NAD27', 26700 + zone]] : [])];

	const GROUPS = ['UTM', 'Directions and scale', 'Shape of the earth', 'Datums', 'Heights', 'Other grids'];
	const TERMS = [
		['UTM', 'UTM', 'Universal Transverse Mercator: a grid in metres, in 60 zones around the world', 'One grid system, and not one map'],
		['UTM', 'Zone', 'A strip 6° of longitude wide, numbered 1 to 60 going east from 180°', 'Most of Saskatchewan is in 13'],
		['UTM', 'Central meridian', 'The line of longitude down the middle of a zone', 'Its easting is always 500,000'],
		['UTM', 'Easting', 'Metres east of a line 500 km west of the central meridian', 'Six digits'],
		['UTM', 'Northing', 'Metres north of the equator', 'Seven digits in Canada. In the south, 10,000,000 is added'],
		['UTM', 'False easting', 'The 500,000 added so that no easting is below zero', 'The line where easting would be zero is outside the zone'],
		['UTM', 'Latitude band', 'A letter for each 8° of latitude, C to X', 'From MGRS. Optional in a UTM coordinate'],
		['UTM', 'UPS', 'Universal Polar Stereographic: the grid used near the poles', 'North of 84°, and south of 80°'],
		['UTM', 'Graticule', 'Lines of latitude and longitude drawn on a map', 'The UTM grid is at a slight angle to them'],
		['Directions and scale', 'Scale factor', 'Distance on the grid divided by distance on the ellipsoid', '0.9996 at a central meridian'],
		['Directions and scale', 'Combined factor', 'The scale factor times the height factor', 'Takes a distance on the ground to one on the grid'],
		['Directions and scale', 'Secant', 'Cutting through, as the cylinder behind UTM does', 'It gives two lines where the scale is exact'],
		['Directions and scale', 'Conformal', 'Keeps angles, and the shape of small things', 'UTM, Mercator and Lambert’s cone all do'],
		['Directions and scale', 'Grid north', 'Straight up along the grid’s lines', 'The same as true north only at the central meridian'],
		['Directions and scale', 'Grid convergence', 'The angle between true north and grid north', 'Up to about 2½° in Saskatchewan'],
		['Directions and scale', 'Declination', 'The angle between true north and magnetic north', 'It changes from year to year'],
		['Shape of the earth', 'Geodesy', 'The science of measuring the earth’s size, shape, gravity and position in space', 'Everything here rests on it'],
		['Shape of the earth', 'Ellipsoid', 'A slightly flattened ball, used as a stand-in for the earth', 'Set by two numbers: its radius, and how flat it is'],
		['Shape of the earth', 'Flattening', 'How much shorter the earth is from pole to pole', 'About 1 part in 298, or 21 km in the radius'],
		['Shape of the earth', 'Geodetic latitude', 'The angle between the equator and a line straight out of the ellipsoid', 'The ordinary kind, on every map'],
		['Shape of the earth', 'Geocentric latitude', 'The angle measured at the earth’s centre', 'Up to 0.19° different'],
		['Shape of the earth', 'Triangulation', 'Finding places from one measured length and a lot of angles', 'How every old datum was made'],
		['Shape of the earth', 'Deflection of the vertical', 'How far a plumb line leans from straight out of the ellipsoid', 'Why star sightings and GPS disagree at Greenwich'],
		['Datums', 'Datum', 'An ellipsoid and where it’s placed, so that coordinates mean something', 'Without one, a coordinate isn’t finished'],
		['Datums', 'Reference frame', 'A datum made real, by points with measured coordinates', 'ITRF2020 is one'],
		['Datums', 'Epoch', 'The date that coordinates are for', 'Needed because the ground moves'],
		['Datums', 'NTv2', 'Canada’s file of shifts from NAD27 to NAD83', 'The right way to convert old coordinates'],
		['Datums', 'PPP', 'Precise point positioning: sending a GPS file away to be worked out to centimetres', 'Canada’s service is free'],
		['Datums', 'EPSG code', 'A number for each coordinate system', '2957 is NAD83(CSRS), zone 13'],
		['Heights', 'Geoid', 'The level surface that best fits the sea, carried on under the land', 'What “above sea level” is measured from'],
		['Heights', 'Ellipsoid height', 'Height above the ellipsoid, which is what GPS measures', 'Written as h'],
		['Heights', 'Orthometric height', 'Height above the geoid: “above sea level”', 'Written as H'],
		['Heights', 'Geoid height', 'How far the geoid is above the ellipsoid', 'Written as N. Below zero in nearly all of Canada'],
		['Heights', 'Benchmark', 'A lasting mark with a measured height', 'Many are brass, set in rock or a wall'],
		['Heights', 'Glacial rebound', 'The land rising since the ice sheets melted', 'About 1 cm a year near Hudson Bay'],
		['Other grids', 'MGRS', 'Military Grid Reference System: UTM with letters for the 100 km squares', 'Such as 13U ER 27364 86801'],
		['Other grids', 'Lambert conformal conic', 'A map made by wrapping a cone around the earth', 'Good for places that are wide from east to west'],
		['Other grids', 'Web Mercator', 'The map behind Google Maps and most others online', 'Don’t measure on it'],
		['Other grids', 'Local grid', 'A grid made for one site, such as a mine', 'Needs its own sums to get to UTM'],
	].map(([group, name, means, note]) => ({ group, name, means, note }));
	return { SETS, TALES, CITIES, CODES, GROUPS, TERMS };
})();
