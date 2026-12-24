// The things to play with in the lessons: some sliders and choices, and what they draw and say.
//   controls   { id, name, from, to, step, show } for a slider, or { id, name, options } to pick one
//   show       takes their values, and gives back { figures, words }
// Nothing here touches the page.
const Explorers = (function () {
	const { say } = Figures, { find, commodityOf } = Deposits, whole = Math.round;
	// Pick between a few deposits, and see each one cut open. words says one thing about each
	const sketches = words => ({ controls: [{ id: 'deposit', name: 'Deposit', options: Object.keys(words).map(id => [id, find(id).name]) }], show: ({ deposit }) => ({ figures: [{ section: { id: deposit } }], words: words[deposit] }) });
	// What it takes for each metal, in ppm: a grade that's often mined
	const MINED = { gold: 2, copper: 5000, zinc: 50000, nickel: 10000, uranium: 1000, lithium: 5000, iron: 300000 };
	const DEPTHS = [{ name: 'Hot springs', from: 0, to: 0.3 }, { name: 'Shallow veins', from: 0.1, to: 1.5 }, { name: 'Porphyry', from: 1, to: 6 }, { name: 'Deep veins', from: 3, to: 12 }];
	const RING_WORDS = { potassic: 'The middle. <b>Dark mica and pink feldspar</b>, often with magnetite. There can be copper here too, or a barren core.', ore: '<b>The copper.</b> The most quartz veinlets, with chalcopyrite and bornite, and molybdenite nearby.', phyllic: '<b>Sericite and lots of pyrite.</b> It rusts bright orange. Little copper, but you\u2019re close.', propylitic: '<b>Green rock:</b> chlorite and epidote. It can reach kilometres out, with zinc and lead in it.' };
	return {
		enriched: { controls: [{ id: 'metal', name: 'Metal', options: Object.keys(MINED).map(id => [id, commodityOf(id).name]) }], show({ metal }) {
			const times = id => MINED[id] / commodityOf(id).crust, { name, crust } = commodityOf(metal), write = ppm => ppm >= 1000 ? `${say(ppm / 1e4)}%` : `${say(ppm)} ppm`;
			return { figures: [{ enriched: { rows: Object.keys(MINED).map(id => ({ name: commodityOf(id).name, times: times(id) })), picked: name } }], words: `Ordinary rock has about ${write(crust)} ${name.toLowerCase()}. A mine might need ${write(MINED[metal])}. Something has to make it <b>${say(Number(times(metal).toPrecision(2)))} times richer</b>.` };
		} },
		settings: { controls: [{ id: 'at', name: 'Where', options: [['ridge', 'Sea floor'], ['arc', 'Volcanoes'], ['behind', 'Behind them'], ['belt', 'Mountains'], ['basin', 'Old basin'], ['craton', 'Old continent']] }], show: ({ at }) => ({ figures: [{ settings: { at } }], words: {
			ridge: 'Hot springs on the sea floor build <b>massive sulphides</b>. Most get pushed down and lost. The ones we mine were scraped onto land.',
			arc: 'Wet magma rises above the sinking plate: <b>porphyry copper</b>, <b>epithermal gold</b> above it, and <b>skarn</b> where it hits limestone.',
			behind: 'The crust stretches behind the volcanoes and fills with water. More <b>massive sulphides</b>, and <b>zinc-lead</b> in the mud.',
			belt: 'Rock gets buried, squeezed and heated. Its water comes up as <b>orogenic gold</b>. Late granites bring <b>tin, tungsten and lithium</b>.',
			basin: 'Warm brine moves through the sediments: <b>uranium</b>, <b>zinc-lead</b> and <b>copper</b>. When the sea dries up, <b>potash</b>.',
			craton: 'Thick, cold and old. Only odd melts get through: <b>kimberlite</b> with diamonds, and <b>carbonatite</b> with rare earths.',
		}[at] }) },
		gold: sketches({ orogenic: 'Deep veins beside a big fault. <b>Carbonate, sericite and arsenic.</b>', epithermal: 'Shallow veins under old hot springs. <b>Banded quartz, clay, and more silver than gold.</b>', carlin: 'Invisible gold in dirty limestone. <b>Arsenic and mercury, and no silver.</b>', placer: 'Washed out of one of the others. <b>Heavy grains at the bottom of the gravel.</b>' }),
		depth: { controls: [{ id: 'at', name: 'How deep it formed', from: 0, to: 12, step: 0.25, show: value => `${value} km` }], show({ at }) {
			const inside = DEPTHS.filter(({ from, to }) => at >= from && at <= to).map(({ name }) => name.toLowerCase());
			return { figures: [{ depth: { rows: DEPTHS, at } }], words: `${inside.length ? `At ${at} km: <b>${inside.join(' and ')}</b>.` : 'Between them.'} ${at < 0.3 ? 'Mostly silica, clay and mercury. The gold is below.' : at <= 1.5 ? 'Water boils here, and gold drops out.' : at < 3 ? 'Too deep to boil easily. Magma stops here and shatters the rock.' : at <= 6 ? 'Rock starts to flow instead of breaking.' : 'Hot, slow and steady. Veins here can go on down for a kilometre or more.'}` };
		} },
		rings: { controls: [{ id: 'at', name: 'Walk out from the middle', from: 0, to: 100, step: 5, show: value => value === 0 ? 'the middle' : value === 100 ? 'the edge' : `${value}%` }], show: ({ at }) => ({ figures: [{ rings: { at } }], words: RING_WORDS[Figures.RINGS.find(([, from, to]) => at >= from && at <= to && !(at === to && to < 100))[0]] }) },
		magma: sketches({ porphyry: 'The big one: low grade, but huge.', epithermal: 'Straight above it, where the water boiled near the surface.', skarn: 'Beside it, where the same water met limestone.', iocg: 'A cousin that needs very salty water. Loads of iron oxide, and hardly any pyrite.' }),
		seafloor: sketches({ vms: 'Look at the order: <b>chlorite and copper in the middle</b>, zinc at the top and edges. It tells you which way was up.', sedex: 'No volcano. <b>Layers of zinc and lead in black shale</b>, thickest beside an old fault.', mvt: 'Not on the sea floor at all. <b>Zinc and lead filling holes in dolomite</b>, long after it was rock.' }),
		uranium: sketches({ unconformity: 'Where <b>a graphite fault meets the base of the sandstone</b>. Clay and boron spread far above it.', rollfront: 'Where <b>rusty sandstone turns grey</b>. The front creeps along as water keeps coming.', veinuranium: 'In <b>shattered red rock</b> along a big fault.' }),
		salty: sketches({ potash: 'Flat beds, laid down in order as the sea dried up. <b>A collapse can cut them out.</b>', brine: 'Nothing to dig. <b>Pump it up, take out the lithium, put the water back.</b>', redbed: 'Salt helps here too: <b>salty water carries copper</b> up from red sandstone until it meets grey shale.' }),
		nickel: sketches({ magmaticnickel: 'Sulphide droplets <b>sank into a hollow at the bottom</b>. Drill the low spots.', layered: 'Thin layers, <b>partway up</b> a huge intrusion.', titanium: 'Same idea, but heavy <b>iron-titanium oxide</b> instead of sulphide.', laterite: 'Nickel again, by rotting. It washed down and <b>stopped near the bottom of the soil</b>.' }),
		late: sketches({ pegmatite: 'The farther from the granite, the richer in lithium. <b>The nearest dykes are usually barren.</b>', greisen: 'Tin and tungsten <b>collect under the roof</b> of the granite, and in cracks above it.', carbonatite: 'Carbonate that came up as magma. <b>Rain can make the top richer</b>, by washing the carbonate away.', kimberlite: 'A carrot that <b>widens upward</b>. Till drags its minerals down-ice.' }),
		surface: sketches({ laterite: 'Hot rain took the silica away. <b>What wouldn\u2019t dissolve is the ore.</b>', placer: 'Water took the light grains away. <b>What was too heavy is the ore.</b>', ironformation: 'It rained out of an old ocean, then <b>weathering took the silica</b> and left rich iron on top.' }),
		worth: { controls: [{ id: 'size', name: 'Size', from: 0, to: 3, step: 0.1, show: value => `${say(10 ** value)} Mt` }, { id: 'grade', name: 'Copper grade', from: -1, to: 1, step: 0.05, show: value => `${say(10 ** value)}%` }], show({ size, grade }) {
			const tonnes = 10 ** size, percent = 10 ** grade, metal = tonnes * percent / 100;
			return { figures: [{ worth: { unit: '% copper', spot: { tonnes, grade: percent }, known: [{ name: 'Typical porphyry', tonnes: 240, grade: 0.44 }, { name: 'Abitibi sulphide', tonnes: 9.2, grade: 1.47 }] } }], words: `<b>${metal >= 1 ? `${say(metal)} million` : say(metal * 1e6)} tonnes of copper.</b> Everything on the dashed line holds the same amount. ${percent >= 1.2 ? 'Rich enough to think about going underground.' : percent >= 0.25 ? metal >= 0.25 ? 'Low grade, so it would need to be near the surface, in a cheap open pit.' : 'Low grade, and not big enough to make up for it.' : 'Too thin, at almost any size.'}` };
		} },
	};
})();
