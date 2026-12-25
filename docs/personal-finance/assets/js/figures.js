// The drawings. Each takes what's drawn and gives back SVG. graph, bars, flow and so on are in learn-parts.js, and owners and
// steps are in the money guides' shared dollars.js. Nothing here touches the page.
const Figures = { ...Draw.figures, owners: Dollars.owners, steps: Dollars.steps };
