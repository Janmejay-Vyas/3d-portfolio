# Repository Guidelines

## Project Structure & Module Organization
`src/` contains the application code. Page sections and UI live in `src/components/`, shared animation helpers live in `src/components/utils/`, and 3D scene code is isolated in `src/components/Character/`. Static content belongs in `src/data/`, shared types in `src/types/`, and loading state in `src/context/`. Put browser-served assets in `public/` (`public/models/`, `public/images/`, `public/draco/`) and imported assets in `src/assets/`.

## Build, Test, and Development Commands
Use `npm install` to install dependencies. Main commands:

- `npm run dev` starts the Vite dev server on the local network.
- `npm run build` runs TypeScript project builds and produces `dist/`.
- `npm run preview` serves the production bundle locally for a final check.
- `npm run lint` runs ESLint across the repo.

Run `npm run lint && npm run build` before opening a PR.

## Coding Style & Naming Conventions
This project uses TypeScript, React function components, and CSS files per feature. Follow the existing style in the file you touch: most React code uses double quotes and semicolons, while `eslint.config.js` follows the default ESLint style with single quotes. Use PascalCase for components (`MainContainer.tsx`), camelCase for utilities (`splitText.ts`), and keep feature styles in `src/components/styles/` with matching names like `Landing.css`.

## Testing Guidelines
There is no formal test runner configured in `package.json` yet. Treat `npm run lint` and `npm run build` as the required validation baseline. When adding logic-heavy utilities, prefer small, isolated modules that are easy to test later, and document any manual checks in the PR description.

## Commit & Pull Request Guidelines
Recent history favors short, direct commit messages such as `updated work`, `added resume`, and `fixed build issue`. Keep commits focused and use an imperative summary. PRs should include:

- a brief description of the change,
- linked issue or task when applicable,
- screenshots or screen recordings for UI, animation, or 3D scene changes,
- confirmation that `npm run lint` and `npm run build` passed.

## Assets & Configuration Notes
Large media and model files should stay under `public/` so Vite can serve them directly. Avoid committing secrets or environment-specific values; this repo currently does not rely on checked-in `.env` files.
