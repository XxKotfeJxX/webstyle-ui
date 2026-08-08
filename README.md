# WebStyle UI

WebStyle UI is a framework-agnostic, override-first library for CSS utilities, accessible
components, portable templates, and optional motion effects. `WebStyle UI`, the `@webstyle/*`
package scope, and the `ui-` CSS prefix are pre-release names that can be changed centrally.

> **Status:** active pre-release development. APIs are not stable yet.

## Principles

- Framework-independent behavior is shared by plain HTML, Custom Elements, and React.
- CSS cascade layers, custom properties, and low-specificity selectors keep overrides easy.
- Motion is optional and tree-shakeable.
- Templates become editable application code when copied locally.
- Registry and CLI boundaries treat remote content as untrusted input.

## Installation

Published packages will support pnpm, npm, and browser-ready CDN assets. During development:

```bash
git clone https://github.com/XxKotfeJxX/webstyle-ui.git
cd webstyle-ui
corepack enable
pnpm install
pnpm dev
```

## Plain HTML

```html
<link rel="stylesheet" href="https://cdn.example.com/webstyle-ui.css" />
<script type="module" src="https://cdn.example.com/webstyle-ui.js"></script>

<ui-card>
  <button class="ui-button">Save</button>
</ui-card>
```

## React

```tsx
import "@webstyle/css";
import { Button, Modal } from "@webstyle/react";
```

## Development

The project uses pnpm workspaces, strict TypeScript, Turborepo, ESLint, Stylelint, Prettier, Vitest,
and Playwright. Run `pnpm check` before requesting review. See [CONTRIBUTING.md](CONTRIBUTING.md)
and [ARCHITECTURE.md](ARCHITECTURE.md).

The documentation application lives in `apps/docs` and is deployed to
[GitHub Pages](https://xxkotfejxx.github.io/webstyle-ui/).

Run the integration surfaces independently:

```bash
pnpm --filter @webstyle/playground dev
pnpm --filter @webstyle/example-vanilla dev
pnpm --filter @webstyle/example-react dev
pnpm test:e2e
```

## License

[MIT](LICENSE)
