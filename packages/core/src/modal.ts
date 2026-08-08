import type { Dispose } from "@webstyle/shared";

import { DisclosureController, type DisclosureOptions, type DisclosureReason } from "./disclosure";
import { getFocusableElements, trapTabKey } from "./focus";

export interface ModalConnection {
  content: HTMLElement;
  initialFocus?: HTMLElement;
  trigger?: HTMLElement;
}

/** Owns modal state, focus restoration, Escape handling, and a contained Tab sequence. */
export class ModalController extends DisclosureController {
  #disconnect: Dispose | undefined;

  connect(connection: ModalConnection): Dispose {
    this.#disconnect?.();
    const { content, initialFocus, trigger } = connection;
    const previouslyFocused = content.ownerDocument.activeElement;

    const render = (open: boolean, reason: DisclosureReason): void => {
      content.hidden = !open;
      content.setAttribute("aria-modal", "true");
      if (!content.hasAttribute("role")) content.setAttribute("role", "dialog");
      if (open) {
        (initialFocus ?? getFocusableElements(content).at(0) ?? content).focus();
      } else if (reason !== "api" || previouslyFocused !== content.ownerDocument.body) {
        const returnTarget = trigger ?? previouslyFocused;
        if (returnTarget instanceof HTMLElement) returnTarget.focus();
      }
    };

    const onKeyDown = (event: KeyboardEvent): void => {
      if (!this.open) return;
      if (event.key === "Escape") {
        event.preventDefault();
        this.setOpen(false, "escape");
        return;
      }
      trapTabKey(event, content);
    };

    const unsubscribe = this.subscribe(({ open, reason }) => render(open, reason));
    content.addEventListener("keydown", onKeyDown);
    render(this.open, "api");

    const disconnect = (): void => {
      unsubscribe();
      content.removeEventListener("keydown", onKeyDown);
      if (this.#disconnect === disconnect) this.#disconnect = undefined;
    };
    this.#disconnect = disconnect;
    return disconnect;
  }

  disconnect(): void {
    this.#disconnect?.();
  }
}

export function createModal(options?: DisclosureOptions): ModalController {
  return new ModalController(options);
}
