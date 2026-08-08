import { describe, expect, it, vi } from "vitest";

import { createAnimatedGradient } from "./animated-gradient";
import { createFadeReveal } from "./fade-reveal";
import { createTextScramble } from "./text-scramble";

describe("motion effects", () => {
  it("enables and disposes animated gradients", () => {
    const element = document.createElement("div");
    const dispose = createAnimatedGradient(element);
    expect(element.hasAttribute("data-ui-animated-gradient")).toBe(true);
    dispose();
    expect(element.hasAttribute("data-ui-animated-gradient")).toBe(false);
  });

  it("reveals immediately when reduced motion is requested", () => {
    vi.spyOn(window, "matchMedia").mockReturnValue({ matches: true } as MediaQueryList);
    const element = document.createElement("div");
    createFadeReveal(element);
    expect(element.hasAttribute("data-ui-visible")).toBe(true);
  });

  it("completes text changes immediately with reduced motion", async () => {
    vi.spyOn(window, "matchMedia").mockReturnValue({ matches: true } as MediaQueryList);
    const element = document.createElement("span");
    await createTextScramble(element).start("Accessible motion");
    expect(element.textContent).toBe("Accessible motion");
  });
});
