// What rocks become, the minerals that say how hot, and the textures. To add or change one, start here. Nothing here touches the page.
const Metamorphic = (function () {
	// What each rock becomes. steps: [up to this heat, name, what's in it, what it looks like]
	const FROM = [
		{ id: 'mud', name: 'Mud or shale', why: 'Full of aluminium and potassium, so it grows the most telling minerals.', steps: [[200, 'Shale', 'clay and quartz', 'Dull, splits along its beds'], [350, 'Slate', 'fine white mica, chlorite and quartz', 'Splits flat, and rings when you tap it'], [430, 'Phyllite', 'mica, chlorite and quartz', 'Silky sheen, often crinkled'], [630, 'Mica schist', 'mica, quartz, and often garnet or staurolite', 'Sparkly, splits in wavy sheets'], [700, 'Gneiss', 'quartz, feldspar, biotite, garnet and sillimanite', 'Light and dark bands'], [Infinity, 'Migmatite', 'gneiss with streaks of granite', 'Swirled. Part of it melted']] },
		{ id: 'basalt', name: 'Basalt', why: 'Rich in iron, magnesium and calcium, so it goes green, then black.', steps: [[200, 'Basalt', 'plagioclase and pyroxene', 'Dark and fine'], [300, 'Altered basalt', 'prehnite, pumpellyite and chlorite', 'Dark, with pale green patches'], [500, 'Greenstone', 'chlorite, epidote, actinolite and albite', 'Green. Pillows may still show'], [700, 'Amphibolite', 'hornblende and plagioclase', 'Black and white, often lined up'], [Infinity, 'Mafic granulite', 'pyroxene and plagioclase, with garnet', 'Dark, even and dry']] },
		{ id: 'lime', name: 'Limestone', why: 'If it’s pure, it only grows bigger crystals. Sand or clay in it makes new minerals.', steps: [[250, 'Limestone', 'calcite', 'Fine, with fossils'], [Infinity, 'Marble', 'coarser calcite, with diopside or garnet if it was sandy', 'Sugary, and still fizzes']] },
		{ id: 'sand', name: 'Quartz sandstone', why: 'Quartz stays quartz, so it tells you little about heat.', steps: [[250, 'Sandstone', 'quartz', 'You can feel the grains'], [Infinity, 'Quartzite', 'quartz, locked together', 'Glassy. Breaks through the grains, not around them']] },
		{ id: 'granite', name: 'Granite', why: 'It formed hot, so it changes little until it’s squeezed.', steps: [[400, 'Granite', 'quartz, feldspars and mica', 'Speckled'], [650, 'Granite gneiss', 'the same, lined up in streaks', 'Streaky, sometimes with eyes of feldspar'], [Infinity, 'Migmatite', 'gneiss with streaks of new granite', 'Swirled']] },
		{ id: 'peridotite', name: 'Peridotite', why: 'It has no water, so it changes a lot when water gets in.', steps: [[500, 'Serpentinite', 'serpentine and magnetite', 'Green, slippery and magnetic'], [700, 'Talc or anthophyllite rock', 'talc, anthophyllite and olivine', 'Soapy, or with long blades'], [Infinity, 'Peridotite', 'olivine and pyroxene, dry again', 'Green and heavy']] },
		{ id: 'coal', name: 'Coal or black mud', why: 'Its carbon turns to graphite.', steps: [[300, 'Anthracite', 'nearly pure carbon', 'Hard, shiny and black'], [Infinity, 'Graphite schist', 'graphite, mica and quartz', 'Grey, greasy, and marks your fingers']] },
	];
	const become = (id, heat) => { const [, name, made, look] = FROM.find(one => one.id === id).steps.find(([to]) => heat < to); return { name, made, look }; };

	// In mud, as it gets hotter (Barrow's zones): about where each first grows, and how to know it
	const ZONES = [
		{ id: 'chlorite', name: 'Chlorite', from: 300, look: 'Green flakes that bend and stay bent' }, { id: 'biotite', name: 'Biotite', from: 420, look: 'Black, shiny flakes' }, { id: 'garnet', name: 'Garnet', from: 490, look: 'Round red to brown crystals, with flat faces' },
		{ id: 'staurolite', name: 'Staurolite', from: 550, look: 'Brown sticks, sometimes crossed' }, { id: 'kyanite', name: 'Kyanite', from: 590, look: 'Blue blades, softer along than across' }, { id: 'sillimanite', name: 'Sillimanite', from: 640, look: 'White needles, often like felt' },
	];
	// To look up: what each one tells you. tells: heat, pressure or both
	const MINERALS = [
		...ZONES.map(({ name, from, look }) => ({ name, look: `${look}.`, heat: `Mud: from about ${from} °C`, tells: { Chlorite: 'Low heat. It goes away as it gets hotter.', Biotite: 'Middling heat and up. Common in lots of rocks, so it says little alone.', Garnet: 'The best record keeper. Its rings show how heat and pressure changed.', Staurolite: 'A narrow range, about 550 to 650 °C, so it’s very useful.', Kyanite: 'High pressure for its heat: deep under mountains.', Sillimanite: 'Hot. Often close to melting.' }[name], where: { Chlorite: 'Slate and greenstone', Biotite: 'Schist and gneiss', Garnet: 'Schist, gneiss, skarn and eclogite', Staurolite: 'Schist made from mud rich in aluminium', Kyanite: 'Schist, and some veins', Sillimanite: 'Schist and gneiss' }[name] })),
		{ name: 'Andalusite', look: 'Square pink or grey sticks, often with a dark cross inside.', heat: 'Up to about 700 °C, but only at low pressure', tells: 'Shallow, less than about 15 km.', where: 'Beside granite, and in low-pressure belts' },
		{ name: 'Cordierite', look: 'Blue-grey, glassy. Easily taken for quartz, or seen only as rotted spots.', heat: 'From about 500 °C', tells: 'Low pressure, in rock rich in magnesium.', where: 'Hornfels, and the gneiss under the Athabasca Basin' },
		{ name: 'Actinolite', look: 'Green needles or blades.', heat: '300 to 500 °C', tells: 'Greenschist facies, in old basalt.', where: 'Greenstone' },
		{ name: 'Epidote', look: 'Pistachio green, glassy.', heat: '250 to 550 °C', tells: 'Low to middling heat, with calcium and water around.', where: 'Greenstone, and alteration around porphyry copper' },
		{ name: 'Hornblende', look: 'Black sticks, with two splits at about 120°.', heat: 'From about 500 °C', tells: 'Amphibolite facies, in old basalt.', where: 'Amphibolite' },
		{ name: 'Glaucophane', look: 'Blue to lavender needles.', heat: '200 to 550 °C, over about 6 kilobars', tells: 'Pushed down fast and cold. Sinking sea floor.', where: 'Blueschist' },
		{ name: 'Omphacite', look: 'Bright green, with red garnet.', heat: 'Over about 12 kilobars', tells: 'Very deep, over about 45 km.', where: 'Eclogite' },
		{ name: 'Orthopyroxene', look: 'Bronze-brown, stubby.', heat: 'Over about 750 °C', tells: 'Hot and dry: granulite facies.', where: 'Granulite' },
		{ name: 'Wollastonite', look: 'White, silky needles. Glows orange under UV in some places.', heat: 'From about 500 to 650 °C', tells: 'Limestone with silica, cooked beside magma.', where: 'Skarn' },
		{ name: 'Diopside', look: 'Pale green, blocky.', heat: 'From about 450 to 550 °C', tells: 'Dolomite with silica, cooked.', where: 'Skarn and marble' },
		{ name: 'Tremolite', look: 'White to pale green blades.', heat: 'From about 400 °C', tells: 'Dolomite with silica and water, a step before diopside.', where: 'Marble' },
		{ name: 'Serpentine', look: 'Green, smooth, sometimes in silky fibres.', heat: 'Up to about 500 °C', tells: 'Water got into peridotite.', where: 'Old sea floor, and komatiite' },
		{ name: 'Graphite', look: 'Grey, greasy, marks paper.', heat: 'Forms bit by bit above about 300 °C', tells: 'There was dead stuff in the mud. It conducts electricity, so surveys find it.', where: 'Under the Athabasca Basin, where uranium sits beside it' },
	];

	const TEXTURES = [
		{ id: 'slate', name: 'Slate', word: 'Slaty cleavage', look: 'Splits in flat sheets. No crystals you can see', means: 'Clay turned to fine mica, all lined up. Low heat.' },
		{ id: 'schist', name: 'Schist', word: 'Schistosity', look: 'Mica you can see, all lined up', means: 'Middling heat, while it was squeezed.' },
		{ id: 'gneiss', name: 'Gneiss', word: 'Banding', look: 'Light and dark bands', means: 'High heat. Minerals sorted themselves into bands.' },
		{ id: 'migmatite', name: 'Migmatite', word: 'Partly melted', look: 'Swirls of pale granite in dark gneiss', means: 'It started to melt.' },
		{ id: 'even', name: 'Marble or quartzite', word: 'Granoblastic', look: 'Even grains, meeting at neat corners', means: 'One mineral, grown bigger. Nothing flat to line up.' },
		{ id: 'hornfels', name: 'Hornfels', word: 'Hornfelsic', look: 'Fine and tough, spots pointing every way', means: 'Baked, not squeezed.' },
		{ id: 'garnets', name: 'Garnet schist', word: 'Porphyroblasts', look: 'Big crystals in finer, lined-up rock, which bends around them', means: 'The big ones grew while the rock was solid.' },
		{ id: 'mylonite', name: 'Mylonite', word: 'Sheared', look: 'Very fine streaks, with a few smeared eyes left', means: 'A fault, deep enough that rock flowed instead of breaking.' },
		{ id: 'breccia', name: 'Fault breccia', word: 'Broken', look: 'Jagged bits in powder', means: 'A fault, shallow enough that rock broke.' },
	];

	// How fast it warms going down, by place. each is °C for each km
	const PLACES = [
		{ id: 'sinking', name: 'Sinking sea floor', each: 9, makes: 'Blueschist, then eclogite', why: 'Cold sea floor goes down faster than it can warm up.' }, { id: 'mountains', name: 'Under mountains', each: 22, makes: 'Greenschist, amphibolite, then granulite', why: 'Thick crust slowly heats up. This is the usual one, called Barrow’s.' },
		{ id: 'arc', name: 'Above sinking sea floor', each: 40, makes: 'Andalusite, cordierite and sillimanite rocks', why: 'Rising magma brings heat up with it.' }, { id: 'baked', name: 'Beside shallow magma', each: 120, makes: 'Hornfels and skarn', why: 'All heat, and hardly any pressure.' },
	];
	return { FROM, become, ZONES, MINERALS, TEXTURES, PLACES };
})();
