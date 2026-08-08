# Vanilla and plain HTML

Import CSS and explicitly register the elements in a browser entry point. Registration is idempotent
and the main module is safe to import during SSR.

```html
<ui-card data-variant="elevated">
  <span class="ui-badge">Vanilla</span>
  <button class="ui-button">Continue</button>
</ui-card>
```

Interactive elements use documented light-DOM `data-ui-*` hooks. Do not remove those hooks when
customizing the internal markup.
