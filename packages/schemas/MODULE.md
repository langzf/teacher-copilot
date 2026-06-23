# Module: packages/schemas

## Purpose

`packages/schemas` owns shared TypeScript contracts for frontend-facing lesson report data.

## Important Files

- `packages/schemas/src/index.ts`: Exports TypeScript types for analysis status, review status, evidence strength, lesson reports, evidence items, support needs, and teaching actions.
- `packages/schemas/package.json`: npm workspace manifest and typecheck script.
- `packages/schemas/tsconfig.json`: TypeScript configuration.

## Main APIs And Exports

- `Lesson`
- `LessonEvent`
- `EvidenceItem`
- `SupportNeed`
- `TeachingAction`
- `LessonReport`

## Data Flow And Integrations

The package is currently type-only. It should align with API Pydantic contracts and AI output contracts as the API matures.

## Tests

`npm --workspace @teacher-copilot/schemas run typecheck` verifies TypeScript compilation.

## Maintenance Notes

Keep field naming compatible with frontend use. If API responses remain snake_case, add an explicit mapping layer rather than silently mixing naming conventions in UI code.
