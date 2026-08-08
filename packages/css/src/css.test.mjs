import { readFile } from "node:fs/promises";

import { describe, expect, it } from "vitest";

describe("CSS architecture", () => {
  it("declares the stable cascade order before imports", async () => {
    const css = await readFile(new URL("./index.css", import.meta.url), "utf8");
    expect(css.trimStart()).toMatch(/^@layer library\.reset,/);
  });

  it("provides semantic light and dark tokens", async () => {
    const tokens = await readFile(new URL("./tokens.css", import.meta.url), "utf8");
    const themes = await readFile(new URL("./themes.css", import.meta.url), "utf8");
    expect(tokens).toContain("--ui-color-primary");
    expect(themes).toContain(':is([data-ui-theme="dark"], .ui-theme-dark)');
  });

  it("keeps closed custom-element modals out of the interaction layer", async () => {
    const modal = await readFile(new URL("./components/modal.css", import.meta.url), "utf8");
    expect(modal).toContain("ui-modal:not([open])");
    expect(modal).toContain("display: none");
  });
});
