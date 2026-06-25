# Module: apps/api/app/routers

## Purpose

This directory owns HTTP route handlers for the FastAPI MVP API.

## Important Files

- `apps/api/app/routers/health.py`: Exposes `GET /health`.
- `apps/api/app/routers/lessons.py`: Exposes lesson creation/listing, source upload/listing, analysis job creation, report retrieval, and evidence update routes.
- `apps/api/app/routers/__init__.py`: Router package marker.

## Main APIs And Functions

- `create_lesson`
- `list_lessons`
- `get_lesson`
- `add_lesson_source`
- `list_lesson_sources`
- `create_analysis_job`
- `get_analysis_job`
- `get_lesson_report`
- `update_evidence`
- `build_mock_report`

## Data Flow And Integrations

The routes read and write through `app.storage.lesson_store`. `create_analysis_job` currently builds a mock report synchronously and persists it as JSONB through the store.

## Tests

Manual HTTP checks verified `/health`, lesson creation, source upload, source listing, analysis job creation, report retrieval, evidence review update, and report retrieval after API restart.

## Maintenance Notes

Keep route responses aligned with `apps/api/app/models/contracts.py`, frontend mappers in `apps/web/lib/api.ts`, and storage records in `apps/api/app/storage/lesson_store.py`.
