# Modal

Focus-managed dialog.

<div class="ui-doc-preview">
<div class="ui-modal">Modal preview</div>
</div>

## Installation and imports

```ts
import "@webstyle/css";
import { Modal } from "@webstyle/react";
```

## Plain HTML

```html
<div class="ui-modal">Modal preview</div>
```

## React

`<Modal />` accepts the corresponding native element props plus documented variants.

## API and variants

Available variants: basic, confirm, form, drawer-style template. Public TypeScript options are
exported from the package entry and preserved by adapters.

## CSS custom properties and hooks

--ui-modal-radius, --ui-modal-size. Component classes use the `ui-` namespace and may be overridden
in a later application layer.

## Accessibility and keyboard behavior

Escape closes, Tab stays within the dialog, initial focus moves inside, and focus returns on close.

## Performance

No motion runtime is loaded. Use the narrowest CSS and JavaScript entry that fits the page.
