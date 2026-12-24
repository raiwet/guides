// The maths. Nothing here touches the page. Metres, g/cm³, milligals and nanoteslas, unless it says.
const Physics = (function () {
	const G = 6.6743e-11, radians = degrees => degrees * Math.PI / 180;
	const FIELD = 57000, TILT = 75;  // the Earth's field over Saskatchewan: strength in nT, and degrees down from level

	// ── Gravity ──
	// A buried ball, seen from x metres to one side. contrast is how much denser it is
	const ball = (x, depth, radius, contrast) => 1e5 * 4 / 3 * Math.PI * G * contrast * 1000 * radius ** 3 * depth / (x * x + depth * depth) ** 1.5;
	const pipe = (x, depth, radius, contrast) => 1e5 * 2 * Math.PI * G * contrast * 1000 * radius ** 2 * depth / (x * x + depth * depth);  // lying flat, and long
	const slab = (thick, contrast) => 1e5 * 2 * Math.PI * G * contrast * 1000 * thick;
	const extraTonnes = (peak, depth) => peak * 1e-5 * depth * depth / G / 1000;  // more mass than the rock it replaced, from the peak over a ball

	// ── Magnetics: a ball magnetized by the Earth. x is metres north of it. magnetic is in thousandths of SI ──
	function magnetBall(x, depth, radius, magnetic, tilt = TILT) {
		const away = Math.hypot(x, depth), along = (Math.cos(radians(tilt)) * x - Math.sin(radians(tilt)) * depth) / away;
		return magnetic / 1000 * FIELD * radius ** 3 / 3 * (3 * along * along - 1) / away ** 3;
	}
	// How far out it drops to half, times this, is the depth to the middle
	const HALF = { ball: 1 / Math.sqrt(2 ** (2 / 3) - 1), pipe: 1, magnet: 2 };

	// ── Electricity ──
	const skinDepth = (resistivity, hertz) => 503.3 * Math.sqrt(resistivity / hertz);
	const decay = (time, constant) => Math.exp(-time / constant);

	// ── Seismic ──
	const impedance = (density, velocity) => density * velocity;
	const reflection = (above, below) => (impedance(...below) - impedance(...above)) / (impedance(...below) + impedance(...above));
	const depthOf = (twoWay, velocity) => twoWay * velocity / 2;  // ms and km/s give metres
	const thinnest = (velocity, hertz) => velocity * 1000 / hertz / 4;
	const critical = (slow, fast) => Math.asin(slow / fast) * 180 / Math.PI;

	// ── Logs ──
	const clay = (gamma, clean, shale) => Math.min(1, Math.max(0, (gamma - clean) / (shale - clean)));
	const porosity = (reading, solid, fluid) => (solid - reading) / (solid - fluid);  // from density or sonic
	const both = (density, neutron) => Math.sqrt((density * density + neutron * neutron) / 2);  // where gas pulls them apart
	const waterShare = (resistivity, holes, water, { a = 1, m = 2, n = 2 } = {}) => Math.min(1, (a * water / (holes ** m * resistivity)) ** (1 / n));  // Archie
	// What a log reads in a rock with water in its holes. neutron shifts by about as much as it does with no holes
	function reads(rock, holes, gas = 0) {
		const { gamma, density, neutron, sonic, pe } = Properties.LOGS[rock], { WATER } = Properties;
		return { gamma, density: density * (1 - holes) + holes * (WATER.density - 0.75 * gas), neutron: neutron + 100 * holes * (1 - 0.65 * gas), sonic: sonic * (1 - holes) + holes * WATER.sonic, pe };
	}

	// ── Lag: how long cuttings take to come up ──
	// sections: [{ hole, pipe, length }] in mm, mm and m. Gives cubic metres
	const annulus = sections => sections.reduce((sum, { hole, pipe, length }) => sum + Math.PI / 4 * (hole * hole - pipe * pipe) / 1e6 * length, 0);

	return { FIELD, TILT, ball, pipe, slab, extraTonnes, magnetBall, HALF, skinDepth, decay, impedance, reflection, depthOf, thinnest, critical, clay, porosity, both, waterShare, reads, annulus };
})();
