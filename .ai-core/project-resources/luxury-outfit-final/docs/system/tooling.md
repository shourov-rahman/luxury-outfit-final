# Tooling

## Linting
- Run: `pnpm lint`
- Uses ESLint flat config at `eslint.config.js`.
- Scope: JavaScript files only.
- Ignored: `dist/**`, `node_modules/**`.

## Formatting
- Prettier config: `.prettierrc`
- Recommended: `pnpm exec prettier -w .`
