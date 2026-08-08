import { access, readFile, readdir } from "node:fs/promises";

const requiredFiles = [
  "README.md",
  "ARCHITECTURE.md",
  "CONTRIBUTING.md",
  "SECURITY.md",
  "CODE_OF_CONDUCT.md",
  "CHANGELOG.md",
  "docs/ADDING_TEMPLATES.md",
  "docs/MAINTAINERS.md",
  "apps/docs/index.md",
  "apps/docs/getting-started/index.md",
  "apps/docs/getting-started/installation.md",
  "apps/docs/styling/index.md",
  "apps/docs/motion/index.md",
  "apps/docs/templates/index.md",
  "apps/docs/cli/index.md",
  "apps/docs/frameworks/vanilla.md",
  "apps/docs/frameworks/react.md",
  "apps/docs/advanced/accessibility.md",
];

const requiredTemplateCategories = [
  "button",
  "card",
  "input",
  "navigation",
  "modal",
  "hero",
  "motion",
];

const failures = [];

for (const path of requiredFiles) {
  try {
    await access(path);
    const contents = await readFile(path, "utf8");
    if (contents.trim().length < 80) failures.push(`${path} is unexpectedly short`);
  } catch {
    failures.push(`${path} is missing`);
  }
}

for (const category of requiredTemplateCategories) {
  try {
    await access(`templates/${category}`);
  } catch {
    failures.push(`templates/${category} is missing`);
  }
}

const generatedSections = [
  ["apps/docs/components", 16],
  ["apps/docs/templates/catalog", 33],
  ["apps/docs/public/templates", 32],
];

for (const [directory, expectedCount] of generatedSections) {
  try {
    const entries = await readdir(directory, { withFileTypes: true });
    const fileCount = entries.filter((entry) => entry.isFile()).length;
    if (fileCount !== expectedCount) {
      failures.push(`${directory} has ${fileCount} files; expected ${expectedCount}`);
    }
  } catch {
    failures.push(`${directory} is missing`);
  }
}

if (failures.length > 0) {
  console.error(failures.join("\n"));
  process.exitCode = 1;
} else {
  console.log(
    `Validated ${requiredFiles.length} documentation files and ${generatedSections.length} generated sections.`,
  );
}
