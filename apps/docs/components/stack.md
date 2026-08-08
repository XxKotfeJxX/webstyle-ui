# Stack

Vertical layout primitive.

<div class="ui-doc-preview">
<div class="ui-stack"><span class="ui-badge">First item</span><span class="ui-badge">Second item</span><span class="ui-badge">Third item</span></div>
</div>

## Installation and imports

```ts
import "@webstyle/css";
import { Stack } from "@webstyle/react";
```

## Plain HTML

```html
<div class="ui-stack">
  <span class="ui-badge">First item</span><span class="ui-badge">Second item</span
  ><span class="ui-badge">Third item</span>
</div>
```

## React

`<Stack />` accepts the corresponding native element props plus documented variants.

## API and variants

Available variants: default. Public TypeScript options are exported from the package entry and
preserved by adapters.

## CSS custom properties and hooks

--ui-stack-gap. Component classes use the `ui-` namespace and may be overridden in a later
application layer.

## Accessibility and keyboard behavior

Prefer the documented native semantic element, preserve visible focus, and verify accessible names
after customization.

## Performance

No motion runtime is loaded. Use the narrowest CSS and JavaScript entry that fits the page.
