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
