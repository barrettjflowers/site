# barrettjflowers.dev

Personal site and digital garden, served via GitHub Pages with Jekyll.

## structure

```
site/
├── docs/                          # GitHub Pages root (published to barrettjflowers.dev)
│   ├── _config.yml                # Jekyll config — title, plugins, permalink settings
│   ├── _layouts/
│   │   └── default.html           # Base Jekyll layout — boilerplate, back link, stylesheet
│   ├── vault/                     # Digital garden content (Markdown posts with YAML front matter)
│   │   ├── bibliotheque.md        #    book recommendations
│   │   ├── botanicum.html         #    plant collection — draggable species cards
│   │   ├── filmography.md         #    film/video recommendations
│   │   ├── jw-to-markdown.md      #    jw library to markdown
│   │   ├── resume.html            #    Redirect to cv.barrettjflowers.dev
│   │   └── verbose.md             #    personal info, favorites, socials, projects
│   ├── static/                    # Static assets
│   │   ├── bg.jpg                 #    prasinos theme background
│   │   ├── hesperocyparis-macrocarpa.jpg   # Monterey cypress photo (botanicum)
│   │   └── sequoioideae.jpg       #     Coastal redwood photo (botanicum)
│   ├── style/
│   │   ├── giscus-belafonte.css   #    Giscus comment widget — belafonte theme
│   │   ├── giscus-prasinos.css    #    Giscus comment widget — prasinos theme
│   │   ├── giscus-sad-ocean.css   #    Giscus comment widget — sad ocean theme
│   │   ├── style.css              #    Global stylesheet — theme colors as CSS variables
│   │   └── theme.js               #    Theme list and picker menu
│   ├── CNAME                      # Custom domain — barrettjflowers.dev
│   └── index.html                 # Homepage — bio, graph viz, search, theme picker, comments
└── README.md                      # This file
```

## features

- **Themes** — belafonte (default, warm paper), sad ocean (slate blue), and prasinos (forest green); chosen from the palette icon in the header, persisted in localStorage
- **Graph** — D3.js force-directed graph visualizing site file structure (clickable nodes)
- **Search** — autocomplete dropdown over vault links; `f` to focus
- **Comments** — Giscus widget (GitHub Discussions) on the homepage

## deployment

Push to `main` — GitHub Pages builds and deploys from `docs/` automatically.

## plugins

- `jekyll-seo-tag`
- `jekyll-sitemap`

