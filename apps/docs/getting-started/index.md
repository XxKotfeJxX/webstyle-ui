# Introduction

WebStyle UI is a pre-release, framework-agnostic component platform. Use layered CSS alone, opt into
light-DOM Custom Elements, wrap the same controllers with React, or copy an official template into
your own source tree.

The temporary `@webstyle/*` package namespace and `ui-` CSS prefix are intentionally centralized so
they can be renamed before version 1.0.

## Choose the smallest surface

- Static UI: import `@webstyle/css` or a component stylesheet.
- Plain HTML behavior: call `registerElements()` from `@webstyle/elements`.
- React: use typed components from `@webstyle/react`.
- Effects: import one entry from `@webstyle/motion` and its optional stylesheet.
- Editable designs: use `npx @webstyle/cli add <template-id>`.
