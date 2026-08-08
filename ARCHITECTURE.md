# Architecture

WebStyle UI separates behavior, presentation, adapters, distribution, and documentation so each can
evolve without duplicating component logic.

## Monorepo layout

- `packages/shared`: small environment-neutral contracts shared across packages.
- `packages/core`: SSR-safe controllers, lifecycle, events, and accessibility behavior.
- `packages/css`: tokens, layers, themes, utilities, and component styles.
- `packages/elements`: progressive enhancement and light-DOM Custom Elements.
- `packages/react`: idiomatic React wrappers over core behavior and shared CSS contracts.
- `packages/motion`: optional effects with independent entry points.
- `packages/registry`: versioned metadata validation and registry loading.
- `packages/cli`: safe local template installation and diagnostics.
- `apps/docs`: end-user VitePress documentation.
- `apps/playground`: rapid visual and interaction development.
- `examples`: independently buildable Vanilla and React integrations.
- `templates`: source-controlled, editable official templates.

Dependencies flow from adapters toward core contracts. `core` never imports a framework or CSS;
`react` and `elements` never import each other. Registry parsing does not execute template code.

## Component lifecycle

Controllers are created without DOM access at module evaluation. An adapter explicitly attaches a
controller to elements, subscribes to typed state/events, and disposes listeners on unmount. This
keeps imports SSR-safe and makes behavior testable with a DOM implementation.

## Styling

The ordered cascade layers are `library.reset`, `library.tokens`, `library.base`,
`library.components`, `library.utilities`, and `library.motion`. Components expose semantic `--ui-*`
properties and use low-specificity `:where(...)` selectors. Application layers can be declared
afterwards without specificity escalation.

## Templates and registry

Each template is an editable directory with `meta.json`, `template.html`, `styles.css` when needed,
optional `behavior.ts`, a README, and visual preview metadata. The registry index is generated from
metadata. The CLI validates schema versions and resolves every destination beneath an explicit
project root before writing. It never executes downloaded JavaScript.

## Build, testing, and publishing

Turborepo orchestrates package scripts. TypeScript uses strict checks; Vitest covers units and DOM
integration; Playwright covers the docs, Vanilla, React, and CLI installation flows. Changesets
manage package versions and changelogs. Packages publish ESM, declarations, explicit exports, and
only intentional files. CSS is declared as a side effect; JavaScript remains tree-shakeable.

Architecturally significant choices live in `docs/adr`. See package READMEs and the documentation
application for public APIs, browser support, and extension guidance.
