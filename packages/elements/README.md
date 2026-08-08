# @webstyle/elements

Light-DOM Custom Elements and progressive enhancement powered by `@webstyle/core`.

```ts
import "@webstyle/css";
import { registerElements } from "@webstyle/elements";

registerElements();
```

```html
<ui-card>
  <span class="ui-badge">New</span>
  <button class="ui-button">Continue</button>
</ui-card>
```

Import `@webstyle/elements/auto` only in browser entry points to register all elements as a side
effect. The main entry is safe to import during SSR because registration is explicit. Elements avoid
Shadow DOM so application cascade layers and local template styles remain effective.
