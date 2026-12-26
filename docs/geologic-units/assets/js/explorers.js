// The things to play with in the lessons: choices, and what they draw and say.
//   controls   { id, name, options }     show   takes their values, and gives back { figures, words }
// Nothing here touches the page.
const Explorers = (function () {
	const { SYSTEMS, SPOTS, PAIRS, find, choose } = Units;
	const pick = (name, options, show) => ({ controls: [{ id: 'what', name, options: Object.entries(options).map(([value, [label]]) => [value, label]) }], show: ({ what }) => show(options[what], what) });
	const GROUND = {
		layered: ['Layers', 'The flat layers are <b>formations</b>, told apart by rock type and position. Together they’re a <b>group</b>. This system says nothing about the old rock below.'],
		unlayered: ['Bodies of rock', 'The old rock has no layers left to follow, so each body is named for what it’s made of: a <b>lithodeme</b>. Which is older? You can’t go by which is on top. The granite cuts the schist, so the granite is younger.'],
		crust: ['Pieces of crust', 'Now rock type hardly matters. There are two pieces with different histories and a <b>shear zone</b> between them: two <b>domains</b>. The granite and the schist are in the same one. <b>The flat layers cover both, and belong to neither.</b>'],
		time: ['Time', 'By age, two different formations are lumped together, since both are Cretaceous. So are the granite and the schist. <b>Age ignores rock type completely.</b>'],
	};
	return {
		ground: pick('Divide it by', GROUND, ([, words], by) => ({ figures: [{ ground: { by } }], words })),
		spots: pick('Stand at', Object.fromEntries(Object.entries(SPOTS).map(([id, { name }]) => [id, [name.split(',')[0]]])), (_, id) => ({ figures: [{ flow: { label: SPOTS[id].name, steps: SPOTS[id].rows.map(([system, name, what]) => ({ name, note: `${SYSTEMS[system].short}: ${what}` })), join: 'and also' } }], words: SPOTS[id].words })),
		ladders: pick('Look at', Object.fromEntries(PAIRS.map(([id]) => [id, [find(id).name]])), (_, id) => { const pair = PAIRS.find(([one]) => one === id)[1], match = find(pair); return { figures: [{ ladders: { picked: id } }], words: `<b>${find(id).name}:</b> ${find(id).what} ${match && match.id !== id ? `<br><b>${match.name}:</b> ${match.what}` : 'There’s no formal match for rock without layers. Use an informal name.'}` }; }),
		choose: { controls: [{ id: 'origin', name: 'It was', options: [['sediment', 'Sediment or lava'], ['intrusion', 'An intrusion'], ['unknown', 'Can’t tell']] }, { id: 'order', name: 'Can you follow its layers in order?', options: [['yes', 'Yes'], ['no', 'No']] }, { id: 'size', name: 'It’s', options: [['one', 'One unit'], ['several', 'Several, alike'], ['mixed', 'A mixture']] }], show(values) { const { id, why } = choose(values); return { figures: [{ flow: { label: 'Use', steps: [{ name: find(id).name, note: find(id).real, picked: true }] } }], words: `${why}${values.origin === 'intrusion' && values.order === 'yes' ? ' (Some intrusions do have layers. They formed as crystals settled, not one bed on another, so it’s still lithodemic.)' : ''}` }; } },
		inside: pick('Look inside', {
			sask: ['The Glennie', [['Canadian Shield', 'where the old rock is at the surface'], ['Trans-Hudson Orogen', 'a belt made by a collision'], ['Reindeer Zone', 'the inside of that belt'], ['Glennie Domain', 'one piece of it'], ['Pine Lake greenstone belt', 'a strip of volcanic rock in it']], 'Each box is <b>inside</b> the one before. That’s what makes it a ladder. A formation wouldn’t fit on it: it’s a different kind of thing.'],
			hearne: ['The Wollaston', [['Canadian Shield', 'where the old rock is at the surface'], ['Churchill Province', 'old crust, reworked by collisions'], ['Hearne Province', 'one of the old continents in it'], ['Wollaston Domain', 'its folded southeast edge']], 'Two of these are called <b>provinces</b>, one inside the other. The Hearne is called a craton, a province and a subprovince by different authors. <b>The name before the word matters more than the word.</b>'],
			superior: ['The Abitibi', [['Canadian Shield', 'where the old rock is at the surface'], ['Superior Province', 'the biggest old craton on Earth'], ['Abitibi Subprovince', 'also called a terrane, or a belt'], ['Timmins', 'one gold camp in it']], 'In the Superior, the pieces are usually called <b>subprovinces</b> or <b>terranes</b>. They do the job that domains do in Saskatchewan.'],
		}, ([, boxes, words]) => ({ figures: [{ inside: { boxes } }], words })),
		edges: pick('The line is', {
			fault: ['A fault or shear zone', 'Needle Falls Shear Zone, between the Wollaston and the Wathaman', 'The clearest kind. Two pieces were moved past each other, or one over the other.'],
			cut: ['An intrusion’s edge', 'Wathaman, cutting into the Rottenstone', 'The granite came up and cut what was there. The line follows its contact.'],
			change: ['A gradual change', 'Mudjatik into Wollaston', 'Domes and basins straighten into long ridges, and the sediment gets thicker. <b>Someone had to choose where to draw it.</b>'],
			maps: ['Drawn from magnetic maps', 'Smeaton and Humboldt, under the south', 'Nobody can see it. It’s where the magnetic pattern changes. New data can move it a long way.'],
		}, ([name, where, words]) => ({ figures: [{ flow: { label: 'A boundary', steps: [{ name, note: where, picked: true }] } }], words })),
	};
})();
