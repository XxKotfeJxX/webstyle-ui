# @webstyle/css

Override-first design tokens, reset, base styles, utilities, themes, and component styles.

```js
import "@webstyle/css";
// Or import only the required surface:
import "@webstyle/css/button.css";
```

Library rules use ordered cascade layers and low-specificity selectors. Define application rules
after the library:

```css
@layer app {
  .ui-card {
    --ui-card-radius: 2rem;
  }
}
```

Set `data-ui-theme="dark"` on an ancestor to enable the dark theme. The documentation application
lists all tokens, component variables, and supported styling hooks.
