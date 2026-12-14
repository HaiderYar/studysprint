<!-- Copy of .scratch/studysprint/spec.md for easy finding. The .scratch copy is the source the skills read. -->

Status: ready-for-agent

# StudySprint MVP spec

## Problem Statement

A learner who wants to memorise facts has no quick, no-signup way to make decks of question/answer cards and drill them so weak cards come up more often. Generic note apps don't prioritise what the learner keeps getting wrong.

## Solution

A small web app. The learner creates decks, adds cards (front = question, back = answer), and studies a deck. Study uses Leitner boxes: new cards start in box 1, a correct answer moves a card up one box (max 5), a wrong answer sends it back to box 1, and lower boxes are shown first. No login: everyone shares one pool of decks.

## User Stories

1. As a learner, I want to see a list of all decks on the home page, so that I can pick one to work on
2. As a learner, I want to create a deck by giving it a name, so that I can group related cards
3. As a learner, I want to be told when I submit an empty deck name, so that I can fix it
4. As a learner, I want to be told when a deck name is longer than 100 characters, so that I can shorten it
5. As a learner, I want to open a deck and see its cards, so that I can review what I have written
6. As a learner, I want to add a card with a front and a back, so that I can build my study material
7. As a learner, I want to see "Front is required" when I leave the front empty, so that I know what to fix
8. As a learner, I want to see an error when the back is empty, so that I never save half a card
9. As a learner, I want to be told when the front or back exceeds 200 characters, so that cards stay short
10. As a learner, I want my typed text kept in the form after a validation error, so that I do not retype it
11. As a learner, I want a new card to start in box 1, so that it is drilled soon
12. As a learner, I want to see each card's current box on the deck page, so that I know my progress
13. As a learner, I want a Study button on a deck, so that I can start a session
14. As a learner, I want to see "Add cards first" instead of a session on an empty deck, so that I am not shown a broken screen
15. As a learner, I want study to show the card front first, so that I try to recall the answer
16. As a learner, I want to flip the card to reveal the back, so that I can check myself
17. As a learner, I want to mark "Got it" or "Missed it" after seeing the back, so that the app learns how I did
18. As a learner, I want a correct answer to move the card up one box, so that I see it less often
19. As a learner, I want a card already in box 5 to stay in box 5 when I get it right, so that the box never overflows
20. As a learner, I want a wrong answer to send the card back to box 1, so that I drill it again soon
21. As a learner, I want cards in lower boxes shown first, so that weak cards get attention first
22. As a learner, I want cards in the same box shown oldest first, so that the order is predictable
23. As a learner, I want each card shown once per session, so that a session has a clear end
24. As a learner, I want a "Done" screen at the end with a way back to the deck, so that I know I finished
25. As a learner, I want my box progress saved between visits, so that I can continue later
26. As a learner, I want to see which card number I am on and how many remain, so that I can pace myself
27. As a learner, I want the app to work on my phone, so that I can study anywhere
28. As a learner, I want a clear message if saving fails, so that I know my answer was not recorded
29. As a visitor, I want the app to need no account, so that I can start immediately
30. As a stretch goal, I want to delete a deck, so that I can remove decks I no longer need

## Implementation Decisions

- One shared global pool of decks and cards. No users, no ownership. Stated limitation: anyone with the URL can add content and shared box progress is shared by everyone.
- Data: a deck has an id, a name and a created time. A card has an id, a deck reference, a front, a back, a box (integer 1 to 5, default 1) and a created time. Deleting a deck, if built, removes its cards.
- Both tables have row level security on and no policies. All database access is server side using the server-only secret key. The key never reaches client code.
- A pure domain module is the single place for rules: card validation (front and back required, max 200, error text "Front is required" for an empty front), deck validation (name required, max 100), next-box calculation (correct goes up one capped at 5, wrong goes to 1), and study ordering (box ascending, then oldest first).
- Validation runs on the server for every create. The client may also show errors but is never trusted.
- Three screens: home (deck list and create deck), deck page (card list with box, add-card form, Study button), study page.
- Study flow: when the session starts the server returns the deck's cards already ordered. The client steps through that fixed list once. Each answer posts to the server, which computes and stores the new box. A card answered mid-session does not reappear in that session.
- Self-graded: the learner flips the card and marks Got it or Missed it. No typed-answer matching.
- Mutations are done with server-side actions, not a public client-to-database path.
- Stack: Next.js (App Router, TypeScript), Tailwind, Supabase Postgres, Vitest, deployed on Vercel. No AI or paid APIs.
- Deploy early: the deploy ticket depends only on the first ticket.

