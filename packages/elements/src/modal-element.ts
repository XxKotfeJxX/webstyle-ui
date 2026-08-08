import { createModal, type ModalController } from "@webstyle/core/modal";

export function registerModalElement(registry: CustomElementRegistry = customElements): void {
  if (registry.get("ui-modal")) return;

  registry.define(
    "ui-modal",
    class extends HTMLElement {
      static get observedAttributes(): string[] {
        return ["open"];
      }

      #controller: ModalController | undefined;
      #disconnect: (() => void) | undefined;

      connectedCallback(): void {
        queueMicrotask(() => this.#connect());
      }

      #connect(): void {
        if (!this.isConnected || this.#disconnect) return;
        this.classList.add("ui-modal");
        const content = this.querySelector<HTMLElement>("[data-ui-modal-content]");
        if (!content) throw new Error("<ui-modal> requires [data-ui-modal-content]");
        content.classList.add("ui-modal__content");
        content.tabIndex ||= -1;

        const triggerId = this.getAttribute("trigger");
        const trigger = triggerId ? document.getElementById(triggerId) : undefined;
        const controller = createModal({
          defaultOpen: this.hasAttribute("open"),
          onOpenChange: ({ open }) => this.toggleAttribute("open", open),
        });
        const disconnectController = controller.connect(
          trigger ? { content, trigger } : { content },
        );

        const onClick = (event: Event): void => {
          const target = event.target;
          if (!(target instanceof Element)) return;
          if (target.closest("[data-ui-modal-close]")) controller.setOpen(false, "trigger");
          if (target.matches("[data-ui-modal-backdrop]")) controller.setOpen(false, "outside");
        };

        this.addEventListener("click", onClick);
        this.#controller = controller;
        this.#disconnect = () => {
          disconnectController();
          this.removeEventListener("click", onClick);
        };
      }

      disconnectedCallback(): void {
        this.#disconnect?.();
        this.#disconnect = undefined;
        this.#controller = undefined;
      }

      attributeChangedCallback(name: string): void {
        if (name === "open") this.#controller?.setOpen(this.hasAttribute("open"));
      }

      show(): void {
        this.#controller?.setOpen(true);
      }

      close(): void {
        this.#controller?.setOpen(false);
      }
    },
  );
}
