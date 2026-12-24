// The things to play with in the lessons: some sliders and choices, and what they draw and say.
//   controls   { id, name, from, to, step, show } for a slider, or { id, name, options } to pick one
//   show       takes their values, and gives back { figures, words }
// Nothing here touches the page.
const Explorers = (function () {
	const { say, whole } = Draw, { KINDS, GROUPS, find, group } = Dinosaurs, small = text => text[0].toLowerCase() + text.slice(1), pick = (id, name, list) => ({ id, name, options: list.map(one => [one.id, one.name]) }), few = ids => ids.map(find), kg = mass => mass >= 1 ? `${say(mass)} tonnes` : `${say(mass * 1000)} kg`;
	const about = id => { const one = find(id); return { figures: [{ dino: { id } }], words: `<b>${say(one.from)} to ${say(one.to)} million years ago. About ${kg(one.mass)}.</b> ${one.note}` }; };
	const ACTS = { Triassic: 'Dinosaurs start small, and share the world with bigger, odder reptiles. An extinction at the end clears the way.', Jurassic: 'The giants. Long-necks, plated ones, big hunters, and the first birds.', Cretaceous: 'The most kinds. Tyrannosaurs, horned ones, duckbills, and flowers under their feet. It ends in one bad day.' };
	const TEETH = { knife: 'Slicing meat. Like a steak knife: thin, curved, with a saw edge. <b>Allosaurus, Velociraptor.</b>', crush: 'Crushing bone. As thick as a banana, so it doesn’t snap. <b>T. rex.</b>', grind: 'Grinding plants. Hundreds of teeth, packed together, always being replaced. <b>Edmontosaurus, Triceratops.</b>', peg: 'Raking leaves. A comb at the front, and nothing for chewing. <b>Diplodocus.</b>' };

	return {
		stance: { controls: [{ id: 'kind', name: 'Legs', options: [['upright', 'Dinosaur'], ['half', 'Crocodile'], ['sprawl', 'Lizard']] }], show({ kind }) {
			return { figures: [{ stance: { kind } }], words: { upright: '<b>Straight under.</b> Bone holds the weight, not muscle. So it can walk all day, breathe while it runs, and get very big.', half: '<b>Partly out.</b> A crocodile can lift itself up for a quick run, then settles back down.', sprawl: '<b>Out to the side.</b> Each step bends the body, which squeezes the lungs. It has to stop for breath.' }[kind] };
		} },
		hips: { controls: [{ id: 'kind', name: 'Hip', options: [['lizard', 'Lizard-hipped'], ['bird', 'Bird-hipped']] }], show({ kind }) {
			return { figures: [{ hips: { kind } }], words: kind === 'bird' ? '<b>The pubis points back</b>, beside the ischium. It makes room for a big gut. Every one of them ate plants: Triceratops, Stegosaurus, duckbills.' : '<b>The pubis points forward.</b> Meat-eaters and long-necks: T. rex, Diplodocus. The dark spot is the open socket that all dinosaurs have.' };
		} },
		tree: { controls: [pick('id', 'Group', GROUPS)], show({ id }) {
			const one = group(id); return { figures: [{ tree: { picked: id } }], words: `<b>${one.plain}.</b> ${one.look}. ${one.like}.` };
		} },
		acts: { controls: [{ id: 'name', name: 'Period', options: Object.keys(ACTS).map(name => [name, name]) }], show({ name }) {
			const one = Time.PERIODS.find(other => other.name === name), rows = KINDS.filter(({ from, to }) => from <= one.from && to >= one.to).sort((a, b) => b.from - a.from), some = rows.length > 9 ? rows.filter((_, i) => i % Math.ceil(rows.length / 8) === 0) : rows;
			return { figures: [{ spans: { rows: some.map(({ name, from, to }) => ({ name, from, to })), from: one.from, to: one.to } }], words: `<b>${say(one.from)} to ${say(one.to)} million years ago.</b> ${ACTS[name]}` };
		} },
		theropods: { controls: [pick('id', 'Show', few(['trex', 'allo', 'spino', 'veloci', 'ornitho', 'nano']))], show: ({ id }) => about(id) },
		sauropods: { controls: [pick('id', 'Show', few(['diplo', 'brachio', 'patago', 'plateo']))], show: ({ id }) => about(id) },
		plants: { controls: [pick('id', 'Show', few(['tri', 'centro', 'pachy', 'stego', 'ankylo', 'edmonto', 'para']))], show: ({ id }) => about(id) },
		leg: { controls: [{ id: 'thigh', name: 'Around the thigh bone', from: 50, to: 640, step: 10, show: value => `${say(value / 10)} cm` }], show({ thigh }) {
			const mass = Dinosaurs.weight({ thigh }) / 1000, close = KINDS.filter(one => one.group === 'theropod').sort((a, b) => Math.abs(Math.log(a.mass / mass)) - Math.abs(Math.log(b.mass / mass)))[0];
			return { figures: [{ graph: { label: 'Weight against the size of the thigh bone', x: { from: 0, to: 65, name: 'cm around' }, y: { from: 0, to: 12, name: 'tonnes' }, lines: [{ points: Array.from({ length: 65 }, (_, i) => [i + 1, Dinosaurs.weight({ thigh: (i + 1) * 10 }) / 1000]) }], dots: [{ x: thigh / 10, y: mass, name: kg(Number(mass.toPrecision(2))) }] } }], words: `On two legs, that’s about <b>${kg(Number(mass.toPrecision(2)))}</b>, nearest to ${close.name}. Scotty’s is 59 cm.` };
		} },
		tracks: { controls: [{ id: 'kind', name: 'Track', options: [['three', 'Thin toes'], ['blunt', 'Blunt toes'], ['round', 'Round']] }], show({ kind }) {
			return { figures: [{ track: { kind } }], words: { three: '<b>A meat-eater.</b> Three long, thin toes, often with claw marks.', blunt: '<b>A duckbill or its kin.</b> Three short, fat toes, about as wide as it’s long.', round: '<b>A long-neck.</b> A big round back foot, with the half-moon of the front foot ahead of it.' }[kind] };
		} },
		stride: { controls: [{ id: 'foot', name: 'Footprint', from: 0.1, to: 0.9, step: 0.05, show: value => `${say(value * 100)} cm` }, { id: 'stride', name: 'Stride', from: 0.5, to: 8, step: 0.1, show: value => `${say(value)} m` }], show({ foot, stride }) {
			const { hip, speed, gait, ratio } = Dinosaurs.speed(foot, stride), sane = ratio < 5;
			return { figures: [{ trackway: { foot, stride, gait: sane ? gait : '' } }], words: sane ? `Hips about ${say(hip)} m up. <b>${gait[0].toUpperCase()}${gait.slice(1)}, at about ${say(speed * 3.6, 2)} km/h.</b>` : `Hips about ${say(hip)} m up. A stride ${say(ratio, 2)} times that is longer than any known. <b>Are those really its next footprints?</b>` };
		} },
		teeth: { controls: [{ id: 'kind', name: 'Teeth', options: [['knife', 'Blades'], ['crush', 'Spikes'], ['grind', 'Packed rows'], ['peg', 'Pegs']] }], show: ({ kind }) => ({ figures: [{ teeth: { kind } }], words: TEETH[kind] }) },
		growth: { controls: [{ id: 'age', name: 'Age', from: 1, to: 40, step: 1, show: value => `${value} year${value === 1 ? '' : 's'}` }], show({ age }) {
			const full = 8.4, line = isNew => Array.from({ length: 41 }, (_, i) => [i, Dinosaurs.grown(i, isNew) * full]), now = Dinosaurs.grown(age, true) * full, old = Dinosaurs.grown(age, false) * full;
			return { figures: [{ graph: { label: 'How T. rex grew: the older idea and the 2026 one', x: { from: 0, to: 40, name: 'years old' }, y: { from: 0, to: 9, name: 'tonnes' }, lines: [{ points: line(false), look: 'look-faint' }, { points: line(true) }], dots: [{ x: age, y: now, name: '2026' }, { x: age, y: old, look: 'fill-faint', name: Math.abs(now - old) > 1 ? 'older idea' : '' }] } }], words: `At ${age}, about <b>${say(now, 2)} tonnes</b> by the 2026 study, and ${say(old, 2)} by the older idea. These curves are sketches of the two.` };
		} },
		scotty: { controls: [pick('id', 'Beside Scotty', few(['tri', 'edmonto', 'ankylo', 'thescelo', 'veloci', 'patago']))], show({ id }) {
			const one = find(id), met = Dinosaurs.together(find('trex'), one), isNear = /Western North/.test(one.where);
			return { figures: [{ beside: { ids: ['trex', id] } }], words: `<b>${one.name}: ${say(one.long)} m, about ${kg(one.mass)}.</b> ${met && isNear ? 'It lived beside Scotty.' : met ? `Same time, but it lived in ${one.where}.` : `They never met. It was gone ${say(one.to - 66)} million years before Scotty.`} ${one.note}` };
		} },
	};
})();
