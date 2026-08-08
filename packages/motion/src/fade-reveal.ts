import { prefersReducedMotion } from "./preferences";

export interface FadeRevealOptions {
  once?: boolean;
  rootMargin?: string;
  threshold?: number;
}

/** Marks an element visible when it enters the viewport; CSS owns the animation. */
export function createFadeReveal(
  element: HTMLElement,
  options: FadeRevealOptions = {},
): () => void {
  element.dataset.uiReveal = "";
  const view = element.ownerDocument.defaultView;
  if (prefersReducedMotion(view) || !view?.IntersectionObserver) {
    element.dataset.uiVisible = "";
    return () => undefined;
  }

  const observer = new view.IntersectionObserver(
    ([entry]) => {
      if (!entry) return;
      element.toggleAttribute("data-ui-visible", entry.isIntersecting);
      if (entry.isIntersecting && (options.once ?? true)) observer.disconnect();
    },
    { rootMargin: options.rootMargin ?? "0px 0px -10%", threshold: options.threshold ?? 0.1 },
  );
  observer.observe(element);
  return () => observer.disconnect();
}
