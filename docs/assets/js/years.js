// Years and dates, for the guides about the past: Ancient Civilizations and History. Years before the common era are minus
// numbers: -44 is 44 BCE. Load it after learn-parts.js and before the guide's own scripts. Nothing here touches the page.
//   year, plain, readYear, between, century, nth     writing years, reading typed ones, and counting between them
//   dayNumber, fromNumber, weekday                   day numbers, for the old (Julian) and new calendars
//   HALF, left, age                                  radiocarbon
//   figures.timeline                                 the shared one, with years written this way
//   figures.spans   { spans: [{ name, at, to, picked }], from, to, mark }: stretches of time side by side, with a line at one year
const Years = (function () {
	const { text, rect, svg, clamp } = Draw, stroke = Draw.line;
	// 44 BCE, 79 CE, 1066. A comma only from 10,000 up, as people write years
	const digits = at => Math.abs(at) < 10000 ? String(Math.abs(at)) : Draw.whole(Math.abs(at)), year = at => `${digits(at)} ${at < 0 ? 'BCE' : 'CE'}`, plain = at => at < 1000 ? year(at) : digits(at);
	// "44 BC", "-44", "1066", "ad 79" to a year, or null. There's no year 0
	function readYear(words) { const [, front, digits, back] = String(words).trim().replace('\u2212', '-').replace(/,/g, '').match(/^(ad|ce|-)?\s*(\d{1,6})\s*(bce?|b\.c\.(?:e\.)?|ce|ad|a\.d\.|c\.e\.)?$/i) ?? []; if (!digits || Number(digits) === 0) return null; const before = front === '-' || /^b/i.test(back ?? ''); return before ? -Number(digits) : Number(digits); }
	const line = at => at < 0 ? at + 1 : at;  // on a line with a zero, as astronomers count
	const between = (a, b) => Math.abs(line(b) - line(a));
	const nth = count => `${count}${[11, 12, 13].includes(count % 100) ? 'th' : ['th', 'st', 'nd', 'rd'][count % 10] ?? 'th'}`;
	const century = at => `${nth(Math.ceil(Math.abs(at) / 100))} century${at < 0 ? ' BCE' : ''}`;

	// Day numbers, for both calendars (Meeus). A year here is on the line with a zero
	function dayNumber(year, month, day, isJulian) { const early = month < 3, y = year + 4800 - (early ? 1 : 0), m = month + (early ? 12 : 0) - 3; return day + Math.floor((153 * m + 2) / 5) + 365 * y + Math.floor(y / 4) + (isJulian ? -32083 : -Math.floor(y / 100) + Math.floor(y / 400) - 32045); }
	function fromNumber(number, isJulian) { let c = 0, b = 0; if (isJulian) c = number + 32082; else { const a = number + 32044; b = Math.floor((4 * a + 3) / 146097); c = a - Math.floor(146097 * b / 4); } const d = Math.floor((4 * c + 3) / 1461), e = c - Math.floor(1461 * d / 4), m = Math.floor((5 * e + 2) / 153); return { year: 100 * b + d - 4800 + Math.floor(m / 10), month: m + 3 - 12 * Math.floor(m / 10), day: e - Math.floor((153 * m + 2) / 5) + 1 }; }
	const weekday = number => ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'][((number % 7) + 7) % 7];

	// Radiocarbon: how much is left after so many years, and how many years for so much left
	const HALF = 5730, left = years => 0.5 ** (years / HALF), age = share => -HALF * Math.log2(share);

	function spans({ spans, from = Math.min(...spans.map(({ at }) => at)), to = Math.max(...spans.map(({ to }) => to)), mark, label = 'Who was around when' }) {
		const left = 8, right = 332, high = 25, tall = spans.length * high + 30, X = at => left + (clamp(at, from, to) - from) / Math.max(1, to - from) * (right - left);
		return svg(340, tall, `${label}: ${spans.map(({ name, at, to }) => `${name}, ${plain(at)} to ${plain(to)}`).join('; ')}`, Draw.steps(from, to, 4).map(tick => stroke(X(tick), 0, X(tick), tall - 24, 'grid') + text(clamp(X(tick), 30, 310), tall - 8, plain(tick || 1), 'small')).join('')
			+ spans.map(({ name, at, to: end, picked }, i) => { const a = X(at), b = X(end), wide = Math.max(4, b - a), middle = clamp((a + b) / 2, 70, 270); return rect(a, i * high + 4, wide, 17, picked ? 'fill-second' : 'fill-soft', 5) + text(middle, i * high + 17, name, 'over strong'); }).join('')
			+ (mark === undefined ? '' : stroke(X(mark), 0, X(mark), tall - 24, 'marker')));
	}

	return { year, plain, readYear, between, century, nth, line, dayNumber, fromNumber, weekday, HALF, left, age, figures: { spans, timeline: set => Draw.figures.timeline({ when: plain, ...set }) } };
})();
