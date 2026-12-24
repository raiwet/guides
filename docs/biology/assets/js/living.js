// The reference facts and numbers. Nothing here touches the page. The README says where they come from.
const Living = (function () {
	// Sizes in metres
	const SIZES = [['water', 'Water molecule', 2.8e-10], ['protein', 'A protein', 5e-9], ['virus', 'Flu virus', 1e-7], ['bacterium', 'Bacterium', 2e-6], ['blood', 'Red blood cell', 7.5e-6], ['leaf', 'Leaf cell', 5e-5], ['egg', 'Human egg', 1.2e-4], ['ant', 'An ant', 4e-3], ['person', 'A person', 1.7]].map(([id, name, size]) => ({ id, name, size }));

	// Parts of a cell: name, what it does, and which kinds of cell have it
	const PARTS = { membrane: ['Membrane', 'The skin. It decides what gets in and out.', ['animal', 'plant', 'bacterium']], nucleus: ['Nucleus', 'Holds the DNA, and copies out the parts that are needed.', ['animal', 'plant']], dna: ['Loop of DNA', 'With no nucleus, it floats free.', ['bacterium']], ribosome: ['Ribosomes', 'They build proteins. Every living thing has them.', ['animal', 'plant', 'bacterium']], mitochondrion: ['Mitochondria', 'They burn sugar with oxygen, to make the cell’s fuel (ATP).', ['animal', 'plant']], packer: ['Golgi body', 'Finishes proteins, packs them, and ships them out.', ['animal', 'plant']], chloroplast: ['Chloroplasts', 'They catch light and make sugar.', ['plant']], vacuole: ['Big vacuole', 'A bag of water. Its pressure keeps a plant stiff.', ['plant']], wall: ['Cell wall', 'A stiff box around the membrane. It stops the cell from bursting.', ['plant', 'bacterium']] };

	// How long ago each one's line split from ours, in millions of years. Rounded
	const SPLITS = [['chimp', 'Chimpanzee', 6.5], ['dog', 'Dog', 90], ['chicken', 'Chicken', 320], ['frog', 'Frog', 350], ['salmon', 'Salmon', 430], ['ant', 'Ant', 700], ['mushroom', 'Mushroom', 1300], ['spruce', 'Spruce tree', 1600], ['bacterium', 'Gut bacterium', 4000]].map(([id, name, ago]) => ({ id, name, ago }));

	// Big events, in millions of years ago. Rounded
	const EVENTS = [['earth', 'Earth forms', 4540], ['life', 'First good signs of life', 3500], ['oxygen', 'Oxygen builds up in the air', 2400], ['complex', 'Cells with a nucleus', 1700], ['cambrian', 'Animals with shells take off', 539], ['land', 'Plants on land', 470], ['dying', 'The worst extinction', 252], ['dinosaurs', 'First dinosaurs', 233], ['asteroid', 'An asteroid ends the big ones', 66], ['people', 'Our species', 0.3]].map(([id, name, ago]) => ({ id, name, ago }));

	// The genetic code. The three letters go T, C, A, G, with the last changing fastest
	const LETTERS = 'TCAG', CODE = 'FFLLSSSSYY**CC*WLLLLPPPPHHQQRRRRIIIMTTTTNNKKSSRRVVVVAAAADDEEGGGG';
	const ACIDS = { A: 'Ala', R: 'Arg', N: 'Asn', D: 'Asp', C: 'Cys', Q: 'Gln', E: 'Glu', G: 'Gly', H: 'His', I: 'Ile', L: 'Leu', K: 'Lys', M: 'Met', F: 'Phe', P: 'Pro', S: 'Ser', T: 'Thr', W: 'Trp', Y: 'Tyr', V: 'Val', '*': 'Stop' };

	const SPREADING = 2e-9;  // how fast oxygen spreads through water, in m²/s

	return { SIZES, PARTS, SPLITS, EVENTS, LETTERS, CODE, ACIDS, SPREADING };
})();
