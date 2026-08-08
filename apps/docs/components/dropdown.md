# Dropdown

Anchored action menu.

<div class="ui-doc-preview">
<ui-dropdown><button class="ui-button" data-ui-dropdown-trigger aria-haspopup="menu">Actions</button><div class="ui-dropdown__menu" data-ui-dropdown-menu role="menu"><button class="ui-dropdown__item" role="menuitem">Duplicate</button><button class="ui-dropdown__item" role="menuitem">Archive</button></div></ui-dropdown>
</div>

## Installation and imports

```ts
import "@webstyle/css";
import { Dropdown } from "@webstyle/react";
```

## Plain HTML

```html
<ui-dropdown
  ><button class="ui-button" data-ui-dropdown-trigger aria-haspopup="menu">Actions</button>
  <div class="ui-dropdown__menu" data-ui-dropdown-menu role="menu">
    <button class="ui-dropdown__item" role="menuitem">Duplicate</button
    ><button class="ui-dropdown__item" role="menuitem">Archive</button>
  </div></ui-dropdown
>
```

## React

`<Dropdown />` accepts the corresponding native element props plus documented variants.

## API and variants

Available variants: default. Public TypeScript options are exported from the package entry and
preserved by adapters.

## CSS custom properties and hooks

--ui-color-surface-raised, --ui-shadow-md. Component classes use the `ui-` namespace and may be
overridden in a later application layer.

## Accessibility and keyboard behavior

Prefer the documented native semantic element, preserve visible focus, and verify accessible names
after customization.

## Performance

No motion runtime is loaded. Use the narrowest CSS and JavaScript entry that fits the page.
