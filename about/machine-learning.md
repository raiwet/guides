# Machine Learning Guide

For learning how the main machine learning algorithms work, one at a time, by watching each of them learn. It starts from nothing, and most of its examples are from geology.

- **Learn:** short lessons, each with a question at the end, and most with something to play with
- **Practice:** a new problem every time, with wrong answers that come from real mistakes
- **Tools:** compare any two algorithms, teach one on a pasted table, look up every algorithm, choose one, a tree's split, a network's size, clustering, principal components, a confusion matrix, regression metrics, a checklist for any model, real examples and the glossary

Live at **[raiwet.ca/guides/machine-learning](https://raiwet.ca/guides/machine-learning/)**.

It was split off from the Mineral Prospectivity Mapping Guide on 2026-12-28, because Michael wanted two guides, both with the different kinds of algorithm in them. This one is about how the algorithms work, and what else they do in geology. That one is about maps, and how each algorithm does on one. They share their models.

## Files

| File | What it is |
| --- | --- |
| `docs/machine-learning/index.html` | The page, and the Guide |
| `docs/machine-learning/assets/css/style.css` | This guide's own colours |
| `docs/machine-learning/assets/js/samples.js` | The made-up data that the lessons learn from |
| `docs/machine-learning/assets/js/facts.js` | Every algorithm, sets of facts to flip through, the checklist and the glossary. To add an algorithm to look up, start here |
| `docs/machine-learning/assets/js/places.js` | Real work, in Saskatchewan, Canada and the world |
| `docs/machine-learning/assets/js/figures.js` | The drawings |
| `docs/machine-learning/assets/js/practice.js` | The kinds of practice problem |
| `docs/machine-learning/assets/js/explorers.js` | What you play with in the lessons |
| `docs/machine-learning/assets/js/lessons.js` | The lessons, in order |
| `docs/machine-learning/assets/js/app.js` | The tools |
| `tests/make-machine-learning.py` | Makes scikit-learn's and SciPy's answers, for the tests |

Shared with the Mineral Prospectivity Mapping Guide, in `docs/assets/`:

| File | What it is |
| --- | --- |
| `js/models.js` | Logistic regression, neighbours, trees, forests, boosting, support vector machines, a neural network, k-means, principal components, and how a model's tested |
| `js/algorithms.js` | Linear, ridge and lasso regression, Gaussian processes, naive Bayes, discriminant analysis, AdaBoost, extra-random trees, DBSCAN, hierarchical clustering, Gaussian mixtures, isolation forests, self-organizing maps, and small sums |
| `js/learning.js`, `css/learning.css` | Drawings of trees, networks, filters and the four counts, and the shading |
| `js/table.js` | Reading a pasted table |

**Change the samples, not the drawings.** The numbers in the lessons are worked out as you watch. Some sentences describe what the samples show (that straight-line models are lost on a ring, that random metres test better than whole wells, that DBSCAN follows the two curves). A test checks those. If it fails after a change to `samples.js`, fix the words.

## Before relying on it

- **The trainer is for learning, and for a first look.** Its settings can't be changed, and it takes up to 1,000 rows, 20 columns and 8 kinds. For real work, use software made for it, such as scikit-learn, and have someone check the result.
- **The samples are made up.** With two columns and a few hundred points, how the algorithms rank says little about real data.
- **Some of it's explained, and not run:** convolutional and recurrent networks, transformers, autoencoders, t-SNE, UMAP and stacking. The scores behind the lesson on attention are made up, and it says so.
- **What it leans on, in the trainer,** is measured on the rows it learned from, so it can flatter a column that was memorized.
- **For more than two kinds,** most algorithms here are taught once for each kind against the rest. scikit-learn does some of them differently, so its answers will differ a little.
- **The algorithm chooser, and advice such as "10 examples for each weight",** are rules of thumb, and not from one source.
- **The network with one hidden layer is a small, plain one.** It hasn't been compared with other software, only tested on patterns it should be able to learn. The same goes for the forest, extra-random trees, isolation forest and self-organizing map, whose random draws can't match another program's.
- **No one else has gone over it yet.** Claude put it together in December 2026.

### To check

- **Who made each algorithm, and when** (the table in `facts.js`) is general knowledge, not looked up.
- **That boosted trees won the 2020 well-log contest,** and the size of the gain from tuning or fixing labels, are general knowledge too.
- **TabPFN** changes quickly: newer versions, more rows, and its licence.

## Where it comes from

Looked up 2026-12-28, except where it says otherwise.

- **The algorithms:** standard textbook forms. Checked against scikit-learn 1.9.1 and SciPy on public data sets: linear, ridge and lasso regression, Gaussian processes, boosting for numbers, naive Bayes, discriminant analysis, logistic regression for several kinds, AdaBoost, support vector machines with three kernels, DBSCAN, hierarchical clustering, Gaussian mixtures, and the scores.
- **TabPFN:** Hollmann and others, 2025, *Accurate predictions on small data with a tabular foundation model*, [Nature 637, 319](https://www.nature.com/articles/s41586-024-08328-6): up to 10,000 rows, and better than boosted trees tuned for four hours, by its makers' tests.
- **North Sea wells:** [FORCE, 2020](https://www.sodir.no/en/force/Previous-events/2020/results-of-the-FORCE-2020-lithology-competition): 329 teams signed up and 148 took part, and the top five to seven were nearly the same. GEO ExPro tells of the label that turned out to be wrong.
- **Kansas wells:** the Society of Exploration Geophysicists' [2016 contest](https://github.com/seg/2016-ml-contest): the best F1 was 0.6388.
- **Earthquakes:** Zhu and Beroza, 2018 (PhaseNet). Ross and others, 2019: 1.81 million earthquakes, ten times as many, by matching patterns.
- **179 classifiers on 121 data sets:** Fernández-Delgado and others, 2014, Journal of Machine Learning Research 15. From general knowledge.
- **Testing by area:** Ploton and others, 2020, Nature Communications 11, 4540.
- **Saskatchewan's and Canada's examples:** as in `about/prospectivity.md`.

## Keeping it current

- **scikit-learn:** 1.10 was due in December 2026. The code in the lesson `python` uses parts that have been steady for years.
- **Tables:** whether models like TabPFN have become the usual first choice.
- **Language models:** what they're good and bad at (the lesson `language`).

## What it keeps

Lessons done, scores and what you type are kept on the device (localStorage, `machine-learning-guide`). Lessons done and scores also go to your own Google Sheet, if you connect one. What you type is never sent.

## When changing it

- **It and Mineral Prospectivity Mapping are two guides because Michael asked for that,** with the different algorithms in both.
- **The two share their models** in `docs/assets/js/`: `models.js`, `algorithms.js`, `learning.js` (with `learning.css`) and `table.js`. Change them once, and run both guides' tests.
- **Change the made-up samples (`samples.js`), not the drawings.** The numbers in the lessons are worked out live.
