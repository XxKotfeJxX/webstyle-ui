import type { Dispose } from "@webstyle/shared";

import { Signal } from "./signal";

export type DisclosureReason = "api" | "escape" | "outside" | "trigger";

export interface DisclosureChange {
  open: boolean;
  previousOpen: boolean;
  reason: DisclosureReason;
}

export interface DisclosureOptions {
  defaultOpen?: boolean;
  onOpenChange?: (change: DisclosureChange) => void;
}

/** Framework-neutral open/closed state shared by modal, dropdown, and accordion adapters. */
export class DisclosureController {
  readonly #changes = new Signal<DisclosureChange>();
  readonly #onOpenChange: ((change: DisclosureChange) => void) | undefined;
  #open: boolean;

  constructor(options: DisclosureOptions = {}) {
    this.#open = options.defaultOpen ?? false;
    this.#onOpenChange = options.onOpenChange;
  }

  get open(): boolean {
    return this.#open;
  }

  setOpen(open: boolean, reason: DisclosureReason = "api"): void {
    if (open === this.#open) return;
    const change = { open, previousOpen: this.#open, reason } satisfies DisclosureChange;
    this.#open = open;
    this.#onOpenChange?.(change);
    this.#changes.emit(change);
  }

  toggle(reason: DisclosureReason = "trigger"): void {
    this.setOpen(!this.#open, reason);
  }

  subscribe(listener: (change: DisclosureChange) => void): Dispose {
    return this.#changes.subscribe(listener);
  }
}

export function createDisclosure(options?: DisclosureOptions): DisclosureController {
  return new DisclosureController(options);
}
