import "@webstyle/css";
import "@webstyle/motion/styles.css";
import "./styles.css";

import { registerElements } from "@webstyle/elements";
import { createAnimatedGradient, createFadeReveal, createTextScramble } from "@webstyle/motion";

import { nextTheme } from "./theme";

registerElements();

const root = document.documentElement;
const themeToggle = document.querySelector<HTMLButtonElement>("[data-theme-toggle]");
themeToggle?.addEventListener("click", () => {
  const theme = nextTheme(root.dataset.uiTheme);
  root.dataset.uiTheme = theme;
  themeToggle.textContent = theme === "dark" ? "Use light theme" : "Use dark theme";
});

for (const element of document.querySelectorAll<HTMLElement>("[data-demo-reveal]")) {
  createFadeReveal(element, { once: true });
}

const gradient = document.querySelector<HTMLElement>(".ui-playground-gradient");
if (gradient) createAnimatedGradient(gradient);

const scrambleTarget = document.querySelector<HTMLElement>("[data-scramble]");
const scrambleTrigger = document.querySelector<HTMLButtonElement>("[data-scramble-trigger]");
if (scrambleTarget && scrambleTrigger) {
  const text = scrambleTarget.textContent ?? "Motion respects user preferences";
  const scramble = createTextScramble(scrambleTarget);
  scrambleTrigger.addEventListener("click", () => void scramble.start(text));
}
