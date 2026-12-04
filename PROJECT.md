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

- **GitHub repo:** to be created for this project (name:
  `ai-teacher-game`). The repo is the hub — all work moves through
  it, per the workflow below.
- **Test build (playable):** the repo served free through GitHub
  Pages (fallback: Cloudflare Pages) so the newest build opens in
  any browser, anywhere. **Test URL: [not live yet — record it here
  the moment Pages is on.]**
- **Cloud seat:** Google AI Studio project — [to be linked when the
  project is pulled in there]
- **Local copy:** Bazzite PC — `~/Projects/ai-teacher-game/`
  (plus a package copy in the Muse workspace,
  `~/workspace/ai-teacher-game/`)
- **Live / shared version:** the Pages test build above. Nothing is
  published or shared anywhere else.

## Where it stands

- **Stage:** first build ordered 2026-12-04; Gemma (Antigravity) is
  the first builder.
- **Working right now:** nothing yet — no playable build exists.
- **Not built yet:** everything. Milestone 1 is the Beginner tier,
  fully playable, with the level map showing all three tiers.
- **Known problems:** Gemma's Antigravity allowance on AI Pro
  refills about every 5 hours with a weekly cap behind it — plan
  work in pieces that fit a session, and swap per the rules below
  instead of pushing through a dry bucket.

## What's next

1. Gemma builds Milestone 1: the Beginner tier, playable end to
   end, level map with all three tiers (Intermediate and Advanced
   shown locked), progress saved between sessions.
2. The Milestone 1 build is pushed and live on the free Pages test
   link; Pooty verifies it on disk and in a browser before calling
   it done.
3. The player playtests the Beginner tier on his phone and at home;
   fixes and polish from that pass come before Milestone 2.
4. Milestone 2: Intermediate tier + its own playable checkpoint.
5. Milestone 3: Advanced tier + its own playable checkpoint.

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
