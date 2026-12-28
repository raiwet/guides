// Reads a pasted table: headings, then a row for each sample. Shared by the Machine Learning and the Mineral Prospectivity Mapping Guides.
// Goes after learn-parts.js. Nothing here touches the page.
//   Table.lines(text)               its lines, with the empty ones gone
//   Table.split(line)               one line's cells, by tab if it has one, or by comma
//   Table.read(text, { hasLabel })  { heads, rows, areas, names, labels, holes, last }, or { bad }: what to tell the person
//     The last column's the answer if hasLabel. A column called Area, Block or Hole says which rows belong together, and one called ID or Name is only for
//     showing. Every other column is numbers, with blanks filled with its middle value. holes is how many were filled
const Table = (function () {
	const AREA = /^(area|block|fold|hole|dhid|holeid|hole id|well|belt|region|sheet)$/i, NAME = /^(id|name|sample|sampleid|sample id|cell|target)$/i, { whole } = Draw;
	const lines = text => String(text).split('\n').map(line => line.trim()).filter(Boolean), split = line => line.includes('\t') ? line.split('\t').map(cell => cell.trim()) : line.split(',').map(cell => cell.trim()), number = cell => cell === '' ? null : Number(cell.replace(/^</, '').replace('\u2212', '-'));
	function read(text, { hasLabel }) {
		const all = lines(text).map(split); if (!all.length) return { bad: 'Paste a table, with its headings in the first row.' };
		const heads = all[0], rows = all.slice(1); if (heads.length < 2 || heads.every(head => head !== '' && Number.isFinite(Number(head)))) return { bad: 'The first row has to be headings, separated by commas or tabs.' };
		if (rows.length > 1000) return { bad: 'That’s over 1,000 rows. It’s too many to do here. Use Python with scikit-learn, or take a sample.' };
		const wrong = rows.findIndex(row => row.length !== heads.length && !(row.length === heads.length - 1 && hasLabel)); if (wrong >= 0) return { bad: `Row ${wrong + 2} has ${whole(rows[wrong].length)} ${rows[wrong].length === 1 ? 'column' : 'columns'}, and the headings have ${heads.length}.` };
		const area = heads.findIndex(head => AREA.test(head)), name = heads.findIndex(head => NAME.test(head)), last = hasLabel ? heads.length - 1 : -1, used = heads.map((_, i) => i).filter(i => i !== area && i !== name && i !== last); if (!used.length) return { bad: 'There aren’t any columns of numbers in that.' }; if (used.length > 20) return { bad: 'That’s over 20 columns to learn from. Pick the ones that matter most.' };
		const values = used.map(i => rows.map(row => number(row[i] ?? ''))), odd = values.findIndex(list => list.some(value => Number.isNaN(value))); if (odd >= 0) return { bad: `“${heads[used[odd]]}” has something that isn’t a number, on row ${values[odd].findIndex(Number.isNaN) + 2}. Give each rock type a column of its own, with 1 or 0.` };
		const holes = values.reduce((sum, list) => sum + list.filter(value => value === null).length, 0), middles = values.map(list => { const known = list.filter(value => value !== null).sort((a, b) => a - b); return known.length ? known[Math.floor(known.length / 2)] : null; }); if (middles.includes(null)) return { bad: `“${heads[used[middles.indexOf(null)]]}” is empty.` };
		return { heads: used.map(i => heads[i]), rows: rows.map((_, n) => values.map((list, i) => list[n] ?? middles[i])), areas: area >= 0 ? rows.map(row => row[area]) : null, names: rows.map((row, i) => name >= 0 ? row[name] : `Row ${i + 2}`), labels: hasLabel ? rows.map(row => row[last] ?? '') : null, holes, last: hasLabel ? heads[last] : '' };
	}
	return { lines, split, read };
})();
