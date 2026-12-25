// The lessons, in order. Nothing here touches the page.
//   id, title, about     about is the line under its name in the list
//   parts                what's in it, top to bottom: { text }, { heading }, { list } or
//                        { explore, start }: something to play with, from explorers.js
//   check                a question at the end: ask, and choices as [text, isRight, why]
//   practice, tool       the kinds of problem, and the tool, that go with it
const Lessons = (function () {
	const PARTS = [
		{ title: 'Atomic structure', lessons: [
			{ id: 'atoms', title: 'What an atom is', about: 'Three kinds of piece, and mostly nothing', parts: [
				{ text: 'Everything is made of <b>atoms</b>. Each has a tiny, heavy middle called the nucleus, made of <b>protons</b> (+) and <b>neutrons</b> (no charge). Around it are light, fast <b>electrons</b> (−).' },
				{ explore: 'building', start: { protons: 6, neutrons: 6, electrons: 6 } },
				{ list: ['<b>Protons decide what it is.</b> Six is always carbon. Change that and it’s a different element.', '<b>Neutrons change the weight.</b> The same element with a different number is another <b>isotope</b>, like carbon-12 and carbon-14.', '<b>Electrons do the chemistry.</b> The outer ones are the only part that other atoms ever touch.'] },
				{ text: 'The picture isn’t to scale. If the nucleus were a marble, the nearest electrons would be hundreds of metres away. And electrons don’t really go around in circles: they’re more like a fuzzy cloud. The rings are still a good way to count them: <b>2 in the first, then 8, then 8</b>.' },
			], check: { ask: 'Two atoms both have 92 protons. One has 143 neutrons, and the other has 146. What are they?', choices: [['Two isotopes of uranium', true, 'Same protons, same element. U-235 and U-238.'], ['Two different elements', false, 'The protons decide that, and they match.'], ['Two ions', false, 'That’s about electrons.']] }, practice: ['particles'], tool: 'elements' },
			{ id: 'table', title: 'The periodic table', about: 'A map, once you know how to read it', parts: [
				{ text: 'Line up the elements by their protons, and start a new row each time a ring of electrons fills. Then something wonderful happens: <b>elements in the same column act alike</b>, because their outer electrons match.' },
				{ explore: 'mapped', start: { show: 'kind' } },
				{ list: ['<b>First column:</b> one outer electron, and glad to lose it. Sodium and potassium explode in water.', '<b>Second-last column:</b> one short of full, and desperate for it. Fluorine and chlorine.', '<b>Last column:</b> full already. Helium, neon and argon hardly ever react.', '<b>The middle block:</b> the transition metals, which can lose different numbers. That’s why iron comes as 2+ and 3+, and why their minerals have colours.', '<b>The two strips below:</b> the rare earths, and the actinides, which are all radioactive.'] },
				{ text: 'Neighbours stand in for each other in minerals. Rubidium slips into potassium’s place, and strontium into calcium’s. The <a href="/guides/geochemistry/">Geochemistry Guide</a> builds on that.' },
			], check: { ask: 'Which would you expect to act most like potassium?', choices: [['Rubidium', true, 'It’s right below, with one outer electron too.'], ['Calcium', false, 'It’s beside potassium, but it has two outer electrons.'], ['Chlorine', false, 'It wants an electron. Potassium wants to lose one.']] }, practice: ['column'], tool: 'elements' },
			{ id: 'ions', title: 'Ions', about: 'Atoms that lost or gained electrons', parts: [
				{ text: 'Atoms are happiest with a <b>full outer ring</b>. Some get there by giving electrons away, and some by taking them. Either way they end up with a charge, and we call them <b>ions</b>.' },
				{ list: ['<b>Lose electrons, become positive.</b> Sodium loses one: Na⁺. Calcium loses two: Ca²⁺.', '<b>Gain electrons, become negative.</b> Chlorine gains one: Cl⁻. Oxygen gains two: O²⁻.', '<b>Groups can be ions too.</b> Carbonate is CO₃²⁻, and sulphate is SO₄²⁻. They stick together and move as one.'] },
				{ text: 'The column tells you the charge. The first makes 1+, the second 2+. From the right, skip the last column: next is 1−, then 2−.' },
				{ text: 'Opposite charges attract, so ions pack into crystals. <b>The charges have to add up to zero.</b> Calcium is 2+ and chloride is 1−, so it takes two chlorides: CaCl₂.' },
			], check: { ask: 'What’s the formula for magnesium (2+) with oxide (2−)?', choices: [['MgO', true, 'One of each already adds up to zero.'], ['Mg₂O₂', false, 'Use the smallest whole numbers.'], ['MgO₂', false, 'That would be 2+ and 4−.']] }, practice: ['ions', 'formula'], tool: 'mass' },
		] },
		{ title: 'Bonding', lessons: [
			{ id: 'bonds', title: 'How atoms hold on', about: 'Sharing, taking and pooling', parts: [
				{ text: 'A bond is two atoms pulling on the same electrons. What kind it is depends on <b>how evenly matched they are</b>.' },
				{ explore: 'sharing', start: { one: 'Na', other: 'Cl' } },
				{ list: ['<b>Ionic:</b> one takes, one gives. Hard and brittle crystals that melt at high heat, and often dissolve in water. Salt.', '<b>Covalent:</b> they share. Small molecules like water and methane, or endless networks like diamond and quartz.', '<b>Metallic:</b> every atom throws its outer electrons into a pool. They’re free to move, so metals conduct, and they bend instead of shattering.'] },
				{ text: 'The lines between them are blurry. Most mineral bonds are partly one and partly another. The numbers people use as cut-offs, about 0.5 and 1.8, are only a rule of thumb.' },
				{ text: 'There are also weak pulls <b>between</b> molecules. They hold the sheets of graphite and talc together, which is why those feel slippery.' },
			], check: { ask: 'Diamond and graphite are both pure carbon. Why is one so much softer?', choices: [['Its sheets are only held together weakly', true, 'Inside each sheet the bonds are strong. Between them, they aren’t.'], ['Its atoms are lighter', false, 'They’re the same atoms.'], ['It’s ionic', false, 'Carbon against carbon is an even match, so it shares.']] }, practice: ['bond'], tool: 'elements' },
			{ id: 'names', title: 'Names and formulas', about: 'Cracking the code', parts: [
				{ text: 'A formula is a parts list. The little number says how many of whatever is <b>just before it</b>. So Ca(OH)₂ is one calcium, two oxygens and two hydrogens.' },
				{ list: ['<b>Metal and nonmetal:</b> name the metal, then the other one ending in <i>-ide</i>. NaCl is sodium chloride.', '<b>If the metal has a choice,</b> its charge goes in brackets. FeO is iron(II) oxide, and Fe₂O₃ is iron(III) oxide.', '<b>Two nonmetals:</b> count them. CO is carbon <i>mon</i>oxide, and CO₂ is carbon <i>di</i>oxide.', '<b>-ate means it has oxygen in it.</b> Sulphate is SO₄, and sulphide is just S. Gypsum is a sulphate, and pyrite is a sulphide.'] },
				{ text: 'To build one from ions, <b>swap the charges down</b>. Al³⁺ and O²⁻ give Al₂O₃. Then shrink the numbers if they share a factor.' },
				{ text: 'A dot means water is built into the crystal. Gypsum is CaSO₄·2H₂O. Heat it and the water leaves, which is how plaster is made.' },
			], check: { ask: 'How many oxygen atoms are in one Fe₂(SO₄)₃?', choices: [['12', true, 'Four in each sulphate, times three.'], ['7', false, 'The 3 outside multiplies what’s inside.'], ['4', false, 'There are three sulphates.']] }, practice: ['formula', 'naming'], tool: 'mass' },
			{ id: 'water', title: 'Why water is strange', about: 'A bent molecule that changes everything', parts: [
				{ text: 'In water, oxygen pulls harder than hydrogen, so its electrons sit nearer the oxygen. And the molecule is <b>bent</b>, so one side is a little negative and the other a little positive. It’s <b>polar</b>.' },
				{ text: 'So water molecules cling to each other, positive end to negative. That’s a <b>hydrogen bond</b>. It’s only about a twentieth as strong as a real bond, but there are a great many.' },
				{ list: ['<b>It’s a liquid.</b> Molecules this light are usually gases. H₂S is heavier, and boils at −60 °C.', '<b>Ice floats.</b> The bonds hold the molecules in an open cage. That splits rocks in winter, and keeps lakes from freezing solid.', '<b>It climbs</b> up thin tubes, soil and plants.', '<b>It dissolves salt.</b> Its ends surround each ion and carry it off.'] },
				{ text: '<b>Like dissolves like.</b> Polar things mix with water, and oily ones mix with oil. Soap has one end of each kind, so it can hold the two together. The same trick floats ore: a collector sticks to the mineral with one end, and its oily tail clings to an air bubble.' },
			], check: { ask: 'Carbon dioxide has polar bonds too, but the molecule isn’t polar. Why not?', choices: [['It’s straight, so the two sides cancel', true, 'O=C=O pulls equally both ways. Water is bent, so it doesn’t.'], ['Carbon pulls as hard as oxygen', false, 'Oxygen pulls harder: 3.44 against 2.55.'], ['It’s a gas', false, 'That’s a result, not the reason.']] }, practice: ['bond'] },
		] },
		{ title: 'Moles and equations', lessons: [
			{ id: 'moles', title: 'The mole', about: 'A chemist’s dozen', parts: [
				{ text: 'Reactions happen atom by atom, but you can only weigh things. The <b>mole</b> connects the two. It’s a number, like a dozen: <b>6.022 × 10²³</b> of something.' },
				{ text: 'It was chosen so that <b>a mole of anything weighs its atomic mass in grams</b>. Carbon’s is 12, so a mole of carbon is 12 g. For a molecule, add up its atoms. Water is 1 + 1 + 16 = 18 g.' },
				{ explore: 'moles', start: { what: 'H2O', grams: 90 } },
				{ list: ['<b>Grams to moles:</b> divide by the mass of one mole.', '<b>Moles to grams:</b> multiply by it.', '<b>What percent is iron?</b> Its mass in the formula, over the whole. Hematite is 2 × 55.8 / 159.7 = 70% iron.'] },
				{ text: 'Geologists use that last one all the time. Assays report oxides, like K₂O, even when the mineral is KCl. K₂O × 1.583 gives KCl.' },
			], check: { ask: 'Which has more atoms: 10 g of gold, or 10 g of aluminum?', choices: [['Aluminum', true, 'Its atoms are about seven times lighter, so it takes more to make 10 g.'], ['Gold', false, 'Each gold atom is heavy, so there are fewer.'], ['The same', false, 'The same mass, but not the same number.']] }, practice: ['molarmass', 'moles', 'share'], tool: 'mass' },
			{ id: 'balance', title: 'Balancing', about: 'Nothing gets lost', parts: [
				{ text: 'A reaction only rearranges atoms. None are made and none are lost, so <b>each side must have the same count of each element</b>.' },
				{ explore: 'balancing', start: { hydrogen: 1, oxygen: 1, water: 1 } },
				{ text: 'You may only change the <b>big numbers in front</b>. Changing the little ones would make it a different substance: H₂O₂ is hydrogen peroxide.' },
				{ list: ['Start with an element that’s in <b>only one thing on each side</b>.', 'Leave anything that’s by itself, like O₂, <b>until last</b>.', 'Treat a group like SO₄ as one piece, if it survives.', 'If you end up with a half, double everything.'] },
				{ text: 'The numbers count molecules, so they also count <b>moles</b>. They don’t count grams. 2 H₂ + O₂ is 4 g of hydrogen with 32 g of oxygen.' },
			], check: { ask: 'CH₄ + O₂ → CO₂ + 2 H₂O. How many O₂ does it take?', choices: [['2', true, 'Two oxygens in CO₂ and two in the waters: four, or two O₂.'], ['4', false, 'It needs four atoms, but they come in pairs.'], ['1', false, 'Count the oxygens on the right.']] }, practice: ['balance'], tool: 'balance' },
			{ id: 'limiting', title: 'What runs out first', about: 'Like making sandwiches', parts: [
				{ text: 'Ten slices of bread and three slices of cheese make three sandwiches. The cheese ran out. In a reaction, whatever runs out first is the <b>limiting reactant</b>, and it decides how much you get.' },
				{ explore: 'limiting', start: { nitrogen: 3, hydrogen: 6 } },
				{ list: ['<b>Turn both into moles.</b>', '<b>Divide each by its number</b> in the balanced equation.', '<b>The smaller one runs out first.</b> Work out everything from it.', '<b>Turn the answer back into grams.</b>'] },
				{ text: '<b>Yield</b> is what you really got, as a percent of what the sums said. It’s almost never 100%: some doesn’t react, and some gets left on the glass.' },
				{ text: 'Mines do this too. To neutralize acid from waste rock, you compare moles of pyrite with moles of calcite, to see which runs out first.' },
			], check: { ask: '2 H₂ + O₂ → 2 H₂O. You have 3 moles of H₂ and 2 of O₂. Which runs out?', choices: [['Hydrogen', true, '3 / 2 is 1.5, and 2 / 1 is 2. The smaller one runs out.'], ['Oxygen', false, 'There’s less of it, but you only need half as much.'], ['Neither', false, 'That would take 4 moles of H₂.']] }, practice: ['limiting'], tool: 'balance' },
		] },
		{ title: 'Reactions', lessons: [
			{ id: 'speed', title: 'Heat and speed', about: 'Why paper doesn’t burst into flames', parts: [
				{ text: 'Breaking bonds costs energy. Making them gives it back. If the new bonds are stronger, there’s some left over, and it <b>gives off heat</b>. If they’re weaker, it takes heat in.' },
				{ explore: 'barrier', start: { warm: 25, helper: '', kind: 'out' } },
				{ text: 'But first you have to break the old ones. That’s the hill in the middle, called the <b>activation energy</b>. Paper would give off heat by burning, but at room temperature nothing hits hard enough to get it over the hill.' },
				{ heading: 'To make it go faster' },
				{ list: ['<b>Heat it.</b> Very roughly, 10 °C doubles the speed.', '<b>Crush it.</b> More surface means more contact.', '<b>Make it stronger,</b> so there are more hits.', '<b>Add a catalyst,</b> which finds a lower way over.'] },
				{ text: 'Whether something <b>can</b> happen, and how <b>fast</b> it happens, are separate questions. Diamond is slowly turning into graphite. You won’t live to see it.' },
			], check: { ask: 'What does a catalyst change?', choices: [['How fast it gets there', true, 'It lowers the hill, and leaves the start and the end alone.'], ['How much you end up with', false, 'It speeds up both directions the same.'], ['How much heat comes out', false, 'That depends only on the start and the end.']] }, practice: ['faster'] },
			{ id: 'equilibrium', title: 'Reactions that go both ways', about: 'Standing still while running', parts: [
				{ text: 'Many reactions can run backward. As the product builds up, the reverse speeds up, until the two match. Nothing seems to change any more, but <b>both are still going</b>. That’s <b>equilibrium</b>.' },
				{ explore: 'balanced', start: { start: 100, K: 0.5 } },
				{ text: '<b>K</b> says where it settles: the products over the reactants. Only temperature changes K.' },
				{ heading: 'Give it a push' },
				{ text: 'Disturb it, and <b>it shifts to undo what you did</b>. That’s Le Chatelier’s rule.' },
				{ list: ['<b>Add something:</b> it moves to use it up.', '<b>Take something away:</b> it moves to make more.', '<b>Heat it:</b> it moves the way that takes heat in.', '<b>Squeeze a gas:</b> it moves to the side with fewer molecules.'] },
				{ text: 'Caves work like this. Water with CO₂ in it dissolves limestone. When it drips into a cave, the CO₂ escapes, everything shifts back, and calcite grows on the ceiling.' },
			], check: { ask: 'You open a bottle of pop. Why does it fizz?', choices: [['CO₂ escapes, so more comes out of the water to replace it', true, 'Taking some away shifts it toward making more.'], ['Air gets in and reacts with it', false, 'Nothing reacts. The gas just leaves.'], ['It warms up', false, 'It fizzes when it’s cold, too.']] }, practice: ['shift'] },
			{ id: 'acids', title: 'Acids and bases', about: 'Passing around a proton', parts: [
				{ text: 'An <b>acid</b> gives away H⁺, which is only a bare proton. A <b>base</b> takes it. Mix them, and you get water and a salt: HCl + NaOH → NaCl + H₂O.' },
				{ explore: 'acidity', start: { at: 4 } },
				{ text: '<b>pH = −log of the H⁺.</b> So low pH is more acid, and each step is ten times. Even pure water splits up a little, which is why it’s 7 and not nothing.' },
				{ list: ['<b>Strong and weak</b> are about how much splits up. All of hydrochloric acid does. In vinegar, fewer than 1 in 100 does.', '<b>Strong isn’t the same as concentrated.</b> You can have a weak acid that’s very concentrated, and it can still burn you.', '<b>A buffer</b> is a weak acid with its partner. It soaks up what you add, so the pH hardly moves. Your blood is one, and so is a lake on limestone.'] },
				{ text: 'The fizz test is this chemistry. Acid and calcite make CO₂: CaCO₃ + 2 HCl → CaCl₂ + H₂O + CO₂. Dolomite only fizzes if you powder it, because it’s slower.' },
				{ text: '<b>Always add acid to water, never water to acid.</b> It gives off enough heat to boil and spit.' },
			], check: { ask: 'You dilute a strong acid at pH 2 with ten times as much water in all. What’s its pH now?', choices: [['3', true, 'A tenth of the H⁺ is one step up.'], ['0.2', false, 'It’s a log scale. One step is ten times.'], ['12', false, 'Water can’t turn an acid into a base. It only gets closer to 7.']] }, practice: ['ph', 'neutral'], tool: 'ph' },
			{ id: 'redox', title: 'Rust, batteries and ore', about: 'Passing around electrons', parts: [
				{ text: 'When one thing loses electrons, another has to gain them. <b>Oxidation is losing, reduction is gaining.</b> People remember it as OIL RIG: Oxidation Is Loss, Reduction Is Gain.' },
				{ explore: 'metals', start: { solid: 'Zn', dissolved: 'Cu' } },
				{ text: 'If you keep the two apart and join them with a wire, the electrons have to go through the wire. <b>That’s a battery.</b>' },
				{ heading: 'Keeping score' },
				{ list: ['An element by itself is <b>0</b>.', '<b>Oxygen is almost always −2,</b> and hydrogen +1.', 'It all adds up to the charge, or to zero. So in Fe₂O₃, three oxygens are −6, and each iron is <b>+3</b>.', 'If a number goes <b>up</b>, that was oxidized. If it goes <b>down</b>, it was reduced.'] },
				{ text: 'Geology is full of it. Red beds have Fe³⁺, and grey ones have Fe²⁺. Uranium dissolves as U⁶⁺ and drops out as U⁴⁺ where it meets graphite or anything else that gives up electrons. And when pyrite meets air and water, it rusts and makes sulphuric acid.' },
			], check: { ask: 'Copper ore is smelted: Cu²⁺ becomes copper metal. What happened to the copper?', choices: [['It was reduced', true, 'It gained two electrons.'], ['It was oxidized', false, 'That’s losing electrons. This went from 2+ down to 0.'], ['It dissolved', false, 'The other way around.']] }, practice: ['redox', 'numbers'], tool: 'elements' },
		] },
		{ title: 'Solutions, gases and carbon', lessons: [
			{ id: 'solutions', title: 'Dissolving', about: 'How a potash mill works', parts: [
				{ text: 'When something dissolves, water pulls it apart and surrounds the pieces. There’s a limit, and past it the water is <b>saturated</b>. The limit depends on what it is, and on the temperature.' },
				{ explore: 'dissolving', start: { warm: 20 } },
				{ text: 'How strong a solution is gets written as <b>moles per litre</b>, or M. Dissolve 58.4 g of salt (one mole) and top it up to 1 L, and it’s 1 M.' },
				{ list: ['<b>Moles = M × litres.</b>', '<b>Diluting:</b> the moles stay the same, so <b>M₁V₁ = M₂V₂</b>.', '<b>mg/L</b> is about the same as ppm, for fresh water.', '<b>Salt lowers the freezing point</b>, which is why it’s spread on roads. Below about −15 °C it stops being much use.'] },
				{ text: 'Mix two solutions, and if any pair makes something that won’t dissolve, it drops out as a solid. That’s a <b>precipitate</b>. Scale in a kettle and most mineral veins are made that way.' },
			], check: { ask: 'You have 100 mL of 6 M acid, and want it to be 1 M. What’s the total volume?', choices: [['600 mL', true, '6 × 100 = 1 × 600. Pour the acid into the water.'], ['500 mL', false, 'That’s how much water to add. The total includes the acid.'], ['700 mL', false, 'The total is 6 times what you started with.']] }, practice: ['strength', 'dilute', 'soluble'], tool: 'solution' },
			{ id: 'gases', title: 'Gases', about: 'One formula for all of them', parts: [
				{ text: 'Gas is mostly empty space, with molecules flying about and hitting the walls. <b>Pressure</b> is those hits. It hardly matters what the gas is. They all follow the same rule:' },
				{ text: '<b>PV = nRT.</b> P is pressure in kPa, V is litres, n is moles, and T is <b>kelvins</b>, which are °C + 273. R is 8.314.' },
				{ explore: 'squeezing', start: { warm: 25, room: 25 } },
				{ text: 'Always use kelvins. 20 °C isn’t twice as hot as 10 °C: it’s 293 K against 283 K. At 0 K, everything would be as still as it can get.' },
				{ list: ['<b>A mole of any gas</b> takes up about 24 L at room temperature.', '<b>So density goes with molar mass.</b> Air averages 29. Methane is 16, so it rises. H₂S is 34, and <b>it sinks and collects in low spots</b>.', '<b>In a mix,</b> each gas pushes as if it were alone. Oxygen is 21% of the air, so it’s 21% of the pressure.'] },
			], check: { ask: 'A sealed tank is at 300 kPa and 27 °C. It warms to 57 °C. What’s the pressure?', choices: [['330 kPa', true, '330 K / 300 K × 300 kPa.'], ['633 kPa', false, 'Use kelvins, not °C.'], ['300 kPa', false, 'Hotter molecules hit harder.']] }, practice: ['gas', 'heavier'], tool: 'gas' },
			{ id: 'carbon', title: 'Carbon', about: 'The one that can build anything', parts: [
				{ text: 'Carbon makes <b>four bonds</b>, and it bonds well to itself. So it can make chains, rings and branches as long as you like. Millions of compounds are known, and all of life is built from them.' },
				{ explore: 'chains', start: { carbons: 3 } },
				{ list: ['<b>Single bonds only</b> (alkanes): fairly unreactive. They burn well, and do little else.', '<b>Double bonds</b> (alkenes): can open up and join into chains. That’s plastic.', '<b>Rings with shared electrons</b> (aromatics): benzene and its relatives. Very stable, and some are bad for you.'] },
				{ text: 'Swap a hydrogen for something else and it acts differently. These are <b>functional groups</b>:' },
				{ list: ['<b>–OH:</b> an alcohol', '<b>–COOH:</b> an acid, as in vinegar', '<b>–NH₂:</b> an amine, often smelly', '<b>–COO–:</b> an ester, often fruity. Fats are these too.'] },
				{ text: 'Crude oil is a mix of thousands. A refinery boils it and sorts it by size, since long chains boil hotter.' },
			], check: { ask: 'Why does diesel boil at a higher temperature than gasoline?', choices: [['Its chains are longer, so they cling to each other more', true, 'Each extra carbon adds a bit more pull between molecules.'], ['Its bonds are stronger', false, 'Boiling doesn’t break the bonds in a molecule.'], ['It has oxygen in it', false, 'They’re both almost all carbon and hydrogen.']] }, practice: ['alkane'], tool: 'mass' },
		] },
	];
	const LIST = PARTS.flatMap(({ lessons }) => lessons);
	return { PARTS, LIST, find: id => LIST.find(lesson => lesson.id === id) };
})();
