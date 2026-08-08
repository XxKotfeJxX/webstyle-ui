# Design tokens and cascade layers

WebStyle uses semantic tokens such as `--ui-color-primary`, `--ui-color-surface`, `--ui-color-text`,
`--ui-radius-md`, `--ui-space-4`, and `--ui-shadow-md`. Raw values stay in the token layer instead
of being repeated across components.

The stable order is reset, tokens, base, components, utilities, and motion. Importing the main CSS
entry declares that order before importing rules. Application CSS can then win predictably:

```css
@layer app {
  .ui-card {
    --ui-card-radius: 2rem;
  }
}
```

Utilities include visually hidden content, flow, cluster, and muted text helpers. Component classes
remain namespaced under `ui-`.
