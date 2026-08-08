/** A function that releases a subscription or attached resource. */
export type Dispose = () => void;

/** Restricts a number to an inclusive range. */
export function clamp(value: number, minimum: number, maximum: number): number {
  if (minimum > maximum) throw new RangeError("minimum must not exceed maximum");
  return Math.min(Math.max(value, minimum), maximum);
}

/** Narrows nullable values at package boundaries with a useful error. */
export function invariant<T>(value: T | null | undefined, message: string): asserts value is T {
  if (value == null) throw new Error(message);
}

/** Returns true only for plain record-shaped input. */
export function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
