# Project Architecture

## Overview
This repository is a Vite-powered, static landing page site for Luxury Outfit product collections. It uses vanilla JavaScript modules and component files that return HTML strings with locally scoped `<style>` blocks. There is no backend service or database; all content is rendered on the client and assets are served statically.

## Project Goals
- Deliver high-converting, mobile-first landing pages for specific product collections.
- Keep pages isolated and self-contained to avoid cross-page coupling.
- Maintain strong accessibility and semantic HTML standards.

## Tech Stack
- Build tool: Vite
- Language: Vanilla JavaScript (ES modules)
- Styling: Inline component `<style>` blocks (no global CSS files)
- Icons: Font Awesome (free)
- Package manager: pnpm
- Linting/formatting: ESLint (flat config), Prettier

## Project Structure
- `index.html`
- `src/`
- `src/main.js` (router/entry)
- `src/pages/`
- `src/pages/landing-page/` (landing page entry points)
- `src/pages/landing-page/high-waist-shaper/` (page module)
- `src/pages/landing-page/high-waist-shaper/components/` (self-contained sections)
- `src/lib/utils.js` (shared utilities)
- `public/` (static assets)
- `landing-page/` (static HTML exports)
- `.ai-core/project-resources/luxury-outfit-final/` (product docs, rules, and plans)

## Entry Points and Routing
- `index.html` is the app entry and performs a client-side redirect to `/landing-page/high-waist-shaper/` using both meta refresh and JavaScript.
- `src/main.js` determines the current path and initializes the correct page module.
- Default behavior routes to the High Waist Shaper landing page if the path is unknown.

## Page Module Pattern
- Each page module exports an `init...` function that accepts a DOM container.
- The page module composes section components and injects the resulting HTML into the container.
- Interactivity is initialized after DOM injection (FAQ toggles, reveal animations, smooth scroll).

## Component Pattern
- Each component exports a `render...` function returning a string of HTML.
- Each component includes its own `<style>` tag for local styling.
- Components rely on `data-reveal` attributes for intersection-based reveal animations.

## Utilities
- `initReveal` sets up a single IntersectionObserver for elements tagged with `data-reveal`.
- `initSmoothScroll` enables animated scrolling for hash links.

## Assets
- `public/` contains static images and exports for direct serving.
- `src/assets/images/` contains image assets referenced in component markup.
- `landing-page/` contains static HTML exports for specific landing pages.

## Integration Points
- Google Fonts are imported within component styles using `@import`.
- Font Awesome icons are available via the `@fortawesome/fontawesome-free` package.
- The landing page index uses external image URLs from Unsplash.

## Database Schema
- None. The project is a static frontend with no database.

## Build and Scripts
- `pnpm dev` for local development.
- `pnpm build` to generate production assets via Vite.
- `pnpm preview` to preview the build.
- `pnpm lint` for ESLint checks.

## Related Docs
- `.ai-core/project-resources/luxury-outfit-final/docs/system/tooling.md`
- `.ai-core/project-resources/luxury-outfit-final/docs/tasks/high-waist-shaper-landing-page-plan.md`
- `.ai-core/project-resources/luxury-outfit-final/project-design-and-development-rules/development-rules-html-css.md`
- `.ai-core/project-resources/luxury-outfit-final/project-design-and-development-rules/ui-design-guideline.md`
- `.ai-core/project-resources/luxury-outfit-final/page-structure/high-waist-shaper-landing-page.md`
