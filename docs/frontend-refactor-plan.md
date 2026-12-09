# Frontend Refactor Plan

## Goals
- Convert application-owned React components and route screens from TSX to JSX in small, reviewable batches.
- Preserve the current UI, Tailwind classes, RTL behavior, route URLs, data behavior, and user workflows.
- Simplify the source layout around routes, shared components, hooks, and data access without changing runtime behavior.
- Keep framework/build/server configuration and generated artifacts in TypeScript where the toolchain expects them.

## Safety rules
- Work only on `refactor/jsx-migration`; never commit directly to `main`.
- Do not change visual styles, copy, route paths, data schema, mock database behavior, or integrations as part of this migration.
- Do not hand-edit `src/routeTree.gen.ts`; let the TanStack Router plugin regenerate it.
- Preserve `src/lib/mock-db.ts` as the single page-facing data access layer and preserve webhook configuration in `src/lib/webhooks.ts`.
- Make each logical batch an atomic commit with a descriptive message.
- Before each commit, inspect the diff and run the available lint, test, and build checks. If checks cannot be executed in the current environment, record that explicitly rather than claiming they passed.

## Baseline observations
- Stack: React 19, TanStack Start/Router, Vite, Tailwind CSS, shadcn-style UI primitives.
- App routes and reusable components are currently TSX.
- Several TypeScript files are framework/build/server/integration concerns and should remain TypeScript unless a specific compatibility reason requires otherwise.
- The route tree is generated and must not be edited manually.
- The repository is connected to Lovable; avoid rewriting published history.

## Proposed sequence
1. Convert app-owned leaf components and shared display components to JSX; update imports in the same commit.
2. Convert route screens in small groups, keeping route IDs and behavior unchanged.
3. Convert shared form/CRUD components and remove application-only TypeScript types that no longer have consumers.
4. Reorganize app-owned source folders only after import boundaries are understood; keep route file paths stable during the JSX migration.
5. Update lint/type-check configuration only after the last app-owned TSX file is migrated; retain TypeScript for server/config/generated code.
6. Run lint, tests, and production build; review the final diff and open a pull request to main.

## Out of scope
- Redesigning UI or changing CSS/Tailwind classes.
- Replacing TanStack Start, Supabase integration, mock data, or the future backend contract.
- Reworking business logic or adding features.
