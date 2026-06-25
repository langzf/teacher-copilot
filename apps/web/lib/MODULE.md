# Module: apps/web/lib

## Purpose

`apps/web/lib` owns frontend helper code that is shared by the teacher-facing Next.js app. Work here when adding browser-side API clients, data mappers, or other non-UI utilities used by the web workspace.

## Important Files

- `apps/web/lib/api.ts`: FastAPI client and snake_case-to-camelCase mapper for lesson listing/creation, transcript source listing/upload, analysis job creation, report retrieval, and evidence review updates.

## Main APIs And Functions

- `apiBaseUrl`: Browser-facing API base URL, defaulting to `http://127.0.0.1:8010`.
- `createLesson`: Calls `POST /api/lessons`.
- `listLessons`: Calls `GET /api/lessons`.
- `addLessonSource`: Calls `POST /api/lessons/{lesson_id}/sources`.
- `listLessonSources`: Calls `GET /api/lessons/{lesson_id}/sources`.
- `createAnalysisJob`: Calls `POST /api/lessons/{lesson_id}/analysis-jobs`.
- `getLessonReport`: Calls `GET /api/lessons/{lesson_id}/report`.
- `updateEvidence`: Calls `PATCH /api/evidence/{evidence_id}`.

## Data Flow And Integrations

This module sends JSON requests to the FastAPI backend and maps snake_case API payloads into the shared camelCase `@teacher-copilot/schemas` frontend contracts. It supports both the creation/review flow and the recent-lesson restoration flow while keeping API error handling and field conversion out of the page component.

## Tests

Covered indirectly by the `apps/web` TypeScript typecheck, production Next.js build, and browser verification of report generation plus evidence review. No dedicated unit tests yet.

## Maintenance Notes

Keep this module aligned with the FastAPI contracts in `apps/api/app/models/contracts.py`. If the backend adopts JSON aliases or changes route shapes, update the mappers and affected page data flow together.
