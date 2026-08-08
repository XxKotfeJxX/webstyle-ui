import { TabsController, type TabsOrientation } from "@webstyle/core/tabs";

export function registerTabsElement(registry: CustomElementRegistry = customElements): void {
  if (registry.get("ui-tabs")) return;

  registry.define(
    "ui-tabs",
    class extends HTMLElement {
      #dispose: (() => void) | undefined;

      connectedCallback(): void {
        queueMicrotask(() => this.#connect());
      }

      #connect(): void {
        if (!this.isConnected || this.#dispose) return;
        const tabs = [...this.querySelectorAll<HTMLElement>("[data-ui-tab]")];
        const panels = [...this.querySelectorAll<HTMLElement>("[data-ui-tab-panel]")];
        const firstValue = tabs.at(0)?.dataset.uiTab;
        if (!firstValue) throw new Error("<ui-tabs> requires at least one [data-ui-tab]");
        const orientation = (this.getAttribute("orientation") ?? "horizontal") as TabsOrientation;
        const controller = new TabsController({
          defaultValue: this.getAttribute("value") ?? firstValue,
          orientation,
        });

        const render = (): void => {
          for (const tab of tabs) {
            const selected = tab.dataset.uiTab === controller.value;
            tab.setAttribute("aria-selected", String(selected));
            tab.tabIndex = selected ? 0 : -1;
          }
          for (const panel of panels) panel.hidden = panel.dataset.uiTabPanel !== controller.value;
        };
        const onClick = (event: Event): void => {
          const target = event.target;
          if (!(target instanceof Element)) return;
          const value = target.closest<HTMLElement>("[data-ui-tab]")?.dataset.uiTab;
          if (value) controller.select(value);
        };
        const onKeyDown = (event: KeyboardEvent): void => {
          const index = tabs.indexOf(event.target as HTMLElement);
          if (index < 0) return;
          const next = controller.nextIndex(index, tabs.length, event.key);
          if (next === index) return;
          event.preventDefault();
          const tab = tabs[next];
          if (tab?.dataset.uiTab) {
            controller.select(tab.dataset.uiTab);
            tab.focus();
          }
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
