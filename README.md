# Guides

Guides for learning things from scratch. Each has short lessons, practice, and tools to use after.

Live at **[raiwet.ca/guides](https://raiwet.ca/guides/)**, served by GitHub Pages from `docs/`.

| Guide | About it |
| --- | --- |
| [Biology Guide](https://raiwet.ca/guides/biology/) | [about/biology.md](about/biology.md) |
| [Canada Guide](https://raiwet.ca/guides/canada/) | [about/canada.md](about/canada.md) |
| [Chemistry Guide](https://raiwet.ca/guides/chemistry/) | [about/chemistry.md](about/chemistry.md) |
| [Commodity Guide](https://raiwet.ca/guides/commodity/) | [about/commodity.md](about/commodity.md) |
| [Computer Science Guide](https://raiwet.ca/guides/computer-science/) | [about/computer-science.md](about/computer-science.md) |
| [Deposit Guide](https://raiwet.ca/guides/deposit/) | [about/deposit.md](about/deposit.md) |
| [Geochemistry Guide](https://raiwet.ca/guides/geochemistry/) | [about/geochemistry.md](about/geochemistry.md) |
| [Geology Guide](https://raiwet.ca/guides/geology/) | [about/geology.md](about/geology.md) |
| [Geomorphology Guide](https://raiwet.ca/guides/geomorphology/) | [about/geomorphology.md](about/geomorphology.md) |
| [Geophysics Guide](https://raiwet.ca/guides/geophysics/) | [about/geophysics.md](about/geophysics.md) |
| [Glacial Guide](https://raiwet.ca/guides/glacial/) | [about/glacial.md](about/glacial.md) |
| [History Guide](https://raiwet.ca/guides/history/) | [about/history.md](about/history.md) |
| [Logic Guide](https://raiwet.ca/guides/logic/) | [about/logic.md](about/logic.md) |
| [Math Guide](https://raiwet.ca/guides/math/) | [about/math.md](about/math.md) |
| [Mineralogy Guide](https://raiwet.ca/guides/mineralogy/) | [about/mineralogy.md](about/mineralogy.md) |
| [Philosophy Guide](https://raiwet.ca/guides/philosophy/) | [about/philosophy.md](about/philosophy.md) |
| [Physics Guide](https://raiwet.ca/guides/physics/) | [about/physics.md](about/physics.md) |
| [Political Science Guide](https://raiwet.ca/guides/political-science/) | [about/political-science.md](about/political-science.md) |
| [Structure Guide](https://raiwet.ca/guides/structure/) | [about/structure.md](about/structure.md) |

## Files

| Folder or file | What it is |
| --- | --- |
| `docs/index.html` | The list of guides |
| `docs/assets/js/guides.js` | What's on that list. Add a new guide here |
| `docs/<guide>/` | One guide: its page, styles, scripts and icons. The folder's name is its address |
| `about/<guide>.md` | What each of its files is for, and where its facts and numbers come from |
| `tests/<guide>.spec.mjs` | Its tests |
| `tests/front.spec.mjs` | Tests for the list, and for links between guides |

Each guide works offline and can be installed by itself.

## Adding a guide

1. Copy the folder of the guide most like it, and change its name, address, colours and icons.
2. Add its line to `docs/assets/js/guides.js`, its notes to `about/`, and its tests to `tests/`.
3. Run the tests. `front.spec.mjs` says if any of those is missing.

## What's saved

Lessons done, scores and what's typed in are kept on the device, and never sent. Each guide saves under its own name, like `geology-guide` or `cs-guide`. **Don't rename those**, or everyone's progress is lost. They're from when each guide had a repo of its own.

## Tests

They run on GitHub after every push. To run them on your own computer (needs Node):

```
cd tests
git clone https://github.com/raiwet/raiwet.github.io .site
npm ci
npx playwright install chromium
npx playwright test
```

For just one guide, add `--project=geology`.

## Shared files

The guides also load files shared by all the tools from the main site (raiwet.github.io), by dated release: **2026-12-23**. The lessons, practice and tabs are `learn.js` and `learn.css`. Drawings, problems and tool parts are `learn-parts.js` and `learn-parts.css`.

To move a guide to a newer release, change `2026-12-23` in its `index.html` and `sw.js`, and check it still looks and works right. Details are in the main site's `docs/projects/assets/README.md`.
