import { readdir, readFile } from "node:fs/promises";
import { describe, expect, it } from "vitest";

describe("documentation content", () => {
  it("contains a complete page for every initial component and effect", async () => {
    const pages = (await readdir("components")).filter((name) => name.endsWith(".md"));
    expect(pages).toHaveLength(16);
    for (const page of pages) {
      const contents = await readFile(`components/${page}`, "utf8");
      expect(contents).toContain("## Accessibility and keyboard behavior");
      expect(contents).toContain("## CSS custom properties and hooks");
      expect(contents).not.toMatch(/>[^<]+ preview<\/div>/);
    }
  });

  it("publishes all generated template pages with previews first", async () => {
    const pages = (await readdir("templates/catalog")).filter((name) => name !== "index.md");
    expect(pages).toHaveLength(32);
    const sample = await readFile(`templates/catalog/${pages[0]}`, "utf8");
    expect(sample.indexOf("![")).toBeLessThan(sample.indexOf("## Markup"));
  });
});
