# Interactive Card

![Interactive Card preview](/templates/card-interactive.svg)

Editable interactive card template with semantic markup and documented styling hooks.

- Category: `card`
- Version: `1.0.0`
- Frameworks: html, react
- Motion required: no

## Install

```bash
npx @webstyle/cli add card-interactive
```

## Markup

```html
<article
  class="ui-card ui-template-card-interactive"
  data-variant="interactive"
  data-interactive
  tabindex="0"
>
  <span class="ui-badge">Interactive</span>
  <h2>Portable card</h2>
  <p class="ui-text-muted">Editable content with semantic markup and override-friendly styles.</p>
  <a class="ui-button" href="#details">View details</a>
</article>
```

## Styling and accessibility

Import the copied `styles.css` after library CSS and edit it as application code. Preserve native
semantics, accessible names, focus behavior, and any `data-ui-*` behavior hooks. See the copied
README for template-specific guidance.
