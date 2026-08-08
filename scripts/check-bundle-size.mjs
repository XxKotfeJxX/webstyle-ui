import { readdir, stat } from "node:fs/promises";
import { join } from "node:path";

const budgets = new Map([
  ["packages/core/dist", 30_000],
  ["packages/css/dist", 35_000],
  ["packages/elements/dist", 50_000],
  ["packages/react/dist", 30_000],
  ["packages/motion/dist", 40_000],
  ["packages/registry/dist", 20_000],
  ["packages/cli/dist", 50_000],
]);

const runtimeExtensions = new Set([".css", ".js"]);

async function runtimeSize(directory) {
  let size = 0;
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) {
      if (entry.name !== "templates") size += await runtimeSize(path);
      continue;
    }
    const extension = entry.name.slice(entry.name.lastIndexOf("."));
    if (runtimeExtensions.has(extension) && !entry.name.endsWith(".js.map")) {
      size += (await stat(path)).size;
    }
  }
  return size;
}

const failures = [];
for (const [directory, budget] of budgets) {
  const size = await runtimeSize(directory);
  console.log(`${directory}: ${size} / ${budget} bytes`);
  if (size > budget)
    failures.push(`${directory} exceeds its runtime asset budget by ${size - budget} bytes`);
}

if (failures.length > 0) {
  console.error(failures.join("\n"));
  process.exitCode = 1;
}
