const toggle = document.querySelector<HTMLElement>("[data-ui-nav-toggle]");
const list = document.querySelector<HTMLElement>("[data-ui-nav-list]");
toggle?.addEventListener("click", () => {
  const open = toggle.getAttribute("aria-expanded") !== "true";
  toggle.setAttribute("aria-expanded", String(open));
  list?.toggleAttribute("hidden", !open);
});
