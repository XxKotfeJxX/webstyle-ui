import { createDisclosure } from "@webstyle/core/disclosure";

export function registerDropdownElement(registry: CustomElementRegistry = customElements): void {
  if (registry.get("ui-dropdown")) return;

  registry.define(
    "ui-dropdown",
    class extends HTMLElement {
      #dispose: (() => void) | undefined;

      connectedCallback(): void {
        queueMicrotask(() => this.#connect());
      }

      #connect(): void {
        if (!this.isConnected || this.#dispose) return;
        this.classList.add("ui-dropdown");
        const trigger = this.querySelector<HTMLElement>("[data-ui-dropdown-trigger]");
        const menu = this.querySelector<HTMLElement>("[data-ui-dropdown-menu]");
        if (!trigger || !menu) throw new Error("<ui-dropdown> requires trigger and menu elements");
        const controller = createDisclosure();
        const render = (): void => {
          trigger.setAttribute("aria-expanded", String(controller.open));
          menu.hidden = !controller.open;
        };
        const onTrigger = (): void => controller.toggle();
        const onDocumentClick = (event: Event): void => {
          if (event.target instanceof Node && !this.contains(event.target)) {
            controller.setOpen(false, "outside");
          }
        };
        const onKeyDown = (event: KeyboardEvent): void => {
          if (event.key === "Escape") controller.setOpen(false, "escape");
        };
        const unsubscribe = controller.subscribe(render);
        trigger.addEventListener("click", onTrigger);
        document.addEventListener("click", onDocumentClick);
        this.addEventListener("keydown", onKeyDown);
        render();
        this.#dispose = () => {
          unsubscribe();
          trigger.removeEventListener("click", onTrigger);
          document.removeEventListener("click", onDocumentClick);
          this.removeEventListener("keydown", onKeyDown);
        };
      }

      disconnectedCallback(): void {
        this.#dispose?.();
        this.#dispose = undefined;
      }
    },
  );
}
