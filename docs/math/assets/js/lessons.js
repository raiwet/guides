// The lessons, in order. Nothing here touches the page.
//   id, title, about     about is the line under its name in the list
//   parts                what's in it, top to bottom: { text }, { heading }, { list } or
//                        { explore, start }: something to play with, from explorers.js
//   check                a question at the end: ask, and choices as [text, isRight, why]
//   practice, tool       the kinds of problem, and the tool, that go with it
const Lessons = (function () {
	const PARTS = [
		{ title: 'Numbers', lessons: [
			{ id: 'percent', title: 'Fractions, decimals and percents', about: 'Three ways to say the same thing', parts: [
				{ text: 'A fraction is a division that nobody has done yet. 3/4 means 3 divided by 4, which is 0.75. <b>Percent</b> means “out of a hundred”, so 0.75 is 75%.' },
				{ explore: 'share', start: { share: 75 } },
				{ list: ['<b>A percent of something:</b> turn it into a decimal and multiply. 15% of 80 is 0.15 × 80 = 12.', '<b>One thing as a percent of another:</b> divide, then times 100. 12 out of 80 is 15%.', '<b>Up or down by a percent:</b> multiply by 1 plus or minus it. Up 15% is × 1.15. Down 15% is × 0.85.'] },
				{ heading: 'The trap' },
				{ explore: 'updown', start: { percent: 50 } },
				{ text: 'Always ask: <b>a percent of what?</b> Going from 2% to 3% is up one percentage point, but up 50%. Both are true, and people pick whichever sounds better.' },
			], check: { ask: 'A price drops 20%, then rises 20%. Where does it end up?', choices: [['4% lower than it started', true, '100 to 80, then 80 × 1.2 = 96.'], ['Back where it started', false, 'The rise is 20% of a smaller number.'], ['4% higher', false, 'Try it with 100.']] }, practice: ['percent', 'reverse'], tool: 'percents' },
			{ id: 'powers', title: 'Powers, big and small', about: 'How to write 0.000001 without counting zeros', parts: [
				{ text: 'A <b>power</b> says how many times to multiply. 10³ is 10 × 10 × 10, or 1,000. A minus means divide instead: 10⁻³ is 1/1,000. And anything to the power 0 is 1.' },
				{ explore: 'sizes', start: { what: 'sand' } },
				{ text: 'This is <b>scientific notation</b>: a number from 1 to 10, times a power of ten. It shows the size of a thing at a glance, and it makes sums easy.' },
				{ list: ['<b>Multiplying:</b> multiply the fronts, and add the powers. (2 × 10³) × (3 × 10⁴) = 6 × 10⁷.', '<b>Dividing:</b> divide the fronts, and subtract the powers.', '<b>A power of a power:</b> multiply them. (10³)² = 10⁶.', '<b>A root is a power too.</b> The square root of x is x to the power ½.'] },
				{ text: 'On a calculator or in Excel, <b>3.2E-5</b> means 3.2 × 10⁻⁵. It isn’t an error.' },
			], check: { ask: 'What’s 0.00042 in scientific notation?', choices: [['4.2 × 10⁻⁴', true, 'The point moves four places to get past the 4.'], ['4.2 × 10⁴', false, 'That’s 42,000. Small numbers have a minus.'], ['42 × 10⁻⁴', false, 'That’s 0.0042, and the front should be under 10.'], ['4.2 × 10⁻³', false, 'That’s 0.0042. Count again.']] }, practice: ['scientific', 'powers'] },
			{ id: 'units', title: 'Let the units do the work', about: 'And how many digits to believe', parts: [
				{ text: 'Units cancel just like numbers do. If you multiply by a fraction that equals 1, like 1,000 m / 1 km, nothing changes but the units.' },
				{ text: '<b>90 km/h × (1,000 m / 1 km) × (1 h / 3,600 s) = 25 m/s.</b> The km cancel, the hours cancel, and what’s left is what you wanted. If the units don’t cancel, the fraction is upside down.' },
				{ text: 'It works backwards, too. If you’ve forgotten a formula, the units often give it away. Density is in kg/m³, so it must be kilograms divided by cubic metres.' },
				{ heading: 'Areas and volumes' },
				{ text: '1 m is 100 cm, but <b>1 m² is 10,000 cm²</b>, and 1 m³ is 1,000,000 cm³. Square or cube the number as well as the unit.' },
				{ heading: 'How many digits?' },
				{ list: ['Your answer is only as good as your <b>worst</b> measurement. 2.3 m × 4.17 m is 9.6 m², not 9.591.', 'Keep all the digits while you work. <b>Round once, at the end.</b>', 'Before you trust a calculator, guess. If you expected about 10 and got 9,591, a unit is wrong.'] },
			], check: { ask: 'How many cm³ are in 2 m³?', choices: [['2,000,000', true, '100 × 100 × 100 is a million in each.'], ['200', false, 'That’s how many cm are in 2 m. Cube the 100.'], ['20,000', false, 'That’s for m². Cube the 100, not square it.']] }, practice: ['units'] },
		] },
		{ title: 'Algebra', lessons: [
			{ id: 'solve', title: 'Finding x', about: 'Keep it balanced', parts: [
				{ text: 'A letter is just a number you don’t know yet. An equals sign is a balance: <b>do the same thing to both sides, and it stays true</b>.' },
				{ explore: 'balance', start: { step: 0 } },
				{ text: 'You’re peeling an onion. Undo what was done to x, <b>starting with the last thing</b>. For 2x + 3, x was doubled first, and then 3 was added. So take off the 3, then halve.' },
				{ list: ['Undo <b>+</b> with −, and <b>×</b> with ÷.', 'Undo a <b>square</b> with a square root, and a <b>power of ten</b> with a log.', 'If x is on both sides, move them all to one side first.', 'If x is on the bottom, multiply both sides by it to bring it up.'] },
				{ heading: 'Moving a formula around' },
				{ text: 'It’s the same with letters. Density = mass / volume. Want the volume? Multiply both sides by volume, then divide by density: <b>volume = mass / density</b>.' },
				{ text: 'Always check by putting your answer back in. It takes five seconds.' },
			], check: { ask: '3x − 5 = 16. What’s x?', choices: [['7', true, 'Add 5 to get 21, then divide by 3.'], ['11/3', false, 'You took off 5. It was already taken off, so add it back.'], ['63', false, 'Undo × 3 by dividing.'], ['18', false, 'x is multiplied by 3, not added to it.']] }, practice: ['solve', 'rearrange'], tool: 'equation' },
			{ id: 'lines', title: 'Straight lines', about: 'A steady change', parts: [
				{ text: 'When something changes by the same amount every step, its graph is a straight line: <b>y = mx + b</b>. <b>b</b> is where it starts, and <b>m</b> is how much it changes each step.' },
				{ explore: 'straight', start: { slope: 1, start: -1 } },
				{ text: 'So the <b>slope</b> is rise over run: how far up, divided by how far along. In real life, it has units. A line of depth against time has a slope in metres per hour, which is your drilling rate.' },
				{ list: ['<b>From two points:</b> m = (y₂ − y₁) / (x₂ − x₁). Keep the same order on top and bottom.', '<b>Then b:</b> put one point in, and solve.', '<b>Two lines cross</b> where both equations are true at once. That’s what “solve for x and y” means.'] },
				{ text: 'You can always draw a line through two points. That doesn’t mean the world is straight. The danger is going <b>past the ends</b> of what you measured.' },
			], check: { ask: 'Rock at 500 m is 20 °C. At 1,500 m it’s 45 °C. What’s the slope?', choices: [['25 °C per km', true, '25 degrees over 1 km.'], ['30 °C per km', false, 'Compare the two points: 45 − 20, over 1 km.'], ['40 m per °C, so 40', false, 'That’s run over rise: upside down.']] }, practice: ['slope'], tool: 'equation' },
			{ id: 'quadratics', title: 'Curves with x²', about: 'What goes up must come down', parts: [
				{ text: 'Put an x² in, and the line bends into a <b>parabola</b>. It’s the path of a thrown ball, and the shape of anything whose rate of change changes steadily.' },
				{ explore: 'bowl', start: { a: 1, b: -1, c: -2 } },
				{ list: ['<b>a</b> bends it. Above zero it’s a bowl, below zero it’s a hill.', '<b>c</b> is where it crosses the middle.', '<b>The turning point</b> is at x = −b / 2a.'] },
				{ heading: 'Where is it zero?' },
				{ text: 'Sometimes you can see it. x² − x − 2 is (x − 2)(x + 1), and that’s zero when <b>either bracket is zero</b>: at 2 or −1.' },
				{ text: 'When you can’t, this always works: <b>x = (−b ± √(b² − 4ac)) / 2a</b>. The part under the root tells you how many answers there are. Above zero is two, zero is one, and below zero is none.' },
				{ text: 'Real problems often give two answers where only one makes sense. A ball can’t land three seconds before you throw it.' },
			], check: { ask: 'Where is (x − 3)(x + 5) zero?', choices: [['At 3 and −5', true, 'Each bracket is zero at one of them.'], ['At −3 and 5', false, 'Put 5 in: 2 × 10 isn’t zero.'], ['Only at 3', false, 'The other bracket can be zero too.']] }, practice: ['quadratic'], tool: 'equation' },
			{ id: 'growth', title: 'Growth and decay', about: 'When each step multiplies', parts: [
				{ text: 'A line <b>adds</b> the same amount each step. Growth <b>multiplies</b> by the same amount. It looks slow, and then it doesn’t.' },
				{ explore: 'growth', start: { rate: 7, years: 10 } },
				{ text: 'The formula is <b>end = start × (1 + rate)ᵗ</b>. For 7% over 10 years, that’s 1.07¹⁰, or almost double. For decay, the rate is below zero.' },
				{ text: '<b>The rule of 70:</b> divide 70 by the percent, and you have the time to double. 7% takes 10 years. 2% takes 35. It works for halving, too.' },
				{ text: 'Money, bacteria and radioactivity all do this. But nothing grows this way forever: something always runs out.' },
			], check: { ask: 'Something grows 10% a year. After two years, how much has it grown?', choices: [['21%', true, '1.1 × 1.1 = 1.21.'], ['20%', false, 'The second 10% is of a bigger number.'], ['100%', false, 'That’s 10 squared. Use 1.1 squared.']] }, practice: ['doubling', 'grow'], tool: 'growth' },
			{ id: 'logs', title: 'Logarithms', about: 'Asking “ten to the what?”', parts: [
				{ text: 'A <b>log</b> is a question: ten to what power gives me this number? The log of 1,000 is 3, because 10³ = 1,000. That’s all it is.' },
				{ explore: 'logs', start: { log: 3 } },
				{ text: 'People use logs when numbers cover a huge range, so that one graph can hold them all. pH, earthquake sizes and decibels are all logs. <b>One step up is ten times more</b>, which is easy to forget.' },
				{ list: ['<b>Logs turn × into +.</b> log(a × b) = log a + log b.', '<b>They bring powers down.</b> log(aᵗ) = t × log a. That’s how you find a time that’s stuck up in a power.', '<b>You can’t take the log of zero,</b> or of anything below it.', '<b>ln</b> is the same idea, with 2.718… (called e) in place of ten.'] },
				{ text: 'On log paper, growth by a steady percent makes a <b>straight line</b>. If your data does that, you’ve found out how it grows.' },
			], check: { ask: 'Water at pH 4 against water at pH 6. How much more acid is there?', choices: [['100 times', true, 'Two steps of ten: 10 × 10.'], ['2 times', false, 'Each step of 1 is ten times, not one more.'], ['20 times', false, 'Multiply the tens, don’t add them.']] }, practice: ['logs'], tool: 'growth' },
		] },
		{ title: 'Shapes', lessons: [
			{ id: 'triangles', title: 'Triangles', about: 'Sine, cosine and tangent, without tears', parts: [
				{ text: 'In a triangle with a square corner, <b>the shape depends only on the angle</b>. Make it bigger and every side grows together. So for each angle, someone worked out the ratios once, and named them.' },
				{ explore: 'right', start: { angle: 30, long: 10 } },
				{ list: ['<b>sin</b> = the side across from the angle / the longest side', '<b>cos</b> = the side beside the angle / the longest side', '<b>tan</b> = the side across / the side beside'] },
				{ text: 'To find an angle from two sides, go backwards: <b>tan⁻¹(across / beside)</b>. It’s the button marked tan⁻¹, or ATAN in Excel. Excel works in radians, so wrap it in DEGREES().' },
				{ heading: 'Without an angle' },
				{ text: '<b>Pythagoras: a² + b² = c²,</b> where c is the longest side. Go 3 along and 4 up, and you’re 5 from where you began.' },
				{ text: 'You use this already. A bed that dips 30° has a true thickness of the vertical thickness × cos 30°.' },
			], check: { ask: 'A ramp is 20 m long and rises at 10°. How do you find how high it goes?', choices: [['20 × sin 10°', true, 'Height is across from the angle, and 20 is the longest side.'], ['20 × cos 10°', false, 'That’s how far along it goes.'], ['20 × tan 10°', false, 'That’s for when you know the flat distance.']] }, practice: ['triangle', 'pythagoras'], tool: 'triangle' },
			{ id: 'scaling', title: 'Areas, volumes and scale', about: 'Why ants are strong and giants would break', parts: [
				{ text: 'Area is length × length. Volume is length × length × length. So when a thing gets bigger, <b>its volume runs away from its surface</b>.' },
				{ explore: 'bigger', start: { times: 2 } },
				{ list: ['<b>Triangle:</b> half the base × the height', '<b>Circle:</b> area πr², distance around 2πr', '<b>Cylinder:</b> πr² × its length', '<b>Cone or pyramid:</b> a third of the box around it. Handy for stockpiles.', '<b>Ball:</b> surface 4πr², volume 4/3 πr³'] },
				{ text: 'This explains a lot. Crushed rock dissolves faster, because it has more surface for its weight. Small animals lose heat fast. And PQ core weighs far more than NQ, though it’s less than twice as wide.' },
			], check: { ask: 'You double the diameter of a drill hole. How much more rock comes out per metre?', choices: [['4 times', true, 'The length is the same, so only the circle grows: 2 squared.'], ['2 times', false, 'The area of a circle goes with the square.'], ['8 times', false, 'That’s if the length doubled too.']] }, practice: ['scaling'] },
			{ id: 'vectors', title: 'Vectors', about: 'Numbers with a direction', parts: [
				{ text: 'Five kilometres isn’t enough to find a place. You need to know which way. A <b>vector</b> is a size and a direction together, and you can draw it as an arrow.' },
				{ explore: 'arrows', start: { east: 4, north: 5 } },
				{ text: 'To add them, put one at the end of the other. To do it with numbers, <b>split each into east and north, and add those separately</b>.' },
				{ list: ['<b>Splitting:</b> for a bearing measured from north, east = size × sin, north = size × cos.', '<b>Putting back:</b> size = √(east² + north²), and the direction comes from tan⁻¹.', '<b>Going up as well?</b> Just add a third number.'] },
				{ text: 'Forces, speeds and drill holes all add up like this. A hole’s survey is a chain of small vectors, end to end.' },
			], check: { ask: 'Walk 3 km east, then 4 km north. How far are you from the start?', choices: [['5 km', true, '√(9 + 16) = 5.'], ['7 km', false, 'That’s how far you walked.'], ['1 km', false, 'They don’t cancel. They’re in different directions.']] }, practice: ['vector'], tool: 'triangle' },
		] },
		{ title: 'Calculus, gently', lessons: [
			{ id: 'slopes', title: 'How fast is it changing?', about: 'Derivatives', parts: [
				{ text: 'A straight line has one slope. A curve has a different slope at every point. To find it, zoom in: <b>close enough up, every curve looks straight</b>. The slope there is the <b>derivative</b>.' },
				{ explore: 'tangent', start: { at: 1 } },
				{ text: 'If the curve is where something is, its slope is <b>speed</b>. The slope of speed is <b>acceleration</b>. At the top of a hill or the bottom of a bowl, the slope is zero, which is how you find the most or least of anything.' },
				{ list: ['<b>xⁿ becomes n × xⁿ⁻¹.</b> So x² becomes 2x, and x³ becomes 3x².', '<b>A number in front stays.</b> 5x² becomes 10x.', '<b>A plain number goes away.</b> It never changes, so its slope is zero.', '<b>Do each piece by itself,</b> then add.'] },
				{ text: 'With real data you don’t need any rule. Take the change in y over the change in x between neighbours. That’s a derivative good enough for a spreadsheet.' },
			], check: { ask: 'What’s the slope of 3x² + 4 at x = 2?', choices: [['12', true, 'The slope is 6x, and 6 × 2 = 12.'], ['16', false, 'That’s the height there. You want the slope.'], ['6', false, 'The slope is 6x. Now put in the 2.'], ['10', false, 'The 4 goes away. It doesn’t change.']] }, practice: ['derivative'], tool: 'graph' },
			{ id: 'areas', title: 'Adding up the bits', about: 'Integrals', parts: [
				{ text: 'Going the other way: if you know how fast water flows, how much came out? Multiply rate by time. If the rate keeps changing, <b>cut the time into thin strips</b>, and add them up.' },
				{ explore: 'strips', start: { count: 6 } },
				{ text: 'The answer is the <b>area under the curve</b>, and it’s called an <b>integral</b>. It undoes a derivative.' },
				{ list: ['<b>xⁿ becomes xⁿ⁺¹ / (n + 1).</b> So x becomes x²/2, and x² becomes x³/3.', '<b>Between two points:</b> work it out at the end, and take away the start.', '<b>With real data:</b> average each pair of neighbours, times the gap between them. Then add.'] },
				{ text: 'The average grade of an intercept is this. So is the volume of a pit from its cross-sections.' },
			], check: { ask: 'A pump speeds up steadily from 0 to 10 m³ an hour over 4 hours. How much came out?', choices: [['20 m³', true, 'The area is a triangle: half of 4 × 10.'], ['40 m³', false, 'That’s at full speed the whole time.'], ['10 m³', false, 'That’s the rate at the end.']] }, practice: ['integral'], tool: 'graph' },
		] },
		{ title: 'Chance and data', lessons: [
			{ id: 'chance', title: 'Chance', about: 'Why “at least one” is easier backwards', parts: [
				{ text: 'A chance runs from 0 (never) to 1 (always). If all the outcomes are equally likely, it’s <b>the ones you want / all of them</b>.' },
				{ list: ['<b>This and that:</b> multiply, if one doesn’t affect the other. Two sixes in a row is 1/6 × 1/6.', '<b>This or that:</b> add, if they can’t both happen.', '<b>Not this:</b> 1 minus it.'] },
				{ text: 'For <b>at least one</b>, don’t add up the chances. Work out the chance of missing every time, and take it from 1.' },
				{ explore: 'tries', start: { chance: 10, count: 10 } },
				{ text: 'So a 1 in 10 chance, tried ten times, is about 65%. It isn’t a sure thing. And <b>coins don’t remember</b>. Nine dry holes don’t make the tenth one due.' },
				{ heading: 'Rare things' },
				{ text: 'Say a test is right 95% of the time, and it’s for something only 1 in 1,000 have. Test 1,000 and you’ll find the one, plus <b>about 50 false alarms</b>. When the thing is rare, most alarms are false.' },
			], check: { ask: 'You roll a die twice. What’s the chance of at least one six?', choices: [['About 31%', true, '1 − (5/6 × 5/6) = 11/36.'], ['About 33%', false, 'Adding 1/6 and 1/6 counts two sixes twice.'], ['About 3%', false, 'That’s two sixes in a row.']] }, practice: ['chance', 'once'] },
			{ id: 'average', title: 'Averages', about: 'And how one number can drag them', parts: [
				{ text: 'The <b>mean</b> is what people call the average: add them up and divide. The <b>median</b> is the middle one when they’re in order. When they’re far apart, a few big numbers are doing the pulling.' },
				{ explore: 'average', start: { odd: 40 } },
				{ text: 'Neither is wrong. The median says what a typical one is like. The mean says what you’d get if you mixed them all together. <b>For gold, you mine the mixture</b>, so the mean matters. But find out how much of it rests on one sample.' },
				{ list: ['<b>Weighted mean:</b> when some count for more, multiply each by its weight, add, and divide by the total weight. That’s how intercepts are averaged.', '<b>Don’t average averages,</b> unless the groups are the same size.'] },
			], check: { ask: 'Nine people earn $50,000 and one earns $1,000,000. What’s the median?', choices: [['$50,000', true, 'Line them up, and the middle ones are both $50,000.'], ['$145,000', false, 'That’s the mean. Nobody there earns it.'], ['$525,000', false, 'That’s halfway between the two. Line up all ten.']] }, practice: ['average', 'weighted'], tool: 'numbers' },
			{ id: 'spread', title: 'Spread, and the bell curve', about: 'What’s normal, and what isn’t', parts: [
				{ text: 'Two sets can have the same average and be nothing alike. The <b>standard deviation</b> says how far from the average a typical one is.' },
				{ explore: 'bell', start: { spread: 5, away: 1 } },
				{ text: 'When lots of small, separate things add up, you get this <b>bell curve</b>. The numbers to remember are <b>68, 95 and 99.7</b>: the percent within one, two and three standard deviations.' },
				{ list: ['<b>Not everything is a bell.</b> Assays, incomes and river floods have a long tail on one side. Try taking logs first.', '<b>More samples, a better average.</b> Its error shrinks with the square root: four times the samples for half the error.', '<b>Two things that rise together</b> may have nothing to do with each other. Look for what’s behind both.'] },
			], check: { ask: 'A lab standard averages 5.0, with a standard deviation of 0.1. Today it reads 5.35. What do you think?', choices: [['Something’s wrong', true, 'That’s 3.5 standard deviations away. It should almost never happen.'], ['It’s fine', false, 'Only about 1 in 2,000 would be that far out.'], ['The average has changed to 5.35', false, 'One reading can’t tell you that. Run it again.']] }, practice: ['bell'], tool: 'numbers' },
		] },
	];
	const LIST = PARTS.flatMap(({ lessons }) => lessons);
	return { PARTS, LIST, find: id => LIST.find(lesson => lesson.id === id) };
})();
