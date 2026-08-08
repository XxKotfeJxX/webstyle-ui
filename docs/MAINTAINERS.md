# Maintainer Guide

## Packages and dependency direction

`shared` contains environment-neutral contracts; `core` owns reusable behavior; `css` owns styling;
`elements` and `react` adapt core; `motion` remains optional; `registry` validates untrusted data;
`cli` performs confined file installation. Adapters must not depend on one another or move shared
logic into framework code.

## Build and testing

Corepack activates the pinned pnpm version. Turborepo runs dependency builds before package tasks.
Use `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm build`, `pnpm docs:validate`, and relevant
Playwright checks. Unit tests cover controllers, registry parsing, and CLI utilities; DOM tests
cover focus and keyboard behavior; integration examples and documentation are browser-tested.
`pnpm bundle:size` enforces coarse compressed-delivery guardrails on production package runtime
assets. Update a budget only in a reviewed PR that explains the user-facing cost.

## Publishing and releases

Packages publish ESM, declarations, intentional files, package READMEs, and explicit exports. React
stays a peer dependency; CSS files and the element auto entry declare side effects. User-visible PRs
add a Changeset. Release automation versions packages from `develop`, updates the human-readable
changelog, verifies package contents/builds, and promotes a reviewed release PR to `main`. SemVer
major means incompatible API/schema/styling-hook changes, minor means compatible features, and patch
means compatible fixes.

## Registry and CLI internals

Metadata schema v1 is in `packages/registry/schema`. The generated index comes only from validated
metadata. Registry parsing never executes behavior. CLI source and destination paths are separately
confined, normal installation never overwrites, and external registry selection must remain
explicit.

## Adding a framework adapter

Create a focused package with the framework as a peer dependency. Wrap `@webstyle/core` controllers,
reuse CSS hooks, initialize DOM behavior during framework lifecycle, dispose on unmount, keep module
evaluation SSR-safe, export public types, and add equivalent accessibility/integration tests. Record
new architectural tradeoffs in an ADR.
