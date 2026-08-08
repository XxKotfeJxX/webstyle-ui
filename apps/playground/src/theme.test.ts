import { describe, expect, it } from "vitest";

import { nextTheme } from "./theme";

describe("playground theme", () => {
  it("toggles from the default and explicit themes", () => {
    expect(nextTheme(undefined)).toBe("dark");
    expect(nextTheme("dark")).toBe("light");
    expect(nextTheme("light")).toBe("dark");
  });
});
