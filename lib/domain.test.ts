import { describe, expect, it } from "vitest";
import { validateDeck } from "./domain";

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

import { validateCard } from "./domain";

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
