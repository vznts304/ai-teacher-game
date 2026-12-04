# GEMMA-BRIEF.md — Build the AI Teacher Game

**For:** Gemma (Google Antigravity, Bazzite PC) — first builder.
**From:** Pooty, production manager. **Date:** 2026-12-04.
**Read first:** `AGENTS.md`, `PROJECT.md`, and the newest entry in
`HANDOFF.md` in this folder. This brief is the job. Build what it
says — nothing extra.

---

## 1. The order, in plain words

Build a **game** that teaches a total beginner how to use AI — as
if he has never used AI before, starting from absolute scratch.
Google Gemini is the worked example, and the lessons cover the AI
tools the player actually has on his Google AI Pro plan.

It is a GAME. Not a guide, not a document, not a slideshow. The
player works his way up a level map — **Beginner → Intermediate →
Advanced** — and completes each level by actually DOING the skill
inside the game: running a practice chat, fixing a bad question,
building a helper, checking an answer. Points, stars, and badges
as he goes. Playful the whole way, like a game he would pick up
for fun.

## 2. Who the player is (design for him)

- A complete beginner with AI. Assume nothing. Every idea is
  introduced the first time it appears, with a concrete, real-life
  example.
- He learns **visually and audibly first, reading third.** Big
  pictures, big icons, a map he can see his progress on. Text in
  short bites — never a wall of words. If a lesson needs a
  paragraph, it needs a picture and an example instead.
- Plain everyday words everywhere. Never label anything
  "simplified" or "easy mode" — just write it plainly.
- **NO personal names anywhere in the game** — no real people's
  names for characters, in examples, in sample text, anywhere. A
  friendly generic guide character (a little robot guide) is
  welcome; it must not carry a real person's name.

## 3. What to build it with (tech)

- A **static web game**: plain HTML, CSS, and JavaScript. No build
  step, no framework that needs installing, no server code.
  `index.html` at the repo root; supporting files in the repo.
- Runs in a **phone browser** (a large folding Android phone) and
  on **desktop browsers** — responsive layout, big tap targets,
  works in portrait and landscape.
- **No API keys, no accounts, no external services, no paid
  assets.** All art from emoji, CSS, and inline SVG. The game must
  work fully offline once the page has loaded — every "AI" moment
  inside the game is a scripted simulation you write, not a live
  model call.
- **Progress saved between sessions** on the device
  (localStorage): finished levels, stars, badges, and where the
  player stands on the map survive closing the browser.
- Keep the whole game in this project folder / repo so it can be
  served as-is by a static host (see §6).

## 4. Game design

- **The map:** a trail-style level map the player can always get
  to — three lands in a row: **Beginner Meadows → Intermediate
  Town → Advanced Peaks** (names in that spirit are fine; keep
  them playful and name-free). Finished levels light up; the
  current level pulses; locked levels show a lock. A progress
  bar and a stars/badges shelf show where he stands at a glance.
- **A level** = one mission: a short playful intro from the guide
  character (a picture and a sentence or two), then the player
  DOES the skill in a small simulated scene (for example, a fake
  Gemini chat window, a prompt workshop, a picture studio), then
  instant feedback in plain words saying what he did right and
  what to try differently, then stars (1–3) and points.
- **Failing is cheap:** wrong tries get a hint and another go,
  never a dead end. The tone stays encouraging and fun.
- **Tier finish:** finishing a tier's last level earns a badge
  and unlocks the next land on the map.
- Sound: optional simple WebAudio blips are fine, off by default
  or behind a speaker toggle. No external sound files.

## 5. The curriculum (what the levels teach)

Tool facts come from the 2026-12-04 research on the player's
Google AI Pro plan — Gemini app (his main AI chat, generous Pro
limits), Gems (his own custom mini-helpers with saved
instructions), Deep Research (Gemini goes off and writes a full
report), NotebookLM — now called Gemini Notebook (feed it your
own documents and ask questions about them; it can turn them into
a podcast-style audio overview, flashcards, quizzes, slides),
Google AI Studio (describe an app in the browser and watch a
first version appear), Google Antigravity (an agent that builds
real projects for you on a desktop), GitHub (the shared shelf
every project lives on), AI help inside Gmail/Docs and AI Mode in
Search, Flow (making images and short video), and Pillowfort
(sketching an idea as a picture first). Teach the tools at the
tier where a real beginner would meet them:

