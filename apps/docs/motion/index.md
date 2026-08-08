# Motion

`@webstyle/motion` is optional and exposes one entry per effect. Effects initialize only when
called, return cleanup functions, and check `prefers-reduced-motion`. The stylesheet adds a second
static fallback.

Avoid animating large blurred layers, throttle scroll work to animation frames, dispose observers on
unmount, and never make motion the only way to understand a state change.
