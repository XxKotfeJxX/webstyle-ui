# Input

Native form control styling.

<div class="ui-doc-preview">
<div class="ui-input">Input preview</div>
</div>

## Installation and imports

```ts
import "@webstyle/css";
import { Input } from "@webstyle/react";
```

## Plain HTML

```html
<div class="ui-input">Input preview</div>
```

## React

`<Input />` accepts the corresponding native element props plus documented variants.

## API and variants

Available variants: default, outlined, filled, floating-label template. Public TypeScript options
are exported from the package entry and preserved by adapters.

## CSS custom properties and hooks

--ui-input-background, --ui-input-border, --ui-input-radius. Component classes use the `ui-`
namespace and may be overridden in a later application layer.

## Accessibility and keyboard behavior

Prefer the documented native semantic element, preserve visible focus, and verify accessible names
after customization.

## Performance

No motion runtime is loaded. Use the narrowest CSS and JavaScript entry that fits the page.
