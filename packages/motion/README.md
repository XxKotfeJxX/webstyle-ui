# @webstyle/motion

Optional, tree-shakeable effects for WebStyle UI. Import only the effect and CSS you use:

```ts
import "@webstyle/motion/styles.css";
import { createTextScramble } from "@webstyle/motion/text-scramble";

const scramble = createTextScramble(heading);
await scramble.start("Portable interfaces");
```

Every effect respects `prefers-reduced-motion`; motion CSS has a reduced-motion fallback as a second
line of defense. Dispose JavaScript effects when their element unmounts. The package is independent
from primitives, so importing `@webstyle/react` or `@webstyle/css/button.css` does not load it.
