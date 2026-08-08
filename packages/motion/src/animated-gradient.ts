/** Enables the CSS-only animated gradient effect and returns a disposer. */
export function createAnimatedGradient(element: HTMLElement): () => void {
  element.dataset.uiAnimatedGradient = "";
  return () => element.removeAttribute("data-ui-animated-gradient");
}
