// The things to play with in the lessons: some sliders and choices, and what they draw and say.
//   controls   { id, name, from, to, step, show } for a slider, or { id, name, options } to pick one
//   show       takes their values, and gives back { figures, words }
// Nothing here touches the page.
const Explorers = (function () {
	const { say, whole } = Draw, { KINDS, INDEX, WAYS, DEATHS, COLOURS, FINDS, find } = Record, pick = (id, name, list) => ({ id, name, options: list.map(one => [one.id ?? one.name, one.name.replace(/ \(.*/, '')]) }), few = ids => ids.map(find);
	const LIVES = [['clam', 'A clam in a bay', 0.5, 0.2], ['dino', 'A dinosaur by a river', 0.02, 0.1], ['bird', 'A bird in a forest', 0.001, 0.02], ['jelly', 'A jellyfish', 0.0001, 0.2]].map(([id, name, hard, bury]) => ({ id, name, hard, bury }));
	// about: one fossil, told and drawn
	const about = id => { const one = find(id); return { figures: [{ fossil: { id } }], words: `<b>${one.look}.</b> ${one.was}. ${when(one)} ${one.note}` }; };
	const when = ({ from, to }) => to ? `Lived ${say(from)} million to ${to < 0.1 ? `${say(to * 1e6)}` : `${say(to)} million`} years ago.` : `First known ${say(from)} million years ago, and still alive.`;
	const SETS = { reef: ['Horn corals', 'Any trilobite', 'Ammonoids with zigzag lines'], shale: ['Baculites', 'Giant flat clams (inoceramids)', 'Belemnites'], silt: ['Pollen from flowering plants', 'T. rex', 'Horned dinosaurs, big ones'], none: ['Any trilobite', 'Belemnites'] };
	const FOOLED = { dendrite: ['Black branches', 'Crystals of manganese oxide that grew along a crack. <b>Real leaves</b> have veins, a stem and an outline.', 'fern'], egg: ['A round stone', 'A concretion: a hard lump that grew in soft mud. <b>Real eggs</b> have a thin, bumpy shell, and are usually crushed.', 'urchin'], ripple: ['Ribbed rock', 'Ripples, or a fault’s scratches. <b>Real ribs</b> belong to a shell with an edge and a middle.', 'lampshell'], tube: ['A tube', 'It could be a root, a burrow or a bolt of rust around a root. <b>Real straight shells</b> have chamber walls across them.', 'nautiloid'] };

	return {
		chance: { controls: [pick('life', 'What died?', LIVES)], show({ life }) {
			const one = LIVES.find(({ id }) => id === life), out = 0.001, steps = [['Died', 1], ['Not eaten, rotted or broken', one.hard], ['Buried in time', one.hard * one.bury], ['Still there, and now at the surface', one.hard * one.bury * 0.01], ['Seen by somebody who knew', one.hard * one.bury * 0.01 * out]], write = share => { const many = share * 1e9; return many >= 1e6 ? `${say(many / 1e6)} million` : many >= 1 ? whole(Number(many.toPrecision(2))) : 'none'; };
			return { figures: [{ funnel: { rows: steps.map(([name, share]) => ({ name, left: write(share), size: Math.max(0.01, (Math.log10(share * 1e9) + 1) / 10) })) } }], words: `Out of a billion of them, <b>${write(steps[4][1])}</b> might end up in a drawer. These chances are only guesses, to show how it goes.` };
		} },
		ways: { controls: [pick('id', 'How it’s kept', WAYS)], show({ id }) {
			const one = Record.way(id); return { figures: [{ kept: { id } }], words: `<b>${one.name}.</b> ${one.how}. <b>How to tell:</b> ${one.tell[0].toLowerCase()}${one.tell.slice(1)}. ${one.like}.` };
		} },
		shells: { controls: [{ id: 'id', name: 'Show', options: [['clam', 'Clam'], ['lampshell', 'Lampshell'], ['snail', 'Snail']] }], show({ id }) {
			const made = about(id); return { ...made, figures: [{ fossil: { id, mirror: id } }], words: made.words + (id === 'lampshell' ? ' <b>The dashed line</b> is where it folds in half.' : '') };
		} },
		coils: { controls: [pick('id', 'Show', few(['ammonite', 'baculite', 'nautiloid', 'belemnite']))], show: ({ id }) => about(id) },
		reef: { controls: [pick('id', 'Show', few(['horncoral', 'honeycomb', 'sealily', 'urchin', 'sunflower', 'mat']))], show: ({ id }) => about(id) },
		tiny: { controls: [pick('id', 'Show', few(['conodont', 'foram', 'graptolite']))], show: ({ id }) => about(id) },
		solid: { controls: [pick('id', 'Show', few(['shark', 'mammoth', 'fern']))], show: ({ id }) => about(id) },
		colour: { controls: [{ id: 'heat', name: 'How hot it got', from: 20, to: 400, step: 10, show: value => `${value} °C` }], show({ heat }) {
			const i = Math.max(0, COLOURS.findLastIndex(({ from, to }) => heat >= (from + to) / 2)), one = COLOURS[i];
			return { figures: [{ colour: { picked: i } }], words: `<b>${one.name}.</b> ${one.oil}. At 30 °C for every kilometre, that’s about ${say(Math.max(0, (heat - 5) / 30), 2)} km down.` };
		} },
		overlap: { controls: [{ id: 'set', name: 'A bed with', options: [['reef', 'Reef fossils'], ['shale', 'Shells in shale'], ['silt', 'Land fossils'], ['none', 'An odd pair']] }], show({ set }) {
			const rows = SETS[set].map(name => INDEX.find(one => one.name === name)), both = Record.overlap(rows), from = Math.max(...rows.map(one => one.from)) + 20, to = Math.max(0, Math.min(...rows.map(one => one.to)) - 20);
			return { figures: [{ spans: { rows: rows.map(one => ({ ...one, name: one.name.replace(/ \(.*| with.*|, .*|Any | from.*/, '') })), from, to, shade: both ? [both.from, both.to] : undefined } }], words: both ? `All three were alive only from <b>${say(both.from)} to ${say(both.to)} million years ago</b>. That’s the shaded part, and that’s when the bed formed.` : '<b>They were never alive together.</b> So one was washed out of older rock into the younger bed, or it’s been named wrongly.' };
		} },
		deaths: { controls: [pick('id', 'Extinction', DEATHS)], show({ id }) {
			const one = Record.death(id);
			return { figures: [{ bars: { rows: DEATHS.map(({ name, lost, id: other }) => ({ name: `${name}`, value: lost, look: other === id ? 'fill-second' : 'fill-main' })), unit: '%', most: 100, label: 'Share of kinds lost' } }], words: `<b>${one.at} million years ago.</b> ${one.cause}. <b>Gone:</b> ${one.gone[0].toLowerCase()}${one.gone.slice(1)}. <b>After:</b> ${one.after[0].toLowerCase()}${one.after.slice(1)}.` };
		} },
		fooled: { controls: [{ id: 'id', name: 'You found', options: Object.entries(FOOLED).map(([id, [name]]) => [id, name]) }], show({ id }) {
			const [, words, real] = FOOLED[id]; return { figures: [{ fossil: { id: real } }], words: `${words} The drawing is the real thing.` };
		} },
		finds: { controls: [pick('name', 'Find', FINDS)], show({ name }) {
			const one = FINDS.find(other => other.name === name);
			return { figures: [{ timeline: { events: [{ name: 'The first animals', at: -539 }, { name: 'Dinosaurs begin', at: -235 }, { name: one.name, at: -one.at, picked: true }, { name: 'Now', at: 0 }], when: at => at ? `${say(-at)} Ma` : '0', label: 'When it lived' } }], words: `<b>${one.what}.</b> ${one.where}. ${one.note}` };
		} },
	};
})();
