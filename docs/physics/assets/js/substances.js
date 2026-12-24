// The reference numbers. The README says where they come from. Nothing here touches the page.
const Substances = (function () {
	// kg/m³
	const DENSITY = [['gas', 'Natural gas (at the surface)', 0.7], ['air', 'Air', 1.2], ['spruce', 'Spruce wood', 450], ['gasoline', 'Gasoline', 740], ['oil', 'Light crude oil', 850], ['ice', 'Ice', 917], ['water', 'Fresh water', 1000], ['sea', 'Sea water', 1025], ['brine', 'Full-strength salt brine', 1200], ['halite', 'Salt', 2160], ['quartz', 'Quartz', 2650], ['granite', 'Granite', 2700], ['iron', 'Iron', 7870], ['mercury', 'Mercury', 13530], ['gold', 'Gold', 19300]].map(([id, name, density]) => ({ id, name, density }));
	const densityOf = id => DENSITY.find(one => one.id === id).density;

	// Heat to warm 1 kg by 1 °C, in kJ
	const HEAT = { water: ['Water', 4.18], ice: ['Ice', 2.1], air: ['Air', 1.0], rock: ['Granite', 0.79], iron: ['Iron', 0.45], gold: ['Gold', 0.129] };
	const MELT = 334, BOIL = 2257, STEAM = 2.0;  // water: kJ to melt or boil away 1 kg, and to warm 1 kg of steam

	const BENDING = { air: ['Air', 1.0], ice: ['Ice', 1.31], water: ['Water', 1.33], glass: ['Glass', 1.52], halite: ['Salt', 1.54], garnet: ['Garnet', 1.8], diamond: ['Diamond', 2.42] };  // refractive index
	const SOUND = { air: 343, water: 1480, rock: 5000 };  // m/s

	// Half-lives in years
	const DAY = 1 / 365.25, DECAYS = [['radon', 'Radon-222', 3.82 * DAY], ['iodine', 'Iodine-131', 8.02 * DAY], ['cobalt', 'Cobalt-60', 5.27], ['cesium', 'Cesium-137', 30.1], ['radium', 'Radium-226', 1600], ['carbon', 'Carbon-14', 5700], ['uranium235', 'Uranium-235', 7.04e8], ['potassium', 'Potassium-40', 1.25e9], ['uranium238', 'Uranium-238', 4.468e9]].map(([id, name, half]) => ({ id, name, half }));

	// Kinds of light, by the longest wavelength in each, in metres
	const BANDS = [['Gamma rays', 1e-11], ['X-rays', 1e-8], ['Ultraviolet', 3.8e-7], ['Violet light', 4.5e-7], ['Blue light', 4.95e-7], ['Green light', 5.7e-7], ['Yellow light', 5.9e-7], ['Orange light', 6.2e-7], ['Red light', 7.5e-7], ['Infrared', 1e-3], ['Microwaves', 1], ['Radio', Infinity]];
	const bandOf = length => BANDS.find(([, most]) => length <= most)[0];

	return { DENSITY, densityOf, HEAT, MELT, BOIL, STEAM, BENDING, SOUND, DECAYS, BANDS, bandOf };
})();
