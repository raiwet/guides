// What's looked up: datums, projections, codes, layers, file types, free data, satellites, what goes on a map, and the words.
// Where each comes from is in about/maps.md. Nothing here touches the page.
const Atlas = (function () {
	const CHECKED = 'December 2026', PLACES = [{ id: 'regina', name: 'Regina', lat: 50.4452, lon: -104.6189 }, { id: 'saskatoon', name: 'Saskatoon', lat: 52.1332, lon: -106.67 }, { id: 'estevan', name: 'Estevan', lat: 49.1392, lon: -102.9861 }, { id: 'ronge', name: 'La Ronge', lat: 55.1, lon: -105.2842 }, { id: 'uranium', name: 'Uranium City', lat: 59.5689, lon: -108.6106 }, { id: 'creighton', name: 'Creighton', lat: 54.7567, lon: -101.8981 }, { id: 'swift', name: 'Swift Current', lat: 50.2881, lon: -107.7939 }];
	const DATUMS = [
		{ id: 'nad27', name: 'NAD27', year: '1927', from: 'A chain of survey triangles, starting from a ranch in Kansas', use: 'Old claims, old drill holes, and older map sheets', off: 'In Regina, UTM northings are about 220 m different from NAD83’s, and eastings about 40' },
		{ id: 'nad83', name: 'NAD83, the first one', year: '1986', from: 'Satellites, and the centre of the earth', use: 'Most maps and files since about 1990', off: 'Within a metre or so of the newer ones' },
		{ id: 'csrs', name: 'NAD83(CSRS)', year: '1998 on', from: 'Permanent GPS stations across Canada. It rides along with the continent', use: 'What Canadian surveyors use today. It has versions, and a date (its epoch)', off: 'Centimetres to about a metre from the first NAD83' },
		{ id: 'wgs84', name: 'WGS84', year: '1984 on', from: 'GPS itself. It’s fixed to the whole earth, so North America slides across it', use: 'Phones, web maps and GPS units', off: 'About 1 to 2 m from NAD83 now, and growing by 2 cm a year' },
		{ id: 'natrf', name: 'NATRF2022', year: 'coming', from: 'A new start, shared with the United States', use: 'Canada’s government plans to move to it in early 2027, and provinces by about 2030', off: 'About 1 to 2 m from NAD83(CSRS)' },
	];
	const PROJECTIONS = [
		{ id: 'mercator', name: 'Web Mercator', keeps: 'Shapes and compass directions', breaks: 'Size. Uranium City’s drawn twice as long as it is, so four times the area', use: 'Web maps, such as Google’s. Never measure on it' },
		{ id: 'equal', name: 'Equal-area', keeps: 'Size. A hectare’s a hectare everywhere', breaks: 'Shapes, near the edges', use: 'Anything where you compare how much: forest, farmland, ore' },
		{ id: 'plate', name: 'Plain latitude and longitude', keeps: 'Nothing, really', breaks: 'Both. Saskatchewan comes out far too wide', use: 'Storing points. Not for looking at, and never for measuring' },
		{ id: 'conic', name: 'Lambert conic', keeps: 'Shapes, and nearly everything between two lines of latitude', breaks: 'Straight north. It leans at the edges', use: 'Maps of all of Canada, and weather maps' },
		{ id: 'utm', name: 'UTM', keeps: 'Shapes, and distances to within 0.04%, in a strip 6° wide', breaks: 'It falls apart outside its own strip', use: 'Exploration, field work, and anything up to a few hundred km across' },
	];
	const CODES = [['4326', 'WGS84, latitude and longitude', 'What a phone gives you'], ['4617', 'NAD83(CSRS), latitude and longitude', 'Canadian government data'], ['2956', 'NAD83(CSRS), UTM zone 12N', 'Saskatchewan west of 108°'], ['2957', 'NAD83(CSRS), UTM zone 13N', 'Most of Saskatchewan'], ['3158', 'NAD83(CSRS), UTM zone 14N', 'Saskatchewan east of 102°'], ['26913', 'NAD83, the first one, UTM zone 13N', 'Lots of older files'], ['26713', 'NAD27, UTM zone 13N', 'Old holes and claims'], ['3857', 'Web Mercator', 'Web map backgrounds'], ['3978', 'Canada Atlas Lambert', 'Maps of all of Canada']].map(([id, name, use]) => ({ id, name, use }));
	const KINDS = [
		{ id: 'point', name: 'Points', is: 'One pair of coordinates each', like: 'Drill collars, samples, wells, towns seen from far off', ask: 'How many? How close?' },
		{ id: 'line', name: 'Lines', is: 'Points joined in order', like: 'Roads, creeks, faults, contacts, a flight path', ask: 'How long? What does it cross?' },
		{ id: 'polygon', name: 'Polygons', is: 'A line that comes back to its start, and what’s inside', like: 'Claims, lakes, rock units, quarter sections', ask: 'How big? What’s in it?' },
		{ id: 'raster', name: 'Rasters', is: 'A picture made of squares, with a number in each', like: 'Heights, satellite pictures, magnetics, a scanned map', ask: 'What’s the value right here?' },
	];
	const FILES = [
		{ id: 'gpkg', name: 'GeoPackage', ends: '.gpkg', good: 'One file, many layers, and it’s free and open. QGIS’s own choice', bad: 'Some older programs can’t open it' },
		{ id: 'shp', name: 'Shapefile', ends: '.shp', good: 'Everything reads it', bad: 'It’s at least three files that have to stay together, names are cut to 10 letters, and it stops at 2 GB' },
		{ id: 'geojson', name: 'GeoJSON', ends: '.geojson', good: 'Plain text, and great for web pages', bad: 'Always latitude and longitude, and slow when it’s big' },
		{ id: 'kml', name: 'KML and KMZ', ends: '.kmz', good: 'Opens in Google Earth, so anyone can look at it', bad: 'Its table is weak. Send it to look at, not to work with' },
		{ id: 'gpx', name: 'GPX', ends: '.gpx', good: 'What GPS units and hiking apps speak', bad: 'Only points and tracks' },
		{ id: 'tif', name: 'GeoTIFF', ends: '.tif', good: 'A picture that knows where it goes', bad: 'Can be huge' },
		{ id: 'csv', name: 'CSV', ends: '.csv', good: 'A plain table. Two columns can be coordinates', bad: 'It doesn’t say which datum or zone. Write that in the name' },
		{ id: 'dxf', name: 'DXF and DWG', ends: '.dxf', good: 'What engineers and surveyors send', bad: 'Often in its own made-up coordinates. Ask' },
	];
	const TASKS = [
		{ id: 'buffer', name: 'Buffer', does: 'Draws a zone a set distance around things', ask: 'What’s within 100 m of a creek?' },
		{ id: 'clip', name: 'Clip', does: 'Cuts one layer to the shape of another, like a cookie cutter', ask: 'Show me only the roads inside our claims' },
		{ id: 'intersect', name: 'Intersect', does: 'Keeps only where two overlap, with both their tables', ask: 'Which parts of our claims are on peatland, and whose claims?' },
		{ id: 'union', name: 'Union', does: 'Keeps all of both, cut up wherever they cross', ask: 'Split the land by rock type and by owner, and keep everything' },
		{ id: 'difference', name: 'Difference', does: 'Takes one shape out of another', ask: 'What’s left of the claim once the lakes are gone?' },
		{ id: 'dissolve', name: 'Dissolve', does: 'Melts neighbours that share a value into one', ask: 'Turn 400 rock polygons into 6 rock types' },
		{ id: 'spatial', name: 'Join by place', does: 'Gives each thing the facts of whatever it’s in, or nearest to', ask: 'Which rock unit is each sample sitting on?' },
		{ id: 'table', name: 'Join by name', does: 'Hooks a table onto a layer, by a column they share', ask: 'Put the assays from this spreadsheet on the collars' },
	];
	const SKY = [
		{ id: 'sentinel', name: 'Sentinel-2', sees: '10 m squares', back: 'every 5 days', since: '2015', cost: 'free', good: 'The first one to try. Colour, near infrared and shortwave' },
		{ id: 'landsat', name: 'Landsat 8 and 9', sees: '30 m squares, or 15 in grey', back: 'every 8 days', since: 'Landsats go back to 1972', cost: 'free', good: 'Looking back 50 years. It also sees heat' },
		{ id: 'radar', name: 'Radar (Sentinel-1)', sees: 'about 10 to 20 m', back: 'every week or two', since: '2014', cost: 'free', good: 'It sees through cloud and at night. Floods, ice, and ground that’s sinking' },
		{ id: 'sharp', name: 'Paid satellites', sees: '30 to 50 cm squares', back: 'when you order it', since: 'about 2000', cost: 'by the square kilometre', good: 'Trucks, trails and drill pads' },
		{ id: 'drone', name: 'A drone', sees: '1 to 5 cm squares', back: 'whenever you like', since: 'today', cost: 'your time, and a licence', good: 'One outcrop, one pit, one pad' },
	];
	const COLOURS = [
		{ id: 'true', name: 'As your eye sees it', uses: 'Red, green and blue', plants: 'dark green', water: 'dark blue', rock: 'brown and grey', good: 'Showing people. Finding your way' },
		{ id: 'false', name: 'False colour', uses: 'Near infrared shown as red', plants: 'bright red', water: 'nearly black', rock: 'grey and blue', good: 'Plants. Healthy leaves shine in near infrared' },
		{ id: 'short', name: 'Shortwave', uses: 'Two kinds of shortwave, with one other', plants: 'green', water: 'black', rock: 'pinks, blues and oranges', good: 'Rock, clay, burns and wet ground. The geologist’s choice, where it’s bare' },
	];
	const DATA = [
		{ id: 'geohub', name: 'Saskatchewan GeoHub', has: 'The province’s open layers: Crown land, lakes, fires, forests, minerals and more', find: 'geohub.saskatchewan.ca' },
		{ id: 'geoatlas', name: 'Mining and Petroleum GeoAtlas', has: 'Bedrock geology, claims, drill holes, wells, mineral showings and surveys, on a map you can click', find: 'gisappl.saskatchewan.ca/geoatlas' },
		{ id: 'smdi', name: 'Mineral Deposit Index', has: 'Every known showing in Saskatchewan, with its story', find: 'on the GeoAtlas' },
		{ id: 'hrdem', name: 'HRDEM Mosaic', has: 'Canada’s heights at 1 to 2 m, mostly from lidar, where it’s been flown', find: 'open.canada.ca' },
		{ id: 'mrdem', name: 'MRDEM', has: 'Heights for all of Canada at 30 m', find: 'open.canada.ca' },
		{ id: 'canvec', name: 'CanVec', has: 'Lakes, roads, buildings and contours for the whole country', find: 'open.canada.ca' },
		{ id: 'copernicus', name: 'Copernicus Browser', has: 'Sentinel pictures, and Landsat, to look at and download', find: 'browser.dataspace.copernicus.eu' },
		{ id: 'osm', name: 'OpenStreetMap', has: 'Roads, trails and buildings, drawn by volunteers. Often newer than the government’s', find: 'openstreetmap.org' },
	];
	const PARTS = [
		{ id: 'title', name: 'Title', does: 'What, where and when, in one line', without: 'Nobody knows what they’re looking at' },
		{ id: 'legend', name: 'Legend', does: 'What each colour and symbol means', without: 'Red could be gold, or danger' },
		{ id: 'bar', name: 'Scale bar', does: 'How long a kilometre is. It still works if the map’s shrunk or on a screen', without: 'A pond or a sea?' },
		{ id: 'north', name: 'North arrow', does: 'Which way’s up. Say if it’s true or grid north', without: 'People assume up is north. It isn’t always' },
		{ id: 'grid', name: 'Coordinates', does: 'A grid or ticks with numbers, and the datum and zone', without: 'Nobody can go there' },
		{ id: 'inset', name: 'Small map', does: 'Where this is, in a place people know', without: 'It could be anywhere' },
		{ id: 'source', name: 'Sources and date', does: 'Who made it, from what, and when', without: 'Nobody can check it, or knows if it’s old' },
	];
	const CHECKS = [
		{ id: 'datum', ask: 'Does it say which datum and zone?', no: 'Add it. It’s the first thing the next person needs, and the easiest to lose.', weight: 3 },
		{ id: 'line', ask: 'Do your layers line up with a background picture?', no: 'One of them has the wrong datum or zone. Fix that before anything else.', weight: 3 },
		{ id: 'measure', ask: 'Did you measure in UTM or on the ellipsoid, not in Web Mercator?', no: 'Areas could be out by two to four times.', weight: 3 },
		{ id: 'units', ask: 'Are units written beside every number?', no: 'ppm or percent? Metres or feet? Say so.', weight: 3 },
		{ id: 'legend', ask: 'Is everything on the map in the legend, and the other way round?', no: 'Take out what isn’t there, and explain what is.', weight: 2 },
		{ id: 'bar', ask: 'Is there a scale bar, not just “1:20,000”?', no: 'A written scale’s wrong the moment someone shrinks the page.', weight: 2 },
		{ id: 'colour', ask: 'Could someone who’s colour-blind read it?', no: 'Go from light to dark, or change the shapes too. About 1 man in 12 can’t tell some reds from greens.', weight: 2 },
		{ id: 'print', ask: 'Can you read the smallest words at the size it’ll be used?', no: 'Make them bigger, or take some out. Print it once and look.', weight: 2 },
		{ id: 'source', ask: 'Does it say where the data came from, and the date?', no: 'Many open licences ask for it, and so will your reader.', weight: 2 },
		{ id: 'one', ask: 'Can you say in one sentence what it shows?', no: 'It may be two maps. Split it.', weight: 1 },
	];
	const TERMS = [
		['scale', 'Scale', 'How many times smaller the map is than the ground', '1:20,000 means 1 cm is 200 m. A “large scale” map shows a small place in detail.', 'Reading a map'],
		['bearing', 'Bearing', 'A direction, in degrees clockwise from north', 'East is 90, and west is 270. Three digits: 045.', 'Reading a map'],
		['declination', 'Declination', 'The angle between true north and where a compass points', 'It changes with place and time. Look it up each year.', 'Reading a map'],
		['convergence', 'Convergence', 'The angle between true north and the map’s grid lines', 'Zero in the middle of a UTM zone, and up to about 2.6° at the edges here.', 'Reading a map'],
		['contour', 'Contour', 'A line that joins places of the same height', 'Close together is steep.', 'Reading a map'],
		['graticule', 'Graticule', 'Lines of latitude and longitude drawn on a map', 'They’re often curved. Grid lines are straight.', 'Reading a map'],
		['lat', 'Latitude', 'How far north or south of the equator, in degrees', 'A degree’s about 111 km, everywhere.', 'Where on earth'],
		['lon', 'Longitude', 'How far east or west of Greenwich, in degrees', 'West is a minus. A degree’s 73 km at the US border, and 56 at 60°.', 'Where on earth'],
		['ellipsoid', 'Ellipsoid', 'A slightly squashed ball, close to the shape of the earth', 'The earth’s 43 km wider than it’s tall.', 'Where on earth'],
		['geoid', 'Geoid', 'Where the sea would sit if it ran under the land', 'Heights above sea level are measured from it. GPS doesn’t know it by itself.', 'Where on earth'],
		['datum', 'Datum', 'The starting point that a set of coordinates is measured from', 'The same numbers on another datum are another place.', 'Where on earth'],
		['epoch', 'Epoch', 'The date that coordinates are good for', 'Continents move, so precise ones need a date, such as 2010.0.', 'Where on earth'],
		['projection', 'Projection', 'A rule for flattening the round earth onto a page', 'Every one bends something.', 'Where on earth'],
		['utm', 'UTM', 'A set of 60 strips, each 6° wide, with its own grid in metres', 'Saskatchewan’s in 12, 13 and 14.', 'Where on earth'],
		['easting', 'Easting and northing', 'Metres east and north on a grid', 'In UTM, eastings have 6 digits, and northings here have 7.', 'Where on earth'],
		['epsg', 'EPSG code', 'A number that stands for one exact coordinate system', '2957 is NAD83(CSRS), UTM zone 13N.', 'Where on earth'],
		['township', 'Township', 'A square of 36 sections, about 6 miles on a side', 'It’s how land’s described across most of the southern Prairies.', 'Where on earth'],
		['nts', 'NTS', 'Canada’s numbering for topographic map sheets, such as 72I/7', 'Assessment files and old maps are sorted by it.', 'Where on earth'],
		['gis', 'GIS', 'Software that stacks maps, and answers questions about them', 'Geographic information system. QGIS is free. ArcGIS is the big paid one.', 'Layers and files'],
		['layer', 'Layer', 'One kind of thing on a map, that you can turn on and off', 'Roads in one, claims in another.', 'Layers and files'],
		['vector', 'Vector', 'Data made of points, lines and polygons', 'Its edges stay sharp however close you zoom.', 'Layers and files'],
		['raster', 'Raster', 'Data made of a grid of squares, with a number in each', 'Zoom in, and you see the squares.', 'Layers and files'],
		['attribute', 'Attribute', 'A fact about a thing on the map, kept in its table', 'A collar’s depth, year and azimuth.', 'Layers and files'],
		['key', 'Key', 'A column that matches rows in two tables', 'Hole names, spelled exactly the same.', 'Layers and files'],
		['resolution', 'Resolution', 'How wide each square of a raster is on the ground', 'You can’t see things smaller than two or three squares.', 'Layers and files'],
		['metadata', 'Metadata', 'Facts about the data: who, when, how, and on what datum', 'It’s boring until you need it.', 'Layers and files'],
		['georeference', 'Georeferencing', 'Telling the computer where a picture goes on the earth', 'You match corners or crossroads to known coordinates.', 'Working with it'],
		['digitize', 'Digitizing', 'Drawing over a map or picture to make a layer', 'Turn on snapping, so that edges meet.', 'Working with it'],
		['topology', 'Topology', 'How things touch, overlap and join', 'Good polygons share edges, with no gaps and no overlaps.', 'Working with it'],
		['sliver', 'Sliver', 'A tiny, thin polygon made by edges that almost match', 'It’s a sign that two layers were drawn separately.', 'Working with it'],
		['interpolation', 'Interpolation', 'Filling in values between places you measured', 'It’s a guess. Show the points it came from.', 'Working with it'],
		['dem', 'Elevation model (DEM)', 'A raster with a height in every square', 'A terrain model is bare ground. A surface model has the trees and roofs.', 'Working with it'],
		['hillshade', 'Hillshade', 'A picture of land as if a low sun were shining on it', 'By custom, the sun’s in the northwest. Lit from the south, hills look like holes.', 'Working with it'],
		['lidar', 'Lidar', 'Measuring heights with laser pulses from a plane or drone', 'Some get between the leaves, so you can see the ground.', 'Working with it'],
		['band', 'Band', 'One range of colour that a satellite records', 'Some are colours your eye can’t see.', 'Working with it'],
		['ndvi', 'NDVI', 'A number for how green and leafy a place is', 'It’s near infrared against red. Near 1 is thick leaves.', 'Working with it'],
		['rtk', 'RTK', 'GPS that’s corrected as you go, to within a couple of cm', 'It needs a base station, or a data signal from one.', 'Working with it'],
		['choropleth', 'Choropleth', 'A map with areas shaded by a number', 'Use a rate, not a total, or big places always win.', 'Making a map'],
		['class', 'Class', 'A group of numbers that share a colour', 'Where you split them changes the story.', 'Making a map'],
		['ramp', 'Colour ramp', 'A row of colours that goes with low to high', 'Light to dark reads without a legend. A rainbow doesn’t.', 'Making a map'],
		['generalize', 'Generalizing', 'Leaving things out and smoothing them as a map gets smaller', 'It’s not lazy. It’s what makes a map readable.', 'Making a map'],
		['inset', 'Inset', 'A small map in the corner that shows where the big one is', 'Or a close-up of one busy spot.', 'Making a map'],
	].map(([id, name, means, note, group]) => ({ id, name, means, note, group }));
	const find = (list, id) => list.find(one => one.id === id);
	return { CHECKED, PLACES, DATUMS, PROJECTIONS, CODES, KINDS, FILES, TASKS, SKY, COLOURS, DATA, PARTS, CHECKS, TERMS, find };
})();
