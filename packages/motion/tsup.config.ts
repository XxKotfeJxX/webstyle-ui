import { defineConfig } from "tsup";

export default defineConfig({
  clean: true,
  dts: true,
  entry: {
    "animated-gradient": "src/animated-gradient.ts",
    "fade-reveal": "src/fade-reveal.ts",
    index: "src/index.ts",
    "magnetic-button": "src/magnetic-button.ts",
    parallax: "src/parallax.ts",
    "text-scramble": "src/text-scramble.ts",
  },
  format: ["esm"],
  sourcemap: true,
  splitting: true,
  target: "es2022",
});
