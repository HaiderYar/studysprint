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

export const MAX_BOX = 5;

// Leitner rule: correct moves up one box (capped at 5), wrong goes back to box 1.
export function nextBox(box: number, correct: boolean): number {
  return correct ? Math.min(box + 1, MAX_BOX) : 1;
}

// Study order: lowest box first, then oldest card first. Returns a new array.
export function orderForStudy<T extends { box: number; created_at: string }>(cards: T[]): T[] {
  return [...cards].sort(
    (a, b) => a.box - b.box || Date.parse(a.created_at) - Date.parse(b.created_at),
  );
}
