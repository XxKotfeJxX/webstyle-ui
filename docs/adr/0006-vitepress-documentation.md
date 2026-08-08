# ADR 0006: VitePress documentation application

- Status: Accepted
- Date: 2026-08-08

## Context

End users need fast, searchable, versionable documentation with Markdown authoring, live HTML, and
generated template pages without a backend.

## Decision

Use VitePress in `apps/docs`. Generate component and template pages from maintained records and
registry metadata, copy previews from template directories, and keep long-form contributor guidance
in repository docs that VitePress can include.

## Alternatives

Docusaurus provides more built-in plugins but a heavier React stack. Astro Starlight is flexible but
would add another component model before the initial milestone. A custom Vite site would require
rebuilding documentation navigation and Markdown behavior.

## Consequences

Documentation builds quickly with the existing TypeScript/Vite ecosystem. Generated pages must be
validated in CI, and interactive React-specific examples may later need a small custom VitePress
theme component.
