# Outlined Input

![Outlined Input preview](/templates/input-outlined.svg)

Editable outlined input template with semantic markup and documented styling hooks.

- Category: `input`
- Version: `1.0.0`
- Frameworks: html, react
- Motion required: no

## Install

```bash
npx @webstyle/cli add input-outlined
```

## Markup

```html
<label class="ui-field ui-template-input-outlined">
  <span class="ui-label">Email address</span>
  <input
    class="ui-input"
    data-variant="outlined"
    name="email"
    type="email"
    autocomplete="email"
    required
  />
  <span class="ui-field-message">We only use this for account updates.</span>
</label>
```

## Styling and accessibility

Import the copied `styles.css` after library CSS and edit it as application code. Preserve native
semantics, accessible names, focus behavior, and any `data-ui-*` behavior hooks. See the copied
README for template-specific guidance.
