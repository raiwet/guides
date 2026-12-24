// The dinosaurs, and the sums. Nothing here touches the page.
//   KINDS      { id, name, say, means, group, shape, from, to, long, mass, food, where, note, here }
//                from, to in millions of years. long in metres and mass in tonnes, for a big adult. say is how to say it.
//                here is where near home it's found: Saskatchewan, Alberta, or empty
//   GROUPS     { id, name, plain, hip, look, like }
//   NOT        what gets called a dinosaur, and isn't: { name, was, tell, from, to }
//   weight     from the distance around leg bones, in mm: weight({ thigh }) on two legs, weight({ thigh, arm }) on four. Kilograms
//   speed      from a footprint and a stride, in metres: { hip, speed, ratio, gait }
//   grown      the share of full weight at an age: the old idea of how T. rex grew, or the new one
const Dinosaurs = (function () {
	const KINDS = [
		['trex', 'Tyrannosaurus rex', 'tie-RAN-oh-SORE-us', 'king of the tyrant lizards', 'theropod', 'hunter', 68, 66, 12.5, 8.8, 'Meat, and bone with it', 'Western North America', 'Its bite is the strongest known for any land animal. Eyes that faced forward, a fine nose, and small, strong arms.', 'Saskatchewan and Alberta'],
		['nano', 'Nanotyrannus', 'NAN-oh-tie-RAN-us', 'dwarf tyrant', 'theropod', 'hunter', 67, 66, 6, 0.7, 'Meat', 'Western North America', 'For 40 years, people argued over whether it was only a young T. rex. In 2025 two studies found it was a small kind of its own.', ''],
		['alberto', 'Albertosaurus', 'al-BERT-oh-SORE-us', 'lizard from Alberta', 'theropod', 'hunter', 71, 69, 8.5, 2, 'Meat', 'Alberta', 'A lighter, faster cousin of T. rex. Over a dozen were found together in one bed.', 'Alberta'],
		['gorgo', 'Gorgosaurus', 'GOR-go-SORE-us', 'dreadful lizard', 'theropod', 'hunter', 77, 75, 8, 2.5, 'Meat', 'Alberta', 'One young one was found with two small dinosaurs’ legs in its stomach.', 'Alberta'],
		['allo', 'Allosaurus', 'AL-oh-SORE-us', 'different lizard', 'theropod', 'hunter', 155, 145, 8.5, 2, 'Meat', 'Western United States, Portugal', 'The common big hunter of the Jurassic, 80 million years before T. rex.', ''],
		['giga', 'Giganotosaurus', 'JIG-a-NOTE-oh-SORE-us', 'giant southern lizard', 'theropod', 'hunter', 99, 95, 12.5, 7.5, 'Meat', 'Argentina', 'About as long as T. rex, but lighter, with teeth for slicing in place of crushing.', ''],
		['spino', 'Spinosaurus', 'SPINE-oh-SORE-us', 'spine lizard', 'theropod', 'sailed', 100, 94, 14, 7.4, 'Fish, mostly', 'North Africa', 'The longest meat-eater known. It had a paddle for a tail. How well it swam is still argued over.', ''],
		['veloci', 'Velociraptor', 'vel-OSS-ih-RAP-tor', 'swift thief', 'theropod', 'sprinter', 75, 71, 2, 0.018, 'Small animals', 'Mongolia', 'Turkey-sized and feathered, not like in the films. One was found locked in a fight with a Protoceratops.', ''],
		['deino', 'Deinonychus', 'die-NON-ih-kus', 'terrible claw', 'theropod', 'sprinter', 115, 108, 3.3, 0.07, 'Meat', 'Western United States', 'It started the idea, in the 1960s, that dinosaurs were quick and warm. The films’ raptors are based on it.', ''],
		['ornitho', 'Ornithomimus', 'or-NITH-oh-MY-mus', 'bird mimic', 'theropod', 'sprinter', 76, 66, 3.8, 0.17, 'Plants, mostly', 'Alberta', 'Like an ostrich, with a toothless beak. Ones from Alberta were the first feathered dinosaurs found in the Americas.', 'Alberta'],
		['archaeo', 'Archaeopteryx', 'ARK-ee-OP-ter-ix', 'ancient wing', 'theropod', 'sprinter', 150, 148, 0.5, 0.0009, 'Insects and small animals', 'Germany', 'The first known bird, or close to it: feathers and wings, with teeth, claws and a bony tail.', ''],
		['coelo', 'Coelophysis', 'SEE-lo-FIE-sis', 'hollow form', 'theropod', 'sprinter', 215, 201, 3, 0.02, 'Small animals', 'Southwestern United States', 'Hundreds were found in one place in New Mexico.', ''],
		['herrera', 'Herrerasaurus', 'eh-RARE-ah-SORE-us', 'Herrera’s lizard', 'theropod', 'hunter', 233, 229, 4.5, 0.27, 'Meat', 'Argentina', 'One of the oldest dinosaurs known, from when they were rare. Where it sits on the family tree isn’t settled.', ''],
		['plateo', 'Plateosaurus', 'PLAT-ee-oh-SORE-us', 'broad lizard', 'sauropod', 'longneck', 214, 204, 8, 2.5, 'Plants', 'Europe', 'An early cousin of the giants. It walked on two legs, unlike the outline here.', ''],
		['diplo', 'Diplodocus', 'dip-LOD-oh-kus', 'double beam', 'sauropod', 'longneck', 154, 151, 26, 14, 'Low plants', 'Western United States', 'Nearly half of it was tail. It was light for its length.', ''],
		['brachio', 'Brachiosaurus', 'BRACK-ee-oh-SORE-us', 'arm lizard', 'sauropod', 'browser', 154, 150, 21, 35, 'Treetops', 'Western United States', 'Its front legs were longer than its back ones, so it reached high.', ''],
		['patago', 'Patagotitan', 'pat-AG-oh-TIE-tan', 'giant from Patagonia', 'sauropod', 'longneck', 102, 100, 31, 57, 'Plants', 'Argentina', 'Among the biggest land animals ever. As heavy as nine or ten elephants.', ''],
		['stego', 'Stegosaurus', 'STEG-oh-SORE-us', 'roof lizard', 'armour', 'plated', 155, 145, 7, 5, 'Low plants', 'Western United States', 'Plates for show, or to shed heat, or both. The spikes on its tail were for fighting: Allosaurus bones have holes that fit.', ''],
		['ankylo', 'Ankylosaurus', 'an-KIE-loh-SORE-us', 'fused lizard', 'armour', 'armoured', 68, 66, 7, 6, 'Low plants', 'Western North America', 'Armoured from head to tail. The club on its tail could break bone.', 'Alberta'],
		['edmonto', 'Edmontosaurus', 'ed-MON-toh-SORE-us', 'lizard from Edmonton', 'ornithopod', 'duckbill', 73, 66, 11, 5, 'Twigs, leaves and cones', 'Western North America', 'Herds of thousands. A few have been found with their skin.', 'Saskatchewan and Alberta'],
		['para', 'Parasaurolophus', 'PA-ra-SORE-oh-LOFE-us', 'near crested lizard', 'ornithopod', 'duckbill', 77, 73, 9.5, 3.5, 'Leaves and twigs', 'Western North America', 'Its long crest was hollow, and likely made a deep horn-like call. The outline here leaves the crest off.', 'Alberta'],
		['thescelo', 'Thescelosaurus', 'THESS-kel-oh-SORE-us', 'wonderful lizard', 'ornithopod', 'duckbill', 68, 66, 3.7, 0.34, 'Low plants', 'Western North America', 'Small and plain, and one of Scotty’s neighbours. One kind is named for Saskatchewan: assiniboiensis.', 'Saskatchewan and Alberta'],
		['iguano', 'Iguanodon', 'ig-WAN-oh-don', 'iguana tooth', 'ornithopod', 'duckbill', 126, 122, 10, 4, 'Plants', 'Europe', 'The second dinosaur ever named. Its thumb spike was first put on its nose by mistake.', ''],
		['tri', 'Triceratops', 'try-SERRA-tops', 'three-horned face', 'horned', 'horned', 68, 66, 8.5, 7, 'Low, tough plants', 'Western North America', 'The commonest big dinosaur of Scotty’s time, and on the menu: some have T. rex bite marks.', 'Saskatchewan and Alberta'],
		['centro', 'Centrosaurus', 'SEN-tro-SORE-us', 'pointed lizard', 'horned', 'horned', 76.5, 75.5, 5.5, 2.3, 'Low plants', 'Alberta', 'Thousands died together near Hilda, Alberta, likely drowned in a flood. It had one big horn, on its nose.', 'Alberta'],
		['proto', 'Protoceratops', 'PRO-toe-SERRA-tops', 'first horned face', 'horned', 'horned', 75, 71, 2, 0.1, 'Low plants', 'Mongolia', 'Sheep-sized, with a frill and no real horns. Dozens are known, from eggs to old ones.', ''],
		['pachy', 'Pachycephalosaurus', 'PACK-ee-SEFF-a-lo-SORE-us', 'thick-headed lizard', 'horned', 'domed', 68, 66, 4.5, 0.45, 'Plants, perhaps some meat', 'Western North America', 'Its skull was 25 cm thick on top. Many have healed dents, so they likely butted each other.', ''],
	].map(([id, name, say, means, group, shape, from, to, long, mass, food, where, note, here]) => ({ id, name, say, means, group, shape, from, to, long, mass, food, where, note, here }));
	const GROUPS = [
		['theropod', 'Theropods', 'Meat-eaters on two legs, and birds', 'lizard', 'Two legs, sharp teeth or a beak, hollow bones, three main toes', 'T. rex, Velociraptor, chickens'],
		['sauropod', 'Sauropods', 'Long-necks', 'lizard', 'Four pillar legs, a tiny head on a long neck, a long tail', 'Diplodocus, Brachiosaurus'],
		['armour', 'Armoured and plated', 'Tanks and plates', 'bird', 'Bone set in the skin: plates, spikes, studs or a club', 'Stegosaurus, Ankylosaurus'],
		['ornithopod', 'Ornithopods', 'Duckbills and their kin', 'bird', 'A beak in front, rows of grinding teeth behind, and could walk on two legs or four', 'Edmontosaurus, Iguanodon'],
		['horned', 'Horned and domed', 'Frills, horns and thick skulls', 'bird', 'A shelf or frill of bone at the back of the skull', 'Triceratops, Pachycephalosaurus'],
	].map(([id, name, plain, hip, look, like]) => ({ id, name, plain, hip, look, like }));
	const NOT = [
		['Pterosaurs (“pterodactyls”)', 'Flying reptiles, and close cousins of dinosaurs', 'A wing held up by one very long finger', 230, 66],
		['Mosasaurs', 'Giant sea lizards, related to snakes and monitors', 'Flippers, and they lived in the sea', 95, 66],
		['Plesiosaurs', 'Sea reptiles with four flippers', 'Flippers, and they lived in the sea', 205, 66],
		['Ichthyosaurs', 'Sea reptiles shaped like dolphins', 'A fish-like tail and flippers', 249, 90],
		['Dimetrodon', 'A sail-backed animal closer to you than to any dinosaur', 'Legs out to the side, and it died out 40 million years before dinosaurs', 295, 272],
		['Crocodiles', 'The dinosaurs’ closest living relatives, after birds', 'Legs mostly out to the side', 100, 0],
		['Mammoths', 'Elephants with fur', 'A mammal, 60 million years too late', 5, 0.004],
	].map(([name, was, tell, from, to]) => ({ name, was, tell, from, to }));
	const find = id => KINDS.find(one => one.id === id), group = id => GROUPS.find(one => one.id === id);
	// Campione and Evans. On two legs, the thigh bone stands in for both by a factor of the square root of 2
	const weight = ({ thigh, arm }) => 10 ** (2.754 * Math.log10(arm === undefined ? thigh * Math.SQRT2 : thigh + arm) - 1.097) / 1000;
	// Alexander. Hips are about 4 footprints high, and a stride under 2 hips is a walk
	function speed(foot, stride) { const hip = foot * 4, ratio = stride / hip; return { hip, ratio, speed: 0.25 * Math.sqrt(9.81) * stride ** 1.67 * hip ** -1.17, gait: ratio < 2 ? 'walking' : ratio < 2.9 ? 'trotting' : 'running' }; }
	const curve = (age, middle, rate) => 1 / (1 + Math.exp(-(age - middle) * rate)), grown = (age, isNew) => isNew ? curve(age, 21, 0.17) : curve(age, 16, 0.5);
	const together = (a, b) => { const from = Math.min(a.from, b.from), to = Math.max(a.to, b.to); return from >= to ? { from, to } : null; };
	return { KINDS, GROUPS, NOT, find, group, weight, speed, grown, together };
})();
