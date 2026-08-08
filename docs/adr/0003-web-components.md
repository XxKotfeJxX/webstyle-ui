# ADR 0003: Light-DOM Custom Elements

- Status: Accepted
- Date: 2026-08-08

## Context

Plain HTML users need declarative interactive components, while application authors need full
control over markup and styles.

## Decision

Provide opt-in Custom Element registration over framework-independent controllers. Keep user markup
in the light DOM and expose data-attribute hooks for roles within interactive components. The main
module is SSR-safe; a separate `auto` entry performs browser-only registration.

## Alternatives

Always-on registration would introduce module-evaluation side effects. Shadow DOM would provide
encapsulation but obstruct the project's override-first philosophy. A selector-scanning runtime
would be less explicit and harder to integrate with server-rendered markup.

## Consequences

Custom Elements progressively enhance existing HTML and inherit application styles. Consumers must
preserve documented internal data hooks when authoring markup. Truly isolated components may use
Shadow DOM later only with documented parts and custom properties.
