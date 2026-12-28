# Geophysics Guide

For learning geophysics from the start, practising it, and doing the same sums for real work.

- **Learn:** short lessons, each with something to play with and a question at the end
- **Practice:** a new problem every time, with wrong answers that come from real mistakes
- **Tools:** survey selection, gravity reduction, residuals, electrode arrays, EM, radar, radiometrics, uranium probes, seismic, well logs, lag and more. Notable places covers Saskatchewan, Canada and the world

Live at **[raiwet.ca/guides/geophysics](https://raiwet.ca/guides/geophysics/)**.

## Files

| File | What it is |
| --- | --- |
| `docs/geophysics/index.html` | The page, and the Guide |
| `docs/geophysics/assets/css/style.css` | This tool's own styles, and the colours of rocks and log curves |
| `docs/geophysics/assets/js/properties.js` | The reference numbers: rocks, log readings, surveys and targets |
| `docs/geophysics/assets/js/physics.js` | The maths |
| `docs/geophysics/assets/js/sums.js` | The newer maths: corrections, profiles, arrays, EM, radar, refraction, AVO |
| `docs/geophysics/assets/js/places.js` | Places in Saskatchewan, Canada and the world, and what each teaches. `docs/assets/js/cases.js`, shared by the guides, turns them into lessons, problems and a tool |
| `docs/geophysics/assets/js/facts.js` | Arrays, filters, EM systems, logging tools, Saskatchewan's surveys, the checklist and the glossary |
| `docs/geophysics/assets/js/figures.js` | The drawings, with the made-up magnetic map and logs |
| `docs/geophysics/assets/js/lessons.js` | The lessons, in order. To add or change one, start here |
| `docs/geophysics/assets/js/explorers.js` | What you play with in the lessons |
| `docs/geophysics/assets/js/practice.js` | The kinds of practice problem |
| `docs/geophysics/assets/js/app.js` | The tools |

The lessons, practice and tabs work the same way in every guide. That part is shared: `learn.js` and `learn.css`, on the main site.

## Before relying on it

- **The logs and curves in the lessons and problems are made up** from what each rock normally reads. Real ones are rougher, and thin beds never reach their full reading.
- **A response isn't a rock.** Several can give the same one.

## Where the numbers come from

- **Log readings of minerals:** Schlumberger's tables (halite 2.03, sylvite 1.86, anhydrite 2.98), sonic from Crain's Petrophysical Handbook, photoelectric factors from the Kansas Geological Survey, gamma ranges from the AAPG Wiki. Sylvite (500 API) and carnallite (about 200 to 220 API, 1.57, neutron 65) follow Alger and Crider's values, as used by the Saskatchewan Geological Survey (2009). Shale, coal, and the neutron shifts for sandstone (-4) and dolomite (+4) are typical values.
- **Rock properties:** ranges put together from Telford and others, tables from the Colorado School of Mines (by way of UBC), and USGS SIR 2010-5070-C. They're wide on purpose.
- **The magnetic field over Saskatchewan** (73.8 degrees and 55,800 nT at Regina, 79.0 and 57,700 at the Athabasca Basin): IGRF for 2027-01-01, worked out with ppigrf.
- **Normal gravity:** Somigliana's formula on GRS80. The free-air (0.3086) and slab (0.04193) factors are the usual ones; Hinze and others (2005) set the North American standard.
- **Median depths and geometric factors of arrays** are worked out in `sums.js`. They match the published table (Edwards 1977, in Loke's tutorial): 0.519 for Wenner, 0.416 to 1.730 for dipole-dipole.
- **Structural indexes:** Reid and others (1990), Reid and Thurston (2014).
- **Detail lost between lines:** from the decay of the magnetic power spectrum with height, after Reid (1980).
- **Conductance from a time constant:** S = 10τ / (μ₀L), for a thin plate (Nabighian and Macnae, 1991).
- **Radar permittivities:** US EPA and University of Alberta course notes. How far radar reaches is a rough range.
- **Radiometric energies, corrections and height decay:** IAEA-TECDOC-1363 (2003). Heat: Rybach. API from K, U and Th: the usual 16, 8 and 4.
- **AVO:** Shuey (1985), Rutherford and Williams (1989), Castagna and Swan (1997). **Shale volume:** Larionov. **Water resistivity and temperature:** Arps.
- **Seismic in hard rock:** Halfmile Lake (Malehmir and Bellefleur, 2009) and Flin Flon (White and others, 2012). **Potash:** Prugger and others (2004), CSEG Recorder.
- **EM's part in finding about 80% of the Athabasca's deposits:** Powell and others (2007). **AMT at McArthur River:** Tuncer and others (2006).
- **From general knowledge, not one source:** the reach of each EM system, conductances and chargeabilities of rock types, IP per percent of sulphide, drone and aircraft heights, and which surveys are usual where.
- **Half-width rules:** 1.305 for a sphere's gravity, 1 for a horizontal cylinder's, 2 for a vertical dipole's field. They come from the formulas, and the tests check them.
- **Ordinary rock's K, U and Th:** upper continental crust, Rudnick and Gao (2003).
- **Water saturation:** Archie, with a = 1 and m = n = 2. **Gas:** the root of the mean square of density and neutron porosity.
- **What resistivity a wet rock reads in the drawings:** Archie, with water at 0.05 ohm-metres.

Which survey suits which target, how deep each sees, how much the chargeability of each rock is, how the EM curves fade, and how a rock is named from its logs (`guessRock` in `app.js`) are this tool's own simplifications.

### Canada and the world

- **Kidd Creek:** The Northern Miner and the Canadian Mining Hall of Fame. **Lalor:** Hudbay's [case study](https://www.dmec.ca/s/43Case-Studies-Lalor.pdf), and a CGG paper for its depth. **Olympic Dam:** [Esdale and others](https://publish.csiro.au/EX/ASEGSpec12_13). Its cover is given as 260 to 350 m.
- **Chicxulub:** Glen Penfield's own account in the AAPG Explorer, and Hildebrand and others (1991). **Lithoprobe:** [Clowes, 2015](https://releve.erudit.org/fr/revues/geocan/2015-v42-n1-geocan01772/1029226ar), and GSA Today, 2011.
- **From general knowledge, not one source:** the rest.

## What it keeps

Lessons done, scores and what you type are kept on the device (localStorage, `geophysics-guide`). Lessons done and scores also go to your own Google Sheet, if you connect one. What you type is never sent.

## When changing it

- **Its drawn well logs come from the same numbers its log tool uses** (`properties.js`): change the numbers, not the drawings.
- **It links to the Deposit Guide by ID** (`?deposit=`).
