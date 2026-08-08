export function registerTooltipElement(registry: CustomElementRegistry = customElements): void {
  if (registry.get("ui-tooltip")) return;

  registry.define(
    "ui-tooltip",
    class extends HTMLElement {
      #dispose: (() => void) | undefined;

      connectedCallback(): void {
        queueMicrotask(() => this.#connect());
      }

      #connect(): void {
        if (!this.isConnected || this.#dispose) return;
        const trigger = this.querySelector<HTMLElement>("[data-ui-tooltip-trigger]");
        const content = this.querySelector<HTMLElement>("[data-ui-tooltip-content]");
        if (!trigger || !content) throw new Error("<ui-tooltip> requires trigger and content");
        content.classList.add("ui-tooltip");
        content.setAttribute("role", "tooltip");
        content.hidden = true;
        const show = (): void => {
          content.hidden = false;
        };
        const hide = (): void => {
          content.hidden = true;
        };
        for (const event of ["mouseenter", "focusin"]) trigger.addEventListener(event, show);
        for (const event of ["mouseleave", "focusout", "keydown"])
          trigger.addEventListener(event, hide);
        this.#dispose = () => {
          for (const event of ["mouseenter", "focusin"]) trigger.removeEventListener(event, show);
          for (const event of ["mouseleave", "focusout", "keydown"])
            trigger.removeEventListener(event, hide);
        };
      }

      disconnectedCallback(): void {
        this.#dispose?.();
        this.#dispose = undefined;
      }
    },
  );
}
