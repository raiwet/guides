// Sets of facts to flip through in the lessons. Nothing here touches the page. The evidence, layouts, rigs, permits, rules and
// glossary are in plans.js, and real programs in places.js. about/drill-planning.md says where things come from.
//   SETS   { id: { label, items: [[name, words, steps]] } }. The last step is the one to remember. In a lesson: set_<id>
const Facts = (function () {
	const SETS = {
		shapes: { label: 'Deposit type', items: [
			['Gold in quartz veins', 'Thin, steep sheets, with long, tilted shoots', ['1 to 10 m thick, and hundreds of metres down the plunge', 'Short angled holes across the vein, in lines', 'Plan for thin and steep. Most of the sheet is poor, and the shoot is the target']],
			['Volcanogenic massive sulphide', 'Lenses lying along one layer, often folded steep', ['Tens to hundreds of metres across, and up to tens of metres thick', 'A conductor, unless it’s mostly zinc', 'They come in clusters along one horizon, so keep testing that layer']],
			['Unconformity uranium', 'Long, narrow, rich bodies, on or under the unconformity', ['Often only tens of metres wide, along a graphitic fault', 'Steep holes through the sandstone, close together across the trend', 'The ore’s tiny. The clay and boron around it aren’t, so follow those']],
			['Porphyry copper', 'A huge, even, low-grade body', ['Hundreds of metres to over a kilometre across', 'Wide spacing, long holes, often steep', 'You’ll hit it easily. The hard part is finding its best part']],
			['Kimberlite pipe', 'A carrot, or a champagne glass', ['From under a hectare to over 100 at the top', 'One hole in the middle says what it is', 'Finding one is the easy part. Whether it has enough diamonds takes big samples']],
			['Magmatic nickel', 'Small, dense pools at the bottom of an intrusion, or in its feeder', ['Metres to tens of metres thick, in traps along the lower contact', 'Strong conductors, and EM down every hole', 'Drill through the bottom contact every time']],
			['Lithium pegmatite', 'Dykes, like stacked sheets', ['1 to 50 m thick, in swarms', 'Trenches first, then short holes square to the dykes', 'They look alike. Only some have lithium, so assay more than one part']],
			['Potash or other beds', 'Flat layers that go on for tens of kilometres', ['A few metres thick, and very even', 'Vertical holes kilometres apart, with seismic between', 'The bed’s nearly certain. What you’re testing is thickness, grade, and what disturbed it']],
		] },
		geophys: { label: 'Target from', items: [
			['An EM plate', 'A flat sheet, drawn by a computer to match the readings', ['It has a top edge, a dip, and a size. The top’s known best', 'Aim for the upper middle, and square to it', 'The size and the dip trade off. Ask for the other plates that fit as well']],
			['An IP high', 'A blob on a section', ['A pseudosection isn’t a picture of the ground. Use the inverted one', 'It only sees so deep, and the bottom of the section is the vaguest part', 'Aim for the centre, and expect scattered sulphide, not a wall of it']],
			['A magnetic anomaly', 'A high, or a high with a low beside it', ['At our latitude, the peak sits a little south of a source', 'Old, locked-in magnetism can turn it upside down', 'Model it before you drill. Don’t just drill the peak']],
			['A gravity high', 'Extra mass, somewhere below', ['Many shapes give the same bump', 'Thinner cover makes one, too', 'Work out the mass and the size. If it would need to be solid lead, something’s wrong']],
			['A resistivity low', 'Something wet, clay-rich, or graphitic', ['In the Athabasca, clay alteration and faults in sandstone', 'Lake-bottom mud does it, as well', 'It’s best as a vector. Drill where it meets the structure']],
			['A seismic reflection', 'A break, a bend, or a bright spot', ['Steep things don’t show, so look for what they offset', 'Depths depend on a velocity somebody chose', 'Tie it to a drill hole first. Then trust the depths']],
		] },
		ground: { label: 'Do first', items: [
			['Walk it', 'A day or two on the ground', ['Find old casings, pits, pickets and outcrop', 'Take structural readings at every outcrop near the target', 'One good strike and dip is worth more than a second hole drilled blind']],
			['Trench or strip it', 'Where cover’s thin', ['You see the width, the dip, and what’s on each side', 'Channel samples, cut like core', 'It’s the best aiming tool there is, if rock’s within a few metres']],
			['Log old core again', 'In the province’s core labs, or out in the bush', ['Look for what nobody was looking for then', 'Assay what was never assayed', 'It’s often the cheapest new information on the whole property']],
			['Sample till or soil', 'Around and up-ice', ['It tells you if the metal’s there at all', 'Lines across the ice direction', 'A conductor with metal in the till beside it beats five without']],
			['Tighten the geophysics', 'Ground lines over an airborne target', ['Airborne finds it. Ground surveys place it', 'Location within metres, a dip, and a depth', 'Never drill an airborne pick without checking it on the ground, unless the hole’s cheaper than the check']],
			['Scout with cheap holes', 'Air core, RC, or a small portable drill', ['Bedrock chips under cover, hole after hole', 'Geology and pathfinders, rather than ore', 'It turns one guess under cover into a map']],
		] },
		bias: { label: 'Trap', items: [
			['Anchoring', 'The first number sticks', ['Someone says “80%”, and every guess after it lands nearby', 'Worse if the first voice is the boss’s', 'Write your number down before anyone speaks']],
			['Confirmation', 'You see what you expected', ['A bit of pyrite becomes “the system”', 'What doesn’t fit gets left out of the presentation', 'Give one person the job of arguing against it']],
			['Sunk cost', 'The money spent argues for more', ['“We’ve come this far”', 'It feels like loyalty', 'Ask what you’d do if you’d been handed the project today, for free']],
			['The last discovery', 'Everyone looks for the one in the news', ['Targets get picked because they look like a famous one', 'Yours formed in its own rock', 'Use the process, and not the picture']],
			['Near-misses', 'Almost feels like progress', ['“0.4 grams, so we’re close”', 'Weak metal is common around nothing at all', 'Ask how often you’d see this if nothing was there']],
			['Too much confidence', 'Ranges are always too narrow', ['“The dip’s 65 to 75.” It was 50', 'People’s 90% ranges hold the answer about half the time', 'Widen them until you’d be surprised to be wrong']],
		] },
		purposes: { label: 'Hole for', items: [
			['Testing a target', 'Is it there?', ['One or a few, placed for the clearest answer', 'Spacing doesn’t matter yet', 'A clear no is as useful as a yes']],
			['Stepping out', 'How big is it?', ['Past the last hit, along strike or plunge', 'Far enough to matter', 'Go until you’ve found the edges']],
			['Infill', 'How sure are we?', ['Between holes, on an even pattern', 'It feeds the resource model', 'It rarely adds tonnes. It adds confidence']],
			['Metallurgical tests', 'Can the metal be recovered?', ['Big core, often PQ, through typical ore and not only the best', 'Whole core goes to the lab', 'Choose it with the metallurgist, and include the poor parts']],
			['Geotechnical', 'Will the walls stand?', ['Drilled through the walls, and not the ore', 'Oriented, in triple tube, logged as it comes out', 'The direction is chosen to cross the joints']],
			['Groundwater', 'How much will come in?', ['Cased and screened, for pumping or pressure tests', 'Left open for years', 'Plan it with the hydrogeologist before you seal a good hole']],
			['Condemnation', 'Is it safe to build on?', ['Under the planned mill, waste or tailings', 'A wide pattern that would catch anything worth mining', 'A barren result is the one you’re hoping for']],
		] },
		missing: { label: 'What happened', items: [
			['The hole went astray', 'It isn’t where you drew it', ['Survey it before you blame the rock', 'A few degrees at depth is enough', 'Always check this one first, as it’s free']],
			['A fault moved it', 'Broken rock or gouge where the ore should be', ['The same layers on both sides, at different depths', 'Work out which way and how far, from the layers', 'It may only be next door']],
			['The dip changed', 'The right rock came early, or late', ['Steeper, flatter, or folded', 'Redraw the section through every hole', 'Your next hole uses the new dip']],
			['It pinched out', 'The structure’s there, with no width', ['Veins swell and pinch every few tens of metres', 'Alteration carries on', 'One pinch isn’t the end. Three in a row is']],
			['You left the shoot', 'The vein’s there, and the grade isn’t', ['Look at the long section', 'The rich part went sideways, down its plunge', 'Go back to the last good hole, and turn']],
			['Something cut it out', 'A dyke or younger rock sits in its place', ['Sharp contacts, and no alteration in the new rock', 'The ore can carry on past it', 'Drill through the dyke and see']],
			['It really ends', 'Fresh, plain rock, in the right place', ['No alteration, and no structure', 'The survey’s good, and the hole went across it', 'That’s an edge. Mark it, and be glad to know']],
		] },
		access: { label: 'Rig on', items: [
			['A truck', 'The cheapest to move', ['Needs a road, or frozen ground', 'Quick to set up', 'For the south, and for winter roads']],
			['Skids, pulled by a bulldozer', 'The usual for winter in the north', ['Drags over frozen trails and ice', 'Needs a trail a few metres wide', 'Each move costs clearing, time, and restoring it later']],
			['Tracks', 'Goes over soft and rough ground', ['Spreads its weight, so it ruts less', 'Slow between sites', 'Good where the pads are close together']],
			['A helicopter', 'Flown in pieces', ['No trails to cut, so less to permit and to fix', 'Fuel, weather and daylight rule the day', 'Dear by the hour. So put several holes on each pad']],
			['A barge', 'Drills from water in summer', ['Needs calm, sheltered water and anchors', 'Its own approvals, for fish and for spills', 'Usually, waiting for ice is simpler']],
			['Underground', 'From a mine’s own tunnels', ['Starts next to the target, and can drill upward', 'Needs a cut-out, air, water and power', 'Short holes and close spacing, if there’s already a mine']],
		] },
		contract: { label: 'In the contract', items: [
			['Price by the metre', 'The main rate, in depth steps', ['It goes up with depth and with size', 'The driller carries the risk of slow rock', 'Check what it includes: bits, mud, survey shots, core boxes?']],
			['Hourly rates', 'For what can’t be priced by the metre', ['Moving, surveying, reaming, cementing, and bad ground', 'You carry that risk', 'Overburden is often hourly. It’s where budgets go wrong']],
			['Standby', 'Paid to wait', ['Weather, breakdowns of your gear, or waiting for your decision', 'Agree who pays for what kind of waiting', 'Your slow decisions have an hourly rate']],
			['Mobilization', 'There and back', ['A lump sum, or by the kilometre', 'Often with a minimum number of metres', 'Share it with a neighbour, if you can']],
			['Lost gear', 'Rods, barrels and bits left down the hole', ['Who pays depends on why they were lost', 'If you ask them to push on in bad ground, it’s often you', 'Read this part twice']],
			['Recovery and straightness', 'What counts as a good hole', ['A lowest core recovery, and the most it may wander', 'What happens if they miss it', 'If it isn’t written down, you can’t hold anyone to it']],
		] },
		provinces: { label: 'Where', items: [
			['British Columbia', 'A Notice of Work, for a permit under the Mines Act', ['Drilling needs one', 'Since April 2026, the targets for a decision are 40, 90 or 140 days, by how complex it is', 'A multi-year, area-based permit lets you move holes within an area']],
			['Ontario', 'An exploration permit, for drills over 150 kg', ['The province says to apply at least 55 days ahead', 'Lighter drills need only a plan, at least 35 days ahead', 'Since September 2026, some separate water and waste approvals aren’t needed for early exploration']],
			['Quebec', 'An authorization called an ATI, since May 6, 2024', ['Any exploration drilling needs it', 'You first tell nearby municipalities and Indigenous communities, and answer their questions', 'The report on those talks goes in with the application']],
			['Yukon', 'Classes 1 to 4, by how much you disturb', ['Small programs are Class 1, and a big drill program may be 3 or 4', 'The bigger classes need an operating plan and an assessment', 'The class depends on totals: clearing, camp, fuel, trails and holes']],
			['Manitoba', 'A work permit, for Crown land', ['From the province’s regional office', 'The Crown consults communities before it decides', 'Start in the season before, as you would here']],
			['Northwest Territories and Nunavut', 'Land use permits and water licences', ['From land and water boards, set up under land claims', 'Who owns the land matters: some of it is Inuit, Dene or Métis', 'Screening takes months. The short season doesn’t wait']],
		] },
		review: { label: 'Ask', items: [
			['Did we test it?', 'Holes that reached the target, over holes drilled', ['Use surveyed paths, and not plans', 'Count the ones lost or stopped short', 'A target that wasn’t tested isn’t dead']],
			['Were we right?', 'The sentences you wrote before drilling', ['What did each hole predict?', 'What came up?', 'Keep the score. It’s the only way to get better at guessing']],
			['What did it cost?', 'For each metre, and for each target tested', ['Compare it with the budget, line by line', 'The surprises are next year’s budget', 'Cost for each target tested is the one that matters']],
			['What do we believe now?', 'New odds, for every target', ['Move down the ones that share the idea that failed', 'Move up what got better', 'Write why, in one line each']],
			['What did we leave behind?', 'On the ground, and in the files', ['Pads, casings, trails and core, with photos', 'Data in one place, that somebody else can open', 'If you left tomorrow, could they carry on?']],
		] },
	};
	return { SETS };
})();
