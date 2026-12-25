// The facts, with their dates. Nothing here touches the page.
const Facts = (function () {
	// Looked up December 2026. They change every month or two: see the guide's notes
	const NOW = { when: 'December 2026', rate: 2.75, rateDay: 'December 9, 2026', inflation: 2.4, inflationMonth: 'November 2026', target: 2, jobless: 6.4, joblessMonth: 'November 2026', growth: 2.2, growthWhen: 'July to September 2026' };

	const EVENTS = [
		[1776, 'Adam Smith’s Wealth of Nations'], [1817, 'David Ricardo explains trade'], [1867, 'Karl Marx’s Capital'], [1929, 'The stock market crash'], [1935, 'The Bank of Canada opens'], [1936, 'John Maynard Keynes’s General Theory'], [1944, 'Bretton Woods: fixed exchange rates'], [1971, 'The dollar stops being tied to gold'], [1973, 'The first oil shock'], [1981, 'Bank of Canada’s rate tops 20%'], [1989, 'Canada and the US trade freely'], [1991, 'Canada starts to aim for 2% inflation; the GST begins'], [2008, 'The financial crisis'], [2020, 'COVID shuts things down'], [2022, 'Inflation reaches 8% in Canada'],
	].map(([at, name]) => ({ at, name }));

	// Schools of thought: what each says, in the way its own people would, then the usual worry
	const SCHOOLS = {
		classical: ['Classical', 'Smith and Ricardo, from 1776', 'Free people trading for their own good end up helping each other. Leave prices alone, and they’ll sort out who makes what.', 'Markets can also give you monopolies, pollution and slumps.'],
		marx: ['Marxist', 'Marx, from 1867', 'Owners live off what workers make. That sets them against each other, and causes one crisis after another.', 'Countries that did away with private business had shortages, and many were brutal.'],
		keynes: ['Keynesian', 'Keynes, from 1936', 'In a slump, everyone cuts back at once, and that makes it worse. Government should spend when nobody else will.', 'It’s easier to start spending than to stop, and debt can pile up.'],
		money: ['Monetarist', 'Milton Friedman, from the 1950s', 'Inflation comes from too much money. Keep money growing slowly and steadily, and mostly stay out of the way.', 'It’s hard to say what counts as money, or to control it.'],
		austria: ['Austrian', 'Mises and Hayek, from the 1920s', 'Nobody can know enough to plan an economy. Prices carry what millions of people know. Cheap credit leads to bad building, then a bust.', 'It leans on reasoning over data, and can say little about how to end a slump.'],
		behave: ['Behavioural', 'Kahneman, Tversky and Thaler, from the 1970s', 'Real people aren’t calculators. We hate losing, put things off, and follow the crowd, in ways you can predict.', 'Some of its experiments haven’t held up when repeated.'],
	};
	// Four kinds of goods, by whether one person's use takes from another's, and whether you can keep people out
	const GOODS = { private: ['A sandwich', 'Private', true, true, 'Markets do these well.'], club: ['A streaming service', 'Club', false, true, 'Easy to charge for, though one more viewer costs nothing.'], common: ['Fish in the open sea', 'Shared', true, false, 'Everyone takes, and nobody looks after them. They run out unless there are rules.'], public: ['A lighthouse', 'Public', false, false, 'Nobody can be made to pay, so business rarely builds them. Taxes usually do.'] };
	return { NOW, EVENTS, SCHOOLS, GOODS };
})();
