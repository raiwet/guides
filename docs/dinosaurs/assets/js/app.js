(function () {
	const { say, whole } = Draw, { KINDS, GROUPS, find, group } = Dinosaurs;

	// The lessons, the problems and the tabs are the shared part of every guide: learn.js. ToolParts is in learn-parts.js
	const learn = Learn({ key: 'dinosaurs-guide' }), { el, start, number, box, pills, result, problem, showTool } = learn;
	const { typed, figure, pair, note, table, select, example, unread, UNREAD } = ToolParts(learn);
	const sub = text => el('h3', { textContent: text }), sorted = [...KINDS].sort((a, b) => a.name.localeCompare(b.name)), choose = (id, name, first) => select(id, name, sorted.map(({ id, name }) => [id, name]), first), kg = mass => mass >= 1 ? `${say(mass)} t` : `${say(mass * 1000)} kg`, when = ({ from, to }) => `${say(from)} to ${say(to)} million years ago`;
	const THINGS = [['a house cat', 0.0045], ['a person', 0.075], ['a horse', 0.5], ['a pickup truck', 2.3], ['an African elephant', 6], ['a loaded cement truck', 30]], like = mass => { const [name, each] = THINGS.reduce((best, one) => Math.abs(Math.log(one[1] / mass)) < Math.abs(Math.log(best[1] / mass)) ? one : best), many = mass / each; return many > 0.75 && many < 1.35 ? `About as heavy as ${name}` : `About ${say(many, 2)} times as heavy as ${name}`; };

	const TOOLS = {
		look: { name: 'Look one up', about: 'Size, age, food, and how to say it.', fields: () => [choose('look', 'Dinosaur', 'trex')],
			answer() {
				const one = find(typed('look', 'trex')), kin = group(one.group), met = KINDS.filter(other => other !== one && Dinosaurs.together(one, other) && (other.where === one.where || (/Western North|Alberta/.test(other.where) && /Western North|Alberta/.test(one.where))));
				return [result(one.name, `${one.say}. It means “${one.means}”.`, one.note), figure({ dino: { id: one.id } }), table(null, [['Lived', when(one)], ['Period', `${Time.where((one.from + one.to) / 2).period}`], ['Where', one.where], ['Length', `${say(one.long)} m`], ['Weight', `${kg(one.mass)}. ${like(one.mass)}`], ['Ate', one.food], ['Group', `${kin.name}: ${kin.plain.toLowerCase()}`], ['Near here', one.here || 'Not found'], ...(met.length ? [['Neighbours', met.map(({ name }) => name).join(', ')]] : [])]), note('Sizes are for big adults, and are estimates. The outline is the shape of its group.')];
			} },

		beside: { name: 'Side by side', about: 'Two dinosaurs and a person, all to the same scale.', fields: () => [choose('beside-one', 'First', 'trex'), choose('beside-two', 'Second', 'tri')],
			answer() {
				const one = find(typed('beside-one', 'trex')), two = find(typed('beside-two', 'tri'));
				if (one === two) return problem('Pick two different ones.');
				const [big, less] = one.mass >= two.mass ? [one, two] : [two, one], times = big.mass / less.mass, long = Math.max(one.long, two.long) / Math.min(one.long, two.long), both = Dinosaurs.together(one, two);
				return [result(times < 1.05 ? 'About the same weight' : `${big.name} was ${say(times, 2)} times as heavy`, `${long < 1.05 ? 'They were about the same length.' : `${one.long > two.long ? one.name : two.name} was ${say(long, 2)} times as long.`}`, both ? 'They were alive at the same time.' : 'They never met. They lived at different times.'), figure({ beside: { ids: [one.id, two.id] } }), table(['', one.name, two.name], [['Length', ...[one, two].map(({ long }) => `${say(long)} m`)], ['Weight', ...[one, two].map(({ mass }) => kg(mass))], ['Lived', ...[one, two].map(({ from, to }) => `${say(from)} to ${say(to)} Ma`)], ['Where', one.where, two.where], ['Ate', one.food, two.food]]), note('The person is 1.7 m tall.')];
			} },

		met: { name: 'Could they meet?', about: 'Whether two dinosaurs shared a time and a place.', fields: () => [choose('met-one', 'First', 'trex'), choose('met-two', 'Second', 'stego')],
			answer() {
				const one = find(typed('met-one', 'trex')), two = find(typed('met-two', 'stego'));
				if (one === two) return problem('Pick two different ones.');
				const both = Dinosaurs.together(one, two), [old, young] = one.to >= two.to ? [one, two] : [two, one], gap = old.to - young.from, isNear = one.where === two.where || [one, two].every(({ where }) => /Western North|Alberta/.test(where)), room = Math.max(3, (Math.max(one.from, two.from) - Math.min(one.to, two.to)) * 0.06), period = at => Time.where(at).period;
				return [both ? result(isNear ? 'They could have met' : 'Same time, different lands', `Both were alive from ${say(both.from)} to ${say(both.to)} million years ago.`, isNear ? '' : `One is from ${one.where}, and the other from ${two.where}.`) : result(`No. They missed by ${say(gap)} million years`, `${old.name} was gone before ${young.name} began.`, gap > young.to ? `${young.name} is closer in time to you than to ${old.name}.` : ''), figure({ spans: { rows: [{ name: one.name, from: one.from, to: one.to }, { name: two.name, from: two.from, to: two.to, look: 'fill-second' }], from: Math.max(one.from, two.from) + room, to: Math.max(0, Math.min(one.to, two.to) - room) } }), table(null, [one, two].map(({ name, from, to, where }) => [name, `${period((from + to) / 2)}, ${say(from)} to ${say(to)} Ma. ${where}`])), note('Dates are from the fossils found so far. The real ranges are likely a bit longer at both ends.')];
			} },

		speed: { name: 'Speed', about: 'From a footprint and a stride, by Alexander’s rule.', fields: () => [pair(box('speed-foot', 'Footprint length, cm', '50'), box('speed-stride', 'Stride, m', '2.6')), note('The stride is from one footprint to the next one of the same foot: two steps.'), example('speed', { 'speed-foot': '86', 'speed-stride': '3.8' })],
			answer() {
				const foot = number('speed-foot'), stride = number('speed-stride');
				if (unread(['speed-foot', 'speed-stride'])) return problem(UNREAD);
				if (foot === null || stride === null) return problem('Type both.');
				if (!(foot >= 2 && foot <= 150)) return problem('Footprints here go from 2 to 150 cm.');
				if (!(stride > 0 && stride <= 15)) return problem('The stride goes up to 15 m.');
				const { hip, speed, ratio, gait } = Dinosaurs.speed(foot / 100, stride);
				if (ratio < 0.4 || ratio > 5) return problem(`That stride is ${say(ratio, 2)} times its hip height. Real ones are about 0.7 to 5. Check the units, and that it’s the same foot.`);
				return [result(`About ${say(speed * 3.6, 2)} km/h`, `${gait[0].toUpperCase()}${gait.slice(1)}. That’s ${say(speed, 2)} m/s.`, speed * 3.6 < 5.5 ? 'You could keep up at a walk.' : speed * 3.6 < 12 ? 'You could keep up at a jog.' : speed * 3.6 < 25 ? 'You’d have to sprint.' : 'It would catch you.'), figure({ trackway: { foot: foot / 100, stride, gait } }), table(null, [['Hip height', `about ${say(hip)} m`], ['Stride ÷ hips', say(ratio, 2)], ['Walking', 'under 2'], ['Trotting', '2 to 2.9'], ['Running', 'over 2.9']]), note('v = 0.25 × g^0.5 × stride^1.67 × hip^−1.17. Hips are taken as 4 footprints high. Soft mud and odd feet can throw it off, so call it good to within a factor of about 1.5.')];
			} },

		weight: { name: 'Weight', about: 'From the distance around its leg bones.', fields: () => { const isFour = typed('weight-legs') === 'four'; return [pills('weight-legs', 'It walked on', [['', 'Two legs'], ['four', 'Four legs']], () => showTool('weight')), ...(isFour ? [pair(box('weight-thigh', 'Around the thigh bone, cm', '49'), box('weight-arm', 'Around the upper arm, cm', '46'))] : [box('weight-thigh', 'Around the thigh bone, cm', '59')]), example('weight', isFour ? { 'weight-thigh': '49', 'weight-arm': '46' } : { 'weight-thigh': '59' })]; },
			answer() {
				const isFour = typed('weight-legs') === 'four', thigh = number('weight-thigh'), arm = isFour ? number('weight-arm') : undefined;
				if (unread(['weight-thigh', ...(isFour ? ['weight-arm'] : [])])) return problem(UNREAD);
				if (thigh === null || arm === null) return problem(isFour ? 'Type both.' : 'Type the distance around the bone, at its thinnest.');
				if ([thigh, arm ?? thigh].some(value => !(value >= 0.5 && value <= 120))) return problem('Use 0.5 to 120 cm. It’s the distance around, not across.');
				const mass = Dinosaurs.weight({ thigh: thigh * 10, arm: isFour ? arm * 10 : undefined }) / 1000, near = [...KINDS].sort((a, b) => Math.abs(Math.log(a.mass / mass)) - Math.abs(Math.log(b.mass / mass))).slice(0, 3), write = value => value >= 1 ? `${say(value, 2)} t` : `${say(value * 1000, 2)} kg`;
				return [result(`About ${write(mass)}`, `${like(mass)}.`, `Likely between ${write(mass * 0.75)} and ${write(mass * 1.25)}.`), figure({ ladder: { rows: [...near.map(({ name, mass }) => ({ name: name.replace('Tyrannosaurus', 'T.'), value: mass * 1000 })), { name: 'Yours', value: mass * 1000, picked: true }].sort((a, b) => a.value - b.value), unit: ' kg', label: 'Weights' } }), note(`log(grams) = 2.754 × log(${isFour ? 'thigh + arm' : 'thigh × √2'}, in mm) − 1.097. From Campione and Evans. Measure around the shaft at its thinnest. If you only have the width, multiply by about 3.14.`)];
			} },

		here: { name: 'Near here', about: 'Dinosaurs from Saskatchewan and Alberta, by place.', fields: () => [pills('here', 'Show', [['', 'Saskatchewan'], ['Alberta', 'Alberta']])],
			answer() {
				const where = typed('here') || 'Saskatchewan', list = KINDS.filter(({ here }) => here.includes(where)).sort((a, b) => b.from - a.from || a.to - b.to);
				return [result(`${list.length} from this guide are from ${where}`, where === 'Alberta' ? 'Over 50 kinds are known from Alberta. It was the sea’s western shore.' : 'All from the southwest, from the last million years or so. Before that, most of the province was sea.', where === 'Alberta' ? 'See them at the Royal Tyrrell Museum in Drumheller, and Dinosaur Provincial Park.' : 'See them at the Royal Saskatchewan Museum in Regina, and the T. rex Discovery Centre in Eastend.'), figure({ spans: { rows: list.map(({ name, from, to }) => ({ name, from, to })), from: 78, to: 65 } }), table(['Dinosaur', 'Length', 'Weight'], list.map(({ name, long, mass }) => [name, `${say(long)} m`, kg(mass)])), ...(where === 'Saskatchewan' ? [sub('Not dinosaurs, but from here'), table(null, [['Big Bert', 'A crocodile, 92 million years old, from near Carrot River'], ['Mo', 'A long-necked sea reptile, from near Ponteix'], ['Tylosaurus', 'A giant sea lizard, from Lake Diefenbaker']])] : []), note('The dates are for the whole kind, wherever it’s found.')];
			} },
	};

	start(TOOLS);
})();
