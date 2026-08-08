# Button

Primitive action control.

<div class="ui-doc-preview">
<button class="ui-button" data-variant="outline">Continue</button>
</div>

## Installation and imports

```ts
import "@webstyle/css";
import { Button } from "@webstyle/react";
```

## Plain HTML

```html
<button class="ui-button" data-variant="outline">Continue</button>
```

## React

`<Button />` accepts the corresponding native element props plus documented variants.

## API and variants

Available variants: default, outline, ghost, soft, gradient. Public TypeScript options are exported
from the package entry and preserved by adapters.

## CSS custom properties and hooks

--ui-button-background, --ui-button-color, --ui-button-border, --ui-button-radius. Component classes
use the `ui-` namespace and may be overridden in a later application layer.

## Accessibility and keyboard behavior

Prefer the documented native semantic element, preserve visible focus, and verify accessible names
after customization.

## Performance

No motion runtime is loaded. Use the narrowest CSS and JavaScript entry that fits the page.
