# 03: Add cards and view a deck

**What to build:** A learner opens a deck, sees its cards with each card's current box, and adds a card with a front and back. New cards start in box 1. Card validation (front and back required, max 200) runs on the server and joins the domain module. The cards table has RLS on with no policies.

**Blocked by:** 01.

**Status:** ready-for-agent

- [x] Tests written first: empty front rejected with "Front is required", empty back rejected, 201-character back rejected, 200 characters accepted
- [ ] Deck page lists cards with their box
- [ ] Adding a valid card shows it in box 1
- [ ] Invalid input shows an error and keeps the typed text
- [ ] Cards table has RLS on with no policies
- [x] `npm test`, `npm run lint` and `npm run build` pass
