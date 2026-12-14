import { describe, expect, it } from "vitest";
import { nextBox, orderForStudy, validateCard, validateDeck } from "./domain";

describe("validateDeck", () => {
  it("rejects an empty name", () => {
    expect(validateDeck("")).toEqual({ ok: false, error: "Name is required" });
  });

  it("rejects a whitespace-only name", () => {
    expect(validateDeck("   ")).toEqual({ ok: false, error: "Name is required" });
  });

  it("rejects a 101-character name", () => {
    expect(validateDeck("a".repeat(101))).toEqual({
      ok: false,
      error: "Name must be at most 100 characters",
    });
  });

  it("accepts a 100-character name", () => {
    expect(validateDeck("a".repeat(100))).toEqual({ ok: true, value: "a".repeat(100) });
  });

  it("trims surrounding whitespace", () => {
    expect(validateDeck("  Biology  ")).toEqual({ ok: true, value: "Biology" });
  });
});


describe("validateCard", () => {
  it("rejects an empty front with 'Front is required'", () => {
    expect(validateCard("", "answer")).toEqual({ ok: false, error: "Front is required" });
  });

  it("rejects a whitespace-only front", () => {
    expect(validateCard("   ", "answer")).toEqual({ ok: false, error: "Front is required" });
  });

  it("rejects an empty back with 'Back is required'", () => {
    expect(validateCard("question", "")).toEqual({ ok: false, error: "Back is required" });
  });

  it("rejects a 201-character back", () => {
    expect(validateCard("question", "b".repeat(201))).toEqual({
      ok: false,
      error: "Back must be at most 200 characters",
    });
  });

  it("rejects a 201-character front", () => {
    expect(validateCard("f".repeat(201), "answer")).toEqual({
      ok: false,
      error: "Front must be at most 200 characters",
    });
  });

  it("accepts exactly 200 characters on both sides", () => {
    const front = "f".repeat(200);
    const back = "b".repeat(200);
    expect(validateCard(front, back)).toEqual({ ok: true, value: { front, back } });
  });

  it("trims surrounding whitespace", () => {
    expect(validateCard("  Q  ", "  A  ")).toEqual({ ok: true, value: { front: "Q", back: "A" } });
  });
});

describe("nextBox", () => {
  it("moves a correct answer up one box", () => {
    expect(nextBox(1, true)).toBe(2);
    expect(nextBox(3, true)).toBe(4);
    expect(nextBox(4, true)).toBe(5);
  });

  it("keeps a card in box 5 when answered correctly", () => {
    expect(nextBox(5, true)).toBe(5);
  });

  it("sends a wrong answer back to box 1 from any box", () => {
    expect(nextBox(1, false)).toBe(1);
    expect(nextBox(3, false)).toBe(1);
    expect(nextBox(5, false)).toBe(1);
  });
});

describe("orderForStudy", () => {
  const card = (id: string, box: number, created_at: string) => ({ id, box, created_at });

  it("shows the lowest box first", () => {
    const ordered = orderForStudy([
      card("a", 4, "2026-01-01T00:00:00Z"),
      card("b", 1, "2026-01-03T00:00:00Z"),
      card("c", 3, "2026-01-02T00:00:00Z"),
    ]);
    expect(ordered.map((c) => c.id)).toEqual(["b", "c", "a"]);
  });

  it("orders cards in the same box oldest first", () => {
    const ordered = orderForStudy([
      card("new", 2, "2026-03-01T00:00:00Z"),
      card("old", 2, "2026-01-01T00:00:00Z"),
      card("mid", 2, "2026-02-01T00:00:00Z"),
    ]);
    expect(ordered.map((c) => c.id)).toEqual(["old", "mid", "new"]);
  });

  it("does not mutate the input array", () => {
    const input = [card("a", 3, "2026-01-01T00:00:00Z"), card("b", 1, "2026-01-02T00:00:00Z")];
    orderForStudy(input);
    expect(input.map((c) => c.id)).toEqual(["a", "b"]);
  });
});
