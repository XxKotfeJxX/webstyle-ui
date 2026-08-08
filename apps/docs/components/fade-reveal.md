# Fade Reveal

Viewport-driven optional reveal.

<div class="ui-doc-preview">
<div class="ui-doc-demo-surface" data-ui-reveal data-ui-visible>Visible state with a reduced-motion fallback.</div>
</div>

## Installation and imports

```ts
import "@webstyle/css";
import "@webstyle/motion/styles.css";
import { createFadeReveal } from "@webstyle/motion";
```

## Plain HTML

```html
<div class="ui-doc-demo-surface" data-ui-reveal data-ui-visible>
  Visible state with a reduced-motion fallback.
</div>
```

## React

Use the effect in an effect/lifecycle hook and dispose it on cleanup.

## API and variants

Available variants: once, repeating. Public TypeScript options are exported from the package entry
and preserved by adapters.

## CSS custom properties and hooks

--ui-reveal-distance, --ui-reveal-duration. Component classes use the `ui-` namespace and may be
overridden in a later application layer.

## Accessibility and keyboard behavior

The effect resolves to a static result when reduced motion is requested and never conveys meaning
through motion alone.

## Performance

Import this effect by subpath, dispose observers/listeners, and avoid large paint-heavy layers.
