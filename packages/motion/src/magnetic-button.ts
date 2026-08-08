import { prefersReducedMotion } from "./preferences";

export interface MagneticButtonOptions {
  strength?: number;
}

export function createMagneticButton(
  element: HTMLElement,
  options: MagneticButtonOptions = {},
): () => void {
  const view = element.ownerDocument.defaultView;
  if (prefersReducedMotion(view)) return () => undefined;
  const strength = options.strength ?? 0.2;

  const onPointerMove = (event: PointerEvent): void => {
    const bounds = element.getBoundingClientRect();
    const x = (event.clientX - (bounds.left + bounds.width / 2)) * strength;
    const y = (event.clientY - (bounds.top + bounds.height / 2)) * strength;
    element.style.setProperty("--ui-magnetic-x", `${x.toFixed(2)}px`);
    element.style.setProperty("--ui-magnetic-y", `${y.toFixed(2)}px`);
  };
  const reset = (): void => {
    element.style.removeProperty("--ui-magnetic-x");
    element.style.removeProperty("--ui-magnetic-y");
  };
  element.dataset.uiMagnetic = "";
  element.addEventListener("pointermove", onPointerMove);
  element.addEventListener("pointerleave", reset);
  return () => {
    reset();
    element.removeEventListener("pointermove", onPointerMove);
    element.removeEventListener("pointerleave", reset);
  };
}
