// Sets of facts to flip through in the lessons. Nothing here touches the page. The categories, checks, review questions and
// glossary are in resources.js, and real estimates in places.js. about/resource-estimation.md says where things come from.
//   SETS   { id: { label, items: [[name, words, steps]] } }. The last step is the one to remember. In a lesson: set_<id>
const Facts = (function () {
	const SETS = {
		origins: { label: 'When', items: [
			['Before the 1950s', 'Polygons, and averages drawn by hand', ['Each hole spoke for the ground around it', 'Rich blocks kept turning out poorer than planned', 'Everyone could see it happening. Nobody could say why']],
			['Danie Krige, 1951', 'A mining engineer in South Africa’s gold fields', ['He compared what was sampled with what was mined, over and over', 'Panels picked for being rich came out poorer, and poor ones came out richer', 'He pulled each estimate toward the average of the deposit. It worked']],
			['Georges Matheron, 1962', 'A French mathematician', ['He built the theory under Krige’s results, with the variogram at its heart', 'He named the method after Krige', 'Now the weights came from the rock, and not from habit']],
			['Bre-X, 1997', 'A gold resource in Borneo that wasn’t there', ['Its samples had been salted with gold', 'The sums had been done properly, on false assays', 'Canada’s disclosure rule, NI 43-101, followed in 2001']],
			['Implicit modelling, 2000s', 'Surfaces fitted by computer, in minutes', ['The maths came from filling gaps in scanned shapes', 'A model could be rebuilt each time a hole came in', 'It made models quick. It didn’t make them right']],
		] },
		setup: { label: 'Thing to settle', items: [
			['Grid and datum', 'One coordinate system for everything', ['NAD83 and WGS 84 differ by a metre or two. NAD27 is off by tens to hundreds', 'UTM zones change every 6° of longitude', 'Write the datum and zone in the file’s own name']],
			['Height', 'What zero means', ['GPS gives height above an ellipsoid. Maps use height above sea level', 'In much of Canada those differ by 20 to 40 m', 'Collars floating above the ground all by the same amount is the sign']],
			['North', 'True, grid or magnetic', ['Magnetic north changes by place, and by year', 'Grid north is where the model’s boxes point', 'Turn every azimuth into grid north, once, and keep the original']],
			['Ground surface', 'The top of the model', ['LiDAR or a drone survey is best. Old contours can be out by metres', 'Blocks above it are air, and lakes and mined-out pits need their own surfaces', 'Every collar should sit on it. Check before you build anything']],
			['Mine grid', 'A local grid turned to run along the ore', ['Sections then cut square across it, with easy numbers', 'Keep the exact sum for going back to UTM', 'The sum gets lost when people leave, so put it in the report']],
		] },
		modelchecks: { label: 'Check', items: [
			['Snapping', 'Does the surface touch the contacts in the holes?', ['Measure the gap between each logged contact and the surface', 'Software often has a tolerance that lets it miss a little', 'More than a few centimetres needs a reason']],
			['Flagging back', 'Code the samples by the shape they fall in', ['Count ore samples outside, and barren ones inside', 'A few percent is normal at ragged edges', 'If it’s 20%, the shape isn’t describing the rock']],
			['Sections and plans', 'Look every 25 m or so, in three directions', ['A model can look fine on section and be nonsense in plan', 'Look halfway between the drill sections, where nothing holds it', 'Use the same colours for holes and shapes']],
			['Thickness', 'Colour the shape by how thick it is', ['Bulges between holes stand out at once', 'So do places where it thins to nothing beside a good hole', 'Nowhere should be much thicker than any hole has seen']],
			['Volume', 'Compare it with a rough sum', ['Average thickness from the holes, times the area', 'Within 10 or 15% is a good sign', 'A big gap usually means a bulge, or a run past the last hole']],
			['Hide a hole', 'Leave one out, rebuild, and see', ['Did the model expect ore there? How thick?', 'Do it for ten holes, and count', 'It tells you how good the model is where nobody’s drilled, and that’s most of it']],
			['Ask a geologist', 'Somebody who didn’t build it', ['Could faults really do that? Would that lens form there?', 'Ask what they’d have drawn before you show them yours', 'The best check there is, and it costs a coffee']],
		] },
		formats: { label: 'File', items: [
			['OMF', 'Open Mining Format', ['Holds holes, surfaces, solids and block models together', 'Made so mining programs could trade with each other, and free to use', 'The best one to ask for, if both sides can open it']],
			['DXF', 'Drawing files, from AutoCAD', ['Nearly everything can open it', 'It carries shapes, with little about what they are', 'Check the units, and that the surface is triangles']],
			['OBJ and STL', 'Triangles, for 3D models of any kind', ['OBJ is plain text: corners, then the triangles that join them', 'STL is made for 3D printing', 'Neither says what its units or its datum are']],
			['CSV block model', 'One row for each block', ['Centre, size, grade, density, rock type and class', 'Anyone can read it, in anything', 'Ask if x, y and z are the middle of the block, or its corner']],
			['Collar, survey and assay', 'Three tables that make the holes', ['Get these, always, and the date they were taken', 'With them, you can test any model', 'A model with no drill data behind it is a picture']],
		] },
		several: { label: 'Way', items: [
			['Each one alone', 'A variogram and an estimate for every metal', ['Simple, and usually fine when all were assayed everywhere', 'Totals can come out wrong: 104% of a rock, or silver where there’s no lead', 'Use the same search for metals that go together']],
			['Ratios', 'Estimate one metal, and the ratio to it', ['Good when one’s nearly always tied to the other', 'Average the ratios with care: weight them by the metal below the line', 'It breaks where the first metal is near zero']],
			['Co-kriging', 'A well-sampled metal helps a poorly sampled one', ['It needs a variogram for each, and one for the pair', 'It pays when one was assayed in far more places', 'If both were assayed in the same places, it changes little']],
			['Scores that don’t overlap', 'Turn the metals into unrelated ones, and back', ['Principal components, or projection pursuit', 'Estimate each new one alone, then undo it', 'Common for iron ore, nickel laterite and lithium clay, where many elements matter']],
		] },
		zones: { label: 'Zone, from the top', items: [
			['Leached cap', 'Rusty rock, with its copper washed out', ['Low copper, and sometimes gold that stayed', 'Usually waste, or a small gold resource', 'Its colour and texture hint at what’s below']],
			['Oxide', 'Green and blue copper minerals', ['Acid dissolves them, so they can be leached on a heap', 'It needs acid-soluble copper assays, besides total copper', 'A different process, so a different recovery and cut-off']],
			['Enriched blanket', 'Chalcocite, where the washed-out copper settled', ['The richest part, and often what pays for the start of the mine', 'Flat-lying, whatever the rock below is doing', 'Its base is hard to pick. Use copper-to-sulphur ratios and the logs']],
			['Primary', 'Chalcopyrite and bornite, as they formed', ['Most of the tonnes, at the lowest grade', 'Goes to a mill. Arsenic or clay can hurt', 'Its edges follow rock types and alteration, and seldom a line']],
		] },
	};
	return { SETS };
})();
