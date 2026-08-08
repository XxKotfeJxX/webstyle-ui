# Navbar Basic Navigation

![Navbar Basic Navigation preview](/templates/navbar-basic.svg)

Editable navbar-basic navigation template with semantic markup and documented styling hooks.

- Category: `navigation`
- Version: `1.0.0`
- Frameworks: html, react
- Motion required: no

## Install

```bash
npx @webstyle/cli add navbar-basic
```

## Markup

```html
<nav class="ui-template-navbar-basic" aria-label="Primary">
  <a class="ui-template-brand" href="/">WebStyle</a>
  <ul data-ui-nav-list>
    <li><a href="#features">Features</a></li>
    <li><a href="#templates">Templates</a></li>
    <li><a href="#about">About</a></li>
  </ul>
</nav>
```

## Styling and accessibility

Import the copied `styles.css` after library CSS and edit it as application code. Preserve native
semantics, accessible names, focus behavior, and any `data-ui-*` behavior hooks. See the copied
README for template-specific guidance.
