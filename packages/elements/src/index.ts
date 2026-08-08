export { registerAccordionElement } from "./accordion-element";
export { registerDropdownElement } from "./dropdown-element";
export { registerModalElement } from "./modal-element";
export { registerPrimitiveElements } from "./primitives";
export { registerTabsElement } from "./tabs-element";
export { registerTooltipElement } from "./tooltip-element";

import { registerAccordionElement } from "./accordion-element";
import { registerDropdownElement } from "./dropdown-element";
import { registerModalElement } from "./modal-element";
import { registerPrimitiveElements } from "./primitives";
import { registerTabsElement } from "./tabs-element";
import { registerTooltipElement } from "./tooltip-element";

/** Registers every built-in element. Safe to call more than once for the same registry. */
export function registerElements(registry: CustomElementRegistry = customElements): void {
  registerPrimitiveElements(registry);
  registerAccordionElement(registry);
  registerDropdownElement(registry);
  registerModalElement(registry);
  registerTabsElement(registry);
  registerTooltipElement(registry);
}
