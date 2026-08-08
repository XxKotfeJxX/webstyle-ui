import { defineConfig } from "tsup";

export default defineConfig({
  clean: true,
  dts: true,
  entry: {
    accordion: "src/accordion.ts",
    disclosure: "src/disclosure.ts",
    index: "src/index.ts",
    modal: "src/modal.ts",
    tabs: "src/tabs.ts",
  },
  format: ["esm"],
  sourcemap: true,
  splitting: true,
  target: "es2022",
});
