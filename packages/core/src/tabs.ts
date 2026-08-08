import type { Dispose } from "@webstyle/shared";

import { Signal } from "./signal";

export type TabsOrientation = "horizontal" | "vertical";

export interface TabsOptions {
  defaultValue: string;
  orientation?: TabsOrientation;
}

export class TabsController {
  readonly #changes = new Signal<string>();
  readonly orientation: TabsOrientation;
  #value: string;

  constructor(options: TabsOptions) {
    this.#value = options.defaultValue;
    this.orientation = options.orientation ?? "horizontal";
  }

  get value(): string {
    return this.#value;
  }

  select(value: string): void {
    if (value === this.#value) return;
    this.#value = value;
    this.#changes.emit(value);
  }

  nextIndex(current: number, count: number, key: string): number {
    if (count <= 0) return -1;
    const previousKey = this.orientation === "horizontal" ? "ArrowLeft" : "ArrowUp";
    const nextKey = this.orientation === "horizontal" ? "ArrowRight" : "ArrowDown";
    if (key === "Home") return 0;
    if (key === "End") return count - 1;
    if (key === previousKey) return (current - 1 + count) % count;
    if (key === nextKey) return (current + 1) % count;
    return current;
  }

  subscribe(listener: (value: string) => void): Dispose {
    return this.#changes.subscribe(listener);
  }
}
