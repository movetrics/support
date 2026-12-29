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

The how-to for AI assistants (`start/ask-ai.mdx`) shows one assistant at a time: its headings are listed in `src/components/Assistants.astro`, and the home page links to them from `src/components/AskAI.astro`. Rename a heading there and change both, in every language.

When you rename a heading, its `#anchor` changes; `npm run check` finds links that still point to the old one.

Images go in `public/img/` and are linked as `/img/name.webp`. Renaming or moving an article: add a line to `public/_redirects` so old links keep working.

## Languages

English is the source. German (`src/content/docs/de/`, rules in `TRANSLATION.md`) and Spanish (`src/content/docs/es/`, rules, terms and page
titles in `TRANSLATION.es.md`) have one file per English file, at the same path. Every English change goes into both. A page without a translated
file shows the English one. A new language also needs: `astro.config.mjs`, the texts in `src/components/`, `LANGS` and the stop words in
`connector/search.mjs`, `scripts/ai-export.mjs`, `public/_headers` and the texts in `scripts/diagrams/`.

## Build and check

```sh
npm ci
npm run build     # builds dist/ and the search index
npm run check     # fails on any broken internal link, image or #anchor, and on a wrong FDT update list
npm test          # after a build: tests the AI connector, including 177 customer questions, and the tool for the FDT updates
npm run dev       # local preview at http://localhost:4321
```

## The AI connector (https://support.movetrics.com/mcp)

People connect it to Claude, ChatGPT or another assistant, which then answers from these articles. It is read-only, needs no sign-in, and stores nothing.

| File | What it does |
|---|---|
| `functions/mcp.js` | The server: instructions for the assistant, the five tools (`troubleshoot`, `search`, `fetch`, `list_articles`, `get_support_contact`), the protocol |
| `connector/engineer.mjs` | How the assistant works a fault: think in causes, what is safe to suggest, what never. The `troubleshoot` tool returns it with the article `troubleshooting/how-the-system-works` |
| `connector/search.mjs` | The search; the build writes its index to `/ai/search.json` |
| `connector/keywords.json` | For each article, words customers use that the article does not ("warranty", "crash", "Handy"). **A new article needs a line here** |
| `connector/questions.json` | Customer questions and the articles that answer them; `npm test` asks them all |
| `connector/facts.mjs` | Phone, email, opening hours; the tests compare them with the contact article |

The assistant never guesses facts about Movetrics, but it does reason about causes. What it knows about the system for that is the article `troubleshooting/how-the-system-works`: when we learn a new non-obvious cause or a better test, add it there (EN, DE and ES).

When a customer's question finds the wrong article: add it to `questions.json`, add their words to `keywords.json`, then build and test. Every question in the FAQ and every row of "Find your problem" already counts for the article it links to.

## Updates for the FDT (`public/fdt/1/`)

The Movetrics app reads its signed update lists and packages from this folder. Nothing in it is written by hand: `fdt/release.mjs` makes, signs and checks it, and a wrong list stops the build. This repository is public, so **a pushed branch with a package has published it**. All steps: [`fdt/README.md`](fdt/README.md).

## Rules for content

Read `CLAUDE.md`. In short: not a medical device (measure, calculate, show; never diagnose or interpret); nothing that contradicts movetrics.com/terms or /guarantee; no competitor names; facts only from confirmed sources; write "multiple" plates; nothing that dates the page.
