import { beforeAll, describe, expect, it } from "vitest";

import { registerElements } from "./index";

beforeAll(() => registerElements());

describe("custom elements", () => {
  it("enhances card markup in the light DOM", () => {
    const card = document.createElement("ui-card");
    card.innerHTML = "<p>Portable content</p>";
    document.body.append(card);
    expect(card.classList.contains("ui-card")).toBe(true);
    expect(card.shadowRoot).toBeNull();
  });

  it("connects modal state and restores the trigger", async () => {
    document.body.innerHTML = `
      <button id="open-modal">Open</button>
      <ui-modal aria-labelledby="modal-title" trigger="open-modal">
        <div data-ui-modal-backdrop></div>
        <section data-ui-modal-content><h2 id="modal-title">Title</h2><button data-ui-modal-close>Close</button></section>
      </ui-modal>`;
    await new Promise<void>((resolve) => queueMicrotask(resolve));
    const trigger = document.querySelector<HTMLButtonElement>("#open-modal");
    const modal = document.querySelector<HTMLElement>("ui-modal");
    const close = document.querySelector<HTMLButtonElement>("[data-ui-modal-close]");
    const content = document.querySelector<HTMLElement>("[data-ui-modal-content]");
    trigger?.focus();
    trigger?.click();
    expect(modal?.hasAttribute("open")).toBe(true);
    expect(content?.getAttribute("aria-labelledby")).toBe("modal-title");
    expect(document.activeElement).toBe(close);
    close?.click();
    expect(modal?.hasAttribute("open")).toBe(false);
    expect(document.activeElement).toBe(trigger);
  });

  it("supports arrow navigation and tab selection", async () => {
    document.body.innerHTML = `
      <ui-tabs>
        <div role="tablist">
          <button data-ui-tab="one">One</button>
          <button data-ui-tab="two">Two</button>
        </div>
        <section data-ui-tab-panel="one">First</section>
        <section data-ui-tab-panel="two">Second</section>
      </ui-tabs>`;
    await new Promise<void>((resolve) => queueMicrotask(resolve));
    const tabs = [...document.querySelectorAll<HTMLButtonElement>("[data-ui-tab]")];
    tabs[0]?.focus();
    tabs[0]?.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true }));
    expect(tabs[1]?.getAttribute("aria-selected")).toBe("true");
    expect(document.activeElement).toBe(tabs[1]);
  });
});
