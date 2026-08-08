import { describe, expect, it } from "vitest";

import { parseTemplateMetadata } from "./index";

const valid = {
  schemaVersion: 1,
  name: "Basic Card",
  id: "card-basic",
  category: "card",
  version: "1.0.0",
  description: "An editable basic card template.",
  dependencies: ["@webstyle/css"],
  requiredPackages: { "@webstyle/css": ">=0.0.0" },
  files: ["template.html", "styles.css"],
  tags: ["card"],
  frameworks: ["html", "react"],
  requiresMotion: false,
  preview: "preview.svg",
  documentation: "README.md",
};

describe("template metadata", () => {
  it("parses a versioned entry", () => expect(parseTemplateMetadata(valid).id).toBe("card-basic"));
  it("rejects traversal in file paths", () =>
    expect(() => parseTemplateMetadata({ ...valid, files: ["../../secret"] })).toThrow(
      "unsafe path",
    ));
  it("rejects unsupported schemas", () =>
    expect(() => parseTemplateMetadata({ ...valid, schemaVersion: 2 })).toThrow("schemaVersion"));
});
