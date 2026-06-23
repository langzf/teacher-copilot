# Module: apps/admin

## Purpose

`apps/admin` owns the future management console. The current scaffold is intentionally limited to aggregate trends, data governance, permissions, and audit concepts. It does not expose teacher ranking or student labeling capabilities.

## Important Files

- `apps/admin/app/page.tsx`: Admin shell page with aggregate-only modules.
- `apps/admin/app/globals.css`: Admin UI styling and responsive grid layout.
- `apps/admin/app/layout.tsx`: Next.js root layout and metadata.
- `apps/admin/package.json`: Next.js, React, TypeScript, and lucide icon dependencies plus scripts.
- `apps/admin/next.config.mjs`: Next.js app configuration.

## Main APIs And Components

- `AdminHome`: Main React page component for the aggregate-only admin shell.
- npm scripts:
  - `npm --workspace @teacher-copilot/admin run dev`
  - `npm --workspace @teacher-copilot/admin run build`
  - `npm --workspace @teacher-copilot/admin run typecheck`

## Data Flow And Integrations

The page currently uses static module descriptions. Future integrations should consume only aggregated governance and course trend APIs.

## Tests

No dedicated frontend tests yet. `npm run typecheck` verifies TypeScript compilation.

## Maintenance Notes

Do not add teacher performance scoring, teacher ranking, student ranking, or individual student labels to this module.
