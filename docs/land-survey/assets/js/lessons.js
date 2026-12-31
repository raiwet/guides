// The lessons, in order. Nothing here touches the page.
//   id, title, about     about is the line under its name in the list
//   parts                what's in it, top to bottom: { text }, { heading }, { list } or
//                        { explore, start }: something to play with, from explorers.js
//   check                a question at the end: ask, and choices as [text, isRight, why]
//   practice, tool       the kinds of problem, and the tool, that go with it
const Lessons = (function () {
	const PARTS = [
		{ title: 'Overview', lessons: [
			{ id: 'what', title: 'The Dominion Land Survey', about: 'One grid over most of the Prairies', parts: [
				{ text: 'Between 1871 and 1930, Canada’s government divided the Prairies into squares about a mile across. That’s the <b>Dominion Land Survey</b>, or <b>DLS</b>. It covers about 800,000 km², one of the largest areas on earth laid out as one system.' },
				{ text: 'It was made so land could be given or sold to settlers by people who’d never seen it. It’s still how land is described here: on titles, drilling licences, mineral claims and farms.' },
				{ explore: 'nest', start: { step: 1 } },
				{ text: 'This guide covers how to read it, why it isn’t a perfect grid, how it was made and who paid for that, and when to use something else.' },
			], check: { ask: 'What was the survey mainly for?', choices: [['Dividing land so it could be given or sold', true, 'Each quarter could be described in one line.'], ['Finding minerals', false, 'Surveyors noted soil and timber, but that wasn’t the point.'], ['Setting the border with the U.S.', false, 'That was a separate survey, along the 49th parallel.']] }, practice: ['basics'], tool: 'location' },
			{ id: 'names', title: 'DLS, LSD and other abbreviations', about: 'The system, and one small piece of it', parts: [
				{ text: 'These two get mixed up all the time, since they share their letters.' },
				{ list: ['<b>DLS</b> is the <b>Dominion Land Survey</b>: the whole system.', '<b>LSD</b> is a <b>legal subdivision</b>: one square in it, about 400 m across.'] },
				{ text: 'So “what’s the LSD?” asks which small square. People also say “the LSD” for the whole line, such as 04-12-017-20W2, though only the 04 is really the LSD.' },
				{ explore: 'set_names', start: { which: 'LSD' } },
			], check: { ask: 'In 04-12-017-20W2, what’s the LSD?', choices: [['04', true, 'It’s one of 16 in the section.'], ['The whole thing', false, 'People do say that, but it’s a land location.'], ['20', false, 'That’s the range.']] }, practice: ['basics'], tool: 'terms' },
			{ id: 'nest', title: 'How the pieces nest', about: 'Meridian, range, township, section, quarter, LSD', parts: [
				{ explore: 'nest', start: { step: 2 } },
				{ list: ['A <b>township</b> is about 6 miles across. It’s found by its row north and its <b>range</b> west of a <b>meridian</b>.', 'It has <b>36 sections</b>, each a mile across: 640 acres.', 'A section has <b>4 quarters</b>, each 160 acres.', 'A quarter has <b>4 LSDs</b>, each 40 acres. That’s 16 in a section.'] },
				{ text: 'Every step cuts the last one evenly. So with five numbers, you can point to any 400 m square between Winnipeg and the Rockies.' },
			], check: { ask: 'How many quarters are in a township?', choices: [['144', true, '36 sections, with 4 in each.'], ['36', false, 'That’s sections.'], ['576', false, 'That’s LSDs.']] }, practice: ['basics', 'areas'], tool: 'location' },
			{ id: 'reading', title: 'Reading a land location', about: 'Small to big, from left to right', parts: [
				{ explore: 'code', start: { part: '0' } },
				{ text: '<b>04-12-017-20W2</b> is LSD 4, section 12, township 17, range 20, west of the Second Meridian. It goes from <b>small to big</b>, like a mailing address.' },
				{ text: 'To find it on a map, go <b>backward</b>. Start at the meridian, count 20 ranges west and 17 townships north. Then find the section, then the LSD.' },
				{ text: 'Never leave out the meridian. Township 17, range 20 is near Regina west of the Second, west of Swift Current if it’s west of the Third, and in Alberta west of the Fourth.' },
			], check: { ask: 'To find 09-22-045-05W3 on a map, what do you look for first?', choices: [['The Third Meridian', true, 'Then range 5, township 45, section 22 and LSD 9.'], ['LSD 9', false, 'There’s one in every section.'], ['Section 22', false, 'There’s one in every township.']] }, practice: ['reading'], tool: 'location' },
			{ id: 'uses', title: 'Where it’s used today', about: 'Wells, claims, titles, reports and roads', parts: [
				{ explore: 'set_uses', start: { which: 'Assessment reports' } },
				{ text: 'You’ll meet it in nearly any work in southern Saskatchewan. In the north, you’ll see it on mineral claims and government maps, though most fieldwork there uses UTM.' },
				{ text: 'To turn a land location into coordinates, or back, use the <a href="/coordinate-converter/">Coordinate Converter</a>. It also does lists.' },
			], check: { ask: 'An old report gives a drill hole only as LSD 6-14-39-5 W3. How well do you know where it is?', choices: [['Within a square about 400 m across', true, 'It could be up to 280 m from the middle, at a corner.'], ['To about a metre', false, 'An LSD is a square, not a point.'], ['Not at all', false, 'It’s good enough to know which field to look in.']] }, practice: ['reading'], tool: 'location' },
		] },

		{ title: 'The pieces', lessons: [
			{ id: 'meridians', title: 'Initial meridians', about: 'W1 to W6, four degrees apart', parts: [
				{ text: 'Ranges have to be counted from somewhere. The survey uses north-south lines called <b>initial meridians</b>.' },
				{ explore: 'meridian', start: { id: '2' } },
				{ text: 'The first is just west of Winnipeg. The Second is at 102° west, and the rest follow every 4°. Saskatchewan uses three: a strip in the southeast is west of the <b>First</b>, and the rest is west of the <b>Second</b> or <b>Third</b>.' },
				{ text: 'The southeast strip surprises people. Moosomin and Carnduff are west of the First, with ranges in the 30s.' },
			], check: { ask: 'A well near Moosomin is in range 31. West of which meridian?', choices: [['The First', true, 'The Second is about 25 km farther west.'], ['The Second', false, 'Moosomin is east of it.'], ['The Third', false, 'That’s in the middle of the province.']] }, practice: ['meridians'], tool: 'location' },
			{ id: 'townships', title: 'Townships and ranges', about: 'Rows north, columns west', parts: [
				{ explore: 'row', start: { township: 17 } },
				{ text: '“Township” has two meanings. It’s a <b>row</b> counted north from the U.S. border, 1 to 126. It’s also the <b>square</b> where a row and a range cross.' },
				{ text: '<b>Ranges</b> are columns, counted west from a meridian. They start again at 1 at the next one. There’s room for about 30 between meridians at the border, but only 23 at the 60th parallel.' },
				{ list: ['Estevan is near township 2.', 'Regina is at 17.', 'Saskatoon is at 36 and 37.', 'Prince Albert is at 48.', 'La Ronge is near 70.'] },
			], check: { ask: 'A location is in township 65. Is it in the south or the north of Saskatchewan?', choices: [['North, past the farmland', true, 'It’s about 620 km from the border.'], ['South', false, 'Regina is at 17.'], ['You can’t tell', false, 'Townships always count from the U.S. border.']] }, practice: ['townships'], tool: 'location' },
			{ id: 'sections', title: 'Sections', about: '36 in a township, numbered back and forth', parts: [
				{ explore: 'square', start: { section: 12 } },
				{ text: 'Section 1 is in the <b>southeast</b> corner. The numbers go west to 6, then up one and back east to 12, and so on, like a plough. Section 36 is in the northeast.' },
				{ text: 'This way, each number is always beside the one before it. To remember it: <b>1 is in the southeast, 6 is in the southwest, 31 is in the northwest, and 36 is in the northeast</b>.' },
				{ text: 'A section is a square mile: 640 acres, or about 259 hectares.' },
			], check: { ask: 'Which section is just north of section 1?', choices: [['12', true, 'The second row goes back east, and ends above 1.'], ['7', false, 'That’s above section 6.'], ['2', false, 'That’s just west of it.']] }, practice: ['sections'], tool: 'location' },
			{ id: 'quarters', title: 'Quarter sections', about: '160 acres, named by corner', parts: [
				{ explore: 'quarters', start: { quarter: 'NW' } },
				{ text: 'A quarter is half a mile a side: 160 acres, or about 65 hectares. It’s the unit that homesteads came in, and still the usual farm parcel.' },
				{ text: 'Two together are a <b>half section</b>. <b>N½ 12</b> is both northern quarters of section 12. Four quarters aren’t always equal, though. Sloughs, rivers and leftover widths make some smaller, and the title gives the real area.' },
			], check: { ask: 'A farmer has the N½ of section 14 and the SE of 23. About how many acres is that?', choices: [['480', true, 'Three quarters, at 160 each.'], ['320', false, 'That’s only the half section.'], ['640', false, 'That’s four quarters.']] }, practice: ['areas'], tool: 'units' },
			{ id: 'lsds', title: 'Legal subdivisions', about: '16 in a section, about 400 m a side', parts: [
				{ explore: 'piece', start: { lsd: 4 } },
				{ text: 'LSDs are numbered just like sections: from the southeast corner, back and forth, 1 to 16. Each is 40 acres, or about 16 hectares.' },
				{ list: ['<b>SE:</b> 1, 2, 7 and 8', '<b>SW:</b> 3, 4, 5 and 6', '<b>NE:</b> 9, 10, 15 and 16', '<b>NW:</b> 11, 12, 13 and 14'] },
				{ text: 'Surveyors rarely marked LSD corners on the ground. They’re worked out by dividing the quarter, unless someone has needed one marked.' },
			], check: { ask: 'Which LSD is in the northeast corner of a section?', choices: [['16', true, 'The last one.'], ['1', false, 'That’s the southeast corner.'], ['13', false, 'That’s the northwest corner.']] }, practice: ['lsds'], tool: 'location' },
			{ id: 'smaller', title: 'Pieces smaller than an LSD', about: 'Quarters of an LSD, and distances from a corner', parts: [
				{ text: 'Some work needs a smaller target. An LSD can be split in four again: the <b>NE of LSD 4</b> is about 200 m a side, or 10 acres. Some companies and older reports letter them A to D, starting from the southeast.' },
				{ text: 'For an exact spot, licences give <b>distances from the section’s edges</b>, such as “210 m north and 195 m east of the southwest corner of section 12”. A surveyor measures that from the posts.' },
				{ text: 'Letters aren’t the same everywhere. If a report has them, look for its own key.' },
			], check: { ask: 'Which gives the most exact spot?', choices: [['200 m north and 150 m east of a section corner', true, 'It’s a point, if the corner can be found.'], ['The NE of LSD 4', false, 'That’s still a 200 m square.'], ['LSD 4', false, 'That’s a 400 m square.']] }, practice: ['lsds'], tool: 'units' },
			{ id: 'allowances', title: 'Road allowances', about: 'Strips of public land between the sections', parts: [
				{ text: 'Unlike the American survey, this one left <b>extra land for roads</b>, outside the sections. In most of Saskatchewan, each strip is one chain wide: 66 feet, or 20 m.' },
				{ explore: 'roads', start: { system: '3' } },
				{ list: ['<b>North-south:</b> every mile.', '<b>East-west:</b> every two miles, on the north side of sections 7 to 12, 19 to 24, and 31 to 36.', '<b>Blind lines</b> are the east-west section lines without one.'] },
				{ text: 'A road allowance is <b>public land</b> even if no road was ever built. Many are ploughed, fenced or under water. The rural municipality looks after them, so ask there before using or closing one.' },
			], check: { ask: 'Is there a road allowance between sections 6 and 7?', choices: [['No, that’s a blind line', true, 'The first one going north is after sections 7 to 12.'], ['Yes, there’s one around every section', false, 'Only in the first system.'], ['Only if there’s a road', false, 'It’s the other way: a road goes where there’s an allowance.']] }, practice: ['allowances'], tool: 'roads' },
			{ id: 'writing', title: 'Ways to write it', about: 'Dashes, zeros and letters', parts: [
				{ explore: 'set_writing', start: { which: '12-17-20 W2' } },
				{ text: 'The order is nearly always small to big. What changes is how much is spelled out. <b>Letters</b> in front mean a quarter. <b>A number</b> in front could be an LSD or a section, so count them: four numbers start with an LSD, and three start with a section.' },
				{ text: 'In a spreadsheet, keep the parts in <b>separate columns</b>, or as text. Otherwise 04-12-017 can turn into a date.' },
			], check: { ask: 'What’s 14-30-8 W2?', choices: [['Section 14, township 30, range 8', true, 'Three numbers, so there’s no LSD.'], ['LSD 14, section 30, township 8', false, 'Then the range would be missing.'], ['Township 14, range 30', false, 'The section comes first.']] }, practice: ['reading'], tool: 'location' },
			{ id: 'finding', title: 'Finding a location in the field', about: 'From a map to the fence line', parts: [
				{ list: ['<b>Find the township</b> on a map. Topographic maps print its number and range in red or grey, often along the edges.', '<b>Find the section.</b> Its number is usually in the middle.', '<b>Count the roads.</b> North-south grid roads are a mile apart, and east-west ones are two.', '<b>Find the corner.</b> Fences usually meet near it. Look for a post on the west and south sides of the roads.', '<b>Pace or measure</b> from there. An LSD is 402 m a side.'] },
				{ explore: 'corner', start: { side: 'ns' } },
				{ text: 'A fence is a clue, not a boundary. Many were built where it was easy to dig, and not on the line. And it’s someone’s land: ask first.' },
			], check: { ask: 'You’re driving north on a grid road and pass an east-west one. When should you meet the next?', choices: [['In about two miles', true, 'If they were all built. Many weren’t.'], ['In about one mile', false, 'That’s for north-south roads.'], ['In about six miles', false, 'That’s a whole township.']] }, practice: ['allowances', 'sections'], tool: 'roads' },
		] },

		{ title: 'Wells, claims and titles', lessons: [
			{ id: 'uwi', title: 'The unique well identifier', about: 'What a well’s 16 characters add', parts: [
				{ text: 'Every oil and gas well gets a <b>UWI</b>. It’s a land location with a few characters on each end.' },
				{ explore: 'well', start: { part: '2' } },
				{ text: 'The most important thing to know: the location is where the <b>bottom</b> of the hole is, not where the rig was. For a vertical well, they’re the same. A horizontal Bakken well can start in one section and end in the next.' },
				{ text: 'So don’t use a UWI to drive to a well. Look for its <b>surface location</b>. The <a href="/guides/well-site/">Well-Site Guide</a> has more on using them.' },
			], check: { ask: 'A horizontal well’s UWI says LSD 13, but its lease is in LSD 4. Is that a mistake?', choices: [['No. It was drilled from 4 to 13', true, 'About a mile, from south to north.'], ['Yes. They have to match', false, 'Only for a vertical well.'], ['Yes. There are two wells', false, 'Each would have its own UWI.']] }, practice: ['wells'], tool: 'location' },
			{ id: 'uwicodes', title: 'Location exceptions and events', about: 'Telling apart wells in the same LSD', parts: [
				{ text: 'More than one well can end in an LSD, and one well can have more than one leg. The extra characters keep them apart.' },
				{ list: ['<b>100/</b>…<b>/00</b> is the first well there, and its first hole.', '<b>102/</b> is the second well. 01 is never used.', '<b>/02</b> at the end is a later event in the same well: a second leg, or another zone.', '<b>Letters,</b> such as 1A0, can say which part of the LSD it’s in. Manitoba does this.'] },
				{ text: 'It gets messy when a well’s bottom turns out to be somewhere else, since its name then has to change. So Saskatchewan was the first to add a second kind of number, the <b>CWI</b>, such as SK0004217. It says nothing about where the well is, so it never changes.' },
			], check: { ask: 'What’s 103/08-15-010-12W2/00?', choices: [['The third well in that LSD', true, '00, then 02, then 03.'], ['The first well’s third leg', false, 'That would be at the end.'], ['A well in BC', false, 'It would start with 2.']] }, practice: ['wells'], tool: 'location' },
			{ id: 'spacing', title: 'Drainage units', about: 'How much land goes with one well', parts: [
				{ text: 'Rules say how much land a well is meant to drain, so that neighbours aren’t drained by each other. In Saskatchewan, it has usually been <b>one LSD for an oil well</b> and <b>one section for a gas well</b>.' },
				{ text: 'That’s why old oil fields look like dots 400 m apart on a map: one near the middle of each LSD. Closer wells need approval, and horizontal ones have rules of their own.' },
				{ text: 'Leases follow the grid too. Rights are sold by the quarter, section or larger block, and often only for certain depths.' },
			], check: { ask: 'On a map, oil wells are in neat rows 400 m apart. Why?', choices: [['One for each LSD', true, 'It was the usual spacing.'], ['Roads are 400 m apart', false, 'They’re a mile apart or more.'], ['The oil is in rows', false, 'The rules are, and not the oil.']] }, practice: ['wells'], tool: 'units' },
			{ id: 'claims', title: 'Mineral claims in Saskatchewan', about: 'MARS, and LSDs that were never surveyed', parts: [
				{ text: 'Until December 2012, people staked claims in the north by walking lines and setting posts. Now it’s done online, in the <b>Mineral Administration Registry Saskatchewan</b> (MARS).' },
				{ list: ['<b>In surveyed land,</b> a claim is made of mineral parcels that match the titles.', '<b>In unsurveyed land,</b> it’s made of <b>LSDs drawn by computer</b>, carrying the grid on north.'] },
				{ text: 'So a northern claim has edges on LSD lines, though nobody has ever put a post there. Older claims with their own shapes carried on as they were.' },
				{ text: 'For what a claim costs and what work it needs, see the <a href="/guides/reporting/">Reporting Guide</a>.' },
			], check: { ask: 'A new claim near Wollaston Lake is made of LSDs. Has that land been surveyed?', choices: [['Probably not. The LSDs were worked out by computer', true, 'Most of the north is like this.'], ['Yes, or it couldn’t have LSDs', false, 'It has theoretical ones.'], ['Yes, by the claim’s owner', false, 'Nobody has to survey a claim to hold it.']] }, practice: ['claims'], tool: 'location' },
			{ id: 'titles', title: 'Titles, parcels and plans', about: 'What happens when a quarter is cut up', parts: [
				{ text: 'Once a piece is cut from a quarter, the land location isn’t enough. A surveyor draws a <b>plan</b>, it’s registered, and the new piece is named from that.' },
				{ list: ['<b>In a town:</b> Lot 5, Block 12, Plan 77R01234.', '<b>An acreage:</b> Parcel A, on a numbered plan.', '<b>What’s left:</b> the quarter, with an extension number.'] },
				{ text: 'Every parcel also has a <b>parcel number</b> in the land titles system, run by ISC. Since 2001, titles have been electronic.' },
				{ text: '<b>Surface and minerals</b> have separate titles. The person farming a quarter often has no rights to what’s under it, which matters if you’re asking to drill.' },
			], check: { ask: 'What’s the surest way to find out who has the minerals under a quarter?', choices: [['Search its mineral title', true, 'ISC keeps surface and mineral titles apart.'], ['Ask who farms it', false, 'They may own only the surface.'], ['Look at the fence', false, 'That says nothing about minerals.']] }, practice: ['claims'], tool: 'systems' },
			{ id: 'ruralroads', title: 'Rural road numbers', about: 'What Range Road 3054 means', parts: [
				{ text: 'In Saskatchewan and Alberta, rural road signs have the grid built in.' },
				{ list: ['<b>Range roads</b> run north and south. <b>Range Road 3054</b> is west of the <b>3</b>rd Meridian, in range <b>05</b>, <b>4</b> miles west of that range’s east side. It’s Lorne Avenue in Saskatoon.', '<b>Township roads</b> run east and west. <b>Township Road 372</b> is in township <b>37</b>, <b>2</b> miles north of its south side.'] },
				{ text: 'Alberta leaves out the meridian: <b>Range Road 261</b> is in range 26, one mile in. Manitoba’s roads are numbered in miles instead, such as Road 32 North.' },
				{ text: 'With one of each, you can work out the township and section you’re in from the driver’s seat.' },
			], check: { ask: 'Which is farther west: Range Road 2194 or 2201?', choices: [['2201', true, 'It’s in range 20. 2194 is in range 19.'], ['2194', false, 'The 4 is only miles within range 19.'], ['They’re the same', false, 'They’re three miles apart.']] }, practice: ['roadnumbers'], tool: 'roads' },
		] },

		{ title: 'Why it isn’t a perfect grid', lessons: [
			{ id: 'convergence', title: 'Convergence of meridians', about: 'Squares don’t fit on a ball', parts: [
				{ text: 'Range lines run to true north, so they all aim at the North Pole. They get closer together the whole way.' },
				{ explore: 'lean', start: { lat: 49 } },
				{ text: 'Between two meridians, it’s 293 km at the U.S. border and only 223 km at the 60th parallel. Over a single township, the north side is about 17 m shorter than the south, near the border.' },
				{ text: 'That sounds like little. But it adds up with every township north, so something has to give.' },
			], check: { ask: 'Why can’t every section be a true square?', choices: [['Lines that all go north get closer together', true, 'So a section’s north side is slightly shorter.'], ['The land is hilly', false, 'Distances were measured level, so hills don’t matter.'], ['The chains were too long', false, 'Even with perfect ones, it couldn’t work.']] }, practice: ['grid'], tool: 'jog' },
			{ id: 'baselines', title: 'Base lines', about: 'Where the measuring starts again', parts: [
				{ text: 'To keep townships close to the right size, surveyors ran careful east-west lines every <b>four townships</b>, about 39 km. These are <b>base lines</b>. The first is the 49th parallel, then between townships 4 and 5, 8 and 9, and so on.' },
				{ explore: 'lines', start: { line: 'base' } },
				{ text: 'Along each one, they measured townships at full width: 486 chains, or 9.78 km. Then they ran range lines from it, <b>two townships north and two south</b>.' },
				{ text: 'A base line looks straight on the ground, but it follows a circle of latitude. It was run as a row of short straight pieces, each turned slightly.' },
			], check: { ask: 'Which townships were measured from the base line between 16 and 17?', choices: [['15, 16, 17 and 18', true, 'Two on each side.'], ['17, 18, 19 and 20', false, 'Two are north of it and two are south.'], ['Only 16 and 17', false, 'It’s two on each side.']] }, practice: ['grid'], tool: 'jog' },
			{ id: 'correction', title: 'Correction lines', about: 'Why grid roads jog', parts: [
				{ text: 'Halfway between base lines, two sets of range lines meet. The ones from the south have closed in. The ones from the north have spread out. They <b>don’t line up</b>, and that’s a correction line.' },
				{ explore: 'jog', start: { range: 5, township: 34 } },
				{ list: ['They’re between townships <b>2 and 3, 6 and 7, 10 and 11</b>, and every four after.', 'The jog is <b>nothing at a meridian</b>, and grows with each range west: about 75 m each, in the middle of Saskatchewan.', 'By range 25, it can be over a mile.'] },
				{ text: 'So when a straight grid road suddenly turns and turns again, look at the township number. If it isn’t one of these lines, the jog is for something else, such as a slough.' },
			], check: { ask: 'Where would the largest jogs be?', choices: [['Just east of the next meridian', true, 'It’s the farthest from where ranges are counted from.'], ['Right at a meridian', false, 'There’s none there.'], ['At a base line', false, 'The grid lines up there.']] }, practice: ['convergence', 'grid'], tool: 'jog' },
			{ id: 'fractions', title: 'Fractional ranges and sections', about: 'What’s left at the edge', parts: [
				{ text: 'The distance between meridians isn’t a whole number of ranges. So the <b>last range</b> before each one is cut off. It keeps its number, and its sections are numbered as if it were whole, but the western ones are missing.' },
				{ text: 'It gets narrower to the north, and then disappears. That’s why range 30 west of the Second exists near Estevan’s latitude but not near Prince Albert’s.' },
				{ explore: 'lean', start: { lat: 53 } },
				{ text: 'Lakes, rivers, reserves and borders cut sections too. The township plan gives the area of each piece. “160 acres” is only a safe guess in open country.' },
			], check: { ask: 'Why does a report’s “section 6, range 30, W2” not exist at some latitudes?', choices: [['The last range is cut off by the Third Meridian', true, 'Section 6 is on its west side, so it goes first.'], ['Section 6 is always a lake', false, 'It’s about width.'], ['Range 30 is in Manitoba', false, 'West of the First, there is one there. But this is west of the Second.']] }, practice: ['grid'], tool: 'location' },
			{ id: 'leftovers', title: 'Surplus and deficiency', about: 'Which quarters get the leftovers', parts: [
				{ text: 'When a surveyor reached the end of a township, the distance never came out exactly. The rules say who gets the difference.' },
				{ list: ['<b>East to west,</b> it’s shared equally among the quarters along the line.', '<b>North to south,</b> it mostly goes into the quarters beside the correction line.'] },
				{ text: 'So quarters against a correction line are the ones most likely to be a few acres over or under. Older systems put it elsewhere, so check which one applies.' },
				{ text: 'Those are Saskatchewan’s rules today. What an old plan did is on the plan.' },
			], check: { ask: 'A quarter beside a correction line is 156 acres. Is that a mistake?', choices: [['Probably not. Leftovers were put there', true, 'Its plan and title should say 156.'], ['Yes. Quarters are 160', false, 'That’s only the target.'], ['Yes. The farmer moved the fence', false, 'A title’s area comes from the plan.']] }, practice: ['errors'], tool: 'units' },
			{ id: 'errors', title: 'Survey errors', about: 'Why the lines aren’t quite where they were meant to be', parts: [
				{ explore: 'set_wobbles', start: { which: 'Longitude' } },
				{ text: 'East to west was the hard part. Latitude can be read from the height of the Pole Star. Longitude needs the exact <b>time</b>.' },
				{ explore: 'wrongtime', start: { seconds: 1 } },
				{ text: 'Part of the difference isn’t an error at all. A plumb line is pulled slightly aside by dense rock and hills, so “straight up” by the stars isn’t quite what GPS uses.' },
			], check: { ask: 'Why was longitude harder than latitude?', choices: [['It needs the exact time', true, 'The sky turns 1° in four minutes.'], ['It’s farther', false, 'It’s about how it’s measured.'], ['There were no stars in the west', false, 'They used the same ones.']] }, practice: ['errors'], tool: 'units' },
			{ id: 'evidence', title: 'Why the original post wins', about: 'The ground outranks the numbers', parts: [
				{ text: 'If an original post is 8 m from where the plan says, <b>the post is the corner</b>. People bought land, built fences and laid roads by what was on the ground. Moving it later would take land from somebody.' },
				{ text: 'If a post is lost, a surveyor looks for what’s left: a stain, a rust hole, a pit, an old fence, a neighbour’s memory. Only if there’s nothing do they work it out from the nearest corners on each side.' },
				{ text: 'This is why a phone can’t settle a boundary. It can tell you where <i>it</i> is, to a few metres. It can’t tell you where the post was.' },
			], check: { ask: 'Two neighbours disagree about a line. What decides it?', choices: [['The original monuments, as found by a land surveyor', true, 'That’s the law’s order of evidence.'], ['Whoever has the better GPS', false, 'It only measures.'], ['The middle of the two claims', false, 'They could agree to that, but it isn’t the line.']] }, practice: ['errors'], tool: 'terms' },
			{ id: 'theory', title: 'Theoretical townships', about: 'The grid where nobody surveyed', parts: [
				{ text: 'In the north, surveyors ran some base lines and meridians through the bush, and little else. The rest of the grid is <b>theoretical</b>: worked out by computer to fit those lines.' },
				{ list: ['It has townships, sections and LSDs, but <b>no posts</b>.', 'It has <b>no road allowances</b>. Their width is included in the quarters.', 'It can be <b>changed</b> slightly when better data comes in.'] },
				{ text: 'The province’s grid data says which kind each square is: “Surveyed” or “Theoretic”. Check, before trusting an LSD’s edge in the north.' },
			], check: { ask: 'Can you go and find the corner post of an LSD near Cree Lake?', choices: [['No. There isn’t one', true, 'That land was never subdivided on the ground.'], ['Yes, with a metal detector', false, 'Nothing was put there.'], ['Yes, if you have the plan', false, 'There’s no plan of it either.']] }, practice: ['errors'], tool: 'location' },
		] },

		{ title: 'How it was made', lessons: [
			{ id: 'before', title: 'The land before the survey', about: 'It wasn’t empty', parts: [
				{ text: 'People have lived on the Prairies for at least 11,000 years. When surveyors came, it was the home of the Cree, Saulteaux, Nakoda, Dakota, Lakota, Dene and Blackfoot nations, and of the Métis. They had territories, trails, and rules about who used what and when.' },
				{ text: 'In 1670, an English king gave the <b>Hudson’s Bay Company</b> all the land that drains to Hudson Bay, though it wasn’t his. In 1869 and 1870, the Company sold its claim to Canada for £300,000 and some land. Nobody asked the people living there.' },
				{ text: 'Surveyors’ notebooks show who was there: trails, gardens, houses, winter camps. The grid they drew left most of that out.' },
				{ text: 'The <a href="/guides/indigenous-history/">Indigenous History Guide</a> tells this in its own right.' },
			], check: { ask: 'What did Canada buy from the Hudson’s Bay Company in 1870?', choices: [['The Company’s claim to Rupert’s Land', true, 'The nations living there hadn’t given it up.'], ['Land that nobody lived on', false, 'Tens of thousands of people did.'], ['Only the forts', false, 'The Company kept land around those.']] }, practice: ['people'], tool: 'terms' },
			{ id: 'plan', title: 'The first plan, 1869 to 1871', about: 'From 800 acres to 640', parts: [
				{ explore: 'tale_making', start: { which: 'Dennis plans squares' } },
				{ text: 'In 1869, Colonel <b>John Stoughton Dennis</b> planned a grid for land that Canada was about to take over. His townships were eight miles square, with 64 sections of 800 acres.' },
				{ text: 'By 1871, it was changed to 36 sections of 640 acres. That matched the American survey, which many settlers knew, and it made more homesteads.' },
				{ text: 'What stayed was Dennis’s own idea: <b>extra land for roads</b>, outside the sections. The Americans never did that.' },
			], check: { ask: 'What part of Dennis’s plan was kept?', choices: [['Road allowances', true, 'They’re still what sets it apart from the American one.'], ['800-acre sections', false, 'Those were cut to 640.'], ['64 sections in a township', false, 'It became 36.']] }, practice: ['history', 'order'], tool: 'terms' },
			{ id: 'redriver', title: 'The survey and the Red River Resistance', about: 'October 11, 1869', parts: [
				{ text: 'About 12,000 people lived at Red River in 1869, most of them Métis. Their farms were <b>river lots</b>. Many had no paper title, only custom.' },
				{ text: 'Canada sent surveyors before the land was even transferred. On October 11, a crew ran its line across the hay land of <b>André Nault</b>. He sent for his cousin, <b>Louis Riel</b>. Riel and others stood on the chain, and the crew packed up.' },
				{ text: 'Dennis had been told to respect the lots, and said he would. But nobody had told the people there what was planned. It was the first act of the Red River Resistance, which led to Manitoba in 1870.' },
				{ explore: 'river', start: { kind: 'lots' } },
			], check: { ask: 'What was wrong with the survey, to the Métis?', choices: [['It was done without asking, by a country that didn’t have the land yet', true, 'And it ran squares over their lots.'], ['It was too slow', false, 'They wanted it stopped.'], ['It used feet instead of metres', false, 'Everyone used feet then.']] }, practice: ['history'], tool: 'cases' },
			{ id: 'systems', title: 'Systems of survey', about: 'First, second and third', parts: [
				{ text: 'The rules changed as the work went on. Each set is called a <b>system of survey</b>.' },
				{ explore: 'set_systems', start: { which: 'Third, from 1881' } },
				{ explore: 'roads', start: { system: '1' } },
				{ text: 'You can tell the first system on a road map: there’s an east-west road allowance <b>every mile</b>, not every two. In Saskatchewan, look near the Manitoba border and around Prince Albert.' },
			], check: { ask: 'Near Yorkton, there are road allowances on all four sides of each section. Which system is it?', choices: [['The first', true, 'Before 1880, with wider ones too.'], ['The third', false, 'East-west ones are two miles apart in that.'], ['The fifth', false, 'That’s only in BC.']] }, practice: ['history', 'allowances'], tool: 'location' },
			{ id: 'special', title: 'The Special Survey', about: 'A careful frame first, from 1874', parts: [
				{ text: 'Early crews worked outward from Winnipeg, and errors grew as they went. If it had carried on that way, the grid would have been badly out by Alberta.' },
				{ text: 'So in 1874, <b>Lindsay Russell</b> began the <b>Special Survey</b>. Small, skilled crews ran the meridians and base lines ahead of settlement, with much better instruments. Longitude was carried by <b>telegraph</b> from Chicago to the border south of Winnipeg, then measured west across the ground.' },
				{ text: 'They reached the Second Meridian in 1875 and the Third in 1877. After that, any crew could start from a line close by, and errors couldn’t pile up.' },
			], check: { ask: 'Why run the main lines first?', choices: [['So errors in small surveys can’t add up across the country', true, 'Each one starts from, and closes on, a good line.'], ['To save money', false, 'It cost more at first.'], ['To find gold', false, 'It was about the frame.']] }, practice: ['history'], tool: 'terms' },
			{ id: 'people', title: 'Surveyors and their crews', about: 'Who did the work', parts: [
				{ explore: 'set_people', start: { which: 'Chainmen, axemen and cooks' } },
				{ text: 'A crew left in spring with carts, tents and months of flour and bacon. On open prairie, a good one could mark out a township in one to two weeks. In bush, it could take most of a summer.' },
				{ text: 'The fastest years were 1881 to 1883, ahead of the railway. By the end of 1883, about 27 million acres had been laid out in quarters.' },
				{ text: 'Mosquitoes, fires, blizzards and bad water were normal. So was meeting people who asked, fairly, what they were doing there.' },
			], check: { ask: 'Why did work in the parkland and forest go so slowly?', choices: [['A line of sight had to be cut', true, 'Axemen cleared the whole way.'], ['The days were shorter', false, 'Summer days are longer in the north.'], ['There were no stars', false, 'There are the same ones.']] }, practice: ['history'], tool: 'terms' },
			{ id: 'chain', title: 'Chains, links and acres', about: 'Why everything is in 66s', parts: [
				{ text: 'Surveyors measured with <b>Gunter’s chain</b>: 100 steel links, 66 feet long. An English clergyman, Edmund Gunter, designed it in 1620 so that the sums would be easy.' },
				{ explore: 'chain', start: { chains: 20 } },
				{ list: ['<b>80 chains</b> is a mile.', '<b>10 square chains</b> is an acre. So 40 × 40 chains is 160 acres, with no hard sums.', '<b>1 link</b> is 7.92 inches, or 20.1 cm.'] },
				{ text: 'Old plans write 40.25 for 40 chains and 25 links. Later crews used long steel bands, but kept the unit. It’s why road allowances are 66 feet.' },
			], check: { ask: 'A field is 20 chains by 20 chains. How many acres is it?', choices: [['40', true, '400 square chains ÷ 10. It’s an LSD.'], ['400', false, 'Divide by 10.'], ['20', false, 'Multiply the sides first.']] }, practice: ['chains'], tool: 'units' },
			{ id: 'instruments', title: 'Instruments and astronomy', about: 'Finding north, and finding where you are', parts: [
				{ explore: 'set_tools', start: { which: 'Transit' } },
				{ text: 'A compass wasn’t good enough. It points to magnetic north, which was about 20° off in Saskatchewan, and it wanders near iron. So surveyors used the <b>Pole Star</b> and the sun to set true directions.' },
				{ text: 'From about 1875, Dominion surveyors had to pass hard exams, and those who ran the main lines needed a higher certificate in astronomy and geodesy.' },
			], check: { ask: 'How did surveyors find true north?', choices: [['From the Pole Star or the sun', true, 'Then they turned angles from it with a transit.'], ['With a compass alone', false, 'It could be 20° off.'], ['From moss on trees', false, 'It grows on every side.']] }, practice: ['errors'], tool: 'units' },
			{ id: 'monuments', title: 'Posts, pits and mounds', about: 'Marking a corner so it can be found again', parts: [
				{ explore: 'set_marks', start: { which: 'Mound and pits' } },
				{ explore: 'corner', start: { side: 'ew' } },
				{ text: 'Only one post was set for each crossing: on the <b>west</b> side of a north-south road allowance and the <b>south</b> side of an east-west one. The other corners are measured from it.' },
				{ text: 'If you find one, <b>leave it</b>. Moving or damaging a survey monument is an offence. A photo and a GPS reading can help the next surveyor. If you’re planning to dig or build near one, call a land surveyor first.' },
			], check: { ask: 'You’re digging a test pit and hit an old iron post. What now?', choices: [['Stop, leave it in place and note where it is', true, 'It may be the only evidence of a corner.'], ['Pull it out and keep it', false, 'It’s an offence, and the corner could be lost.'], ['Move it over a bit', false, 'Then it marks the wrong place.']] }, practice: ['errors', 'allowances'], tool: 'terms' },
			{ id: 'records', title: 'Township plans and field notes', about: 'What’s in the archives, and why it’s useful', parts: [
				{ text: 'For each township, there’s a <b>plan</b>: a map with every line’s length, each quarter’s area, and the lakes, trails and buildings of the day. Behind it are the <b>field notes</b>.' },
				{ list: ['<b>For titles:</b> the areas on it are the official ones.', '<b>For history:</b> trails, cabins, gardens and graves that are gone now.', '<b>For the land:</b> old shorelines, sloughs, bush and burns.', '<b>For geology:</b> now and then, notes on coal seams, gravel and springs.'] },
				{ text: 'Plans are at ISC and the federal land survey records. Notes are mostly in the Provincial Archives of Saskatchewan. Many are scanned.' },
			], check: { ask: 'You want to know if a slough was larger in 1882. What could help?', choices: [['The township plan', true, 'Water was mapped along each line. Between lines, it was often sketched.'], ['The UWI', false, 'That’s for wells.'], ['The road number', false, 'That’s only a location.']] }, practice: ['history'], tool: 'terms' },
		] },

		{ title: 'Who the land went to', lessons: [
			{ id: 'treaties', title: 'Treaties and reserves', about: 'Agreements that came before the settlers', parts: [
				{ text: 'Between 1871 and 1906, the Crown and First Nations made <b>Treaties 2, 4, 5, 6, 8 and 10</b>, which cover Saskatchewan. The government says they gave up the land. Many First Nations say they agreed to <b>share</b> it, to the depth of a plough.' },
				{ text: 'Treaties 4 and 6 promised reserves of <b>one square mile for each family of five</b>. That’s a section, or 128 acres a person. Surveyors marked them out separately, so most cut across township lines.' },
				{ text: 'Many First Nations got less than they were promised, and some reserves were later cut down under pressure. In 1992, Saskatchewan, Canada and 25 First Nations signed the <b>Treaty Land Entitlement</b> agreement, to start putting that right.' },
				{ text: 'From 1889, the government also split some reserves into <b>40-acre lots</b>, the size of an LSD, and kept farmers there to small plots and hand tools. A settler next door had 160 acres.' },
			], check: { ask: 'What is Treaty Land Entitlement?', choices: [['Land owed under treaties and never given', true, 'First Nations use the money to buy it, and it can become reserve land.'], ['A new treaty', false, 'It’s for keeping old ones.'], ['Free land for anyone', false, 'It’s a debt to certain First Nations.']] }, practice: ['people'], tool: 'cases' },
			{ id: 'allgrants', title: 'How each township was shared out', about: 'A checkerboard, before anyone arrived', parts: [
				{ text: 'The government decided who’d get each section by its <b>number</b>, the same in every township of the fertile belt.' },
				{ explore: 'owners', start: { section: 8, fifth: '17' } },
				{ list: ['<b>Even numbers:</b> homesteads', '<b>Odd numbers:</b> railways could pick them, to sell', '<b>8, and most of 26:</b> the Hudson’s Bay Company', '<b>11 and 29:</b> for schools'] },
				{ text: 'It’s a plan, not a record. For who really got a quarter, look up its homestead file or its first title.' },
			], check: { ask: 'A homesteader is on section 14. Who most likely held section 13?', choices: [['A railway, or the government for one', true, 'Odd numbers were for railways.'], ['Another homesteader', false, 'Often in the end, but it started as railway land.'], ['The Hudson’s Bay Company', false, 'It had 8 and most of 26.']] }, practice: ['owners'], tool: 'owners' },
			{ id: 'company', title: 'Hudson’s Bay Company land', about: 'One-twentieth of the fertile belt', parts: [
				{ text: 'When the Company gave up Rupert’s Land, it kept one-twentieth, or 5%, of the good farmland. To make that simple, it got the same sections everywhere.' },
				{ list: ['<b>Section 8:</b> all of it', '<b>Section 26:</b> all but the northeast quarter', '<b>In every fifth township,</b> all of 26'] },
				{ text: 'That’s 1¾ sections out of 36, or 4.9%. The extra quarter in every fifth township brings it to 5.0%.' },
				{ explore: 'owners', start: { section: 26, fifth: '15' } },
				{ text: 'It sold the land to settlers for decades. In 1984, it gave the last of it, about 5,100 acres, to a wildlife group in Saskatchewan.' },
			], check: { ask: 'Why did the Company get all of section 26 in every fifth township?', choices: [['To bring its share up to exactly one-twentieth', true, 'Without it, it’s a little short.'], ['Those had better soil', false, 'It’s only by number.'], ['By mistake', false, 'It’s written in the law.']] }, practice: ['owners'], tool: 'owners' },
			{ id: 'school', title: 'School lands', about: 'Sections 11 and 29', parts: [
				{ text: 'Two sections in each township were held back, to be sold later when prices had gone up. The money went into a fund for schools.' },
				{ text: 'So they weren’t where the schools were. Most country schools stood on a few acres of someone’s quarter, close enough for children to walk.' },
				{ text: 'Since they were sold late, many were pasture for longer. Some are still public land.' },
			], check: { ask: 'How did section 11 pay for schools?', choices: [['It was sold, and the money went to a fund', true, 'So waiting for a good price helped.'], ['Schools were built on it', false, 'Usually not.'], ['Children farmed it', false, 'No. It was sold or rented.']] }, practice: ['owners'], tool: 'owners' },
			{ id: 'railway', title: 'Railway lands', about: '25 million acres for the CPR', parts: [
				{ text: 'To get a railway built to the Pacific, Canada gave the <b>Canadian Pacific Railway</b> $25 million and <b>25 million acres</b> in 1881. Other railways got land too, for a total of about 32 million acres.' },
				{ text: 'It came from <b>odd-numbered sections</b> in a belt along the line. The CPR could turn down land that wasn’t “fairly fit for settlement”, so it skipped much of the dry southwest and chose better land elsewhere.' },
				{ text: 'The checkerboard was meant to raise prices: homesteaders on even sections would make the odd ones worth more. It also left neighbours far apart.' },
				{ text: 'Early on, the railway got the <b>minerals</b> too. That’s why some companies today own mineral titles outright, mostly in odd-numbered sections.' },
			], check: { ask: 'Why are many of the Prairies’ private mineral titles in odd-numbered sections?', choices: [['Railways got those sections, some with minerals', true, 'They passed to the companies that came after.'], ['There’s more oil there', false, 'Oil doesn’t know the numbers.'], ['Homesteaders bought them', false, 'They were on even ones, and usually didn’t get minerals.']] }, practice: ['owners', 'claims'], tool: 'owners' },
			{ id: 'homesteads', title: 'Homesteads', about: '160 acres for $10, with conditions', parts: [
				{ text: 'Under the <b>Dominion Lands Act</b> of 1872, a man could claim a quarter for a $10 fee. To keep it, he usually had three years to live there, build a house, and break about 30 acres. About four in ten gave up.' },
				{ list: ['<b>A single or married woman</b> couldn’t, unless she was the sole head of a family, such as a widow with children.', '<b>First Nations people</b> under the Indian Act couldn’t.', '<b>Newcomers</b> could, from nearly anywhere, though some were openly discouraged or kept out.'] },
				{ text: 'Most of southern Saskatchewan was taken up between about 1900 and 1914. Homestead files are in the Provincial Archives, listed by land location. They’re a good way into a family’s story.' },
			], check: { ask: 'You know your great-grandfather’s quarter: NE-22-31-7 W3. What can you look up?', choices: [['His homestead file', true, 'They’re listed by land location. It says when he came, what he built and how much he broke.'], ['A well log', false, 'Only if someone drilled there.'], ['Nothing, without his name', false, 'The location is enough.']] }, practice: ['people'], tool: 'owners' },
			{ id: 'metis', title: 'River lots, Batoche and 1885', about: 'The same mistake twice', parts: [
				{ explore: 'tale_metis', start: { which: 'Some lots, some squares' } },
				{ text: 'After 1870, many Métis families moved west to the <b>South Saskatchewan River</b>. They laid out river lots again, and asked Canada to survey them that way.' },
				{ text: 'A few places were. Most were surveyed in squares, which could put a family’s house, field and hay land in three different quarters, or in a section already sold. At St. Louis, a land company was sold the village.' },
				{ text: 'Petitions went mostly unanswered. It wasn’t the only cause of the 1885 resistance, and hunger and broken promises to First Nations were others. But it was a central one.' },
				{ explore: 'river', start: { kind: 'squares' } },
			], check: { ask: 'How could a square survey hurt a family with a river lot?', choices: [['Its house, fields and water could end up in different people’s sections', true, 'The lines ignored how the farm worked.'], ['It made the lot larger', false, 'It cut across it.'], ['It moved the river', false, 'It only drew lines.']] }, practice: ['people', 'order'], tool: 'cases' },
			{ id: 'provinces', title: 'After 1930', about: 'From Ottawa to the provinces, then online', parts: [
				{ text: 'Saskatchewan became a province in 1905, but Ottawa kept its public land. In 1930, the <b>Natural Resources Transfer Agreements</b> gave Manitoba, Saskatchewan and Alberta their land and minerals, and the job of surveying.' },
				{ text: 'The grid stayed. Saskatchewan’s law today still describes townships, base lines and correction lines much as the old manual did, but with metres.' },
				{ text: 'In 2001, titles and plans went online, tied to a digital map of parcels. New surveys use GPS. But they still start from the old posts, where any are left.' },
				{ text: 'First Nations weren’t consulted about the 1930 transfer either, and several have challenged it.' },
			], check: { ask: 'Who runs land surveys in Saskatchewan now?', choices: [['The province', true, 'Since 1930. Canada still handles reserves and national parks.'], ['The federal government', false, 'It did until 1930.'], ['The railways', false, 'They only ever got land.']] }, practice: ['order'], tool: 'terms' },
		] },

		{ title: 'Compared with other systems', lessons: [
			{ id: 'compare', title: 'Other ways to say where', about: 'Seven systems side by side', parts: [
				{ explore: 'set_others', start: { which: 'UTM' } },
				{ text: 'There are two families. <b>Coordinates</b>, such as latitude and longitude or UTM, name a <b>point</b>. They come from the shape of the earth, and work anywhere. <b>Land surveys</b>, such as the DLS or river lots, name a <b>piece of land</b>. They come from marks on the ground.' },
				{ text: 'That’s the deepest difference. A coordinate is right or wrong by measuring. A quarter’s edge is wherever the post was put.' },
			], check: { ask: 'Which names a piece of land, not a point?', choices: [['NE-14-030-10W3', true, 'It’s a square of 160 acres.'], ['52.13, −106.67', false, 'That’s a point.'], ['13U 385000 5777000', false, 'That’s a point too.']] }, practice: ['systems'], tool: 'systems' },
			{ id: 'latlong', title: 'DLS, latitude and longitude, and UTM', about: 'One place, three ways', parts: [
				{ explore: 'ways', start: { spot: 'legislature' } },
				{ list: ['<b>Latitude and longitude</b> are angles. They’re best for phones, aircraft and sharing a spot.', '<b>UTM</b> is metres on a flat grid, in zones. It’s best for measuring, grids and drill plans.', '<b>DLS</b> is squares on the ground. It’s best for ownership and licences.'] },
				{ text: 'Coordinates also need a <b>datum</b>. In NAD27, the same UTM numbers land about 220 m away in Saskatchewan. An LSD has no datum: it’s tied to its posts.' },
				{ text: 'UTM’s grid lines aren’t parallel to section lines, except near the middle of a zone. By the edge, they’re about 2° apart. The <a href="/guides/maps/">Maps and GIS Guide</a> has UTM and datums.' },
			], check: { ask: 'Does an LSD need a datum?', choices: [['No. It’s fixed to marks on the ground', true, 'But coordinates worked out from it do.'], ['Yes, always', false, 'A datum is for coordinates.'], ['Only NAD27', false, 'Neither one.']] }, practice: ['systems'], tool: 'ways' },
			{ id: 'nts', title: 'NTS map sheets', about: 'Naming the map, not the land', parts: [
				{ text: 'Canada’s topographic maps have names such as <b>72I/7</b>. That’s the <b>National Topographic System</b>. It cuts the country up by latitude and longitude.' },
				{ list: ['<b>72</b> is a block 8° wide and 4° high.', '<b>I</b> is one of 16 parts, lettered A to P: a 1:250,000 map.', '<b>7</b> is one of 16 again: a 1:50,000 map.'] },
				{ text: 'The letters and numbers go back and forth <b>from the southeast</b>, just like sections. It’s easy to think they’re connected. They aren’t: no map sheet’s edge matches a township’s, except along the 49th parallel.' },
			], check: { ask: 'A report says its area is in 73P/7. What does that tell you?', choices: [['Which topographic map to open', true, 'It covers about 28 by 32 km there.'], ['Which quarter it’s in', false, 'It has nothing to do with the DLS.'], ['Its UTM zone', false, 'You could work that out, but it isn’t what it says.']] }, practice: ['systems'], tool: 'ways' },
			{ id: 'bc', title: 'British Columbia’s systems', about: 'District lots, the petroleum grid and a bit of DLS', parts: [
				{ text: 'BC joined Canada with surveys of its own, and mountains that no grid suits. So it has several.' },
				{ list: ['<b>District lots:</b> pieces of any shape, numbered within a land district. Most of the province.', '<b>DLS:</b> the <b>Peace River Block</b>, west of the Sixth, and the old Railway Belt.', '<b>The petroleum grid,</b> for wells: it splits NTS maps into tiny units.'] },
				{ text: 'A petroleum location looks like <b>a-20-B/94-H-9</b>. From the right: map sheet 94H/9, block B, unit 20, quarter a. Its UWI starts with <b>2</b>.' },
				{ text: 'BC’s mineral claims are cells on another map grid, by latitude and longitude. Unlike Saskatchewan’s, they have nothing to do with LSDs.' },
			], check: { ask: 'Near Dawson Creek, a well is at 14-36-085-17W6. Is that a mistake for BC?', choices: [['No. The Peace River Block uses the DLS', true, 'BC gave that land to Canada in 1883, and it was surveyed the Prairie way.'], ['Yes. BC has no townships', false, 'It has some.'], ['Yes. W6 is in Alberta', false, 'It carries on into BC.']] }, practice: ['systems'], tool: 'systems' },
			{ id: 'riverlots', title: 'River lots and seigneuries', about: 'Land laid out from the water', parts: [
				{ explore: 'river', start: { kind: 'lots' } },
				{ text: 'From the 1600s, farms along the St. Lawrence were long strips running back from the river. The land belonged to a lord, or <b>seigneur</b>, who rented it out. Voyageurs and their families brought the shape west, without the lords.' },
				{ text: 'At Red River, a lot was a few hundred feet to about 800 feet wide and <b>two miles deep</b>, with hay land for another two miles behind.' },
				{ text: 'They have no sections or LSDs. A location is a lot number and a parish or settlement, such as “River Lot 47, St. Laurent”. Most software for LSDs will get these places wrong.' },
			], check: { ask: 'You type an LSD for a spot in the Batoche river lots. What’s likely?', choices: [['Software gives an answer, though that LSD was never laid out there', true, 'Look up the river lot instead.'], ['It’s exact', false, 'There’s no such LSD on the ground.'], ['It turns into a UTM', false, 'That’s a separate step.']] }, practice: ['systems', 'people'], tool: 'cases' },
			{ id: 'american', title: 'The American system', about: 'Alike enough to mix up', parts: [
				{ explore: 'set_american', start: { which: 'Section 1' } },
				{ text: 'The U.S. Public Land Survey began in 1785, and Canada copied much of it. If you’re reading reports from Montana or North Dakota, watch for the differences.' },
				{ text: 'An American location looks like <b>SW¼NE¼ sec. 14, T. 162 N., R. 90 W.</b> Read it from the right: section 14, then its northeast quarter, then the southwest quarter of that.' },
			], check: { ask: 'In North Dakota, which corner of a township is section 36 in?', choices: [['The southeast', true, 'Theirs starts in the northeast and ends in the southeast.'], ['The northeast', false, 'That’s Canada’s 36, and their 1.'], ['The southwest', false, 'That’s their 31.']] }, practice: ['systems'], tool: 'systems' },
			{ id: 'world', title: 'Land grids around the world', about: 'From Rome to Japan', parts: [
				{ explore: 'set_world', start: { which: 'Rome' } },
				{ text: 'Grids turn up when a government divides land quickly, usually land that was someone else’s. They’re cheap to survey, easy to record and easy to sell.' },
				{ text: 'Older systems follow the land: rivers, ridges and paths. They’re harder to describe from far away, and often fit the place better.' },
			], check: { ask: 'What do most square land grids have in common?', choices: [['A government dividing land quickly, for settlers', true, 'Rome, the U.S. and Canada all did it.'], ['Flat land', false, 'It helps, but they’re drawn over hills too.'], ['The same size of square', false, 'They go from about 650 m to a mile.']] }, practice: ['systems'], tool: 'cases' },
			{ id: 'which', title: 'Choosing a system', about: 'What to write down, and when', parts: [
				{ list: ['<b>A drill hole, sample or outcrop:</b> UTM with its zone and datum. Add the LSD if it’s in surveyed land.', '<b>A licence, lease or title:</b> the land location, as the office wants it.', '<b>A pilot, or 911:</b> latitude and longitude. Rural 911 in Saskatchewan also uses land locations and civic addresses.', '<b>Which map:</b> the NTS sheet.', '<b>A town lot:</b> lot, block and plan.'] },
				{ text: 'For anything that matters, write <b>two</b>. If they disagree, you’ll catch a typing mistake before it costs a trip.' },
			], check: { ask: 'Why write both UTM and an LSD for a drill hole?', choices: [['If one has a mistake, the other will show it', true, 'They’re worked out differently.'], ['It’s the law everywhere', false, 'Rules vary. It’s a good habit.'], ['One is for summer', false, 'Neither changes with the seasons.']] }, practice: ['systems'], tool: 'ways' },
		] },

		{ title: 'Working with it', lessons: [
			{ id: 'converting', title: 'How good is a converted location?', about: 'LSD to coordinates, and back', parts: [
				{ text: 'Software turns an LSD into coordinates in one of two ways.' },
				{ list: ['<b>From a grid file,</b> made from real surveys. In southern Saskatchewan, that’s good to several metres, if it’s the province’s.', '<b>From the rules,</b> as this guide’s tools do. That’s usually within about 200 m, and sometimes much worse.'] },
				{ text: 'Either way, what you get is the <b>middle of the square</b>. The real hole could be up to 280 m from it, at a corner. So the largest error is usually in the LSD, not the software.' },
				{ text: 'Going the other way has its own trap. A point near an edge can fall in the wrong LSD if either is slightly off. The <a href="/coordinate-converter/">Coordinate Converter</a> says which grid it used, and which other LSDs are close.' },
			], check: { ask: 'An old hole’s coordinates came from its LSD. What should you put in the database?', choices: [['The coordinates, with “middle of LSD, ±280 m”', true, 'Then nobody takes it for a survey.'], ['The coordinates, to six decimals', false, 'Decimals make it look better than it is.'], ['Nothing', false, 'It’s still useful, if it’s labelled.']] }, practice: ['errors'], tool: 'ways' },
			{ id: 'mistakes', title: 'Common mistakes', about: 'And how to catch them', parts: [
				{ explore: 'set_lost', start: { which: 'Section and LSD swapped' } },
				{ heading: 'A quick check' },
				{ list: ['Is the LSD 16 or less, and the section 36 or less?', 'Is there a meridian?', 'Does it plot where the report says: the right lake, road or field?', 'Do several holes sit exactly 400 m apart? Then they’re middles of LSDs.'] },
			], check: { ask: 'A list has “22-08-034-12W3”. What’s wrong?', choices: [['The first number is over 16, so it isn’t an LSD', true, 'It’s probably section 22, LSD 8, swapped.'], ['Township 34 doesn’t exist', false, 'It’s west of Saskatoon.'], ['Nothing', false, 'There’s no LSD 22.']] }, practice: ['reading', 'errors'], tool: 'location' },
			{ id: 'places', title: 'Notable Saskatchewan places', about: 'Where you can see it', parts: [
				{ explore: 'cases_places', start: { which: 'Batoche' } },
				{ text: 'Open satellite photos anywhere in the south, and the whole thing is there: mile roads, quarter-section fields, jogs, and strips along some of the rivers.' },
			], check: { ask: 'What do you see from the air at a correction line?', choices: [['Every north-south road steps sideways', true, 'All along the same east-west line.'], ['A wide river', false, 'It’s only a line.'], ['Fields turn round', false, 'Those are from sprinklers that turn on a pivot.']] }, practice: ['cases-places'], tool: 'cases' },
			{ id: 'otherplaces', title: 'Notable places outside Saskatchewan', about: 'From Winnipeg to the Po Valley', parts: [
				{ explore: 'cases_otherplaces', start: { which: 'St. Vital, Winnipeg' } },
			], check: { ask: 'Why do some of Winnipeg’s streets meet at odd angles?', choices: [['They follow river lots from two rivers', true, 'Each set runs back from its own river.'], ['The surveyors were lost', false, 'The lots came first.'], ['A correction line', false, 'That gives a jog, not an angle.']] }, practice: ['cases-otherplaces'], tool: 'cases' },
			{ id: 'glossary', title: 'Terminology', about: 'Pairs that are easily confused', parts: [
				{ list: ['<b>DLS</b> and <b>LSD:</b> the whole system, and its smallest usual square.', '<b>Township</b> and <b>township:</b> a row counted north, and one square in it.', '<b>Base line</b> and <b>correction line:</b> where measuring starts, and where two sets of it meet.', '<b>Meridian</b> and <b>range line:</b> where counting starts, and each column’s edge.', '<b>Road allowance</b> and <b>road:</b> the land set aside, and what may have been built on it.', '<b>Surface location</b> and <b>UWI:</b> where a well starts, and where it ends.', '<b>Surveyed</b> and <b>theoretical:</b> marked on the ground, and only worked out.', '<b>Prime Meridian</b> and <b>prime meridian:</b> the first one here, near Winnipeg, and the world’s, at Greenwich.'] },
				{ text: 'The rest are in the glossary, under Tools.' },
			], check: { ask: 'Which two are the same size of thing?', choices: [['A quarter in Canada and a quarter in the U.S.', true, 'Both are 160 acres.'], ['An LSD and a section', false, 'There are 16 LSDs in a section.'], ['A road and a road allowance', false, 'One may not exist.']] }, practice: ['terms'], tool: 'terms' },
		] },
	];
	const LIST = PARTS.flatMap(({ lessons }) => lessons);
	return { PARTS, LIST, find: id => LIST.find(lesson => lesson.id === id) };
})();
