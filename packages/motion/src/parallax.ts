import { prefersReducedMotion } from "./preferences";

export interface ParallaxOptions {
  speed?: number;
}

export function createParallaxSection(
  element: HTMLElement,
  options: ParallaxOptions = {},
): () => void {
  const view = element.ownerDocument.defaultView;
  if (!view || prefersReducedMotion(view)) return () => undefined;
  const speed = options.speed ?? 0.15;
  let frame = 0;

  const update = (): void => {
    frame = 0;
    const bounds = element.getBoundingClientRect();
    const viewportCenter = view.innerHeight / 2;
    const elementCenter = bounds.top + bounds.height / 2;
    element.style.setProperty(
      "--ui-parallax-y",
      `${((viewportCenter - elementCenter) * speed).toFixed(2)}px`,
    );
  };
  const schedule = (): void => {
    if (!frame) frame = view.requestAnimationFrame(update);
  };
  element.dataset.uiParallax = "";
  view.addEventListener("scroll", schedule, { passive: true });
  view.addEventListener("resize", schedule);
  schedule();
  return () => {
    view.cancelAnimationFrame(frame);
    view.removeEventListener("scroll", schedule);
    view.removeEventListener("resize", schedule);
    element.style.removeProperty("--ui-parallax-y");
  };
}
