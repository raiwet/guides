// The basin itself, as numbers: its layers, its towns, one slice through it, maps of it through time, and the sums. Nothing here touches the page.
//   PHASES    the long stretches the history falls into: id, name, from, to (Ma), what was happening
//   LAYERS    id: { name, phase, a, b (its oldest and youngest stage), rock, where, what, use }. Ages come from the shared time.js
//   SAME      rows of layers about the same age: [BC and the northwest, Alberta's plains, Saskatchewan, Manitoba], oldest last
//   TOWNS     name, province, depth of its deepest sandstone (km) and how hot it is there (°C), from Majorowicz and Grasby (2021)
//   SLICE     a line from the foothills past Calgary and Saskatoon to the Shield: km along, depth of the basement and base of the foreland (km)
//   SCENES    what the map looked like at a dozen times. The seas are sketches, after the 1994 Atlas and general knowledge
const Basin = (function () {
	const G = 9.80665, sum = list => list.reduce((a, b) => a + b, 0);

	const PHASES = [
		['margin', 'Rifted edge', 720, 485, 'A continent splits, and a new ocean opens to the west. Sand, then limestone, builds up on the sinking edge.'],
		['platform', 'Shallow seas on the platform', 485, 359, 'Warm seas flood the continent again and again, leaving limestone, reefs and salt.'],
		['late', 'Restless platform', 359, 160, 'Small mountain belts to the west and south disturb the edge. Limestone, then silt and sand, with long gaps.'],
		['foreland', 'Foreland basin', 160, 56, 'Land collides with the west coast. Mountains rise, their weight bends the plate, and mud and sand pour east.'],
		['unroof', 'Erosion', 56, 2.58, 'The squeezing stops. The basin rises, and rivers carry away a kilometre or more of rock.'],
		['ice', 'Ice ages', 2.58, 0, 'Ice sheets come and go. They scrape the top, and push fresh water deep into the edges.'],
	].map(([id, name, from, to, what]) => ({ id, name, from, to, what }));

	const LAYERS = [
		['drift', 'Glacial drift', 'ice', 'Gelasian', 'Meghalayan', 'till', 'Nearly everywhere', 'Till, sand, gravel and lake clay', 'Shallow groundwater, sand and gravel'],
		['cypress', 'Cypress Hills Formation', 'unroof', 'Bartonian', 'Aquitanian', 'gravel', 'Hilltops of southwest Saskatchewan and southeast Alberta', 'River gravel from the mountains', 'Gravel, and fossil mammals'],
		['paskapoo', 'Paskapoo Formation', 'foreland', 'Danian', 'Thanetian', 'sandstone', 'Alberta, along the foothills', 'River sand and mud', 'Alberta’s most used bedrock aquifer'],
		['ravenscrag', 'Ravenscrag Formation', 'foreland', 'Danian', 'Thanetian', 'sandstone', 'Southern Saskatchewan', 'River sand, mud and coal', 'Lignite at Estevan, Coronach and Willow Bunch'],
		['frenchman', 'Frenchman Formation', 'foreland', 'Maastrichtian', 'Maastrichtian', 'sandstone', 'Southern Saskatchewan', 'River sand and mud', 'The last dinosaurs, including Scotty'],
		['whitemud', 'Whitemud Formation', 'foreland', 'Maastrichtian', 'Maastrichtian', 'mudstone', 'Southern Saskatchewan', 'White clay and sand, deeply weathered', 'Clay for brick and pottery'],
		['horseshoe', 'Horseshoe Canyon Formation', 'foreland', 'Campanian', 'Maastrichtian', 'sandstone', 'Central Alberta', 'Delta, swamp and river beds', 'Coalbed methane, coal, and Drumheller’s dinosaurs'],
		['bearpaw', 'Bearpaw Formation', 'foreland', 'Campanian', 'Maastrichtian', 'mudstone', 'Southern Saskatchewan and Alberta', 'Sea mud with bentonite', 'A seal. It slides on slopes'],
		['belly', 'Belly River Group', 'foreland', 'Campanian', 'Campanian', 'sandstone', 'Alberta and western Saskatchewan', 'River and shore sand, mud and coal', 'Groundwater, shallow gas and dinosaurs'],
		['lea', 'Lea Park Formation', 'foreland', 'Campanian', 'Campanian', 'mudstone', 'Alberta and western Saskatchewan', 'Sea mud', 'A seal'],
		['milk', 'Milk River Formation', 'foreland', 'Santonian', 'Campanian', 'sandstone', 'Southern Alberta', 'Shoreline sand', 'Shallow gas and groundwater'],
		['cardium', 'Cardium Formation', 'foreland', 'Turonian', 'Coniacian', 'sandstone', 'Western Alberta', 'Shore and shelf sand', 'Oil at Pembina'],
		['specks', 'Second White Specks', 'foreland', 'Turonian', 'Turonian', 'mudstone', 'Across the basin', 'Dark mud with white specks of plankton', 'An oil source, and a marker'],
		['dunvegan', 'Dunvegan Formation', 'foreland', 'Cenomanian', 'Cenomanian', 'sandstone', 'Northwest Alberta and northeast BC', 'A large delta', 'Oil and gas'],
		['fish', 'Fish Scales', 'foreland', 'Cenomanian', 'Cenomanian', 'mudstone', 'Across the basin', 'Mud full of fish bits', 'A marker near the base of the Upper Cretaceous'],
		['viking', 'Viking Formation', 'foreland', 'Albian', 'Albian', 'sandstone', 'Alberta and western Saskatchewan', 'Shallow sea and shore sand', 'Oil at Dodsland and Kindersley'],
		['joli', 'Joli Fou Formation', 'foreland', 'Albian', 'Albian', 'mudstone', 'Alberta and Saskatchewan', 'Sea mud', 'A seal over the Mannville'],
		['mannville', 'Mannville Group', 'foreland', 'Aptian', 'Albian', 'sandstone', 'Alberta and Saskatchewan', 'River, estuary and shore sand, with coal', 'Oil sands, heavy oil, gas, and groundwater'],
		['kootenay', 'Kootenay Group', 'foreland', 'Tithonian', 'Valanginian', 'sandstone', 'Southern Rockies and foothills', 'Delta and river beds', 'Steelmaking coal in the Elk Valley'],
		['shaunavon', 'Shaunavon Formation', 'late', 'Bathonian', 'Bathonian', 'limestone', 'Southwest Saskatchewan', 'Shallow sea lime and sand', 'Medium oil'],
		['watrous', 'Watrous Formation', 'late', 'Anisian', 'Aalenian', 'mudstone', 'Southern Saskatchewan', 'Red mud, and anhydrite', 'The seal on Mississippian oil'],
		['montney', 'Montney Formation', 'late', 'Induan', 'Olenekian', 'siltstone', 'Northeast BC and northwest Alberta', 'Silt on a sloping sea floor', 'Close to half of Canada’s gas'],
		['belloy', 'Belloy Formation', 'late', 'Asselian', 'Wordian', 'sandstone', 'Northeast BC and northwest Alberta', 'Shallow sea sand and carbonate', 'Gas, and disposal'],
		['debolt', 'Rundle Group', 'late', 'Tournaisian', 'Serpukhovian', 'limestone', 'The Rockies and western Alberta', 'Shallow sea limestone', 'Oil and gas at Turner Valley'],
		['madison', 'Madison Group', 'late', 'Tournaisian', 'Visean', 'limestone', 'Southern Saskatchewan and Manitoba', 'Shallow sea limestone and anhydrite', 'Oil at Weyburn and Midale'],
		['banff', 'Banff Formation', 'late', 'Tournaisian', 'Tournaisian', 'mudstone', 'Alberta and northeast BC', 'Sea mud, then limestone', 'A seal, and some oil'],
		['bakken', 'Bakken Formation', 'late', 'Famennian', 'Tournaisian', 'siltstone', 'Southern Saskatchewan and Manitoba', 'Two black shales, with sand and silt between', 'Light oil, and a source rock'],
		['wabamun', 'Wabamun Group', 'platform', 'Famennian', 'Famennian', 'limestone', 'Alberta', 'Broad limestone and dolomite', 'Gas, and acid gas disposal'],
		['birdbear', 'Birdbear Formation', 'platform', 'Frasnian', 'Frasnian', 'limestone', 'Southern Saskatchewan', 'Shallow sea limestone and anhydrite', 'Oil in the west'],
		['nisku', 'Nisku Formation', 'platform', 'Frasnian', 'Frasnian', 'limestone', 'Alberta', 'Shelf carbonate and reefs', 'Oil. Leduc No. 1 found it here first'],
		['ireton', 'Ireton Formation', 'platform', 'Frasnian', 'Frasnian', 'mudstone', 'Alberta', 'Sea mud that buried the reefs', 'The seal on Leduc reefs'],
		['leduc', 'Leduc Formation', 'platform', 'Frasnian', 'Frasnian', 'limestone', 'Alberta', 'Reefs, mostly now dolomite', 'Oil and gas, and lithium brine'],
		['duvernay', 'Duvernay Formation', 'platform', 'Frasnian', 'Frasnian', 'mudstone', 'Alberta', 'Black mud between the reefs', 'The source of the Leduc oil, and a shale play'],
		['duperow', 'Duperow Formation', 'platform', 'Frasnian', 'Frasnian', 'limestone', 'Southern Saskatchewan', 'Cycles of limestone, dolomite and anhydrite', 'Lithium brine'],
		['souris', 'Souris River Formation', 'platform', 'Givetian', 'Frasnian', 'limestone', 'Southern Saskatchewan', 'Limestone, mud and some salt', 'A seal, and a water risk above potash'],
		['swan', 'Swan Hills Formation', 'platform', 'Givetian', 'Frasnian', 'limestone', 'West-central Alberta', 'Platforms and reefs', 'Oil and gas'],
		['dawson', 'Dawson Bay Formation', 'platform', 'Givetian', 'Givetian', 'limestone', 'Saskatchewan and Manitoba', 'Shallow sea limestone over red mud', 'The roof above the potash salt'],
		['prairie', 'Prairie Evaporite', 'platform', 'Givetian', 'Givetian', 'salt', 'Saskatchewan and eastern Alberta', 'Salt, with potash near the top', 'Potash, salt, and caverns for storage'],
		['winnipegosis', 'Winnipegosis Formation', 'platform', 'Eifelian', 'Givetian', 'limestone', 'Saskatchewan and Manitoba', 'Platforms and pinnacle reefs', 'Some oil, in the southeast'],
		['keg', 'Keg River Formation', 'platform', 'Eifelian', 'Givetian', 'limestone', 'Northern Alberta', 'Reefs', 'Oil at Rainbow Lake'],
		['lotsberg', 'Lotsberg Formation', 'platform', 'Emsian', 'Emsian', 'salt', 'East-central Alberta', 'Very pure salt', 'Storage caverns'],
		['interlake', 'Interlake Formation', 'platform', 'Rhuddanian', 'Homerian', 'limestone', 'Saskatchewan and Manitoba', 'Shallow sea dolomite', 'Little so far'],
		['red', 'Red River Formation', 'platform', 'Katian', 'Katian', 'limestone', 'Saskatchewan and Manitoba', 'Burrowed limestone and anhydrite', 'Oil, and Tyndall Stone'],
		['winnipeg', 'Winnipeg Formation', 'platform', 'Sandbian', 'Katian', 'sandstone', 'Saskatchewan and Manitoba', 'Clean sand under shale', 'Hot brine, disposal, and silica sand in Manitoba'],
		['deadwood', 'Deadwood Formation', 'margin', 'Wuliuan', 'Tremadocian', 'sandstone', 'Saskatchewan and eastern Alberta', 'Sand and mud of the first sea to cover the plains', 'Helium, hot brine, and stored carbon dioxide'],
		['basal', 'Basal Cambrian Sandstone', 'margin', 'Stage 4', 'Wuliuan', 'sandstone', 'Alberta and western Saskatchewan', 'Beach and river sand, on the basement', 'Stored carbon dioxide and disposal'],
		['gog', 'Gog Group', 'margin', 'Fortunian', 'Stage 4', 'sandstone', 'The Rockies', 'Hard, clean quartz sandstone', 'The cliffs at Lake Louise'],
	].map(([id, name, phase, a, b, rock, where, what, use]) => { const first = Time.STAGES.find(one => one.name === a), last = Time.STAGES.find(one => one.name === b); return { id, name, phase, a, b, from: first.from, to: last.to, period: first.period === last.period ? first.period : `${first.period} to ${last.period}`, rock, where, what, use }; });
	const layer = id => LAYERS.find(one => one.id === id);

	// Youngest first. A dash means it's missing there, or never formed
	const SAME = [
		['Paleocene river beds', 'Mostly eroded', 'Paskapoo', 'Ravenscrag', 'Turtle Mountain'],
		['Last dinosaurs', 'Wapiti (top)', 'Scollard (lower)', 'Frenchman', 'Boissevain'],
		['After the last sea', 'Wapiti', 'Horseshoe Canyon', 'Eastend', 'Boissevain'],
		['The last big sea', 'Wapiti (on land)', 'Bearpaw', 'Bearpaw', 'Pierre Shale'],
		['Rivers pushing east', 'Wapiti (lower)', 'Belly River', 'Belly River (Judith River)', 'Pierre Shale'],
		['The sea just before', 'Puskwaskau', 'Lea Park, or Pakowki', 'Lea Park', 'Pierre Shale'],
		['Upper white specks', 'Puskwaskau (part)', 'First White Specks', 'Niobrara', 'Niobrara'],
		['Lower white specks', 'Kaskapau', 'Second White Specks', 'Second White Specks', 'Favel'],
		['Viking-age sand', 'Paddy', 'Viking, or Bow Island', 'Viking, or Newcastle', 'Newcastle'],
		['First sand over the great gap', 'Bullhead and Spirit River', 'Mannville', 'Mannville', 'Swan River'],
		['Mississippian limestone', 'Debolt, Shunda, Pekisko', 'Rundle', 'Madison', 'Madison'],
		['Black shale at the end of the Devonian', 'Exshaw', 'Exshaw', 'Bakken', 'Bakken'],
		['End-Devonian carbonate', 'Wabamun, or Kotcho', 'Wabamun', 'Torquay', 'Lyleton'],
		['Last carbonate before it', 'Kakisa and Redknife', 'Nisku', 'Birdbear', 'Nisku'],
		['Reef time', 'Muskwa, and Leduc reefs', 'Leduc, Duvernay, Ireton', 'Duperow', 'Duperow'],
		['Before the reefs', 'Slave Point and Waterways', 'Beaverhill Lake, Swan Hills', 'Souris River', 'Souris River'],
		['The salt sea', 'Muskeg', 'Prairie Evaporite', 'Prairie Evaporite', 'Prairie Evaporite'],
		['Under the salt', 'Keg River', 'Winnipegosis (Keg River)', 'Winnipegosis', 'Winnipegosis'],
		['First Cambrian sea', 'Mostly missing', 'Basal Sandstone, Earlie', 'Deadwood', 'Deadwood (southwest)'],
	].map(([what, ...names]) => ({ what, names }));
	const REGIONS = ['Northwest', 'Alberta plains', 'Saskatchewan', 'Manitoba'];

	const TOWNS = [['Regina', 'Saskatchewan', 2.1, 61, 50.45, -104.6], ['Saskatoon', 'Saskatchewan', 1.7, 48, 52.13, -106.67], ['Moose Jaw', 'Saskatchewan', 2.2, 55, 50.4, -105.54], ['Swift Current', 'Saskatchewan', 2.4, 65, 50.29, -107.79], ['Estevan', 'Saskatchewan', 3.2, 115, 49.14, -102.99], ['Weyburn', 'Saskatchewan', 2.7, 92, 49.66, -103.85], ['Kindersley', 'Saskatchewan', 2.2, 59, 51.47, -109.16], ['North Battleford', 'Saskatchewan', 1.65, 50, 52.77, -108.29], ['Prince Albert', 'Saskatchewan', 1.0, 30, 53.2, -105.75], ['Lloydminster', 'Alberta and Saskatchewan', 1.7, 50, 53.28, -110], ['Calgary', 'Alberta', 3.8, 100, 51.05, -114.07], ['Edmonton', 'Alberta', 2.5, 90, 53.55, -113.49], ['Red Deer', 'Alberta', 3.3, 115, 52.27, -113.81], ['Lethbridge', 'Alberta', 2.7, 70, 49.69, -112.84], ['Medicine Hat', 'Alberta', 2.2, 60, 50.04, -110.68], ['Drumheller', 'Alberta', 2.7, 73, 51.46, -112.71], ['Grande Prairie', 'Alberta', 3.7, 140, 55.17, -118.8], ['Hinton', 'Alberta', 5.6, 170, 53.4, -117.58], ['Edson', 'Alberta', 4.2, 147, 53.58, -116.44], ['Peace River', 'Alberta', 2.1, 67, 56.24, -117.29], ['Cold Lake', 'Alberta', 1.2, 42, 54.46, -110.18], ['Dawson Creek', 'British Columbia', 3.9, 137, 55.76, -120.24], ['Fort St. John', 'British Columbia', 4.0, 128, 56.25, -120.85], ['Fort Nelson', 'British Columbia', 2.6, 104, 58.81, -122.7], ['Virden', 'Manitoba', 1.6, 56, 49.85, -100.93]].map(([name, region, deep, hot, lat, lon]) => ({ name, region, deep, hot, lat, lon, gradient: (hot - 5) / deep }));

	// What a well would pass through, by area, youngest first
	const COLUMNS = {
		southeast: 'drift ravenscrag bearpaw specks viking mannville watrous madison bakken birdbear duperow souris dawson prairie winnipegosis interlake red winnipeg deadwood',
		middle: 'drift bearpaw belly specks viking joli mannville watrous madison bakken birdbear duperow souris dawson prairie winnipegosis interlake red winnipeg deadwood',
		saskatoon: 'drift bearpaw lea specks viking joli mannville birdbear duperow souris dawson prairie winnipegosis interlake red winnipeg deadwood basal',
		southwest: 'drift bearpaw belly lea milk specks viking joli mannville shaunavon madison bakken birdbear duperow souris dawson prairie winnipegosis red winnipeg deadwood basal',
		west: 'drift bearpaw belly lea specks viking joli mannville bakken birdbear duperow souris dawson prairie winnipegosis deadwood basal',
		heavy: 'drift belly lea specks viking joli mannville duperow souris dawson prairie winnipegosis lotsberg deadwood basal',
		battle: 'drift lea specks viking joli mannville duperow souris dawson prairie winnipegosis deadwood basal',
		north: 'drift mannville souris dawson prairie winnipegosis deadwood',
		alberta: 'drift paskapoo horseshoe bearpaw belly lea cardium specks viking joli mannville debolt banff wabamun nisku ireton leduc basal',
		albsouth: 'drift bearpaw belly lea milk specks viking joli mannville debolt banff wabamun nisku basal',
		drumheller: 'drift horseshoe bearpaw belly lea specks viking joli mannville banff wabamun nisku ireton leduc basal',
		edmonton: 'drift horseshoe bearpaw belly lea specks viking joli mannville wabamun nisku ireton leduc prairie lotsberg basal',
		deep: 'drift paskapoo cardium specks viking mannville debolt banff wabamun nisku ireton duvernay swan basal',
		deepnw: 'drift cardium dunvegan fish mannville montney belloy debolt banff wabamun ireton duvernay basal',
		peace: 'drift dunvegan fish mannville montney belloy debolt banff wabamun ireton leduc',
		nelson: 'drift mannville debolt banff wabamun keg basal',
		manitoba: 'drift specks mannville watrous madison bakken birdbear duperow souris dawson prairie winnipegosis interlake red winnipeg deadwood',
	};
	const AREA = { Regina: 'middle', Saskatoon: 'saskatoon', 'Moose Jaw': 'middle', 'Swift Current': 'southwest', Estevan: 'southeast', Weyburn: 'southeast', Kindersley: 'west', 'North Battleford': 'battle', 'Prince Albert': 'north', Lloydminster: 'heavy', Calgary: 'alberta', Edmonton: 'edmonton', 'Red Deer': 'alberta', Lethbridge: 'albsouth', 'Medicine Hat': 'albsouth', Drumheller: 'drumheller', 'Grande Prairie': 'deepnw', Hinton: 'deep', Edson: 'deep', 'Peace River': 'peace', 'Cold Lake': 'heavy', 'Dawson Creek': 'deepnw', 'Fort St. John': 'peace', 'Fort Nelson': 'nelson', Virden: 'manitoba' };
	const columnAt = name => COLUMNS[AREA[name]].split(' ').map(layer);

	// Basement depths here are the towns' above. The foreland's are rounded, from general knowledge
	const SLICE = [[-50, 5.6, 3.6, 'Foothills'], [0, 3.9, 2.4, 'Calgary'], [105, 2.75, 1.5, 'Drumheller'], [340, 2.25, 0.85, 'Kindersley'], [530, 1.75, 0.5, 'Saskatoon'], [660, 1.05, 0.3, 'Prince Albert'], [830, 0, 0, 'The Shield']].map(([at, base, fore, name]) => ({ at, base, fore, name }));
	const along = (at, key) => { const i = Math.max(1, SLICE.findIndex(one => one.at >= at)), a = SLICE[i - 1], b = SLICE[i] ?? SLICE.at(-1); return a[key] + (b[key] - a[key]) * (at - a.at) / (b.at - a.at); };

	// Points are [longitude, latitude]
	const FRONT = [[-113.4, 48.6], [-113.9, 49.6], [-114.8, 51], [-116, 52.3], [-117.9, 53.5], [-120.3, 54.9], [-122, 56.2], [-123, 57.6], [-123.7, 59], [-123.9, 60.6]], SHIELD = [[-111.8, 60.6], [-111.2, 59], [-111, 58.2], [-109.9, 57], [-108.2, 56], [-105.6, 55], [-103, 54.5], [-101, 54.2], [-99.3, 53.5], [-98, 52.3], [-96.9, 51], [-96.3, 48.6]];
	const ALL = [...FRONT, ...SHIELD];
	const SCENES = [
		[500, 'The first sea', 'A sea crosses the plains from the west for the first time, over bare Shield rock. It leaves beach sand, then mud.', [[...FRONT, [-113, 60.6], [-112.5, 57.5], [-110, 55.5], [-106, 54], [-102, 52], [-100, 48.6]]], [], false, 'Basal sandstone and Deadwood'],
		[448, 'The Williston sea', 'A warm sea covers much of the continent. The bowl of the Williston Basin has begun to sag.', [[[-112, 48.6], [-112, 51], [-110, 53.5], [-107, 55], [-103, 54.5], [-101, 54.2], [-99.3, 53.5], [-98, 52.3], [-96.9, 51], [-96.3, 48.6]]], [], false, 'Winnipeg and Red River'],
		[386, 'The salt sea', 'A reef barrier in the north cuts off a long arm of the sea. It dries, and leaves up to 200 m of salt, with potash last.', [[[-119, 60.6], [-113, 60.6], [-112, 58.5], [-110.6, 56.5], [-107, 55.2], [-103, 54], [-100, 52.5], [-100.5, 48.6], [-106, 48.6], [-109, 51], [-112, 53.5], [-116.5, 55], [-120, 58]]], [[-118.5, 59.2], [-116.5, 60], [-114.5, 60.3]], false, 'Prairie Evaporite'],
		[377, 'Reef time', 'The sea is back, and deeper. Reefs grow in long chains on the shelf, while black mud gathers between them.', [[...FRONT, [-111.8, 60.6], [-111.2, 59], [-110, 57], [-106, 55], [-102, 54], [-98, 52], [-97, 48.6]]], [[-113.7, 53.3], [-113.6, 52.5], [-113.9, 51.8], [-115.3, 54.2], [-113.3, 54], [-117.3, 53], [-112.5, 52.2], [-116.4, 54.6]], false, 'Leduc, Duvernay, Duperow'],
		[345, 'The limestone sea', 'A broad, clear sea. Most of the grey cliffs of the front Rockies are made here, and the rock that holds Weyburn’s oil.', [[...FRONT, [-118, 60.6], [-113, 57.5], [-108, 54.5], [-103, 52.5], [-99.5, 50.5], [-99, 48.6]]], [], false, 'Rundle and Madison'],
		[250, 'The edge of Pangaea', 'Most of the basin is dry land, wearing down. Silt blows and washes to a sea in the northwest.', [[[-117.9, 53.5], [-120.3, 54.9], [-122, 56.2], [-123, 57.6], [-123.7, 59], [-122, 60], [-118.5, 58], [-116.5, 56], [-115, 53.5], [-115, 51.5], [-114.9, 51], [-116, 52.3]]], [], false, 'Montney'],
		[165, 'The sea before the mountains', 'A shallow sea comes back, mostly from the west and south. Land is about to hit the west coast.', [[...FRONT.slice(0, 7), [-119.5, 56.5], [-116, 54.5], [-113, 52], [-108, 51.6], [-103, 51.5], [-100, 50], [-100, 48.6]]], [], false, 'Shaunavon and Fernie'],
		[113, 'Rivers, then a northern sea', 'Mountains shed sand over an old, worn land. Rivers run north to a sea coming down from the Arctic.', [[[-124, 60.6], [-112, 60.6], [-111, 58.5], [-110.5, 56.5], [-112, 55], [-115.5, 54.7], [-119, 55.5], [-122, 57.5]]], [], true, 'Mannville and McMurray'],
		[93, 'The seaway', 'A sea joins the Arctic to the Gulf of Mexico. The whole basin is under it, and grey mud builds up.', [[...FRONT.map(([x, y]) => [x + 0.9, y]), ...SHIELD]], [], true, 'Colorado Group'],
		[77, 'Rivers push back', 'Sand from the mountains fills the west side of the sea. Dinosaurs live on the plain it makes.', [[[-107.5, 48.6], [-107.5, 51], [-108.5, 53.5], [-110.5, 56], [-113, 58.5], [-113, 60.6], ...SHIELD]], [], true, 'Belly River and Pierre'],
		[73.5, 'The last big sea', 'The sea floods west once more, nearly to Calgary. It leaves the mud that slides along Saskatchewan’s valleys.', [[[-113, 48.6], [-113.3, 50.5], [-113, 52.5], [-112, 54], [-112.5, 56], [-113, 58.5], [-113, 60.6], ...SHIELD]], [], true, 'Bearpaw'],
		[60, 'Plains and swamps', 'The sea’s gone for good. Rivers cross a wet, warm plain full of swamps.', [], [], true, 'Paskapoo and Ravenscrag'],
		[20, 'Wearing down', 'The land’s rising and being cut away. Only a few hilltops keep gravel from this time.', [], [], true, 'Cypress Hills gravel'],
	].map(([at, name, what, sea, reefs, peaks, rock]) => ({ at, name, what, sea, reefs, peaks, rock }));
	const sceneAt = age => SCENES.reduce((best, one) => Math.abs(one.at - age) < Math.abs(best.at - age) ? one : best), phaseAt = age => PHASES.find(one => age <= one.from && age > one.to) ?? (age <= 0 ? PHASES.at(-1) : null);

	// ── Sums ──
	// Time missing between two layers: the least it can be, and the most
	const gap = (over, under) => ({ least: under.to - over.from, most: under.from - over.to });
	// How high water from a layer would rise, as a height above the sea. depth in m, pressure in kPa, density in kg/m³
	const head = ({ ground, depth, pressure, density = 1000 }) => ground - depth + pressure * 1000 / (density * G);
	// A flat surface through three wells: [{ x, y, z }]. Gives its slope, the way it dips, and its height anywhere
	function plane([a, b, c]) {
		const [x1, y1, z1, x2, y2, z2] = [b.x - a.x, b.y - a.y, b.z - a.z, c.x - a.x, c.y - a.y, c.z - a.z], det = x1 * y2 - x2 * y1;
		if (Math.abs(det) < 1e-9 * Math.max(1, Math.hypot(x1, y1) * Math.hypot(x2, y2))) return null;
		const east = (z1 * y2 - z2 * y1) / det, north = (x1 * z2 - x2 * z1) / det;
		return { slope: Math.hypot(east, north), toward: (Math.atan2(-east, -north) * 180 / Math.PI + 360) % 360, at: (x, y) => a.z + east * (x - a.x) + north * (y - a.y) };
	}
	// Rock that's gone from the top, from how vitrinite changes with depth: a straight line on a log scale, run up to what fresh sediment has
	function eroded(points, fresh = 0.2) {
		const xs = points.map(([z]) => z), ys = points.map(([, r]) => Math.log(r)), mx = sum(xs) / xs.length, my = sum(ys) / ys.length, slope = sum(xs.map((x, i) => (x - mx) * (ys[i] - my))) / sum(xs.map(x => (x - mx) ** 2));
		return { slope, surface: Math.exp(my - slope * mx), gone: slope > 0 ? (my - slope * mx - Math.log(fresh)) / slope : null, at: z => Math.exp(my + slope * (z - mx)) };
	}
	// Lithium as tonnes of lithium carbonate a year. flow in m³ a day, grade in mg/L
	const LCE = 5.3228, lithium = ({ flow, grade, recovery, days = 365 }) => { const metal = flow * grade * recovery * days / 1e6; return { metal, carbonate: metal * LCE }; };
	// Where a brine's salt came from, by chloride over bromide (by weight). Seawater is about 290
	const brine = ({ total, chloride, bromide }) => { const ratio = bromide > 0 ? chloride / bromide : null; return { ratio, salt: total < 1000 ? 'Fresh' : total < 4000 ? 'Slightly salty' : total < 35000 ? 'Brackish to salty' : total < 100000 ? 'Saltier than the sea' : 'Strong brine', from: ratio === null ? null : ratio > 1000 ? 'dissolved' : ratio > 400 ? 'mixed' : ratio >= 250 ? 'sea' : 'evaporated' }; };
	const heat = (depth, gradient, top = 5) => top + gradient * depth / 1000, press = (depth, gradient = 9.8) => depth * gradient;  // °C and kPa, from m
	// Carbon dioxide's density, kg/m³, by the Peng and Robinson (1976) equation. Good to roughly 10% here
	function dioxide(celsius, kpa) {
		const T = celsius + 273.15, P = kpa * 1000, R = 8.314462, Tc = 304.13, Pc = 7.3773e6, w = 0.22394, k = 0.37464 + 1.54226 * w - 0.26992 * w * w, a = 0.45724 * (R * Tc) ** 2 / Pc * (1 + k * (1 - Math.sqrt(T / Tc))) ** 2, b = 0.0778 * R * Tc / Pc, A = a * P / (R * T) ** 2, B = b * P / (R * T);
		const f = z => z ** 3 - (1 - B) * z * z + (A - 3 * B * B - 2 * B) * z - (A * B - B * B - B ** 3), roots = []; let last = B * 1.0001, value = f(last);
		for (let z = B * 1.0001; z < 1.4; z += 0.0005) { const next = f(z); if (value * next < 0) { let lo = last, hi = z; for (let i = 0; i < 50; i++) { const mid = (lo + hi) / 2; f(lo) * f(mid) <= 0 ? hi = mid : lo = mid; } roots.push((lo + hi) / 2); } last = z; value = next; }
		const fugacity = z => z - 1 - Math.log(z - B) - A / (2 * Math.SQRT2 * B) * Math.log((z + (1 + Math.SQRT2) * B) / (z + (1 - Math.SQRT2) * B)), z = roots.sort((m, n) => fugacity(m) - fugacity(n))[0];
		return P * 0.0440095 / (z * R * T);
	}
	const isDense = (celsius, kpa) => celsius > 31 && kpa > 7377;
	// Tonnes of carbon dioxide a layer could hold. area in km², thick in m, used is the share of the pores it can fill
	const store = ({ area, thick, porosity, used, density }) => area * 1e6 * thick * porosity * used * density / 1000;
	// How a plate bends under a mountain belt (a line load on an unbroken plate). stiff is its elastic thickness, km. Distances in km
	function bend(stiff, fill = 2500) { const D = 7e10 * (stiff * 1000) ** 3 / (12 * (1 - 0.25 ** 2)), width = (4 * D / ((3300 - fill) * G)) ** 0.25 / 1000; return { width, far: Math.PI * width, edge: 0.75 * Math.PI * width, at: x => Math.exp(-x / width) * (Math.cos(x / width) + Math.sin(x / width)) }; }

	return { PHASES, LAYERS, layer, SAME, REGIONS, TOWNS, columnAt, SLICE, along, FRONT, SHIELD, ALL, SCENES, sceneAt, phaseAt, gap, head, plane, eroded, LCE, lithium, brine, heat, press, dioxide, isDense, store, bend, sum };
})();
