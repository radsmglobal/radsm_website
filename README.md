# Radsm Softwares Website

Enterprise Angular website for Radsm Softwares, a premium web and mobile software development company.

## Start Here

If you are an AI assistant or developer editing this project, read [AGENTS.md](AGENTS.md) first. It is the project context librarian and defines the architecture, styling system, content tone, routing pattern, and update rules.

## Stack

- Angular 22
- Standalone components
- Lazy-loaded feature routes
- SCSS theme variables and mixins
- SEO metadata through Angular `Title` and `Meta`

## Commands

```bash
npm install
npm run build
npm start
```

Local app:

```text
http://localhost:5300
```

## Main Paths

- `src/app/app.routes.ts` - lazy route configuration
- `src/app/core/services/seo-meta.service.ts` - SEO and schema metadata
- `src/styles/abstracts/_theme.scss` - design tokens
- `src/styles/abstracts/_mixins.scss` - layout mixins
- `src/styles.scss` - shared global page styles
- `src/app/features/` - route-level page components
- `public/assets/brand/` - brand assets

## Update Rule

Preserve the existing Radsm design system: red, graphite, silver-gray, white, clean corporate layouts, shared SCSS variables, standalone Angular components, and lazy-loaded feature routes.

