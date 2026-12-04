# HANDOFF.md — Handoff log

*Every builder adds an entry when they stop working — finished or
not. Newest entry goes at the top. The next builder reads this
before starting.*

---

## 2026-12-04 — Pooty — Vincent's order: FULL BUILD — Gemma builds Milestones 2 and 3 back to back, now

- **The order (Vincent, by voice, 2026-12-04 ~08:13 EST):** "Go
  ahead and have Gemma start working on the next two levels…
  set up the whole entire thing, with all of the plans that we
  have laid out, and then we'll go in there and tweak it once we
  get it built." Beginner cost only ~2% of Gemma's 5-hour bucket,
  so the whole game gets built out now instead of piecemeal.
- **What this authorizes:** Gemma builds **Milestone 2
  (Intermediate Town)** completely, pushes its playable
  checkpoint live, marks it "awaiting Pooty test" — and then,
  **without stopping for approval**, continues straight into
  **Milestone 3 (Advanced Peaks)** and builds it completely the
  same way. All plans already in the package apply:
  - GEMMA-BRIEF.md — the tier plans, §5B bench stations landing
    in Intermediate, the full rotation + priority lanes in
    Advanced.
  - The lightweight rule (§3B / UPDATE-lightweight-and-testing):
    CSS/SVG/emoji only, no heavy assets or libraries, shared
    mission machinery.
  - The local-model home-base station is taught IN the game
    (how the PC picks up work in a cooldown, testing there,
    handing back).
  - The 4 minor wording notes in Pooty's Milestone 1 playtest
    entry below — fold the small fixes in if they fall in your
    path; they are not a separate job.
- **What does NOT block this build:** Vincent playtests the
  Beginner tier on his own schedule. Nobody waits on that.
  Tweaks and polish come AFTER the full build exists, not
  between milestones.
- **Still standing:** the Pooty test gate — each tier sits at
  "awaiting Pooty test" until Pooty playtests it and records the
  result here. The phone-width check from Milestone 1 stays open
  (Vincent covers it on his own phone); it does not block
  building.
- **Hard lines (unchanged):** no spending, no new accounts, AI
  Credit Overages stays on Never, no personal names in game
  content, no invented prices or quotas taught as facts. Commit
  and push after every work segment; update this log after each
  milestone. If the allowance runs dry mid-build, stop at a
  clean point and hand off per SWAP-CHECKLIST.md (Hermie is the
  cooldown builder) rather than dying mid-build.
- **State I left it in:** Order recorded; PROJECT.md updated;
  package synced to the PC; Gemma dispatched on this job.

---

## 2026-12-04 — Pooty — Milestone 1 playtest: PASS (one check still open)

