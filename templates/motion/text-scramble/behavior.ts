import { createTextScramble } from "@webstyle/motion";

const target = document.querySelector<HTMLElement>("[data-ui-motion-target]");
if (target) void createTextScramble(target).start(target.textContent ?? "Text scramble");
