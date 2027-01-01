# OzAtlas

Geography-driven analysis of Australian social data, plus small everyday tools.

**Live site:** https://ozatlas.github.io · 中文: https://ozatlas.github.io/zh/

## Structure

```
index.html                       Home
analysis/index.html              Analysis list (filter by topic / region)
analysis/<id>/index.html         One analysis — page + its figures in the same folder
tools/index.html                 Tools list
tools/<id>/index.html            One tool — details, screenshots, download (GitHub Releases)
course/index.html                Courses (reads courses/index.html once the sync has written it)
news/                            News: list of days and one page per day, written every day by AI News — do not edit by hand
research/, courses/              Written by the daily AI Workflow sync, with assets/js/aiwf.js — do not add or edit files there
about/index.html                 About, disclaimer, privacy
zh/…                             Chinese version — same paths as English
assets/css/style.css             Theme (dark tech style)
assets/js/content.js             Content registry: every analysis and tool is listed here once
assets/js/render.js              Builds cards, lists, filters and related links from content.js
assets/js/main.js                Menu, lightbox, small effects
404.html · sitemap.xml · robots.txt
```

Plain HTML/CSS/JS — no build step. Open any `index.html` locally to preview.

## Adding content

1. Copy a page template (kept outside this repo, in the project's `templates/` folder) to `analysis/<id>/` and `zh/analysis/<id>/`.
2. Edit the pages and replace the figures.
3. Register it in `assets/js/content.js` — home page, lists and related links update automatically.

Tools work the same way under `tools/`; upload the downloadable file to GitHub Releases and put its link in `content.js`.
