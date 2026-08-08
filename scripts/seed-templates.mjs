import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const catalog = {
  button: ["default", "outline", "ghost", "soft", "gradient"],
  card: ["basic", "bordered", "elevated", "interactive", "media-card"],
  input: ["default", "outlined", "filled", "floating-label"],
  navigation: ["navbar-basic", "navbar-centered", "navbar-responsive", "sidebar-basic"],
  modal: ["basic", "confirm", "form", "drawer-style"],
  hero: ["centered", "split", "image", "gradient"],
  motion: [
    "fade-reveal",
    "slide-reveal",
    "text-scramble",
    "parallax",
    "magnetic-button",
    "animated-gradient",
  ],
};

const title = (value) =>
  value
    .split("-")
    .map((part) => part[0].toUpperCase() + part.slice(1))
    .join(" ");
const idFor = (category, variant) => {
  if (category === "navigation" || category === "motion") return variant;
  return `${category}-${variant}`;
};

function templateHtml(category, variant, id) {
  if (category === "button")
    return `<button class="ui-button ui-template-${id}" data-variant="${variant}">${title(variant)} action</button>`;
  if (category === "card")
    return `<article class="ui-card ui-template-${id}" data-variant="${variant}"${variant === "interactive" ? ' data-interactive tabindex="0"' : ""}>\n  <span class="ui-badge">${title(variant)}</span>\n  <h2>Portable card</h2>\n  <p class="ui-text-muted">Editable content with semantic markup and override-friendly styles.</p>\n  <a class="ui-button" href="#details">View details</a>\n</article>`;
  if (category === "input")
    return `<label class="ui-field ui-template-${id}${variant === "floating-label" ? " ui-field--floating" : ""}">\n  <span class="ui-label">Email address</span>\n  <input class="ui-input" data-variant="${variant}" name="email" type="email" autocomplete="email" required />\n  <span class="ui-field-message">We only use this for account updates.</span>\n</label>`;
  if (category === "navigation") {
    const sidebar = variant === "sidebar-basic";
    return `<nav class="ui-template-${variant}" aria-label="Primary">\n  <a class="ui-template-brand" href="/">WebStyle</a>\n  ${variant === "navbar-responsive" ? '<button class="ui-button" data-ui-nav-toggle aria-expanded="false">Menu</button>\n  ' : ""}<ul data-ui-nav-list>\n    <li><a href="#features">Features</a></li>\n    <li><a href="#templates">Templates</a></li>\n    <li><a href="#about">About</a></li>\n  </ul>\n  ${sidebar ? '<a class="ui-button" href="#start">Get started</a>' : ""}\n</nav>`;
  }
  if (category === "modal")
    return `<button class="ui-button" id="open-${id}">Open ${title(variant)} modal</button>\n<ui-modal class="ui-template-${id}" trigger="open-${id}">\n  <button class="ui-modal__backdrop" data-ui-modal-backdrop aria-label="Close modal"></button>\n  <section class="ui-modal__content" data-ui-modal-content aria-labelledby="${id}-title">\n    <h2 id="${id}-title">${title(variant)} dialog</h2>\n    <p>Replace this content with application-specific copy.</p>\n    ${variant === "form" ? '<label class="ui-field"><span class="ui-label">Name</span><input class="ui-input" name="name" /></label>' : ""}\n    <button class="ui-button" data-ui-modal-close>Done</button>\n  </section>\n</ui-modal>`;
  if (category === "hero")
    return `<section class="ui-template-${id}">\n  <div class="ui-stack">\n    <span class="ui-badge">Framework independent</span>\n    <h1>Build interfaces without giving up control.</h1>\n    <p>Useful defaults, portable behavior, and local templates you can own.</p>\n    <div class="ui-cluster"><a class="ui-button" href="#start">Get started</a><a class="ui-button" data-variant="ghost" href="#docs">Read docs</a></div>\n  </div>\n  ${variant === "split" || variant === "image" ? '<div class="ui-template-visual" role="img" aria-label="Abstract interface preview"></div>' : ""}\n</section>`;
  return `<section class="ui-card ui-template-motion ui-template-${id}" data-demo="${variant}">\n  <span class="ui-badge">Motion</span>\n  <h2 data-ui-motion-target>${title(variant)}</h2>\n  <p>Motion enhances hierarchy while preserving a static reduced-motion experience.</p>\n  <button class="ui-button" data-ui-motion-action>Replay effect</button>\n</section>`;
}

function templateCss(category, variant, id) {
  const base = "@layer app.templates {\n";
  if (category === "navigation")
    return `${base}  .ui-template-${id} { --ui-template-accent: var(--ui-color-primary);\n\n    align-items: center; display: ${variant === "sidebar-basic" ? "grid" : "flex"}; gap: var(--ui-space-4); justify-content: space-between; padding: var(--ui-space-4); }\n\n  .ui-template-${id} ul { display: flex; gap: var(--ui-space-4); list-style: none; margin: 0; padding: 0; }\n}\n`;
  if (category === "hero")
    return `${base}  .ui-template-${id} { --ui-template-accent: var(--ui-color-primary);\n\n    align-items: center; background: ${variant === "gradient" ? "linear-gradient(135deg, color-mix(in srgb, var(--ui-color-primary), transparent 75%), var(--ui-color-surface))" : "var(--ui-color-surface)"}; border-radius: var(--ui-radius-lg); display: grid; gap: var(--ui-space-6); grid-template-columns: ${variant === "split" || variant === "image" ? "1fr 1fr" : "minmax(0, 42rem)"}; justify-content: center; padding: clamp(2rem, 8vw, 7rem); }\n\n  .ui-template-${id} h1 { font-size: clamp(2.5rem, 7vw, 5.5rem); line-height: .95; margin: 0; }\n\n  .ui-template-visual { aspect-ratio: 4 / 3; background: linear-gradient(145deg, var(--ui-color-primary), #d84fd8); border-radius: var(--ui-radius-lg); }\n}\n`;
  if (category === "motion")
    return `${base}  .ui-template-${id} { --ui-template-accent: var(--ui-color-primary);\n\n    overflow: hidden; }\n}\n`;
  return `${base}  .ui-template-${id} { --ui-template-accent: var(--ui-color-primary);\n\n    border-radius: var(--ui-radius-lg); }\n}\n`;
}

