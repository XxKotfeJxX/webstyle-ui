# ADR 0004: React as an adapter

- Status: Accepted
- Date: 2026-08-08

## Context

React consumers expect typed, composable components, but maintaining separate component behavior
would cause accessibility and state logic to drift from plain HTML.

## Decision

Build React components over `@webstyle/core` controllers and the same semantic CSS classes. Keep
React and React DOM as peer dependencies. Use compound components where ownership matters, such as
`Modal.Trigger`, `Modal.Content`, and `Modal.Close`.

## Alternatives

A standalone React implementation would be initially familiar but duplicate behavior. Rendering
Custom Elements from React would reduce duplication but produce a less idiomatic controlled API and
weaker TypeScript inference.

## Consequences

Adapters share tested behavior while retaining native React composition. New framework adapters can
follow the same controller boundary without importing React.
