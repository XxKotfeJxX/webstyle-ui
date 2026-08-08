# Split Hero

![Split Hero preview](/templates/hero-split.svg)

Editable split hero template with semantic markup and documented styling hooks.

- Category: `hero`
- Version: `1.0.0`
- Frameworks: html, react
- Motion required: no

## Install

```bash
npx @webstyle/cli add hero-split
```

## Markup

```html
<section class="ui-template-hero-split">
  <div class="ui-stack">
    <span class="ui-badge">Framework independent</span>
    <h1>Build interfaces without giving up control.</h1>
    <p>Useful defaults, portable behavior, and local templates you can own.</p>
    <div class="ui-cluster">
      <a class="ui-button" href="#start">Get started</a
      ><a class="ui-button" data-variant="ghost" href="#docs">Read docs</a>
    </div>
  </div>
  <div class="ui-template-visual" role="img" aria-label="Abstract interface preview"></div>
</section>
```

## Styling and accessibility

Import the copied `styles.css` after library CSS and edit it as application code. Preserve native
semantics, accessible names, focus behavior, and any `data-ui-*` behavior hooks. See the copied
README for template-specific guidance.
