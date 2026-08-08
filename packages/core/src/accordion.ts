import type { Dispose } from "@webstyle/shared";

import { Signal } from "./signal";

export interface AccordionOptions {
  collapsible?: boolean;
  defaultValue?: readonly string[];
  multiple?: boolean;
}

export class AccordionController {
  readonly #changes = new Signal<ReadonlySet<string>>();
  readonly #collapsible: boolean;
  readonly #multiple: boolean;
  #expanded: Set<string>;

  constructor(options: AccordionOptions = {}) {
    this.#collapsible = options.collapsible ?? true;
    this.#multiple = options.multiple ?? false;
    this.#expanded = new Set(options.defaultValue ?? []);
  }

  get value(): ReadonlySet<string> {
    return new Set(this.#expanded);
  }

  isExpanded(value: string): boolean {
    return this.#expanded.has(value);
  }

  toggle(value: string): void {
    const next = new Set(this.#expanded);
    if (next.has(value)) {
      if (!this.#collapsible && next.size === 1) return;
      next.delete(value);
    } else {
      if (!this.#multiple) next.clear();
      next.add(value);
    }
    this.#expanded = next;
    this.#changes.emit(this.value);
  }

  subscribe(listener: (value: ReadonlySet<string>) => void): Dispose {
    return this.#changes.subscribe(listener);
  }
}
