// The facts: evidence, layouts, rigs, core sizes, permits, what to do when, the checklist, Saskatchewan's numbers, and the words. Nothing
// here touches the page. about/drill-planning.md says what to look up again.
const Plans = (function () {
	const CHECKED = 'December 2026';
	// Saskatchewan. Claims: dollars a hectare, up to and including that year, and the least for one claim
	const CLAIM = [{ to: 1, each: 0, least: 0 }, { to: 10, each: 15, least: 240 }, { to: Infinity, each: 25, least: 400 }], REBATE = { share: 0.25, most: 150000, uranium: 50000 };
	const NEEDS = [
		{ id: 'source', name: 'Source', ask: 'Where could the metal, and the fluid or melt that carried it, come from?', look: 'The right rocks, of the right age, within reach' },
		{ id: 'path', name: 'Pathway', ask: 'How did it get here?', look: 'Big faults, unconformities, the plumbing under a volcano' },
		{ id: 'trap', name: 'Trap', ask: 'Why did it stop here, and not go by?', look: 'Bends, crossings, graphite, iron, limestone, a seal above' },
		{ id: 'kept', name: 'Preservation', ask: 'Has it been eroded away, or cut off by a fault?', look: 'How deep it formed, against how much has been worn off' },
	];
	const EVIDENCE = [
		{ id: 'core', name: 'A good old hole', says: 'The metal’s really there, at one spot', fools: 'It could be the only good metre in the place' },
		{ id: 'em', name: 'An EM conductor', says: 'Something joined up conducts: sulphides, or graphite', fools: 'Most are barren graphite or iron sulphide' },
		{ id: 'ip', name: 'An IP high', says: 'Scattered sulphides, or clay', fools: 'Pyrite with nothing in it looks just the same' },
		{ id: 'mag', name: 'A magnetic high or low', says: 'More magnetite than next door, or less', fools: 'Rock type explains nearly all of them' },
		{ id: 'soil', name: 'A soil or till anomaly', says: 'There’s metal upslope or up-ice', fools: 'The source is somewhere else, and may be gone' },
		{ id: 'alter', name: 'Alteration', says: 'Hot fluid came through', fools: 'Fluid with no metal does it, too' },
		{ id: 'shape', name: 'A bend or crossing', says: 'There was room for ore to form', fools: 'The ground’s full of them, mostly empty' },
	];
	const LAYOUTS = [
		{ id: 'one', name: 'One hole', use: 'A cheap yes or no, when the target’s big and clear', watch: 'If it misses, you won’t know why' },
		{ id: 'under', name: 'One under the other', use: 'Two depths from one pad. The second tells you the dip', watch: 'Both can miss if the dip’s the other way' },
		{ id: 'scissor', name: 'Scissor holes', use: 'Two holes, drilled at each other from both sides. For when you don’t know the dip', watch: 'It costs a second pad' },
		{ id: 'fence', name: 'A fence', use: 'A line of holes, each starting above where the last one ended. It leaves no gap across the rock', watch: 'It’s the dearest way to begin, and the surest' },
	];
	const RIGS = [
		{ id: 'core', name: 'Diamond core', gets: 'A solid stick of rock, with its structure', good: 'Nearly everything, and any depth', bad: 'Slow and dear' },
		{ id: 'rc', name: 'Reverse circulation (RC)', gets: 'Chips, blown up the inside of the pipe', good: 'Fast, cheaper, and big samples. Good for near-surface gold', bad: 'No structure, trouble below the water table, and a heavy truck' },
		{ id: 'rab', name: 'RAB or air core', gets: 'Chips from the top of bedrock', good: 'Lots of short, cheap holes through cover', bad: 'Shallow, and samples mix' },
		{ id: 'sonic', name: 'Sonic', gets: 'Core of loose ground: till, sand, clay', good: 'Till sampling and overburden', bad: 'Not for hard rock' },
	];
	// Core and hole, in mm
	const SIZES = [{ id: 'BQ', core: 36.5, hole: 60 }, { id: 'NQ', core: 47.6, hole: 75.7 }, { id: 'HQ', core: 63.5, hole: 96 }, { id: 'PQ', core: 85, hole: 122.6 }];
	const PERMITS = [
		{ id: 'claim', name: 'The claim', from: 'MARS, the province’s online registry', why: 'It gives you the minerals, not the right to disturb the ground' },
		{ id: 'work', name: 'Crown work authorization', from: 'Ministry of Environment', why: 'To do the work at all on Crown resource land' },
		{ id: 'trees', name: 'Forest product permit', from: 'Ministry of Environment', why: 'To cut trees for pads and trails' },
		{ id: 'water', name: 'Aquatic habitat protection permit', from: 'Ministry of Environment', why: 'For work in or beside lakes and streams' },
		{ id: 'use', name: 'Right to use water', from: 'Water Security Agency', why: 'To pump water for the drill' },
		{ id: 'camp', name: 'Temporary work camp permit', from: 'Ministry of Environment', why: 'For a camp on Crown land' },
		{ id: 'past', name: 'Heritage check', from: 'The province’s heritage branch', why: 'So nobody drills through a burial or an old site' },
		{ id: 'private', name: 'The landowner’s OK', from: 'Whoever owns the surface', why: 'In the south, you need an agreement. Minerals and surface can have different owners' },
	];
	// What you see at the drill, and what to do
	const CALLS = [
		{ id: 'early', name: 'The target came early', act: 'Keep going to the planned depth', why: 'You may have hit a branch, and the dip may be other than you think' },
		{ id: 'still', name: 'Still in alteration at the end', act: 'Extend it', why: 'You haven’t come out the other side. Metres are cheapest while the rig’s here' },
		{ id: 'nothing', name: 'Past the target, and nothing', act: 'Go to the depth you set for “certainly past it”, then stop', why: 'Decide that number before you start, not at 2 a.m.' },
		{ id: 'end', name: 'In ore at the planned end', act: 'Never stop in ore', why: 'Go until you’re well into barren rock. You need to know where it ends' },
		{ id: 'bend', name: 'It’s wandering off', act: 'Survey again, plot it, and ask if it’ll still hit', why: 'If it won’t, a wedge or a new hole may cost less than finishing' },
		{ id: 'stuck', name: 'Stuck in broken ground', act: 'Let the driller decide', why: 'Rods cost more than your curiosity. Broken ground may also be your fault zone, so log it' },
	];
	const OUTCOMES = [
		{ id: 'hit', name: 'A good hit', first: 'Make sure: check the assays and the angle to core', next: 'Step out along the trend, about the distance the ore could reach. Not 10 m away' },
		{ id: 'near', name: 'Right rocks, no metal', first: 'Compare with your model: what’s missing?', next: 'Follow the alteration and pathfinders toward where they get stronger' },
		{ id: 'why', name: 'It explains the anomaly', first: 'Graphite, or barren pyrite: a clear answer', next: 'Drop it, and drop others like it. That’s money saved' },
		{ id: 'odd', name: 'Nothing explains the anomaly', first: 'You missed it. Did the hole go where you think?', next: 'Survey down the hole (EM shows what’s off to the side) before you drill again' },
	];
	// Is a hole ready to drill?
	const READY = [
		{ id: 'why', ask: 'Can you say in one sentence what it tests?', no: 'Then you won’t know what the answer means. Write the sentence first.', weight: 3 },
		{ id: 'section', ask: 'Is it drawn on a true-scale section and a map?', no: 'Stretched sections lie about angles. Draw it with the same scale both ways.', weight: 3 },
		{ id: 'other', ask: 'Would it still hit if the dip’s 15° off?', no: 'Move the collar back or steepen it, or plan a second hole for that.', weight: 2 },
		{ id: 'old', ask: 'Have you looked at every old hole nearby?', no: 'Someone may have drilled it already. Check assessment files.', weight: 3 },
		{ id: 'far', ask: 'Is it planned to go well past the target?', no: 'Add 20 to 30% to the depth. The last metres are the cheap ones.', weight: 2 },
		{ id: 'stop', ask: 'Is it written down when to stop or extend?', no: 'Otherwise somebody has to decide at night, with a rig waiting.', weight: 1 },
		{ id: 'permit', ask: 'Do the permits cover this exact pad and trail?', no: 'A pad outside the approved area means stopping work. Permit spare pads as well.', weight: 3 },
		{ id: 'water', ask: 'Is there water, and is the pad far enough from it?', no: 'In Saskatchewan, stay 100 m from water unless you’re approved. And the drill needs a supply.', weight: 2 },
		{ id: 'survey', ask: 'Will it be surveyed as it goes?', no: 'Without that, you don’t know where any of it is.', weight: 2 },
		{ id: 'next', ask: 'Do you know what you’ll do if it hits? And if it misses?', no: 'If both answers are the same, the hole doesn’t matter. Drill a different one.', weight: 2 },
	];
	const TERMS = [
		['target', 'Target', 'Targeting', 'A place where you predict something, and can say what', '“Gold might be here” isn’t one. “This fault should be mineralized where it bends, 150 m down” is.'],
		['system', 'Mineral system', 'Targeting', 'Everything that had to happen to make a deposit', 'Source, pathway, trap, and still being there. All of them, or nothing.'],
		['prospect', 'Prospect', 'Targeting', 'A spot with some sign of metal', 'It may hold several targets, or none worth a hole.'],
		['anomaly', 'Anomaly', 'Targeting', 'Something that stands out from what’s normal around it', 'It’s a question, not an answer.'],
		['vector', 'Vectoring', 'Targeting', 'Using changes in the rock to work out which way the ore is', 'Alteration, temperature and pathfinder elements all change toward it.'],
		['pathfinder', 'Pathfinder', 'Targeting', 'An element that travels with the metal, and spreads farther', 'Arsenic for gold, and boron or lead for uranium.'],
		['false', 'False positive', 'Targeting', 'A sign that looks right, and isn’t', 'Graphite makes a lovely EM conductor.'],
		['blind', 'Blind target', 'Targeting', 'One that doesn’t reach the surface', 'You find it with geophysics, geology, and nerve.'],
		['cover', 'Cover', 'Targeting', 'Anything hiding the bedrock: till, sand, lakes, younger rock', 'It hides good ground from everyone before you, too.'],
		['green', 'Greenfield', 'Targeting', 'New ground, with no known deposit nearby', 'Near a known one it’s brownfield, and the odds are better.'],
		['collar', 'Collar', 'Aiming', 'Where the hole starts, on the ground', 'Mark it, then survey it properly after drilling. Pads move.'],
		['azimuth', 'Azimuth', 'Aiming', 'The compass direction the hole points, from 0 to 360°', 'True north or magnetic? Write down which, every time.'],
		['dip', 'Dip', 'Aiming', 'How steeply the hole goes down', '90 is straight down. Many people write −60 for a 60° hole.'],
		['pierce', 'Pierce point', 'Aiming', 'The spot where a hole goes through the target', 'Spacing is measured between these, not between collars.'],
		['alpha', 'Alpha angle', 'Aiming', 'The angle between the core and a plane that crosses it', '90 is dead square. Under 30 is a poor cut.'],
		['true', 'True thickness', 'Aiming', 'How thick it is, measured straight across', 'Core length × sine of alpha. Say which one you’re reporting.'],
		['section', 'Cross-section', 'Aiming', 'A slice through the ground, seen from the side', 'Draw it square to the strike, and to true scale.'],
		['long', 'Long section', 'Aiming', 'The vein seen face on, with a dot where each hole cut it', 'The best way to pick the next hole.'],
		['eoh', 'EOH', 'Aiming', 'End of hole', 'Both a depth and a decision.'],
		['lift', 'Lift', 'Aiming', 'When a hole flattens as it goes', 'Also called flattening. If it gets steeper, it’s dropping.'],
		['walk', 'Walk', 'Aiming', 'When a hole swings sideways as it goes', 'Often clockwise, as that’s how the rods turn.'],
		['survey', 'Downhole survey', 'Aiming', 'Measuring which way the hole points, at depths down it', 'Magnetic tools lie in magnetic rock and inside casing. Gyros don’t.'],
		['fence', 'Fence', 'Layout', 'A line of holes that together leave no gap', 'Each starts above where the last one ended.'],
		['scissor', 'Scissor holes', 'Layout', 'Two holes drilled at each other from opposite sides', 'For when you don’t know which way it dips.'],
		['step', 'Step-out', 'Layout', 'A hole past the edge of what’s known', 'It asks: how big is it?'],
		['infill', 'Infill', 'Layout', 'A hole between known ones', 'It asks: how sure are we?'],
		['pad', 'Pad', 'Layout', 'The cleared, level spot for the rig', 'Several holes from one pad saves trees, moves and money.'],
		['wedge', 'Wedge', 'Layout', 'A steel ramp that kicks a new branch out of an old hole', 'It saves drilling the top part again.'],
		['directional', 'Directional drilling', 'Layout', 'Steering a hole as it’s drilled', 'For deep targets and long curves. Dear by the metre, and cheap by the answer.'],
		['condemn', 'Condemnation drilling', 'Layout', 'Drilling to show there’s nothing there', 'Done before you put a mill or a waste pile on top.'],
		['down', 'Drilling down dip', 'Layout', 'Running a hole along the ore, and not across it', 'It gives long, exciting intercepts that aren’t real. Don’t.'],
		['core', 'Diamond drilling', 'The rig', 'Cutting a stick of rock with a ring of diamonds', 'NQ is the usual size for exploring.'],
		['rc', 'Reverse circulation', 'The rig', 'Drilling with air, with chips coming up inside the pipe', 'Quick, and no core.'],
		['casing', 'Casing', 'The rig', 'Pipe set through loose ground, to hold the hole open', 'Leave it in if you’ll want to go back down.'],
		['orient', 'Oriented core', 'The rig', 'Core marked with which side was down', 'It lets you measure real strikes and dips. Nearly always worth it.'],
		['borehole', 'Borehole EM', 'The rig', 'Listening for conductors from inside a hole', 'It can see one tens of metres off to the side, or past the end.'],
		['mob', 'Mobilization', 'The rig', 'Getting the rig and crew there, and home again', 'It costs the same for 2 holes as for 20.'],
		['tour', 'Tour', 'The rig', 'One 12-hour shift. Said “tower”', 'Two a day.'],
		['allin', 'All-in cost', 'Money and rules', 'Everything, divided by the metres', 'Often twice the driller’s price, and more by helicopter.'],
		['expected', 'Expected value', 'Money and rules', 'The chance of winning, times the prize, less the cost', 'It’s the average over many tries. You only get one at a time.'],
		['kill', 'Kill criteria', 'Money and rules', 'What would make you quit, written down before you start', 'It’s hard to be honest afterwards.'],
		['assessment', 'Assessment work', 'Money and rules', 'The work you have to do each year to keep a claim', 'In Saskatchewan: nothing the first year, $15 a hectare to year 10, and then $25.'],
		['engage', 'Engagement', 'Money and rules', 'Talking with First Nations and Métis communities about your plans', 'Yours to start early. The duty to consult is the government’s, and separate.'],
		['flow', 'Reclamation', 'Money and rules', 'Putting the ground back the way it was', 'Plan it, cost it, and photograph it before and after.'],
		['halo', 'Footprint or halo', 'Targeting', 'The rock around a deposit that was changed along with it', 'Much bigger than the ore, so you’re far more likely to hit it first.'],
		['rival', 'Working hypotheses', 'Targeting', 'Two or more explanations kept alive until something rules one out', 'Look for the hole where they’d give different answers.'],
		['brier', 'Brier score', 'Targeting', 'How far off your stated chances were, squared, on average', 'Zero’s perfect. Always saying 50% gets 0.25.'],
		['premortem', 'Premortem', 'Targeting', 'Imagining that the hole already missed, and saying why', 'It gets people to speak up while it’s still cheap.'],
		['apparent', 'Apparent dip', 'Aiming', 'How steep something looks on a section that isn’t square to it', 'Always flatter than the true dip.'],
		['gridnorth', 'Grid north', 'Aiming', 'Straight up on a UTM map', 'In Saskatchewan, it’s within about 2.5° of true north.'],
		['declination', 'Declination', 'Aiming', 'The angle between true and magnetic north', 'True = compass + east declination. It changes every year.'],
		['plunge', 'Plunge', 'Aiming', 'How steeply a line goes down, such as a shoot', 'Planes dip. Lines plunge.'],
		['shoot', 'Shoot', 'Aiming', 'The rich part of a vein or zone, long and usually tilted', 'Most of the metal’s in it, so the next hole should follow it.'],
		['aligner', 'Gyro aligner', 'Aiming', 'A tool on the rods that finds true north and the dip by itself', 'It works beside steel, where a compass can’t.'],
		['fan', 'Fan', 'Layout', 'Several holes from one pad, at different dips or directions', 'Work out the angles from the pierce points, and not the other way.'],
		['twin', 'Twin hole', 'Layout', 'A new hole drilled a few metres from an old one, to check it', 'Twin some poor ones as well as the good ones.'],
		['open', 'Open', 'Layout', 'Nobody’s found the edge in that direction yet', '“Open at depth” means that the drilling stopped, and not that the ore goes on.'],
		['met', 'Metallurgical hole', 'Layout', 'A hole drilled for a big sample, to test how the metal comes out', 'Usually large core, and the whole of it goes to the lab.'],
		['geotech', 'Geotechnical hole', 'Layout', 'A hole drilled to see if the walls or ground will stand', 'Through the walls, oriented, and logged right away.'],
		['offhole', 'Off-hole conductor', 'The rig', 'One that borehole EM hears beside the hole', 'It tells you which way to go next.'],
		['televiewer', 'Televiewer', 'The rig', 'A probe that makes a picture of the wall of the hole', 'It gives the direction of every crack, without oriented core.'],
		['skid', 'Skid rig', 'The rig', 'A drill on runners, pulled by a bulldozer', 'The usual kind for winter work in the north.'],
		['standby', 'Standby', 'Money and rules', 'Being paid to wait', 'Agree ahead who pays, for which kind of waiting.'],
		['gate', 'Stage gate', 'Money and rules', 'A planned stop, where you decide to go on or not', 'Write down what counts as “go” before you get there.'],
		['voi', 'Value of information', 'Money and rules', 'How much better off you’d be for knowing something before you decide', 'Zero, if it couldn’t change what you do.'],
		['bulk', 'Bulk sample', 'Money and rules', 'Tonnes of rock, mined to check a grade that holes can’t settle', 'For coarse gold and diamonds.'],
	].map(([id, name, group, means, note]) => ({ id, name, group, means, note }));
	return { CHECKED, CLAIM, REBATE, NEEDS, EVIDENCE, LAYOUTS, RIGS, SIZES, PERMITS, CALLS, OUTCOMES, READY, TERMS, find: (list, id) => list.find(one => one.id === id) };
})();
