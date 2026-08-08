import { defineConfig } from "vitepress";

const componentNames = [
  ["Button", "button"],
  ["Card", "card"],
  ["Badge", "badge"],
  ["Input", "input"],
  ["Stack", "stack"],
  ["Container", "container"],
  ["Modal", "modal"],
  ["Accordion", "accordion"],
  ["Dropdown", "dropdown"],
  ["Tabs", "tabs"],
  ["Tooltip", "tooltip"],
] as const;

export default defineConfig({
  title: "WebStyle UI",
  description: "Framework-agnostic components and editable templates.",
  base: process.env.DOCS_BASE ?? "/",
  vue: {
    template: {
      compilerOptions: {
        isCustomElement: (tag) => tag.startsWith("ui-"),
      },
    },
  },
  cleanUrls: true,
  lastUpdated: true,
  themeConfig: {
    nav: [
      { text: "Guide", link: "/getting-started/" },
      { text: "Components", link: "/components/button" },
      { text: "Templates", link: "/templates/" },
      { text: "GitHub", link: "https://github.com/XxKotfeJxX/webstyle-ui" },
    ],
    sidebar: [
      {
        text: "Getting Started",
        items: [
          { text: "Introduction", link: "/getting-started/" },
          { text: "Installation and CDN", link: "/getting-started/installation" },
          { text: "Configuration", link: "/getting-started/configuration" },
        ],
      },
      {
        text: "Styling",
        items: [
          { text: "Tokens and layers", link: "/styling/" },
          { text: "Themes and overrides", link: "/styling/overrides" },
        ],
      },
      {
        text: "Components",
        collapsed: true,
        items: componentNames.map(([text, slug]) => ({
          text,
          link: `/components/${slug}`,
        })),
      },
      {
        text: "Motion",
        collapsed: true,
        items: [
          { text: "Introduction", link: "/motion/" },
          { text: "Fade Reveal", link: "/components/fade-reveal" },
          { text: "Text Scramble", link: "/components/text-scramble" },
          { text: "Magnetic Button", link: "/components/magnetic-button" },
          { text: "Parallax Section", link: "/components/parallax-section" },
          { text: "Animated Gradient", link: "/components/animated-gradient" },
        ],
      },
      {
        text: "Templates",
        items: [
          { text: "Overview", link: "/templates/" },
          { text: "Using and copying", link: "/templates/using" },
          { text: "Creating templates", link: "/templates/creating" },
          { text: "Registry", link: "/templates/registry" },
          { text: "Catalog", link: "/templates/catalog/" },
        ],
      },
      {
        text: "CLI and Frameworks",
        items: [
          { text: "CLI commands", link: "/cli/" },
          { text: "Vanilla", link: "/frameworks/vanilla" },
          { text: "React", link: "/frameworks/react" },
        ],
      },
      {
        text: "Advanced",
        items: [
          { text: "Architecture and SSR", link: "/advanced/architecture" },
          { text: "Accessibility", link: "/advanced/accessibility" },
          { text: "Performance and browsers", link: "/advanced/performance" },
        ],
      },
    ],
    socialLinks: [{ icon: "github", link: "https://github.com/XxKotfeJxX/webstyle-ui" }],
  },
});
