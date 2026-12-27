# AP Progress Tracker (independent)

## Run it on your computer
1. Install Python 3.8 or newer.
2. Open a terminal in this folder.
3. Run `python server.py` (on Mac: `python3 server.py`).
4. Open http://127.0.0.1:8000

Another port: `python server.py 8080`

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

## Before you publish it online
- Open every source link and confirm each figure.
- Have a native speaker review the Telugu.
- District boundaries: LGD data from India Geodata (https://yashveeeeeeer.github.io/india-geodata/downloads/districts/), file LGD_Districts.geojsonl.7z, CC0, accessed 26 Dec 2026.
- Check how the map's state boundary should be shown under Indian map rules.
- `server.py` is for local use. Use proper hosting for the public site.
- There is no admin page, login or database yet.
