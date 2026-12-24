// What goes with the chart in time.js. Nothing here touches the page. Ages are in millions of years.
//   STORIES   each period: { name, from, to, life, world, end, origin, why }. end is how it finished. why is one clue that gives it away
//   SPIKES    where a period's start is set: { name, place, mark, year }. place is empty if it hasn't been agreed
//   FLIPS     when the Earth's magnetism pointed the way it does now, as [from, to]. In between, it was the other way around
//   HERE      Saskatchewan's rocks, oldest first: { name, from, to, rock, scene, use }. Ages are rough
//   LOCAL     names used in one part of the world, and what they are on the chart: { name, means, where }
const Ages = (function () {
	const STORIES = [
		['Cambrian', 'Trilobites, and the first of most kinds of animal', 'Bare land, warm shallow seas, and no ice', 'A smaller die-off', 'Cambria, the old name for Wales', 'Most kinds of animal show up for the first time'],
		['Ordovician', 'Squid-like hunters with straight shells, corals and shellfish', 'The seas are as high as they’ve ever been', 'Ice in the south, and the second-worst extinction', 'The Ordovices, a tribe in Wales', 'It ends with an ice age and a big extinction'],
		['Silurian', 'Fish with jaws, and small plants on land', 'Warm again, with huge reefs', 'It just runs into the next one', 'The Silures, another tribe in Wales', 'Plants with stems spread onto land'],
		['Devonian', 'Fish of every kind, the first forests, and the first four legs', 'Warm seas over much of the Prairies. Saskatchewan’s potash forms', 'Waves of extinction in the sea', 'Devon, in England', 'It’s called the age of fishes'],
		['Carboniferous', 'Swamp forests, giant insects, and the first reptiles', 'Continents coming together, and ice in the south', 'The swamps dry out', 'Coal: it means “coal-bearing”', 'Most of the coal in Europe and eastern North America forms'],
		['Permian', 'Relatives of mammals, like Dimetrodon', 'One huge continent, Pangaea, with deserts inside', 'The worst extinction of all', 'Perm, in Russia', 'It ends with the worst extinction of all'],
		['Triassic', 'Life starts over. The first dinosaurs, mammals and turtles', 'Pangaea, hot and dry', 'Another big extinction', 'Three layers in Germany', 'The first dinosaurs show up, and they’re small'],
		['Jurassic', 'Giant long-necked dinosaurs, and the first birds', 'Pangaea splits, and the Atlantic opens', 'It just runs into the next one', 'The Jura Mountains, in France and Switzerland', 'The first birds appear'],
		['Cretaceous', 'Tyrannosaurs, horned dinosaurs, and the first flowers', 'Little ice at the poles, and a sea across the Prairies', 'An asteroid, and the end of the dinosaurs, except for birds', 'Chalk, from the Latin creta', 'Flowers spread across the land'],
		['Paleogene', 'Mammals take over: the first horses, whales and bats', 'Very hot at first. Then ice grows on Antarctica', 'It cools', 'It means “old-born”', 'Mammals get big, right after the dinosaurs'],
		['Neogene', 'Grass, grazing animals, and the first human relatives', 'Cooler and drier. The Himalayas rise', 'Ice sheets grow in the north', 'It means “new-born”', 'Grasslands spread, and so do grazing animals'],
		['Quaternary', 'Mammoths, and people', 'Ice sheets come and go, dozens of times', 'It hasn’t', 'It means “fourth”, from an old list of four', 'Ice sheets come and go over Canada'],
	].map(([name, life, world, end, origin, why]) => ({ ...Time.PERIODS.find(one => one.name === name), life, world, end, origin, why }));
	const SPIKES = [
		['Ediacaran', 'Enorama Creek, Australia', 'The first limestone on top of an ice-age bed', 2004],
		['Cambrian', 'Fortune Head, Newfoundland', 'The first of a winding burrow, Treptichnus pedum', 1992],
		['Ordovician', 'Green Point, Newfoundland', 'The first of one conodont, a tiny tooth-like fossil', 2000],
		['Silurian', 'Dob’s Linn, Scotland', 'The first of one graptolite, a floating colony', 1984],
		['Devonian', 'Klonk, Czechia', 'The first of one graptolite', 1972],
		['Carboniferous', 'La Serre, France', 'The first of one conodont', 1990],
		['Permian', 'Aidaralash, Kazakhstan', 'The first of one conodont', 1996],
		['Triassic', 'Meishan, China', 'The first of the conodont Hindeodus parvus', 2001],
		['Jurassic', 'Kuhjoch, Austria', 'The first of the ammonite Psiloceras spelae', 2010],
		['Cretaceous', '', 'Not agreed yet. It’s the only period since the Cambrian without one', null],
		['Paleogene', 'El Kef, Tunisia', 'The clay full of iridium from the asteroid', 1991],
		['Neogene', 'Lemme-Carrosio, Italy', 'A flip in the Earth’s magnetism', 1996],
		['Quaternary', 'Monte San Nicola, Sicily', 'A dark mud bed, just above a magnetic flip', 2009],
	].map(([name, place, mark, year]) => ({ name, place, mark, year }));
	const FLIPS = [[0.773, 0], [1.071, 0.99], [1.934, 1.775], [3.032, 2.595], [3.207, 3.116], [3.596, 3.33], [4.3, 4.187], [4.631, 4.493], [4.896, 4.799], [5.235, 4.997]];
	const HERE = [
		['The Shield’s roots', 1900, 1800, 'Granite and gneiss', 'Continents crash together. Mountains rise where La Ronge is now.', 'Gold, copper and zinc'],
		['Athabasca', 1760, 1540, 'Sandstone', 'Rivers bury the worn-down roots under sand.', 'The uranium sits at its base'],
		['Deadwood', 500, 480, 'Sandstone and shale', 'The sea comes in over bare rock.', 'Helium, and hot water for heating'],
		['Winnipeg', 460, 453, 'Clean sand, then shale', 'Beaches, then a shallow sea.', 'Hot, salty water'],
		['Red River and Stony Mountain', 452, 445, 'Limestone and dolomite', 'A warm sea full of life, close to the equator.', 'Oil. Its Manitoba part is Tyndall Stone'],
		['Interlake', 443, 425, 'Dolomite', 'A shallow sea, drying at times.', 'Some oil'],
		['Winnipegosis', 393, 388, 'Dolomite, with reefs', 'The sea is back, after a gap of about 30 million years.', 'Some oil'],
		['Prairie Evaporite', 388, 385, 'Salt and potash', 'The sea is cut off, and dries up.', 'Potash: some of the world’s biggest reserves'],
		['Dawson Bay to Birdbear', 385, 372, 'Limestone, dolomite and salt', 'The sea comes and goes, over and over.', 'Oil, and lithium in the water'],
		['Three Forks', 372, 360, 'Red and green dolomite and shale', 'Tidal flats.', 'Oil'],
		['Bakken', 360, 357, 'Black shale, with silt in the middle', 'A still, stagnant sea.', 'Oil'],
		['Madison', 357, 338, 'Limestone and anhydrite', 'Warm, clear, shallow water.', 'Oil, at Weyburn and Estevan'],
		['Watrous', 240, 172, 'Red beds and anhydrite', 'Dry land and salty flats, after a gap of about 100 million years. Its age isn’t well known.', 'It seals in the oil below'],
		['Shaunavon and its neighbours', 172, 157, 'Limestone, shale and sand', 'A shallow sea from the north and west.', 'Oil, in the southwest'],
		['Mannville', 120, 106, 'Sand, shale and coal', 'Rivers and coast, on deeply worn ground.', 'Heavy oil, at Lloydminster'],
		['Viking', 105, 100, 'Thin sands in shale', 'Beaches move out and back as the sea goes down and up.', 'Oil, around Kindersley'],
		['Colorado shales and Lea Park', 100, 79, 'Dark grey shale', 'A sea from the Arctic to the Gulf of Mexico. “Big Bert” the crocodile swims in it.', 'It holds in what’s below'],
		['Judith River', 79, 75, 'Sand, silt and coal', 'Rivers and coast. Duck-billed and horned dinosaurs.', 'Water, and shallow gas'],
		['Bearpaw', 75, 70, 'Dark grey shale', 'The last sea over the Prairies, with mosasaurs in it.', 'It slides when it’s wet'],
		['Eastend and Whitemud', 70, 67, 'Sand and white clay', 'The sea leaves for good.', 'Clay for bricks and pots'],
		['Frenchman', 67, 66, 'Sand and clay', 'Warm, wet forest. Scotty the T. rex lives here.', 'Its fossils'],
		['Ravenscrag', 66, 60, 'Sand, silt and coal', 'Swamps and rivers. The dinosaurs are gone, and mammals are spreading.', 'Coal, at Estevan and Coronach'],
		['Cypress Hills', 45, 17, 'Gravel and sand', 'Rivers from the west. Three-toed horses and rhino-like brontotheres.', 'It caps the hills, and kept them from wearing down'],
		['Wood Mountain', 16, 10, 'Gravel and sand', 'Rivers across dry grassland.', 'Gravel'],
		['Glacial drift', 2.58, 0.01, 'Till, sand, gravel and clay', 'Ice sheets come and go.', 'Soil, gravel and well water'],
	].map(([name, from, to, rock, scene, use]) => ({ name, from, to, rock, scene, use }));
	const LOCAL = [
		['Mississippian', 'The early part of the Carboniferous', 'North America first. It’s now on the world chart, as part of the Carboniferous'],
		['Pennsylvanian', 'The late part of the Carboniferous', 'North America first. It’s now on the world chart too'],
		['Tertiary', 'The Paleogene and the Neogene together', 'Everywhere, in older books and reports'],
		['Precambrian', 'Everything before the Cambrian: three eons', 'Everywhere. It’s handy, but it isn’t an official unit'],
		['Aphebian', 'About 2,500 to 1,800 million years, in the Paleoproterozoic', 'Older Canadian Shield maps and reports'],
		['Helikian', 'About 1,800 to 1,000 million years', 'Older Canadian Shield maps, including ones of the Athabasca Basin'],
		['Hadrynian', 'About 1,000 to 540 million years', 'Older Canadian Shield maps and reports'],
		['Lancian', 'The last 2 or 3 million years of the Cretaceous', 'Western North America, from land animals. Scotty is Lancian'],
		['Puercan', 'The first million years or so of the Paleocene', 'Western North America, from mammals. It’s found in the Ravenscrag'],
		['Wisconsinan', 'The last glacial, about 80,000 to 12,000 years ago', 'North America. Europe calls it the Weichselian or the Würm'],
	].map(([name, means, where]) => ({ name, means, where }));
	const story = name => STORIES.find(one => one.name === name), spike = name => SPIKES.find(one => one.name === name);
	const here = at => HERE.filter(({ from, to }) => at <= from && at >= to);
	const isNormal = at => FLIPS.some(([from, to]) => at <= from && at >= to);
	// Two dates, each with its ±, two standard deviations wide. How many standard deviations apart they are
	const apart = (one, plus, two, more) => Math.abs(one - two) / Math.hypot(plus / 2, more / 2);
	return { STORIES, SPIKES, FLIPS, HERE, LOCAL, story, spike, here, isNormal, apart };
})();
