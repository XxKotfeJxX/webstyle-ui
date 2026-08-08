# Adding a Template

Templates are portable, editable application code. Official, community, private, and project-local
templates use the same versioned structure.

## 1. Create the directory

Use a lowercase category and kebab-case variant:

```text
templates/card/profile/
├── meta.json
├── template.html
├── styles.css
├── behavior.ts       # optional
├── README.md
└── preview.svg
```

`meta.json`, `template.html`, `README.md`, and a preview are required for visual templates.
`styles.css` is required when the template adds local styling. `behavior.ts` is optional and should
exist only when behavior cannot come from an existing component API.

## 2. Follow naming conventions

Use a globally unique kebab-case ID such as `card-profile`. Classes start with `ui-template-` for
template-local structure and `ui-` for library component hooks. Data attributes that connect
behavior start with `data-ui-`. Do not invent abbreviations.

## 3. Add metadata

Schema v1 fields are the single source of truth for the catalog, package requirements, files,
documentation, and preview:

```json
{
  "schemaVersion": 1,
  "name": "Profile Card",
  "id": "card-profile",
  "category": "card",
  "version": "1.0.0",
  "description": "Editable profile card with semantic contact details.",
  "dependencies": ["@webstyle/css"],
  "requiredPackages": { "@webstyle/css": ">=0.0.0" },
  "files": ["template.html", "styles.css", "README.md", "preview.svg"],
  "tags": ["card", "profile"],
  "frameworks": ["html", "react"],
  "requiresMotion": false,
  "preview": "preview.svg",
  "documentation": "README.md"
}
```

Every path is relative to the template directory. Absolute paths, `..`, duplicate IDs, unsupported
categories, and unknown schema versions are rejected.

## 4. Author semantic HTML

Start with native elements, accessible names, logical headings, and real buttons or links. Add ARIA
only for relationships or states native HTML cannot express. Behavior hooks must be stable and
documented.

```html
<article class="ui-card ui-template-card-profile">
  <img src="avatar.webp" alt="" width="96" height="96" />
  <div class="ui-stack">
    <h2>Alex Morgan</h2>
    <p class="ui-text-muted">Design systems engineer</p>
    <a class="ui-button" href="mailto:alex@example.com">Contact Alex</a>
  </div>
</article>
```

## 5. Keep CSS override-friendly

Put template CSS in an application layer, reuse semantic tokens, keep selectors shallow, and expose
a custom property when consumers are likely to change a value. Do not use `!important` or embed
global resets.

```css
@layer app.templates {
  .ui-template-card-profile {
    --ui-profile-accent: var(--ui-color-primary);

    align-items: center;
    display: grid;
    gap: var(--ui-space-4);
    grid-template-columns: auto 1fr;
  }
}
```

## 6. Add behavior only when necessary

Use strict TypeScript, initialize after the DOM exists, return or retain cleanup functions, and
import existing controllers/effects rather than copying their logic. Never execute registry-provided
code during installation. Avoid shell commands and dynamic evaluation.

## 7. Meet accessibility requirements

Test semantic structure, names and descriptions, keyboard order, visible focus, 200% zoom, color
contrast, touch targets, screen reader output, and `prefers-reduced-motion`. Document expected keys
for every interactive template. Decorative images use empty alt text; informative images need useful
alternatives.

## 8. Create and optimize the preview

Preview the real template at representative desktop and mobile sizes. Prefer optimized WebP/AVIF
screenshots or compact SVG previews. Do not include private data, unnecessary large PNG files, or a
preview that differs materially from the source. Add the file once to metadata; documentation
derives its URL automatically.

## 9. Write template documentation

The README explains purpose, installation, dependencies, markup hooks, CSS variables, behavior,
accessibility, and known constraints. Show a meaningful example rather than placeholder text.

## 10. Register and validate

Metadata under `templates/` is discovered automatically. Do not hand-edit `registry/index.json`.

```bash
pnpm templates:validate
pnpm registry:generate
pnpm --filter @webstyle/docs build
```

The validator confirms metadata, unique IDs, safe paths, required files, docs, and previews. Run
`pnpm check` before review. Test local installation with the built CLI and confirm it refuses to
overwrite a modified destination.

## 11. Submit upstream

Open or reference a focused Issue with purpose and acceptance criteria. Branch from `develop`, use a
Conventional Commit, add a Changeset for user-visible catalog changes, update tests/docs in the same
PR, complete accessibility notes, and open the PR into `develop`. Include preview evidence and the
commands you ran.

## 12. Keep a template local

Upstream submission is optional. Store custom entries in a project-controlled local registry using
the same format, point project configuration at that source when local registry loading is enabled,
or simply keep the copied files under `src/library/templates/<id>`. Local code belongs to the
application and is never overwritten by normal package updates.
