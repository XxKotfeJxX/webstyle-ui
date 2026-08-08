import { createAnimatedGradient } from "@webstyle/motion";

const target = document.querySelector<HTMLElement>("[data-ui-motion-target]");
if (target) createAnimatedGradient(target);
