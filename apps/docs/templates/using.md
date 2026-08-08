# Using, copying, and overriding templates

List templates with `npx @webstyle/cli list`, then copy one with:

```bash
npx @webstyle/cli add card
npx @webstyle/cli add hero-centered
```

Files are written beneath `src/library/<template-id>`. Existing destinations fail safely; normal
updates never overwrite local changes. Import the copied CSS after library CSS, preserve required
`data-ui-*` hooks, and edit everything else as application-owned code.

Completely local templates use the same structure and metadata under a project-controlled registry
directory. They do not need to be submitted upstream.
