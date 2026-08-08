import { defineConfig } from "tsup";

export default defineConfig({
  banner: { js: "#!/usr/bin/env node" },
  clean: true,
  dts: true,
  entry: { bin: "src/bin.ts", index: "src/index.ts" },
  format: ["esm"],
  sourcemap: true,
  splitting: true,
  target: "node20",
});
