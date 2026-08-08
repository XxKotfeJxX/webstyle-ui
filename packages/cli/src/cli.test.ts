import { mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, describe, expect, it } from "vitest";

import { initProject } from "./project";
import { assertProjectPath, installTemplate } from "./templates";

const temporaryDirectories: string[] = [];
afterEach(async () =>
  Promise.all(
    temporaryDirectories.splice(0).map((path) => rm(path, { recursive: true, force: true })),
  ),
);

async function fixture(): Promise<{ projectRoot: string; templateRoot: string }> {
  const root = await mkdtemp(join(tmpdir(), "webstyle-cli-"));
  temporaryDirectories.push(root);
  const projectRoot = join(root, "project");
  const templateRoot = join(root, "templates");
  const template = join(templateRoot, "card", "basic");
  await mkdir(projectRoot, { recursive: true });
  await mkdir(template, { recursive: true });
  await writeFile(join(template, "template.html"), "<article>Card</article>\n");
  await writeFile(
    join(template, "meta.json"),
    JSON.stringify({
      schemaVersion: 1,
      name: "Basic Card",
      id: "card-basic",
      category: "card",
      version: "1.0.0",
      description: "An editable card template.",
      dependencies: [],
      requiredPackages: {},
      files: ["template.html"],
      tags: ["card"],
      frameworks: ["html"],
      requiresMotion: false,
      preview: "preview.svg",
      documentation: "README.md",
    }),
  );
  return { projectRoot, templateRoot };
}

describe("CLI safety", () => {
  it("rejects destinations outside the project", async () => {
    const { projectRoot } = await fixture();
    expect(() => assertProjectPath(projectRoot, "../../escape")).toThrow("outside the project");
  });

  it("installs editable files and never overwrites by default", async () => {
    const options = { ...(await fixture()), id: "card-basic" };
    const created = await installTemplate(options);
    expect(created).toEqual(["src/library/card-basic/template.html"]);
    expect(await readFile(join(options.projectRoot, created[0] ?? ""), "utf8")).toContain("Card");
    await expect(installTemplate(options)).rejects.toThrow("already exists");
  });

  it("initializes configuration without replacing existing settings", async () => {
    const { projectRoot } = await fixture();
    await initProject(projectRoot);
    await expect(initProject(projectRoot)).rejects.toThrow("not overwritten");
  });
});
