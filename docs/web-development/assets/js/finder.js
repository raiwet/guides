// Looks for a pattern in some text, away from the page. A bad pattern can take forever, and here it can be stopped (app.js).
// The page loads it too, only so that it's kept for when there's no signal. There, it does nothing
if (typeof document === 'undefined') onmessage = ({ data: { pattern, flags, text, swap } }) => {
	try {
		const all = [...text.matchAll(new RegExp(pattern, flags.includes('g') ? flags : `${flags}g`))].slice(0, flags.includes('g') ? 1000 : 1);
		postMessage({ found: all.map(one => ({ at: one.index, text: one[0], groups: [...one].slice(1).map(part => part ?? null), names: one.groups ? Object.entries(one.groups).map(([name, part]) => [name, part ?? null]) : [] })), swapped: swap === null ? null : text.replace(new RegExp(pattern, flags), swap) });
	} catch (e) { postMessage({ wrong: String(e.message) }); }
};
