# Fade Reveal Motion

![Fade Reveal Motion preview](/templates/fade-reveal.svg)

Editable fade-reveal motion template with semantic markup and documented styling hooks.

- Category: `motion`
- Version: `1.0.0`
- Frameworks: html, react
- Motion required: yes

## Install

```bash
npx @webstyle/cli add fade-reveal
```

## Markup

```html
<section class="ui-card ui-template-motion ui-template-fade-reveal" data-demo="fade-reveal">
  <span class="ui-badge">Motion</span>
  <h2 data-ui-motion-target>Fade Reveal</h2>
  <p>Motion enhances hierarchy while preserving a static reduced-motion experience.</p>
  <button class="ui-button" data-ui-motion-action>Replay effect</button>
</section>
```

## Styling and accessibility

Import the copied `styles.css` after library CSS and edit it as application code. Preserve native
semantics, accessible names, focus behavior, and any `data-ui-*` behavior hooks. See the copied
README for template-specific guidance.
