# AP Progress Tracker (independent)

**Live site: https://vishnujampana.github.io/ap-progress-tracker/static/**

Just click the link. Nothing to install.

Contact: business.jampana@gmail.com

## Run it on your own computer (optional, for editing)
You only need this to try changes before publishing them.
1. Download this repository (Code > Download ZIP) and unzip it.
2. Install Python 3.8 or newer.
3. Open a terminal in the unzipped folder.
4. Run `python3 server.py` (on Windows: `python server.py`) and leave that window open.
5. While it is running, open `http://127.0.0.1:8000` in the browser on the same computer.

The `127.0.0.1` address is not a public link: it works only while step 4 is running.
If port 8000 is busy, run `python3 server.py 8080` and use `http://127.0.0.1:8080`.

## News refresh
`.github/workflows/news.yml` runs `tools/fetch_news.py` twice a day and saves headlines to `data/news.json`.
To run it now: Actions tab > Refresh AP news > Run workflow. Headlines are sorted into sectors by keywords in the script. Policies, tourist places and photo credits are edited by hand in `static/now.js`. Photos come from Wikimedia Commons under their own licences.

## Where things are
| File | What it does |
|---|---|
| `server.py` | Back end: serves the site and `/api/summary`, `/api/projects`, `/api/projects/<id>` |
| `data/projects.json` | All figures, projects and sources. Edit this to update the site, then refresh |
| `static/app.js` | Pages, English/Telugu text, filters, map |
| `static/style.css` | Design |
| `static/map.json` | District outlines |

`tools/make_data.py` and `tools/add_projects.py` created the data. Running `make_data.py` again **overwrites** your JSON edits.

## Updating a project
Set `stage` to `announced`, `approved`, `grounded`, `building` or `operating`,
add a timeline entry and a source, and change `lastChecked`.

## Checks still to do
- Open every source link and confirm each figure.
- Have a native speaker review the Telugu.
- District boundaries: LGD data from India Geodata (https://yashveeeeeeer.github.io/india-geodata/downloads/districts/), file LGD_Districts.geojsonl.7z, CC0, accessed 26 Dec 2026.
- Check how the map's state boundary should be shown under Indian map rules.
- `server.py` is for local use only. The public site is hosted on GitHub Pages.
- There is no admin page, login or database yet.
