import { cp, mkdir } from "node:fs/promises";

await mkdir("dist/templates", { recursive: true });
await cp("../../templates", "dist/templates", {
  recursive: true,
  filter: (source) => !source.endsWith("tsconfig.json"),
});
console.log("Bundled official templates for local installation.");
