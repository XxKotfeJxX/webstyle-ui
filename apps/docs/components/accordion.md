# Accordion

Expandable content groups.

<div class="ui-doc-preview">
<div class="ui-accordion">Accordion preview</div>
</div>

## Installation and imports

```ts
import "@webstyle/css";
import { Accordion } from "@webstyle/react";
```

## Plain HTML

```html
<div class="ui-accordion">Accordion preview</div>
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
