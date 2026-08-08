# @webstyle/react

Idiomatic React adapters powered by framework-independent `@webstyle/core` controllers.

```tsx
import "@webstyle/css";
import { Button, Modal } from "@webstyle/react";

<Modal open={open} onOpenChange={setOpen}>
  <Modal.Trigger>Open</Modal.Trigger>
  <Modal.Content aria-label="Account settings">
    <Modal.Close>Done</Modal.Close>
  </Modal.Content>
</Modal>;
```

React and React DOM are peer dependencies. The package exports ESM and declarations, does not bundle
CSS, and preserves TypeScript inference for native element props. See the documentation application
for APIs, keyboard behavior, and styling hooks.
