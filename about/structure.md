# Structure Guide

For learning structural geology from the start, practising it, and doing the same sums for real work.

- **Learn:** short lessons, each with something to play with and a question at the end
- **Practice:** a new problem every time, with wrong answers that come from real mistakes
- **Tools:** stereonet, converting a list, core angles, core with no line, planning a hole, two planes, describing a fold, apparent dip, rake, three points, on the ground, laying beds flat, how far a fault slid, beside a big fault, would it slip, Mohr's circle, shear zone, shear sense, could it slide, and the glossary. Notable places covers Saskatchewan, Canada and the world

Live at **[raiwet.ca/guides/structure](https://raiwet.ca/guides/structure/)**.

## Files

| File | What it is |
| --- | --- |
| `docs/structure/index.html` | The page, and the Guide |
| `docs/structure/assets/css/style.css` | This tool's own styles, and the drawings' colours |
| `docs/assets/js/geometry.js` | The maths of planes, lines and core. Shared with the Drill Planning and Targeting Guide |
| `docs/structure/assets/js/forces.js` | Stress, strain, friction, slip, and rock faces: the sums that aren't only about directions |
| `docs/structure/assets/js/places.js` | Places in Saskatchewan, Canada and the world, and what each teaches. `docs/assets/js/cases.js`, shared by the guides, turns them into lessons, problems and a tool |
| `docs/structure/assets/js/facts.js` | What's looked up: fold names, fault rocks, map symbols, Saskatchewan's structures, and the words |
| `docs/structure/assets/js/indicators.js` | Kinematic indicators: how rock flows round a grain and the other sums, then every drawing, as a scene that can be shown close up, in both senses, or in core |
| `docs/structure/assets/js/figures.js` | The drawings: block, stereonet, core, drill hole, folds, faults, shear zones and more |
| `docs/structure/assets/js/lessons.js` | The lessons, in order. To add or change one, start here |
| `docs/structure/assets/js/explorers.js` | What you play with in the lessons |
| `docs/structure/assets/js/practice.js` | The kinds of practice problem |
| `docs/structure/assets/js/app.js` | The tools, and turning the block |

The lessons, practice and tabs work the same way in every guide. That part is shared: `learn.js` and `learn-parts.js`, with their styles, on the main site. The drawings of blocks, nets and core are this guide's own.

## Before relying on it

- **The kinematic indicator drawings are ideal ones.** Real ones are messier. Which count as strongest ("When indicators disagree") is this guide's own ranking, from the studies listed below.
- **Never use it to decide whether a face is safe to stand under,** or whether it's safe to pump something down a well.

## How it's checked

- **Core angles** follow Holcombe's *Oriented core procedures* and Marjoribanks: beta is clockwise, looking down the hole, from the bottom of the core to the down-hole end of the ellipse. They match the worked example in the structr package for R (hole 225/45, alpha 60, beta 320 gives 70/025), Marjoribanks' example (54/094, read off a net by hand, to within a degree), and his rules for beta 0 and 180.
- **Intersections, rakes, poles, fold axes and averages** match mplstereonet, a separate Python library.
- **Apparent dip, thickness and three points** match sums done by hand.
- **The errors to expect in oriented core** (about 12 degrees in HQ and 16 in NQ) are Holcombe's.

- **Foliation in a shear zone** lies where simple shear puts it: strain = 2 / tan(2 × angle). The cleavage rule, the noses of plunging folds and the bends that open are drawn from their geometry, and the tests check that the words agree.

The lessons are standard structural geology, in this tool's own words. When a set of planes counts as a cluster or a fold is this tool's own judgement (`summary` in `geometry.js`).

- **How good an average is** (Fisher's kappa, and the 95% cone) matches mplstereonet.
- **Gamma** is clockwise from the down-hole end of the ellipse's long axis, looking down the hole, as in structr. Holcombe notes that different conventions are in use, and the lesson says so.
- **Core with no orientation** is checked by making up planes, working out their alphas, and getting them back.
- **Stress on a fault, Mohr's circle, slip and thickness** match sums done by hand and textbook angles: faults at about 30 degrees from the push for a friction of 0.6, and locked past about 59.
- **The strength of the crust** is a sketch: Byerlee friction for strike-slip faults with water, and wet quartz from Hirth and others (2001), stretching at 10⁻¹² a second. At 25 °C a km, that puts the change at about 12 km and 300 °C.

- **Kinematic indicators:** delta tails come from slow flow round a rolling grain (the exact answer for a round one in two dimensions). The tests check that it sticks to the grain, becomes plain shear far away, loses no rock, and turns at half the shear rate. Bending foliation, C′ bands, folds, sheath folds, garnet spirals, leaning quartz grains and sliding pieces are worked out from simple shear or their geometry too. Sigma tails, strain shadows, mica fish and gouge are sketched. C-axis patterns are made up to look like the usual ones.
- **Shear sense** (the tool) matches cases worked out by hand, including a hole that meets a plane from below.

## Where the facts come from

Looked up on 2026-12-25, unless it says otherwise.

- **Fold names:** Fleuty (1964), *The description of folds*. Isoclinal is under 10° here, as some people use it; strictly, it's 0.
- **R, R′ and P shears:** about 15°, 75° and 15° from the main fault. P shears are given as 10° in some courses.
- **Quartz flows at about 350 °C and feldspar at about 450 °C, and steep reverse faults lock at about 60°:** Sibson (2020), *Earth, Planets and Space* 72:31. The lesson says 300 to 350 for quartz, since many books use 300.
- **Fault valves:** Sibson, Robert and Poulsen (1988), *Geology* 16.
- **The 412 interpretations:** Bond and others (2007), *GSA Today* 17(11): 21% got the setting. That checking each step helped is from Bond and others (2012), with 184 experts.
- **How far faults slide for their length:** Kim and Sanderson (2005), and Lathrop and others (2022). It varies by ten times or more either way, so 1% is only a rough guide.
- **Phones as compasses:** Allmendinger and others (2017) tested iPhones, and Novakova and Pavlis (2017) tested Android phones.
- **Declination** in the Measuring lesson is from the Maps and GIS Guide's `magnet.js`, for the start of 2027.
- **P2 fault:** Geological Survey of Canada Open File 7462, and its scientific presentation: 045°, dipping 45 to 60° southeast, 13 km long, up to 80 m.
- **Needle Falls Shear Zone:** Stauffer and Lewry (1993), and Fedorowich and others.
- **Santoy:** Wood's thesis, University of Regina. **Seabee:** Saskatchewan Mineral Deposits Index 0382, and a University of Saskatchewan thesis.
- **Flin Flon:** *Economic Geology* 111(4), 2016, two papers.
- **The Regina Low:** Christiansen and Sauer (2002): 125 to 175 m.
- **Bendigo's saddle reefs, joints, boudins and the rest** are standard, from general knowledge.

### Kinematic indicators

Looked up on 2026-12-28, mostly from abstracts, not whole papers.

- **S and C:** Berthé, Choukroune and Jégouzo (1979), *Journal of Structural Geology* 1, on the South Armorican Shear Zone.
- **Bookshelf grains can't be used alone:** Zhang and Fossen (2020), *Journal of Structural Geology*.
- **Boudins slide with the shear or against it, depending on their shape:** Goscombe and Passchier (2003), and Goscombe, Passchier and Hand (2004), from 2,100 boudins. How they, and others, can mislead: Grasemann, Dabrowski and Schöpfer (2018), "Sense and non-sense of shear reloaded".
- **Normal and reverse drag can both form on one fault:** Grasemann, Martel and Passchier (2005).
- **Steps on faults:** Petit (1987) and Doblas (1998). That the smooth way can be wrong goes back to Paterson (1958).
- **Garnets, rolled or not:** both sides, as summed up by Robyr and others (2009) and Aerden and others (2021).
- **C-axes:** Law (2014) for temperatures, and a 2018 EGU note of caution. The Stack of Glencoul is from Law, Casey and Knipe (1986).
- **Grease River and Legs Lake:** Dumond and others (2008), and Mahan and Williams (2005). **Great Slave Lake:** Dyck and others (2021), and a Simon Fraser University thesis for its later dates.
- **From general knowledge, not one source:** the usual angles (C′ at 15 to 35°, fish at 10 to 20°, leaning quartz at 20 to 40°), the c-axis temperature ranges, that sheath folds need a shear strain of about ten, and the advice on cutting core and gouge.

**Look up now and then:** declination (each January), and whether anything new has been published on Santoy.

### Canada and the world

- **Bingham Canyon, 2013:** the [Utah Geological Survey](https://geology.utah.gov/map-pub/survey-notes/bingham-canyon-manefay-landslides/), and Dave Petley's Landslide Blog. **Malpasset, 1959:** [Duffaut and Larouzée, 2018](https://doi.org/10.1144/qjegh2018-186).
- **Offsets:** about 480 km on the Denali Fault (Waldien and others, 2021), and over 400 km on the Tintina Fault (Finley, University of Victoria).
- **From general knowledge, not one source:** the other slip rates, thrust distances, dates and deaths. They're the usual rounded figures.

## What it keeps

Lessons done, scores and what you type are kept on the device (localStorage, `structure-guide`). Lessons done and scores also go to your own Google Sheet, if you connect one. What you type is never sent.

## When changing it

- **Every indicator is drawn with the top going right, and flipped for left** (`SCENES` in `indicators.js`). So write no words inside a scene: they'd come out backwards.
- **In a practice problem, use `sensed`,** which hides the arrows until it's answered.
- **A new indicator needs** a scene, a line in `explorers.js` made with `kin`, a lesson, a problem, and its place in the ranking in "When indicators disagree".
- **It's the pattern for a guide to a branch of geology:** lessons as data in `lessons.js`, things to play with in `explorers.js`, problems made fresh in `practice.js` with a reason for every wrong answer, and the maths by itself, tested against published examples and a separate library.
- **Assume the reader knows nothing.** Michael asked for it to start from scratch.
- **The stress and rock face tools are for understanding only,** and say so. Keep that.
- **The maths of planes is shared** (`docs/assets/js/geometry.js`) with Drill Planning: run both guides' tests.
