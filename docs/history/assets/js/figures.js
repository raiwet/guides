// Draws the pictures in the lessons, problems and tools, as SVG. Colours come from the page. graph, bars, flow, cells and the rest
// are shared, from learn-parts.js. timeline and spans, with years written BCE and CE, are in the guides' shared years.js
const Figures = { ...Draw.figures, ...Years.figures };
