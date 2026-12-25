// The sums. Newtons, millimetres and megapascals inside, unless it says. Nothing here touches the page.
const Strength = (function () {
	const G = 9.80665;

	// A beam on two supports, or stuck in a wall. long m, loads [{ at m, push kN }], spread kN/m all along. Gives kN and kN·m
	function beam({ long, loads = [], spread = 0, held = 'two' }) {
		const all = loads.reduce((sum, { push }) => sum + push, 0) + spread * long, turning = loads.reduce((sum, { at, push }) => sum + push * at, 0) + spread * long * long / 2;
		const right = held === 'two' ? turning / long : 0, left = all - right, fixed = held === 'two' ? 0 : -turning;
		const shear = x => left - spread * x - loads.reduce((sum, { at, push }) => sum + (at <= x ? push : 0), 0);
		const bend = x => fixed + left * x - spread * x * x / 2 - loads.reduce((sum, { at, push }) => sum + (at < x ? push * (x - at) : 0), 0);
		const places = [0, long, ...loads.map(({ at }) => at)];
		if (spread) for (const from of [0, ...loads.map(({ at }) => at)]) { const x = from + shear(from) / spread; if (x > 0 && x < long) places.push(x); }
		const worst = places.reduce((best, x) => Math.abs(bend(x)) > Math.abs(bend(best)) + 1e-12 ? x : best, places[0]);
		return { left, right, all, shear, bend, worst, most: Math.abs(bend(worst)), wall: Math.abs(fixed) };
	}
	// How far it sags, in mm, by adding up the bending twice. stiff GPa, shape mm⁴
	function sag({ long, held = 'two', ...load }, stiff, shape) {
		const made = beam({ long, held, ...load }), count = 400, step = long / count; let lean = 0, y = 0; const ys = [0];
		for (let i = 0; i < count; i++) { const c = made.bend((i + 0.5) * step) * 1e6 / (stiff * 1e3 * shape) * 1e3; y += lean * step + c * step * step / 2; lean += c * step; ys.push(y); }
		const down = ys.map((value, i) => -(held === 'two' ? value - ys[count] * i / count : value) * 1e3);
		return { most: Math.max(...down.map(Math.abs)), line: down.map((value, i) => [i * step, value]) };
	}

	// Shapes, in mm. area mm², stiffness against bending mm⁴, and how far the edge is from the middle
	const SHAPES = {
		plank: ({ wide, tall }) => ({ area: wide * tall, shape: wide * tall ** 3 / 12, edge: tall / 2, weak: Math.min(wide * tall ** 3, tall * wide ** 3) / 12 }),
		rod: ({ wide }) => ({ area: Math.PI * wide ** 2 / 4, shape: Math.PI * wide ** 4 / 64, edge: wide / 2, weak: Math.PI * wide ** 4 / 64 }),
		tube: ({ wide, wall }) => { const inside = wide - 2 * wall; return { area: Math.PI * (wide ** 2 - inside ** 2) / 4, shape: Math.PI * (wide ** 4 - inside ** 4) / 64, edge: wide / 2, weak: Math.PI * (wide ** 4 - inside ** 4) / 64 }; },
		ibeam: ({ wide, tall, wall }) => { const shape = (wide * tall ** 3 - (wide - wall) * (tall - 2 * wall) ** 3) / 12; return { area: 2 * wide * wall + (tall - 2 * wall) * wall, shape, edge: tall / 2, weak: (2 * wall * wide ** 3 + (tall - 2 * wall) * wall ** 3) / 12 }; },
	};
	const bending = (turn, { shape, edge }) => turn * 1e6 * edge / shape;  // MPa, from kN·m

	// Columns: the load that makes one bow, kN, and the load that crushes it. ends is how much of its length counts
	const bows = ({ stiff, weak, long, ends = 1 }) => Math.PI ** 2 * stiff * 1e3 * weak / (ends * long * 1e3) ** 2 / 1e3, crushes = (strong, area) => strong * area / 1e3;

	// Gears: teeth on each. Speeds in turns a minute, twist in N·m, power in kW
	const gears = ({ first, second, speed, twist, loss = 0 }) => ({ ratio: second / first, speed: speed * first / second, twist: twist * second / first * (1 - loss) });
	const power = (twist, speed) => twist * speed * 2 * Math.PI / 60 / 1000;

	// A full pipe. rate litres a second, wide mm, long m, rough mm. thick is Pa·s. Gives m/s and kPa
	function pipe({ rate, wide, long, rough = 0.0015, weight = 998, thick = 0.001 }) {
		const across = wide / 1000, speed = rate / 1000 / (Math.PI * across ** 2 / 4), reynolds = weight * speed * across / thick;
		const drag = reynolds < 2300 ? 64 / reynolds : 0.25 / Math.log10(rough / wide / 3.7 + 5.74 / reynolds ** 0.9) ** 2;
		return { speed, reynolds, drag, lost: drag * long / across * weight * speed ** 2 / 2 / 1000 };
	}
	const pumping = (rate, kpa, good = 1) => rate / 1000 * kpa / good;  // kW

	// Wires. area mm², long m one way (it goes there and back)
	const gauge = size => Math.PI / 4 * (0.127 * 92 ** ((36 - size) / 39)) ** 2, RHO = { copper: 0.0175, aluminum: 0.0282 };
	const wire = ({ area, long, amps, metal = 'copper' }) => { const ohms = 2 * long * RHO[metal] / area; return { ohms, drop: amps * ohms, heat: amps ** 2 * ohms }; };

	// Heat through a wall, W. rsi is m²·K/W. R (American) is 5.678 times that
	const leak = (area, warm, cold, rsi) => area * (warm - cold) / rsi, R = 5.678;

	// What soil can hold, kPa (Terzaghi, a long strip). grip kPa, angle degrees, weight kN/m³, wide and deep m
	function soil({ grip, angle, weight, wide, deep }) {
		const turn = angle * Math.PI / 180, q = angle === 0 ? 1 : Math.exp(Math.PI * Math.tan(turn)) * Math.tan(Math.PI / 4 + turn / 2) ** 2, c = angle === 0 ? 5.14 : (q - 1) / Math.tan(turn), y = 2 * (q + 1) * Math.tan(turn);
		return grip * c + weight * deep * q + weight * wide * y / 2;
	}
	// Chance that it works. In a chain all have to. With spares, one is enough
	const chain = list => list.reduce((all, one) => all * one, 1), spares = (one, count) => 1 - (1 - one) ** count;
	return { G, beam, sag, SHAPES, bending, bows, crushes, gears, power, pipe, pumping, gauge, wire, leak, R, soil, chain, spares };
})();
