# Performance and browser support

The initial policy targets current and previous two stable releases of Chrome, Edge, Firefox, and
Safari. Features such as Custom Elements, CSS cascade layers, custom properties, and ESM are
required.

Motion is opt-in, scroll updates are animation-frame throttled, and reveal uses
IntersectionObserver. Measure application bundles because tree shaking depends on the consumer
build. Avoid importing the motion barrel when one effect subpath is sufficient.
