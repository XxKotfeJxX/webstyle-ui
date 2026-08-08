import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";

const entries = [];
async function walk(directory) {
  for (const item of await readdir(directory, { withFileTypes: true })) {
    const path = join(directory, item.name);
    if (item.isDirectory()) await walk(path);
    else if (item.name === "meta.json") entries.push(JSON.parse(await readFile(path, "utf8")));
  }
}

await walk(resolve("templates"));
entries.sort((left, right) => left.id.localeCompare(right.id));
const index = {
  schemaVersion: 1,
  name: "WebStyle official registry",
  generatedAt: new Date(Number(process.env.SOURCE_DATE_EPOCH ?? 0) * 1000).toISOString(),
  entries,
};
await mkdir("registry", { recursive: true });
await writeFile("registry/index.json", `${JSON.stringify(index, null, 2)}\n`);
console.log(`Generated registry/index.json with ${entries.length} entries.`);