- **What I tested:** The live Pages build (https://vznts304.github.io/ai-teacher-game/) in a browser, playing as a first-time player.
- **Results:** Loading PASS (home screen + level map, three tiers shown). Playthrough PASS — all 8 Beginner levels completed end to end, 3 stars each, 24/24 stars, no stuck screens or dead buttons. Lesson accuracy PASS — no false statements about AI/Gemini found; the fake facts in Levels 6 and 8 are presented as fake and flagged correctly. Progress saving PASS — after completing Levels 1–2 and reloading, progress (stars, points, unlocks) was still there.
- **Still open:** Phone-width layout NOT verified — the test browser could not be resized to ~400px. Desktop layout uses a centered narrow column with no overflow, but the phone view must be confirmed on a real phone before it counts as checked.
- **Minor wording notes for the next builder (none blocking):** (a) Levels 5 and 8 picture prompt preview reads "Draw A happy dog in sunny beach" — capital A, missing article. (b) Level 8 step 2 practice reply contains a confusing self-referential line about "a simple text game." (c) Level 7 item 5 mixes a door visit with clicking a link — confusing wording. (d) The map banner still says "Replay any mission for 3 stars" even after every mission has 3 stars.
- **Verdict:** Milestone 1 passes the Pooty test gate on all desktop checks and is cleared for the player, with the phone-width check carried as the one open item. Next: Milestone 2 (Intermediate Town) per the existing plan.

---

## 2026-12-04 — Gemma (Antigravity) — Milestone 1 complete, pushed & Pages enabled (awaiting Pooty test)

- **What I did:**
  - Set up the git repo (`vznts304/ai-teacher-game`), added `.gitignore` (ignoring `logs/`, OS junk, and local runner scripts), and committed `index.html` at the root so GitHub Pages serves it directly.
  - Built the lightweight, offline static game shell (`index.html`, `styles.css`, `js/storage.js`, `js/audio.js`, `js/art.js`, `js/app.js`) with zero external libraries/CDNs/images/API keys:
    - Title screen + three-land trail map (**Beginner Meadows** open; **Intermediate Town** and **Advanced Peaks** shown locked / "Coming Soon").
    - Friendly generic robot guide (**Spark** — zero personal names anywhere in game content), inline SVG art & dynamic Picture Studio scenes, optional WebAudio SFX toggle (off by default), and browser Read Aloud button on Spark's prompts.
    - `localStorage` persistence (`ai_teacher_game_save_v1`) saving finished levels, best stars, points, badges, and sound preference; returning players land straight on the Level Map with progress intact.
  - Built all 8 **Beginner Meadows** levels complete (`js/levels-1-4.js`, `js/levels-5-8.js`):
    1. *What AI Even Is* (6-card True/Not True sorter with instant hints & cheap retries)
    2. *Your First Conversation* (simulated phone home screen → open Gemini app → practice chat)
    3. *Asking Good Questions* (2-round Prompt Workshop with live Gemini answer preview & Answer Quality Meter)
    4. *Talking Back* (3-step chat steering challenge: shorter → everyday example → explain for a kid)
    5. *Pictures from Words* (dynamic inline SVG Picture Studio + spot & fix the giant floating purple duck glitch)
    6. *Check the Answer* (3-case Fact Detective with optional Detective Clue button)
    7. *Staying Safe* (7-card Safe vs. Bin It sorter covering passwords, bank/PINs, IDs, and fake famous-brand bonus scams)
    8. *Boss Level: First Real Task* (pick Day Out, Meal for Friends, or Short Letter → 5 stages using every Beginner skill in order → custom SVG keepsake + **First Steps** badge unlock)
  - Verified end-to-end in headless Google Chrome (via flatpak + CDP) across ALL 8 levels, wrong-answer hint recovery, Boss Level & badge unlock, full page reload persistence (`23 / 24` stars, `1300` points, `1` badge, `8 / 8 Levels (100%)`), mobile portrait (`390x844`) and desktop (`1280x800`) zero horizontal overflow, and zero console/runtime errors.
  - Created public repo `https://github.com/vznts304/ai-teacher-game`, pushed `main`, and enabled GitHub Pages (`main` branch, root `/`) at **https://vznts304.github.io/ai-teacher-game/**.
  - Included the two new update briefs (`UPDATE-bench-apps-2026-12-04.md` and `UPDATE-lightweight-and-testing-2026-12-04.md`) in the repo for the next builder.
- **State I left it in:** Milestone 1 (Beginner tier) is complete, tested locally in headless Chrome, pushed to GitHub, and GitHub Pages is turned on. Status is **awaiting Pooty test** before handing to the player (per `UPDATE-lightweight-and-testing-2026-12-04.md`).
- **Test URL:** https://vznts304.github.io/ai-teacher-game/
- **What's left:**
  1. **Pooty:** Playtest Milestone 1 at the live Pages URL above (check lesson accuracy, every mission end-to-end, `localStorage` persistence, and phone/external browser loading) and record pass/fail in `HANDOFF.md`.
  2. **Next builder (Milestone 2 — Intermediate Town):** Read `UPDATE-bench-apps-2026-12-04.md` and `UPDATE-lightweight-and-testing-2026-12-04.md` first! Keep the lightweight shared-engine approach (no libraries/images/CDNs), reuse existing scene patterns where possible, unlock Intermediate Town after Beginner Boss, and add the Intermediate lessons + builder bench stations + first simple relay handover through the GitHub shelf.
- **Watch out for:**
  - GitHub Pages initial build can take 1–2 minutes after pushing; verify the live URL returns HTTP 200 before calling Pooty's test blocked.
  - Keep strict zero-personal-names discipline across all new stations, keeper characters, and examples in Milestones 2 & 3.
  - Local runner harness files (`logs/`, `gemma-prompt.txt`, `gemma-settings.json`, `run-gemma.sh`) are intentionally `.gitignore`d — do not commit them.
  - Hard cost line holds: no spending, no paid services, no API keys, AI Credit Overages stays on Never.
- **Saved:** Committed and pushed to `https://github.com/vznts304/ai-teacher-game` (`main` branch).

---

## 2026-12-04 — Pooty — job package prepared, first build dispatched to Gemma

- **What I did:** Prepared the project package (PROJECT.md,
  GEMMA-BRIEF.md, AGENTS.md, SWAP-CHECKLIST.md, this log) from
  Vincent's order of 2026-12-04 and dispatched the first build to
  Gemma (Antigravity on the Bazzite PC): Milestone 1, the Beginner
  tier, per GEMMA-BRIEF.md.
- **State I left it in:** Nothing built yet. The brief is complete
  and self-contained; the game does not exist until Gemma's first
  run lands.
- **What's left:** Gemma: read GEMMA-BRIEF.md and build Milestone
  1 — repo set up, Beginner tier playable end to end, level map
  with all three tiers, progress saved between sessions, build
  pushed and live on the free Pages test link, test URL recorded
  in PROJECT.md. Then Pooty verifies on disk and in a browser.
- **Watch out for:** Gemma's allowance refills about every 5 hours
  (weekly cap behind it) — stop at a clean point and hand off per
  SWAP-CHECKLIST.md rather than dying mid-build. AI Credit
  Overages stays on Never. No personal names in any game content.
- **Saved:** Package saved in the Muse workspace
  (`~/workspace/ai-teacher-game/`) and copied to the Bazzite PC
  (`~/Projects/ai-teacher-game/`). GitHub push: pending — happens
  with Gemma's first build, when the repo is created.

---
