# SOP: Add a New Landing Page

## Purpose
Standard steps to add a new landing page while staying compliant with the project isolation and accessibility rules.

## Steps
1. Create a new page module under `src/pages/landing-page/<slug>/`.
2. Add section components in `src/pages/landing-page/<slug>/components/`.
3. In `src/pages/landing-page/<slug>/index.js`, compose the page sections and initialize interactivity.
4. Update `src/main.js` to route the new path to the new module.
5. Update `src/pages/landing-page/index.js` to add a new card entry for the landing page index.
6. Add assets to `public/` or `src/assets/images/` and reference them with correct paths.
7. If a static export is required, add `landing-page/<slug>/index.html`.
8. Update `.ai-core/project-resources/luxury-outfit-final/page-structure/<page>.md` with the new page path and structure.
9. Update `.ai-core/project-resources/luxury-outfit-final/docs/README.md` to include any new documentation.

## Quality Checklist
- Confirm semantic HTML usage and accessible `alt` attributes.
- Keep styles scoped within each component’s `<style>` block.
- Avoid global CSS and shared component imports.
- Ensure `pnpm lint` and `pnpm build` pass.

## Related Docs
- `.ai-core/project-resources/luxury-outfit-final/docs/system/project_architecture.md`
- `.ai-core/project-resources/luxury-outfit-final/project-design-and-development-rules/development-rules-html-css.md`
- `.ai-core/project-resources/luxury-outfit-final/page-structure/high-waist-shaper-landing-page.md`
