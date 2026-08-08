# Installation and CDN usage

## npm-compatible package managers

```bash
pnpm add @webstyle/css @webstyle/elements
```

```ts
import "@webstyle/css";
import { registerElements } from "@webstyle/elements";

registerElements();
```

React projects install `@webstyle/react`, `react`, and `react-dom`. Motion remains a separate opt-in
package.

## Plain HTML and CDN

Published browser assets will expose an ESM entry and layered stylesheet:

```html
<link rel="stylesheet" href="https://cdn.example.com/@webstyle/css/index.css" />
<script type="module">
  import { registerElements } from "https://cdn.example.com/@webstyle/elements/index.js";
  registerElements();
</script>
```

Exact CDN URLs will be published with the first release; no placeholder URL should be used in
production.
