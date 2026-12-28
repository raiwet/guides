// Reading big numbers that people type, for guides where they run to thousands: 12,500 is twelve thousand five hundred, and a
// dollar sign is fine. (Other guides read a comma as a decimal point.) Used by the Ancient Civilizations, Astronomy, Deposit, Drill Planning, Environmental Science, Geochemistry, Geology, Geophysics, Hydrogeology, Machine Learning, Maps and GIS, Mineral Prospectivity, Mineral Systems, Mineralogy, Personal Finance, Petroleum Geology, QA/QC, Reporting, Resource Estimation,
// Small Business, Stocks, Trading and Markets, Structure, Weather and Climate, Web Development and Well-Site Guides. const { given, or, unread, needs, below, huge } = Amounts(typed); typed is from ToolParts.
//   given   the number in a box, or null if it's empty      or      the same, with something to use if it's empty
//   unread  is any of these not a number?                   needs   is any missing, or not above zero?
//   below   is any below zero?                              huge    is any above most?
const Amounts = typed => {
	const read = text => { const plain = String(text ?? '').trim().replace(/[$\s]/g, '').replace('\u2212', '-'); return plain === '' ? null : Number(/^-?\d{1,3}(,\d{3})+(\.\d+)?$/.test(plain) ? plain.replace(/,/g, '') : plain.replace(',', '.')); };
	const given = id => read(typed(id)), or = (id, value = 0) => given(id) ?? value;
	return { read, given, or, unread: ids => ids.some(id => given(id) !== null && !Number.isFinite(given(id))), needs: ids => ids.some(id => !(given(id) > 0)), below: ids => ids.some(id => or(id) < 0), huge: (ids, most) => ids.some(id => or(id) > most) };
};
