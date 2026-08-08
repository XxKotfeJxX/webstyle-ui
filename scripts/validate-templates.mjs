import { access, readdir, readFile } from "node:fs/promises";
import { dirname, join, relative, resolve } from "node:path";

const templatesRoot = resolve("templates");
const metadataFiles = [];

async function walk(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) await walk(path);
    else if (entry.name === "meta.json") metadataFiles.push(path);
  }
}

await walk(templatesRoot);
const ids = new Set();
const failures = [];

for (const metaPath of metadataFiles) {
  try {
    const metadata = JSON.parse(await readFile(metaPath, "utf8"));
    if (metadata.schemaVersion !== 1) throw new Error("schemaVersion must be 1");
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(metadata.id)) throw new Error("id must use kebab-case");
    if (ids.has(metadata.id)) throw new Error(`duplicate id ${metadata.id}`);
    ids.add(metadata.id);
    if (!Array.isArray(metadata.files) || metadata.files.length === 0)
      throw new Error("files must not be empty");
    for (const file of metadata.files) {
      const target = resolve(dirname(metaPath), file);
      if (relative(dirname(metaPath), target).startsWith(".."))
        throw new Error(`unsafe file path ${file}`);
      await access(target);
    }
    await access(join(dirname(metaPath), metadata.preview));
    await access(join(dirname(metaPath), metadata.documentation));
  } catch (error) {
    failures.push(
      `${relative(templatesRoot, metaPath)}: ${error instanceof Error ? error.message : String(error)}`,
    );
  }
}

if (metadataFiles.length < 32)
  failures.push(`expected at least 32 templates, found ${metadataFiles.length}`);
if (failures.length) {
  console.error(failures.join("\n"));
  process.exitCode = 1;
} else {
  console.log(
    `Validated ${metadataFiles.length} templates with unique IDs and safe, existing files.`,
  );
}
