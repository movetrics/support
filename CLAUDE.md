# CLAUDE.md: Movetrics support site

Help site for Movetrics users at support.movetrics.com. Readers are coaches, physiotherapists, clinicians, researchers and gym owners, not developers
(developers go to developers.movetrics.com, built from movetrics/sdk). Owner: Marius Schober. Team: Saad Jabir and Marius Schober only.

## How it is built and published

- Astro 7 + Starlight 0.42, identity copied from movetrics/sdk `site/` (Movetrics Vector: navy/citron/petrol, Manrope + IBM Plex). Keep the two sites' CSS in step.
- Cloudflare Pages project `movetrics-support` (Movetrics account) builds `main` with `npm run build` into `dist/`. DNS: OVH CNAME support -> movetrics-support.pages.dev.
- One article per Markdown file under `src/content/docs/<section>/`; the sidebar autogenerates per folder, ordered by `sidebar.order`. See README.md.
- German pages live in `src/content/docs/de/<same path>` and follow TRANSLATION.md (glossary, labels, links). Every English change gets its German counterpart.
- Spanish pages (Spain) live in `src/content/docs/es/<same path>` and follow TRANSLATION.es.md. Every English change gets its Spanish counterpart too.
- Old WordPress URLs (until 22 Nov 2026) redirect in `public/_redirects`. Never delete a line there.
- Before every push: `npm run build && npm run check && npm test` (0 broken links, connector tests pass).
- AI connector `/mcp`: see README. A new article needs a line in `connector/keywords.json`; a customer question that found the wrong article goes into `connector/questions.json`.

## Content rules (these override anything else)

1. **Not a medical device.** We measure, calculate and display. Never diagnose, treat, monitor, predict, prescribe or interpret; no injury, fall-risk, recovery or "normal/deficit" language; no "validated", "medical-grade", "accurate to". Use the intended-use sentence verbatim where it is needed:
   "Movetrics systems measure forces and moments, calculate metrics and display them, for sport, research, education, and practitioner-led training and rehabilitation. They are not medical devices. They do not diagnose, treat, monitor or predict any disease or condition, and their results do not replace professional judgement."
2. **Legal texts win.** Nothing may contradict https://movetrics.com/terms/ or https://movetrics.com/guarantee/ (German versions prevail). Summaries link to them and say the linked text is binding.
3. **Facts only from confirmed sources:** the live movetrics.com product pages and product sheets, the terms and guarantee, and what Marius or Saad confirmed. If a fact is not confirmed, write the safe general answer and add the question to TODO.md; never invent a number.
4. **Wording:** "multiple" plates per FDT, never a maximum count; iPhone, iPad, Mac and Android apps described as existing; no dates or "coming soon"; no version numbers in prose; no competitor names; plate, never board; FDT (Force Data Terminal) at first mention; support in English, German, Italian and Arabic; answer within one working day.
5. **Style:** plain English, short sentences, steps as numbered lists, what to do before why. Sentence-case titles. Confident, never salesy.
6. **Privacy:** examples use codes (A-07), never real names; no screenshots with real people's data.

## How we work (Marius, 25 to 27 December 2026)

- Opus 5.6 at Low effort for all work and all sub-agents. No Sonnet. Extra High only for a piece that failed its check twice, new physics, formulas and firmware, the check of a finished batch before
  merging or releasing, and design (planning and drawing what people see). Max only when Marius asks.
- One result per thread, with the goal, limits, sources and the test that proves it done. If something is missing, close the gap first instead of guessing.
- Do what was asked; list other ideas at the end. With several sources, say what doesn't match. Check what other agents claim.
- Test what changed once, the full suite once at the end. What people see gets a critique by a fresh sub-agent and one more pass, two rounds at most.
- End with a short handover (state, decisions, next steps, links).

## Weekly update routine

1. Read TODO.md and the project's new decisions (memory, threads, movetrics.com changes, app and firmware releases).
2. Update affected articles; answer TODO items that now have confirmed facts and remove them from TODO.md.
3. Add articles for new questions customers asked support (one file each) and list new problems in `troubleshooting/start-here.md`.
4. `npm run build && npm run check && npm test`, then a branch + draft PR (Cloudflare posts a preview link); merge to `main` only with Marius's OK.
