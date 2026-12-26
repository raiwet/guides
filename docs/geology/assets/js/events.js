// Earthquakes, eruptions, landslides and impacts worth knowing, in Canada and around the world.
// Nothing here touches the page. Where they come from is in about/geology.md. Deaths are the usual figures, rounded; old ones are rough.
const Events = (function () {
	// name, year (before 0 is BCE), where, in Canada?, size, deaths (words), what it showed
	const QUAKES = [
		['Charlevoix', 1663, 'Quebec', true, 7.5, 'None known', 'Eastern Canada has large earthquakes too, far from any plate boundary. The size is an estimate, from 7.3 to 7.9.'],
		['Cascadia', 1700, 'Off Vancouver Island', true, 9, 'Unknown. A village at Pachena Bay was lost', 'Dated to the night of January 26 by the tsunami it sent to Japan. First Nations’ accounts describe it too. The fault is still locked.'],
		['Lisbon', 1755, 'Portugal', false, 8.7, 'Tens of thousands', 'Shaking, a tsunami and fire destroyed the city. Studying it was the start of earthquake science. The size is an estimate.'],
		['San Francisco', 1906, 'California', false, 7.9, 'About 3,000', 'The ground slipped by up to 6 m. It led to the idea that rock bends, then snaps back.'],
		['Northern Plains', 1909, 'Near the Saskatchewan–Montana border', true, 5.4, 'None', 'The largest known in the region. It was felt from Alberta to Minnesota.'],
		['Grand Banks', 1929, 'South of Newfoundland', true, 7.2, 'About 28', 'It set off a landslide under the sea. That broke telegraph cables one after another, and sent a tsunami into the Burin Peninsula.'],
		['Vancouver Island', 1946, 'British Columbia', true, 7.3, '2', 'Canada’s largest recorded on land. It brought down chimneys and set off hundreds of landslides.'],
		['Haida Gwaii', 1949, 'British Columbia', true, 8.1, 'None', 'The largest in Canada since 1700. It was on the Queen Charlotte Fault, where plates slide past each other.'],
		['Chile', 1960, 'Valdivia', false, 9.5, 'Thousands', 'The largest ever recorded. Its tsunami killed people in Hawaii and Japan.'],
		['Alaska', 1964, 'Prince William Sound', false, 9.2, 'About 130', 'Most deaths were from tsunamis. One wave ran up the inlet to Port Alberni, B.C., and damaged hundreds of homes.'],
		['Sumatra', 2004, 'Indian Ocean', false, 9.1, 'About 228,000', 'The deadliest tsunami on record. There was no warning system in the Indian Ocean. There is now.'],
		['Haiti', 2010, 'Port-au-Prince', false, 7, 'Over 100,000', 'Moderate in size, but shallow, close to a city, and under weak buildings.'],
		['Tōhoku', 2011, 'Japan', false, 9.1, 'About 18,000 to 20,000', 'The tsunami went over sea walls built for smaller ones, and flooded the Fukushima nuclear plant.'],
		['Haida Gwaii', 2012, 'British Columbia', true, 7.8, 'None directly', 'The plates also push together here, not only slide past. Hot springs stopped flowing for a while.'],
		['Türkiye and Syria', 2023, 'East Anatolian Fault', false, 7.8, 'Over 55,000', 'A second, magnitude 7.5, followed nine hours later. Many modern buildings that broke the code collapsed.'],
		['Myanmar', 2025, 'Sagaing Fault', false, 7.7, 'Over 5,000', 'Very long rupture on a sideways fault. A tower fell in Bangkok, 1,000 km away, on soft ground.'],
		['Kamchatka', 2025, 'Russia', false, 8.8, 'None directly', 'Tied for sixth largest ever recorded. Warnings went out across the Pacific, and people moved in time.'],
		['Hubbard Glacier', 2025, 'Yukon', true, 7, 'None', 'It set off hundreds of landslides and avalanches in the St. Elias Mountains, where almost nobody lives.'],
		['Venezuela', 2026, 'Yaracuy and La Guaira', false, 7.5, 'About 6,500', 'Two large earthquakes, 7.2 and 7.5, less than a minute apart. The deadliest of 2026.'],
	].map(([name, year, where, isCanadian, size, deaths, note]) => ({ name, year, where, isCanadian, size, deaths, note }));

	// size is the volcanic explosivity index
	const ERUPTIONS = [
		['Mount Mazama', -5700, 'Oregon', false, 7, 'Unknown', 'It collapsed, and left Crater Lake. Its ash is a marker layer across the Prairies, including southwest Saskatchewan.'],
		['Mount Meager', -400, 'British Columbia', true, 4, 'Unknown', 'Canada’s last large explosive eruption. The ash reached Alberta. The date is good to within a century or so.'],
		['Vesuvius', 79, 'Italy', false, 5, 'Thousands', 'Buried Pompeii and Herculaneum. Pliny’s letter about it gave this kind of eruption its name: Plinian.'],
		['Tseax', 1700, 'British Columbia', true, 3, 'Up to 2,000', 'Lava buried Nisga’a villages. It’s the deadliest geological event known in Canada, and it’s kept in Nisga’a history. The size is a rough estimate.'],
		['Laki', 1783, 'Iceland', false, 4, 'About a fifth of Iceland’s people', 'Eight months of lava and sulphur gas. The gas killed livestock, and famine followed.'],
		['Tambora', 1815, 'Indonesia', false, 7, 'Over 60,000, with the famine', 'The largest in recorded history. 1816 was “the year without a summer” in Europe and eastern Canada.'],
		['Krakatau', 1883, 'Indonesia', false, 6, 'About 36,000', 'Most were killed by tsunamis. The sound was heard almost 5,000 km away.'],
		['Mount Pelée', 1902, 'Martinique', false, 4, 'About 28,000', 'A cloud of hot gas and ash destroyed a city in minutes. That’s how pyroclastic flows came to be understood.'],
		['Novarupta', 1912, 'Alaska', false, 6, '2', 'The largest of the 20th century. Few people know of it, because few lived nearby.'],
		['Mount St. Helens', 1980, 'Washington', false, 5, '57', 'The side of the mountain slid away first, and the blast came out sideways.'],
		['Nevado del Ruiz', 1985, 'Colombia', false, 3, 'About 23,000', 'A small eruption melted snow, and mudflows buried Armero. A hazard map had shown the danger.'],
		['Pinatubo', 1991, 'Philippines', false, 6, 'About 800', 'It was forecast, and tens of thousands were moved in time. It cooled the world by about 0.5 °C for a year or two.'],
		['Hunga Tonga', 2022, 'Tonga', false, 5, '6', 'An undersea blast that sent a pressure wave around the world, and water vapour into the stratosphere.'],
	].map(([name, year, where, isCanadian, size, deaths, note]) => ({ name, year, where, isCanadian, size, deaths, note }));

	// size is in millions of cubic metres
	const SLIDES = [
		['Frank Slide', 1903, 'Alberta', true, 30, '70 to 90', 'Limestone tilted and cracked by a fold, over a coal mine. It buried part of the town in about 100 seconds.'],
		['Lituya Bay', 1958, 'Alaska', false, 30, '5', 'An earthquake dropped rock into a narrow inlet. The water washed 524 m up the far side.'],
		['Vajont', 1963, 'Italy', false, 270, 'About 2,000', 'Filling a reservoir wetted an old slide. It dropped in, and the water went over the dam, which held.'],
		['Hope Slide', 1965, 'British Columbia', true, 47, '4', 'A mountainside fell on Highway 3. No clear trigger has been found.'],
		['Saint-Jean-Vianney', 1971, 'Quebec', true, 7, '31', 'Sensitive marine clay turned to liquid. Forty homes were lost, and the town was moved.'],
		['Saint-Jude', 2010, 'Quebec', true, 0.5, '4', 'The same kind of clay. A river had been cutting into the foot of the slope.'],
		['Mount Meager', 2010, 'British Columbia', true, 50, 'None', 'Part of a volcano weakened by hot water and melting ice. It’s among the largest slides in Canada’s records.'],
		['Oso', 2014, 'Washington', false, 8, '43', 'Glacial sand and clay, after a very wet month. It ran more than a kilometre across a flat valley.'],
	].map(([name, year, where, isCanadian, size, deaths, note]) => ({ name, year, where, isCanadian, size, deaths, note }));

	const KINDS = [['quakes', 'Earthquakes', QUAKES, 'Magnitude', size => String(size)], ['eruptions', 'Eruptions', ERUPTIONS, 'Explosivity', size => `VEI ${size}`], ['slides', 'Landslides', SLIDES, 'Size', size => `${size} million m³`]].map(([id, name, list, unit, write]) => ({ id, name, list, unit, write }));

	// The five great extinctions: age in millions of years, share of sea genera lost in percent (rough), and the likely cause
	const EXTINCTIONS = [['End of the Ordovician', 445, 'A short, severe ice age, and the sea level drop that came with it', 'Anticosti, Quebec'], ['Late Devonian', 372, 'Seas that lost their oxygen, over several pulses. Volcanoes and new forests are both suspected', 'The reefs under Alberta and Saskatchewan died'], ['End of the Permian', 252, 'The Siberian Traps: heat, acid seas and lost oxygen. The worst of all', 'Recorded in rock in B.C. and the Arctic Islands'], ['End of the Triassic', 201, 'Huge lava flows as the Atlantic began to open', 'The lava is in the cliffs of the Bay of Fundy'], ['End of the Cretaceous', 66, 'An asteroid at Chicxulub, Mexico. The Deccan Traps in India were erupting too', 'A thin clay layer in southern Saskatchewan']].map(([name, at, cause, here]) => ({ name, at, cause, here }));

	return { QUAKES, ERUPTIONS, SLIDES, KINDS, EXTINCTIONS, kind: id => KINDS.find(one => one.id === id) };
})();
