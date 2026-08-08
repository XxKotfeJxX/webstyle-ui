# Magnetic Button

Pointer-relative transform.

<div class="ui-doc-preview">
<button class="ui-button" data-ui-magnetic>Move your pointer around me</button>
</div>

## Installation and imports

```ts
import "@webstyle/css";
import "@webstyle/motion/styles.css";
import { createMagneticButton } from "@webstyle/motion";
```

## Plain HTML

```html
<button class="ui-button" data-ui-magnetic>Move your pointer around me</button>
```

## React

Use the effect in an effect/lifecycle hook and dispose it on cleanup.

## API and variants

Available variants: custom strength. Public TypeScript options are exported from the package entry
and preserved by adapters.

## CSS custom properties and hooks

--ui-magnetic-x, --ui-magnetic-y. Component classes use the `ui-` namespace and may be overridden in
a later application layer.

## Accessibility and keyboard behavior

The effect resolves to a static result when reduced motion is requested and never conveys meaning
through motion alone.

## Performance

Import this effect by subpath, dispose observers/listeners, and avoid large paint-heavy layers.
