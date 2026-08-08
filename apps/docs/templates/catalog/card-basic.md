# Basic Card

![Basic Card preview](/templates/card-basic.svg)

Editable basic card template with semantic markup and documented styling hooks.

- Category: `card`
- Version: `1.0.0`
- Frameworks: html, react
- Motion required: no

## Install

```bash
npx @webstyle/cli add card-basic
```

## Markup

```html
<article class="ui-card ui-template-card-basic" data-variant="basic">
  <span class="ui-badge">Basic</span>
  <h2>Portable card</h2>
  <p class="ui-text-muted">Editable content with semantic markup and override-friendly styles.</p>
  <a class="ui-button" href="#details">View details</a>
</article>
```

## Styling and accessibility

Import the copied `styles.css` after library CSS and edit it as application code. Preserve native
semantics, accessible names, focus behavior, and any `data-ui-*` behavior hooks. See the copied
README for template-specific guidance.
