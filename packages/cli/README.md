# @webstyle/cli

Copies official or explicitly configured templates into application-owned local source.

```bash
npx @webstyle/cli init
npx @webstyle/cli list
npx @webstyle/cli add card
npx @webstyle/cli add hero-centered
npx @webstyle/cli doctor
```

Normal `add` operations never overwrite an existing destination. Registry paths and destinations are
validated against traversal and absolute-path escapes, and copied behavior files are never executed.
The generated `webstyle.config.json` can later opt into community, private, or local registries
explicitly.
