// The sums: weight, orbits, light, stars, planets around other stars, craters, telescopes and the growing universe.
// Nothing here touches the page. Distances are in the units that each name says.
const Cosmos = (function () {
	const G = 6.6743e-11, C = 299792.458, AU = 149597870.7, YEAR = 9.4607e12, PARSEC = 3.26156, SUN = { mass: 1.989e30, radius: 695700, temp: 5772 }, EARTH = { mass: 5.972e24, radius: 6371 };

	// How hard it pulls, and how fast you'd have to go to leave. mass in 10^24 kg, radius in km
	const pull = ({ mass, radius }) => G * mass * 1e24 / (radius * 1000) ** 2, escape = ({ mass, radius }) => Math.sqrt(2 * G * mass * 1e24 / (radius * 1000)) / 1000;
	// Kepler's third law, for something small around a star. au and years, with the star's mass in Suns
	const period = (au, mass = 1) => Math.sqrt(au ** 3 / mass), orbit = (years, mass = 1) => Math.cbrt(years ** 2 * mass), pace = (au, mass = 1) => 29.785 * Math.sqrt(mass / au);

	// ── Light ──
	// How bright: smaller magnitudes are brighter, and five of them are 100 times
	const times = (a, b) => 100 ** ((b - a) / 5), real = (seen, years) => seen - 5 * Math.log10(years / PARSEC / 10), away = (seen, real) => 10 ** ((seen - real + 5) / 5) * PARSEC, together = list => -2.5 * Math.log10(list.reduce((all, mag) => all + 10 ** (-0.4 * mag), 0));
	const parallax = arc => PARSEC / arc;  // light years, from seconds of arc
	const peak = temp => 2897772 / temp;  // nanometres
	// About what a star's colour is to the eye, from its temperature (Tanner Helland's fit)
	function colour(temp) { const t = Math.max(10, Math.min(400, temp / 100)), fit = value => Math.round(Math.max(0, Math.min(255, value))), red = t <= 66 ? 255 : 329.7 * (t - 60) ** -0.1332, green = t <= 66 ? 99.47 * Math.log(t) - 161.12 : 288.12 * (t - 60) ** -0.0755, blue = t >= 66 ? 255 : t <= 19 ? 0 : 138.52 * Math.log(t - 10) - 305.04; return `rgb(${fit(red)}, ${fit(green)}, ${fit(blue)})`; }
	const KINDS = [['O', 30000, 'Blue-white'], ['B', 10000, 'Blue-white'], ['A', 7500, 'White'], ['F', 6000, 'Yellow-white'], ['G', 5200, 'Yellow-white'], ['K', 3700, 'Orange'], ['M', 2300, 'Orange-red'], ['L or T', 0, 'Dull red']], kind = temp => { const [letter, , looks] = KINDS.find(([, from]) => temp >= from); return { letter, looks }; };

	// ── Stars ── A star still burning hydrogen, from its mass in Suns. The powers are rough fits
	function star(mass) {
		const light = mass < 0.43 ? 0.23 * mass ** 2.3 : mass < 2 ? mass ** 4 : mass < 55 ? 1.4 * mass ** 3.5 : 32000 * mass, wide = mass < 1 ? mass ** 0.8 : mass ** 0.57, temp = Math.min(50000, SUN.temp * (light / wide ** 2) ** 0.25), life = 10 * mass / light * (mass < 0.35 ? 7 : 1) + 0.003;  // billions of years. Small stars stir themselves, and burn nearly all they have. None lasts under 3 million
		return { light, wide, temp, life, ...kind(temp), end: mass < 0.08 ? 'It never lights' : mass < 0.45 ? 'Fades to a helium white dwarf. None has had time to yet' : mass < 8 ? 'A red giant, then a white dwarf' : mass < 20 ? 'A supernova, then a neutron star' : 'A supernova, or a quiet fall, then likely a black hole' };
	}
	const giant = (light, temp) => Math.sqrt(light) * (SUN.temp / temp) ** 2;  // how many times as wide as the Sun
	const hole = suns => 2.95325 * suns;  // km from the middle to the edge
	const slow = (away, suns) => Math.sqrt(1 - hole(suns) / away);  // how fast a clock runs, that many km from the middle

	// ── Planets around other stars ──
	const dip = (planet, star) => (planet * EARTH.radius / (star * SUN.radius)) ** 2;  // the share of the light that's blocked
	const zone = light => ({ from: 0.95 * Math.sqrt(light), to: 1.67 * Math.sqrt(light) }), bare = (light, au, shine = 0.3) => 278.6 * (light * (1 - shine)) ** 0.25 / Math.sqrt(au) - 273.15;  // °C, with no greenhouse
	const drake = ({ born, planets, good, life, minds, talk, last }) => born * planets * good * life * minds * talk * last;

	// ── Things that hit ── From Collins, Melosh and Marcus (2005), the sums behind the Earth Impact Effects Program
	// wide in m, speed in km/s, angle in degrees, rock and ground in kg/m³
	function impact({ wide, speed, angle = 45, rock = 3000, ground = 2700, pull = 9.81, turns = 3200 }) {
		const mass = Math.PI / 6 * wide ** 3 * rock, energy = 0.5 * mass * (speed * 1000) ** 2, megatons = energy / 4.184e15;
		const first = 1.161 * Math.cbrt(rock / ground) * wide ** 0.78 * (speed * 1000) ** 0.44 * pull ** -0.22 * Math.cbrt(Math.sin(angle * Math.PI / 180)), isSimple = 1.25 * first < turns, crater = isSimple ? 1.25 * first : 1.17 * first ** 1.13 / turns ** 0.13;
		return { mass, energy, megatons, crater, isSimple, first, deep: isSimple ? crater / 5 : 0.4 * (crater / 1000) ** 0.3 * 1000, quake: 0.67 * Math.log10(energy) - 5.87, every: 109 * megatons ** 0.78, bursts: rock > 6000 ? wide < 15 : wide < 60 };
	}

	// ── Looking ── Telescopes and cameras. mm unless it says
	function scope({ wide, long, eye = 25, pupil = 7 }) { return { light: (wide / pupil) ** 2, power: long / eye, most: 2 * wide, least: wide / 7, sharp: 116 / wide, faint: 2 + 5 * Math.log10(wide), exit: wide / (long / eye), ratio: long / wide }; }
	const trail = ({ long, crop = 1, dec = 0 }) => 500 / (long * crop) / Math.max(0.05, Math.cos(dec * Math.PI / 180));  // seconds before stars smear
	const small = (size, away) => size / away * 206265;  // seconds of arc

	// ── Rockets ── change in speed, km/s, from the exhaust's speed and the weights
	const rocket = ({ exhaust, full, empty }) => exhaust * Math.log(full / empty), fuel = ({ exhaust, change }) => 1 - Math.exp(-change / exhaust);

	// ── The growing universe ── flat, with these shares. H is in km/s for each million parsecs
	const H = 67.7, MATTER = 0.311, RAYS = 9.1e-5, growth = z => Math.sqrt(RAYS * (1 + z) ** 4 + MATTER * (1 + z) ** 3 + 1 - MATTER - RAYS), TIME = 977.8;
	function redshift(z, rate = H) {
		const sum = (get, from, to) => { let all = 0; const many = 4000, step = (to - from) / many; for (let i = 0; i < many; i++) all += get(from + (i + 0.5) * step) * step; return all; };
		const age = a => sum(x => x / (Math.sqrt(RAYS + MATTER * x + (1 - MATTER - RAYS) * x ** 4)), 0, a) * TIME / rate, now = age(1), then = age(1 / (1 + z)), far = sum(x => Math.exp(x) / growth(Math.exp(x) - 1), 0, Math.log(1 + z)) * C / rate * PARSEC / 1000;
		return { now, then, back: now - then, far, stretch: 1 + z };  // billions of years, and billions of light years
	}
	const hubble = (speed, rate = H) => speed / rate * PARSEC, flying = (years, rate = H) => years / PARSEC * rate;  // million light years, and km/s

	return { G, C, AU, YEAR, PARSEC, SUN, EARTH, H, pull, escape, period, orbit, pace, times, real, away, together, parallax, peak, colour, kind, star, giant, hole, slow, dip, zone, bare, drake, impact, scope, trail, small, rocket, fuel, redshift, hubble, flying };
})();
