# Reflection

1. **Which /grill-me recommendation did you disagree with, and why?**
   I did not disagree with any. I accepted all 8 recommendations, and when I was asked to push back on one, I still agreed with all of them.

2. **What did you cut from scope, and why?**
   Login and per-user decks, editing and deleting cards, deck delete (kept as a stretch ticket), stats, images, import/export, typed-answer checking and time-based scheduling. None of them is needed to show the Leitner logic, and the time budget was 2 hours.

3. **Name one bug or mistake that a test or git diff caught (or would have caught).**
   `npm run build` failed because the home page queried the database at build time with no env vars, and Next 16 rejected `force-dynamic`, so I moved the query into a request-time component. A real insert also caught "permission denied for table decks" (a missing grant to `service_role`), which my unit tests could not catch because they never touch the database.

4. **What's the difference between your CLAUDE.md rules and a skill like tdd?**
   CLAUDE.md holds standing project rules that always apply, such as never commit secrets, a 200-character limit and asking before installing packages. A skill is a reusable procedure for one kind of job, like red-green-refactor, used when that job comes up.

5. **Why must .env.local never be committed, and where do the keys live in production?**
   It holds the Supabase secret key, which bypasses row level security and gives full read and write access to the database, and a public repo exposes it to everyone. In production the keys live in Vercel's Environment Variables, set in its dashboard and read only by server code.
