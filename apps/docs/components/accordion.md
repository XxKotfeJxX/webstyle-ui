# Accordion

Expandable content groups.

<div class="ui-doc-preview">
<ui-accordion collapsible><button class="ui-accordion__trigger" data-ui-accordion-trigger="details" aria-controls="docs-accordion-panel" aria-expanded="true">What is portable behavior?<span aria-hidden="true">+</span></button><div class="ui-accordion__panel" id="docs-accordion-panel">The same controller powers HTML, Custom Elements, and adapters.</div></ui-accordion>
</div>

## Installation and imports

```ts
import "@webstyle/css";
import { Accordion } from "@webstyle/react";
```

## Plain HTML

```html
<ui-accordion collapsible
  ><button
    class="ui-accordion__trigger"
    data-ui-accordion-trigger="details"
    aria-controls="docs-accordion-panel"
    aria-expanded="true"
  >
    What is portable behavior?<span aria-hidden="true">+</span>
  </button>
  <div class="ui-accordion__panel" id="docs-accordion-panel">
    The same controller powers HTML, Custom Elements, and adapters.
  </div></ui-accordion
>
```

## React

`<Accordion />` accepts the corresponding native element props plus documented variants.

## API and variants

Available variants: single, multiple, collapsible. Public TypeScript options are exported from the
package entry and preserved by adapters.

## CSS custom properties and hooks

--ui-color-border, --ui-space-4. Component classes use the `ui-` namespace and may be overridden in
a later application layer.

## Accessibility and keyboard behavior

Prefer the documented native semantic element, preserve visible focus, and verify accessible names
after customization.

## Performance

No motion runtime is loaded. Use the narrowest CSS and JavaScript entry that fits the page.
