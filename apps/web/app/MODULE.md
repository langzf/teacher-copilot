# Module: apps/web/app

## Purpose

This directory contains the Next.js App Router implementation for the Teacher Copilot web workspace.

## Important Files

- `apps/web/app/page.tsx`: Client-side teacher workspace with lesson creation, transcript import/paste, recent lesson history, report generation, evidence review, and report sections.
- `apps/web/app/layout.tsx`: Root HTML layout and metadata.
- `apps/web/app/globals.css`: Global styles, layout primitives, form styles, workflow states, review states, responsive rules, and component classes.

## Main APIs And Components

- `Home`: Teacher-facing report generation and review page component.
- `ReviewButton`: Evidence review action button for confirmed, corrected, and dismissed states.

## Data Flow And Integrations

The page starts from editable lesson/transcript form state, then calls the API client to create the lesson, add a transcript source, create an analysis job, fetch the report, and patch evidence review status. On load it also lists recent lessons and opens the latest persisted report when available. Generated and restored reports are rendered from live API responses rather than static sample arrays.

## Tests

Covered by the `apps/web` TypeScript typecheck and production Next.js build. Browser verification covered creating a report, restoring a persisted report after API restart, and confirming an evidence item on `http://localhost:3000`.

## Maintenance Notes

Keep UI language evidence-based and avoid scoring, ranking, or labeling patterns.
