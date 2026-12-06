# gtavlite.github.io

Static Notes: a small set of short pages about everyday things (houseplants, sourdough, green tea, short walks, paper notebooks and a tidy desk), written in plain HTML, CSS and JavaScript.

## Files

| Path | What it is |
|---|---|
| `index.html` | Home page with the latest notes |
| `notes/index.html` | All notes, with a topic filter and a search box |
| `notes/*.html` | One page per note |
| `about.html` | What the project is and how it is put together |
| `css/style.css` | Layout, components, light and dark colours, print styles |
| `js/main.js` | Theme switch, note filter and search, reading time, footer date |

## Viewing

There is no build step. Open `index.html` in a browser, or serve the folder with any static file server:

```bash
python3 -m http.server 8000
```

## Adding a note

1. Copy one of the files in `notes/` and rename it.
2. Change the title, tag, date and paragraphs.
3. Add a card for it to `notes/index.html` (and to the home page if it should appear under "Latest").

## Theme

Colours are CSS variables at the top of `css/style.css`. The dark theme reuses the same names under `:root.dark`. The script remembers the last choice in `localStorage` and otherwise follows the system setting.

Deployment is handled by `.github/workflows/pages.yml`.
