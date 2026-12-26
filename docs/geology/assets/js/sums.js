// The newer maths: heat, floating crust, faults, waves, chances, slopes, craters, latitude and rates.
// SI units unless a name says otherwise. Nothing here touches the page. Sources are in about/geology.md.
const Sums = (function () {
	const G = 9.81, WATER = 9.81, rad = degrees => degrees * Math.PI / 180, degrees = angle => angle * 180 / Math.PI;

	// Heat: °C at a depth in km. Steady rise only, so it's for the upper crust. Heat flow in mW/m², with k in W/m·K
	const heatAt = (km, gradient, surface) => surface + km * gradient, depthOf = (heat, gradient, surface) => (heat - surface) / gradient, heatFlow = (gradient, k) => gradient * k;

	// Floating: how deep the root is under mountains, how far ice pushes land down, and how much is left after wearing some off
	const root = (high, crust, mantle) => high * crust / (mantle - crust), pressed = (ice, density, mantle) => ice * density / mantle, lowered = (worn, crust, mantle) => worn * (1 - crust / mantle);

	// Earthquakes: magnitude from the size of the fault (Hanks and Kanamori, 1979). km, km, m, and stiffness in GPa
	const moment = (long, deep, slip, stiff = 30) => stiff * 1e9 * long * 1e3 * deep * 1e3 * slip, magnitude = size => 2 / 3 * (Math.log10(size) - 9.1), ofMagnitude = value => 10 ** (1.5 * value + 9.1);
	const chance = (years, every) => 1 - Math.exp(-years / every);  // at least one, if they come at random

	// Tsunamis: speed in m/s from depth in m, and how the height grows as it gets shallow (Green's law)
	const waveSpeed = deep => Math.sqrt(G * deep), shoaled = (high, deep, shallow) => high * (deep / shallow) ** 0.25;

	// The explosivity index from the volume thrown out, in km³ (Newhall and Self, 1982)
	const LIMITS = [1e-5, 1e-3, 1e-2, 1e-1, 1, 10, 100, 1000], explosivity = volume => LIMITS.filter(limit => volume >= limit).length;

	// Slopes: the factor of safety of a long, even slope. soil: cohesion kPa, friction °, unit weight kN/m³; deep in m; wet is the share of the depth below water
	const safety = ({ cohesion, friction, weight, deep, slope, wet }) => { const b = rad(slope), down = weight * deep * Math.sin(b) * Math.cos(b), pressing = (weight - wet * WATER) * deep * Math.cos(b) ** 2; return (cohesion + pressing * Math.tan(rad(friction))) / down; };

	// Craters (Collins, Melosh and Marcus, 2005): sizes in m, speed in m/s, density in kg/m³. Gives the final width in m, and the energy in J
	function crater({ size, density, speed, angle = 45, target = 2500 }) {
		const first = 1.161 * (density / target) ** (1 / 3) * size ** 0.78 * speed ** 0.44 * G ** -0.22 * Math.sin(rad(angle)) ** (1 / 3), isSimple = first < 2560;
		return { wide: isSimple ? 1.25 * first : 1.17 * first ** 1.13 / 3200 ** 0.13, isSimple, energy: Math.PI / 12 * density * size ** 3 * speed ** 2 };
	}

	// The magnetic field of a simple bar magnet at the Earth's centre: tan(tilt) = 2 tan(latitude)
	const tiltAt = latitude => degrees(Math.atan(2 * Math.tan(rad(latitude)))), latitudeOf = tilt => degrees(Math.atan(Math.tan(rad(tilt)) / 2));

	// Sea floor: metres deep at an age in millions of years, good to about 70 (Parsons and Sclater, 1977)
	const seaDepth = age => 2500 + 350 * Math.sqrt(age);

	return { heatAt, depthOf, heatFlow, root, pressed, lowered, moment, magnitude, ofMagnitude, chance, waveSpeed, shoaled, explosivity, safety, crater, tiltAt, latitudeOf, seaDepth };
})();
