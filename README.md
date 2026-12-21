# Movetrics Support

The help site at **https://support.movetrics.com** for people who use Movetrics force plates: coaches, physiotherapists, clinicians, researchers and gym owners.

Astro + Starlight, the same stack and identity as developers.movetrics.com. Cloudflare Pages (project `movetrics-support`, Movetrics account) builds every push to `main` and publishes it within about a minute; every other branch gets a preview URL.

## Add or change an article

One article = one Markdown file in `src/content/docs/<section>/<slug>.md`. The URL is `/<section>/<slug>/`, and the sidebar builds itself from the folders.

```markdown
---
title: "Short title in sentence case"
description: "One sentence: what the reader gets from this page. Shown in search results."
sidebar:
  order: 5        # position inside its section
---

Text in plain English. Link other articles with absolute paths: [Zero the plates](/hardware/zero-the-plates/).
```

| Folder | Sidebar section |
|---|---|
| `start/` | Start here (setup, which app, safety, glossary, FAQ) |
| `hardware/` | Force plates and FDT |
| `apps/`, `apps/studio/` | Apps and Cloud; Movetrics Studio |
| `measure/` | Measurements |
| `results/` | Results, reports and data |
| `troubleshooting/` | Troubleshooting (`start-here.md` is the index table: add new problems there too) |
| `service/` | Guarantee, TRU Check and service |
| `buying/` | Orders, licences and plans |
| `contact/` | Contact |

A subfolder becomes a group in the sidebar, named after the folder; give it a proper name in `src/routeData.ts` (for example `studio` shows as "Movetrics Studio").

Every build also writes copies for AI assistants (`llms.txt`, one `.md` per article, the MCP index), made by `scripts/ai-export.mjs` from the same files, so write for both readers: full sentences, the product named where it matters, and descriptive link texts and image alt texts.

When you rename a heading, its `#anchor` changes; `npm run check` finds links that still point to the old one.

Images go in `public/img/` and are linked as `/img/name.webp`. Renaming or moving an article: add a line to `public/_redirects` so old links keep working.

## Build and check

```sh
npm ci
npm run build     # builds dist/ and the search index
npm run check     # fails on any broken internal link, image or #anchor
npm run dev       # local preview at http://localhost:4321
```

## Rules for content

Read `CLAUDE.md`. In short: not a medical device (measure, calculate, show; never diagnose or interpret); nothing that contradicts movetrics.com/terms or /guarantee; no competitor names; facts only from confirmed sources; write "multiple" plates; nothing that dates the page.
