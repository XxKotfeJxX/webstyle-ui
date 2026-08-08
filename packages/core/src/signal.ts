import type { Dispose } from "@webstyle/shared";

export type Listener<T> = (value: T) => void;

/** Minimal synchronous signal used by controllers without mutable global state. */
export class Signal<T> {
  readonly #listeners = new Set<Listener<T>>();

  emit(value: T): void {
    for (const listener of this.#listeners) listener(value);
  }

  subscribe(listener: Listener<T>): Dispose {
    this.#listeners.add(listener);
    return () => this.#listeners.delete(listener);
  }
}
