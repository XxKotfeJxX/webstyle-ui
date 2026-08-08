const primitiveDefinitions = {
  "ui-badge": "ui-badge",
  "ui-card": "ui-card",
  "ui-container": "ui-container",
  "ui-stack": "ui-stack",
} as const;

/** Registers styling-oriented light-DOM elements without hiding consumer markup. */
export function registerPrimitiveElements(registry: CustomElementRegistry = customElements): void {
  for (const [tagName, className] of Object.entries(primitiveDefinitions)) {
    if (registry.get(tagName)) continue;
    registry.define(
      tagName,
      class extends HTMLElement {
        connectedCallback(): void {
          this.classList.add(className);
        }
      },
    );
  }
}
