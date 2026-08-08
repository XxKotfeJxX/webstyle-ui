# Themes and overrides

Set global tokens at `:root`, enable dark mode with `data-ui-theme="dark"`, or override a component
hook in an application layer.

```css
:root {
  --ui-color-primary: #ff4d7d;
  --ui-radius-md: 0.875rem;
}

@layer app {
  .ui-card {
    --ui-card-background: color-mix(in srgb, #ff4d7d, white 94%);
    --ui-card-radius: 2rem;
  }
}
```

Use CSS overrides when structure and behavior fit. Copy a template locally when markup, content
hierarchy, or interaction needs to diverge. Local templates are application code and are not
silently updated by package releases.
