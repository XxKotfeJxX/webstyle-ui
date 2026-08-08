# Basic Modal

![Basic Modal preview](/templates/modal-basic.svg)

Editable basic modal template with semantic markup and documented styling hooks.

- Category: `modal`
- Version: `1.0.0`
- Frameworks: html, react
- Motion required: no

## Install

```bash
npx @webstyle/cli add modal-basic
```

## Markup

```html
<button class="ui-button" id="open-modal-basic">Open Basic modal</button>
<ui-modal class="ui-template-modal-basic" trigger="open-modal-basic">
  <button class="ui-modal__backdrop" data-ui-modal-backdrop aria-label="Close modal"></button>
  <section class="ui-modal__content" data-ui-modal-content aria-labelledby="modal-basic-title">
    <h2 id="modal-basic-title">Basic dialog</h2>
    <p>Replace this content with application-specific copy.</p>

    <button class="ui-button" data-ui-modal-close>Done</button>
  </section>
</ui-modal>
```

## Styling and accessibility

Import the copied `styles.css` after library CSS and edit it as application code. Preserve native
semantics, accessible names, focus behavior, and any `data-ui-*` behavior hooks. See the copied
README for template-specific guidance.
