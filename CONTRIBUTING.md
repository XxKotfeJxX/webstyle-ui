# Contributing

Thank you for helping build WebStyle UI. All code, comments, documentation, issues, pull requests,
and commits are written in English.

## Setup

Use Node 20.19 or newer and Corepack:

```bash
corepack enable
pnpm install
pnpm dev
```

No undocumented global tools are required.

## Workflow

1. Open or select an issue with explicit acceptance criteria.
2. Branch from `develop` using `feature/*`, `fix/*`, `docs/*`, `refactor/*`, or `chore/*`.
3. Keep framework-independent behavior out of adapters.
4. Add tests and documentation in the same pull request as public behavior.
5. Add a Changeset for user-visible package changes.
6. Run `pnpm check` and relevant end-to-end tests.
7. Use Conventional Commits and open a focused pull request into `develop`.

`main` contains stable releases. Release pull requests promote reviewed work from `develop`.

## Quality expectations

Public APIs need explicit exports and types. Interactive behavior must account for native semantics,
keyboard use, focus, screen readers, and reduced motion. CSS belongs to documented cascade layers
and must avoid unnecessary specificity or `!important`.

## Changesets and releases

Run `pnpm changeset`, choose affected packages and SemVer impact, then describe the user-visible
change. A breaking API, removed styling hook, or incompatible template schema requires a major
release. Additions are minor; compatible fixes are patch releases.

## Reporting security issues

Do not open public issues for vulnerabilities. Follow [SECURITY.md](SECURITY.md).
