// What lies under southern and central Saskatchewan, from the top down. Sources are in the README.
//   kind        how its strip is coloured: stratified, till, old-till, between or bedrock
//   carbonate   the average and the spread (one standard deviation), in mL of CO₂ per gram
//   level       in words, where there's no number to give
const Saskatchewan = {
	LAYERS: [
		{ name: 'Surface sand, silt and clay', age: 'As the last ice melted, and since', kind: 'stratified', text: 'Lake beds, outwash, river deposits and dunes. In a glacial lake basin, like Regina\u2019s, this is what you stand on.' },
		{ name: 'Battleford Formation', age: 'Late Wisconsin: the last glaciation', kind: 'till', carbonate: [28, 14], text: 'Till that\u2019s fairly soft, massive and unstained. The surface till over much of the area.' },
		{ name: 'Floral Formation, upper till', age: 'Early Wisconsin', kind: 'till', carbonate: [38, 14], text: 'Hard till with joints, stained yellow-brown and black by iron and manganese. The jump from soft to hard is often how the driller finds it. (The carbonate is for the whole Floral.)' },
		{ name: 'Riddell Member', age: 'Probably the warm spell before the last glaciation', kind: 'between', text: 'Sand and gravel between the two Floral tills, not everywhere. Named for a site near Saskatoon with ice-age animal bones. It can hold water.' },
		{ name: 'Floral Formation, lower till', age: 'Illinoian: the glaciation before', kind: 'till', text: 'More hard till. Without the Riddell between them, it\u2019s hard to split from the upper one.' },
		{ name: 'Warman Formation', age: 'Older than Illinoian', kind: 'old-till', carbonate: [17, 5], text: 'Grey, clayey, sticky till. Low in carbonate, which sets it apart from the Floral above.' },
		{ name: 'Dundurn Formation', age: 'Older than Illinoian', kind: 'old-till', level: 'between the Warman and the Floral, and less lower down', text: 'Grey silty and clayey till, in several layers, with old weathered zones between some of them.' },
		{ name: 'Mennon Formation', age: 'The oldest till here', kind: 'old-till', level: 'low', text: 'Grey clayey silt till that barely fizzes.' },
		{ name: 'Empress Group', age: 'From before the first ice to around when it arrived', kind: 'between', level: 'usually none in the lower part', text: 'Everything sorted that lies between bedrock and the lowest till, mostly in buried valleys. The lower gravel is quartzite and chert, from before any glacier got here. The upper part has granite and limestone in it, so ice was already on its way. Some of the best aquifers in the province.' },
		{ name: 'Bedrock', age: 'Mostly Cretaceous', kind: 'bedrock', text: 'Often shale. Ice rode over it and mixed it in, which is why Prairie tills are so clayey.' },
	],
};
