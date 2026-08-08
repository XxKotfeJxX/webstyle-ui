# @webstyle/core

Framework-independent state and accessible DOM controllers for WebStyle UI. Imports are SSR-safe:
DOM behavior starts only when an adapter calls `connect`.

```ts
import { createModal } from "@webstyle/core/modal";

const modal = createModal();
const disconnect = modal.connect({ content, trigger });
modal.setOpen(true);
```

Use `@webstyle/elements` for Custom Elements or `@webstyle/react` for React wrappers. Styling is
provided separately by `@webstyle/css`. Full API and accessibility notes live in the documentation
application.