function behavior(category, variant) {
  if (category === "modal")
    return `import { registerModalElement } from "@webstyle/elements";\n\nregisterModalElement();\n`;
  if (category === "navigation" && variant === "navbar-responsive")
    return `const toggle = document.querySelector<HTMLElement>("[data-ui-nav-toggle]");\nconst list = document.querySelector<HTMLElement>("[data-ui-nav-list]");\ntoggle?.addEventListener("click", () => {\n  const open = toggle.getAttribute("aria-expanded") !== "true";\n  toggle.setAttribute("aria-expanded", String(open));\n  list?.toggleAttribute("hidden", !open);\n});\n`;
  if (category === "motion") {
    const imports = {
      "animated-gradient": "createAnimatedGradient",
      "fade-reveal": "createFadeReveal",
      "magnetic-button": "createMagneticButton",
      parallax: "createParallaxSection",
      "slide-reveal": "createFadeReveal",
      "text-scramble": "createTextScramble",
    };
    const effect = imports[variant];
    return `import { ${effect} } from "@webstyle/motion";\n\nconst target = document.querySelector<HTMLElement>("[data-ui-motion-target]");\nif (target) ${variant === "text-scramble" ? "void " : ""}${effect}(target${variant === "text-scramble" ? ').start(target.textContent ?? "Text scramble")' : ")"};\n`;
  }
  return null;
}

function previewSvg(category, variant) {
  const accent = category === "motion" ? "#d84fd8" : "#7057ff";
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" role="img" aria-labelledby="title desc"><title id="title">${title(variant)} ${category} preview</title><desc id="desc">Stylized preview of the ${variant} template.</desc><rect width="800" height="450" rx="32" fill="#11111a"/><rect x="56" y="56" width="688" height="338" rx="24" fill="#1f1f2d" stroke="#3a3950"/><rect x="96" y="104" width="180" height="22" rx="11" fill="${accent}"/><rect x="96" y="154" width="470" height="34" rx="12" fill="#f5f3ff"/><rect x="96" y="214" width="580" height="14" rx="7" fill="#8e8aa4"/><rect x="96" y="246" width="430" height="14" rx="7" fill="#8e8aa4"/><rect x="96" y="310" width="156" height="52" rx="14" fill="${accent}"/><text x="694" y="370" fill="#b2aec3" font-family="system-ui" font-size="18" text-anchor="end">${category} / ${variant}</text></svg>`;
}

for (const [category, variants] of Object.entries(catalog)) {
  for (const variant of variants) {
    const id = idFor(category, variant);
    const directory = join("templates", category, variant);
    const script = behavior(category, variant);
    const files = [
      "template.html",
      "styles.css",
      "README.md",
      "preview.svg",
      ...(script ? ["behavior.ts"] : []),
    ];
    const meta = {
      schemaVersion: 1,
      name: `${title(variant)} ${title(category)}`,
      id,
      category,
      version: "1.0.0",
      description: `Editable ${variant} ${category} template with semantic markup and documented styling hooks.`,
      dependencies: script
        ? [category === "motion" ? "@webstyle/motion" : "@webstyle/elements"]
        : ["@webstyle/css"],
      requiredPackages: { "@webstyle/css": ">=0.0.0" },
      files,
      tags: [category, ...variant.split("-")],
      frameworks: ["html", "react"],
      requiresMotion: category === "motion",
      preview: "preview.svg",
      documentation: "README.md",
    };
    await mkdir(directory, { recursive: true });
    await writeFile(join(directory, "meta.json"), `${JSON.stringify(meta, null, 2)}\n`);
    await writeFile(join(directory, "template.html"), `${templateHtml(category, variant, id)}\n`);
    await writeFile(join(directory, "styles.css"), templateCss(category, variant, id));
    await writeFile(join(directory, "preview.svg"), `${previewSvg(category, variant)}\n`);
    await writeFile(
      join(directory, "README.md"),
      `# ${meta.name}\n\n${meta.description}\n\n## Usage\n\nCopy every listed file, import \`@webstyle/css\`, and replace the example copy with application content. Preserve semantic elements, accessible names, and documented \`data-ui-*\` behavior hooks. Override \`--ui-*\` custom properties in an application cascade layer.\n\n## Accessibility\n\nTest keyboard navigation, visible focus, zoom, contrast, and reduced motion after customization. Decorative preview shapes are not part of the installed template.\n`,
    );
    if (script) await writeFile(join(directory, "behavior.ts"), script);
  }
}

console.log("Seeded 32 editable templates.");
