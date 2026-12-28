# Well-Site Guide

For anyone learning the well-site geologist's job, practising it, and doing it.

- **Learn:** short lessons, each with a question at the end, and most with something to play with
- **Practice:** a new problem every time, with wrong answers that come from real mistakes
- **Tools:** write up a sample, read shorthand, lag, time to depth, tops, surveys, landing, steering, gas ratios, the mud pressure window, pipe tally, hole size from lag, drilling exponent, normalized gas, dip and thickness, shut-in pressure, cost of waiting, real wells and a glossary

It has 73 lessons in 12 sections, since 2026-12-28 (it had 25). Canada and the world are in it.

Live at **[raiwet.ca/guides/well-site](https://raiwet.ca/guides/well-site/)**.

## Files

| File | What it is |
| --- | --- |
| `docs/well-site/index.html` | The page, and the Guide |
| `docs/well-site/assets/css/style.css` | This guide's own colours |
| `docs/well-site/assets/js/wellsite.js` | The crew, the words, rocks as chips, shorthand, shows, markers and rules. To change a rule, start here |
| `docs/well-site/assets/js/drilling.js` | The sums: lag, depths, surveys, landing, steering, gas and pressure, and the made-up well that the drawings use |
| `docs/well-site/assets/js/sums.js` | The newer sums: hole size, pressure window, drilling exponent, normalized gas, Horner plot, dips, pipe and what a mixed sample looks like |
| `docs/well-site/assets/js/facts.js` | Sets to flip through in the lessons |
| `docs/well-site/assets/js/places.js` | Real wells and accidents. `docs/assets/js/cases.js` does the rest |
| `docs/well-site/assets/js/questions.js` | Questions for the lessons added in December 2026, by lesson |
| `docs/well-site/assets/js/figures.js` | The drawings |
| `docs/well-site/assets/js/practice.js` | The kinds of practice problem |
| `docs/well-site/assets/js/explorers.js` | What you play with in the lessons |
| `docs/well-site/assets/js/lessons.js` | The lessons, in order |
| `docs/well-site/assets/js/app.js` | The tools |

The lessons, practice and tabs work the same way in every guide. That part is shared, on the main site:
`learn.js` and `learn.css`, with `learn-parts.js` and `learn-parts.css`. Rock symbols are in `docs/assets/js/rocks.js`, shared with other guides.

## Before relying on it

- **The pressure tool is for understanding only.** Never use it to run a well: that's the driller's and the engineer's job.
- **The drilling exponent and Eaton's pressure** are rough, were made for roller bits, and trust you to give them shale only. The normal line is fitted to the first half of the list.
- **Shut-in pressure** uses the last points you choose. It checks nothing about the test itself, and doesn't work out permeability.
- **Hole size from lag** leaves out the thick pipe and tools near the bit, so it's a few percent off.
- **Normalized gas** assumes all of the gas came from the rock that was ground up.
- **Pipe stretch** is for plain steel pipe hanging straight.
- **Drawings that are sketches, not data:** the acid test's timing, porosity in the sand grains, mixed trays, the drill stem test charts, the exponent, gas ratios down a zone, and azimuthal gamma.
- **Rig costs** in the lessons and tools are made up. So are the chances.
- **It doesn't replace safety courses,** the company's program, or the directive itself.
- **Anything that isn't listed under its sources** was written from general knowledge, and wasn't checked one by one.

## Where it comes from

- **Describing samples:** the usual order and shorthand, from R.G. Swanson's *Sample Examination Manual* (AAPG, 1981). Companies differ in small ways.
- **Colour of fluorescence by oil gravity:** the usual table from the same manual.
- **Gas ratios:** Pixler (1969), and Haworth, Sellens and Whittaker (1985), with their published limits.
- **Saskatchewan's rules:** Directive PNG013, Well Data Submission Requirements, revision 2.1, June 2026: sample spacing, which wells send cuttings, two sets of vials, 30 days, core, tour and geological reports. The Petroleum Geology Guide has the same rules in `plays.js`: change both.
- **H₂S:** Saskatchewan's workplace limits, 10 ppm over 8 hours and 15 ppm over 15 minutes. 100 ppm is immediately dangerous (NIOSH).
- **Core, tops, logs and reports in Saskatchewan:** the same directive, read on 2026-12-28 in a copy stored in October 2026. The proposed changes couldn't be found again that day, so what's said about them is from an earlier check in December.
- **British Columbia's samples:** section 29 of the Drilling and Production Regulation, and the BC Energy Regulator's Montney guidance.
- **Alberta's samples:** Subsurface Order 5A for the 20 m spacing. The Oil and Gas Conservation Rules (11.010 to 11.040) couldn't be opened, so the guide only says to read the licence. **Manitoba:** only that its regulation has sections on cuttings and core.
- **Drilling exponent:** Jorden and Shirley (1966), corrected for mud weight (Rehm and McClendon, 1971). Tested against drillingformulas.com's published example. Eaton's 1.2 (1975) is from memory.
- **Real wells, looked up 2026-12-28:** Leduc No. 1 (APEGA), Atlantic No. 3 and Lodgepole (AER), Macondo (the National Commission, by way of the Oil & Gas Journal), Lake Peigneur, Kola, Radville and Unity (CIM), Belle Plaine 1888 (AAPG), DEEP's wells (ThinkGeoEnergy, JPT), and how much the Regina lab holds (SaskToday, 2021).
- **From general knowledge, not checked:** the other wells (Norman Wells, Turner Valley, Pembina, Hibernia, Swift Current's helium, Chicxulub, Groningen, Ekofisk, Prudhoe Bay, Parshall, Santa Barbara, Lusi), marker beds by area, potash members, mineral signs, tiredness compared with alcohol, contract terms, Horner's method, and sums for stretch and normalized gas.
- **Surveys:** the minimum curvature method, tested against a curve worked out by hand.
- **Layers under Saskatchewan:** the same ones as the Geology Guide.

The well in the drawings is made up.

## Keeping it current

- **Cuttings in Saskatchewan.** Changes to PNG013 and PNG010 were proposed on December 1, 2026, with comments until January 21, 2027, and new versions expected in February or March 2027. They would need cuttings from fewer wells, and logs from more. When they're out, update `RULES` in `wellsite.js`, and the lessons "Catching a sample" and "The paperwork".
- Sample and core rules in the other provinces (`provinces` in `facts.js`), and the lesson "Final reports and submissions"
- Magnetic north in southern Saskatchewan is "several degrees east". It drifts
- H₂S limits, and how long an H2S Alive ticket lasts (3 years)

## What it keeps

Lessons done, scores and what you type are kept on the device (localStorage, `well-site-guide`). Lessons done and scores also go to your own Google Sheet, if you connect one. What you type is never sent.

## When changing it

- **A comma in a number is for thousands** (`1,450`) in its tools, because depths run that high.
- **Its rules are also in Petroleum Geology's `plays.js`:** change both.
- **Don't rename lesson, problem or tool IDs.** The mud pressure window is still `pressure`.
- **A new lesson's questions** go in `questions.js`, under its ID. `practice.js` makes the problem, and mixes in sums if `SUMS` has some.
- **Problems are listed in the order of the lessons,** by one line in `app.js`.
- **Core lines:** red on the right when it's the right way up. In the drawing, with the top at the left, that puts red along the upper edge.
- **Petroleum Geology teaches traps, source rock and volumes,** Geophysics how logs work, and Small Business rates and taxes. Link to them.
- **Its shorthand is one list,** used by the tool that writes descriptions and the one that reads them.
- **Its drawings use the made-up well in `drilling.js`.**
- **Its pressure tool is for understanding only,** and says so. Safety lessons point to the real courses.
