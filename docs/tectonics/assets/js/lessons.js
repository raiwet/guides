// The lessons, in order. Nothing here touches the page.
//   id, title, about     about is the line under its name in the list
//   parts                what's in it, top to bottom: { text }, { heading }, { list } or
//                        { explore, start }: something to play with, from explorers.js
//   check                a question at the end: ask, and choices as [text, isRight, why]
//   practice, tool       the kinds of problem, and the tool, that go with it
const Lessons = (function () {
	const PARTS = [
		{ title: 'Plates and how they move', lessons: [
			{ id: 'plates', title: 'Lithosphere and plates', about: 'What a plate is made of, and what it slides on', parts: [
				{ text: 'The Earth’s outer shell is cold and stiff. It’s called the <b>lithosphere</b>, and it’s broken into about a dozen large <b>plates</b> and many small ones. Below it is the <b>asthenosphere</b>: mantle that’s hot enough to flow, though it’s still solid rock.' },
				{ text: 'A plate isn’t just crust. Under an old ocean, it’s about 7 km of crust on some 90 km of cold mantle. Under an old continent like the Canadian Shield, it can be over 200 km thick.' },
				{ list: ['<b>Oceanic plate:</b> thin, dense, and never very old. It’s made at ridges and lost at trenches.', '<b>Continental plate:</b> thick and buoyant. It’s too light to sink far, so it lasts for billions of years.', '<b>Most plates carry both.</b> The North American plate runs from the west coast to the middle of the Atlantic.'] },
				{ text: 'That difference in lifetime is why this guide is needed. Oceans come and go, and the only lasting record of them is on the continents, mostly in mountain belts.' },
			], check: { ask: 'Where’s the east edge of the plate that Canada is on?', choices: [['In the middle of the Atlantic', true, 'At the Mid-Atlantic Ridge. Coastlines and plate edges are different things.'], ['At the coast of Newfoundland', false, 'The sea floor beside it is part of the same plate.'], ['At the edge of the Shield', false, 'That’s an edge between old and young rock, inside one plate.']] }, practice: ['plates'], tool: 'speed' },
			{ id: 'boundaries', title: 'Plate boundaries', about: 'Divergent, convergent and transform', parts: [
				{ text: 'Nearly all deformation happens where plates meet. There are three kinds of boundary, by how the two sides move.' },
				{ explore: 'set_boundary', start: { which: 'Convergent' } },
				{ text: 'Real boundaries are often a mix. Off Haida Gwaii, plates mostly slide past each other, but they also press together a little. A magnitude 7.8 earthquake there in 2012 was a thrust, caused by that squeeze.' },
				{ text: 'Three plates can meet at a point, a <b>triple junction</b>. One is just off the north end of Vancouver Island, where the Pacific, North American and Explorer plates meet.' },
			], check: { ask: 'Which boundary has no volcanoes to speak of?', choices: [['Transform', true, 'Nothing sinks or rises, so nothing melts.'], ['Divergent', false, 'Mantle rises there and melts.'], ['Convergent, where sea floor sinks', false, 'Water from the sinking plate melts the mantle above.']] }, practice: ['plates'], tool: 'speed' },
			{ id: 'poles', title: 'Poles of rotation', about: 'Why one plate moves at many speeds', parts: [
				{ text: 'On a globe, any movement of a rigid plate is a <b>turn about a point</b>. That point is its <b>pole of rotation</b>, or Euler pole. It has nothing to do with the North Pole, and it can be off the plate altogether.' },
				{ explore: 'euler', start: { away: 60, turn: 0.7 } },
				{ list: ['The whole plate turns by the same <b>angle</b> each year.', 'The <b>distance</b> it covers depends on how far it is from the pole. It’s zero at the pole, and most at 90° away.', '<b>Transform faults follow circles around the pole.</b> That’s how poles were first found.'] },
				{ text: 'So “how fast is this plate?” has no single answer. You need a place, and something to measure against. Speeds are usually given as one plate against its neighbour.' },
			], check: { ask: 'An ocean gets wider toward the south, like a wedge. Where’s the pole of rotation, most likely?', choices: [['To the north', true, 'The opening is smallest near the pole, and grows with distance from it.'], ['To the south', false, 'It would be narrowest there.'], ['In the middle of the ocean', false, 'Then one end would be opening and the other closing.']] }, practice: ['motion'], tool: 'speed' },
			{ id: 'measuring', title: 'Measuring plate motion', about: 'GPS, stripes, scars and magnetism', parts: [
				{ text: 'Each method covers a different span of time. When two of them agree, that’s good evidence that plates have kept a steady pace.' },
				{ explore: 'set_measure', start: { which: 'Magnetic stripes' } },
				{ heading: 'Around the world now' },
				{ explore: 'edge', start: { which: 'Off Vancouver Island' } },
				{ text: 'A quick conversion: <b>1 cm a year is 10 km in a million years</b>. These speeds are averages over about the past 3 million years. GPS gives nearly the same for most plates. India is one that’s a little slower now.' },
			], check: { ask: 'Which method could tell you where Saskatchewan was a billion years ago?', choices: [['Paleomagnetism', true, 'The tilt held in old rock gives its latitude. It can’t give longitude.'], ['Magnetic stripes', false, 'The oldest sea floor is only about 180 million years old.'], ['GPS', false, 'That’s for now.']] }, practice: ['motion'], tool: 'speed' },
			{ id: 'forces', title: 'What drives plates', about: 'Slab pull, ridge push and drag', parts: [
				{ text: 'Plates aren’t carried along like boxes on a conveyor belt. They’re the cold, top part of a mantle that’s slowly turning over, and most of the force comes from <b>the plates themselves</b> sinking.' },
				{ explore: 'set_forces', start: { which: 'Slab pull' } },
				{ text: 'The evidence is in the speeds. Plates with a long edge going down a trench, like the Pacific and Nazca, move at 5 to 10 cm a year. Plates without one, like Eurasia and Africa, move at 1 to 3.' },
				{ text: 'It matters for mountains. Once a continent reaches a trench, the ocean floor that was pulling is used up or breaks off. India has kept going for over 50 million years since, and why it hasn’t stopped is still being worked out.' },
			], check: { ask: 'Why does the Pacific plate move faster than the African plate?', choices: [['Much of its edge is sinking at trenches', true, 'Slab pull is the largest force on a plate.'], ['It’s larger', false, 'Africa’s is large too. Size makes little difference.'], ['It has more ridges', false, 'Africa is nearly surrounded by ridges, and it’s slow.']] }, practice: ['plates'] },
			{ id: 'sinking', title: 'Why oceans sink and continents don’t', about: 'Age, cooling and buoyancy', parts: [
				{ text: 'New sea floor is hot, and lighter than the mantle under it. As it moves away from the ridge it cools, and the plate gets <b>thicker and denser</b>. After some 10 to 30 million years, it’s heavier than what’s below.' },
				{ explore: 'sinks', start: { age: 60 } },
				{ text: 'Continental crust is different. It’s about 35 km thick and made of light rock, at about 2,800 kg/m³ against the mantle’s 3,300. No amount of cooling makes up for that.' },
				{ list: ['<b>Old sea floor</b> sinks steeply. Under the Marianas, it’s nearly vertical.', '<b>Young sea floor</b> sinks at a low angle, and reluctantly. The Juan de Fuca plate off Vancouver Island is under 10 million years old at the trench.', '<b>Thick oceanic plateaus, arcs and continents</b> jam the trench. That’s how mountain belts start.'] },
			], check: { ask: 'Which of these would sink most easily?', choices: [['Sea floor 120 million years old', true, 'It’s had the longest to cool and thicken.'], ['Sea floor 5 million years old', false, 'It’s still warm, and lighter than the mantle.'], ['A continent 2 billion years old', false, 'Its crust is too light, however old it is.']] }, practice: ['plates', 'opening'], tool: 'ocean' },
		] },

		{ title: 'The Wilson cycle', lessons: [
			{ id: 'question', title: 'Wilson’s question', about: 'Did the Atlantic close, and then re-open?', parts: [
				{ text: 'In 1966, a Canadian geophysicist, <b>J. Tuzo Wilson</b>, published a short paper in <i>Nature</i>: “Did the Atlantic close and then re-open?” It started from a puzzle about fossils.' },
				{ list: ['Trilobites in eastern Newfoundland and Nova Scotia are like those of <b>Wales and England</b>.', 'Those in western Newfoundland are like the rest of North America’s, and also like those of <b>northwest Scotland</b>.', 'So the boundary between the two groups isn’t at the Atlantic. It runs <b>through Newfoundland</b>, and through the British Isles.'] },
				{ text: 'His answer: there had been an earlier ocean, in a different place. It closed, joining the continents and raising the Appalachian and Caledonian mountains. When the land split again, the break <b>didn’t follow the old join exactly</b>. Each side kept a piece of the other.' },
				{ text: 'That earlier ocean is now called <b>Iapetus</b>. In the mid-1970s, John Dewey and Kevin Burke named the whole pattern of opening and closing the <b>Wilson cycle</b>. Wilson also explained transform faults and Hawaii’s line of volcanoes.' },
			], check: { ask: 'What did the fossils in Newfoundland show?', choices: [['Its two sides were once on different sides of an ocean', true, 'The join runs down the middle of the island.'], ['Newfoundland was never part of a continent', false, 'Its two sides were part of two different ones.'], ['The Atlantic is older than was thought', false, 'It’s younger. The older ocean was a different one.']] }, practice: ['question'], tool: 'oceans' },
			{ id: 'stages', title: 'The six stages', about: 'From a crack in a continent to a scar', parts: [
				{ text: 'The usual version has six stages. The first three are an ocean <b>opening</b>, and the last three are it <b>closing</b>.' },
				{ explore: 'stage', start: { id: 'rift' } },
				{ text: 'You can see all six somewhere on Earth today, which is how the order was worked out. No one place shows the whole thing: a full cycle takes a few hundred million years.' },
				{ text: 'Each stage leaves its own rocks. Learning which is which lets you read the history of a belt where the ocean is long gone.' },
				{ explore: 'leaves', start: { id: 'mature' } },
			], check: { ask: 'The Pacific and the Atlantic are both wide. What puts them in different stages?', choices: [['The Pacific is ringed by trenches', true, 'It’s losing floor at its edges. The Atlantic’s edges are mostly quiet.'], ['The Pacific is deeper', false, 'Depth goes with the age of the floor, not the stage.'], ['The Atlantic has no ridge', false, 'It has a long one, down the middle.']] }, practice: ['stage', 'leaves'], tool: 'stages' },
			{ id: 'rifting', title: 'Continental rifting', about: 'Stage 1: a continent stretches', parts: [
				{ text: 'A continent can be pulled apart by forces at its edges, or lifted and heated from below by hot mantle. Most rifts have some of both.' },
				{ list: ['The top 10 to 15 km <b>breaks</b> along normal faults. Blocks drop, and a valley forms.', 'Below that, warm rock <b>stretches</b> like taffy.', 'Hot mantle <b>rises</b> to fill the space, and some of it melts.'] },
				{ text: 'Rivers and lakes fill the valley. Gravel piles up against the faults, and finer mud settles in the middle. Beds get <b>thicker toward the fault</b> that was moving as they formed: one of the best clues in an old rift.' },
				{ text: 'East Africa is the place to see it. The Somali side is leaving at about 5 mm a year. Some of its lakes are over a kilometre deep.' },
				{ text: 'A rift can have a lot of magma or hardly any. The <a href="/guides/igneous/">Igneous Guide</a> covers the magma, and the <a href="/guides/structure/">Structure Guide</a> covers the faults.' },
			], check: { ask: 'In a seismic line, a wedge of beds thickens toward a buried fault. What does it say?', choices: [['The fault was moving while the beds were laid down', true, 'The low side kept dropping, so more sediment fit there.'], ['The fault came later', false, 'Then the beds would be the same thickness on both sides, just offset.'], ['The beds were folded', false, 'Folding bends beds without changing how much was laid down.']] }, practice: ['rifting'], tool: 'stages' },
			{ id: 'failed', title: 'Triple junctions and failed rifts', about: 'Why most rifts stop', parts: [
				{ text: 'When a continent breaks over a hot area, it often cracks three ways. <b>Two arms go on to become an ocean, and the third stops.</b> A failed arm that runs inland from the new coast is called an <b>aulacogen</b>.' },
				{ explore: 'riftend', start: { way: 'failed' } },
				{ text: 'Failed rifts are more common than successful ones, and they matter long after. They stay weak, they collect sediment and big rivers, and many hold metals or oil.' },
				{ explore: 'set_triple', start: { which: 'Lake Superior' } },
			], check: { ask: 'Why would a city far from any plate edge, like Ottawa, get earthquakes?', choices: [['It’s on an old failed rift', true, 'Faults from half a billion years ago still slip under today’s stress.'], ['A new ocean is opening there', false, 'Nothing is stretching there now.'], ['It’s above a sinking plate', false, 'The nearest is on the west coast.']] }, practice: ['rifting'], tool: 'cases' },
			{ id: 'young', title: 'A new ocean', about: 'Stage 2: breakup and the first sea floor', parts: [
				{ text: 'As the crust thins to about 10 km or less, the sea gets in. If the opening is narrow and the climate’s dry, seawater dries up again and again and leaves <b>thick salt</b>. It’s found along both sides of the South Atlantic, off Nova Scotia, and under the Red Sea.' },
				{ text: 'Then the continent finally breaks, and basalt fills the gap. From here on, new sea floor forms along a ridge. The surface between rift beds and what’s laid over them is the <b>breakup unconformity</b>, and it dates the start of the ocean.' },
				{ list: ['<b>With a lot of magma:</b> thick wedges of lava dip toward the sea. Norway and east Greenland, and northern Labrador.', '<b>With very little:</b> mantle rock itself is pulled up to the sea floor before any lava forms. It was first drilled off Portugal, and the Grand Banks side matches it.'] },
				{ text: 'The Red Sea is at this stage. It’s about 300 km wide, has true sea floor in the south, and is still tearing in the north.' },
			], check: { ask: 'Thick salt lies on rift gravel, with marine shale on top. What happened?', choices: [['A rift let the sea in, and it dried up many times before it opened wide', true, 'That’s the usual order as an ocean starts.'], ['An ocean was closing', false, 'Salt can form then too, but it wouldn’t lie on rift gravel.'], ['A lake froze', false, 'Ice doesn’t leave kilometres of salt.']] }, practice: ['rifting'], tool: 'ocean' },
			{ id: 'passive', title: 'Passive margins', about: 'Stage 3: quiet edges that sink', parts: [
				{ text: 'Once the ridge has moved away, the edge of the continent has no plate boundary near it. It’s a <b>passive margin</b>. It cools, sinks slowly, and collects sediment for 100 million years or more.' },
				{ list: ['<b>Quartz sandstone</b> on the beach and shelf. It’s been washed until little but quartz is left.', '<b>Limestone</b>, if it’s warm and there’s not much mud.', '<b>Shale</b> farther out, and deep-sea fans at the foot of the slope.'] },
				{ text: 'The pile can reach 10 to 18 km. Off Nova Scotia and Newfoundland, it holds oil and gas.' },
				{ text: 'From about 540 to 180 million years ago, western Canada was a passive margin for much of the time. Those beds are now the Rockies. The flat limestone at Lake Louise’s peaks was laid down on a shelf like the Bahamas.' },
				{ text: 'Passive doesn’t mean safe. In 1929, an earthquake on the slope off the Grand Banks set off an undersea slide and a tsunami, and 28 people died in Newfoundland.' },
			], check: { ask: 'What’s nearly missing from a passive margin’s beds?', choices: [['Volcanic ash and lava', true, 'There’s no plate boundary to melt anything.'], ['Limestone', false, 'Warm shelves have plenty.'], ['Quartz sand', false, 'It’s the usual beach deposit.']] }, practice: ['leaves', 'stage'], tool: 'stages' },
			{ id: 'stretching', title: 'Stretching and subsidence', about: 'How far a margin sank, and why it took so long', parts: [
				{ text: 'In 1978, Dan McKenzie worked out a simple model that’s still the starting point. It has two steps.' },
				{ list: ['<b>At once:</b> the crust gets thinner, so it floats lower. That’s the fast sinking, during the rift.', '<b>Slowly:</b> the mantle that rose is hot. As it cools over 60 million years or more, it gets denser, and the surface keeps sinking.'] },
				{ explore: 'stretch', start: { times: 2, age: 100 } },
				{ text: 'The amount of stretching is the <b>stretching factor</b>, or beta (β). If β is 2, the crust is twice as wide and half as thick. At around 4 to 5, sea floor starts to form.' },
				{ text: 'It works for basins inside continents too, like the North Sea. It works less well for the Williston Basin under Saskatchewan: that basin sank for hundreds of millions of years with little sign of stretching, and why isn’t settled.' },
			], check: { ask: 'A margin stopped stretching 50 million years ago. Why is it still sinking?', choices: [['The mantle under it is still cooling', true, 'It takes over 100 million years to finish.'], ['It’s still stretching', false, 'You were told it stopped. No stretching is needed.'], ['Sea level is rising', false, 'That can add a little, not kilometres.']] }, practice: ['stretching'], tool: 'stretch' },
			{ id: 'starting', title: 'How subduction starts', about: 'Stage 4: the turning point', parts: [
				{ text: 'For an ocean to close, its floor has to start sinking. This is the least understood step of the cycle. Old sea floor is heavy enough, but it’s also <b>stiff and unbroken</b>, and something has to break it.' },
				{ explore: 'set_starting', start: { which: 'It spreads from next door' } },
				{ text: 'The Atlantic already has two trenches, east of the Caribbean and between South America and Antarctica. Both came in from the Pacific side.' },
				{ text: 'In 2024, a team led by João Duarte modelled a third. A small slab under the <b>Strait of Gibraltar</b> has slowed nearly to a stop. In their model it moves out into the Atlantic over the next 20 to 50 million years, and grows. If they’re right, this is what the start of the Atlantic’s closing looks like. It’s a model, and not everyone agrees the slab is still active.' },
			], check: { ask: 'Why don’t the Atlantic’s old, heavy edges just sink?', choices: [['The plate is too strong to break by itself', true, 'It’s dense enough, but cold plate is very stiff.'], ['They’re too light', false, 'At over 150 million years old, that floor is denser than the mantle below.'], ['There’s too much water on them', false, 'Water’s weight presses evenly.']] }, practice: ['closing'], tool: 'ocean' },
			{ id: 'closing', title: 'How an ocean closes', about: 'Arcs, back-arcs and things in the way', parts: [
				{ text: 'An ocean closes when trenches take in floor faster than ridges make it. It’s rarely tidy.' },
				{ list: ['<b>Arcs grow</b> above each sinking plate, on the edge of a continent or out at sea.', '<b>Back-arc basins open</b> behind some of them, so new sea floor forms while the old ocean closes.', '<b>Seamounts, plateaus and slivers of continent</b> arrive at the trench. Some go down, and some are scraped off or stay.', '<b>The ridge itself</b> can reach the trench. Hot mantle then comes up through the gap.'] },
				{ text: 'Look at the southwest Pacific, between Australia and Asia. It has dozens of arcs, basins and small plates, some opening and some closing. Squeeze that shut, and you’d get something like the Appalachians or northern Saskatchewan.' },
				{ explore: 'ocean', start: { speed: 5, age: 80 } },
				{ text: 'At the end, a subduction zone can come apart in pieces. In 2025, seismic images showed that happening off northern Vancouver Island: the sinking plate is tearing, over a length of about 75 km, and the small Explorer plate is breaking away.' },
			], check: { ask: 'While an ocean closes, can new sea floor form in it?', choices: [['Yes, behind arcs and at ridges', true, 'It’s closing as long as more is lost than made.'], ['No. That’s what closing means', false, 'The Pacific has fast ridges, and it’s shrinking.'], ['Only if it reverses', false, 'Both can go on at once.']] }, practice: ['closing', 'opening'], tool: 'ocean' },
			{ id: 'terminal', title: 'The last of an ocean', about: 'Stage 5: small seas, deep sediment', parts: [
				{ text: 'The two edges are never the same shape, so they don’t meet all at once. Corners touch first, and <b>pockets of sea are trapped</b> in the bays between.' },
				{ explore: 'set_remnants', start: { which: 'Eastern Mediterranean' } },
				{ text: 'These last seas fill fast. The first sediment is deep-sea sand and mud, called <b>flysch</b> in older books. As the sea shallows, river and beach beds come next: <b>molasse</b>.' },
				{ text: 'A trapped sea can also dry up. About 6 million years ago, the Mediterranean was cut off from the Atlantic, and up to 2 km of salt formed in it.' },
			], check: { ask: 'Deep-sea mud passes up into river gravel. What does that suggest?', choices: [['A sea was filling as mountains rose beside it', true, 'It’s the usual order in front of a collision.'], ['A rift was opening', false, 'That goes the other way: river beds first, then the sea.'], ['The rock is upside down', false, 'Possible in a mountain belt, so check which way was up. But this order is normal.']] }, practice: ['closing', 'stage'], tool: 'stages' },
			{ id: 'suture', title: 'Sutures', about: 'Stage 6: the line where the ocean was', parts: [
				{ text: 'When the continents meet, the ocean is gone except for scraps. The zone that holds them is a <b>suture</b>.' },
				{ text: 'Some are easy to see. The Indus–Yarlung suture runs for over 2,000 km across southern Tibet, with ophiolite and deep-sea chert along much of it. India’s rock is on one side, and Asia’s is on the other.' },
				{ text: 'Others are hard. In old, deeply worn belts, the scraps may be a few lenses of serpentinite in a shear zone, or nothing at all. Then the suture is drawn where the <b>rocks on each side stop matching</b>: different ages, fossils, isotopes, or zircons in the sand.' },
				{ text: 'There may be several in one belt, since every arc and small continent that joined left its own. In Saskatchewan, no one line is “the” suture of the Trans-Hudson. There are a few candidates, and people still argue about them.' },
			], check: { ask: 'A fault zone has serpentinite and chert in it. What else would you want to call it a suture?', choices: [['Different histories on its two sides', true, 'That’s what shows an ocean was between them.'], ['A large displacement', false, 'Any big fault has that.'], ['A volcano nearby', false, 'It isn’t needed, and by then it’s usually long extinct.']] }, practice: ['proof', 'stage'], tool: 'belt' },
			{ id: 'inheritance', title: 'Inheritance', about: 'Why the same belts are used again', parts: [
				{ text: 'New breaks tend to follow old ones. It’s called <b>tectonic inheritance</b>, and it’s the reason the Wilson cycle repeats in much the same places.' },
				{ explore: 'set_inherit', start: { which: 'Rift faults' } },
				{ text: 'Canada’s east has gone around twice. The Grenville collision, about 1,090 to 980 million years ago, joined it to another continent. It split nearby about 600 million years ago to open Iapetus, closed again to build the Appalachians, and split a third time to open the Atlantic.' },
				{ text: 'For exploration it’s a working rule: <b>the faults most worth mapping are the ones that moved more than once</b>. Many Athabasca uranium deposits sit on Trans-Hudson shear zones that moved again long after.' },
			], check: { ask: 'Why do continents often split near old sutures?', choices: [['The rock there is weaker', true, 'It’s broken, and it was soaked with water when the ocean floor sank.'], ['The crust is youngest there', false, 'Age alone doesn’t make rock weak.'], ['By chance', false, 'It happens too often for that, though there are exceptions.']] }, practice: ['question'], tool: 'cases' },
			{ id: 'exceptions', title: 'Where the cycle is too simple', about: 'Real oceans don’t follow the diagram', parts: [
				{ text: 'The Wilson cycle is a good way to organize what you see. It isn’t a schedule, and few oceans follow it step by step.' },
				{ explore: 'set_exceptions', start: { which: 'It isn’t one ocean' } },
				{ text: 'So use it as a checklist. If you see a stage, ask what should come before it and after it, and go and look. If a stage is missing, it may have been worn away or buried, or it may never have happened.' },
			], check: { ask: 'You find rift beds, then shelf limestone, then nothing more. Did an ocean close here?', choices: [['Not on this evidence', true, 'That’s only the opening half. You’d need arcs, a suture or thrusts.'], ['Yes, since every ocean closes', false, 'It might still be open, as the Atlantic is.'], ['No, it can’t have', false, 'It could have. The evidence may be gone, or nearby.']] }, practice: ['question', 'leaves'], tool: 'belt' },
		] },

		{ title: 'Supercontinents', lessons: [
			{ id: 'supercycle', title: 'The supercontinent cycle', about: 'When nearly all the land was together', parts: [
				{ text: 'Every few hundred million years, most of the Earth’s land has ended up in one <b>supercontinent</b>. Then it’s come apart. It’s related to the Wilson cycle, but it isn’t the same: many oceans open and close in one supercontinent cycle.' },
				{ explore: 'supers', start: { id: 'pangaea' } },
				{ text: 'The gaps are uneven, at roughly 400 to 700 million years. Pangaea is certain, Rodinia and Nuna are widely accepted, and the rest are argued over. The farther back you go, the fewer rocks and magnetic records there are to fit together.' },
				{ text: 'We’re in between. Pangaea has been breaking up for about 180 to 200 million years, and Eurasia, Africa and India are already joining again.' },
			], check: { ask: 'How do the Wilson and supercontinent cycles differ?', choices: [['One’s about one ocean, and the other’s about all the land', true, 'Many Wilson cycles can happen within one supercontinent cycle.'], ['They’re two names for one thing', false, 'They’re linked, but an ocean can close without making a supercontinent.'], ['The Wilson cycle is only for Canada', false, 'It’s named for a Canadian. It works anywhere.']] }, practice: ['supers', 'superages'], tool: 'when' },
			{ id: 'closingways', title: 'Which ocean closes?', about: 'Introversion and extroversion', parts: [
				{ text: 'When a supercontinent breaks up, there are two kinds of ocean: the new one <b>inside</b>, between the pieces, and the old one <b>outside</b>, all around. Which one closes decides how the next supercontinent forms.' },
				{ explore: 'set_closing', start: { which: 'Introversion' } },
				{ text: 'You can test it with isotopes. Arc rock takes on the age of the sea floor that sank. If that floor is <b>younger</b> than the last breakup, it was an inside ocean. If it’s <b>older</b>, it was outside. That’s how Brendan Murphy and Damian Nance compared the Appalachians with the belts of Africa and Brazil.' },
			], check: { ask: 'If the Atlantic closes to form the next supercontinent, that’s called what?', choices: [['Introversion', true, 'It’s the inside ocean, made by the last breakup.'], ['Extroversion', false, 'That would be the Pacific closing.'], ['Inversion', false, 'That’s a basin being squeezed.']] }, practice: ['supers'], tool: 'oceans' },
			{ id: 'sealevel', title: 'Supercontinents and sea level', about: 'Why the sea has come and gone over Saskatchewan', parts: [
				{ text: 'Over hundreds of millions of years, sea level follows the plates. Ice matters more over short times, but it can only move the sea by about 130 to 200 m. Plates can match or beat that, and hold it for tens of millions of years.' },
				{ explore: 'set_sealevel', start: { which: 'Spread out' } },
				{ text: 'Saskatchewan’s layers show it. The sea came in during the Cambrian and stayed for much of the Paleozoic, as the continents were spread out. It mostly left while Pangaea was together: there’s little rock here from about 320 to 170 million years ago. It came back as Pangaea split.' },
				{ text: 'Local ups and downs are mixed into that, so matching beds between continents is needed to tell the world’s sea level from one basin’s. The <a href="/guides/sequence-stratigraphy/">Sequence Stratigraphy Guide</a> goes through how.' },
			], check: { ask: 'Why do seas rise as a supercontinent breaks up?', choices: [['New ridges and young sea floor take up more room', true, 'Young floor is warm and shallow, so water is pushed up onto the land.'], ['The continents shrink', false, 'They stretch a little at the edges, if anything.'], ['More rain falls', false, 'It’s the same water. The basins change shape.']] }, practice: ['supers'], tool: 'when' },
			{ id: 'effects', title: 'Climate, life and the mantle', about: 'What else changes when land gathers', parts: [
				{ explore: 'set_effects', start: { which: 'Climate' } },
				{ text: 'Breakup often comes with <b>large igneous provinces</b>. The one at the start of the Atlantic, about 201 million years ago, covered some 7 million km², including the North Mountain basalt of Nova Scotia. It lines up with the mass extinction at the end of the Triassic.' },
				{ text: 'Be careful with cause and effect, though. The timing of ice ages, extinctions and supercontinents matches in some cases and not in others, and there have only been a few to compare.' },
			], check: { ask: 'Why are zircon ages clustered at certain times?', choices: [['Granite from collisions is more likely to be kept', true, 'More may also have formed. How much is each is debated.'], ['Zircon only forms every few hundred million years', false, 'It forms whenever granite does.'], ['Labs only date certain ages', false, 'Any age can be dated.']] }, practice: ['supers'], tool: 'when' },
			{ id: 'future', title: 'The next supercontinent', about: 'Four ideas for 200 to 300 million years from now', parts: [
				{ text: 'Today’s motions can be run forward with some confidence for perhaps 20 to 50 million years. Africa will close much of the Mediterranean, Australia will press into southeast Asia, and coastal California will slide north past San Francisco.' },
				{ text: 'After that it depends on where new trenches start, and nobody can predict that. So there’s more than one idea.' },
				{ explore: 'set_future', start: { which: 'Novopangaea' } },
				{ text: 'The people who compared them all thought Novopangaea the most likely, as it needs the fewest changes. None can be checked in our lifetimes. They’re useful for testing ideas about how oceans, tides and climate respond.' },
			], check: { ask: 'What would have to happen for the Atlantic to close?', choices: [['Trenches would have to form along its edges', true, 'There are only two short ones now, and perhaps a third starting.'], ['Its ridge would have to speed up', false, 'That would widen it.'], ['Nothing. It’s closing now', false, 'It widens by about 2 to 3 cm a year.']] }, practice: ['supers'], tool: 'oceans' },
			{ id: 'early', title: 'When did plate tectonics start?', about: 'One of geology’s big open questions', parts: [
				{ text: 'Published answers run from over 4 billion years ago to under 1 billion. Part of the reason is that people mean different things: a plate moving at all, one sinking, or a full set of plates like today’s.' },
				{ explore: 'set_early', start: { which: 'Ophiolites' } },
				{ text: 'Many geologists now put a gradual change at about 3,200 to 2,500 million years ago. The mantle was hotter then, perhaps by 100 to 200 °C, so plates would have been weaker and sea-floor crust thicker.' },
				{ text: 'By the time of the Trans-Hudson orogeny, 1,900 to 1,800 million years ago, the record looks much like today’s: passive margins, arcs, back-arcs, a batholith and a collision. It’s one of the oldest belts with <b>a complete Wilson cycle</b>.' },
			], check: { ask: 'Why is blueschist so rare in rock older than about 800 million years?', choices: [['The mantle was hotter, so sinking plates warmed up more', true, 'Blueschist needs cold rock at depth. Some may also have been lost.'], ['There were no oceans', false, 'There were.'], ['It turns into granite with time', false, 'It can be reheated into other rock, but not granite.']] }, practice: ['early'], tool: 'when' },
		] },

		{ title: 'How mountains stand up', lessons: [
			{ id: 'mountains', title: 'Kinds of mountains', about: 'Not every range is a collision', parts: [
				{ text: 'Mountain building is called <b>orogeny</b>, and the belt of rock it makes is an <b>orogen</b>. But high ground can come about in other ways too.' },
				{ explore: 'set_mountains', start: { which: 'Collision' } },
				{ text: 'The shape of the land won’t always tell you which. The Torngats of Labrador and the Rockies are both high and jagged, since ice carved both. The rock tells you: undeformed or ancient rock in one, stacked sheets of younger rock in the other.' },
				{ text: 'And an orogen needn’t have mountains. Most of Saskatchewan’s is flat, and under lakes, forest or farmland.' },
			], check: { ask: 'What’s the difference between an orogen and a mountain range?', choices: [['An orogen is a belt of deformed rock, whether it’s high or not', true, 'Its mountains may have worn away long ago.'], ['An orogen is larger', false, 'It often is, but that isn’t the difference.'], ['There isn’t one', false, 'Northern Saskatchewan has an orogen, and no mountains.']] }, practice: ['mountains'], tool: 'orogenies' },
			{ id: 'roots', title: 'Isostasy and crustal roots', about: 'Why high mountains are mostly below the surface', parts: [
				{ text: 'Crust floats on the denser mantle. The thicker it is, the higher it stands and the deeper its base goes. It’s called <b>isostasy</b>.' },
				{ explore: 'roots', start: { thick: 60 } },
				{ text: 'For every kilometre of height there are <b>5 to 6 km of root</b>. That’s why a range takes so long to wear away: as rock comes off the top, the root rises and replaces most of it.' },
				{ text: 'This was first noticed near the Himalayas, in the 1850s. Surveyors’ plumb lines were pulled toward the mountains by less than they should have been, because the light root cancels part of the pull.' },
				{ heading: 'The exceptions' },
				{ text: 'Some high ground is held up by <b>heat</b> instead: hot, thin plate is buoyant. The Canadian Cordillera is one. Its crust is only 30 to 35 km thick under much of BC, thinner than under Saskatchewan. It stands high because the mantle below is hundreds of degrees hotter.' },
			], check: { ask: 'BC’s crust is thinner than Saskatchewan’s, but BC is higher. Why?', choices: [['Its mantle is hotter, and so more buoyant', true, 'The cold, thick plate under the Shield holds it down.'], ['It’s still being pushed up by glaciers', false, 'Glaciers wear it down.'], ['Isostasy doesn’t work there', false, 'It does. You have to count the whole plate, not only the crust.']] }, practice: ['isostasy'], tool: 'height' },
			{ id: 'shortening', title: 'Shortening and thickening', about: 'How much was squeezed, and where it went', parts: [
				{ text: 'When crust is squeezed from the side, it gets shorter and thicker. If none is lost, the thickness goes up by as much as the width goes down.' },
				{ explore: 'shorten', start: { after: 170 } },
				{ text: 'To measure it, you draw a cross-section, unfold and unstack the beds, and compare the length before and after. That’s a <b>balanced section</b>. The method was worked out in the 1960s in the Alberta Foothills, by Clint Dahlstrom and others, to find oil.' },
				{ list: ['<b>Southern Canadian Rockies:</b> about 200 km of shortening. The beds at Lake Louise formed somewhere near where Salmon Arm is today.', '<b>Bolivian Andes:</b> about 300 km.', '<b>Himalayas:</b> at least 600 to 900 km, just in India’s upper crust.'] },
				{ text: 'These are lower limits. Beds that wore away, or went down with the plate, aren’t counted.' },
			], check: { ask: 'A belt was 400 km wide, and it’s now 250. What’s the shortening?', choices: [['About 38%', true, '150 lost, out of the 400 it started with.'], ['60%', false, 'That’s 150 out of 250. Divide by the width it started with.'], ['63%', false, 'That’s how much is left.']] }, practice: ['shortening'], tool: 'shortening' },
			{ id: 'wedges', title: 'Critical taper', about: 'Why thrust belts are wedge-shaped', parts: [
				{ text: 'Push snow with a plow, and it piles into a wedge. At first it just gets steeper. Once it reaches a certain slope, the whole wedge slides, and it grows without changing shape. Thrust belts and the piles at trenches do the same.' },
				{ explore: 'wedge', start: { base: 0.6, pressure: 0.6 } },
				{ list: ['A <b>weak base</b> (salt, or shale with high water pressure) makes a long, low belt. The Jura and the Zagros slide on salt.', 'A <b>strong base</b> makes a short, steep one.', '<b>Wear rock off the top</b> and the slope drops, so the wedge breaks up inside until it’s steep enough again. That’s how rain can move faults.'] },
				{ text: 'It’s why thrusts usually form in order, <b>younger toward the front</b>: the wedge grows by adding slices at its toe. A fault out of order often means the back of the wedge had to steepen.' },
			], check: { ask: 'Two thrust belts have been squeezed by the same amount. One’s wide and low. What’s different about it?', choices: [['It slides on something weak', true, 'Often salt, or shale with high fluid pressure.'], ['It’s older', false, 'Age alone doesn’t set the shape.'], ['Its rock is heavier', false, 'Weight adds to both the push and the friction, so it nearly cancels.']] }, practice: ['wedges'], tool: 'wedge' },
			{ id: 'anatomy', title: 'Parts of an orogen', about: 'From foreland to hinterland', parts: [
				{ text: 'Most collision belts have the same parts in the same order. Knowing which part you’re in tells you what kind of rock, structure and ore to expect.' },
				{ explore: 'anatomy', start: { part: 'thrusts' } },
				{ list: ['<b>Foreland:</b> the side that thrusts move toward. <b>Hinterland:</b> the inside, behind them.', '<b>Vergence:</b> which way it all leans. The Rockies verge east.', '<b>Thin-skinned:</b> only the sedimentary cover is stacked. <b>Thick-skinned:</b> basement too.'] },
				{ text: 'Going from foreland to core, rock comes from deeper and deeper: beds that were never hot, then slate, schist, and gneiss that partly melted. In a very old belt like the Trans-Hudson, only the deep part is left.' },
			], check: { ask: 'You walk from flat beds, through stacked limestone, into slate and then gneiss. Which way are you going?', choices: [['Toward the core of the belt', true, 'The rock was buried deeper and deeper.'], ['Out to the foreland', false, 'It goes the other way: gneiss, slate, limestone, flat beds.'], ['Along the belt', false, 'Along its length, the rock stays much the same.']] }, practice: ['anatomy'], tool: 'orogenies' },
			{ id: 'forelands', title: 'Foreland basins', about: 'Mountains bend the plate beside them', parts: [
				{ text: 'A mountain belt is a load on the plate it’s pushed onto. The plate <b>bends</b>, like a diving board, and a trough forms in front. It fills with what’s worn off the mountains.' },
				{ explore: 'basin', start: { stiff: 50, high: 3 } },
				{ text: 'The Western Canada Sedimentary Basin is one, in its upper part. From about 155 million years ago, the growing Cordillera pushed Alberta down by up to about 5 km. It fades out to the east, and southern Saskatchewan is near its far edge.' },
				{ list: ['Beds are <b>thickest beside the mountains</b> and thin away from them.', 'Each pulse of thrusting drops the basin and lets the sea or mud in. In quiet times, sand spreads out.', 'The <b>forebulge</b>, beyond the basin, rises a little, so beds are thin or missing there.', 'It buries older beds, and heats them. That made Alberta’s oil and gas.'] },
			], check: { ask: 'Where would you drill to find the thickest Cretaceous rock in Alberta?', choices: [['Just east of the Foothills', true, 'The plate was bent down the most beside the load.'], ['Near the Saskatchewan border', false, 'It’s thinner there.'], ['It’s the same everywhere', false, 'It’s a wedge.']] }, practice: ['forelands'], tool: 'basin' },
			{ id: 'climate', title: 'Rain, ice and uplift', about: 'How weather shapes mountain belts', parts: [
				{ text: 'Erosion isn’t only what happens to mountains afterward. By taking weight off in one place, it <b>changes where rock rises</b>.' },
				{ explore: 'set_climate', start: { which: 'Himalayan front' } },
				{ heading: 'Three things people mix up' },
				{ list: ['<b>Uplift of the surface:</b> the land gets higher.', '<b>Uplift of rock:</b> rock moves up, compared with sea level.', '<b>Exhumation:</b> rock gets closer to the surface.'] },
				{ text: 'If rock rises 5 km and 5 km is worn off, there’s been exhumation, and no change in height at all. An age from a cooling mineral gives exhumation, and says nothing directly about how high the land was. The <a href="/guides/geomorphology/">Geomorphology Guide</a> has more on wearing down.' },
			], check: { ask: 'Rock rises at 5 mm a year, and erosion takes off 5 mm a year. What happens to the height?', choices: [['Nothing', true, 'It’s in balance, though deep rock keeps coming up.'], ['It goes up 5 mm', false, 'All of that’s being worn off.'], ['It goes down', false, 'Only if erosion were faster.']] }, practice: ['uplift'], tool: 'exhumation' },
			{ id: 'heightlimit', title: 'How high can mountains get?', about: 'Strength, erosion and gravity', parts: [
				{ text: 'Mount Everest is 8,849 m, and no range on Earth goes much higher. Several limits come in at about the same height.' },
				{ explore: 'set_limits', start: { which: 'Strength' } },
				{ text: 'Single peaks can stand higher than the average, because the plate is stiff enough to carry them. For whole plateaus, Tibet and the Altiplano suggest a ceiling of about 4 to 5 km. Past that, thickening moves to the edges, and the belt grows wider.' },
				{ text: 'From its base on the sea floor, Hawaii’s Mauna Kea is over 9 km tall. It’s held up by a stiff plate, which it’s bending.' },
			], check: { ask: 'India keeps pushing north. Why doesn’t Tibet get much higher?', choices: [['Its deep crust is hot and weak, so it spreads sideways', true, 'The plateau grows outward, and stretches east to west.'], ['India has stopped', false, 'It’s still coming, at about 4 cm a year.'], ['Rain wears it down', false, 'Most of Tibet is dry, and hardly wears at all.']] }, practice: ['mountains'], tool: 'height' },
			{ id: 'collapse', title: 'Orogenic collapse', about: 'Mountains that fall apart sideways', parts: [
				{ text: 'Thick, hot crust is weak. When the push slows, or even while it’s still going, high ground <b>spreads under its own weight</b>. Normal faults cut through a belt that was built by thrusts.' },
				{ explore: 'set_collapse', start: { which: 'Core complexes' } },
				{ text: 'Southern British Columbia did this from about 58 to 48 million years ago. The Columbia Mountains had been thickened for over 100 million years. As the plates offshore changed, it stretched, and rock from 20 km or more down came up in domes such as Valhalla, near the Slocan Valley.' },
				{ text: 'That’s one way deep rock gets to the surface. The others are erosion, and buoyancy after a slab breaks off.' },
			], check: { ask: 'What kind of fault shows that a mountain belt collapsed?', choices: [['A gently dipping normal fault', true, 'It drops young or shallow rock onto deep rock.'], ['A thrust', false, 'Thrusts build it up.'], ['A transform', false, 'That’s a plate boundary, sliding sideways.']] }, practice: ['collapse'], tool: 'exhumation' },
			{ id: 'lifetime', title: 'How long mountains last', about: 'Wearing down a root', parts: [
				{ text: 'The higher and steeper the land, the faster it wears. So mountains lose height quickly at first, then ever more slowly.' },
				{ explore: 'wear', start: { high: 4, age: 60 } },
				{ text: 'In this simple model, height halves about every 30 million years, and it takes about 6.6 km of erosion to lose 1 km of height. To wear a Himalayan belt flat, you’d take off some 25 to 35 km of rock. That’s why gneiss from that depth is at the surface around La Ronge.' },
				{ text: 'Real belts don’t follow it exactly. The Appalachians and Urals are still 1 to 2 km high in places after 250 million years, longer than the model allows. Dense roots, hard rock, and gentle lifting from the mantle have all been suggested.' },
			], check: { ask: 'Gneiss at the surface formed at 25 km. How did it get there?', choices: [['Rock above it wore off or slid off, and the root rose', true, 'Mostly erosion, over tens of millions of years, with the root floating up to match.'], ['It was pushed up through the crust', false, 'It doesn’t punch through. What’s on top has to go.'], ['The surface sank', false, 'That would leave it deeper.']] }, practice: ['isostasy', 'uplift'], tool: 'height' },
		] },

		{ title: 'Kinds of orogeny', lessons: [
			{ id: 'kinds', title: 'Accretionary and collisional', about: 'Six ways to build a belt', parts: [
				{ text: 'Belts are split into two large groups. <b>Collisional</b> ones end when two continents meet. <b>Accretionary</b> ones grow at the edge of an ocean that stays open, by adding arcs, sediment and slivers. Within those, there are several kinds.' },
				{ explore: 'belt', start: { id: 'andean' } },
				{ text: 'One belt can be several kinds over its life. The Trans-Hudson was accretionary for about 100 million years, then collisional. The Himalayas had an Andean-type edge along southern Tibet before India came.' },
				{ text: 'The kind matters for ore. Accretionary belts hold most of the world’s copper and much of its gold. Pure collisions are poorer, apart from tin, tungsten and some gold.' },
			], check: { ask: 'The Canadian Cordillera has never met another continent. What kind of belt is it?', choices: [['Accretionary', true, 'It grew by adding arcs and terranes, and the Pacific’s still there.'], ['Collisional', false, 'Small blocks collided, but not a continent.'], ['It isn’t an orogen', false, 'It’s one of the best-studied there is.']] }, practice: ['kinds'], tool: 'orogenies' },
			{ id: 'andean', title: 'Andean-type mountains', about: 'High mountains with no collision', parts: [
				{ text: 'The Andes are nearly 7 km high, and nothing has hit South America. Sea floor has sunk under it for about 200 million years. For the first half of that, the edge was mostly stretched, not squeezed.' },
				{ explore: 'tale_andes', start: { which: 'The plateau rises' } },
				{ text: 'What changed? South America began moving west, over the trench. Whether an arc edge is squeezed or stretched depends mostly on <b>whether the upper plate moves toward the trench or away</b>, and on how fast the slab sinks.' },
				{ text: 'Most of the thickening is from shortening, not from added magma. Magma adds perhaps a tenth to a third, depending on the place.' },
			], check: { ask: 'What makes an arc’s edge squeeze rather than stretch?', choices: [['The upper plate moving toward the trench', true, 'If it moves away, or the trench rolls back, the edge stretches.'], ['A larger volcano', false, 'Volcanoes come from the sinking plate’s water.'], ['A deeper ocean', false, 'Depth by itself doesn’t squeeze anything.']] }, practice: ['kinds'], tool: 'orogenies' },
			{ id: 'terranes', title: 'Terranes', about: 'Belts put together from pieces', parts: [
				{ text: 'A <b>terrane</b> is a block of crust with its own history, separated from its neighbours by faults. The idea came from Alaska and British Columbia in the 1970s, where rocks side by side made no sense together.' },
				{ explore: 'set_terranes', start: { which: 'Wrangellia' } },
				{ heading: 'How to tell when two were joined' },
				{ list: ['<b>Beds that lie across both</b>, or gravel from one lying on the other: joined by then.', '<b>A pluton that cuts the fault between them</b>: joined before it.', '<b>Shared fossils, isotopes or magnetism</b> from some age on: near each other by then.'] },
				{ text: 'Be careful with the word “exotic”. Many of BC’s terranes grew not far offshore, more like Japan than like a visitor from across the Pacific. How far each came is still argued over.' },
			], check: { ask: 'A granite 170 million years old cuts the fault between two terranes. What does that tell you?', choices: [['They were joined by 170 million years ago', true, 'The granite can’t cross a fault that’s still moving a lot. It’s a youngest limit.'], ['They were joined at exactly 170', false, 'It could have been much earlier.'], ['The terranes are 170 million years old', false, 'They’re older than the fault, which is older than the granite.']] }, practice: ['terranes'], tool: 'terms' },
			{ id: 'arccollision', title: 'Arc–continent collision', about: 'How sea floor gets on top of a continent', parts: [
				{ text: 'If an ocean’s floor sinks <b>away</b> from a continent, under an arc out at sea, the continent is dragged along behind it. Sooner or later its edge reaches the trench.' },
				{ explore: 'belt', start: { id: 'arc' } },
				{ text: 'The thin edge goes down some way, then its buoyancy stops it. The front of the arc plate, which may be young sea floor, is left lying on the continent’s shelf. That’s how most large <b>ophiolites</b> got onto land. It’s called <b>obduction</b>.' },
				{ text: 'Western Newfoundland shows it well. In Gros Morne, mantle and sea floor from Iapetus sit on limestone from North America’s old shelf. It happened about 470 million years ago.' },
				{ text: 'Afterward, a new trench often starts on the far side of the arc, dipping the other way. That’s <b>polarity reversal</b>, and it turns a quiet coast into an active one.' },
			], check: { ask: 'Ophiolite lies on shelf limestone. Which plate was going down?', choices: [['The one with the continent', true, 'Its edge went under the ocean plate, which was left on top.'], ['The one with the ophiolite', false, 'Then it would have gone under, and mostly been lost.'], ['Neither', false, 'Something has to go under for one to end up on the other.']] }, practice: ['kinds', 'proof'], tool: 'belt' },
			{ id: 'continental', title: 'Continental collision', about: 'When neither side will sink', parts: [
				{ text: 'When two continents meet, the ocean floor in front is gone, and both sides are buoyant. One is pushed under the other for a while. Then the crust stacks up in slices.' },
				{ list: ['<b>First 10 million years:</b> the thin edge goes down, sometimes over 100 km, and some comes back as eclogite. Deep-sea beds are thrust.', '<b>10 to 30 million years:</b> the crust thickens and heats. Kyanite, then sillimanite, grows. Mudstone melts into pale granite.', '<b>After that:</b> the belt widens, spreads and wears down. If it’s large and hot, a plateau forms.'] },
				{ text: 'Heat lags behind because rock conducts it slowly. So the <b>hottest time is well after the first contact</b>, and often as the rock is already rising. The <a href="/guides/metamorphic/">Metamorphic Guide</a> has these paths.' },
				{ text: 'Geologists sort these belts by size and heat: <b>small and cold</b>, like the Pyrenees, or <b>large and hot</b>, like Tibet and the Grenville. The large ones have a weak, flowing middle, and behave quite differently.' },
			], check: { ask: 'Zircon rims in gneiss from a collision belt are 1,810 million years old. When did the collision start?', choices: [['Probably 10 million years or more earlier', true, 'The rims date heating, which lags behind.'], ['Exactly 1,810', false, 'That’s when it was hot, not when the continents met.'], ['Later than 1,810', false, 'The burial that heated it had to come first.']] }, practice: ['kinds', 'timing'], tool: 'orogenies' },
			{ id: 'intraplate', title: 'Mountains inside continents', about: 'A push felt from far away', parts: [
				{ text: 'Stress carries through stiff plates. Where there’s a weak spot, mountains can rise over 1,000 km from the nearest plate edge.' },
				{ explore: 'belt', start: { id: 'inversion' } },
				{ list: ['<b>Tien Shan, Central Asia:</b> over 7 km high, and squeezed by India’s push from far to the south. It’s rebuilt on a belt about 300 million years old.', '<b>Wyoming’s Rockies:</b> blocks of basement, lifted about 80 to 40 million years ago. The usual explanation is a slab that slid along flat underneath.', '<b>Pyrenees:</b> a rift between France and Spain, squeezed shut.'] },
				{ text: 'The Canadian Rockies aren’t like Wyoming’s. In Canada, the sheets are sedimentary beds, peeled off basement that stayed flat below. South of about Helena, the basement itself is broken.' },
				{ text: 'Small versions are in the Prairies. Faults in the Shield below have moved a few metres to tens of metres, again and again, and bent the beds above.' },
			], check: { ask: 'Which would you expect to find in the Tien Shan, but not in a suture?', choices: [['Young basins between uplifted blocks, with no young ophiolite', true, 'No ocean closed there recently. An old belt was squeezed again.'], ['Fresh sea floor', false, 'There was no ocean there at the time.'], ['A trench', false, 'It’s in the middle of a continent.']] }, practice: ['kinds'], tool: 'cases' },
			{ id: 'oblique', title: 'Oblique collision', about: 'Sliding and squeezing at once', parts: [
				{ text: 'Plates hardly ever meet square on. Any sideways part has to go somewhere, and it’s often taken up on a <b>strike-slip fault</b> behind the front of the belt, while thrusts take the rest.' },
				{ explore: 'belt', start: { id: 'oblique' } },
				{ text: 'New Zealand’s Alpine Fault slips about 27 mm a year sideways, and up to about 10 mm a year upward. The rock lifted beside it has come from about 20 km in a few million years.' },
				{ text: 'British Columbia has large ones. The Tintina and Northern Rocky Mountain Trench faults moved about 430 to 490 km, mostly in the Eocene. Outer parts of BC may have moved farther. Magnetism suggests up to 3,000 km (the “Baja BC” idea), and most of the mapped geology suggests well under 1,000. It’s been argued over for 50 years.' },
				{ text: 'For mapping, it means a cross-section alone isn’t enough. Rock can have moved <b>in or out of your page</b>.' },
			], check: { ask: 'Why can’t you balance a cross-section across a large strike-slip fault?', choices: [['Rock has moved in or out of the section', true, 'What’s beside the fault now wasn’t beside it before.'], ['The fault is too steep to draw', false, 'It’s easy to draw. It’s the matching that fails.'], ['The beds melted', false, 'Not usually.']] }, practice: ['kinds'], tool: 'cases' },
			{ id: 'slabs', title: 'Breakoff, peeling and flat slabs', about: 'What happens below decides what happens above', parts: [
				{ text: 'Much of what a mountain belt does late in its life comes from below. You can’t see it directly, but earthquake waves show old slabs in the mantle, and magma and uplift show when things changed.' },
				{ explore: 'set_slabs', start: { which: 'Slab breakoff' } },
				{ text: 'Clues in the rock: a short burst of magma along a line, potassium-rich and soon after the collision, suggests <b>breakoff</b>. Fast uplift over a wide area, with basalt, suggests the <b>root peeled away</b>. A gap in volcanoes with squeezing far inland suggests a <b>flat slab</b>.' },
				{ text: 'These are explanations that fit, not proof. Many belts have had more than one of them suggested for the same evidence.' },
			], check: { ask: 'Volcanoes stop for 20 million years, and thrusts appear 800 km inland. What’s a likely cause?', choices: [['The slab went flat', true, 'It cuts off the hot mantle that melts, and drags on the plate above.'], ['The slab broke off', false, 'That usually gives a burst of magma, not a gap.'], ['The trench rolled back', false, 'That stretches the upper plate.']] }, practice: ['slabs'], tool: 'terms' },
		] },

		{ title: 'Reading an old orogen', lessons: [
			{ id: 'proof', title: 'Evidence of a lost ocean', about: 'Sea floor, cold rock and mismatched sides', parts: [
				{ text: 'Say you’re mapping in the Shield. How would you show that an ocean once ran through it? No one rock proves it. You need several kinds of evidence along the same line.' },
				{ explore: 'set_proof', start: { which: 'Ophiolite' } },
				{ text: 'In very old belts, expect less. Blueschist has usually been reheated into something else, and ophiolites are in pieces. You may have to rely on what each side was doing: a <b>quiet margin on one side and an arc on the other</b>, at the same time, means there was a plate edge between them.' },
				{ text: 'That’s the case in Saskatchewan. The Wollaston Domain has quartzite and carbonate from a margin. The Flin Flon and Glennie domains have arcs. Between them is the ocean that isn’t there.' },
			], check: { ask: 'What’s the strongest single sign of a sinking plate?', choices: [['Blueschist', true, 'Only cold rock taken deep and fast makes it.'], ['Granite', false, 'It forms in many settings.'], ['Folded beds', false, 'They only show squeezing.']] }, practice: ['proof'], tool: 'belt' },
			{ id: 'provenance', title: 'Detrital zircon', about: 'Sand that says which continent it came from', parts: [
				{ text: 'Zircon grains survive weathering, rivers and burial. Date a hundred or more from one sandstone, and the ages show <b>which rocks were being worn down</b> upstream.' },
				{ explore: 'sand', start: { which: 'shield' } },
				{ text: 'That’s how blocks in the Appalachians were matched to where they came from. Avalonia’s sand has a large peak near 600 million years, which North America lacks.' },
				{ explore: 'set_zircons', start: { which: 'When did they meet?' } },
				{ heading: 'Traps' },
				{ list: ['<b>Old sand gets reused.</b> A grain can go through several sandstones, so its age says where it was first, not where it came from last.', '<b>Some rock has little zircon.</b> Basalt and limestone hardly show up.', '<b>Too few grains</b> can miss a source. With 60, you could miss one that makes up 5%.'] },
			], check: { ask: 'A sandstone’s youngest zircons are 1,850 million years old. How old is the sandstone?', choices: [['1,850 million years, or younger', true, 'It can’t be older than the grains in it.'], ['Exactly 1,850', false, 'Only if the grains came straight from a volcano.'], ['Older than 1,850', false, 'The grains had to exist first.']] }, practice: ['provenance'], tool: 'when' },
			{ id: 'paleomag', title: 'Magnetism and fossils', about: 'Working out how far apart things were', parts: [
				{ text: 'Magnetic grains lock in the tilt of the Earth’s field when a rock forms. The tilt depends on latitude, so it gives the <b>width of an ocean from north to south</b>.' },
				{ explore: 'tilt', start: { latitude: 30 } },
				{ list: ['It gives <b>latitude, not longitude</b>. An ocean that ran north to south can be missed.', 'You need to know which way was level when it formed. Tilted lava needs correcting, and granite often can’t be.', 'Heating can reset it. In a mountain belt, that’s common.'] },
				{ text: 'Fossils fill in some of that for the past 540 million years. Animals of shallow seas can’t cross deep water, so two shores with different ones were far apart. When they become alike, the ocean was narrow enough for young ones to drift across, perhaps 1,000 km or so.' },
				{ text: 'For the Precambrian there are no useful shells, so it’s magnetism, matching rock belts, and dyke swarms that line up when the pieces are put back.' },
			], check: { ask: 'Two blocks have the same magnetic latitude. Were they together?', choices: [['Not necessarily', true, 'They could have been on opposite sides of the world at the same latitude.'], ['Yes', false, 'Magnetism can’t tell you longitude.'], ['No', false, 'They might have been. It just isn’t enough.']] }, practice: ['provenance'], tool: 'magnetism' },
			{ id: 'timing', title: 'Dating an orogeny', about: 'What to date, and what it really tells you', parts: [
				{ text: 'An orogeny isn’t one event with one age. The ocean ends, the edges meet, rock is buried, heats, slips, melts and cools, over 20 to 100 million years. Each mineral dates one of those.' },
				{ explore: 'set_clocks', start: { which: 'The start of the collision' } },
				{ text: 'So when a paper says “the orogeny is 1.84 to 1.80 Ga”, look for what was dated. In the Trans-Hudson, those numbers are mostly peak heating and melting. Contact came a little earlier.' },
				{ explore: 'alive', start: { age: 1850 } },
			], check: { ask: 'You want the age when two plates first touched. What’s best to date?', choices: [['The first sand with grains from the other side', true, 'It’s direct evidence that they were close.'], ['Garnet in gneiss', false, 'It dates burial and heating, which come later.'], ['An undeformed granite', false, 'It dates the end.']] }, practice: ['timing', 'order'], tool: 'when' },
			{ id: 'metals', title: 'Ore through the cycle', about: 'What forms at each stage', parts: [
				{ text: 'Each stage of the Wilson cycle has its own ore deposits. So working out the stage is a first step in deciding what to look for.' },
				{ explore: 'set_metals', start: { which: 'Collision' } },
				{ text: 'What survives matters as much as what forms. Porphyry copper forms 1 to 5 km down in high mountains, so it’s usually worn away within 100 million years or so. Massive sulphides on the sea floor last only if they’re caught in a collision. Deeper gold and nickel are more likely to be left in old belts.' },
				{ text: 'That’s why the Shield has gold, nickel and zinc, and BC has porphyry copper. The <a href="/guides/mineral-systems/">Mineral Systems Guide</a> goes into how to choose a district, and the <a href="/guides/deposit/">Deposit Guide</a> has each kind.' },
			], check: { ask: 'Why is there little porphyry copper in Saskatchewan’s Shield?', choices: [['It forms shallow, and the shallow part has worn away', true, 'It probably did form there, 1.9 billion years ago.'], ['There were never any arcs', false, 'There were several.'], ['Copper didn’t exist yet', false, 'It’s as old as the Earth.']] }, practice: ['metals'], tool: 'stages' },
			{ id: 'practicebelt', title: 'Putting it together', about: 'A way to work through an unfamiliar belt', parts: [
				{ text: 'When you’re handed a map of a belt you don’t know, go through the same questions in order.' },
				{ list: ['<b>What’s on each side?</b> Two old continents, or one and an ocean?', '<b>Is there a quiet margin?</b> Quartzite and carbonate show the shoreline of the plate that went down.', '<b>Where are the arcs?</b> They were on the plate that stayed up.', '<b>Is there anything from the sea floor between?</b> That’s your best guess at a suture.', '<b>Which way does it lean?</b> Thrusts carry rock toward the foreland.', '<b>What’s dated?</b> Put arcs, sediment, heating and late granite in order.', '<b>How deep are you?</b> The grade of the rock says how much has worn off.', '<b>What moved again?</b> Look for faults that cut younger rock.'] },
				{ text: 'Then write down at least <b>two histories that fit</b>, and what would tell them apart. For most Precambrian belts, there’s more than one still standing.' },
				{ text: 'The <b>Read a belt</b> tool goes through the evidence and says which stages you have, and what’s missing.' },
			], check: { ask: 'You find arcs on one side, and quartzite and marble on the other. Which side went down the trench?', choices: [['The side with quartzite and marble', true, 'Arcs form on the plate that stays up. The quiet margin arrives from the other side.'], ['The side with arcs', false, 'The sinking plate doesn’t get arc volcanoes. The one above does.'], ['You can’t tell', false, 'This is one of the better clues, though ages have to match.']] }, practice: ['proof', 'leaves'], tool: 'belt' },
		] },

		{ title: 'Canada’s orogens', lessons: [
			{ id: 'canadabelts', title: 'Canada from west to east', about: 'Old in the middle, younger at the edges', parts: [
				{ text: 'Canada is a set of orogens around an old core. In general they get <b>younger outward</b>: Archean and Paleoproterozoic in the middle, then the Grenville, then the Appalachians, Arctic and Cordillera around the edges.' },
				{ explore: 'canada', start: { part: 'plains' } },
				{ text: 'The old core is <b>Laurentia</b>. It was joined up by about 1,800 million years ago and has never come fully apart since, though pieces have been added and lost at its edges.' },
				{ text: 'For what’s in each part of the Shield, see <a href="/geology/provinces/">Geologic Provinces</a>. This section is about how the pieces came together.' },
			], check: { ask: 'Why are Canada’s youngest mountains at its edges?', choices: [['New crust was added around an old core', true, 'The middle has been too thick, cold and strong to be rebuilt.'], ['The middle was never mountains', false, 'It was, more than once. They’ve worn flat.'], ['Ice flattened the middle', false, 'Ice took off tens of metres. The mountains were gone long before.']] }, practice: ['canada'], tool: 'orogenies' },
			{ id: 'saskatchewan', title: 'Saskatchewan’s lost mountains', about: 'The Trans-Hudson, from ocean to roots', parts: [
				{ text: 'About 1,800 million years ago, a mountain belt crossed what’s now Saskatchewan. It ran from the Dakotas, through Flin Flon and La Ronge, and across Hudson Bay to Baffin Island and Quebec. It may have been as large as the Himalayas.' },
				{ explore: 'tale_sask', start: { which: 'Collision' } },
				{ text: 'It’s a full Wilson cycle: a rift, a quiet margin, an ocean, arcs, a batholith, a collision and erosion. Three old continents met in it: the <b>Hearne</b> to the northwest, the <b>Superior</b> to the southeast, and the small <b>Sask</b> craton between, now almost entirely hidden.' },
				{ text: 'About 20 to 25 km has worn off since. The <a href="/guides/trans-hudson/">Trans-Hudson Guide</a> goes through it step by step. For what each domain is, see <a href="/geology/domains/">Geologic Domains</a>.' },
			], check: { ask: 'Which of Saskatchewan’s rocks were on the quiet edge of the Hearne craton?', choices: [['The Wollaston Domain’s quartzite and graphite gneiss', true, 'Beach sand and black mud, later heated and folded.'], ['The Flin Flon Domain’s lavas', false, 'They formed in arcs, out in the ocean.'], ['The Athabasca sandstone', false, 'It came after the mountains had worn down.']] }, practice: ['saskatchewan'], tool: 'cases' },
			{ id: 'casessask', title: 'Saskatchewan places', about: 'Where to see each step', parts: [
				{ text: 'Every stage has a place you could visit, though some need a float plane. Under the south, it’s only seen in drill core and on magnetic maps.' },
				{ explore: 'cases_casessask', start: { which: 'Wathaman Batholith' } },
				{ text: 'The Shield’s edge crosses the province near La Ronge. South of it, the same belt carries on under the prairie, up to about 3 km down near Estevan. Its faults still affect the beds above, and its granite heats the water that geothermal projects are after.' },
			], check: { ask: 'What’s under the flat beds at Regina?', choices: [['Gneiss and granite of the Trans-Hudson Orogen', true, 'About 2 km down.'], ['Sea floor', false, 'There are scraps of it in the orogen, but it isn’t the main rock.'], ['The Rocky Mountains', false, 'They end hundreds of kilometres west.']] }, practice: ['cases-casessask', 'saskatchewan'], tool: 'cases' },
			{ id: 'shield', title: 'Joining the Shield', about: 'Seven large pieces in under a billion years', parts: [
				{ text: 'The Shield is several <b>cratons</b> joined by belts. Each craton is itself made of smaller pieces that joined earlier.' },
				{ explore: 'tale_shield', start: { which: 'Superior joins up' } },
				{ text: 'The busiest time was from about 2,000 to 1,770 million years ago, when most of the cratons came together. The same happened on other continents, as Nuna formed.' },
				{ text: 'The Superior’s strips, about 2,700 million years old, are one of the best cases for plate tectonics that early. Seismic lines across them show what looks like an old slab frozen in the mantle.' },
			], check: { ask: 'Which joined first?', choices: [['The strips within the Superior craton', true, 'About 2,720 to 2,680 million years ago.'], ['The Superior and the Hearne', false, 'That was the Trans-Hudson, about 1,840 to 1,800.'], ['The Grenville and the Superior', false, 'The Grenville came last, about 1,090 to 980.']] }, practice: ['canada', 'order'], tool: 'orogenies' },
			{ id: 'grenville', title: 'The Grenville', about: 'Roots of a Himalayan-size belt', parts: [
				{ text: 'From Lake Huron to Labrador, there’s a belt of gneiss that was once 20 to 35 km down. It’s part of a chain that went on to Texas and Mexico, and has matching pieces in Scandinavia and South America. It was part of <b>Rodinia</b> coming together.' },
				{ explore: 'tale_grenville', start: { which: 'Ottawan' } },
				{ text: 'Its northwest edge, the <b>Grenville Front</b>, is one of the sharpest boundaries in the Shield. Near Sudbury, you can cross from barely heated rock to deep gneiss in a few kilometres.' },
				{ text: 'Toby Rivers, of Memorial University, has argued that it had a wide, high plateau that later collapsed, as Tibet may one day. Pieces of the plateau’s cooler lid were dropped down beside hot gneiss.' },
			], check: { ask: 'What’s the Grenville Front?', choices: [['The edge of the belt, where deep rock was pushed northwest over older crust', true, 'It’s a zone of thrusts, a few kilometres wide.'], ['The coast of an old ocean', false, 'The ocean was far to the southeast.'], ['A line of glacial hills', false, 'It’s in bedrock, about a billion years old.']] }, practice: ['canada'], tool: 'orogenies' },
			{ id: 'appalachians', title: 'The Appalachians', about: 'Four arrivals in Atlantic Canada', parts: [
				{ text: 'This is the belt that gave Wilson the idea. In Canada, no large continent hit head-on. Arcs and three small continents arrived, one after another: <b>Ganderia, Avalonia and Meguma</b>. All three had split from the edge of Gondwana.' },
				{ explore: 'tale_appalachian', start: { which: 'Taconic' } },
				{ text: 'Newfoundland is a full cross-section, from west to east: North America’s shelf, Iapetus’s arcs and sea floor in the middle, then Ganderia, and Avalonia around St. John’s.' },
				{ text: 'Dates for each orogeny differ by 10 to 20 million years between authors and along the belt, because each block arrived at different places at different times.' },
			], check: { ask: 'St. John’s and Corner Brook are on one island. What about 550 million years ago?', choices: [['They were on opposite sides of an ocean', true, 'Corner Brook was on North America’s edge, and St. John’s was near Gondwana.'], ['Both were in North America', false, 'Only the west was.'], ['Neither existed', false, 'Both have rock that old.']] }, practice: ['canada', 'question'], tool: 'oceans' },
			{ id: 'arctic', title: 'The Arctic', about: 'Folded twice, 300 million years apart', parts: [
				{ text: 'The Arctic Islands hold a quiet margin, a folded belt, a deep basin on top of it, and then a second belt that reused the first. It’s one of Canada’s clearest cases of inheritance.' },
				{ explore: 'tale_arctic', start: { which: 'Ellesmerian' } },
				{ text: 'What hit it in the Devonian isn’t settled. Whatever lay to the north has since moved away, as the Arctic Ocean opened.' },
				{ text: 'The second time was different. No ocean closed. Greenland was squeezed north between two arms of the opening North Atlantic, and pushed into Ellesmere. When spreading west of Greenland stopped, so did the mountains.' },
			], check: { ask: 'Why did the Eurekan mountains stop growing?', choices: [['Greenland stopped moving north', true, 'Spreading in the Labrador Sea and Baffin Bay ended about 35 million years ago.'], ['They ran out of rock', false, 'It’s force that runs out.'], ['Ice covered them', false, 'Ice came later, and can’t stop plates.']] }, practice: ['canada'], tool: 'orogenies' },
			{ id: 'cordillera', title: 'The Cordillera', about: 'Five belts, side by side', parts: [
				{ text: 'From the Rockies to the Pacific, there are five belts, each with its own rock. Two are high and hot (<b>Omineca</b> and <b>Coast</b>), and they mark where large blocks were pressed together.' },
				{ explore: 'canada', start: { part: 'omineca' } },
				{ explore: 'tale_cordillera', start: { which: 'The first arcs join' } },
				{ text: 'People don’t agree on some of the basics: which way sea floor was sinking in the Jurassic, when the outer terranes arrived, and how far they came. Jim Monger, who worked it out with others at the Geological Survey of Canada, found that the inner and outer terranes were already near each other by about 180 million years ago. Others put the Insular Belt’s arrival at about 100.' },
				{ text: 'One thing is agreed. North America’s move west, as the Atlantic opened, is what kept squeezing its Pacific edge.' },
			], check: { ask: 'Why are the Omineca and Coast belts made of deep, hot rock?', choices: [['They’re where large blocks were pressed together and thickened', true, 'Thick crust heats up, then rises and wears down.'], ['They’re the oldest', false, 'Their heating is Jurassic to Eocene.'], ['They were hot spots', false, 'Those leave a line of volcanoes.']] }, practice: ['canada', 'terranes'], tool: 'orogenies' },
			{ id: 'rockies', title: 'The Canadian Rockies', about: 'An ocean’s edge, stacked up', parts: [
				{ text: 'The Rockies are a textbook thin-skinned thrust belt. Beds from a passive margin, 540 to 170 million years old, came loose along weak shale. They were pushed up and east in sheets, each a few kilometres thick.' },
				{ list: ['<b>Main Ranges</b> (Lake Louise, Mount Robson): thick, old Cambrian quartzite and limestone, in gently tilted slabs.', '<b>Front Ranges</b> (Banff, Canmore): steep, repeated sheets of Devonian and Carboniferous limestone. Each ridge is one sheet.', '<b>Foothills:</b> softer Cretaceous beds, tightly stacked.', '<b>Plains:</b> flat beds, bent down under the load.'] },
				{ text: 'The <b>McConnell Thrust</b> is at the mountain front west of Calgary. Cambrian limestone about 500 million years old lies on Cretaceous rock about 80 million years old. It moved about 40 km.' },
				{ text: 'The basement below is hardly broken. Seismic lines show it sloping gently west under the whole belt. The thrusts didn’t move at a steady rate: dated clay from fault zones clusters near 155 to 145, about 75 to 72, and about 54 to 52 million years ago.' },
			], check: { ask: 'West of Calgary, Cambrian limestone lies on Cretaceous shale. How?', choices: [['It was thrust over it', true, 'Older on younger, across a sharp, gently dipping break.'], ['The beds were laid down in that order', false, 'Then the younger would be on top.'], ['The Cretaceous was injected', false, 'Shale can’t do that on this scale.']] }, practice: ['rockies', 'shortening'], tool: 'shortening' },
			{ id: 'cascadia', title: 'The west coast today', about: 'A plate boundary in three parts', parts: [
				{ text: 'Canada’s west coast is an active margin, and it changes along its length.' },
				{ list: ['<b>South, to mid-Vancouver Island:</b> the Juan de Fuca plate sinks under North America at about 4 cm a year. It’s locked, and builds toward an earthquake of about magnitude 9. The last was on 26 January 1700.', '<b>North, off Haida Gwaii:</b> the Pacific plate slides past at about 5 cm a year, on the Queen Charlotte Fault.', '<b>Far north, at Yukon’s corner:</b> the Yakutat block is colliding. It’s lifting the St. Elias Mountains.'] },
				{ explore: 'edge', start: { which: 'Haida Gwaii' } },
				{ text: 'It’s also an ending. The Juan de Fuca plate is the last of the Farallon plate, which once reached across the eastern Pacific. The northern part, off Brooks Peninsula, is now tearing up as it goes down.' },
				{ text: 'If you live on the coast, the provincial government’s PreparedBC site has what to do before and during an earthquake.' },
			], check: { ask: 'Why hasn’t Cascadia had a very large earthquake in 300 years?', choices: [['It’s locked, and storing up the movement', true, 'By the record in mud offshore, they’ve come roughly 200 to 1,000 years apart.'], ['It has stopped', false, 'GPS shows the coast being squeezed and lifted now.'], ['The plate is too soft', false, 'The 1700 earthquake was about magnitude 9.']] }, practice: ['canada', 'motion'], tool: 'speed' },
			{ id: 'casescan', title: 'Canadian places', about: 'Ten to know', parts: [
				{ explore: 'cases_casescan', start: { which: 'Tablelands' } },
				{ text: 'If you can only see one, make it <b>Gros Morne</b>. It’s a World Heritage Site because of its plate tectonics: a rift’s dykes, a continent’s shelf, deep-sea beds and the mantle itself are all within a day’s drive.' },
			], check: { ask: 'Why does hardly anything grow on the Tablelands?', choices: [['It’s mantle rock, with too much magnesium and nickel for most plants', true, 'It also lacks calcium.'], ['It’s too cold', false, 'The hills beside it are green.'], ['It was logged', false, 'There was never a forest on it.']] }, practice: ['cases-casescan'], tool: 'cases' },
		] },

		{ title: 'Orogens around the world', lessons: [
			{ id: 'himalaya', title: 'The Himalayas and Tibet', about: 'The collision that explains the others', parts: [
				{ text: 'This is the best place to see a continental collision while it’s happening. India was an island, crossing the equator, until its northern edge reached Asia about 59 million years ago.' },
				{ explore: 'india', start: { age: 60 } },
				{ text: 'Since then the two have moved over 4,000 km closer. Working out where all that went is one of the main questions: some was thrust in the Himalayas, some thickened Tibet, some squeezed blocks out to the east, and some of India slid under Tibet.' },
				{ explore: 'tale_himalaya', start: { which: 'First contact' } },
				{ text: 'The first contact is best dated by sediment. Grains from Asia appear in beds on India’s side about 59 million years ago. A minority view is that India first hit an arc or a small block, and met Asia 10 to 25 million years later.' },
			], check: { ask: 'India slowed down about 50 to 45 million years ago. Is that when it first hit Asia?', choices: [['Probably not. Contact came earlier', true, 'Its thin edge went down first. It slowed once thick crust arrived.'], ['Yes, slowing down proves it', false, 'Speeds can change for other reasons, and sediment shows contact before that.'], ['No, it hasn’t hit yet', false, 'It’s well under way.']] }, practice: ['world', 'timing'], tool: 'orogenies' },
			{ id: 'alps', title: 'The Alps', about: 'Where the ideas were worked out', parts: [
				{ text: 'The Alps are small, well exposed and close to old universities. By 1900, geologists there had shown that sheets of rock moved tens of kilometres sideways, half a century before plate tectonics explained why.' },
				{ explore: 'tale_alps', start: { which: 'Collision' } },
				{ text: 'The ocean that closed was narrow, and little of it was left. But some of its floor, at Zermatt, and even part of Europe’s crust, at Dora Maira in Italy, went down about 80 to 100 km and came back.' },
				{ text: 'The Alps are hardly being squeezed now. They still rise by 1 to 2 mm a year in places. Lost ice, erosion, and changes in the slab below are all thought to play a part.' },
			], check: { ask: 'The Matterhorn’s top is African-side gneiss on ocean-floor rock. Which was the upper plate?', choices: [['The African side (Adria)', true, 'It rode over the ocean floor and Europe’s edge.'], ['Europe', false, 'Europe went under.'], ['The ocean floor', false, 'It’s in between, squeezed as the two sides met.']] }, practice: ['world'], tool: 'orogenies' },
			{ id: 'olderbelts', title: 'Caledonian, Variscan and Uralian', about: 'How Pangaea was put together', parts: [
				{ text: 'Three belts across Europe and Asia joined most of the pieces of Pangaea.' },
				{ list: ['<b>Caledonian</b> (about 490 to 390 million years ago): Scotland, Norway and east Greenland. Iapetus closed. It’s the same belt as the northern Appalachians.', '<b>Variscan</b> (380 to 280): Spain to Bohemia. The Rheic Ocean closed. It’s hot and wide, with much granite, and the tin of Cornwall and the Erzgebirge.', '<b>Uralian</b> (330 to 250): Europe met Kazakhstan. Unusually, it never collapsed, and still has its root.'] },
				{ explore: 'supers', start: { id: 'pangaea' } },
				{ text: 'Norway’s western coast is worth knowing. Continental crust there went down to over 100 km, and has tiny diamonds in it. It came back within about 10 to 20 million years, as the mountains collapsed.' },
			], check: { ask: 'Central Newfoundland and southern Scotland have nearly the same bedrock. Why?', choices: [['They’re parts of one belt, split by the Atlantic', true, 'Iapetus closed along both.'], ['Glaciers shaped both the same way', false, 'They did, but the bedrock matches too.'], ['It’s a coincidence', false, 'The rocks, ages and fossils match in detail.']] }, practice: ['world', 'order'], tool: 'orogenies' },
			{ id: 'openingworld', title: 'Oceans opening now', about: 'East Africa, the Red Sea and the Gulf of California', parts: [
				{ text: 'You can follow the first two stages on one map. The East African Rift is a rift. The Gulf of Aden and southern Red Sea are young oceans. All three meet in <b>Afar</b>, Ethiopia.' },
				{ explore: 'edge', start: { which: 'East African Rift' } },
				{ text: 'In September 2005, a dyke about 60 km long and up to 8 m wide opened in Afar within weeks. That’s about 400 years of plate movement at once. Rifts, like faults, wait and then jump.' },
				{ text: 'The Gulf of California is another young ocean, about 6 million years old. It’s opening at an angle, so it’s a chain of short ridges joined by long transform faults, and it leads straight into the San Andreas.' },
				{ text: 'Will East Africa become an ocean? Perhaps, in 5 to 20 million years, if it keeps going. Most rifts don’t.' },
			], check: { ask: 'The East African Rift opens at about 5 mm a year. How much is that in 10 million years?', choices: [['50 km', true, '5 mm a year is 5 km in a million years.'], ['5 km', false, 'That’s one million years.'], ['500 km', false, 'That’s ten times too much.']] }, practice: ['motion', 'opening'], tool: 'ocean' },
			{ id: 'casesworld', title: 'World places', about: 'Nine that taught us something', parts: [
				{ explore: 'cases_casesworld', start: { which: 'Mount Everest' } },
				{ text: 'If you can, stand at <b>Siccar Point</b>. Upright beds from the floor of a lost ocean are cut off flat, and red river sand lies across them. Seeing it in 1788, James Hutton understood that mountains had been made and worn away before. It was some of the first evidence that the Earth is very old.' },
			], check: { ask: 'What does Mount Everest’s summit show?', choices: [['Rock from a shallow sea can be lifted nearly 9 km', true, 'It has Ordovician sea lilies in it.'], ['The sea was once 9 km deeper', false, 'The rock moved, not the sea.'], ['It’s a volcano', false, 'It’s limestone, over slate and gneiss.']] }, practice: ['cases-casesworld'], tool: 'cases' },
			{ id: 'casesevents', title: 'Earthquakes and moving plates', about: 'What it’s like when they jump', parts: [
				{ text: 'Plates move a few centimetres a year on average, but faults near the surface stick. The movement comes all at once, sometimes after centuries.' },
				{ explore: 'cases_casesevents', start: { which: 'Cascadia, 1700' } },
				{ list: ['<b>Subduction zones</b> make the largest, over magnitude 9, and most tsunamis.', '<b>Collisions</b> make ones up to about 8, spread over a wide area, often near many people.', '<b>Transforms</b> make ones up to about 8, close to the surface.', '<b>Old rifts</b> inside plates make rare ones, up to about 7 to 7.5.'] },
				{ text: 'Most of the danger comes from buildings, not from the size of the earthquake. The <a href="/guides/geology/">Geology Guide</a> has lessons on shaking, forecasting and tsunamis.' },
			], check: { ask: 'A fault slips 4 m in one earthquake, and its plates move at 4 cm a year. How long did it take to build up?', choices: [['About 100 years', true, '4 m is 400 cm, and 400 ÷ 4 is 100.'], ['About 10 years', false, 'That would only be 40 cm.'], ['About 1,000 years', false, 'That would be 40 m.']] }, practice: ['cases-casesevents', 'motion'], tool: 'cases' },
			{ id: 'glossary', title: 'Terminology', about: 'Pairs that are easily confused', parts: [
				{ list: ['<b>Orogeny</b> and <b>orogen:</b> the event, and the belt it leaves.', '<b>Terrane</b> and <b>terrain:</b> a block of crust, and the lay of the land.', '<b>Convergence</b> and <b>collision:</b> plates moving together, and buoyant crust meeting. The first can go on for 200 million years without the second.', '<b>Subduction</b> and <b>obduction:</b> a plate going under, and sea floor pushed up on top.', '<b>Uplift</b> and <b>exhumation:</b> going up, and getting nearer the surface.', '<b>Craton</b> and <b>shield:</b> old, stable continent, and the part of it that isn’t covered.', '<b>Foreland</b> and <b>forearc:</b> in front of a thrust belt, and in front of an arc.', '<b>Suture</b> and <b>fault:</b> where an ocean was, and any break with movement. Every suture is a fault zone, and few faults are sutures.'] },
				{ text: 'The rest are in the glossary, under Tools.' },
			], check: { ask: 'The Nazca and South American plates are converging. Is that a collision?', choices: [['No. Sea floor is sinking, and no buoyant crust has arrived', true, 'It’s subduction, and it can go on as long as there’s sea floor.'], ['Yes, they’re moving together', false, 'That’s convergence. Collision needs crust that won’t sink.'], ['Yes, because of the Andes', false, 'The Andes formed without one.']] }, practice: ['glossary'], tool: 'terms' },
		] },
	];
	const LIST = PARTS.flatMap(({ lessons }) => lessons);
	return { PARTS, LIST, find: id => LIST.find(lesson => lesson.id === id) };
})();
