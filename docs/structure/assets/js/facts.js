// What the Structure Guide looks up: names, limits, and Saskatchewan's own structures. Nothing here touches the page.
// Where they come from is in about/structure.md
const Facts = (function () {
	// How tight a fold is, how its axial surface leans, and how steeply it plunges (Fleuty, 1964). [up to this many degrees, what it's called]
	const TIGHT = [[10, 'Isoclinal'], [30, 'Tight'], [70, 'Close'], [120, 'Open'], [180, 'Gentle']];
	const LEANS = [[10, 'recumbent'], [30, 'gently inclined'], [60, 'moderately inclined'], [80, 'steeply inclined'], [90, 'upright']];
	const PLUNGES = [[10, 'nearly level'], [30, 'gently plunging'], [60, 'moderately plunging'], [80, 'steeply plunging'], [90, 'nearly vertical']];
	const called = (list, angle) => list.find(([most]) => angle <= most + 1e-9)[1];

	const FAULT_ROCKS = [
		{ name: 'Fault gouge', what: 'soft, clay-like powder that you can cut with a knife', where: 'Shallow. It’s often the last thing to move', clue: 'It turns to mud when wet, and core is often lost in it' },
		{ name: 'Fault breccia', what: 'broken, angular pieces bigger than about 2 mm, in finer stuff', where: 'Shallow, and in bends that open', clue: 'Look at what’s between the pieces: crushed rock, or vein minerals' },
		{ name: 'Cataclasite', what: 'hard, crushed rock with no layering, still held together', where: 'A few kilometres down, where rock still breaks', clue: 'Often dark, green or red, with rounded chips at every size' },
		{ name: 'Pseudotachylite', what: 'thin, dark, glassy veins, from rock that melted as it slid', where: 'Anywhere dry and strong, in an earthquake', clue: 'Sharp edges, and side veins shot into the walls' },
		{ name: 'Mylonite', what: 'fine-grained, streaky, layered rock that flowed', where: 'Deep: more than about 10 km, where quartz can flow', clue: 'Eyes of feldspar in ribbons of quartz' },
		{ name: 'Phyllonite', what: 'soft, shiny, mica-rich rock that flowed and took in water', where: 'Deep, where fluid got in', clue: 'It looks like a slate or phyllite, but it’s in granite or gneiss' },
	];

	// Where structure shows in Saskatchewan. picks is what it's an example of
	const HOME = [
		{ name: 'Needle Falls Shear Zone', what: 'a band of mylonite about 1 km wide, with right-lateral clues, that runs for more than 400 km', where: 'Along the northwest side of the Wathaman Batholith', lesson: 'Its dates and its clues agree: it slid while hot, then again when cooler' },
		{ name: 'P2 fault at McArthur River', what: 'a reverse fault about 13 km long that follows graphite-rich rock, and lifted the unconformity by up to 80 m', where: 'Under the eastern Athabasca Basin', lesson: 'Graphite is slippery, so old faults in it get used again. Uranium sits where it cuts the unconformity' },
		{ name: 'Santoy shear zone', what: 'a gold-bearing shear zone on the west side of a big downward fold, the Carruthers Lake synform', where: 'East of the Seabee mine, about 125 km northeast of La Ronge', lesson: 'One of its gold zones was bent by later S folds that plunge 45° north. The shoot follows them' },
		{ name: 'Seabee’s veins', what: 'quartz and tourmaline veins in shear zones, which plunge 45° to 60° east', where: 'In gabbro at Laonil Lake', lesson: 'The shear zones began where stiff rock meets softer rock' },
		{ name: 'Flin Flon’s ore lenses', what: 'sulphide lenses stacked by thrusts, and stretched along a line that plunges southeast', where: 'On the Manitoba border', lesson: 'The ore’s long direction is the stretching lineation, not how it formed on the sea floor' },
		{ name: 'The Regina Low', what: 'a deep sag, where salt far below dissolved and everything above dropped by 125 m or more', where: 'Under Regina', lesson: 'Beds can fold and break with no squeezing at all. Check for missing salt before you draw a fault' },
	];

	// The symbols on a structure map
	const SYMBOLS = [
		{ id: 'bedding', name: 'Tilted beds', why: 'The long line is the strike, and the tick points down the dip.' },
		{ id: 'overturned', name: 'Overturned beds', why: 'The hook means they’ve been turned right over. The curve ends down the dip.' },
		{ id: 'vertical', name: 'Vertical beds', why: 'The tick goes through both sides, because they don’t dip either way.' },
		{ id: 'flat', name: 'Flat beds', why: 'A cross in a circle: they have no strike.' },
		{ id: 'foliation', name: 'Foliation', why: 'A filled triangle, in place of the tick for bedding.' },
		{ id: 'lineation', name: 'A lineation', why: 'An arrow points the way it plunges.' },
		{ id: 'anticline', name: 'An anticline', why: 'The small arrows point away from the hinge, the way the beds dip.' },
		{ id: 'syncline', name: 'A syncline', why: 'The small arrows point in at the hinge, the way the beds dip.' },
		{ id: 'thrust', name: 'A thrust', why: 'The teeth are on the side that rode over the top.' },
		{ id: 'normal', name: 'A normal fault', why: 'The ticks or balls are on the side that dropped.' },
		{ id: 'sideways', name: 'A strike-slip fault', why: 'Two half arrows show which way each side went.' },
	];

	const GROUPS = ['Planes, lines and nets', 'Core', 'Stress and strain', 'Faults', 'Shear zones', 'Folds', 'Veins and ore', 'Maps and sections'];
	const words = (group, all) => all.map(([name, means, note]) => ({ group: GROUPS[group], name, means, note, id: name.toLowerCase().replace(/[^a-z]+/g, '-') }));
	const TERMS = [
		...words(0, [
			['Strike', 'The direction of a level line on a tilted surface', 'By the right-hand rule, the surface dips to your right as you face along it.'],
			['Dip', 'How steeply a surface goes down, from flat', 'Always square to the strike.'],
			['Dip direction', 'The compass direction a surface goes down towards', 'The strike plus 90, by the right-hand rule.'],
			['Trend', 'The compass direction a line heads as it goes down', 'A drill hole’s azimuth is its trend.'],
			['Plunge', 'How steeply a line goes down', 'Planes dip, and lines plunge.'],
			['Rake', 'The angle from the strike to a line, measured in the plane', 'Also called pitch. Say which end you measured from.'],
			['Attitude', 'Which way a plane or line lies', 'Also called orientation.'],
			['Apparent dip', 'How steep a surface looks on a face that isn’t square to its strike', 'Never steeper than the true dip, on a vertical face.'],
			['Stereonet', 'A chart of directions, as if marked on a bowl and seen from above', 'It shows which way things lie, not where they are.'],
			['Great circle', 'The curve a plane makes on a stereonet', 'It bulges the way the plane dips.'],
			['Small circle', 'The curve that all lines at one angle from a direction make on a stereonet', 'Alpha from core gives you one.'],
			['Pole', 'The line that sticks straight out of a plane', 'It turns a curve on the net into a dot.'],
			['Equal area', 'A net that keeps crowding fair', 'Also called a Schmidt net. Use it to look for clusters.'],
			['Equal angle', 'A net that keeps angles true', 'Also called a Wulff net. Circles stay circles on it.'],
			['Girdle', 'A band of poles along a great circle', 'It usually means a fold. The axis is square to it.'],
			['Declination', 'The angle between true north and where a compass points', 'It changes from place to place, and slowly with time.'],
		]),
		...words(1, [
			['Alpha', 'The angle between the core’s axis and a plane', 'You can measure it with no orientation.'],
			['Beta', 'How far round the core the ellipse’s down-hole end is from the bottom line', 'Clockwise, looking down the hole. Some sites do it another way.'],
			['Gamma', 'The angle to a line on a plane in core, measured in the plane', 'Definitions differ more than for any other core angle, so write yours down.'],
			['Orientation line', 'A line drawn along the core, usually on the bottom of the hole', 'Everything measured from it is only as good as it is.'],
			['True thickness', 'How thick something is, straight across', 'Length in the core times the sine of alpha.'],
			['Bias', 'What a hole or a wall keeps missing because of its direction', 'Structures that run along a hole are hardly ever cut by it.'],
			['Terzaghi correction', 'Counting rare low angles for more, to make up for a hole’s bias', 'Each one counts as 1 ÷ sin(alpha). It runs wild below about 20°.'],
		]),
		...words(2, [
			['Stress', 'How hard something’s pushed, for each square metre', 'You can’t see it in old rock. You see what it did.'],
			['Strain', 'How much something’s shape changed', 'This is what you measure in rock.'],
			['σ1, σ2 and σ3', 'The hardest, middle and weakest push, at right angles to each other', 'Said “sigma one” and so on.'],
			['Shear stress', 'The part of a push that acts along a surface', 'It’s what makes a fault slide.'],
			['Normal stress', 'The part of a push that’s square to a surface', 'It clamps a fault shut. It has nothing to do with normal faults.'],
			['Pore pressure', 'The pressure of the fluid in the cracks and pores of rock', 'It pushes back against the clamping, so faults slip more easily.'],
			['Effective stress', 'The push that’s left once you take off the pore pressure', 'It’s what the rock itself feels.'],
			['Mohr’s circle', 'A picture of the push on every surface at once, as a circle', 'If it touches the failure line, the rock breaks.'],
			['Pure shear', 'Squashing one way and stretching the other, with no turning', 'Also called coaxial strain.'],
			['Simple shear', 'Sliding like a deck of cards', 'Shapes turn as they stretch.'],
			['Brittle', 'Breaking', 'Rock near the surface, or pulled fast.'],
			['Ductile', 'Changing shape by flowing, without breaking', 'Hot rock, or rock given a long time.'],
			['Competent', 'Stiff, compared with what’s around it', 'Stiff beds fold in big waves and snap. Soft ones flow round them.'],
			['Joint', 'A crack with no sliding on it', 'The commonest structure there is.'],
			['Plume', 'Feather marks on a joint, left as it opened', 'The feathers fan out the way the crack was going.'],
			['Boudins', 'Pieces of a stiff layer that was pulled apart, like a string of sausages', 'The gaps run square to the stretch, and often hold quartz.'],
		]),
		...words(3, [
			['Hanging wall', 'The rock above a fault or vein that isn’t vertical', 'If you stood on the fault, it would be over your head.'],
			['Footwall', 'The rock below a fault or vein', 'It’s under your feet.'],
			['Normal fault', 'The hanging wall went down', 'The crust got longer.'],
			['Reverse fault', 'The hanging wall went up', 'The crust got shorter. A gentle one’s a thrust.'],
			['Strike-slip fault', 'One side slid past the other, level', 'Right-lateral (dextral) if the far side went right.'],
			['Slip', 'How far the rock really moved, and which way', 'It takes a line on both sides to know it for sure.'],
			['Separation', 'How far something looks shifted, on a map or section', 'It can be nothing like the slip.'],
			['Throw', 'The up-and-down part of a fault’s movement', 'The level part is the heave.'],
			['Piercing point', 'Where a line, like a fold hinge or a pipe, meets a fault', 'Find it on both sides, and you have the slip.'],
			['Slickenlines', 'Scratches or fibres on a fault, along the way it slid', 'They show the last movement, not all of it.'],
			['Ramp', 'Where a thrust cuts up through the beds', 'The flat parts, along weak beds, are flats.'],
			['Duplex', 'A stack of slices between two thrusts', 'It repeats the same beds again and again.'],
			['Detachment', 'A flat fault that everything above slides on', 'Often in salt or shale.'],
			['Listric', 'Curved, steep at the top and gentler below', 'Beds above it sag back into it, in a rollover.'],
			['Horst and graben', 'A block left standing, and a block that dropped, between normal faults', 'Say “graben” like “grah-ben”.'],
			['Inversion', 'An old stretching fault, pushed back the other way', 'It can leave a steep reverse fault with thick beds on its high side.'],
			['Riedel shears', 'Short faults that form at an angle beside a bigger one', 'R shears are about 15° from it, and go the same way.'],
			['Flower structure', 'Faults that spread out upward from one steep strike-slip fault', 'Seen on a section, like petals.'],
			['Reactivation', 'An old fault moving again', 'It takes less push than breaking new rock.'],
		]),
		...words(4, [
			['Shear zone', 'A band where the movement was spread out, by flowing', 'A fault’s deeper, hotter cousin.'],
			['Foliation', 'Fine, parallel layers or sheets that formed under stress', 'Cleavage, schistosity and gneissic layering are kinds of it.'],
			['Lineation', 'Parallel lines in rock, such as stretched pebbles or lined-up needles', 'A stretching lineation shows which way it flowed.'],
			['S-C fabric', 'Leaning foliation (S) cut by surfaces along the shear zone (C)', 'The S surfaces lean the way the top went.'],
			['C′ bands', 'Small shear bands that cut down through the foliation, about 15° to 35° from the zone', 'Said “C prime”. They go the same way as the zone.'],
			['Porphyroclast', 'A hard grain left over, with softer rock flowing round it', 'Its tails can show the shear sense.'],
			['Sigma and delta', 'Two shapes of tail on a hard grain, named for the Greek letters', 'Sigma tails step up. Delta tails got wound round as the grain turned.'],
			['Shear sense', 'Which side of a shear zone went which way', 'Write it with a compass direction: “top to the northwest”.'],
			['L, S and LS', 'Rock with lines only, sheets only, or both', 'Lines only means stretched like a rod. Sheets only means squashed like a pancake.'],
			['Mylonite', 'Fine, streaky rock from a shear zone that flowed', 'It isn’t crushed: its grains re-grew smaller.'],
			['Strain softening', 'Rock getting weaker as it moves, so the movement stays in one band', 'It’s why shear zones are narrow.'],
		]),
		...words(5, [
			['Hinge', 'Where a bed bends the most', 'Join them up along the fold, and it’s the hinge line.'],
			['Limb', 'The side of a fold', 'Shared with the next fold along.'],
			['Fold axis', 'The direction of a fold’s hinge', 'Every bed in a simple fold contains it.'],
			['Axial surface', 'The surface through the hinges of all the beds', 'Also called the axial plane, if it’s flat.'],
			['Anticline', 'A fold with the oldest beds in the middle', 'Usually an arch.'],
			['Syncline', 'A fold with the youngest beds in the middle', 'Usually a trough.'],
			['Antiform and synform', 'An arch and a trough, when you don’t know which beds are older', 'Use these until you’ve found the way up.'],
			['Interlimb angle', 'The angle between the two limbs', 'The smaller it is, the tighter the fold.'],
			['Isoclinal', 'Folded so tight that the limbs are parallel', 'On a map or in core, it can look like plain layering.'],
			['Recumbent', 'Lying on its side, with a flat axial surface', 'Half of its beds are upside down.'],
			['Plunging fold', 'A fold whose hinge isn’t level', 'It makes a nose on a map.'],
			['Parasitic folds', 'Small folds on the sides of a bigger one', 'S, Z or M shapes tell you where you are on it.'],
			['Vergence', 'Which way small folds, or cleavage, say the next big arch is', 'When it flips, you’ve crossed a hinge.'],
			['Cleavage', 'Fine, parallel surfaces that rock splits along', 'It’s about parallel to the axial surface of the folds it formed with.'],
			['Younging', 'The direction that beds get younger', 'Also called facing, or the way up.'],
			['Overturned', 'Tilted past vertical, so older beds sit on younger ones', 'They still have a dip, so write “overturned” beside it.'],
			['Buckling', 'Folding because beds were pushed end-on', 'Thick beds make big folds.'],
			['Interference pattern', 'What a map looks like where rock was folded twice', 'Domes, mushrooms or hooks.'],
			['S0, S1, S2', 'Surfaces in the order they formed: bedding, then the first foliation, then the next', 'F1 and F2 are folds, L1 is a lineation, and D1 is the event that made them.'],
		]),
		...words(6, [
			['Extension vein', 'A vein that opened straight apart', 'Square to the weakest push.'],
			['Shear vein', 'A vein in a fault that slid', 'Also called a fault-fill vein.'],
			['Crack-seal', 'Opening and healing, again and again', 'It leaves stripes. Hundreds, in some veins.'],
			['Jog', 'A bend or step in a fault', 'One that opens is dilational. It’s a good place for ore.'],
			['Shoot', 'The rich part of a vein, usually long and thin', 'Give it a plunge, not a dip.'],
			['Fault valve', 'A fault that holds fluid back until it slips, then lets it through', 'Flat veins fill before it slips, and steep ones just after.'],
			['En echelon', 'Side by side in a slanting row, like geese', 'Gashes in a shear zone do it.'],
			['Second-order structure', 'A smaller fault that branches off a big one', 'Most gold is on these, not on the main break.'],
			['Lineament', 'A straight line on a map or picture', 'It might be a fault. It might be a power line.'],
		]),
		...words(7, [
			['Trace', 'The line a surface makes where it meets the ground, or a section', 'Its shape depends on the hills as well as the dip.'],
			['Structure contours', 'Lines on a map that join points of one height on a buried surface', 'They run along the strike. Close together means steep.'],
			['Vertical exaggeration', 'Stretching a section upward, to show detail', 'It makes every dip look steeper. Say how much.'],
			['Down-plunge view', 'Looking along a fold’s axis', 'A map seen at the right slant becomes a true section.'],
			['Balanced section', 'One whose beds could be pulled flat again with nothing left over', 'If it can’t, it’s wrong. If it can, it’s only possible.'],
			['Domain', 'An area where the structure is all of one kind', 'Plot each by itself.'],
			['Way-up arrow', 'A mark on a map that shows which way beds get younger', 'Worth more than ten dips in folded rock.'],
		]),
	];
	return { TIGHT, LEANS, PLUNGES, called, FAULT_ROCKS, HOME, SYMBOLS, GROUPS, TERMS };
})();
