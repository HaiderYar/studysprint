# 01: Deck list and create deck

**What to build:** A learner opens the app, sees all decks, and can create a deck by name. This is the walking skeleton: the Next.js app, the decks table (RLS on, no policies), server-side database access with the server-only secret key, the home screen, and a create-deck form. Deck name is validated on the server (required, max 100). The pure domain module is started here with deck validation.

**Blocked by:** None (can start immediately). The user creates the Supabase project and `.env.local` first.

**Status:** ready-for-agent

- [x] Tests written first: empty deck name rejected, 101 characters rejected, 100 characters accepted
- [x] Home screen lists existing decks
- [x] Creating a deck with a valid name shows it in the list
- [x] Invalid name shows an error and keeps the typed text
- [x] Decks table has RLS on with no policies
- [x] The secret key is used only in server code
- [x] `npm test`, `npm run lint` and `npm run build` pass
