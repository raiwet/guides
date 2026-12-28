// The sums, and a made-up well. Nothing here touches the page. Metres, millimetres, kg/m³ and kPa.
//   ring, inside    cubic metres around the pipe, and inside it
//   lag             how long cuttings take, in minutes and strokes, and how far the bit gets meanwhile
//   survey          a list of [measured depth, inclination, azimuth]  →  where the hole is at each one
//   bend            what a curve uses up: { long, down, out } from one angle to another
//   drift           metres nearer to the bed's base for each metre drilled
//   gas             ratios from a chromatograph, and what they hint at
//   push, balance   the pressure of a column of mud, and the mud that balances a pressure
//   shorthand       a description in shorthand → words
//   WELL, at        the made-up well: gamma, drilling rate, gas and rock at any depth
const Drilling = (function () {
	const RAD = Math.PI / 180;
	const ring = (hole, pipe, long) => Math.PI / 4 * (hole * hole - pipe * pipe) / 1e6 * long, inside = (bore, long) => Math.PI / 4 * bore * bore / 1e6 * long;
	// sections: [{ hole, pipe, long }]. pump in m³/min, stroke in m³ for each stroke, rate in m/h
	function lag({ sections, pump, stroke = 0, rate = 0 }) { const volume = sections.reduce((sum, { hole, pipe, long }) => sum + ring(hole, pipe, long), 0), minutes = volume / pump; return { volume, minutes, strokes: stroke ? volume / stroke : null, ahead: minutes / 60 * rate }; }

	// Minimum curvature. Straight down to the first one
	function survey(rows, towards) {
		const out = []; let down = rows[0][0], north = 0, east = 0;
		rows.forEach(([deep, tilt, way], i) => {
			let bend = 0;
			if (i) { const [d0, t0, w0] = rows[i - 1], long = deep - d0, a = t0 * RAD, b = tilt * RAD, turn = (way - w0) * RAD, angle = Math.acos(Math.min(1, Math.max(-1, Math.cos(b - a) - Math.sin(a) * Math.sin(b) * (1 - Math.cos(turn))))), smooth = angle < 1e-9 ? 1 : 2 / angle * Math.tan(angle / 2);
				down += long / 2 * (Math.cos(a) + Math.cos(b)) * smooth; north += long / 2 * (Math.sin(a) * Math.cos(w0 * RAD) + Math.sin(b) * Math.cos(way * RAD)) * smooth; east += long / 2 * (Math.sin(a) * Math.sin(w0 * RAD) + Math.sin(b) * Math.sin(way * RAD)) * smooth; bend = angle / RAD / long * 30; }
			out.push({ deep, tilt, way, down, north, east, bend });
		});
		const line = (towards ?? rows.at(-1)[2]) * RAD; return out.map(one => ({ ...one, out: one.north * Math.cos(line) + one.east * Math.sin(line) }));
	}
	// build is degrees for each 30 m
	const bend = (from, to, build) => { const radius = 30 / (build * RAD); return { radius, long: (to - from) / build * 30, down: radius * (Math.sin(to * RAD) - Math.sin(from * RAD)), out: radius * (Math.cos(from * RAD) - Math.cos(to * RAD)) }; };
	// The build rate that uses up just this much depth
	const buildFor = (from, to, down) => (Math.sin(to * RAD) - Math.sin(from * RAD)) / down * 30 / RAD;
	// dip is plus when beds go down ahead of the bit
	const drift = (tilt, dip) => Math.cos(tilt * RAD) - Math.sin(tilt * RAD) * Math.tan(dip * RAD), dipOf = (down, out) => Math.atan(down / out) / RAD;

	function gas([c1, c2, c3, c4, c5]) {
		const heavy = c2 + c3 + c4 + c5, wet = heavy / (c1 + heavy) * 100, balance = c3 + c4 + c5 ? (c1 + c2) / (c3 + c4 + c5) : Infinity, character = c3 ? (c4 + c5) / c3 : null, first = c2 ? c1 / c2 : Infinity;
		const says = wet < 0.5 ? 'Very dry gas' : wet < 17.5 ? (balance > wet ? 'Gas' : 'Wet gas, or very light oil') : wet < 40 ? 'Oil' : 'Heavy or leftover oil';
		const pixler = first < 2 ? 'leftover oil' : first < 15 ? 'oil' : first <= 65 ? 'gas' : 'gas that likely won’t flow much';
		return { wet, balance, character, first, says, pixler };
	}
	const push = (weight, down) => weight * down * 0.00981, balance = (pressure, down) => pressure / down / 0.00981;

	function shorthand(text) {
		const { SHORT } = Wellsite, missed = [];
		const one = word => { const plain = word.toLowerCase(); if (/^[\d.,%°/+-]+$/.test(plain) || /^\d/.test(plain)) return plain; if (Object.hasOwn(SHORT, plain)) return SHORT[plain]; if (/^[a-z]{1,}$/.test(plain) && !Object.values(SHORT).some(value => value.split(' ').includes(plain))) missed.push(word); return plain; };
		const words = String(text).replace(/([,;:.])(?=\s|$)/g, ' $1').split(/\s+/).filter(Boolean).map(word => /^[,;:.]$/.test(word) ? word : Object.hasOwn(SHORT, word.toLowerCase()) ? one(word) : /^[a-z]+-[a-z]+$/i.test(word) ? word.split('-').map(one).join(' to ') : one(word)).join(' ').replace(/ ([,;:.])/g, '$1');
		return { words: words.replace(/calcareous cement/g, 'calcite cement').replace(/(^|\. )([a-z])/g, (_, a, b) => a + b.toUpperCase()), missed: [...new Set(missed)] };
	}

	// The made-up well. Each layer: name, top, rock, gamma, minutes for each metre, gas
	const WELL = [['Upper shale', 1400, 'mud', 105, 7, 20], ['Marker lime', 1418, 'lime', 28, 11, 15], ['Lower shale', 1424, 'mud', 120, 6.5, 30], ['Target sand', 1441, 'sand', 38, 2.6, 160], ['Dirty sand', 1449, 'silt', 72, 4.4, 80], ['Base shale', 1456, 'mud', 135, 7, 25]].map(([name, top, rock, gamma, slow, gas]) => ({ name, top, rock, gamma, slow, gas })), END = 1475;
	const wiggle = (x, seed) => Math.sin(x * 2.3 + seed) * 0.5 + Math.sin(x * 5.1 + seed * 2) * 0.3 + Math.sin(x * 9.7 + seed * 3) * 0.2;
	function at(deep) { const i = WELL.findLastIndex(({ top }) => deep >= top), one = WELL[Math.max(0, i)], next = WELL[i + 1], mix = next && next.top - deep < 0.8 ? 0.5 - (next.top - deep) / 1.6 : 0, blend = key => next ? one[key] * (1 - mix) + next[key] * mix : one[key]; return { name: one.name, rock: one.rock, gamma: blend('gamma') + wiggle(deep, 1) * 9, slow: Math.max(1.4, blend('slow') + wiggle(deep, 2) * 0.9), gas: Math.max(4, blend('gas') * (1 + wiggle(deep, 3) * 0.18)) }; }
	return { RAD, ring, inside, lag, survey, bend, buildFor, drift, dipOf, gas, push, balance, shorthand, WELL, END, at };
})();
