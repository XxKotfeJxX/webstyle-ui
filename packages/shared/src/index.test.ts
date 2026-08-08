import { describe, expect, it } from "vitest";

import { clamp, invariant, isRecord } from "./index";

describe("shared guards", () => {
  it("clamps a number to an inclusive range", () => {
    expect(clamp(12, 0, 10)).toBe(10);
    expect(clamp(-1, 0, 10)).toBe(0);
  });

  it("rejects invalid ranges", () => {
    expect(() => clamp(1, 2, 1)).toThrow(RangeError);
  });

  it("narrows values and identifies records", () => {
    expect(isRecord({ ok: true })).toBe(true);
    expect(isRecord([])).toBe(false);
    expect(() => invariant(null, "missing")).toThrow("missing");
  });
});