## Testing Decisions

- A good test checks external behaviour (inputs and outputs of the domain module), not how it is implemented.
- One seam: the pure domain module. Tests run in Vitest with no database and no UI.
- Required tests (at least 6): correct answer moves up one box; box 5 stays 5 on correct; wrong answer goes to box 1; study order is lowest box first; empty front rejected with "Front is required"; 201-character back rejected. Extra cases: tie order oldest first, deck name validation, 200-character boundary accepted.
- Tests are written first and never deleted or weakened to pass.
- Known gap: server actions and pages are not covered by automated tests. They are checked manually on the deployed app (create deck, add card, study, refresh and confirm the box persisted).
- Prior art: none, this is a new codebase.

## Acceptance Criteria

1. Saving a card with an empty front shows "Front is required" and saves nothing.
2. Saving a card with an empty back shows "Back is required" and saves nothing.
3. Saving a card whose front or back is 201 characters is rejected with a "must be at most 200 characters" message. Exactly 200 is accepted.
4. Saving a deck with an empty name is rejected. A 101-character name is rejected. A 100-character name is accepted.
5. A new card starts in box 1 and the deck page shows its box.
6. Answering "Got it" on a card in box 2 moves it to box 3.
7. Answering "Got it" on a card in box 5 leaves it in box 5.
8. Answering "Missed it" on a card in any box moves it to box 1.
9. Study order is lowest box first. Cards in the same box are ordered oldest first.
10. A card's new box is still correct after refreshing the page.
11. Opening study on a deck with no cards shows "Add cards first" and no session starts.
12. After the last card of a session, a "Session done" screen shows how many answers were right.
13. A deck created on the live Vercel URL is still listed after a page refresh.
14. A browser cannot read or write the tables directly: both have row level security on with no policies.

## Data Model

Table `decks`:
- `id` uuid, primary key, default random
- `name` text, not null, 1 to 100 characters
- `created_at` timestamptz, default now

Table `cards`:
- `id` uuid, primary key, default random
- `deck_id` uuid, not null, references `decks(id)`, deleted with its deck
- `front` text, not null, 1 to 200 characters
- `back` text, not null, 1 to 200 characters
- `box` integer, not null, default 1, between 1 and 5
- `created_at` timestamptz, default now

Both tables have row level security on and no policies. Only the server, using the secret key, reads and writes them.

## Leitner Rules

- There are 5 boxes, numbered 1 to 5. A new card is in box 1.
- Correct answer: the card moves up one box. A card in box 5 stays in box 5.
- Wrong answer: the card goes back to box 1, from any box.
- Study order: lowest box first. Within a box, oldest card first (by created time).
- One session shows each card once, in the order computed when the session starts. There is no time-based scheduling.

## Out of Scope

Login and users, per-user decks, edit deck, edit card, delete card, images, import/export, statistics, time-based review scheduling, typed-answer checking, shuffle, paid services. Deck delete is a stretch goal only.

## Further Notes

- Course assessment of about 2 hours: process matters more than app polish. If short on time, cut features, never steps.
- Grilling decisions are recorded in `docs/reflection-notes.md`. The deck name limit of 100 was proposed by Claude and accepted without change.
- Hard constraint: no API key or .env file may appear in the GitHub repo or its history.
