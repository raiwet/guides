// Made-up tables to ask questions of. Nothing here touches the page.
//   drill      a small drill program: holes, surveys, rocks, assays and checks (standards and blanks)
//   business   a consultant's books: clients, jobs and invoices
// Each table is { heads, rows }. null is a blank.
const Samples = (function () {
	const table = (heads, rows) => ({ heads: heads.split(' '), rows });
	const drill = { name: 'A drill program', tables: {
		holes: table('hole east north elevation azimuth dip depth year', [
			['ML-01', 512010, 6215040, 431, 90, -50, 120, 2025], ['ML-02', 512060, 6215040, 433, 90, -50, 150, 2025], ['ML-03', 512010, 6215090, 430, 90, -60, 135, 2025], ['ML-04', 512060, 6215090, 434, 270, -50, 180, 2026], ['ML-05', 512110, 6215140, 436, 270, -60, 165, 2026], ['ML-06', 512160, 6215140, 438, 270, -50, 90, 2026]]),
		surveys: table('hole depth azimuth dip', [['ML-01', 0, 90, -50], ['ML-01', 60, 91.2, -49.1], ['ML-01', 120, 92.5, -47.8], ['ML-02', 0, 90, -50], ['ML-02', 75, 90.8, -49.4], ['ML-02', 150, 92.1, -48], ['ML-03', 0, 90, -60], ['ML-03', 135, 93.4, -57.9], ['ML-04', 0, 270, -50], ['ML-04', 90, 271.5, -48.6], ['ML-05', 0, 270, -60]]),
		rocks: table('hole from_m to_m rock', [['ML-01', 0, 6, 'OVB'], ['ML-01', 6, 42, 'BSLT'], ['ML-01', 42, 51, 'QV'], ['ML-01', 51, 120, 'BSLT'], ['ML-02', 0, 9, 'OVB'], ['ML-02', 9, 78, 'BSLT'], ['ML-02', 78, 84, 'QV'], ['ML-02', 84, 150, 'GRDT'], ['ML-03', 0, 4, 'OVB'], ['ML-03', 4, 66, 'BSLT'], ['ML-03', 66, 135, 'GRDT'], ['ML-04', 0, 7, 'OVB'], ['ML-04', 7, 96, 'BSLT'], ['ML-04', 96, 108, 'QV'], ['ML-04', 108, 180, 'BSLT'], ['ML-05', 0, 12, 'OVB'], ['ML-05', 12, 165, 'GRDT']]),
		assays: table('sample hole from_m to_m gold copper batch', [
			[1001, 'ML-01', 39, 42, 0.12, 110, 'B1'], [1002, 'ML-01', 42, 45, 3.4, 420, 'B1'], [1003, 'ML-01', 45, 48, 7.85, 1310, 'B1'], [1004, 'ML-01', 48, 51, 1.1, 385, 'B1'], [1005, 'ML-01', 51, 54, 0.05, 95, 'B1'],
			[1006, 'ML-02', 75, 78, 0.31, 140, 'B1'], [1007, 'ML-02', 78, 81, 5.2, 960, 'B1'], [1008, 'ML-02', 81, 84, 2.6, 610, 'B1'], [1009, 'ML-02', 84, 87, 0.08, 75, 'B2'], [1010, 'ML-02', 87, 90, 0.005, 60, 'B2'],
			[1011, 'ML-03', 60, 63, 0.02, 88, 'B2'], [1012, 'ML-03', 63, 66, 0.44, 150, 'B2'], [1013, 'ML-03', 66, 69, 0.09, 70, 'B2'],
			[1014, 'ML-04', 93, 96, 0.6, 205, 'B2'], [1015, 'ML-04', 96, 99, 4.15, 880, 'B3'], [1016, 'ML-04', 99, 102, 12.6, 2150, 'B3'], [1017, 'ML-04', 102, 105, 2.9, 700, 'B3'], [1018, 'ML-04', 105, 108, null, null, 'B3'], [1019, 'ML-04', 108, 111, 0.15, 120, 'B3'],
			[1020, 'ML-05', 60, 63, null, null, null], [1021, 'ML-05', 63, 66, null, null, null]]),
		checks: table('batch kind name gold', [['B1', 'standard', 'S-2', 2.05], ['B1', 'blank', 'BLK', 0.005], ['B2', 'standard', 'S-2', 1.98], ['B2', 'blank', 'BLK', 0.01], ['B3', 'standard', 'S-2', 2.41], ['B3', 'blank', 'BLK', 0.09]]),
	} };
	const business = { name: 'A consultant’s books', tables: {
		clients: table('id client town', [[1, 'Prairie Potash', 'Saskatoon'], [2, 'Northern Gold', 'La Ronge'], [3, 'Wheatland Oil', 'Weyburn'], [4, 'City of Example', 'Regina'], [5, 'Quiet Lake Ltd.', null]]),
		jobs: table('id client_id job started day_rate', [[11, 1, 'Core logging', '2026-02-03', 900], [12, 2, 'Drill supervision', '2026-03-15', 1100], [13, 2, 'Database clean-up', '2026-05-01', 950], [14, 3, 'Well-site', '2026-06-10', 1400], [15, 4, 'Gravel review', '2026-07-22', 850], [16, null, 'Own website', '2026-08-01', null]]),
		invoices: table('invoice job_id sent days paid', [[501, 11, '2026-02-28', 12, '2026-03-20'], [502, 11, '2026-03-31', 8, '2026-04-28'], [503, 12, '2026-04-15', 21, '2026-06-02'], [504, 13, '2026-05-31', 9, null], [505, 14, '2026-06-30', 14, '2026-07-15'], [506, 14, '2026-07-31', 16, '2026-08-20'], [507, 14, '2026-08-31', 10, null], [508, 15, '2026-08-15', 3, '2026-08-30']]),
	} };
	return { drill, business };
})();
