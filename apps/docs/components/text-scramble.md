# Text Scramble

Cancelable character transition.

<div class="ui-doc-preview">
<div class="ui-text-scramble">Text Scramble preview</div>
</div>

## Installation and imports

```ts
import "@webstyle/css";
import "@webstyle/motion/styles.css";
import { createTextScramble } from "@webstyle/motion";
```

## Plain HTML

```html
<div class="ui-text-scramble">Text Scramble preview</div>
```

## React

Use the effect in an effect/lifecycle hook and dispose it on cleanup.

## API and variants

Available variants: custom characters and duration. Public TypeScript options are exported from the
package entry and preserved by adapters.

## CSS custom properties and hooks

inherits text styles. Component classes use the `ui-` namespace and may be overridden in a later
application layer.

## Accessibility and keyboard behavior

The effect resolves to a static result when reduced motion is requested and never conveys meaning
through motion alone.

## Performance

Import this effect by subpath, dispose observers/listeners, and avoid large paint-heavy layers.
