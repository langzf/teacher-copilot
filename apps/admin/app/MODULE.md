# Module: apps/admin/app

## Purpose

This directory contains the Next.js App Router implementation for the aggregate-only admin shell.

## Important Files

- `apps/admin/app/page.tsx`: Admin landing view for course trends, data governance, and permissions/audit concepts.
- `apps/admin/app/layout.tsx`: Root HTML layout and metadata.
- `apps/admin/app/globals.css`: Admin shell styling and responsive layout.

## Main APIs And Components

- `AdminHome`: Admin shell page component.

## Data Flow And Integrations

The page currently renders static module descriptions. Future data should come from aggregate-only admin APIs.

## Tests

Covered by the `apps/admin` TypeScript typecheck.

## Maintenance Notes

Do not add teacher rankings, student rankings, or individual evaluation views here.
