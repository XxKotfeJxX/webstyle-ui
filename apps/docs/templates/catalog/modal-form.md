# Form Modal

![Form Modal preview](/templates/modal-form.svg)

Editable form modal template with semantic markup and documented styling hooks.

- Category: `modal`
- Version: `1.0.0`
- Frameworks: html, react
- Motion required: no

## Install

```bash
npx @webstyle/cli add modal-form
```

## Markup

```html
<button class="ui-button" id="open-modal-form">Open Form modal</button>
<ui-modal class="ui-template-modal-form" trigger="open-modal-form">
  <button class="ui-modal__backdrop" data-ui-modal-backdrop aria-label="Close modal"></button>
  <section class="ui-modal__content" data-ui-modal-content aria-labelledby="modal-form-title">
    <h2 id="modal-form-title">Form dialog</h2>
    <p>Replace this content with application-specific copy.</p>
    <label class="ui-field"
      ><span class="ui-label">Name</span><input class="ui-input" name="name"
    /></label>
    <button class="ui-button" data-ui-modal-close>Done</button>
  </section>
</ui-modal>
```

## Styling and accessibility

Import the copied `styles.css` after library CSS and edit it as application code. Preserve native
semantics, accessible names, focus behavior, and any `data-ui-*` behavior hooks. See the copied
README for template-specific guidance.
