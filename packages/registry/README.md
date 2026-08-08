# @webstyle/registry

Types, runtime validation, and source-agnostic loaders for official, community, private, and local
template registries.

```ts
import { loadRegistry, parseTemplateMetadata } from "@webstyle/registry";
```

Schema version 1 is published at `@webstyle/registry/schema`. Registry data is untrusted: validation
rejects unknown schema versions and unsafe file paths, and this package never executes downloaded
code. A registry URL is supplied by the caller rather than hard-coded.
