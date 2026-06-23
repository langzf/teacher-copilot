# Module: packages/schemas/src

## Purpose

This directory contains TypeScript source exports for shared report-related contracts.

## Important Files

- `packages/schemas/src/index.ts`: Exports status unions and interfaces for lessons, events, evidence, support needs, teaching actions, and lesson reports.

## Main APIs And Exports

- `AnalysisStatus`
- `ReviewStatus`
- `EvidenceStrength`
- `Lesson`
- `LessonEvent`
- `EvidenceItem`
- `SupportNeed`
- `TeachingAction`
- `LessonReport`

## Data Flow And Integrations

Types are currently consumed indirectly by frontend planning. Future API client code should import these contracts for report rendering.

## Tests

Covered by `npm --workspace @teacher-copilot/schemas run typecheck`.

## Maintenance Notes

Keep these types synchronized with API response contracts or add explicit adapter functions when response naming differs.
