import { defineConfig } from "tsup";

export default defineConfig({
  clean: true,
  dts: true,
  entry: { auto: "src/auto.ts", index: "src/index.ts" },
  format: ["esm"],
  sourcemap: true,
  splitting: true,
  target: "es2022",
});
