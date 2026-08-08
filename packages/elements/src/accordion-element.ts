import { AccordionController } from "@webstyle/core/accordion";

export function registerAccordionElement(registry: CustomElementRegistry = customElements): void {
  if (registry.get("ui-accordion")) return;

  registry.define(
    "ui-accordion",
    class extends HTMLElement {
      #dispose: (() => void) | undefined;

      connectedCallback(): void {
        queueMicrotask(() => this.#connect());
      }

      #connect(): void {
        if (!this.isConnected || this.#dispose) return;
        this.classList.add("ui-accordion");
        const triggers = [
          ...this.querySelectorAll<HTMLButtonElement>("[data-ui-accordion-trigger]"),
        ];
        const defaultValue = triggers
          .filter((trigger) => trigger.getAttribute("aria-expanded") === "true")
          .map((trigger) => trigger.dataset.uiAccordionTrigger)
          .filter((value): value is string => Boolean(value));
        const controller = new AccordionController({
          collapsible: this.hasAttribute("collapsible"),
          defaultValue,
          multiple: this.hasAttribute("multiple"),
        });

        const render = (): void => {
          for (const trigger of triggers) {
            const value = trigger.dataset.uiAccordionTrigger;
            if (!value) continue;
            const expanded = controller.isExpanded(value);
            trigger.setAttribute("aria-expanded", String(expanded));
            const panelId = trigger.getAttribute("aria-controls");
            if (panelId)
              this.querySelector<HTMLElement>(`#${CSS.escape(panelId)}`)?.toggleAttribute(
                "hidden",
                !expanded,
              );
          }
        };

        const onClick = (event: Event): void => {
          const target = event.target;
          if (!(target instanceof Element)) return;
          const trigger = target.closest<HTMLElement>("[data-ui-accordion-trigger]");
          const value = trigger?.dataset.uiAccordionTrigger;
          if (value) controller.toggle(value);
        };
        const onKeyDown = (event: KeyboardEvent): void => {
          const current = triggers.indexOf(event.target as HTMLButtonElement);
          if (current < 0) return;
          const offset = event.key === "ArrowDown" ? 1 : event.key === "ArrowUp" ? -1 : 0;
          if (!offset) return;
          event.preventDefault();
          triggers[(current + offset + triggers.length) % triggers.length]?.focus();
        };

        const unsubscribe = controller.subscribe(render);
        this.addEventListener("click", onClick);
        this.addEventListener("keydown", onKeyDown);
        render();
        this.#dispose = () => {
          unsubscribe();
          this.removeEventListener("click", onClick);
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
