# Module: apps/web

## Purpose

`apps/web` owns the Teacher Copilot teacher-facing workspace. The current MVP screen lets a teacher create a lesson, upload or paste a transcript, generate an API-backed report, restore recent persisted lessons, review evidence, and inspect support needs, evidence timeline, and teaching action suggestions.

## Important Files

- `apps/web/app/page.tsx`: Main Teacher Copilot workspace with the lesson form, transcript upload, recent lesson history, report generation flow, evidence review actions, and report display.
- `apps/web/app/globals.css`: Product UI styling, layout, responsive behavior, and component classes.
- `apps/web/app/layout.tsx`: Next.js root layout and metadata.
- `apps/web/lib/api.ts`: Client-side API bridge for FastAPI lesson, source, analysis job, report, and evidence update endpoints.
- `apps/web/package.json`: Next.js, React, TypeScript, and lucide icon dependencies plus dev/build/typecheck scripts.
- `apps/web/next.config.mjs`: Next.js app configuration.
- `apps/web/Dockerfile`: Local production image for the teacher web app using Node 24 Alpine.

## Main APIs And Components

- `Home`: Main React page component for the teacher report generation and review workspace.
- API client functions from `apps/web/lib/api.ts`: `createLesson`, `listLessons`, `addLessonSource`, `listLessonSources`, `createAnalysisJob`, `getLessonReport`, and `updateEvidence`.
- npm scripts:
  - `npm --workspace @teacher-copilot/web run dev`
  - `npm --workspace @teacher-copilot/web run build`
  - `npm --workspace @teacher-copilot/web run start`
  - `npm --workspace @teacher-copilot/web run typecheck`

## Data Flow And Integrations

The page now calls the FastAPI MVP endpoints directly from the browser. The creation flow is: create lesson, upload transcript as a lesson source, create an analysis job, fetch the generated lesson report, and patch evidence review status. On load, it lists recent lessons and can restore a persisted report plus transcript source. API responses are converted from snake_case JSON into the shared camelCase `@teacher-copilot/schemas` types.

In the local Docker preview, this app runs as the `web` service and is exposed on `http://localhost:3000`. `NEXT_PUBLIC_API_BASE_URL` points to the local API preview at `http://127.0.0.1:8010`.

## Tests

No dedicated frontend tests yet. `npm run typecheck` verifies TypeScript compilation. `npm --workspace @teacher-copilot/web run build` and the Docker preview build verify the production Next.js build. Browser verification covered report generation, persisted lesson restoration, and evidence confirmation through the local Docker deployment.

## Maintenance Notes

Keep this module free of ranking, teacher scoring, or student labeling UI. Teacher-facing AI output should remain evidence-backed and editable.
