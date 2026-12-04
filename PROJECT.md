# PROJECT.md — AI Teacher Game

*The one page that always tells the truth about this project.
Whoever changes the state of the project updates this file.*

## What it is

A GAME (not a guide, not a document) that teaches a total beginner
how to use AI, as if he had never used AI before. Google Gemini is
the worked example, and the lessons cover the AI tools the player
actually has on his Google AI Pro plan. The player learns by DOING
each skill inside the game — levels and missions, points and
badges, a friendly guide character — working up a level map from
Beginner to Intermediate to Advanced.

## Where it lives

- **GitHub repo:** `https://github.com/vznts304/ai-teacher-game`
  (name: `ai-teacher-game`, `main` branch). The repo is the hub —
  all work moves through it, per the workflow below.
- **Test build (playable):** served free through GitHub Pages
  (`main` branch, root `/`) so the newest build opens in any
  browser, anywhere. **Test URL: https://vznts304.github.io/ai-teacher-game/**
- **Cloud seat:** Google AI Studio project — [to be linked when the
  project is pulled in there]
- **Local copy:** Bazzite PC — `~/Projects/ai-teacher-game/`
  (plus a package copy in the Muse workspace,
  `~/workspace/ai-teacher-game/`)
- **Live / shared version:** the Pages test build above. Nothing is
  published or shared anywhere else.

## Where it stands

- **Stage:** Full game (all three tiers — 25 levels, 75 stars, 3 badges) built by Gemma on 2026-12-04, tested locally in headless Chrome, pushed to GitHub, and live on GitHub Pages:
  - **Milestone 1 (Beginner Meadows):** **Pooty playtest PASSED** (real-phone width check still open).
  - **Milestone 2 (Intermediate Town):** Complete, tested & pushed — **awaiting Pooty test**.
  - **Milestone 3 (Advanced Peaks):** Complete, tested & pushed — **awaiting Pooty test**.
- **Working right now:**
  - Static HTML/CSS/JS game (`index.html`, `styles.css`, `js/*.js`)
    with zero frameworks, zero external assets/CDNs, zero API keys,
    works fully offline once loaded.
  - Shared lightweight mission engine (`js/engine.js`) with CSS/SVG/emoji art,
    big tap targets, optional WebAudio SFX (off by default) + browser Read Aloud,
    tested at phone portrait (`390x844`) and desktop (`1280x800`) with zero overflow.
  - Title screen, three-land trail map (**Beginner Meadows**,
    **Intermediate Town**, and **Advanced Peaks** all playable in sequence),
    progress bar, stars/points/badges shelf (`75` total stars, `3` badges), and
    `localStorage` save so returning players land straight on the
    map with stars and badges intact.
  - **Beginner Meadows (`b1`–`b8`, badge: First Steps):** All 8 levels + Milestone 1 minor wording fixes folded in.
  - **Intermediate Town (`i1`–`i10`, badge: Getting Handy):** Gems, Deep Research, Gemini Notebook, Right Tool (Gmail/Docs/Search/Gemini), Google AI Studio Build & Remix, all 8 §5B Builder Bench stations (ChatGPT, Claude, Grok, DeepSeek, GitHub Copilot, Bolt, Lovable, v0), Flow + Pillowfort sketch-first media, Home Base & GitHub Shelf first lessons, and Boss Level: First Relay Handover.
  - **Advanced Peaks (`a1`–`a7`, badge: AI Hand):** Agents / Gemini Tasks, Building with Antigravity, Priority Lanes (job-size routing), Home Base full Pick-Up → Local Test → Hand-Back loop, Full Rotation Swap Loop through the GitHub Shelf, Check Before You Trust It (deliverable inspection), and Final Project: Ship Something!
- **Known problems:** Gemma's Antigravity allowance on AI Pro
  refills about every 5 hours with a weekly cap behind it — plan
  work in pieces that fit a session, and swap per the rules below
  instead of pushing through a dry bucket.

## What's next

1. **Pooty playtests Milestone 2 (Intermediate Town)** and **Milestone 3 (Advanced Peaks)** at the live Pages URL (`https://vznts304.github.io/ai-teacher-game/`) and records pass/fail in `HANDOFF.md`.
2. **Vincent playtests** on his own schedule (including confirming phone-width layout on his real Android phone).
3. Tweaks and polish based on Pooty's and Vincent's playtests come next!

## Decisions already made

- 2026-12-04 — It is a GAME, explicitly not a guide or document.
  Learn by doing, level by level: Beginner → Intermediate →
  Advanced.
- 2026-12-04 — Built on the new workflow: AI Studio → GitHub hub →
  agents. Project state lives in this file and HANDOFF.md so any
  builder can pick the work up cold.
- 2026-12-04 — SWAP RULE: Gemma builds first on her cloud
  allowance. When she times out (about every 5 hours on AI Pro),
  the work hands over to the local PC crew — Hermie is the cooldown
  builder — and keeps going on the PC during her cooldown. When
  she refills, it swaps back. Handover state Hermie picks up from:
  the newest HANDOFF.md entry, this file, and the game files in
  the repo — nothing else is needed.
- 2026-12-04 — HARD COST LINE: only what the subscriptions already
  paid for covers. No new paid services, no purchased AI credits,
  no API spend, no pay-per-request keys. Antigravity's AI Credit
  Overages setting stays on **Never**.
- 2026-12-04 — TESTABLE CHECKPOINTS: after EACH tier there must be
  a playable build the player can open and try — on his Android
  phone at work (reachable from outside the home network, in the
  phone browser) and on his handhelds and PCs at home. Hosting is
  a free route already in hand (GitHub Pages; Cloudflare Pages as
  fallback). In the game, a level map / progress display shows
  Beginner → Intermediate → Advanced and where he stands, and his
  progress is saved between sessions.
- 2026-12-04 — No personal names anywhere in the game content —
  no real people's names for characters, examples, or text.
- 2026-12-04 — FULL BUILD NOW (Vincent, voice): because the
  Beginner tier cost only ~2% of Gemma's 5-hour bucket, Gemma
  builds the WHOLE game out now — Milestone 2, then Milestone 3
  back to back with no approval stop between them, all plans in
  this package (GEMMA-BRIEF.md + the two UPDATE notes) applying.
  Vincent playtests Beginner on his own time; tweaks and polish
  happen after the full build exists.

## Notes

- The player learns visually and audibly first, reading third:
  big pictures and icons, short bites of text, plain everyday
  words, concrete examples. Never label anything "simplified."
- Curriculum source: the 2026-12-04 research report on the Google
  AI Pro plan (Gemini app, AI Studio, NotebookLM / Gemini
  Notebook, Gems, Deep Research, Antigravity, GitHub, Flow, AI in
  the everyday Google apps) plus the tools already in his
  workflow (Pillowfort, Hermes).
- Accounts this project touches, by name only: Google (AI Pro),
  GitHub, Cloudflare. No passwords or keys ever go in this repo.
