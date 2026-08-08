# Animated Gradient Motion

![Animated Gradient Motion preview](/templates/animated-gradient.svg)

Editable animated-gradient motion template with semantic markup and documented styling hooks.

- Category: `motion`
- Version: `1.0.0`
- Frameworks: html, react
- Motion required: yes

## Install

```bash
npx @webstyle/cli add animated-gradient
```

## Markup

```html
<section
  class="ui-card ui-template-motion ui-template-animated-gradient"
  data-demo="animated-gradient"
>
  <span class="ui-badge">Motion</span>
  <h2 data-ui-motion-target>Animated Gradient</h2>
  <p>Motion enhances hierarchy while preserving a static reduced-motion experience.</p>
  <button class="ui-button" data-ui-motion-action>Replay effect</button>
</section>
```

## Styling and accessibility

Import the copied `styles.css` after library CSS and edit it as application code. Preserve native
semantics, accessible names, focus behavior, and any `data-ui-*` behavior hooks. See the copied
README for template-specific guidance.
