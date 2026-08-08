# Tabs

Keyboard-navigable content views.

<div class="ui-doc-preview">
<ui-tabs><div class="ui-tabs__list" role="tablist"><button class="ui-tabs__tab" data-ui-tab="overview" role="tab">Overview</button><button class="ui-tabs__tab" data-ui-tab="api" role="tab">API</button></div><div class="ui-tabs__panel" data-ui-tab-panel="overview" role="tabpanel">Framework-independent behavior.</div><div class="ui-tabs__panel" data-ui-tab-panel="api" role="tabpanel">Typed controller contracts.</div></ui-tabs>
</div>

## Installation and imports

```ts
import "@webstyle/css";
import { Tabs } from "@webstyle/react";
```

## Plain HTML

```html
<ui-tabs
  ><div class="ui-tabs__list" role="tablist">
    <button class="ui-tabs__tab" data-ui-tab="overview" role="tab">Overview</button
    ><button class="ui-tabs__tab" data-ui-tab="api" role="tab">API</button>
  </div>
  <div class="ui-tabs__panel" data-ui-tab-panel="overview" role="tabpanel">
    Framework-independent behavior.
  </div>
  <div class="ui-tabs__panel" data-ui-tab-panel="api" role="tabpanel">
    Typed controller contracts.
  </div></ui-tabs
>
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
