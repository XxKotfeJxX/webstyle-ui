# Configuration

Run `npx @webstyle/cli init` to create `webstyle.config.json`. It records the local destination and
explicit registry sources. Package APIs do not require global configuration.

```json
{
  "schemaVersion": 1,
  "destination": "src/library",
  "registries": ["official"]
}
```

Use CSS custom properties and `data-ui-theme` for runtime styling configuration. Keep remote
registries opt-in and review copied behavior before shipping it.
