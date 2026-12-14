# StudySprint submission

## 1. GitHub repo (public)
https://github.com/HaiderYar/studysprint

Repo name: `studysprint` (owner: HaiderYar). Default branch: `main`. Ticket branches: `ticket-1`, `ticket-2`, `ticket-3`, `ticket-4`, each merged into `main`.

## 2. Live Vercel URL
https://studysprint-seven-steel.vercel.app/

## 3. PRD file in the repo
- https://github.com/HaiderYar/studysprint/blob/main/docs/PRD.md
- Source copy used by the skills: `.scratch/studysprint/spec.md`

## 4. Tickets folder in the repo
- https://github.com/HaiderYar/studysprint/tree/main/docs/tickets
- Source copy used by the skills: `.scratch/studysprint/issues/`
- 5 tickets: 01 deck list and create, 02 deploy (depends only on 01), 03 add cards and deck page, 04 study mode, 05 delete deck (stretch, not built).

## 5. Screenshot of npm test passing
`screenshot-npm-test.png` (18 tests passed, 1 test file). Raw output: `npm-test-output.txt`.

## 6. Screenshot of git log --oneline
`screenshot-git-log.png` (at least 6 commits; the log had 29 commits when it was captured, before the submission folder was committed). Raw output: `git-log-output.txt`.

Note: the two PNGs were rendered from the saved real command output, not captured from a terminal window. The text files next to them are the unedited output.

## 7. Reflection

1. **Which /grill-me recommendation did you disagree with, and why?**
   During the session I did not disagree with any. Every recommendation looked right to me for a 2-hour build, since each one kept the scope small, so I accepted all 8. Looking back, the one I would now challenge is Q1 (one shared global pool of decks): with no login, anyone with the public URL can add cards and change everyone's box progress. That is fine for a demo, but I would use per-browser decks for anything real.

2. **What did you cut from scope, and why?**
   Login and per-user decks, editing and deleting cards, deck delete (kept as a stretch ticket), stats, images, import/export, typed-answer checking and time-based scheduling. None of them is needed to show the Leitner logic, and the time budget was 2 hours.

3. **Name one bug or mistake that a test or git diff caught (or would have caught).**
   `npm run build` failed because the home page queried the database at build time with no env vars, and Next 16 rejected `force-dynamic`, so I moved the query into a request-time component. A real insert also caught "permission denied for table decks" (a missing grant to `service_role`), which my unit tests could not catch because they never touch the database.

4. **What's the difference between your CLAUDE.md rules and a skill like tdd?**
   CLAUDE.md holds standing project rules that always apply, such as never commit secrets, a 200-character limit and asking before installing packages. A skill is a reusable procedure for one kind of job, like red-green-refactor, used when that job comes up.

5. **Why must .env.local never be committed, and where do the keys live in production?**
   It holds the Supabase secret key, which bypasses row level security and gives full read and write access to the database, and a public repo exposes it to everyone. In production the keys live in Vercel's Environment Variables, set in its dashboard and read only by server code.

## Stack and checks
Next.js (App Router, TypeScript), Tailwind, Supabase Postgres, Vitest, Vercel. No login, no AI, no paid APIs.
No API key or .env file is tracked in the repo or its history (checked against the real key value and the GitHub file tree).
