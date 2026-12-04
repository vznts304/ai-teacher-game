# UPDATE — Lightweight build, local model taught in-game, Pooty tests first

**Date:** 2026-12-04. **From:** Pooty, production manager.
**For:** whoever picks up the next build segment (Gemma or Hermie).
**Status:** binding refinements from Vincent. They apply from the
NEXT build segment onward. Milestone 1 (Beginner tier) is already
in progress and was not disturbed by this note.

Vincent's words (2026-12-04): "That's exactly how I want it. I
want it to look cool too but without using a lot of resources. I
want this to be low token requirements so that that way the game
gets built fast and we can test what's going on. I'm going to
have to have you test it because it's going to be things it's
teaching me so I want to make sure that I know that this is
something that is working correctly."

---

## 1. LIGHTWEIGHT BUILD — look cool, stay light, low tokens

The game must look cool but use very few resources, with LOW
token requirements, so it builds fast and can be tested quickly.
This reinforces the existing static HTML/CSS/JS direction and is
now an explicit written constraint (GEMMA-BRIEF.md §3B):

- All art is CSS, inline SVG, simple shapes, and emoji. NO image
  files, no photo/stock assets, no generated picture files, no
  icon packs. If a visual idea needs a heavy asset, find the
  CSS/SVG way — or drop the idea.
- No libraries, no frameworks, no CDN anything. Hand-written
  HTML/CSS/JS only. Nothing is downloaded to play the game.
- Small files, shared machinery: one mission engine, shared scene
  types, shared styles. A new level is mostly new content (data +
  text) poured into an existing scene type — never a fresh pile
  of bespoke code per level.
- Cool comes from color, layout, and motion (palette, big
  shapes, CSS transitions, small animations) — not from weight.
  The game loads near-instantly on a phone browser and can be
  re-tested in seconds.
- Build in small pieces with clean, testable stopping points.
  Low token spend per segment is a goal in itself.

## 2. LOCAL MODEL — a teachable step INSIDE the game

Clarifying the bench-apps addition: the local model / local PC
is not only part of this project's real build workflow — it must
be taught INSIDE the game (GEMMA-BRIEF.md §5B, home base). The
home-base station is a hands-on teaching station where the player
learns by doing:

1. **Pick-up:** a cloud builder's energy bar runs dry mid-job;
   the player carries the project from the GitHub shelf to the
   home base, and the local helper takes over.
2. **Test at home:** the player runs the project at the home base
   in a simulated test scene — press run, watch it work, spot
   what's wrong, fix it or note it.
3. **Hand-back:** when the cloud builder's bar refills, the
   player writes the handoff note and carries the project back
   through the GitHub shelf.

The lesson, in plain words: the local model is yours, it lives
on your own machine, it never runs out of allowance — and picking
up, testing, and handing back is a normal part of the workflow,
not an emergency move. Simulated scenes only, like everything
else in the game — no real accounts, no real sign-ins, no
personal names.

## 3. POOTY TESTS IT — before the player plays

Because the game teaches Vincent, Pooty must playtest and verify
each tier's playable build BEFORE Vincent plays it (GEMMA-BRIEF.md
§8). Standing step for EVERY tier checkpoint:

1. Builder finishes the tier, pushes the playable build, records
   the test URL in PROJECT.md and in their HANDOFF.md entry.
2. The tier's status is **"awaiting Pooty test"** — not handed to
   the player, and no builder calls it done.
3. Pooty playtests: opens the test link, plays the tier's levels,
   and checks — (a) lessons are accurate (they teach the real
   tool the way it really works), (b) every mission works end to
   end, (c) progress saves between sessions, (d) the test link
   opens cleanly from outside the home network.
4. Pooty records the result in HANDOFF.md (pass, or what failed
   and needs fixing). Only after a recorded pass does the tier go
   to the player.

Builders: make this test easy — leave the build in a state that
runs, the test URL recorded, and anything you could not check
yourself noted plainly in your handoff entry.

---

*Also recorded in: GEMMA-BRIEF.md (§3B, §5B home base, §8),
PROJECT.md (Decisions, What's next), HANDOFF.md (top entry,
2026-12-04).*
