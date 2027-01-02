// The Guides page (raiwet.ca/guides/): every guide, in groups.
//
// groups: one line per group, in the order shown.
// guides: one line per guide, in any order: they show A to Z.
//   name    its name without “Guide”, as the page already says so. The guide’s own page is called “<name> Guide”.
//   folder  the guide's folder in docs/, which is also its address: raiwet.ca/guides/<folder>/
//   group   the id of the group it's in. To move a guide, change this.
//   Its picture is its own assets/svg/icon.svg.

const groups = [
	{ id: "earth", title: "The Earth" },
	{ id: "science", title: "Math and science" },
	{ id: "people", title: "People and ideas" },
];

const guides = [
	// The Earth
	{ name: "Commodity", folder: "commodity", group: "earth", text: "What gets mined, and what it’s worth: mining, processing, smelter terms, contracts, price cycles, mine economics, supply chains and policy, with 37 commodities to look up." },
	{ name: "Deposit", folder: "deposit", group: "earth", text: "How ore deposits form, how to read the rock around them, and where to look next. Lessons, practice, and pages to look things up by deposit or commodity." },
	{ name: "Dinosaurs", folder: "dinosaurs", group: "earth", text: "What counts as a dinosaur, how they’re related, and how we know their size, speed and colour. Look one up, stand two side by side, and meet Scotty." },
	{ name: "Drill Planning and Targeting", folder: "drill-planning", group: "earth", text: "Choosing exploration targets and planning the holes that test them, from nothing: chances, aiming, patterns, permits, budgets, deposit types and real programs." },
	{ name: "Drilling and Core Logging", folder: "core-logging", group: "earth", text: "Diamond drilling and logging core, from nothing: bits, surveys, recovery, RQD, rock mass, describing every kind of rock, alteration, veins, sulphides, sampling, density, scanners and safety. With real holes, and 20 tools." },
	{ name: "Fossils", folder: "fossils", group: "earth", text: "How fossils form, how to tell what you’ve found, dating a bed by what’s in it, the great extinctions, and Saskatchewan’s own finds." },
	{ name: "Geochemistry", folder: "geochemistry", group: "earth", text: "Geochemistry from an assay sheet to a drill target: labs, rocks, alteration, isotopes, soil, till and lakes, and 22 tools for your own numbers." },
	{ name: "Geologic Time", folder: "geologic-time", group: "earth", text: "The Earth’s history and how it’s dated: the time scale period by period, radiometric dating, magnetism and orbits, extinctions, and what was happening in Saskatchewan, Canada and the world." },
	{ name: "Geologic Units", folder: "geologic-units", group: "earth", text: "Formation, lithodeme, domain, terrane, province, craton: what each word means, and how they fit together. With a name reader, and real places with every name they have." },
	{ name: "Geology", folder: "geology", group: "earth", text: "Geology from the basics to working use: plates, rocks, time, maps, hazards and resources, with the geology of Saskatchewan, Canada and the world." },
	{ name: "Geomorphology", folder: "geomorphology", group: "earth", text: "Why land looks the way it does, and what’s changing it: weathering, slopes, rivers, wind, coasts, glaciers, frozen ground, faults and craters, with lidar, dating and hazards." },
	{ name: "Geophysics", folder: "geophysics", group: "earth", text: "Geophysics for exploration and well-site work: gravity, magnetics, electrical, EM, radiometric and seismic surveys, and well logs. Lessons, practice and working tools." },
	{ name: "Geostatistics", folder: "geostatistics", group: "earth", text: "Filling in between samples, and saying how sure you are: variograms, kriging, chances, simulation and checking, for soil, water, rock and air. With ground you can sample yourself, and tools for your own numbers." },
	{ name: "Glacial", folder: "glacial", group: "earth", text: "Teaches you to read glacial deposits: till, outwash, lake beds and more. What to look at, what each clue means, how to write it up, and cases to practise on." },
	{ name: "Hydrogeology", folder: "hydrogeology", group: "earth", text: "How water sits in the ground and moves through it: aquifers, head, wells, pumping tests, what’s in the water, spills, mines, and Saskatchewan’s rules. With tools for the sums." },
	{ name: "Igneous", folder: "igneous", group: "earth", text: "Igneous rocks from first principles to working use: melting, phase diagrams, textures, geochemistry, intrusions, volcanoes, and Canada’s igneous rocks." },
	{ name: "Land Survey", folder: "land-survey", group: "earth", text: "How the Prairies were divided into townships, sections and LSDs, and how to read a land location: the Dominion Land Survey, its history, its jogs and errors, well numbers, claims, and other systems." },
	{ name: "Maps and GIS", folder: "maps", group: "earth", text: "How maps work and how to make one: scale, datums, UTM, townships, compass and GPS, then layers, lidar, satellite pictures, old scans and good design. With tools for the sums." },
	{ name: "Metamorphic", folder: "metamorphic", group: "earth", text: "Metamorphic rocks from first principles to working use: textures, protoliths, facies, temperature and pressure from minerals, dating, tectonic settings, and Canada’s Shield." },
	{ name: "Mineral Prospectivity Mapping", folder: "prospectivity", group: "earth", text: "Mapping where a deposit is most likely: expert maps, fuzzy logic, weights of evidence, and random forests, support vector machines and other algorithms side by side. How to test a map, and what goes wrong." },
	{ name: "Mineral Systems", folder: "mineral-systems", group: "earth", text: "How ore systems work, from source to pathway to trap to what’s kept, and how to choose the right district. With a targeting table, sums for rock and water, and ways to score clues." },
	{ name: "Mineralogy", folder: "mineralogy", group: "earth", text: "Mineralogy, crystallography and optical mineralogy, from the basics to working use: silicates, ore minerals, thin sections, X-rays, infrared and formulas." },
	{ name: "Mining Development", folder: "mining-development", group: "earth", text: "A mine’s whole life, from choosing the ground to long after it closes: exploration, studies, environmental assessment, agreements, construction, tailings, reclamation and long-term care, in Saskatchewan and beyond." },
	{ name: "Mining Finance", folder: "mining-finance", group: "earth", text: "How exploration gets paid for, for geologists: shares, dilution, warrants, flow-through, joint ventures, royalties and takeovers. With tools for the sums." },
	{ name: "Petroleum Geology", folder: "petroleum-geology", group: "earth", text: "How oil and gas form, move and get trapped, how pools are found, sized and produced, and what’s under Saskatchewan. With real fields, and tools from source rock tests to netbacks." },
	{ name: "QA/QC", folder: "qaqc", group: "earth", text: "Proving your samples and assays can be trusted: standards, blanks and duplicates, picking a lab, pass and fail rules, fixing failures, chain of custody, and writing it up." },
	{ name: "Reporting", folder: "reporting", group: "earth", text: "Writing what geologists have to write: NI 43-101 and what you can say, qualified persons, technical reports, news releases, assessment reports, permits, and what’s due when." },
	{ name: "Resource Estimation", folder: "resource-estimation", group: "earth", text: "From drill holes to tonnes and grade: 3D geological models, domains, variograms, kriging, simulation, cut-offs, classes, and every kind of deposit. With real estimates, and 27 tools." },
	{ name: "Sedimentary", folder: "sedimentary", group: "earth", text: "Sedimentary rocks from first principles to working use: weathering, structures, sandstone, limestone, salt, environments, burial, basins, and Canada’s sedimentary rocks." },
	{ name: "Sequence Stratigraphy", folder: "sequence-stratigraphy", group: "earth", text: "Sequence stratigraphy from first principles to working use: systems tracts, surfaces, valleys, reefs, salt, dating and correlation, with the Viking, Mannville and Bakken." },
	{ name: "Structure", folder: "structure", group: "earth", text: "Structural geology from scratch, and tools you can use: stereonets, core with or without orientation, faults, folds and stress." },
	{ name: "Tectonics", folder: "tectonics", group: "earth", text: "Plate tectonics and mountain building from first principles to working use: the Wilson cycle, supercontinents, how mountains rise and wear down, and the orogens of Canada and the world." },
	{ name: "UTM", folder: "utm", group: "earth", text: "What UTM is, and how to read and use it: zones, eastings, scale and grid north, bearings, areas and distances, on a map, a GPS or a spreadsheet. How it came about, and how it compares with the land survey, MGRS and other grids." },
	{ name: "Geodesy", folder: "geodesy", group: "earth", text: "How we measure the earth, and keep up with it as it moves: its size and shape, gravity, datums such as NAD27, NAD83 and WGS84, sea level and heights, tides in solid ground, the length of a day, and how GPS works." },
	{ name: "Western Canada Sedimentary Basin", folder: "western-basin", group: "earth", text: "How the rock under the prairies got there: warm seas, reefs and salt, then mud and sand from the Rockies. Its floor, layers, gaps, heat and water, and the oil, potash, helium and lithium in it, across borders." },
	{ name: "Trans-Hudson", folder: "trans-hudson", group: "earth", text: "How an ocean closed and built mountains across Saskatchewan, 1.8 billion years ago: the domains, step by step, the collision, what’s left underneath, and the gold, copper and nickel." },
	{ name: "Well-Site", folder: "well-site", group: "earth", text: "The well-site geologist’s job, from the prognosis to the final report: safety, mud, lag, samples, shows, gas, tops, tests, and steering a horizontal well. With tools for the shift." },

	// Math and science
	{ name: "Astronomy", folder: "astronomy", group: "science", text: "Tonight’s sky from Saskatchewan, planets, craters, meteorites, stars, black holes and the Big Bang. With a live sky map, eclipses, and a check for odd rocks." },
	{ name: "Biology", folder: "biology", group: "science", text: "Learn biology from scratch, practise it, and use it: cells, energy, genes, evolution, bodies and ecology." },
	{ name: "Chemistry", folder: "chemistry", group: "science", text: "Learn chemistry from scratch, practise it, and use it: weighing a formula, balancing a reaction, pH, solutions and gases." },
	{ name: "Computer Science", folder: "computer-science", group: "science", text: "Learn computer science from scratch, practise it, and use it: binary, gates, code, sorting, the internet, secrets and AI." },
	{ name: "Databases", folder: "databases", group: "science", text: "Databases from scratch: planning tables, keys, SQL you can run, drill hole databases, cleaning data and backups. Tools to check your tables." },
	{ name: "Engineering", folder: "engineering", group: "science", text: "How engineers think: beams, materials, machines, pipes, power and soil, and why things fail. Tools for rough checks." },
	{ name: "Environmental Science", folder: "environmental-science", group: "science", text: "Air, climate, lakes, soil, contaminated ground, and mines, from scratch. Tools for air quality, radon, soil results, dose and acid rock." },
	{ name: "Logic", folder: "logic", group: "science", text: "Learn logic from scratch, practise it, and use it: arguments, truth tables, proofs, fallacies and weighing evidence." },
	{ name: "Machine Learning", folder: "machine-learning", group: "science", text: "Machine learning from scratch, with geology in mind: linear models, support vector machines, trees, random forests, boosting, neural networks and clustering, all running in the page. Teach one on your own table." },
	{ name: "Math", folder: "math", group: "science", text: "Learn math from scratch, practise it, and use it: percents, equations, triangles, statistics, calculus and linear algebra." },
	{ name: "Physics", folder: "physics", group: "science", text: "Learn physics from scratch, practise it, and use it: motion, slopes, pressure, waves, light, circuits and half-lives." },
	{ name: "Statistics", folder: "statistics", group: "science", text: "Learn statistics from scratch: fair samples, error bars, tests, lines through data, and assay checks. Tools to run the numbers on your own data." },
	{ name: "Weather and Climate", folder: "weather", group: "science", text: "Why there’s weather, and how to read it: clouds, wind, fronts, storms, blizzards, forecasts, and why Saskatchewan’s like this. With wind chill, frost, storm and airport report tools." },
	{ name: "Web Development", folder: "web-development", group: "science", text: "Build websites from scratch: HTML, CSS and JavaScript, how raiwet.ca works inside, and getting it online. With a place to try code, checkers, and a pattern reader." },

	// People and ideas
	{ name: "Ancient Civilizations", folder: "ancient-civilizations", group: "people", text: "Sumer, Egypt, Kush, the Indus, China, Persia, Greece, Rome, the Maya and more: how they lived, what they built, why they ended, and how we know. Tools for old dates, numbers and measures." },
	{ name: "Canada", folder: "canada", group: "people", text: "Learn about Canada from scratch, practise it, and look things up: the land, the people, the history, and how it’s run." },
	{ name: "Chess", folder: "chess", group: "people", text: "From how the pieces move to forks, mates, endings and openings. Fresh puzzles every time, a simple computer to play, and a way to replay any game." },
	{ name: "Economics", folder: "economics", group: "people", text: "Prices, trade, inflation, jobs and interest, and what economists argue about, with each side’s best case. Tools for markets, loans and more." },
	{ name: "History", folder: "history", group: "people", text: "Learn world history from scratch, practise it, and use it: how we know, the long view, empires, revolutions and wars." },
	{ name: "Indigenous History", folder: "indigenous-history", group: "people", text: "First Nations, Métis and Inuit: before newcomers, treaties, hard truths, court cases, and today. Look up whose land you’re on." },
	{ name: "Literature", folder: "literature", group: "people", text: "Read stories, poems and plays more closely: plot, voice, figures of speech, metre and rhyme, and Canada’s own books. Paste in a poem to see how it’s built." },
	{ name: "Personal Finance", folder: "personal-finance", group: "people", text: "Your own money in Canada and Saskatchewan, from nothing: pay, budgets, saving, debt, taxes, the TFSA, RRSP and FHSA, investing, renting and buying a home, insurance, leaving a job, EI, pensions, retirement, separation, estates and fraud. With real cases, and 25 tools." },
	{ name: "Philosophy", folder: "philosophy", group: "people", text: "Learn philosophy from scratch, practise it, and use it: knowing, minds, free will, right and wrong, and how to live." },
	{ name: "Political Science", folder: "political-science", group: "people", text: "Learn political science from scratch, practise it, and use it: power, ideologies, voting systems, polls, coalitions and games." },
	{ name: "Small Business", folder: "small-business", group: "people", text: "Starting and running a business in Saskatchewan, from nothing: incorporating, pricing, getting paid, accounting, GST and PST, tax, paying yourself, contracts, insurance, staff, loans and selling it. With court cases, and 20 tools." },
	{ name: "Stocks, Trading and Markets", folder: "markets", group: "people", text: "How markets work, from nothing: shares, orders, what a company’s worth, risk, trading, borrowing, options, tax and the traps. It never says what to buy. Tools for fills, returns, tax, bonds, margin, options and how much to risk." },
];


// ── Nothing below needs editing ──────────────────────────────

(function () {
	// A connection link from the Sheet's Connect tab lands here. Any guide can connect them all (progress.js), so one of them takes it
	const connect = () => { if (location.hash.startsWith('#connect=')) location.replace(`geology/${location.hash}`); };
	connect();
	addEventListener('hashchange', connect);

	const el = (tag, props = {}, ...inside) => { const made = Object.assign(document.createElement(tag), props); made.append(...inside); return made; };
	const list = document.getElementById('guides');
	for (const { id, title } of groups) {
		const inGroup = guides.filter(({ group }) => group === id).sort((a, b) => a.name.localeCompare(b.name, 'en'));
		if (!inGroup.length) continue;
		list.append(el('h2', { className: 'guide-group', textContent: title }), ...inGroup.map(({ name, folder, text }) => el('section', { className: 'project' },
			el('img', { src: `${folder}/assets/svg/icon.svg`, alt: '', width: 52, height: 52 }),
			el('div', {}, el('h2', { className: 'guide-name' }, el('a', { href: `${folder}/`, textContent: name })), el('p', { textContent: text })))));
	}
})();
