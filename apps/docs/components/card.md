# Card

Surface for grouped content.

<div class="ui-doc-preview">
<article class="ui-card" data-variant="elevated"><span class="ui-badge">Portable</span><h2>Card title</h2><p>Compose this surface with semantic content.</p></article>
</div>

## Installation and imports

```ts
import "@webstyle/css";
import { Card } from "@webstyle/react";
```

## Plain HTML

```html
<article class="ui-card" data-variant="elevated">
  <span class="ui-badge">Portable</span>
  <h2>Card title</h2>
  <p>Compose this surface with semantic content.</p>
</article>
```

## React

`<Card />` accepts the corresponding native element props plus documented variants.

## API and variants

Available variants: basic, bordered, elevated, interactive. Public TypeScript options are exported
from the package entry and preserved by adapters.

## CSS custom properties and hooks

--ui-card-background, --ui-card-border, --ui-card-radius, --ui-card-padding. Component classes use
the `ui-` namespace and may be overridden in a later application layer.

## Accessibility and keyboard behavior

Prefer the documented native semantic element, preserve visible focus, and verify accessible names
after customization.

## Performance

No motion runtime is loaded. Use the narrowest CSS and JavaScript entry that fits the page.
