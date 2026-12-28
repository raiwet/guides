# Mineral Prospectivity Mapping and Machine Learning Guide

For geologists who want to map where a deposit is most likely, or to judge a map that someone else made, and to see what else machine learning can do for them. It starts from nothing.

- **Learn:** short lessons, each with a question at the end, and most with something to play with
- **Practice:** a new problem every time, with wrong answers that come from real mistakes
- **Tools:** choose a method, teach a model on a pasted table, curves from scores, hits and false alarms, the best cut-off for a clue, an independence test, fuzzy overlay, turning a score into a chance, grouping samples, principal components, Saskatchewan's ratings, a checklist for any map, free data, notable places and the glossary

Live at **[raiwet.ca/guides/prospectivity](https://raiwet.ca/guides/prospectivity/)**.

Choosing the clues, and scoring one by hand, are in the Mineral Systems Guide. Getting layers onto a map is in the Maps and GIS Guide, and the basics are in the Statistics Guide. It links to those rather than repeating them.

## Files

| File | What it is |
| --- | --- |
| `docs/prospectivity/index.html` | The page, and the Guide |
| `docs/prospectivity/assets/css/style.css` | This guide's own colours |
| `docs/prospectivity/assets/js/models.js` | The models (logistic regression, trees, forests, boosting, support vector machines, networks, neighbours), fuzzy logic, weights of evidence, how a map's tested, Shapley values, k-means and principal components |
| `docs/prospectivity/assets/js/belt.js` | The made-up belt that every lesson learns from |
| `docs/prospectivity/assets/js/facts.js` | Saskatchewan's ratings, the methods, free data, the checklist and the glossary |
| `docs/prospectivity/assets/js/places.js` | Real work, in Saskatchewan, Canada and the world |
| `docs/prospectivity/assets/js/figures.js` | The drawings |
| `docs/prospectivity/assets/js/practice.js` | The kinds of practice problem |
| `docs/prospectivity/assets/js/explorers.js` | What you play with in the lessons |
| `docs/prospectivity/assets/js/lessons.js` | The lessons, in order |
| `docs/prospectivity/assets/js/app.js` | The tools |
| `tests/make-prospectivity.py` | Makes scikit-learn's and SciPy's answers, for the tests |

**Change the belt, not the drawings.** The maps, curves and numbers in the lessons are worked out from it as you watch. A few sentences in `lessons.js` describe what it shows (for instance, that a forest and logistic regression come out nearly the same, and that a model that only knows where things are does worse than a coin toss on new deposits). A test checks those. If it fails after a change to `belt.js`, fix the words.

## Before relying on it

- **The trainer is for learning, and for a first look.** For real work, use software made for it, and have someone check the result. It takes up to 1,000 rows and 20 layers, with settings that can't be changed.
- **The belt's made up, and kinder than most ground.** Its clues really do point to its deposits, its data has no holes, and its faults are in the right place. Scores on real ground are usually lower.
- **How the models rank on the belt says little about other ground.** It's one belt, with 26 deposits to learn from. The differences between models are mostly within luck.
- **The method chooser's numbers are rules of thumb** ("about 10 deposits for each layer", "a few dozen for a forest"), and not from one source.
- **"Score to chance" is rough.** It assumes that the model's scores are honest for the mix it was taught with, which forests and boosted trees often aren't.
- **Real results are as their authors gave them,** mostly from abstracts and summaries, and not whole papers. The way each was tested differs, so don't compare their AUCs.
- **It never says that ground is barren,** or worth buying.
- **No one else has gone over it yet.** Claude put it together in December 2026.

### To check

- **The names of Saskatchewan's ratings.** The source gives 1 as low, 4 as high, 5 as very high, 6 as extremely high, U-2 as moderate and U-3 as moderate to high. That 2 is "moderate" and 3 is "moderate to high" is worked out from those. How the scores add up to a rating isn't in the source.
- **The Reindeer zone study** (Mahmoodi and others, 2021) is as described in Raiwet (2025). The paper itself wasn't found, so how it was tested, and how much ground it flagged, aren't known.
- **PROSPECTOR and Mount Tolman, and Red Lake's 2000 contest,** are partly general knowledge.

## Where it comes from

Looked up 2026-12-28.

- **Saskatchewan's ratings, and most provinces' work:** Hickin and Brideau (editors), 2025, *Pan-Canadian workshop on mineral potential modelling*, [BC Geological Survey GeoFile 2025-24](https://cmscontent.nrs.gov.bc.ca/geoscience/PublicationCatalogue/GeoFile/BCGS_GF2025-24.pdf). Saskatchewan's is by Raiwet, after MacLaren (1990) and Rogers and Hart (1995). The copper study is by Zhang, Lawley and Parsa, the lithium one by Parsa and others, and Yukon's by Brubacher, Sack and Dettmer.
- **Meguma gold:** Bonham-Carter, Agterberg and Wright, 1988, *Integration of geological datasets for gold exploration in Nova Scotia*, Photogrammetric Engineering and Remote Sensing 54. Its weights for fold crests are 0.55 on them and −0.77 off them.
- **Nickel:** Lawley and others, 2022, *Mapping Canada's green economic pathways for battery minerals*, Earth Science, Systems and Society 2: an AUC of 0.972, and over 90% of test deposits in 11% of the ground.
- **Zinc and lead:** Lawley and others, 2022, Ore Geology Reviews 141: AUCs of 0.983 and 0.991, and over 94% less ground.
- **Rare earths in carbonatites:** Natural Resources Research, 2024, doi 10.1007/s11053-024-10369-7.
- **Athabasca:** Bruce and others, 2020, Minerals 10, 738 (contrasts from its table), and Serdoun and others, 2025, Geophysical Prospecting 73, 355.
- **Rare earths in the southern basin:** a University of Regina thesis on non-traditional sources of critical minerals, from its abstract.
- **Manitoba's lake sediments:** Report of Activities 2025, GS2025-22.
- **Testing by area:** Ploton and others, 2020, Nature Communications 11, 4540: 0.53 against 0.14.
- **Naming rock from logs:** the Society of Exploration Geophysicists' [2016 contest](https://github.com/seg/2016-ml-contest): the best F1 was 0.6388.
- **Contests:** Integra Gold's in Mining Weekly, The Northern Miner and Mining Technology, 2016. OZ Minerals' in MiningNews.net, 2019. Red Lake's in the Calgary Herald, 2017.
- **Mingomba:** PorterGeo's database (206 million tonnes at 3.69% before 2019, and 41 more by 2020), The Northern Miner, 2024 ("not discovered by the company"), and Engineering News, 2026.
- **PROSPECTOR:** SRI International's own page, and Hart, Duda and Einaudi, 1978.
- **The models:** standard textbook forms, checked against scikit-learn 1.9.1 and SciPy on two public data sets.
- **The rest** (which layers stand in for what, good practice with labels, blanks and leaks) is common practice, and not from one source.

## Keeping it current

- **New maps:** the Geological Survey's, each year, on GEOSCAN. Yukon's were due in 2026, Nova Scotia's in early 2027, and Manitoba plans one for the whole province.
- **Saskatchewan:** whether the Geoscience Data Management Project is running, and bulk downloads work (the lesson `saskmaps` says it's being worked on).
- **Mingomba, and others like it:** whether anyone's published how their targets did.

## What it keeps

Lessons done, scores and what you type are kept on the device (localStorage, `prospectivity-guide`). Lessons done and scores also go to your own Google Sheet, if you connect one. What you type is never sent.
