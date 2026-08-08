# ADR 0001: pnpm and Turborepo monorepo

- Status: Accepted
- Date: 2026-08-08

## Context

The library needs independently publishable packages, applications, integration examples, shared
quality commands, and predictable local development without custom build infrastructure.

## Decision

Use pnpm workspaces for dependency management and Turborepo for task orchestration. Packages keep
their own scripts and public boundaries while inheriting strict root configuration.

## Alternatives

npm workspaces were simpler but less strict about workspace linking. Nx provided more generators and
graph features than the initial milestone needs. A custom orchestrator would add maintenance without
user value.

## Consequences

Contributors need Corepack but no global pnpm install. CI can cache pnpm and task outputs.
Individual packages remain testable and future adapters can be added without changing the build
model.
