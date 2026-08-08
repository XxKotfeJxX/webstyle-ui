# ADR 0002: Override-first cascade layers

- Status: Accepted
- Date: 2026-08-08

## Context

Application authors must be able to restyle components without specificity contests or depending on
undocumented source order.

## Decision

Publish a stable ordered layer list: reset, tokens, base, components, utilities, and motion. Use
semantic `--ui-*` custom properties and low-specificity `:where(...)` selectors. Keep Custom
Elements in the light DOM by default.

## Alternatives

Shadow DOM would isolate components but make broad application overrides harder. Unlayered CSS and
CSS-in-JS would make precedence depend on injection order. High-specificity BEM selectors would
force consumers to mirror or exceed library selectors.

## Consequences

Applications can declare their own later layer and override library defaults predictably. Consumers
that import individual component files should also import tokens or define equivalent properties.
