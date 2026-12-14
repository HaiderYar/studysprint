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
