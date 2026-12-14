export type Validation = { ok: true; value: string } | { ok: false; error: string };

export const DECK_NAME_MAX = 100;

export function validateDeck(name: string): Validation {
  const value = name.trim();
  if (value.length === 0) return { ok: false, error: "Name is required" };
  if (value.length > DECK_NAME_MAX) {
    return { ok: false, error: `Name must be at most ${DECK_NAME_MAX} characters` };
  }
  return { ok: true, value };
}

export const CARD_TEXT_MAX = 200;

export type CardValidation =
  | { ok: true; value: { front: string; back: string } }
  | { ok: false; error: string };

export function validateCard(front: string, back: string): CardValidation {
  const f = front.trim();
  const b = back.trim();
  if (f.length === 0) return { ok: false, error: "Front is required" };
  if (b.length === 0) return { ok: false, error: "Back is required" };
  if (f.length > CARD_TEXT_MAX) {
    return { ok: false, error: `Front must be at most ${CARD_TEXT_MAX} characters` };
  }
  if (b.length > CARD_TEXT_MAX) {
    return { ok: false, error: `Back must be at most ${CARD_TEXT_MAX} characters` };
  }
  return { ok: true, value: { front: f, back: b } };
}
