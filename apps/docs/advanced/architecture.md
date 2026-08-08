# Architecture, tree shaking, and SSR

Adapters depend on `@webstyle/core`; core does not depend on adapters, React, or styling. Motion and
CSS use separate packages and explicit exports. DOM initialization happens only when a controller is
connected or an element is registered, so package imports remain SSR-safe.

Use subpath imports such as `@webstyle/core/modal`, `@webstyle/css/button.css`, and
`@webstyle/motion/text-scramble` to keep bundle graphs narrow. JavaScript packages declare no broad
side effects; CSS and the browser-only element auto entry are explicitly marked.
