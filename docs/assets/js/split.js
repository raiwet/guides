// When one guide has become two: brings the lessons done and the scores over from the old one, once.
//   Split(from, to)    from and to are what each keeps its progress under, such as 'utm-geodesy-guide' and 'utm-guide'
// Load it after lessons.js and practice.js and before app.js, and call it before Learn() reads what's kept.
// A lesson keeps its ID when it moves, so one that's in this guide's list and was done in the old guide is done here too. What
// came over is noted, so that one that's marked not done afterward stays that way. Nothing is taken out of the old guide.
function Split(from, to) {
	const read = key => { try { return JSON.parse(localStorage.getItem(key)) || {}; } catch (e) { return {}; } };
	const old = read(from), rows = read('guides-progress').lessons || {}, mine = read(to), had = new Set(mine.carried || []), done = { ...mine.done }, tried = { ...mine.tried }, fresh = [];
	const was = id => { const row = rows[`${from}/lesson/${id}`]; return row ? row.done !== false : Boolean(old.done && old.done[id]); };  // the synced copy is newer, if there is one
	for (const { id } of Lessons.LIST) if (!had.has(id) && was(id)) { fresh.push(id); if (!(id in done)) done[id] = true; }
	for (const { id } of Practice.KINDS) { const count = old.tried && old.tried[id], name = `practice:${id}`; if (!had.has(name) && count && count.tried > 0) { fresh.push(name); const now = tried[id] || { right: 0, tried: 0 }; tried[id] = { right: now.right + count.right, tried: now.tried + count.tried }; } }
	if (fresh.length) try { localStorage.setItem(to, JSON.stringify({ ...mine, done, tried, carried: [...had, ...fresh] })); } catch (e) {}
}
