// The sums: where a hole goes, what it hits, the odds, and the money. Nothing here touches the page. Planes, lines and core
// angles come from the guides' shared geometry.js. Places are { east, north, up } in metres, and dips are down from level.
//   A hole is { azimuth, dip, lift, walk }. lift is how many degrees it flattens in 100 m, and walk how many it swings
//   clockwise. Either can be below zero
const Aim = (function () {
	const { sin, cos, lineVector, poleVector, coreFromPlane } = Geometry, STEP = 5, sum = list => list.reduce((a, b) => a + b, 0), clamp = (value, low, high) => Math.min(high, Math.max(low, value));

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
	return { sum, path, above, hit, collarFor, onSection, all, once, tries, afterMiss, worth, grid, rank, budget, claim };
})();
