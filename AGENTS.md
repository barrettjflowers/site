# barrettjflowers.dev — GitHub Pages static site

Personal site and digital garden. Jekyll builds the `docs/` directory and GitHub Pages publishes it to `barrettjflowers.dev` (CNAME). No build tooling runs locally.

## local dev

start local webserver: python3 -m http.server 8000

Note: serving with python http.server does NOT run Jekyll. Only static HTML is served — vault `.md` files render as raw markdown, and extension-less URLs (`/vault/verbose`) won't resolve. Verify Jekyll behavior by pushing to `main`; the GH Pages build runs Jekyll (kramdown, pretty permalinks).

## layout

- `docs/` — GitHub Pages root (published to barrettjflowers.dev)
  - `index.html` — homepage: bio, vault index, D3 graph, 3D glyph render, theme picker, search, Giscus comments
  - `_config.yml` — Jekyll config (title, url, kramdown, pretty permalinks, jekyll-seo-tag + jekyll-sitemap plugins)
  - `_layouts/default.html` — base layout for vault Markdown pages (header, back link, search)
  - `vault/` — digital garden content (see section below)
  - `style/style.css` — global stylesheet; each theme is a block of CSS variables
  - `style/theme.js` — theme list and picker menu, shared by every page
  - `style/giscus-{belafonte,sad-ocean,prasinos}.css` — Giscus comment widget themes
  - `static/` — images (`bg.jpg`, plant photos) and `.obj` 3D models (`desert-lily.obj`, `flower.obj`, `dna.obj`, `teapot.obj`)
  - `static/photos/` — photography carousel images, auto-listed by `vault/photography.html`
  - `feed.json` — manual JSON Feed of "shower thoughts" (sourced from GitHub Discussions #2)
  - `CNAME` — custom domain `barrettjflowers.dev`
- `README.md` — human-readable overview, largely duplicated by this file

## vault

Digital garden content in `docs/vault/`. Two kinds of files:

1. **Markdown pages** (`verbose.md`, `bibliotheque.md`, `filmography.md`, `jw-to-markdown.md`, `firehose.md`) — render through `_layouts/default.html`; need YAML front matter (`title`, `layout: default`, optional `date`). Jekyll's `pretty` permalink means the live URL is extension-less (`/vault/verbose`).
2. **Raw HTML pages** (`botanicum.html`, `photography.html`) — hand-written pages that duplicate the header/search boilerplate instead of using the Jekyll layout. They keep the `.html` extension in URLs.

`photography.html` is the exception that has front matter (`layout: null`, `permalink: /vault/photography.html`) so Jekyll runs its Liquid: it lists every image in `static/photos/` via `site.static_files` into a JSON blob that drives the carousel. Drop an image in that folder and push — no code change needed. Order is by filename; caption is the filename with `-`/`_` as spaces. Locally (no Jekyll) the carousel shows its empty state.

`firehose.md` is an IndieWeb-style firehose: every post newest-first, marked up as `h-feed`/`h-entry`. Liquid lists every page with a front-matter `date` at build time; client JS fetches `feed.json`, appends its items, then re-sorts all entries by `<time datetime>`. Give a new page a `date` and it shows up automatically. Locally (no Jekyll) only the feed items render.

The resume lives on its own site, `https://cv.barrettjflowers.dev`; vault links point there directly, and `vault/resume.html` is only a redirect for old links.

Navigation conventions: vault links use extension-less URLs for `.md` pages and literal `.html` for the raw HTML pages. When adding a vault entry, update: the vault `<section>` in `index.html`, the graph nodes/links, and (since each page duplicates the search script) the hardcoded `vaultLinks` array in `_layouts/default.html` (and in standalone HTML pages and the homepage search).

Caveats: `botanicum.html` uses absolute `/static/...` image paths.

## D3 graph

On `index.html` (~lines 104–225): a D3 v7 force-directed graph visualizing the site's file structure. Data is **hardcoded inline** in two arrays:

- `nodes` — `{ id, type: "file"|"folder", url? }`. Nodes with a `url` navigate on click.
- `links` — `{ source, target }` edges describing the directory tree (`index.html` → folders → files).

Rendered into `#graph-container` inside the `<section class="graph">`. `d3.forceSimulation` with `forceLink` (distance 40), `forceManyBody` (strength −100), and `forceCenter`. Each node is a `<circle>` with a text label, all colored by the theme's `--graph` variable; nodes are draggable (via `d3.drag`, pinned with `fx`/`fy`). Click navigates via `d.url` unless the node was just dragged (`d.dragged` flag). When the site structure changes, update both arrays by hand.

## other notable concepts

- **Themes** — three named themes, with no light/dark mode. The `data-theme` attribute on `<html>` selects a block of CSS variables in `style/style.css`:
  - `belafonte` (default) — `#d4ccb9` bg, `#45363b` text, `#bfb8a7` surface
  - `sad-ocean` — strictly the `~/.config/colors/colors.sh` palette as of 2026-12-24: `#1d262f` bg, `#a1aab5` text, `#27323f` surface. The values are copied, so a later palette change does not reach the site by itself.
  - `prasinos` — green-black with `static/bg.jpg`

  `style/theme.js` holds the theme list, applies `localStorage.theme` (old `light`/`dark` values map to `belafonte`/`prasinos`), and builds the palette-icon menu inside each page's `<div class="theme-picker">`. Load it in `<head>` without `defer`, so the page never flashes the default theme. It fires a `themechange` event on `document` (`detail` = theme id). To add a theme: an entry in `THEMES`, a variable block in `style.css`, a `giscus-<id>.css`, and the graph nodes/links.
- **Search** — header `<input>` with an autocomplete dropdown over vault links; `f` focuses it, arrow keys navigate, Enter follows. Script is duplicated per page (every page, including `index.html`, uses its own hardcoded `vaultLinks` array — keep them in sync; the homepage's also lists pages hidden from the vault section).
- **Giscus comments** — homepage is discussion #1 (`data-term="1"`). The widget loads `giscus-<theme id>.css` from the live site (so a new file only works after a push), and is synced to the page theme via `postMessage` on `themechange`.
- **3D render** — `glyph-camera`/`glyph-scene`/`glyph-mesh` custom elements from `https://esm.sh/glyphcss/elements`; draggable via `glyph-orbit-controls`. The `< >` buttons in the "render" header cycle the `renders` array in `index.html` (`desert-lily`, `flower`, `dna`) by swapping the mesh `src` to `static/<name>.obj`. To add a model, drop the `.obj` in `static/` and add its name to that array.
- **Misc homepage widgets** — 88x31 visitor counter from `88x31.lol`, centered at the bottom of the footer (`.counter` in `style.css`).
- **IndieWeb Webring** — footer `← / →` links to `xn--sr8hvo.ws/previous` and `/next` (neighbors resolved from the Referer). The ring periodically checks the homepage for them and marks the site INACTIVE if missing, so keep them in `index.html`. Sign-in is RelMeAuth: the `rel="me"` GitHub link in the contact section plus the GitHub profile website pointing back here; keep both.
- **Music player** — header player in `index.html` is a hidden YouTube iframe (IFrame API). Tracks live in the `tracks` array (`{ id, title }`, `id` = YouTube video ID); `< >` buttons cycle it and it auto-advances on track end. Avoid auto-generated "Artist - Topic" uploads: they often fail embedded with error 150 (the title shows `can't play (150)` and skips); use a regular channel's upload. To add a song, append to `tracks` and add a credit to the footer `music via YouTube` line. Hidden at ≤1000px; above that its width is capped (`max-width` in `style.css`) and long titles get an ellipsis so it never overlaps the header date.

## deployment / workflow

- **Header date** — `index.html` line ~20 has `Updated {Ddd, D Mon YYYY}` (e.g. `Updated Mon, 9 Nov 2026`). Any change to any page (including `feed.json` posts) must bump it to today's date in the same commit.
- Push to `main` → GitHub Pages builds from `docs/` automatically.
- `_config.yml` excludes `README.MD` and `CNAME` from the output; `include` has `.well-known`.
- No tests or linting configured for this repo; validate by viewing the built site.