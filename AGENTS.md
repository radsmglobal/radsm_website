# Radsm Softwares Context Librarian

This file is the source of truth for AI assistants working in this project. Read it before making changes.

## Project Identity

- Company: Radsm Softwares
- Tagline: Smart AI Solutions
- Audience: enterprise clients, B2B buyers, corporations, product owners, and technology leaders
- Site purpose: premium corporate website for end-to-end web and mobile software development
- Brand palette: logo-inspired red, graphite/black, silver-gray, white, and light cloud backgrounds
- Tone: confident, polished, enterprise-grade, practical, concise

## Technical Stack

- Angular 22 standalone application
- Lazy-loaded primary routes
- SCSS architecture with shared variables and mixins
- Strict TypeScript configuration
- SEO handled through `SeoMetaService`

Do not convert this project to NgModules. Keep standalone components.

## Folder Pattern

Use this structure for future work:

```text
src/
  app/
    core/
      layout/
      services/
    features/
      home/
      services/
      case-studies/
      about/
      contact/
    shared/
      ui/
  styles/
    abstracts/
public/
  assets/
    brand/
```

## Routing Pattern

Primary routes live in `src/app/app.routes.ts`.

Each top-level page should lazy-load with `loadComponent`.

Example:

```ts
{
  path: 'services',
  loadComponent: () =>
    import('./features/services/services.component').then((component) => component.ServicesComponent),
  title: 'Services | Radsm Softwares'
}
```

## Component Pattern

For feature pages:

- Keep each page in its own folder under `src/app/features/<page-name>/`.
- Use standalone components.
- Put content arrays in the component TypeScript file.
- Put page markup in `.html` when the page is substantial.
- Put page-specific layout in `.scss`.
- Use global shared classes from `src/styles.scss` when possible:
  - `.section-eyebrow`
  - `.section-header`
  - `.content-section`
  - `.page-hero`
  - `.cta-band`
  - `.button`

Do not place large marketing sections inline in TypeScript templates unless the component is tiny.

## Styling Rules

Follow the existing SCSS system.

- Theme tokens live in `src/styles/abstracts/_theme.scss`.
- Mixins live in `src/styles/abstracts/_mixins.scss`.
- Global shared section/button/page styles live in `src/styles.scss`.
- Use CSS custom properties such as `var(--space-lg)` and `var(--color-brand-red)`.
- Use existing mixins:
  - `@include container`
  - `@include section-spacing`
  - `@include surface-grid`
- Keep card border radius at `var(--radius-md)` or less.
- Keep letter spacing as `0`.
- Do not add one-off hardcoded layout systems when an existing variable or mixin fits.
- Avoid decorative gradient blobs/orbs. The visual language is clean corporate geometry, light grid texture, sharp typography, and logo-inspired red accents.

## Brand Color Guidance

Use the existing tokens first:

- `--color-brand-red`
- `--color-brand-red-dark`
- `--color-brand-red-soft`
- `--color-ink`
- `--color-graphite`
- `--color-steel`
- `--color-silver`
- `--color-cloud`
- `--color-white`

Do not introduce a dominant unrelated palette without updating the theme system intentionally.

## Content Rules

Content should sound like a premium software partner, not a startup landing page.

Prefer:

- enterprise web platforms
- mobile app engineering
- product modernization
- cloud and API engineering
- secure scale
- delivery discipline
- operational readiness
- business-critical workflows

Avoid:

- vague hype
- fake statistics
- fake customer names
- filler lorem ipsum
- jokes or casual slang in website copy

## SEO Pattern

Every feature page should inject `SeoMetaService` and call `seo.update(...)` in the constructor.

Example:

```ts
constructor(private readonly seo: SeoMetaService) {
  this.seo.update({
    title: 'Services | Radsm Softwares',
    description: 'Explore enterprise web development, mobile app development, and software modernization services from Radsm Softwares.',
    routePath: '/services'
  });
}
```

Structured data belongs in `SeoMetaService` through the `schema` field, not as interpolated template text.

## Existing Pages

- `/`: full homepage with hero, proof strip, services, capabilities, process, industries, CTA
- `/services`: service lines and engagement models
- `/case-studies`: representative enterprise case studies
- `/about`: company story, values, principles
- `/contact`: contact options and static inquiry form

When updating a page, preserve its section rhythm and the shared visual system.

## Commands

Use:

```bash
npm install
npm run build
npm start
```

The app serves on:

```text
http://localhost:5300
```

On this Windows environment, Angular build may need elevated permissions because the compiler worker can hit `spawn EPERM` in restricted sandboxes.

## Verification Checklist

Before finishing changes:

- Run `npm run build` when dependencies are available.
- Check that all modified routes still lazy-load.
- Check mobile layouts for grid collapse points.
- Confirm no accidental placeholder copy remains, except legitimate form placeholder attributes.
- Preserve ASCII unless there is a clear reason to add Unicode.
- Do not delete existing generated assets or user files unless explicitly asked.

## How To Extend The Site

For a new page:

1. Create `src/app/features/<page>/<page>.component.ts`.
2. Add `.html` and `.scss` for substantial pages.
3. Add a lazy route in `app.routes.ts`.
4. Add navigation only if it belongs in the primary nav or footer.
5. Use global section classes before adding new page-specific patterns.
6. Add SEO metadata through `SeoMetaService`.
7. Build and verify.

For a new section:

1. Define typed data in the component when content repeats.
2. Render with Angular `@for`.
3. Use existing card, grid, section, and button conventions.
4. Keep the Radsm red/graphite/white system intact.

