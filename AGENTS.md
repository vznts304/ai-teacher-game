# AGENTS.md — Rules for every builder on this project

This file lives in the project repo. Every agent reads it before
starting work and follows it the whole time. If these rules and a
one-off instruction disagree, stop and ask Vincent (through Pooty)
which one wins.

## Before you start

1. Read `PROJECT.md` — what this project is and where it stands.
2. Read the latest entries in `HANDOFF.md` — what the last builder
   did, what's left, and what to watch out for.
3. Pull the newest copy of the repo before touching anything. Never
   build on a stale copy.

## While you work

- Build what the current job asks for — nothing extra, nothing
  "while I'm in here." Side ideas go in `HANDOFF.md` as notes, not
  into the code.
- Keep changes small and in one piece per job, so a bad change is
  easy to spot and undo.
- If something is already working, don't rebuild it to make it
  "better." Working beats clever.
- If you get stuck or the job turns out bigger than described, stop
  and write what you found in `HANDOFF.md` instead of guessing your
  way through it.

## When you stop (finished or not)

1. **Commit and push.** Every work session ends with the work saved
   to GitHub — even a half-finished job. Say plainly in the commit
   message what state it's in.
2. **Update `HANDOFF.md`.** Add an entry: your name, the date, what
   you did, what's left, and any watch-outs for the next builder.
3. **Update `PROJECT.md`** if the project's state changed — a piece
   finished, the plan changed, the next step changed.

## Testing

- Nothing is "done" until it has been run and checked.
- If you can't run it, say so in `HANDOFF.md` — don't claim a pass
  you didn't see.
- Pooty verifies finished work on disk before it is called done.
  Expect that check; make it easy by leaving the project in a state
  that runs.

## The swap

- Work moves between the cloud (Gemma) and the local PC as
  allowances allow. Whoever is handing off follows
  `SWAP-CHECKLIST.md`.
- Never leave work only on one machine. If it's not pushed to
  GitHub, it doesn't exist yet.

## Hard lines

- No spending, no new accounts, no purchases — ever. If a job seems
  to need one, stop and flag it in `HANDOFF.md`.
- No deleting or overwriting another builder's work without saying
  so in `HANDOFF.md` first.
- Credentials never go in this repo — no passwords, keys, or tokens
  in any file, commit, or note.
