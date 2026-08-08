# Tooltip

Supplementary pointer and focus description.

<div class="ui-doc-preview">
<ui-tooltip><button class="ui-button" data-ui-tooltip-trigger aria-describedby="docs-tooltip">Focus or hover</button><span id="docs-tooltip" data-ui-tooltip-content>Helpful context</span></ui-tooltip>
</div>

## Installation and imports

```ts
import "@webstyle/css";
import { Tooltip } from "@webstyle/react";
```

## Plain HTML

```html
<ui-tooltip
  ><button class="ui-button" data-ui-tooltip-trigger aria-describedby="docs-tooltip">
    Focus or hover</button
  ><span id="docs-tooltip" data-ui-tooltip-content>Helpful context</span></ui-tooltip
>
```

## React

`<Tooltip />` accepts the corresponding native element props plus documented variants.

## API and variants

Available variants: default. Public TypeScript options are exported from the package entry and
preserved by adapters.

## CSS custom properties and hooks

--ui-color-text, --ui-color-background. Component classes use the `ui-` namespace and may be
overridden in a later application layer.

## Accessibility and keyboard behavior

Prefer the documented native semantic element, preserve visible focus, and verify accessible names
after customization.

## Performance

No motion runtime is loaded. Use the narrowest CSS and JavaScript entry that fits the page.
