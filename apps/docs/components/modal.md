# Modal

Focus-managed dialog.

<div class="ui-doc-preview">
<button class="ui-button" id="docs-modal-trigger">Open modal</button><ui-modal trigger="docs-modal-trigger" aria-labelledby="docs-modal-title"><div class="ui-modal__backdrop" data-ui-modal-backdrop></div><section data-ui-modal-content><h2 id="docs-modal-title">Review changes</h2><p>The dialog traps focus and restores it when closed.</p><button class="ui-button" data-ui-modal-close>Close</button></section></ui-modal>
</div>

## Installation and imports

```ts
import "@webstyle/css";
import { Modal } from "@webstyle/react";
```

## Plain HTML

```html
<button class="ui-button" id="docs-modal-trigger">Open modal</button
><ui-modal trigger="docs-modal-trigger" aria-labelledby="docs-modal-title"
  ><div class="ui-modal__backdrop" data-ui-modal-backdrop></div>
  <section data-ui-modal-content>
    <h2 id="docs-modal-title">Review changes</h2>
    <p>The dialog traps focus and restores it when closed.</p>
    <button class="ui-button" data-ui-modal-close>Close</button>
  </section></ui-modal
>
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
