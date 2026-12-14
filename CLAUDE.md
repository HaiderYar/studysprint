# StudySprint

A flashcard app: decks of cards, study mode with Leitner boxes.
The PRD and tickets are in this repo (created by /to-spec and /to-tickets).

## Stack
Next.js (App Router, TypeScript), Tailwind, Supabase Postgres, Vitest.
Deployed on Vercel. Package manager: npm. No AI or paid APIs.

## Commands
npm run dev | npm test | npm run lint | npm run build

## Rules
- One ticket at a time. Show a plan and wait for approval before coding.
- Write tests first for all logic. Never delete or weaken a test to make it pass.
- Secrets only from process.env. Never print or commit .env files.
- SUPABASE_SECRET_KEY is server-only: use it only in server code, never in client components.
- Validate input on the server: card front and back are required, max 200 characters.
- Ask before adding any new npm package.
- Keep files under ~200 lines. Prefer simple, readable code.

## Assignment context (read first in every new session)
Course assessment, about 2 hours. Goal is the engineering process, not the app.
Order: setup, PRD (/grill-me then /to-spec), tickets (/to-tickets), build each ticket with TDD on its own branch, git + GitHub (public repo), Supabase, Vercel deploy, reflection.
Skills: mattpocock-skills (use the /mattpocock-skills:* prefix) and frontend-design. Issue tracker: local markdown files.
Grading: PRD 20, Tickets 10, Tests 20, Git 20, Deploy 20, Reflection 10.
If short on time, cut features, never steps.

## Hard constraints
- Any API key or .env file in the GitHub repo = automatic zero for Git. Check `git status` and history before every push.
- At least 6 meaningful passing tests: correct answer moves up, box 5 stays 5, wrong goes to box 1, study order lowest box first, empty front rejected ("Front is required"), 201-char back rejected.
- At least 6 commits with feat:/fix:/docs:/test:/chore: messages. One branch per ticket (ticket-1, ticket-2...), merged into main.
- Deploy ticket depends only on ticket 1. Deploy early.
- Supabase tables have RLS on with no policies. All DB access is server-side with SUPABASE_SECRET_KEY.
- Out of scope: login, edit/delete decks (delete is a stretch goal), images, import/export, stats, paid services.

## Working style with the user
- State a 2 to 3 line plan before acting and ask before outward-facing actions (push, deploy, creating accounts or repos).
- The user answers /grill-me themselves and must disagree with at least one recommendation. Never answer for them. Reflection answers must reflect what actually happened; keep notes in docs/reflection-notes.md as we go.
- Short responses. No em dashes. Say plainly when something is unknown or failed.
- The user handles all secrets. Never ask them to paste keys into chat.

## Status
- [x] Skills installed (mattpocock-skills 1.3.1, frontend-design)
- [x] .gitignore, CLAUDE.md
- [x] git init + first commit
- [x] setup-matt-pocock-skills
- [x] /grill-me, then /to-spec (PRD)
- [x] /to-tickets
- [x] Supabase project and tables (user creates, keys in .env.local)
- [x] GitHub repo (public) and push
- [x] Tickets 1 to 4 built with tests
- [x] Vercel deploy
- [x] Reflection (5 answers)

## Agent skills

### Issue tracker

Issues and specs are local markdown files under `.scratch/<feature>/`. See `docs/agents/issue-tracker.md`.

### Triage labels

Default five labels (needs-triage, needs-info, ready-for-agent, ready-for-human, wontfix), recorded as a `Status:` line in each ticket file. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: root `GLOSSARY.md` and `docs/adr/`. See `docs/agents/domain.md`.
