// The sums: where a hole goes, what it hits, the odds, and the money. Nothing here touches the page. Planes, lines and core
// angles come from the guides' shared geometry.js. Places are { east, north, up } in metres, and dips are down from level.
//   A hole is { azimuth, dip, lift, walk }. lift is how many degrees it flattens in 100 m, and walk how many it swings
//   clockwise. Either can be below zero
const Aim = (function () {
	const { sin, cos, lineVector, poleVector, coreFromPlane } = Geometry, STEP = 5, RADIAN = Math.PI / 180, sum = list => list.reduce((a, b) => a + b, 0), clamp = (value, low, high) => Math.min(high, Math.max(low, value));

	// ── Holes ──
	// Where it goes, every 5 m, from the collar. Each piece is straight, at the angle halfway along it
	function path({ collar = { east: 0, north: 0, up: 0 }, azimuth, dip, lift = 0, walk = 0, length }) {
		const made = [{ ...collar, at: 0, azimuth, dip }]; let here = collar;
		for (let at = 0; at < length - 1e-9;) { const long = Math.min(STEP, length - at), mid = (at + long / 2) / 100, [e, n, u] = lineVector({ trend: azimuth + walk * mid, plunge: clamp(dip - lift * mid, -89, 90) }); at += long; here = { east: here.east + e * long, north: here.north + n * long, up: here.up + u * long }; made.push({ ...here, at, azimuth: azimuth + walk * at / 100, dip: clamp(dip - lift * at / 100, -89, 90) }); }
		return made;
	}
	// How far above a plane a place is, square to it. The plane goes through `through`
	const above = (place, { strike, dip, through }) => { const [e, n, u] = poleVector({ strike, dip }); return -((place.east - through.east) * e + (place.north - through.north) * n + (place.up - through.up) * u); };
	// Where a hole first cuts a plane: { at, place, alpha, azimuth, dip }, or null if it never does
	function hit(hole, plane) {
		const all = path(hole); for (let i = 1; i < all.length; i++) { const a = above(all[i - 1], plane), b = above(all[i], plane); if ((a > 0) === (b > 0) && b !== 0) continue; const part = a / (a - b), mix = key => all[i - 1][key] + (all[i][key] - all[i - 1][key]) * part, azimuth = mix('azimuth'), dip = mix('dip'); return { at: mix('at'), place: { east: mix('east'), north: mix('north'), up: mix('up') }, azimuth, dip, alpha: coreFromPlane({ trend: azimuth, plunge: dip }, plane).alpha }; }
		return null;
	}
	// Where to put the collar, so that a hole set up this way passes through the target. ground is the height of the surface there. Null if it can't get that deep
	function collarFor({ target, azimuth, dip, lift = 0, walk = 0, ground }) {
		const drop = ground - target.up; if (!(drop > 0)) return null; const all = path({ azimuth, dip, lift, walk, length: 4000 }), i = all.findIndex(place => -place.up >= drop); if (i < 1) return null;
		const a = all[i - 1], b = all[i], part = (drop + a.up) / (a.up - b.up), mix = key => a[key] + (b[key] - a[key]) * part; return { collar: { east: target.east - mix('east'), north: target.north - mix('north'), up: ground }, length: mix('at'), azimuth: mix('azimuth'), dip: mix('dip') };
	}
	// On a section, with the vein dipping one way and the hole dipping the other (toward) or the same way. out is how far the
	// collar is from where the vein comes to surface, on the side it dips to
	function onSection({ out, vein, dip, toward = true }) { const alpha = toward ? vein + dip : dip - vein; if (!toward && alpha <= 0.01) return null; const long = out * sin(vein) / sin(alpha); return { long, down: long * sin(dip), alpha: alpha > 90 ? 180 - alpha : alpha, stretch: 1 / sin(alpha) }; }

	// ── Odds ──
	const all = list => list.reduce((a, b) => a * b, 1), once = (chance, many) => 1 - (1 - chance) ** many, tries = (chance, sure) => Math.ceil(Math.log(1 - sure) / Math.log(1 - chance) - 1e-9);
	// After so many holes that missed: seen is the chance that one hole would have found it, if it's there
	const afterMiss = (chance, seen, many = 1) => { const missed = chance * (1 - seen) ** many; return missed / (missed + 1 - chance); };
	const worth = ({ chance, prize, cost }) => ({ each: chance * prize - cost, needed: cost / prize });
	// The chance that at least one hole on a grid hits something of this size, seen from above. long and wide are its full length and width. turn is
	// the angle between its long way and the lines of holes, or null if nobody knows
	function grid({ gap, along = gap, long, wide, turn = null }) {
		const turns = turn === null ? Array.from({ length: 24 }, (_, i) => (i + 0.5) * 7.5) : [turn], many = 60, reach = Math.max(long, wide) / 2, I = Math.ceil(reach / along) + 1, J = Math.ceil(reach / gap) + 1; let hits = 0;
		for (const angle of turns) { const c = cos(angle), s = sin(angle); for (let a = 0; a < many; a++) for (let b = 0; b < many; b++) { const x = (a + 0.5) / many * along, y = (b + 0.5) / many * gap; search: for (let i = -I; i <= I; i++) for (let j = -J; j <= J; j++) { const dx = i * along - x, dy = j * gap - y; if (((dx * c + dy * s) / (long / 2)) ** 2 + ((dy * c - dx * s) / (wide / 2)) ** 2 <= 1) { hits++; break search; } } } }
		return hits / turns.length / many ** 2;
	}
	// Targets scored from 0 to 10 on several things, with a weight for each. Best first
	const rank = (targets, weights) => targets.map(target => ({ ...target, score: sum(target.scores.map((score, i) => score * weights[i])) / sum(weights) })).sort((a, b) => b.score - a.score);

	// ── Money ──
	// rebate is Saskatchewan's drilling rebate: a share of the driller's part, up to a limit
	function budget({ metres, drilling, other = 0, fixed = 0, spare = 0, rebate = null }) { const drill = metres * drilling, before = drill + metres * other + fixed, extra = before * spare / 100, total = before + extra, back = rebate ? Math.min(drill * rebate.share, rebate.most) : 0; return { drill, support: metres * other, fixed, extra, total, metre: total / metres, back, net: total - back }; }
	// What has to be spent to keep a claim, in one year. from is which year of its life it's in
	const claim = ({ area, year, rules }) => { const row = rules.find(({ to }) => year <= to); return row.each ? Math.max(row.least, area * row.each) : 0; };
	// ── More of where holes go ──
	// On sloping ground. The vein comes to surface at 0 and dips toward the collar, which is out metres across from it and uphill by slope degrees (below zero for downhill).
	// down is below the collar, and under is below the ground straight above
	function onSlope({ out, vein, dip, slope = 0 }) { const high = out * Math.tan(slope * RADIAN), long = (out * sin(vein) + high * cos(vein)) / sin(vein + dip), down = long * sin(dip), x = out - long * cos(dip); return { high, long, down, x, under: down - high + x * Math.tan(slope * RADIAN) }; }
	// How a target dips, from where it comes to surface and where one hole cut it. 0 to 180: over 90, it dips away from the collar
	const dipFrom = ({ out, dip, long }) => { const turned = Math.atan2(long * sin(dip), out - long * cos(dip)) / RADIAN; return { vein: turned, alpha: Math.min(turned + dip, 180 - turned - dip), down: long * sin(dip) }; };
	// From one pad, on a section: the dip and length of a hole to each of several points down a vein, gap metres apart along it, starting from metres below surface. Dips over 90 point away from the vein's outcrop
	const fan = ({ out, vein, from, gap, many }) => Array.from({ length: many }, (_, i) => { const down = from + i * gap * sin(vein), x = down / Math.tan(vein * RADIAN), dip = Math.atan2(down, out - x) / RADIAN, angle = vein + dip; return { down, x, dip, long: Math.hypot(down, out - x), alpha: angle > 90 ? Math.max(0, 180 - angle) : angle }; });
	// Holes in a line so that no steep layer is missed. layers is how the rock dips, toward the collars, and cover is the loose ground over it. reach is how much bedrock one hole tests, and apart how far to the next
	function fence({ wide, dip, long, layers = 90, cover = 0, overlap = 0 }) {
		const rock = long - cover / sin(dip); if (!(rock > 0)) return null; const reach = rock * sin(layers + dip) / sin(layers); if (!(reach > 0.5)) return null;
		const apart = reach * (1 - overlap / 100), many = wide <= reach ? 1 : 1 + Math.ceil((wide - reach) / apart - 1e-9); return { rock, reach, apart, many, metres: many * long };
	}
	// The chance that a line of holes crosses a long, thin target: Buffon's needle. turn is its angle to the lines, or null for any. Holes are close together along each line
	const crossed = ({ gap, long, turn = null }) => turn !== null ? Math.min(1, long * Math.abs(sin(turn)) / gap) : sum(Array.from({ length: 1800 }, (_, i) => Math.min(1, long * sin((i + 0.5) / 20) / gap))) / 1800;
	// A point farther along a line, down metres lower
	const along = ({ from, trend, plunge, down }) => { const far = down / sin(plunge), [e, n, u] = lineVector({ trend, plunge }); return { far, place: { east: from.east + e * far, north: from.north + n * far, up: from.up + u * far } }; };
	// How close a hole lands, as one standard deviation sideways and up or down, square to the hole. Angles are in degrees, and wander is metres in every 100 that surveys don't explain
	const bell = value => { const a = Math.abs(value) / Math.SQRT2, t = 1 / (1 + 0.3275911 * a), part = 1 - ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-a * a); return value < 0 ? -part : part; };  // within so many standard deviations
	function landing({ long, dip, collar = 0, azimuth = 0, tilt = 0, wander = 0, wide, tall }) { const stray = long * wander / 100, side = Math.hypot(collar, long * cos(dip) * azimuth * RADIAN, stray), updown = Math.hypot(collar, long * tilt * RADIAN, stray), within = (half, off) => off ? bell(half / off) : 1; return { side, updown, chance: within(wide / 2, side) * within(tall / 2, updown) }; }

	// ── More odds ──
	// Explanations that compete: how likely each was, and how likely each made what you saw
	const weigh = list => { const all = sum(list.map(({ before, see }) => before * see)); return list.map(({ before, see }) => all ? before * see / all : 0); };
	// Is a survey worth doing before drilling? chance it's there, seen how often the survey says yes if it is, fooled how often if it isn't. hit is the chance that a hole finds it
	function survey({ chance, seen, fooled, hit = 1, prize, drill, cost }) {
		const yes = chance * seen + (1 - chance) * fooled, after = yes ? chance * seen / yes : 0, still = yes < 1 ? chance * (1 - seen) / (1 - yes) : 0, go = odds => Math.max(0, odds * hit * prize - drill), without = go(chance), with_ = yes * go(after) + (1 - yes) * go(still);
		return { yes, after, still, without, with: with_ - cost, most: with_ - without, gain: with_ - without - cost };
	}
	// A program in stages: [{ cost, pass }]. Each is only paid for if the ones before it passed
	const stages = list => { let left = 1, spent = 0; for (const { cost, pass } of list) { spent += left * cost; left *= pass; } return { chance: left, spent, all: sum(list.map(({ cost }) => cost)) }; };
	const shared = ({ idea, each, many }) => idea * once(each, many);  // at least one works, when all of them need one idea to be right
	// How good a list of forecasts was: [{ said, came }], said from 0 to 1 and came true or false. Brier's score: 0 is perfect. plain is what you'd get by always saying the average
	function brier(list) { const mean = sum(list.map(({ came }) => came ? 1 : 0)) / list.length; return { score: sum(list.map(({ said, came }) => (said - (came ? 1 : 0)) ** 2)) / list.length, plain: mean * (1 - mean), mean, said: sum(list.map(({ said }) => said)) / list.length }; }
	// Which targets to test with so much money: [{ name, chance, prize, cost }]. Tries every mix, so up to 16 of them
	function portfolio(list, money) {
		let best = { value: 0, picks: [], spent: 0 }; for (let mix = 1; mix < 2 ** list.length; mix++) { let spent = 0, value = 0; for (let i = 0; i < list.length; i++) if (mix >> i & 1) { spent += list[i].cost; value += list[i].chance * list[i].prize - list[i].cost; } if (spent <= money + 1e-9 && value > best.value + 1e-9) best = { value, spent, picks: list.filter((_, i) => mix >> i & 1) }; }
		return { ...best, any: 1 - all(best.picks.map(({ chance }) => 1 - chance)) };
	}

	// ── More money and time ──
	const bid = ({ metres, holes, mob, price, hourly, hours, move = 0 }) => { const drill = metres * price, paid = hours * hourly, moves = holes * move, total = mob + drill + paid + moves; return { mob, drill, paid, moves, total, metre: total / metres }; };
	const schedule = ({ metres, holes, rate, move, rigs = 1, lost = 0, setup = 0 }) => { const drilling = metres / rate, moving = holes * move, working = (drilling + moving) / rigs, waiting = working / (1 - lost / 100) - working; return { drilling, moving, working, waiting, days: setup + working + waiting }; };
	const cleared = ({ pads, side, trail, wide }) => ({ pads: pads * side * side / 10000, trail: trail * wide / 10000, total: (pads * side * side + trail * wide) / 10000 });  // hectares
	function assays({ metres, each, checks, price, core, density = 2.75 }) { const rock = Math.ceil(metres / each - 1e-9), extra = Math.ceil(rock * checks / 100 - 1e-9), heavy = Math.PI * (core / 2000) ** 2 * each * density * 1000 / 2; return { rock, extra, all: rock + extra, cost: (rock + extra) * price, heavy, load: heavy * rock }; }  // half core, in kg
	// Part way through a program: where it'll end if it goes on like this
	function track({ metres, money, days, done, spent, gone, fixed = 0 }) { const each = (spent - fixed) / done, rate = done / gone; return { each, rate, left: metres - done, total: fixed + each * metres, afford: Math.max(0, (money - fixed) / each), days: metres / rate, planned: days ? metres / days : null }; }
	return { sum, path, above, hit, collarFor, onSection, all, once, tries, afterMiss, worth, grid, rank, budget, claim, onSlope, dipFrom, fan, fence, crossed, along, landing, bell, weigh, survey, stages, shared, brier, portfolio, bid, schedule, cleared, assays, track };
})();