### Beginner tier — Milestone 1 (build ALL of this, fully playable)

1. **What AI even is** — a very fast helper that has read a
   mountain of writing and predicts what fits; it is not a
   person, and it can be wrong. Mission: sort picture cards —
   true about AI / not true.
2. **Your first conversation** — opening the Gemini app and
   asking a first question. Mission: run the practice chat
   window and get an answer out of it.
3. **Asking good questions** — a vague question gets a vague
   answer; details (what, who for, how long, what style) get a
   good one. Mission: the Prompt Workshop — rebuild a weak
   question by adding detail cards, watch the answer improve.
4. **Talking back** — follow-up questions steer the chat: "make
   it shorter," "explain that with an example," "now do it for
   a kid." Mission: steer one chat through three follow-ups to
   reach a goal answer.
5. **Pictures from words** — describing a picture and letting AI
   draw it; changing the description changes the picture.
   Mission: build a picture description, see the result, fix one
   thing that came out wrong.
6. **Check the answer** — AI sometimes makes things up with a
   straight face. Important facts get checked. Mission: spot the
   made-up fact hiding among real ones.
7. **Staying safe** — never type passwords, bank details, or ID
   numbers into a chat; be suspicious of too-good-to-be-true
   offers wearing a famous name. Mission: a pile of things people
   might type — keep the safe ones, bin the rest.
8. **Boss level — First Real Task:** use the practice Gemini to
   plan something real from start to finish (a day out, a meal
   for friends, a short letter) using every Beginner skill in
   order. Badge: **First Steps**.

### Intermediate tier — Milestone 2 (map shows it locked in M1)

1. **Build your own helper (Gems)** — a mini-Gemini with saved
   instructions so you never repeat yourself. Mission: assemble
   a helper from instruction cards and put it to work.
2. **Deep Research** — asking for a whole report, and judging
   where its facts came from. Mission: pick the research
   question worth a report; check a report's sources.
3. **Your own notebook (Gemini Notebook)** — feed it your
   documents; answers come from YOUR pages, not the whole
   internet; turn them into audio, flashcards, a quiz.
   Mission: build a notebook from source cards, then answer
   questions using only those sources.
4. **The right tool for the job** — AI inside Gmail and Docs,
   AI Mode in Search, the Gemini app: which door for which job.
   Mission: route a day's worth of jobs to the right tool.
5. **First build in AI Studio** — describe an app, watch a first
   version appear, remix it. Mission: in a simulated Build
   scene, turn an idea into a working little app spec.
6. **Making media** — editing pictures, short video scenes with
   Flow. Mission: direct a tiny scene — pick shots, order them,
   fix the one that's off. Badge: **Getting Handy**.

### Advanced tier — Milestone 3 (map shows it locked in M1)

1. **Agents, not just chat** — an agent takes a JOB, not just a
   question, and goes and does it (Gemini Tasks as the example).
   Mission: hand a job to a practice agent and follow its steps.
2. **Building with an agent (Antigravity)** — describe a real
   project, watch the agent plan, build, and check its own work.
   Mission: brief the agent well; catch the step it got wrong.
3. **The swap workflow** — AI Studio → GitHub → agents: work
   starts in the browser, lives on the GitHub shelf, and moves
   between builders; the project files (PROJECT.md, HANDOFF.md)
   are the baton. Mission: run a project through the whole loop
   in the game.
4. **Check the work before you trust it** — an agent's "done" is
   a claim, not a fact; you look at what it actually made.
   Mission: inspect a finished job and find what doesn't match
   the order.
5. **Final project — Ship Something:** run one whole mini
   project from idea → build → check → share, using every tier's
   skills. Badge: **AI Hand**.

Level text must teach the real tool as it works today (per the
facts above) — but the game never sends the player to a real
account or asks for any real sign-in; all practice happens in
the simulated scenes.

## 6. The workflow this project runs on (binding)

This project is built on the **AI Studio → GitHub hub → agents**
workflow, under the standing swap rule:

- **The repo is the hub.** All work lives in the GitHub repo for
  this project. State lives in the shared files — `PROJECT.md`
  (where the project stands) and `HANDOFF.md` (the baton) — so
  the handover is seamless in either direction. If it isn't in
  the repo and written in those files, it didn't happen.
- **You (Gemma) are the first builder**, working on your cloud
  allowance. On AI Pro your quota refreshes about every five
  hours, with a weekly cap behind it — build in clean,
  self-contained pieces that fit a session.
