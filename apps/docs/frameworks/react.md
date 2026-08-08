# React

React and React DOM are peer dependencies. Components preserve native prop inference and reuse core
controllers.

```tsx
<Modal open={open} onOpenChange={setOpen}>
  <Modal.Trigger>Open</Modal.Trigger>
  <Modal.Content aria-label="Preferences">
    <Modal.Close>Done</Modal.Close>
  </Modal.Content>
</Modal>
```

Import CSS separately. Server rendering does not access the DOM during module evaluation.
