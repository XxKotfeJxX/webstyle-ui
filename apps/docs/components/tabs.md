# Tabs

Keyboard-navigable content views.

<div class="ui-doc-preview">
<div class="ui-tabs">Tabs preview</div>
</div>

## Installation and imports

```ts
import "@webstyle/css";
import { Tabs } from "@webstyle/react";
```

## Plain HTML

```html
<div class="ui-tabs">Tabs preview</div>
```

## React

`<Tabs />` accepts the corresponding native element props plus documented variants.

## API and variants

Available variants: horizontal, vertical core controller. Public TypeScript options are exported
from the package entry and preserved by adapters.

## CSS custom properties and hooks

--ui-color-primary, --ui-color-border. Component classes use the `ui-` namespace and may be
overridden in a later application layer.

## Accessibility and keyboard behavior

Arrow keys, Home, and End move through tabs; selection and roving tabindex stay synchronized.

## Performance

No motion runtime is loaded. Use the narrowest CSS and JavaScript entry that fits the page.
