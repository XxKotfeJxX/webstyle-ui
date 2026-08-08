# Container

Centered content-width primitive.

<div class="ui-doc-preview">
<div class="ui-container"><article class="ui-card"><strong>Centered container</strong><p>Content stays readable at every viewport width.</p></article></div>
</div>

## Installation and imports

```ts
import "@webstyle/css";
import { Container } from "@webstyle/react";
```

## Plain HTML

```html
<div class="ui-container">
  <article class="ui-card">
    <strong>Centered container</strong>
    <p>Content stays readable at every viewport width.</p>
  </article>
</div>
```

## React

`<Container />` accepts the corresponding native element props plus documented variants.

## API and variants

Available variants: default. Public TypeScript options are exported from the package entry and
preserved by adapters.

## CSS custom properties and hooks

--ui-container-size. Component classes use the `ui-` namespace and may be overridden in a later
application layer.

## Accessibility and keyboard behavior

Prefer the documented native semantic element, preserve visible focus, and verify accessible names
after customization.

## Performance

No motion runtime is loaded. Use the narrowest CSS and JavaScript entry that fits the page.
