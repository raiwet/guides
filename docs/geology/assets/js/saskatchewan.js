// What's under southern Saskatchewan, from the top down. Not every layer is everywhere: many pinch out, and names
// change from place to place. rock is how it's drawn (figures.js), thick is only how thick to draw it.
const Saskatchewan = (function () {
	const LAYERS = [
		['drift', 'Glacial drift', 'till', 2, 'Quaternary', 'Till, sand, gravel and lake clay', 'Left by the ice. Up to 300 m thick, and thin or missing on hilltops. Many farm wells get their water from sand in it.'],
		['ravenscrag', 'Ravenscrag', 'coal', 1.2, 'Paleocene', 'Sand, silt, clay and coal', 'Swamps and rivers, just after the dinosaurs. Its soft brown coal is dug at Estevan and Coronach.'],
		['frenchman', 'Frenchman', 'sand', 0.8, 'Cretaceous', 'Sand and clay', 'The last of the dinosaurs. Scotty the T. rex came out of it, near Eastend.'],
		['whitemud', 'Whitemud and Eastend', 'silt', 0.7, 'Cretaceous', 'White clay, silt and sand', 'The white clay is kaolin. It was used for bricks at Claybank and pottery at Medicine Hat.'],
		['bearpaw', 'Bearpaw', 'mud', 2, 'Cretaceous', 'Dark grey sea shale', 'The last sea over the Prairies. It swells when it’s wet, so banks made of it slide.'],
		['belly', 'Belly River (Judith River)', 'sand', 1, 'Cretaceous', 'Sand, silt and some coal', 'Rivers and coast, between two seas. It holds water and shallow gas.'],
		['colorado', 'Lea Park and the Colorado shales', 'mud', 4, 'Cretaceous', 'A thick pile of grey shale, with thin sands', 'The Viking sand near its base is a big oil producer around Kindersley. Diamond-bearing kimberlite was erupted during this time at Fort à la Corne.'],
		['mannville', 'Mannville', 'sand', 2, 'Cretaceous', 'Sand and shale, with some coal', 'Rivers, then coast. Heavy oil at Lloydminster, and salty water nearly everywhere else.'],
		['jurassic', 'Vanguard, Shaunavon and Gravelbourg', 'lime', 1.4, 'Jurassic', 'Shale, sand and limestone', 'The Shaunavon makes oil in the southwest.'],
		['watrous', 'Watrous', 'silt', 1, 'Triassic', 'Red beds, and anhydrite on top', 'Triassic to Jurassic in age, and dug into the top of the old limestones: a gap of over 100 million years. It seals the oil below.'],
		['madison', 'Madison group', 'lime', 2.6, 'Mississippian', 'Limestone, dolomite and anhydrite', 'Its parts are the Charles, Mission Canyon and Lodgepole. Warm, shallow seas. The oil at Weyburn and around Estevan is in its top, against the gap.'],
		['bakken', 'Bakken', 'mud', 0.6, 'Devonian', 'Black shale, with silt and sand in the middle', 'Devonian to Mississippian. Thin, but the black shale made oil, and the middle holds it.'],
		['torquay', 'Three Forks (Torquay)', 'dolomite', 0.8, 'Devonian', 'Red and green dolomite and shale', 'Makes oil, often along with the Bakken.'],
		['birdbear', 'Birdbear', 'dolomite', 0.7, 'Devonian', 'Limestone and dolomite', 'Some oil. A good marker on well logs.'],
		['duperow', 'Duperow', 'dolomite', 2, 'Devonian', 'Limestone, dolomite and anhydrite, over and over', 'Its salty water holds lithium, which companies are testing in the southeast.'],
		['souris', 'Souris River', 'lime', 1.6, 'Devonian', 'Limestone, dolomite and shale, with some salt', 'Starts with the First Red Beds.'],
		['dawson', 'Dawson Bay', 'lime', 1, 'Devonian', 'Limestone and dolomite', 'Starts with the Second Red Beds. It sits just above the potash, and can hold water, so miners watch it closely.'],
		['prairie', 'Prairie Evaporite', 'salt', 2.2, 'Devonian', 'Salt, with potash near the top', 'Four potash members: Patience Lake, Belle Plaine, White Bear and Esterhazy. Mined by people down to about 1,100 m, and by hot water where it’s deeper.'],
		['winnipegosis', 'Winnipegosis', 'dolomite', 1, 'Devonian', 'Dolomite, with reefs that stick up into the salt', 'The last open sea before the salt.'],
		['interlake', 'Interlake', 'dolomite', 1.4, 'Silurian', 'Dolomite', 'A gap above it: it was dry land for a long time.'],
		['redriver', 'Red River and Stony Mountain', 'lime', 1.8, 'Ordovician', 'Limestone and dolomite, with burrows', 'Oil in the southeast. In Manitoba, the same rock is Tyndall Stone, the spotted walls of the Legislature.'],
		['winnipeg', 'Winnipeg', 'mud', 0.8, 'Ordovician', 'Clean sand, then green shale', 'Its sand holds hot, salty water.'],
		['deadwood', 'Deadwood', 'sand', 1.4, 'Cambrian', 'Sand, silt and shale', 'The first sea over the Shield. Helium in the southwest, and hot water for heating.'],
		['shield', 'The Shield', 'gneiss', 2.4, 'Precambrian', 'Granite and gneiss', 'The same rock you can walk on up north. Under it all, everywhere.'],
	].map(([id, name, rock, thick, period, made, note]) => ({ id, name, rock, thick, period, made, note }));
	// The University of Regina's hot water well, drilled in 1979 on the campus (L.W. Vigrass)
	const REGINA = { deep: 2215, heat: 62, gradient: 30, bases: [['Winnipeg', 2083], ['Deadwood', 2209]] };
	return { LAYERS, REGINA, find: id => LAYERS.find(one => one.id === id) };
})();
