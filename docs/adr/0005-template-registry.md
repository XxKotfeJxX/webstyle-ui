# ADR 0005: Versioned, source-agnostic template registry

- Status: Accepted
- Date: 2026-08-08

## Context

Official, community, private, and local templates need one portable metadata format without giving
remote registries permission to execute code or write arbitrary paths.

## Decision

Use a versioned JSON schema, a generated official index, and source-agnostic registry URLs. Treat
all metadata as untrusted. Validate file paths twice: while parsing an entry and while resolving the
final project destination. Copy files as editable local code and never overwrite by default.

## Alternatives

Hard-coding one hosted registry would block private/local use. Executable install scripts would be
flexible but create an unacceptable trust boundary. Keeping templates inside package source would
make browsing and local ownership harder.

## Consequences

The initial schema is intentionally small and versioned for compatible evolution. Some complex
templates may need documented manual setup rather than executable post-install hooks.
