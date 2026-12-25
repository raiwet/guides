// The sums: how cold or hot it feels, water in the air, rising air, pressure, wind, hail, snow, rain, frost, chances and scores,
// and reading an airport's report. Nothing here touches the page. Temperatures are in °C, pressure in hPa, heights in m and wind in km/h.
const Air = (function () {
	const G = 9.80665, GAS = 287.05, KELVIN = 273.15, HEAT = 1004.7, STEAM = 2.501e6, { exp, log, sqrt, sin, atan, PI } = Math;

	// ── How it feels ──
	// Canada's wind chill index, from 2001. It's for 0 °C and colder, and wind of 5 km/h or more at 10 m up
	const chill = (temp, wind) => wind < 5 ? temp + (-1.59 + 0.1345 * temp) / 5 * wind : 13.12 + 0.6215 * temp - 11.37 * wind ** 0.16 + 0.3965 * temp * wind ** 0.16;
	// How long bare skin has, in minutes, as Environment Canada gives it: [least, most]
	const freezes = feels => feels > -10 ? null : feels > -27.5 ? [30, null] : feels > -39.5 ? [10, 30] : feels > -47.5 ? [5, 10] : feels > -54.5 ? [2, 5] : [0, 2];
	const humidex = (temp, dew) => temp + 5 / 9 * (6.11 * exp(5417.753 * (1 / 273.16 - 1 / (KELVIN + dew))) - 10);

	// ── Water in the air ──
	const most = temp => 6.112 * exp(17.67 * temp / (temp + 243.5));  // the most vapour there can be, in hPa (Bolton, 1980)
	const wet = (temp, dew) => 100 * most(dew) / most(temp), dewOf = (temp, share) => { const part = log(share / 100 * most(temp) / 6.112); return 243.5 * part / (17.67 - part); };
	const mixing = (vapour, pressure) => 0.622 * vapour / (pressure - vapour), grams = (temp, dew) => 216.68 * most(dew) / (KELVIN + temp);  // kg for each kg of dry air, and g in a cubic m
	// What a wet cloth would read (Stull, 2011), from 5 to 99%
	const wetBulb = (temp, share) => temp * atan(0.151977 * sqrt(share + 8.313659)) + atan(temp + share) - atan(share - 1.676331) + 0.00391838 * share ** 1.5 * atan(0.023101 * share) - 4.686035;
	const base = (temp, dew) => Math.max(0, 125 * (temp - dew));  // where a cloud's bottom would be, m above the ground

	// ── Rising air ──
	const DRY = 9.8;  // °C for each km
	// How fast cloudy air cools as it rises, °C for each km
	function moist(temp, pressure) { const t = temp + KELVIN, r = mixing(most(temp), pressure); return 1000 * G * (1 + STEAM * r / (GAS * t)) / (HEAT + STEAM ** 2 * r * 0.622 / (GAS * t * t)); }
	// Lift air from the ground to a pressure. Gives its temperature there, where its cloud starts, and the path up
	function lift({ temp, dew, from = 940, to = 500 }) {
		const start = (dew + KELVIN), cloudTemp = 1 / (1 / (start - 56) + log((temp + KELVIN) / start) / 800) + 56 - KELVIN, cloud = Math.min(from, from * ((cloudTemp + KELVIN) / (temp + KELVIN)) ** (HEAT / GAS)), path = [[from, temp]];
		let p = from, t = temp; while (p > to) { const step = Math.min(5, p - to), next = p - step; if (next >= cloud) t = (temp + KELVIN) * (next / from) ** (GAS / HEAT) - KELVIN; else { if (p > cloud) { t = cloudTemp; p = cloud; continue; } const slope = (temp, pressure) => { const k = temp + KELVIN, r = mixing(most(temp), pressure); return (GAS * k + STEAM * r) / (HEAT + STEAM ** 2 * r * 0.622 / (GAS * k * k)) / pressure; }, half = t - slope(t, p) * step / 2; t -= slope(half, p - step / 2) * step; } p = next; path.push([p, t]); }
		return { temp: t, cloud, cloudTemp, path };
	}
	// Air over a mountain: up, dropping its water, and down the other side. Heights in m, and dry share is how much rain falls out of it
	function over({ temp, dew, foot, top, end = foot, share = 100 }) {
		const cloud = foot + base(temp, dew), steps = [[foot, temp]]; let t = temp, h = foot;
		if (cloud >= top) { t -= DRY * (top - foot) / 1000; steps.push([top, t]); t += DRY * (top - end) / 1000; steps.push([end, t]); return { cloud: null, top: t - DRY * (top - end) / 1000, end: t, warmer: t - temp, dew: dew + 1.8 * (foot - end) / 1000, steps }; }
		t -= DRY * (cloud - foot) / 1000; h = cloud; steps.push([h, t]); const before = mixing(most(t), 1013.25 * (1 - h / 44330) ** 5.25);
		while (h < top) { const step = Math.min(50, top - h); t -= moist(t, 1013.25 * (1 - h / 44330) ** 5.25) * step / 1000; h += step; } steps.push([top, t]);
		const peak = t, held = mixing(most(t), 1013.25 * (1 - top / 44330) ** 5.25), left = before - (before - held) * share / 100; let clear = top;  // what cloud's left has to dry up first, on the way down
		while (clear > end && mixing(most(t), 1013.25 * (1 - clear / 44330) ** 5.25) < left) { const step = Math.min(50, clear - end); t += moist(t, 1013.25 * (1 - clear / 44330) ** 5.25) * step / 1000; clear -= step; } if (clear < top) steps.push([clear, t]);
		t += DRY * (clear - end) / 1000; steps.push([end, t]); const pressure = 1013.25 * (1 - end / 44330) ** 5.25, vapour = left * pressure / (0.622 + left), part = log(vapour / 6.112); return { cloud, top: peak, end: t, warmer: t - temp, dew: Math.min(t, 243.5 * part / (17.67 - part)), steps };
	}

	// ── Pressure and wind ──
	const at = (high, sea = 1013.25) => sea * (1 - high / 44330.77) ** 5.25588, height = (pressure, sea = 1013.25) => 44330.77 * (1 - (pressure / sea) ** (1 / 5.25588));
	const thick = (temp, pressure) => pressure * 100 / GAS / (temp + KELVIN), spin = lat => 2 * 7.2921e-5 * sin(lat * PI / 180);
	// How hard it blows, high up, where lines so many hPa apart are so many km apart
	const blows = ({ step, apart, lat, temp = 0, pressure = 1000 }) => step * 100 / (apart * 1000) / thick(temp, pressure) / Math.abs(spin(lat)) * 3.6;
	const pushes = (wind, temp = 15, pressure = 1013.25) => 0.5 * thick(temp, pressure) * (wind / 3.6) ** 2;  // in pascals: about a tenth of a kg on each square m
	const BEAUFORT = [1, 6, 12, 20, 29, 39, 50, 62, 75, 89, 103, 118], force = wind => { const i = BEAUFORT.findIndex(top => wind < top); return i < 0 ? 12 : i; };
	// The Canadian tornado scale's best guess of wind, from its rating, and back
	const RATINGS = [[0, 90, 130], [1, 135, 175], [2, 180, 220], [3, 225, 265], [4, 270, 310], [5, 315, 420]], rating = wind => wind < 90 ? null : RATINGS.findLast(([, least]) => wind >= least)[0];

	// ── Falling things ──
	// A hailstone so many mm wide: how fast it lands in km/h, its weight in g and its punch in joules
	function hail(wide) { const size = wide / 1000, mass = 900 * PI / 6 * size ** 3, speed = sqrt(4 * G * 900 * size / (3 * 0.6 * 1.1)); return { speed: speed * 3.6, grams: mass * 1000, punch: 0.5 * mass * speed ** 2 }; }
	const thunder = (seconds, temp = 20) => (331.3 + 0.606 * temp) * seconds / 1000;  // km
	const water = (snow, ratio = 10) => snow * 10 / ratio;  // mm of water in so many cm of snow
	const catches = (rain, area, runs = 100) => rain * area * runs / 100;  // litres, from mm and square m

	// ── Growing, heating and frost ──
	const degrees = (high, low, from = 5) => Math.max(0, (high + low) / 2 - from), heating = (high, low) => Math.max(0, 18 - (high + low) / 2);
	// A rough low for tonight, from the evening's temperature and dew point (after a rule of thumb used by growers). cloud and wind hold it up
	const tonight = ({ temp, dew, cloud = 0, wind = 5, hours = 9 }) => { const clear = 1 - 0.75 * cloud / 100, calm = wind < 8 ? 1 : wind < 20 ? 0.7 : 0.45, drop = 4.4 * sqrt(hours) * clear * calm, floor = dew + 0; let low = temp - drop; if (low < floor) low = floor - (floor - low) * 0.3; return low; };

	// ── Chances ──
	const once = (years, tries) => 1 - (1 - 1 / years) ** tries, brier = list => list.reduce((sum, [said, came]) => sum + (said / 100 - came) ** 2, 0) / list.length;
	// Is it worth getting ready? cost is what getting ready costs, and loss is what it saves you if it comes
	const ready = ({ chance, cost, loss }) => ({ from: cost / loss, isWorth: chance / 100 > cost / loss, act: cost, wait: chance / 100 * loss });
	// A pretend sky, after Edward Lorenz: three numbers that push each other about. Gives the first of them, step by step
	function lorenz(start, many) { let [x, y, z] = [start, 1, 20]; const all = [x], slope = (x, y, z) => [10 * (y - x), x * (28 - z) - y, x * y - 8 / 3 * z], h = 0.01; for (let i = 0; i < many; i++) { for (let j = 0; j < 5; j++) { const a = slope(x, y, z), b = slope(x + h / 2 * a[0], y + h / 2 * a[1], z + h / 2 * a[2]); x += h * b[0]; y += h * b[1]; z += h * b[2]; } all.push(x); } return all; }

	// ── Reading an airport's report (a METAR) ──
	const POINTS = ['north', 'north-northeast', 'northeast', 'east-northeast', 'east', 'east-southeast', 'southeast', 'south-southeast', 'south', 'south-southwest', 'southwest', 'west-southwest', 'west', 'west-northwest', 'northwest', 'north-northwest'], point = turn => POINTS[Math.round(((turn % 360) + 360) % 360 / 22.5) % 16];
	const HOW = { '-': 'light', '+': 'heavy', VC: 'nearby' }, KIND = { MI: 'shallow', BC: 'patches of', PR: 'partial', DR: 'drifting', BL: 'blowing', SH: 'showers of', TS: 'thunderstorm', FZ: 'freezing' }, WHAT = { DZ: 'drizzle', RA: 'rain', SN: 'snow', SG: 'snow grains', IC: 'ice crystals', PL: 'ice pellets', GR: 'hail', GS: 'snow pellets', UP: 'something falling', BR: 'mist', FG: 'fog', FU: 'smoke', VA: 'volcanic ash', DU: 'dust', SA: 'sand', HZ: 'haze', PO: 'dust whirls', SQ: 'squalls', FC: 'funnel cloud', SS: 'sandstorm', DS: 'dust storm' }, COVER = { SKC: 'clear', CLR: 'clear', NSC: 'no cloud that matters', FEW: 'a few clouds', SCT: 'scattered clouds', BKN: 'broken cloud', OVC: 'solid cloud', VV: 'sky hidden' };
	function report(text) {
		const words = String(text).toUpperCase().replace(/[=]/g, ' ').trim().split(/\s+/).filter(Boolean), out = { place: null, day: null, time: null, wind: null, miles: null, sky: [], weather: [], temp: null, dew: null, pressure: null, unread: [] }; let part = 0, end = false;
		words.forEach((word, i) => {
			if (end) return; let m; const signed = value => value.startsWith('M') ? -Number(value.slice(1)) : Number(value);
			if (word === 'RMK' || word === 'REMARKS') { end = true; return; } if (['METAR', 'SPECI', 'AUTO', 'COR', 'CCA', 'CCB', 'NOSIG'].includes(word)) return;
			if (!out.place && /^[A-Z][A-Z0-9]{3}$/.test(word)) { out.place = word; return; }
			if ((m = /^(\d\d)(\d\d)(\d\d)Z$/.exec(word))) { out.day = Number(m[1]); out.time = `${m[2]}:${m[3]}`; return; }
			if ((m = /^(\d{3}|VRB)(\d{2,3})(G(\d{2,3}))?(KT|MPS)$/.exec(word))) { const by = m[5] === 'KT' ? 1.852 : 3.6; out.wind = { from: m[1] === 'VRB' ? null : Number(m[1]), speed: Number(m[2]) * by, gust: m[4] ? Number(m[4]) * by : null }; return; }
			if (/^\d{3}V\d{3}$/.test(word)) return;
			if (/^\d$/.test(word) && /^\d\/\d+SM$/.test(words[i + 1] ?? '')) { part = Number(word); return; }
			if ((m = /^[PM]?(\d+)(\/(\d+))?SM$/.exec(word))) { out.miles = part + (m[3] ? Number(m[1]) / Number(m[3]) : Number(m[1])); return; }
			if (word === 'CAVOK') { out.miles = 6.2; out.sky.push({ cover: 'clear', high: null }); return; }
			if (/^R\d\d[LCR]?\//.test(word)) return;
			if ((m = /^(SKC|CLR|NSC|FEW|SCT|BKN|OVC|VV)(\d{3})?(CB|TCU)?$/.exec(word))) { out.sky.push({ cover: COVER[m[1]], high: m[2] ? Number(m[2]) * 30.48 : null, tall: Boolean(m[3]) }); return; }
			if ((m = /^(M?\d\d)\/(M?\d\d)?$/.exec(word))) { out.temp = signed(m[1]); out.dew = m[2] ? signed(m[2]) : null; return; }
			if ((m = /^A(\d{4})$/.exec(word))) { out.pressure = Number(m[1]) / 100 * 33.8639; return; } if ((m = /^Q(\d{4})$/.exec(word))) { out.pressure = Number(m[1]); return; }
			if ((m = /^(\+|-|VC)?((?:[A-Z]{2}){1,4})$/.exec(word))) { const pairs = m[2].match(/../g); if (pairs.every(two => KIND[two] || WHAT[two])) { const storm = pairs.includes('TS'), rest = pairs.filter(two => two !== 'TS').map(two => KIND[two] ?? WHAT[two]).join(' ').replace(/(rain|drizzle|hail) (snow|rain|hail|ice pellets)/, '$1 and $2'); out.weather.push([m[1] && HOW[m[1]], storm ? rest ? `thunderstorm with ${rest}` : 'thunderstorm' : rest].filter(Boolean).join(' ')); return; } }
			out.unread.push(word);
		});
		return out;
	}
	return { DRY, RATINGS, POINTS, chill, freezes, humidex, most, wet, dewOf, grams, mixing, wetBulb, base, moist, lift, over, at, height, thick, blows, pushes, force, rating, hail, thunder, water, catches, degrees, heating, tonight, once, brier, ready, lorenz, point, report };
})();
