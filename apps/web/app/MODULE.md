# Module: apps/web/app

## Purpose

This directory contains the Next.js App Router implementation for the Teacher Copilot web workspace.

## Important Files

- `apps/web/app/page.tsx`: Main teacher dashboard page with lesson review metrics, support needs, evidence timeline, and teaching action suggestions.
- `apps/web/app/layout.tsx`: Root HTML layout and metadata.
- `apps/web/app/globals.css`: Global styles, layout primitives, responsive rules, and component classes.

## Main APIs And Components

- `Home`: Teacher-facing dashboard page component.

## Data Flow And Integrations

The page currently renders static MVP sample data. It is prepared to consume the API lesson report endpoint once client data loading is added.

## Tests

Covered by the `apps/web` TypeScript typecheck.

## Maintenance Notes

Keep UI language evidence-based and avoid scoring, ranking, or labeling patterns.
