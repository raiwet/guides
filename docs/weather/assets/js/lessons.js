// The lessons, in order. Nothing here touches the page.
//   id, title, about     about is the line under its name in the list
//   parts                what's in it, top to bottom: { text }, { heading }, { list: [] } or
//                        { explore, start }: something to play with, from explorers.js
//   check                a question at the end: ask, and choices as [text, isRight, why]
//   practice, tool       the kinds of problem, and the tool, that go with it
const Lessons = (function () {
	const PARTS = [
		{ title: 'The air', lessons: [
			{ id: 'start', title: 'Why there’s weather', about: 'It’s all from the Sun, spread unevenly', parts: [
				{ text: 'The Sun heats some places more than others. Air and water move to even it out. <b>That’s all weather is:</b> heat, trying to get from where there’s too much to where there’s too little.' },
				{ explore: 'sunbeam', start: { high: 16 } },
				{ text: 'And <b>climate</b>? It’s what the weather adds up to, over 30 years or so. Climate’s why you own a parka. Weather’s why you’re wearing it today.' },
				{ text: 'Why the Sun’s low in winter is in the <a href="/guides/astronomy/">Astronomy Guide</a>. Here we’ll take it from the ground up, and mostly from Saskatchewan.' } ],
				check: { ask: '“It’s −30 °C in Regina, so the climate can’t be warming.” What’s wrong with that?', choices: [['One cold day’s weather. Climate’s 30 years of them', true, 'Yes. You need the whole pile, not one card.'], ['Regina’s never that cold', false, 'It is, most winters.'], ['Nothing. It’s fair', false, 'One day can’t tell you about 30 years, warm or cold.'], ['Climate’s only about rain', false, 'It’s all of it.']] }, practice: ['weatheror', 'words'], tool: 'normals' },
			{ id: 'pressure', title: 'You live at the bottom of an ocean', about: 'It’s made of air, and it’s heavy', parts: [
				{ text: 'Air’s heavy. Above each square metre of you, there’s <b>about 10 tonnes</b> of it. You don’t notice, since it pushes from all sides, inside and out.' },
				{ explore: 'squash', start: { high: 577 } },
				{ text: 'Most of it’s near the bottom, squashed by what’s on top. So pressure drops fast at first, then slowly.' },
				{ text: 'On a weather map, every town’s pressure is worked out <b>as if it were at sea level</b>. If not, the map would only show you where the mountains are.' } ],
				check: { ask: 'Regina’s airport reads 945 hPa. The map says 1,013. Who’s wrong?', choices: [['Neither. The map’s taken out the height', true, 'Yes. Regina’s 577 m up, and that’s worth about 68 hPa.'], ['The airport', false, 'It’s just what it should read at 577 m.'], ['The map', false, 'It’s been worked out for sea level, so you can compare towns.'], ['A storm’s coming', false, 'It’d have to be the biggest storm ever.']] }, practice: ['height', 'glass'], tool: 'pressure' },
			{ id: 'damp', title: 'How much water’s in the air?', about: 'And why the percent fools you', parts: [
				{ text: 'You can’t see water vapour. What you see from a kettle has already turned back to drops. <b>Warm air can have far more of it than cold air can.</b>' },
				{ explore: 'holds', start: { temp: 20 } },
				{ text: 'So “80% humidity” in January’s bone dry, and 50% in July can be sticky. The percent only says <b>how close to full</b> it is.' },
				{ text: 'The number to watch is the <b>dew point</b>: how cold it’d have to get for water to come out. It doesn’t change as the day warms up, so it tells you what’s really in there.' },
				{ explore: 'sticky', start: { temp: 30, dew: 18 } } ],
				check: { ask: 'It’s −20 °C out, with 80% humidity. You bring that air inside, and warm it to 21. What’s it like?', choices: [['Desert dry: about 5%', true, 'Yes. There was hardly any water in it. That’s why your hands crack.'], ['80%, still', false, 'The water’s the same, but now it could have 20 times as much.'], ['Over 100%', false, 'That’s if you cooled it.'], ['About 50%', false, 'Not without a humidifier.']] }, practice: ['dew', 'percent'], tool: 'damp' },
			{ id: 'feel', title: 'What it feels like', about: 'Wind chill and humidex', parts: [
				{ text: 'You don’t feel the temperature. <b>You feel how fast you’re losing heat.</b> Wind strips off the warm air next to your skin. Damp air stops your sweat from drying.' },
				{ explore: 'chill', start: { temp: -25, wind: 30 } },
				{ list: ['<b>Wind chill has no unit.</b> It’s “like” −40, for bare skin', '<b>It can’t freeze what’s above zero.</b> At +2 °C in a gale, a puddle stays wet', '<b>It works on trucks a little:</b> they cool faster, but never colder than the air', '<b>Wet makes it much worse.</b> Water takes heat 25 times as fast as air does'] },
				{ text: 'Canada led the work on today’s wind chill, in 2001. Volunteers walked on a treadmill in a cold wind tunnel, with their faces bare.' } ],
				check: { ask: 'It’s −20 °C with a wind chill of −33. How cold will your engine block get?', choices: [['−20 °C', true, 'Yes. The wind gets it there sooner, and no colder.'], ['−33 °C', false, 'Nothing gets colder than the air by being in wind.'], ['−53 °C', false, 'You don’t add them.'], ['0 °C', false, 'It’ll go well below that by morning.']] }, practice: ['chill', 'skin', 'myth'], tool: 'feels' },
		] },
		{ title: 'Clouds and rain', lessons: [
			{ id: 'rise', title: 'Going up is cooling down', about: 'The one rule behind nearly all of it', parts: [
				{ text: 'Air that goes up spreads out, since there’s less pressing on it. Spreading out costs it heat. <b>Dry air cools 9.8 °C for each km that it rises</b>, every time, everywhere.' },
				{ text: 'If it cools to its dew point, drops form. That’s a cloud. And coming down does the opposite: it warms, and clouds vanish.' },
				{ explore: 'bubble', start: { temp: 25, dew: 10 } },
				{ heading: 'Once there’s cloud, it changes' },
				{ text: 'When vapour turns to drops, <b>it gives back its hidden heat</b>. So cloudy air cools more slowly: 4 to 7 °C for each km. That head start is what a thunderstorm runs on.' },
				{ text: '<b>Up makes cloud. Down makes blue sky.</b> For the rest of this guide, just keep asking which way the air’s going.' } ],
				check: { ask: 'It’s 24 °C, with a dew point of 12. About how high’s the bottom of the clouds?', choices: [['1,500 m', true, 'Yes: 125 m for each degree between them, and there are 12.'], ['1,200 m', false, 'Close. It’s 125 m a degree, as the dew point falls a bit too.'], ['3,000 m', false, 'That’s for a gap of 24.'], ['150 m', false, 'That’s nearly fog. Those two numbers would have to be about 1 apart.']] }, practice: ['base', 'updown'], tool: 'clouds' },
			{ id: 'names', title: 'Ten clouds', about: 'And what each one’s telling you', parts: [
				{ text: 'A London chemist, Luke Howard, named them in 1802, and four Latin words do most of it. <b>Cirrus</b> is a curl, <b>stratus</b> a layer, <b>cumulus</b> a heap, and <b>nimbus</b> is rain. “Alto” means middle.' },
				{ explore: 'clouds', start: { what: 'cumulus' } },
				{ text: 'How big’s each lump, at arm’s length? <b>Smaller than a finger: high. A thumb: middle. A fist: low.</b>' },
				{ text: 'One cloud says little. <b>Watch what it’s turning into</b>, over an hour or two.' } ],
				check: { ask: 'Wisps this morning. A thin veil by noon, with a ring around the Sun. Now it’s grey, and you’ve no shadow. What’s next?', choices: [['Steady rain or snow, by tonight', true, 'Yes. That’s a warm front coming, in order.'], ['A tornado', false, 'That’s from tall clouds, not flat ones.'], ['It’ll clear up', false, 'It’s been getting lower and thicker all day.'], ['Nothing', false, 'It’s one of the best signs there is.']] }, practice: ['cloudname', 'cloudnext'], tool: 'which' },
			{ id: 'drops', title: 'How a cloud drop becomes rain', about: 'It takes a million of them', parts: [
				{ text: 'A cloud drop’s tiny: 100 would fit across a grain of rice. It falls about 1 cm a second, so the smallest breeze holds it up. <b>It takes about a million to make one raindrop.</b>' },
				{ text: 'And water’s fussy. Clean drops can stay liquid down to nearly −40 °C. When a few do freeze, <b>they steal vapour from all the drops around them</b>, and grow into snowflakes that are heavy enough to fall.' },
				{ text: 'So most of our rain, even in July, <b>starts out as snow</b>, up where it’s cold. It melts on the way down.' },
				{ text: 'That’s how cloud seeding’s meant to work: it adds specks of silver iodide for ice to start on. Alberta’s insurance companies pay for it over Calgary and Red Deer, to make hail smaller. Whether it works is still argued over.' } ],
				check: { ask: 'A 25 °C day in July. Where did the rain most likely start?', choices: [['As snow, several km up', true, 'Yes. It’s below zero above about 3.5 km, even in summer.'], ['As rain, just above you', false, 'Warm-cloud rain happens mostly in the tropics.'], ['As fog', false, 'Fog’s drops are far too small to fall.'], ['As hail', false, 'Some does, but most rain starts as flakes.']] }, practice: ['updown', 'myth'], tool: 'rain' },
			{ id: 'falls', title: 'Snow, slush, or skating rink', about: 'It’s decided on the way down', parts: [
				{ explore: 'falls', start: { warm: 900, ground: -2 } },
				{ text: 'One warm layer, a km thick, makes the difference between a pretty day and a province with no power. <b>That’s why freezing rain’s so hard to forecast:</b> being out by a degree changes everything.' },
				{ heading: 'How much snow?' },
				{ text: 'The old rule’s 10 cm of snow for 10 mm of water. In the cold it’s fluffier: 15 or 20 to 1. In spring it can be 5 to 1, and that’s <b>the kind that breaks trees, roofs and backs</b>.' } ],
				check: { ask: 'It’s −3 °C on the ground. A layer 1 km thick at +3 °C sits above. What are you getting?', choices: [['Freezing rain', true, 'Yes. It melts all the way, and has no time to freeze again before it lands.'], ['Snow', false, 'It wouldn’t get through that much warm air.'], ['Ice pellets', false, 'That’s with a thinner warm layer, or a thicker cold one.'], ['Hail', false, 'That needs a thunderstorm.']] }, practice: ['falls', 'snowwater'], tool: 'snow' },
			{ id: 'low', title: 'Fog, dew and frost', about: 'Clouds that never got off the ground', parts: [
				{ text: 'On a clear night, the ground sends its heat straight out to space. The air next to it chills. If it gets to its dew point, <b>you wake up to dew, frost or fog</b>.' },
				{ explore: 'ground', start: { what: 'fog' } },
				{ text: 'Three things bring frost: <b>clear, calm and dry</b>. Cloud’s a blanket. Wind stirs warm air down. Damp air lets out heat as it makes dew, and that slows the cooling. And cold air’s heavy, so <b>it runs downhill and pools in the low spots</b>.' } ],
				check: { ask: 'It’s 9 °C at sunset in early September, clear and calm, with a dew point of −3. What do you do about the tomatoes?', choices: [['Cover them, or pick them', true, 'Yes. It’s clear, calm and dry, so it can fall 10 °C or more by dawn.'], ['Nothing. It’s 9 °C', false, 'It won’t be by 6 a.m.'], ['Open the cover for air', false, 'You want the ground’s heat kept in.'], ['Wait for cloud', false, 'It’d help, but there isn’t any.']] }, practice: ['fog', 'frost'], tool: 'frost' },
		] },
		{ title: 'Wind', lessons: [
			{ id: 'wind', title: 'Why the wind blows', about: 'From high to low, in a hurry', parts: [
				{ text: 'Where air’s been warmed, it swells and spills away up high, so there’s less of it over that spot. <b>Pressure drops.</b> Air from around it moves in. That’s wind.' },
				{ explore: 'squeeze', start: { apart: 200 } },
				{ text: 'On a map, lines join places with the same pressure. <b>They’re like the contours on a hill, and wind’s like a ball:</b> the closer they are, the faster it goes. The Maps and GIS Guide has more on contours.' },
				{ text: 'Then something odd happens. Up high, the wind doesn’t go down the hill. <b>It goes along it.</b> The next lesson says why.' } ],
				check: { ask: 'The lines over Swift Current are packed tight. Over Yorkton, there’s one line in the whole region. Where’s it windy?', choices: [['Swift Current', true, 'Yes. Close lines, strong wind.'], ['Yorkton', false, 'Lots of room between lines means calm.'], ['The same', false, 'It’s the spacing that sets it.'], ['You can’t tell', false, 'It’s the first thing to look for.']] }, practice: ['isobar', 'units'], tool: 'isobars' },
			{ id: 'turn', title: 'Everything turns right', about: 'Because you’re on a spinning ball', parts: [
				{ text: 'Regina’s going east at about 1,060 km/h, along with everything in it. The equator’s doing 1,670. If air moves north, <b>it brings its extra speed along</b>, and gets ahead of the ground under it. To us, it looks like it’s bent to the right.' },
				{ explore: 'coriolis', start: { lat: 50 } },
				{ text: 'So air heading for a low misses it, and ends up circling. <b>Around a low, it goes counterclockwise here. Around a high, clockwise.</b>' },
				{ text: '<b>Try this outside.</b> Stand with the wind at your back. The low’s on your left. A Dutchman, Buys Ballot, worked that out in 1857, and it’s still the quickest forecast you can make.' } ],
				check: { ask: 'You’ve a south wind on your back. Where’s the low?', choices: [['To the west', true, 'Yes, on your left. And most weather comes from there, so look for it later.'], ['To the east', false, 'That’s your right hand. That’s where the high is.'], ['Behind you', false, 'It’s off to the side: air goes around it, not at it.'], ['Straight above', false, 'It’d be calm, and it’d be raining.']] }, practice: ['ballot', 'spins'], tool: 'isobars' },
			{ id: 'belts', title: 'The big picture', about: 'Why deserts line up', parts: [
				{ explore: 'globe', start: { what: 'us' } },
				{ text: 'You can see all of this in one look at a world map. Rainforests at the equator, a line of deserts at 30° on both sides, and green again farther out. <b>It’s only air going up, and air coming down.</b>' },
				{ text: 'We’re in the messy part. The tropics have nearly the same weather every day. We get the leftovers of both sides.' } ],
				check: { ask: 'Why’s the Sahara where it is?', choices: [['Dry air sinks there, all year', true, 'Yes. Sinking air warms and dries. No cloud, no rain.'], ['It’s closest to the Sun', false, 'It’s no closer. And the equator’s soaking wet.'], ['It’s far from the sea', false, 'It runs right to the beach.'], ['People cut down the trees', false, 'It’s been that way, on and off, for millions of years.']] }, practice: ['belt', 'updown'], tool: 'terms' },
			{ id: 'jet', title: 'The river overhead', about: 'The jet stream runs the show', parts: [
				{ text: 'Where cold air meets warm, about 10 km up, there’s a band of wind that goes 150 to 300 km/h. <b>That’s the jet stream.</b> It’s why flying to Toronto’s quicker than flying home.' },
				{ text: 'It wanders, in big slow bends. <b>Where it bends decides our week.</b>' },
				{ explore: 'jet', start: { what: 'ridge' } },
				{ text: 'In winter it’s strong, and south of us. In summer it’s weak, and often right overhead, and that’s when our storms get going.' } ],
				check: { ask: 'It’s been 35 °C and smoky for 12 days. What’s most likely up there?', choices: [['A ridge that’s stuck', true, 'Yes. Air’s sinking under it, so it’s hot, dry and still.'], ['A dip', false, 'It’d be cool and showery.'], ['No jet stream at all', false, 'It’s just gone around us, to the north.'], ['A cold front', false, 'You’ll be happy when one comes.']] }, practice: ['jetwhere', 'belt'], tool: 'terms' },
			{ id: 'chinook', title: 'Chinook', about: 'How rain in BC warms Alberta', parts: [
				{ text: 'Air comes in off the Pacific. It goes up over the mountains, and rains. Then it comes down, dry. Remember the rule: <b>it cools slowly going up in cloud, and warms quickly coming down with none</b>.' },
				{ explore: 'chinook', start: { top: 2800, wet: 80 } },
				{ text: 'So it lands warmer than it started. At Pincher Creek, on January 6, 1966, it went from −23 to +2 °C <b>in one hour</b>. (Part of that is warm air shoving a thin layer of cold air out of the way.)' },
				{ text: 'It reaches Maple Creek and Swift Current quite often, Moose Jaw sometimes, and Regina when it’s feeling strong. It’s a main reason the southwest’s winters are milder.' } ],
				check: { ask: 'Why’s the air warmer on the Alberta side than at the same height in BC?', choices: [['It kept the heat from the rain that it dropped', true, 'Yes. The water stayed in BC, and the heat came along.'], ['Alberta’s closer to the Sun', false, 'It’s a nice slogan.'], ['Rubbing on the mountains', false, 'That’s next to nothing.'], ['The oil', false, 'It’s well sealed, mostly.']] }, practice: ['chinook', 'updown'], tool: 'chinook' },
			] },
		{ title: 'Highs, lows and fronts', lessons: [
			{ id: 'masses', title: 'Where’s your air from?', about: 'It brings its home along', parts: [
				{ text: 'If air sits in one place for a week or two, it takes after it. Then it comes to visit.' },
				{ explore: 'masses', start: { what: 'arctic' } },
				{ text: 'There’s no mountain or sea in the way, north or south. <b>We get all five.</b> That’s why Regina’s seen both −50 °C and 43.9 °C, and Vancouver’s seen nothing like either.' } ],
				check: { ask: 'It’s July, with a southeast wind and a dew point of 19 °C. Whose air is it?', choices: [['The Gulf’s', true, 'Yes. Nothing else brings that much water here. Watch for storms.'], ['The Arctic’s', false, 'It’s far too damp and warm.'], ['The Pacific’s', false, 'That’s dried out by the mountains.'], ['The desert’s', false, 'That’s hot, but dry.']] }, practice: ['airmass', 'dew'], tool: 'terms' },
			{ id: 'fronts', title: 'Fronts', about: 'Where two airs meet, there’s a fight', parts: [
				{ text: 'Cold air’s heavy. Warm air’s light. They don’t mix well, so there’s an edge. Some Norwegians worked this out in the First World War, and named it after the other fronts.' },
				{ explore: 'front', start: { what: 'cold' } },
				{ text: 'On maps, a <b>cold front</b>’s a line with triangles, and a <b>warm front</b>’s a line with half circles. They’re on the side that it’s moving toward.' },
				{ text: 'Cold fronts go faster. When one catches the warm front ahead of it, all the warm air’s been lifted off the ground. That’s an <b>occluded</b> front, and the storm’s about to run down.' } ],
				check: { ask: 'The wind swung from south to northwest in ten minutes, it poured for half an hour, and it’s dropped 9 °C. What went by?', choices: [['A cold front', true, 'Yes. Quick, gusty, and a jump in the wind.'], ['A warm front', false, 'It’d have rained for hours, and got warmer.'], ['A high', false, 'That comes next. Highs are calm and dry.'], ['A chinook', false, 'It’d be warmer.']] }, practice: ['frontwhich', 'frontwhen'], tool: 'terms' },
			{ id: 'lows', title: 'Reading a low', about: 'Where you are in it is what you get', parts: [
				{ explore: 'passing', start: { spot: '2' } },
				{ text: 'A low’s a wheel, 1,000 km across, rolling east at 40 or 50 km/h. The same storm’s <b>a spring day in Estevan and a blizzard in Saskatoon</b>. What matters is which side of its path you’re on.' },
				{ text: 'So when a forecast says “it depends on the track”, that’s real. If it goes 100 km farther south, you’re on another side of it.' } ],
				check: { ask: 'It’s March. The low’s going to pass just south of you. What do you get?', choices: [['Snow, with an east then north wind', true, 'Yes. You’re on the cold side, all the way through.'], ['Mild, with a south wind', false, 'That’s for people south of its path.'], ['Clear skies', false, 'Not within 200 km of the middle.'], ['A chinook', false, 'It’s the wrong side for that.']] }, practice: ['lowside', 'spins'], tool: 'isobars' },
			{ id: 'visitors', title: 'Four that visit us', about: 'Clippers, Colorado lows and friends', parts: [
				{ explore: 'lows', start: { what: 'clipper' } },
				{ text: 'Notice that two of them start just east of the Rockies. Air coming down a mountain gets stretched tall, and stretching makes it spin, <b>like a skater pulling in her arms</b>.' },
				{ explore: 'glass', start: { what: 'slow' } } ],
				check: { ask: 'It’s April, and they’re saying “Colorado low”. Who should worry most?', choices: [['Estevan and Yorkton', true, 'Yes. The southeast gets the most of its water.'], ['Meadow Lake', false, 'It’s usually too far northwest.'], ['Nobody', false, 'These are our biggest snows.'], ['Only Denver', false, 'It starts near there. Then it comes north.']] }, practice: ['lowwhich', 'glass'], tool: 'snow' },
			{ id: 'highs', title: 'Highs aren’t always nice', about: 'Clear, calm, and sometimes awful', parts: [
				{ text: 'Under a high, air sinks, so there’s no cloud. In summer that’s blue sky. In winter, with a long night and snow, <b>it’s the coldest weather there is</b>.' },
				{ explore: 'lid', start: { snow: 1, hour: 9 } },
				{ text: 'That upside-down layer’s an <b>inversion</b>. The next time it’s −35 °C, look at the chimneys. Smoke goes up, stops, and runs sideways. It’s why it can be 8 °C warmer on top of the valley than in the bottom, and why <b>smoke and exhaust pile up in town</b>.' } ],
				check: { ask: 'Your camp’s in a creek bottom, on a clear calm January night. Where’s it warmer?', choices: [['Up on the bench, 40 m higher', true, 'Yes. Cold air drains down, and sits on you.'], ['Lower down the creek', false, 'That’s where the cold air’s going.'], ['It’s the same', false, 'It can be 5 to 10 °C different.'], ['Nowhere', false, 'Walk up the hill and feel it.']] }, practice: ['inversion', 'frost'], tool: 'frost' },
		] },
		{ title: 'Summer storms', lessons: [
			{ id: 'build', title: 'How to build a thunderstorm', about: 'Three things, and you need them all', parts: [
				{ list: ['<b>Water:</b> a dew point of 15 °C or more helps', '<b>Lift that keeps going:</b> warm below, cold above, so a rising blob’s always warmer than what’s around it', '<b>A push to start:</b> a front, a hill, or just a hot field'] },
				{ explore: 'grow', start: { temp: 29, dew: 17 } },
				{ text: 'Often there’s a <b>cap</b>: a warm layer that keeps the lid on. That sounds good. But heat builds up under it all day, and if it goes at 6 p.m., <b>everything goes at once</b>. That’s how a boring hot afternoon turns into a night on the news.' },
				{ text: 'June and July are our peak. The Sun’s strong, crops are pouring water into the air, and it’s still cold up high.' } ],
				check: { ask: 'It’s 34 °C with a dew point of 4. Will there be big storms?', choices: [['Not likely. There’s no water to run them', true, 'Yes. A few high-based clouds, and maybe dry lightning and dusty gusts.'], ['Yes, since it’s hot', false, 'Heat’s only one of the three.'], ['Yes, since it’s dry', false, 'Water’s the fuel.'], ['Only at night', false, 'Still no fuel.']] }, practice: ['recipe', 'lifted'], tool: 'storms' },
			{ id: 'inside', title: 'Inside one', about: 'Know the parts, and where to stand', parts: [
				{ explore: 'parts', start: { what: 'up' } },
				{ text: 'If it’s coming from the west, you’ll usually get, in order: <b>the anvil’s shade, a gust, big drops, a downpour, then hail, then sudden quiet</b>. The quiet after hail isn’t the end. In a turning storm, it’s where the tornado would be.' },
				{ explore: 'kinds', start: { what: 'one' } } ],
				check: { ask: 'Why does a supercell last for hours, when most storms are done in one?', choices: [['Wind up high carries the rain away from the air going up', true, 'Yes. It doesn’t choke on its own rain.'], ['It’s bigger', false, 'It’s bigger since it lasts, not the other way around.'], ['It has more lightning', false, 'That doesn’t feed it.'], ['It’s hotter', false, 'It’s the wind that sets them apart.']] }, practice: ['stormpart', 'stormkind'], tool: 'storms' },
			{ id: 'lightning', title: 'Lightning', about: 'Hotter than the Sun’s face', parts: [
				{ text: 'Ice and snow pellets bump together in the cloud and rub off charge, like socks on a carpet. When there’s enough, it jumps. The air in its path goes to <b>about 30,000 °C</b> for a moment, and bursts outward. That’s the thunder.' },
				{ explore: 'count', start: { seconds: 12 } },
				{ list: ['<b>When thunder roars, go indoors.</b> A house, or a hard-topped vehicle with the windows up', '<b>Stay there for 30 minutes</b> after the last thunder. Many people are hit before the rain, or after it', '<b>A tent, a picnic shelter or a quad’s no shelter</b>', '<b>It kills two or three Canadians a year,</b> and hurts about 180', '<b>Someone’s been hit?</b> They aren’t charged. Call 911, and start CPR if they aren’t breathing'] },
				{ text: 'On a rig or a drill, you’re the tallest thing for miles. Stop work early. The Well-Site Guide and your site’s own rules come first.' } ],
				check: { ask: 'You counted 21 seconds. How far, and what do you do?', choices: [['About 7 km. Get in now', true, 'Yes: 3 seconds a km. It can easily reach that far.'], ['About 21 km. You’re fine', false, 'Divide by 3.'], ['About 7 km. Wait and see', false, 'The next one could be on top of you.'], ['About 2 km. Lie flat', false, 'It’s 7. And lying down doesn’t help much. Get inside.']] }, practice: ['thunder', 'act'], tool: 'thunder' },
			{ id: 'hail', title: 'Hail', about: 'The Prairies’ costliest weather', parts: [
				{ explore: 'hail', start: { wide: 30 } },
				{ text: 'A stone grows by being held up in water that’s below zero but hasn’t frozen. People used to say that each ring’s a trip up and down. <b>Most make only one trip</b>, and the rings are from wetter and drier patches.' },
				{ text: 'Real big ones are lumpy, so they weigh a lot less than a smooth ball that wide. Canada’s heaviest was 12 cm across and weighed 293 g. A solid ball of ice that wide would be 850.' },
				{ text: 'The June 9 and 10, 2026 storms, with hail, wind, floods and tornadoes across southern Saskatchewan and Manitoba, cost insurers <b>over $900 million</b>.' } ],
				check: { ask: 'A 50 mm stone, against a 25 mm one. How much harder does it hit?', choices: [['About 16 times', true, 'Yes: 8 times the weight, and twice the energy again from its speed.'], ['Twice', false, 'That’s its width.'], ['8 times', false, 'That’s its weight. It’s falling faster, too.'], ['4 times', false, 'That’s its area.']] }, practice: ['hail', 'stormpart'], tool: 'hail' },
			{ id: 'tornado', title: 'Tornadoes', about: 'And 2026, the year of 40', parts: [
				{ text: 'Wind that changes with height makes the air roll, like a pencil between your hands. <b>A strong updraft tips that roll up on end.</b> Now the storm’s turning. In a few, that turn gets pulled tight near the ground, and nobody fully knows why one does and the next doesn’t.' },
				{ explore: 'damage', start: { rating: 3 } },
				{ text: '<b>2026 was Saskatchewan’s record: 40.</b> Eighteen came in two days, July 10 and 11. The strongest, on June 9, crossed the border near North Portal and went 32 km to near Oxbow, at up to 245 km/h. In 2023, the whole province had one.' },
				{ text: 'The deadliest in Canada was ours too. On June 30, 1912, one went through downtown Regina, and killed 28 people.' },
				{ explore: 'safe', start: { what: 'tornado' } } ],
				check: { ask: 'You’re in a mobile home, and a tornado warning’s just come. What do you do?', choices: [['Go to the nearest solid building, now', true, 'Yes. Trailers and mobile homes are where many of the deaths are.'], ['Get in the bathtub', false, 'That’s for a house. A mobile home can roll.'], ['Open the windows', false, 'It does nothing. It only wastes time.'], ['Park under an overpass', false, 'Wind speeds up through there, with flying junk in it.']] }, practice: ['ef', 'act', 'myth'], tool: 'tornado' },
			{ id: 'burst', title: 'It wasn’t a tornado', about: 'Straight-line wind, and flash floods', parts: [
				{ text: 'Rain drags air down. If some of it dries up on the way, the air gets colder and heavier, and <b>it hits the ground like a dropped bucket of water</b>. That’s a downburst. It can go over 200 km/h.' },
				{ text: 'How do you tell, afterward? <b>In a downburst, everything points outward, the same way or fanned. In a tornado, it’s crossed and twisted together.</b>' },
				{ text: 'On dry days here, look for rain that doesn’t reach the ground. The wind under it does.' },
				{ heading: 'Water' },
				{ text: 'On May 30, 1961, about 250 mm fell on Buffalo Gap, near the U.S. border, <b>in under an hour</b>. It was in one of the driest years on record. A storm doesn’t care what kind of year it is.' } ],
				check: { ask: 'All of the trees in a 10 km strip fell to the east. What was it?', choices: [['Straight-line wind', true, 'Yes. They’re all laid the same way.'], ['A tornado', false, 'They’d be crossed, and pointing inward.'], ['Lightning', false, 'It takes one tree at a time.'], ['Beavers', false, 'They’re not that organized.']] }, practice: ['debris', 'stormkind'], tool: 'wind' },
		] },
		{ title: 'Winter', lessons: [
			{ id: 'deep', title: 'The deep freeze', about: 'Where −40 comes from', parts: [
				{ text: 'In December, the high Arctic has no Sun at all. Snow sheds heat to a clear black sky, day after day. That air gets dense, and piles up into a high. Then the jet stream dips, and <b>it slides down the map, with nothing to stop it until Texas</b>.' },
				{ explore: 'vortex', start: { what: 'stretched' } },
				{ text: 'The real cold comes <b>on the second or third clear night</b>, after the wind quits.' },
				{ list: ['<b>−40 is the same</b> in Celsius and Fahrenheit', '<b>Sounds carry</b>, since the warm layer above bends them back down', '<b>Sun dogs</b> are light bent by flat ice crystals. They mean it’s cold and still', '<b>Batteries have half their kick</b>, and diesel gels'] } ],
				check: { ask: 'The Arctic front went by last night. When will it be coldest?', choices: [['In a night or two, once it’s clear and the wind drops', true, 'Yes. The wind was mixing it. Then the ground takes over.'], ['Right as it went by', false, 'That’s when it feels worst, with the wind.'], ['At noon today', false, 'Even a low Sun helps.'], ['When it snows', false, 'Cloud’s a blanket. It warms up to snow.']] }, practice: ['skin', 'inversion'], tool: 'feels' },
			{ id: 'blizzard', title: 'Blizzards', about: 'It needn’t be snowing', parts: [
				{ explore: 'blowing', start: { wind: 50, snow: 'fresh' } },
				{ text: 'In the south, it’s been called a blizzard when wind of <b>40 km/h or more keeps you from seeing 400 m, for 4 hours or more</b>.' },
				{ text: 'In a ground blizzard, the sky’s blue above you, and you can’t see your feet. In 1947, one that lasted ten days buried trains here.' },
				{ explore: 'safe', start: { what: 'blizzard' } },
				{ text: '<b>In your truck, November to April:</b> a real sleeping bag, a candle in a can, a shovel, booster cables, food, a charger, and boots that you can walk in. Tell someone your route.' } ],
				check: { ask: 'You’re in the ditch in a whiteout. A farmyard light was “just back there”. What do you do?', choices: [['Stay in the truck', true, 'Yes. People die within sight of their vehicle. It’s far easier to find than you are.'], ['Walk to it', false, 'You can’t see it now, and you’ll lose the truck too.'], ['Run the engine all night with it closed up', false, 'If the tailpipe’s buried, that’ll kill you.'], ['Get out and dig till dawn', false, 'You’ll be soaked, tired and cold. Clear the tailpipe, and get back in.']] }, practice: ['act', 'blizzard'], tool: 'snow' },
			{ id: 'indoors', title: 'Why your house is so dry', about: 'And why the windows run', parts: [
				{ text: 'Winter air has next to no water in it. Bring it in, warm it up, and it’s <b>drier than the Sahara</b>. So you add some. But then it meets a cold window.' },
				{ text: 'The colder it is outside, <b>the less damp you can have inside</b> before the glass sweats. Canada’s housing agency says to stay under about 40% near zero, and <b>15 to 20% at −30 °C</b>. Good triple windows let you have more. Past that, the water ends up on the glass and in your walls, and makes mould.' },
				{ text: 'Try the tool: it works out where your glass will sweat. If your attic has frost in it, you’ve a leak, and warm air’s getting up there.' } ],
				check: { ask: 'The forecast’s going from −5 to −35 °C. What do you do with the humidifier?', choices: [['Turn it down', true, 'Yes. The glass’ll be far colder, so less damp’s enough to make it run.'], ['Turn it up, since it’s drier', false, 'It’ll end up on the windows.'], ['Leave it', false, 'You’ll have ice on the inside by morning.'], ['Open a window', false, 'It would dry the air, and your wallet.']] }, practice: ['percent', 'glasswet'], tool: 'house' },
		] },
		{ title: 'Forecasting', lessons: [
			{ id: 'look', title: 'First, what’s it doing now?', about: 'Stations, balloons, radar and you', parts: [
				{ explore: 'tools', start: { what: 'radar' } },
				{ text: 'All of it’s shared, free, by every country, every hour, even ones that aren’t speaking to each other. It has been since 1873. <b>It may be the best thing that countries do together.</b>' } ],
				check: { ask: 'A storm’s 30 minutes from your camp. What do you look at?', choices: [['Radar, moving', true, 'Yes. See where it’s been, and follow the line forward.'], ['The seven-day forecast', false, 'It says “chance of storms”. You know that.'], ['A satellite picture', false, 'You’d see the anvil, but not what’s under it.'], ['Yesterday’s balloon', false, 'That was yesterday.']] }, practice: ['source', 'metar'], tool: 'metar' },
			{ id: 'models', title: 'The sky in a box', about: 'How a computer makes a forecast', parts: [
				{ text: 'Cut the air into boxes: 10 or 15 km wide for the whole world, and 2.5 km for Canada. Put today’s temperature, damp, wind and pressure in each. Then use Newton’s laws to work out the next few minutes. <b>Do it again, a few thousand times.</b>' },
				{ text: 'In 1922, Lewis Fry Richardson tried it by hand. It took him six weeks to do six hours, and it was badly wrong. He was right about how, though, and he imagined 64,000 people in a hall with slide rules. Now it’s a room of computers in Dorval.' },
				{ heading: 'Then came AI' },
				{ text: 'Since about 2023, computers have also learned to forecast by <b>studying 40 years of old weather</b>, with no physics at all. They’re quick, and very good at the big picture. They’re weaker on small, sharp things, and on what’s never happened before.' },
				{ text: 'So Environment Canada mixes them. Since May 2026, AI steers the big pattern, and the physics fills in the detail. They say that its <b>six-day forecast’s now as good as its five-day was</b>.' } ],
				check: { ask: 'Why can’t a model with 10 km boxes show you one thunderstorm?', choices: [['The storm’s smaller than a box or two', true, 'Yes. It has to guess at what happens inside. Finer models do better.'], ['It isn’t allowed', false, 'It would if it could.'], ['Storms have no physics', false, 'They have plenty.'], ['It’s too slow', false, 'It’s about size, not speed.']] }, practice: ['model', 'source'], tool: 'score' },
			{ id: 'chaos', title: 'Why not two months ahead?', about: 'The butterfly, for real', parts: [
				{ text: 'In 1961, Edward Lorenz ran his pretend weather a second time, and typed in 0.506 in place of 0.506127. He went for coffee. <b>When he came back, it was a different world.</b>' },
				{ explore: 'chaos', start: { off: 3 } },
				{ text: 'We never know the start exactly. So there’s a wall, at <b>about two weeks</b>, that no computer’s going to get past by much.' },
				{ explore: 'spread', start: { day: 5 } },
				{ text: 'So forecasters cheat, honestly. They run it 20 to 50 times with slightly different starts. <b>If they agree, it’s a good bet. If they fly apart, it isn’t.</b> That’s an ensemble.' },
				{ text: 'What about “a warm winter’s likely”? That’s not a forecast for a day. It’s loaded dice, and it can be done.' } ],
				check: { ask: 'Your app says 18 °C and sunny, 12 days from now. What’s it worth?', choices: [['About as much as the usual weather for that date', true, 'Yes. It’s mostly made up.'], ['It’s right to a degree', false, 'By then, it can be off by 7 or 8.'], ['It’s always wrong', false, 'It’s right sometimes, by luck.'], ['It’s better than tomorrow’s', false, 'It gets worse each day out.']] }, practice: ['howfar', 'model'], tool: 'score' },
			{ id: 'percent', title: 'What does 40% mean?', about: 'Most people get this wrong', parts: [
				{ explore: 'chance', start: { said: 40 } },
				{ text: 'And here’s how to use it. Say that covering the job costs $200, and getting rained out costs you $1,000. <b>200 ÷ 1,000 is 20%. So cover it if the chance is over 20%.</b>' },
				{ text: 'That’s why two people can hear the same forecast, do opposite things, and both be right.' },
				{ text: 'A good forecaster isn’t one who’s never wrong. It’s one whose 40% days are wet four times in ten.' } ],
				check: { ask: 'It said 30%, and you got soaked. Was the forecast wrong?', choices: [['You can’t tell from one day', true, 'Yes. It should happen 3 times in 10. Check a season’s worth.'], ['Yes, clearly', false, 'It said that it might.'], ['No, never', false, 'It could be bad. One day won’t show it.'], ['It should have said 100%', false, 'It’s easy to say that now.']] }, practice: ['pop', 'decide', 'brier'], tool: 'decide' },
			{ id: 'yours', title: 'Make your own', about: 'Sky, wind, and which way it’s going', parts: [
				{ text: 'You can beat “same as today” with nothing but your eyes.' },
				{ list: ['<b>Which way’s the wind, and is it changing?</b> Turning from east to south to west: it’s going by to the north, and you’ll clear. East to north: it’s going by to the south, so expect more', '<b>What are the clouds turning into?</b> Lower and thicker is bad. Breaking up is good', '<b>Is the pressure going up or down, and how fast?</b>', '<b>Look west.</b> That’s mostly tomorrow'] },
				{ heading: 'Old sayings' },
				{ text: '<b>“Red sky at night, sailor’s delight”</b> works, here. It means that it’s clear to the west, and that’s where our weather comes from. A <b>ring around the Moon</b> works more often than not. <b>Groundhogs</b> are right less than half the time. <b>Almanacs</b> do about as well as guessing.' },
				{ text: 'Then check the real one, and <b>keep score for a month</b>. It’s the best way to learn.' } ],
				check: { ask: 'High cloud’s thickening from the west. The wind’s southeast, and pressure’s been falling all day. What’s your forecast?', choices: [['Rain or snow within a day', true, 'Yes. Three signs, all saying a low’s coming.'], ['Clear for days', false, 'You’d want rising pressure, and a west or northwest wind.'], ['A tornado in an hour', false, 'That’s for tall clouds, on a warm sticky day.'], ['No change', false, 'Everything’s changing.']] }, practice: ['ownsky', 'ballot', 'sayings'], tool: 'which' },
			{ id: 'alerts', title: 'Watches, warnings and colours', about: 'Changed in late 2025', parts: [
				{ list: ['<b>A watch:</b> it could happen. Keep an eye out, and know where you’d go', '<b>A warning:</b> it’s happening, or it’s about to. Do something', '<b>An advisory:</b> it’s a nuisance, and could be worse, like fog or blowing snow'] },
				{ text: 'Since November 26, 2025, each has a colour too.' },
				{ explore: 'alerts', start: { what: 'yellow' } },
				{ text: 'The colour comes from <b>how bad it’d be, and how sure they are</b>. So a yellow warning’s real, but common, and a red one’s a different animal.' },
				{ text: 'Your phone only screams for the worst: tornado warnings, and storms with gusts of <b>130 km/h or more, or hail of 7 cm or more</b>. <b>If you’re out of range, you won’t get it.</b> At a remote camp, someone has to check, by satellite or radio.' } ],
				check: { ask: 'It says “Yellow Watch – Severe Thunderstorm”. What do you do?', choices: [['Carry on, know where you’d go, and keep checking', true, 'Yes. A watch means that it could.'], ['Get in the basement now', false, 'That’s for a warning.'], ['Ignore it: it’s only yellow', false, 'It can turn into a red warning in minutes.'], ['Call 911', false, 'Nothing’s happened yet.']] }, practice: ['alert', 'act'], tool: 'safe' },
			{ id: 'code', title: 'Read what pilots read', about: 'It looks like a typing accident', parts: [
				{ text: 'CYQR 251800Z 30025G38KT 1 1/2SM -SN BLSN BKN012 OVC040 M18/M21 A3002' },
				{ explore: 'code', start: { what: 'p0' } },
				{ text: 'There’s a tool here that reads any of them. Look for “METAR” and your airport’s code. <b>For a remote job, the nearest airport’s report is often the only real reading for 200 km.</b>' } ],
				check: { ask: '“M05/M05”, in the middle of the night, with no wind. What do you expect?', choices: [['Fog, or frost', true, 'Yes. The air’s full, and it’s still.'], ['A blizzard', false, 'There’s no wind.'], ['It’s −5 miles', false, 'It’s temperature, then dew point.'], ['Thunder', false, 'It’s far too cold and stable.']] }, practice: ['metar', 'units'], tool: 'metar' },
		] },
		{ title: 'Climate', lessons: [
			{ id: 'normal', title: 'Hardly any day is normal', about: 'What an average hides', parts: [
				{ explore: 'town', start: { where: 'regina', month: 0 } },
				{ text: 'The “normal” high’s an average of 30 years. Regina’s for January is −9 °C, but <b>days near −9 aren’t that common</b>. It’s more often −22 or −2, depending on whose air you’ve got.' },
				{ text: 'So look for the <b>range</b>, and how often. For planning a field season, “one July week in ten is a washout” beats “it rains 60 mm”.' } ],
				check: { ask: 'It’s 6 °C warmer than normal today. Is that odd?', choices: [['No. Days like that come along all the time here', true, 'Yes. In winter, 10 °C either way is nothing special.'], ['Yes, it’s a record', false, 'Records are 20 °C or more away.'], ['It proves that the climate’s changed', false, 'One day can’t.'], ['It’s the thermometer', false, 'It’s fine.']] }, practice: ['weatheror', 'towns'], tool: 'normals' },
			{ id: 'why', title: 'Why it’s like this here', about: 'Far from the sea, behind a wall', parts: [
				{ list: ['<b>Far from the sea:</b> so hot summers and cold winters', '<b>Behind the Rockies:</b> so dry', '<b>Open north and south:</b> so quick changes', '<b>High pressure in winter, and few clouds:</b> so lots of Sun. We’re the sunniest province'] },
				{ explore: 'far', start: { sea: 1100 } },
				{ text: 'In the south, the air could dry up about <b>twice the water that falls</b>. That’s why it’s grass, and why sloughs turn salty. Go north and it’s cooler, so less dries up, and there are trees.' },
				{ explore: 'dry', start: { rain: 390, warm: 0 } } ],
				check: { ask: 'La Ronge gets only 120 mm more than Regina. Why’s it forest?', choices: [['It’s cooler, so far less of it dries up', true, 'Yes. It’s rain less evaporation that counts.'], ['The soil’s better', false, 'It’s much worse.'], ['It’s nearer the sea', false, 'It’s about as far as you can get.'], ['Nobody’s farmed it', false, 'Partly. But it was forest long before farming.']] }, practice: ['towns', 'continental'], tool: 'normals' },
			{ id: 'nino', title: 'What Peru’s got to do with it', about: 'El Niño, and this winter', parts: [
				{ text: 'A patch of the Pacific, off Peru, warms up every two to seven years. It’s bigger than Canada. <b>It moves the tropics’ thunderstorms, and that shifts the jet stream</b>, all the way up to us.' },
				{ explore: 'pacific', start: { what: 'nino' } },
				{ text: 'Winter 2026–27 has a very strong one. It was near its peak in December 2026, and forecast to fade by spring. That’s a good bet for a milder winter. <b>It’s not a promise</b>: weak polar vortexes don’t read the memo.' } ],
				check: { ask: 'It’s a strong El Niño winter. What do you tell the ski club?', choices: [['Less snow’s more likely, but not certain', true, 'Yes. It loads the dice.'], ['There’ll be no snow', false, 'There’s always some.'], ['It’ll be the coldest ever', false, 'That’s the wrong way around, for us.'], ['It’s an ocean thing. It doesn’t matter here', false, 'In 2023–24, it was 2 to 6 °C warmer than normal.']] }, practice: ['nino', 'odds'], tool: 'normals' },
			{ id: 'before', title: 'It’s been worse', about: 'Droughts, ice and dunes', parts: [
				{ explore: 'cycles', start: { what: 'drought' } },
				{ text: 'A hundred and forty years of thermometers isn’t long. Tree rings, lake mud and dunes go much further back, and <b>they say that the Prairies can go dry for 20 years</b>, all by themselves.' },
				{ text: 'That isn’t a comfort. It means that a warmer world gets added to a place that’s already good at drought.' } ],
				check: { ask: 'How do we know about droughts in the 1300s?', choices: [['Narrow tree rings, and salty layers in lake mud', true, 'Yes. They agree, across the plains.'], ['Written weather records', false, 'Those start in 1883, in Regina.'], ['We don’t', false, 'We do, from several kinds of clue.'], ['Old photos', false, 'They’re about 500 years short.']] }, practice: ['past', 'sayings'], tool: 'normals' },
			{ id: 'shift', title: 'A small shift, big tails', about: 'Weather in a warmer climate', parts: [
				{ text: 'Why it’s warming, and what’s expected here, is in the <a href="/guides/environmental-science/">Environmental Science Guide</a>. Here’s the weather side of it.' },
				{ explore: 'shift', start: { warm: 2 } },
				{ list: ['<b>Heat waves:</b> more and hotter. Very sure', '<b>Cold snaps:</b> fewer, and not gone. Very sure', '<b>Downpours:</b> heavier, since warm air can have 7% more water for each °C. Fairly sure', '<b>Drought here:</b> likely worse in summer, as more dries up. Fairly sure', '<b>Hail:</b> perhaps fewer stones, and bigger. Not sure', '<b>Tornadoes:</b> nobody knows yet. One year of 40 can’t say'] },
				{ text: 'Can you blame one event on it? <b>Sort of.</b> People run the world twice in a computer, with warming and without, and count. In June 2021, BC’s heat would’ve been next to impossible without it.' } ],
				check: { ask: 'Saskatchewan had 40 tornadoes in 2026, and 1 in 2023. What does that prove about climate?', choices: [['Nothing much, by itself', true, 'Yes. It jumps about that much anyway. You’d want decades.'], ['Warming makes tornadoes', false, 'It might, but not from this.'], ['Warming’s stopped them', false, 'You could say that in 2023, and be just as wrong.'], ['The count’s wrong', false, 'They’re careful. We also find more now than we used to.']] }, practice: ['sure', 'odds', 'weatheror'], tool: 'chance' },
			{ id: 'again', title: 'The 100-year storm', about: 'It can come twice in a week', parts: [
				{ explore: 'again', start: { years: '100', live: 25 } },
				{ text: 'It’s a poor name. It means <b>1% every year</b>. Culverts, dams, tailings ponds and bridges are all sized this way, so someone picked a number, and accepted a risk.' },
				{ text: 'And those odds come from old records, some of them short. For anything that has to last 50 years, ask what they’ll be then. The Environmental Science and Hydrogeology Guides use these too.' } ],
				check: { ask: 'You had a 100-year flood last year. What’s the chance this year?', choices: [['1%', true, 'Yes. It has no memory.'], ['0%, for 99 years', false, 'That’s the usual mistake.'], ['50%', false, 'It’s either yes or no, but not evenly.'], ['2%', false, 'Last year’s doesn’t add to it.']] }, practice: ['return', 'odds'], tool: 'chance' },
		] },
		{ title: 'Putting it to work', lessons: [
			{ id: 'garden', title: 'Gardens and crops', about: 'Frost, heat and rain', parts: [
				{ text: 'Regina’s last spring frost is usually in <b>late May</b>, and the first fall one’s in <b>mid-September</b>. But that’s the middle: half the years are worse. So the old rule, to wait for the first weekend of June with tomatoes, isn’t silly.' },
				{ explore: 'farm', start: { high: 26, low: 12 } },
				{ text: '<b>Your yard isn’t the airport.</b> A south wall, a low spot, or being in town can change it by 3 to 5 °C. Put up a thermometer, and learn yours.' } ],
				check: { ask: 'The airport’s forecast low is 3 °C. Your garden’s in a hollow, outside town. Cover it?', choices: [['Yes. You could easily be 3 to 5 °C colder', true, 'Yes. It’s low, it’s out of town, and grass is colder than the box.'], ['No, 3’s above zero', false, 'That’s at the airport, at head height.'], ['Only if it’s windy', false, 'Wind helps you. It’s calm nights that bite.'], ['Only if it’s cloudy', false, 'Cloud helps you too.']] }, practice: ['degree', 'frost'], tool: 'degrees' },
			{ id: 'field', title: 'Weather and fieldwork', about: 'For camps, rigs and core shacks', parts: [
				{ list: ['<b>Morning:</b> check the forecast, the alerts and the radar. Write down a turnaround time', '<b>Pick who watches the sky.</b> If it’s everyone’s job, it’s nobody’s', '<b>Helicopters:</b> they can’t fly in fog, icing, or low cloud. Always have food and shelter for an extra night, and more in winter', '<b>Drills and masts:</b> know your wind and lightning limits before you need them', '<b>Ice:</b> a cold week isn’t enough. Snow on top keeps it thin. Drill test holes, and follow your site’s ice plan', '<b>Heat:</b> in a hot week, start at 5 a.m.', '<b>Core and samples:</b> below about −10 °C, wet core splits and labels fall off'] },
				{ explore: 'safe', start: { what: 'lightning' } },
				{ text: 'The best habit there is: <b>decide ahead of time what’ll make you quit</b>. When you’re tired and nearly done, you’ll talk yourself into one more line.' } ],
				check: { ask: 'It’s 2 p.m., 10 km from the truck. The clouds have got taller than they’re wide. What do you do?', choices: [['Head back now', true, 'Yes. You’ve two hours’ walk, and that’s about what you’ve got.'], ['Finish the line first', false, 'That’s how people end up on a ridge at 4 p.m.'], ['Shelter under the tallest tree', false, 'It’s the worst place to be.'], ['Wait for thunder', false, 'By then it can reach you.']] }, practice: ['act', 'source'], tool: 'safe' },
			{ id: 'records', title: 'The extremes', about: 'Most of the good ones are ours', parts: [
				{ explore: 'records', start: { what: 'r1' } },
				{ text: 'You can add to the record. <b>CoCoRaHS</b> is a club of people who measure rain and snow in their yards, with a proper gauge, and send it in. Forecasters use it, since the rain at the airport often isn’t the rain at your place.' } ],
				check: { ask: 'Why was Midale so hot in 1937?', choices: [['Desert air, on top of bare, dried-out soil', true, 'Yes. With no water to dry up, all of the heat went into the air.'], ['It’s closest to the equator', false, 'By a hair. Texas isn’t always hotter.'], ['A faulty thermometer', false, 'Yellow Grass, down the road, read the same.'], ['A chinook', false, 'That’s for winter.']] }, practice: ['record', 'myth'], tool: 'terms' },
			{ id: 'keep', title: 'Keep a weather book', about: 'Five minutes a day', parts: [
				{ text: 'Every morning for a month, write down: <b>the sky, the wind, the pressure and which way it’s going, and your own forecast for tomorrow</b>. The next day, mark it.' },
				{ list: ['<b>First, beat “same as today”.</b> It’s right about 6 days in 10', '<b>Then beat “the usual for the date”</b>', '<b>Then see how close you get to Environment Canada.</b> For tomorrow, you won’t beat them. For the next two hours, you might'] },
				{ text: 'Your forecasts could go in your Journal. After a season, you’ll know your own patch of sky better than any app does.' } ],
				check: { ask: 'What’s the first thing that a new forecaster should try to beat?', choices: [['“Tomorrow’s the same as today”', true, 'Yes. If you can’t beat that, you’re not adding anything.'], ['Environment Canada', false, 'Give it a few years.'], ['The almanac', false, 'It’s too easy.'], ['A coin', false, '“Same as today” already beats a coin.']] }, practice: ['brier', 'ownsky'], tool: 'score' },
		] },
	];
	const LIST = PARTS.flatMap(({ lessons }) => lessons);
	return { PARTS, LIST, find: id => LIST.find(lesson => lesson.id === id) };
})();
