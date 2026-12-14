# Reflection notes

Facts as they happened. Do not embellish.

## /grill-me (2026-12-14)
- Two rounds, 8 questions (Q1 to Q8), each with a recommended answer from Claude.
- Round 1 (Q1 to Q5): user answered "yes to all".
- Claude flagged that CLAUDE.md requires disagreeing with at least one recommendation and asked the user to push back on one. User answered "yes to all" again for Q6 to Q8.
- Asked again, the user said "everything is good to do". Result: the user accepted all 8 recommendations with no disagreement. No disagreement was invented.
- Decisions: global shared pool (no ownership), self-graded answers, one pass per session, order = box asc then oldest first, `box` column on card row, deck name required max 100 (Claude's guess), study list sorted once at session start, 3 screens, edit and card delete cut, deck delete stretch.
- Known downsides accepted: anyone can add junk on a public URL, shared box progress, stale list if two people study at once, no way to fix card typos.

## Setup
- setup-matt-pocock-skills was started and the user first said "skip for now" at the draft stage. Answers given: local markdown, default triage labels, single-context docs. After grilling, the user approved writing the files and they were written.

## Ticket 01 (branch ticket-1)
- Scaffolded Next.js 16.5.1 via create-next-app in a temp folder, then copied in (target folder was not empty).
- Vitest install failed with an ERESOLVE peer conflict (vitest 5 needs @types/node 22+, scaffold had 20). Fixed by bumping @types/node to ^22, not by forcing.
- Test file was first swept into the scaffold commit by `git add -A`; split it out into its own test: commit before pushing anything.
- Next 16 has Cache Components on: `export const dynamic = "force-dynamic"` is rejected, and an uncached DB call in the page failed the build without env vars. Fix: async component inside Suspense plus `await connection()`.
- Red then green was observed for validateDeck (module missing, then 5 passing).

## Ticket 02 (branch ticket-2): deploy
- History scan flagged 1 hit for a key pattern. It was a false positive (an npm integrity hash in package-lock.json). Checked the real key value against all history and the working tree: 0 matches.
- GitHub repo created public (HaiderYar/studysprint) with gh; remote tree checked, no env files.
- Vercel env vars (SUPABASE_URL, SUPABASE_SECRET_KEY) set by the user for Production and Preview. Supabase integration skipped on purpose (different variable names, extra access).
- Supabase created in East US to sit near Vercel's default function region. The Vercel function region has NOT been confirmed yet.
- Earlier, an insert failed with "permission denied for table decks" (auto-grant off). Fixed with a grant to service_role. A 522 from Cloudflare on the first select was transient.
- Live check by Claude: HTTP 200, title StudySprint, a deck created during local testing is visible, so production reads the database. NOT verified: creating a deck on the live site and seeing it persist after refresh (the user has to do this).
