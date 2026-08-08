import { copyFile, mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { format } from "prettier";

const docsRoot = resolve(".");
const repositoryRoot = resolve("../..");
const templatesRoot = join(repositoryRoot, "templates");
const markdownOptions = { parser: "markdown", printWidth: 100, proseWrap: "always" };

const components = [
  [
    "button",
    "Button",
    "Primitive action control",
    "default, outline, ghost, soft, gradient",
    "--ui-button-background, --ui-button-color, --ui-button-border, --ui-button-radius",
  ],
  [
    "card",
    "Card",
    "Surface for grouped content",
    "basic, bordered, elevated, interactive",
    "--ui-card-background, --ui-card-border, --ui-card-radius, --ui-card-padding",
  ],
  ["badge", "Badge", "Compact status or category label", "default", "--ui-color-primary"],
  [
    "input",
    "Input",
    "Native form control styling",
    "default, outlined, filled, floating-label template",
    "--ui-input-background, --ui-input-border, --ui-input-radius",
  ],
  ["stack", "Stack", "Vertical layout primitive", "default", "--ui-stack-gap"],
  ["container", "Container", "Centered content-width primitive", "default", "--ui-container-size"],
  [
    "modal",
    "Modal",
    "Focus-managed dialog",
    "basic, confirm, form, drawer-style template",
    "--ui-modal-radius, --ui-modal-size",
  ],
  [
    "accordion",
    "Accordion",
    "Expandable content groups",
    "single, multiple, collapsible",
    "--ui-color-border, --ui-space-4",
  ],
  [
    "dropdown",
    "Dropdown",
    "Anchored action menu",
    "default",
    "--ui-color-surface-raised, --ui-shadow-md",
  ],
  [
    "tabs",
    "Tabs",
    "Keyboard-navigable content views",
    "horizontal, vertical core controller",
    "--ui-color-primary, --ui-color-border",
  ],
  [
    "tooltip",
    "Tooltip",
    "Supplementary pointer and focus description",
    "default",
    "--ui-color-text, --ui-color-background",
  ],
  [
    "fade-reveal",
    "Fade Reveal",
    "Viewport-driven optional reveal",
    "once, repeating",
    "--ui-reveal-distance, --ui-reveal-duration",
  ],
  [
    "text-scramble",
    "Text Scramble",
    "Cancelable character transition",
    "custom characters and duration",
    "inherits text styles",
  ],
  [
    "magnetic-button",
    "Magnetic Button",
    "Pointer-relative transform",
    "custom strength",
    "--ui-magnetic-x, --ui-magnetic-y",
  ],
  [
    "parallax-section",
    "Parallax Section",
    "Frame-throttled scroll depth",
    "custom speed",
    "--ui-parallax-y",
  ],
  [
    "animated-gradient",
    "Animated Gradient",
    "CSS-only background movement",
    "custom duration",
    "--ui-gradient-duration",
  ],
];

const motionIds = new Set([
  "fade-reveal",
  "text-scramble",
  "magnetic-button",
  "parallax-section",
  "animated-gradient",
]);

await mkdir(join(docsRoot, "components"), { recursive: true });
for (const [id, name, description, variants, variables] of components) {
  const motion = motionIds.has(id);
  const html =
    id === "button"
      ? '<button class="ui-button" data-variant="outline">Continue</button>'
      : id === "card"
        ? '<article class="ui-card"><h2>Card title</h2><p>Portable content.</p></article>'
        : `<div class="ui-${id}">${name} preview</div>`;
  const react = motion
    ? `import { create${name.replaceAll(" ", "")} } from "@webstyle/motion";`
    : `import { ${name.replaceAll(" ", "")} } from "@webstyle/react";`;
  const page = `# ${name}\n\n${description}.\n\n<div class="ui-doc-preview">\n${html}\n</div>\n\n## Installation and imports\n\n\`\`\`ts\nimport "@webstyle/css";\n${motion ? 'import "@webstyle/motion/styles.css";\n' : ""}${react}\n\`\`\`\n\n## Plain HTML\n\n\`\`\`html\n${html}\n\`\`\`\n\n## React\n\n${motion ? "Use the effect in an effect/lifecycle hook and dispose it on cleanup." : `\`<${name.replaceAll(" ", "")} />\` accepts the corresponding native element props plus documented variants.`}\n\n## API and variants\n\nAvailable variants: ${variants}. Public TypeScript options are exported from the package entry and preserved by adapters.\n\n## CSS custom properties and hooks\n\n${variables}. Component classes use the \`ui-\` namespace and may be overridden in a later application layer.\n\n## Accessibility and keyboard behavior\n\n${id === "modal" ? "Escape closes, Tab stays within the dialog, initial focus moves inside, and focus returns on close." : id === "tabs" ? "Arrow keys, Home, and End move through tabs; selection and roving tabindex stay synchronized." : motion ? "The effect resolves to a static result when reduced motion is requested and never conveys meaning through motion alone." : "Prefer the documented native semantic element, preserve visible focus, and verify accessible names after customization."}\n\n## Performance\n\n${motion ? "Import this effect by subpath, dispose observers/listeners, and avoid large paint-heavy layers." : "No motion runtime is loaded. Use the narrowest CSS and JavaScript entry that fits the page."}\n`;
  await writeFile(join(docsRoot, "components", `${id}.md`), await format(page, markdownOptions));
}

const records = [];
async function walk(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) await walk(path);
    else if (entry.name === "meta.json")
      records.push({
        directory: dirname(path),
        metadata: JSON.parse(await readFile(path, "utf8")),
      });
  }
}
await walk(templatesRoot);
records.sort((left, right) => left.metadata.id.localeCompare(right.metadata.id));
await mkdir(join(docsRoot, "templates", "catalog"), { recursive: true });
await mkdir(join(docsRoot, "public", "templates"), { recursive: true });

const links = [];
for (const { directory, metadata } of records) {
  const previewName = `${metadata.id}.svg`;
  await copyFile(
    join(directory, metadata.preview),
    join(docsRoot, "public", "templates", previewName),
  );
  const source = await readFile(join(directory, "template.html"), "utf8");
  const page = `# ${metadata.name}\n\n![${metadata.name} preview](/templates/${previewName})\n\n${metadata.description}\n\n- Category: \`${metadata.category}\`\n- Version: \`${metadata.version}\`\n- Frameworks: ${metadata.frameworks.join(", ")}\n- Motion required: ${metadata.requiresMotion ? "yes" : "no"}\n\n## Install\n\n\`\`\`bash\nnpx @webstyle/cli add ${metadata.id}\n\`\`\`\n\n## Markup\n\n\`\`\`html\n${source.trim()}\n\`\`\`\n\n## Styling and accessibility\n\nImport the copied \`styles.css\` after library CSS and edit it as application code. Preserve native semantics, accessible names, focus behavior, and any \`data-ui-*\` behavior hooks. See the copied README for template-specific guidance.\n`;
  await writeFile(
    join(docsRoot, "templates", "catalog", `${metadata.id}.md`),
    await format(page, markdownOptions),
  );
  links.push(`- [${metadata.name}](./${metadata.id}) — ${metadata.description}`);
}
await writeFile(
  join(docsRoot, "templates", "catalog", "index.md"),
  await format(
    `# Template catalog\n\nGenerated from the versioned registry metadata. Preview configuration and descriptions have one source of truth.\n\n${links.join("\n")}\n`,
    markdownOptions,
  ),
);
console.log(`Generated ${components.length} component pages and ${records.length} template pages.`);
