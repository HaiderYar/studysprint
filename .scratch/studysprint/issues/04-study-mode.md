# 04: Study mode

**What to build:** A learner starts a study session on a deck. Cards come ordered by box ascending, then oldest first, computed once at session start. They see the front, flip to the back, then mark "Got it" or "Missed it". A correct answer moves the card up one box (max 5), a wrong answer sends it to box 1, and the new box is saved on the server. Each card is shown once, with a progress count and a Done screen with a link back to the deck. An empty deck shows "Add cards first" instead of a session.

**Blocked by:** 03.

**Status:** ready-for-agent

- [x] Tests written first: correct moves up one box, box 5 stays 5, wrong goes to box 1, study order is lowest box first then oldest first
- [ ] Study page steps through the ordered list once
- [ ] Answers persist; the box is correct after a refresh
- [ ] Done screen appears after the last card
- [ ] Empty deck shows "Add cards first"
- [x] `npm test`, `npm run lint` and `npm run build` pass
