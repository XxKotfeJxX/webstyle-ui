import { access, readFile } from "node:fs/promises";

const requiredFiles = [
  "README.md",
  "ARCHITECTURE.md",
  "CONTRIBUTING.md",
  "SECURITY.md",
  "CODE_OF_CONDUCT.md",
  "CHANGELOG.md",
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

if (failures.length > 0) {
  console.error(failures.join("\n"));
  process.exitCode = 1;
} else {
  console.log(`Validated ${requiredFiles.length} required documentation files.`);
}