- **When you time out, the work does NOT stop.** Before your
  bucket runs dry — not after — stop at a clean stopping point,
  commit and push everything, add a `HANDOFF.md` entry (what you
  did, what's left, watch-outs), and update `PROJECT.md` if the
  state changed. Follow `SWAP-CHECKLIST.md`.
- **The local PC crew is the cooldown builder: Hermie** (the
  local agent on this same PC). During your five-hour cooldown
  he picks the work up from exactly three things: the newest
  `HANDOFF.md` entry, `PROJECT.md`, and the game files in the
  repo — and keeps building locally. When your allowance refills,
  the work swaps back to you the same way: he stops clean,
  commits, writes the handoff entry; you pull and continue.
- One builder at a time. Whoever holds the newest HANDOFF.md
  entry holds the turn.

## 7. Hard cost line (binding)

- **Leverage only what does not cost money beyond the
  subscriptions already paid for** (Google AI Pro, and the free
  tiers of GitHub / Cloudflare already in hand).
- **No new paid services. No purchased AI credits. No API
  spend.** No pay-per-request API keys anywhere in this project.
- Antigravity's **AI Credit Overages setting stays on Never** —
  when the baseline quota is gone, work swaps or waits for the
  refresh; it never quietly starts spending.
- If a step seems to need money, an account, or a credential:
  stop, and flag it in `HANDOFF.md` instead of doing it.

## 8. Testable checkpoints (binding)

The player tests the game as it grows. This is a milestone
requirement, not a nice-to-have:

- **After EACH tier** (and for Milestone 1, at the end of this
  job) there must be a **playable build pushed to the repo and
  served on a free hosting route already in hand — GitHub Pages
  first choice, Cloudflare Pages as fallback** — so the player
  can open the newest build in a browser from anywhere:
  - on his **Android phone while he is at work**, away from the
    home network;
  - on his **handhelds and PCs at home**.
- The moment the test build is live, **record the test URL in
  `PROJECT.md`** (Where it lives → Test build) and in your
  HANDOFF.md entry.
- Repo setup for this job: create the project as a git repo in
  this folder with `index.html` at the root so Pages can serve
  it as-is. If the `gh` tool on this PC is signed in, create the
  GitHub repo `ai-teacher-game` under the owner's account, push,
  and turn on Pages for the main branch. If `gh` is not signed
  in or any step needs the owner's hand, leave the repo fully
  ready, and say exactly what is missing in `HANDOFF.md` so
  Pooty can wire it — do not work around it with another service.
- **In-game progress display:** the level map (§4) is always one
  tap away and shows Beginner → Intermediate → Advanced, which
  levels are done, and where the player stands; progress is
  saved on the device between sessions (§3). A returning player
  must land on the map with his stars and badges intact.

## 9. This job — Milestone 1, step by step

1. Read `AGENTS.md`, `PROJECT.md`, `HANDOFF.md`.
2. Set up the repo in this folder (`git init`, `.gitignore` for
   logs/OS junk), `index.html` at the root.
3. Build the game shell: title screen, the three-land level
   map, progress saving, stars/badges, the guide character.
4. Build the **Beginner tier complete**: all 8 levels in §5,
   each with its mission playable end to end, feedback, and
   stars. Intermediate and Advanced lands appear on the map,
   locked, marked "coming soon."
5. Check your work: open the game (headless browser check is
   fine) and play at least the first two levels and the boss
   level through. Fix what breaks. If you cannot run a check,
   say so plainly in your handoff entry — never claim a pass you
   didn't see.
6. Push the playable build and turn on the free Pages test
   build per §8; record the test URL in `PROJECT.md`.
7. Stop clean: add your `HANDOFF.md` entry (what you built,
   state you left it in, what's left — Milestone 2 — and
   watch-outs), update `PROJECT.md` (stage, what's working, test
   URL), commit with a message that says plainly what state the
   game is in.

## 10. Hard limits recap

- No spending, no purchased credits, no API keys, no new
  accounts, no publishing or sharing beyond the free Pages test
  build in §8.
- No personal names anywhere in the game content.
- No deleting or overwriting another builder's work without
  saying so in `HANDOFF.md` first.
- Credentials never go in this repo.
- If you get stuck, or the job turns out bigger than this brief:
  stop at a clean point and write what you found in
  `HANDOFF.md` instead of guessing your way through it.
