import { access, readFile } from "node:fs/promises";
import { resolve } from "node:path";

const baseIndex = process.argv.indexOf("--base");
const expectedBase = baseIndex >= 0 ? process.argv[baseIndex + 1] : undefined;

if (!expectedBase?.startsWith("/") || !expectedBase.endsWith("/")) {
  throw new Error("Pass --base as an absolute path with a trailing slash.");
}

const outputDirectory = resolve("apps/docs/.vitepress/dist");
const indexPath = resolve(outputDirectory, "index.html");
const html = await readFile(indexPath, "utf8");
const references = [...html.matchAll(/(?:href|src)="(\/[^"]+)"/g)].map((match) => match[1]);
const applicationAssets = references.filter((reference) =>
  /\.(?:css|js|woff2)(?:\?|$)/.test(reference),
);

if (applicationAssets.length === 0) {
  throw new Error("The generated homepage does not reference any application assets.");
}

const invalidReferences = references.filter(
  (reference) => !reference.startsWith(expectedBase) && !reference.startsWith("//"),
);

if (invalidReferences.length > 0) {
  throw new Error(
    `Generated URLs are outside ${expectedBase}: ${[...new Set(invalidReferences)].join(", ")}`,
  );
}

for (const reference of applicationAssets) {
  const relativePath = reference.slice(expectedBase.length).split("?", 1)[0];
  await access(resolve(outputDirectory, relativePath));
}

console.log(
  `Validated ${applicationAssets.length} homepage assets under the ${expectedBase} deployment base.`,
);
