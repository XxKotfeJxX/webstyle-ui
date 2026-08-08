import DefaultTheme from "vitepress/theme";
import type { Theme } from "vitepress";
import { defineComponent, h, onMounted } from "vue";
import "@webstyle/css";
import "@webstyle/motion/styles.css";
import "./custom.css";

function enhanceDocument(): void {
  const content = document.querySelector("#VPContent");
  if (content?.querySelector("main")) content.removeAttribute("role");
  else content?.setAttribute("role", "main");
  for (const caret of document.querySelectorAll(
    '.VPSidebarItem .item[role="button"] > .caret[role="button"]',
  )) {
    caret.removeAttribute("role");
    caret.removeAttribute("tabindex");
    caret.setAttribute("aria-hidden", "true");
  }
}

const DocsLayout = defineComponent({
  name: "DocsLayout",
  setup() {
    onMounted(() => {
      enhanceDocument();
      void import("@webstyle/elements/auto");
    });
    return () => h(DefaultTheme.Layout);
  },
});

const theme = {
  extends: DefaultTheme,
  Layout: DocsLayout,
  enhanceApp({ router }): void {
    if (typeof window === "undefined") return;
    const previousAfterRouteChange = router.onAfterRouteChange;
    router.onAfterRouteChange = async (to): Promise<void> => {
      await previousAfterRouteChange?.(to);
      window.setTimeout(enhanceDocument);
    };
  },
} satisfies Theme;

export default theme;
