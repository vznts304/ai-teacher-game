# SWAP-CHECKLIST.md — Moving the work between seats

The work never stops; it changes seats. Follow these steps every
time so nothing gets lost in the move. Tick each box as you go.

## Cloud → Local (Gemma's allowance is running low)

*Do this BEFORE she runs dry, not after.*

- [ ] Gemma stops at a clean stopping point — a finished piece or a
      clearly-marked half-done one, never mid-keystroke chaos.
- [ ] Gemma commits and pushes everything to GitHub.
- [ ] Gemma adds a HANDOFF.md entry: what she did, what's left,
      watch-outs.
- [ ] Gemma updates PROJECT.md if the state changed.
- [ ] Pooty confirms the push actually landed on GitHub (check, don't
      assume).
- [ ] The local builder (Hermie or Mister Crab) pulls the newest copy
      to the PC.
- [ ] The local builder reads AGENTS.md, PROJECT.md, and the newest
      HANDOFF.md entry — then starts building.
- [ ] Pooty notes the swap: who's building now, and roughly when
      Gemma's allowance refills (about every 5 hours on AI Pro).

## Local → Cloud (Gemma's allowance has refilled)

- [ ] The local builder stops at a clean stopping point.
- [ ] The local builder commits and pushes everything to GitHub.
- [ ] The local builder adds a HANDOFF.md entry and updates
      PROJECT.md if the state changed.
- [ ] Pooty confirms the push landed on GitHub.
- [ ] In AI Studio, pull the newest changes in through the GitHub
      sync so the cloud copy matches the repo. (This step happens
      inside Vincent's Google account — Vincent or his Gemini agent
      does it; see the handoff prompt in the kit.)
- [ ] Gemma opens the project, reads the newest HANDOFF.md entry,
      and picks up from there.
- [ ] Pooty notes the swap: Gemma has the job again.

## Rules that apply to every swap

- **GitHub is the only road.** Work never moves by memory, chat
  messages, or files copied by hand — if it isn't in the repo, it
  isn't moved.
- **One builder at a time.** Two agents never edit the same project
  at once. The HANDOFF.md entry is the baton; holding it means it's
  your turn.
- **A swap is not done until Pooty verifies** the push landed and
  the receiving side pulled it.
