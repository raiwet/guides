// What's looked up and flipped through. Nothing here touches the page.
//   SETS    id: { label, items: [[name, words, [three steps]]] }, which become set_<id> in explorers.js
//   TALES   id: { label, items: [[name, from, to, words]] }, in years. to is null for a moment. They become tale_<id>
//   TERMS   the glossary, in GROUPS          CITIES and CODES come from the shared geodesy.js
const Facts = (function () {
	const SETS = {
		uses: { label: 'Where', items: [
			['Topographic maps', 'The fine grid on Canada’s 1:50,000 and 1:250,000 sheets', ['Lines are 1 km apart on 1:50,000', 'Numbers are along the edges', 'The margin says which zone and datum']],
			['Exploration', 'Claims, soil grids, samples and drill collars', ['Distances in metres, with no converting', 'Easy to plan lines and spacings', 'What most geology software expects']],
			['GPS receivers', 'A setting, usually called UTM or UTM UPS', ['They work in latitude and longitude inside', 'UTM is worked out for the screen', 'The datum’s a separate setting']],
			['Air photos, lidar and satellites', 'Most are delivered in UTM', ['A square pixel stays square', 'A tile’s name often has its corner in it', 'Big areas get split by zone']],
			['Search and rescue, and the military', 'As MGRS, a shorter way to write UTM', ['Fewer digits to say over a radio', 'Letters in place of the big numbers', 'The same lines on the map']],
		] },
		datums: { label: 'Datum', items: [
			['NAD27', 'The old one: maps, claims and holes from before about 1990', ['An older ellipsoid, pinned in Kansas', 'Northings about 220 m lower than NAD83’s, in Canada', 'Convert it with the official grid file']],
			['NAD83', 'The usual one in Canada now', ['Centred on the earth, nearly', 'NAD83(CSRS) is its exact version', 'Most government maps and data']],
			['WGS84', 'What GPS uses', ['About 1.5 m from NAD83 in Saskatchewan', 'The gap grows by 2 cm a year', 'The same as NAD83 for a hand sample, and not for a survey']],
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
			['Gerardus Mercator', 'Made the sailors’ map, in 1569', ['A straight line on it is a steady compass course', 'Far too big near the poles', 'Turned on its side, it’s the basis of UTM']],
			['Johann Lambert', 'Turned Mercator’s map sideways, in 1772', ['Accurate along one line of longitude', 'Worked out for a round earth', 'The same paper has the cone used for maps of Canada']],
			['Carl Friedrich Gauss', 'Made it work for a flattened earth, in the 1820s', ['For a survey of Hanover, in Germany', 'Kept every small shape true', 'Left much of it unpublished']],
			['Louis Krüger', 'Published the formulas, in 1912', ['They could be worked through by hand', 'The map’s often called Gauss–Krüger', 'This guide’s tools still use his series']],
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
	};

	const GROUPS = ['UTM', 'Directions and scale', 'What’s underneath', 'Other grids'];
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
		['What’s underneath', 'Geodesy', 'The science of measuring the earth’s size, shape, gravity and position in space', 'Everything here rests on it'],
		['What’s underneath', 'Ellipsoid', 'A slightly flattened ball, used as a stand-in for the earth', 'Set by two numbers: its radius, and how flat it is'],
		['What’s underneath', 'Datum', 'An ellipsoid and where it’s placed, so that coordinates mean something', 'Without one, a coordinate isn’t finished'],
		['What’s underneath', 'Epoch', 'The date that coordinates are for', 'Needed because the ground moves'],
		['What’s underneath', 'NTv2', 'Canada’s file of shifts from NAD27 to NAD83', 'The right way to convert old coordinates'],
		['What’s underneath', 'EPSG code', 'A number for each coordinate system', '2957 is NAD83(CSRS), zone 13'],
		['What’s underneath', 'Geoid', 'The level surface that best fits the sea, carried on under the land', 'What “above sea level” is measured from'],
		['Other grids', 'MGRS', 'Military Grid Reference System: UTM with letters for the 100 km squares', 'Such as 13U ER 27364 86801'],
		['Other grids', 'Lambert conformal conic', 'A map made by wrapping a cone around the earth', 'Good for places that are wide from east to west'],
		['Other grids', 'Web Mercator', 'The map behind Google Maps and most others online', 'Don’t measure on it'],
		['Other grids', 'Local grid', 'A grid made for one site, such as a mine', 'Needs its own sums to get to UTM'],
	].map(([group, name, means, note]) => ({ group, name, means, note }));
	return { SETS, TALES, GROUPS, TERMS, CITIES: Geodesy.CITIES, CODES: Geodesy.CODES };
})();
