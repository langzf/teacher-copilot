# Module: apps/web

## Purpose

`apps/web` owns the Teacher Copilot teacher-facing workspace. The current MVP screen is a post-class review dashboard that shows lesson summary metrics, knowledge-point support needs, evidence timeline, and teaching action suggestions.

## Important Files

- `apps/web/app/page.tsx`: Main Teacher Copilot dashboard page with static MVP sample data and review actions.
- `apps/web/app/globals.css`: Product UI styling, layout, responsive behavior, and component classes.
- `apps/web/app/layout.tsx`: Next.js root layout and metadata.
- `apps/web/package.json`: Next.js, React, TypeScript, and lucide icon dependencies plus dev/build/typecheck scripts.
- `apps/web/next.config.mjs`: Next.js app configuration.

## Main APIs And Components

- `Home`: Main React page component for the teacher review workspace.
- npm scripts:
  - `npm --workspace @teacher-copilot/web run dev`
  - `npm --workspace @teacher-copilot/web run build`
  - `npm --workspace @teacher-copilot/web run typecheck`

## Data Flow And Integrations

The page currently uses local static sample data. It is shaped to later consume `LessonReport` data from the API report endpoint and shared schema package.

## Tests

No dedicated frontend tests yet. `npm run typecheck` verifies TypeScript compilation.

## Maintenance Notes

Keep this module free of ranking, teacher scoring, or student labeling UI. Teacher-facing AI output should remain evidence-backed and editable.
