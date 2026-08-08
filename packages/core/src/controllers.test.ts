import { describe, expect, it, vi } from "vitest";

import { AccordionController } from "./accordion";
import { DisclosureController } from "./disclosure";
import { ModalController } from "./modal";
import { TabsController } from "./tabs";

describe("DisclosureController", () => {
  it("publishes typed state transitions and ignores duplicates", () => {
    const listener = vi.fn();
    const controller = new DisclosureController();
    controller.subscribe(listener);
    controller.setOpen(true, "trigger");
    controller.setOpen(true);
    expect(listener).toHaveBeenCalledOnce();
    expect(listener).toHaveBeenCalledWith({ open: true, previousOpen: false, reason: "trigger" });
  });
});

describe("ModalController", () => {
  it("handles Escape and restores focus", () => {
    const trigger = document.createElement("button");
    const content = document.createElement("section");
    const close = document.createElement("button");
    content.append(close);
    document.body.append(trigger, content);
    trigger.focus();

    const controller = new ModalController();
    controller.connect({ content, trigger });
    controller.setOpen(true);
    expect(document.activeElement).toBe(close);

    content.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
    expect(controller.open).toBe(false);
    expect(document.activeElement).toBe(trigger);
    controller.disconnect();
  });
});

describe("selection controllers", () => {
  it("enforces a single non-collapsible accordion item", () => {
    const accordion = new AccordionController({ collapsible: false, defaultValue: ["one"] });
    accordion.toggle("one");
    expect(accordion.isExpanded("one")).toBe(true);
    accordion.toggle("two");
    expect([...accordion.value]).toEqual(["two"]);
  });

  it("wraps tab keyboard navigation", () => {
    const tabs = new TabsController({ defaultValue: "one" });
    expect(tabs.nextIndex(0, 3, "ArrowLeft")).toBe(2);
    expect(tabs.nextIndex(2, 3, "ArrowRight")).toBe(0);
  });
});
