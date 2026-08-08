import "@webstyle/css";
import "@webstyle/motion/styles.css";
import "./styles.css";

import { registerElements } from "@webstyle/elements";
import { createFadeReveal } from "@webstyle/motion/fade-reveal";

registerElements();

const heading = document.querySelector<HTMLElement>("[data-reveal]");
if (heading) createFadeReveal(heading);
